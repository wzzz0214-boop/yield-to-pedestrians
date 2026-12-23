import { gsap, ScrollTrigger, intro, api, countUp, setCursor, isTouch, reduced, splitChars, sfx } from './core.js';
import { createScene } from './scene.js';

gsap.registerPlugin(window.MotionPathPlugin);

/* ---------------- 3D Hero ---------------- */
const canvas = document.querySelector('.hero__canvas');
const hud = document.querySelector('.tow-hud');
const $ = (s) => document.querySelector(s);
let scene = null;

const msgs = {
  1: '拖走一台！斑馬線上的行人不用再繞進車道了。',
  2: '再一台。注意看：行人變成 <span class="t-green">綠色</span>，代表安全通過。',
};

try {
  scene = createScene(canvas, {
    gsap,
    isTouch,
    labels: $('.hero__labels'),
    onHover: (u) => { setCursor(u ? 'TOW' : 'DRAG'); if (u) sfx('grab'); },
    onTow: (n, total) => {
      sfx('tow');
      $('[data-tow-count]').textContent = n;
      $('[data-tow-bar]').style.width = `${(n / total) * 100}%`;
      if (msgs[n]) $('[data-tow-msg]').innerHTML = msgs[n];
      gsap.fromTo('[data-tow-count]', { scale: 1.8 }, { scale: 1, duration: .6, ease: 'back.out(3)' });
    },
    onCleared: () => {
      hud.classList.add('is-clear'); sfx('cleared');
      $('[data-tow-msg]').innerHTML = '<span class="t-green">路口淨空 ✓</span> 這才是一中街該有的樣子。';
      $('[data-tow-reset]').hidden = false;
    },
  });
  $('[data-tow-total]').textContent = scene.total;
} catch (err) {
  // 沒有 WebGL 時退回靜態背景
  console.warn('WebGL unavailable', err);
  canvas.style.background = 'repeating-linear-gradient(90deg,#F4F2EC 0 40px,transparent 40px 80px) center 70% / 100% 120px no-repeat, #111317';
  hud.style.display = 'none';
}

canvas.addEventListener('pointerenter', () => setCursor('DRAG'));
canvas.addEventListener('pointerleave', () => setCursor(null));

$('[data-tow-reset]').addEventListener('click', () => {
  scene?.reset();
  hud.classList.remove('is-clear');
  $('[data-tow-count]').textContent = 0;
  $('[data-tow-bar]').style.width = '0%';
  $('[data-tow-msg]').innerHTML = '違停又回來了…… 再拖一次吧。';
  $('[data-tow-reset]').hidden = true;
});

// 手機：預設不攔截手勢（才能往下捲），按鈕開啟旋轉
if (isTouch && scene) {
  const b = $('[data-touch-3d]');
  b.hidden = false;
  let on = false;
  b.addEventListener('click', () => {
    on = !on;
    scene.enableControls(on);
    canvas.style.touchAction = on ? 'none' : 'pan-y';
    b.classList.toggle('is-active', on);
    b.textContent = on ? '✕ 停止旋轉' : '☝ 啟用旋轉';
  });
}

// 離開畫面就暫停渲染
if (scene) {
  new IntersectionObserver(([e]) => (e.isIntersecting ? scene.resume() : scene.pause())).observe(canvas);
}

/* ---------------- 捲動動畫 ---------------- */
intro.then(() => {
  // Hero 往下捲時：鏡頭下沉、UI 淡出
  ScrollTrigger.create({
    trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true,
    onUpdate: (s) => scene?.setProgress(s.progress),
  });
  if (!reduced) {
    gsap.to('.hero__ui', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });
    gsap.from('.tapes .tape--red', { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '.tapes', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.tapes .tape--white', { xPercent: 12, ease: 'none', scrollTrigger: { trigger: '.tapes', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  // 宣言：逐字亮起
  const text = $('[data-scrub-text]');
  const chars = splitChars(text, { inline: true });
  if (reduced) gsap.set(chars, { opacity: 1 });
  else gsap.to(chars, { opacity: 1, stagger: .02, ease: 'none', scrollTrigger: { trigger: text, start: 'top 78%', end: 'bottom 50%', scrub: .6 } });

  // 資料庫統計
  api('/api/stats').then((s) => {
    document.querySelectorAll('[data-stat]').forEach((el) => {
      const v = s[el.dataset.stat] ?? 0;
      ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => countUp(el, v, { duration: 2.4 }) });
    });
  }).catch(() => {});

  rules();
  route();
  explore();
  ScrollTrigger.refresh();
});

