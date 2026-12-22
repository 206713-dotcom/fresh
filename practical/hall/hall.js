/* Fresh Practical: the school hallway. Three doors lead to the Chemistry, Physics and Biology labs.
   The room is built with the shared engine (../lab3d/engine.js); walking, doors and labels are at the bottom. */
(function () {
  'use strict';
  const T = window.THREE, D = document, $ = s => D.querySelector(s), W = window.WORLD; if (!W || W.noGL) return;
  W.begin({ x0: -17, x1: 17, z0: -84, z1: 84, H: 32 });
  const { ROOM, V, C, P, room, solids, lin, me, camera, clamp } = W, { plane, basic, std, tex, speckle, rnd, FONT, ao, strip, pendant, floorOf, wall, ceiling, skirting, skyTex, door, additive, fadeT, poolT } = W.kit;
  const X0 = ROOM.x0, X1 = ROOM.x1;

  /* ---------------- shell ---------------- */
  const ft = tex(512, 512, (g, a, b) => { g.fillStyle = '#b3b7a6'; g.fillRect(0, 0, a, b); speckle(g, a, b, 5200, ['rgba(110,118,102,.35)', 'rgba(255,255,255,.5)', 'rgba(150,160,140,.35)', 'rgba(70,80,70,.25)'], 2); g.strokeStyle = 'rgba(70,78,68,.35)'; g.lineWidth = 2; g.strokeRect(0, 0, a, b); }, { repeat: [34 / 12, 168 / 12] });
  ft.anisotropy = 8; floorOf(ft, { rough: 0.18, shine: 0.16, edge: 0.5 });
  wall('x0', '#f1eee2'); wall('x1', '#f1eee2'); wall('z1', '#6f9377');
  const spots = []; for (let z = -72; z <= 72; z += 16) spots.push([0, z]); ceiling(spots, 14, 3);
  skirting(0x5f7a69);
  // a green band with a lime line along both walls, and a runner of darker tiles down the middle
  [[X0 + 0.06, 1], [X1 - 0.06, -1]].forEach(([x]) => P.box(0.12, 6.4, 168, x, 4.3, 0, 0x3f7058, 'satin').box(0.16, 0.35, 168, x, 7.7, 0, 0xc9e265, 'satin'));
  const run = plane(7, 168, std({ color: lin(0x47705a), roughness: 0.35, transparent: true, opacity: 0.8, depthWrite: false, envMapIntensity: 0.5 }), 0, 0.015, 0, 0, -Math.PI / 2); run.receiveShadow = true; run.userData.floor = true; run.renderOrder = 1;
  [-3.6, 3.6].forEach(x => { const l = plane(0.3, 168, basic({ color: 0xc9e265, transparent: true, opacity: 0.85, depthWrite: false }), x, 0.02, 0, 0, -Math.PI / 2); l.renderOrder = 1; });

  /* ---------------- the far end: a tall window over the garden ---------------- */
  (function end() {
    const z = ROOM.z0, w = 34; plane(170, 80, basic({ map: skyTex() }), 0, 24, z - 40, 0).userData.mir = V(0, 0, -3);
    P.box(w, 3.4, 1, 0, 1.7, z - 0.4, 0xf1eee2).box(w, 3, 1, 0, 30.5, z - 0.4, 0xf1eee2);
    for (let i = 0; i <= 6; i++) P.box(i % 6 ? 0.35 : 1.4, 26, 0.7, -w / 2 + i * w / 6, 16, z - 0.3, 0xf6f7f5, 'satin'); [11, 20].forEach(y => P.box(w, 0.35, 0.7, 0, y, z - 0.3, 0xf6f7f5, 'satin')); P.box(w, 0.5, 2, 0, 3.6, z + 0.6, C.oak, 'satin');
    // light coming in over the floor
    const g = plane(30, 46, additive({ map: fadeT, color: 0xffe2ad, opacity: 0.4 }), 0, 0.03, z + 23, 0, -Math.PI / 2); g.rotation.z = Math.PI; g.renderOrder = 2;
    [[-13, 1.5], [13, 1.35]].forEach(([x, s]) => plant(x, z + 4, s));
  })();
  function plant(x, z, s) {
    P.cyl(1.7 * s, 1.3 * s, 2.7 * s, x, 1.35 * s, z, 0xe8e4d6, 'satin', { n: 22 }).cyl(1.5 * s, 1.5 * s, 0.1, x, 2.72 * s, z, 0x4a3524);
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.4 + (i % 5) * 0.42, h = 4 + (i % 7) * 0.95; P.add(new T.SphereGeometry(1, 8, 6), W.mat4(x + Math.cos(a) * r * s, h * s, z + Math.sin(a) * r * s, Math.sin(a) * 0.7, a, Math.cos(a) * 0.7, 0.42 * s, 1.5 * s, 0.8 * s), [0x3d8246, 0x2f6b3b, 0x5ea34f, 0x7cb85a][i % 4]); }
    ao(x, z, 3 * s, 3 * s); solids.push([x - 1.6 * s, x + 1.6 * s, z - 1.6 * s, z + 1.6 * s]);
  }

  /* ---------------- three labs ---------------- */
  // each entrance: a coloured bay with a door, a big sign, a glowing picture window into the lab and its symbol in lights
  const LABS = [
    { id: 'chemistry', n: 'Chemistry', s: 'Mix, heat and test anything', side: -1, z: 34, c: 0x23523f, h: '#23523f', lit: '#c9e265', to: '../chemistry/', name: 'the Chemistry lab' },
    { id: 'physics', n: 'Physics', s: 'Measure, plot and work it out', side: 1, z: 2, c: 0x1f4a6b, h: '#1f4a6b', lit: '#8fd3f4', to: '../physics/', name: 'the Physics lab' },
    { id: 'biology', n: 'Biology', s: 'Food tests, cells and enzymes', side: -1, z: -34, c: 0x7a4a22, h: '#7a4a22', lit: '#ffc46b', to: '../biology/', name: 'the Biology lab' },
  ];
  function symbol(g, id, x, y, s, col) {      // drawn as a neon line
    g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = col; g.lineWidth = 7; g.lineCap = g.lineJoin = 'round'; g.shadowColor = col; g.shadowBlur = 26; g.beginPath();
    if (id === 'chemistry') { g.moveTo(-18, -70); g.lineTo(18, -70); g.moveTo(-12, -70); g.lineTo(-12, -22); g.lineTo(-52, 52); g.quadraticCurveTo(-58, 70, -38, 70); g.lineTo(38, 70); g.quadraticCurveTo(58, 70, 52, 52); g.lineTo(12, -22); g.lineTo(12, -70); g.moveTo(-32, 22); g.lineTo(32, 22); g.moveTo(8, 44); g.arc(1, 44, 7, 0, 7); g.moveTo(-14, 50); g.arc(-19, 50, 5, 0, 7); }
    if (id === 'physics') { [0, 1, 2].forEach(i => { const a = i * Math.PI / 3; g.moveTo(Math.cos(a) * 70, Math.sin(a) * 70); g.ellipse(0, 0, 70, 26, a, 0, 7); }); g.moveTo(9, 0); g.arc(0, 0, 9, 0, 7); }
    if (id === 'biology') { for (let k = 0; k < 2; k++) for (let i = 0; i <= 40; i++) { const y1 = -74 + i * 3.7, x1 = Math.sin(i / 40 * Math.PI * 2.4 + k * Math.PI) * 32; if (i) g.lineTo(x1, y1); else g.moveTo(x1, y1); } for (let i = 2; i < 40; i += 4.2) { const y1 = -74 + i * 3.7, x1 = Math.sin(i / 40 * Math.PI * 2.4) * 32; g.moveTo(-x1, y1); g.lineTo(x1, y1); } }
    g.stroke(); g.shadowBlur = 0; g.lineWidth = 2.4; g.strokeStyle = 'rgba(255,255,255,.85)'; g.stroke(); g.restore();
  }
  // a look into the lab through its window: a warm room with shelves of its things
  function view(g, a, b, L) {
    const r = g.createLinearGradient(0, 0, 0, b); r.addColorStop(0, '#fdf4dc'); r.addColorStop(1, '#d8d3bd'); g.fillStyle = r; g.fillRect(0, 0, a, b); g.fillStyle = L.h; g.globalAlpha = 0.28; g.fillRect(0, 0, a, b); g.globalAlpha = 1;
    const cols = ['#2f86e0', '#3aa845', '#e8a21a', '#b03aa8', '#e2502e', '#58c7b4', '#f2d13c'];
    [0.3, 0.52].forEach((h, k) => { g.fillStyle = 'rgba(255,240,200,.55)'; g.fillRect(a * 0.05, b * (h - 0.2), a * 0.9, b * 0.2); g.fillStyle = '#b28e5f'; g.fillRect(a * 0.05, b * h, a * 0.9, 9); for (let i = 0; i < 11; i++) { const x = a * 0.08 + i * a * 0.08, c = cols[(i * 3 + k * 2) % 7]; if (L.id === 'chemistry') { g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(x, b * h - 52, 26, 52); g.fillStyle = c; g.fillRect(x + 2, b * h - 34, 22, 32); g.fillStyle = '#24302b'; g.fillRect(x + 6, b * h - 62, 14, 12); } else if (L.id === 'physics') { g.fillStyle = ['#46505a', '#d8b13a', '#4b7ea8', '#c9cfd3'][(i + k) % 4]; if (i % 3 === 0) { g.beginPath(); g.arc(x + 14, b * h - 22, 20, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 14, b * h - 22, 14, 0, 7); g.fill(); } else g.fillRect(x, b * h - 30 - (i % 4) * 9, 32, 30 + (i % 4) * 9); } else { if (i % 2) { g.fillStyle = '#b8683f'; g.fillRect(x, b * h - 20, 24, 20); g.fillStyle = ['#4b8a4e', '#67a35c'][i % 2]; for (let q = 0; q < 5; q++) { g.beginPath(); g.ellipse(x + 12 + (q - 2) * 7, b * h - 34 - (q % 2) * 12, 6, 15, (q - 2) * 0.4, 0, 7); g.fill(); } } else { g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(x, b * h - 46, 28, 46); g.fillStyle = '#d9a54a'; g.fillRect(x + 2, b * h - 30, 24, 28); } } } });
    g.fillStyle = L.h; g.fillRect(0, b * 0.76, a, b * 0.24); g.fillStyle = '#4b5458'; g.fillRect(0, b * 0.72, a, b * 0.05);
    g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(a * 0.1, 0); g.lineTo(a * 0.3, 0); g.lineTo(a * 0.1, b); g.lineTo(-a * 0.1, b); g.fill(); g.beginPath(); g.moveTo(a * 0.36, 0); g.lineTo(a * 0.42, 0); g.lineTo(a * 0.22, b); g.lineTo(a * 0.16, b); g.fill();
  }
  LABS.forEach(L => {
    const s = L.side, x = s < 0 ? X0 : X1, ry = -s * Math.PI / 2, n = V(-s, 0, 0), at = u => L.z + u * s;      // u: along the wall, to your right as you face it
    const wide = 30; P.box(0.3, 31, wide, x + n.x * 0.15, 15.5, L.z, L.c, 'satin').box(0.5, 0.4, wide, x + n.x * 0.3, 31.2, L.z, L.c, 'satin'); [-wide / 2, wide / 2].forEach(u => P.box(0.9, 31, 0.7, x + n.x * 0.4, 15.5, L.z + u, C.oak, 'satin'));
    door(x + n.x * 0.4, at(-7.5), ry, { c: L.c, frame: 0xe9dfc8, glow: L.lit, to: L.to, name: L.name });
    // window into the lab
    P.box(0.6, 12.6, 14, x + n.x * 0.35, 14.6, at(6.4), 0xe9dfc8, 'satin'); const v = plane(13, 11.6, basic({ map: tex(640, 570, (g, a, b) => view(g, a, b, L)) }), x + n.x * 0.72, 14.6, at(6.4), ry); v.userData.mir = true; P.box(0.4, 11.6, 0.3, x + n.x * 0.8, 14.6, at(6.4), 0xe9dfc8, 'satin');
    // name in lights
    const sg = plane(28, 7, basic({ map: tex(1024, 256, (g, a, b) => { g.fillStyle = L.h; g.fillRect(0, 0, a, b); symbol(g, L.id, 122, 128, 1.05, L.lit); g.font = `800 118px ${FONT}`; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.shadowColor = L.lit; g.shadowBlur = 24; g.fillText(L.n, 228, 104); g.shadowBlur = 0; g.font = `600 40px ${FONT}`; g.fillStyle = L.lit; g.fillText(L.s, 232, 196); }) }), x + n.x * 0.5, 26.9, L.z, ry); sg.userData.mir = true;
    // a hanging sign you can read from the far end of the hall
    [1, -1].forEach(f => { const q = plane(9, 3.2, basic({ map: tex(512, 182, (g, a, b) => { g.fillStyle = L.h; g.fillRect(0, 0, a, b); g.fillStyle = L.lit; g.fillRect(0, b - 12, a, 12); g.font = `800 82px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(L.n, a / 2, b / 2 - 4); }) }), x + n.x * 6, 25.4, at(-14.5) + f * 0.12, f > 0 ? 0 : Math.PI); q.userData.mir = true; }); P.box(9.2, 3.4, 0.2, x + n.x * 6, 25.4, at(-14.5), L.c, 'satin'); [-3, 3].forEach(u => P.cyl(0.05, 0.05, 5, x + n.x * 6 + u, 29.5, at(-14.5), C.steel, 'metal', { n: 6 }));
    // light on the floor in front of the door
    const pool = plane(17, 20, additive({ map: poolT, color: lin(parseInt(L.lit.slice(1), 16)).convertLinearToSRGB(), opacity: 0.34 }), x + n.x * 6, 0.035, at(-7.5), 0, -Math.PI / 2); pool.renderOrder = 2;
    P.box(4.4, 0.12, 8.4, x + n.x * 3.2, 0.07, at(-7.5), 0x2d3336);      // doormat
  });

  /* ---------------- lockers, boards, benches ---------------- */
  function lockers(side, z0, n) {
    const x = side < 0 ? X0 : X1, k = -side, w = 3.1, cols = [0x2f6b52, 0x3f8566, 0xc9d98a, 0x2f6b52, 0x5a9a78];
    for (let i = 0; i < n; i++) { const z = z0 + (i + 0.5) * w; P.box(3, 18.6, w - 0.08, x + k * 1.5, 9.9, z, cols[i % 5], 'satin'); [14.6, 5.4].forEach(y => { P.box(0.12, 8.7, w - 0.4, x + k * 3.05, y, z, cols[i % 5], 'satin').box(0.16, 1, 0.22, x + k * 3.14, y - 0.4, z + 1, C.steel, 'metal').box(0.06, 0.8, 1.3, x + k * 3.13, y + 2.6, z, 0xf6f5ee); for (let q = 0; q < 3; q++) P.box(0.05, 0.12, 1.5, x + k * 3.13, y + 3.6 - q * 0.3, z, 0x1d3027); }); }
    P.box(3.2, 0.5, n * w + 0.2, x + k * 1.6, 19.4, z0 + n * w / 2, C.oak, 'satin').box(2.8, 0.7, n * w, x + k * 1.4, 0.35, z0 + n * w / 2, 0x26332c); solids.push([Math.min(x, x + k * 3.2), Math.max(x, x + k * 3.2), z0, z0 + n * w]); ao(x + k * 1.6, z0 + n * w / 2, 3, n * w); strip(x + k * 1.6, 19.78, z0 + n * w / 2, n * w, side < 0 ? Math.PI / 2 : -Math.PI / 2, 0.01);
  }
  lockers(1, 20, 14); lockers(-1, -16, 10); lockers(1, -60, 9);
  function bench(side, z, len) { const x = (side < 0 ? X0 : X1) - side * 2.2; P.box(2.8, 0.45, len, x, 4.6, z, C.oak, 'satin'); [-0.4, 0.4].forEach(k => P.box(2.2, 4.4, 0.4, x, 2.2, z + k * len, 0x26332c, 'metal')); solids.push([x - 1.4, x + 1.4, z - len / 2, z + len / 2]); ao(x, z, 2.6, len); }
  bench(-1, 60, 12); bench(1, -24, 9); bench(-1, -64, 12); plant(X0 + 3, 70, 1.15); plant(X1 - 3, 72, 1.2); plant(X0 + 3, -54, 1);
  const board = (side, z, w, h, y, paint) => { const x = side < 0 ? X0 : X1, k = -side; P.box(0.4, h + 0.8, w + 0.8, x + k * 0.2, y, z, C.oak, 'satin'); plane(w, h, basic({ map: tex(1024, Math.round(1024 * h / w), paint) }), x + k * 0.43, y, z, k * Math.PI / 2); };
  const head = (g, a, t, s, bg) => { g.fillStyle = bg; g.fillRect(0, 0, a, 120); g.fillStyle = '#fff'; g.font = `800 62px ${FONT}`; g.textBaseline = 'middle'; g.fillText(t, 44, 62); if (s) { g.font = `600 32px ${FONT}`; g.textAlign = 'right'; g.fillText(s, a - 44, 64); g.textAlign = 'left'; } };
  // colours a student can revise from as they walk past
  board(-1, 60, 17, 11, 16, (g, a, b) => {
    g.fillStyle = '#fbfaf2'; g.fillRect(0, 0, a, b); head(g, a, 'Precipitates', 'with aqueous sodium hydroxide', '#23523f');
    [['Cu²⁺', 'light blue', '#79b8ef'], ['Fe²⁺', 'green', '#6f8f4c'], ['Fe³⁺', 'red-brown', '#9a451c'], ['Zn²⁺', 'white', '#f7f7f3'], ['Cr³⁺', 'green', '#69905a'], ['Ca²⁺', 'white', '#f7f7f3']].forEach(([s, w, c], i) => { const x = 60 + (i % 6) * 156, y = 180; g.fillStyle = 'rgba(190,215,220,.5)'; g.beginPath(); g.roundRect(x, y, 92, 330, [6, 6, 46, 46]); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(x + 8, y + 150, 76, 172, [4, 4, 38, 38]); g.fill(); g.strokeStyle = '#8fa9ab'; g.lineWidth = 4; g.beginPath(); g.roundRect(x, y, 92, 330, [6, 6, 46, 46]); g.stroke(); g.fillStyle = '#172b23'; g.textAlign = 'center'; g.font = `800 40px ${FONT}`; g.fillText(s, x + 46, y + 374); g.font = `600 27px ${FONT}`; g.fillText(w, x + 46, y + 414); g.textAlign = 'left'; });
  });
  board(1, -24, 13, 10.5, 16.5, (g, a, b) => {
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, a, b); head(g, a, 'An animal cell', '', '#7a4a22'); g.fillStyle = '#f6c9b4'; g.strokeStyle = '#c9785a'; g.lineWidth = 9; g.beginPath(); g.ellipse(430, 475, 330, 275, 0.1, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#b06a9a'; g.beginPath(); g.arc(400, 450, 96, 0, 7); g.fill(); g.fillStyle = '#7d3f70'; g.beginPath(); g.arc(420, 470, 30, 0, 7); g.fill(); [[220, 400, 0.4], [600, 400, -0.5], [590, 600, 0.7], [280, 620, -0.3]].forEach(([x, y, r]) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#e2824a'; g.beginPath(); g.ellipse(0, 0, 56, 25, 0, 0, 7); g.fill(); g.strokeStyle = '#a34f22'; g.lineWidth = 5; g.beginPath(); for (let i = -4; i <= 4; i++) g.lineTo(i * 10, i % 2 ? 13 : -13); g.stroke(); g.restore(); });
    [['nucleus', 480, 420, 250], ['cytoplasm', 560, 520, 400], ['mitochondrion', 640, 610, 560], ['cell membrane', 735, 560, 700]].forEach(([t, x, y, ty]) => { g.strokeStyle = '#3a2a20'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(772, ty); g.stroke(); g.fillStyle = '#2c211a'; g.font = `700 31px ${FONT}`; g.fillText(t, 780, ty); });
  });
  board(1, 74.5, 9, 9, 16, (g, a, b) => { g.fillStyle = '#203e32'; g.fillRect(0, 0, a, b); g.textAlign = 'center'; g.fillStyle = '#e4eeb2'; g.font = `800 120px ${FONT}`; g.fillText('Which lab', a / 2, 340); g.fillText('today?', a / 2, 480); g.fillStyle = '#fff'; g.font = `600 50px ${FONT}`; g.fillText('Pick a door', a / 2, 650); });
  // the wall behind you: back to Fresh
  door(0, ROOM.z1 - 0.1, Math.PI, { c: 0x203e32, to: '../../', name: 'the Fresh homepage', glow: 0xe4eeb2 }); W.sign('Back to Fresh', 0, 25.6, ROOM.z1 - 0.2, Math.PI, 14, { h: 2.8 });
  P.box(2.4, 1.2, 0.6, 9.4, 27, ROOM.z1 - 0.4, 0xffffff, 'satin'); plane(5, 2, basic({ map: tex(256, 102, (g, a, b) => { g.fillStyle = '#1f8a4c'; g.fillRect(0, 0, a, b); g.fillStyle = '#fff'; g.font = `800 58px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXIT', a / 2, b / 2 + 4); }) }), 9.4, 22, ROOM.z1 - 0.2, Math.PI);

  /* ---------------- where you start ---------------- */
  const from = location.hash.slice(1), L0 = LABS.find(l => l.id === from);
  const pose = L0 ? { x: L0.side * 7, z: L0.z - 7.5 * L0.side, yaw: L0.side * Math.PI / 2, pitch: -0.02 } : { x: 0, z: 76, yaw: 0, pitch: 0.02 };
  W.go(pose);

  /* ---------------- doors you can open ---------------- */
  const canvas = $('#scene'), stage = $('#stage'), tag = $('#tag'), ro = new T.Vector3(), rd = new T.Vector3(), pv = new T.Vector3(); let mx = 0, my = 0, locked = false, mouseIn = false, dragging = false, down = null, going = null;
  const halo = plane(11.4, 23.6, additive({ color: 0xe9f5a0, opacity: 0.16 }), 0, 11.8, 0, 0); halo.visible = false; halo.matrixAutoUpdate = true;
  function hit(x, y) {
    ro.copy(camera.position); rd.set(x, y, 0.5).unproject(camera).sub(ro).normalize(); let best = null, bt = 1e9;
    for (const d of W.doors) { const den = rd.dot(d.n); if (den > -1e-3) continue; const t = pv.set(d.x, 0, d.z).sub(ro).dot(d.n) / den; if (t < 0 || t > bt) continue; const h = ro.clone().addScaledVector(rd, t), u = d.n.x ? h.z - d.z : h.x - d.x; if (Math.abs(u) < (d.to[3] === '.' ? 6 : 6.5) && h.y > -0.5 && h.y < 24) { bt = t; best = { d }; } }
    // the window, sign and symbol belong to the lab as well
    if (!best) for (const l of LABS) { const X = l.side < 0 ? X0 + 0.8 : X1 - 0.8, t = (X - ro.x) / rd.x; if (t < 0) continue; const h = ro.clone().addScaledVector(rd, t); if (Math.abs(h.z - l.z) < 15 && h.y > 7 && h.y < 31) best = { d: W.doors.find(q => q.to === l.to) }; }
    if (best) return best; if (rd.y < 0) { const t = -ro.y / rd.y, p = ro.clone().addScaledVector(rd, t); if (W.free(p.x, p.z)) return { p }; } return null;
  }
  const dist = d => Math.hypot(d.x - me.x, d.z - me.z), cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
  function enter(d) { going = null; if (dist(d) < 12) { W.walkTo(d.x + d.n.x * 3, d.z + d.n.z * 3, 0.5, d.p); return W.leave(d.to); } W.walkTo(d.x + d.n.x * 8, d.z + d.n.z * 8, 0.6, d.p); going = d; }
  const use = h => { if (!h) return; if (h.d) enter(h.d); else { going = null; W.walkTo(h.p.x, h.p.z); } };
  W.ticks.push(() => { if (going && !W.isWalking() && dist(going) < 12) W.leave(going.to); return false; });
  W.after.push(() => {
    const far = !locked && (!mouseIn || dragging || W.coarse), h = far ? null : hit(locked ? 0 : mx, locked ? 0 : my), d = h && h.d || W.doors.find(q => dist(q) < 11 && (me.x - q.x) * q.n.x + (me.z - q.z) * q.n.z > 0 && Math.abs(W.angD(me.yaw, Math.atan2(q.n.x, q.n.z))) < 0.7);
    halo.visible = !!d; if (d) { halo.position.set(d.x + d.n.x * 0.6, 11.8, d.z + d.n.z * 0.6); halo.rotation.y = d.ry; const t = `<b>${cap1(d.name)}</b><em>${W.coarse ? 'Tap' : 'Click'} to go in</em>`; if (tag._h !== t) { tag.innerHTML = t; tag._h = t; } pv.set(d.x + d.n.x, 13, d.z + d.n.z).project(camera); tag.hidden = pv.z > 1; const w = stage.clientWidth, H = stage.clientHeight; tag.style.transform = `translate(${clamp((pv.x + 1) / 2 * w - tag.offsetWidth / 2, 8, w - tag.offsetWidth - 8).toFixed(0)}px, ${clamp((1 - pv.y) / 2 * H, 80, H - 190).toFixed(0)}px)`; } else tag.hidden = true;
  });

  /* ---------------- mouse, keys, touch ---------------- */
  const lock = () => { if (W.coarse || !canvas.requestPointerLock) return; try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* drag to look instead */ } };
  D.addEventListener('pointerlockchange', () => { locked = D.pointerLockElement === canvas; stage.classList.toggle('locked', locked); if (!locked) for (const k in W.keys) W.keys[k] = 0; W.kick(); });
  D.addEventListener('mousemove', e => { if (locked) W.lookBy(clamp(e.movementX, -160, 160) * 0.0023, clamp(e.movementY, -160, 160) * 0.0021); });
  const setM = e => { const r = canvas.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = 1 - (e.clientY - r.top) / r.height * 2; };
  canvas.addEventListener('pointerdown', e => { canvas.focus({ preventScroll: true }); if (locked) { if (e.button === 0) use(hit(0, 0)); return; } setM(e); down = { x: e.clientX, y: e.clientY, m: 0 }; try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } });
  canvas.addEventListener('pointermove', e => { if (locked) return; mouseIn = e.pointerType === 'mouse'; setM(e); if (!down) { W.kick(60); return; } const dx = e.clientX - down.x, dy = e.clientY - down.y; down.x = e.clientX; down.y = e.clientY; down.m += Math.abs(dx) + Math.abs(dy); if (down.m > 7) { dragging = true; going = null; const k = e.pointerType === 'mouse' ? 0.0034 : 0.0046; W.lookBy(dx * k, dy * k * 0.9); } });
  const up = e => { const d = down; down = null; dragging = false; if (d && d.m <= 7 && e.type === 'pointerup' && e.button === 0) { setM(e); use(hit(mx, my)); } W.kick(); }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('pointerleave', () => { mouseIn = false; W.kick(); });
  const KEY = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', KeyD: 'r', ArrowLeft: 'tl', ArrowRight: 'tr', ShiftLeft: 'run', ShiftRight: 'run' };
  D.addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (KEY[e.code]) { W.keys[KEY[e.code]] = 1; going = null; e.preventDefault(); W.kick(); } if (e.code === 'KeyE' || (e.code === 'Enter' && e.target === canvas)) { const d = W.doors.slice().sort((a, b) => dist(a) - dist(b))[0]; const h = hit(0, 0); if (h && h.d) enter(h.d); else if (dist(d) < 14) enter(d); } if (e.code === 'KeyM') { if (locked) D.exitPointerLock(); else lock(); } });
  D.addEventListener('keyup', e => { if (KEY[e.code]) { W.keys[KEY[e.code]] = 0; W.kick(); } }); window.addEventListener('blur', () => { for (const k in W.keys) W.keys[k] = 0; });
  const stick = $('#stick'), knob = $('#stick i'); let sid = null; const mv = e => { const r = stick.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } W.joy.x = Math.abs(x) < 0.14 ? 0 : x; W.joy.y = Math.abs(y) < 0.14 ? 0 : -y; knob.style.transform = `translate(${x * R * 0.55}px, ${y * R * 0.55}px)`; going = null; W.kick(); };
  stick.addEventListener('pointerdown', e => { sid = e.pointerId; stick.setPointerCapture(sid); mv(e); e.preventDefault(); }); stick.addEventListener('pointermove', e => { if (e.pointerId === sid) mv(e); }); ['pointerup', 'pointercancel'].forEach(n => stick.addEventListener(n, () => { sid = null; W.joy.x = W.joy.y = 0; knob.style.transform = ''; W.kick(); }));
  $('#mouse').addEventListener('click', lock);
  D.querySelectorAll('[data-lab]').forEach(b => b.addEventListener('click', e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); enter(W.doors.find(d => d.to === LABS.find(l => l.id === b.dataset.lab).to)); }));
  W.LABS = LABS; void rnd; void pendant;
})();
