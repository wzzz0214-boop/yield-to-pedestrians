const express = require('express');
const { db } = require('./db');

const router = express.Router();
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

// 一中商圈中心點（臺中一中附近）
const CENTER = { lat: 24.1494, lng: 120.6853 };
const toRad = (d) => (d * Math.PI) / 180;
function distanceM(a, b) {
  const R = 6371000;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

// 以時間產生「模擬即時」剩餘車位（尚未串接 TDX 之前的替代方案）
function simulateAvailability(lot) {
  const now = new Date();
  const hour = (now.getUTCHours() + 8) % 24; // 台灣時間
  const busy = hour >= 18 && hour <= 22 ? 0.85 : hour >= 11 && hour <= 13 ? 0.7 : 0.45;
  const seed = [...lot.code].reduce((s, c) => s + c.charCodeAt(0), 0) + Math.floor(now.getTime() / 300000);
  const jitter = ((Math.sin(seed) + 1) / 2) * 0.25 - 0.12;
  const ratio = Math.min(0.98, Math.max(0.05, busy + jitter));
  const free = (n) => Math.max(0, Math.round(n * (1 - ratio)));
  return { carFree: free(lot.carSpaces), scooterFree: free(lot.scooterSpaces), occupancy: Math.round(ratio * 100) };
}

/* ---------- hotspots ---------- */
router.get('/hotspots', wrap(async (req, res) => {
  const q = {};
  if (req.query.severity) q.severity = Number(req.query.severity);
  if (req.query.vehicle) q.vehicles = req.query.vehicle;
  const rows = await db.hotspots.findAsync(q).sort({ reports: -1 });
  res.json(rows);
}));

router.get('/hotspots/:id', wrap(async (req, res) => {
  const row = await db.hotspots.findOneAsync({ $or: [{ _id: req.params.id }, { code: req.params.id }] });
  if (!row) return res.status(404).json({ error: '找不到這個熱點' });
  res.json(row);
}));

// 「我也看到了」— 回報次數 +1
router.post('/hotspots/:id/report', wrap(async (req, res) => {
  const n = await db.hotspots.updateAsync({ _id: req.params.id }, { $inc: { reports: 1 } }, { returnUpdatedDocs: true });
  if (!n.numAffected) return res.status(404).json({ error: '找不到這個熱點' });
  res.json(n.affectedDocuments);
}));

/* ---------- parking lots ---------- */
router.get('/parking', wrap(async (req, res) => {
  const origin = req.query.lat && req.query.lng ? { lat: Number(req.query.lat), lng: Number(req.query.lng) } : CENTER;
  let rows = await db.parkingLots.findAsync({});
  rows = rows.map((r) => {
    const d = distanceM(origin, r);
    return { ...r, ...simulateAvailability(r), distance: d, walkMin: Math.max(1, Math.round(d / 75)) };
  });
  if (req.query.type) rows = rows.filter((r) => r.type === req.query.type || r.type === '汽機車');
  const sorters = {
    distance: (a, b) => a.distance - b.distance,
    price: (a, b) => a.ratePerHour - b.ratePerHour,
    free: (a, b) => (b.carFree + b.scooterFree) - (a.carFree + a.scooterFree),
  };
  rows.sort(sorters[req.query.sort] || sorters.distance);
  res.json({ origin, updatedAt: new Date().toISOString(), simulated: true, rows });
}));

/* ---------- feedback ---------- */
const ROLES = ['學生', '居民', '店家', '駕駛', '路過的人'];
router.get('/feedback', wrap(async (req, res) => {
  const limit = Math.min(50, Number(req.query.limit) || 12);
  const rows = await db.feedback.findAsync({}, { ip: 0 }).sort({ createdAt: -1 }).limit(limit);
  const all = await db.feedback.findAsync({}, { rating: 1, role: 1, pledge: 1 });
  const byRole = Object.fromEntries(ROLES.map((r) => [r, 0]));
  let sum = 0; let pledges = 0;
  all.forEach((f) => { sum += f.rating; byRole[f.role] = (byRole[f.role] || 0) + 1; if (f.pledge) pledges++; });
  res.json({
    rows,
    stats: { total: all.length, avg: all.length ? +(sum / all.length).toFixed(2) : 0, byRole, pledges },
  });
}));

const recent = new Map(); // 簡易防洗版：同 IP 30 秒一次
router.post('/feedback', wrap(async (req, res) => {
  const { name = '', role, rating, hotspot = '', message = '', pledge = false, website = '' } = req.body || {};
  if (website) return res.status(201).json({ ok: true }); // honeypot
  const errors = {};
  if (!ROLES.includes(role)) errors.role = '請選擇身分';
  const r = Number(rating);
  if (!Number.isInteger(r) || r < 1 || r > 5) errors.rating = '請給 1–5 分';
  if (typeof message !== 'string' || message.trim().length < 4) errors.message = '至少寫 4 個字吧';
  if (message.length > 500) errors.message = '最多 500 字';
  if (Object.keys(errors).length) return res.status(422).json({ errors });

  const ip = req.ip;
  const last = recent.get(ip) || 0;
  if (Date.now() - last < 30000) return res.status(429).json({ errors: { form: '送出太快了，30 秒後再試一次' } });
  recent.set(ip, Date.now());

  const doc = await db.feedback.insertAsync({
    name: String(name).trim().slice(0, 20) || '匿名行人',
    role, rating: r,
    hotspot: String(hotspot).slice(0, 10),
    message: message.trim(),
    pledge: Boolean(pledge),
  });
  res.status(201).json(doc);
}));

/* ---------- stats (首頁) ---------- */
router.get('/stats', wrap(async (req, res) => {
  const hs = await db.hotspots.findAsync({});
  const lots = await db.parkingLots.findAsync({});
  const fb = await db.feedback.countAsync({});
  res.json({
    hotspots: hs.length,
    reports: hs.reduce((s, h) => s + h.reports, 0),
    severe: hs.filter((h) => h.severity === 3).length,
    parkingSpaces: lots.reduce((s, l) => s + l.carSpaces + l.scooterSpaces, 0),
    feedback: fb,
  });
}));

module.exports = router;
