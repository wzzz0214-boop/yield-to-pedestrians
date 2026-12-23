// 直式播放器：包住 films.js 的動態分鏡；若有實拍 mp4 則改播影片
import { mountFilm, realVideo, DURATION, FILMS } from './films.js';
import { createFilmAudio } from './audio/filmaudio.js';

const ICON_PLAY = '<svg viewBox="0 0 14 14"><path d="M2 0l11 7-11 7z" fill="currentColor"/></svg>';
const ICON_PAUSE = '<svg viewBox="0 0 14 14"><rect x="1" width="4" height="14" fill="currentColor"/><rect x="9" width="4" height="14" fill="currentColor"/></svg>';
const ICON_SND = '<svg viewBox="0 0 16 14"><path d="M0 4h3l4-4v14l-4-4H0z" fill="currentColor"/><path d="M10 3.5a5 5 0 010 7M12.5 1a8.5 8.5 0 010 12" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>';
const ICON_MUTE = '<svg viewBox="0 0 16 14"><path d="M0 4h3l4-4v14l-4-4H0z" fill="currentColor"/><path d="M10 4.5l5 5M15 4.5l-5 5" stroke="currentColor" stroke-width="1.4"/></svg>';
const fmt = (t) => `00:${String(Math.min(30, Math.floor(t))).padStart(2, '0')}`;

