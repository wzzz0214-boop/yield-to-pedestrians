// =========================================================================
// audio/engine.js — Web Audio 合成音效引擎（不使用任何音檔，全部即時合成）
// 每個聲音都是 (ctx, out, t, params) → 在 AudioContext 時間 t 排程播放，
// 建立的音源會記在 bag 裡，方便暫停／拖曳時全部停止。
// =========================================================================
let shared = null;
export function getCtx() {
  if (!shared) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    shared = new AC();
  }
  return shared;
}

// 主輸出：壓縮器（避免爆音）→ 音量
export function createBus(ctx, dest = ctx.destination, volume = 0.9) {
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16; comp.knee.value = 10; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.2;
  const gain = ctx.createGain(); gain.gain.value = volume;
  comp.connect(gain).connect(dest);
  return { input: comp, gain };
}

/* ---------- 雜訊緩衝（快取） ---------- */
const noiseCache = new WeakMap();
function noise(ctx, kind = 'white') {
  let c = noiseCache.get(ctx); if (!c) { c = {}; noiseCache.set(ctx, c); }
  if (c[kind]) return c[kind];
  const len = ctx.sampleRate * 3; const buf = ctx.createBuffer(1, len, ctx.sampleRate); const d = buf.getChannelData(0);
  let b0 = 0; let b1 = 0; let b2 = 0; let last = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (kind === 'pink') { b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2; }
    else if (kind === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    else d[i] = w;
  }
  return (c[kind] = buf);
}
function src(ctx, bag, kind, loop = true) {
  const s = ctx.createBufferSource(); s.buffer = noise(ctx, kind); s.loop = loop; bag?.push(s); return s;
}
function osc(ctx, bag, type, f) { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; bag?.push(o); return o; }
function filt(ctx, type, f, q = 0.7) { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; }
function amp(ctx, v = 0) { const g = ctx.createGain(); g.gain.value = v; return g; }
// 包絡：attack → hold → release
function env(g, t, { a = 0.01, h = 0.1, r = 0.2, peak = 1, from = 0 } = {}) {
  const p = g.gain; p.cancelScheduledValues(t); p.setValueAtTime(from, t);
  p.linearRampToValueAtTime(peak, t + a); p.setValueAtTime(peak, t + a + h);
  p.exponentialRampToValueAtTime(0.0001, t + a + h + r);
  return t + a + h + r;
}
const startStop = (nodes, t0, t1) => nodes.forEach((n) => { n.start(t0); n.stop(t1 + 0.05); });

/* =========================== 聲音 =========================== */

// 夜晚街道環境音：低沉車流＋遠處人聲（帶通粉紅雜訊、緩慢起伏）
export function ambience(ctx, out, t, { dur = 30, vol = 0.22, crowd = 0.5 } = {}) {
  const bag = [];
  const road = src(ctx, bag, 'brown'); const lp = filt(ctx, 'lowpass', 380); const g = amp(ctx);
  road.connect(lp).connect(g).connect(out);
  const crowdSrc = src(ctx, bag, 'pink'); const bp = filt(ctx, 'bandpass', 900, 0.9); const cg = amp(ctx);
  crowdSrc.connect(bp).connect(cg).connect(out);
  const lfo = osc(ctx, bag, 'sine', 0.13); const lfoG = amp(ctx, vol * 0.35); lfo.connect(lfoG).connect(g.gain);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 1.2); g.gain.setValueAtTime(vol, t + dur - 1); g.gain.linearRampToValueAtTime(0, t + dur);
  cg.gain.setValueAtTime(0, t); cg.gain.linearRampToValueAtTime(vol * crowd * 0.5, t + 1.5); cg.gain.setValueAtTime(vol * crowd * 0.5, t + dur - 1); cg.gain.linearRampToValueAtTime(0, t + dur);
  startStop(bag, t, t + dur);
  return bag;
}

