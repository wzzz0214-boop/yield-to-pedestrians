// =========================================================================
// scene.js — 首頁 3D 路口（Three.js）
// 夜晚的一中商圈十字路口：可拖曳旋轉，點擊違停車輛可以「拖吊」
// =========================================================================
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const C = {
  bg: 0x111317, asphalt: 0x1f2328, road: 0x1a1d21, walk: 0x343a42,
  red: 0xd7263d, green: 0x24794a, white: 0xf4f2ec, yellow: 0xe8b30b,
};
const ROAD = 7;          // 半路寬（公尺）
const CW = 11.5;         // 斑馬線中心距離路口中心
const EXT = 90;

export function createScene(canvas, { labels, gsap, onHover, onTow, onCleared, isTouch = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isTouch ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(C.bg);
  scene.fog = new THREE.Fog(C.bg, 70, 150);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 400);
  camera.position.set(52, 46, 52);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.45;
  controls.minPolarAngle = 0.45;
  controls.maxPolarAngle = 1.2;
  controls.target.set(0, 0, 0);
  controls.enabled = !isTouch;
  let resumeTimer;
  controls.addEventListener('start', () => { controls.autoRotate = false; clearTimeout(resumeTimer); });
  controls.addEventListener('end', () => { resumeTimer = setTimeout(() => { controls.autoRotate = true; }, 4000); });

  /* ---------- 燈光 ---------- */
  scene.add(new THREE.HemisphereLight(0x7f8fb8, 0x14161a, 0.9));
  const moon = new THREE.DirectionalLight(0xb8c6ff, 1.2);
  moon.position.set(-30, 60, 20);
  moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048);
  Object.assign(moon.shadow.camera, { left: -50, right: 50, top: 50, bottom: -50, near: 1, far: 150 });
  moon.shadow.bias = -0.0005;
  scene.add(moon);

  /* ---------- 材質 ---------- */
  const M = {
    ground: new THREE.MeshStandardMaterial({ color: C.asphalt, roughness: 0.95 }),
    road: new THREE.MeshStandardMaterial({ color: C.road, roughness: 0.85, metalness: 0.05 }),
    walk: new THREE.MeshStandardMaterial({ color: C.walk, roughness: 0.9 }),
    paint: new THREE.MeshStandardMaterial({ color: C.white, roughness: 0.6, emissive: C.white, emissiveIntensity: 0.06 }),
    red: new THREE.MeshStandardMaterial({ color: C.red, roughness: 0.5, emissive: C.red, emissiveIntensity: 0.35 }),
    yellow: new THREE.MeshStandardMaterial({ color: C.yellow, roughness: 0.5, emissive: C.yellow, emissiveIntensity: 0.15 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.9 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x0d1117, roughness: 0.15, metalness: 0.6 }),
    head: new THREE.MeshBasicMaterial({ color: 0xfff4d6 }),
    tail: new THREE.MeshBasicMaterial({ color: 0xff2a3d }),
    pole: new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.6, metalness: 0.4 }),
  };
  const box = (w, h, d, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    return m;
  };

  /* ---------- 地面與道路 ---------- */
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), M.ground);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const roads = new THREE.Group();
  [box(EXT * 2, 0.02, ROAD * 2, M.road), box(ROAD * 2, 0.021, EXT * 2, M.road)].forEach((r) => { r.receiveShadow = true; roads.add(r); });
  scene.add(roads);

  // 人行道（四個街廓）
  const CURB = ROAD + 0.01;
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => {
    const w = EXT - CURB;
    const s = box(w, 0.25, w, M.walk, sx * (CURB + w / 2), 0.125, sz * (CURB + w / 2));
    s.receiveShadow = true;
    scene.add(s);
  });

  // 車道線（虛線）
  const marks = new THREE.Group();
  for (let d = CW + 4; d < EXT; d += 6) {
    [d, -d].forEach((p) => {
      marks.add(box(3, 0.03, 0.25, M.paint, p, 0.02, 0));
      marks.add(box(0.25, 0.03, 3, M.paint, 0, 0.02, p));
    });
  }
  // 停止線
  [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dz]) => {
    const p = CW + 2.6;
    if (dx) marks.add(box(0.5, 0.03, ROAD, M.paint, dx * p, 0.02, dx * ROAD / 2));
    else marks.add(box(ROAD, 0.03, 0.5, M.paint, -dz * ROAD / 2, 0.02, dz * p));
  });
  // 斑馬線
  for (let i = -ROAD + 0.8; i <= ROAD - 0.6; i += 1.2) {
    marks.add(box(0.6, 0.03, 3.4, M.paint, i, 0.025, CW));
    marks.add(box(0.6, 0.03, 3.4, M.paint, i, 0.025, -CW));
    marks.add(box(3.4, 0.03, 0.6, M.paint, CW, 0.025, i));
    marks.add(box(3.4, 0.03, 0.6, M.paint, -CW, 0.025, i));
  }
  // 紅線（路緣）與黃線
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => {
    marks.add(box(26, 0.06, 0.22, M.red, sx * (CURB + 13), 0.04, sz * (ROAD - 0.15)));
    marks.add(box(0.22, 0.06, 26, M.red, sx * (ROAD - 0.15), 0.04, sz * (CURB + 13)));
    marks.add(box(30, 0.06, 0.22, M.yellow, sx * (CURB + 26 + 15), 0.04, sz * (ROAD - 0.15)));
  });
  scene.add(marks);

  /* ---------- 建築（窗戶貼圖） ---------- */
  function windowTexture(seed) {
    const cv = document.createElement('canvas');
    cv.width = 128; cv.height = 256;
    const g = cv.getContext('2d');
    g.fillStyle = '#15181c'; g.fillRect(0, 0, 128, 256);
    let s = seed;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    for (let y = 10; y < 250; y += 22) {
      for (let x = 8; x < 124; x += 20) {
        const r = rnd();
        g.fillStyle = r > 0.78 ? (r > 0.95 ? '#ffe3b8' : '#d9a45e') : r > 0.62 ? '#2c3644' : '#101215';
        g.fillRect(x, y, 12, 12);
      }
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  function signTexture(text, bg, fg = '#fff', vertical = true) {
    const cv = document.createElement('canvas');
    cv.width = vertical ? 64 : 256; cv.height = vertical ? 256 : 64;
    const g = cv.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `900 ${vertical ? 44 : 40}px "Noto Sans TC", "PingFang TC", sans-serif`;
    if (vertical) [...text].forEach((ch, i, a) => g.fillText(ch, 32, 128 + (i - (a.length - 1) / 2) * 50));
    else g.fillText(text, 128, 34);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const signs = [
    ['一中街', '#d7263d'], ['珍奶', '#f4f2ec', '#1f2328'], ['停車場', '#24794a'], ['文具', '#d7263d'],
    ['補習班', '#f4f2ec', '#d7263d'], ['雞排', '#e8b30b', '#1f2328'], ['書店', '#24794a'], ['讓路', '#d7263d'],
  ];
  const buildings = new THREE.Group();
  let seed = 7; let si = 0;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => {
    for (let a = 0; a < 4; a++) {
      for (let b = 0; b < 4; b++) {
        if (a > 1 && b > 1) continue;
        const w = 6 + rnd() * 3;
        const d = 6 + rnd() * 3;
        const h = 6 + rnd() * (a + b < 2 ? 10 : 18);
        const x = sx * (CURB + 3.2 + a * 10 + w / 2);
        const z = sz * (CURB + 3.2 + b * 10 + d / 2);
        const tex = windowTexture(Math.floor(rnd() * 1e5));
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(Math.max(1, Math.round(w / 6)), Math.max(1, Math.round(h / 8)));
        const mat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.4, roughness: 0.8 });
        const roof = new THREE.MeshStandardMaterial({ color: 0x23272d, roughness: 0.9 });
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [mat, mat, roof, roof, mat, mat]);
        m.position.set(x, h / 2 + 0.25, z);
        m.castShadow = true; m.receiveShadow = true;
        buildings.add(m);
        // 臨街招牌
        if ((a === 0 || b === 0) && rnd() > 0.25) {
          const [txt, bg, fg] = signs[si++ % signs.length];
          const sm = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 5.2), new THREE.MeshBasicMaterial({ map: signTexture(txt, bg, fg), side: THREE.DoubleSide }));
          const faceX = a === 0;
          sm.position.set(faceX ? x - sx * (w / 2 + 0.9) : x + sx * (w / 2 - 1.2), Math.min(h - 1, 5 + rnd() * 3), faceX ? z + sz * (d / 2 - 1.2) : z - sz * (d / 2 + 0.9));
          sm.rotation.y = faceX ? 0 : Math.PI / 2;
          buildings.add(sm);
        }
      }
    }
  });
  scene.add(buildings);

  /* ---------- 路燈 ---------- */
  const lampPos = [[CURB + 1.2, CURB + 1.2], [-CURB - 1.2, -CURB - 1.2], [CURB + 1.2, -CURB - 22], [-CURB - 1.2, CURB + 22]];
  lampPos.forEach(([x, z], i) => {
    const g = new THREE.Group();
    g.add(box(0.18, 7, 0.18, M.pole, 0, 3.5, 0));
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 8), new THREE.MeshBasicMaterial({ color: 0xffe2b0 }));
    bulb.position.y = 7.1;
    g.add(bulb);
    if (i < 3) {
      const pl = new THREE.PointLight(0xffc27a, 60, 26, 1.6);
      pl.position.y = 6.8;
      g.add(pl);
    }
    g.position.set(x, 0.25, z);
    scene.add(g);
  });

  /* ---------- 車輛 ---------- */
  const carColors = [0xf4f2ec, 0x3a4049, 0x8a95a5, 0x0f1114, 0x24794a];
  function makeCar(color) {
    const g = new THREE.Group();
    const body = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.5 });
    const b = box(2, 0.8, 4.4, body, 0, 0.75, 0); b.castShadow = true; g.add(b);
    const cab = box(1.8, 0.7, 2.3, M.glass, 0, 1.5, -0.2); cab.castShadow = true; g.add(cab);
    g.add(box(1.82, 0.08, 2.1, body, 0, 1.88, -0.2));
    [[-1, 1.4], [1, 1.4], [-1, -1.4], [1, -1.4]].forEach(([x, z]) => {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.3, 14), M.tire);
      w.rotation.z = Math.PI / 2; w.position.set(x * 0.95, 0.38, z); g.add(w);
    });
    g.add(box(0.45, 0.18, 0.05, M.head, -0.6, 0.85, 2.21), box(0.45, 0.18, 0.05, M.head, 0.6, 0.85, 2.21));
    g.add(box(0.45, 0.16, 0.05, M.tail, -0.6, 0.85, -2.21), box(0.45, 0.16, 0.05, M.tail, 0.6, 0.85, -2.21));
    return g;
  }
  function makeScooter(color) {
    const g = new THREE.Group();
    const body = new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.3 });
    const b = box(0.5, 0.45, 1.5, body, 0, 0.55, 0); b.castShadow = true; g.add(b);
    g.add(box(0.42, 0.14, 0.7, M.tire, 0, 0.84, -0.2));
    g.add(box(0.12, 0.9, 0.12, M.pole, 0, 0.95, 0.7));
    g.add(box(0.7, 0.08, 0.08, M.pole, 0, 1.4, 0.7));
    g.add(box(0.2, 0.14, 0.06, M.head, 0, 1.15, 0.78));
    [0.62, -0.62].forEach((z) => {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.16, 12), M.tire);
      w.rotation.z = Math.PI / 2; w.position.set(0, 0.28, z); g.add(w);
    });
    return g;
  }

  // 行駛中的車流（東西向）
  const traffic = [];
  for (let i = 0; i < 6; i++) {
    const car = makeCar(carColors[i % carColors.length]);
    const dir = i % 2 ? 1 : -1;
    car.rotation.y = dir * Math.PI / 2;
    car.userData = { dir, x: -EXT + i * 32, speed: 9 + (i % 3) * 2, lane: dir * -3.5 };
    car.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    traffic.push(car); scene.add(car);
  }
  // 南北向機車
  for (let i = 0; i < 3; i++) {
    const s = makeScooter([0xd7263d, 0xf4f2ec, 0x24794a][i]);
    const dir = i % 2 ? 1 : -1;
    s.rotation.y = dir > 0 ? 0 : Math.PI;
    s.userData = { dir, z: -EXT + i * 50, speed: 7, lane: dir * 3.6 };
    traffic.push(s); scene.add(s);
  }

  /* ---------- 違停車輛（可拖吊） ---------- */
  const offenders = [];
  const ringGeo = new THREE.RingGeometry(2.6, 3, 48);
  function addOffender(obj, pos, rotY, info) {
    obj.position.copy(pos);
    obj.rotation.y = rotY;
    obj.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.userData.offender = obj; } });
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: C.red, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(pos.x, 0.08, pos.z);
    scene.add(ring);
    const beacon = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.9, 4), new THREE.MeshBasicMaterial({ color: C.red }));
    beacon.rotation.x = Math.PI;
    beacon.position.set(0, obj.userData.isCar ? 3.4 : 2.6, 0);
    obj.add(beacon);
    obj.userData = { ...obj.userData, ...info, ring, beacon, home: pos.clone(), homeRot: rotY, towed: false };
    scene.add(obj);
    offenders.push(obj);
    if (labels) {
      const el = document.createElement('div');
      el.className = 'scene-label';
      el.innerHTML = `<span class="mono">${info.code}</span><b>${info.label}</b>`;
      labels.appendChild(el);
      obj.userData.labelEl = el;
    }
  }
  const car1 = makeCar(0xf4f2ec); car1.userData.isCar = true;
  addOffender(car1, new THREE.Vector3(-3.4, 0, -CW), 0, { code: 'HS-01', label: '汽車停在斑馬線' });
  const sc1 = makeScooter(0xd7263d);
  addOffender(sc1, new THREE.Vector3(3.2, 0, CW), Math.PI / 2.3, { code: 'HS-02', label: '機車擋住行人穿越道' });
  const car2 = makeCar(0x3a4049); car2.userData.isCar = true;
  addOffender(car2, new THREE.Vector3(CURB + 9, 0, -ROAD + 1.3), Math.PI / 2, { code: 'HS-06', label: '紅線並排停車' });

  /* ---------- 行人 ---------- */
  const pedMat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, emissive: c, emissiveIntensity: 0.25 });
  function makePed(color) {
    const g = new THREE.Group();
    const mat = pedMat(color);
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.9, 4, 10), mat);
    body.position.y = 0.85; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), mat);
    head.position.y = 1.65; head.castShadow = true;
    g.add(body, head);
    g.userData.mat = mat;
    return g;
  }
  // 過馬路的行人：北側、南側斑馬線
  const crossers = [];
  const crossings = [
    { z: -CW, blocker: car1, side: -1 },
    { z: CW, blocker: sc1, side: 1 },
  ];
  crossings.forEach((cr, ci) => {
    for (let i = 0; i < 4; i++) {
      const p = makePed(C.white);
      p.userData = { ...p.userData, cr, t: i / 4 + ci * 0.13, speed: 0.055 + (i % 2) * 0.012, dir: i % 2 ? 1 : -1 };
      crossers.push(p); scene.add(p);
    }
  });
  function crossPath(cr) {
    const blocked = !cr.blocker.userData.towed;
    const x0 = -ROAD - 2; const x1 = ROAD + 2;
    if (!blocked) return new THREE.CatmullRomCurve3([new THREE.Vector3(x0, 0.25, cr.z), new THREE.Vector3(x1, 0.25, cr.z)]);
    const bx = cr.blocker.userData.home.x;
    const off = cr.z + cr.side * 4.2; // 被迫繞進車道
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(x0, 0.25, cr.z), new THREE.Vector3(bx - 2.6, 0.25, cr.z),
      new THREE.Vector3(bx - 1, 0.25, off), new THREE.Vector3(bx + 1.2, 0.25, off),
      new THREE.Vector3(bx + 2.8, 0.25, cr.z), new THREE.Vector3(x1, 0.25, cr.z),
    ]);
  }
  // 人行道上散步的行人
  const walkers = [];
  for (let i = 0; i < 14; i++) {
    const p = makePed([0xf4f2ec, 0x9aa3ad, 0xd7263d, 0x5fd08e][i % 4]);
    const sx = i % 2 ? 1 : -1; const sz = i % 4 < 2 ? 1 : -1;
    const alongX = i % 3 === 0;
    p.userData = { ...p.userData, sx, sz, alongX, t: Math.random(), speed: 0.012 + Math.random() * 0.01, fixed: CURB + 1.2 + Math.random() * 1.4 };
    walkers.push(p); scene.add(p);
  }

  /* ---------- 後製（Bloom） ---------- */
  let composer = null;
  if (!isTouch) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.6, 0.82));
    composer.addPass(new OutputPass());
  }

  /* ---------- 互動：hover / 點擊拖吊 ---------- */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let hovered = null;
  let down = null;
  const pickables = () => offenders.filter((o) => !o.userData.towed);
  function pick(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables(), true)[0];
    return hit ? hit.object.userData.offender : null;
  }
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const o = pick(e);
    if (o !== hovered) {
      hovered = o;
      onHover?.(o ? o.userData : null);
      offenders.forEach((of) => of.userData.labelEl?.classList.toggle('is-hover', of === o));
    }
  });
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
    const o = pick(e);
    if (o) tow(o);
  });

  function tow(o) {
    if (o.userData.towed) return;
    o.userData.towed = true;
    hovered = null; onHover?.(null);
    const { ring, labelEl } = o.userData;
    labelEl?.classList.add('is-towed');
    const tl = gsap.timeline();
    tl.to(o.position, { y: 2.2, duration: 0.5, ease: 'back.out(2)' })
      .to(o.rotation, { z: 0.25, duration: 0.5, ease: 'sine.inOut' }, '<')
      .to(o.position, { y: 40, x: o.position.x * 2.2, z: o.position.z * 2.2, duration: 1.3, ease: 'expo.in' })
      .to(o.rotation, { y: o.rotation.y + Math.PI * 2, duration: 1.3, ease: 'expo.in' }, '<')
      .to(ring.material, { opacity: 0, duration: 0.6 }, 0)
      .to(ring.scale, { x: 2.4, y: 2.4, duration: 0.8, ease: 'expo.out' }, 0)
      .add(() => { o.visible = false; });
    const count = offenders.filter((x) => x.userData.towed).length;
    onTow?.(count, offenders.length, o.userData);
    if (count === offenders.length) setTimeout(() => onCleared?.(), 1200);
  }
  function reset() {
    offenders.forEach((o) => {
      const u = o.userData;
      gsap.killTweensOf([o.position, o.rotation, u.ring.material, u.ring.scale]);
      u.towed = false; o.visible = true;
      o.position.copy(u.home); o.rotation.set(0, u.homeRot, 0);
      u.ring.material.opacity = 0.9; u.ring.scale.set(1, 1, 1);
      u.labelEl?.classList.remove('is-towed');
      gsap.from(o.position, { y: 30, duration: 1.1, ease: 'bounce.out', delay: Math.random() * 0.3 });
    });
  }

  /* ---------- 尺寸 ---------- */
  function resize() {
    const w = canvas.clientWidth; const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    composer?.setSize(w, h);
    camera.aspect = w / h;
    // 手機直式畫面拉遠一點
    camera.fov = w / h < 0.8 ? 46 : 30;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  /* ---------- 迴圈 ---------- */
  const clock = { last: performance.now(), elapsedTime: 0, getDelta() { const n = performance.now(); const d = (n - this.last) / 1000; this.last = n; this.elapsedTime += d; return d; }, stop() {}, start() { this.last = performance.now(); } };
  const v = new THREE.Vector3();
  let running = true;
  let progress = 0; // 由外部捲動控制
  const baseTarget = new THREE.Vector3();

  function update(dt, t) {
    // 車流
    traffic.forEach((c) => {
      const u = c.userData;
      if (u.x !== undefined) {
        u.x += u.dir * u.speed * dt;
        if (u.x > EXT) u.x = -EXT; if (u.x < -EXT) u.x = EXT;
        c.position.set(u.x, 0, u.lane);
      } else {
        u.z += u.dir * u.speed * dt;
        if (u.z > EXT) u.z = -EXT; if (u.z < -EXT) u.z = EXT;
        c.position.set(u.lane, 0, u.z);
      }
    });
    // 違停提示脈動
    offenders.forEach((o, i) => {
      const u = o.userData;
      if (u.towed) return;
      const s = 1 + Math.sin(t * 4 + i) * 0.08;
      u.ring.scale.set(s, s, s);
      u.beacon.position.y = (u.isCar ? 3.4 : 2.6) + Math.sin(t * 3 + i) * 0.2;
      u.beacon.rotation.y = t * 2;
    });
    // 過馬路行人
    crossers.forEach((p) => {
      const u = p.userData;
      u.t += u.speed * dt;
      if (u.t >= 1) { u.t = 0; u.dir *= -1; u.curve = null; }
      if (!u.curve) { u.curve = crossPath(u.cr); u.detour = !u.cr.blocker.userData.towed; }
      const tt = u.dir > 0 ? u.t : 1 - u.t;
      u.curve.getPointAt(tt, v);
      const lane = (crossers.indexOf(p) % 2 - 0.5) * 0.8;
      p.position.set(v.x, v.y, v.z + lane);
      p.position.y = 0.25 * (Math.abs(v.x) > ROAD ? 1 : 0) + Math.abs(Math.sin(t * 9 + u.t * 40)) * 0.06;
      const inRoad = Math.abs(v.z - u.cr.z) > 1.8;
      const col = inRoad ? C.red : u.detour ? C.white : 0x5fd08e;
      u.mat.color.setHex(col); u.mat.emissive.setHex(col);
      u.mat.emissiveIntensity = inRoad ? 0.9 : 0.25;
    });
    // 人行道行人
    walkers.forEach((p) => {
      const u = p.userData;
      u.t = (u.t + u.speed * dt) % 1;
      const d = CURB + 1 + u.t * 40;
      if (u.alongX) p.position.set(u.sx * d, 0.25, u.sz * u.fixed);
      else p.position.set(u.sx * u.fixed, 0.25, u.sz * d);
      p.position.y = 0.25 + Math.abs(Math.sin(t * 8 + u.t * 50)) * 0.05;
    });
    // 標籤位置
    if (labels) {
      const w = canvas.clientWidth; const h = canvas.clientHeight;
      offenders.forEach((o) => {
        const el = o.userData.labelEl;
        if (!el) return;
        v.set(o.position.x, o.position.y + (o.userData.isCar ? 4.4 : 3.6), o.position.z).project(camera);
        const hidden = v.z > 1 || o.userData.towed && o.position.y > 20;
        el.style.transform = `translate3d(${(v.x * 0.5 + 0.5) * w}px, ${(-v.y * 0.5 + 0.5) * h}px, 0)`;
        el.style.opacity = hidden ? 0 : '';
      });
    }
  }

  function loop() {
    if (!running) return;
    requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    update(dt, t);
    controls.target.lerp(baseTarget.set(0, -progress * 10, 0), 0.1);
    controls.update();
    composer ? composer.render() : renderer.render(scene, camera);
  }
  loop();

  return {
    controls,
    reset,
    enableControls(on) { controls.enabled = on; },
    setProgress(p) { progress = p; },
    pause() { running = false; clock.stop(); },
    resume() { if (!running) { running = true; clock.start(); loop(); } },
    get towed() { return offenders.filter((o) => o.userData.towed).length; },
    total: offenders.length,
  };
}