/* ---------------- 標線字典：水平捲動 ---------------- */
function rules() {
  const section = $('.rules');
  const track = $('.rules__track');
  const cards = gsap.utils.toArray('.rule-card');
  const idx = $('[data-rule-idx]');
  const dist = () => track.scrollWidth - window.innerWidth;

  const tween = gsap.to(track, {
    x: () => -dist(),
    ease: 'none',
    scrollTrigger: {
      trigger: section, start: 'top top', end: () => `+=${dist()}`,
      pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
      onUpdate: (s) => { idx.textContent = String(Math.min(cards.length, Math.floor(s.progress * cards.length * 0.999) + 1)).padStart(2, '0'); },
    },
  });
  if (reduced) return;
  cards.forEach((card) => {
    const st = { trigger: card, containerAnimation: tween, start: 'left 85%', end: 'left 30%', scrub: true };
    const line = card.querySelector('.line, .walkway');
    const stripes = card.querySelector('.stripes');
    const measure = card.querySelector('.measure');
    if (line) gsap.from(line, { scaleY: 0, ease: 'none', scrollTrigger: st });
    if (stripes) gsap.from(stripes, { backgroundPositionX: '-400px', opacity: 0, ease: 'none', scrollTrigger: st });
    if (measure) gsap.from(measure, { scale: 0, ease: 'none', scrollTrigger: st });
    gsap.from(card.querySelector('h3'), { xPercent: 30, opacity: 0, ease: 'none', scrollTrigger: { ...st, start: 'left 95%', end: 'left 50%' } });
  });
}

/* ---------------- 三分鐘路線 ---------------- */
function route() {
  const path = $('#routePath');
  const len = path.getTotalLength();
  const sec = $('[data-route-sec]');
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  const state = { s: 0 };
  const tl = gsap.timeline({
    scrollTrigger: { trigger: '.route', start: 'top top', end: '+=180%', pin: '.route__pin', scrub: .8 },
  });
  tl.to(path, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
    .to('.route__walker', { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, ease: 'none', duration: 1 }, 0)
    .to(state, { s: 180, ease: 'none', duration: 1, onUpdate: () => { sec.textContent = String(Math.round(state.s)).padStart(3, '0'); } }, 0)
    .from('.route__goal', { scale: 0, transformOrigin: 'center', duration: .1, ease: 'back.out(3)' }, .9);
  gsap.set('.route__walker', { x: 150, y: 650 });
}

/* ---------------- 探索索引：滑鼠跟隨預覽 ---------------- */
function explore() {
  if (isTouch) return;
  const pv = $('.index-preview');
  const xTo = gsap.quickTo(pv, 'x', { duration: .6, ease: 'power3' });
  const yTo = gsap.quickTo(pv, 'y', { duration: .6, ease: 'power3' });
  const rTo = gsap.quickTo(pv, 'rotation', { duration: .8, ease: 'power3' });
  let lastX = 0;
  window.addEventListener('pointermove', (e) => { xTo(e.clientX + 170); yTo(e.clientY); rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * .6)); lastX = e.clientX; });
  document.querySelectorAll('.index__row').forEach((row) => {
    row.addEventListener('pointerenter', () => {
      pv.querySelectorAll('.pv').forEach((p) => p.classList.toggle('is-on', p.classList.contains(`pv--${row.dataset.preview}`)));
      gsap.to(pv, { opacity: 1, scale: 1, duration: .5, ease: 'expo.out' });
    });
    row.addEventListener('pointerleave', () => gsap.to(pv, { opacity: 0, scale: .6, duration: .4, ease: 'expo.out' }));
  });
}
