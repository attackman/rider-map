// Shared protection for the server functions (files starting with "_" are not public endpoints).
//
// - visitorCode(req): a one-way scrambled code for the visitor's internet address, so we can
//   limit abuse without ever storing anyone's IP address.
// - quickLimit(): a fast in-memory limit for busy endpoints (search, routes). Each server copy
//   keeps its own count, so it stops floods from one source without slowing normal riders.
// - dbLimit(): a firm limit kept in the database, for anything that writes (reports, feedback).

const crypto = require('crypto');

// Vercel sets these itself (a visitor can't fake them): its own header first, then the usual ones
function clientIp(req) {
  const h = (req && req.headers) || {};
  const first = (v) => String(v || '').split(',')[0].trim();
  return first(h['x-vercel-forwarded-for']) || first(h['x-real-ip']) || first(h['x-forwarded-for'])
    || (req && req.socket && req.socket.remoteAddress) || 'unknown';
}

function visitorCode(req) {
  const salt = process.env.RATE_SALT || 'riderkaki';
  return crypto.createHash('sha256').update(salt + '|' + clientIp(req)).digest('hex').slice(0, 32);
}

// ---------- in-memory: e.g. 90 searches a minute per visitor ----------
const buckets = new Map();
function hits(req, name, windowMs) {
  const now = Date.now();
  const key = name + ':' + visitorCode(req);
  let b = buckets.get(key);
  if (!b || now - b.start > windowMs) { b = { start: now, count: 0 }; buckets.set(key, b); }
  b.count++;
  if (buckets.size > 5000) {            // keep memory small
    for (const [k, v] of buckets) if (now - v.start > windowMs) buckets.delete(k);
  }
  return b.count;
}
function quickLimit(req, name, limit, windowMs) {
  return hits(req, name, windowMs) <= limit;
}

// Vercel runs several copies of each function at once, each with its own memory, so a flood sent
// all at once is spread over them and the in-memory count above misses it. Busy visitors are
// therefore also counted in the database, which every copy shares. Normal riders stay under
// `soft` and never cost a database call.
async function sharedLimit(req, name, soft, hard, perMinute) {
  const n = hits(req, name, 60000);
  if (n > hard) return false;
  if (n <= soft) return true;
  return dbLimit(visitorCode(req), name + '60', perMinute, 60);
}

// ---------- which websites may use the app's data and send reports ----------
// Other websites can't read RiderKaki's live data in their visitors' browsers (that would use up
// RiderKaki's LTA and OneMap allowances), and can't make their visitors send reports or feedback.
// The RiderKaki glasses app runs inside the Even app (not a website), so it is allowed.
const OWN_SITES = /^https:\/\/((www\.|g2\.)?riderkaki\.sg|rider-map-theta\.vercel\.app|(rider|riderkaki-glasses)-[a-z0-9]{9}-eddie-7619\.vercel\.app)$/;
function originOk(origin) {
  if (!origin) return true;                                   // not sent by a website (same page, apps)
  if (!/^https?:\/\//i.test(origin)) return true;            // the glasses app, saved pages: not a website
  return OWN_SITES.test(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}
function allowSite(req, res) {
  const origin = String((req.headers && req.headers.origin) || '');
  res.setHeader('Vary', 'Origin');
  if (origin && originOk(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET');
  }
  return originOk(origin);
}
// For anything that saves: only from RiderKaki's own pages
function fromOwnSite(req) {
  const h = req.headers || {};
  if (String(h['sec-fetch-site'] || '') === 'cross-site') return false;
  return originOk(String(h.origin || ''));
}

// ---------- in the database: survives across server copies ----------
async function dbLimit(code, name, limit, windowSeconds) {
  const { query, configured } = require('./_db');
  if (!configured()) return true;                       // not set up: don't block riders
  try {
    const rows = await query('select allow_hit($1, $2, $3) as ok', [name + ':' + code, limit, windowSeconds], 4000);
    return !rows[0] || rows[0].ok !== false;
  } catch (e) {
    console.error('rate limit check error', e && e.message);
    return true;                                        // fail open: keep the app working
  }
}

function tooMany(res, message) {
  res.setHeader('Retry-After', '60');
  return res.status(429).json({ error: message || 'Too many requests. Please wait a minute and try again.' });
}

function notAllowed(res) {
  return res.status(403).json({ error: 'Please use RiderKaki at riderkaki.sg.' });
}

module.exports = { clientIp, visitorCode, quickLimit, sharedLimit, dbLimit, tooMany, allowSite, fromOwnSite, originOk, notAllowed };
