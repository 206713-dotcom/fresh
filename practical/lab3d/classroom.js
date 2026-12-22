/* Fresh Practical: a school science lab, the same room for Chemistry and Biology.
   window.ROOM_IS says which one: { subject, wall, door, store, apparatus, posters(kit, poster) }.
   Three student benches, a store on the left wall, apparatus at the back, windows on the right. */
(function () {
  'use strict';
  const T = window.THREE, D = document, W = window.WORLD; if (!W || W.noGL) return;
  const O = window.ROOM_IS, BIO = O.subject === 'biology';
  W.begin({ x0: -62, x1: 62, z0: -48, z1: 48, H: 31 });
  const { ROOM, TOP, V, C, P, room, solids } = W, { plane, basic, std, tex, speckle, rnd, FONT, ao, doors, slab, stool, gasTap, sink, sign, strip, pendant, beam, floorOf, wall, ceiling, skirting, skyTex, door } = W.kit;

  (function shell() {
    const w = ROOM.x1 - ROOM.x0, d = ROOM.z1 - ROOM.z0, H = ROOM.H;
    const ft = tex(512, 512, (g, a, b) => { g.fillStyle = '#bdbcae'; g.fillRect(0, 0, a, b); speckle(g, a, b, 5200, ['rgba(120,124,112,.32)', 'rgba(255,255,255,.5)', 'rgba(150,160,140,.35)', 'rgba(90,96,88,.22)'], 2); g.strokeStyle = 'rgba(80,86,76,.4)'; g.lineWidth = 2; g.strokeRect(0, 0, a, b); }, { repeat: [w / 12, d / 12] });
    ft.anisotropy = 8; floorOf(ft);
    wall('z0', O.wall || '#7f9f86'); wall('z1', '#f2efe4'); wall('x0', '#f2efe4');
    const L = []; for (let i = -2; i <= 2; i++) for (let j = -2; j < 2; j++) L.push([i * 24.8, j * 24 + 12]); ceiling(L);
    // window wall on the right: real openings, so the sun comes through them
    const x = ROOM.x1, sill = 11, head = 27, wins = [-33, -11, 11, 33], ww = 15;
    P.box(1.6, sill, d, x + 0.8, sill / 2, 0, 0xefeee7).box(1.6, H - head, d, x + 0.8, (H + head) / 2, 0, 0xefeee7);
    let z = ROOM.z0; wins.concat([null]).forEach(c => { const z1 = c === null ? ROOM.z1 : c - ww / 2; P.box(1.6, head - sill, z1 - z, x + 0.8, (sill + head) / 2, (z + z1) / 2, 0xefeee7); z = c + ww / 2; });
    wins.forEach(c => {
      const y = (sill + head) / 2, h = head - sill, F = 0xf6f7f5;
      P.box(1.9, 0.35, ww + 0.6, x + 0.5, sill, c, F, 'satin').box(0.5, h, 0.4, x + 0.6, y, c - ww / 2 + 0.2, F, 'satin').box(0.5, h, 0.4, x + 0.6, y, c + ww / 2 - 0.2, F, 'satin').box(0.5, h, 0.35, x + 0.6, y, c, F, 'satin').box(0.5, 0.4, ww, x + 0.6, head - 0.2, c, F, 'satin').box(0.4, 0.28, ww, x + 0.6, y + 3, c, F, 'satin');
      P.box(0.5, 2.6, ww + 0.8, x - 0.35, head - 0.4, c, 0xe9ebe4);      // rolled-up blind
    });
    wins.forEach(c => beam(x - 0.3, c, ww - 1.5, sill + 0.6, head - 1));
    // outside
    plane(210, 90, basic({ map: skyTex() }), x + 46, 24, 0, -Math.PI / 2).userData.mir = true;
    skirting(0x5f7a69);
  })();

  /* three island benches, long enough for a whole class */
  const BENCH = W.BENCH = [-28, 0, 28].map((x, i) => ({ x, z: 3, i }));
  BENCH.forEach((b, i) => {
    const z0 = -16, z1 = 22, w = 13;
    slab(b.x - w / 2, b.x + w / 2, z0, z1, TOP, `bench ${i + 1}`, { bench: i });
    P.box(6.8, 7.6, z1 - z0 - 1.6, b.x, 4.9, b.z, C.white, 'satin').box(6.2, 1.1, z1 - z0 - 2.2, b.x, 0.55, b.z, C.kick);
    doors(b.x - 3.4, b.z, z1 - z0 - 2, 1.2, 8.4, -1, 0, 8, O.door); doors(b.x + 3.4, b.z, z1 - z0 - 2, 1.2, 8.4, 1, 0, 8, O.door);
    [z0 + 0.7, z1 - 0.7].forEach(z => P.box(w - 0.6, 8.5, 0.5, b.x, 4.25, z, C.oak, 'satin'));
    pendant(b.x, 24.6, b.z, 30);
    [-9, 3, 13].forEach(z => gasTap(b.x, z));
    sink(b.x, 19, 4.4, 3.4, 0, -1, b.x, 21);
    for (let k = 0; k < 4; k++) { stool(b.x - 4.95, -11.5 + k * 9); stool(b.x + 4.95, -11.5 + k * 9); }
    solids.push([b.x - w / 2, b.x + w / 2, z0, z1]); ao(b.x, b.z, 8, z1 - z0);
    const nt = tex(128, 128, g => { g.fillStyle = '#203e32'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#e4eeb2'; g.font = `800 84px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i + 1, 64, 70); });
    plane(2.2, 2.2, basic({ map: nt, transparent: true }), b.x, 5.6, z1 + 0.02, 0); plane(2.2, 2.2, basic({ map: nt, transparent: true }), b.x, 5.6, z0 - 0.02, Math.PI);
  });

  (function front() {
    const z = ROOM.z0;
    // whiteboard
    P.box(31, 13.6, 0.4, 0, 17, z + 0.2, 0xc9cfcb, 'metal').box(28, 0.3, 1, 0, 10, z + 0.7, 0xc9cfcb, 'metal');
    const c = D.createElement('canvas'); c.width = 1024; c.height = 432; const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8;
    plane(30, 12.65, std({ map: t, roughness: 0.25, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.35, envMapIntensity: 0.5 }), 0, 17, z + 0.42);
    [[0xc0392b, -4], [0x1d3b8f, -2.6], [0x2f7d5a, -1.2]].forEach(([k, x]) => P.cyl(0.14, 0.14, 1.2, x, 10.3, z + 0.8, k, 'satin', { rz: Math.PI / 2 }));
    W.board = function (title, lines) {
      const g = c.getContext('2d'), a = c.width, b = c.height, H = '"Segoe Print", "Bradley Hand", "Comic Sans MS", cursive';
      g.fillStyle = '#fdfdfb'; g.fillRect(0, 0, a, b);
      g.fillStyle = '#1d3b8f'; let s = 58; do { g.font = `700 ${s}px ${H}`; s -= 2; } while (g.measureText(title).width > a - 90); g.fillText(title, 44, 84);
      const tw = g.measureText(title).width; g.strokeStyle = '#c0392b'; g.lineWidth = 4; g.beginPath(); g.moveTo(44, 104); g.quadraticCurveTo(44 + tw / 2, 97, 44 + tw, 106); g.stroke();
      let y = 158;
      lines.forEach(l => { g.fillStyle = l[0] === '!' ? '#c0392b' : '#23332b'; const s2 = l.replace(/^!/, ''); let q = 31; do { g.font = `400 ${q}px ${H}`; q--; } while (g.measureText(s2).width > a - 90 && q > 16); g.fillText(s2, 44, y); y += 47; });
      t.needsUpdate = true; if (W.kick) W.kick();
    };
    // periodic table with the real symbols
    const EL = 'H,,,,,,,,,,,,,,,,,He|Li,Be,,,,,,,,,,,B,C,N,O,F,Ne|Na,Mg,,,,,,,,,,,Al,Si,P,S,Cl,Ar|K,Ca,Sc,Ti,V,Cr,Mn,Fe,Co,Ni,Cu,Zn,Ga,Ge,As,Se,Br,Kr|Rb,Sr,Y,Zr,Nb,Mo,Tc,Ru,Rh,Pd,Ag,Cd,In,Sn,Sb,Te,I,Xe|Cs,Ba,La,Hf,Ta,W,Re,Os,Ir,Pt,Au,Hg,Tl,Pb,Bi,Po,At,Rn|Fr,Ra,Ac,Rf,Db,Sg,Bh,Hs,Mt,Ds,Rg,Cn,Nh,Fl,Mc,Lv,Ts,Og'.split('|').map(r => r.split(','));
    const first = [1, 3, 11, 19, 37, 55, 87];
    const pt = tex(1152, 620, (g, a, b) => {
      g.fillStyle = '#fbfaf4'; g.fillRect(0, 0, a, b); g.fillStyle = '#203e32'; g.font = `800 40px ${FONT}`; g.fillText('The Periodic Table', 36, 58);
      EL.forEach((r, j) => {
        let k = first[j];
        r.forEach((s, i) => {
          if (!s) return; const x = 36 + i * 60, y = 84 + j * 74;
          g.fillStyle = s === 'H' ? '#f3efd0' : i === 0 ? '#f2b7a5' : i === 1 ? '#f6d199' : i < 12 ? '#e7dcc0' : i === 17 ? '#d7c4ea' : i === 16 ? '#a8d3e9' : '#cfe3a8'; g.fillRect(x, y, 56, 70);
          g.fillStyle = '#1d2b24'; g.textAlign = 'center'; g.font = `700 27px ${FONT}`; g.fillText(s, x + 28, y + 45); g.font = `500 13px ${FONT}`; g.fillText(k, x + 28, y + 17); g.textAlign = 'left';
          k++; if (j === 5 && i === 2) k = 72; if (j === 6 && i === 2) k = 104;
        });
      });
    });
    P.box(23.4, 12.8, 0.2, -34, 17.5, z + 0.1, 0x6a5338, 'satin'); plane(22.8, 12.2, basic({ map: pt }), -34, 17.5, z + 0.22);
    // clock, showing the real time
    const ck = tex(256, 256, g => {
      g.fillStyle = '#fdfdfb'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.fillStyle = '#222b26';
      const bar = (q, x, y, w, h) => { g.save(); g.translate(128, 128); g.rotate(q); g.fillRect(x, y, w, h); g.restore(); };
      for (let i = 0; i < 60; i++) { const big = i % 5 === 0; bar(i * Math.PI / 30, big ? -3 : -1, -114, big ? 6 : 2, big ? 20 : 9); }
      const d = new Date(); bar((d.getHours() % 12 + d.getMinutes() / 60) * Math.PI / 6, -4.5, -58, 9, 70); bar(d.getMinutes() * Math.PI / 30, -3, -88, 6, 100);
    });
    P.cyl(2, 2, 0.4, 0, 27.2, z + 0.2, 0x2c3a33, 'satin', { rx: Math.PI / 2, n: 32 }); const cm = new T.Mesh(new T.CircleGeometry(1.8, 32), basic({ map: ck })); cm.position.set(0, 27.2, z + 0.43); room.add(cm);
    // teacher's desk, computer, books
    slab(-10, 10, -38, -32, 7.8, "the teacher's desk");
    P.box(18.6, 6.4, 0.5, 0, 4.2, -32.6, C.oak, 'satin').box(5, 7, 5, -7, 3.8, -35, C.oak, 'satin').box(5, 7, 5, 7, 3.8, -35, C.oak, 'satin');
    P.box(5.2, 3.2, 0.2, -5, 11, -36.4, 0x22282b, 'satin', 0.12).box(0.5, 1.5, 0.4, -5, 8.6, -36.6, 0x22282b).box(2, 0.12, 1.4, -5, 7.86, -36.4, 0x22282b).box(3.4, 0.12, 1.1, -5, 7.86, -34.3, 0xd9ddda, 'satin', 0.1);
    let y = 7.8; [[0x2f7d5a, 0.5], [0xc9a227, 0.42], [0x2b6cb0, 0.5], [0xa33d2e, 0.36]].forEach(([k, h], i) => { P.box(2.5, h, 3.2, 6.2, y + h / 2, -35, k, 'satin', 0.1 * (i - 1.5)); y += h; });
    solids.push([-10, 10, -38, -32]); ao(0, -35, 18, 5);
    const ch = 0x2e4a3e; P.box(3.4, 0.5, 3.2, 0, 4.8, -41.6, ch, 'satin').box(3.4, 3.8, 0.4, 0, 7.8, -43.2, ch, 'satin').cyl(0.25, 0.25, 4, 0, 2.6, -41.6, C.steel, 'metal').cyl(1.7, 1.8, 0.3, 0, 0.4, -41.6, C.dark); ao(0, -41.6, 3, 3); solids.push([-1.4, 1.4, -43.2, -40.4]);
  })();

  /* fume cupboards: front right */
  const FUME = W.FUME = [];
  [32, 47].forEach((x, i) => {
    const z = ROOM.z0, w = 14, d = 7;
    P.box(w, 8.4, d - 0.6, x, 4.7, z + d / 2 - 0.3, C.white, 'satin').box(w - 0.6, 0.6, d - 1.2, x, 0.3, z + d / 2 - 0.3, C.kick); doors(x, z + d - 0.6, w - 0.4, 1, 8.2, 0, 1, 4);
    slab(x - w / 2, x + w / 2, z, z + d, TOP, `fume cupboard ${i + 1}`, { fume: true });
    P.box(0.5, 12, d - 0.4, x - w / 2 + 0.25, 15, z + d / 2 - 0.2, C.white, 'satin').box(0.5, 12, d - 0.4, x + w / 2 - 0.25, 15, z + d / 2 - 0.2, C.white, 'satin').box(w - 1, 12, 0.3, x, 15, z + 0.3, 0xe5e2d6, 'satin');
    P.box(w, 5, d, x, 23.5, z + d / 2, C.white, 'satin').cyl(1.4, 1.4, 5.5, x, 28.5, z + 3.4, C.steel, 'metal');
    for (let k = 0; k < 7; k++) P.box(w - 3, 0.12, 0.1, x, 11.4 + k * 0.35, z + 0.5, 0xb8b6aa);
    P.box(w - 1, 0.35, 0.25, x, 17.2, z + d - 0.3, C.steel, 'metal').box(1.6, 0.9, 0.1, x + 4.4, 22.4, z + d + 0.02, 0x29332e, 'satin').box(0.3, 0.3, 0.12, x + 4, 22.4, z + d + 0.08, 0x4fd67a, 'satin').box(0.3, 0.3, 0.12, x + 4.8, 22.4, z + d + 0.08, 0xe05b45, 'satin');
    FUME.push({ x, z: z + 3.5 }); solids.push([x - w / 2, x + w / 2, z, z + d]); ao(x, z + d / 2, w - 1, d);
  });
  const sash = std({ color: 0xdfeef0, transparent: true, opacity: 0.16, roughness: 0.05, depthWrite: false, envMapIntensity: 1.4 });
  FUME.forEach(f => { plane(13, 3.8, sash, f.x, 19.2, ROOM.z0 + 6.75, 0).renderOrder = 8; });
  sign('Fume cupboards', 39.5, 28.4, ROOM.z0 + 7.1, 0, 16, { sub: 'Toxic or fuming chemicals stay in here' });

  /* chemical store: the whole left wall */
  const STORE = W.STORE = { x: ROOM.x0, z0: -30, z1: 34, rows: [TOP, 13.4, 17.2] };
  (function store() {
    const { z0, z1 } = STORE, len = z1 - z0, zc = (z0 + z1) / 2, x = ROOM.x0;
    slab(x, x + 6.6, z0, z1, TOP, `the ${(O.store || 'chemical store').toLowerCase()} bench`);
    P.box(5.8, 7.6, len - 0.4, x + 2.9, 4.8, zc, C.white, 'satin').box(5.2, 1, len - 1, x + 2.9, 0.5, zc, C.kick); doors(x + 5.8, zc, len - 0.6, 1.2, 8.4, 1, 0, 16);
    [13.4, 17.2].forEach(y => P.box(3, 0.3, len, x + 1.5, y - 0.15, zc, C.oak, 'satin').box(0.12, 0.7, len, x + 3.02, y - 0.2, zc, C.oakD, 'satin'));
    for (let i = 0; i <= 8; i++) P.box(3, 12, 0.3, x + 1.5, TOP + 6, z0 + len * i / 8, C.oakD, 'satin');
    P.box(3.4, 0.4, len + 0.4, x + 1.7, 21.2, zc, C.oak, 'satin');
    P.box(0.1, 12, len, x + 0.06, 15, zc, O.back || 0x9db39c);
    [13.2, 17, 20.95].forEach(y => strip(x + 1.1, y - 0.08, zc, len - 0.6, Math.PI / 2, 3.6));
    solids.push([x, x + 6.6, z0, z1]); ao(x + 3, zc, 6, len);
    sign(O.store || 'Chemical store', x + 0.2, 26.5, zc, Math.PI / 2, 26, { h: 3.6 });
  })();

  /* apparatus: the back wall */
  const KIT = W.KIT = { z: ROOM.z1, x0: -52, x1: 36, rows: [TOP, 14.6] };
  (function apparatus() {
    const { x0, x1 } = KIT, len = x1 - x0, xc = (x0 + x1) / 2, z = ROOM.z1;
    slab(x0, x1, z - 6.6, z, TOP, 'the apparatus bench');
    P.box(len - 0.4, 7.6, 5.8, xc, 4.8, z - 2.9, C.white, 'satin').box(len - 1, 1, 5.2, xc, 0.5, z - 2.9, C.kick); doors(xc, z - 5.8, len - 0.6, 1.2, 8.4, 0, -1, 22);
    P.box(len, 0.3, 4, xc, 14.45, z - 2, C.oak, 'satin').box(len, 0.7, 0.12, xc, 14.4, z - 4.02, C.oakD, 'satin');
    for (let i = 0; i <= 8; i++) P.box(0.3, 10.6, 4, x0 + len * i / 8, TOP + 5.3, z - 2, C.oakD, 'satin');
    P.box(len + 0.4, 0.4, 4.3, xc, 19.7, z - 2.1, C.oak, 'satin');
    P.box(len, 10.6, 0.1, xc, 14.3, z - 0.06, O.back || 0x9db39c);
    strip(xc, 14.22, z - 1.1, len - 0.6, Math.PI, 5); strip(xc, 19.42, z - 1.1, len - 0.6, Math.PI, 4.6);
    solids.push([x0, x1, z - 6.6, z]); ao(xc, z - 3, len, 6);
    sign('Apparatus', xc, 25, z - 0.2, Math.PI, 26, { h: 3.6 });
  })();

  /* under the windows: side bench with sinks and plants */
  (function side() {
    const x = ROOM.x1, z0 = -30, z1 = 40, len = z1 - z0, zc = (z0 + z1) / 2;
    slab(x - 6.4, x, z0, z1, TOP, 'the bench by the windows');
    P.box(5.6, 7.6, len - 0.4, x - 2.8, 4.8, zc, C.white, 'satin').box(5, 1, len - 1, x - 2.8, 0.5, zc, C.kick); doors(x - 5.6, zc, len - 0.6, 1.2, 8.4, -1, 0, 18);
    [-16, 26].forEach(z => sink(x - 3.2, z, 3.6, 5.2, -1, 0, x - 1, z));
    [[-5, 1], [8, 1.2], [36, 0.9]].forEach(([z, s]) => { P.cyl(0.8 * s, 0.6 * s, 1.3 * s, x - 1.6, TOP + 0.65 * s, z, 0xb8683f); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.35 + (i % 4) * 0.24; P.ball(0.55 * s, x - 1.6 + Math.cos(a) * r * s, TOP + (1.6 + (i % 5) * 0.34) * s, z + Math.sin(a) * r * s, [0x4b8a4e, 0x3d7544, 0x67a35c][i % 3], 'matte', 0.7); } });
    solids.push([x - 6.4, x, z0, z1]); ao(x - 3, zc, 6, len);
  })();

  /* door, coats, fire safety, posters */
  (function extras() {
    const z = ROOM.z1, x = 49;
    door(x, z - 0.1, Math.PI, { c: 0x2f5a48, to: '../hall/#' + O.subject, name: 'the hallway' }); sign('Hallway', x, 25.4, z - 0.2, Math.PI, 10, { h: 2.4 });
    const poster = (w, h, X, Y, Z, ry, paint) => plane(w, h, basic({ map: tex(512, Math.round(512 * h / w), paint) }), X, Y, Z, ry);
    poster(8, 11, 19.6, 17.4, ROOM.z0 + 0.2, 0, (g, a, b) => {
      g.fillStyle = '#fcfbf5'; g.fillRect(0, 0, a, b); g.fillStyle = '#b5402e'; g.fillRect(0, 0, a, 92); g.fillStyle = '#fff'; g.font = `800 50px ${FONT}`; g.textAlign = 'center'; g.fillText('Lab safety', a / 2, 64); g.textAlign = 'left';
      ['Wear eye protection', 'Tie long hair back', 'Never taste a chemical', 'Yellow flame when waiting', 'Point tubes away from people', 'Report breakages at once', 'Wash your hands after'].forEach((s, i) => { g.fillStyle = '#486e57'; g.beginPath(); g.arc(52, 152 + i * 74, 17, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = `800 22px ${FONT}`; g.fillText(i + 1, 46, 160 + i * 74); g.fillStyle = '#23332b'; g.font = `600 29px ${FONT}`; g.fillText(s, 84, 162 + i * 74); });
    });
    // flame colours, for the wall by the store
    poster(9, 11, ROOM.x0 + 0.2, 17, 41, Math.PI / 2, (g, a, b) => {
      g.fillStyle = '#17221d'; g.fillRect(0, 0, a, b); g.fillStyle = '#e4eeb2'; g.font = `800 48px ${FONT}`; g.textAlign = 'center'; g.fillText('Flame tests', a / 2, 70);
      [['Li⁺', 'red', '#e8213a'], ['Na⁺', 'yellow', '#ffc21a'], ['K⁺', 'lilac', '#b98bea'], ['Ca²⁺', 'orange-red', '#f4552a'], ['Ba²⁺', 'light green', '#a5e06a'], ['Cu²⁺', 'blue-green', '#22c3a6']].forEach(([s, n, c], i) => {
        const X = a / 6 + (i % 3) * a / 3, Y = 210 + Math.floor(i / 3) * 235, r = g.createLinearGradient(0, Y - 95, 0, Y + 45); r.addColorStop(0, c + '00'); r.addColorStop(0.35, c); r.addColorStop(1, '#5fa8ff'); g.fillStyle = r;
        g.beginPath(); g.moveTo(X, Y - 95); g.bezierCurveTo(X + 52, Y - 10, X + 34, Y + 45, X, Y + 45); g.bezierCurveTo(X - 34, Y + 45, X - 52, Y - 10, X, Y - 95); g.fill();
        g.fillStyle = '#fff'; g.font = `700 32px ${FONT}`; g.fillText(s, X, Y + 86); g.fillStyle = '#cfe0d3'; g.font = `500 24px ${FONT}`; g.fillText(n, X, Y + 116);
      });
    });
    // lab coats on hooks
    const cx = ROOM.x0 + 0.4; P.box(0.4, 0.8, 11, cx, 15.8, -40, C.oakD, 'satin');
    for (let i = 0; i < 5; i++) { const cz = -44.4 + i * 2.2; P.box(0.9, 7, 1.7, cx + 0.6, 11.6, cz, 0xf7f7f3).box(0.7, 6.2, 0.45, cx + 0.7, 12, cz - 0.95, 0xefefea, 'matte', 0, 0, 0.06).box(0.7, 6.2, 0.45, cx + 0.7, 12, cz + 0.95, 0xefefea, 'matte', 0, 0, -0.06).cyl(0.1, 0.1, 0.8, cx + 0.4, 15.6, cz, C.steel, 'metal', { rz: Math.PI / 2 }); }
    // fire extinguisher, blanket, bin, projector
    P.cyl(0.85, 0.85, 4, 41.2, 4.2, z - 1.3, 0xc23127, 'satin').ball(0.85, 41.2, 6.2, z - 1.3, 0xc23127, 'satin', 0.6).cyl(0.2, 0.25, 0.8, 41.2, 6.9, z - 1.3, 0x222222).box(1.3, 0.2, 0.3, 41.2, 7.3, z - 1.3, 0x222222).box(2.4, 3.6, 0.9, 41.2, 13, z - 0.5, 0xc23127, 'satin').box(1.6, 0.6, 0.1, 41.2, 13.4, z - 1, 0xffffff);
    P.cyl(1.7, 1.4, 5, -16, 2.5, ROOM.z0 + 3, 0x4c5a52, 'satin', { n: 22 }).cyl(1.72, 1.72, 0.3, -16, 5, ROOM.z0 + 3, 0x39443e, 'satin', { n: 22 }); ao(-16, ROOM.z0 + 3, 3, 3); solids.push([-17.6, -14.4, ROOM.z0, ROOM.z0 + 4.6]);
    P.box(4, 1.3, 3.2, 0, 28.6, -20, 0xe9ebe8, 'satin').cyl(0.2, 0.2, 1.8, 0, 30, -20, C.steel, 'metal').cyl(0.5, 0.5, 0.3, 0.8, 28.6, -21.7, 0x222a2e, 'satin', { rx: Math.PI / 2 });
  })();
  W.go({ x: 49, z: 38, yaw: 0.62, pitch: -0.1 });
})();