// 汽車引擎：鋸齒波低頻＋轉速變化（rev 0→1 由低到高）
export function engine(ctx, out, t, { dur = 2, base = 48, rev = [0.2, 0.6], vol = 0.25, pan = 0, fadeIn = 0.4, fadeOut = 0.6 } = {}) {
  const bag = [];
  const o1 = osc(ctx, bag, 'sawtooth', base); const o2 = osc(ctx, bag, 'square', base * 0.5);
  const lp = filt(ctx, 'lowpass', 420, 1.2); const g = amp(ctx); const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
  o1.connect(lp); o2.connect(lp); lp.connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(out); } else g.connect(out);
  [o1, o2].forEach((o, i) => { o.frequency.setValueAtTime(base * (1 + rev[0]) * (i ? 0.5 : 1), t); o.frequency.linearRampToValueAtTime(base * (1 + rev[1]) * (i ? 0.5 : 1), t + dur); });
  lp.frequency.setValueAtTime(300 + rev[0] * 500, t); lp.frequency.linearRampToValueAtTime(300 + rev[1] * 700, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + fadeIn); g.gain.setValueAtTime(vol, t + Math.max(fadeIn, dur - fadeOut)); g.gain.linearRampToValueAtTime(0, t + dur);
  startStop(bag, t, t + dur);
  return bag;
}

// 機車：方波＋顫音，比汽車尖
export function scooter(ctx, out, t, { dur = 2, f = 92, vol = 0.18, pan = 0, doppler = true } = {}) {
  const bag = [];
  const o = osc(ctx, bag, 'square', f); const vib = osc(ctx, bag, 'sine', 28); const vg = amp(ctx, f * 0.04);
  vib.connect(vg).connect(o.frequency);
  const bp = filt(ctx, 'bandpass', 700, 0.8); const g = amp(ctx); const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
  o.connect(bp).connect(g); if (p) { p.pan.setValueAtTime(pan, t); p.pan.linearRampToValueAtTime(-pan, t + dur); g.connect(p).connect(out); } else g.connect(out);
  if (doppler) { o.frequency.setValueAtTime(f * 1.15, t); o.frequency.linearRampToValueAtTime(f * 0.85, t + dur); }
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.35); g.gain.linearRampToValueAtTime(0, t + dur);
  startStop(bag, t, t + dur);
  return bag;
}

// 喇叭：兩個略微失諧的方波（汽車 ~420/520Hz、公車 ~220/277Hz）
export function horn(ctx, out, t, { dur = 0.55, f = [420, 520], vol = 0.28, pan = 0 } = {}) {
  const bag = [];
  const g = amp(ctx); const lp = filt(ctx, 'lowpass', 2400, 0.8); const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
  f.forEach((fr) => { const o = osc(ctx, bag, 'square', fr); o.connect(lp); });
  lp.connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(out); } else g.connect(out);
  env(g, t, { a: 0.015, h: dur - 0.1, r: 0.09, peak: vol });
  startStop(bag, t, t + dur + 0.05);
  return bag;
}

// 腳步：短促的帶通雜訊敲擊
export function steps(ctx, out, t, { count = 6, every = 0.42, vol = 0.22, pitch = 1400, pan = 0 } = {}) {
  const bag = [];
  for (let i = 0; i < count; i++) {
    const s = src(ctx, bag, 'white', false); const bp = filt(ctx, 'bandpass', pitch * (i % 2 ? 0.85 : 1), 1.6); const g = amp(ctx);
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    s.connect(bp).connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(out); } else g.connect(out);
    const at = t + i * every; env(g, at, { a: 0.002, h: 0.01, r: 0.07, peak: vol });
    s.start(at, Math.random() * 2); s.stop(at + 0.12);
  }
  return bag;
}

// 機械咔嗒（手煞車、雙黃燈繼電器、時鐘）
export function click(ctx, out, t, { vol = 0.25, f = 2800, r = 0.03 } = {}) {
  const bag = []; const s = src(ctx, bag, 'white', false); const bp = filt(ctx, 'bandpass', f, 3); const g = amp(ctx);
  s.connect(bp).connect(g).connect(out); env(g, t, { a: 0.001, h: 0.004, r, peak: vol });
  s.start(t, Math.random()); s.stop(t + r + 0.03);
  return bag;
}
export function ticks(ctx, out, t, { dur = 4, every = 0.5, vol = 0.18, f = 2600, alt = 1900 } = {}) {
  const bag = []; for (let x = 0, i = 0; x < dur; x += every, i++) bag.push(...click(ctx, out, t + x, { vol, f: i % 2 ? alt : f }));
  return bag;
}

