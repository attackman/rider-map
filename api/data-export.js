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

// OpenStreetMap things for cyclists, by Overpass
const BBOX = '1.15,103.59,1.475,104.1';
const OSM_QUERY = `[out:json][timeout:60];
(
  node["shop"="bicycle"](${BBOX}); way["shop"="bicycle"](${BBOX});
  node["amenity"="bicycle_repair_station"](${BBOX});
  node["amenity"="drinking_water"](${BBOX});
  node["highway"="crossing"]["crossing"~"^(zebra|marked|uncontrolled)$"](${BBOX});
  node["highway"="crossing"]["crossing_ref"="zebra"](${BBOX});
);
out tags center;`;
async function overpass(query) {
  for (const server of ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter',
                        'https://overpass.kumi.systems/api/interpreter']) {
    try {
      const resp = await fetch(server, { method: 'POST', body: 'data=' + encodeURIComponent(query),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'RiderKaki/1.0 (https://riderkaki.sg)' } });
      if (resp.ok) return await resp.json();
    } catch (e) { /* next server */ }
  }
  return null;
}

module.exports = async (req, res) => {
  if (!quickLimit(req, 'data-export', 6, 60000)) return tooMany(res);
  if (req.query.elev) {
    // Elevation along test lines from the free AWS terrain tiles (Terrarium), to judge their quality
    const { readPng } = require('./_png');
    const z = Math.min(15, Math.max(10, Number(req.query.z) || 14));
    const tiles = new Map();
    const tile = async (x, y) => {
      const k = x + '/' + y;
      if (!tiles.has(k)) {
        const r = await fetch('https://s3.amazonaws.com/elevation-tiles-prod/terrarium/' + z + '/' + k + '.png');
        tiles.set(k, r.ok ? readPng(Buffer.from(await r.arrayBuffer())) : null);
      }
      return tiles.get(k);
    };
    const lines = String(req.query.elev).split('|').slice(0, 8).map((l) => l.split(';').map((p) => p.split(',').map(Number)));
    const out = [];
    for (const line of lines) {
      const prof = [];
      for (let i = 1; i < line.length; i++) {
        const [la, lo] = line[i - 1], [lb, lob] = line[i];
        const n = Math.max(1, Math.round(Math.hypot((lb - la) * 110574, (lob - lo) * 111289) / 20));
        for (let k = (i === 1 ? 0 : 1); k <= n; k++) {
          const lat = la + (lb - la) * k / n, lng = lo + (lob - lo) * k / n;
          const fx = (lng + 180) / 360 * 2 ** z, s = Math.sin(lat * Math.PI / 180);
          const fy = (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * 2 ** z;
          const t = await tile(Math.floor(fx), Math.floor(fy));
          if (!t) { prof.push(null); continue; }
          const px = Math.min(255, Math.floor((fx % 1) * 256)), py = Math.min(255, Math.floor((fy % 1) * 256));
          const o = (py * t.width + px) * t.bpp;
          prof.push(Math.round((t.pixels[o] * 256 + t.pixels[o + 1] + t.pixels[o + 2] / 256 - 32768) * 10) / 10);
        }
      }
      out.push(prof);
    }
    return res.status(200).json({ z, out });
  }
  if (req.query.osm) {
    const json = await overpass(OSM_QUERY);
    if (!json) return res.status(502).json({ error: 'Overpass failed' });
    const out = [];
    for (const e of json.elements || []) {
      const t = e.tags || {}, lat = e.lat != null ? e.lat : e.center && e.center.lat, lng = e.lon != null ? e.lon : e.center && e.center.lon;
      if (lat == null) continue;
      const kind = t.shop === 'bicycle' ? 'shop' : t.amenity === 'bicycle_repair_station' ? 'repair' : t.amenity === 'drinking_water' ? 'water' : 'zebra';
      out.push({ kind, lat: Number(lat.toFixed(5)), lng: Number(lng.toFixed(5)), name: t.name || '', hours: t.opening_hours || '',
                 phone: t.phone || t['contact:phone'] || '', repair: t['service:bicycle:repair'] || '', pump: t['service:bicycle:pump'] || t.pump || '',
                 tools: t['service:bicycle:tools'] || '', crossing: t.crossing || t.crossing_ref || '' });
    }
    return res.status(200).json({ count: out.length, out });
  }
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
    if (req.query.cluster) {
      // points grouped within `cluster` metres: one point per group, with how many were in it
      const fc = JSON.parse(body); const r = Number(req.query.cluster) || 30;
      const pts = [];
      for (const f of fc.features || []) {
        const g = f.geometry || {};
        const c = g.type === 'Point' ? g.coordinates : g.type === 'MultiPoint' ? g.coordinates[0] : null;
        if (c) pts.push([c[0], c[1]]);
      }
      const cell = (p) => Math.floor(p[0] * 111289 / r) + ',' + Math.floor(p[1] * 110574 / r);
      const groups = new Map();
      for (const p of pts) { const k = cell(p); const g = groups.get(k) || { x: 0, y: 0, n: 0 }; g.x += p[0]; g.y += p[1]; g.n++; groups.set(k, g); }
      const out = [...groups.values()].map((g) => [Number((g.x / g.n).toFixed(5)), Number((g.y / g.n).toFixed(5)), g.n]);
      return res.status(200).json({ ...info, points: pts.length, groups: out.length, out });
    }
    if (req.query.keys || req.query.compact) {
      const fc = JSON.parse(body);
      const feats = fc.features || [];
      if (req.query.keys) {
        // what the properties look like: for each key, its most common values
        const stats = {};
        for (const f of feats) for (const [k, v] of Object.entries(f.properties || {})) {
          stats[k] = stats[k] || {}; const s = String(v).slice(0, 60); stats[k][s] = (stats[k][s] || 0) + 1;
        }
        const out = {};
        for (const [k, m] of Object.entries(stats)) {
          const vals = Object.entries(m).sort((a, b) => b[1] - a[1]);
          out[k] = { distinct: vals.length, top: vals.slice(0, 25) };
        }
        return res.status(200).json({ ...info, features: feats.length, types: [...new Set(feats.map((f) => f.geometry && f.geometry.type))], keys: out });
      }
      // compact lines: [[value of `prop`, [[lng, lat], ...]], ...], simplified to ~1.5 m, optionally filtered
      const prop = String(req.query.prop || '');
      const [fk, fv] = String(req.query.filter || '').split(':');
      const allowed = fv ? new Set(fv.split('|')) : null;
      const toXY = (p) => [(p[0] - 103.8) * 111289, (p[1] - 1.35) * 110574];
      const simplify = (g) => {
        if (g.length <= 2) return g;
        const xy = g.map(toXY), keep = g.map((_, i) => i === 0 || i === g.length - 1), st = [[0, g.length - 1]];
        while (st.length) {
          const [a, b] = st.pop(); const [ax, ay] = xy[a], [bx, by] = xy[b]; const len = Math.hypot(bx - ax, by - ay) || 1;
          let far = 0, w = -1;
          for (let i = a + 1; i < b; i++) { const d = Math.abs((bx - ax) * (ay - xy[i][1]) - (ax - xy[i][0]) * (by - ay)) / len; if (d > far) { far = d; w = i; } }
          if (far > 1.5) { keep[w] = true; st.push([a, w], [w, b]); }
        }
        return g.filter((_, i) => keep[i]);
      };
      const out = [];
      for (const f of feats) {
        const pr = f.properties || {};
        if (allowed && !allowed.has(String(pr[fk]))) continue;
        const g = f.geometry || {};
        const lines = g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : g.type === 'Point' ? [[g.coordinates]] : [];
        for (const l of lines) out.push([prop ? pr[prop] : 0, simplify(l).map((c) => [Number(c[0].toFixed(5)), Number(c[1].toFixed(5))])]);
      }
      return res.status(200).json({ ...info, count: out.length, lines: out });
    }
    res.setHeader('Content-Type', 'application/json');
    return res.status(200).send(body);
  } catch (err) {
    return res.status(500).json({ error: String(err && err.message) });
  }
};
