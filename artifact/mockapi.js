// =========================================================================
// mockapi.js — claude.ai artifact 版本專用：在瀏覽器裡模擬 Express API
// 網站正式版用 server/api.js（Express + NeDB）；artifact 沒有後端，所以：
// - 熱點、停車場、禁停區：讀 data/seed/*.json
// - 問卷、事件、回報、現勘紀錄：存到 artifact 共享資料庫（db capability），
//   沒登入或沒有寫入權限時，退回只存在這個瀏覽器（localStorage）
// - 強制觀看憑證：在瀏覽器計時（正式版由伺服器計時與驗證）
// =========================================================================
const CENTER = { lat: 24.1495, lng: 120.684 };
const SOURCES = ['tow', 'hotspot', 'lot', 'ticket', 'web'];
const ROLES = ['被拖吊領車', '準備停車的駕駛', '行人', '店家', '其他'];
const IMPACTS = ['sightline', 'forcedRoad', 'cityscape', 'none'];
const EVENT_TYPES = ['scan', 'play', 'complete', 'skip', 'parking_view', 'nav_click', 'ticket_popup', 'survey', 'check_warn', 'check_redirect', 'check_film', 'check_insist'];
const GEOFENCE = { district: '北區', roads: ['三民路', '三民路三段', '一中街', '育才街', '育才北路', '育才南路', '太平路'] };
const FILM_SECONDS = 30;

/* ---------- 小工具 ---------- */
const toRad = (d) => (d * Math.PI) / 180;
function distanceM(a, b) {
  const R = 6371000; const dLat = toRad(b.lat - a.lat); const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}
const int = (v, min = 0, max = 9999) => { const n = Number(v); return Number.isInteger(n) && n >= min && n <= max ? n : null; };
const rid = (n = 16) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('');
const code6 = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
class ApiError extends Error { constructor(status, data) { super('API error'); this.status = status; this.data = data; } }

/* ---------- 本機儲存（可能被瀏覽器擋，一律包 try） ---------- */
const mem = {};
const local = {
  get(k, d) { try { const v = localStorage.getItem('ytp-art-' + k); return v ? JSON.parse(v) : d; } catch { return k in mem ? mem[k] : d; } },
  set(k, v) { try { localStorage.setItem('ytp-art-' + k, JSON.stringify(v)); } catch { mem[k] = v; } },
};

/* ---------- 共享資料庫（artifact db capability） ---------- */
let dbPromise = null;
function getDb() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve) => {
      const use = window.claude?.use;
      if (!use) return resolve(null);
      const t = setTimeout(() => resolve(null), 8000); // 沒回應就當作沒有
      use('db').then((db) => { clearTimeout(t); resolve(db || null); }, () => { clearTimeout(t); resolve(null); });
    });
  }
  return dbPromise;
}
export const storageMode = { shared: null }; // null 未知、true 共享、false 只存本機
async function addRow(col, row) {
  const id = row.id || rid();
  const doc = { ...row, id };
  const db = await getDb();
  if (db) {
    try { await db.doc(`${col}/${id}`).set(doc); storageMode.shared = true; return doc; } catch { storageMode.shared = false; }
  } else storageMode.shared = false;
  const list = local.get(col, []); list.push(doc); local.set(col, list.slice(-2000));
  return doc;
}
async function allRows(col) {
  const mine = local.get(col, []);
  const db = await getDb();
  if (!db) return mine;
  try {
    const snap = await db.collection(col).get();
    const shared = snap.docs.map((d) => d.data());
    const ids = new Set(shared.map((r) => r.id));
    return [...shared, ...mine.filter((r) => !ids.has(r.id))];
  } catch { return mine; }
}

/* ---------- 種子資料 ---------- */
let seedPromise = null;
const loadSeed = () => (seedPromise ||= Promise.all(['hotspots', 'parkingLots', 'zones'].map((n) => fetch(`data/seed/${n}.json`).then((r) => r.json())))
  .then(([hotspots, parkingLots, zones]) => ({
    hotspots: hotspots.map((h) => ({ ...h, _id: h.code })),
    parkingLots: parkingLots.map((l) => ({ ...l, _id: l.code })),
    zones,
  })));

