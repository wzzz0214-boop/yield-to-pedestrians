// 用法：TDX_CLIENT_ID=... TDX_CLIENT_SECRET=... npm run tdx:check
// 列出臺中市所有停車場的 CarParkID 與名稱，方便把 tdxId 填進 data/seed/parkingLots.json
const tdx = require('../server/tdx');
(async () => {
  if (!tdx.enabled()) { console.log('請先設定 TDX_CLIENT_ID 與 TDX_CLIENT_SECRET'); process.exit(1); }
  const all = await tdx.fetchAll();
  const kw = process.argv[2] || '';
  all.filter((p) => JSON.stringify(p).includes(kw)).slice(0, 50)
    .forEach((p) => console.log(p.CarParkID, p.CarParkName?.Zh_tw, `剩 ${p.AvailableSpaces}/${p.TotalSpaces}`));
})().catch((e) => { console.error(e.message); process.exit(1); });
