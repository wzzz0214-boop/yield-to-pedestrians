// =========================================================================
// films.js — 三支 30 秒「情境同理」短影音（9:16 直式動態分鏡）
// 依企劃書「伍、三」分鏡腳本：鏡位 1（0–8s）違停情境建立 → 鏡位 2（9–20s）行人第一視角衝擊
// → 鏡位 3（21–30s）換位思考與合法停車指引。實拍版完成後放 /media/film-{id}.mp4 會自動取代。
// =========================================================================
const { gsap } = window;
export const DURATION = 30;

export const FILMS = [
  {
    id: 1, title: '紅線轉角的視線死角', target: '針對汽車紅線違停', hotspot: 'HS-1',
    shots: [
      { t: 0, end: 8.5, cam: '中景／俯角', name: '違停情境建立', desc: '休旅車違停於一中街與育才街口紅線轉角，車身完全遮蔽路口視線。' },
      { t: 8.5, end: 20.5, cam: '主觀鏡頭（POV）', name: '行人第一視角衝擊', desc: '下課學生準備過馬路，探頭查看來車卻被違停車輛擋住，差點與右轉車輛發生擦撞（畫面定格警示）。' },
      { t: 20.5, end: 30, cam: '分割畫面對比', name: '換位思考與合法停車指引', desc: '左側顯示違停風險，右側導引車輛駛入 150 公尺外合法停車場。' },
    ],
    subs: [
      [0.6, 4.2, '一中街 × 育才街口，傍晚五點。'],
      [4.2, 8.3, '「只是停一下，買杯飲料。」'],
      [9, 14, '下課的她，準備過馬路……'],
      [14, 20.3, '轉角被擋住，她看不見轉彎的車。'],
      [21, 30, '你省了兩分鐘，\n卻擋住行人整條安全視線。'],
    ],
  },
  {
    id: 2, title: '被占用的標線型人行道', target: '針對機車占用人行道', hotspot: 'HS-2',
    shots: [
      { t: 0, end: 8.5, cam: '跟拍鏡頭', name: '違停情境建立', desc: '綠色標線型人行道停滿整排違規機車，原本的人行通道被完全堵死。' },
      { t: 8.5, end: 20.5, cam: '低角度主觀鏡頭', name: '行人第一視角衝擊', desc: '推嬰兒車的家長與輪椅使用者被迫繞出導桿走上快車道，後方公車與汽機車呼嘯而過。' },
      { t: 20.5, end: 30, cam: '航拍示意動畫', name: '換位思考與合法停車指引', desc: '車輛移至合法機車格後，綠色人行道恢復暢通。' },
    ],
    subs: [
      [0.6, 4.4, '三民路三段，綠色的標線型人行道。'],
      [4.4, 8.3, '一整排機車，把路停死了。'],
      [9, 14, '推嬰兒車的家長，只能繞出導桿……'],
      [14, 20.3, '走上快車道，後方公車呼嘯而過。'],
      [21, 30, '把人行道還給行人，\n讓每一步都安心。'],
    ],
  },
  {
    id: 3, title: '只停三分鐘的連鎖效應', target: '針對買飲料／外送並排臨停', hotspot: 'HS-3',
    shots: [
      { t: 0, end: 8.5, cam: '縮時攝影', name: '違停情境建立', desc: '尖峰時段三輛汽車在飲料店前打雙黃燈並排臨停，「以為只停三分鐘」。' },
      { t: 8.5, end: 20.5, cam: '廣角鏡頭', name: '行人第一視角衝擊', desc: '原本雙向車道瞬間縮減為單線，後方車流回堵至路口，行人穿梭於違停車縫中險象環生。' },
      { t: 20.5, end: 30, cam: '地圖導航動畫', name: '換位思考與合法停車指引', desc: '動態標示周邊 3 處步行 3 分鐘內合法停放區。' },
    ],
    subs: [
      [0.6, 4.4, '太平路，尖峰時段的飲料店門口。'],
      [4.4, 8.3, '打雙黃燈並排，「以為只停三分鐘」。'],
      [9, 14, '雙向車道瞬間縮成單線，車流回堵到路口。'],
      [14, 20.3, '行人只能在車縫之間穿梭。'],
      [21, 30, '不差這三分鐘，\n停進合法車格更從容。'],
    ],
  },
];

