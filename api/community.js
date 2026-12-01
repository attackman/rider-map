// Vercel serverless function: /api/community
//   GET   -> places riders reported closed (with counts) and places riders added
//   POST  -> save one of:
//            { type: 'closed',   name, lat, lng }                    "Closed for good"
//            { type: 'missing',  name, category, note, lat, lng }    "Add a missing place"
//            { type: 'tip',      name, note, lat, lng }              pickup tip on a place ("side door")
//            { type: 'tipflag',  id }                                flag a tip as wrong or rude
//            { type: 'feedback', message, contact }                  "Send feedback"
//            { type: 'event',    event }                             anonymous feature count
//            { type: 'pathreport', kind, note, lat, lng }             problem on a cycling path
//            { type: 'pathvote', id, vote: 'still' | 'cleared' }     answer to a path problem
// Stored in RiderKaki's free Neon database in Singapore (see _db.js). The app only ever adds rows
// and reads reports and tips: nothing can be changed or deleted through it, and feedback and
// counts are only read by the owner in the Neon console.
// Each visitor is limited (see _security.js) and stored only as a one-way scrambled code.

const { visitorCode, dbLimit, quickLimit, tooMany, fromOwnSite, notAllowed } = require('./_security');
const { query } = require('./_db');
const { emailFeedback } = require('./_notify');

const ALLOWED_COLUMNS = {
  place_reports: ['kind', 'name', 'category', 'note', 'lat', 'lng', 'reporter'],
  feedback: ['message', 'contact', 'app_version'],
  usage_events: ['name'],
  path_reports: ['kind', 'note', 'lat', 'lng', 'reporter'],
  path_votes: ['report_id', 'vote', 'reporter']
};

// Path problems: shown for 7 days from the last time a rider saw them, unless 2 riders say "Cleared"
const PATH_KINDS = ['blocked', 'works', 'roots', 'flood', 'other'];
const PATH_DAYS = 7;
const PATH_CLEARED = 2;

function pathProblems(reports, votes) {
  const now = Date.now();
  const byReport = new Map();
  for (const v of votes) {
    const k = String(v.report_id);
    if (!byReport.has(k)) byReport.set(k, []);
    byReport.get(k).push(v);
  }
  const out = [];
  for (const r of reports) {
    const vs = (byReport.get(String(r.id)) || []).map((v) => ({ ...v, t: new Date(v.created_at).getTime() }));
    const made = new Date(r.created_at).getTime();
    const stills = vs.filter((v) => v.vote === 'still');
    const seen = Math.max(made, ...stills.map((v) => v.t));
    const cleared = new Set(vs.filter((v) => v.vote === 'cleared' && v.t > seen).map((v) => v.reporter)).size;
    if (now - seen > PATH_DAYS * 86400000 || cleared >= PATH_CLEARED) continue;
    const confirmers = new Set(stills.map((v) => v.reporter));
    confirmers.delete(r.reporter);
    out.push({ id: Number(r.id), kind: r.kind, note: r.note || '', lat: Number(r.lat), lng: Number(r.lng),
               at: new Date(made).toISOString(), seen: new Date(seen).toISOString(), still: confirmers.size, cleared });
  }
  return out;
}

const CATEGORIES = ['Shop', 'Food', 'Office', 'Condo or HDB gate', 'Loading bay', 'Rider waiting area', 'Other'];

function inSingapore(lat, lng) {
  return lat > 1.15 && lat < 1.48 && lng > 103.59 && lng < 104.1;
}