async function hotspotsWithLive() {
  const { hotspots } = await loadSeed();
  const [reports, obs] = await Promise.all([allRows('reports'), allRows('observations')]);
  return hotspots.map((h) => ({
    ...h,
    reports: h.reports + reports.filter((r) => r.hotspot === h.code).length,
    observations: obs.filter((o) => o.hotspot === h.code).sort((a, b) => a.at.localeCompare(b.at)),
  }));
}

function simulate(lot) {
  const now = new Date();
  const hour = (now.getUTCHours() + 8) % 24;
  const day = new Date(now.getTime() + 8 * 3600e3).getUTCDay();
  const peak = day === 0 || day === 6 ? hour >= 14 && hour <= 20 : hour >= 17 && hour <= 19;
  const base = peak ? 0.82 : hour >= 11 && hour <= 13 ? 0.65 : 0.45;
  const seed = [...lot.code].reduce((s, c) => s + c.charCodeAt(0), 0) + Math.floor(now.getTime() / 60000);
  const ratio = Math.min(0.97, Math.max(0.1, base + (((Math.sin(seed) + 1) / 2) * 0.24 - 0.12)));
  return { carFree: Math.round(100 * (1 - ratio)), scooterFree: Math.round(150 * (1 - ratio)), carTotal: null, scooterTotal: null, occupancy: Math.round(ratio * 100), simulated: true };
}
const isCorrect = (impacts) => (impacts.includes('sightline') || impacts.includes('forcedRoad')) && !impacts.includes('none');
const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);

