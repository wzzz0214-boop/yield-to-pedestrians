// 產生 claude.ai artifact 版本（dist-artifact/）：靜態檔案＋瀏覽器內模擬 API
// 用法：npm run build && node scripts/build-artifact.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PUB = path.join(ROOT, 'public');
const OUT = path.join(ROOT, 'dist-artifact');
const NM = (p) => path.join(ROOT, 'node_modules', p);
const PAGES = ['check', 'scan', 'map', 'parking', 'video', 'feedback', 'dashboard', 'about', 'ticket-demo', 'qr', '404'];

fs.rmSync(OUT, { recursive: true, force: true });
const copy = (src, dst) => { fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.copyFileSync(src, dst); };
function copyDir(src, dst, skip = () => false) {
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name); const d = path.join(dst, e.name);
    if (skip(s)) continue;
    if (e.isDirectory()) copyDir(s, d, skip); else copy(s, d);
  }
}

/* 1. 網站檔案、種子資料、ZAP 報告 */
copyDir(PUB, OUT, (p) => /(^|\/)(sw\.js|manifest\.webmanifest)$/.test(p));
for (const f of ['hotspots', 'parkingLots', 'zones']) copy(path.join(ROOT, 'data/seed', `${f}.json`), path.join(OUT, 'data/seed', `${f}.json`));
copy(path.join(ROOT, 'artifact/mockapi.js'), path.join(OUT, 'js/mockapi.js'));

/* 2. 函式庫：改由 jsDelivr 載入（版本固定，皆為發布兩週以上的版本），不放進 artifact */
const CDN = 'https://cdn.jsdelivr.net/npm/';
const VENDOR = {
  '/vendor/vue/': `${CDN}vue@3.5.47/dist/`,
  '/vendor/three/': `${CDN}three@0.187.0/build/`,
  '/vendor/three-addons/': `${CDN}three@0.187.0/examples/jsm/`,
  '/vendor/leaflet/': `${CDN}leaflet@1.9.4/dist/`,
  '/vendor/gsap/': `${CDN}gsap@3.15.1/dist/`,
  '/vendor/lenis/': `${CDN}lenis@1.3.30/dist/`,
  '/vendor/qrcode/': `${CDN}qrcode-generator@2.0.4/dist/`,
};
const toCdn = (str) => Object.entries(VENDOR).reduce((acc, [k, v]) => acc.split(k).join(v), str);
const addons = { size: 'CDN' };

/* 3. 字型：artifact 允許 Google Fonts */
fs.writeFileSync(path.join(OUT, 'css/fonts.css'), "@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+TC:wght@400;500;700;900&display=swap');\n");

