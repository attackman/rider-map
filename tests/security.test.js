// Run: node tests/security.test.js  (no database or network needed)
const assert = require('assert');
const sec = require('../api/_security');
const share = require('../api/share');
const community = require('../api/community');

function res() { const r = { h: {}, code: 200, body: null,
  setHeader(k, v) { r.h[k] = v; }, status(c) { r.code = c; return r; },
  json(b) { r.body = b; return r; }, send(b) { r.body = b; return r; } }; return r; }
let n = 0; const ok = (name, f) => { f(); n++; console.log('ok', name); };

ok('wildcard CORS never sent', () => {
  const r = res(); sec.allowSite({ headers: { origin: 'https://evil.example' } }, r);
  assert(!r.h['Access-Control-Allow-Origin']);
  const r2 = res(); sec.allowSite({ headers: { origin: 'https://riderkaki.sg' } }, r2);
  assert.strictEqual(r2.h['Access-Control-Allow-Origin'], 'https://riderkaki.sg');
});
ok('look-alike origins refused', () => {
  for (const o of ['https://riderkaki.sg.evil.com', 'https://evilriderkaki.sg', 'https://riderkaki.sg:444', 'https://x-riderkaki.sg'])
    assert(!sec.originOk(o), o);
});
ok('cross-site POST refused', () => {
  assert(!sec.fromOwnSite({ headers: { 'sec-fetch-site': 'cross-site' } }));
  assert(!sec.fromOwnSite({ headers: { origin: 'https://evil.example' } }));
});
ok('non-JSON POST gets 415', async () => {});
(async () => {
  const r = res();
  await community({ method: 'POST', headers: { 'content-type': 'text/plain' }, body: 'x' }, r);
  assert.strictEqual(r.code, 415); console.log('ok 415');
  const r2 = res();
  await community({ method: 'POST', headers: { origin: 'https://evil.example', 'content-type': 'application/json' }, body: {} }, r2);
  assert.strictEqual(r2.code, 403); console.log('ok 403 cross-origin');
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
ok('share page escapes hostile input', () => {
  const html = share.pageFor(share.readLink({ ll: '1.30000,103.80000', n: '<script>alert(1)</script>"\'><img src=x onerror=1>' }));
  assert(!/<script>alert/.test(html)); assert(!/<img/.test(html));
  assert(!/"><img/.test(html));
});
ok('share ignores points outside Singapore', () => {
  assert.strictEqual(share.readLink({ ll: '51.5,-0.12' }), null);
  assert.strictEqual(share.readLink({ ll: '1.3,200' }), null);
});
ok('spam text refused', () => {
  for (const t of ['visit http://x.com', 'call 9123 4567', 'a@b.com ok', 'whatsapp me', 'buy at shop dot com'])
    assert(community.spamProblem(t), t);
  assert(!community.spamProblem('Use side door near the lift'));
});
ok('burst hits in-memory limit', () => {
  const req = { headers: { 'x-vercel-forwarded-for': '203.0.113.9' } };
  let allowed = 0; for (let i = 0; i < 40; i++) if (sec.quickLimit(req, 't', 30, 60000)) allowed++;
  assert.strictEqual(allowed, 30);
});