/* ---------- 路由 ---------- */
const routes = [
  ['GET', /^\/api\/hotspots$/, async () => hotspotsWithLive()],
  ['GET', /^\/api\/hotspots\/([^/]+)$/, async (m) => {
    const h = (await hotspotsWithLive()).find((x) => x.code === decodeURIComponent(m[1]));
    if (!h) throw new ApiError(404, { error: '找不到這個熱點' });
    return h;
  }],
  ['POST', /^\/api\/hotspots\/([^/]+)\/report$/, async (m) => {
    const code = decodeURIComponent(m[1]);
    await addRow('reports', { hotspot: code, at: new Date().toISOString() });
    return (await hotspotsWithLive()).find((x) => x.code === code);
  }],
  ['POST', /^\/api\/hotspots\/([^/]+)\/observations$/, async (m, b) => {
    const o = {
      hotspot: decodeURIComponent(m[1]),
      phase: b.phase === 'post' ? 'post' : b.phase === 'pre' ? 'pre' : null,
      date: /^\d{4}-\d{2}-\d{2}$/.test(b.date || '') ? b.date : null,
      slot: b.slot === 'weekend' ? 'weekend' : 'weekday',
      car: int(b.car, 0, 500), scooter: int(b.scooter, 0, 500), pedForced: int(b.pedForced, 0, 500),
      note: String(b.note || '').slice(0, 200), at: new Date().toISOString(),
    };
    if (!o.phase || !o.date || o.car === null || o.scooter === null || o.pedForced === null) throw new ApiError(422, { error: '請完整填寫階段、日期與三項計數（0–500）' });
    await addRow('observations', o);
    return (await hotspotsWithLive()).find((x) => x.code === o.hotspot);
  }],
  ['GET', /^\/api\/parking$/, async (m, b, q) => {
    const lat = Number(q.get('lat')); const lng = Number(q.get('lng'));
    const origin = Number.isFinite(lat) && Number.isFinite(lng) && lat && lng ? { lat, lng } : CENTER;
    const { parkingLots } = await loadSeed();
    const rows = parkingLots.map((r) => { const d = distanceM(origin, r); return { ...r, ...simulate(r), distance: d, walkMin: Math.max(1, Math.round(d / 70)) }; });
    rows.sort(q.get('sort') === 'free' ? (a, c) => (c.carFree + c.scooterFree) - (a.carFree + a.scooterFree) : (a, c) => a.distance - c.distance);
    return { origin, updatedAt: new Date().toISOString(), source: 'simulated', rows };
  }],
  ['GET', /^\/api\/zones$/, async () => ({ simulated: true, source: '示意數據（提案通過後由臺中市政府交通局提供舉發統計）', rows: (await loadSeed()).zones })],
  ['POST', /^\/api\/events$/, async (m, b) => {
    if (!EVENT_TYPES.includes(b.type) || !/^[a-z0-9]{8,32}$/.test(b.sid || '')) return null;
    await addRow('events', { type: b.type, src: SOURCES.includes(b.src) ? b.src : 'web', film: int(b.film, 1, 3), sid: b.sid, at: new Date().toISOString() });
    return null;
  }],
  // 強制觀看：瀏覽器計時（正式版由伺服器計時）
  ['POST', /^\/api\/views\/start$/, async (m, b) => {
    const token = rid(24); const views = local.get('views', {});
    views[token] = { film: int(b.film, 1, 3), src: SOURCES.includes(b.src) ? b.src : 'web', at: Date.now() };
    local.set('views', views);
    return { token, seconds: FILM_SECONDS };
  }],
  ['POST', /^\/api\/views\/complete$/, async (m, b) => {
    const views = local.get('views', {}); const v = views[String(b.token || '')];
    if (!v) throw new ApiError(404, { error: '找不到這次觀看紀錄，請重新播放' });
    if (v.code) return { code: v.code, film: v.film, completedAt: v.completedAt };
    const elapsed = Date.now() - v.at; const min = (FILM_SECONDS - 0.5) * 1000;
    if (elapsed < min) throw new ApiError(409, { error: '影片尚未看完', remaining: Math.ceil((min - elapsed) / 1000) });
    v.code = `V-${code6()}`; v.completedAt = new Date().toISOString(); local.set('views', views);
    return { code: v.code, film: v.film, completedAt: v.completedAt };
  }],
  ['GET', /^\/api\/views\/([^/]+)$/, async (m) => {
    const code = decodeURIComponent(m[1]).toUpperCase();
    const v = Object.values(local.get('views', {})).find((x) => x.code === code);
    if (!v) throw new ApiError(404, { valid: false, error: '查無此觀看憑證' });
    return { valid: true, code: v.code, film: v.film, src: v.src, completedAt: v.completedAt };
  }],
  ['GET', /^\/api\/feedback$/, async (m, b, q) => {
    const limit = Math.min(50, Number(q.get('limit')) || 12);
    const all = (await allRows('feedback')).sort((a, c) => c.createdAt.localeCompare(a.createdAt));
    const byRole = Object.fromEntries(ROLES.map((r) => [r, 0])); const impactCount = Object.fromEntries(IMPACTS.map((k) => [k, 0]));
    let help = 0; let correct = 0; let will = 0; let pledges = 0;
    all.forEach((f) => { byRole[f.role] = (byRole[f.role] || 0) + 1; (f.impacts || []).forEach((k) => { impactCount[k] = (impactCount[k] || 0) + 1; }); help += f.helpful; if (f.correct) correct++; if (f.willPark === 'yes') will++; if (f.pledge) pledges++; });
    const n = all.length;
    return {
      rows: all.filter((f) => f.message).slice(0, limit).map(({ id, role, helpful, message, pledge, createdAt, src }) => ({ _id: id, role, helpful, message, pledge, createdAt, src })),
      stats: { total: n, byRole, impactCount, pledges, helpfulAvg: n ? +(help / n).toFixed(2) : 0, correctRate: n ? Math.round((correct / n) * 100) : 0, willParkRate: n ? Math.round((will / n) * 100) : 0 },
      shared: storageMode.shared,
    };
  }],
  ['POST', /^\/api\/feedback$/, async (m, b) => {
    if (b.website) return { ok: true };
    const impacts = Array.isArray(b.impacts) ? [...new Set(b.impacts.filter((k) => IMPACTS.includes(k)))] : [];
    const errors = {};
    if (!ROLES.includes(b.role)) errors.role = '請選擇你的身分';
    if (!impacts.length) errors.impacts = '至少選一項';
    if (!['yes', 'maybe', 'no'].includes(b.willPark)) errors.willPark = '請選一個';
    const helpful = int(b.helpful, 1, 5); if (!helpful) errors.helpful = '請給 1–5 分';
    const message = typeof b.message === 'string' ? b.message.trim() : '';
    if (message.length > 300) errors.message = '最多 300 字';
    if (Object.keys(errors).length) throw new ApiError(422, { errors });
    const last = local.get('lastFeedback', 0);
    if (Date.now() - last < 20000) throw new ApiError(429, { errors: { form: '送出太快了，20 秒後再試一次' } });
    local.set('lastFeedback', Date.now());
    const doc = await addRow('feedback', { src: SOURCES.includes(b.src) ? b.src : 'web', role: b.role, impacts, correct: isCorrect(impacts), willPark: b.willPark, helpful, message, pledge: Boolean(b.pledge), createdAt: new Date().toISOString() });
    return { _id: doc.id, correct: doc.correct, createdAt: doc.createdAt, shared: storageMode.shared };
  }],
  ['GET', /^\/api\/kpi$/, async () => {
    const [ev, fb, hs] = await Promise.all([allRows('events'), allRows('feedback'), hotspotsWithLive()]);
    const sids = (type, f = () => true) => new Set(ev.filter((e) => e.type === type && f(e)).map((e) => e.sid));
    const n = (t) => ev.filter((e) => e.type === t).length;
    const scans = sids('scan'); const plays = n('play'); const completes = n('complete'); const pv = sids('parking_view');
    const warn = n('check_warn'); const redirect = n('check_redirect');
    return {
      targets: { scans: 1200, completionRate: 65, conversion: 40, parkingUsers: 480, correctRate: 75, reduction: 20 },
      scans: scans.size, plays, completes, completionRate: plays ? Math.round((completes / plays) * 100) : 0,
      parkingUsers: pv.size, conversion: scans.size ? Math.round((pv.size / scans.size) * 100) : 0,
      navClicks: n('nav_click'), skips: n('skip'), certificates: Object.values(local.get('views', {})).filter((v) => v.code).length,
      check: { warn, redirect, film: n('check_film'), insist: n('check_insist'), redirectRate: warn ? Math.round((redirect / warn) * 100) : 0 },
      bySrc: Object.fromEntries(SOURCES.map((s) => [s, sids('scan', (e) => e.src === s).size])),
      byFilm: [1, 2, 3].map((f) => { const p = ev.filter((e) => e.type === 'play' && e.film === f).length; const c = ev.filter((e) => e.type === 'complete' && e.film === f).length; return { film: f, plays: p, completes: c, rate: p ? Math.round((c / p) * 100) : 0 }; }),
      survey: { total: fb.length, correctRate: fb.length ? Math.round((fb.filter((f) => f.correct).length / fb.length) * 100) : 0 },
      reduction: hs.map((h) => {
        const pre = avg(h.observations.filter((o) => o.phase === 'pre').map((o) => o.car + o.scooter));
        const post = avg(h.observations.filter((o) => o.phase === 'post').map((o) => o.car + o.scooter));
        return { code: h.code, name: h.name, pre, post, preCount: h.observations.filter((o) => o.phase === 'pre').length, postCount: h.observations.filter((o) => o.phase === 'post').length, change: pre && post !== null ? Math.round(((pre - post) / pre) * 100) : null };
      }),
      shared: storageMode.shared,
    };
  }],
  ['GET', /^\/api\/geofence$/, async (m, b, q) => {
    const district = String(q.get('district') || ''); const road = String(q.get('road') || '');
    const inside = district === GEOFENCE.district && GEOFENCE.roads.some((r) => road.startsWith(r));
    return { inside, rule: GEOFENCE, reason: inside ? '違規地點屬一中商圈指定路段：繳費前須完整觀看 30 秒情境同理短影音，取得觀看憑證後才能繳費。' : '不在一中商圈指定路段，免觀看，直接繳費。' };
  }],
  ['GET', /^\/api\/stats$/, async () => {
    const [{ hotspots, parkingLots }, fb, ev] = await Promise.all([loadSeed(), allRows('feedback'), allRows('events')]);
    return { hotspots: hotspots.length, parkingLots: parkingLots.length, feedback: fb.length, scans: new Set(ev.filter((e) => e.type === 'scan').map((e) => e.sid)).size };
  }],
];

export async function mockApi(url, opts = {}) {
  const u = new URL(url, location.href);
  const path = u.pathname.replace(/^.*?(\/api\/)/, '/api/');
  const method = (opts.method || 'GET').toUpperCase();
  const body = typeof opts.body === 'string' ? JSON.parse(opts.body || '{}') : (opts.body || {});
  for (const [m, re, fn] of routes) {
    const hit = method === m && re.exec(path);
    if (hit) return fn(hit, body, u.searchParams);
  }
  throw new ApiError(404, { error: 'Not found' });
}
