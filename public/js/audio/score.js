// =========================================================================
// audio/score.js — 三支 30 秒短片的配樂與音效（時間對齊 films.js 的 GSAP 時間軸）
// cue：{ at: 秒, dur?: 秒, v: 聲音名稱, p: 參數 }
// =========================================================================
import * as S from './engine.js';

const END = [{ at: 27.4, v: 'chime', p: { notes: [784, 1046.5, 1318.5], gap: 0.16, vol: 0.2, decay: 2 } }];
const SHOTS = [{ at: 8.4, v: 'whoosh', p: { dur: 0.6, vol: 0.2 } }, { at: 20.4, v: 'whoosh', p: { dur: 0.7, from: 2400, to: 300, vol: 0.2 } }];
const RESOLVE = (chord) => [{ at: 20.8, dur: 9.2, v: 'pad', p: { chord, vol: 0.032 } }];

export const SCORES = {
  // 第一支：紅線轉角的視線死角
  1: [
    { at: 0, dur: 30, v: 'ambience', p: { vol: 0.12, crowd: 0.6 } },
    { at: 1.2, dur: 2.8, v: 'engine', p: { base: 50, rev: [0.55, 0.05], vol: 0.11, fadeIn: 0.5, fadeOut: 0.4 } },
    { at: 3.85, v: 'click', p: { vol: 0.32, f: 1800, r: 0.05 } },
    { at: 4.0, dur: 4.4, v: 'engine', p: { base: 40, rev: [0, 0.02], vol: 0.06, fadeIn: 0.2, fadeOut: 1.2 } },
    { at: 3.8, v: 'blip', p: { f: 660, vol: 0.12, dur: 0.08 } },
    { at: 3.95, v: 'blip', p: { f: 880, vol: 0.12, dur: 0.1 } },
    { at: 4.6, v: 'blip', p: { f: 990, vol: 0.08, dur: 0.06 } },
    { at: 5.5, v: 'steps', p: { count: 5, every: 0.4, vol: 0.14 } },
    ...SHOTS,
    { at: 9, dur: 11.4, v: 'drone', p: { f: 55, rise: 1.6, vol: 0.13 } },
    { at: 9.1, v: 'steps', p: { count: 4, every: 0.32, vol: 0.12, pitch: 1200 } },
    { at: 15.2, dur: 1.7, v: 'engine', p: { base: 58, rev: [0.3, 1.0], vol: 0.3, pan: 0.6, fadeIn: 0.3, fadeOut: 0.2 } },
    { at: 16.1, v: 'screech', p: { dur: 0.7, vol: 0.13 } },
    { at: 16.5, v: 'horn', p: { dur: 0.45, f: [440, 554], vol: 0.26, pan: 0.5 } },
    { at: 16.8, v: 'boom', p: { vol: 0.85 } },
    { at: 17.2, v: 'heartbeat', p: { beats: 4, bpm: 78, vol: 0.4 } },
    ...RESOLVE([261.63, 329.63, 392, 523.25]),
    { at: 21.6, v: 'ping', p: { f: 1046.5, vol: 0.14 } },
    { at: 22, dur: 3, v: 'engine', p: { base: 46, rev: [0.15, 0.45], vol: 0.06, pan: 0.3 } },
    { at: 25.1, v: 'chime', p: { notes: [659.25, 784], vol: 0.16, decay: 1.2 } },
    ...END,
  ],
  // 第二支：被占用的標線型人行道
  2: [
    { at: 0, dur: 30, v: 'ambience', p: { vol: 0.12, crowd: 0.5 } },
    { at: 0.6, dur: 2.6, v: 'scooter', p: { f: 92, vol: 0.16, pan: -0.8 } },
    { at: 3.4, dur: 2.2, v: 'scooter', p: { f: 104, vol: 0.14, pan: 0.8 } },
    { at: 4.5, v: 'blip', p: { f: 880, vol: 0.1, dur: 0.08 } },
    { at: 6.2, dur: 2, v: 'scooter', p: { f: 86, vol: 0.12, pan: -0.5 } },
    ...SHOTS,
    { at: 9, dur: 11.4, v: 'drone', p: { f: 49, rise: 1.45, vol: 0.13 } },
    { at: 9, v: 'rattle', p: { dur: 9.2, vol: 0.06, rate: 10 } },
    { at: 15.2, dur: 3.2, v: 'engine', p: { base: 36, rev: [0.1, 0.7], vol: 0.22, fadeIn: 0.8, fadeOut: 0.8 } },
    { at: 15.8, v: 'horn', p: { dur: 0.9, f: [220, 277], vol: 0.3 } },
    { at: 15.85, v: 'boom', p: { vol: 0.3, f: 60 } },
    { at: 16.4, v: 'heartbeat', p: { beats: 3, bpm: 84, vol: 0.36 } },
    { at: 18.1, v: 'hiss', p: { dur: 0.8, vol: 0.14 } },
    ...RESOLVE([174.61, 220, 261.63, 349.23]),
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ at: 21 + i * 0.18 + 1.5, v: 'blip', p: { f: [523, 587, 659, 784, 880, 1046, 1175, 1318, 1568][i], vol: 0.07, dur: 0.1, type: 'triangle' } })),
    { at: 23.5, v: 'chime', p: { notes: [659.25, 880], vol: 0.16, decay: 1.4 } },
    { at: 24, v: 'rattle', p: { dur: 4.5, vol: 0.04, rate: 9 } },
    ...END,
  ],
  // 第三支：只停三分鐘的連鎖效應
  3: [
    { at: 0, dur: 30, v: 'ambience', p: { vol: 0.13, crowd: 0.85 } },
    { at: 0, v: 'ticks', p: { dur: 8.3, every: 0.25, vol: 0.08, f: 3200, alt: 2600 } },
    ...[1, 2.6, 4.2].map((at, i) => ({ at, dur: 1.7, v: 'engine', p: { base: 48 + i * 4, rev: [0.5, 0.05], vol: 0.09, fadeIn: 0.3, fadeOut: 0.5 } })),
    { at: 2.7, v: 'ticks', p: { dur: 5.6, every: 0.5, vol: 0.12, f: 1500, alt: 1150 } },
    { at: 4.4, v: 'blip', p: { f: 740, vol: 0.08, dur: 0.07 } },
    ...SHOTS,
    { at: 9, dur: 11.4, v: 'drone', p: { f: 52, rise: 1.5, vol: 0.12 } },
    ...[0, 1, 2, 3, 4].map((i) => ({ at: 9.4 + i * 0.6, dur: 2.4, v: 'engine', p: { base: 42 + i * 3, rev: [0.4, 0.05], vol: 0.07, pan: (i % 2 ? 0.3 : -0.3) } })),
    { at: 11, v: 'horn', p: { dur: 0.35, f: [400, 500], vol: 0.2, pan: -0.4 } },
    { at: 11.8, v: 'horn', p: { dur: 0.3, f: [470, 590], vol: 0.18, pan: 0.5 } },
    { at: 12.9, v: 'horn', p: { dur: 0.5, f: [380, 476], vol: 0.2, pan: -0.2 } },
    { at: 13.4, v: 'steps', p: { count: 13, every: 0.45, vol: 0.13, pitch: 1500 } },
    { at: 14.3, v: 'horn', p: { dur: 1.1, f: [415, 523], vol: 0.3, pan: 0.3 } },
    { at: 16.3, v: 'boom', p: { vol: 0.5, f: 62 } },
    { at: 16.4, v: 'heartbeat', p: { beats: 4, bpm: 92, vol: 0.3 } },
    ...RESOLVE([196, 246.94, 293.66, 392]),
    { at: 21, v: 'whoosh', p: { dur: 0.5, from: 600, to: 2400, vol: 0.1 } },
    ...[0, 1, 2].map((i) => ({ at: 22 + i * 0.5, v: 'ping', p: { f: [1046.5, 1318.5, 1568][i], vol: 0.14 } })),
    ...END,
  ],
};

/* ---------- 排程器：從影片的任一秒開始播放 ---------- */
export function schedule(ctx, out, film, from = 0, startAt = ctx.currentTime + 0.03) {
  const bag = [];
  for (const c of SCORES[film]) {
    const end = c.dur ? c.at + c.dur : c.at;
    if (end < from - 0.01 || (!c.dur && c.at < from - 0.01)) continue; // 已經過去
    const fn = S[c.v];
    if (c.at >= from) bag.push(...fn(ctx, out, startAt + (c.at - from), c.dur ? { ...c.p, dur: c.dur } : c.p));
    else bag.push(...fn(ctx, out, startAt, { ...c.p, dur: end - from, fadeIn: 0.15 })); // 中途進場：剩餘長度
  }
  return bag;
}

// 離線渲染整支片的聲音（測試、匯出 WAV 用）
export async function render(film, { seconds = 30, rate = 44100 } = {}) {
  const ctx = new OfflineAudioContext(2, seconds * rate, rate);
  const bus = S.createBus(ctx, ctx.destination, 0.9);
  schedule(ctx, bus.input, film, 0, 0);
  return ctx.startRendering();
}
