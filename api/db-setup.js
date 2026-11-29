// TEMPORARY, preview only (behind Vercel's login): checks RiderKaki's Neon database after the
// move and runs a self-test through the real community API. Removed before going live.


module.exports = async (req, res) => {
  if (process.env.VERCEL_ENV !== 'preview') return res.status(404).json({ error: 'Not found' });
  const { neon } = require('@neondatabase/serverless');
  const sql = neon(process.env.DATABASE_URL);
  const step = String((req.query || {}).step || 'check');
  try {
    if (step === 'check') {
      const t = await sql.query("select table_name from information_schema.tables where table_schema = 'public' order by 1");
      const counts = {};
      for (const { table_name: n } of t) counts[n] = Number((await sql.query('select count(*)::int as n from "' + n.replace(/"/g, '') + '"'))[0].n);
      const fns = await sql.query("select proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace where nspname = 'public'");
      const ver = await sql.query('select version() as v, current_setting(\'TimeZone\') as tz');
      return res.status(200).json({ tables: counts, functions: fns.map((f) => f.proname), version: ver[0].v.slice(0, 40) });
    }
    if (step === 'selftest') {
      // Sends a test tip and a test count through the real community API, reads them back, then removes them
      const community = require('./community.js');
      const call = (method, body) => new Promise((resolve) => {
        const r = { code: 0, setHeader() {}, status(c) { r.code = c; return r; }, json(b) { resolve({ code: r.code, body: b }); return r; } };
        community({ method, body, headers: { 'x-forwarded-for': '203.0.113.7' } }, r);
      });
      const out = {};
      out.tip = await call('POST', { type: 'tip', name: 'RiderKaki self-test', note: 'Test tip, removed straight away', lat: 1.3, lng: 103.8 });
      out.event = await call('POST', { type: 'event', event: 'db_selftest' });
      const read = await call('GET');
      out.readBack = read.code === 200 && read.body.tips.some((p) => p.name === 'RiderKaki self-test');
      out.rateHits = Number((await sql.query("select count(*)::int as n from rate_hits where key like '%:' || $1", [require('./_security').visitorCode({ headers: { 'x-forwarded-for': '203.0.113.7' } })]))[0].n);
      out.removed = {
        tips: (await sql.query("delete from place_reports where name = 'RiderKaki self-test' returning id")).length,
        events: (await sql.query("delete from usage_events where name = 'db_selftest' returning id")).length,
        hits: (await sql.query("delete from rate_hits where key like '%:' || $1 returning id", [require('./_security').visitorCode({ headers: { 'x-forwarded-for': '203.0.113.7' } })])).length
      };
      return res.status(200).json(out);
    }
    return res.status(400).json({ error: 'Unknown step' });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
