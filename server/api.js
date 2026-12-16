const express = require('express');
const { db } = require('./db');
const tdx = require('./tdx');

const router = express.Router();
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

// 企劃書研究範圍圓心：一中街 × 育才街口（近似座標，請依現勘校正）
const CENTER = { lat: 24.1495, lng: 120.6840 };
const SOURCES = ['tow', 'hotspot', 'lot', 'ticket', 'web']; // 保管場、熱點告示牌、停車場入口、罰單頁、網站
const toRad = (d) => (d * Math.PI) / 180;
function distanceM(a, b) {
  const R = 6371000;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}
const int = (v, min = 0, max = 9999) => { const n = Number(v); return Number.isInteger(n) && n >= min && n <= max ? n : null; };

/* ---------- 模擬剩餘車位（未串接 TDX 時） ---------- */
function simulate(lot) {
  const now = new Date();
  const hour = (now.getUTCHours() + 8) % 24;
  const day = new Date(now.getTime() + 8 * 3600e3).getUTCDay();
  const weekend = day === 0 || day === 6;
  const peak = weekend ? hour >= 14 && hour <= 20 : hour >= 17 && hour <= 19;
  const base = peak ? 0.82 : hour >= 11 && hour <= 13 ? 0.65 : 0.45;
  const seed = [...lot.code].reduce((s, c) => s + c.charCodeAt(0), 0) + Math.floor(now.getTime() / 60000);
  const ratio = Math.min(0.97, Math.max(0.1, base + (((Math.sin(seed) + 1) / 2) * 0.24 - 0.12)));
  const nominal = { car: 100, scooter: 150 }; // 只用來產生示意數字，不對外顯示總量
  return {
    carFree: Math.round(nominal.car * (1 - ratio)),
    scooterFree: Math.round(nominal.scooter * (1 - ratio)),
    carTotal: null, scooterTotal: null,
    occupancy: Math.round(ratio * 100),
    simulated: true,
  };
}

/* ======================= hotspots ======================= */
router.get('/hotspots', wrap(async (req, res) => {
  res.json(await db.hotspots.findAsync({}).sort({ code: 1 }));
}));

router.get('/hotspots/:id', wrap(async (req, res) => {
  const row = await db.hotspots.findOneAsync({ $or: [{ _id: req.params.id }, { code: req.params.id }] });
  if (!row) return res.status(404).json({ error: '找不到這個熱點' });
  res.json(row);
}));

// 「我也看到了」— 民眾回報 +1
router.post('/hotspots/:id/report', wrap(async (req, res) => {
  const n = await db.hotspots.updateAsync({ _id: req.params.id }, { $inc: { reports: 1 } }, { returnUpdatedDocs: true });
  if (!n.numAffected) return res.status(404).json({ error: '找不到這個熱點' });
  res.json(n.affectedDocuments);
}));

// 現勘紀錄（附錄四：前測 / 後測）— 寫進熱點文件的 observations 陣列
router.post('/hotspots/:id/observations', wrap(async (req, res) => {
  const b = req.body || {};
  const obs = {
    phase: b.phase === 'post' ? 'post' : b.phase === 'pre' ? 'pre' : null,
    date: /^\d{4}-\d{2}-\d{2}$/.test(b.date || '') ? b.date : null,
    slot: b.slot === 'weekend' ? 'weekend' : 'weekday',
    car: int(b.car, 0, 500), scooter: int(b.scooter, 0, 500), pedForced: int(b.pedForced, 0, 500),
    note: String(b.note || '').slice(0, 200),
    at: new Date(),
  };
  if (!obs.phase || !obs.date || obs.car === null || obs.scooter === null || obs.pedForced === null) {
    return res.status(422).json({ error: '請完整填寫階段、日期與三項計數（0–500）' });
  }
  const n = await db.hotspots.updateAsync({ _id: req.params.id }, { $push: { observations: obs } }, { returnUpdatedDocs: true });
  if (!n.numAffected) return res.status(404).json({ error: '找不到這個熱點' });
  res.status(201).json(n.affectedDocuments);
}));