// Plain text only: no control characters, single spaces, limited length
// Also folds look-alike characters (fullwidth "９" → "9") and removes invisible ones and
// text-direction tricks that could flip how a tip or place name reads for other riders.
function clean(text, max) {
  return String(text == null ? '' : text)
    .normalize('NFKC')
    .replace(/[\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\u3164\ufe00-\ufe0f\ufeff\uffa0]/g, '')
    .replace(/[\u0000-\u001f\u007f-\u009f<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function simple(name) {
  return String(name).toLowerCase().replace(/[^a-z0-9]/g, '');
}

function metresApart(a, b) {
  const dLat = (a.lat - b.lat) * 110574;
  const dLng = (a.lng - b.lng) * 111289;
  return Math.sqrt(dLat * dLat + dLng * dLng);
}

// Group reports of the same place (same name within 80 m) and count the different riders.
// Each rider is a scrambled code (never their address); old reports without one count once each.
function group(rows) {
  const out = [];
  rows.forEach((r, i) => {
    const who = r.reporter || 'row' + i;
    const hit = out.find((g) => simple(g.name) === simple(r.name) && metresApart(g, r) < 80);
    if (hit) { hit.riders.add(who); return; }
    out.push({ name: r.name, category: r.category || null, note: r.note || null,
               lat: r.lat, lng: r.lng, riders: new Set([who]), last: r.created_at });
  });
  return out.map(({ riders, ...g }) => Object.assign(g, { count: riders.size }));
}

// "Closed for good" only shows once two different riders say so, so one person can't
// mark a shop closed on everyone's map.
const CLOSED_NEEDS = 2;

// Pickup tips: short, plain and safe to show to every rider
const RUDE = /\b(fuck\w*|shit\w*|bitch\w*|knn|kanina\w*|lanjiao|lj|pukimak|cheebai|chibai|cb|nabei)\b/i;
const CONTACT = /\b(whats\s?app|telegram|tele|wechat|signal|call me|text me|sms me|dm me|pm me|contact me|add me)\b/i;
const LINK = /(https?:|www\.|\b(t|wa|bit|tinyurl)\.(me|ly|com)\b|\b[a-z0-9-]+\s*(\.|\bdot\b)\s*(com|sg|net|org|io|ly|me|co|xyz|info|biz|app|link|site|online|top|club|shop|vip|asia|cc|tk)\b|\/\/)/i;
// Anything other riders will see (tips, added places, path problems): no adverts or contact details
function tipProblem(text) {
  if (text.length < 4 || (text.match(/[a-z]/gi) || []).length < 3) return 'Please write a little more.';
  return spamProblem(text);
}
function spamProblem(text) {
  if (!text) return null;
  if (LINK.test(text)) return 'Please leave out links.';
  if (/\S+@\S+\.\S+/.test(text)) return 'Please leave out email addresses.';
  // Phone numbers, even written with spaces, dots or dashes between the digits ("9 1 2 3 4 5 6 7")
  const digits = text.replace(/(?<=\d)[\s.\-()\/]+(?=\d)/g, '');
  if (/(?<!\d)(\+?65)?[3689]\d{7}(?!\d)/.test(digits)) return 'Please leave out phone numbers.';
  if (CONTACT.test(text)) return 'Please leave out contact details.';
  if (RUDE.test(text.replace(/[^a-z\s]/gi, ''))) return 'Please keep tips friendly.';
  return null;
}

const TIP_HIDE_FLAGS = 2;   // hidden once 2 different riders flag it
const TIPS_PER_PLACE = 5;

// Tips grouped by place (same name within 80 m), newest first, flagged ones left out
function groupTips(rows) {
  const flaggers = new Map();
  for (const r of rows.filter((x) => x.kind === 'tipflag')) {
    const set = flaggers.get(String(r.note)) || new Set();
    set.add(r.reporter || 'row' + r.id);
    flaggers.set(String(r.note), set);
  }
  const places = [];
  for (const r of rows.filter((x) => x.kind === 'tip' && x.note)) {
    const flags = new Set(flaggers.get(String(r.id)) || []);
    flags.delete(r.reporter);                       // flagging your own tip doesn't count
    if (flags.size >= TIP_HIDE_FLAGS) continue;
    let place = places.find((g) => simple(g.name) === simple(r.name) && metresApart(g, r) < 80);
    if (!place) { place = { name: r.name, lat: r.lat, lng: r.lng, tips: [] }; places.push(place); }
    if (place.tips.length >= TIPS_PER_PLACE || place.tips.some((t) => simple(t.text) === simple(r.note))) continue;
    place.tips.push({ id: r.id, text: r.note, at: r.created_at });
  }
  return places;
}

// Each kind is read on its own, so a flood of tips or flags can't push reports out of view
async function readCommunity(res) {
  const since = new Date(Date.now() - 365 * 24 * 3600 * 1000).toISOString();
  const read = (kinds, limit) => query(
    'select id, kind, name, category, note, lat, lng, created_at, reporter from place_reports'
    + ' where kind = any($1) and created_at >= $2 order by created_at desc limit $3', [kinds, since, limit]);
  const recent = new Date(Date.now() - 60 * 24 * 3600 * 1000).toISOString();
  const [parts, reports, votes] = await Promise.all([
    Promise.all([read(['closed', 'missing'], 3000), read(['tip'], 3000), read(['tipflag'], 5000)]),
    query('select id, kind, note, lat, lng, created_at, reporter from path_reports where created_at >= $1 order by created_at desc limit 2000', [recent]),
    query('select report_id, vote, reporter, created_at from path_votes where created_at >= $1 order by created_at desc limit 5000', [recent])
  ]);
  // ids come back as text (big numbers); lat/lng as numbers; times as ISO text
  const rows = [].concat(...parts).map((r) => Object.assign(r, {
    id: Number(r.id), lat: Number(r.lat), lng: Number(r.lng),
    created_at: r.created_at instanceof Date ? r.created_at.toISOString() : r.created_at }));
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
  return res.status(200).json({
    closed: group(rows.filter((r) => r.kind === 'closed')).filter((g) => g.count >= CLOSED_NEEDS).map(({ name, lat, lng, count, last }) => ({ name, lat, lng, count, last })),
    missing: group(rows.filter((r) => r.kind === 'missing')),
    tips: groupTips(rows),
    paths: pathProblems(reports, votes)
  });
}

// Only JSON from the app: a plain form or text sent by another website is turned away
function readBody(req) {
  let body;
  try { body = req.body; } catch (e) { return null; }       // Vercel throws on broken JSON
  if (typeof body === 'string') { try { body = JSON.parse(body || '{}'); } catch (e) { return null; } }
  return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
}

async function save(req, res) {
  if (!fromOwnSite(req)) return notAllowed(res);
  if (!/^application\/json\b/i.test(String((req.headers && req.headers['content-type']) || ''))) {
    return res.status(415).json({ error: 'Unknown request' });
  }
  const b = readBody(req);
  if (!b) return res.status(400).json({ error: 'Unknown request' });
  if (b.website) return res.status(200).json({ ok: true }); // a hidden field only robots fill in

  // A phone telling us the map didn't start: written to the server log only (nothing saved)
  if (b.type === 'clienterror') {
    if (quickLimit(req, 'clienterror', 5, 3600000)) {
      console.error('map did not start:', clean(b.detail, 600), '| retried:', b.retried === true,
        '| online:', b.online !== false, '|', clean(String((req.headers && req.headers['user-agent']) || ''), 160));
    }
    return res.status(200).json({ ok: true });
  }

  // Limits per visitor, so nobody can flood the map or the feedback inbox
  const who = visitorCode(req);
  // A tip is checked before it counts towards the limits, so a rejected one costs nothing
  let tipText = '';
  if (b.type === 'tip') {
    tipText = clean(b.note, 120);
    const problem = tipProblem(tipText);
    if (problem) return res.status(400).json({ error: problem });
  }
  // Place names and notes, and notes on path problems, show on everyone's map too
  if (['closed', 'missing', 'pathreport'].includes(b.type)) {
    const problem = spamProblem(clean(b.name, 80)) || spamProblem(clean(b.note, 200));
    if (problem) return res.status(400).json({ error: problem });
  }
  const limits = { closed: [[6, 3600], [20, 86400]], missing: [[6, 3600], [20, 86400]],
                   tip: [[6, 3600], [20, 86400]], tipflag: [[10, 3600], [30, 86400]],
                   feedback: [[5, 3600], [15, 86400]], event: [[150, 3600]],
                   pathreport: [[6, 3600], [20, 86400]], pathvote: [[30, 3600], [80, 86400]] }[b.type];
  if (limits) {
    const group = ['missing', 'closed', 'tip', 'pathreport'].includes(b.type) ? 'report' : b.type;
    // An emergency brake for everyone together, in case many machines flood the map at once
    const brake = { report: [300, 3600], tipflag: [300, 3600], pathvote: [600, 3600], feedback: [100, 86400] }[group];
    if (brake && !(await dbLimit('everyone', 'all-' + group, brake[0], brake[1]))) {
      return tooMany(res, 'RiderKaki is very busy right now. Please try again later.');
    }
    for (const [limit, seconds] of limits) {
      if (!(await dbLimit(who, group + seconds, limit, seconds))) {
        if (b.type === 'event') return res.status(200).json({ ok: true });   // quietly skip extra counts
        return tooMany(res, seconds > 3600
          ? 'You have sent a lot today. Please try again tomorrow.'
          : 'You have sent a lot just now. Please try again in a while.');
      }
    }
  }

  let table, row;
  if (b.type === 'closed' || b.type === 'missing') {
    const lat = Number(b.lat), lng = Number(b.lng);
    const name = clean(b.name, 80);
    if (!name) return res.status(400).json({ error: 'Please give the place a name.' });
    if (!inSingapore(lat, lng)) return res.status(400).json({ error: 'That spot is not in Singapore.' });
    table = 'place_reports';
    row = { kind: b.type, name, lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)), reporter: who };
    if (b.type === 'missing') {
      row.category = CATEGORIES.includes(b.category) ? b.category : 'Other';
      row.note = clean(b.note, 200) || null;
    }
  } else if (b.type === 'tip') {
    const lat = Number(b.lat), lng = Number(b.lng);
    const name = clean(b.name, 80);
    if (!name) return res.status(400).json({ error: 'Which place is this tip for?' });
    if (!inSingapore(lat, lng)) return res.status(400).json({ error: 'That spot is not in Singapore.' });
    table = 'place_reports';
    row = { kind: 'tip', name, note: tipText, lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)), reporter: who };
  } else if (b.type === 'tipflag') {
    const id = Number(b.id);
    if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: 'Unknown tip' });
    table = 'place_reports';
    // the flag sits at the tip's own place, so the map data stays in Singapore
    const lat = Number(b.lat), lng = Number(b.lng);
    if (!inSingapore(lat, lng)) return res.status(400).json({ error: 'Unknown tip' });
    row = { kind: 'tipflag', name: clean(b.name, 80) || 'tip', note: String(id), lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)), reporter: who };
  } else if (b.type === 'feedback') {
    const message = clean(b.message, 2000);
    if (!message) return res.status(400).json({ error: 'Please write a message.' });
    table = 'feedback';
    row = { message, contact: clean(b.contact, 120) || null, app_version: clean(b.version, 40) || null };
  } else if (b.type === 'event') {
    const name = String(b.event || '');
    if (!/^[a-z_:]{2,40}$/.test(name)) return res.status(400).json({ error: 'Unknown event' });
    table = 'usage_events';
    row = { name };
  } else if (b.type === 'pathreport') {
    const lat = Number(b.lat), lng = Number(b.lng);
    if (!PATH_KINDS.includes(b.kind)) return res.status(400).json({ error: 'What kind of problem is it?' });
    if (!inSingapore(lat, lng)) return res.status(400).json({ error: 'That spot is not in Singapore.' });
    // The same problem already reported close by: count this as "Still there" instead of a new pin
    const near = await query('select id, lat, lng from path_reports where kind = $1 and created_at > now() - interval \'' + PATH_DAYS + ' days\''
      + ' and lat between $2 and $3 and lng between $4 and $5 order by created_at desc limit 20',
      [b.kind, lat - 0.0005, lat + 0.0005, lng - 0.0005, lng + 0.0005]);
    const same = near.find((r) => metresApart({ lat: Number(r.lat), lng: Number(r.lng) }, { lat, lng }) < 40);
    if (same) {
      table = 'path_votes';
      row = { report_id: Number(same.id), vote: 'still', reporter: who };
    } else {
      table = 'path_reports';
      row = { kind: b.kind, note: clean(b.note, 120) || null, lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)), reporter: who };
    }
  } else if (b.type === 'pathvote') {
    const id = Number(b.id);
    if (!Number.isSafeInteger(id) || id < 1 || !['still', 'cleared'].includes(b.vote)) return res.status(400).json({ error: 'Unknown report' });
    const found = await query('select id from path_reports where id = $1', [id]);
    if (!found.length) return res.status(400).json({ error: 'That report has gone.' });
    table = 'path_votes';
    row = { report_id: id, vote: b.vote, reporter: who };
  } else {
    return res.status(400).json({ error: 'Unknown request' });
  }

  // Fixed tables and columns; the values always go in as parameters
  const cols = Object.keys(row);
  if (!ALLOWED_COLUMNS[table] || !cols.every((c) => ALLOWED_COLUMNS[table].includes(c))) {
    return res.status(400).json({ error: 'Unknown request' });
  }
  await query('insert into ' + table + ' (' + cols.join(', ') + ') values (' + cols.map((_, i) => '$' + (i + 1)).join(', ') + ')',
    cols.map((c) => row[c]));
  // A copy of each feedback message to the owner's inbox (feedback is saved even if this fails)
  // (at most 40 emails a day, so a flood of feedback can't bury the inbox or use up the email plan)
  if (table === 'feedback' && await dbLimit('everyone', 'feedback-email', 40, 86400)) {
    await emailFeedback({ message: row.message, contact: row.contact, version: row.app_version });
  }
  return res.status(200).json({ ok: true });
}

module.exports = async (req, res) => {
  try {
    if (req.method === 'POST') return await save(req, res);
    if (req.method === 'GET') {
      if (!quickLimit(req, 'community', 30, 60000)) return tooMany(res);
      return await readCommunity(res);
    }
    return res.status(405).json({ error: 'Use GET or POST' });
  } catch (err) {
    console.error('community error', err && err.message);
    return res.status(err.status || 500).json({
      error: err.name === 'AbortError' ? 'The database took too long to answer. Please try again.'
        : err.status === 503 ? err.message : 'Something went wrong. Please try again.'
    });
  }
};

module.exports.CATEGORIES = CATEGORIES;
module.exports.tipProblem = tipProblem;
module.exports.spamProblem = spamProblem;
module.exports.groupTips = groupTips;
module.exports.pathProblems = pathProblems;
