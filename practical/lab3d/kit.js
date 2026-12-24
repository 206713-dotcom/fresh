/* Fresh Practical: the models of everything on the shelves. What each lab keeps is listed in its stock.js.
   K.CHEM is every bottle and jar, K.APP every piece of apparatus.
   Whatever stays on a shelf is drawn in a handful of meshes; a real, separate model is made only when you take it. */
(function () {
  'use strict';
  const W = window.WORLD, T = window.THREE, C = window.CHEM;
  const K = window.KIT = {}, STOCK = window.STOCK;

  /* ---------------- formulas ---------------- */
  // 'CuSO4·5H2O', '[Cu(NH3)4]^2+' → pieces of normal, lowered and raised text
  K.tok = function (s) {
    const o = []; let i = 0, prev = '';
    const put = (k, t) => { const l = o[o.length - 1]; if (l && l[0] === k) l[1] += t; else o.push([k, t]); };
    while (i < s.length) {
      const m = /^\^(\d*[+-])/.exec(s.slice(i));
      if (m) { put('sup', m[1].replace('-', '−')); i += m[0].length; prev = 'x'; continue; }
      if (/\d/.test(s[i]) && /[A-Za-z)\]]/.test(prev)) { let j = i; while (/\d/.test(s[j] || '')) j++; put('sub', s.slice(i, j)); i = j; prev = ' '; continue; }
      put('', s[i]); prev = s[i]; i++;
    }
    return o;
  };
  const esc = K.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  K.fm = s => K.tok(s).map(([k, t]) => (k ? `<${k}>${esc(t)}</${k}>` : esc(t))).join('');

  /* ---------------- chemicals ---------------- */
  const CHEM = K.CHEM = [];
  // bay: which shelf section; conc in mol/dm³; haz: what the label warns about
  const sol = (bay, id, n, f, conc, haz, o) => CHEM.push(Object.assign({ id, n, f, kind: 'sol', bay, conc, haz: haz || '' }, o));
  const jar = (bay, id, n, f, k, haz, o) => CHEM.push(Object.assign({ id, n, f, kind: 'jar', bay, k, haz: haz || '' }, o));
  STOCK.chem(sol, jar, CHEM); K.BAYS = STOCK.bays;
  CHEM.forEach((c, i) => {
    c.cell = i; c.type = 'chem'; c.r = 0.74; c.h = c.kind === 'sol' ? 2.56 : 1.86;
    if (c.kind === 'sol') { const v = C.empty(); v.vol = 10; for (const k in c.conc) v.m[k] = c.conc[k] * 10; const l = C.look(v); c.col = c.look ? c.look[0] : l.a > 0.06 ? l.col : 0xdbe8ea; c.w = c.look ? c.look[1] : l.w; }
    else { const s = C.SO[c.k]; c.col = s.col == null ? 0xf7f7f3 : s.col; }
  });

  /* ---------------- glassware shapes ---------------- */
  // prof: [radius, height] of the inside, from the bottom up. cap in cm³
  const VES = K.VES = {
    tube: { cap: 20, H: 3, prof: [[0, 0], [0.1, 0.015], [0.19, 0.07], [0.25, 0.16], [0.28, 0.3], [0.28, 3]] },
    btube: { cap: 45, H: 3.5, prof: [[0, 0], [0.14, 0.02], [0.27, 0.09], [0.36, 0.22], [0.4, 0.42], [0.4, 3.5]] },
    b100: { cap: 100, H: 1.95, prof: [[0, 0], [0.74, 0], [0.82, 0.08], [0.82, 1.95]] },
    b250: { cap: 250, H: 2.7, prof: [[0, 0], [1.02, 0], [1.12, 0.1], [1.12, 2.7]] },
    flask: { cap: 250, H: 2.95, prof: [[0, 0], [1.1, 0], [1.2, 0.12], [1.14, 0.34], [0.42, 2.05], [0.36, 2.25], [0.36, 2.95]] },
    basin: { cap: 60, H: 0.72, prof: [[0, 0], [0.45, 0.02], [0.8, 0.14], [1.05, 0.38], [1.18, 0.72]], opaque: true },
    cyl: { cap: 50, H: 3.5, y0: 0.18, prof: [[0, 0], [0.3, 0], [0.32, 0.06], [0.32, 3.5]] },
  };
  for (const k in VES) {
    const v = VES[k], p = v.prof; v.r = Math.max(...p.map(q => q[0]));
    v.at = y => { for (let i = 1; i < p.length; i++) if (y <= p[i][1]) { const a = p[i - 1], b = p[i]; return b[1] === a[1] ? b[0] : a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return p[p.length - 1][0]; };
    v.top = v.H * (k === 'flask' ? 0.8 : 0.9); const n = 60; v.tab = [0];
    for (let i = 1; i <= n; i++) { const r = v.at(v.top * (i - 0.5) / n); v.tab.push(v.tab[i - 1] + r * r); }
    // height of the liquid for a volume
    v.level = vol => { const t = Math.min(1, vol / v.cap) * v.tab[n]; let i = 1; while (i < n && v.tab[i] < t) i++; const a = v.tab[i - 1], b = v.tab[i]; return v.top * (i - 1 + (b > a ? (t - a) / (b - a) : 0)) / n; };
    v.mouth = v.at(v.H);
  }
  // the shape of the contents between two heights
  function fillGeo(v, y0, y1) {
    const pts = [], k = 0.93; pts.push(new T.Vector2(0.0001, Math.max(y0, 0.012)));
    for (let i = 0; i <= 14; i++) { const y = y0 + (y1 - y0) * Math.pow(i / 14, 1.6); pts.push(new T.Vector2(Math.max(0.0002, v.at(y) * k), Math.max(y, 0.012))); }
    pts.push(new T.Vector2(0.0001, y1));
    return new T.LatheGeometry(pts, 22);
  }

  /* ---------------- models ---------------- */
  // each one draws itself into a parts collector, standing (or lying) on y = 0
  const G = 0xe8f3f2, M = K.M = {};
  const V3 = (x, y, z) => new T.Vector3(x, y, z), Pi = Math.PI, rim = (P, r, y) => P.ring(r, 0.035, 0, y, 0, 0xffffff, 'glass');
  const glassVes = (id, extra) => P => { const v = VES[id]; P.lathe(v.prof.map(q => [q[0] * 1.03, q[1]]), 0, v.y0 || 0, 0, G, 'glass', 30); rim(P, v.mouth * 1.05, v.H + (v.y0 || 0)); if (extra) extra(P, v); };
  const ticks = (P, v, n, w) => { for (let i = 1; i <= n; i++) { const y = v.level(v.cap * i / n) + (v.y0 || 0); P.box(i % 5 ? w * 0.6 : w, 0.022, 0.012, 0, y, v.at(y) * 1.045, 0x5b6a68, 'matte'); } };
  M.tube = glassVes('tube'); M.btube = glassVes('btube');
  M.b100 = glassVes('b100', (P, v) => { ticks(P, v, 5, 0.34); P.box(0.2, 0.06, 0.24, 0, v.H, v.r + 0.04, 0xffffff, 'glass', 0, 0, 0.5); });
  M.b250 = glassVes('b250', (P, v) => { ticks(P, v, 5, 0.42); P.box(0.24, 0.06, 0.28, 0, v.H, v.r + 0.05, 0xffffff, 'glass', 0, 0, 0.5); });
  M.flask = glassVes('flask');
  M.cyl = glassVes('cyl', (P, v) => { P.cyl(0.62, 0.68, 0.18, 0, 0.09, 0, 0x3d6fa8, 'satin', { n: 6 }); ticks(P, v, 10, 0.2); });
  M.basin = P => P.lathe([[0, 0], [0.5, 0], [0.88, 0.13], [1.13, 0.38], [1.26, 0.74], [1.18, 0.74], [1.05, 0.4], [0.8, 0.16], [0.45, 0.05], [0, 0.04]], 0, 0, 0, 0xfbfaf6, 'satin', 32);
  M.rack = P => { const o = 0xc79a63, d = 0xa67c49; P.box(6.5, 0.26, 1.6, 0, 0.13, 0, o, 'satin').box(6.5, 0.2, 1.5, 0, 1.85, 0, o, 'satin').box(0.28, 1.95, 1.5, -3.12, 0.98, 0, d, 'satin').box(0.28, 1.95, 1.5, 3.12, 0.98, 0, d, 'satin'); for (let i = 0; i < 6; i++) { P.cyl(0.36, 0.36, 0.02, -2.5 + i, 1.96, 0, 0x5d4226, 'matte', { n: 18 }).cyl(0.2, 0.2, 0.02, -2.5 + i, 0.27, 0, 0x7a5a36, 'matte'); } };
  M.bunsen = P => { P.box(3.4, 0.1, 3.4, 0, 0.05, 0, 0xd8d5ca).cyl(0.52, 0.86, 0.26, 0, 0.23, 0, 0x37424a, 'metal', { n: 26 }).cyl(0.2, 0.24, 0.6, 0, 0.62, 0, 0x9aa4a9, 'metal').cyl(0.17, 0.17, 2.2, 0, 1.95, 0, 0xc3cace, 'metal').cyl(0.25, 0.25, 0.36, 0, 1.02, 0, 0xb08d3e, 'metal').cyl(0.075, 0.06, 0.05, 0, 1.02, 0.25, 0x22282b, 'matte', { rx: Pi / 2 }).cyl(0.08, 0.1, 0.9, -0.5, 0.62, 0, 0x9aa4a9, 'metal', { rz: Pi / 2 }).ring(0.19, 0.04, 0, 3.05, 0, 0xc3cace, 'metal'); };
  M.tripod = P => { for (let i = 0; i < 3; i++) { const a = i * Pi * 2 / 3 + 0.5; P.add(new T.CylinderGeometry(0.07, 0.07, 4.35, 8), W.mat4(Math.sin(a) * 1.5, 2.1, Math.cos(a) * 1.5, Math.cos(a) * -0.09, 0, Math.sin(a) * 0.09), 0x3a4448, 'metal'); } P.ring(1.32, 0.08, 0, 4.2, 0, 0x3a4448, 'metal'); for (let i = 0; i <= 14; i++) { const u = -1.45 + i * 2.9 / 14; P.add(new T.BoxGeometry(2.9, 0.025, 0.035), W.mat4(0, 4.3, u), 0x8b9498, 'metal').add(new T.BoxGeometry(0.035, 0.025, 2.9), W.mat4(u, 4.32, 0), 0x8b9498, 'metal'); } P.cyl(0.95, 0.95, 0.035, 0, 4.335, 0, 0xe9e6da, 'matte', { n: 28 }); };
  M.loop = P => P.cyl(0.09, 0.09, 1.9, -0.75, 0.1, 0, 0x9c5f34, 'satin', { rz: Pi / 2 }).cyl(0.1, 0.1, 0.2, 0.25, 0.1, 0, 0xc3cace, 'metal', { rz: Pi / 2 }).cyl(0.022, 0.022, 1.3, 0.95, 0.1, 0, 0xd5dadd, 'metal', { rz: Pi / 2, n: 6 }).ring(0.11, 0.022, 1.7, 0.1, 0, 0xd5dadd, 'metal');
  M.splint = P => P.box(2.7, 0.05, 0.12, 0, 0.05, 0, 0xe0c08a);
  M.splints = P => { P.cyl(0.42, 0.36, 1, 0, 0.5, 0, 0x3d6fa8, 'satin'); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.08 + (i % 3) * 0.09; P.box(0.1, 2.5, 0.05, Math.cos(a) * r, 1.35, Math.sin(a) * r, 0xe0c08a, 'matte', a, Math.cos(a) * -0.08, Math.sin(a) * 0.08); } };
  const book = (c, c2) => P => { P.box(1.5, 0.16, 0.6, 0, 0.08, 0, c, 'satin').box(1.3, 0.05, 0.44, 0.06, 0.18, 0, c2).box(1.5, 0.03, 0.6, 0, 0.22, -0.02, c, 'satin', 0, 0, -0.14); };
  M.redlit = book(0xb03a32, 0xe8868a); M.bluelit = book(0x2f56a8, 0x7a9ede); M.uipaper = book(0x3f7f4c, 0xe8d37a); M.copaper = book(0x46549a, 0x4f7ae0);
  M.delivery = P => P.cyl(0.36, 0.28, 0.5, -0.9, 0.36, 0, 0x5a3626, 'satin').add(new T.TubeGeometry(new T.CatmullRomCurve3([[-0.9, 0.2], [-0.9, 1.15], [-0.7, 1.35], [0.9, 1.35], [1.1, 1.15], [1.1, 0.05]].map(p => new T.Vector3(p[0], p[1], 0)), false, 'catmullrom', 0.1), 40, 0.075, 8), W.mat4(), 0xf4fbfa, 'glass');
  M.thermo = P => P.cyl(0.075, 0.075, 3, 0, 0.09, 0, 0xfafdfd, 'glass', { rz: Pi / 2 }).cyl(0.03, 0.03, 1.9, 0.5, 0.09, 0, 0xcc2222, 'satin', { rz: Pi / 2 }).ball(0.09, 1.5, 0.09, 0, 0xcc2222, 'satin');
  M.phm = P => P.box(1.5, 0.34, 0.62, -0.6, 0.17, 0, 0xe2b01f, 'satin').box(0.66, 0.03, 0.4, -0.72, 0.35, 0, 0xc5d8c4, 'satin').cyl(0.1, 0.07, 1.3, 0.8, 0.17, 0, 0x33393d, 'satin', { rz: Pi / 2 }).ball(0.08, 1.45, 0.17, 0, 0xdff0ee, 'satin');
  M.balance = P => P.box(3, 0.66, 3.5, 0, 0.35, 0, 0xe7e9e6, 'satin').cyl(1.15, 1.15, 0.1, 0, 0.8, -0.4, 0xc9d0d3, 'metal', { n: 32 }).cyl(0.3, 0.3, 0.12, 0, 0.72, -0.4, 0x7f888c, 'metal').box(1.7, 0.03, 0.6, 0, 0.69, 1.25, 0x26312c, 'satin');
  M.funnel = P => P.lathe([[0.1, 0], [0.12, 0.9], [0.95, 1.9]], 0, 0, 0, G, 'glass', 28).ring(0.96, 0.03, 0, 1.9, 0, 0xffffff, 'glass').lathe([[0.02, 1.0], [0.86, 1.98], [0.84, 1.99], [0.02, 1.03]], 0, 0, 0, 0xfbfaf4, 'matte', 24);
  M.pipette = P => P.cyl(0.06, 0.06, 1.7, -1.3, 0.24, 0, 0xf2fafa, 'glass', { rz: Pi / 2 }).cyl(0.2, 0.2, 0.9, 0, 0.24, 0, 0xf2fafa, 'glass', { rz: Pi / 2 }).cyl(0.06, 0.03, 1.5, 1.2, 0.24, 0, 0xf2fafa, 'glass', { rz: Pi / 2 }).ball(0.24, -2.35, 0.24, 0, 0xc23a30, 'satin').cyl(0.1, 0.1, 0.3, -2.06, 0.24, 0, 0xc23a30, 'satin', { rz: Pi / 2 });
  M.burette = P => {
    P.box(2.6, 0.2, 2, 0, 0.1, -0.5, 0x37424a, 'metal').cyl(0.09, 0.09, 8.9, 0, 4.6, -1.15, 0xb9c0c4, 'metal').box(0.3, 0.34, 0.5, 0, 6.2, -1.05, 0x3a4448, 'metal').box(0.14, 0.14, 1, 0, 6.2, -0.5, 0x3a4448, 'metal').ring(0.23, 0.05, 0, 6.2, 0, 0x3a4448, 'metal')
      .box(2.1, 0.06, 1.7, 0, 0.23, -0.15, 0xffffff, 'satin').cyl(0.17, 0.17, 4.8, 0, 6.35, 0, 0xf2fafa, 'glass').cyl(0.17, 0.05, 0.3, 0, 3.8, 0, 0xf2fafa, 'glass').cyl(0.07, 0.07, 0.7, 0, 3.5, 0, 0x2f7d5a, 'satin', { rz: Pi / 2 }).cyl(0.05, 0.025, 0.42, 0, 3.32, 0, 0xf2fafa, 'glass').ring(0.18, 0.025, 0, 8.75, 0, 0xffffff, 'glass');
    for (let i = 0; i <= 20; i++) P.box(i % 2 ? 0.09 : 0.16, 0.018, 0.01, 0, 8.35 - i * 0.2, 0.175, 0x4c5a58);
  };
  M.rod = P => P.cyl(0.06, 0.06, 3, 0, 0.08, 0, 0xf2fafa, 'glass', { rz: Pi / 2 });
  M.goggles = P => {
    // one clear curved lens in a soft frame, with a strap round the back
    const on = (a, y) => V3(Math.sin(a) * 0.98, y, Math.cos(a) * 0.62 - 0.12), pow = (v, p) => Math.sign(v) * Math.pow(Math.abs(v), p), pts = [];
    for (let i = 0; i < 40; i++) { const t = i / 40 * Pi * 2, a = 1.18 * pow(Math.cos(t), 0.45); let y = 0.42 + 0.33 * pow(Math.sin(t), 0.5); if (Math.sin(t) < 0) y += 0.2 * Math.exp(-a * a * 14); pts.push(on(a, y)); }
    const c = new T.CatmullRomCurve3(pts, true); P.add(new T.TubeGeometry(c, 90, 0.065, 8, true), W.mat4(), 0x2f7d5a, 'satin');
    P.add(new T.CylinderGeometry(0.96, 0.96, 0.62, 28, 1, true, -1.14, 2.28), W.mat4(0, 0.44, -0.12, 0, 0, 0, 1, 1, 0.63), 0xdff2f3, 'glass');
    [-1, 1].forEach(s => { P.box(0.1, 0.34, 0.2, s * 0.93, 0.42, 0.08, 0x2f7d5a, 'satin'); for (let k = 0; k < 3; k++) P.cyl(0.035, 0.035, 0.03, s * (0.28 + k * 0.13), 0.79, 0.44 - k * 0.05, 0x1d4b38, 'matte', { n: 8 }); });
    P.add(new T.TorusGeometry(0.93, 0.045, 6, 30, Pi), W.mat4(0, 0.4, 0.04, -Pi / 2, 0, 0, 1, 0.92, 2.6), 0x23292c);
  };

  /* ---------------- apparatus ---------------- */
  // bay 0-7 along the back wall (left to right as you face it), row 0 = bench, 1 = shelf, at = places in the bay
  const APP = K.APP = [];
  const app = (bay, row, at, id, n, kind, use, o) => APP.push(Object.assign({ id, n, kind, bay, row, at, use, type: 'app', r: 0.8, h: 1.2, model: id }, o));
  STOCK.app(app, M); K.ABAYS = STOCK.abays;
  K.by = {}; CHEM.concat(APP).forEach(d => { K.by[d.id] = d; });
  if (!W || W.noGL) return;

  /* ---------------- printed labels ---------------- */
  const FONT = W.FONT, CW = 256, CH = 150, COLS = 8;
  const HAZ = { Corrosive: '#c0392b', Toxic: '#8e2a2a', Harmful: '#c97a16', Irritant: '#c97a16', Flammable: '#d2542a', Oxidising: '#b8860b', 'Stains skin': '#6b5b8a' };
  function rich(g, s, x, y, px, weight) {
    const w = K.tok(s), F = (k) => `${weight} ${k ? px * 0.64 : px}px ${FONT}`; let tw = 0; w.forEach(([k, t]) => { g.font = F(k); tw += g.measureText(t).width; });
    let X = x - tw / 2; g.textAlign = 'left'; w.forEach(([k, t]) => { g.font = F(k); g.fillText(t, X, y + (k === 'sub' ? px * 0.2 : k === 'sup' ? -px * 0.32 : 0)); X += g.measureText(t).width; }); return tw;
  }
  function wrap(g, s, w) { const o = []; let l = ''; s.split(' ').forEach(q => { if (l && g.measureText(l + ' ' + q).width > w) { o.push(l); l = q; } else l = l ? l + ' ' + q : q; }); o.push(l); return o; }
  const rows = Math.ceil(CHEM.length / COLS);
  const atlas = W.tex(CW * COLS, CH * rows, g => {
    CHEM.forEach((c, i) => {
      const x = (i % COLS) * CW, y = ((i / COLS) | 0) * CH; g.save(); g.beginPath(); g.rect(x, y, CW, CH); g.clip();
      g.fillStyle = '#fdfcf6'; g.fillRect(x, y, CW, CH); g.fillStyle = HAZ[c.haz] || '#486e57'; g.fillRect(x, y, CW, 12); g.fillRect(x, y + CH - 6, CW, 6);
      g.fillStyle = '#16241d'; let px = 27, L; g.textBaseline = 'alphabetic';
      do { g.font = `700 ${px}px ${FONT}`; L = wrap(g, c.n, CW - 92); px--; } while ((L.length > 2 || L.some(l => g.measureText(l).width > CW - 88)) && px > 14);
      g.textAlign = 'center'; const y0 = y + (L.length > 1 ? 40 : 52); L.forEach((l, k) => g.fillText(l, x + CW / 2, y0 + k * (px + 3)));
      const f = c.f + (c.kind === 'sol' && c.f && c.id !== 'water' ? '(aq)' : '');
      if (f) rich(g, f, x + CW / 2, y + 106, f.length > 13 ? 22 : f.length > 9 ? 27 : 33, 800);
      g.textAlign = 'center'; g.font = `700 17px ${FONT}`; g.fillStyle = HAZ[c.haz] || '#6b7a72'; g.fillText(c.haz || c.tag || '', x + CW / 2, y + 133);
      g.restore();
    });
  });
  atlas.anisotropy = 8;
  const labelM = new T.MeshStandardMaterial({ map: atlas, roughness: 0.7, envMapIntensity: 0.9 });
  const uvCell = (geo, i) => { const uv = geo.attributes.uv, cx = i % COLS, cy = (i / COLS) | 0; for (let k = 0; k < uv.count; k++) uv.setXY(k, (cx + uv.getX(k)) / COLS, 1 - (cy + 1 - uv.getY(k)) / rows); return geo; };
  const labelGeo = c => uvCell(c.kind === 'sol' ? new T.CylinderGeometry(0.735, 0.735, 1.08, 14, 1, true, -1.05, 2.1).translate(0, 0.88, 0) : new T.CylinderGeometry(0.755, 0.755, 0.92, 14, 1, true, -0.98, 1.96).translate(0, 0.76, 0), c.cell);

  /* ---------------- bottles ---------------- */
  const lathe = (p, n) => new T.LatheGeometry(p.map(q => new T.Vector2(q[0], q[1])), n || 24);
  const col1 = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3), k = W.lin(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new T.BufferAttribute(a, 3)); return g; };
  const BG = {
    sol: { glass: col1(lathe([[0, 0], [0.62, 0], [0.7, 0.06], [0.72, 0.16], [0.72, 1.56], [0.66, 1.74], [0.42, 1.94], [0.3, 2.02], [0.3, 2.22]]), 0xe6f2f1), fill: lathe([[0, 0.05], [0.62, 0.05], [0.66, 0.14], [0.66, 1.5], [0, 1.5]]), cap: lathe([[0.36, 2.12], [0.37, 2.54], [0.33, 2.57], [0, 2.57]], 20) },
    jar: { glass: col1(lathe([[0, 0], [0.66, 0], [0.74, 0.08], [0.74, 1.36], [0.68, 1.48]]), 0xe6f2f1), fill: lathe([[0, 0.05], [0.65, 0.05], [0.68, 0.14], [0.68, 1.12], [0.5, 1.2], [0, 1.24]]), cap: lathe([[0.75, 1.44], [0.75, 1.82], [0.71, 1.86], [0, 1.86]]) },
  };
  const amberM = new T.MeshStandardMaterial({ color: W.lin(0x7a3f12), transparent: true, opacity: 0.72, roughness: 0.1, envMapIntensity: 1.2, depthWrite: false });
  const clearAt = c => (c === 0xdbe8ea || c === 0xeaf3f8 ? 0.2 : 0.88);      // a colourless solution is clear, not white
  // the same on the shelf, where one mesh draws every bottle: each one carries its own opacity
  const shelfSol = () => { const m = new T.MeshStandardMaterial({ roughness: 0.12, envMapIntensity: 0.8, transparent: true }); m.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute float aK; varying float vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = aK;'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK;').replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a *= vK;'); }; return m; };
  const fillSol = c => new T.MeshStandardMaterial({ color: W.lin(c), transparent: true, opacity: clearAt(c), roughness: 0.12, envMapIntensity: 0.8 });
  const fillJar = c => new T.MeshStandardMaterial({ color: W.lin(c), roughness: 0.92 });
  const capCol = c => (c.kind === 'jar' ? 0xf3f3ee : c.bay === 0 ? (['naoh', 'nh3', 'koh', 'lime', 'naoht'].includes(c.id) ? 0x2f62b0 : 0xb5322a) : String(c.bay)[0] === 'F' ? 0xb5322a : 0x24302b);
  const capM = c => new T.MeshStandardMaterial({ color: W.lin(c), roughness: 0.45 });
  K.bottle = function (c) {
    const g = new T.Group(), b = BG[c.kind];
    const f = new T.Mesh(b.fill, c.kind === 'sol' ? fillSol(c.col) : fillJar(c.col)); f.renderOrder = 3; const cap = g.userData.cap = new T.Mesh(b.cap, capM(capCol(c))); g.add(f, cap, new T.Mesh(labelGeo(c), labelM));
    const s = new T.Mesh(b.glass, c.amber ? amberM : W.MATS.glass); s.renderOrder = 6; g.add(s);
    return g;
  };

  /* ---------------- the full shelves ---------------- */
  const HOME = K.HOME = {};      // id → places: { p: Vector3, ry }
  const cards = [];              // printed cards on the shelf edges
  (function placeChem() {
    const S0 = W.STORE, used = {};
    CHEM.forEach(c => {
      if (c.bay === 'X') { HOME[c.id] = [{ p: W.V(3, 7.8, -34), ry: 0 }]; return; }
      if (typeof c.bay === 'string') { const i = +c.bay[1], f = W.FUME[i], n = used[c.bay] = (used[c.bay] || 0) + 1; HOME[c.id] = [{ p: W.V(f.x + (i ? (n - 1.5) * 3.4 : 0), W.TOP, f.z + 0.6), ry: 0 }]; return; }
      const n = used[c.bay] || 0; used[c.bay] = n + 1; const total = CHEM.filter(q => q.bay === c.bay).length, row = (n / 4) | 0, inRow = Math.min(4, total - row * 4);
      const zc = S0.z1 - (c.bay + 0.5) * 8; HOME[c.id] = [{ p: W.V(S0.x + (row ? 1.75 : 2.3), S0.rows[row], zc + ((inRow - 1) / 2 - (n % 4)) * 1.86), ry: Math.PI / 2 }];
    });
    K.BAYS.forEach((t, i) => cards.push({ t, x: S0.x + 3.5, y: 21.95, z: S0.z1 - (i + 0.5) * 8, ry: Math.PI / 2, w: 7.6, h: 1.1, head: true }));
  })();
  const shelf = {}, blobM = W.aoMat.clone(), blobG = new T.PlaneGeometry(2.3, 2.3).rotateX(-Math.PI / 2).translate(0, 0.02, 0);      // the soft shadow under each thing
  (function drawChem() {
    ['sol', 'jar'].forEach(kind => {
      const L = CHEM.filter(c => c.kind === kind), b = BG[kind], sets = [
        [kind === 'sol' ? b.fill.clone().setAttribute('aK', new T.InstancedBufferAttribute(new Float32Array(L.map(c => (c.amber ? 1 : clearAt(c.col)))), 1)) : b.fill, kind === 'sol' ? shelfSol() : new T.MeshStandardMaterial({ roughness: 0.92 }), c => c.col, 2],
        [b.cap, new T.MeshStandardMaterial({ roughness: 0.45 }), capCol, 2], [b.glass, W.MATS.glass, () => 0xffffff, 6], [blobG, blobM, () => 0xffffff, 1]];
      const ims = sets.map(([g, m, f, ro]) => { const im = new T.InstancedMesh(g, m, L.length); im.renderOrder = ro; im.frustumCulled = false; W.room.add(im); L.forEach((c, i) => im.setColorAt(i, W.lin(c.amber && f(c) !== 0xffffff ? 0x5a3212 : f(c)))); return im; });
      L.forEach((c, i) => { shelf[c.id] = { ims, i }; });
    });
    const parts = CHEM.map(c => { const h = HOME[c.id][0], g = labelGeo(c).toNonIndexed(); g.applyMatrix4(W.mat4(h.p.x, h.p.y, h.p.z, 0, h.ry, 0)); return g; });
    const n = parts.reduce((a, g) => a + g.attributes.position.count, 0), g = new T.BufferGeometry(); let at = 0;
    const A = { position: new Float32Array(n * 3), normal: new Float32Array(n * 3), uv: new Float32Array(n * 2) };
    parts.forEach((q, i) => { shelf[CHEM[i].id].lab = [at, q.attributes.position.count, q.attributes.position.array.slice()]; for (const k in A) A[k].set(q.attributes[k].array, at * (k === 'uv' ? 2 : 3)); at += q.attributes.position.count; });
    for (const k in A) g.setAttribute(k, new T.BufferAttribute(A[k], k === 'uv' ? 2 : 3));
    const m = new T.Mesh(g, labelM); m.frustumCulled = false; W.room.add(m); shelf.labels = m;
  })();
  // show or hide a bottle's place on the shelf
  K.stock = function (id, on) {
    const s = shelf[id], h = HOME[id][0], m = on ? W.mat4(h.p.x, h.p.y, h.p.z, 0, h.ry, 0) : W.mat4(0, -50, 0, 0, 0, 0, 0.001, 0.001, 0.001);
    s.ims.forEach(im => { im.setMatrixAt(s.i, m); im.instanceMatrix.needsUpdate = true; });
    const a = shelf.labels.geometry.attributes.position; if (on) a.array.set(s.lab[2], s.lab[0] * 3); else a.array.fill(-50, s.lab[0] * 3, (s.lab[0] + s.lab[1]) * 3); a.needsUpdate = true;
  };
  CHEM.forEach(c => K.stock(c.id, true));

  (function placeApp() {
    const A = W.KIT, P = W.Parts(), bw = (A.x1 - A.x0) / 8;
    APP.forEach(d => {
      const xc = A.x1 - (d.bay + 0.5) * bw, y = A.rows[d.row], z = A.z - (d.front != null ? 4.9 : d.row ? 2.1 : 3.4);
      HOME[d.id] = d.at.map(a => ({ p: W.V(xc - a, y, z), ry: Math.PI }));
      HOME[d.id].forEach(h => { P.base = W.mat4(h.p.x, h.p.y, h.p.z, 0, h.ry, 0); M[d.model](P); });
      const mids = APP.filter(q => q.bay === d.bay && q.row === d.row).map(q => q.at.reduce((a, b) => a + b, 0) / q.at.length), mid = d.at.reduce((a, b) => a + b, 0) / d.at.length;
      // a label never covers the one next to it, or sticks out past the end of the shelf
      const w = Math.min(4.6, Math.max(2.3, d.n.length * 0.2), 2 * (bw / 2 - 0.15 - Math.abs(mid)), ...mids.filter(m => Math.abs(m - mid) > 0.1).map(m => Math.abs(m - mid) - 0.12));
      cards.push({ t: d.n, x: xc - mid, y: d.row ? 14.42 : W.TOP - 0.02, z: d.row ? A.z - 4.1 : A.z - 6.64, ry: Math.PI, w, h: 0.52, flat: !d.row });
    });
    P.base = null; P.mesh(W.room, true);
    const spots = []; APP.forEach(d => { if (d.kind === 'tripod') return; const z = d.lie ? 0.2 : d.d || Math.min(d.r, 1.45); HOME[d.id].forEach(h => spots.push(W.mat4(h.p.x, h.p.y, h.p.z, 0, 0, 0, d.r * 1.25, 1, z * 1.25))); });
    const bl = new T.InstancedMesh(blobG, blobM, spots.length), one = W.lin(0xffffff); spots.forEach((m, i) => { bl.setMatrixAt(i, m); bl.setColorAt(i, one); }); bl.renderOrder = 1; bl.frustumCulled = false; W.room.add(bl);
    K.ABAYS.forEach((t, i) => cards.push({ t, x: A.x1 - (i + 0.5) * bw, y: 20.5, z: A.z - 4.35, ry: Math.PI, w: 9.6, h: 1.25, head: true }));
  })();
  (function drawCards() {
    const cw = 512, n = cards.length, R = Math.ceil(n / 4), ch = 64;
    const t = W.tex(cw * 4, ch * R, g => cards.forEach((c, i) => {
      const x = (i % 4) * cw, y = ((i / 4) | 0) * ch, a = Math.min(cw, ch * c.w / c.h); c.uv = [x, y, a];
      g.fillStyle = c.head ? '#203e32' : '#fbfaf2'; g.fillRect(x, y, a, ch); g.fillStyle = c.head ? '#e4eeb2' : '#486e57'; g.fillRect(x, y, c.head ? a : 7, c.head ? 5 : ch);
      g.fillStyle = c.head ? '#fff' : '#16241d'; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = c.head ? 40 : 38; do { g.font = `700 ${s}px ${FONT}`; s--; } while (g.measureText(c.t).width > a - 28 && s > 14); g.fillText(c.t, x + a / 2 + (c.head ? 0 : 3), y + ch / 2 + 3);
    }));
    t.anisotropy = 8; const pos = [], uv = [], idx = [], v = new T.Vector3(), W4 = cw * 4, H = ch * R;
    cards.forEach((c, i) => {
      const m = W.mat4(c.x, c.y, c.z, 0, c.ry, 0), [x, y, a] = c.uv;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([p, q]) => { v.set(p * c.w / 2, q * c.h / 2 - (c.flat ? 0.24 : 0), 0.03).applyMatrix4(m); pos.push(v.x, v.y, v.z); uv.push((x + (p + 1) / 2 * a) / W4, 1 - (y + (1 - q) / 2 * ch) / H); });
      idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
    });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    const m = new T.Mesh(g, W.basic({ map: t })); m.frustumCulled = false; W.room.add(m);
  })();

  /* ---------------- live items ---------------- */
  // the model you carry and use
  K.make = function (d) {
    if (d.type === 'chem') return K.bottle(d);
    const g = new T.Group(), P = W.Parts(); M[d.live || d.model](P); P.mesh(g, true); g.traverse(o => { o.castShadow = false; }); return g;
  };
  const liqM = () => new T.MeshStandardMaterial({ transparent: true, roughness: 0.1, envMapIntensity: 0.9, depthWrite: false });
  const bitG = { ribbon: new T.BoxGeometry(0.34, 0.03, 0.07), foil: new T.BoxGeometry(0.24, 0.02, 0.2), granule: new T.IcosahedronGeometry(0.1, 0), chips: new T.DodecahedronGeometry(0.12, 0), turnings: new T.TorusGeometry(0.09, 0.025, 5, 9, 4.4), filings: new T.IcosahedronGeometry(0.035, 0), crystals: new T.IcosahedronGeometry(0.05, 0) };
  // crystals grown from a solution: slanted for the hydrated salts, cubes for sodium chloride
  const cryG = [new T.BoxGeometry(1, 0.62, 1.5), new T.BoxGeometry(1, 1, 1)]; cryG[0].applyMatrix4(new T.Matrix4().set(1, 0.45, 0.3, 0, 0, 1, 0, 0, 0, 0.2, 1, 0, 0, 0, 0, 1)); cryG[0].computeVertexNormals();
  const mix = (a, b, k) => { const f = s => Math.round(((a >> s) & 255) * (1 - k) + ((b >> s) & 255) * k) << s; return f(16) | f(8) | f(0); };
  K.mix = mix;
  // strong colours are deep: the bright room light would wash them out. White stays white
  const deep = (c, k) => { const r = c >> 16 & 255, g = c >> 8 & 255, b = c & 255, m = Math.max(r, g, b, 1); return W.lin(c).multiplyScalar(1 - 0.62 * k * (m - Math.min(r, g, b)) / m); };
  // draw what is inside a vessel. it: { v, ves, disp, sus, dep, g }
  K.view = function (it) {
    const S = it.ves, v = it.v, n = it.view || (it.view = (() => {
      const o = { liq: new T.Mesh(new T.BufferGeometry(), liqM()), lay: new T.Mesh(new T.BufferGeometry(), new T.MeshStandardMaterial({ roughness: 0.85 })), bits: new T.Group(), cry: new T.Group() };
      o.liq.renderOrder = 4; o.lay.renderOrder = 3; [o.liq, o.lay, o.bits, o.cry].forEach(m => { m.position.y = (S.y0 || 0) + (S.opaque ? 0.05 : 0); it.g.add(m); }); return o;
    })());
    const l = C.look(v), vol = it.disp;
    const y1 = vol > 0.02 ? Math.max(0.05, S.level(vol)) : 0; it.top = y1 + n.liq.position.y;
    n.liq.visible = y1 > 0;
    // a precipitate clouds the liquid, then sinks slowly
    const cry = []; let pptN = 0, powder = 0; for (const k in v.m) { const s = C.SO[k]; if (!s || s.piece && !(it.dep && it.dep[k])) continue; if (s.ppt) pptN += v.m[k]; else if (!s.metal) { if (it.evs && it.evs.crystals) cry.push([k, v.m[k]]); else powder += v.m[k]; } }
    const metals = l.pieces.filter(p => !(it.dep && it.dep[p.k])), coat = l.pieces.filter(p => it.dep && it.dep[p.k]);
    const loose = metals.length ? 0 : coat.reduce((a, p) => a + p.n, 0);
    const sus = pptN ? it.sus : powder ? it.sus * 0.5 : 0, cl = Math.min(0.97, (l.ppt ? 0.5 + l.ppt : 0) * Math.sqrt(sus));
    if (y1) {
      const key = y1.toFixed(3); if (n.key !== key) { n.liq.geometry.dispose(); n.liq.geometry = fillGeo(S, 0, y1); n.key = key; }
      const A = l.a > 0.06 ? Math.sqrt(l.a) : 0; n.liq.material.color.copy(deep(mix(A ? l.col : 0xd8e9ee, l.pcol, cl), Math.max(A * A, cl))); n.liq.material.opacity = Math.max(cl, A ? 0.24 + A * 0.72 : 0.24);
    }
    const sc = S.cap / 20, amtV = pptN || powder || loose ? (vol > 0.05 && pptN ? Math.min(vol * 0.35, (pptN * 1.6 + 0.12 * sc)) * (1 - it.sus * 0.85) : 0) + (powder + loose) * 0.16 + (powder + loose > 0.01 || (pptN && vol <= 0.05) ? 0.1 * Math.sqrt(sc) + pptN * 0.2 * (vol <= 0.05 ? 1 : 0) : 0) : 0;
    n.lay.visible = amtV > 0.01;
    if (n.lay.visible) {
      const h = Math.max(0.035, S.level(Math.min(S.cap * 0.8, amtV))), key = h.toFixed(3); if (n.lkey !== key) { n.lay.geometry.dispose(); n.lay.geometry = fillGeo(S, 0, h); n.lkey = key; }
      n.lay.material.color.copy(deep(loose > pptN + powder ? C.SO[coat[0].k].col : v.T > 480 && !vol ? mix(l.pcol, 0xff6a2a, 0.35) : l.pcol, 0.8));
    }
    const ck = cry.map(c => c[0] + Math.ceil(Math.cbrt(c[1]) * 8)).join() + (cry.length ? Math.round(y1 * 25) : '');
    if (n.ckey !== ck) {
      n.ckey = ck; n.cry.children.slice().forEach(m => { n.cry.remove(m); m.material.dispose(); });
      cry.forEach(([k, a], j) => {
        const s = C.SO[k], cube = k === 'NaCl', cnt = Math.min(26, 5 + Math.ceil(a * 1.6)), sz = Math.min(0.2, 0.075 * Math.cbrt(a) + 0.03) * (cube ? 0.85 : 1), R = Math.max(0.12, S.at(Math.max(0.12, y1)) * 0.86 - sz), mt = new T.MeshStandardMaterial({ color: deep(s.col === undefined ? 0xffffff : s.col, 0.5), roughness: 0.12, envMapIntensity: 1.3, flatShading: true, transparent: true, opacity: 0.93 });
        for (let i = 0; i < cnt; i++) {
          const m = new T.Mesh(cryG[cube ? 1 : 0], mt), t = (i + j * 0.5) * 2.4, r = R * Math.sqrt((i + 0.4) / cnt), z = sz * (0.6 + ((i * 7) % 5) * 0.14); let h = 0; while (h < 1 && S.at(h) < r) h += 0.02;
          m.scale.setScalar(z); m.position.set(Math.cos(t) * r, Math.max(h + z * 0.3, y1 - z * 0.12), Math.sin(t) * r); m.rotation.set((i * 1.3) % 0.7 - 0.3, i * 1.9, (i * 0.9) % 0.6 - 0.3); m.renderOrder = 5; n.cry.add(m);
        }
      });
    }
    // lumps of metal or marble
    const want = metals.map(p => p.k + Math.min(8, Math.max(1, Math.ceil(p.n / (p.k === 'Fe' ? 0.25 : 1.2))))).join() + '|' + coat.map(p => p.k + (p.n / (metals[0] ? metals[0].n + p.n : 1)).toFixed(1)).join();
    if (n.bkey !== want) {
      n.bkey = want; n.bits.children.slice().forEach(m => { n.bits.remove(m); m.material.dispose(); }); let q = 3;
      metals.forEach(p => {
        const s = C.SO[p.k], c = coat.length ? mix(s.col, C.SO[coat[0].k].col, Math.min(0.9, 0.35 + 2 * coat[0].n / (p.n + coat[0].n))) : s.col, cnt = Math.min(p.k === 'Fe' ? 24 : 8, Math.max(1, Math.ceil(p.n / (p.k === 'Fe' ? 0.12 : 1.2)))), mt = new T.MeshStandardMaterial({ color: W.lin(c), roughness: s.metal && !coat.length ? 0.35 : 0.85, metalness: s.metal && !coat.length ? 0.6 : 0 });
        const f = Math.min(1, 0.55 + p.n / cnt * 0.4), R = Math.min(S.at(0.3) * 0.62, 0.8);
        for (let i = 0; i < cnt; i++) { const m = new T.Mesh(bitG[s.piece], mt), a = q * 2.4, r = R * Math.sqrt((i % 5) / 5) * (S.r < 0.5 ? 0.6 : 1); m.position.set(Math.cos(a) * r, 0.1 + (S.r < 0.5 ? 0.12 : 0.02) + Math.floor(i / 3) * 0.1, Math.sin(a) * r); m.rotation.set(q, q * 1.7, q * 0.6); m.scale.setScalar(f); n.bits.add(m); q++; }
      });
    }
  };

  /* ---------------- pictures for the tray ---------------- */
  const PX = 112; let rt = null, icS, icC; const pics = {};
  K.icon = function (d) {
    if (pics[d.id]) return pics[d.id];
    if (!rt) { rt = new T.WebGLRenderTarget(PX, PX); rt.texture.encoding = T.sRGBEncoding; icS = new T.Scene(); icS.environment = W.scene.environment; icS.add(new T.DirectionalLight(0xffffff, 1)); icC = new T.PerspectiveCamera(24, 1, 0.1, 60); }
    const g = d.type === 'chem' ? K.bottle(d) : (() => { const q = new T.Group(), P = W.Parts(); M[d.live && d.kind !== 'splint' ? d.live : d.model](P); P.mesh(q, false); return q; })();
    icS.add(g); const b = new T.Box3().setFromObject(g), c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3()).length() / 2;
    icC.position.set(c.x + s * 1.1, c.y + s * 1.5, c.z + s * 4.6); icC.lookAt(c);
    const r = W.renderer, bg = new T.Color(); r.getClearColor(bg); const al = r.getClearAlpha(); r.setClearColor(0x000000, 0); r.setRenderTarget(rt); r.clear(); r.render(icS, icC);
    const px = new Uint8Array(PX * PX * 4); r.readRenderTargetPixels(rt, 0, 0, PX, PX, px); r.setRenderTarget(null); r.setClearColor(bg, al); icS.remove(g);
    const cv = document.createElement('canvas'); cv.width = cv.height = PX; const x = cv.getContext('2d'), im = x.createImageData(PX, PX);
    for (let y = 0; y < PX; y++) im.data.set(px.subarray((PX - 1 - y) * PX * 4, (PX - y) * PX * 4), y * PX * 4); x.putImageData(im, 0, 0);
    return (pics[d.id] = cv.toDataURL());
  };
})();