/* 4. 路徑改寫：絕對路徑 → 相對路徑；頁面路由 → .html */
const pageRe = new RegExp(`(['"\`])\\/(${PAGES.join('|')})(?=[?#'"\`$])`, 'g');
const fixStrings = (s) => s
  .replace(pageRe, '$1$2.html')
  .replace(/(['"`])\/(?=['"`])/g, '$1index.html')
  .replace(/(['"`])\/(?=(css|js|img|data|vendor|media|security)\/)/g, '$1');
function walkFiles(dir, fn) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) { if (!/vendor|security|data/.test(path.relative(OUT, p).split(path.sep)[0])) walkFiles(p, fn); } else fn(p); } }

const SEARCH = '<meta name="claude:search" content="讓路給行人：臺中一中商圈違停改善與道安教育的互動網站。可以拖曳車子體驗停車前檢查地圖、看 30 秒情境同理短影音、查詢合法停車場、填不記名問卷與看成效儀表板。深色柏油配紅白道路標線風格，含 3D 路口與互動地圖。">';
const SHIM = '<script>(function(){function m(){var d={};return{getItem:function(k){return k in d?d[k]:null},setItem:function(k,v){d[k]=String(v)},removeItem:function(k){delete d[k]},clear:function(){d={}},key:function(i){return Object.keys(d)[i]||null},get length(){return Object.keys(d).length}}}["localStorage","sessionStorage"].forEach(function(n){try{var s=window[n];s.setItem("__t","1");s.removeItem("__t")}catch(e){try{Object.defineProperty(window,n,{value:m(),configurable:true})}catch(_){}}})})();</script>';

walkFiles(OUT, (file) => {
  const ext = path.extname(file);
  let s = fs.readFileSync(file, 'utf8');
  if (ext === '.js' || ext === '.html') s = toCdn(s);
  if (ext === '.js') {
    s = s.replace(/(from\s*|import\s*)(['"])\/vendor\//g, '$1$2../vendor/').replace(/(from\s*|import\s*)(['"])\/js\//g, '$1$2./');
    s = fixStrings(s);
  } else if (ext === '.html') {
    s = s.replace(/(href|src)="\/(?=[^"]*)/g, (m0, attr) => `${attr}="/`); // 保留，下面統一處理
    s = s.replace(/(href|src)="\/([^"]*)"/g, (m0, attr, rest) => {
      const [p, tail = ''] = rest.split(/(?=[?#])/);
      if (p === '') return `${attr}="index.html${tail}"`;
      if (PAGES.includes(p)) return `${attr}="${p}.html${tail}"`;
      return `${attr}="${rest}"`;
    });
    s = s.replace(/"(\w[\w/-]*)": "\/vendor\//g, '"$1": "./vendor/');
    s = fixStrings(s);
    s = s.replace(/<link rel="manifest"[^>]*>\s*/g, '').replace(/<link rel="apple-touch-icon"[^>]*>\s*/g, '');
    s = s.replace(/<head>/, `<head>\n  ${SHIM}`);
    if (!s.includes('claude:search')) s = s.replace(/(<\/title>)/, `$1\n  ${SEARCH}`);
  } else if (ext === '.css') {
    s = s.replace(/url\((['"]?)\/(?=(img|vendor)\/)/g, 'url($1../');
  } else return;
  fs.writeFileSync(file, s);
});

/* 5. API 改由瀏覽器模擬 */
const corePath = path.join(OUT, 'js/core.js');
let core = fs.readFileSync(corePath, 'utf8');
core = core.replace("import Lenis from 'https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.mjs';", "import Lenis from 'https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.mjs';\nimport { mockApi } from './mockapi.js';");
core = core.replace('export async function api(url, opts = {}) {', "export async function api(url, opts = {}) {\n  if (String(url).startsWith('/api')) return mockApi(url, opts); // artifact：沒有後端，在瀏覽器模擬");
core = core.replace('<span class="t-muted">車位數未串接 TDX 前為模擬值</span>', '<span class="t-muted">車位數未串接 TDX 前為模擬值</span><span class="t-muted">claude.ai 預覽版：API 在瀏覽器模擬，地圖不載入街道底圖，定位、安裝與列印不可用</span>');
if (!core.includes('mockApi(url, opts)') || !core.includes("from './mockapi.js'")) throw new Error('core.js 的 api() 改寫失敗');
fs.writeFileSync(corePath, core);
const trackPath = path.join(OUT, 'js/track.js');
let track = fs.readFileSync(trackPath, 'utf8');
track = track.replace(/export function track\(type, data = \{\}\) \{[\s\S]*?\n\}/, "import { mockApi } from './mockapi.js';\nexport function track(type, data = {}) {\n  mockApi('/api/events', { method: 'POST', body: { type, sid, ...data } }).catch(() => {});\n}");
if (!track.includes('mockApi')) throw new Error('track.js 改寫失敗');
fs.writeFileSync(trackPath, track);

/* 6a. 關於頁：完整 ZAP 報告不放進 artifact */
const aboutPath = path.join(OUT, 'about.html');
let about = fs.readFileSync(aboutPath, 'utf8');
about = about.replace(/<div class="zap__links">[\s\S]*?<\/div>/, '<p class="zap__links mono t-dim" style="text-transform:none;letter-spacing:.02em">完整 ZAP 掃描報告（HTML，強化前／後）放在專案的 security/ 資料夾；這個預覽版只顯示摘要。</p>');
if (!about.includes('這個預覽版只顯示摘要')) throw new Error('about.html 報告連結改寫失敗');
fs.writeFileSync(aboutPath, about);

/* 6b. artifact 不能載入外部圖片：底圖改成不載入（只保留格線背景） */
fs.writeFileSync(path.join(OUT, 'js/basemap.js'), "// artifact 版：不能載入外部圖片，不載入底圖\nexport const ATTR = '';\nexport function addBasemap(map) { map.getContainer().classList.add('map-dark'); return null; }\n");

/* 6. 地圖沒有底圖時的格線背景 */
fs.appendFileSync(path.join(OUT, 'css/main.css'), '\n/* artifact：街道底圖無法載入，改用格線背景 */\n.leaflet-container{background:#15181c linear-gradient(rgba(244,242,236,.05) 1px,transparent 1px) 0 0/40px 40px,#15181c linear-gradient(90deg,rgba(244,242,236,.05) 1px,transparent 1px) 0 0/40px 40px!important}\n');

/* 檢查：不應該還有絕對路徑 */
const left = [];
walkFiles(OUT, (file) => {
  if (!/\.(html|js)$/.test(file)) return;
  const s = fs.readFileSync(file, 'utf8');
  for (const m of s.matchAll(/(?:href|src)=["']\/(?!\/)[^"']*|(?:from|import)\s*['"]\/[^'"]*/g)) left.push(`${path.relative(OUT, file)}: ${m[0]}`);
});
let count = 0; walkFiles(OUT, () => count++);
const total = (function c(d) { return fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? c(path.join(d, e.name)) : 1), 0); })(OUT);
console.log(`dist-artifact: ${total} files, three addons: ${addons.size}`);
if (left.length) { console.log('仍有絕對路徑：'); left.forEach((l) => console.log('  ' + l)); }