/* ======================= parking ======================= */
router.get('/parking', wrap(async (req, res) => {
  const lat = Number(req.query.lat); const lng = Number(req.query.lng);
  const origin = Number.isFinite(lat) && Number.isFinite(lng) && lat && lng ? { lat, lng } : CENTER;
  const lots = await db.parkingLots.findAsync({});
  const live = await tdx.availability(lots).catch(() => ({}));
  const rows = lots.map((r) => {
    const d = distanceM(origin, r);
    const avail = live[r.tdxId] || simulate(r);
    return { ...r, ...avail, distance: d, walkMin: Math.max(1, Math.round(d / 70)) };
  });
  const sorters = {
    distance: (a, b) => a.distance - b.distance,
    free: (a, b) => (b.carFree + b.scooterFree) - (a.carFree + a.scooterFree),
  };
  rows.sort(sorters[req.query.sort] || sorters.distance);
  res.json({ origin, updatedAt: new Date().toISOString(), source: Object.keys(live).length ? 'TDX' : 'simulated', rows });
}));

/* ======================= zones（停車前檢查地圖） ======================= */
// 禁停區範圍為依現場標線推估的示意範圍；罰單數為示意數據（提案通過後改接交通局舉發資料）
router.get('/zones', wrap(async (req, res) => {
  const rows = await db.zones.findAsync({}, { createdAt: 0, updatedAt: 0 }).sort({ code: 1 });
  res.json({ simulated: true, source: '示意數據（提案通過後由臺中市政府交通局提供舉發統計）', rows });
}));

/* ======================= events（去識別化流量） ======================= */
const EVENT_TYPES = ['scan', 'play', 'complete', 'skip', 'parking_view', 'nav_click', 'ticket_popup', 'survey',
  'check_warn', 'check_redirect', 'check_film', 'check_insist']; // check_*：停車前檢查地圖
router.post('/events', wrap(async (req, res) => {
  const { type, src, film, sid } = req.body || {};
  if (!EVENT_TYPES.includes(type) || !/^[a-z0-9]{8,32}$/.test(sid || '')) return res.status(204).end();
  // 不存 IP、不存 User-Agent；sid 為瀏覽器端隨機產生、只存在 sessionStorage
  await db.events.insertAsync({ type, src: SOURCES.includes(src) ? src : 'web', film: int(film, 1, 3), sid, at: new Date() });
  res.status(204).end();
}));

