// 罰單繳費「完成後」的宣導視窗示意（企劃中長期階段）
// 繳費流程完全不受影響；只有違規地點在一中商圈的罰單，繳費完成後才跳出可略過的宣導視窗
import { createApp, ref, nextTick } from 'vue';
import { api, sfx } from './core.js';
import { track } from './track.js';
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

createApp({
  render,
  setup() {
    // stage：0 未開始・1 繳費頁・2 繳費完成（判定地理圍欄）
    const loc = ref(locations[0]); const stage = ref(0); const result = ref(null); const busy = ref(false);
    const no = ref('0000'); const invite = ref(false); const watching = ref(false); const watched = ref(false);
    const playerEl = ref(null);
    let player = null;
    function reset() { stage.value = 0; result.value = null; invite.value = false; watching.value = false; watched.value = false; player?.pause(); }
    const pick = (l) => { loc.value = l; reset(); };
    function start() { reset(); no.value = String(Math.floor(Math.random() * 9000) + 1000); stage.value = 1; }
    async function pay() {
      busy.value = true; stage.value = 2; sfx('pay');
      const g = await api(`/api/geofence?district=${encodeURIComponent(loc.value.district)}&road=${encodeURIComponent(loc.value.road)}`);
      result.value = g; busy.value = false;
      if (g.inside) { await new Promise((r) => setTimeout(r, 900)); if (stage.value === 2) { invite.value = true; track('ticket_popup', { src: 'ticket' }); } }
    }
    async function watch() {
      watching.value = true; await nextTick();
      if (!player) {
        player = createPlayer(playerEl.value, {
          film: loc.value.film,
          onPlay: (id) => track('play', { src: 'ticket', film: id }),
          onComplete: (id) => { track('complete', { src: 'ticket', film: id }); watched.value = true; sfx('cert'); },
        });
        await player.ready;
      } else await player.load(loc.value.film);
      player.play();
    }
    function close(skipped) { if (skipped) track('skip', { src: 'ticket' }); player?.pause(); invite.value = false; watching.value = false; }
    return { locations, loc, stage, result, busy, no, invite, watching, watched, playerEl, pick, start, pay, watch, close, reset };
  },
}).mount('#app');
