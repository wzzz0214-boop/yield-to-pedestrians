// =========================================================================
// 停車前檢查地圖：停在禁停區時跳出「確定要在這裡停車嗎？」
// 示範模式（拖曳車子）／即時定位模式（停留約 20 秒判定為停車）
// =========================================================================
import { render } from './tpl/check.js';
import { createApp, ref, reactive, computed, onMounted, nextTick } from 'vue';
import { api, sfx } from './core.js';
import { track } from './track.js';
import { createPlayer } from './vplayer.js';
import { addBasemap } from './basemap.js';

const L = window.L;
const CENTER = [24.14954, 120.685141]; // 一中街 × 育才街口（OpenStreetMap 路口節點）
const DEMO_DWELL = 3;   // 示範模式：放開後停留秒數
const LIVE_DWELL = 20;  // 即時定位：停留秒數
const LIVE_MOVE = 12;   // 即時定位：移動超過幾公尺視為還在開
const TYPE = { junction: '路口', redline: '紅線', crosswalk: '斑馬線', hydrant: '消防栓', walkway: '人行道', busstop: '公車站', yellow2: '雙黃線' };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- 幾何：以公尺為單位的局部平面座標 ---------- */
const K = { lat: 110540, lng: 111320 * Math.cos((CENTER[0] * Math.PI) / 180) };
const xy = ([lat, lng]) => [(lng - CENTER[1]) * K.lng, (lat - CENTER[0]) * K.lat];
const ll = ([x, y]) => [y / K.lat + CENTER[0], x / K.lng + CENTER[1]];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function distToSegment(p, a, b) {
  const [px, py] = p; const [ax, ay] = a; const [bx, by] = b;
  const dx = bx - ax; const dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
function inZone(latlng, z) {
  const p = xy(latlng);
  if (z.geom.kind === 'circle') return dist(p, xy(z.geom.center)) <= z.geom.radius;
  const pts = z.geom.coords.map(xy);
  for (let i = 0; i < pts.length - 1; i++) if (distToSegment(p, pts[i], pts[i + 1]) <= z.geom.buffer) return true;
  return false;
}
// 線段加寬成多邊形（畫在地圖上）
function bufferPolygon(z) {
  const pts = z.geom.coords.map(xy); const w = z.geom.buffer; const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i]; const [bx, by] = pts[i + 1];
    const len = Math.hypot(bx - ax, by - ay) || 1; const nx = (-(by - ay) / len) * w; const ny = ((bx - ax) / len) * w;
    out.push([[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]].map(ll));
  }
  return out;
}
// 線段取中間的節點（沿著道路，不會落在路外）
const anchorOf = (z) => (z.geom.kind === 'circle' ? z.geom.center : z.geom.coords[Math.floor(z.geom.coords.length / 2)]);
// 依種類上色：紅線／路口／人行道＝紅、雙黃線／公車站＝黃、斑馬線＝白、消防栓＝橘
const COLOR = { junction: '#D7263D', redline: '#D7263D', walkway: '#D7263D', yellow2: '#E8B30B', busstop: '#E8B30B', crosswalk: '#F4F2EC', hydrant: '#FF7A45' };
const ZSTYLE = (z, max) => ({ color: COLOR[z.type] || '#D7263D', weight: 1.5, fillColor: COLOR[z.type] || '#D7263D', fillOpacity: 0.22 + (z.tickets30d / max) * 0.4, opacity: 0.9 });