// 轉場「咻」：雜訊＋帶通掃頻
export function whoosh(ctx, out, t, { dur = 0.7, from = 300, to = 3200, vol = 0.22 } = {}) {
  const bag = []; const s = src(ctx, bag, 'pink'); const bp = filt(ctx, 'bandpass', from, 1.4); const g = amp(ctx);
  s.connect(bp).connect(g).connect(out);
  bp.frequency.setValueAtTime(from, t); bp.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.6); g.gain.linearRampToValueAtTime(0, t + dur);
  startStop(bag, t, t + dur);
  return bag;
}

// 低頻衝擊（畫面定格）
export function boom(ctx, out, t, { vol = 0.6, f = 70 } = {}) {
  const bag = [];
  const o = osc(ctx, bag, 'sine', f); const g = amp(ctx); o.connect(g).connect(out);
  o.frequency.setValueAtTime(f * 1.8, t); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 1.2);
  env(g, t, { a: 0.005, h: 0.05, r: 1.3, peak: vol });
  const s = src(ctx, bag, 'white', false); const lp = filt(ctx, 'lowpass', 1800); const ng = amp(ctx); s.connect(lp).connect(ng).connect(out);
  env(ng, t, { a: 0.002, h: 0.02, r: 0.35, peak: vol * 0.45 });
  o.start(t); o.stop(t + 1.5); s.start(t); s.stop(t + 0.5);
  return bag;
}

// 心跳
export function heartbeat(ctx, out, t, { beats = 4, bpm = 72, vol = 0.45 } = {}) {
  const bag = []; const gap = 60 / bpm;
  for (let i = 0; i < beats; i++) {
    [0, 0.22].forEach((off, j) => {
      const at = t + i * gap + off; const o = osc(ctx, bag, 'sine', j ? 48 : 58); const g = amp(ctx); o.connect(g).connect(out);
      o.frequency.setValueAtTime(j ? 52 : 64, at); o.frequency.exponentialRampToValueAtTime(36, at + 0.18);
      env(g, at, { a: 0.005, h: 0.02, r: 0.2, peak: vol * (j ? 0.7 : 1) }); o.start(at); o.stop(at + 0.3);
    });
  }
  return bag;
}

// 緊張低鳴：兩個略失諧的低音逐漸升高
export function drone(ctx, out, t, { dur = 6, f = 55, rise = 1.3, vol = 0.16 } = {}) {
  const bag = []; const g = amp(ctx); const lp = filt(ctx, 'lowpass', 600); lp.connect(g).connect(out);
  [1, 1.007, 1.5].forEach((m) => { const o = osc(ctx, bag, 'sawtooth', f * m); o.connect(lp); o.frequency.setValueAtTime(f * m, t); o.frequency.linearRampToValueAtTime(f * m * rise, t + dur); });
  lp.frequency.setValueAtTime(250, t); lp.frequency.linearRampToValueAtTime(1100, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.8); g.gain.linearRampToValueAtTime(0, t + dur);
  startStop(bag, t, t + dur);
  return bag;
}

// 柔和和弦墊底（解法段落）：三角波＋慢起慢落
export function pad(ctx, out, t, { dur = 8, chord = [261.63, 329.63, 392, 523.25], vol = 0.12 } = {}) {
  const bag = []; const g = amp(ctx); const lp = filt(ctx, 'lowpass', 1600); lp.connect(g).connect(out);
  chord.forEach((f, i) => { [1, 1.004].forEach((d) => { const o = osc(ctx, bag, i % 2 ? 'sine' : 'triangle', f * d); o.connect(lp); }); });
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(2, dur * 0.3)); g.gain.setValueAtTime(vol, t + dur - 1.5); g.gain.linearRampToValueAtTime(0, t + dur);
  startStop(bag, t, t + dur);
  return bag;
}

// 鐘聲／提示音：正弦＋泛音，指數衰減
export function chime(ctx, out, t, { notes = [784, 1046.5], gap = 0.14, vol = 0.22, decay = 1.4 } = {}) {
  const bag = [];
  notes.forEach((f, i) => {
    const at = t + i * gap;
    [[1, 1], [2.01, 0.35], [3.98, 0.12]].forEach(([m, v]) => { const o = osc(ctx, bag, 'sine', f * m); const g = amp(ctx); o.connect(g).connect(out); env(g, at, { a: 0.004, h: 0.01, r: decay * (m === 1 ? 1 : 0.5), peak: vol * v }); o.start(at); o.stop(at + decay + 0.1); });
  });
  return bag;
}

