// 30 秒宣導短片：整支片就是一條 GSAP timeline
import { gsap, intro, reduced } from './core.js';

const $ = (s) => document.getElementById(s);
const DURATION = 30;

const CHAPTERS = [
  { t: 0, end: 3.5, title: '片頭', desc: '30 秒，一個路口的故事。', th: 'th-1', label: '30' },
  { t: 3.5, end: 9, title: '只是停一下', desc: '傍晚的一中街口，一台機車停上斑馬線。', th: 'th-2' },
  { t: 9, end: 15.5, title: '走進車道', desc: '行人被擋住，只能繞進車道，汽車迎面而來。', th: 'th-3' },
  { t: 15.5, end: 20.5, title: '0 秒都不能停', desc: '斑馬線上不能臨停，也不能停車。', th: 'th-4' },
  { t: 20.5, end: 26, title: '多走三分鐘', desc: '機車改停停車場，行人直直走過去。', th: 'th-5' },
  { t: 26, end: 30, title: '讓路給行人', desc: '片尾：YIELD TO PEDESTRIANS。', th: 'th-6' },
];
const SUBS = [
  [3.6, 6.3, '18:42，一中街。下課、下班、逛夜市。'],
  [6.4, 9, '「只是停一下而已。」'],
  [9, 12.6, '但被擋住的她，只能走進車道。'],
  [12.6, 15.4, '一台車停錯位置，就把行人推向危險。'],
  [20.7, 23.6, '停進停車場，只要多走三分鐘。'],
  [23.6, 26, '她不用再繞路。'],
];

/* ---------- 建立時間軸 ---------- */
const tl = gsap.timeline({ paused: true, onUpdate: update, onComplete: () => setPlaying(false) });
const S = { scooter: $('scooter'), car: $('car'), ped: $('ped') };

// 初始狀態
gsap.set(S.scooter, { left: '110%', top: '29%', rotation: 180, opacity: 1 });
gsap.set(S.car, { left: '112%', top: '24%' });
gsap.set(S.ped, { left: '49.2%', top: '7%' });
gsap.set('#cardTitle', { opacity: 1 });

tl
  // 0 — 片頭
  .from('#cardTitle .display', { yPercent: 40, opacity: 0, duration: 1, ease: 'expo.out' }, 0.2)
  .from('#cardTitle .zh-display, #cardTitle .mono', { y: 20, opacity: 0, duration: .8, stagger: .15, ease: 'expo.out' }, 0.6)
  .to('#cardTitle', { opacity: 0, duration: .5 }, 3.1)
  // 3.5 — 機車駛入停上斑馬線
  .to(S.scooter, { left: '46.5%', duration: 2, ease: 'power3.out' }, 4.2)
  .to(S.scooter, { rotation: 172, duration: .3, yoyo: true, repeat: 1 }, 6.2)
  // 9 — 行人被擋，繞進車道
  .to(S.ped, { top: '19%', duration: 1.1, ease: 'none' }, 9)
  .to(S.ped, { left: '60%', top: '33%', duration: 1, ease: 'sine.inOut' }, 10.6)
  .to(S.car, { left: '68%', duration: 1.8, ease: 'power2.out' }, 11)
  .to('#flash', { opacity: .55, duration: .08, yoyo: true, repeat: 3 }, 12.7)
  .to('#honk', { opacity: 1, scale: 1.2, duration: .15 }, 12.7)
  .to('#honk', { opacity: 0, duration: .4 }, 13.6)
  .to('#stage', { x: 6, duration: .05, yoyo: true, repeat: 7 }, 12.7)
  .to(S.ped, { top: '58%', duration: 1.2, ease: 'none' }, 13.3)
  .to(S.ped, { left: '49.2%', top: '84%', duration: 1, ease: 'none' }, 14.5)
  // 15.5 — 規則字卡
  .fromTo('#cardStat', { opacity: 0 }, { opacity: 1, duration: .3 }, 15.5)
  .from('#cardStat .zh-display', { yPercent: 30, opacity: 0, duration: .9, ease: 'expo.out' }, 15.7)
  .to('#cardStat', { opacity: 0, duration: .4 }, 20.1)
  // 20.5 — 重來一次：機車停進停車場
  .set(S.car, { left: '112%' }, 20.5)
  .set(S.ped, { left: '49.2%', top: '7%' }, 20.5)
  .to('.st-park-route', { clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'power2.inOut' }, 20.9)
  .to(S.scooter, { left: '58%', top: '14%', rotation: 90, duration: .9, ease: 'sine.inOut' }, 21)
  .to(S.scooter, { left: '77.5%', top: '10%', rotation: 0, duration: 1.2, ease: 'sine.inOut' }, 21.9)
  .to(S.scooter, { opacity: 0, scale: .5, duration: .3 }, 23)
  .fromTo('.st-park', { scale: 1 }, { scale: 1.2, duration: .2, yoyo: true, repeat: 1 }, 23)
  .to('.st-path', { scaleY: 1, duration: 1, ease: 'power2.inOut' }, 23)
  .to(S.ped, { top: '84%', duration: 2.4, ease: 'none' }, 23.3)
  // 26 — 片尾
  .fromTo('#cardEnd', { opacity: 0 }, { opacity: 1, duration: .4 }, 26)
  .from('#cardEnd .display', { yPercent: 40, opacity: 0, duration: 1, ease: 'expo.out' }, 26.2)
  .from('#cardEnd .mono', { opacity: 0, y: 10, stagger: .2, duration: .6 }, 26.6)
  .from('#cardEnd .zebra-end', { scaleX: 0, duration: 1.4, ease: 'expo.inOut' }, 26.4)
  .set({}, {}, DURATION);

