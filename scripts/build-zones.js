// 由 OpenStreetMap 資料產生停車前檢查地圖的禁停區（data/seed/zones.json）
// 用法：node scripts/build-zones.js
// 資料：data/osm/yizhong.json（© OpenStreetMap contributors，ODbL；由 api.openstreetmap.org 取得一中商圈範圍）
// 規則依《道路交通安全規則》第 111、112 條：
//   交岔路口、公車招呼站、行人穿越道 10 公尺內禁止臨時停車／停車；消防栓前 5 公尺內禁止停車；
//   紅線、雙黃線、人行道（含標線型人行道）禁止停車。
// 「哪幾條路畫紅線／雙黃線／標線型人行道」依小組企劃書的三個熱點與現勘描述；路口、斑馬線、公車站、消防栓位置來自 OSM。
// 罰單數全部是示意數據（固定亂數產生），提案通過後改接臺中市政府交通局舉發統計。
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const osm = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/osm/yizhong.json'), 'utf8'));
const N = new Map(osm.elements.filter((e) => e.type === 'node').map((e) => [e.id, e]));
const W = osm.elements.filter((e) => e.type === 'way');

/* ---------- 幾何（公尺） ---------- */
const C = [24.1495, 120.6848];
const K = { lat: 110540, lng: 111320 * Math.cos((C[0] * Math.PI) / 180) };
const xy = ([la, ln]) => [(ln - C[1]) * K.lng, (la - C[0]) * K.lat];
const dist = (a, b) => Math.hypot(xy(a)[0] - xy(b)[0], xy(a)[1] - xy(b)[1]);
const r6 = (v) => Math.round(v * 1e6) / 1e6;
const pt = (n) => [r6(n.lat), r6(n.lon)];

// 一中商圈範圍：三民路三段（西）、雙十路（東）、育才北路（北）、精武路（南），各向外放寬約 15 公尺
const AREA = [[24.15300, 120.68518], [24.15190, 120.68862], [24.14605, 120.68635], [24.14578, 120.68228]];
function inArea([la, ln]) {
  const p = xy([la, ln]); const poly = AREA.map(xy);
  const cx = poly.reduce((s, q) => s + q[0], 0) / 4; const cy = poly.reduce((s, q) => s + q[1], 0) / 4;
  const big = poly.map(([x, y]) => [cx + (x - cx) * 1.08, cy + (y - cy) * 1.08]);
  let inside = false;
  for (let i = 0, j = 3; i < 4; j = i++) {
    const [xi, yi] = big[i]; const [xj, yj] = big[j];
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/* ---------- 示意罰單數：固定亂數 ---------- */
const seeded = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10000) / 10000; };
const RANGE = { junction: [16, 34], redline: [14, 32], walkway: [40, 60], yellow2: [20, 34], crosswalk: [6, 18], busstop: [8, 22], hydrant: [2, 9] };
function tickets(code, type, fixed) {
  const t30 = fixed ?? Math.round(RANGE[type][0] + seeded(code) * (RANGE[type][1] - RANGE[type][0]));
  return { tickets30d: t30, ticketsYear: Math.round(t30 * (10.5 + seeded(code + 'y') * 1.5)) };
}

/* ---------- 熱點（企劃書三個熱點）與短片對應 ---------- */
const HOT = { 'HS-1': [24.14954, 120.685141], 'HS-2': [24.15055, 120.68476], 'HS-3': [24.14810, 120.68400] };
const FILM = { 'HS-1': 1, 'HS-2': 2, 'HS-3': 3 };
const nearestHot = (p) => Object.entries(HOT).sort((a, b) => dist(p, a[1]) - dist(p, b[1]))[0][0];

