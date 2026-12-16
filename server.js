const path = require('path');
const express = require('express');
const compression = require('compression');
const { init } = require('./server/db');
const api = require('./server/api');

const app = express();
const PORT = process.env.PORT || 3000;
const nm = (p) => path.join(__dirname, 'node_modules', p);
const cache = { maxAge: '7d', immutable: true };

app.set('trust proxy', 1); // Render 在 proxy 後面
app.disable('x-powered-by');
app.use(compression());
app.use(express.json({ limit: '20kb' }));

// 前端函式庫直接從 node_modules 提供（不用 CDN、不用打包工具）
app.use('/vendor/vue', express.static(nm('vue/dist'), cache));
app.use('/vendor/three', express.static(nm('three/build'), cache));
app.use('/vendor/three-addons', express.static(nm('three/examples/jsm'), cache));
app.use('/vendor/leaflet', express.static(nm('leaflet/dist'), cache));
app.use('/vendor/lenis', express.static(nm('lenis/dist'), cache));
app.use('/vendor/qrcode', express.static(nm('qrcode-generator/dist'), cache));
app.use('/vendor/gsap', express.static(nm('gsap/dist'), cache));

app.use('/api', api);
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'], maxAge: '1h' }));

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));
app.use((req, res) => res.status(404).sendFile(path.join(__dirname, 'public', '404.html')));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: '伺服器出了點問題' });
});

init().then(() => {
  app.listen(PORT, () => console.log(`讓路給行人 → http://localhost:${PORT}`));
});
