import { intro, reduced, gsap } from './core.js';
import { createPlayer } from './vplayer.js';
import { FILMS, realVideo } from './films.js';
import { track } from './track.js';

const qs = new URLSearchParams(location.search);
let current = [1, 2, 3].includes(Number(qs.get('film'))) ? Number(qs.get('film')) : 1;
const player = createPlayer(document.getElementById('player'), {
  film: current,
  onPlay: (id) => track('play', { src: 'web', film: id }),
  onComplete: (id) => track('complete', { src: 'web', film: id }),
  onTime: (t) => document.querySelectorAll('#shots tbody tr').forEach((tr) => tr.classList.toggle('is-active', t >= +tr.dataset.t && t < +tr.dataset.end)),
});

const list = document.getElementById('filmList');
async function renderList() {
  const real = await Promise.all(FILMS.map((f) => realVideo(f.id)));
  list.innerHTML = FILMS.map((f, i) => `
    <button class="fcard ${f.id === current ? 'is-active' : ''}" role="tab" aria-selected="${f.id === current}" data-id="${f.id}">
      <span class="fcard__no display">0${f.id}</span>
      <span class="fcard__body"><b>${f.title}</b><span class="t-muted">${f.target}・熱點 ${f.hotspot}</span></span>
      <span class="tag ${real[i] ? 'tag--green' : ''}">${real[i] ? '實拍版' : '動態分鏡'}</span>
    </button>`).join('');
  list.querySelectorAll('.fcard').forEach((b) => b.addEventListener('click', () => select(+b.dataset.id, true)));
}
function renderShots() {
  const f = FILMS.find((x) => x.id === current);
  document.getElementById('boardMeta').textContent = `第 ${f.id} 支・${f.title}`;
  document.getElementById('shots').innerHTML = `<thead><tr><th>鏡位</th><th>時間</th><th>運鏡</th><th>畫面內容</th></tr></thead><tbody>${f.shots.map((s, i) => `
    <tr data-t="${s.t}" data-end="${s.end}"><td><b>${i + 1}</b><br><span class="t-muted">${s.name}</span></td><td class="mono">${Math.round(s.t)}–${Math.round(s.end)}s</td><td>${s.cam}</td><td class="t-muted">${s.desc}</td></tr>`).join('')}</tbody>`;
  document.querySelectorAll('#shots tbody tr').forEach((tr) => tr.addEventListener('click', () => { player.seek(+tr.dataset.t + 0.05); player.play(); }));
}
async function select(id, play) {
  current = id;
  history.replaceState(null, '', `?film=${id}`);
  await player.load(id);
  renderList(); renderShots();
  if (play) player.play();
}
renderList(); renderShots();

document.addEventListener('keydown', (e) => {
  if (e.target.closest('input, textarea, button, [role="slider"]')) return;
  if (e.code === 'Space') { e.preventDefault(); player.toggle(); }
  if (e.key === 'ArrowRight') player.seek(player.time + 2);
  if (e.key === 'ArrowLeft') player.seek(player.time - 2);
});

intro.then(() => {
  if (reduced) return;
  gsap.from('.films__player', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out' });
  gsap.from('.films__side > *', { y: 40, opacity: 0, duration: 1, stagger: .1, ease: 'expo.out', delay: .15 });
});
