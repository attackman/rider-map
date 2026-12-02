// Vercel serverless function: the page behind a shared link, riderkaki.sg/p?ll=1.32456,103.92932&n=Bedok%20Mall
// WhatsApp, Telegram and Facebook read this page's preview tags (title, description, picture), then
// people who tap the link are sent straight on to the map, opened at that spot.
// Nothing about the visitor is stored. Every value from the link is checked and escaped.

const { quickLimit, tooMany } = require('./_security');

const MODE_WORDS = { walk: 'on foot', cycle: 'by bicycle', ebike: 'by e-bike', moto: 'by motorcycle', drive: 'by car' };
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

// The link's place: a point in Singapore, a short name, and (for a shared route) how to get there
function readLink(q) {
  const m = /^(-?\d{1,2}\.\d{1,7}),(-?\d{1,3}\.\d{1,7})$/.exec(String(q.ll || '').trim());
  if (!m) return null;
  const lat = Number(m[1]), lng = Number(m[2]);
  if (!(lat > 1.13 && lat < 1.48 && lng > 103.55 && lng < 104.15)) return null;
  const name = String(q.n || '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
  const mode = Object.prototype.hasOwnProperty.call(MODE_WORDS, q.m) ? String(q.m) : '';
  return { lat, lng, name, mode, route: mode && String(q.go) === '1' };
}

function pageFor(link) {
  let target = '/?from=share';
  let title = 'RiderKaki: free map for Singapore riders';
  let desc = 'Free map for delivery riders, cyclists and drivers in Singapore: parking with live free lots, rain alerts, routes and rider tips.';
  if (link) {
    const p = new URLSearchParams({ ll: link.lat.toFixed(5) + ',' + link.lng.toFixed(5) });
    if (link.name) p.set('n', link.name);
    if (link.mode) p.set('m', link.mode);
    p.set('from', 'share');
    target = '/?' + p.toString();
    const place = link.name || 'this spot';
    title = link.route ? 'Route to ' + place + ' ' + MODE_WORDS[link.mode] : '📍 ' + place;
    desc = (link.route ? 'Directions on RiderKaki' : 'Open in RiderKaki')
      + ': parking with live free lots nearby, rain alerts and rider tips. Free, no sign-up.';
  }
  const abs = 'https://riderkaki.sg';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width, initial-scale=1">'
    + '<title>' + esc(title) + '</title>'
    + '<meta name="description" content="' + esc(desc) + '">'
    + '<meta property="og:type" content="website">'
    + '<meta property="og:site_name" content="RiderKaki">'
    + '<meta property="og:title" content="' + esc(title) + '">'
    + '<meta property="og:description" content="' + esc(desc) + '">'
    + '<meta property="og:image" content="' + abs + '/share.png">'
    + '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
    + '<meta property="og:url" content="' + esc(abs + target) + '">'
    + '<meta name="twitter:card" content="summary_large_image">'
    + '<meta http-equiv="refresh" content="0;url=' + esc(target) + '">'
    + '<meta name="robots" content="noindex">'
    + '<style>body{font:16px system-ui,sans-serif;margin:40px 20px;text-align:center;color:#1c1c1e}a{color:#1a73e8}</style>'
    + '</head><body><p>Opening RiderKaki…</p><p><a href="' + esc(target) + '">Tap here if nothing happens</a></p>'
    // JSON with < escaped, so nothing in the link can end the script early
    + '<script>location.replace(' + JSON.stringify(target).replace(/</g, '\\u003c') + ');</script>'
    + '</body></html>';
}

module.exports = (req, res) => {
  if (!quickLimit(req, 'share', 120, 60000)) return tooMany(res);
  const html = pageFor(readLink(req.query || {}));
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=86400');
  res.status(200).send(html);
};

module.exports.readLink = readLink;
module.exports.pageFor = pageFor;