/* ---------------- 素材（俯視角向上） ---------------- */
const car = (c = '#F4F2EC', hazard = false) => `<svg viewBox="0 0 40 80"><rect x="2" y="2" width="36" height="76" rx="9" fill="${c}"/><rect x="6" y="17" width="28" height="15" rx="4" fill="#0F1114" opacity=".85"/><rect x="6" y="52" width="28" height="11" rx="3" fill="#0F1114" opacity=".6"/><rect x="5" y="1" width="9" height="4" rx="2" fill="#FFF4D6"/><rect x="26" y="1" width="9" height="4" rx="2" fill="#FFF4D6"/>${hazard ? '<g class="hz"><circle cx="5" cy="5" r="5" fill="#E8B30B"/><circle cx="35" cy="5" r="5" fill="#E8B30B"/><circle cx="5" cy="75" r="5" fill="#E8B30B"/><circle cx="35" cy="75" r="5" fill="#E8B30B"/></g>' : ''}</svg>`;
const suv = (c = '#3A4049') => `<svg viewBox="0 0 46 92"><rect x="2" y="2" width="42" height="88" rx="8" fill="${c}"/><rect x="6" y="18" width="34" height="16" rx="3" fill="#0F1114" opacity=".85"/><rect x="6" y="38" width="34" height="38" rx="3" fill="#000" opacity=".25"/><rect x="5" y="1" width="10" height="4" rx="2" fill="#FFF4D6"/><rect x="31" y="1" width="10" height="4" rx="2" fill="#FFF4D6"/></svg>`;
const scooter = (c = '#D7263D') => `<svg viewBox="0 0 16 40"><rect x="3" y="6" width="10" height="28" rx="5" fill="${c}"/><rect x="5" y="16" width="6" height="12" rx="3" fill="#16191D"/><rect x="0" y="5" width="16" height="3" rx="1.5" fill="#F4F2EC"/></svg>`;
const bus = () => `<svg viewBox="0 0 40 140"><rect x="2" y="2" width="36" height="136" rx="6" fill="#24794A"/><rect x="6" y="8" width="28" height="12" rx="3" fill="#0F1114" opacity=".8"/><g fill="#F4F2EC" opacity=".25"><rect x="6" y="30" width="28" height="4"/><rect x="6" y="60" width="28" height="4"/><rect x="6" y="90" width="28" height="4"/></g></svg>`;
const stroller = () => `<svg viewBox="0 0 30 40"><circle cx="15" cy="9" r="8" fill="#F4F2EC"/><rect x="5" y="20" width="20" height="16" rx="4" fill="#5FD08E"/><rect x="3" y="18" width="24" height="3" rx="1.5" fill="#F4F2EC"/></svg>`;
const chair = () => `<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="13" fill="none" stroke="#F4F2EC" stroke-width="3"/><circle cx="15" cy="15" r="7" fill="#F4F2EC"/></svg>`;

function frame(id) {
  const f = FILMS.find((x) => x.id === id);
  return `
  <div class="vs-tag">ANIMATIC · 動態分鏡</div>
  <div class="vs-shot" data-shot></div>
  <div class="vs-sub"><span data-sub></span></div>
  <div class="vs-end" data-end><span class="mono">讓路給行人 · 一中商圈</span><b>${f.title}</b></div>`;
}

