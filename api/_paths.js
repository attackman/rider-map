// How much of a route is on official cycling paths (LTA) and park connectors (NParks), from
// cycling-paths.json. The route is checked every 20 m: a point counts only when a path runs
// right there (within a few metres) in the same line, so a road that merely runs beside a
// path doesn't count. Answer: { share: 0..1, ranges: [[from m, to m, 'c' | 'p'], ...] }.

let DATA = null, GRID = null;
const CELL = 60;
const toXY = ([lng, lat]) => [(lng - 103.8) * 111289, (lat - 1.35) * 110574];
const key = (x, y) => Math.floor(x / CELL) + ',' + Math.floor(y / CELL);

function load() {
  if (GRID) return GRID;
  if (!DATA) {
    try { DATA = require('../cycling-paths.json'); } catch (e) { DATA = { c: [], p: [] }; }
  }
  GRID = new Map();
  const add = (line, kind) => {
    const pts = line.map(toXY);
    for (let i = 1; i < pts.length; i++) {
      const seg = { a: pts[i - 1], b: pts[i], kind };
      const len = Math.hypot(seg.b[0] - seg.a[0], seg.b[1] - seg.a[1]);
      const n = Math.max(1, Math.ceil(len / (CELL / 2)));
      const cells = new Set();
      for (let k = 0; k <= n; k++) cells.add(key(seg.a[0] + (seg.b[0] - seg.a[0]) * k / n, seg.a[1] + (seg.b[1] - seg.a[1]) * k / n));
      for (const c of cells) { if (!GRID.has(c)) GRID.set(c, []); GRID.get(c).push(seg); }
    }
  };
  for (const line of DATA.c || []) add(line, 'c');
  for (const line of DATA.p || []) add(line.slice(1), 'p');   // first item is the loop number
  for (const line of DATA.n || []) add(line.slice(1), 'p');   // NParks paths open to cycling (park connectors, parks)
  for (const line of DATA.w || []) add(line, 'w');            // NParks paths for walkers only: push your bike
  return GRID;
}

// The kind of path at point p heading (dx, dy): 'p' park connector, 'c' cycling path, 'w' push, or null
function pathAt(p, dx, dy, tol) {
  const grid = load();
  const cx = Math.floor(p[0] / CELL), cy = Math.floor(p[1] / CELL);
  const dlen = Math.hypot(dx, dy) || 1;
  let best = null, bestOff = tol;
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
    for (const s of grid.get((cx + i) + ',' + (cy + j)) || []) {
      const vx = s.b[0] - s.a[0], vy = s.b[1] - s.a[1], len = Math.hypot(vx, vy) || 1;
      const t = Math.max(0, Math.min(1, ((p[0] - s.a[0]) * vx + (p[1] - s.a[1]) * vy) / (len * len)));
      // a walkers-only path counts only when no cycling path is about as close (they often run side by side)
      const off = Math.hypot(p[0] - (s.a[0] + vx * t), p[1] - (s.a[1] + vy * t)) + (s.kind === 'w' ? 4 : 0);
      if (off > bestOff) continue;
      // same line, either direction (paths are two-way); very short pieces (crossings) count too
      if (len > 8 && Math.abs((vx * dx + vy * dy) / (len * dlen)) < 0.7) continue;
      best = s.kind; bestOff = off;
    }
  }
  return best;
}

function pathShare(coords, tol = 8) {
  if (!Array.isArray(coords) || coords.length < 2) return { share: 0, ranges: [] };
  const pts = coords.map(toXY);
  const samples = [];
  let along = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 0.5) continue;
    for (let d = samples.length ? (20 - (along % 20)) % 20 : 0; d <= len; d += 20) {
      const t = d / len;
      samples.push([along + d, pathAt([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], b[0] - a[0], b[1] - a[1], tol)]);
    }
    along += len;
  }
  if (!samples.length) return { share: 0, ranges: [] };
  // Smooth: a single odd sample between two of the same kind takes their kind
  for (let i = 1; i < samples.length - 1; i++) {
    if (samples[i - 1][1] === samples[i + 1][1] && samples[i][1] !== samples[i - 1][1]) samples[i][1] = samples[i - 1][1];
  }
  const on = samples.filter((s) => s[1] === 'c' || s[1] === 'p').length;
  const ranges = [];
  for (const [d, k] of samples) {
    const last = ranges[ranges.length - 1];
    if (last && last[2] === k) last[1] = d; else ranges.push([d, d, k]);
  }
  return {
    share: Math.round((on / samples.length) * 100) / 100,
    ranges: ranges.filter((r) => r[2] && r[1] - r[0] >= 40).map((r) => [Math.round(r[0]), Math.round(Math.min(along, r[1] + 10)), r[2]]).slice(0, 300)
  };
}

module.exports = { pathShare, _setData: (d) => { DATA = d; GRID = null; } };