/* ======================= views（繳費前強制觀看） ======================= */
// 需要繳費的情境（保管場領車、罰單繳費）必須完整看完 30 秒才能繼續：
// 開始播放取得 token → 伺服器確認實際經過 ≥ 29.5 秒才核發觀看憑證 → 繳費步驟向伺服器驗證憑證
const FILM_SECONDS = 30;
const MIN_WATCH_MS = (FILM_SECONDS - 0.5) * 1000;
const rand = (n) => Array.from({ length: n }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');

router.post('/views/start', wrap(async (req, res) => {
  const { film, src, sid } = req.body || {};
  const token = rand(24);
  await db.events.insertAsync({ type: 'view_start', token, film: int(film, 1, 3), src: SOURCES.includes(src) ? src : 'web', sid: /^[a-z0-9]{8,32}$/.test(sid || '') ? sid : null, at: new Date() });
  res.status(201).json({ token, seconds: FILM_SECONDS });
}));

router.post('/views/complete', wrap(async (req, res) => {
  const token = String((req.body || {}).token || '');
  const start = await db.events.findOneAsync({ type: 'view_start', token });
  if (!start) return res.status(404).json({ error: '找不到這次觀看紀錄，請重新播放' });
  if (start.code) return res.json({ code: start.code, film: start.film, completedAt: start.completedAt });
  const elapsed = Date.now() - new Date(start.at).getTime();
  if (elapsed < MIN_WATCH_MS) return res.status(409).json({ error: '影片尚未看完', remaining: Math.ceil((MIN_WATCH_MS - elapsed) / 1000) });
  const code = `V-${rand(6)}`;
  const completedAt = new Date();
  await db.events.updateAsync({ _id: start._id }, { $set: { code, completedAt } });
  res.json({ code, film: start.film, completedAt });
}));

router.get('/views/:code', wrap(async (req, res) => {
  const v = await db.events.findOneAsync({ type: 'view_start', code: String(req.params.code).toUpperCase() });
  if (!v) return res.status(404).json({ valid: false, error: '查無此觀看憑證' });
  res.json({ valid: true, code: v.code, film: v.film, src: v.src, completedAt: v.completedAt });
}));

/* ======================= feedback（不記名認知問卷） ======================= */
const ROLES = ['被拖吊領車', '準備停車的駕駛', '行人', '店家', '其他'];
const IMPACTS = ['sightline', 'forcedRoad', 'cityscape', 'none'];
const isCorrect = (impacts) => (impacts.includes('sightline') || impacts.includes('forcedRoad')) && !impacts.includes('none');

router.get('/feedback', wrap(async (req, res) => {
  const limit = Math.min(50, Number(req.query.limit) || 12);
  const rows = await db.feedback.findAsync({ message: { $ne: '' } }, { role: 1, helpful: 1, message: 1, pledge: 1, createdAt: 1, src: 1 })
    .sort({ createdAt: -1 }).limit(limit);
  const all = await db.feedback.findAsync({});
  const byRole = Object.fromEntries(ROLES.map((r) => [r, 0]));
  const impactCount = Object.fromEntries(IMPACTS.map((k) => [k, 0]));
  let helpfulSum = 0; let correct = 0; let willPark = 0; let pledges = 0;
  all.forEach((f) => {
    byRole[f.role] = (byRole[f.role] || 0) + 1;
    (f.impacts || []).forEach((k) => { impactCount[k] = (impactCount[k] || 0) + 1; });
    helpfulSum += f.helpful; if (f.correct) correct++; if (f.willPark === 'yes') willPark++; if (f.pledge) pledges++;
  });
  const n = all.length;
  res.json({
    rows,
    stats: {
      total: n, byRole, impactCount, pledges,
      helpfulAvg: n ? +(helpfulSum / n).toFixed(2) : 0,
      correctRate: n ? Math.round((correct / n) * 100) : 0,
      willParkRate: n ? Math.round((willPark / n) * 100) : 0,
    },
  });
}));

const recent = new Map();
router.post('/feedback', wrap(async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.status(201).json({ ok: true }); // honeypot
  const impacts = Array.isArray(b.impacts) ? [...new Set(b.impacts.filter((k) => IMPACTS.includes(k)))] : [];
  const errors = {};
  if (!ROLES.includes(b.role)) errors.role = '請選擇你的身分';
  if (!impacts.length) errors.impacts = '至少選一項';
  if (!['yes', 'maybe', 'no'].includes(b.willPark)) errors.willPark = '請選一個';
  const helpful = int(b.helpful, 1, 5);
  if (!helpful) errors.helpful = '請給 1–5 分';
  const message = typeof b.message === 'string' ? b.message.trim() : '';
  if (message.length > 300) errors.message = '最多 300 字';
  if (Object.keys(errors).length) return res.status(422).json({ errors });

  const key = req.ip;
  if (Date.now() - (recent.get(key) || 0) < 20000) return res.status(429).json({ errors: { form: '送出太快了，20 秒後再試一次' } });
  recent.set(key, Date.now());

  const doc = await db.feedback.insertAsync({
    src: SOURCES.includes(b.src) ? b.src : 'web',
    role: b.role, impacts, correct: isCorrect(impacts), willPark: b.willPark, helpful,
    message, pledge: Boolean(b.pledge),
  });
  res.status(201).json({ _id: doc._id, correct: doc.correct, createdAt: doc.createdAt });
}));

