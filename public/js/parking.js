import { render } from './tpl/parking.js';
import { createApp, ref, computed, watch, onMounted, nextTick } from 'vue';
import { gsap, ScrollTrigger, api, countUp, intro, reduced, sfx } from './core.js';

const L = window.L;
const SCHOOL = [24.1495, 120.684]; // 一中街 × 育才街口
const TILES = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
const ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

createApp({
  render,
  setup() {
    const lots = ref([]);
    const loading = ref(true);
    const sort = ref('distance');
    const q = ref('');
    const active = ref(null);
    const origin = ref(null);
    const usingGeo = ref(false);
    const geoMsg = ref('◎ 用我的位置');
    const countdown = ref(60);
    const sorts = [{ v: 'distance', t: '距離' }, { v: 'free', t: '空位' }];
    const source = ref('simulated');

    const shown = computed(() => lots.value.filter((p) => !q.value || (p.name + p.address).includes(q.value)));

    let map; const markers = new Map(); let originMarker;

    async function load() {
      const params = new URLSearchParams({ sort: sort.value });
      if (origin.value) { params.set('lat', origin.value[0]); params.set('lng', origin.value[1]); }
      const data = await api(`/api/parking?${params}`);
      const first = !lots.value.length;
      lots.value = data.rows; source.value = data.source;
      loading.value = false;
      countdown.value = 60;
      drawMarkers();
      if (first) heroStats();
      await nextTick();
      if (!reduced) gsap.fromTo('.lot', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'expo.out', stagger: .05, overwrite: true });
      ScrollTrigger.refresh();
    }

    function heroStats() {
      const ls = lots.value;
      const set = (k, v) => { const el = document.querySelector(`[data-k="${k}"]`); if (el) countUp(el, v, { duration: 1.4 }); };
      intro.then(() => {
        set('n', ls.length);
        const w = document.querySelector('[data-k="w"]'); if (w) w.innerHTML = `${Math.min(...ls.map((p) => p.walkMin))}<small style="font-size:.5em"> 分</small>`;
        const t = document.querySelector('[data-k="t"]'); if (t) t.innerHTML = `${Math.max(...ls.map((p) => p.walkMin))}<small style="font-size:.5em"> 分</small>`;
        const p = document.querySelector('[data-k="p"]'); if (p) p.textContent = source.value === 'TDX' ? 'TDX 即時' : '模擬值';
      });
    }

    function initMap() {
      map = L.map('pmap', { center: SCHOOL, zoom: 17, zoomControl: false, scrollWheelZoom: false });
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      L.tileLayer(TILES, { attribution: ATTR, subdomains: 'abcd', maxZoom: 20 }).addTo(map);
      originMarker = L.marker(SCHOOL, {
        icon: L.divIcon({ className: '', iconSize: [18, 18], iconAnchor: [9, 9], html: '<div style="width:18px;height:18px;border-radius:50%;background:#F4F2EC;box-shadow:0 0 0 6px rgba(244,242,236,.2)"></div>' }),
        title: '起點',
      }).bindTooltip('起點', { permanent: false }).addTo(map);
      map.on('click', () => map.scrollWheelZoom.enable());
      map.on('mouseout', () => map.scrollWheelZoom.disable());
    }
    function drawMarkers() {
      markers.forEach((m) => m.remove()); markers.clear();
      lots.value.forEach((p, i) => {
        const m = L.marker([p.lat, p.lng], {
          icon: L.divIcon({ className: '', iconSize: [28, 28], iconAnchor: [14, 14], html: `<div class="ppin" data-pid="${p._id}">${p.code}</div>` }),
          title: p.name,
        }).bindPopup(`<div class="popup"><span class="mono" style="color:#5FD08E">${esc(p.code)} · ${esc(p.type)}</span><h4>${esc(p.name)}</h4><p>${esc(p.rate)}</p><p class="mono" style="margin-top:6px">步行約 ${p.walkMin} 分</p></div>`, { closeButton: false })
          .on('click', () => { active.value = p._id; sfx('pin'); })
          .addTo(map);
        markers.set(p._id, m);
      });
      const pts = lots.value.map((p) => [p.lat, p.lng]);
      if (origin.value) pts.push(origin.value);
      if (pts.length) map.fitBounds(pts, { padding: [40, 40], maxZoom: 17 });
    }
    function hover(p) {
      document.querySelectorAll('.ppin').forEach((el) => el.classList.toggle('is-active', !!p && el.dataset.pid === p._id));
    }
    function focus(p) {
      active.value = p._id;
      map.flyTo([p.lat, p.lng], 18, { duration: 1 });
      markers.get(p._id)?.openPopup();
      if (window.innerWidth <= 1024) document.getElementById('pmap').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    const navUrl = (p) => `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=walking`;
    const level = (free, total) => (!total ? 'is-none' : free / total < 0.15 ? 'is-low' : '');

    function locate() {
      if (usingGeo.value) { usingGeo.value = false; origin.value = null; originMarker.setLatLng(SCHOOL); geoMsg.value = '◎ 用我的位置'; load(); return; }
      if (!navigator.geolocation) { geoMsg.value = '瀏覽器不支援定位'; return; }
      geoMsg.value = '定位中…';
      navigator.geolocation.getCurrentPosition((pos) => {
        origin.value = [pos.coords.latitude, pos.coords.longitude];
        originMarker.setLatLng(origin.value);
        usingGeo.value = true;
        geoMsg.value = '✕ 改回臺中一中';
        load();
      }, () => { geoMsg.value = '無法取得位置'; }, { timeout: 8000 });
    }

    watch(sort, load);

    onMounted(() => {
      initMap();
      load();
      setInterval(() => { countdown.value -= 1; if (countdown.value <= 0) load(); }, 1000);
    });

    return { lots, shown, loading, sort, source, q, sorts, active, usingGeo, geoMsg, countdown, hover, focus, navUrl, level, locate };
  },
}).mount('#app');