/* ---------- 依時間更新字幕、行人狀態、UI ---------- */
const sub = $('sub');
const stTime = $('stTime');
let lastSub = null;
function update() {
  const t = tl.time();
  const s = SUBS.find(([a, b]) => t >= a && t < b);
  const txt = s ? s[2] : '';
  if (txt !== lastSub) {
    lastSub = txt;
    sub.textContent = txt;
    sub.style.display = txt ? '' : 'none';
    if (txt && !tl.paused()) gsap.fromTo(sub, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .4, ease: 'expo.out' });
  }
  S.ped.classList.toggle('is-danger', t >= 10.6 && t < 15.5);
  S.ped.classList.toggle('is-safe', t >= 23.2 && t < 26);
  const sec = Math.floor(t);
  stTime.textContent = `18:42:${String(sec).padStart(2, '0')} · 一中街口`;
  const p = t / DURATION;
  $('tlFill').style.width = `${p * 100}%`;
  $('tlHead').style.left = `${p * 100}%`;
  $('tcNow').textContent = `00:${String(sec).padStart(2, '0')}`;
  $('timeline').setAttribute('aria-valuenow', sec);
  document.querySelectorAll('.shot').forEach((el, i) => el.classList.toggle('is-active', t >= CHAPTERS[i].t && t < CHAPTERS[i].end));
}
update();

/* ---------- 控制 ---------- */
const ICON_PLAY = '<path d="M2 0l11 7-11 7z" fill="currentColor"/>';
const ICON_PAUSE = '<rect x="1" y="0" width="4" height="14" fill="currentColor"/><rect x="9" y="0" width="4" height="14" fill="currentColor"/>';
function setPlaying(on) {
  $('playIcon').innerHTML = on ? ICON_PAUSE : ICON_PLAY;
  $('playBtn').setAttribute('aria-label', on ? '暫停' : '播放');
}
function play() {
  $('poster').classList.add('is-hidden');
  if (tl.progress() >= 1) tl.restart(); else tl.play();
  setPlaying(true);
}
function pause() { tl.pause(); setPlaying(false); }
const toggle = () => (tl.isActive() ? pause() : play());

$('poster').addEventListener('click', play);
$('playBtn').addEventListener('click', toggle);
$('replayBtn').addEventListener('click', () => { $('poster').classList.add('is-hidden'); tl.restart(); setPlaying(true); });
$('fsBtn').addEventListener('click', () => {
  const p = $('player');
  if (document.fullscreenElement) document.exitFullscreen(); else p.requestFullscreen?.();
});
document.addEventListener('keydown', (e) => {
  if (e.target.closest('input, textarea')) return;
  if (e.code === 'Space') { e.preventDefault(); toggle(); }
  if (e.key === 'ArrowRight') seek(tl.time() + 2);
  if (e.key === 'ArrowLeft') seek(tl.time() - 2);
});

function seek(t) {
  $('poster').classList.add('is-hidden');
  tl.time(gsap.utils.clamp(0, DURATION - 0.01, t));
}
const bar = $('timeline');
let dragging = false; let wasPlaying = false;
const fromEvent = (e) => { const r = bar.getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * DURATION; };
bar.addEventListener('pointerdown', (e) => { dragging = true; wasPlaying = tl.isActive(); tl.pause(); bar.setPointerCapture(e.pointerId); seek(fromEvent(e)); });
bar.addEventListener('pointermove', (e) => { if (dragging) seek(fromEvent(e)); });
bar.addEventListener('pointerup', () => { dragging = false; if (wasPlaying) tl.play(); else setPlaying(false); });

// 進度條上的分鏡刻度
CHAPTERS.slice(1).forEach((c) => {
  const m = document.createElement('div');
  m.className = 'timeline__mark';
  m.style.left = `${(c.t / DURATION) * 100}%`;
  bar.appendChild(m);
});

// 網址加 ?t=秒數 可直接跳到指定畫面（分享某個鏡頭用）
const startAt = parseFloat(new URLSearchParams(location.search).get('t'));
if (startAt > 0) { seek(startAt); update(); }

// 分鏡表
$('storyboard').innerHTML = CHAPTERS.map((c, i) => `
  <button class="shot" data-t="${c.t}">
    <span class="shot__tc mono"><span>SHOT ${String(i + 1).padStart(2, '0')}</span><span>00:${String(Math.floor(c.t)).padStart(2, '0')}</span></span>
    <span class="shot__thumb ${c.th}">${c.label || ''}</span>
    <span class="shot__title">${c.title}</span>
    <span class="shot__desc">${c.desc}</span>
  </button>`).join('');
document.querySelectorAll('.shot').forEach((b) => b.addEventListener('click', () => {
  seek(+b.dataset.t + 0.01);
  play();
  $('player').scrollIntoView({ behavior: 'smooth', block: 'center' });
}));

// 捲到播放器時自動播放一次（無障礙偏好除外）
intro.then(() => {
  if (reduced) return;
  // 播放器一進頁面就展開（不等捲動），展開完才開始偵測自動播放
  gsap.fromTo('#player', { clipPath: 'inset(12% 6% 12% 6% round 6px)', opacity: 0 }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', opacity: 1, duration: 1.4, ease: 'expo.inOut', delay: .2, onComplete: watchAutoplay });

  gsap.from('.shot', { y: 30, opacity: 0, stagger: .06, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '#storyboard', start: 'top 90%' } });
});
function watchAutoplay() {
  const io = new IntersectionObserver(([e]) => {
    if (e.intersectionRatio > 0.6 && tl.progress() === 0 && !tl.isActive()) { play(); io.disconnect(); }
  }, { threshold: [0, 0.6] });
  io.observe($('player'));
}