/* ---------------- 第一支：紅線轉角的視線死角 ---------------- */
function film1(el, tl) {
  el.insertAdjacentHTML('afterbegin', `
  <div class="vp" data-p="1">
    <div class="blk" style="left:0;top:0;width:34%;height:40%"></div><div class="blk" style="left:66%;top:0;width:34%;height:40%"></div>
    <div class="blk" style="left:0;top:58%;width:34%;height:42%"></div><div class="blk" style="left:66%;top:58%;width:34%;height:42%"></div>
    <div class="curb-r" style="left:66%;top:40%;width:34%;height:1.4cqw;margin-top:-1.4cqw"></div>
    <div class="curb-r v" style="left:66%;top:22%;height:18%"></div>
    <div class="zebra-h" style="left:34%;width:32%;top:60%;height:7%"></div>
    <div class="lbl" style="left:4%;top:42.5%">育才街</div><div class="lbl v" style="left:47%;top:8%">一中街</div>
    <div class="sp" data-e="suv" style="left:68%;top:-25%;width:13cqw;height:26cqw">${suv()}</div>
    <div class="shade" data-e="shade"></div>
    <div class="sp" data-e="kid" style="left:26%;top:68%;width:5cqw;height:5cqw"><i class="dot"></i></div>
    <div class="ring" data-e="ring" style="left:74.5%;top:33.5%"></div>
    <div class="callout" data-e="call" style="left:44%;top:18%">紅線轉角・遮蔽視線</div>
  </div>
  <div class="vp pov" data-p="2">
    <div class="sky"></div><div class="road-pov"></div>
    <div class="pov-suv" data-e="psuv"></div>
    <div class="sp" data-e="turn" style="left:100%;top:47%;width:30cqw;height:15cqw"><svg viewBox="0 0 80 40"><rect x="2" y="4" width="76" height="32" rx="8" fill="#F4F2EC"/><rect x="8" y="9" width="20" height="22" rx="3" fill="#0F1114"/><rect x="0" y="8" width="5" height="8" rx="2" fill="#FFF4D6"/><rect x="0" y="24" width="5" height="8" rx="2" fill="#FFF4D6"/></svg></div>
    <div class="peek" data-e="peek"></div>
    <div class="freeze" data-e="freeze"><b>!</b><span>畫面定格</span></div>
  </div>
  <div class="vp split" data-p="3">
    <div class="half bad"><span class="mono">違停風險</span><div class="sp" style="left:30%;top:30%;width:13cqw;height:26cqw">${suv()}</div><div class="cone"></div><div class="x">×</div></div>
    <div class="half good"><span class="mono">150 m 外合法停車場</span><div class="pbox">P</div><div class="sp" data-e="go" style="left:30%;top:62%;width:13cqw;height:26cqw">${suv('#3A4049')}</div><div class="route" data-e="route"></div></div>
  </div>` + frame(1));
  const $ = (n) => el.querySelector(`[data-e="${n}"]`);
  tl.to($('suv'), { top: '22%', duration: 2.6, ease: 'power3.out' }, 1.2)
    .fromTo($('ring'), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .5, ease: 'back.out(3)' }, 3.8)
    .fromTo($('shade'), { opacity: 0 }, { opacity: 1, duration: .8 }, 4.4)
    .fromTo($('call'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .5 }, 4.6)
    .to($('kid'), { left: '30%', top: '62%', duration: 2, ease: 'none' }, 5.5)
    // POV
    .fromTo($('psuv'), { xPercent: -20 }, { xPercent: 0, duration: 4, ease: 'sine.out' }, 8.5)
    .fromTo($('peek'), { opacity: 0 }, { opacity: 1, duration: .6 }, 10.5)
    .to($('peek'), { x: '18cqw', duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 11)
    .to($('turn'), { left: '38%', duration: 1.6, ease: 'power2.in' }, 15.2)
    .fromTo($('freeze'), { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: .25 }, 16.8)
    // 分割
    .fromTo($('route'), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 2, ease: 'power2.inOut' }, 21.5)
    .to($('go'), { top: '12%', left: '52%', duration: 3, ease: 'power2.inOut' }, 22)
    .to($('go'), { scale: .4, opacity: 0, duration: .6 }, 25);
}

