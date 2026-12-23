// =========================================================================
// audio/sfx.js — 網站互動音效＋背景音樂（全部即時合成，預設關閉）
// - SOUND 開關存在 localStorage；換頁後要等使用者第一次點擊／按鍵才能出聲（瀏覽器規定）
// - 背景音樂：夜晚街道 lo-fi，72 BPM、8 小節和弦循環；換頁時記住小節位置，接著播
// - 短片播放時背景音樂自動壓低（ytp:film-audio 事件）
// =========================================================================
import * as S from './engine.js';

const KEY = 'ytp-sound';
const POS = 'ytp-music-step';
const BPM = 72;
const STEP = 60 / BPM / 4; // 16 分音符
const MUSIC_VOL = 0.65;
const SFX_VOL = 0.55;

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* 無法儲存 */ } },
  sget(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
  sset(k, v) { try { sessionStorage.setItem(k, v); } catch { /* 無法儲存 */ } },
};

let enabled = store.get(KEY, '0') === '1';
let ctx = null; let master = null; let sfxBus = null; let musicBus = null; let musicDuck = null;
let unlocked = false; let timer = 0; let step = 0; let nextT = 0; let ducked = false;
const listeners = new Set();

/* ---------- 混音：音樂匯流排（低通＋殘響＋延遲）與音效匯流排 ---------- */
function impulse(c, seconds = 2.8, decay = 2.6) {
  const len = Math.floor(c.sampleRate * seconds); const buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** decay; }
  return buf;
}
export function buildMusicChain(c, dest) {
  const input = c.createGain();
  const tone = c.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 5200;
  const duck = c.createGain(); duck.gain.value = 1;
  const out = c.createGain(); out.gain.value = MUSIC_VOL;
  const verb = c.createConvolver(); verb.buffer = impulse(c); const wet = c.createGain(); wet.gain.value = 0.32;
  const delay = c.createDelay(2); delay.delayTime.value = STEP * 3; const fb = c.createGain(); fb.gain.value = 0.34;
  const dlp = c.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2400; const dwet = c.createGain(); dwet.gain.value = 0.28;
  input.connect(tone); tone.connect(duck);
  input.connect(verb).connect(wet).connect(duck);
  const send = c.createGain(); send.connect(delay); delay.connect(dlp).connect(fb).connect(delay); dlp.connect(dwet).connect(duck); dwet.connect(verb);
  duck.connect(out).connect(dest);
  return { input, send, tone, duck, out };
}

function ensure() {
  if (ctx) return ctx;
  ctx = S.getCtx(); if (!ctx) return null;
  master = S.createBus(ctx, ctx.destination, 0.95);
  sfxBus = ctx.createGain(); sfxBus.gain.value = SFX_VOL; sfxBus.connect(master.input);
  musicBus = buildMusicChain(ctx, master.input);
  musicDuck = musicBus.duck;
  musicBus.out.gain.value = 0;
  return ctx;
}

/* ---------- 背景音樂 ---------- */
const m2f = (m) => 440 * 2 ** ((m - 69) / 12);
// 8 小節：Am9 – Fmaj9 – C/E – G6 – Dm9 – Fmaj7 – Em7 – E7sus4
const CHORDS = [
  { root: 45, tones: [57, 60, 64, 67, 71] },
  { root: 41, tones: [57, 60, 64, 65, 67] },
  { root: 40, tones: [55, 60, 64, 67, 72] },
  { root: 43, tones: [55, 59, 62, 64, 67] },
  { root: 38, tones: [57, 60, 62, 65, 69] },
  { root: 41, tones: [57, 60, 64, 65, 69] },
  { root: 40, tones: [55, 59, 62, 64, 67] },
  { root: 40, tones: [56, 59, 62, 64, 69] },
];
// 固定亂數（同一小節每次都一樣，換頁接著播不會突兀）
const rnd = (n) => { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };

function voice(c, out, t, f, { type = 'sine', a = 0.01, h = 0.05, r = 0.4, vol = 0.1, cutoff = 0 } = {}) {
  const o = c.createOscillator(); o.type = type; o.frequency.value = f;
  const g = c.createGain(); g.gain.value = 0;
  let node = o;
  if (cutoff) { const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cutoff; o.connect(lp); node = lp; }
  node.connect(g).connect(out);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.setValueAtTime(vol, t + a + h); g.gain.exponentialRampToValueAtTime(0.0001, t + a + h + r);
  o.start(t); o.stop(t + a + h + r + 0.05);
  return g;
}