const RULE = {
  junction: '交岔路口 10 公尺內禁止臨時停車',
  redline: '紅線：禁止臨時停車及停車',
  walkway: '人行道（含標線型人行道）禁止停車',
  yellow2: '雙黃線：禁止臨時停車；不得並排停車',
  crosswalk: '行人穿越道 10 公尺內禁止臨時停車',
  busstop: '公車招呼站 10 公尺內禁止臨時停車',
  hydrant: '消防栓前 5 公尺內禁止停車',
};
const zones = [];
let seq = 0;
function add(type, name, geom, { fixed, hotspot } = {}) {
  const code = `Z-${String(++seq).padStart(2, '0')}`;
  const anchor = geom.kind === 'circle' ? geom.center : geom.coords[Math.floor(geom.coords.length / 2)];
  const hs = hotspot || nearestHot(anchor);
  zones.push({ code, name, type, hotspot: hs, film: FILM[hs], rule: RULE[type], geom, ...tickets(name, type, fixed) });
}

/* ---------- 道路：把同名的 way 接成一條節點序列 ---------- */
const byName = (name, filter = () => true) => W.filter((w) => w.tags?.name === name && w.tags.highway && filter(w));
function chain(ways) {
  const segs = ways.map((w) => [...w.nodes]);
  let line = segs.shift();
  while (segs.length) {
    const i = segs.findIndex((s) => s[0] === line[line.length - 1] || s[s.length - 1] === line[0] || s[s.length - 1] === line[line.length - 1] || s[0] === line[0]);
    if (i < 0) break;
    const s = segs.splice(i, 1)[0];
    if (s[0] === line[line.length - 1]) line = line.concat(s.slice(1));
    else if (s[s.length - 1] === line[0]) line = s.concat(line.slice(1));
    else if (s[s.length - 1] === line[line.length - 1]) line = line.concat(s.reverse().slice(1));
    else line = s.reverse().concat(line.slice(1));
  }
  return line.filter((id) => N.has(id));
}
// 取 from、to 兩點之間（依最近節點）的路段
function between(nodes, from, to) {
  const near = (p) => nodes.reduce((best, id, i) => (dist(pt(N.get(id)), p) < dist(pt(N.get(nodes[best])), p) ? i : best), 0);
  const [a, b] = [near(from), near(to)].sort((x, y) => x - y);
  return nodes.slice(a, b + 1).map((id) => pt(N.get(id)));
}

/* ---------- 1. 路口 ---------- */
const MAIN = ['一中街', '育才街', '育才北路', '育才南街', '三民路三段', '太平路', '雙十路一段', '雙十路二段', '錦平街', '精武路'];
const nodeRoads = new Map();
W.filter((w) => MAIN.includes(w.tags?.name) && w.tags.highway).forEach((w) => w.nodes.forEach((id) => {
  if (!nodeRoads.has(id)) nodeRoads.set(id, new Set());
  nodeRoads.get(id).add(w.tags.name.replace(/[一二]段$/, ''));
}));
const crossings = [];
for (const [id, roads] of nodeRoads) {
  if (roads.size < 2 || !N.has(id)) continue;
  const p = pt(N.get(id)); if (!inArea(p)) continue;
  const near = crossings.find((c) => dist(c.p, p) < 25);
  if (near) { roads.forEach((r) => near.roads.add(r)); near.pts.push(p); } else crossings.push({ p, pts: [p], roads: new Set(roads) });
}
// 雙向分隔的道路（如三民路三段）同一個路口會有好幾個交點：同名路口 60 公尺內合併
for (let i = 0; i < crossings.length; i++) {
  for (let j = crossings.length - 1; j > i; j--) {
    const a = crossings[i]; const b = crossings[j];
    const same = [...a.roads].sort().join() === [...b.roads].sort().join();
    if (same && dist(a.p, b.p) < 60) { a.pts.push(...b.pts); crossings.splice(j, 1); }
  }
}
const JUNCTION = {};
crossings.forEach((c) => {
  const center = [r6(c.pts.reduce((s, q) => s + q[0], 0) / c.pts.length), r6(c.pts.reduce((s, q) => s + q[1], 0) / c.pts.length)];
  const roads = [...c.roads].sort((a, b) => MAIN.indexOf(a) - MAIN.indexOf(b));
  const name = `${roads.join(' × ')} 路口`;
  JUNCTION[roads.join('×')] = center;
  const fixed = name === '一中街 × 育才街 路口' ? 46 : undefined; // 企劃書熱點一
  add('junction', `${name}（10 公尺內）`, { kind: 'circle', center, radius: 12 }, { fixed, hotspot: fixed ? 'HS-1' : undefined });
});

