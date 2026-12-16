// Service Worker：讓網站可以「加到主畫面」並在網路不穩時仍能開啟
// 靜態資源（函式庫、字型、樣式、程式）快取優先；頁面網路優先；API 一律不快取
const VERSION = 'ytp-v1';
const SHELL = ['/check', '/parking', '/css/main.css', '/css/pages.css', '/css/check.css', '/css/film.css', '/css/fonts.css', '/js/core.js', '/js/check.js', '/js/tpl/check.js', '/img/favicon.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/security/')) return; // 不快取 API 與報告
  const staticAsset = /^\/(vendor|css|js|img)\//.test(url.pathname);
  if (staticAsset) {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
      return res;
    })));
  } else if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request).then((hit) => hit || caches.match('/check'))));
  }
});
