// RiderKaki's database: Neon Postgres in Singapore, reached over HTTPS with Neon's serverless driver.
// The connection string is a Vercel secret (DATABASE_URL, added by the Neon integration) and is
// only ever used here, on the server.

let sql = null;

function connection() {
  if (sql) return sql;
  const url = String(process.env.DATABASE_URL || process.env.POSTGRES_URL || '').trim();
  if (!url) throw Object.assign(new Error('Community features are not set up yet.'), { status: 503 });
  const { neon } = require('@neondatabase/serverless');
  sql = neon(url);
  return sql;
}

// Creates any missing tables (see _schema.js), once per server copy
let schemaReady = null;
function ensureSchema() {
  if (!schemaReady) {
    schemaReady = (async () => { for (const s of require('./_schema')) await connection().query(s); })()
      .catch((e) => { schemaReady = null; throw e; });
  }
  return schemaReady;
}

// One SQL statement with $1, $2... placeholders (never pasted-in values). Gives up after a few
// seconds, so a slow database can't hang the app; Neon wakes from sleep in well under that.
// A missing table (Postgres code 42P01/42883) is created and the statement tried once more.
async function query(text, params = [], ms = 8000) {
  try {
    return await timed(text, params, ms);
  } catch (e) {
    if (e && (e.code === '42P01' || e.code === '42883')) {
      await ensureSchema();
      return timed(text, params, ms);
    }
    throw e;
  }
}

async function timed(text, params, ms) {
  const run = connection().query(text, params);
  let timer;
  const late = new Promise((_, reject) => {
    timer = setTimeout(() => reject(Object.assign(new Error('Database timeout'), { name: 'AbortError' })), ms);
  });
  try {
    return await Promise.race([run, late]);
  } finally {
    clearTimeout(timer);
  }
}

function configured() {
  return !!String(process.env.DATABASE_URL || process.env.POSTGRES_URL || '').trim();
}

module.exports = { query, configured };
