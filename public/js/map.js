import { createApp, ref, computed, watch, onMounted, nextTick } from 'vue';
import { gsap, ScrollTrigger, api, countUp, intro } from './core.js';

const L = window.L;
const CENTER = [24.1494, 120.6853];
const TILES = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
const ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

createApp({
  setup() {
    const hotspots = ref([]);
    const parking = ref([]);
    const loading = ref(true);
    const error = ref('');
    const sev = ref(0);
    const vehicle = ref('全部');
    const sort = ref('reports');
    const active = ref(null);
    const showParking = ref(true);
    const reported = ref(JSON.parse(localStorage.getItem('ytp-reported') || '[]'));
    const center = ref(CENTER.map((n) => n.toFixed(4)).join(', '));
    const zoom = ref(17);
    const list = ref(null);
    const sevOpts = [{ v: 0, t: '全部' }, { v: 3, t: '高風險' }, { v: 2, t: '中' }, { v: 1, t: '低' }];

    const filtered = computed(() => hotspots.value
      .filter((h) => (!sev.value || h.severity === sev.value) && (vehicle.value === '全部' || h.vehicles.includes(vehicle.value)))
      .sort((a, b) => (sort.value === 'severity' ? b.severity - a.severity || b.reports - a.reports : b.reports - a.reports)));

    let map; const markers = new Map(); const circles = new Map(); let parkLayer;

    function pinIcon(h, isActive = false) {
      const size = [26, 34, 44][h.severity - 1];
      return L.divIcon({
        className: '',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        html: `<div class="pin ${isActive ? 'is-active' : ''}"><span class="pin__ring"></span><span class="pin__ring"></span><span class="pin__dot"></span><span class="pin__code">${esc(h.code)}</span></div>`,
      });
    }
    function popupHtml(h) {
      return `<div class="popup"><span class="mono">${esc(h.code)} · ${esc(h.road)}</span><h4>${esc(h.name)}</h4><p>${esc(h.rule)}</p><p class="mono" style="margin-top:6px">尖峰 ${esc(h.peak)} · 回報 <b style="color:#D7263D">${h.reports}</b></p></div>`;
    }

    function initMap() {
      map = L.map('map', { center: CENTER, zoom: 17, zoomControl: false, scrollWheelZoom: false, attributionControl: true });
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      L.tileLayer(TILES, { attribution: ATTR, subdomains: 'abcd', maxZoom: 20 }).addTo(map);
      map.on('focus click', () => map.scrollWheelZoom.enable());
      map.on('mouseout', () => map.scrollWheelZoom.disable());
      map.on('moveend', () => {
        const c = map.getCenter();
        center.value = `${c.lat.toFixed(4)}, ${c.lng.toFixed(4)}`;
        zoom.value = map.getZoom();
      });
      parkLayer = L.layerGroup().addTo(map);
    }

    function drawHotspots() {
      markers.forEach((m) => m.remove()); circles.forEach((c) => c.remove());
      markers.clear(); circles.clear();
      filtered.value.forEach((h) => {
        const c = L.circle([h.lat, h.lng], { radius: 14 + h.reports / 4, color: '#D7263D', weight: 1, opacity: .6, fillColor: '#D7263D', fillOpacity: .08, interactive: false }).addTo(map);
        const m = L.marker([h.lat, h.lng], { icon: pinIcon(h, active.value === h._id), riseOnHover: true, title: h.name, keyboard: true })
          .bindPopup(popupHtml(h), { closeButton: false, offset: [0, -10] })
          .on('click', () => select(h, false))
          .addTo(map);
        markers.set(h._id, m); circles.set(h._id, c);
      });
    }
    function drawParking() {
      parkLayer.clearLayers();
      if (!showParking.value) return;
      parking.value.forEach((p) => {
        L.marker([p.lat, p.lng], { icon: L.divIcon({ className: '', iconSize: [28, 28], iconAnchor: [14, 14], html: '<div class="ppin">P</div>' }), title: p.name })
          .bindPopup(`<div class="popup"><span class="mono" style="color:#5FD08E">${esc(p.code)} · ${esc(p.type)}</span><h4>${esc(p.name)}</h4><p>${esc(p.rate)}</p><p class="mono" style="margin-top:6px">步行約 ${p.walkMin} 分鐘</p></div>`, { closeButton: false })
          .addTo(parkLayer);
      });
    }

    function select(h, fromList) {
      const prev = active.value;
      active.value = active.value === h._id && fromList ? null : h._id;
      [prev, active.value].forEach((id) => {
        const hh = hotspots.value.find((x) => x._id === id);
        if (hh && markers.get(id)) markers.get(id).setIcon(pinIcon(hh, id === active.value));
      });
      if (active.value) {
        map.flyTo([h.lat, h.lng], 18, { duration: 1.2 });
        markers.get(h._id)?.openPopup();
        if (!fromList) nextTick(() => list.value?.querySelector(`[data-id="${h._id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
      } else map.closePopup();
    }

    async function report(h) {
      if (reported.value.includes(h._id)) return;
      try {
        const updated = await api(`/api/hotspots/${h._id}/report`, { method: 'POST' });
        h.reports = updated.reports;
        reported.value.push(h._id);
        localStorage.setItem('ytp-reported', JSON.stringify(reported.value));
        markers.get(h._id)?.setPopupContent(popupHtml(h));
        circles.get(h._id)?.setRadius(14 + h.reports / 4);
        heroStats();
        drawRanking();
      } catch { alert('回報失敗，請稍後再試'); }
    }

    function heroStats() {
      const hs = hotspots.value;
      const set = (k, v) => { const el = document.querySelector(`[data-k="${k}"]`); if (el) countUp(el, v, { duration: 1.4 }); };
      set('n', hs.length);
      set('r', hs.reduce((s, h) => s + h.reports, 0));
      set('s', hs.filter((h) => h.severity === 3).length);
    }

    let rankingBuilt = false;
    function drawRanking() {
      const el = document.getElementById('ranking');
      const rows = [...hotspots.value].sort((a, b) => b.reports - a.reports);
      const max = rows[0]?.reports || 1;
      el.innerHTML = rows.map((h) => `
        <div class="bar-row"><span class="mono t-dim">${esc(h.code)}</span>
          <div class="track"><div class="fill sev${h.severity}" style="width:${(h.reports / max) * 100}%">${esc(h.name)}</div></div>
          <span class="v">${h.reports}</span></div>`).join('');
      if (!rankingBuilt) {
        rankingBuilt = true;
        gsap.from(el.querySelectorAll('.fill'), { scaleX: 0, duration: 1.4, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: el, start: 'top 80%' } });
      }
    }

    watch(filtered, () => { if (map) drawHotspots(); });
    watch(showParking, drawParking);

    onMounted(async () => {
      initMap();
      try {
        const [hs, pk] = await Promise.all([api('/api/hotspots'), api('/api/parking')]);
        hotspots.value = hs;
        parking.value = pk.rows;
        drawHotspots(); drawParking();
        await intro;
        heroStats();
        drawRanking();
        ScrollTrigger.refresh();
      } catch (e) { error.value = e.message; }
      loading.value = false;
    });

    return { hotspots, filtered, loading, error, sev, vehicle, sort, sevOpts, active, select, report, reported, showParking, center, zoom, list };
  },
}).mount('#app');
