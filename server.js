const path = require('path');
const express = require('express');
const compression = require('compression');
const { init } = require('./server/db');
const api = require('./server/api');
const sec = require('./server/security');

const app = express();
const PORT = process.env.PORT || 3000;
const nm = (p) => path.join(__dirname, 'node_modules', p);
const cache = { maxAge: '7d', immutable: true };

app.set('trust proxy', 1); // Render 在 proxy 後面
app.disable('x-powered-by');
app.use(sec.securityHeaders());
app.use(sec.permissionsPolicy);
app.use(compression());
app.use(express.json({ limit: '20kb' }));

// 前端函式庫直接從 node_modules 提供（不用 CDN、不用打包工具）
app.use('/vendor/vue', express.static(nm('vue/dist'), cache));
app.use('/vendor/three', express.static(nm('three/build'), cache));
app.use('/vendor/three-addons', express.static(nm('three/examples/jsm'), cache));
app.use('/vendor/leaflet', express.static(nm('leaflet/dist'), cache));
app.use('/vendor/lenis', express.static(nm('lenis/dist'), cache));
app.use('/vendor/qrcode', express.static(nm('qrcode-generator/dist'), cache));
app.use('/vendor/fontsource', express.static(nm('@fontsource'), cache));
app.use('/vendor/gsap', express.static(nm('gsap/dist'), cache));

app.use('/api', sec.noStore);
app.post('/api/events', sec.eventLimiter);
app.post('/api/*splat', (req, res, next) => (req.path === '/api/events' ? next() : sec.writeLimiter(req, res, next)));
app.use('/api', sec.readLimiter);
app.use('/api', api);
// ZAP 掃描報告（報告本身用 inline 樣式，所以這個檔案單獨給一個只允許樣式、不允許任何 script 的 CSP）
app.get(['/security/zap-report.html', '/security/zap-report-before.html'], (req, res) => {
  res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; img-src data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
  res.sendFile(path.join(__dirname, 'security', path.basename(req.path)));
});
// 網站自己的檔案：每次向伺服器確認是否有新版（ETag，沒改就回 304），改版後使用者立刻拿到新程式
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'], setHeaders: (res) => res.setHeader('Cache-Control', 'no-cache') }));

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));
app.use((req, res) => res.status(404).sendFile(path.join(__dirname, 'public', '404.html')));
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed' || err.type === 'entity.too.large') return res.status(400).json({ error: '請求格式錯誤' });
  console.error(err);
  res.status(500).json({ error: '伺服器出了點問題' });
});

init().then(() => {
  app.listen(PORT, () => console.log(`讓路給行人 → http://localhost:${PORT}`));
});
