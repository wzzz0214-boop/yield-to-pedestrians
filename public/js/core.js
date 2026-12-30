// =========================================================================
// core.js — 每一頁共用：導覽列、選單、游標、平滑捲動、轉場、Reveal 動畫
// =========================================================================
import Lenis from '/vendor/lenis/lenis.mjs';
import { initSfx, sfx, setEnabled, isEnabled, onChange } from './audio/sfx.js';
export { sfx };

const { gsap, ScrollTrigger } = window;
gsap.registerPlugin(ScrollTrigger);
document.documentElement.classList.remove('no-js');

export { gsap, ScrollTrigger };
export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

export const PAGES = [
  { href: '/', key: 'home', n: '01', t: 'Home', z: '首頁' },
  { href: '/check', key: 'check', n: '02', t: 'Park Check', z: '停車前檢查地圖' },
  { href: '/scan', key: 'scan', n: '03', t: 'Scan', z: '掃碼體驗（QR）' },
  { href: '/map', key: 'map', n: '04', t: 'Hotspots', z: '違停熱點地圖' },
  { href: '/parking', key: 'parking', n: '05', t: 'Parking', z: '合法停車場' },
  { href: '/video', key: 'video', n: '06', t: '30s Films', z: '三支情境短影音' },
  { href: '/feedback', key: 'feedback', n: '07', t: 'Survey', z: '不記名問卷' },
  { href: '/dashboard', key: 'dashboard', n: '08', t: 'Results', z: '成效儀表板' },
  { href: '/about', key: 'about', n: '09', t: 'About', z: '企劃・AI 紀錄' },
];
const page = document.body.dataset.page || 'home';

export async function api(url, opts = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) { const e = new Error('API error'); e.status = res.status; e.data = data; throw e; }
  return data;
}

/* ---------- Logo（斑馬線 + 行人） ---------- */
export const LOGO = `<svg class="logo__mark" viewBox="0 0 34 34" aria-hidden="true">
  <rect x="0.75" y="0.75" width="32.5" height="32.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <g fill="currentColor"><rect x="6" y="22" width="3" height="7"/><rect x="11.5" y="22" width="3" height="7"/><rect x="17" y="22" width="3" height="7"/><rect x="22.5" y="22" width="3" height="7"/></g>
  <circle cx="17" cy="7.5" r="2.4" fill="currentColor"/>
  <path d="M17 10.5v6m0 0-3 3.5m3-3.5 3 3.5M13.5 13l3.5-1.5 3.5 1.5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>
</svg>`;