createApp({
  render,
  setup() {
    const zones = ref([]);
    const mode = ref('demo');
    const collapsed = ref(false);
    const status = reactive({ level: 'idle', title: '拖曳車子試試看', text: '把車停到紅色區域，看看會發生什麼事' });
    const warn = ref(null); const warnStep = ref(1);
    const route = ref(null);
    const filmOpen = ref(false); const filmEl = ref(null);
    const geoErr = ref('');
    let map; let car; let routeLine; let zoneLayers = new Map(); let dwellTimer = null; let watchId = null; let liveAnchor = null; let player = null;

    const topZones = computed(() => [...zones.value].sort((a, b) => b.tickets30d - a.tickets30d).slice(0, 3));
    const scenarios = computed(() => [
      { find: (z) => z.name.startsWith('一中街 × 育才街'), label: '停在路口紅線轉角' },
      { find: (z) => z.type === 'walkway', label: '停在標線型人行道' },
      { find: (z) => z.name.includes('飲料店段'), label: '太平路並排買飲料' },
      { code: 'OK', label: '停在育才街停車場' },
    ]);
    const setStatus = (level, title, text) => Object.assign(status, { level, title, text });

    /* ---------- 地圖 ---------- */
    function initMap() {
      map = L.map('checkmap', { center: CENTER, zoom: 18, zoomControl: false });
      if (window.innerWidth > 960) map.panBy([-190, 0], { animate: false }); // 桌機左側有側欄：把商圈移到看得見的地方
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      addBasemap(map, { maxZoom: 21 });
      car = L.marker([24.14918, 120.68565], { // 一中街 × 育才街口東南側，不在任何禁停區內
        draggable: true, autoPan: true, title: '你的車', zIndexOffset: 1000,
        icon: L.divIcon({ className: '', iconSize: [44, 44], iconAnchor: [22, 22], html: '<div class="carpin"><span>🚗</span></div>' }),
      }).addTo(map);
      car.on('dragstart', () => { cancelDwell(); warn.value = null; car.getElement()?.classList.remove('is-bad', 'is-ok'); setStatus('moving', '行駛中…', '放開滑鼠＝停車'); });
      car.on('dragend', () => { sfx('park'); startDwell(DEMO_DWELL); });
    }
    function drawZones() {
      zoneLayers.forEach((l) => l.remove()); zoneLayers = new Map();
      const max = Math.max(...zones.value.map((z) => z.tickets30d));
      zones.value.forEach((z) => {
        const style = ZSTYLE(z, max);
        const layer = z.geom.kind === 'circle' ? L.circle(z.geom.center, { radius: z.geom.radius, ...style }) : L.polygon(bufferPolygon(z), style);
        layer.bindTooltip(`<b>${esc(z.name)}</b><br>${esc(z.rule)}<br>近 30 天 <b>${z.tickets30d}</b> 張罰單（示意）`, { sticky: true, className: 'ztip' });
        layer.addTo(map); zoneLayers.set(z.code, layer);
      });
    }
    async function drawLots() {
      const { rows } = await api('/api/parking');
      rows.forEach((l) => L.marker([l.lat, l.lng], { title: l.name, icon: L.divIcon({ className: '', iconSize: [30, 30], iconAnchor: [15, 15], html: `<div class="ppin">${esc(l.code)}</div><span class="ppin__lbl">${esc(l.name)}</span>` }) }).addTo(map));
    }

    /* ---------- 停車判定 ---------- */
    function cancelDwell() { clearInterval(dwellTimer); dwellTimer = null; }
    function startDwell(sec) {
      cancelDwell();
      let left = sec;
      setStatus('detect', `偵測停車中… ${left}`, '車子停下來了，正在確認是否為停車');
      dwellTimer = setInterval(() => {
        left -= 1;
        if (left > 0) { status.title = `偵測停車中… ${left}`; return; }
        cancelDwell(); evaluate(car.getLatLng());
      }, 1000);
    }
    async function evaluate(latlng) {
      const p = [latlng.lat, latlng.lng];
      const hits = zones.value.filter((z) => inZone(p, z)).sort((a, b) => b.tickets30d - a.tickets30d);
      const el = car.getElement();
      if (!hits.length) {
        el?.classList.add('is-ok'); el?.classList.remove('is-bad'); sfx('ok');
        setStatus('ok', '這裡不在已知的禁停區', '仍請以現場標線、標誌為準');
        return;
      }
      el?.classList.add('is-bad'); el?.classList.remove('is-ok');
      const zone = hits[0];
      const { rows } = await api(`/api/parking?lat=${p[0]}&lng=${p[1]}`);
      warn.value = { zone, lot: rows[0], at: p };
      warnStep.value = 1; sfx('warn');
      setStatus('bad', `你停在：${zone.name}`, zone.rule);
      track('check_warn', { src: 'web', film: zone.film });
      zoneLayers.get(zone.code)?.setStyle({ weight: 3, color: '#FFFFFF' });
      setTimeout(() => zoneLayers.get(zone.code)?.setStyle({ weight: 1.5, color: COLOR[zone.type] || '#D7263D' }), 2500);
    }

    function jump(s) {
      warn.value = null; clearRoute();
      if (mode.value !== 'demo') setMode('demo');
      let target;
      if (s.code === 'OK') target = [24.14888, 120.68502];
      else target = anchorOf(zones.value.find(s.find));
      car.setLatLng(target); map.flyTo(target, 19, { duration: 0.8 });
      setStatus('moving', '停車中…', '');
      startDwell(DEMO_DWELL);
    }
    // 滑過側欄的禁停區：地圖上同步標亮並顯示說明
    function peekZone(z) { const l = zoneLayers.get(z.code); if (!l) return; l.setStyle({ weight: 3, color: '#FFFFFF' }); l.openTooltip(anchorOf(z)); }
    function unpeekZone(z) { const l = zoneLayers.get(z.code); if (!l) return; l.setStyle({ weight: 1.5, color: COLOR[z.type] || '#D7263D' }); l.closeTooltip(); }
    function focusZone(z) { map.flyTo(anchorOf(z), 19, { duration: 0.8 }); zoneLayers.get(z.code)?.openTooltip(anchorOf(z)); }

    /* ---------- 警示後的選擇 ---------- */
    function redirect() {
      const w = warn.value; if (!w || !w.lot) return;
      track('check_redirect', { src: 'web', film: w.zone.film });
      route.value = { lot: w.lot };
      routeLine?.remove(); sfx('route');
      routeLine = L.polyline([w.at, [w.lot.lat, w.lot.lng]], { color: '#34A466', weight: 4, dashArray: '2 10', lineCap: 'round' }).addTo(map);
      map.fitBounds(routeLine.getBounds(), { padding: [80, 80], maxZoom: 18 });
      warn.value = null;
      setStatus('ok', `前往 ${w.lot.name}`, `步行約 ${w.lot.walkMin} 分鐘`);
    }
    function clearRoute() { route.value = null; routeLine?.remove(); routeLine = null; }
    function insist() {
      const w = warn.value; if (!w) return;
      track('check_insist', { src: 'web', film: w.zone.film }); sfx('error');
      warn.value = null;
      setStatus('bad', '你選擇停在禁停區', '請盡量縮短停留時間，留意行人與轉角視線');
    }
    async function openFilm() {
      const w = warn.value; if (!w) return;
      track('check_film', { src: 'web', film: w.zone.film });
      filmOpen.value = true;
      await nextTick();
      player = createPlayer(filmEl.value, { film: w.zone.film });
      await player.ready; player.play();
    }
    function closeFilm() { player?.pause(); filmOpen.value = false; }
    const navUrl = (l) => `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}&travelmode=walking`;
    const trackNav = () => track('nav_click', { src: 'web' });

    /* ---------- 即時定位 ---------- */
    function setMode(m) {
      mode.value = m; cancelDwell(); warn.value = null; geoErr.value = '';
      if (watchId !== null) { navigator.geolocation.clearWatch(watchId); watchId = null; }
      if (m === 'demo') { car.dragging.enable(); setStatus('idle', '拖曳車子試試看', '把車停到紅色區域，看看會發生什麼事'); return; }
      car.dragging.disable();
      if (!navigator.geolocation) { geoErr.value = '這個瀏覽器不支援定位，請使用示範模式。'; return; }
      setStatus('detect', '取得定位中…', '請允許瀏覽器使用位置');
      watchId = navigator.geolocation.watchPosition(onPos, (e) => { geoErr.value = e.code === 1 ? '定位權限被拒絕，請到瀏覽器設定開啟，或使用示範模式。' : '暫時無法取得定位。'; setStatus('idle', '無法定位', ''); }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 15000 });
    }
    function onPos(pos) {
      const p = [pos.coords.latitude, pos.coords.longitude];
      car.setLatLng(p);
      if (dist(xy(p), xy(CENTER)) > 2000) { setStatus('idle', '不在一中商圈試辦範圍', '你目前離一中商圈超過 2 公里，可以先用示範模式體驗'); return; }
      const moving = (pos.coords.speed ?? 0) > 2;
      if (!liveAnchor || moving || dist(xy(p), xy(liveAnchor.p)) > LIVE_MOVE) {
        liveAnchor = { p, t: Date.now(), done: false };
        setStatus('moving', '行駛中', '停下來超過 20 秒會自動檢查');
        map.panTo(p);
        return;
      }
      const waited = (Date.now() - liveAnchor.t) / 1000;
      if (!liveAnchor.done && waited >= LIVE_DWELL) { liveAnchor.done = true; evaluate({ lat: p[0], lng: p[1] }); }
      else if (!liveAnchor.done) setStatus('detect', `偵測停車中… ${Math.ceil(LIVE_DWELL - waited)}`, '車子已停下，正在確認');
    }

    onMounted(async () => {
      initMap();
      const z = await api('/api/zones');
      zones.value = z.rows;
      drawZones();
      drawLots();
      if (window.innerWidth < 760) collapsed.value = true;
    });

    return { zones, topZones, typeName: TYPE, mode, collapsed, status, warn, warnStep, route, filmOpen, filmEl, geoErr, scenarios, setMode, jump, focusZone, peekZone, unpeekZone, redirect, clearRoute, insist, openFilm, closeFilm, navUrl, trackNav };
  },
}).mount('#app');