/* ======================= KPI（成效儀表板） ======================= */
router.get('/kpi', wrap(async (req, res) => {
  const ev = await db.events.findAsync({});
  const sids = (type, filter = () => true) => new Set(ev.filter((e) => e.type === type && filter(e)).map((e) => e.sid));
  const scans = sids('scan');
  const plays = ev.filter((e) => e.type === 'play').length;
  const completes = ev.filter((e) => e.type === 'complete').length;
  const parkingViews = sids('parking_view');
  const bySrc = Object.fromEntries(SOURCES.map((s) => [s, sids('scan', (e) => e.src === s).size]));
  const byFilm = [1, 2, 3].map((f) => {
    const p = ev.filter((e) => e.type === 'play' && e.film === f).length;
    const c = ev.filter((e) => e.type === 'complete' && e.film === f).length;
    return { film: f, plays: p, completes: c, rate: p ? Math.round((c / p) * 100) : 0 };
  });
  const fb = await db.feedback.findAsync({});
  const hs = await db.hotspots.findAsync({}).sort({ code: 1 });
  const avg = (arr) => (arr.length ? arr.reduce((s, x) => s + x, 0) / arr.length : null);
  const reduction = hs.map((h) => {
    const pre = avg((h.observations || []).filter((o) => o.phase === 'pre').map((o) => o.car + o.scooter));
    const post = avg((h.observations || []).filter((o) => o.phase === 'post').map((o) => o.car + o.scooter));
    return {
      code: h.code, name: h.name, pre, post,
      preCount: (h.observations || []).filter((o) => o.phase === 'pre').length,
      postCount: (h.observations || []).filter((o) => o.phase === 'post').length,
      change: pre && post !== null ? Math.round(((pre - post) / pre) * 100) : null,
    };
  });
  res.json({
    targets: { scans: 1200, completionRate: 65, conversion: 40, parkingUsers: 480, correctRate: 75, reduction: 20 },
    scans: scans.size,
    plays, completes,
    completionRate: plays ? Math.round((completes / plays) * 100) : 0,
    parkingUsers: parkingViews.size,
    conversion: scans.size ? Math.round((parkingViews.size / scans.size) * 100) : 0,
    navClicks: ev.filter((e) => e.type === 'nav_click').length,
    certificates: ev.filter((e) => e.type === 'view_start' && e.code).length,
    check: (() => {
      const n = (t) => ev.filter((e) => e.type === t).length;
      const warn = n('check_warn'); const redirect = n('check_redirect');
      return { warn, redirect, film: n('check_film'), insist: n('check_insist'), redirectRate: warn ? Math.round((redirect / warn) * 100) : 0 };
    })(),
    skips: ev.filter((e) => e.type === 'skip').length,
    bySrc, byFilm,
    survey: { total: fb.length, correctRate: fb.length ? Math.round((fb.filter((f) => f.correct).length / fb.length) * 100) : 0 },
    reduction,
  });
}));

/* ======================= geofence（中長期：罰單地點判定） ======================= */
// 僅「違規地點代碼」屬北區一中商圈指定路段（三民路、一中街、育才街、太平路）的罰單，繳費前須強制觀看
const GEOFENCE = { district: '北區', roads: ['三民路', '三民路三段', '一中街', '育才街', '育才北路', '育才南路', '太平路'] };
router.get('/geofence', (req, res) => {
  const district = String(req.query.district || '');
  const road = String(req.query.road || '');
  const inside = district === GEOFENCE.district && GEOFENCE.roads.some((r) => road.startsWith(r));
  res.json({ inside, rule: GEOFENCE, reason: inside ? '違規地點屬一中商圈指定路段：繳費前須完整觀看 30 秒情境同理短影音，取得觀看憑證後才能繳費。' : '不在一中商圈指定路段，免觀看，直接繳費。' });
});

/* ======================= stats（首頁） ======================= */
router.get('/stats', wrap(async (req, res) => {
  const [hotspots, lots, feedback, scans] = await Promise.all([
    db.hotspots.countAsync({}), db.parkingLots.countAsync({}), db.feedback.countAsync({}),
    db.events.findAsync({ type: 'scan' }),
  ]);
  res.json({ hotspots, parkingLots: lots, feedback, scans: new Set(scans.map((e) => e.sid)).size });
}));

module.exports = router;
