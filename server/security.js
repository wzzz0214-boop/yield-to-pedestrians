// =========================================================================
// 網路安全設定（以 ZAP by Checkmarx 掃描驗證）
// - CSP：script 只允許自己的網域＋各頁 importmap 的 SHA-256 雜湊，不允許 inline / eval
// - helmet：防點擊劫持、nosniff、Referrer-Policy、跨來源隔離等標頭
// - Permissions-Policy：只開放本站使用定位（停車場依目前位置排序）
// - 速率限制：寫入型 API 防洗版／暴力請求
// =========================================================================
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');

const PUBLIC = path.join(__dirname, '..', 'public');
const PROD = process.env.NODE_ENV === 'production';
const TILE_HOSTS = ['a', 'b', 'c', 'd'].map((s) => `https://${s}.basemaps.cartocdn.com`);

// 掃描所有頁面的 <script type="importmap">，計算 CSP 雜湊
function importmapHashes() {
  const hashes = new Set();
  for (const f of fs.readdirSync(PUBLIC).filter((x) => x.endsWith('.html'))) {
    const html = fs.readFileSync(path.join(PUBLIC, f), 'utf8');
    for (const m of html.matchAll(/<script type="importmap">([\s\S]*?)<\/script>/g)) {
      hashes.add(`'sha256-${crypto.createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
    }
  }
  return [...hashes];
}

function securityHeaders() {
  return helmet({
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", ...importmapHashes()],
        scriptSrcAttr: ["'none'"],
        styleSrc: ["'self'"],
        styleSrcAttr: ["'unsafe-inline'"], // 動畫與地圖用到元素的 style 屬性（不含 <style> 區塊與外部樣式）
        imgSrc: ["'self'", 'data:', 'blob:', ...TILE_HOSTS],
        fontSrc: ["'self'"],
        connectSrc: ["'self'"],
        mediaSrc: ["'self'"],
        workerSrc: ["'self'", 'blob:'],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
        manifestSrc: ["'self'"],
        ...(PROD ? { upgradeInsecureRequests: [] } : {}),
      },
    },
    crossOriginEmbedderPolicy: { policy: 'credentialless' },
    crossOriginOpenerPolicy: { policy: 'same-origin' },
    crossOriginResourcePolicy: { policy: 'same-origin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    strictTransportSecurity: { maxAge: 31536000, includeSubDomains: true },
    xFrameOptions: { action: 'deny' },
  });
}

function permissionsPolicy(req, res, next) {
  res.setHeader('Permissions-Policy', 'geolocation=(self), camera=(), microphone=(), payment=(), usb=(), interest-cohort=()');
  next();
}

// API 回應不快取（含問卷、觀看憑證等）
function noStore(req, res, next) {
  res.setHeader('Cache-Control', 'no-store');
  next();
}

// RATE_LIMIT=off 只用於 ZAP 主動掃描（讓攻擊測試不被 429 擋掉），正式環境一律開啟
const limiter = (limit, windowMs = 60_000) => rateLimit({
  windowMs, limit, skip: () => process.env.RATE_LIMIT === 'off', standardHeaders: 'draft-8', legacyHeaders: false,
  message: { error: '請求太頻繁，請稍後再試' },
});
const writeLimiter = limiter(60);     // 一般寫入：每分鐘 60 次
const eventLimiter = limiter(300);    // 去識別化事件：每分鐘 300 次
const readLimiter = limiter(600);     // 讀取：每分鐘 600 次

module.exports = { securityHeaders, permissionsPolicy, noStore, writeLimiter, eventLimiter, readLimiter };
