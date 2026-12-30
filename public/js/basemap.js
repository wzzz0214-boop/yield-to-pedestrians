// 共用底圖：OpenStreetMap 標準圖磚（不需要 API 金鑰），用 CSS 濾鏡轉成深色，配合網站的柏油色調
// 2026 年 9 月起 CARTO 的免費底圖改為需要 API 金鑰，未帶金鑰會顯示「API KEY REQUIRED」浮水印，因此改用 OSM。
// OSM 圖磚使用規範：需標示出處、需送出 Referer（server/security.js 的 Referrer-Policy 為 strict-origin-when-cross-origin）
const L = window.L;
export const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
export const ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> 貢獻者';

export function addBasemap(map, { maxZoom = 20 } = {}) {
  map.getContainer().classList.add('map-dark');
  return L.tileLayer(TILE_URL, { attribution: ATTR, maxZoom, maxNativeZoom: 19, referrerPolicy: 'strict-origin-when-cross-origin' }).addTo(map);
}