/* ---------------- 第二支：被占用的標線型人行道 ---------------- */
function film2(el, tl) {
  const scooters = Array.from({ length: 9 }, (_, i) => `<div class="sp sc" style="left:76%;top:${4 + i * 10.5}%;width:4.6cqw;height:11.5cqw;transform:rotate(${i % 2 ? 84 : 96}deg)">${scooter(['#D7263D', '#F4F2EC', '#8A95A5', '#24794A'][i % 4])}</div>`).join('');
  const boxes = Array.from({ length: 9 }, (_, i) => `<div class="mbox" style="left:${6 + (i % 3) * 9}%;top:${58 + Math.floor(i / 3) * 12}%"></div>`).join('');
  el.insertAdjacentHTML('afterbegin', `
  <div class="vp" data-p="1">
    <div class="track" data-e="track">
      <div class="blk" style="left:88%;top:-20%;width:12%;height:140%"></div>
      <div class="walk-g" style="left:70%;top:-20%;width:18%;height:140%"></div>
      <div class="bollards" style="left:68.6%;top:-20%;height:140%"></div>
      <div class="lane-d" style="left:34%;top:-20%;height:140%"></div>
      ${scooters}
    </div>
    <div class="lbl v" style="left:76%;top:2%;z-index:3">標線型人行道</div>
    <div class="callout" data-e="call" style="left:18%;top:44%">人行通道被完全堵死</div>
  </div>
  <div class="vp" data-p="2">
    <div class="blk" style="left:88%;top:0;width:12%;height:100%"></div>
    <div class="walk-g" style="left:70%;top:0;width:18%;height:100%"></div>
    <div class="bollards" style="left:68.6%;top:0;height:100%"></div>
    <div class="lane-d" style="left:34%;top:0;height:100%"></div>
    ${scooters.replace(/class="sp sc"/g, 'class="sp sc2"')}
    <div class="sp" data-e="str" style="left:77%;top:104%;width:8cqw;height:10.6cqw">${stroller()}</div>
    <div class="sp" data-e="chr" style="left:78%;top:118%;width:7cqw;height:7cqw">${chair()}</div>
    <div class="sp" data-e="bus" style="left:44%;top:110%;width:14cqw;height:49cqw">${bus()}</div>
    <div class="honk" data-e="honk">叭——！</div>
    <div class="danger" data-e="dg"></div>
  </div>
  <div class="vp" data-p="3">
    <div class="blk" style="left:88%;top:0;width:12%;height:100%"></div>
    <div class="walk-g" data-e="walk3" style="left:70%;top:0;width:18%;height:100%"></div>
    <div class="bollards" style="left:68.6%;top:0;height:100%"></div>
    <div class="blk" style="left:0;top:52%;width:34%;height:48%"></div>
    ${boxes}
    <div class="lbl" style="left:5%;top:54%">合法機車格</div>
    <div data-e="sc3" style="inset:0">${scooters.replace(/class="sp sc"/g, 'class="sp sc3"')}</div>
    <div class="sp" data-e="chr3" style="left:78%;top:100%;width:7cqw;height:7cqw">${chair()}</div>
  </div>` + frame(2));
  const $ = (n) => el.querySelector(`[data-e="${n}"]`);
  tl.fromTo($('track'), { y: 0 }, { y: '-22cqw', duration: 8.5, ease: 'none' }, 0)
    .fromTo($('call'), { opacity: 0 }, { opacity: 1, duration: .5 }, 4.5)
    .to($('str'), { top: '70%', duration: 2, ease: 'none' }, 9)
    .to($('str'), { left: '58%', top: '58%', duration: 1.4, ease: 'sine.inOut' }, 11)
    .to($('str'), { top: '20%', duration: 6, ease: 'none' }, 12.4)
    .to($('chr'), { top: '78%', duration: 2, ease: 'none' }, 10)
    .to($('chr'), { left: '59%', top: '66%', duration: 1.4, ease: 'sine.inOut' }, 12)
    .to($('chr'), { top: '32%', duration: 6, ease: 'none' }, 13.4)
    .to($('bus'), { top: '-40%', duration: 3.2, ease: 'power1.in' }, 15.2)
    .fromTo($('honk'), { opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: .2 }, 15.8)
    .to($('honk'), { opacity: 0, duration: .4 }, 17.4)
    .fromTo($('dg'), { opacity: 0 }, { opacity: .5, duration: .1, yoyo: true, repeat: 5 }, 15.8);
  // 第三鏡：機車移進合法格位
  el.querySelectorAll('.sc3').forEach((s, i) => {
    tl.to(s, { left: `${7 + (i % 3) * 9}%`, top: `${58.5 + Math.floor(i / 3) * 12}%`, rotation: 0, duration: 1.6, ease: 'power2.inOut' }, 21 + i * 0.18);
  });
  tl.fromTo($('walk3'), { filter: 'saturate(.3)' }, { filter: 'saturate(1.4)', duration: 1 }, 23.5)
    .to($('chr3'), { top: '-10%', duration: 5, ease: 'none' }, 24);
}

