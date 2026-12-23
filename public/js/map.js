import { render } from './tpl/map.js';
import { createApp, ref, computed, watch, onMounted, nextTick } from 'vue';
import { gsap, ScrollTrigger, api, countUp, intro, reduced, sfx } from './core.js';
import { FILMS } from './films.js';

const L = window.L;
const CENTER = [24.1495, 120.684]; // 一中街 × 育才街口（近似）
const TILES = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
const ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dist = (a, b) => { const R = 6371000; const t = (d) => (d * Math.PI) / 180; const h = Math.sin(t(b[0] - a[0]) / 2) ** 2 + Math.cos(t(a[0])) * Math.cos(t(b[0])) * Math.sin(t(b[1] - a[1]) / 2) ** 2; return Math.round(2 * R * Math.asin(Math.sqrt(h))); };

createApp({
  render,
  setup() {
    const hotspots = ref([]); const lots = ref([]);
    const loading = ref(true); const error = ref('');
    const vehicle = ref('全部'); const active = ref(null); const showRoutes = ref(true);
    const reported = ref(JSON.parse(localStorage.getItem('ytp-reported') || '[]'));
    const center = ref(CENTER.join(', ')); const zoom = ref(16); const list = ref(null);
    const filtered = computed(() => hotspots.value.filter((h) => vehicle.value === '全部' || h.vehicles.includes(vehicle.value)));
    let map; const markers = new Map(); let routeLayer; let lotLayer;

    const pinIcon = (h, on) => L.divIcon({ className: '', iconSize: [40, 40], iconAnchor: [20, 20], html: `<div class="pin ${on ? 'is-active' : ''}"><span class="pin__ring"></span><span class="pin__ring"></span><span class="pin__dot"></span><span class="pin__code">${esc(h.code)} ${esc(h.name)}</span></div>` });
    const popupHtml = (h) => `<div class="popup"><span class="mono">${esc(h.code)} · ${esc(h.issue)}</span><h4>${esc(h.name)}</h4><p>${esc(h.rule)}</p><p class="mono" style="margin-top:6px">民眾回報 <b style="color:#D7263D">${h.reports}</b></p></div>`;
    function nearest(h) {
      const n = lots.value.map((l) => ({ l, d: dist([h.lat, h.lng], [l.lat, l.lng]) })).sort((a, b) => a.d - b.d)[0];
      return n ? `${n.l.code} ${n.l.name}・約 ${n.d} m` : '—';
    }

    function initMap() {
      map = L.map('map', { center: CENTER, zoom: 16, zoomControl: false, scrollWheelZoom: false });
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      L.tileLayer(TILES, { attribution: ATTR, subdomains: 'abcd', maxZoom: 20 }).addTo(map);
      // 步行圈
      [[250, '步行約 3 分鐘（250 m）'], [500, '步行約 6 分鐘（500 m）']].forEach(([r, t]) => {
        L.circle(CENTER, { radius: r, color: '#F4F2EC', weight: 1, opacity: .45, dashArray: '6 8', fill: false, interactive: false }).addTo(map);
        L.marker([CENTER[0] + r / 111320, CENTER[1]], { interactive: false, icon: L.divIcon({ className: '', iconSize: [0, 0], html: `<span class="ring-lbl">${t}</span>` }) }).addTo(map);
      });
      routeLayer = L.layerGroup().addTo(map);
      lotLayer = L.layerGroup().addTo(map);
      map.on('click', () => map.scrollWheelZoom.enable());
      map.on('mouseout', () => map.scrollWheelZoom.disable());
      map.on('moveend', () => { const c = map.getCenter(); center.value = `${c.lat.toFixed(4)}, ${c.lng.toFixed(4)}`; zoom.value = map.getZoom(); });
    }
    function draw() {
      markers.forEach((m) => m.remove()); markers.clear();
      filtered.value.forEach((h) => {
        markers.set(h._id, L.marker([h.lat, h.lng], { icon: pinIcon(h, active.value === h._id), title: h.name, riseOnHover: true })
          .bindPopup(popupHtml(h), { closeButton: false, offset: [0, -12] }).on('click', () => select(h, false)).addTo(map));
      });
      lotLayer.clearLayers(); routeLayer.clearLayers();
      lots.value.forEach((l) => {
        L.marker([l.lat, l.lng], { title: l.name, icon: L.divIcon({ className: '', iconSize: [30, 30], iconAnchor: [15, 15], html: `<div class="ppin">${esc(l.code)}</div><span class="ppin__lbl">${esc(l.name)}<br><small>${esc(l.proposalDistance)}</small></span>` }) })
          .bindPopup(`<div class="popup"><span class="mono" style="color:#5FD08E">停車場 ${esc(l.code)}</span><h4>${esc(l.name)}</h4><p>${esc(l.proposalDistance)}</p><p class="mono" style="margin-top:6px">費率：${esc(l.rate)}</p></div>`, { closeButton: false })
          .addTo(lotLayer);
        if (showRoutes.value) L.polyline([CENTER, [l.lat, l.lng]], { color: '#34A466', weight: 2.5, dashArray: '2 8', lineCap: 'round', interactive: false }).addTo(routeLayer);
      });
    }
    function select(h, fromList) {
      active.value = active.value === h._id && fromList ? null : h._id;
      draw();
      if (active.value) { sfx('pin');
        map.flyTo([h.lat, h.lng], 17, { duration: 1 });
        markers.get(h._id)?.openPopup();
        if (!fromList) nextTick(() => list.value?.querySelector(`[data-id="${h._id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
      } else map.closePopup();
    }
    async function report(h) {
      if (reported.value.includes(h._id)) return;
      try {
        const u = await api(`/api/hotspots/${h._id}/report`, { method: 'POST' });
        h.reports = u.reports; reported.value.push(h._id); sfx('report');
        localStorage.setItem('ytp-reported', JSON.stringify(reported.value));
        markers.get(h._id)?.setPopupContent(popupHtml(h));
        heroStats();
      } catch { alert('回報失敗，請稍後再試'); }
    }
    function heroStats() {
      const set = (k, v) => { const el = document.querySelector(`[data-k="${k}"]`); if (el) countUp(el, v, { duration: 1.2 }); };
      set('n', hotspots.value.length); set('p', lots.value.length); set('r', hotspots.value.reduce((s, h) => s + h.reports, 0));
    }
    function files() {
      const el = document.getElementById('hfiles');
      el.innerHTML = hotspots.value.map((h) => {
        const f = FILMS.find((x) => x.id === h.film);
        const obs = h.observations || [];
        return `<article class="hfile">
          <div class="hfile__top"><span class="display">${esc(h.code)}</span><span class="tag tag--red">${esc(h.issue)}</span></div>
          <h3>${esc(h.name)}</h3>
          <p class="t-muted">${esc(h.note)}</p>
          <dl>
            <div><dt>法規</dt><dd>${esc(h.rule)}</dd></div>
            <div><dt>最近合法停車場</dt><dd>${esc(nearest(h))}</dd></div>
            <div><dt>現勘紀錄</dt><dd>${obs.length ? `${obs.length} 筆（前測 ${obs.filter((o) => o.phase === 'pre').length}・後測 ${obs.filter((o) => o.phase === 'post').length}）` : '待第 1–2 週現勘'}</dd></div>
          </dl>
          <div class="hfile__links"><a class="btn btn--red" href="/video?film=${h.film}">第 ${h.film} 支：${esc(f?.title)} →</a><a class="btn btn--ghost" href="/qr">印告示牌</a></div>
        </article>`;
      }).join('');
      if (!reduced) gsap.from(el.children, { y: 40, opacity: 0, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
    }

    watch([filtered, showRoutes], () => map && draw());
    onMounted(async () => {
      initMap();
      try {
        const [hs, pk] = await Promise.all([api('/api/hotspots'), api('/api/parking')]);
        hotspots.value = hs; lots.value = pk.rows;
        draw();
        map.fitBounds([...hs.map((h) => [h.lat, h.lng]), ...pk.rows.map((l) => [l.lat, l.lng])], { padding: [60, 60] });
        await intro; heroStats(); files(); ScrollTrigger.refresh();
      } catch (e) { error.value = e.message; }
      loading.value = false;
    });
    return { hotspots, filtered, loading, error, vehicle, active, select, report, reported, showRoutes, center, zoom, list, nearest };
  },
}).mount('#app');
