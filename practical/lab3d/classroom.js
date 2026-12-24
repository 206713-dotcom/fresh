/* Fresh Practical: a school science lab, the same room for Chemistry and Biology.
   window.ROOM_IS says which one: { subject, wall, door, store, apparatus, posters(kit, poster) }.
   Three student benches, a store on the left wall, apparatus at the back, windows on the right. */
(function () {
  'use strict';
  const T = window.THREE, D = document, W = window.WORLD; if (!W || W.noGL) return;
  const O = window.ROOM_IS, BIO = O.subject === 'biology';
  W.begin({ x0: -62, x1: 62, z0: -48, z1: 48, H: 31 });
  const { ROOM, TOP, V, C, P, room, solids } = W, { plane, basic, std, tex, speckle, rnd, FONT, ao, doors, slab, stool, gasTap, sink, sign, strip, pendant, additive, poolT, beam, floorOf, wall, ceiling, skirting, skyTex, door, plant } = W.kit;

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
    plane(210, 90, basic({ map: skyTex() }), x + 46, 24, 0, -Math.PI / 2).userData.mir = V(3, 0, 0);      // its reflection stands a little further back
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

  // plant and animal cells side by side (biology)
  function cells(g, a, b) {
    g.fillStyle = '#fbfaf2'; g.fillRect(0, 0, a, b); g.fillStyle = '#7a4a22'; g.font = `800 40px ${FONT}`; g.fillText('Animal cell', 60, 62); g.fillText('Plant cell', 640, 62);
    const org = (x, y, r) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#e2824a'; g.beginPath(); g.ellipse(0, 0, 26, 12, 0, 0, 7); g.fill(); g.restore(); }, nuc = (x, y) => { g.fillStyle = '#b06a9a'; g.beginPath(); g.arc(x, y, 46, 0, 7); g.fill(); g.fillStyle = '#7d3f70'; g.beginPath(); g.arc(x + 8, y + 8, 14, 0, 7); g.fill(); };
    const box = (x, y, w, h, r, f, s, l) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (f) { g.fillStyle = f; g.fill(); } g.strokeStyle = s; g.lineWidth = l; g.stroke(); };
    g.fillStyle = '#f8d3c2'; g.strokeStyle = '#c9785a'; g.lineWidth = 6; g.beginPath(); g.ellipse(250, 340, 180, 190, 0, 0, 7); g.fill(); g.stroke(); nuc(240, 330); org(140, 280, 0.5); org(330, 450, -0.4); org(180, 460, 0.9); org(350, 250, 1.2);
    box(610, 120, 300, 440, 26, '#e3efc6', '#6f9a45', 16); box(624, 134, 272, 412, 18, null, '#c9785a', 4); box(690, 230, 140, 210, 40, '#cfe6ef', '#86b3c4', 4); nuc(685, 495);
    [[660, 180], [740, 170], [850, 190], [865, 290], [860, 400], [850, 500], [655, 290], [655, 380]].forEach(([x, y]) => { g.fillStyle = '#4b9a3f'; g.beginPath(); g.ellipse(x, y, 25, 15, 0.4, 0, 7); g.fill(); }); org(775, 505, 0.2);
    g.font = `600 24px ${FONT}`; [['nucleus', 286, 330, 428, 290], ['cytoplasm', 370, 370, 428, 370], ['cell membrane', 416, 420, 428, 450], ['cell wall', 918, 170, 950, 170], ['chloroplast', 888, 290, 950, 270], ['vacuole', 826, 340, 950, 370], ['cell membrane', 894, 440, 950, 470]].forEach(([t, x, y, X, Y]) => { g.strokeStyle = '#3a2a20'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); g.fillStyle = '#2c211a'; g.fillText(t, X + 6, Y + 9); });
  }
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
    P.box(23.4, 12.8, 0.2, -34, 17.5, z + 0.1, 0x6a5338, 'satin'); plane(22.8, 12.2, basic({ map: BIO ? tex(1152, 620, cells) : pt }), -34, 17.5, z + 0.22);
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

  /* big models hanging from the ceiling at the front of the room */
  (function hanging() {
    const S = (r, x, y, z, c) => P.add(new T.SphereGeometry(r, 12, 9), W.mat4(x, y, z), c, 'satin'), up = V(0, 1, 0), rod = (a, b, r, c) => { const e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(up, b.clone().sub(a).normalize())), m = a.clone().lerp(b, 0.5); P.add(new T.CylinderGeometry(r, r, a.distanceTo(b), 7), W.mat4(m.x, m.y, m.z, e.x, e.y, e.z), c, 'satin'); };
    const wire = (x, y, z) => P.cyl(0.025, 0.025, ROOM.H - y, x, (ROOM.H + y) / 2, z, 0x8a9094, 'metal', { n: 5 }), turn = (p, q) => p.applyEuler(q);
    if (!BIO) {
      // C60: every carbon joined to its three neighbours
      const f = (1 + Math.sqrt(5)) / 2, pts = [], c0 = V(-19, 25.2, -27), tilt = new T.Euler(0.35, 0.5, 0.2);
      [[0, 1, 3 * f], [1, 2 + f, 2 * f], [f, 2, 2 * f + 1]].forEach(b => { for (let i = 0; i < 8; i++) { if (!b[0] && i & 1) continue; const v = [b[0] * (i & 1 ? -1 : 1), b[1] * (i & 2 ? -1 : 1), b[2] * (i & 4 ? -1 : 1)]; for (let k = 0; k < 3; k++) pts.push(V(v[k], v[(k + 1) % 3], v[(k + 2) % 3])); } });
      const at = pts.map(p => turn(p.clone(), tilt).multiplyScalar(0.64).add(c0)); at.forEach(p => S(0.3, p.x, p.y, p.z, 0x2c3133)); pts.forEach((p, i) => pts.forEach((q, j) => { if (j > i && p.distanceTo(q) < 2.1) rod(at[i], at[j], 0.1, 0xc9d86a); })); wire(c0.x, c0.y + 3.1, c0.z);
      // sodium chloride: a giant ionic lattice
      const c1 = V(18, 25.4, -27), q = new T.Euler(0.42, 0.62, 0), L = (i, j, k) => turn(V(i, j, k).multiplyScalar(1.75), q).add(c1);
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) { const p = L(i, j, k), cl = (i + j + k) & 1; S(cl ? 0.72 : 0.44, p.x, p.y, p.z, cl ? 0x6cc04a : 0x8a5cc9); [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(d => { if (i + d[0] < 2 && j + d[1] < 2 && k + d[2] < 2) rod(p, L(i + d[0], j + d[1], k + d[2]), 0.09, 0xd5dadd); }); } const t = L(-1, 1, -1); wire(c1.x, Math.min(c1.y + 2.6, t.y + 2), c1.z);
    } else {
      // DNA along the front of the room, and blood cells
      const x0 = -25, n = 44, B = [[0xe5533d, 0x3f9b4f], [0x3b7fd0, 0xf0b52a]]; let last = null;
      for (let i = 0; i < n; i++) { const a = i * 0.36, x = x0 + i * 0.52, p = [0, 1].map(s => V(x, 25.4 + Math.sin(a + s * Math.PI) * 2, -27 + Math.cos(a + s * Math.PI) * 2)), k = B[(i * 7) % 5 > 2 ? 1 : 0], m = p[0].clone().lerp(p[1], 0.5); p.forEach((v, s) => { S(0.4, v.x, v.y, v.z, s ? 0x2f5a48 : 0xf2efe2); if (last) rod(last[s], v, 0.24, s ? 0x2f5a48 : 0xf2efe2); if (i % 2) rod(v, m, 0.15, k[s]); }); last = p; } [x0 + 2, x0 + 20.6].forEach(x => wire(x, 26, -27));
      [[15, 26, -28, 0.5, 0.3], [18.6, 24.6, -26, 1.2, 0.9], [21.6, 26.6, -29, 0.2, 1.4], [16.6, 23.6, -30, 0.9, 2]].forEach(([x, y, z, a, b]) => { P.add(new T.LatheGeometry([[0, 0.16], [0.6, 0.2], [1.15, 0.46], [1.5, 0.34], [1.6, 0], [1.5, -0.34], [1.15, -0.46], [0.6, -0.2], [0, -0.16]].map(v => new T.Vector2(v[0], v[1])).reverse(), 26), W.mat4(x, y, z, a, 0, b), 0xc8322c, 'satin'); wire(x, y + 0.3, z); });
    }
  })();

  /* fume cupboards: front right */
  const FUME = W.FUME = [];
  (BIO ? [] : [32, 47]).forEach((x, i) => {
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
  if (!BIO) sign('Fume cupboards', 39.5, 28.4, ROOM.z0 + 7.1, 0, 16, { sub: 'Toxic or fuming chemicals stay in here' });
  // biology has an aquarium and shelves of plants there instead
  else (function living() {
    const z = ROOM.z0, x = 39.5, w = 29; P.box(w, 8.4, 6, x, 4.7, z + 3, C.white, 'satin').box(w - 0.6, 0.6, 5.4, x, 0.3, z + 3, C.kick); doors(x, z + 6, w - 0.4, 1, 8.2, 0, 1, 8, O.door); slab(x - w / 2, x + w / 2, z, z + 6.4, TOP, 'the plant bench'); solids.push([x - w / 2, x + w / 2, z, z + 6.4]); ao(x, z + 3, w, 6);
    const ax = x + 6.5, aw = 14, ah = 7.4, water = tex(1024, 540, (g, a, b) => {
      const r = g.createLinearGradient(0, 0, 0, b); r.addColorStop(0, '#9be4ee'); r.addColorStop(0.5, '#3fb0cf'); r.addColorStop(1, '#17678f'); g.fillStyle = r; g.fillRect(0, 0, a, b); g.fillStyle = 'rgba(255,255,255,.13)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(80 + i * 110, 0); g.lineTo(130 + i * 110, 0); g.lineTo(60 + i * 100, b); g.lineTo(-10 + i * 100, b); g.fill(); }
      g.fillStyle = '#d9c08a'; g.beginPath(); g.moveTo(0, b); for (let i = 0; i <= 20; i++) g.lineTo(i * a / 20, b - 48 - Math.sin(i * 1.3) * 12); g.lineTo(a, b); g.fill();
      for (let i = 0; i < 26; i++) { const X = 40 + (i * 379) % 950, h = 120 + (i * 67) % 230; g.strokeStyle = ['#2f8a4a', '#4fae52', '#1f7044'][i % 3]; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(X, b - 40); g.bezierCurveTo(X + 36, b - h * 0.4, X - 36, b - h * 0.7, X + 14, b - h); g.stroke(); } });
    plane(aw - 0.3, ah - 0.4, basic({ map: water }), ax, TOP + ah / 2 + 0.2, z + 1, 0).userData.mir = true; P.box(aw, 0.4, 5, ax, TOP + 0.2, z + 3, 0x24302b, 'satin').box(aw, 0.7, 5, ax, TOP + ah + 0.4, z + 3, 0x24302b, 'satin'); [-1, 1].forEach(s => P.box(0.18, ah, 5, ax + s * aw / 2, TOP + ah / 2 + 0.3, z + 3, 0xdff2f2, 'glass'));
    plane(aw, ah, std({ color: 0xbfeaf2, transparent: true, opacity: 0.16, roughness: 0.04, depthWrite: false, envMapIntensity: 1.5 }), ax, TOP + ah / 2 + 0.3, z + 5.5, 0).renderOrder = 8; plane(aw + 8, 14, additive({ map: poolT, color: 0x58c8e0, opacity: 0.35 }), ax, 0.04, z + 11, 0, -Math.PI / 2).renderOrder = 2;
    // the fish swim only while the room is being drawn, so they cost nothing when nothing moves
    const fish = []; for (let i = 0; i < 7; i++) { const g = new T.Group(), q = W.Parts(), k = [0xf08a24, 0xf2c230, 0xe8503a, 0x4a7fe0][i % 4]; q.add(new T.SphereGeometry(1, 14, 10), W.mat4(0, 0, 0, 0, 0, 0, 0.55, 0.32, 0.14), k, 'satin').add(new T.ConeGeometry(0.3, 0.5, 4), W.mat4(-0.7, 0, 0, 0, 0, -Math.PI / 2, 1, 1, 0.3), k, 'satin').ball(0.05, 0.34, 0.08, 0.12, 0x111111, 'satin'); q.mesh(g, false); g.position.set(ax, TOP + 2 + (i * 1.7) % 5, z + 2.4 + (i % 3) * 0.8); g.scale.setScalar(0.8 + (i % 3) * 0.25); W.scene.add(g); fish.push(g); }
    W.after.push(() => { const t = performance.now() / 1000; fish.forEach((g, i) => { const p = t * (0.18 + i * 0.03) + i * 2; g.position.x = ax + Math.sin(p) * (aw / 2 - 1.2); g.rotation.y = Math.cos(p) > 0 ? 0 : Math.PI; g.rotation.z = Math.sin(t * 2 + i) * 0.06; }); });
    const px = x - 8; [TOP, 15.4, 21.6].forEach((y, r) => {
      if (r) { P.box(12, 0.3, 3.6, px, y - 0.15, z + 1.9, C.oak, 'satin'); strip(px, y - 0.35, z + 1.6, 11.4, 0, 4); }
      for (let i = 0; i < 4; i++) { const X = px - 4.4 + i * 2.9, s = 0.8 + ((i + r) % 3) * 0.14; plant(P, X, y, z + 2, s * 0.92, (i * 3 + r * 2) % 4, [0xb8683f, 0xe8e4d6, 0x3f7058, 0xc98a5a][(i + r) % 4]); } });
    [-6, 6].forEach(q => P.box(0.3, 13, 3.6, px + q, TOP + 6.4, z + 1.9, C.oakD, 'satin')); sign('Living things', x + 6.5, 23.5, z + 0.3, 0, 13, { h: 2.6 });
  })();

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
    // a long banner on each side of the sign
    const ban = (X, paint) => { P.box(27.4, 5, 0.2, X, 25, z - 0.1, C.oakD, 'satin'); plane(27, 4.6, basic({ map: tex(1536, 262, paint) }), X, 25, z - 0.24, Math.PI); }, head = (g, a, b, t) => { g.fillStyle = '#fbfaf2'; g.fillRect(0, 0, a, b); g.fillStyle = '#203e32'; g.font = `800 40px ${FONT}`; g.textAlign = 'left'; g.fillText(t, 28, 52); g.textAlign = 'center'; };
    const row = (t, L, cols) => (g, a, b) => { head(g, a, b, t); const w = (a - 56) / L.length; L.forEach((s, i) => { g.fillStyle = cols[i % cols.length]; g.beginPath(); g.roundRect(30 + i * w, 78, w - 8, 156, 14); g.fill(); const [p, q] = [].concat(s); g.fillStyle = '#fff'; g.font = `800 ${q ? 62 : 34}px ${FONT}`; g.fillText(p, 26 + i * w + w / 2, q ? 162 : 168); if (q) { g.font = `600 ${L.length > 9 ? 22 : 25}px ${FONT}`; g.fillText(q, 26 + i * w + w / 2, 208); } }); };
    if (BIO) {
      ban(xc + 28, row('Seven characteristics of living things', [['M', 'movement'], ['R', 'respiration'], ['S', 'sensitivity'], ['G', 'growth'], ['R', 'reproduction'], ['E', 'excretion'], ['N', 'nutrition']], ['#2f7a57', '#c2622d', '#3d6fb0', '#6f9a2b', '#a8488a', '#b8862a', '#2d8f96']));
      ban(xc - 28, row('From cell to organism', ['cell', 'tissue', 'organ', 'organ system', 'organism'], ['#7a4a22', '#94602f', '#5f7d2e', '#3b7a45', '#203e32']));
    } else {
      ban(xc + 28, row('Reactivity series: most reactive first', [['K', 'potassium'], ['Na', 'sodium'], ['Ca', 'calcium'], ['Mg', 'magnesium'], ['Al', 'aluminium'], ['C', 'carbon'], ['Zn', 'zinc'], ['Fe', 'iron'], ['H', 'hydrogen'], ['Cu', 'copper'], ['Ag', 'silver'], ['Au', 'gold']], ['#b32d1f', '#c4452a', '#d1602f', '#cf7a2b', '#c08f2a', '#4a4f52', '#8a9a34', '#5f8c3c', '#6d7680', '#a8653a', '#7d868c', '#b8952c']));
      ban(xc - 28, row('The pH scale with universal indicator', [...Array(14)].map((x, i) => [String(i + 1), i === 0 ? 'acid' : i === 6 ? 'neutral' : i === 13 ? 'alkali' : ' ']), ['#c8201c', '#d9371d', '#e5571f', '#ea7a1f', '#e39a1c', '#b8a81f', '#3f9b3a', '#238a5a', '#1d7f86', '#2367ab', '#2c4fb0', '#3f3aa6', '#54309c', '#5f2688']));
    }
  })();

  /* under the windows: side bench with sinks and plants */
  (function side() {
    const x = ROOM.x1, z0 = -30, z1 = 40, len = z1 - z0, zc = (z0 + z1) / 2;
    slab(x - 6.4, x, z0, z1, TOP, 'the bench by the windows');
    P.box(5.6, 7.6, len - 0.4, x - 2.8, 4.8, zc, C.white, 'satin').box(5, 1, len - 1, x - 2.8, 0.5, zc, C.kick); doors(x - 5.6, zc, len - 0.6, 1.2, 8.4, -1, 0, 18);
    [-16, 26].forEach(z => sink(x - 3.2, z, 3.6, 5.2, -1, 0, x - 1, z));
    [[-5, 1, 0], [8, 1.2, 1], [36, 0.95, 3]].forEach(([z, s, k]) => plant(P, x - 1.6, TOP, z, s * 0.95, k, [0xb8683f, 0xe8e4d6, 0x3f7058][k % 3]));
    solids.push([x - 6.4, x, z0, z1]); ao(x - 3, zc, 6, len);
    // models on show at the back of the bench, each with a name card
    const X = x - 2, Y = TOP, card = (t, z) => plane(4.6, 0.85, basic({ map: tex(346, 64, (g, a, b) => { g.fillStyle = '#fdfcf4'; g.fillRect(0, 0, a, b); g.fillStyle = '#203e32'; g.font = `800 34px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, a / 2, b / 2 + 2, a - 16); }) }), X - 1.75, Y + 0.45, z, -Math.PI / 2);
    const stand = (z, h) => P.cyl(1, 1.15, 0.3, X, Y + 0.15, z, C.oakD, 'satin').cyl(0.07, 0.07, h, X, Y + h / 2 + 0.2, z, C.steel, 'metal');
    if (!BIO) {
      // ball-and-stick molecules: [element, along the bench, up], then the bonds between them
      const E1 = { H: [0.42, 0xf4f4ef], O: [0.62, 0xd63a2e], C: [0.62, 0x2e3335], N: [0.62, 0x3b62c4], Cl: [0.72, 0x5cb548] };
      const mol = (z, y, name, atoms, bonds) => { stand(z, y - 0.4); bonds.forEach(([i, j, k]) => { const p = atoms[i], q = atoms[j], dz = q[1] - p[1], dy = q[2] - p[2], dx = (q[3] || 0) - (p[3] || 0), l = Math.hypot(dz, dy, dx), v = V(dx, dy, dz).normalize(), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), v)); for (let n = 0; n < (k || 1); n++) { const o = k > 1 ? (n - (k - 1) / 2) * 0.3 : 0; P.cyl(0.1, 0.1, l, X + ((p[3] || 0) + (q[3] || 0)) / 2 + (Math.abs(dy) > 0.1 ? o : 0), Y + y + (p[2] + q[2]) / 2 + (Math.abs(dy) > 0.1 ? 0 : o), z + (p[1] + q[1]) / 2, 0xb9bfc2, 'satin', { rx: e.x, ry: e.y, rz: e.z }); } }); atoms.forEach(([k, a, b, d]) => P.ball(E1[k][0], X + (d || 0), Y + y + b, z + a, E1[k][1], 'satin')); card(name, z); };
      mol(-25, 2.6, 'water, H₂O', [['O', 0, 0.3], ['H', -1.1, -0.5], ['H', 1.1, -0.5]], [[0, 1], [0, 2]]);
      mol(-10, 2.6, 'methane, CH₄', [['C', 0, 0], ['H', 0, 1.4], ['H', -1.25, -0.5, 0.3], ['H', 1.25, -0.5, 0.3], ['H', 0, -0.5, -1.3]], [[0, 1], [0, 2], [0, 3], [0, 4]]);
      mol(1.4, 2.4, 'carbon dioxide, CO₂', [['C', 0, 0], ['O', -1.6, 0], ['O', 1.6, 0]], [[0, 1, 2], [0, 2, 2]]);
      mol(31, 2.8, 'ethanol, C₂H₅OH', [['C', -1, 0], ['C', 0.5, 0.3], ['O', 1.6, -0.6], ['H', 2.5, -0.1], ['H', -1.6, 1], ['H', -1.9, -0.6, 0.4], ['H', -0.9, -0.8, -1], ['H', 0.6, 1.2, 0.7], ['H', 0.6, 1.1, -0.9]], [[0, 1], [1, 2], [2, 3], [0, 4], [0, 5], [0, 6], [1, 7], [1, 8]]);
      // universal indicator from pH 1 to 13
      P.box(1.4, 0.4, 9.6, X, Y + 0.2, 16.5, C.oak, 'satin'); [0xd9271c, 0xec6a1f, 0xf4b51e, 0xd9d62a, 0x4fae3a, 0x1f8f7a, 0x2c62c0, 0x5a2d9c].forEach((k, i) => { const z = 12.8 + i * 1.06; P.cyl(0.38, 0.38, 2.3, X, Y + 1.5, z, k, 'satin').cyl(0.42, 0.42, 1, X, Y + 3.1, z, 0xf2fafa, 'glass').cyl(0.3, 0.36, 0.4, X, Y + 3.7, z, 0x9a6b3c); }); card('universal indicator', 16.5);
    } else {
      // DNA: two strands and the pairs of bases between them
      stand(1.4, 1.2); for (let i = 0; i < 27; i++) { const a = i * 0.42, y = Y + 1.3 + i * 0.27, r = 1.1, k = [[0xe5533d, 0x3f9b4f], [0x3b7fd0, 0xf0b52a]][(i * 7) % 5 > 2 ? 1 : 0]; [0, 1].forEach(s => { const q = a + s * Math.PI; P.ball(0.26, X + Math.cos(q) * r, y, 1.4 + Math.sin(q) * r, s ? 0x2f5a48 : 0xf2efe2, 'satin'); P.cyl(0.09, 0.09, r, X + Math.cos(q) * r / 2, y, 1.4 + Math.sin(q) * r / 2, k[s], 'satin', { rx: Math.PI / 2, rz: 0, ry: 0 }); }); } card('DNA', 1.4);
      // an animal cell cut open
      P.cyl(1.5, 1.7, 0.3, X, Y + 0.15, -25, C.oakD, 'satin').ball(2.1, X + 0.7, Y + 1.7, -25, 0xf2b9a0, 'satin', 0.72).ball(0.85, X - 0.95, Y + 1.85, -25.2, 0xa9639a, 'satin').ball(0.3, X - 1.62, Y + 2.1, -25.3, 0x6f3465, 'satin'); [[-1.3, 0.9, 1], [-1.2, 2.5, 0.9], [-1.25, 1.1, -1.2], [-1.1, 2.7, -1]].forEach(([a, b, d]) => P.ball(0.3, X + a, Y + b, -25 + d, 0xe2824a, 'satin', 0.6)); card('animal cell', -25);
      // seedlings, one day older in each pot
      P.box(1.8, 0.24, 9.6, X, Y + 0.12, 16.5, 0xe9ebe6, 'satin'); for (let i = 0; i < 6; i++) { const z = 12.6 + i * 1.55, h = 0.25 + i * 0.42; P.cyl(0.6, 0.46, 0.9, X, Y + 0.7, z, 0xb8683f, 'satin').cyl(0.55, 0.55, 0.05, X, Y + 1.14, z, 0x4a3526); if (i) P.cyl(0.06, 0.08, h, X, Y + 1.1 + h / 2, z, 0x8fbf5c); for (let q = 0; q < i; q++) P.add(new T.SphereGeometry(1, 8, 6), W.mat4(X, Y + 1.1 + h * (0.45 + q * 0.13), z + (q % 2 ? 0.3 : -0.3), 0, 0, 0, 0.16, 0.05, 0.32), 0x5ea34f); } card('seedlings, day 1 to 6', 16.5);
      // a plant under a bell jar
      P.cyl(1.7, 1.8, 0.35, X, Y + 0.18, -10, C.oakD, 'satin').cyl(0.7, 0.5, 0.8, X, Y + 0.75, -10, 0x3f7058, 'satin').lathe([[1.5, 0], [1.5, 2.6], [1.3, 3.5], [0.7, 4.1], [0, 4.3]], X, Y + 0.35, -10, 0xe8f3f2, 'glass', 30).ball(0.2, X, Y + 4.85, -10, 0xe8f3f2, 'glass'); for (let q = 0; q < 12; q++) { const a = q * 2.4; P.add(new T.SphereGeometry(1, 8, 6), W.mat4(X + Math.cos(a) * 0.5, Y + 1.4 + q * 0.14, -10 + Math.sin(a) * 0.5, 0.3 * Math.sin(a), -a, 0.5, 0.5, 0.05, 0.22), q % 2 ? 0x3d8246 : 0x6fb356); } card('photosynthesis', -10);
    }
  })();

  /* door, coats, fire safety, posters */
  (function extras() {
    const z = ROOM.z1, x = 49;
    door(x, z - 0.1, Math.PI, { c: 0x2f5a48, to: '../hall/#' + O.subject, name: 'the hallway' }); sign('Hallway', x, 25.4, z - 0.2, Math.PI, 10, { h: 2.4 });
    const poster = (w, h, X, Y, Z, ry, paint) => plane(w, h, basic({ map: tex(512, Math.round(512 * h / w), paint) }), X, Y, Z, ry);
    poster(8, 11, 19.6, 17.4, ROOM.z0 + 0.2, 0, (g, a, b) => {
      g.fillStyle = '#fcfbf5'; g.fillRect(0, 0, a, b); g.fillStyle = '#b5402e'; g.fillRect(0, 0, a, 92); g.fillStyle = '#fff'; g.font = `800 50px ${FONT}`; g.textAlign = 'center'; g.fillText('Lab safety', a / 2, 64); g.textAlign = 'left';
      ['Wear eye protection', 'Tie long hair back', BIO ? 'Never taste anything' : 'Never taste a chemical', BIO ? 'No flames near ethanol' : 'Yellow flame when waiting', 'Point tubes away from people', 'Report breakages at once', 'Wash your hands after'].forEach((s, i) => { g.fillStyle = '#486e57'; g.beginPath(); g.arc(52, 152 + i * 74, 17, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = `800 22px ${FONT}`; g.fillText(i + 1, 46, 160 + i * 74); g.fillStyle = '#23332b'; g.font = `600 29px ${FONT}`; g.fillText(s, 84, 162 + i * 74); });
    });
    // food tests (biology) or flame colours (chemistry), for the wall by the store
    if (BIO) poster(9, 11, ROOM.x0 + 0.2, 17, 41, Math.PI / 2, (g, a, b) => {
      g.fillStyle = '#fbfaf2'; g.fillRect(0, 0, a, b); g.fillStyle = '#7a4a22'; g.fillRect(0, 0, a, 92); g.fillStyle = '#fff'; g.font = `800 48px ${FONT}`; g.textAlign = 'center'; g.fillText('Food tests', a / 2, 64); g.textAlign = 'left';
      [['Starch', 'iodine solution', '#b8651a', '#14142e'], ['Reducing sugar', "Benedict's, heat", '#2f86e0', '#b23a1e'], ['Protein', 'biuret solution', '#5aa2e6', '#7d49a8'], ['Fats and oils', 'ethanol, then water', '#dfe9ec', '#ffffff'], ['Vitamin C', 'DCPIP', '#1c3fa8', '#eef3f5']].forEach(([n, t, p, q], i) => {
        const y = 122 + i * 98; [[p, a - 178], [q, a - 78]].forEach(([k, X]) => { g.fillStyle = k; g.strokeStyle = '#8fa9ab'; g.lineWidth = 3; g.beginPath(); g.roundRect(X, y, 40, 78, [4, 4, 20, 20]); g.fill(); g.stroke(); });
        g.fillStyle = '#7a4a22'; g.font = `800 30px ${FONT}`; g.fillText('→', a - 128, y + 50); g.fillStyle = '#2c211a'; g.font = `800 32px ${FONT}`; g.fillText(n, 34, y + 34); g.font = `500 25px ${FONT}`; g.fillStyle = '#6a5a4c'; g.fillText(t, 34, y + 66); });
    }); else poster(9, 11, ROOM.x0 + 0.2, 17, 41, Math.PI / 2, (g, a, b) => {
      g.fillStyle = '#17221d'; g.fillRect(0, 0, a, b); g.fillStyle = '#e4eeb2'; g.font = `800 48px ${FONT}`; g.textAlign = 'center'; g.fillText('Flame tests', a / 2, 70);
      [['Li⁺', 'red', '#e8213a'], ['Na⁺', 'yellow', '#ffc21a'], ['K⁺', 'lilac', '#b98bea'], ['Ca²⁺', 'orange-red', '#f4552a'], ['Ba²⁺', 'light green', '#a5e06a'], ['Cu²⁺', 'blue-green', '#22c3a6']].forEach(([s, n, c], i) => {
        const X = a / 6 + (i % 3) * a / 3, Y = 210 + Math.floor(i / 3) * 235, r = g.createLinearGradient(0, Y - 95, 0, Y + 45); r.addColorStop(0, c + '00'); r.addColorStop(0.35, c); r.addColorStop(1, '#5fa8ff'); g.fillStyle = r;
        g.beginPath(); g.moveTo(X, Y - 95); g.bezierCurveTo(X + 52, Y - 10, X + 34, Y + 45, X, Y + 45); g.bezierCurveTo(X - 34, Y + 45, X - 52, Y - 10, X, Y - 95); g.fill();
        g.fillStyle = '#fff'; g.font = `700 32px ${FONT}`; g.fillText(s, X, Y + 86); g.fillStyle = '#cfe0d3'; g.font = `500 24px ${FONT}`; g.fillText(n, X, Y + 116);
      });
    });
    // lab coats on hooks
    const cx = ROOM.x0 + 0.4; P.box(0.4, 0.8, 11, cx, 15.8, -40, C.oakD, 'satin');
    for (let i = 0; i < 5; i++) { const cz = -44.4 + i * 2.2; P.add(new T.LatheGeometry([[0.98, 0], [0.94, 1.4], [0.84, 3.6], [0.8, 5.2], [0.86, 6.1], [0.62, 6.7], [0.24, 7.05], [0, 7.1]].map(q => new T.Vector2(q[0], q[1])), 22), W.mat4(cx + 0.62, 8.2, cz, 0, 0, 0, 0.48, 1, 1), 0xf7f7f3).box(0.05, 6, 0.05, cx + 1.02, 11.2, cz, 0xcfd2cb); [-1, 1].forEach(s => P.cyl(0.3, 0.24, 5.4, cx + 0.72, 11.9, cz + s * 0.86, 0xefefea, 'matte', { rx: s * -0.05, n: 12 }).ball(0.31, cx + 0.72, 14.55, cz + s * 0.72, 0xefefea, 'matte')); for (let k = 0; k < 4; k++) P.cyl(0.06, 0.06, 0.05, cx + 1.06, 13.6 - k * 1.1, cz + 0.14, 0xb9bdb6, 'satin', { rz: Math.PI / 2, n: 10 }); P.cyl(0.1, 0.1, 0.8, cx + 0.4, 15.6, cz, C.steel, 'metal', { rz: Math.PI / 2 }); }
    // fire extinguisher, blanket, bin, projector
    P.cyl(0.85, 0.85, 4, 41.2, 4.2, z - 1.3, 0xc23127, 'satin').ball(0.85, 41.2, 6.2, z - 1.3, 0xc23127, 'satin', 0.6).cyl(0.2, 0.25, 0.8, 41.2, 6.9, z - 1.3, 0x222222).box(1.3, 0.2, 0.3, 41.2, 7.3, z - 1.3, 0x222222).box(2.4, 3.6, 0.9, 41.2, 13, z - 0.5, 0xc23127, 'satin').box(1.6, 0.6, 0.1, 41.2, 13.4, z - 1, 0xffffff);
    P.cyl(1.7, 1.4, 5, -16, 2.5, ROOM.z0 + 3, 0x4c5a52, 'satin', { n: 22 }).cyl(1.72, 1.72, 0.3, -16, 5, ROOM.z0 + 3, 0x39443e, 'satin', { n: 22 }); ao(-16, ROOM.z0 + 3, 3, 3); solids.push([-17.6, -14.4, ROOM.z0, ROOM.z0 + 4.6]);
    P.box(4, 1.3, 3.2, 0, 28.6, -20, 0xe9ebe8, 'satin').cyl(0.2, 0.2, 1.8, 0, 30, -20, C.steel, 'metal').cyl(0.5, 0.5, 0.3, 0.8, 28.6, -21.7, 0x222a2e, 'satin', { rx: Math.PI / 2 });
  })();
  W.go({ x: 49, z: 38, yaw: 0.62, pitch: -0.1 });
})();