/* ---------------- 第三支：只停三分鐘的連鎖效應 ---------------- */
function film3(el, tl) {
  const queue = Array.from({ length: 5 }, (_, i) => `<div class="sp q" style="left:53%;top:${108 + i * 22}%;width:10cqw;height:20cqw">${car(['#F4F2EC', '#8A95A5', '#3A4049', '#F4F2EC', '#24794A'][i])}</div>`).join('');
  el.insertAdjacentHTML('afterbegin', `
  <div class="vp" data-p="1">
    <div class="blk" style="left:0;top:0;width:16%;height:100%"></div>
    <div class="shop" style="left:1%;top:30%">飲料</div>
    <div class="lane-d" style="left:33%;top:0;height:100%"></div>
    <div class="yellow2" style="left:49.4%;top:0;height:100%"></div>
    <div class="lane-d" style="left:66%;top:0;height:100%"></div>
    <div class="blk" style="left:84%;top:0;width:16%;height:100%"></div>
    <div class="clock" data-e="clock">17:58</div>
    ${[0, 1, 2].map((i) => `<div class="sp dp" data-e="c${i}" style="left:${19 + (i % 2) * 15}%;top:${-30 - i * 20}%;width:10cqw;height:20cqw">${car(['#F4F2EC', '#3A4049', '#8A95A5'][i], true)}</div>`).join('')}
  </div>
  <div class="vp" data-p="2">
    <div class="blk" style="left:0;top:0;width:16%;height:100%"></div>
    <div class="lane-d" style="left:33%;top:0;height:100%"></div>
    <div class="yellow2" style="left:49.4%;top:0;height:100%"></div>
    <div class="lane-d" style="left:66%;top:0;height:100%"></div>
    <div class="blk" style="left:84%;top:0;width:16%;height:100%"></div>
    ${[0, 1, 2].map((i) => `<div class="sp" style="left:${19 + (i % 2) * 15}%;top:${22 + i * 14}%;width:10cqw;height:20cqw">${car(['#F4F2EC', '#3A4049', '#8A95A5'][i], true)}</div>`).join('')}
    ${queue}
    <div class="sp" data-e="ped" style="left:18%;top:86%;width:5cqw;height:5cqw"><i class="dot red"></i></div>
    <div class="callout" data-e="call" style="left:52%;top:8%">雙向 → 單線</div>
  </div>
  <div class="vp mapv" data-p="3">
    <div class="mgrid"></div>
    <div class="walkring" data-e="wr"><span class="mono">步行 3 分鐘</span></div>
    <div class="me"></div>
    ${[[24, 30], [70, 36], [58, 70]].map(([x, y], i) => `<div class="pmark" data-e="p${i}" style="left:${x}%;top:${y}%">P</div><svg class="nav" data-e="n${i}" viewBox="0 0 100 177.8" preserveAspectRatio="none"><path d="M50 88.9 L${x + 3} ${y * 1.778 + 3}" stroke="#34A466" stroke-width=".8" stroke-dasharray="2 2" fill="none"/></svg>`).join('')}
  </div>` + frame(3));
  const $ = (n) => el.querySelector(`[data-e="${n}"]`);
  const clk = { m: 58 };
  tl.to(clk, { m: 66, duration: 8, ease: 'none', onUpdate: () => { const m = Math.floor(clk.m); $('clock').textContent = `${m >= 60 ? 18 : 17}:${String(m % 60).padStart(2, '0')}`; } }, 0)
    .to($('c0'), { top: '22%', duration: 1.6, ease: 'power2.out' }, 1)
    .to($('c1'), { top: '36%', duration: 1.6, ease: 'power2.out' }, 2.6)
    .to($('c2'), { top: '50%', duration: 1.6, ease: 'power2.out' }, 4.2);
  el.querySelectorAll('.q').forEach((q, i) => tl.to(q, { top: `${64 + i * 13}%`, duration: 2.4, ease: 'power2.out' }, 9.4 + i * 0.6));
  tl.fromTo($('call'), { opacity: 0 }, { opacity: 1, duration: .4 }, 10)
    .to($('ped'), { keyframes: [{ left: '30%', top: '74%' }, { left: '45%', top: '70%' }, { left: '40%', top: '58%' }, { left: '50%', top: '46%' }, { left: '70%', top: '40%' }], duration: 6, ease: 'none' }, 13.4)
    .fromTo($('wr'), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: 'expo.out' }, 21);
  [0, 1, 2].forEach((i) => {
    tl.fromTo($(`p${i}`), { scale: 0 }, { scale: 1, duration: .5, ease: 'back.out(3)' }, 22 + i * .5)
      .fromTo($(`n${i}`), { clipPath: 'inset(0 0 100% 0)', opacity: 0 }, { clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 1 }, 22.4 + i * .5);
  });
}

