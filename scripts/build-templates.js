// 把各頁 HTML 裡 #app 的 Vue 範本預先編譯成 render 函式（public/js/tpl/*.js）
// 這樣瀏覽器只需要 Vue runtime，CSP 不必開放 'unsafe-eval'。修改頁面範本後請執行：npm run build
const fs = require('fs');
const path = require('path');
const { compile } = require('@vue/compiler-dom');

const PUB = path.join(__dirname, '..', 'public');
const OUT = path.join(PUB, 'js', 'tpl');
const PAGES = ['check', 'scan', 'map', 'parking', 'feedback', 'dashboard', 'ticket-demo'];
fs.mkdirSync(OUT, { recursive: true });

function extractApp(html, file) {
  const at = html.indexOf('id="app"');
  if (at < 0) throw new Error(`${file}: 找不到 id="app"`);
  const open = html.lastIndexOf('<', at);
  const tag = /^<([a-z0-9-]+)/i.exec(html.slice(open))[1];
  const startInner = html.indexOf('>', at) + 1;
  const re = new RegExp(`<(/?)${tag}(?=[\\s>/])`, 'gi');
  re.lastIndex = startInner;
  let depth = 1; let m;
  while ((m = re.exec(html))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return html.slice(startInner, m.index);
  }
  throw new Error(`${file}: #app 標籤沒有正確關閉`);
}

let ok = 0;
for (const page of PAGES) {
  const file = path.join(PUB, `${page}.html`);
  const tpl = extractApp(fs.readFileSync(file, 'utf8'), file);
  const errors = [];
  const { code } = compile(tpl, { mode: 'module', prefixIdentifiers: true, hoistStatic: true, cacheHandlers: true, comments: false, onError: (e) => errors.push(e) });
  if (errors.length) { console.error(`✗ ${page}:`, errors.map((e) => e.message).join('; ')); process.exitCode = 1; continue; }
  fs.writeFileSync(path.join(OUT, `${page}.js`), `// 由 scripts/build-templates.js 自動產生，請勿手動修改\n${code}\n`);
  ok++;
}
console.log(`compiled ${ok}/${PAGES.length} templates → public/js/tpl/`);
