// 交通部 TDX 停車場即時剩餘車位（選用）
// 設定環境變數 TDX_CLIENT_ID / TDX_CLIENT_SECRET，並在 data/seed/parkingLots.json 填入各停車場的 tdxId（TDX 的 CarParkID）後啟用。
// 沒有設定時回傳空物件，API 會改用模擬值並標示 source: 'simulated'。
// ⚠ 尚未以真實帳號實測：申請到帳號後請先用 `npm run tdx:check` 確認欄位格式。
const TOKEN_URL = 'https://tdx.transportdata.tw/auth/realms/TDXConnect/protocol/openid-connect/token';
const AVAIL_URL = 'https://tdx.transportdata.tw/api/basic/v1/Parking/OffStreet/ParkingAvailability/City/Taichung?%24format=JSON';

let token = null; let tokenExp = 0;
let cache = null; let cacheAt = 0;

const enabled = () => Boolean(process.env.TDX_CLIENT_ID && process.env.TDX_CLIENT_SECRET);

async function getToken() {
  if (token && Date.now() < tokenExp) return token;
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'client_credentials', client_id: process.env.TDX_CLIENT_ID, client_secret: process.env.TDX_CLIENT_SECRET }),
  });
  if (!res.ok) throw new Error(`TDX token ${res.status}`);
  const j = await res.json();
  token = j.access_token;
  tokenExp = Date.now() + (j.expires_in - 60) * 1000;
  return token;
}

async function fetchAll() {
  if (cache && Date.now() - cacheAt < 60000) return cache; // 每分鐘更新一次
  const res = await fetch(AVAIL_URL, { headers: { Authorization: `Bearer ${await getToken()}` } });
  if (!res.ok) throw new Error(`TDX availability ${res.status}`);
  const j = await res.json();
  cache = j.ParkingAvailabilities || [];
  cacheAt = Date.now();
  return cache;
}

// 回傳 { [tdxId]: { carFree, scooterFree, carTotal, scooterTotal, occupancy, simulated:false } }
async function availability(lots) {
  const ids = lots.map((l) => l.tdxId).filter(Boolean);
  if (!enabled() || !ids.length) return {};
  const all = await fetchAll();
  const out = {};
  all.filter((p) => ids.includes(p.CarParkID)).forEach((p) => {
    const by = (t) => (p.Availabilities || []).find((a) => a.SpaceType === t);
    const car = by(1); const scooter = by(2); // SpaceType：1 汽車、2 機車（依 TDX 文件，啟用前請確認）
    const carTotal = car ? car.NumberOfSpaces : p.TotalSpaces;
    const carFree = car ? car.AvailableSpaces : p.AvailableSpaces;
    out[p.CarParkID] = {
      carFree: Math.max(0, carFree ?? 0), carTotal: carTotal ?? null,
      scooterFree: scooter ? Math.max(0, scooter.AvailableSpaces) : 0, scooterTotal: scooter ? scooter.NumberOfSpaces : null,
      occupancy: carTotal ? Math.round((1 - carFree / carTotal) * 100) : null,
      simulated: false,
    };
  });
  return out;
}

module.exports = { availability, fetchAll, enabled };
