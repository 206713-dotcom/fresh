/* Fresh Practical · Chemistry: the 3D lab engine.
   You stand in a whole classroom and walk round it (first person): keys or a joystick, or tap the floor.
   three.js r128 (global THREE), simple low-poly shapes, two lights, no shadows.
   It draws a frame only while something moves, so an idle lab costs nothing.
   The practicals themselves (what is on the bench, what happens) live in practicals.js. */
(function () {
  'use strict';
  const T = window.THREE, D = document, $ = s => D.querySelector(s);
  const L = window.LAB = {};
  const coarse = matchMedia('(pointer: coarse)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = $('#stage'), canvas = $('#scene');

  let renderer = null;
  try { renderer = new T.WebGLRenderer({ canvas, antialias: (window.devicePixelRatio || 1) < 1.5, powerPreference: 'low-power' }); } catch (e) { renderer = null; }
  if (!renderer || !renderer.getContext()) { stage.classList.add('no-gl'); L.noGL = true; return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 1.75));

  /* ---------- scene, camera, lights ---------- */
  const scene = new T.Scene(); scene.background = new T.Color(0xeef0ec);
  const camera = new T.PerspectiveCamera(60, 1, 0.1, 260);
  scene.add(new T.HemisphereLight(0xffffff, 0x9aa596, 0.5)); scene.add(new T.AmbientLight(0xffffff, 0.3));
  const sun = new T.DirectionalLight(0xfffaf0, 0.5); sun.position.set(-4, 10, 7); scene.add(sun);

  const lam = (c, o) => new T.MeshLambertMaterial(Object.assign({ color: c }, o || {}));
  const mesh = (geo, mat, x, y, z, parent) => { const m = new T.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); if (parent) parent.add(m); return m; };
  const boxM = (w, h, d, mat, x, y, z, parent) => mesh(new T.BoxGeometry(w, h, d), mat, x, y, z, parent || scene);
  const V = (x, y, z) => new T.Vector3(x, y, z);
  L.T = T; L.V = V; L.lam = lam; L.mesh = mesh; L.camera = camera;

  function canvasTex(w, h, paint) {
    const c = D.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.anisotropy = 4; return t;
  }
  const keep = m => { m.userData.keep = true; return m; };
  const glass = keep(new T.MeshPhongMaterial({ color: 0xe9f4f8, specular: 0xffffff, shininess: 90, transparent: true, opacity: 0.3, depthWrite: false, side: T.DoubleSide }));
  const hitMat = keep(new T.MeshBasicMaterial({ visible: false }));
  const blobTex = canvasTex(64, 64, g => { const r = g.createRadialGradient(32, 32, 3, 32, 32, 32); r.addColorStop(0, 'rgba(20,30,25,.32)'); r.addColorStop(1, 'rgba(20,30,25,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const speckTex = canvasTex(64, 64, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(0,0,0,${0.05 + Math.random() * 0.2})`; g.fillRect(Math.random() * 64, Math.random() * 64, 2, 2); } });
  speckTex.wrapS = speckTex.wrapT = T.RepeatWrapping; speckTex.repeat.set(1, 3);
  // flames fade out towards the tip
  const fadeTex = canvasTex(4, 64, (g, w, h) => { const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, '#000'); r.addColorStop(0.55, '#888'); r.addColorStop(1, '#fff'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  fadeTex.userData = { keep: true };
  const dotTex = canvasTex(32, 32, g => { g.fillStyle = '#fff'; g.beginPath(); g.arc(16, 16, 12, 0, 7); g.fill(); });
  L.glass = glass;

  /* ---------- the classroom (built once) ---------- */
  // 1 unit = 10 cm. Bench tops are at y = 0, the floor at y = -9, your eyes at y = 7 (1.6 m).
  // Looks like a GIS science lab: grey bench tops on white cupboards, white walls, fume cupboards.
  const FLOOR = -9, EYE = 7, ROOM = { x0: -48, x1: 48, z0: -32, z1: 26 };
  const roomG = new T.Group(); scene.add(roomG);
  const solids = [];            // [x0, x1, z0, z1]: places you cannot walk through
  let floorMesh = null, boardTex = null;
  // where equipment is kept: reagent bottles on the reagent bench, apparatus on the side bench, some things in a fume cupboard
  const STATIONS = {
    reagents: { name: 'the reagent bench', ry: Math.PI / 2, used: 0, slots: [] },
    apparatus: { name: 'the apparatus bench', ry: -Math.PI / 2, used: 0, slots: [] },
    fume: { name: 'the fume cupboard', ry: Math.PI, used: 0, slots: [] },
  };
  for (let z = -10.5; z <= 10.6; z += 1.5) STATIONS.reagents.slots.push(V(-41.3, 0, z));
  for (let z = -10.5; z <= 5; z += 2.2) STATIONS.apparatus.slots.push(V(41.5, 0, z));
  [-3.1, 3.1, -9.3, 9.3].forEach(x => STATIONS.fume.slots.push(V(x, 0.25, 24.5)));
  L.stations = STATIONS;
  (function room() {
    const bx = (w, h, d, m, x, y, z) => boxM(w, h, d, m, x, y, z, roomG);
    const white = lam(0xf3f4f1), grey = lam(0xc9cdcb), kickM = lam(0x3a4046), seam = lam(0xd6dad5), handleM = lam(0xa7aeac), wallM = lam(0xf0f1ec, { emissive: 0x4a4c47 });
    const W = ROOM.x1 - ROOM.x0, Dp = ROOM.z1 - ROOM.z0, cx = (ROOM.x0 + ROOM.x1) / 2, cz = (ROOM.z0 + ROOM.z1) / 2, H = 30;
    const tiles = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#d5d9d2'; g.fillRect(0, 0, w, h); g.fillStyle = '#c2c7bf'; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); });
    tiles.wrapS = tiles.wrapT = T.RepeatWrapping; tiles.repeat.set(W / 6, Dp / 6);
    floorMesh = mesh(new T.PlaneGeometry(W, Dp), lam(0xffffff, { map: tiles }), cx, FLOOR, cz, roomG); floorMesh.rotation.x = -Math.PI / 2; floorMesh.userData.floor = true;
    const ceil = mesh(new T.PlaneGeometry(W, Dp), lam(0xf8f8f5, { emissive: 0x3c3e3a }), cx, FLOOR + H, cz, roomG); ceil.rotation.x = Math.PI / 2;
    const wall = (w, x, z, ry) => { const m = mesh(new T.PlaneGeometry(w, H), wallM, x, FLOOR + H / 2, z, roomG); m.rotation.y = ry; };
    wall(W, cx, ROOM.z0, 0); wall(W, cx, ROOM.z1, Math.PI); wall(Dp, ROOM.x0, cz, Math.PI / 2); wall(Dp, ROOM.x1, cz, -Math.PI / 2);
    const skirt = lam(0x9aa39c);
    bx(W, 0.8, 0.1, skirt, cx, FLOOR + 0.4, ROOM.z0 + 0.05); bx(W, 0.8, 0.1, skirt, cx, FLOOR + 0.4, ROOM.z1 - 0.05);
    bx(0.1, 0.8, Dp, skirt, ROOM.x0 + 0.05, FLOOR + 0.4, cz); bx(0.1, 0.8, Dp, skirt, ROOM.x1 - 0.05, FLOOR + 0.4, cz);

    // a bench: grey top on white cupboards; front: 1 (+z), -1 (-z), 2 (+x), -2 (-x) is where the doors and handles are
    function bench(x0, x1, z0, z1, front, o) {
      o = o || {};
      const top = o.top ?? 0, x = (x0 + x1) / 2, z = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
      const tp = bx(w, 0.35, d, o.topM || grey, x, top - 0.175, z); tp.userData.top = top;
      const ch = top - 0.35 - (FLOOR + 0.5);
      bx(w - 0.3, ch, d - 0.5, o.bodyM || white, x, FLOOR + 0.5 + ch / 2, z);
      bx(w - 0.6, 0.5, d - 0.9, kickM, x, FLOOR + 0.25, z);
      if (front && !o.plain) {
        const alongX = Math.abs(front) === 1, len = alongX ? w : d, n = Math.max(1, Math.round(len / 3.6));
        const fz = front === 1 ? z1 - 0.23 : z0 + 0.23, fx = front === 2 ? x1 - 0.13 : x0 + 0.13;
        for (let i = 0; i < n; i++) {
          const u = -len / 2 + (i + 0.5) * len / n;
          bx(alongX ? 0.5 : 0.1, 0.08, alongX ? 0.1 : 0.5, handleM, alongX ? x + u : fx, top - 1.2, alongX ? fz : z + u);
          if (i) { const s = -len / 2 + i * len / n; bx(alongX ? 0.05 : 0.04, ch - 0.6, alongX ? 0.04 : 0.05, seam, alongX ? x + s : fx, FLOOR + 0.5 + ch / 2, alongX ? fz : z + s); }
        }
      }
      solids.push([x0, x1, z0, z1]);
      return tp;
    }
    // a gas tap and a pair of sockets at the back of a student bench
    function services(x, z) {
      bx(1.2, 0.5, 0.5, lam(0xe3e5e1), x, 0.25, z);
      mesh(new T.CylinderGeometry(0.05, 0.05, 0.5, 8), lam(0xd8a32a), x - 0.25, 0.55, z + 0.15, roomG).rotation.x = Math.PI / 2;
    }
    // student benches: yours is the middle of the front row
    bench(-8, 8, -5, 2.6, 1); services(5.5, -4.4); services(-5.5, -4.4);
    [[-30, -14], [14, 30]].forEach(([a, b]) => { bench(a, b, -5, 2.6, 1); services((a + b) / 2, -4.4); });
    [[-30, -14], [-8, 8], [14, 30]].forEach(([a, b]) => { bench(a, b, -18, -10.4, 1); services((a + b) / 2, -17.4); });
    // a few things on the other benches, so the room looks used
    const rackDeco = (x, z) => { bx(1.6, 0.06, 0.55, lam(0xc9a171), x, 0.72, z); bx(1.6, 0.08, 0.55, lam(0xc9a171), x, 0.04, z); for (let i = 0; i < 3; i++) mesh(new T.CylinderGeometry(0.1, 0.1, 1.5, 10), glass, x - 0.45 + i * 0.45, 0.8, z, roomG); };
    rackDeco(-24, -1); rackDeco(20, 0.5); rackDeco(-3, -14.5); rackDeco(24, -13.5);
    mesh(new T.CylinderGeometry(0.34, 0.33, 0.62, 18), glass, -19, 0.31, -0.5, roomG); mesh(new T.CylinderGeometry(0.34, 0.33, 0.62, 18), glass, 18, 0.31, -14, roomG);

    // the teacher's desk and the whiteboard at the far end
    bench(-7, 7, -28, -23, 0, { top: -1.5, topM: lam(0xbfa27a), bodyM: lam(0xe8e6df), plain: true });
    bx(16 + 0.6, 8.6, 0.3, lam(0xb7bdb9), 0, 7.5, ROOM.z0 + 0.15);
    boardTex = canvasTex(1024, 512, () => {});
    const bd = mesh(new T.PlaneGeometry(16, 8), new T.MeshBasicMaterial({ map: boardTex }), 0, 7.5, ROOM.z0 + 0.32, roomG); bd.userData.board = true;
    bx(16, 0.25, 0.6, lam(0xb7bdb9), 0, 3.1, ROOM.z0 + 0.4);
    // a periodic table poster
    const pt = canvasTex(512, 300, (g, w, h) => {
      g.fillStyle = '#fbfaf5'; g.fillRect(0, 0, w, h);
      const cols = ['#f2b8a8', '#f6d39b', '#cfe3a6', '#a9d3e8', '#d9c6ec', '#e7e7e2'];
      const at = (c, r, k) => { g.fillStyle = cols[k]; g.fillRect(14 + c * 27, 34 + r * 33, 24, 30); };
      for (let r = 0; r < 7; r++) for (let c = 0; c < 18; c++) {
        if (r === 0 && c > 0 && c < 17) continue; if ((r === 1 || r === 2) && c > 1 && c < 12) continue;
        at(c, r, c < 2 ? 0 : c < 12 ? 1 : c < 16 ? 2 : c < 17 ? 3 : 4);
      }
      g.fillStyle = '#203e32'; g.font = '700 20px system-ui'; g.fillText('The Periodic Table', 14, 22);
    });
    mesh(new T.PlaneGeometry(13, 7.6), new T.MeshBasicMaterial({ map: pt }), 26, 8, ROOM.z0 + 0.1, roomG);
    const sign = (txt, x, y, z, ry, w) => {
      const tx = canvasTex(512, 112, (g, cw, chh) => { g.fillStyle = '#203e32'; g.fillRect(0, 0, cw, chh); g.fillStyle = '#e4eeb2'; g.fillRect(0, chh - 8, cw, 8); g.fillStyle = '#fff'; g.font = '700 54px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, cw / 2, chh / 2 - 2); });
      const s = mesh(new T.PlaneGeometry(w || 9, (w || 9) * 112 / 512), new T.MeshBasicMaterial({ map: tx }), x, y, z, roomG); s.rotation.y = ry;
    };

    // reagent bench along the left wall, with shelves of stock bottles above it
    bench(-46.5, -39.5, -12, 12, 2);
    const shelfM = lam(0xe9ebe7);
    [5.5, 9.5].forEach(y => bx(2.6, 0.2, 24, shelfM, -46.7, y, 0));
    const deco = new T.InstancedMesh(new T.CylinderGeometry(0.3, 0.3, 1.1, 10), lam(0xffffff), 46), dm = new T.Object3D(), dcol = [0x7b4a1f, 0xf2f4f1, 0x8a5a2b, 0xdfe9ee, 0x2f5e8c, 0xf2f4f1];
    for (let i = 0; i < 46; i++) { const y = i < 23 ? 5.6 : 9.6; dm.position.set(-46.6 + (i % 2) * 0.7, y + 0.55, -11 + (i % 23) * 1); dm.updateMatrix(); deco.setMatrixAt(i, dm.matrix); deco.setColorAt(i, new T.Color(dcol[(i * 7) % dcol.length])); }
    roomG.add(deco);
    sign('Reagents', -47.9, 13.4, 0, Math.PI / 2, 8);

    // apparatus bench along the right wall, with a sink and a drying rack
    bench(39.5, 46.5, -12, 12, -2);
    bx(2.6, 0.05, 2.8, lam(0x8e979e), 43, 0.03, 8.8); bx(2.4, 0.05, 2.6, lam(0x5d666d), 43, 0.05, 8.8);
    const tap = mesh(new T.CylinderGeometry(0.07, 0.07, 1.6, 8), lam(0xb8c0c6), 45.2, 0.8, 8.8, roomG);
    bx(1.1, 0.12, 0.14, lam(0xb8c0c6), 44.7, 1.6, 8.8); void tap;
    bx(0.2, 5, 6, lam(0xe2e4e0), 47.8, 4.2, 5); for (let i = 0; i < 6; i++) mesh(new T.CylinderGeometry(0.04, 0.04, 0.8, 6), lam(0x9aa1a6), 47.4, 2.6 + (i % 2) * 2, 3 + Math.floor(i / 2) * 2, roomG).rotation.z = Math.PI / 2 - 0.4;
    sign('Apparatus', 47.9, 13.4, -4, -Math.PI / 2, 8);
    // windows high on the right wall
    const winM = new T.MeshBasicMaterial({ color: 0xdcebf2 });
    [-22, 18].forEach(z => { const wdw = mesh(new T.PlaneGeometry(14, 7), winM, ROOM.x1 - 0.05, 12.5, z, roomG); wdw.rotation.y = -Math.PI / 2; bx(0.2, 0.3, 14, white, ROOM.x1 - 0.1, 9, z); bx(0.15, 7, 0.25, white, ROOM.x1 - 0.1, 12.5, z); });

    // fume cupboards along the near wall (behind you at your bench)
    const glassF = keep(new T.MeshPhongMaterial({ color: 0xdcebef, specular: 0xffffff, shininess: 60, transparent: true, opacity: 0.3, depthWrite: false }));
    [-9.3, -3.1, 3.1, 9.3].forEach(x => {
      const z = 24.8;
      bx(6, 9, 2.4, white, x, -4.5, z);
      const wt = bx(6, 0.25, 2.5, grey, x, 0.125, z); wt.userData.top = 0.25;
      bx(5.4, 6.4, 0.1, lam(0xe9e4d8), x, 3.4, z + 1.1);
      bx(0.3, 8.2, 2.4, white, x - 2.85, 4.1, z); bx(0.3, 8.2, 2.4, white, x + 2.85, 4.1, z);
      bx(6, 3.2, 2.4, white, x, 9.8, z);
      bx(5.4, 0.2, 0.2, white, x, 2.6, z - 1.15);
      const g = mesh(new T.PlaneGeometry(5.4, 5.4), glassF, x, 5.4, z - 1.2, roomG); g.rotation.y = Math.PI; g.renderOrder = 2;
      bx(1.1, 0.4, 0.06, lam(0xdfe2df), x + 1.6, 9, z - 1.22);
      const led = (c, dx) => { const m = mesh(new T.CircleGeometry(0.07, 10), new T.MeshBasicMaterial({ color: c }), x + dx, 9, z - 1.26, roomG); m.rotation.y = Math.PI; };
      led(0x3aa655, 1.35); led(0xd64a3a, 1.6);
    });
    solids.push([-12.4, 12.4, 23.5, ROOM.z1]);
    sign('Fume cupboards', 0, 14.6, ROOM.z1 - 0.1, Math.PI, 9);
    // the door
    bx(7, 20, 0.3, lam(0x9b7a55), 38, FLOOR + 10, ROOM.z1 - 0.15); bx(0.3, 0.2, 0.6, lam(0xc0c5c8), 35.4, FLOOR + 9.5, ROOM.z1 - 0.4);
    sign('Eye protection must be worn', 38, FLOOR + 21.5, ROOM.z1 - 0.1, Math.PI, 7);
    // ceiling lights
    const lm = new T.MeshBasicMaterial({ color: 0xffffff });
    for (let x = -30; x <= 30; x += 15) for (let z = -24; z <= 18; z += 14) { const p = mesh(new T.PlaneGeometry(6, 2), lm, x, FLOOR + H - 0.05, z, roomG); p.rotation.x = Math.PI / 2; }
  })();
  // the whiteboard shows today's practical
  L.board = function (title, aim) {
    const c = boardTex.image, g = c.getContext('2d'), w = c.width, h = c.height;
    g.fillStyle = '#fdfdfb'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#486e57'; g.font = '600 34px system-ui'; g.fillText("Today's practical", 48, 80);
    g.fillStyle = '#1d3b8f'; g.font = '700 72px "Segoe Print", "Comic Sans MS", system-ui'; g.fillText(title || '', 48, 170);
    g.fillStyle = '#2c3a33'; g.font = '500 34px "Segoe Print", "Comic Sans MS", system-ui';
    const words = String(aim || '').replace(/<[^>]+>/g, '').split(' '); let line = '', y = 250;
    for (const wd of words) { const tst = line ? line + ' ' + wd : wd; if (g.measureText(tst).width > w - 96) { g.fillText(line, 48, y); y += 48; line = wd; } else line = tst; }
    if (line) g.fillText(line, 48, y);
    g.fillStyle = '#b3402f'; g.font = '600 30px system-ui'; g.fillText('Wear eye protection. Tie hair back.', 48, h - 46);
    boardTex.needsUpdate = true; kick();
  };

  /* ---------- text: formulas with subscripts and charges ---------- */
  // "Ba(NO3)2" -> subscripts after letters or ")"; "^2+" -> superscript charge.
  function tokens(s) {
    const out = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === '^') { let j = i + 1; while (j < s.length && /[0-9+\-−]/.test(s[j])) j++; out.push({ t: s.slice(i + 1, j).replace('-', '−'), k: 'sup' }); i = j; continue; }
      if (/[0-9]/.test(c) && i > 0 && /[A-Za-z)]/.test(s[i - 1])) { let j = i; while (j < s.length && /[0-9]/.test(s[j])) j++; out.push({ t: s.slice(i, j), k: 'sub' }); i = j; continue; }
      let j = i; while (j < s.length && s[j] !== '^' && !(/[0-9]/.test(s[j]) && j > 0 && /[A-Za-z)]/.test(s[j - 1]))) j++;
      out.push({ t: s.slice(i, j), k: 'n' }); i = j;
    }
    return out;
  }
  L.fm = s => tokens(String(s)).map(x => x.k === 'n' ? x.t.replace(/&/g, '&amp;').replace(/</g, '&lt;') : `<${x.k}>${x.t}</${x.k}>`).join('');
  function drawRich(g, s, x, y, px, weight) {
    const parts = tokens(s), font = k => `${weight || 600} ${k === 'n' ? px : Math.round(px * 0.68)}px system-ui, -apple-system, Segoe UI, sans-serif`;
    let w = 0; for (const p of parts) { g.font = font(p.k); w += g.measureText(p.t).width; }
    let cx = x - w / 2;
    for (const p of parts) { g.font = font(p.k); g.fillText(p.t, cx, y + (p.k === 'sub' ? px * 0.28 : p.k === 'sup' ? -px * 0.38 : 0)); cx += g.measureText(p.t).width; }
    return w;
  }
  function labelTex(lines, o) {
    o = o || {};
    return canvasTex(o.w || 256, o.h || 150, (g, w, h) => {
      g.fillStyle = o.bg || '#fbfbf6'; g.fillRect(0, 0, w, h);
      g.fillStyle = o.band || '#203e32'; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10);
      g.fillStyle = o.ink || '#16241d'; g.textBaseline = 'middle';
      const n = lines.length, big = o.px || (n > 1 ? 34 : 40);
      lines.forEach((s, i) => {
        let px = i === 0 ? big : Math.round(big * 0.72);
        g.font = `700 ${px}px system-ui`; while (g.measureText(s).width > w - 22 && px > 14) { px -= 2; g.font = `700 ${px}px system-ui`; }
        drawRich(g, s, w / 2, h / 2 + (i - (n - 1) / 2) * big * 1.05, px, i === 0 ? 750 : 600);
      });
    });
  }
  L.labelTex = labelTex;

  /* ---------- things on the bench ---------- */
  const world = new T.Group(); scene.add(world);
  const things = new Map(); let hits = [];
  L.things = things;
  L.get = id => things.get(id);

  L.add = function (id, made, o) {
    o = o || {};
    const t = Object.assign({ id, g: made.g, name: id, holdable: false }, made, o);
    let x = o.x || 0, y = o.y || 0, z = o.z || 0, ry = o.ry || 0;
    // things you carry start where they are kept in the room: bottles on the reagent bench, apparatus on the side bench
    const st = STATIONS[o.store || (t.holdable && !o.stay ? (t.kind === 'bottle' ? 'reagents' : 'apparatus') : '')];
    if (st) { const p = st.slots[st.used++ % st.slots.length]; x = p.x; y = p.y; z = p.z; ry = st.ry; t.store = st; }
    t.g.position.set(x, y, z); t.g.rotation.set(0, ry, 0);
    t.home = t.g.position.clone(); t.homeRY = ry; t.homeRZ = 0;
    const hs = o.hit || made.hit || [0.4, 1, 0.4];
    const h = mesh(new T.BoxGeometry(hs[0], hs[1], hs[2]), hitMat, hs[3] || 0, hs[1] / 2 + (hs[4] || 0), 0, t.g); h.visible = false; h.userData.t = t; hits.push(h);
    if (o.blob !== false && made.blob !== false) {
      const bw = (o.blobW || made.blobW || hs[0] * 1.5), bd = (o.blobD || made.blobD || hs[2] * 1.5);
      const b = mesh(new T.PlaneGeometry(bw, bd), new T.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }), 0, 0, 0, world);
      b.rotation.x = -Math.PI / 2; t.blob = b;
    }
    t.ringR = o.ringR || made.ringR || Math.max(0.24, Math.min(0.8, Math.max(hs[0], hs[2]) * 0.62)); t.ringDX = hs[3] || 0;
    setBlob(t);
    world.add(t.g); things.set(id, t);
    if (t.c) look(t);
    return t;
  };

  L.clear = function () {
    tweens.clear(); bubblers.clear(); flames.clear(); held = null; sel = null; hov = null; busy = false; heldFree = false; stopWalk(false);
    for (const k in STATIONS) STATIONS[k].used = 0;
    world.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      ms.forEach(m => { if (!m.userData.keep) { if (m.map && m.map !== speckTex && m.map !== blobTex && m.map !== dotTex && m.map !== fadeTex && !(m.map.userData && m.map.userData.keep)) m.map.dispose(); m.dispose(); } });
    });
    while (world.children.length) world.remove(world.children[0]);
    things.clear(); hits = []; ring.visible = false; tag.hidden = true; kick();
  };

  // take one thing out of the room (a kit tray once it is unpacked)
  L.remove = function (id) {
    const t = things.get(id); if (!t) return;
    if (held === t) { held = null; heldFree = false; }
    if (sel === t) { sel = null; ring.visible = false; }
    if (hov === t) hov = null;
    hits = hits.filter(h => h.userData.t !== t);
    if (t.blob) { world.remove(t.blob); t.blob.geometry.dispose(); t.blob.material.dispose(); }
    world.remove(t.g); t.g.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    things.delete(id); refresh();
  };

  /* --- liquids: every vessel has t.c = { level, col, a, ppt, pcol } and a setLevel(level) --- */
  const C = h => (h instanceof T.Color ? h.clone() : new T.Color(h));
  function newContents(o) { o = o || {}; return { level: o.level || 0, col: C(o.col ?? 0xeaf3f8), a: o.a || 0, ppt: o.ppt || 0, pcol: C(o.pcol ?? 0xffffff) }; }
  function look(t) {
    const c = t.c, m = t.liqMat; if (!m) return;
    t.setLevel(c.level);
    m.color.copy(c.col).lerp(c.pcol, Math.min(1, c.ppt));
    m.opacity = Math.min(0.96, (0.3 + 0.6 * c.a) * (1 - c.ppt) + 0.95 * c.ppt);
    const want = c.ppt > 0.04 ? speckTex : null;
    if (m.map !== want) { m.map = want; m.needsUpdate = true; }
  }
  L.look = look;
  // tween a vessel's contents towards a patch: { level, col, a, ppt, pcol }
  L.fill = function (t, p, ms) {
    const c = t.c, from = { level: c.level, col: c.col.clone(), a: c.a, ppt: c.ppt, pcol: c.pcol.clone() };
    const to = { level: p.level ?? c.level, col: p.col !== undefined ? C(p.col) : c.col.clone(), a: p.a ?? c.a, ppt: p.ppt ?? c.ppt, pcol: p.pcol !== undefined ? C(p.pcol) : c.pcol.clone() };
    if (p.pcol !== undefined && from.ppt < 0.02) from.pcol = to.pcol.clone();
    return tween(ms ?? 900, k => {
      c.level = from.level + (to.level - from.level) * k; c.a = from.a + (to.a - from.a) * k; c.ppt = from.ppt + (to.ppt - from.ppt) * k;
      c.col.copy(from.col).lerp(to.col, k); c.pcol.copy(from.pcol).lerp(to.pcol, k); look(t);
    });
  };

  function liquidMat() { return new T.MeshLambertMaterial({ color: 0xeaf3f8, transparent: true, opacity: 0.4, depthWrite: false }); }

  /* --- makers: each returns { g, ...parts, hit:[w,h,d,dx,dy] } --- */
  const make = L.make = {};

  make.tube = function (o) {
    o = o || {};
    const g = new T.Group(), R = o.r || 0.1, H = o.h || 1.5, lm = liquidMat();
    const wall = mesh(new T.CylinderGeometry(R, R, H - R, 16, 1, true), glass, 0, R + (H - R) / 2, 0, g); wall.renderOrder = 3;
    const bot = mesh(new T.SphereGeometry(R, 16, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass, 0, R, 0, g); bot.renderOrder = 3;
    const lip = mesh(new T.TorusGeometry(R + 0.006, 0.012, 6, 18), glass, 0, H, 0, g); lip.rotation.x = Math.PI / 2;
    const r = R * 0.9;
    const lb = mesh(new T.SphereGeometry(r, 14, 5, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), lm, 0, R, 0, g);
    const lc = mesh(new T.CylinderGeometry(r, r, 1, 14), lm, 0, R, 0, g); lb.renderOrder = lc.renderOrder = 1;
    const setLevel = lv => {
      lb.visible = lv > 0.012; lc.visible = lv > R;
      const hh = Math.max(0.001, lv - R); lc.scale.y = hh; lc.position.y = R + hh / 2;
    };
    return { g, kind: 'vessel', vessel: 'tube', R, H, mouth: V(0, H, 0), liqMat: lm, setLevel, c: newContents(o.c), hit: [0.26, H + 0.1, 0.26], blob: false };
  };

  make.beaker = function (o) {
    o = o || {};
    const g = new T.Group(), R = o.r || 0.34, H = o.h || 0.62, lm = liquidMat();
    const wall = mesh(new T.CylinderGeometry(R, R * 0.97, H, 22, 1, true), glass, 0, H / 2, 0, g); wall.renderOrder = 3;
    const base = mesh(new T.CircleGeometry(R * 0.97, 22), glass, 0, 0.004, 0, g); base.rotation.x = -Math.PI / 2;
    const lip = mesh(new T.TorusGeometry(R + 0.006, 0.014, 6, 24), glass, 0, H, 0, g); lip.rotation.x = Math.PI / 2;
    const lc = mesh(new T.CylinderGeometry(R * 0.93, R * 0.92, 1, 20), lm, 0, 0, 0, g); lc.renderOrder = 1;
    const setLevel = lv => { lc.visible = lv > 0.01; const hh = Math.max(0.001, lv); lc.scale.y = hh; lc.position.y = 0.01 + hh / 2; };
    if (o.label) { const p = mesh(new T.PlaneGeometry(R * 1.3, R * 0.75), new T.MeshBasicMaterial({ map: labelTex(o.label, { w: 256, h: 150 }) }), 0, H * 0.45, R + 0.012, g); p.renderOrder = 4; }
    return { g, kind: 'vessel', vessel: 'beaker', R, H, mouth: V(0, H, 0), liqMat: lm, setLevel, c: newContents(o.c), hit: [R * 2.2, H + 0.1, R * 2.2], blobW: R * 3, blobD: R * 3 };
  };

  // conical flask: the liquid is a lathe rebuilt when the level changes
  make.flask = function (o) {
    o = o || {};
    const g = new T.Group(), lm = liquidMat(), s = o.s || 1;
    const prof = [[0.001, 0], [0.6, 0], [0.63, 0.04], [0.62, 0.1], [0.22, 0.95], [0.2, 1.0], [0.2, 1.25], [0.235, 1.28]].map(p => new T.Vector2(p[0] * s, p[1] * s));
    const body = mesh(new T.LatheGeometry(prof, 26), glass, 0, 0, 0, g); body.renderOrder = 3;
    const rAt = y => (y < 0.1 * s ? 0.58 * s : Math.max(0.18 * s, 0.58 * s - (0.4 * s) * (y - 0.1 * s) / (0.85 * s)));
    let liq = null, last = -1;
    const setLevel = lv => {
      if (Math.abs(lv - last) < 0.004) return; last = lv;
      if (liq) { liq.geometry.dispose(); g.remove(liq); liq = null; }
      if (lv < 0.01) return;
      const pts = [new T.Vector2(0.001, 0.012), new T.Vector2(rAt(0), 0.012)];
      for (let y = 0.1 * s; y < lv; y += 0.12 * s) pts.push(new T.Vector2(rAt(y), y));
      pts.push(new T.Vector2(rAt(lv), lv), new T.Vector2(0.001, lv));
      liq = mesh(new T.LatheGeometry(pts, 22), lm, 0, 0, 0, g); liq.renderOrder = 1;
    };
    return { g, kind: 'vessel', vessel: 'flask', R: 0.2 * s, H: 1.28 * s, mouth: V(0, 1.28 * s, 0), liqMat: lm, setLevel, c: newContents(o.c), hit: [1.2 * s, 1.35 * s, 1.2 * s], blobW: 1.8 * s, blobD: 1.8 * s };
  };

  // reagent bottle: a dropping bottle (drop:true) or a screw-top bottle you pour from
  make.bottle = function (o) {
    const g = new T.Group(), R = 0.26, H = 0.72;
    const tint = new T.Color(o.col ?? 0xeaf3f8);
    const bodyCol = o.amber ? new T.Color(0x7b4a1f) : new T.Color(0xf4f8f8).lerp(tint, o.a ? 0.75 : 0.25);
    const bm = new T.MeshLambertMaterial({ color: bodyCol, transparent: true, opacity: 0.94 });
    mesh(new T.CylinderGeometry(R, R, H, 20), bm, 0, H / 2, 0, g);
    mesh(new T.CylinderGeometry(0.11, R, 0.15, 20), bm, 0, H + 0.075, 0, g);
    let top;
    if (o.drop !== false) {
      mesh(new T.CylinderGeometry(0.105, 0.105, 0.1, 14), lam(0x2b3034), 0, H + 0.2, 0, g);
      mesh(new T.CylinderGeometry(0.055, 0.075, 0.24, 12), lam(0x3a3f44), 0, H + 0.37, 0, g);
      mesh(new T.SphereGeometry(0.058, 10, 6), lam(0x3a3f44), 0, H + 0.49, 0, g);
      top = H + 0.52;
    } else {
      mesh(new T.CylinderGeometry(0.1, 0.1, 0.12, 14), bm, 0, H + 0.2, 0, g);
      mesh(new T.CylinderGeometry(0.13, 0.13, 0.13, 14), lam(o.cap || 0x2f5e8c), 0, H + 0.31, 0, g);
      top = H + 0.26;
    }
    const lab = mesh(new T.CylinderGeometry(R + 0.004, R + 0.004, 0.4, 20, 1, true, -1.2, 2.4), new T.MeshBasicMaterial({ map: labelTex(o.label, { w: 256, h: 150, band: o.band }) }), 0, H * 0.48, 0, g);
    lab.renderOrder = 4;
    return { g, kind: 'bottle', holdable: true, drop: o.drop !== false, mouth: V(0, top, 0), col: tint, colA: o.a || 0, hit: [0.62, H + 0.55, 0.62], blobW: 0.85, blobD: 0.85 };
  };

  make.rack = function (n, labels) {
    const g = new T.Group(), w = n * 0.45 + 0.25, wood = lam(0xc9a171), dark = lam(0x9b7547);
    boxM(w, 0.08, 0.55, wood, 0, 0.04, 0, g);
    boxM(w, 0.06, 0.55, wood, 0, 0.72, 0, g);
    boxM(0.06, 0.72, 0.5, dark, -w / 2 + 0.03, 0.39, 0, g); boxM(0.06, 0.72, 0.5, dark, w / 2 - 0.03, 0.39, 0, g);
    const xs = [];
    for (let i = 0; i < n; i++) {
      const x = -((n - 1) * 0.45) / 2 + i * 0.45; xs.push(x);
      const hole = mesh(new T.CircleGeometry(0.115, 14), lam(0x5b4428), x, 0.753, 0, g); hole.rotation.x = -Math.PI / 2;
      if (labels && labels[i]) {
        const p = mesh(new T.PlaneGeometry(0.43, 0.24), new T.MeshBasicMaterial({ map: labelTex([labels[i]], { w: 192, h: 108, px: 40, band: '#9b7547' }) }), x, 0.42, 0.285, g);
        p.renderOrder = 4;
      }
    }
    return { g, xs, hit: [w, 0.1, 0.55], blobW: w + 0.6, blobD: 1 };
  };

  make.bunsen = function () {
    const g = new T.Group(), metal = lam(0x9aa3ab), dark = lam(0x2f3438);
    mesh(new T.BoxGeometry(1.1, 0.04, 1.1), lam(0x4a5056), 0, 0.02, 0, g);                 // heat-proof mat
    mesh(new T.CylinderGeometry(0.3, 0.36, 0.08, 18), dark, 0, 0.08, 0, g);
    mesh(new T.CylinderGeometry(0.075, 0.075, 0.98, 14), metal, 0, 0.6, 0, g);
    const collar = mesh(new T.CylinderGeometry(0.092, 0.092, 0.16, 14), lam(0x6d757c), 0, 0.3, 0, g);
    const hole = mesh(new T.BoxGeometry(0.06, 0.07, 0.02), lam(0x111315), 0, 0.3, 0.092, g);
    const hose = mesh(new T.CylinderGeometry(0.035, 0.035, 1.2, 8), lam(0xd5652a), 0.02, 0.14, -0.7, g); hose.rotation.x = Math.PI / 2;
    const flame = new T.Group(); flame.position.y = 1.09; g.add(flame);
    const om = new T.MeshBasicMaterial({ color: 0xffa526, transparent: true, opacity: 0.85, depthWrite: false, alphaMap: fadeTex, side: T.DoubleSide });
    const im = new T.MeshBasicMaterial({ color: 0x2b52ff, transparent: true, opacity: 0.85, depthWrite: false, alphaMap: fadeTex });
    const og = new T.ConeGeometry(0.12, 1, 14, 1, true); og.translate(0, 0.5, 0);
    const ig = new T.ConeGeometry(0.065, 1, 12, 1, true); ig.translate(0, 0.5, 0);
    const outer = mesh(og, om, 0, 0, 0, flame), inner = mesh(ig, im, 0, 0, 0, flame); outer.renderOrder = inner.renderOrder = 5;
    flame.visible = false;
    return { g, kind: 'bunsen', flame, outer, inner, collar, hole, lit: false, air: false, test: null, hit: [0.7, 1.2, 0.7], blobW: 1.4, blobD: 1.4 };
  };
  // flame state: off / yellow (air hole closed) / blue (open) / a flame-test colour
  L.setFlame = function (t) {
    const f = t.flame; f.visible = t.lit;
    if (t.lit) flames.add(t); else flames.delete(t);
    if (!t.lit) { kick(); return; }
    if (t.test) {
      t.outer.material.color.set(t.test.col); t.outer.material.opacity = t.test.op || 0.85;
      t.fs = [1.35, t.air ? 1.05 : 1.4]; t.inner.visible = t.air; t.inner.material.opacity = 0.5;
    } else if (t.air) {
      t.outer.material.color.set(0x4d7dff); t.outer.material.opacity = 0.32; t.fs = [1, 0.85]; t.inner.visible = true; t.inner.material.opacity = 0.85;
    } else {
      t.outer.material.color.set(0xffa526); t.outer.material.opacity = 0.88; t.fs = [1.2, 1.45]; t.inner.visible = false;
    }
    t.hole.position.z = t.air ? 0.092 : 0.06; kick();
  };
  L.flamePoint = t => t.home.clone().add(V(0, 1.09 + 0.42, 0));

  make.dish = function (o) {
    const g = new T.Group();
    const cap = mesh(new T.SphereGeometry(0.5, 18, 3, 0, Math.PI * 2, Math.PI - 0.55, 0.55), new T.MeshPhongMaterial({ color: 0xe9f1f3, transparent: true, opacity: 0.7, shininess: 80, side: T.DoubleSide, depthWrite: false }), 0, 0.5, 0, g);
    cap.renderOrder = 2;
    if (o.heap !== false) { const h = mesh(new T.ConeGeometry(0.2, 0.09, 12), lam(o.col ?? 0xf6f6f2), 0, 0.075, 0, g); h.scale.z = 0.8; }
    if (o.label) { const p = mesh(new T.PlaneGeometry(0.62, 0.3), new T.MeshBasicMaterial({ map: labelTex(o.label, { w: 224, h: 108, px: 36 }) }), 0, 0.01, 0.48, g); p.rotation.x = -Math.PI / 2 + 0.35; p.position.y = 0.06; p.renderOrder = 4; }
    return { g, kind: 'dish', hit: [0.9, 0.3, 0.9], blobW: 1.1, blobD: 1.1 };
  };

  // long thin tools lie along +x; t.tip is the distance from the handle end to the working end
  make.loop = function () {
    const g = new T.Group(), inner = new T.Group(); inner.position.y = 0.04; g.add(inner);
    const h = mesh(new T.CylinderGeometry(0.035, 0.035, 0.6, 10), lam(0x34495e), 0.3, 0, 0, inner); h.rotation.z = Math.PI / 2;
    const w = mesh(new T.CylinderGeometry(0.008, 0.008, 0.46, 6), lam(0x9097a0), 0.83, 0, 0, inner); w.rotation.z = Math.PI / 2;
    const r = mesh(new T.TorusGeometry(0.035, 0.008, 6, 14), lam(0x9097a0), 1.09, 0, 0, inner);
    const glow = mesh(new T.SphereGeometry(0.045, 10, 8), new T.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0 }), 1.1, 0, 0, inner);
    return { g, kind: 'tool', holdable: true, tip: 1.12, ring: r, glow, hit: [1.25, 0.2, 0.28, 0.6], blob: false };
  };
  make.splint = function (mode) {
    const g = new T.Group(), inner = new T.Group(); inner.position.y = 0.03; g.add(inner);
    mesh(new T.BoxGeometry(1.3, 0.04, 0.07), lam(0xdcb985), 0.65, 0, 0, inner);
    const char = mesh(new T.BoxGeometry(0.12, 0.045, 0.075), lam(0x2a2018), 1.25, 0, 0, inner);
    const ember = mesh(new T.SphereGeometry(0.045, 10, 8), new T.MeshBasicMaterial({ color: 0xff5a14 }), 1.31, 0, 0, inner);
    const fg = new T.ConeGeometry(0.06, 0.3, 10, 1, true); fg.translate(0, 0.15, 0);
    const fl = mesh(fg, new T.MeshBasicMaterial({ color: 0xffa12e, transparent: true, opacity: 0.9, depthWrite: false, alphaMap: fadeTex }), 1.3, 0.02, 0, inner);
    const t = { g, kind: 'tool', holdable: true, tip: 1.31, ember, flameMesh: fl, char, hit: [1.4, 0.2, 0.28, 0.65], blob: false };
    L.splintMode(t, mode); return t;
  };
  L.splintMode = function (t, mode) {
    t.mode = mode; t.ember.visible = mode !== 'fresh'; t.char.visible = mode !== 'fresh';
    t.ember.material.color.set(mode === 'glow' ? 0xff5a14 : mode === 'out' ? 0x2a2018 : 0xff8a2a);
    t.flameMesh.visible = mode === 'lit' || mode === 'bright';
    t.flameMesh.scale.set(mode === 'bright' ? 1.6 : 1, mode === 'bright' ? 1.9 : 1, mode === 'bright' ? 1.6 : 1);
    if (t.flameMesh.visible) flames.add(t); else flames.delete(t);
    kick();
  };
  make.paper = function (col) {
    const g = new T.Group(), m = lam(col);
    mesh(new T.BoxGeometry(0.85, 0.01, 0.16), m, 0.425, 0.012, 0, g);
    return { g, kind: 'tool', holdable: true, tip: 0.85, paperMat: m, hit: [0.95, 0.15, 0.3, 0.45], blob: false };
  };
  // a solid you can drop into a vessel (metal, foil, chips): sits on a watch glass
  make.solid = function (o) {
    const g = new T.Group(), d = make.dish({ heap: false, label: o.label }); g.add(d.g);
    const m = lam(o.col), piece = new T.Group(); piece.position.y = 0.07; g.add(piece);
    const shape = o.shape || 'lump';
    const one = () => {
      const p = new T.Group();
      if (shape === 'ribbon') { mesh(new T.BoxGeometry(0.42, 0.012, 0.06), m, 0, 0, 0, p); }
      else if (shape === 'nail') { mesh(new T.CylinderGeometry(0.02, 0.02, 0.4, 8), m, 0, 0, 0, p).rotation.z = Math.PI / 2; mesh(new T.CylinderGeometry(0.045, 0.045, 0.02, 10), m, -0.2, 0, 0, p).rotation.z = Math.PI / 2; }
      else if (shape === 'foil') { mesh(new T.BoxGeometry(0.26, 0.012, 0.16), m, 0, 0, 0, p); }
      else { for (let i = 0; i < 3; i++) mesh(new T.DodecahedronGeometry(0.055), m, -0.07 + i * 0.07, 0, (i % 2) * 0.05, p); }
      return p;
    };
    piece.add(one());
    return { g, kind: 'solid', holdable: true, piece, makePiece: one, solidCol: m.color.clone(), shape, mouth: V(0, 0.1, 0), hit: [0.9, 0.3, 0.9], blobW: 1.1, blobD: 1.1 };
  };

  // a gas test kit: a small tube of reagent in a block, with a bung and delivery tube to put in another tube
  make.kit = function (o) {
    const g = new T.Group(), tb = make.tube({ h: 1.3, c: o.c });
    tb.g.position.y = 0.3; g.add(tb.g);
    boxM(0.5, 0.3, 0.5, lam(0x8fa79a), 0, 0.15, 0, g);
    const path = new T.CatmullRomCurve3([V(0, 0.55, 0), V(0, 1.9, 0), V(-0.2, 2.15, -0.15), V(-0.7, 2.15, -0.45), V(-0.9, 1.9, -0.6), V(-0.9, 1.55, -0.6)]);
    const dt = mesh(new T.TubeGeometry(path, 40, 0.024, 6, false), new T.MeshPhongMaterial({ color: 0xdfeef3, transparent: true, opacity: 0.55, shininess: 80, depthWrite: false }), 0, 0, 0, g); dt.renderOrder = 3;
    mesh(new T.CylinderGeometry(0.11, 0.085, 0.16, 12), lam(0xb3402f), 0, 1.68, 0, g);
    mesh(new T.CylinderGeometry(0.1, 0.08, 0.16, 12), lam(0xb3402f), -0.9, 1.5, -0.6, g);
    const t = { g, kind: 'kit', holdable: true, tubeT: tb, plug: V(-0.9, 1.42, -0.6), hit: [0.6, 2.2, 0.6], blobW: 0.9, blobD: 0.9 };
    t.c = tb.c; t.liqMat = tb.liqMat; t.setLevel = lv => tb.setLevel(lv);
    return t;
  };

  // burette on a stand. The scale reads 0 at the top and 50 cm³ near the tap.
  make.burette = function () {
    const g = new T.Group(), metal = lam(0x8c959d), lm = liquidMat();
    boxM(1.4, 0.08, 1.0, lam(0x3c4349), -0.2, 0.04, -0.15, g);
    mesh(new T.CylinderGeometry(0.04, 0.04, 7.2, 10), metal, -0.65, 3.64, -0.4, g);
    boxM(0.65, 0.08, 0.08, metal, -0.33, 6.1, -0.2, g); boxM(0.65, 0.08, 0.08, metal, -0.33, 3.2, -0.2, g);
    const R = 0.075, y0 = 1.95, y1 = 7.15, top0 = 6.85, per = (6.85 - 2.2) / 50;
    const wall = mesh(new T.CylinderGeometry(R, R, y1 - y0, 14, 1, true), glass, 0, (y0 + y1) / 2, 0, g); wall.renderOrder = 3;
    const scaleTex = canvasTex(64, 1024, (c, w, h) => {
      c.clearRect(0, 0, w, h); c.fillStyle = '#1c2a24'; c.font = '600 20px system-ui'; c.textAlign = 'left'; c.textBaseline = 'middle';
      for (let v = 0; v <= 50; v++) { const yy = h - ((top0 - v * per - y0) / (y1 - y0)) * h; c.fillRect(0, yy - 1, v % 5 ? 14 : 26, 2); if (v % 5 === 0) c.fillText(String(v), 30, yy); }
    });
    const sc = mesh(new T.CylinderGeometry(R + 0.003, R + 0.003, y1 - y0, 14, 1, true, -0.6, 1.2), new T.MeshBasicMaterial({ map: scaleTex, transparent: true, depthWrite: false }), 0, (y0 + y1) / 2, 0, g); sc.renderOrder = 4;
    mesh(new T.CylinderGeometry(0.05, 0.05, 0.2, 10), glass, 0, 1.85, 0, g);
    boxM(0.24, 0.05, 0.05, lam(0x2b6cb0), 0, 1.78, 0.06, g);
    const jet = new T.ConeGeometry(0.035, 0.32, 10); jet.rotateX(Math.PI);
    mesh(jet, glass, 0, 1.6, 0, g);
    const lc = mesh(new T.CylinderGeometry(R * 0.85, R * 0.85, 1, 12), lm, 0, 0, 0, g); lc.renderOrder = 1;
    const t = { g, kind: 'burette', mouth: V(0, 7.2, 0), liqMat: lm, c: newContents(), reading: null, per, top0, y0, hit: [0.5, 7.3, 0.5, -0.2], blobW: 1.6, blobD: 1.4, tipY: 1.44 };
    // reads the reading of the thing it is called on (L.add copies these parts into a new object)
    t.setLevel = function () { const r = this.reading; lc.visible = r != null; if (r == null) return; const ly = top0 - r * per; lc.scale.y = ly - 1.75; lc.position.y = 1.75 + (ly - 1.75) / 2; };
    return t;
  };

  make.tile = function () { const g = new T.Group(); boxM(1.4, 0.04, 1.4, lam(0xfbfbf8), 0, 0.02, 0, g); return { g, hit: [0.1, 0.1, 0.1], blob: false }; };

  /* ---------- bubbles ---------- */
  const bubblers = new Map();
  const bubMat = keep(new T.PointsMaterial({ map: dotTex, size: 0.045, color: 0xffffff, transparent: true, opacity: 0.9, alphaTest: 0.3, depthWrite: false }));
  // rate 0..1; ms how long (Infinity = until stopped); vessel can be any thing with t.c and R
  L.bubbles = function (t, rate, ms, vessel) {
    const v = vessel || t;
    if (!rate) { const b = bubblers.get(t); if (b) b.until = 0; return; }
    let b = bubblers.get(t);
    if (!b) {
      const n = 22, geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(n * 3), 3));
      const pts = new T.Points(geo, bubMat); pts.frustumCulled = false; pts.renderOrder = 2;
      (v.g === t.g ? t.g : v.g).add(pts);
      b = { pts, n, seed: Math.random() * 10, v }; bubblers.set(t, b);
    }
    b.rate = rate; b.until = performance.now() + (ms ?? 4000); b.pts.visible = true; kick();
  };
  function stepBubbles(now) {
    for (const [t, b] of bubblers) {
      if (now > b.until) { b.pts.visible = false; bubblers.delete(t); b.pts.geometry.dispose(); b.pts.parent && b.pts.parent.remove(b.pts); continue; }
      const v = b.v, top = Math.max(0.05, v.c.level - 0.02), R = (v.R || 0.1) * 0.75, a = b.pts.geometry.attributes.position, sp = 0.4 + b.rate;
      const base = v.vessel === 'tube' ? 0.05 : 0.03;
      for (let i = 0; i < b.n; i++) {
        const show = i < b.n * Math.min(1, b.rate + 0.15);
        const ph = ((now * 0.00045 * sp) + i * 0.1373 + b.seed) % 1, ang = i * 2.399 + b.seed, rr = R * (0.2 + 0.8 * ((i * 7) % 10) / 10);
        a.setXYZ(i, Math.cos(ang) * rr, show ? base + (top - base) * ph : -99, Math.sin(ang) * rr);
      }
      a.needsUpdate = true;
      if (v.vessel === 'kit') b.pts.position.y = 0.3;
    }
  }

  /* ---------- tweening ---------- */
  const tweens = new Set();
  const ease = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  function tween(ms, fn, e) {
    return new Promise(res => { if (reduce) ms = Math.min(ms, 150); tweens.add({ t0: performance.now(), ms: Math.max(1, ms), fn, e: e || ease, res }); kick(); });
  }
  L.tween = tween;
  L.wait = ms => tween(ms, () => {}, k => k);
  // move a thing to a position and z-tilt
  // ry: turn to face this way (default: what you hold turns square to the room, so pouring works the same everywhere)
  L.moveTo = function (t, pos, rz, ms, ry) {
    const p0 = t.g.position.clone(), r0 = t.g.rotation.z, r1 = rz ?? r0, y0 = t.g.rotation.y, dy = angD(y0, ry ?? (t === held ? 0 : y0));
    return tween(ms ?? 450, k => { t.g.position.lerpVectors(p0, pos, k); t.g.rotation.z = r0 + (r1 - r0) * k; t.g.rotation.y = y0 + dy * k; });
  };
  L.mouthWorld = t => t.home.clone().add(t.mouth || V(0, 1, 0));
  // bring a tilted pourer's spout (local t.mouth) to a world point
  function spoutPose(t, pt, tilt) { const m = t.mouth; return pt.clone().sub(V(-m.y * Math.sin(tilt), m.y * Math.cos(tilt), 0)); }
  const drops = keep(new T.MeshLambertMaterial({ color: 0xeaf3f8, transparent: true, opacity: 0.85 }));

  // pour or drip from a bottle into a vessel. o.drops: number of drops (dropping bottle); o.during: async work while pouring
  L.pour = async function (src, dst, o) {
    o = o || {};
    const tilt = src.drop ? 2.35 : 1.95, mouth = L.mouthWorld(dst).add(V(0.03, 0.18, 0)), spout = spoutPose(src, mouth, tilt);
    await L.moveTo(src, spout.clone().add(V(0.25, 0.5, 0)), tilt * 0.45, 380);
    await L.moveTo(src, spout, tilt, 330);
    const surf = dst.home.y + Math.max(0.05, dst.c ? dst.c.level : 0.1) + (dst.liftY || 0);
    if (src.drop) {
      const dm = drops.clone(); dm.color.copy(src.col); const d = mesh(new T.SphereGeometry(0.028, 8, 6), dm, mouth.x, mouth.y - 0.16, mouth.z, world);
      const work = o.during ? o.during() : null;
      for (let i = 0; i < (o.drops || 3); i++) { await tween(240, k => { d.position.y = mouth.y - 0.16 - (mouth.y - 0.16 - surf) * k * k; d.visible = k < 0.98; }, k => k); L.sound('drip'); }
      if (work) await work;
      world.remove(d); d.geometry.dispose(); dm.dispose();
    } else {
      const sm = drops.clone(); sm.color.copy(src.col); sm.opacity = 0.7;
      const len = Math.max(0.1, mouth.y - 0.16 - surf);
      const s = mesh(new T.CylinderGeometry(0.022, 0.016, 1, 8), sm, mouth.x, 0, mouth.z, world);
      s.scale.y = 0.01;
      await tween(160, k => { s.scale.y = len * k; s.position.y = mouth.y - 0.16 - len * k / 2; });
      if (o.during) await o.during(); else await L.wait(500);
      await tween(160, k => { s.scale.y = len * (1 - k) + 0.001; s.position.y = surf + len * (1 - k) / 2; });
      world.remove(s); s.geometry.dispose(); sm.dispose();
    }
    await L.moveTo(src, spout.clone().add(V(0.25, 0.5, 0)), tilt * 0.4, 300);
  };
  // point a long tool's working end at a world point, tilted by rz (negative = tip down)
  L.toolTo = function (t, pt, rz, ms) {
    const r = rz ?? -0.45, off = V(t.tip * Math.cos(r), t.tip * Math.sin(r) + 0.04, 0);
    return L.moveTo(t, pt.clone().sub(off), r, ms ?? 500);
  };
  // drop a copy of a solid's piece into a vessel; returns the piece (a child of the vessel)
  L.dropSolid = async function (src, dst, o) {
    o = o || {};
    const mouth = L.mouthWorld(dst);
    await L.moveTo(src, mouth.clone().add(V(0.35, 0.35, 0)).sub(V(0, 0.07, 0)), 0.5, 420);
    const p = src.makePiece(); p.traverse(m => { if (m.material) m.material = m.material.clone(); });
    const sc = o.scale ?? 0.55; p.scale.setScalar(sc);
    if (src.shape === 'ribbon' || src.shape === 'nail') p.rotation.z = Math.PI / 2;
    world.add(p); p.position.copy(mouth).add(V(0, 0.15, 0));
    const floor = dst.home.y + (src.shape === 'ribbon' || src.shape === 'nail' ? 0.13 : 0.05);
    await tween(420, k => { p.position.y = mouth.y + 0.15 - (mouth.y + 0.15 - floor) * k * k; }, k => k);
    world.remove(p); p.position.set(0, floor - dst.home.y, 0); dst.g.add(p);
    L.sound('clink');
    await L.moveTo(src, L.liftPos(src), 0, 300);
    return p;
  };

  /* ---------- sound (tiny, made on the fly) ---------- */
  let ac = null, muted = false;
  try { muted = localStorage.getItem('fresh.prac.mute') === '1'; } catch (e) {}
  L.setMuted = m => { muted = m; try { localStorage.setItem('fresh.prac.mute', m ? '1' : '0'); } catch (e) {} };
  L.isMuted = () => muted;
  L.sound = function (kind) {
    if (muted) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
      if (kind === 'pop') {
        const n = ac.createBuffer(1, ac.sampleRate * 0.25, ac.sampleRate), d = n.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 5);
        const s = ac.createBufferSource(); s.buffer = n; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 0.8;
        const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(1400, t0); o.frequency.exponentialRampToValueAtTime(500, t0 + 0.12);
        const og = ac.createGain(); og.gain.setValueAtTime(0.25, t0); og.gain.exponentialRampToValueAtTime(0.001, t0 + 0.15); o.connect(og); og.connect(ac.destination); o.start(t0); o.stop(t0 + 0.16);
        g.gain.value = 0.9; s.connect(f); f.connect(g); s.start(t0);
      } else {
        const o = ac.createOscillator(); o.type = 'sine';
        const f0 = kind === 'drip' ? 900 + Math.random() * 300 : kind === 'clink' ? 2200 : 520;
        o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f0 * (kind === 'drip' ? 1.8 : 0.9), t0 + 0.08);
        g.gain.setValueAtTime(kind === 'clink' ? 0.05 : 0.06, t0); g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.12);
        o.connect(g); o.start(t0); o.stop(t0 + 0.13);
      }
    } catch (e) { /* no audio: fine */ }
  };

  /* ---------- you: walk round the room (first person) ---------- */
  const me = { x: 0, z: 6.2, yaw: 0, pitch: -0.62 }, R = 2.0, REACH = 9.5, SPEED = 15;
  let lt = null;                 // where the view is turning to: { yaw, pitch }
  let path = null, pathDone = null, spawn = { x: 0, z: 6.2, pitch: -0.62 }, zoom = 1;
  camera.rotation.order = 'YXZ';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const angD = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
  function free(x, z) {
    if (x < ROOM.x0 + R || x > ROOM.x1 - R || z < ROOM.z0 + R || z > ROOM.z1 - R) return false;
    for (const s of solids) if (x > s[0] - R && x < s[1] + R && z > s[2] - R && z < s[3] + R) return false;
    return true;
  }
  function segFree(ax, az, bx2, bz) { const n = Math.ceil(Math.hypot(bx2 - ax, bz - az) / 0.4); for (let i = 1; i <= n; i++) if (!free(ax + (bx2 - ax) * i / n, az + (bz - az) * i / n)) return false; return true; }
  // a walking route: grid search from where you are, then pulled straight
  const G = 1.2, GX = Math.floor((ROOM.x1 - ROOM.x0) / G), GZ = Math.floor((ROOM.z1 - ROOM.z0) / G);
  const gx = i => ROOM.x0 + (i + 0.5) * G, gz = j => ROOM.z0 + (j + 0.5) * G;
  let grid = null;
  function route(tx, tz, wantNear) {
    if (!grid) { grid = new Uint8Array(GX * GZ); for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) grid[j * GX + i] = free(gx(i), gz(j)) ? 1 : 0; }
    const si = clamp(Math.floor((me.x - ROOM.x0) / G), 0, GX - 1), sj = clamp(Math.floor((me.z - ROOM.z0) / G), 0, GZ - 1);
    const dist = new Int32Array(GX * GZ).fill(-1), from = new Int32Array(GX * GZ).fill(-1), q = [sj * GX + si];
    dist[q[0]] = 0;
    for (let h = 0; h < q.length; h++) {
      const c = q[h], i = c % GX, j = (c - i) / GX;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= GX || nj >= GZ) continue;
        const n = nj * GX + ni; if (dist[n] >= 0 || !grid[n]) continue;
        if (di && dj && (!grid[j * GX + ni] || !grid[nj * GX + i])) continue;
        dist[n] = dist[c] + 1; from[n] = c; q.push(n);
      }
    }
    let best = -1, bc = Infinity;
    for (const c of q) {
      const d = Math.hypot(gx(c % GX) - tx, gz((c - c % GX) / GX) - tz);
      const cost = wantNear ? (d <= REACH - 3.5 ? 0 : 1000 + d * 10) + dist[c] * G : d * 10 + dist[c] * G * 0.01;
      if (cost < bc) { bc = cost; best = c; }
    }
    if (best < 0) return null;
    const cells = []; for (let c = best; c >= 0 && c !== q[0]; c = from[c]) cells.push(c); cells.reverse();
    let pts = cells.map(c => ({ x: gx(c % GX), z: gz((c - c % GX) / GX) }));
    if (!wantNear && pts.length && free(tx, tz) && segFree(pts[pts.length - 1].x, pts[pts.length - 1].z, tx, tz)) pts.push({ x: tx, z: tz });
    // pull the path straight where nothing is in the way
    const out = []; let ax = me.x, az = me.z, k = 0;
    while (k < pts.length) { let far = k; for (let m = pts.length - 1; m > k; m--) if (segFree(ax, az, pts[m].x, pts[m].z)) { far = m; break; } out.push(pts[far]); ax = pts[far].x; az = pts[far].z; k = far + 1; }
    return out;
  }
  function stopWalk(ok) { if (pathDone) { const f = pathDone; pathDone = null; f(ok); } path = null; dest.visible = false; }
  // walk to a place; face: a point to look at when you get there. Resolves true if you got there.
  function walk(pts, face) {
    stopWalk(false);
    return new Promise(res => {
      path = pts || []; path.face = face || null; pathDone = res;
      const last = path[path.length - 1];
      if (last && !face) { dest.position.set(last.x, FLOOR + 0.03, last.z); dest.visible = true; }
      kick();
    });
  }
  L.walkTo = (x, z) => walk(route(x, z, false));
  async function walkNear(p) {
    if (Math.hypot(p.x - me.x, p.z - me.z) <= REACH) { await faceTo(p); return true; }
    const r = route(p.x, p.z, true); if (!r) return false;
    return walk(r, p);
  }
  L.walkNear = walkNear;
  function lookAtAngles(p) { const dx = p.x - me.x, dz = p.z - me.z; return { yaw: Math.atan2(-dx, -dz), pitch: clamp(Math.atan2(p.y - EYE, Math.hypot(dx, dz)), -1.25, 0.5) }; }
  let ltDone = null;
  function faceTo(p) { lt = lookAtAngles(p); kick(); return new Promise(res => { if (ltDone) ltDone(); ltDone = res; }); }
  L.focus = p => faceTo(p);
  function stepWalk(dt) {
    let F = (keys.f ? 1 : 0) - (keys.b ? 1 : 0) + joy.y, S = (keys.r ? 1 : 0) - (keys.l ? 1 : 0) + joy.x, turn = (keys.tl ? 1 : 0) - (keys.tr ? 1 : 0);
    let active = !!(F || S || turn);
    if (active && (path || lt)) { stopWalk(false); lt = null; if (ltDone) { ltDone(); ltDone = null; } }
    if (turn) me.yaw += turn * dt * 1.9;
    let vx = 0, vz = 0;
    const sy = Math.sin(me.yaw), cy = Math.cos(me.yaw);
    if (F || S) { const m = Math.hypot(F, S); if (m > 1) { F /= m; S /= m; } vx = -sy * F + cy * S; vz = -cy * F - sy * S; }
    else if (path) {
      active = true;
      const nx = path[0];
      if (!nx) {
        const face = path.face; path = null; dest.visible = false;
        if (face) { faceTo(face).then(() => stopWalk(true)); } else stopWalk(true);
      } else {
        const dx = nx.x - me.x, dz = nx.z - me.z, d = Math.hypot(dx, dz);
        if (d < SPEED * dt + 0.05) { me.x = nx.x; me.z = nx.z; path.shift(); }
        else { vx = dx / d; vz = dz / d; lt = { yaw: Math.atan2(-dx, -dz), pitch: -0.3 }; }
      }
    }
    if (vx || vz) {
      const nx = me.x + vx * SPEED * dt, nz = me.z + vz * SPEED * dt;
      if (free(nx, me.z)) me.x = nx; if (free(me.x, nz)) me.z = nz;
    }
    if (lt) {
      const dy = angD(me.yaw, lt.yaw), dp = lt.pitch - me.pitch, k = Math.min(1, dt * 7);
      me.yaw += dy * k; me.pitch += dp * k; active = true;
      if (Math.abs(dy) < 0.01 && Math.abs(dp) < 0.01) { me.yaw = lt.yaw; me.pitch = lt.pitch; if (!path) lt = null; if (ltDone) { const f = ltDone; ltDone = null; f(); } }
    }
    return active;
  }
  function placeCamera() { camera.position.set(me.x, EYE, me.z); camera.rotation.set(me.pitch, me.yaw, 0); camera.updateMatrixWorld(); }
  // a practical starts with you standing at your bench
  L.view = function (o, now) {
    stopWalk(false); lt = null;
    spawn = { x: o.tx || 0, z: 6.2, pitch: o.fp ?? -0.62 };
    if (now) { me.x = spawn.x; me.z = spawn.z; me.yaw = 0; me.pitch = spawn.pitch; }
    kick();
  };
  L.resetView = async () => { if (await walk(route(spawn.x, spawn.z, false))) { lt = { yaw: 0, pitch: spawn.pitch }; kick(); } };
  L.me = me;
  const dest = mesh(new T.RingGeometry(0.5, 0.75, 24), keep(new T.MeshBasicMaterial({ color: 0x2f7d5a, transparent: true, opacity: 0.8, depthWrite: false })), 0, FLOOR + 0.03, 0, scene);
  dest.rotation.x = -Math.PI / 2; dest.visible = false;

  /* ---------- keys and the joystick ---------- */
  const keys = {}, joy = { x: 0, y: 0 };
  const KM = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', KeyD: 'r', ArrowLeft: 'tl', ArrowRight: 'tr', KeyQ: 'tl', KeyE: 'tr' };
  addEventListener('keydown', e => {
    const k = KM[e.code]; if (!k || e.ctrlKey || e.metaKey || e.altKey) return;
    const a = D.activeElement;
    if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return;
    if (a && a.closest && a.closest('.panel, dialog') && e.code.startsWith('Arrow')) return;
    keys[k] = 1; e.preventDefault(); kick();
  });
  addEventListener('keyup', e => { const k = KM[e.code]; if (k) { keys[k] = 0; kick(); } });
  addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
  if (coarse) {
    const j = D.createElement('div'); j.className = 'joy'; j.setAttribute('aria-hidden', 'true'); j.innerHTML = '<i></i>'; stage.appendChild(j);
    const knob = j.firstChild; let jid = null;
    const set = e => { const r = j.getBoundingClientRect(), rr = r.width / 2; let dx = (e.clientX - r.left - rr) / rr, dy = (e.clientY - r.top - rr) / rr; const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; } joy.x = dx; joy.y = -dy; knob.style.transform = `translate(${dx * rr * 0.55}px, ${dy * rr * 0.55}px)`; kick(); };
    j.addEventListener('pointerdown', e => { jid = e.pointerId; try { j.setPointerCapture(jid); } catch (err) {} stage.classList.add('touched'); set(e); e.preventDefault(); });
    j.addEventListener('pointermove', e => { if (e.pointerId === jid) set(e); });
    const end = e => { if (e.pointerId !== jid) return; jid = null; joy.x = joy.y = 0; knob.style.transform = ''; kick(); };
    j.addEventListener('pointerup', end); j.addEventListener('pointercancel', end);
  }

  /* ---------- pointer: drag to look, pinch or wheel to zoom, tap to use or walk ---------- */
  const ptrs = new Map(); let down = null, moved = 0, pinch0 = 0, zoom0 = 1;
  const pd = () => { const p = [...ptrs.values()]; return Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1; };
  canvas.addEventListener('pointerdown', e => {
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 1) { down = { x: e.clientX, y: e.clientY }; moved = 0; }
    else if (ptrs.size === 2) { pinch0 = pd(); zoom0 = zoom; moved = 99; }
    stage.classList.add('touched');
  });
  canvas.addEventListener('pointermove', e => {
    const p = ptrs.get(e.pointerId);
    if (!p) { if (e.pointerType === 'mouse') hover(e.clientX, e.clientY); return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size === 1) {
      moved += Math.abs(dx) + Math.abs(dy);
      // swipe right to look right, swipe down to look down
      if (moved > 6) { lt = null; me.yaw -= dx * 0.0042 / zoom; me.pitch = clamp(me.pitch - dy * 0.0036 / zoom, -1.35, 0.7); kick(); }
    } else if (ptrs.size === 2) { setZoom(zoom0 * pd() / pinch0); }
  });
  const up = e => {
    const was = ptrs.size; ptrs.delete(e.pointerId);
    if (was === 1 && down && moved <= 6 && e.type === 'pointerup') tapAt(e.clientX, e.clientY);
    if (!ptrs.size) down = null;
  };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', () => { if (!ptrs.size) hover(-1, -1); });
  canvas.addEventListener('wheel', e => { e.preventDefault(); setZoom(zoom * (e.deltaY > 0 ? 0.9 : 1.11)); }, { passive: false });
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  let baseFov = 60;
  function setZoom(z) { zoom = clamp(z, 1, 2.6); camera.fov = baseFov / zoom; camera.updateProjectionMatrix(); kick(); }

  const ray = new T.Raycaster(), v2 = new T.Vector2();
  function rayAt(x, y) { const r = canvas.getBoundingClientRect(); v2.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, camera); }
  function pickAt(x, y) {
    rayAt(x, y);
    const hs = ray.intersectObjects(hits.filter(h => !h.userData.t.off), false);
    const other = hs.find(h => h.object.userData.t !== held);
    return other ? other.object.userData.t : hs.length ? hs[0].object.userData.t : null;
  }
  // what the room is at a screen point: a bench top ({p, top}), the floor ({p, floor}) or nothing
  function surfAt(x, y) {
    rayAt(x, y);
    const h = ray.intersectObjects(roomG.children, false)[0];
    if (!h) return null;
    if (h.object.userData.top !== undefined && h.face && h.face.normal.y > 0.5) return { p: h.point, top: h.object.userData.top };
    if (h.object.userData.floor) return { p: h.point, floor: true };
    return null;
  }
  let hov = null;
  function hover(x, y) {
    const t = x < 0 || busy ? null : pickAt(x, y);
    if (t === hov) return; hov = t;
    canvas.style.cursor = t ? 'pointer' : 'grab';
    showTag(); kick();
  }

  /* ---------- holding, selecting, using ---------- */
  let held = null, sel = null, busy = false, heldFree = false;
  const ring = mesh(new T.TorusGeometry(1, 0.035, 6, 40), keep(new T.MeshBasicMaterial({ color: 0x2f7d5a, transparent: true, opacity: 0.9, depthWrite: false })), 0, 0.02, 0, scene);
  ring.rotation.x = Math.PI / 2; ring.visible = false; ring.renderOrder = 6;
  const Y = V(0, 1, 0);
  const offOf = (t, dx, dy) => V(dx || 0, dy || 0, 0).applyAxisAngle(Y, t.g.rotation.y);
  const ptOf = t => t.g.position.clone().add(offOf(t, t.ringDX || 0, 0.4));
  function placeRing(t) {
    if (!t) { ring.visible = false; return; }
    const p = t.home.clone().add(offOf(t, t.ringDX || 0, 0));
    ring.visible = true; ring.position.set(p.x, t.home.y + 0.025, p.z); ring.scale.setScalar(t.ringR || 0.4);
  }
  const near = p => Math.hypot(p.x - me.x, p.z - me.z) <= REACH;
  L.held = () => held; L.selected = () => sel; L.isBusy = () => busy;
  // where a thing is on screen (client pixels): used by the page's own checks
  L.screenOf = function (id, dy) {
    const t = things.get(id); if (!t) return null;
    placeCamera();
    const p = t.g.position.clone().add(offOf(t, t.ringDX || 0, dy ?? 0.3)).project(camera), r = canvas.getBoundingClientRect();
    return [Math.round(r.left + (p.x + 1) / 2 * r.width), Math.round(r.top + (1 - p.y) / 2 * r.height)];
  };
  // the thing in your hand sits low on the right of your view
  function handPose(t) {
    const tool = t.kind === 'tool';
    const p = (tool ? V(0.55, -1.25, -2.6) : t.kind === 'kit' ? V(1.4, -2.6, -4.2) : V(1.35, -1.95, -3.7)).applyQuaternion(camera.quaternion).add(camera.position);
    p.y = Math.max(p.y, 0.9);
    return { pos: p, ry: tool ? me.yaw + Math.PI / 2 + 0.45 : me.yaw, rz: tool ? -0.22 : 0 };
  }
  function poseHeld() { const h = handPose(held); held.g.position.copy(h.pos); held.g.rotation.set(0, h.ry, h.rz); }
  function toHand(t, ms) {
    heldFree = false;
    const p0 = t.g.position.clone(), ry0 = t.g.rotation.y, rz0 = t.g.rotation.z;
    return tween(ms ?? 320, k => { const h = handPose(t); t.g.position.lerpVectors(p0, h.pos, k); t.g.rotation.y = ry0 + angD(ry0, h.ry) * k; t.g.rotation.z = rz0 + (h.rz - rz0) * k; })
      .then(() => { heldFree = true; });
  }
  L.liftPos = t => (t === held ? handPose(t).pos : t.home.clone().add(t.lift || V(0, 0.9, 0.55)));
  function setBlob(t) { if (!t.blob) return; const p = t.home.clone().add(offOf(t, t.ringDX || 0, 0)); t.blob.position.set(p.x, t.home.y + 0.006, p.z); t.blob.visible = true; }

  let tapping = 0;
  async function tapAt(x, y) {
    if (busy) return;
    tapping++;
    try { await tapAt2(x, y); } finally { tapping--; }
  }
  L.isActive = () => busy || tapping > 0 || !!path || !!lt;
  async function tapAt2(x, y) {
    const P = L.P; if (!P) return;
    const t = pickAt(x, y);
    if (t && t !== held) {
      if (!near(ptOf(t))) { const ok = await walkNear(ptOf(t)); if (!ok || !near(ptOf(t)) || busy) return; }
      if (held) {
        const res = await run(() => P.apply(held, t));
        if (res === false) {
          if (t.holdable) { await swapFor(t); }
          else toast(P.cannot ? P.cannot(held, t) : `You can't use the ${held.name} on that.`);
        }
        refresh(); return;
      }
      if (t.holdable) { await pickUp(t); return; }
      await faceTo(ptOf(t)); select(t); return;
    }
    if (t && t === held) { await putDownHere(); return; }
    const s = surfAt(x, y);
    if (s && s.top !== undefined) {
      if (held) { if (!near(s.p) && !(await walkNear(s.p))) return; if (!near(s.p)) return; await placeHeld(s.p, s.top); return; }
      select(null); walkNear(s.p); return;
    }
    if (s && s.floor) { select(null); L.walkTo(s.p.x, s.p.z); return; }
    select(null);
  }
  async function run(fn) {
    busy = true; stage.classList.add('busy'); hover(-1, -1);
    let r;
    try { r = await fn(); } catch (e) { console.error(e); }
    busy = false; stage.classList.remove('busy');
    if (held && things.get(held.id) === held) await toHand(held, 300);
    refresh(); return r;
  }
  L.run = run;
  async function pickUp(t) {
    sel = null; held = t; placeRing(null); if (t.blob) t.blob.visible = false; refresh();
    busy = true; await toHand(t, 360); busy = false;
    L.sound('clink'); L.P && L.P.onPick && L.P.onPick(t); refresh();
  }
  // put what you hold down on a bench top at point p
  async function placeHeld(p, top) {
    const t = held; if (!t) return;
    const pos = V(p.x, top, p.z), right = V(Math.cos(me.yaw), 0, -Math.sin(me.yaw));
    for (let i = 0; i < 6 && crowded(pos, t); i++) pos.add(right.clone().multiplyScalar(0.7));
    held = null; heldFree = false; refresh();
    busy = true;
    await L.moveTo(t, pos.clone().add(V(0, 0.45, 0)), 0, 260, me.yaw);
    await L.moveTo(t, pos, 0, 200, me.yaw);
    busy = false;
    t.home.copy(pos); t.homeRY = me.yaw; setBlob(t); L.sound('clink');
    L.P && L.P.onDrop && L.P.onDrop(t); refresh();
  }
  function crowded(pos, t, gap) {
    for (const o of things.values()) { if (o === t || o.off) continue; const q = o.home.clone().add(offOf(o, o.ringDX || 0, 0)); if (Math.hypot(q.x - pos.x, q.z - pos.z) < (gap || 0.6)) return true; }
    return false;
  }
  // "Put it down": on the bench in front of you, or back where it came from
  async function putDownHere() {
    if (!held) return;
    const r = canvas.getBoundingClientRect();
    // to the side of your view first, so it does not stand in front of what you are working on
    const spots = [[0.82, 0.72], [0.18, 0.72], [0.82, 0.58], [0.18, 0.58], [0.5, 0.82], [0.5, 0.55], [0.5, 0.68], [0.5, 0.45]];
    let fallback = null;
    for (const [fx, fy] of spots) {
      const s = surfAt(r.left + r.width * fx, r.top + r.height * fy);
      if (!s || s.top === undefined || Math.hypot(s.p.x - me.x, s.p.z - me.z) > REACH) continue;
      if (!crowded(s.p, held, 0.9)) return placeHeld(s.p, s.top);
      fallback = fallback || s;
    }
    if (fallback) return placeHeld(fallback.p, fallback.top);
    const t = held; held = null; heldFree = false; refresh();
    busy = true; await L.moveTo(t, t.home.clone().add(V(0, 0.5, 0)), 0, 520, t.homeRY); await L.moveTo(t, t.home, 0, 220, t.homeRY); busy = false;
    setBlob(t); toast(`Put back where it was: walk to a bench and tap its top to put things down there.`);
    L.P && L.P.onDrop && L.P.onDrop(t); refresh();
  }
  L.putDown = putDownHere;
  // you are holding something and tap another thing you can pick up: put yours down beside it, then take the other
  async function swapFor(t) {
    const h = held, p = t.home.clone().add(V(Math.cos(me.yaw), 0, -Math.sin(me.yaw)).multiplyScalar(0.8));
    await placeHeld(p, t.home.y); void h;
    await pickUp(t);
  }
  function select(t) { sel = t; placeRing(t); refresh(); }
  L.select = select;
  L.drop = () => { held = null; heldFree = false; placeRing(null); };

  /* ---------- the "now" box, labels, toasts ---------- */
  const tag = $('#tag'), nowEl = $('#pNow'), toastEl = $('#toast');
  function showTag() {
    const t = hov || sel;
    if (!t) { tag.hidden = true; return; }
    tag.hidden = false; tag.innerHTML = L.fm(t.name); tag._t = t;
  }
  function placeTag() {
    const t = tag._t; if (tag.hidden || !t) return;
    const p = t.g.position.clone().add(offOf(t, t.tagDX ?? (t.tip ? t.tip / 2 : 0), (t.tagY || 1.2))).project(camera);
    if (p.z > 1) { tag.style.transform = 'translate(-9999px, 0)'; return; }
    const r = canvas.getBoundingClientRect();
    tag.style.transform = `translate(${((p.x + 1) / 2 * r.width).toFixed(1)}px, ${((1 - p.y) / 2 * r.height).toFixed(1)}px) translate(-50%, -100%)`;
  }
  let toastT = 0;
  function toast(msg) { toastEl.innerHTML = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), Math.min(7000, 2600 + msg.length * 35)); }
  L.toast = toast;

  function refresh() {
    showTag(); kick();
    const P = L.P; if (!P) return;
    const esc = s => L.fm(s);
    let h = '', acts = [];
    if (held) {
      h = `<p class="now-k">Holding</p><p class="now-t">${esc(held.name)}</p><p class="now-d">${P.holdHint ? P.holdHint(held) : 'Tap where you want to use it.'}</p>`;
      acts = (P.heldActions ? P.heldActions(held) : []).concat([{ label: 'Put it down', fn: () => putDownHere(), ghost: true }]);
    } else if (sel) {
      h = `<p class="now-k">Selected</p><p class="now-t">${esc(sel.name)}</p><p class="now-d">${P.describe ? P.describe(sel) : ''}</p>`;
      acts = P.actions ? P.actions(sel) : [];
    } else {
      h = `<p class="now-d">${P.idle || 'Tap something to pick it up or use it.'}</p><p class="now-where">${P.where || 'Reagent bottles are on the bench by the left wall, apparatus by the right wall, fume cupboards behind you. Your bench is the middle of the front row.'}</p>`;
    }
    nowEl.innerHTML = h + (acts.length ? '<div class="now-acts"></div>' : '');
    if (acts.length) {
      const box = nowEl.querySelector('.now-acts');
      acts.forEach(a => {
        const b = D.createElement('button'); b.type = 'button'; b.className = 'btn' + (a.ghost ? ' ghost' : ''); b.innerHTML = a.label; b.disabled = !!a.disabled;
        b.onclick = async () => { if (busy) return; await run(a.fn); }; box.appendChild(b);
      });
    }
  }
  L.refresh = refresh;

  /* ---------- the loop: draw only while something moves ---------- */
  const flames = new Set();
  let raf = 0, alive = 0, lastT = 0;
  // ?test: a timer drives the frames, so automated checks still run when the page is not on screen
  const nextFrame = /[?&]test\b/.test(location.search) ? f => setTimeout(() => f(performance.now()), 16) : f => requestAnimationFrame(f);
  function kick() { alive = performance.now() + 250; if (!raf) raf = nextFrame(frame); }
  L.kick = kick;
  function frame(now) {
    raf = 0; const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0.016; lastT = now;
    for (const tw of [...tweens]) { const k = Math.min(1, (now - tw.t0) / tw.ms); tw.fn(tw.e(k)); if (k >= 1) { tweens.delete(tw); tw.res(); } }
    stepBubbles(now);
    for (const t of flames) {
      if (t.flame) { const s = t.fs || [1, 1], w = 1 + Math.sin(now * 0.031 + t.home.x) * 0.04 + Math.sin(now * 0.077) * 0.03; t.flame.scale.set(s[0] * (1 + Math.sin(now * 0.05) * 0.03), s[1] * w, s[0]); }
      if (t.flameMesh) t.flameMesh.scale.y = (t.mode === 'bright' ? 1.9 : 1) * (1 + Math.sin(now * 0.04 + 1) * 0.08);
    }
    const moving = stepWalk(dt);
    placeCamera();
    if (held && heldFree && !busy) poseHeld();
    renderer.render(scene, camera); placeTag();
    if (moving || tweens.size || bubblers.size || flames.size || ptrs.size || now < alive) raf = nextFrame(frame); else lastT = 0;
  }
  function resize() {
    const w = stage.clientWidth || 2, h = stage.clientHeight || 2;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    baseFov = w / h < 0.8 ? 74 : w / h < 1.2 ? 66 : 58; camera.fov = baseFov / zoom; camera.updateProjectionMatrix();
    kick();
  }
  new ResizeObserver(resize).observe(stage); resize();
  D.addEventListener('visibilitychange', () => { if (!D.hidden) kick(); });
  canvas.addEventListener('webglcontextlost', e => e.preventDefault());
  canvas.addEventListener('webglcontextrestored', kick);
  L.ready = true;
})();