/* ---------- 共用外框 ---------- */
function renderChrome() {
  const cur = PAGES.find((p) => p.key === page) || PAGES[0];
  document.body.insertAdjacentHTML('afterbegin', `
    <a class="sr-only" href="#main">跳到主要內容</a>
    <header class="site-header">
      <a class="logo" href="/" aria-label="讓路給行人 首頁" data-cursor="hover">${LOGO}
        <span class="logo__txt">YIELD<small>讓路給行人</small></span></a>
      <div class="header-status mono">
        <span class="live">一中商圈・TAICHUNG</span>
        <span>24.1494°N 120.6853°E</span>
        <span data-clock>--:--:--</span>
      </div>
      <div class="header-actions">
        <button class="sound-btn" aria-pressed="false" aria-label="背景音樂與互動音效" data-cursor="hover">
          <span class="sound-btn__eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="sound-btn__txt">SOUND <b>OFF</b></span>
        </button>
        <button class="menu-btn" aria-expanded="false" aria-controls="menu" data-cursor="hover">
          <span class="menu-btn__txt">${cur.n} / MENU</span><span class="menu-btn__icon"><i></i><i></i></span>
        </button>
      </div>
    </header>
    <nav class="menu" id="menu" aria-label="主選單">
      <ul class="menu__list">
        ${PAGES.map((p) => `<li class="menu__item"><a class="menu__link ${p.key === page ? 'is-current' : ''}" href="${p.href}" data-cursor="hover">
          <span class="n">${p.n}</span><span class="t">${p.t}</span><span class="z">${p.z}</span></a></li>`).join('')}
      </ul>
      <aside class="menu__aside">
        <div class="zebra-v"></div>
        <div class="big">GIVE<br>WAY.</div>
        <div class="info mono t-muted">
          <span>一中商圈違停改善與情境式數位道安教育</span>
          <span>EXPRESS · NEDB · VUE 3 · THREE.JS · LEAFLET · GSAP</span>
          <span data-clock>--:--:--</span>
        </div>
      </aside>
    </nav>
    <div class="grain" aria-hidden="true"></div>
    <div class="cursor" aria-hidden="true"><span class="cursor__label"></span></div>
    <div class="transition" aria-hidden="true">${'<i></i>'.repeat(7)}</div>
  `);

  const foot = document.getElementById('footer');
  if (foot) {
    foot.className = 'site-footer';
    foot.innerHTML = `
      <div class="site-footer__zebra" data-footer-zebra></div>
      <div class="site-footer__inner">
        <div class="site-footer__cta">
          <h2 class="display" data-split>Park right.<br><span class="t-red">Walk safe.</span></h2>
          <div class="btns">
            <a class="btn btn--red" href="/parking" data-cursor="hover">找停車場 <span class="arr">→</span></a>
            <a class="btn btn--ghost" href="/feedback" data-cursor="hover">留下回饋 <span class="arr">→</span></a>
          </div>
        </div>
        <div class="site-footer__cols">
          <div><span class="mono t-dim">Index</span>${PAGES.slice(0, 5).map((p) => `<a href="${p.href}">${p.n} ${p.z}</a>`).join('')}</div>
          <div><span class="mono t-dim">&nbsp;</span>${PAGES.slice(5).map((p) => `<a href="${p.href}">${p.n} ${p.z}</a>`).join('')}</div>
          <div><span class="mono t-dim">Location</span><span class="t-muted">臺中市北區・一中商圈</span><span class="t-muted mono">24.1494°N 120.6853°E</span></div>
          <div><span class="mono t-dim">Colophon</span><span class="t-muted">網站設計期末專題（個人）</span><span class="t-muted">依《減少汽機車違規停車行為》企劃書實作</span><span class="t-muted">車位數未串接 TDX 前為模擬值</span><a href="/about#ai-log">AI 使用紀錄 →</a><a href="/about#security">ZAP 安全掃描 ✓ →</a></div>
        </div>
        <div class="site-footer__giant" aria-hidden="true">YIELD<span>.</span></div>
      </div>`;
  }
}

/* ---------- 時鐘 ---------- */
function clock() {
  const els = document.querySelectorAll('[data-clock]');
  const fmt = new Intl.DateTimeFormat('zh-TW', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Taipei' });
  const tick = () => { const s = fmt.format(new Date()) + ' TPE'; els.forEach((e) => { e.textContent = s; }); };
  tick(); setInterval(tick, 1000);
}

/* ---------- 選單 ---------- */
let lenis;
function menu() {
  const btn = document.querySelector('.menu-btn');
  const el = document.getElementById('menu');
  const links = el.querySelectorAll('.menu__link');
  let open = false;
  const tl = gsap.timeline({ paused: true })
    .set(el, { visibility: 'visible' })
    .to(el, { clipPath: 'inset(0 0 0% 0)', duration: .9, ease: 'expo.inOut' })
    .from(links, { yPercent: 110, duration: .9, stagger: .05, ease: 'expo.out' }, '-=.4')
    .from('.menu__aside > *', { opacity: 0, y: 20, stagger: .08, duration: .6 }, '-=.7');
  const toggle = (v = !open) => {
    open = v;
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    if (open) { tl.timeScale(1).play(); lenis?.stop(); sfx('menuOpen'); } else { tl.timeScale(1.6).reverse(); lenis?.start(); sfx('menuClose'); }
  };
  btn.addEventListener('click', () => toggle());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) toggle(false); });
  links.forEach((a) => a.addEventListener('click', () => { if (a.classList.contains('is-current')) toggle(false); }));
}

