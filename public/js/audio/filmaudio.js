// 短片聲音控制：跟著播放器的時間軸排程合成音效
import { getCtx, createBus, stopAll } from './engine.js';
import { schedule } from './score.js';

const KEY = 'ytp-film-muted';
const readMuted = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };

export function createFilmAudio() {
  let ctx = null; let bus = null; let bag = []; let anchor = null; // anchor：{ film, filmT, ctxT }
  let muted = readMuted(); let timer = 0;

  function ensure() {
    if (!ctx) { ctx = getCtx(); if (!ctx) return false; bus = createBus(ctx, ctx.destination, muted ? 0 : 0.9); }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }
  function stop() {
    clearTimeout(timer);
    if (!ctx) return;
    stopAll(bag, ctx.currentTime + 0.02); anchor = null;
    window.dispatchEvent(new CustomEvent('ytp:film-audio', { detail: false })); // 背景音樂恢復
  }
  // 拖曳／連續快轉時先靜音，停下來 0.15 秒後再從新位置排程
  function seek(film, getT) {
    stop();
    timer = setTimeout(() => start(film, getT()), 150);
  }
  function start(film, t) {
    clearTimeout(timer);
    if (!ensure()) return;
    stopAll(bag, ctx.currentTime);
    const at = ctx.currentTime + 0.04;
    bag = schedule(ctx, bus.input, film, t, at);
    anchor = { film, filmT: t, ctxT: at };
    window.dispatchEvent(new CustomEvent('ytp:film-audio', { detail: true })); // 背景音樂壓低
  }
  // 播放中每次更新呼叫：畫面與聲音差太多就重新對齊（例如分頁卡頓）
  function check(film, t) {
    if (!anchor || !ctx) return;
    const expected = anchor.filmT + (ctx.currentTime - anchor.ctxT);
    if (anchor.film !== film || Math.abs(expected - t) > 0.35) start(film, t);
  }
  function setMuted(v) {
    muted = v;
    try { localStorage.setItem(KEY, v ? '1' : '0'); } catch { /* 無法儲存 */ }
    if (bus) bus.gain.gain.setTargetAtTime(v ? 0 : 0.9, ctx.currentTime, 0.05);
  }
  return { start, stop, seek, check, setMuted, get muted() { return muted; }, get active() { return Boolean(anchor); } };
}