// 聲納 ping（地圖標記）
export function ping(ctx, out, t, { f = 1320, vol = 0.18 } = {}) {
  const bag = []; const o = osc(ctx, bag, 'sine', f); const g = amp(ctx); o.connect(g).connect(out);
  o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.92, t + 0.5);
  env(g, t, { a: 0.003, h: 0.02, r: 0.6, peak: vol }); o.start(t); o.stop(t + 0.7);
  return bag;
}

// 煞車／氣煞「嘶」
export function hiss(ctx, out, t, { dur = 0.6, vol = 0.18, f = 5000 } = {}) {
  const bag = []; const s = src(ctx, bag, 'white'); const hp = filt(ctx, 'highpass', f, 0.7); const g = amp(ctx);
  s.connect(hp).connect(g).connect(out); env(g, t, { a: 0.02, h: dur * 0.5, r: dur * 0.5, peak: vol });
  startStop(bag, t, t + dur + 0.1);
  return bag;
}

// 輪胎摩擦聲
export function screech(ctx, out, t, { dur = 0.8, vol = 0.14 } = {}) {
  const bag = []; const o = osc(ctx, bag, 'sawtooth', 1800); const bp = filt(ctx, 'bandpass', 2400, 6); const g = amp(ctx);
  const vib = osc(ctx, bag, 'sine', 31); const vg = amp(ctx, 140); vib.connect(vg).connect(o.frequency);
  o.connect(bp).connect(g).connect(out); o.frequency.setValueAtTime(1900, t); o.frequency.linearRampToValueAtTime(1500, t + dur);
  env(g, t, { a: 0.03, h: dur * 0.6, r: dur * 0.4, peak: vol }); startStop(bag, t, t + dur + 0.1);
  return bag;
}

// 嬰兒車輪：細碎的喀啦聲
export function rattle(ctx, out, t, { dur = 3, vol = 0.08, rate = 11 } = {}) {
  const bag = []; for (let x = 0; x < dur; x += 1 / rate) bag.push(...click(ctx, out, t + x + Math.random() * 0.02, { vol: vol * (0.6 + Math.random() * 0.4), f: 3400 + Math.random() * 800, r: 0.015 }));
  return bag;
}

// UI：短促的「滴」
export function blip(ctx, out, t, { f = 880, vol = 0.12, dur = 0.06, type = 'sine' } = {}) {
  const bag = []; const o = osc(ctx, bag, type, f); const g = amp(ctx); o.connect(g).connect(out);
  env(g, t, { a: 0.002, h: dur * 0.3, r: dur, peak: vol }); o.start(t); o.stop(t + dur * 1.5 + 0.05);
  return bag;
}

// 停止一組音源
export function stopAll(bag, at = 0) { bag.forEach((n) => { try { n.stop(at); } catch { /* 已停止 */ } }); bag.length = 0; }

// 把 AudioBuffer 轉成 WAV（測試／匯出用）
export function toWav(buf) {
  const ch = buf.numberOfChannels; const len = buf.length * ch * 2 + 44; const view = new DataView(new ArrayBuffer(len));
  const w = (o, s) => [...s].forEach((c, i) => view.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); view.setUint32(4, len - 8, true); w(8, 'WAVE'); w(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, ch, true);
  view.setUint32(24, buf.sampleRate, true); view.setUint32(28, buf.sampleRate * ch * 2, true); view.setUint16(32, ch * 2, true); view.setUint16(34, 16, true); w(36, 'data'); view.setUint32(40, len - 44, true);
  const data = [...Array(ch)].map((_, i) => buf.getChannelData(i)); let o = 44;
  for (let i = 0; i < buf.length; i++) for (let c = 0; c < ch; c++) { const v = Math.max(-1, Math.min(1, data[c][i])); view.setInt16(o, v < 0 ? v * 0x8000 : v * 0x7fff, true); o += 2; }
  return new Blob([view], { type: 'audio/wav' });
}