/* ---------- 游標 ---------- */
function cursor() {
  if (isTouch) return;
  const c = document.querySelector('.cursor');
  const label = c.querySelector('.cursor__label');
  const x = gsap.quickTo(c, 'x', { duration: .45, ease: 'power3' });
  const y = gsap.quickTo(c, 'y', { duration: .45, ease: 'power3' });
  window.addEventListener('pointermove', (e) => { x(e.clientX); y(e.clientY); c.classList.add('is-on'); }, { passive: true });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor], a, button, input, select, textarea, label');
    c.classList.remove('is-hover', 'is-label');
    if (!t) return;
    const v = t.dataset.cursor;
    if (v && v !== 'hover') { label.textContent = v; c.classList.add('is-label'); } else c.classList.add('is-hover');
  });
}

/* ---------- 平滑捲動 ---------- */
function smooth() {
  if (reduced) return;
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
  window.lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -80 }); }
  }));
}

/* ---------- 頁面轉場（斑馬線遮罩） ---------- */
function transitions() {
  const bars = document.querySelectorAll('.transition i');
  const came = sessionStorage.getItem('ytp-tr') === '1';
  sessionStorage.removeItem('ytp-tr');
  if (came && !reduced) {
    gsap.set(bars, { scaleY: 1 });
    gsap.to(bars, { scaleY: 0, transformOrigin: 'bottom', duration: .8, ease: 'expo.inOut', stagger: { each: .05, from: 'center' }, delay: .05 });
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    if (a.target || url.origin !== location.origin || a.hasAttribute('download')) return;
    if (url.pathname === location.pathname) return;
    if (url.pathname.startsWith('/api') || url.pathname.startsWith('/vendor')) return;
    e.preventDefault();
    if (reduced) { location.href = url.href; return; }
    sessionStorage.setItem('ytp-tr', '1');
    sfx('transition');
    gsap.to(bars, {
      scaleY: 1, transformOrigin: 'top', duration: .7, ease: 'expo.inOut', stagger: { each: .05, from: 'edges' },
      onComplete: () => { location.href = url.href; },
    });
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted) gsap.set(bars, { scaleY: 0 }); });
}

/* ---------- Preloader（只在首頁第一次進站） ---------- */
function preloader() {
  return new Promise((resolve) => {
    const el = document.querySelector('.preloader');
    if (!el) return resolve();
    sessionStorage.setItem('ytp-seen', '1');
    const digits = el.querySelectorAll('.preloader__count span');
    const msg = el.querySelector('[data-pl-msg]');
    const msgs = ['柏油鋪設中…', '畫上紅線…', '刷白斑馬線…', '清空路口…', '行人通行'];
    const state = { v: 0 };
    const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : window.addEventListener('load', r)));
    gsap.timeline()
      .to(state, {
        v: 100, duration: 2.2, ease: 'power2.inOut',
        onUpdate() {
          const s = String(Math.round(state.v)).padStart(3, '0');
          digits.forEach((d, i) => { d.textContent = s[i]; });
          msg.textContent = msgs[Math.min(4, Math.floor(state.v / 21))];
        },
      })
      .add(() => loaded)
      .to(digits, { yPercent: -110, stagger: .06, duration: .6, ease: 'expo.in' })
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onStart: () => { document.body.classList.remove('is-loading'); resolve(); } }, '-=.15')
      .add(() => el.remove());
  });
}

