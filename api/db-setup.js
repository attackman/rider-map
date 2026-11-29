// TEMPORARY, only on the deployment's own address (behind Vercel's login): sets up RiderKaki's Neon database once and
// copies in the old public data (reports, tips, counts) from data/db-move.json. It never
// overwrites: a table that already has rows is left alone. Removed straight after the move.

const fs = require('fs');
const path = require('path');

module.exports = async (req, res) => {
  // Only on this deployment's own vercel.app address, which Vercel keeps behind its login
  // (riderkaki.sg and the other public addresses get "Not found")
  const host = String((req.headers || {}).host || '');
  if (!/^rider-[a-z0-9]{6,12}-eddie-7619\.vercel\.app$/.test(host)) return res.status(404).json({ error: 'Not found' });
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
    if (step === 'move') {
      const plan = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'db-move.json'), 'utf8'));
      const done = [];
      // Schema first (each statement is safe to run twice), then the rows, oldest first
      for (const s of plan.schema) { await sql.query(s); done.push(s.split('\n')[0].slice(0, 70)); }
      const copied = {};
      for (const [table, rows] of Object.entries(plan.data)) {
        const n = Number((await sql.query('select count(*)::int as n from ' + table))[0].n);
        if (n > 0) { copied[table] = 'skipped (already has ' + n + ' rows)'; continue; }
        let count = 0;
        for (let i = 0; i < rows.length; i += 200) {
          const chunk = rows.slice(i, i + 200);
          const cols = Object.keys(chunk[0]);
          const params = [], values = [];
          for (const r of chunk) {
            values.push('(' + cols.map((c) => { params.push(r[c]); return '$' + params.length; }).join(', ') + ')');
          }
          await sql.query('insert into ' + table + ' (' + cols.join(', ') + ') overriding system value values ' + values.join(', '), params);
          count += chunk.length;
        }
        copied[table] = count;
      }
      for (const s of plan.after || []) await sql.query(s);
      return res.status(200).json({ schema: done.length, copied });
    }
    return res.status(400).json({ error: 'Unknown step' });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
