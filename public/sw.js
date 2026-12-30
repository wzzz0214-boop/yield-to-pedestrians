// Service Worker：讓網站可以「加到主畫面」並在網路不穩時仍能開啟
// 函式庫與字型（/vendor）快取優先；網站自己的程式、樣式、圖片與頁面一律網路優先（改版後立刻生效），離線時才用快取；API 不快取
const VERSION = 'ytp-v2';
const SHELL = ['/check', '/parking', '/css/main.css', '/css/pages.css', '/css/check.css', '/css/film.css', '/css/fonts.css', '/js/core.js', '/js/check.js', '/js/tpl/check.js', '/img/favicon.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/security/')) return; // 不快取 API 與報告
  const put = (res) => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); } return res; };
  if (url.pathname.startsWith('/vendor/')) {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then(put)));
  } else if (/^\/(css|js|img|data)\//.test(url.pathname)) {
    // cache: 'no-cache'：略過瀏覽器 HTTP 快取裡的舊檔，一定向伺服器確認（舊版伺服器曾設定快取 1 小時）
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(put).catch(() => caches.match(e.request)));
  } else if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.match(e.request).then((hit) => hit || caches.match('/check'))));
  }
});