/* ---------- Split：依 <br> 切行，或切成單字 ---------- */
export function splitLines(el) {
  if (el.dataset.splitDone) return el.querySelectorAll('.split-inner');
  const parts = el.innerHTML.split(/<br\s*\/?>/i);
  el.innerHTML = parts.map((p) => `<span class="split-line"><span class="split-inner" style="display:inline-block">${p}</span></span>`).join('');
  el.dataset.splitDone = '1';
  return el.querySelectorAll('.split-inner');
}
export function splitChars(el, { inline = false } = {}) {
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        [...n.textContent].forEach((ch) => {
          if (ch === ' ') { frag.append(' '); return; }
          const s = document.createElement('span');
          s.className = 'char'; if (!inline) s.style.display = 'inline-block'; s.textContent = ch;
          frag.append(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
  return el.querySelectorAll('.char');
}

/* ---------- Reveal 動畫 ---------- */
function reveals() {
  if (reduced) return;
  document.querySelectorAll('[data-split]').forEach((el) => {
    const lines = splitLines(el);
    const now = el.dataset.split === 'now';
    gsap.from(lines, {
      yPercent: 115, rotate: 2, duration: 1.2, ease: 'expo.out', stagger: .09,
      delay: now ? .15 : 0,
      scrollTrigger: now ? undefined : { trigger: el, start: 'top 88%' },
    });
  });
  document.querySelectorAll('[data-chars]').forEach((el) => {
    const chars = splitChars(el);
    el.style.overflow = 'hidden';
    gsap.from(chars, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .03, delay: .1, scrollTrigger: el.dataset.chars === 'now' ? undefined : { trigger: el, start: 'top 88%' } });
  });
  gsap.utils.toArray('[data-reveal="fade"]').forEach((el) => {
    gsap.from(el, { y: 48, opacity: 0, duration: 1.2, ease: 'expo.out', delay: +(el.dataset.delay || 0), scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  gsap.utils.toArray('[data-reveal="clip"]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  gsap.utils.toArray('[data-reveal="line"]').forEach((el) => {
    gsap.from(el, { scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 92%' } });
  });
  gsap.utils.toArray('[data-stagger]').forEach((el) => {
    gsap.from(el.children, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  gsap.utils.toArray('[data-parallax]').forEach((el) => {
    const amt = parseFloat(el.dataset.parallax) || .2;
    gsap.to(el, { yPercent: -amt * 100, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  const fz = document.querySelector('[data-footer-zebra]');
  if (fz) gsap.from(fz, { scaleX: 0, ease: 'none', scrollTrigger: { trigger: fz, start: 'top bottom', end: 'top 50%', scrub: true } });
}

export function countUp(el, to, { duration = 2, decimals = 0 } = {}) {
  const o = { v: 0 };
  const fmt = (v) => v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  if (reduced) { el.textContent = fmt(to); return; }
  gsap.to(o, { v: to, duration, ease: 'expo.out', onUpdate: () => { el.textContent = fmt(o.v); } });
}

/* ---------- 跑馬燈（隨捲動速度加速、反向） ---------- */
export function marquees() {
  document.querySelectorAll('.marquee').forEach((m) => {
    const track = m.querySelector('.marquee__track');
    track.innerHTML += track.innerHTML;
    const dir = m.dataset.dir === 'right' ? 1 : -1;
    let x = 0; let speed = 1;
    const half = () => track.scrollWidth / 2;
    gsap.ticker.add(() => {
      const v = window.lenis ? Math.abs(window.lenis.velocity) : 0;
      speed += ((1 + v * .12) - speed) * .1;
      x += dir * speed * .6;
      const w = half();
      if (x <= -w) x += w;
      if (x > 0) x -= w;
      track.style.transform = `translate3d(${x}px,0,0)`;
    });
  });
}

/* ---------- 啟動 ---------- */
let introResolve;
export const intro = new Promise((r) => { introResolve = r; });

// PWA：註冊 Service Worker（可加到主畫面）
function registerSW() {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    // 已經有舊版 Service Worker 時，新版接手後自動重新整理一次，避免新頁面配到舊程式
    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then((r) => r.update()).catch(() => {}));
  }
}

/* ---------- 聲音開關 ---------- */
function soundToggle() {
  initSfx();
  const btn = document.querySelector('.sound-btn');
  const ui = (on) => {
    btn.setAttribute('aria-pressed', String(on));
    btn.querySelector('b').textContent = on ? 'ON' : 'OFF';
    document.body.classList.toggle('sound-on', on);
  };
  ui(isEnabled());
  onChange(ui);
  btn.addEventListener('click', () => setEnabled(!isEnabled()));
}

function boot() {
  registerSW();
  renderChrome();
  clock();
  menu();
  soundToggle();
  cursor();
  smooth();
  transitions();
  marquees();
  preloader().then(() => {
    reveals();
    introResolve();
    requestAnimationFrame(() => ScrollTrigger.refresh());
  });
  // 字型載入後重新計算位置
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
boot();

/* ---------- 讓其他模組控制游標文字 ---------- */
export function setCursor(label) {
  const c = document.querySelector('.cursor');
  if (!c) return;
  c.classList.remove('is-hover', 'is-label');
  if (label) { c.querySelector('.cursor__label').textContent = label; c.classList.add('is-label'); }
}
