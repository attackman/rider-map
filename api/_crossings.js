// Road crossings along a bicycle route: traffic-light crossings (LTA traffic signal data, some
// with bicycle signals) and zebra crossings (OpenStreetMap), from data/sg-crossings.json.
// Answer: [[metres along the route, 's' signal | 'b' bicycle signal | 'z' zebra], ...]

const { routeLine } = require('./_lanes');

let DATA = null;
function data() {
  if (!DATA) {
    try { DATA = require('../data/sg-crossings.json'); } catch (e) { DATA = { s: [], b: [], z: [] }; }
  }
  return DATA;
}

const RANK = { b: 3, s: 2, z: 1 };

function crossingsAlong(coords, maxOff = 12) {
  if (!Array.isArray(coords) || coords.length < 2) return [];
  const d = data(), line = routeLine(coords);
  let minX = 180, maxX = -180, minY = 90, maxY = -90;
  for (const [x, y] of coords) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
  const inBox = ([x, y]) => x > minX - 0.0003 && x < maxX + 0.0003 && y > minY - 0.0003 && y < maxY + 0.0003;
  const found = [];
  for (const kind of ['b', 's', 'z']) {
    for (const p of d[kind] || []) {
      if (!inBox(p)) continue;
      const at = line.locate(p);
      if (at.off <= maxOff && at.along > 15 && at.along < line.total - 15) found.push([Math.round(at.along), kind]);
    }
  }
  // One crossing per 40 m (a junction has several signal poles); the strongest kind wins
  found.sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const c of found) {
    const last = out[out.length - 1];
    if (last && c[0] - last[0] < 40) { if (RANK[c[1]] > RANK[last[1]]) last[1] = c[1]; continue; }
    out.push(c);
  }
  return out.slice(0, 400);
}

module.exports = { crossingsAlong, _setData: (x) => { DATA = x; } };
