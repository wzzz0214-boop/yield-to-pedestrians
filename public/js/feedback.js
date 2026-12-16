import { createApp, ref, reactive, computed, onMounted, nextTick } from 'vue';
import { gsap, ScrollTrigger, api, reduced } from './core.js';

const ROLES = ['學生', '居民', '店家', '駕駛', '路過的人'];
const RATING = ['', '1 · 沒什麼感覺', '2 · 有一點點', '3 · 普通，有想一下', '4 · 有幫助，下次會注意', '5 · 很有幫助，我會分享出去'];
const blank = () => ({ name: '', role: '', rating: 0, hotspot: '', message: '', pledge: false, website: '' });

createApp({
  setup() {
    const form = reactive(blank());
    const errors = ref({});
    const sending = ref(false);
    const done = ref(null);
    const rows = ref([]);
    const stats = ref({ total: 0, avg: 0, byRole: Object.fromEntries(ROLES.map((r) => [r, 0])), pledges: 0 });
    const hotspots = ref([]);
    const loading = ref(true);
    const newId = ref(null);

    const ratingText = computed(() => RATING[form.rating] || '點一個號誌牌給分');
    const maxRole = computed(() => Math.max(1, ...Object.values(stats.value.byRole)));
    const starFill = (n) => Math.max(0, Math.min(1, stats.value.avg - (n - 1))) * 100;

    async function load() {
      const data = await api('/api/feedback?limit=24');
      rows.value = data.rows;
      stats.value = data.stats;
      loading.value = false;
    }

    function validate() {
      const e = {};
      if (!form.role) e.role = '請選擇身分';
      if (!form.rating) e.rating = '請給個分數';
      if (form.message.trim().length < 4) e.message = '至少寫 4 個字吧';
      if (form.message.length > 500) e.message = '最多 500 字';
      errors.value = e;
      return !Object.keys(e).length;
    }

    async function submit() {
      if (!validate()) {
        nextTick(() => document.querySelector('.field__err')?.closest('.field')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
        return;
      }
      sending.value = true;
      try {
        const doc = await api('/api/feedback', { method: 'POST', body: { ...form } });
        done.value = doc;
        newId.value = doc._id;
        await load();
        await nextTick();
        if (!reduced) gsap.from('.ticket', { y: 40, opacity: 0, rotate: -2, duration: 1, ease: 'expo.out' });
        ScrollTrigger.refresh();
      } catch (err) {
        errors.value = err.data?.errors || { form: '送出失敗，請稍後再試' };
      } finally {
        sending.value = false;
      }
    }

    function reset() { Object.assign(form, blank()); done.value = null; errors.value = {}; }

    function timeAgo(iso) {
      const s = (Date.now() - new Date(iso)) / 1000;
      if (s < 60) return '剛剛';
      if (s < 3600) return `${Math.floor(s / 60)} 分鐘前`;
      if (s < 86400) return `${Math.floor(s / 3600)} 小時前`;
      return `${Math.floor(s / 86400)} 天前`;
    }

    onMounted(async () => {
      const [, hs] = await Promise.all([load(), api('/api/hotspots')]).catch(() => [null, []]);
      hotspots.value = hs || [];
      await nextTick();
      if (!reduced) {
        gsap.from('.fb__stats > *', { y: 30, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', delay: .3 });
        gsap.from('.form > *', { y: 30, opacity: 0, duration: 1, stagger: .06, ease: 'expo.out', delay: .4 });
        if (document.querySelector('.note')) gsap.from('.note', { y: 40, opacity: 0, duration: .9, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: '.wall__grid', start: 'top 85%' } });
      }
      ScrollTrigger.refresh();
    });

    return { form, errors, sending, done, rows, stats, hotspots, loading, newId, roles: ROLES, ratingText, maxRole, starFill, submit, reset, timeAgo };
  },
}).mount('#app');
