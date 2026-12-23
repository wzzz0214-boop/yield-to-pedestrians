import { render } from './tpl/feedback.js';
import { createApp, ref, reactive, computed, onMounted, nextTick } from 'vue';
import { gsap, ScrollTrigger, api, reduced, sfx } from './core.js';
import { track } from './track.js';

const ROLES = ['被拖吊領車', '準備停車的駕駛', '行人', '店家', '其他'];
const IMPACTS = [
  { k: 'sightline', t: '遮住路口視線，讓行人和來車看不到彼此' },
  { k: 'forcedRoad', t: '佔住人行道，逼行人走進車道' },
  { k: 'cityscape', t: '只是影響市容' },
  { k: 'none', t: '沒什麼影響' },
];
const WILL = [{ k: 'yes', t: '會' }, { k: 'maybe', t: '看情況' }, { k: 'no', t: '不會' }];
const HELP = ['', '1・沒什麼幫助', '2・有一點點', '3・普通', '4・有幫助，下次會注意', '5・很有幫助，會分享出去'];
const SRCN = { tow: '保管場', hotspot: '熱點告示牌', lot: '停車場入口', ticket: '罰單頁', web: '網站' };
const src = new URLSearchParams(location.search).get('src') || 'web';
const blank = () => ({ role: '', impacts: [], willPark: '', helpful: 0, message: '', pledge: false, website: '' });

createApp({
  render,
  setup() {
    const form = reactive(blank());
    const errors = ref({});
    const sending = ref(false);
    const done = ref(null);
    const rows = ref([]);
    const stats = ref({ total: 0, byRole: Object.fromEntries(ROLES.map((r) => [r, 0])), correctRate: 0, willParkRate: 0, helpfulAvg: 0, pledges: 0 });
    const loading = ref(true);
    const newId = ref(null);
    const helpfulText = computed(() => HELP[form.helpful] || '點一個號誌牌給分');
    const maxRole = computed(() => Math.max(1, ...Object.values(stats.value.byRole)));

    async function load() {
      const data = await api('/api/feedback?limit=24');
      rows.value = data.rows; stats.value = data.stats; loading.value = false;
    }
    function toggleImpact(k) {
      const i = form.impacts.indexOf(k);
      if (i >= 0) form.impacts.splice(i, 1); else form.impacts.push(k);
    }
    function validate() {
      const e = {};
      if (!form.role) e.role = '請選擇身分';
      if (!form.impacts.length) e.impacts = '至少選一項';
      if (!form.willPark) e.willPark = '請選一個';
      if (!form.helpful) e.helpful = '請給個分數';
      if (form.message.length > 300) e.message = '最多 300 字';
      errors.value = e;
      return !Object.keys(e).length;
    }
    async function submit() {
      if (!validate()) { nextTick(() => document.querySelector('.field__err')?.closest('.field')?.scrollIntoView({ behavior: 'smooth', block: 'center' })); return; }
      sending.value = true;
      try {
        const doc = await api('/api/feedback', { method: 'POST', body: { ...form, src } });
        done.value = doc; newId.value = doc._id;
        track('survey', { src }); sfx('receipt');
        await load(); await nextTick();
        if (!reduced) gsap.from('.ticket', { y: 40, opacity: 0, rotate: -2, duration: 1, ease: 'expo.out' });
        document.querySelector('.fb__form').scrollIntoView({ behavior: 'smooth', block: 'start' });
        ScrollTrigger.refresh();
      } catch (err) {
        errors.value = err.data?.errors || { form: '送出失敗，請稍後再試' };
      } finally { sending.value = false; }
    }
    function reset() { Object.assign(form, blank()); done.value = null; errors.value = {}; }
    function timeAgo(iso) {
      const s = (Date.now() - new Date(iso)) / 1000;
      if (s < 60) return '剛剛'; if (s < 3600) return `${Math.floor(s / 60)} 分鐘前`;
      if (s < 86400) return `${Math.floor(s / 3600)} 小時前`; return `${Math.floor(s / 86400)} 天前`;
    }
    onMounted(async () => {
      await load().catch(() => {});
      await nextTick();
      if (!reduced) {
        gsap.from('.fb__stats > *', { y: 30, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', delay: .3 });
        gsap.from('.form > *', { y: 30, opacity: 0, duration: 1, stagger: .06, ease: 'expo.out', delay: .4 });
        if (document.querySelector('.note')) gsap.from('.note', { y: 40, opacity: 0, duration: .9, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: '.wall__grid', start: 'top 85%' } });
      }
      ScrollTrigger.refresh();
    });
    return { form, errors, sending, done, rows, stats, loading, newId, roles: ROLES, impacts: IMPACTS, willOpts: WILL, helpfulText, maxRole, toggleImpact, submit, reset, timeAgo, srcName: (s) => SRCN[s] || '網站' };
  },
}).mount('#app');