export function createPlayer(root, { film = 1, onPlay, onComplete, onTime, locked = false } = {}) {
  // locked：強制觀看模式（不可快轉超過已看過的位置；切到別的分頁會自動暫停）
  root.classList.add('vplayer');
  root.innerHTML = `
    <div class="vplayer__stage"><div class="vstage"></div>
      <button class="vplayer__big" aria-label="播放"><span>${ICON_PLAY}</span></button>
    </div>
    <div class="vplayer__bar">
      <button class="vplayer__btn" data-play aria-label="播放">${ICON_PLAY}</button>
      <div class="vplayer__tl" role="slider" tabindex="0" aria-label="播放進度" aria-valuemin="0" aria-valuemax="30" aria-valuenow="0">
        <i class="tr"></i><i class="fi"></i><i class="hd"></i>
      </div>
      <span class="vplayer__tc mono"><b>00:00</b> / 00:30</span>
      <button class="vplayer__btn vplayer__snd" data-snd></button>
    </div>
    ${locked ? '<div class="vplayer__lock mono">🔒 強制觀看・不可略過、不可快轉</div>' : ''}`;
  if (locked) root.classList.add('is-locked');
  const stage = root.querySelector('.vstage');
  const big = root.querySelector('.vplayer__big');
  const btn = root.querySelector('[data-play]');
  const bar = root.querySelector('.vplayer__tl');
  const fill = bar.querySelector('.fi'); const head = bar.querySelector('.hd');
  const tc = root.querySelector('.vplayer__tc b');
  const snd = root.querySelector('[data-snd]');
  const sound = createFilmAudio();
  const sndIcon = () => { snd.innerHTML = sound.muted ? ICON_MUTE : ICON_SND; snd.setAttribute('aria-label', sound.muted ? '開啟音效' : '靜音'); snd.setAttribute('aria-pressed', String(!sound.muted)); };
  sndIcon();
  snd.addEventListener('click', (e) => { e.stopPropagation(); sound.setMuted(!sound.muted); sndIcon(); if (!sound.muted && playing() && !video) sound.start(current, time()); });

  let api = null; let video = null; let started = false; let done = false; let current = film; let maxT = 0;

  const time = () => (video ? video.currentTime : api.tl.time());
  const dur = () => (video ? video.duration || DURATION : DURATION);
  const playing = () => (video ? !video.paused : Boolean(api?.tl.isActive()));
  function ui(t = time()) {
    if (playing() || t <= maxT + 0.5) maxT = Math.max(maxT, t);
    const p = Math.min(1, t / dur());
    fill.style.width = `${p * 100}%`; head.style.left = `${p * 100}%`;
    tc.textContent = fmt(t);
    bar.setAttribute('aria-valuenow', Math.floor(t));
    onTime?.(t, current);
    if (!video && playing()) sound.check(current, t);
    if (p >= 0.999 && !done) { done = true; setIcon(false); setTimeout(() => sound.stop(), 2500); onComplete?.(current); }
  }
  function setIcon(on) {
    btn.innerHTML = on ? ICON_PAUSE : ICON_PLAY;
    btn.setAttribute('aria-label', on ? '暫停' : '播放');
    big.classList.toggle('is-hidden', on || started);
  }

  async function load(id) {
    current = id; started = false; done = false; maxT = 0;
    sound.stop();
    if (video) { video.pause(); video = null; }
    api?.tl.kill();
    api = mountFilm(stage, id, { onUpdate: (t) => ui(t) });
    api.tl.eventCallback('onComplete', () => { setIcon(false); ui(DURATION); });
    // 實拍版
    const src = await realVideo(id);
    if (src && current === id) {
      api.tl.kill();
      stage.innerHTML = `<video src="${src}" playsinline muted preload="metadata"></video>`;
      video = stage.querySelector('video');
      video.addEventListener('timeupdate', () => ui());
      video.addEventListener('ended', () => { setIcon(false); ui(dur()); });
      video.addEventListener('seeking', () => { if (locked && video.currentTime > maxT + 0.3) video.currentTime = maxT; });
    }
    root.dataset.film = id;
    big.classList.remove('is-hidden');
    setIcon(false); ui(0);
  }

  function play() {
    if (done || time() >= dur() - 0.05) { done = false; seek(0); }
    if (!started) { started = true; onPlay?.(current); }
    if (video) video.play(); else { api.tl.play(); sound.start(current, time()); }
    setIcon(true);
  }
  function pause() { if (video) video.pause(); else api.tl.pause(); sound.stop(); setIcon(false); }
  function seek(t) {
    t = Math.max(0, Math.min(dur() - 0.01, t));
    if (locked) t = Math.min(t, maxT);
    if (video) video.currentTime = t; else { api.tl.time(t); api.sync(); if (playing()) sound.seek(current, time); }
    if (t < dur() - 0.05) done = false;
    ui(t);
  }
  const toggle = () => (playing() ? pause() : play());

  big.addEventListener('click', play);
  btn.addEventListener('click', toggle);
  stage.addEventListener('click', toggle);
  let drag = false; let was = false;
  const at = (e) => { const r = bar.getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * dur(); };
  bar.addEventListener('pointerdown', (e) => { drag = true; was = playing(); pause(); bar.setPointerCapture(e.pointerId); seek(at(e)); });
  bar.addEventListener('pointermove', (e) => { if (drag) seek(at(e)); });
  bar.addEventListener('pointerup', () => { drag = false; if (was) play(); });
  bar.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') seek(time() + 2);
    if (e.key === 'ArrowLeft') seek(time() - 2);
    if (e.key === ' ') { e.preventDefault(); toggle(); }
  });
  // 分鏡刻度
  const marks = () => { bar.querySelectorAll('.mk').forEach((m) => m.remove()); FILMS.find((f) => f.id === current).shots.slice(1).forEach((s) => { const m = document.createElement('i'); m.className = 'mk'; m.style.left = `${(s.t / DURATION) * 100}%`; bar.appendChild(m); }); };

  // 切到別的分頁就暫停（動畫會停，聲音也要停）；強制觀看模式本來就要求這樣
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing()) pause(); });
  const ready = load(film).then(marks);
  return {
    ready, play, pause, seek, toggle,
    async load(id) { await load(id); marks(); },
    get film() { return current; },
    get time() { return time(); },
    get remaining() { return Math.max(0, Math.ceil(dur() - maxT)); },
    get done() { return done; },
  };
}
