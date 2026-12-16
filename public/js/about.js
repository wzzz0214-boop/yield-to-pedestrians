import { gsap, ScrollTrigger, api, intro, reduced } from './core.js';

// AI 使用紀錄：讀 JSON → 手風琴
const box = document.getElementById('ailog');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

api('/data/ai-log.json').then((items) => {
  box.innerHTML = items.map((it, i) => `
    <div class="ai${i === 0 ? ' is-open' : ''}">
      <button class="ai__head" aria-expanded="${i === 0}" aria-controls="ai-${i}">
        <span class="mono t-red">${String(i + 1).padStart(2, '0')}</span>
        <span><span class="mono t-dim">${esc(it.phase)}</span><br><span class="t">${esc(it.title)}</span></span>
        <span class="tags" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${it.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</span>
        <span class="pm" aria-hidden="true">+</span>
      </button>
      <div class="ai__body" id="ai-${i}" ${i === 0 ? 'style="height:auto"' : ''}>
        <div class="ai__cols">
          <div class="ai__col ai__col--p"><span class="mono">Prompt</span><p>${esc(it.prompt)}</p></div>
          <div class="ai__col ai__col--pr"><span class="mono t-red">Problem</span><p>${it.problem}</p></div>
          <div class="ai__col ai__col--s"><span class="mono t-green">Solving</span><p>${it.solving}</p></div>
        </div>
      </div>
    </div>`).join('');

  box.querySelectorAll('.ai').forEach((el) => {
    const head = el.querySelector('.ai__head');
    const body = el.querySelector('.ai__body');
    head.addEventListener('click', () => {
      const open = !el.classList.contains('is-open');
      el.classList.toggle('is-open', open);
      head.setAttribute('aria-expanded', open);
      gsap.to(body, { height: open ? 'auto' : 0, duration: reduced ? 0 : .7, ease: 'expo.inOut', onComplete: () => ScrollTrigger.refresh() });
    });
  });

  intro.then(() => {
    if (!reduced) gsap.from('.ai', { y: 30, opacity: 0, stagger: .06, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: box, start: 'top 85%' } });
    ScrollTrigger.refresh();
  });
}).catch(() => { box.innerHTML = '<p class="empty">AI 紀錄載入失敗</p>'; });

// ZAP 掃描摘要
api('/data/zap-summary.json').then((z) => {
  const $ = (k) => document.querySelector(`[data-zap="${k}"]`);
  const a = z.after; const b = z.before;
  const bad = a.counts.high + a.counts.medium + a.counts.low;
  $('version').textContent = a.version || '';
  $('headline').textContent = bad ? `尚有 ${bad} 項待處理` : 'High・Medium・Low 風險皆為 0';
  $('date').textContent = a.generated ? `掃描時間：${a.generated}` : '';
  document.getElementById('zap').classList.toggle('is-pass', !bad);
  const rows = [['high', 'High 高風險'], ['medium', 'Medium 中風險'], ['low', 'Low 低風險'], ['info', 'Informational 資訊'], ['falsePositive', 'False Positive 已確認誤判']];
  $('table').innerHTML = rows.map(([k, n]) => `<tr><td>${n}</td><td class="mono">${b ? (b.counts[k] ?? 0) : '—'}</td><td class="mono ${a.counts[k] === 0 ? 't-green' : ''}">${a.counts[k] ?? 0}${a.counts[k] === 0 && !['info', 'falsePositive'].includes(k) ? ' ✓' : ''}</td></tr>`).join('');
}).catch(() => {});