const BUILD = { 1: film1, 2: film2, 3: film3 };

/* ---------------- 建立一支片 ---------------- */
export function mountFilm(stage, id, { onUpdate } = {}) {
  const film = FILMS.find((f) => f.id === id);
  stage.innerHTML = '';
  stage.className = `vstage vstage--${id}`;
  const tl = gsap.timeline({ paused: true });
  BUILD[id](stage, tl);
  const panels = [...stage.querySelectorAll('.vp')];
  const shotLbl = stage.querySelector('[data-shot]');
  const sub = stage.querySelector('[data-sub]');
  const end = stage.querySelector('[data-end]');
  tl.set({}, {}, DURATION);
  let lastSub = null;
  const sync = () => {
    const t = tl.time();
    const si = film.shots.findIndex((s) => t >= s.t && t < s.end);
    const idx = si < 0 ? 2 : si;
    panels.forEach((p, i) => { p.style.opacity = i === idx ? 1 : 0; });
    shotLbl.textContent = `SHOT ${idx + 1} · ${film.shots[idx].cam}`;
    const s = film.subs.find(([a, b]) => t >= a && t < b);
    const txt = s ? s[2] : '';
    if (txt !== lastSub) { lastSub = txt; sub.textContent = txt; sub.parentElement.style.opacity = txt ? 1 : 0; }
    end.style.opacity = t >= 27.4 ? 1 : 0;
    stage.querySelectorAll('.hz').forEach((h) => { h.style.opacity = Math.floor(t * 2.5) % 2 ? 1 : .15; });
    onUpdate?.(t);
  };
  tl.eventCallback('onUpdate', sync);
  sync();
  return { tl, film, sync };
}

// 檢查是否有實拍版影片
export async function realVideo(id) {
  const url = `/media/film-${id}.mp4`;
  try { const r = await fetch(url, { method: 'HEAD' }); return r.ok && (r.headers.get('content-type') || '').includes('video') ? url : null; } catch { return null; }
}
