// 罰單繳費前強制觀看示意
import { createApp, ref, nextTick, onMounted } from 'vue';
import { api, sfx } from './core.js';
import { track, sid } from './track.js';
import { createPlayer } from './vplayer.js';
import { render } from './tpl/ticket-demo.js';
const locations = [
  { district: '北區', road: '一中街', expect: true, film: 1 },
  { district: '北區', road: '育才街', expect: true, film: 1 },
  { district: '北區', road: '三民路三段', expect: true, film: 2 },
  { district: '北區', road: '太平路', expect: true, film: 3 },
  { district: '西屯區', road: '臺灣大道三段', expect: false },
  { district: '南屯區', road: '公益路二段', expect: false },
];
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
    const loc = ref(locations[0]); const stage = ref(0); const result = ref(null); const busy = ref(false);
    const no = ref('0000'); const cert = ref(null); const certErr = ref(''); const remaining = ref(30); const playerEl = ref(null);
    let player = null; let token = null;
    function reset() { stage.value = 0; result.value = null; cert.value = null; certErr.value = ''; token = null; player?.pause(); }
    const pick = (l) => { if (stage.value === 3 && !cert.value) return; loc.value = l; reset(); };
    async function start() {
      busy.value = true; result.value = null; cert.value = null; certErr.value = ''; token = null;
      no.value = String(Math.floor(Math.random() * 9000) + 1000);
      stage.value = 1; await new Promise((r) => setTimeout(r, 400));
      const g = await api(`/api/geofence?district=${encodeURIComponent(loc.value.district)}&road=${encodeURIComponent(loc.value.road)}`);
      stage.value = 2; result.value = g; busy.value = false;
      await new Promise((r) => setTimeout(r, 500));
      if (!g.inside) { stage.value = 4; sfx('pay'); return; }
      stage.value = 3; track('ticket_popup', { src: 'ticket' });
      await nextTick();
      if (!player) {
        player = createPlayer(playerEl.value, {
          film: loc.value.film, locked: true,
          onTime: () => { if (player) remaining.value = player.remaining; },
          onPlay: async (id) => { track('play', { src: 'ticket', film: id }); if (!token) token = (await api('/api/views/start', { method: 'POST', body: { film: id, src: 'ticket', sid } })).token; },
          onComplete: async (id) => {
            track('complete', { src: 'ticket', film: id });
            try { cert.value = await claimCert(api, token); sfx('cert'); }
            catch (e) { certErr.value = e.data?.error || '憑證核發失敗，請重新播放'; }
          },
        });
        await player.ready;
      } else { await player.load(loc.value.film); }
      remaining.value = 30;
      player.play(); // 按下「前往繳費」後直接開始播放
    }
    async function pay() {
      if (!cert.value) return;
      const v = await api(`/api/views/${cert.value.code}`).catch(() => ({ valid: false }));
      if (!v.valid) { certErr.value = '憑證驗證失敗'; cert.value = null; return; }
      stage.value = 4; sfx('pay');
    }
    // 從掃碼頁看完回來：?cert=V-XXXXXX
    onMounted(async () => {
      const code = new URLSearchParams(location.search).get('cert');
      if (!code) return;
      const v = await api(`/api/views/${encodeURIComponent(code)}`).catch(() => null);
      if (v?.valid) { cert.value = v; result.value = { inside: true, reason: '已在掃碼頁完整觀看，憑證驗證通過，可以繳費。' }; stage.value = 3; }
    });
    return { locations, loc, stage, result, busy, no, cert, certErr, remaining, playerEl, pick, start, pay, reset };
  },
}).mount('#app');
