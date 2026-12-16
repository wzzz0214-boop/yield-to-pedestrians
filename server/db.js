// NeDB 資料層：三個 collection — hotspots / parkingLots / feedback
const path = require('path');
const fs = require('fs');
const Datastore = require('@seald-io/nedb');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data', 'db');
fs.mkdirSync(DATA_DIR, { recursive: true });

const make = (name) => new Datastore({ filename: path.join(DATA_DIR, `${name}.db`), autoload: false, timestampData: true });

const db = {
  hotspots: make('hotspots'),
  parkingLots: make('parkingLots'),
  feedback: make('feedback'),
  zones: make('zones'),   // 禁停區（停車前檢查地圖）：罰單數為示意數據
  events: make('events'), // 去識別化流量事件（掃碼、播放、完播、查詢車位）
};

async function seedIfEmpty(store, file) {
  const count = await store.countAsync({});
  if (count > 0) return 0;
  const rows = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'seed', file), 'utf8'));
  await store.insertAsync(rows);
  return rows.length;
}

async function init() {
  await Promise.all(Object.values(db).map((s) => s.loadDatabaseAsync()));
  await db.hotspots.ensureIndexAsync({ fieldName: 'code', unique: true });
  await db.parkingLots.ensureIndexAsync({ fieldName: 'code', unique: true });
  const a = await seedIfEmpty(db.hotspots, 'hotspots.json');
  const b = await seedIfEmpty(db.parkingLots, 'parkingLots.json');
  await seedIfEmpty(db.zones, 'zones.json');
  if (a || b) console.log(`[db] seeded hotspots=${a} parkingLots=${b}`);
  // 每天壓縮一次資料檔，避免 append-only 檔案無限長大
  Object.values(db).forEach((s) => s.setAutocompactionInterval(24 * 60 * 60 * 1000));
}

module.exports = { db, init };