/* ---------- 2. 紅線、雙黃線、標線型人行道（依企劃書熱點） ---------- */
const J = (a, b) => JUNCTION[`${a}×${b}`] || JUNCTION[`${b}×${a}`];
const yz = chain(byName('一中街'));
const yc = chain(byName('育才街'));
const tp = chain(byName('太平路'));
const sm = chain(byName('三民路三段', (w) => w.id === 626331036)); // 北上車道＝東側，標線型人行道在東側
const lines = [
  ['redline', '一中街紅線（太平路—育才街）', between(yz, J('一中街', '太平路'), J('一中街', '育才街')), 4.5],
  ['redline', '一中街紅線（育才街—育才北路）', between(yz, J('一中街', '育才街'), J('一中街', '育才北路')), 4.5],
  ['redline', '一中街紅線（精武路—太平路）', between(yz, J('一中街', '精武路'), J('一中街', '太平路')), 4.5],
  ['redline', '育才街紅線（三民路—一中街）', between(yc, J('育才街', '三民路三段'), J('一中街', '育才街')), 4],
  ['redline', '育才街紅線（一中街—雙十路）', between(yc, J('一中街', '育才街'), J('育才街', '雙十路')), 4],
  ['walkway', '三民路三段標線型人行道（太平路—育才北路）', between(sm, J('三民路三段', '太平路'), J('育才北路', '三民路三段')), 4, 58, 'HS-2'],
  ['yellow2', '太平路雙黃線（三民路—一中街，飲料店段）', between(tp, J('三民路三段', '太平路'), J('一中街', '太平路')), 4.5, 37, 'HS-3'],
  ['yellow2', '太平路雙黃線（一中街—雙十路）', between(tp, J('一中街', '太平路'), J('太平路', '雙十路')), 4.5],
];
lines.forEach(([type, name, coords, buffer, fixed, hotspot]) => { if (coords.length > 1) add(type, name, { kind: 'line', coords, buffer }, { fixed, hotspot }); });

/* ---------- 3. 斑馬線、公車站、消防栓（OSM 點位） ---------- */
const roadOf = (p) => {
  let best = null; let bd = Infinity;
  W.filter((w) => w.tags?.name && w.tags.highway).forEach((w) => w.nodes.forEach((id) => { const n = N.get(id); if (!n) return; const d = dist(p, pt(n)); if (d < bd) { bd = d; best = w.tags.name; } }));
  return best || '一中商圈';
};
const points = [...N.values()].filter((n) => inArea(pt(n)));
const pick = (type, test, radius, label) => {
  const list = points.filter((n) => test(n.tags || {}));
  const kept = [];
  list.forEach((n) => { const p = pt(n); if (!kept.some((k) => dist(k, p) < radius * 1.2)) kept.push(p); });
  const count = {};
  kept.sort((a, b) => b[0] - a[0]).forEach((p) => {
    const road = n2(roadOf(p)); count[road] = (count[road] || 0) + 1;
    add(type, `${road}${label}${count[road] > 1 ? ` ${count[road]}` : ''}`, { kind: 'circle', center: p, radius });
  });
};
const n2 = (s) => s.replace(/[一二]段$/, '');
pick('crosswalk', (t) => t.highway === 'crossing', 10, '行人穿越道');
pick('busstop', (t) => t.highway === 'bus_stop', 10, '公車站');
pick('hydrant', (t) => t.emergency === 'fire_hydrant', 5, '消防栓');

fs.writeFileSync(path.join(ROOT, 'data/seed/zones.json'), `${JSON.stringify(zones, null, 2)}\n`);
const by = zones.reduce((m, z) => ({ ...m, [z.type]: (m[z.type] || 0) + 1 }), {});
console.log(`zones: ${zones.length}`, by);
console.log('top:', [...zones].sort((a, b) => b.tickets30d - a.tickets30d).slice(0, 3).map((z) => `${z.name} ${z.tickets30d}`).join('｜'));