export function musicStep(c, bus, n, t) {
  const s16 = n % 16; const bar = Math.floor(n / 16); const ch = CHORDS[bar % CHORDS.length];
  const barLen = STEP * 16;
  // 和弦墊底：每小節一次，長起音、和下一小節重疊
  if (s16 === 0) {
    ch.tones.slice(0, 4).forEach((m, i) => {
      voice(c, bus.input, t, m2f(m), { type: i % 2 ? 'sine' : 'triangle', a: 1.1, h: barLen - 1.1, r: 1.6, vol: 0.022, cutoff: 1400 });
      voice(c, bus.input, t, m2f(m) * 1.004, { type: 'sine', a: 1.3, h: barLen - 1.3, r: 1.6, vol: 0.014 });
    });
  }
  // 低音
  if (s16 === 0 || s16 === 10) voice(c, bus.input, t, m2f(ch.root), { type: 'sine', a: 0.02, h: s16 ? 0.3 : 0.9, r: 0.6, vol: s16 ? 0.07 : 0.1 });
  // 鼓：輕柔的大鼓、反拍沙沙聲、偶爾的邊擊
  if (s16 === 0 || s16 === 8 || (s16 === 11 && bar % 2)) {
    const o = c.createOscillator(); const g = c.createGain(); o.connect(g).connect(bus.input);
    o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.16);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(s16 === 11 ? 0.06 : 0.12, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.start(t); o.stop(t + 0.32);
  }
  if (s16 % 4 === 2) S.click(c, bus.input, t, { vol: 0.02 + rnd(n) * 0.012, f: 7200, r: 0.04 });
  if ((s16 === 4 || s16 === 12) && bar % 4 !== 3) S.click(c, bus.input, t, { vol: 0.035, f: 1700, r: 0.06 });
  // 「路燈」撥弦：稀疏、走延遲
  if (s16 % 2 === 0 && rnd(n * 7.1) < (bar % 4 === 3 ? 0.42 : 0.24)) {
    const m = ch.tones[Math.floor(rnd(n * 3.3) * ch.tones.length)] + 12;
    const g = voice(c, bus.input, t, m2f(m), { type: 'triangle', a: 0.004, h: 0.02, r: 0.9, vol: 0.045, cutoff: 3200 });
    g.connect(bus.send);
  }
  // 遠處車流：每 4 小節一次的低頻起伏
  if (s16 === 0 && bar % 4 === 1) S.engine(c, bus.input, t, { dur: barLen * 1.5, base: 38, rev: [0.05, 0.3], vol: 0.025, pan: rnd(bar) > 0.5 ? 0.6 : -0.6, fadeIn: 2, fadeOut: 2 });
}

function schedulerTick() {
  while (nextT < ctx.currentTime + 0.3) { musicStep(ctx, musicBus, step, nextT); step++; nextT += STEP; }
}
function startMusic() {
  if (!ensure() || timer) return;
  const saved = Number(store.sget(POS)) || 0;
  step = saved - (saved % 16); // 從小節開頭接著播
  nextT = ctx.currentTime + 0.1;
  const o = musicBus.out.gain; o.cancelScheduledValues(ctx.currentTime); o.setValueAtTime(o.value, ctx.currentTime); o.linearRampToValueAtTime(MUSIC_VOL, ctx.currentTime + 2.5);
  schedulerTick(); timer = setInterval(schedulerTick, 60);
}
function stopMusic(fade = 0.6) {
  if (!ctx || !timer) return;
  clearInterval(timer); timer = 0; store.sset(POS, String(step));
  const o = musicBus.out.gain; o.cancelScheduledValues(ctx.currentTime); o.setValueAtTime(o.value, ctx.currentTime); o.linearRampToValueAtTime(0, ctx.currentTime + fade);
}
function setDuck(on) {
  ducked = on; if (!ctx) return;
  musicDuck.gain.setTargetAtTime(on ? 0.12 : 1, ctx.currentTime, on ? 0.15 : 0.8);
  musicBus.tone.frequency.setTargetAtTime(on ? 900 : 5200, ctx.currentTime, 0.3);
}

