import { render } from './tpl/scan.js';
import { createApp, ref, computed, nextTick, onMounted, watch } from 'vue';
import { api, sfx } from './core.js';
import { track as send, sid } from './track.js';
import { createPlayer } from './vplayer.js';
import { FILMS } from './films.js';

const L = window.L;
const qs = new URLSearchParams(location.search);
const SRC = { tow: '拖吊保管場', hotspot: '熱點告示牌', lot: '停車場入口', ticket: '罰單繳費完成頁', web: '網站' };
const src = SRC[qs.get('src')] ? qs.get('src') : 'web';
const DEFAULT_FILM = { tow: 1, hotspot: 3, lot: 2, ticket: 1, web: 1 };
// 需要繳費的入口：保管場領車、罰單繳費 → 強制完整觀看
const MANDATORY = ['tow', 'ticket'].includes(src);
const PAY_WORD = { tow: '繳費領車', ticket: '繳費' }[src] || '繳費';
const TILES = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

// 觀看憑證：遇到暫時性錯誤（429 太頻繁、409 時間差）自動重試
async function claimCert(api, token, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try { return await api('/api/views/complete', { method: 'POST', body: { token } }); } catch (e) {
      if (![409, 429].includes(e.status) || i === tries - 1) throw e;
      await new Promise((r) => setTimeout(r, (e.data?.remaining ? e.data.remaining * 1000 : 0) + 2500));
    }
  }
}

createApp({
  render,
  setup() {
    const step = ref(1);
    const film = ref(Number(qs.get('film')) || DEFAULT_FILM[src]);
    const completed = ref(false);
    const showBadge = ref(false);
    const skipped = ref(false);
    const lots = ref([]);
    const source = ref('simulated');
    const countdown = ref(30);
    const countdown60 = ref(60);
    const ring = computed(() => 276.5 * (1 - countdown.value / 30));
    const player = ref(null);
    const cert = ref(null); const certErr = ref(''); const remaining = ref(30);
    let token = null;
    const films = FILMS.map((f) => ({ id: f.id, short: f.title.slice(0, 6) }));
    const track = (type, extra = {}) => send(type, { src, film: film.value, ...extra });
    let p = null; let map = null; let markers = []; let me = null; let origin = null;

    // 熱點告示牌可指定熱點 → 對應短片
    if (qs.get('spot') && !qs.get('film')) {
      api(`/api/hotspots/${encodeURIComponent(qs.get('spot'))}`).then((h) => { if (h.film && step.value === 1) film.value = h.film; }).catch(() => {});
    }
    if (!sessionStorage.getItem(`ytp-scan-${src}`)) { sessionStorage.setItem(`ytp-scan-${src}`, '1'); track('scan'); }

    async function watch_() {
      step.value = 2; skipped.value = false;
      await nextTick();
      p = createPlayer(player.value, {
        film: film.value,
        locked: MANDATORY,
        onTime: () => { if (p) remaining.value = p.remaining; },
        onPlay: async (id) => {
          track('play', { film: id });
          if (MANDATORY && !token) { const r = await api('/api/views/start', { method: 'POST', body: { film: id, src, sid } }); token = r.token; }
        },
        onComplete: async (id) => {
          track('complete', { film: id });
          if (MANDATORY && token && !cert.value) {
            try { cert.value = await claimCert(api, token); sessionStorage.setItem('ytp-cert', cert.value.code); }
            catch (e) { certErr.value = e.data?.error || '憑證核發失敗，請重新播放'; }
          }
          if (!completed.value) { completed.value = true; showBadge.value = true; sfx('cert'); localStorage.setItem('ytp-badge', new Date().toISOString()); }
        },
      });
      await p.ready;
      p.play();
    }
    async function switchFilm(id) { film.value = id; await p.load(id); p.play(); }
    function skip() { if (MANDATORY) return; skipped.value = true; track('skip'); toParking(); }

    async function toParking() {
      p?.pause();
      step.value = 3;
      track('parking_view');
      await nextTick();
      map = L.map('scanmap', { zoomControl: false, attributionControl: true, scrollWheelZoom: false }).setView([24.1495, 120.684], 16);
      L.tileLayer(TILES, { subdomains: 'abcd', maxZoom: 20, attribution: '&copy; OpenStreetMap &copy; CARTO' }).addTo(map);
      me = L.marker([24.1495, 120.684], { icon: L.divIcon({ className: '', iconSize: [16, 16], iconAnchor: [8, 8], html: '<div class="me-dot"></div>' }) }).addTo(map);
      // 允許時用目前位置排序
      navigator.geolocation?.getCurrentPosition((pos) => {
        const d = Math.hypot(pos.coords.latitude - 24.1495, pos.coords.longitude - 120.684);
        if (d < 0.02) { origin = [pos.coords.latitude, pos.coords.longitude]; me.setLatLng(origin); load(); }
      }, () => {}, { timeout: 6000 });
      load();
    }
    async function load() {
      const q = origin ? `?lat=${origin[0]}&lng=${origin[1]}` : '';
      const data = await api(`/api/parking${q}`);
      lots.value = data.rows; source.value = data.source; countdown60.value = 60;
      markers.forEach((m) => m.remove());
      markers = data.rows.map((l) => L.marker([l.lat, l.lng], { icon: L.divIcon({ className: '', iconSize: [26, 26], iconAnchor: [13, 13], html: `<div class="ppin">${l.code}</div>` }) }).addTo(map));
      map.fitBounds([...data.rows.map((l) => [l.lat, l.lng]), me.getLatLng()], { padding: [24, 24] });
    }
    setInterval(() => { if (step.value === 3) { countdown60.value -= 1; if (countdown60.value <= 0) load(); } }, 1000);
    const nav = (l) => `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}&travelmode=walking`;

    watch(step, () => window.scrollTo({ top: 0 }));
    return { mandatory: MANDATORY, payWord: PAY_WORD, cert, certErr, remaining, step, film, films, completed, showBadge, skipped, lots, source, countdown, countdown60, ring, player, srcLabel: `來源：${SRC[src]}`, src, watch: watch_, skip, switchFilm, toParking, nav, track };
  },
}).mount('#app');
