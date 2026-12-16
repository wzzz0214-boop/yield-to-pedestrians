import { render } from './tpl/dashboard.js';
import { createApp, ref, reactive, computed, onMounted } from 'vue';
import { api, ScrollTrigger } from './core.js';
import { FILMS } from './films.js';

const SRC = [['tow', '拖吊保管場'], ['hotspot', '熱點告示牌'], ['lot', '停車場入口'], ['ticket', '罰單繳費頁'], ['web', '網站直接進入']];
const today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);

createApp({
  render,
  setup() {
    const kpi = ref({ targets: {}, bySrc: {}, byFilm: [], reduction: [], survey: {} });
    const hotspots = ref([]);
    const updated = ref('—');
    const showTable = ref(false);
    const tipText = ref(''); const tipPos = ref({});
    const obs = reactive({ hotspot: '', phase: 'pre', date: today, slot: 'weekday', car: 0, scooter: 0, pedForced: 0, note: '' });
    const saving = ref(false); const obsErr = ref(''); const obsOk = ref(false);

    async function load() {
      const [k, hs] = await Promise.all([api('/api/kpi'), api('/api/hotspots')]);
      kpi.value = k; hotspots.value = hs;
      if (!obs.hotspot && hs[0]) obs.hotspot = hs[0]._id;
      updated.value = new Date().toLocaleTimeString('zh-TW', { hour12: false });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }

    const kpis = computed(() => {
      const k = kpi.value; const t = k.targets || {};
      const red = (k.reduction || []).filter((r) => r.change !== null);
      const avgRed = red.length ? Math.round(red.reduce((s, r) => s + r.change, 0) / red.length) : null;
      const n = (v) => (v ?? 0).toLocaleString('en-US');
      return [
        { key: 'scans', label: '累積掃碼人次', display: n(k.scans), unit: '', target: t.scans, targetText: `${n(t.scans)} 人次`, progress: (k.scans / t.scans) * 100, met: k.scans >= t.scans, sub: `略過短片 ${n(k.skips)} 次` },
        { key: 'completion', label: '短影音完播率', display: k.completionRate ?? 0, unit: '%', target: t.completionRate, targetText: `${t.completionRate}%`, progress: (k.completionRate / t.completionRate) * 100, met: k.plays > 0 && k.completionRate >= t.completionRate, pending: !k.plays, sub: `${n(k.completes)} / ${n(k.plays)} 次播放` },
        { key: 'parking', label: '查詢合法車位人次', display: n(k.parkingUsers), unit: '', target: t.parkingUsers, targetText: `${n(t.parkingUsers)} 人次`, progress: (k.parkingUsers / t.parkingUsers) * 100, met: k.parkingUsers >= t.parkingUsers, sub: `點擊導航 ${n(k.navClicks)} 次` },
        { key: 'conversion', label: '掃碼 → 查詢轉換率', display: k.conversion ?? 0, unit: '%', target: t.conversion, targetText: `${t.conversion}%`, progress: (k.conversion / t.conversion) * 100, met: k.scans > 0 && k.conversion >= t.conversion, pending: !k.scans, sub: '查詢人次 ÷ 掃碼人次' },
        { key: 'correct', label: '問卷認知正確率', display: k.survey?.correctRate ?? 0, unit: '%', target: t.correctRate, targetText: `${t.correctRate}%`, progress: ((k.survey?.correctRate || 0) / t.correctRate) * 100, met: k.survey?.total > 0 && k.survey.correctRate >= t.correctRate, pending: !k.survey?.total, sub: `${n(k.survey?.total)} 份問卷` },
        { key: 'redirect', label: '停車前勸離率', display: k.check?.redirectRate ?? 0, unit: '%', target: 0, targetText: '新增指標', progress: k.check?.redirectRate ?? 0, met: false, pending: !k.check?.warn, sub: `${n(k.check?.redirect)} / ${n(k.check?.warn)} 次提醒改停合法車格` },
        { key: 'reduction', label: '熱點違停減量', display: avgRed === null ? '—' : avgRed, unit: avgRed === null ? '' : '%', target: t.reduction, targetText: `減少 ${t.reduction}%`, progress: avgRed === null ? 0 : (avgRed / t.reduction) * 100, met: avgRed !== null && avgRed >= t.reduction, pending: avgRed === null, sub: avgRed === null ? '需前測＋後測紀錄' : `${red.length} 個熱點平均` },
      ];
    });
    const srcRows = computed(() => SRC.map(([k, name]) => ({ k, name, v: kpi.value.bySrc?.[k] || 0 })));
    const srcMax = computed(() => Math.max(1, ...srcRows.value.map((r) => r.v)));
    const gMax = computed(() => Math.max(1, ...(kpi.value.reduction || []).flatMap((h) => [h.pre || 0, h.post || 0])));
    const pct = (v) => (v === null || v === undefined ? 0 : (v / gMax.value) * 100);
    const fmt = (v) => (v === null || v === undefined ? '—' : Math.round(v * 10) / 10);
    const filmNames = Object.fromEntries(FILMS.map((f) => [f.id, f.title]));

    const records = computed(() => hotspots.value.flatMap((h) => (h.observations || []).map((o, i) => ({ ...o, code: h.code, name: h.name, key: h._id + i })))
      .sort((a, b) => new Date(b.at) - new Date(a.at)));

    async function addObs() {
      obsErr.value = ''; obsOk.value = false; saving.value = true;
      try {
        await api(`/api/hotspots/${obs.hotspot}/observations`, { method: 'POST', body: { ...obs } });
        obsOk.value = true; obs.note = '';
        await load();
        setTimeout(() => { obsOk.value = false; }, 2500);
      } catch (e) { obsErr.value = e.data?.error || '儲存失敗'; }
      saving.value = false;
    }
    function exportCsv() {
      const head = ['熱點代碼', '熱點名稱', '階段', '日期', '時段', '汽車違停', '機車違停', '行人被迫走入車道', '描述'];
      const rows = records.value.map((r) => [r.code, r.name, r.phase === 'pre' ? '前測' : '後測', r.date, r.slot === 'weekend' ? '假日尖峰' : '平日傍晚', r.car, r.scooter, r.pedForced, (r.note || '').replace(/"/g, '""')]);
      const csv = '﻿' + [head, ...rows].map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
      a.download = `一中商圈現勘紀錄_${today}.csv`; a.click();
    }
    function tip(e, text) {
      if (!e) { tipText.value = ''; return; }
      tipText.value = text;
      tipPos.value = { left: `${Math.min(e.clientX + 14, innerWidth - 260)}px`, top: `${e.clientY + 16}px` };
    }

    onMounted(() => { load(); setInterval(load, 30000); });
    return { kpi, kpis, hotspots, updated, showTable, srcRows, srcMax, pct, fmt, filmNames, obs, saving, obsErr, obsOk, records, addObs, exportCsv, tip, tipText, tipPos };
  },
}).mount('#app');