/* ---------- 互動音效 ---------- */
const SOUNDS = {
  hover: (c, o, t) => S.blip(c, o, t, { f: 2600, vol: 0.022, dur: 0.025 }),
  tap: (c, o, t) => [...S.blip(c, o, t, { f: 1180, vol: 0.07, dur: 0.05 }), ...S.click(c, o, t, { vol: 0.05, f: 3600, r: 0.02 })],
  select: (c, o, t) => [...S.blip(c, o, t, { f: 880, vol: 0.06, dur: 0.05, type: 'triangle' }), ...S.blip(c, o, t + 0.05, { f: 1320, vol: 0.06, dur: 0.07, type: 'triangle' })],
  menuOpen: (c, o, t) => [...S.whoosh(c, o, t, { dur: 0.55, from: 220, to: 2600, vol: 0.12 }), ...S.chime(c, o, t + 0.35, { notes: [659.25, 987.77], gap: 0.08, vol: 0.06, decay: 0.9 })],
  menuClose: (c, o, t) => [...S.whoosh(c, o, t, { dur: 0.45, from: 2400, to: 260, vol: 0.22 }), ...S.blip(c, o, t + 0.3, { f: 494, vol: 0.05, dur: 0.12, type: 'triangle' })],
  transition: (c, o, t) => [...S.whoosh(c, o, t, { dur: 0.75, from: 260, to: 3000, vol: 0.24 }), ...[0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((i) => S.click(c, o, t + 0.12 + Math.abs(i - 4) * 0.05, { vol: 0.05, f: 1200 + i * 90, r: 0.05 }))],
  on: (c, o, t) => S.chime(c, o, t, { notes: [523.25, 659.25, 783.99], gap: 0.07, vol: 0.09, decay: 1 }),
  off: (c, o, t) => S.chime(c, o, t, { notes: [783.99, 523.25], gap: 0.08, vol: 0.07, decay: 0.6 }),
  error: (c, o, t) => [...S.blip(c, o, t, { f: 220, vol: 0.08, dur: 0.09, type: 'square' }), ...S.blip(c, o, t + 0.12, { f: 196, vol: 0.08, dur: 0.12, type: 'square' })],
  // 停車前檢查
  park: (c, o, t) => [...S.click(c, o, t, { vol: 0.14, f: 1500, r: 0.06 }), ...S.engine(c, o, t, { dur: 0.5, base: 42, rev: [0.2, 0], vol: 0.06, fadeIn: 0.02, fadeOut: 0.3 })],
  warn: (c, o, t) => [...S.boom(c, o, t, { vol: 0.22, f: 64 }), ...[0, 0.24, 0.48].flatMap((x) => S.blip(c, o, t + 0.05 + x, { f: x === 0.24 ? 622 : 784, vol: 0.09, dur: 0.16, type: 'square' }))],
  ok: (c, o, t) => S.chime(c, o, t, { notes: [587.33, 739.99, 880, 1174.66], gap: 0.07, vol: 0.08, decay: 1.2 }),
  route: (c, o, t) => [...S.whoosh(c, o, t, { dur: 0.9, from: 400, to: 1800, vol: 0.08 }), ...S.chime(c, o, t + 0.2, { notes: [659.25, 880, 1318.5], gap: 0.12, vol: 0.07, decay: 1.3 })],
  // 成就／送出
  cert: (c, o, t) => [...S.chime(c, o, t, { notes: [523.25, 659.25, 783.99, 1046.5], gap: 0.09, vol: 0.1, decay: 1.6 }), ...S.pad(c, o, t, { dur: 2.4, chord: [261.63, 329.63, 392], vol: 0.035 })],
  receipt: (c, o, t) => [...S.ticks(c, o, t, { dur: 0.55, every: 0.035, vol: 0.05, f: 3000, alt: 2400 }), ...S.chime(c, o, t + 0.62, { notes: [880, 1174.66], gap: 0.1, vol: 0.08, decay: 1 })],
  pay: (c, o, t) => [...S.click(c, o, t, { vol: 0.1, f: 2200, r: 0.04 }), ...S.chime(c, o, t + 0.08, { notes: [1318.5, 1567.98], gap: 0.06, vol: 0.08, decay: 1.4 })],
  // 地圖
  pin: (c, o, t) => S.ping(c, o, t, { f: 1046.5, vol: 0.08 }),
  report: (c, o, t) => [...S.blip(c, o, t, { f: 660, vol: 0.07, dur: 0.06, type: 'triangle' }), ...S.blip(c, o, t + 0.07, { f: 990, vol: 0.07, dur: 0.1, type: 'triangle' })],
  // 首頁 3D 拖吊
  grab: (c, o, t) => S.blip(c, o, t, { f: 420, vol: 0.05, dur: 0.05, type: 'triangle' }),
  tow: (c, o, t) => [...S.hiss(c, o, t, { dur: 0.35, vol: 0.05, f: 3000 }), ...S.engine(c, o, t, { dur: 1.1, base: 34, rev: [0.6, 1.1], vol: 0.09, fadeIn: 0.1, fadeOut: 0.5 }), ...S.click(c, o, t + 0.05, { vol: 0.14, f: 900, r: 0.08 }), ...S.whoosh(c, o, t + 0.3, { dur: 0.7, from: 400, to: 1600, vol: 0.06 })],
  cleared: (c, o, t) => [...S.chime(c, o, t, { notes: [523.25, 659.25, 783.99, 1046.5, 1318.5], gap: 0.1, vol: 0.09, decay: 1.8 }), ...S.pad(c, o, t, { dur: 3, chord: [261.63, 329.63, 392, 493.88], vol: 0.035 })],
};

let lastHover = 0;
export function sfx(name) {
  if (!enabled || !unlocked || !SOUNDS[name]) return;
  if (!ensure() || ctx.state !== 'running') return;
  if (name === 'hover') { const now = performance.now(); if (now - lastHover < 70) return; lastHover = now; }
  SOUNDS[name](ctx, sfxBus, ctx.currentTime + 0.005);
}

/* ---------- 開關與解鎖 ---------- */
function unlock() {
  if (unlocked || !enabled) return;
  if (!ensure()) return;
  ctx.resume().then(() => { unlocked = true; startMusic(); if (ducked) setDuck(true); });
}
export function setEnabled(v) {
  enabled = v; store.set(KEY, v ? '1' : '0');
  if (v) {
    if (!ensure()) return;
    ctx.resume().then(() => { unlocked = true; sfx('on'); startMusic(); });
  } else {
    if (ctx && unlocked) SOUNDS.off(ctx, sfxBus, ctx.currentTime);
    stopMusic(0.5);
  }
  listeners.forEach((fn) => fn(v));
}
export const isEnabled = () => enabled;
export const onChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

/* ---------- 全站互動（事件委派） ---------- */
const HOVERABLE = 'a, button, [role="button"], label, .chip, .fcard, select, summary';
export function initSfx() {
  ['pointerdown', 'keydown', 'touchend'].forEach((ev) => window.addEventListener(ev, unlock, { capture: true, passive: true }));
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let lastEl = null;
  if (fine) {
    document.addEventListener('pointerover', (e) => {
      const el = e.target.closest(HOVERABLE);
      if (el && el !== lastEl && !el.disabled) sfx('hover');
      lastEl = el;
    });
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button, [role="button"], label, .chip, .fcard, summary, input[type="checkbox"], input[type="radio"], a[href^="#"]');
    if (!el || el.matches('[data-sfx-skip], .sound-btn, .menu-btn, [data-sfx-skip] *')) return;
    sfx(el.matches('input, label, .chip, .opt, .check, .sign') ? 'select' : 'tap');
  });
  // 驗證錯誤：Vue 表單出現錯誤訊息時
  new MutationObserver((list) => {
    if (list.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && (n.matches?.('.field__err') || n.querySelector?.('.field__err'))))) sfx('error');
  }).observe(document.body, { childList: true, subtree: true });
  window.addEventListener('ytp:film-audio', (e) => setDuck(Boolean(e.detail)));
  document.addEventListener('visibilitychange', () => {
    if (!ctx || !enabled || !unlocked) return;
    if (document.hidden) stopMusic(0.2); else startMusic();
  });
  window.addEventListener('pagehide', () => { if (timer) store.sset(POS, String(step)); });
}

// 離線渲染背景音樂（測試用）
export async function renderMusic(seconds = 40, rate = 44100) {
  const c = new OfflineAudioContext(2, seconds * rate, rate);
  const bus = buildMusicChain(c, S.createBus(c, c.destination, 0.95).input);
  for (let n = 0, t = 0.05; t < seconds - 0.5; n++, t += STEP) musicStep(c, bus, n, t);
  return c.startRendering();
}
export async function renderSfx(names, gap = 1.6, rate = 44100) {
  const c = new OfflineAudioContext(2, Math.ceil((names.length * gap + 1) * rate), rate);
  const m = S.createBus(c, c.destination, 0.95); const g = c.createGain(); g.gain.value = SFX_VOL; g.connect(m.input);
  names.forEach((n, i) => SOUNDS[n](c, g, 0.1 + i * gap));
  return c.startRendering();
}
