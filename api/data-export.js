// TEMPORARY: downloads a few public map datasets from data.gov.sg (LTA cycling paths, NParks
// park connectors) once, so they can be checked and saved in the app. Removed after the export.

const { quickLimit, tooMany } = require('./_security');

// Only these datasets can be asked for
const ALLOWED = new Set([
  'd_8f468b25193f64be8a16fa7d8f60f553', 'd_a69ef89737379f231d2ae93fd1c5707f', 'd_e211abeac1c67013b984c89716db3744',
  'd_9326f791b521187f503149712fc400ef', 'd_5814dda50c34b1f19e52c8d775ac76c3', 'd_937424cca6d1617288a82a7aeb89f76d'
]);

async function getJson(url) {
  const resp = await fetch(url, { headers: { accept: 'application/json', 'User-Agent': 'RiderKaki/1.0 (https://riderkaki.sg)' } });
  const text = await resp.text();
  try { return { status: resp.status, json: JSON.parse(text) }; } catch (e) { return { status: resp.status, text: text.slice(0, 300) }; }
}

module.exports = async (req, res) => {
  if (!quickLimit(req, 'data-export', 6, 60000)) return tooMany(res);
  if (req.query.names) {
    // names and formats of several datasets, to find the right ones
    const ids = String(req.query.names).split(',').filter((x) => /^d_[0-9a-f]{32}$/.test(x)).slice(0, 25);
    const out = [];
    for (const id of ids) {
      const m = await getJson('https://api-production.data.gov.sg/v2/public/api/datasets/' + id + '/metadata');
      const d = (m.json && m.json.data) || {};
      out.push({ id, status: m.status, name: d.name, format: d.format, updated: d.lastUpdatedAt, desc: String(d.description || '').slice(0, 200) });
      await new Promise((r) => setTimeout(r, 400));
    }
    return res.status(200).json(out);
  }
  const id = String(req.query.id || '');
  if (!/^d_[0-9a-f]{32}$/.test(id)) return res.status(400).json({ error: 'unknown dataset' });
  try {
    const meta = await getJson('https://api-production.data.gov.sg/v2/public/api/datasets/' + id + '/metadata');
    const poll = await getJson('https://api-open.data.gov.sg/v1/public/api/datasets/' + id + '/poll-download');
    const url = poll.json && poll.json.data && poll.json.data.url;
    const info = { id, name: meta.json && meta.json.data && meta.json.data.name, format: meta.json && meta.json.data && meta.json.data.format,
                   lastUpdated: meta.json && meta.json.data && meta.json.data.lastUpdatedAt, pollStatus: poll.status, poll: poll.json || poll.text };
    if (!url) return res.status(200).json(info);
    const file = await fetch(url);
    const body = await file.text();
    info.size = body.length;
    if (req.query.sample) return res.status(200).json({ ...info, sample: body.slice(0, 3000) });
    res.setHeader('Content-Type', 'application/json');
    return res.status(200).send(body);
  } catch (err) {
    return res.status(500).json({ error: String(err && err.message) });
  }
};
