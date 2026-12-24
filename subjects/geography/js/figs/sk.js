/* Fresh Geography figures, Geographical Skills: maps (k1-1 to k1-4), graphs and numbers (k2-1, k2-2), images and GIS (k3-1, k3-2), command words and marking (k4-1). Format: js/fig.js. */
(function (G) {
  'use strict';

  /* ---------- shared helpers ---------- */
  const PTS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const NAMES = ['north', 'north-north-east', 'north-east', 'east-north-east', 'east', 'east-south-east', 'south-east', 'south-south-east', 'south', 'south-south-west', 'south-west', 'west-south-west', 'west', 'west-north-west', 'north-west', 'north-north-west'];
  const point16 = b => Math.round((((b % 360) + 360) % 360) / 22.5) % 16;
  const b3 = b => String(Math.round(b) % 360).padStart(3, '0') + '°';
  const grp = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const dp = (n, d) => { const s = (+n).toFixed(d); return s.indexOf('.') < 0 ? s : s.replace(/\.?0+$/, ''); };
  const inPoly = (x, y, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const xi = P[i][0], yi = P[i][1], xj = P[j][0], yj = P[j][1]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const segDist = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L)); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
  const lineDist = (x, y, P) => { let m = 1e9; for (let i = 1; i < P.length; i++) m = Math.min(m, segDist(x, y, P[i - 1], P[i])); return m; };
  /* contour lines by marching squares: one path string of short segments for each level */
  function contours(fn, x0, y0, x1, y1, s, levels) {
    const nx = Math.ceil((x1 - x0) / s), ny = Math.ceil((y1 - y0) / s), X = i => Math.min(x1, x0 + i * s), Y = j => Math.min(y1, y0 + j * s), V = [];
    for (let j = 0; j <= ny; j++) { const row = []; for (let i = 0; i <= nx; i++) row.push(fn(X(i), Y(j))); V.push(row); }
    return levels.map(L => {
      let d = '';
      const seg = (p, q) => { d += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`; };
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const a = V[j][i], b = V[j][i + 1], c = V[j + 1][i + 1], e = V[j + 1][i];
        const k = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (e > L ? 1 : 0);
        if (k === 0 || k === 15) continue;
        const t = (p, q) => (L - p) / (q - p);
        const T = [X(i) + (X(i + 1) - X(i)) * t(a, b), Y(j)], R = [X(i + 1), Y(j) + (Y(j + 1) - Y(j)) * t(b, c)];
        const B = [X(i) + (X(i + 1) - X(i)) * t(e, c), Y(j + 1)], Lf = [X(i), Y(j) + (Y(j + 1) - Y(j)) * t(a, e)];
        switch (k) {
          case 1: case 14: seg(Lf, B); break;
          case 2: case 13: seg(B, R); break;
          case 3: case 12: seg(Lf, R); break;
          case 4: case 11: seg(T, R); break;
          case 5: seg(Lf, T); seg(B, R); break;
          case 6: case 9: seg(T, B); break;
          case 7: case 8: seg(Lf, T); break;
          case 10: seg(T, R); seg(Lf, B); break;
        }
      }
      return d;
    });
  }
  /* a smooth, slightly irregular closed outline (many points, so it can be tested with inPoly) */
  function blob(cx, cy, rx, ry, w, n) {
    const P = []; n = n || 120;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = 1 + w.reduce((s, q) => s + q[0] * Math.sin(q[1] * a + q[2]), 0); P.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); }
    return P;
  }
  const polyD = P => 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';

  /* ================= k1-1 Grid references, direction and bearings ================= */

  G.def('sk-grid-refs', {
    t: 'Grid references: read one, then find one', k: 'sim', h: 384,
    c: 'Tap or drag the pin to read its four- and six-figure grid references; it snaps to tenths of a square. In Find it, tap the place asked for. Each square is 1 km.',
    draw(f) {
      const C = f.C, S = 110, x0 = 100, yb = 350, E0 = 33, N0 = 26, nE = 4, nN = 3, yt = yb - nN * S, T = S / 10;
      const X = e => x0 + (e - E0) * S, Y = n => yb - (n - N0) * S;
      f.rect(x0, yt, nE * S, nN * S, { fill: '#f3eedd', stroke: 'none' });
      f.path(f.smooth(blob(268, 78, 46, 34, [[0.08, 3, 1], [0.06, 5, 2]], 60), true), { fill: '#bcd29a', stroke: C.veg2, 'stroke-width': 1 });
      f.path(f.smooth(blob(486, 298, 40, 30, [[0.07, 3, 0.4], [0.05, 4, 2]], 60), true), { fill: C.water, stroke: C.water2, 'stroke-width': 1.2 });
      f.path(f.smooth([[150, 20], [168, 80], [150, 140], [190, 190], [300, 258], [380, 300], [448, 300]]), { stroke: C.water2, 'stroke-width': 3 });
      f.path(f.smooth([[100, 176], [200, 196], [300, 196], [420, 150], [540, 136]]), { stroke: '#d9a441', 'stroke-width': 4 });
      f.circle(276, 207, 4.5, { fill: C.ink, stroke: 'none' }); f.line(276, 194, 276, 202, { 'stroke-width': 1.4 }); f.line(272, 197, 280, 197, { 'stroke-width': 1.4 });
      f.text(268, 82, 'Wood', { cls: 'sm halo', al: 'middle' });
      f.text(486, 303, 'Lake', { cls: 'sm halo', al: 'middle' });
      f.text(288, 228, 'Church', { cls: 'sm halo', al: 'start' });
      const lines = f.g();
      for (let e = E0; e <= E0 + nE; e++) { f.line(X(e), yt, X(e), yb, { stroke: C.cool, 'stroke-width': 1.2 }, lines); f.text(X(e), yb + 26, String(e), { cls: 'b', al: 'middle', fill: C.cool }); }
      for (let n = N0; n <= N0 + nN; n++) { f.line(x0, Y(n), X(E0 + nE), Y(n), { stroke: C.cool, 'stroke-width': 1.2 }, lines); f.text(x0 - 16, Y(n) + 5, String(n), { cls: 'b', al: 'end', fill: C.cool }); }
      f.text(x0 + nE * S + 16, yb + 26, 'Eastings', { cls: 'sm mute', al: 'start' });
      f.text(36, (yt + yb) / 2, 'Northings', { cls: 'sm mute', al: 'middle', transform: `rotate(-90 36 ${(yt + yb) / 2})` });
      const sq = f.rect(0, 0, S, S, { fill: 'rgba(240,154,46,.16)', stroke: C.sun, 'stroke-width': 2 });
      const ticks = f.path('', { stroke: C.sun, 'stroke-width': 1.4 });
      const guide = f.path('', { stroke: C.warm, 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
      const target = f.circle(0, 0, 13, { stroke: C.good, 'stroke-width': 2.5, 'stroke-dasharray': '4 3', opacity: 0 });
      const targetSq = f.rect(0, 0, S, S, { fill: 'rgba(22,147,90,.12)', stroke: C.good, 'stroke-width': 2.5, 'stroke-dasharray': '6 4', opacity: 0 });
      const pin = f.g();
      f.circle(0, 0, 9, { stroke: C.warm, 'stroke-width': 2.4, fill: 'rgba(255,255,255,.35)' }, pin); f.circle(0, 0, 2.2, { fill: C.warm, stroke: 'none' }, pin);
      const hit = f.rect(x0, yt, nE * S, nN * S, { fill: 'rgba(0,0,0,0)', stroke: 'none' });
      let k = 16, m = 13, mode = 0, q = null, qn = 0, answered = false;
      const ref = (kk, mm) => { const e = E0 + Math.floor(kk / 10), n = N0 + Math.floor(mm / 10); return { e, n, te: kk % 10, tn: mm % 10, four: `${e}${n}`, six: `${e}${kk % 10}${n}${mm % 10}` }; };
      function paint() {
        const px = x0 + k * T, py = yb - m * T, r = ref(k, m), sx = X(r.e), sy = Y(r.n + 1);
        pin.setAttribute('transform', `translate(${px} ${py})`);
        const show = mode === 0 || answered;
        f.set(sq, { x: sx, y: sy, opacity: show ? 1 : 0 });
        let d = ''; for (let i = 1; i < 10; i++) { const L = i === 5 ? 9 : 5; d += `M${sx + i * T} ${sy + S}v${-L}M${sx} ${sy + S - i * T}h${L}`; }
        f.set(ticks, { d, opacity: show ? 1 : 0 });
        f.set(guide, { d: `M${px} ${py}V${sy + S}M${px} ${py}H${sx}`, opacity: show ? 1 : 0 });
        if (mode === 0) f.out(`Square <b>${r.four}</b> (four figures). Point <b>${r.six}</b> (six figures): ${r.e} and ${r.te} tenths across, then ${r.n} and ${r.tn} tenths up.`);
      }
      function ask() {
        const R = f.rand(97 + qn * 13); qn++; answered = false;
        q = R() < 0.35 ? { six: false, e: E0 + Math.floor(R() * nE), n: N0 + Math.floor(R() * nN) } : { six: true, k: 1 + Math.floor(R() * 38), m: 1 + Math.floor(R() * 28) };
        f.set(target, { opacity: 0 }); f.set(targetSq, { opacity: 0 }); paint();
        f.out(q.six ? `Find <b>${ref(q.k, q.m).six}</b> and tap that point.` : `Tap anywhere in square <b>${q.e}${q.n}</b>.`);
      }
      function check() {
        const r = ref(k, m); answered = true; paint();
        if (q.six) {
          const t = ref(q.k, q.m), dk = Math.abs(k - q.k), dm = Math.abs(m - q.m);
          f.set(target, { cx: x0 + q.k * T, cy: yb - q.m * T, opacity: 1 });
          f.out(dk === 0 && dm === 0 ? `<b>Right:</b> ${t.six}, ${t.e} and ${t.te} tenths across, ${t.n} and ${t.tn} tenths up. Press New question.`
            : dk <= 1 && dm <= 1 ? `<b>Close:</b> you tapped ${r.six}, one tenth out. Mark schemes often allow that, but aim for the green ring.`
              : `<b>Not quite:</b> you tapped ${r.six}. The green ring is ${t.six}: go along to easting ${t.e} and ${t.te} tenths, then up from northing ${t.n} by ${t.tn} tenths.`);
        } else {
          f.set(targetSq, { x: X(q.e), y: Y(q.n + 1), opacity: 1 });
          f.out(r.e === q.e && r.n === q.n ? `<b>Right:</b> square ${q.e}${q.n} lies to the right of easting ${q.e} and above northing ${q.n}. Press New question.`
            : `<b>Not quite:</b> that is square ${r.four}. Square ${q.e}${q.n} is the green one: its bottom left corner is where easting ${q.e} meets northing ${q.n}.`);
        }
      }
      f.drag(hit, {
        label: 'Map: move the pin',
        on(x, y) { k = f.clamp(Math.round((x - x0) / T), 0, 39); m = f.clamp(Math.round((yb - y) / T), 0, 29); if (mode === 1 && q) check(); else paint(); },
        key(dx, dy) { k = f.clamp(k + dx, 0, 39); m = f.clamp(m - dy, 0, 29); if (mode === 1 && q) check(); else paint(); }
      });
      const nq = f.btn('New question', ask); nq.style.display = 'none';
      f.choice({ l: 'Mode', o: ['Read it', 'Find it'], v: 0, on: i => { mode = i; nq.style.display = i ? '' : 'none'; f.set(target, { opacity: 0 }); f.set(targetSq, { opacity: 0 }); if (i) ask(); else { answered = false; paint(); } } });
      paint();
    }
  });

  G.def('sk-compass-16', {
    t: 'The 16-point compass', k: 'dia', h: 400,
    c: 'North is at the top of the map. Each point is 22.5° from the next. Tap a point for its bearing, or press Hide labels and name all sixteen.',
    draw(f) {
      const C = f.C, cx = 320, cy = 200, R = 140;
      f.circle(cx, cy, R, { stroke: C.line, 'stroke-width': 1 });
      f.circle(cx, cy, R * 0.55, { stroke: C.faint, 'stroke-width': 1 });
      for (let i = 0; i < 16; i++) {
        const a = i * 22.5 * Math.PI / 180, len = i % 4 === 0 ? R : i % 2 === 0 ? R * 0.78 : R * 0.58, w = i % 4 === 0 ? 2.4 : i % 2 === 0 ? 1.6 : 1.1;
        const ex = cx + Math.sin(a) * len, ey = cy - Math.cos(a) * len, s = 7 - (i % 4 ? (i % 2 ? 3 : 1.5) : 0);
        const lx = cx + Math.sin(a + Math.PI / 2) * s, ly = cy - Math.cos(a + Math.PI / 2) * s, rx = cx - Math.sin(a + Math.PI / 2) * s, ry = cy + Math.cos(a + Math.PI / 2) * s;
        f.poly([[lx, ly], [ex, ey], [rx, ry]], { fill: i === 0 ? C.warm : i % 4 === 0 ? C.ink : i % 2 === 0 ? C.ink3 : '#c9c3b2', stroke: 'none' });
        f.line(cx, cy, ex, ey, { stroke: i === 0 ? C.warm : C.ink2, 'stroke-width': w * 0.4 });
      }
      f.circle(cx, cy, 4, { fill: C.paper, stroke: C.ink, 'stroke-width': 1.4 });
      for (let i = 0; i < 16; i++) {
        const b = i * 22.5, a = b * Math.PI / 180, r = R + (i % 4 === 0 ? 26 : i % 2 === 0 ? 24 : 22), x = cx + Math.sin(a) * r, y = cy - Math.cos(a) * r;
        const bs = (b % 1 ? b.toFixed(1).padStart(5, '0') : String(b).padStart(3, '0')) + '°';
        let d;
        if (i % 4 === 0) d = `${NAMES[i]}, bearing ${bs}: one of the four cardinal points.`;
        else if (i % 2 === 0) d = `${NAMES[i]}, bearing ${bs}: halfway between ${PTS[i - 2]} and ${PTS[(i + 2) % 16]}.`;
        else { const near = Math.round(i / 4) * 4 % 16, mid = i % 4 === 1 ? i + 1 : i - 1; d = `${NAMES[i]}, bearing ${bs}: between ${PTS[near]} and ${PTS[mid]}, nearer to ${PTS[near]}.`; }
        f.label(x, y - 9, PTS[i], { dot: false, cls: i % 4 === 0 ? 'b' : i % 2 === 0 ? '' : 'sm', d });
      }
    }
  });

  G.def('sk-bearing', {
    t: 'Measure a bearing from grid north', k: 'sim', h: 370,
    c: 'Drag the mast (or tap anywhere on the map) to turn the line. The bearing is the angle measured clockwise from grid north, written with three figures.',
    draw(f) {
      const C = f.C, fx0 = 250, fy0 = 192, L = 130;
      f.rect(20, 20, 460, 340, { fill: '#f3eedd', stroke: 'none' });
      for (let x = 70; x < 480; x += 60) f.line(x, 20, x, 360, { stroke: 'rgba(60,127,160,.28)', 'stroke-width': 1 });
      for (let y = 42; y < 360; y += 60) f.line(20, y, 480, y, { stroke: 'rgba(60,127,160,.28)', 'stroke-width': 1 });
      f.arrow(fx0, fy0, fx0, fy0 - 100, { stroke: C.ink, 'stroke-width': 1.6 });
      f.text(fx0 - 9, fy0 - 92, 'N', { cls: 'b', al: 'end' });
      const arc = f.path('', { stroke: C.warm, 'stroke-width': 2, fill: 'rgba(200,85,61,.10)' });
      const ray = f.line(fx0, fy0, fx0, fy0, { stroke: C.ink, 'stroke-width': 2.2 });
      const angT = f.text(0, 0, '', { cls: 'b halo', al: 'middle', fill: C.warm });
      f.rect(fx0 - 7, fy0 - 7, 14, 14, { fill: C.soil, stroke: C.ink, 'stroke-width': 1.2 });
      f.text(fx0 - 12, fy0 + 22, 'Farm', { cls: 'sm halo', al: 'end' });
      const mast = f.g(), mastT = f.text(0, 0, 'Mast', { cls: 'sm halo', al: 'middle' });
      f.path('M-6 8L0 -10L6 8M-3.5 1h7', { stroke: C.ink, 'stroke-width': 1.6 }, mast); f.circle(0, -11, 2.5, { fill: C.warm, stroke: 'none' }, mast);
      const hitR = f.circle(0, 0, 24, { fill: 'rgba(0,0,0,0)', stroke: 'none' }, mast);
      const area = f.rect(20, 20, 460, 340, { fill: 'rgba(0,0,0,0)', stroke: 'none' });
      mast.parentNode.appendChild(mast);
      const rx = 560, ry = 110, rr = 52;
      f.circle(rx, ry, rr, { stroke: C.line, fill: '#fff' });
      for (let i = 0; i < 16; i++) { const a = i * 22.5 * Math.PI / 180, l = i % 4 ? (i % 2 ? 6 : 10) : 14; f.line(rx + Math.sin(a) * rr, ry - Math.cos(a) * rr, rx + Math.sin(a) * (rr - l), ry - Math.cos(a) * (rr - l), { stroke: C.ink3, 'stroke-width': 1 }); }
      [['N', 0, -1], ['E', 1, 0], ['S', 0, 1], ['W', -1, 0]].forEach(([s, dx, dy]) => f.text(rx + dx * (rr - 24), ry + dy * (rr - 24) + 5, s, { cls: 'sm b', al: 'middle' }));
      const wedge = f.path('', { fill: 'rgba(200,85,61,.25)', stroke: C.warm, 'stroke-width': 1.4 });
      const ptT = f.text(rx, ry + rr + 34, '', { cls: 'lg b', al: 'middle', fill: C.warm });
      const brT = f.text(rx, ry + rr + 70, '', { cls: 'b', al: 'middle' });
      f.text(rx, ry - rr - 12, 'Compass point', { cls: 'sm mute', al: 'middle' });
      let b = 135;
      function paint() {
        const a = b * Math.PI / 180, ex = fx0 + Math.sin(a) * L, ey = fy0 - Math.cos(a) * L;
        f.set(ray, { x2: ex.toFixed(1), y2: ey.toFixed(1) });
        mast.setAttribute('transform', `translate(${ex.toFixed(1)} ${ey.toFixed(1)})`);
        f.set(mastT, { x: (fx0 + Math.sin(a) * (L + 26)).toFixed(1), y: (fy0 - Math.cos(a) * (L + 26) + 5).toFixed(1) });
        const r = 36, axp = fx0 + Math.sin(a) * r, ayp = fy0 - Math.cos(a) * r;
        f.set(arc, { d: b > 0 ? `M${fx0} ${fy0}L${fx0} ${fy0 - r}A${r} ${r} 0 ${b > 180 ? 1 : 0} 1 ${axp.toFixed(1)} ${ayp.toFixed(1)}Z` : '' });
        const h = a / 2; f.set(angT, { x: (fx0 + Math.sin(h) * 60).toFixed(1), y: (fy0 - Math.cos(h) * 60 + 5).toFixed(1) }); f.say(angT, b3(b));
        const p = point16(b), back = (b + 180) % 360, a0 = (p * 22.5 - 11.25) * Math.PI / 180, a1 = (p * 22.5 + 11.25) * Math.PI / 180, wr = rr - 2;
        f.set(wedge, { d: `M${rx} ${ry}L${(rx + Math.sin(a0) * wr).toFixed(1)} ${(ry - Math.cos(a0) * wr).toFixed(1)}A${wr} ${wr} 0 0 1 ${(rx + Math.sin(a1) * wr).toFixed(1)} ${(ry - Math.cos(a1) * wr).toFixed(1)}Z` });
        f.say(ptT, PTS[p]); f.say(brT, b3(b));
        f.out(`Bearing of the mast from the farm: <b>${b3(b)}</b>, nearest compass point <b>${PTS[p]}</b> (${NAMES[p]}). The <b>back bearing</b>, from the mast to the farm, is ${b3(back)}, ${PTS[point16(back)]}.`);
      }
      const set = (x, y) => { if (Math.hypot(x - fx0, y - fy0) < 8) return; b = (Math.round(Math.atan2(x - fx0, fy0 - y) * 180 / Math.PI) + 360) % 360; paint(); };
      const key = dx => { b = (b + dx + 360) % 360; paint(); };
      f.drag(mast, { label: 'Mast: turn the line', on: set, key }); f.drag(area, { label: 'Map: point the line', on: set, key });
      hitR.setAttribute('pointer-events', 'all');
      paint();
    }
  });

  /* ================= k1-2 Scale, distance and area ================= */

  G.def('sk-scale', {
    t: 'From map distance to real distance', k: 'sim', h: 290,
    c: 'Choose a scale and a distance measured on the map. The scale line and the working change together. Real distance = map distance × scale number.',
    draw(f) {
      const C = f.C, x0 = 60, U = 50, top = 30;
      f.rect(x0 - 12, top, 10 * U + 24, 34, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 });
      let d = ''; for (let i = 0; i <= 100; i++) { const l = i % 10 === 0 ? 13 : i % 5 === 0 ? 9 : 5; d += `M${x0 + i * U / 10} ${top}v${l}`; }
      f.path(d, { stroke: C.ink, 'stroke-width': 0.9 });
      for (let i = 0; i <= 10; i++) f.text(x0 + i * U, top + 28, String(i), { cls: 'sm', al: 'middle' });
      f.text(x0 + 10 * U + 16, top + 28, 'cm', { cls: 'sm mute', al: 'start' });
      const bar = f.rect(x0, top + 44, 0, 10, { fill: C.teal, stroke: 'none' });
      const drop = f.line(0, top + 54, 0, 150, { stroke: C.teal, 'stroke-width': 1.4, 'stroke-dasharray': '3 3' });
      const dot = f.circle(0, 150, 4.5, { fill: C.teal, stroke: '#fff' });
      f.text(x0, 112, 'Scale line', { cls: 'sm mute halo', al: 'start' });
      const sl = f.g();
      const w1 = f.text(320, 214, '', { cls: 'lg b', al: 'middle' });
      const w2 = f.text(320, 248, '', { cls: 'sm', al: 'middle' });
      const w3 = f.text(320, 274, '', { cls: 'sm mute', al: 'middle' });
      const SC = [25000, 50000, 100000];
      const sc = f.choice({ l: 'Scale', o: ['1 : 25 000', '1 : 50 000', '1 : 100 000'], v: 1, on: upd });
      const md = f.slider({ l: 'Measured on the map', min: 0.5, max: 10, step: 0.1, v: 4, u: 'cm', on: upd });
      function upd() {
        const N = SC[sc.get()], cm = md.get(), kmPerCm = N / 100000, tickKm = N === 25000 ? 0.5 : 1, n = Math.round(10 * kmPerCm / tickKm);
        f.clear(sl);
        const step = tickKm / kmPerCm * U;
        for (let i = 0; i < n; i++) f.rect(x0 + i * step, 144, step, 8, { fill: i % 2 ? '#fff' : C.ink, stroke: C.ink, 'stroke-width': 1 }, sl);
        for (let i = 0; i <= n; i++) f.text(x0 + i * step, 172, dp(i * tickKm, 1), { cls: 'sm', al: 'middle' }, sl);
        f.text(x0 + n * step + 16, 172, 'km', { cls: 'sm mute', al: 'start' }, sl);
        const ex = x0 + cm * U;
        f.set(bar, { width: cm * U }); f.set(drop, { x1: ex, x2: ex }); f.set(dot, { cx: ex });
        const groundCm = Math.round(cm * N), km = cm * kmPerCm;
        f.say(w1, `${dp(cm, 1)} cm × ${grp(N)} = ${grp(groundCm)} cm = ${dp(km, 3)} km`);
        f.say(w2, `1 cm on the map = ${N === 100000 ? '1 km' : grp(N / 100) + ' m'} on the ground`);
        f.say(w3, `One 1 km grid square is ${dp(100000 / N, 1)} cm × ${dp(100000 / N, 1)} cm on this map`);
        f.out(`${dp(cm, 1)} cm on a 1 : ${grp(N)} map is <b>${dp(km, 3)} km</b> on the ground. Divide centimetres by 100 000 to get kilometres. ${N === 25000 ? '1 : 25 000 is the <b>largest scale</b> here: a small area in the most detail.' : N === 100000 ? '1 : 100 000 is the <b>smallest scale</b> here: a larger area in less detail.' : ''}`);
      }
      upd();
    }
  });

  G.def('sk-winding', {
    t: 'Measuring a winding road with a paper strip', k: 'sim', h: 330,
    c: 'Step through the paper strip method on a 1 : 50 000 map, using the road from the notes (9.8 cm along its bends, 7.0 cm in a straight line).',
    draw(f) {
      const C = f.C, A = [110, 150], dy = [0, -70, -20, -90, -30, 0], U = 50;
      const make = a => dy.map((d, i) => [A[0] + i * 70, A[1] + d * a]);
      const len = P => P.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0);
      let lo = 0.5, hi = 3; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (len(make(mid)) < 9.8 * U) lo = mid; else hi = mid; }
      const P = make((lo + hi) / 2), B = P[5], segs = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), cum = [0];
      segs.forEach(s => cum.push(cum[cum.length - 1] + s));
      f.rect(20, 16, 600, 184, { fill: '#eef0dc', stroke: 'none' });
      f.path('M20 60 Q200 80 330 50 T620 70M60 200 Q90 120 40 16M520 16 Q560 120 600 200', { stroke: 'rgba(77,106,53,.25)', 'stroke-width': 1 });
      const road = f.smooth(P);
      f.path('M' + P.map(p => p[0] + ' ' + p[1].toFixed(1)).join('L'), { stroke: C.ink2, 'stroke-width': 7 });
      f.path('M' + P.map(p => p[0] + ' ' + p[1].toFixed(1)).join('L'), { stroke: '#e8b84f', 'stroke-width': 4.5 });
      void road;
      const done = f.path('', { stroke: C.warm, 'stroke-width': 2.6 });
      const straight = f.g();
      f.line(A[0], A[1], B[0], B[1], { stroke: C.teal, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, straight);
      f.text((A[0] + B[0]) / 2, A[1] + 24, '7.0 cm', { cls: 'sm b halo', al: 'middle', fill: C.teal }, straight);
      const marks = f.path('', { stroke: C.warm, 'stroke-width': 2 });
      const strip = f.g();
      f.circle(A[0], A[1], 5, { fill: C.ink, stroke: '#fff' }); f.circle(B[0], B[1], 5, { fill: C.ink, stroke: '#fff' });
      f.text(A[0] - 12, A[1] + 5, 'A', { cls: 'b', al: 'end' }); f.text(B[0] + 12, B[1] + 5, 'B', { cls: 'b', al: 'start' });
      f.text(70, 232, 'Paper strip', { cls: 'sm mute', al: 'start' });
      const s0 = 70, sy = 242, sBar = f.rect(s0, sy, 0, 16, { fill: '#fff', stroke: C.ink2, 'stroke-width': 1.2 }), sMarks = f.path('', { stroke: C.warm, 'stroke-width': 2 });
      const sT = f.text(570, 232, '', { cls: 'sm b', al: 'end', fill: C.warm });
      const scale = f.g({ opacity: 0 });
      for (let i = 0; i < 5; i++) f.rect(s0 + i * 100, 274, 100, 8, { fill: i % 2 ? '#fff' : C.ink, stroke: C.ink, 'stroke-width': 1 }, scale);
      for (let i = 0; i <= 5; i++) f.text(s0 + i * 100, 302, String(i), { cls: 'sm', al: 'middle' }, scale);
      f.text(s0 + 516, 302, 'km', { cls: 'sm mute', al: 'start' }, scale);
      const fin = f.line(s0 + 490, sy - 2, s0 + 490, 286, { stroke: C.warm, 'stroke-width': 1.6, 'stroke-dasharray': '3 3' }, scale);
      void fin;
      const perp = (p, q, at, l) => { const dx = q[0] - p[0], dy2 = q[1] - p[1], L = Math.hypot(dx, dy2) || 1, nx = -dy2 / L * l, ny = dx / L * l; return `M${(at[0] - nx).toFixed(1)} ${(at[1] - ny).toFixed(1)}L${(at[0] + nx).toFixed(1)} ${(at[1] + ny).toFixed(1)}`; };
      f.steps([
        ['A ruler first.', 'A ruler from A to B measures only the straight line: <b>7.0 cm</b>, which is 3.5 km at 1 : 50 000. The road bends, so it is longer.'],
        ['First straight part.', 'Lay the straight edge of a paper strip along the road from A. Mark the strip and the map at the first bend.'],
        ['Pivot at the bend.', 'Hold the mark with a pencil point and <b>pivot</b> the strip so its edge follows the next straight part. Mark the next bend.'],
        ['Pivot again.', 'Keep the strip turning at each bend, marking every one.'],
        ['And again.', 'One more bend, one more pivot and mark.'],
        ['Reach B.', 'At B make the last mark. The strip now holds the whole length of the road: <b>9.8 cm</b>.'],
        ['Read the scale line.', 'Lay the strip along the scale line: 9.8 cm × 0.5 km = <b>4.9 km</b>. The winding distance is longer than the straight line (3.5 km), as it must be.']
      ], i => {
        const n = Math.min(i, 5);
        f.set(straight, { opacity: i === 0 || i === 6 ? 1 : 0.25 });
        f.set(done, { d: n > 1 ? 'M' + P.slice(0, i === 6 ? 6 : n).map(p => p[0] + ' ' + p[1].toFixed(1)).join('L') : '' });
        let md = ''; for (let v = 0; v <= n; v++) { const a = P[Math.max(0, v - 1)], b = P[Math.min(5, Math.max(1, v))]; md += perp(a, b, P[v], 8); }
        f.set(marks, { d: i > 0 ? md : '' });
        f.clear(strip);
        if (i >= 1 && i <= 5) {
          const p = P[i - 1], q = P[i], ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, g = f.g({ transform: `translate(${p[0]} ${p[1].toFixed(1)}) rotate(${ang.toFixed(1)})` }, strip);
          f.rect(-4, 5, segs[i - 1] + 12, 13, { fill: 'rgba(255,255,255,.92)', stroke: C.ink2, 'stroke-width': 1.1 }, g);
          f.line(0, 4, 0, 18, { stroke: C.warm, 'stroke-width': 2 }, g); f.line(segs[i - 1], 4, segs[i - 1], 18, { stroke: C.warm, 'stroke-width': 2 }, g);
        }
        const L = i === 0 ? 0 : cum[n];
        f.set(sBar, { width: L }); let sm = ''; for (let v = 0; v <= n && i > 0; v++) sm += `M${(s0 + cum[v]).toFixed(1)} ${sy - 3}v22`; f.set(sMarks, { d: sm });
        f.say(sT, i === 0 ? '' : i === 6 ? '9.8 cm = 4.9 km' : `${dp(L / U, 1)} cm so far`);
        f.set(scale, { opacity: i === 6 ? 1 : 0 });
      });
    }
  });

  G.def('sk-area', {
    t: 'Estimating area by counting squares', k: 'sim', h: 350,
    c: 'Each grid square is 1 km². Choose a counting rule and move the feature to see how the count changes. The shapes are made up; the exact area is worked out by the computer to compare.',
    draw(f) {
      const C = f.C, S = 72, nx = 7, ny = 4, x0 = 68, y0 = 24;
      const SH = [
        { n: 'forest', cx: 318, cy: 168, rx: 170, ry: 112, w: [[0.09, 3, 0.5], [0.06, 5, 1.7], [0.04, 7, 0.2]], fill: '#a9c784', st: C.veg2 },
        { n: 'lake', cx: 330, cy: 160, rx: 120, ry: 74, w: [[0.12, 2, 1.2], [0.07, 3, 0.1], [0.05, 6, 2.2]], fill: C.water, st: C.water2 }
      ];
      f.rect(x0, y0, nx * S, ny * S, { fill: '#f3eedd', stroke: 'none' });
      const shapeEl = f.path('', { 'stroke-width': 1.4 });
      const cells = f.g();
      const gl = f.g();
      for (let i = 0; i <= nx; i++) f.line(x0 + i * S, y0, x0 + i * S, y0 + ny * S, { stroke: C.cool, 'stroke-width': 1.1 }, gl);
      for (let j = 0; j <= ny; j++) f.line(x0, y0 + j * S, x0 + nx * S, y0 + j * S, { stroke: C.cool, 'stroke-width': 1.1 }, gl);
      f.text(x0, y0 + ny * S + 26, 'One square = 1 km²', { cls: 'sm mute', al: 'start' });
      const sumT = f.text(x0 + nx * S, y0 + ny * S + 26, '', { cls: 'sm b', al: 'end' });
      let shp = 0, rule = 0, dx = 0;
      const sh = f.choice({ l: 'Feature', o: ['Forest', 'Lake'], v: 0, on: i => { shp = i; upd(); } });
      const ru = f.choice({ l: 'Rule', o: ['Part squares as halves', 'Count if over half'], v: 0, on: i => { rule = i; upd(); } });
      void sh; void ru;
      f.slider({ l: 'Move the feature', min: -40, max: 40, step: 4, v: 0, u: '', fmt: v => (v > 0 ? 'right ' : v < 0 ? 'left ' : 'centre ') + (v ? Math.abs(v) : ''), on: v => { dx = v; upd(); } });
      function upd() {
        const s = SH[shp], P = blob(s.cx + dx, s.cy, s.rx, s.ry, s.w, 140);
        f.set(shapeEl, { d: f.smooth(P, true), fill: s.fill, stroke: s.st });
        f.clear(cells);
        let nf = 0, np = 0, nh = 0, area = 0;
        for (let i = 0, j = P.length - 1; i < P.length; j = i++) area += P[j][0] * P[i][1] - P[i][0] * P[j][1];
        area = Math.abs(area) / 2 / (S * S);
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
          let c = 0; const sx = x0 + i * S, sy = y0 + j * S;
          for (let a = 0; a < 10; a++) for (let b = 0; b < 10; b++) if (inPoly(sx + (a + 0.5) * S / 10, sy + (b + 0.5) * S / 10, P)) c++;
          const fr = c / 100, cx = sx + S / 2, cy = sy + S / 2 + 6;
          if (fr >= 0.97) { nf++; f.rect(sx + 3, sy + 3, S - 6, S - 6, { fill: 'rgba(27,94,102,.16)', stroke: C.teal, 'stroke-width': 1.4 }, cells); f.text(cx, cy, '1', { cls: 'b halo', al: 'middle', fill: C.teal }, cells); }
          else if (fr > 0.03) {
            np++; const over = fr > 0.5; if (over) nh++;
            f.rect(sx + 3, sy + 3, S - 6, S - 6, { fill: 'none', stroke: C.sun, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, cells);
            f.text(cx, cy, rule === 0 ? '½' : over ? '1' : '0', { cls: 'b halo' + (rule === 1 && !over ? ' mute' : ''), al: 'middle', fill: rule === 1 && !over ? null : '#a85d00' }, cells);
          }
        }
        const est = rule === 0 ? nf + np * 0.5 : nf + nh;
        f.say(sumT, `Estimate ≈ ${dp(est, 1)} km²`);
        f.out(rule === 0
          ? `Full squares: <b>${nf}</b>. Part squares: <b>${np}</b>, each counted as a half. Area ≈ ${nf} + (${np} × 0.5) = <b>${dp(est, 1)} km²</b>. The ${s.n} really covers ${dp(area, 1)} km².`
          : `Full squares: <b>${nf}</b>. Part squares more than half filled: <b>${nh}</b> of ${np}. Area ≈ ${nf} + ${nh} = <b>${est} km²</b>. The ${s.n} really covers ${dp(area, 1)} km².`);
      }
      upd();
    }
  });

  /* ================= k1-3 Contours, gradient and cross-sections ================= */

  G.def('sk-contour-patterns', {
    t: 'Contour patterns and the land they show', k: 'sim', h: 320,
    c: 'Pick a landform. The map shows its contours from above; the side view shows the land along the line X to Y. The heights come from a simple model.',
    draw(f) {
      const C = f.C, px0 = 30, py0 = 44, pw = 270, ph = 240, qx0 = 360, qx1 = 610, qb = 270, qt = 70, HM = 120;
      const sm = (a) => Math.sqrt(a * a + 0.002);
      const TY = [
        { n: 'Hill', lv: [20, 40, 60, 80], h: (u, v) => 100 * Math.exp(-(((u - .5) / .3) ** 2 + ((v - .5) / .27) ** 2) * 1.6), line: [[.04, .5], [.96, .5]], lab: [[[.5, .5], [.08, .08]], [[.5, .5], [.92, .08]], [[.5, .5], [.92, .92]], [[.5, .5], [.08, .92]]],
          say: '<b>Closed rings</b> with heights rising inwards show a <b>hill</b>. The side view rises to a summit and falls again.' },
        { n: 'Steep and gentle', lv: [20, 40, 60, 80], h: (u, v) => { const dx = u - .66, sx = dx < 0 ? .58 : .2, r = Math.hypot(dx / sx, (v - .5) / .42); return 100 * (1 - (Math.sqrt(r * r + .0064) - .08)); }, line: [[.04, .5], [.96, .5]], lab: [[[.66, .5], [.04, .14]], [[.66, .5], [.04, .86]]],
          say: 'Contours <b>close together</b> show a <b>steep slope</b> (the east side); contours <b>far apart</b> show a <b>gentle slope</b> (the west side).' },
        { n: 'Valley', lv: [20, 40, 60, 80], h: (u, v) => 15 + 75 * (1 - v) + 90 * sm(u - .5), line: [[.06, .5], [.94, .5]], lab: [[[.28, .99], [.28, .01]], [[.72, .99], [.72, .01]]], stream: true,
          say: 'The contours make <b>V shapes pointing uphill</b>, towards the higher numbers, and a stream runs in the bottom: a <b>valley</b>. The side view dips.' },
        { n: 'Spur', lv: [20, 40, 60, 80], h: (u, v) => 75 * (1 - v) - 90 * sm(u - .5) + 50, line: [[.06, .5], [.94, .5]], lab: [[[.8, .99], [.8, .01]], [[.2, .99], [.2, .01]]],
          say: 'The contours make <b>V shapes pointing downhill</b>, towards the lower numbers: a <b>spur</b>, a ridge of high land sticking out. The side view rises in the middle.' },
        { n: 'Convex', lv: [10, 30, 50, 70, 90], h: (u, v) => 100 * (1 - Math.pow(Math.max(0, v), 2.5)) + 3 * Math.sin(u * 9), line: [[.5, .97], [.5, .03]], lab: [[[.14, .995], [.14, .005]], [[.86, .995], [.86, .005]]],
          say: 'Contours <b>close at the bottom</b> and <b>far apart at the top</b>: a <b>convex</b> slope, steep low down and gentle near the top.' },
        { n: 'Concave', lv: [10, 30, 50, 70, 90], h: (u, v) => 100 * Math.pow(Math.max(0, 1 - v), 2.5) + 3 * Math.sin(u * 9), line: [[.5, .97], [.5, .03]], lab: [[[.14, .995], [.14, .005]], [[.86, .995], [.86, .005]]],
          say: 'Contours <b>far apart at the bottom</b> and <b>close at the top</b>: a <b>concave</b> slope, gentle low down and steep near the top.' }
      ];
      f.text(px0 + pw / 2, 26, 'Map from above', { cls: 'sm b', al: 'middle' });
      f.text((qx0 + qx1) / 2, 26, 'Side view, X to Y', { cls: 'sm b', al: 'middle' });
      f.rect(px0, py0, pw, ph, { fill: '#f3eedd', stroke: C.line, 'stroke-width': 1 });
      const cg = f.g(), stream = f.path('', { stroke: C.water2, 'stroke-width': 2.4 }), lab = f.g(), xy = f.g();
      f.arrow(px0 + pw - 10, 38, px0 + pw - 10, 12, { stroke: C.ink2, 'stroke-width': 1.4 }); f.text(px0 + pw - 2, 32, 'N', { cls: 'sm b', al: 'start' });
      f.line(qx0, qt - 8, qx0, qb, {}); f.line(qx0, qb, qx1, qb, {});
      [0, 40, 80, 120].forEach(m => f.text(qx0 - 8, qb - (qb - qt) * m / HM + 4, String(m), { cls: 'sm mute', al: 'end' }));
      f.text(qx0 + 6, qt - 14, 'Height (m)', { cls: 'sm mute', al: 'start' });
      const guides = f.g(), prof = f.path('', { fill: '#e4dbc3', stroke: C.ink, 'stroke-width': 2 }), dots = f.g();
      const qX = f.text(qx0, qb + 20, 'X', { cls: 'b', al: 'middle' }), qY = f.text(qx1, qb + 20, 'Y', { cls: 'b', al: 'middle' });
      void qX; void qY;
      function show(i) {
        const t = TY[i], P = (u, v) => [px0 + u * pw, py0 + v * ph], fn = (x, y) => t.h((x - px0) / pw, (y - py0) / ph);
        f.clear(cg); f.clear(lab); f.clear(xy); f.clear(guides); f.clear(dots);
        contours(fn, px0, py0, px0 + pw, py0 + ph, 4, t.lv).forEach(d => f.path(d, { stroke: C.clay, 'stroke-width': 1.5 }, cg));
        f.set(stream, { d: t.stream ? f.smooth([P(.5, .02), P(.505, .3), P(.495, .6), P(.5, .99)]) : '' });
        t.lv.forEach((L, li) => {
          const ray = t.lab[li % t.lab.length]; let prev = null;
          for (let k = 0; k <= 300; k++) {
            const u = f.lerp(ray[0][0], ray[1][0], k / 300), v = f.lerp(ray[0][1], ray[1][1], k / 300), hh = t.h(u, v);
            if (prev != null && (prev - L) * (hh - L) < 0) { const p = P(u, v); f.text(p[0], p[1] + 4, String(L), { cls: 'sm b halo', al: 'middle', fill: C.clay }, lab); break; }
            prev = hh;
          }
        });
        const a = P(...t.line[0]), b = P(...t.line[1]);
        f.line(a[0], a[1], b[0], b[1], { stroke: C.ink, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }, xy);
        const vert = Math.abs(a[0] - b[0]) < 1;
        f.text(vert ? a[0] + 12 : a[0] - 2, vert ? a[1] - 2 : a[1] - 8, 'X', { cls: 'b halo', al: vert ? 'start' : 'start' }, xy);
        f.text(vert ? b[0] + 12 : b[0] + 2, vert ? b[1] + 14 : b[1] - 8, 'Y', { cls: 'b halo', al: vert ? 'start' : 'end' }, xy);
        t.lv.forEach(L => f.line(qx0, qb - (qb - qt) * L / HM, qx1, qb - (qb - qt) * L / HM, { stroke: 'rgba(154,79,37,.22)', 'stroke-width': 1 }, guides));
        const pts = []; let pv = null;
        for (let k = 0; k <= 120; k++) {
          const u = f.lerp(t.line[0][0], t.line[1][0], k / 120), v = f.lerp(t.line[0][1], t.line[1][1], k / 120), hh = f.clamp(t.h(u, v), 0, HM), x = f.lerp(qx0, qx1, k / 120), y = qb - (qb - qt) * hh / HM;
          pts.push([x, y]);
          if (pv != null) t.lv.forEach(L => { if ((pv - L) * (hh - L) <= 0 && pv !== hh) f.circle(x, qb - (qb - qt) * L / HM, 3, { fill: C.clay, stroke: '#fff', 'stroke-width': 1 }, dots); });
          pv = hh;
        }
        f.set(prof, { d: `M${qx0} ${qb}L` + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + `L${qx1} ${qb}Z` });
        f.out(t.say + ' Each dot in the side view is a place where the line crosses a contour.');
      }
      f.choice({ l: 'Landform', o: TY.map(t => t.n), v: 0, on: show });
      show(0);
    }
  });

  G.def('sk-cross-section', {
    t: 'Draw a cross-section from contours', k: 'sim', h: 424,
    c: 'Drag A and B to any two points. Each contour the line crosses becomes a dot at its height; the dots are joined by a smooth curve. Contours every 50 m. The land is a made-up model.',
    draw(f) {
      const C = f.C, mx0 = 50, mx1 = 570, my0 = 18, my1 = 212, base = 398, PX_M = 0.1;
      const rivX = y => 330 - 0.15 * (y - 20) + 8 * Math.sin(y / 30);
      const h = (x, y) => Math.max(0, 22 + (my1 - y) * 0.15 + 250 * Math.exp(-(((x - 180) / 105) ** 2 + ((y - 100) / 78) ** 2)) + 220 * Math.exp(-(((x - 460) / 90) ** 2 + ((y - 96) / 88) ** 2)) - 55 * Math.exp(-(((x - rivX(y)) / 34) ** 2)));
      const LV = [50, 100, 150, 200, 250];
      f.rect(mx0, my0, mx1 - mx0, my1 - my0, { fill: '#f3eedd', stroke: C.line, 'stroke-width': 1 });
      contours(h, mx0, my0, mx1, my1, 5, LV).forEach((d, i) => f.path(d, { stroke: C.clay, 'stroke-width': i === 4 ? 1.9 : 1.3 }));
      const riv = []; for (let y = my0; y <= my1; y += 6) riv.push([rivX(y), y]);
      f.path(f.smooth(riv), { stroke: C.water2, 'stroke-width': 2.6 });
      LV.forEach((L, i) => { const ray = i % 2 ? [-1, -0.3] : [-0.78, 0.62]; for (let k = 0; k <= 200; k++) { const x = 180 + k * ray[0], y = 100 + k * ray[1]; if (x < mx0 + 8 || y < my0 + 8 || y > my1 - 6) break; if (h(x, y) < L) { f.text(x, y + 4, String(L), { cls: 'sm b halo', al: 'middle', fill: C.clay }); break; } } });
      f.text(mx1 - 6, my1 - 8, 'Contours every 50 m', { cls: 'sm mute halo', al: 'end' });
      f.rect(mx0 + 70, my1 - 14, 100, 5, { fill: C.ink, stroke: 'none' }); f.text(mx0 + 176, my1 - 7, '1 km', { cls: 'sm halo', al: 'start' });
      const ln = f.line(0, 0, 0, 0, { stroke: C.ink, 'stroke-width': 1.6 });
      const mk = f.g();
      const hA = f.g(), hB = f.g();
      [hA, hB].forEach(g => { f.circle(0, 0, 18, { fill: 'rgba(0,0,0,0)', stroke: 'none' }, g); f.circle(0, 0, 6.5, { fill: C.warm, stroke: '#fff', 'stroke-width': 1.6 }, g); });
      const tA = f.text(0, 0, 'A', { cls: 'b halo', al: 'middle' }), tB = f.text(0, 0, 'B', { cls: 'b halo', al: 'middle' });
      const axes = f.g(), guides = f.g(), prof = f.path('', { fill: 'rgba(203,189,151,.55)', stroke: C.ink, 'stroke-width': 2 }), dots = f.g(), sec = f.g();
      let A = [70, 128], B = [556, 112], ve = 5;
      f.choice({ l: 'Vertical scale', o: ['Stretched ×5', 'True scale ×1'], v: 0, on: i => { ve = i ? 1 : 5; upd(); } });
      function upd() {
        f.set(ln, { x1: A[0], y1: A[1], x2: B[0], y2: B[1] });
        hA.setAttribute('transform', `translate(${A[0]} ${A[1]})`); hB.setAttribute('transform', `translate(${B[0]} ${B[1]})`);
        const dx = B[0] - A[0], dy = B[1] - A[1], Ln = Math.hypot(dx, dy) || 1, ux = dx / Ln, uy = dy / Ln;
        f.set(tA, { x: (A[0] - ux * 18).toFixed(1), y: (A[1] - uy * 18 + 5).toFixed(1) }); f.set(tB, { x: (B[0] + ux * 18).toFixed(1), y: (B[1] + uy * 18 + 5).toFixed(1) });
        const vs = PX_M * ve, Y = m => base - m * vs, sx0 = mx0, sx1 = mx0 + Ln;
        f.clear(axes); f.clear(guides); f.clear(dots); f.clear(sec); f.clear(mk);
        f.line(sx0, Y(300) - 6, sx0, base, {}, axes); f.line(sx0, base, sx1, base, {}, axes);
        (ve === 5 ? [0, 100, 200, 300] : [0, 300]).forEach(m => f.text(sx0 - 8, Y(m) + 4, String(m), { cls: 'sm mute', al: 'end' }, axes));
        f.text(sx0 + 6, Y(300) - 10, 'Height (m)', { cls: 'sm mute', al: 'start' }, axes);
        f.text(sx0, base + 16, 'A', { cls: 'b', al: 'middle' }, axes); f.text(sx1, base + 16, 'B', { cls: 'b', al: 'middle' }, axes);
        if (ve === 5) LV.forEach(L => f.line(sx0, Y(L), sx1, Y(L), { stroke: 'rgba(154,79,37,.2)', 'stroke-width': 1 }, guides));
        const N = Math.max(40, Math.round(Ln / 3)), pts = []; let prev = null, n = 0, mx = 0, cross = [];
        for (let k = 0; k <= N; k++) {
          const t = k / N, x = A[0] + dx * t, y = A[1] + dy * t, hh = h(x, y), sx = sx0 + Ln * t;
          pts.push([sx, Y(hh)]); mx = Math.max(mx, hh);
          if (prev != null) LV.forEach(L => { if ((prev - L) * (hh - L) < 0) { n++; f.circle(sx, Y(L), 3.2, { fill: C.clay, stroke: '#fff', 'stroke-width': 1 }, dots); f.circle(x, y, 2.6, { fill: C.clay, stroke: '#fff', 'stroke-width': 0.8 }, mk); } });
          if (k > 0) { const px = A[0] + dx * (k - 1) / N, py = A[1] + dy * (k - 1) / N, r0 = px - rivX(py), r1 = x - rivX(y); if (r0 * r1 <= 0 && r0 !== r1) cross.push([sx, Y(hh)]); }
          prev = hh;
        }
        f.set(prof, { d: `M${sx0} ${base}L` + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + `L${sx1.toFixed(1)} ${base}Z` });
        cross.slice(0, 1).forEach(c => { f.line(c[0], c[1] - 2, c[0], c[1] - 16, { stroke: C.water2, 'stroke-width': 1.6 }, sec); f.text(c[0], c[1] - 22, 'River', { cls: 'sm b halo', al: 'middle', fill: C.water2 }, sec); });
        f.out(`The line A to B is <b>${dp(Ln * 10 / 1000, 1)} km</b> long and crosses <b>${n} contours</b>. It rises to about <b>${Math.round(mx / 10) * 10} m</b>${cross.length ? ' and crosses the river' : ''}. ${ve === 5 ? 'The vertical scale is <b>stretched 5 times</b> (vertical exaggeration), so slopes look steeper than they are.' : 'At <b>true scale</b> the hills almost disappear: that is why the vertical scale is usually stretched.'}`);
      }
      const clampP = (x, y) => [f.clamp(Math.round(x), mx0 + 12, mx1 - 12), f.clamp(Math.round(y), my0 + 12, my1 - 12)];
      f.drag(hA, { label: 'Point A', on: (x, y) => { A = clampP(x, y); upd(); }, key: (a, b) => { A = clampP(A[0] + a * 4, A[1] + b * 4); upd(); } });
      f.drag(hB, { label: 'Point B', on: (x, y) => { B = clampP(x, y); upd(); }, key: (a, b) => { B = clampP(B[0] + a * 4, B[1] + b * 4); upd(); } });
      upd();
    }
  });

  G.def('sk-gradient', {
    t: 'Gradient = vertical interval ÷ horizontal equivalent', k: 'sim', h: 330,
    c: 'Set the heights of two points and their distance apart on a 1 : 50 000 map. The slope is drawn to true scale, so its steepness is real.',
    draw(f) {
      const C = f.C, x0 = 120, yb = 290;
      f.text(20, 26, 'Map scale 1 : 50 000, so 1 cm = 500 m', { cls: 'sm mute', al: 'start' });
      const grT = f.text(620, 46, '', { cls: 'lg b', al: 'end', fill: C.teal });
      const tri = f.path('', { fill: '#e4dbc3', stroke: 'none' });
      const he = f.line(0, 0, 0, 0, { stroke: C.warm, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      const vi = f.line(0, 0, 0, 0, { stroke: C.cool, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      const hyp = f.line(0, 0, 0, 0, { stroke: C.ink, 'stroke-width': 3 });
      const arc = f.path('', { stroke: C.ink2, 'stroke-width': 1.3 });
      const angT = f.text(0, 0, '', { cls: 'sm b halo', al: 'start' });
      const heT = f.text(0, 0, '', { cls: 'sm b halo', al: 'middle', fill: C.warm });
      const viT = f.text(0, 0, '', { cls: 'sm b halo', al: 'start', fill: C.cool });
      const loT = f.text(0, 0, '', { cls: 'sm halo', al: 'end' }), hiT = f.text(0, 0, '', { cls: 'sm halo', al: 'middle' });
      const p1 = f.circle(0, 0, 5, { fill: C.ink, stroke: '#fff' }), p2 = f.circle(0, 0, 5, { fill: C.ink, stroke: '#fff' });
      const sA = f.slider({ l: 'Height of A', min: 0, max: 500, step: 5, v: 285, u: 'm', on: upd });
      const sB = f.slider({ l: 'Height of B', min: 0, max: 500, step: 5, v: 85, u: 'm', on: upd });
      const sD = f.slider({ l: 'A to B on the map', min: 1, max: 8, step: 0.5, v: 2, u: 'cm', on: upd });
      function upd() {
        const hA = sA.get(), hB = sB.get(), cm = sD.get(), VI = Math.abs(hA - hB), HE = cm * 500;
        const s = Math.min(380 / HE, VI ? 190 / VI : 1e9), bw = HE * s, bh = VI * s;
        const hiName = hA >= hB ? 'A' : 'B', loName = hiName === 'A' ? 'B' : 'A', hi = Math.max(hA, hB), lo = Math.min(hA, hB);
        f.set(tri, { d: `M${x0} ${yb}L${x0 + bw} ${yb}L${x0 + bw} ${yb - bh}Z` });
        f.set(he, { x1: x0, y1: yb, x2: x0 + bw, y2: yb }); f.set(vi, { x1: x0 + bw, y1: yb, x2: x0 + bw, y2: yb - bh, opacity: VI ? 1 : 0 }); f.set(hyp, { x1: x0, y1: yb, x2: x0 + bw, y2: yb - bh });
        f.set(p1, { cx: x0, cy: yb }); f.set(p2, { cx: x0 + bw, cy: yb - bh });
        const ang = Math.atan2(VI, HE), r = 44;
        f.set(arc, { d: VI ? `M${x0 + r} ${yb}A${r} ${r} 0 0 0 ${(x0 + r * Math.cos(ang)).toFixed(1)} ${(yb - r * Math.sin(ang)).toFixed(1)}` : '' });
        const aa = ang < 0.45 ? ang + 0.22 : ang / 2; f.set(angT, { x: (x0 + (r + 8) * Math.cos(aa)).toFixed(1), y: (yb - (r + 8) * Math.sin(aa) + 4).toFixed(1) }); f.say(angT, VI ? `${Math.round(ang * 180 / Math.PI)}°` : '');
        f.set(heT, { x: x0 + bw / 2, y: yb + 22 }); f.say(heT, `HE = ${grp(HE)} m`);
        f.set(viT, { x: x0 + bw + 10, y: yb - bh / 2 + 4 }); f.say(viT, VI ? `VI = ${VI} m` : '');
        f.set(loT, { x: x0 - 10, y: yb + 4 }); f.say(loT, `${loName} ${lo} m`);
        f.set(hiT, bh < 34 ? { x: x0 + bw - 8, y: yb - bh - 12, al: 'end' } : { x: x0 + bw, y: yb - bh - 12, al: 'middle' }); f.say(hiT, VI ? `${hiName} ${hi} m` : '');
        const n = VI ? HE / VI : 0, nS = n >= 10 ? String(Math.round(n)) : dp(n, 1);
        f.say(grT, VI ? `Gradient 1 : ${nS}` : 'Flat');
        f.out(VI ? `VI = ${hi} − ${lo} = <b>${VI} m</b>. HE = ${dp(cm, 1)} cm × 500 m = <b>${grp(HE)} m</b>. Gradient = ${VI} ÷ ${grp(HE)}, written <b>1 : ${nS}</b>: a rise of 1 m for every ${nS} m along the ground. The smaller the second number, the steeper the slope.`
          : 'Both points are at the same height, so the vertical interval is 0 and the land between them is flat on this line.');
      }
      upd();
    }
  });

  /* ================= k1-4 Types of map ================= */

  G.def('sk-map-types', {
    t: 'Six ways to map the same town', k: 'sim', h: 360,
    c: 'Switch between map types to see what each shows best and where it falls short. All the data are made up to show the method.',
    draw(f) {
      const C = f.C, x0 = 20, y0 = 20, x1 = 440, y1 = 340, TC = [232, 176];
      const D = [
        [[20, 20], [165, 20], [165, 190], [20, 175]], [[165, 20], [300, 20], [300, 165], [165, 190]], [[300, 20], [440, 20], [440, 180], [300, 165]],
        [[20, 175], [165, 190], [150, 340], [20, 340]], [[165, 190], [300, 165], [310, 340], [150, 340]], [[300, 165], [440, 180], [440, 340], [310, 340]]
      ];
      const dens = [180, 1250, 420, 90, 760, 60], SH = ['#1b5e66', '#4f8f9b', '#9cc4c9', '#e6efee'];
      const cls = v => v >= 1000 ? 0 : v >= 500 ? 1 : v >= 100 ? 2 : 3;
      const ROADS = [[[20, 250], [90, 230], [170, 205], TC], [[232, 20], [238, 90], TC], [[440, 110], [360, 140], [290, 162], TC], [[330, 340], [300, 270], [255, 210], TC]];
      f.rect(x0, y0, x1 - x0, y1 - y0, { fill: '#f6f2e4', stroke: 'none' });
      const L = [0, 1, 2, 3, 4, 5].map(() => f.g({ display: 'none' }));
      // 0 choropleth
      D.forEach((p, i) => f.poly(p, { fill: SH[cls(dens[i])], stroke: 'none' }, L[0]));
      // 1 isoline
      const rain = (x, y) => 1700 - 2 * (x - 20) + 240 * Math.exp(-(((x - 130) / 80) ** 2 + ((y - 90) / 70) ** 2));
      contours(rain, x0, y0, x1, y1, 8, [1000, 1200, 1400, 1600]).forEach(d => f.path(d, { stroke: C.cool, 'stroke-width': 1.8 }, L[1]));
      [1000, 1200, 1400, 1600].forEach(v => { for (let x = x0; x < x1; x += 1) if (rain(x, 314) < v) { f.text(x, 318, String(v), { cls: 'sm b halo', al: 'middle', fill: C.cool }, L[1]); break; } });
      // 2 dot
      const R = f.rand(11), nDots = [5, 30, 10, 3, 18, 2];
      D.forEach((p, i) => {
        let c = 0, tries = 0;
        while (c < nDots[i] && tries++ < 3000) {
          const x = x0 + 6 + R() * (x1 - x0 - 12), y = y0 + 6 + R() * (y1 - y0 - 12);
          if (!inPoly(x, y, p) || ((i === 1 || i === 4) && Math.hypot(x - TC[0], y - TC[1]) > 120 && R() > 0.3)) continue;
          f.circle(x, y, 2.6, { fill: C.ink, stroke: 'none' }, L[2]); c++;
        }
      });
      // 3 proportional symbols
      [[TC[0] - 6, TC[1] - 40, 96], [300, 230, 58], [120, 120, 40], [370, 90, 25], [90, 290, 18], [390, 290, 12]].forEach(([x, y, v]) => {
        f.circle(x, y, 3.2 * Math.sqrt(v), { fill: 'rgba(200,85,61,.5)', stroke: C.warm, 'stroke-width': 1.4 }, L[3]);
      });
      // 4 flow lines
      const flows = [2400, 900, 1500, 400];
      ROADS.forEach((r, i) => {
        const pts = r.slice(0, -1).concat([[f.lerp(r[r.length - 2][0], TC[0], 0.6), f.lerp(r[r.length - 2][1], TC[1], 0.6)]]);
        f.path(f.smooth(pts), { stroke: 'rgba(27,94,102,.7)', 'stroke-width': flows[i] / 100, 'stroke-linecap': 'butt' }, L[4]);
        const a = pts[pts.length - 2], b = pts[pts.length - 1];
        f.arrow(f.lerp(a[0], b[0], 0.2), f.lerp(a[1], b[1], 0.2), f.lerp(a[0], b[0], 0.85), f.lerp(a[1], b[1], 0.85), { stroke: '#fff', 'stroke-width': 1.6 }, L[4]);
      });
      // 5 desire lines
      const R2 = f.rand(5);
      f.circle(TC[0], TC[1], 132, { stroke: C.warm, 'stroke-width': 1.6, 'stroke-dasharray': '7 5' }, L[5]);
      for (let i = 0; i < 22; i++) { const a = R2() * Math.PI * 2, d = i < 18 ? 30 + R2() * 95 : 140 + R2() * 50, x = f.clamp(TC[0] + Math.cos(a) * d, 26, 434), y = f.clamp(TC[1] + Math.sin(a) * d, 26, 334); f.line(x, y, TC[0], TC[1], { stroke: C.slate, 'stroke-width': 1.2 }, L[5]); f.circle(x, y, 3, { fill: C.slate, stroke: '#fff', 'stroke-width': 1 }, L[5]); }
      // base: boundaries, roads, centre
      const base = f.g();
      D.forEach(p => f.poly(p, { fill: 'none', stroke: 'rgba(24,48,44,.35)', 'stroke-width': 1 }, base));
      const roadsG = f.g({}, base);
      ROADS.forEach(r => f.path(f.smooth(r), { stroke: 'rgba(123,123,120,.7)', 'stroke-width': 1.6 }, roadsG));
      f.rect(x0, y0, x1 - x0, y1 - y0, { fill: 'none', stroke: C.ink2, 'stroke-width': 1.2 }, base);
      f.rect(TC[0] - 6, TC[1] - 6, 12, 12, { fill: C.ink, stroke: '#fff', 'stroke-width': 1.4 }, base);
      [L[2], L[3], L[4], L[5]].forEach(g => g.parentNode.appendChild(g));
      const key = f.g(), kx = 462;
      function keyRow(y, sw, text) { sw(y); f.text(kx + 30, y + 5, text, { cls: 'sm', al: 'start' }, key); }
      const MODES = [
        ['Choropleth', 'People per km²', () => { ['1000 or more', '500 to 999', '100 to 499', 'Under 100'].forEach((t, i) => keyRow(78 + i * 30, y => f.rect(kx, y - 8, 20, 16, { fill: SH[i], stroke: C.line }, key), t)); },
          'Areas are shaded by one value, in <b>classes</b>: the darker, the higher. The pattern shows at a glance, but each area looks the <b>same all over</b>, values seem to <b>change suddenly at boundaries</b>, and classes hide differences.'],
        ['Isoline', 'Rainfall (mm)', () => { keyRow(78, y => f.line(kx, y, kx + 20, y, { stroke: C.cool, 'stroke-width': 1.8 }, key), 'Equal rainfall'); f.text(kx, 120, 'Lines join places\nof equal value.', { cls: 'sm mute', al: 'start' }, key); },
          'Each <b>isoline</b> joins places of <b>equal value</b>, here rainfall. It shows gradual change well. Isolines never cross, and between readings the line is an estimate made by <b>interpolating</b>.'],
        ['Dot', 'Population', () => { keyRow(78, y => f.circle(kx + 10, y, 2.6, { fill: C.ink, stroke: 'none' }, key), '500 people'); f.text(kx, 120, 'Each dot stands\nfor 500 people.', { cls: 'sm mute', al: 'start' }, key); },
          'Each dot stands for a set number of people, so crowded dots mean a <b>high density</b>. Where dots crowd together they merge, which makes counting hard.'],
        ['Proportional', 'Pedestrians', () => { f.circle(kx + 32, 104, 3.2 * 10, { fill: 'rgba(200,85,61,.5)', stroke: C.warm }, key); f.text(kx + 72, 108, '100', { cls: 'sm', al: 'start' }, key); f.circle(kx + 32, 166, 3.2 * 5, { fill: 'rgba(200,85,61,.5)', stroke: C.warm }, key); f.text(kx + 72, 170, '25', { cls: 'sm', al: 'start' }, key); f.text(kx, 216, 'per 10 minutes', { cls: 'sm mute', al: 'start' }, key); },
          '<b>Proportional symbols</b>: each circle\'s area is in proportion to the count at that site, so they show amount and location together. Large circles can overlap.'],
        ['Flow line', 'Vehicles per day', () => { keyRow(80, y => f.line(kx, y, kx + 22, y, { stroke: 'rgba(27,94,102,.7)', 'stroke-width': 20, 'stroke-linecap': 'butt' }, key), '2000'); keyRow(120, y => f.line(kx, y, kx + 22, y, { stroke: 'rgba(27,94,102,.7)', 'stroke-width': 5, 'stroke-linecap': 'butt' }, key), '500'); },
          '<b>Flow lines</b> follow the routes, with <b>width in proportion</b> to the amount moving and arrows for direction. Wide lines overlap and hide each other near busy centres.'],
        ['Desire line', 'Shoppers', () => { keyRow(78, y => f.line(kx, y, kx + 20, y, { stroke: C.slate, 'stroke-width': 1.4 }, key), 'One shopper'); keyRow(108, y => f.line(kx, y, kx + 20, y, { stroke: C.warm, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, key), 'Sphere of'); f.text(kx + 30, 140, 'influence', { cls: 'sm', al: 'start' }, key); },
          '<b>Desire lines</b> join each journey\'s <b>origin</b> to its <b>destination</b> with a straight line, one per shopper, showing the <b>sphere of influence</b>. They do not show the real route, and many lines get cluttered.']
      ];
      function show(i) {
        L.forEach((g, k) => g.setAttribute('display', k === i ? 'inline' : 'none'));
        roadsG.setAttribute('opacity', i === 4 ? 0.3 : 1);
        f.clear(key); f.text(kx, 44, MODES[i][1], { cls: 'sm b', al: 'start' }, key); MODES[i][2](); f.out(MODES[i][3]);
      }
      f.choice({ l: 'Map type', o: MODES.map(m => m[0]), v: 0, on: show });
      show(0);
    }
  });

  /* ================= k2-1 Graphs, charts and diagrams ================= */

  G.def('sk-climate-graph', {
    t: 'Reading a climate graph', k: 'dia', h: 392,
    c: 'Rainfall as bars on the left axis, temperature as a line on the right axis. Model numbers, not a real place. Tap a label, or press Hide labels and name the parts.',
    draw(f) {
      const C = f.C, x0 = 70, x1 = 570, yb = 330, yt = 60, RM = 500, TM = 40, cw = (x1 - x0) / 12;
      const rain = [20, 25, 40, 70, 150, 260, 310, 280, 190, 90, 40, 30], temp = [18, 20, 24, 28, 30, 29, 28, 28, 27, 25, 22, 19];
      const X = i => x0 + (i + 0.5) * cw, RY = r => yb - (yb - yt) * r / RM, TY = t => yb - (yb - yt) * t / TM;
      for (let r = 0; r <= RM; r += 100) { f.line(x0, RY(r), x1, RY(r), { stroke: C.faint, 'stroke-width': 1 }); f.text(x0 - 8, RY(r) + 4, String(r), { cls: 'sm', al: 'end', fill: C.cool }); }
      for (let t = 0; t <= TM; t += 10) f.text(x1 + 8, TY(t) + 4, String(t), { cls: 'sm', al: 'start', fill: C.warm });
      f.line(x0, yt - 6, x0, yb, {}); f.line(x1, yt - 6, x1, yb, {}); f.line(x0, yb, x1, yb, {});
      f.text(x0 - 6, 40, 'Rainfall (mm)', { cls: 'sm b', al: 'start', fill: C.cool });
      f.text(x1 + 6, 40, 'Temperature (°C)', { cls: 'sm b', al: 'end', fill: C.warm });
      rain.forEach((r, i) => f.rect(X(i) - 15, RY(r), 30, yb - RY(r), { fill: C.water, stroke: C.water2, 'stroke-width': 0.8 }));
      f.path('M' + temp.map((t, i) => X(i).toFixed(1) + ' ' + TY(t).toFixed(1)).join('L'), { stroke: C.warm, 'stroke-width': 2.6 });
      temp.forEach((t, i) => f.circle(X(i), TY(t), 3, { fill: C.warm, stroke: '#fff', 'stroke-width': 1 }));
      'JFMAMJJASOND'.split('').forEach((m, i) => f.text(X(i), yb + 18, m, { cls: 'sm', al: 'middle' }));
      const total = rain.reduce((a, b) => a + b, 0);
      f.path(`M${X(5) - 16} ${yb + 26}v6H${X(8) + 16}v-6`, { stroke: C.ink2, 'stroke-width': 1.2 });
      f.path(`M${X(0) - 16} ${yb + 26}v6H${X(2) + 16}v-6`, { stroke: C.ink2, 'stroke-width': 1.2 });
      f.label((X(5) + X(8)) / 2, yb + 34, 'Wet season', { dot: false, d: 'June to September, each month over 180 mm, peaking at 310 mm in July.' });
      f.label((X(0) + X(2)) / 2, yb + 34, 'Dry season', { dot: false, d: 'January to March, each month 40 mm or less.' });
      f.label(X(1), RY(rain[1]), 'Rainfall', { at: [X(1), 250], d: `monthly rainfall in mm, read on the left-hand axis. Added together, the 12 bars give the total annual rainfall: ${grp(total)} mm.` });
      f.label(X(10), TY(temp[10]), 'Temperature', { at: [X(10), 252], d: 'mean monthly temperature in °C, read on the right-hand axis.' });
      f.label(X(4), TY(30), 'Hottest month', { at: [X(4) + 44, 92], al: 'start', d: 'May, 30 °C. Annual temperature range = highest − lowest monthly mean = 30 − 18 = 12 °C.' });
      f.label(X(0), TY(18), 'Coolest month', { at: [X(0) + 6, 92], al: 'start', d: 'January, 18 °C, the lowest monthly mean.' });
    }
  });

  G.def('sk-pie', {
    t: 'Drawing a pie chart, then a divided bar', k: 'sim', h: 320,
    c: 'Step through the shoppers survey from the notes: 50 people, each 1% is 3.6°. Angles are measured clockwise from 12 o\'clock.',
    draw(f) {
      const C = f.C, cx = 170, cy = 168, R = 120;
      const DATA = [['Car', 20, C.teal], ['Bus', 15, '#e0a458'], ['Walk', 10, C.veg], ['Cycle', 5, C.slate]];
      f.circle(cx, cy, R, { stroke: C.line, fill: '#fff' });
      const segs = f.g(), noon = f.line(cx, cy, cx, cy - R - 10, { stroke: C.ink, 'stroke-width': 1.6 }), arcG = f.g(), labs = f.g();
      f.text(cx + 6, cy - R - 2, "12 o'clock", { cls: 'sm mute halo', al: 'start' });
      void noon;
      const px = (a, r) => [cx + Math.sin(a * Math.PI / 180) * r, cy - Math.cos(a * Math.PI / 180) * r];
      const wedge = (a0, a1, r) => { const p = px(a0, r), q = px(a1, r); return `M${cx} ${cy}L${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}Z`; };
      const cols = [338, 478, 540, 610], rowY = i => 92 + i * 30;
      f.text(cols[1], 62, 'Number', { cls: 'sm mute', al: 'end' }); f.text(cols[2], 62, '%', { cls: 'sm mute', al: 'end' }); f.text(cols[3], 62, 'Angle', { cls: 'sm mute', al: 'end' });
      const rows = DATA.concat([['Total', 50, null]]).map((d, i) => {
        const y = rowY(i), pct = d[1] * 2, ang = pct * 3.6;
        if (d[2]) f.rect(316, y - 11, 14, 14, { fill: d[2], stroke: 'none' });
        else f.line(316, y - 20, 610, y - 20, { stroke: C.line, 'stroke-width': 1 });
        return [f.text(cols[0], y, d[0], { cls: 'sm', al: 'start' }), f.text(cols[1], y, String(d[1]), { cls: 'sm', al: 'end' }), f.text(cols[2], y, pct + '%', { cls: 'sm', al: 'end' }), f.text(cols[3], y, dp(ang, 1) + '°', { cls: 'sm', al: 'end' })];
      });
      const barG = f.g({ opacity: 0 });
      f.text(316, 252, 'Divided bar', { cls: 'sm mute', al: 'start' }, barG);
      let bx = 316; DATA.forEach(d => { const w = d[1] * 2 * 2.94; f.rect(bx, 262, w, 24, { fill: d[2], stroke: '#fff', 'stroke-width': 1 }, barG); f.text(bx + w / 2, 304, d[1] * 2 + '%', { cls: 'sm', al: 'middle' }, barG); bx += w; });
      f.steps([
        ['Start.', 'Work out each percentage (number ÷ 50 × 100) and each angle (percentage × 3.6). Draw a line from the centre to 12 o\'clock.'],
        ['Car.', '20 ÷ 50 × 100 = <b>40%</b>, and 40 × 3.6 = <b>144°</b>. Measure 144° clockwise from the 12 o\'clock line.'],
        ['Bus.', '15 ÷ 50 × 100 = <b>30%</b>, so <b>108°</b>, measured clockwise from the end of the last segment.'],
        ['Walk.', '10 ÷ 50 × 100 = <b>20%</b>, so <b>72°</b>.'],
        ['Cycle.', '<b>10%</b>, so <b>36°</b>. Check: 144 + 108 + 72 + 36 = <b>360°</b>. Shade each segment to match the key.'],
        ['Divided bar.', 'The same data as a <b>divided bar</b>: each part\'s length is its share of 100%, in the same order and shading.']
      ], s => {
        f.clear(segs); f.clear(arcG); f.clear(labs);
        let a = 0;
        DATA.forEach((d, i) => {
          const ang = d[1] * 2 * 3.6;
          if (i < s) {
            f.path(wedge(a, a + ang, R), { fill: d[2], stroke: '#fff', 'stroke-width': 1.5, opacity: s === 5 || i === s - 1 ? 1 : 0.75 }, segs);
            const m = px(a + ang / 2, R * 0.62); f.text(m[0], m[1] + 5, dp(ang, 1) + '°', { cls: 'sm b halo', al: 'middle' }, labs);
            if (i === s - 1 && s < 5) { const p = px(a, R * 0.3), q = px(a + ang, R * 0.3); f.path(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${R * 0.3} ${R * 0.3} 0 ${ang > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`, { stroke: C.ink, 'stroke-width': 1.6, 'marker-end': f.marker(C.ink) }, arcG); }
          }
          a += ang;
        });
        rows.forEach((r, i) => r.forEach(t => { t.setAttribute('font-weight', i === s - 1 && s < 5 ? 700 : 400); t.setAttribute('opacity', i < s || (i === 4 && s >= 4) ? 1 : 0.45); }));
        f.set(barG, { opacity: s === 5 ? 1 : 0 });
      });
    }
  });

  G.def('sk-triangular', {
    t: 'Reading a triangular graph', k: 'sim', h: 400,
    c: 'Drag the point anywhere in the triangle. Follow each dashed line to its own axis: the three percentages always add up to 100.',
    draw(f) {
      const C = f.C, VS = [150, 350], VT = [490, 350], VC = [320, 350 - 340 * Math.sin(Math.PI / 3)];
      const XY = (a, b, c) => [(a * VS[0] + b * VT[0] + c * VC[0]) / 100, (a * VS[1] + b * VT[1] + c * VC[1]) / 100];
      const COL = { a: C.warm, b: C.cool, c: C.moss };
      f.poly([VS, VT, VC], { fill: '#fff', stroke: 'none' });
      let d = '';
      for (let k = 10; k < 100; k += 10) {
        const seg = (p, q) => { d += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`; };
        seg(XY(k, 100 - k, 0), XY(k, 0, 100 - k)); seg(XY(100 - k, k, 0), XY(0, k, 100 - k)); seg(XY(100 - k, 0, k), XY(0, 100 - k, k));
      }
      f.path(d, { stroke: C.faint, 'stroke-width': 1 });
      f.poly([VS, VT, VC], { fill: 'none', stroke: C.ink, 'stroke-width': 1.6 });
      for (let k = 20; k < 100; k += 20) {
        const s = XY(k, 100 - k, 0), t = XY(0, k, 100 - k), c = XY(100 - k, 0, k);
        f.text(s[0], s[1] + 18, String(k), { cls: 'sm', al: 'middle', fill: COL.a });
        f.text(t[0] + 10, t[1] + 4, String(k), { cls: 'sm', al: 'start', fill: COL.b });
        f.text(c[0] - 10, c[1] + 4, String(k), { cls: 'sm', al: 'end', fill: COL.c });
      }
      f.text(146, 386, 'Sand (%)', { cls: 'sm b', al: 'middle', fill: COL.a });
      f.text(442, 204, 'Silt (%)', { cls: 'sm b', al: 'start', fill: COL.b });
      f.text(198, 204, 'Clay (%)', { cls: 'sm b', al: 'end', fill: COL.c });
      const la = f.line(0, 0, 0, 0, { stroke: COL.a, 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }), lb = f.line(0, 0, 0, 0, { stroke: COL.b, 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }), lc = f.line(0, 0, 0, 0, { stroke: COL.c, 'stroke-width': 1.8, 'stroke-dasharray': '5 4' });
      const ea = f.circle(0, 0, 3.5, { fill: COL.a, stroke: 'none' }), eb = f.circle(0, 0, 3.5, { fill: COL.b, stroke: 'none' }), ec = f.circle(0, 0, 3.5, { fill: COL.c, stroke: 'none' });
      const hit = f.poly([VS, VT, VC], { fill: 'rgba(0,0,0,0)', stroke: 'none' });
      const P = f.circle(0, 0, 7, { fill: C.ink, stroke: '#fff', 'stroke-width': 2, 'pointer-events': 'none' });
      const tA = f.text(520, 66, '', { cls: 'b', al: 'start', fill: COL.a }), tB = f.text(520, 98, '', { cls: 'b', al: 'start', fill: COL.b }), tC = f.text(520, 130, '', { cls: 'b', al: 'start', fill: COL.c });
      f.line(520, 144, 620, 144, { stroke: C.line, 'stroke-width': 1 });
      f.text(520, 166, 'Total 100%', { cls: 'sm b', al: 'start' });
      let a = 45, b = 35;
      function paint() {
        const c = 100 - a - b, p = XY(a, b, c), pa = XY(a, 100 - a, 0), pb = XY(0, b, 100 - b), pc = XY(100 - c, 0, c);
        f.set(P, { cx: p[0].toFixed(1), cy: p[1].toFixed(1) });
        f.set(la, { x1: p[0], y1: p[1], x2: pa[0], y2: pa[1] }); f.set(ea, { cx: pa[0], cy: pa[1] });
        f.set(lb, { x1: p[0], y1: p[1], x2: pb[0], y2: pb[1] }); f.set(eb, { cx: pb[0], cy: pb[1] });
        f.set(lc, { x1: p[0], y1: p[1], x2: pc[0], y2: pc[1] }); f.set(ec, { cx: pc[0], cy: pc[1] });
        f.say(tA, `Sand ${a}%`); f.say(tB, `Silt ${b}%`); f.say(tC, `Clay ${c}%`);
        f.out(`Sand <b>${a}%</b> + silt <b>${b}%</b> + clay <b>${c}%</b> = 100%. If you know two, the third is 100 minus both: 100 − ${a} − ${b} = ${c}.`);
      }
      const det = (VT[1] - VC[1]) * (VS[0] - VC[0]) + (VC[0] - VT[0]) * (VS[1] - VC[1]);
      function at(x, y) {
        let A = ((VT[1] - VC[1]) * (x - VC[0]) + (VC[0] - VT[0]) * (y - VC[1])) / det, B = ((VC[1] - VS[1]) * (x - VC[0]) + (VS[0] - VC[0]) * (y - VC[1])) / det, Cc = 1 - A - B;
        A = Math.max(0, A); B = Math.max(0, B); Cc = Math.max(0, Cc); const s = A + B + Cc;
        a = Math.round(A / s * 100); b = Math.round(B / s * 100); if (a + b > 100) b = 100 - a; paint();
      }
      f.drag(hit, { label: 'Triangular graph: move the point', on: at, key: (dx, dy) => { if (dx) { a = f.clamp(a - dx, 0, 100 - b); } if (dy) { b = f.clamp(b + dy, 0, 100 - a); } paint(); } });
      paint();
    }
  });

  /* ================= k2-2 Mathematical skills ================= */

  G.def('sk-dispersion', {
    t: 'Dispersion graph: averages and spread', k: 'sim', h: 370,
    c: 'The nine pebbles from the notes. Drag any dot up or down to change its length. Drag the 12 cm pebble to the top to see one extreme value pull the mean but hardly move the median. Quartiles use the (n + 1) ÷ 4 position.',
    draw(f) {
      const C = f.C, ax = 110, yb = 350, U = 15, cx = 200, gap = 15;
      const Y = v => yb - v * U;
      f.line(ax, Y(20) - 6, ax, yb, {});
      for (let v = 0; v <= 20; v += 2) { f.line(ax - 4, Y(v), ax, Y(v), {}); f.text(ax - 8, Y(v) + 4, String(v), { cls: 'sm', al: 'end' }); }
      f.text(30, 22, 'Pebble length (cm)', { cls: 'sm b', al: 'start' });
      const lines = f.g(), tags = f.g();
      const dots = [4, 7, 3, 9, 7, 5, 12, 7, 6].map((v, i) => {
        const g = f.g(); f.circle(0, 0, 14, { fill: 'rgba(0,0,0,0)', stroke: 'none' }, g); f.circle(0, 0, 6, { fill: C.teal, stroke: '#fff', 'stroke-width': 1.4 }, g);
        const d = { v, i, g };
        f.drag(g, { label: 'Pebble ' + (i + 1), on: (x, y) => { d.v = f.clamp(Math.round((yb - y) / U), 1, 20); upd(); }, key: (dx, dy) => { d.v = f.clamp(d.v - dy, 1, 20); upd(); } });
        return d;
      });
      const px = 400, rowsY = [66, 100, 134, 168, 202, 236, 270];
      const NAMES2 = ['Mean', 'Median', 'Mode', 'Range', 'Lower quartile', 'Upper quartile', 'IQR'], vals = NAMES2.map((n, i) => { f.text(px, rowsY[i], n, { cls: 'sm', al: 'start', fill: [C.cool, C.warm, C.ink2, C.ink2, C.ink3, C.ink3, C.ink2][i] }); return f.text(620, rowsY[i], '', { cls: 'b', al: 'end' }); });
      const q = (s, p) => { const i = Math.floor(p), fr = p - i; return i >= s.length ? s[s.length - 1] : s[i - 1] + fr * (s[i] - s[i - 1]); };
      function upd() {
        const s = dots.map(d => d.v).sort((a, b) => a - b), n = s.length, sum = s.reduce((a, b) => a + b, 0), mean = sum / n, med = s[(n - 1) / 2];
        const lq = q(s, (n + 1) / 4), uq = q(s, 3 * (n + 1) / 4), cnt = {}; s.forEach(v => { cnt[v] = (cnt[v] || 0) + 1; });
        const top = Math.max(...Object.values(cnt)), modes = Object.keys(cnt).filter(k => cnt[k] === top).map(Number);
        const by = {}; dots.forEach(d => { (by[d.v] = by[d.v] || []).push(d); });
        Object.keys(by).forEach(v => by[v].forEach((d, k) => d.g.setAttribute('transform', `translate(${cx + (k - (by[v].length - 1) / 2) * gap} ${Y(+v)})`)));
        f.clear(lines); f.clear(tags);
        const items = [[mean, 'Mean', C.cool, '6 4', 1.8], [med, 'Median', C.warm, null, 2.4], [lq, 'LQ', C.ink3, '2 3', 1.5], [uq, 'UQ', C.ink3, '2 3', 1.5]];
        items.forEach(it => f.line(150, Y(it[0]), 268, Y(it[0]), { stroke: it[2], 'stroke-width': it[4], 'stroke-dasharray': it[3] }, lines));
        const order = items.map(it => ({ y: Y(it[0]), it })).sort((a, b) => a.y - b.y);
        for (let k = 1; k < order.length; k++) if (order[k].y - order[k - 1].y < 26) order[k].y = order[k - 1].y + 26;
        const over = order[order.length - 1].y - (yb + 4); if (over > 0) order.forEach(o => { o.y -= over; });
        order.forEach(o => { f.line(268, Y(o.it[0]), 282, o.y, { stroke: o.it[2], 'stroke-width': 1 }, tags); f.text(286, o.y + 4, o.it[1], { cls: 'sm b halo', al: 'start', fill: o.it[2] }, tags); });
        const showMode = top === 1 ? 'none' : modes.length > 2 ? 'several' : modes.join(' and ');
        [dp(mean, 1) + ' cm', dp(med, 1) + ' cm', showMode === 'none' || showMode === 'several' ? showMode : showMode + ' cm', (s[n - 1] - s[0]) + ' cm', dp(lq, 2) + ' cm', dp(uq, 2) + ' cm', dp(uq - lq, 2) + ' cm'].forEach((t, i) => f.say(vals[i], t));
        f.out(`In order: ${s.join(', ')}. Mean = ${sum} ÷ ${n} = <b>${dp(mean, 1)} cm</b>. Median = the fifth value = <b>${med} cm</b>. Range = ${s[n - 1]} − ${s[0]} = <b>${s[n - 1] - s[0]} cm</b>. Interquartile range = ${dp(uq, 2)} − ${dp(lq, 2)} = <b>${dp(uq - lq, 2)} cm</b>.${Math.abs(mean - med) >= 1.5 ? ' An extreme value pulls the <b>mean</b> away, while the <b>median</b> hardly moves.' : ''}`);
      }
      upd();
    }
  });

  G.def('sk-percent-change', {
    t: 'Percentage change: always divide by the old value', k: 'sim', h: 300,
    c: 'Set an old and a new pedestrian count. The bars and the working change together.',
    draw(f) {
      const C = f.C, yb = 262, Ytop = 52, MX = 400, Y = v => yb - (yb - Ytop) * v / MX;
      f.line(40, yb, 270, yb, {});
      const ob = f.rect(60, yb, 80, 0, { fill: C.grey, stroke: 'none' }), nb = f.rect(170, yb, 80, 0, { fill: C.teal, stroke: 'none' });
      const diff = f.rect(170, yb, 80, 0, { fill: 'none', stroke: C.good, 'stroke-width': 2.4, 'stroke-dasharray': '5 3' });
      const lvl = f.line(60, 0, 250, 0, { stroke: C.ink2, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' });
      const ov = f.text(100, 0, '', { cls: 'b halo', al: 'middle' }), nv = f.text(210, 0, '', { cls: 'b halo', al: 'middle' });
      f.text(100, yb + 20, 'Old', { cls: 'sm', al: 'middle' }); f.text(210, yb + 20, 'New', { cls: 'sm', al: 'middle' });
      f.text(330, 74, 'Percentage change', { cls: 'sm b', al: 'start' });
      f.text(330, 102, '= (new − old) ÷ old × 100', { cls: 'sm', al: 'start' });
      const w1 = f.text(330, 160, '', { al: 'start' }), w2 = f.text(330, 198, '', { cls: 'lg b', al: 'start' });
      const so = f.slider({ l: 'Old count', min: 20, max: 400, step: 10, v: 240, on: upd });
      const sn = f.slider({ l: 'New count', min: 0, max: 400, step: 10, v: 300, on: upd });
      function upd() {
        const o = so.get(), n = sn.get(), pc = (n - o) / o * 100, up = n >= o;
        f.set(ob, { y: Y(o), height: yb - Y(o) }); f.set(nb, { y: Y(n), height: yb - Y(n) });
        f.set(diff, { y: Math.min(Y(o), Y(n)), height: Math.abs(Y(o) - Y(n)), stroke: up ? C.good : C.bad, opacity: n === o ? 0 : 1 });
        f.set(lvl, { y1: Y(o), y2: Y(o) });
        f.set(ov, { y: Y(o) - 8 }); f.say(ov, String(o)); f.set(nv, { y: Math.min(Y(n), Y(o)) - 8 }); f.say(nv, String(n));
        const pS = dp(Math.abs(pc), 1);
        f.say(w1, `(${n} − ${o}) ÷ ${o} × 100`);
        f.say(w2, n === o ? '= 0%, no change' : `= ${pS}% ${up ? 'increase' : 'decrease'}`);
        f.set(w2, { fill: n === o ? C.ink : up ? C.good : C.bad });
        f.out(n === o ? 'The count has not changed.' : `(${n} − ${o}) ÷ ${o} × 100 = <b>${up ? '' : '−'}${pS}%</b>, ${up ? 'an increase' : 'a decrease'} of ${pS}%. The change (${Math.abs(n - o)}) is compared with the <b>old</b> value, ${o}.`);
      }
      upd();
    }
  });

  G.def('sk-best-fit', {
    t: 'Line of best fit: interpolate or extrapolate', k: 'sim', h: 380,
    c: 'Channel width at eight sites downstream (model data). Move the distance to read a width from the line. Site 4 is an anomaly; try including it.',
    draw(f) {
      const C = f.C, x0 = 70, x1 = 590, yb = 320, yt = 40, XM = 12, YM = 10;
      const X = d => x0 + (x1 - x0) * d / XM, Y = w => yb - (yb - yt) * w / YM;
      const P = [[0.5, 1.2], [1.5, 1.9], [2.5, 2.6], [3.5, 1.4], [4.5, 3.9], [5.5, 4.6], [6.5, 5.5], [8, 6.8]];
      for (let w = 0; w <= YM; w += 2) { f.line(x0, Y(w), x1, Y(w), { stroke: C.faint, 'stroke-width': 1 }); f.text(x0 - 8, Y(w) + 4, String(w), { cls: 'sm', al: 'end' }); }
      for (let d = 0; d <= XM; d += 2) f.text(X(d), yb + 18, String(d), { cls: 'sm', al: 'middle' });
      f.line(x0, yt - 6, x0, yb, {}); f.line(x0, yb, x1, yb, {});
      f.text(x0, 24, 'Channel width (m)', { cls: 'sm b', al: 'start' });
      f.text((x0 + x1) / 2, yb + 44, 'Distance downstream (km)', { cls: 'sm', al: 'middle' });
      f.rect(X(0.5), yt, X(8) - X(0.5), yb - yt, { fill: 'rgba(22,147,90,.06)', stroke: 'none' });
      const fitIn = f.line(0, 0, 0, 0, { stroke: C.teal, 'stroke-width': 2.4 }), fitOut = f.path('', { stroke: C.teal, 'stroke-width': 2, 'stroke-dasharray': '6 5' });
      const rd = f.path('', { stroke: C.warm, 'stroke-width': 1.4, 'stroke-dasharray': '3 3' }), rp = f.circle(0, 0, 5, { fill: C.warm, stroke: '#fff' }), rT = f.text(0, 0, '', { cls: 'sm b halo' });
      P.forEach((p, i) => f.circle(X(p[0]), Y(p[1]), 5, { fill: i === 3 ? C.bad : C.ink, stroke: '#fff', 'stroke-width': 1.2 }));
      f.text(X(3.5) - 10, Y(1.4) + 20, 'Site 4', { cls: 'sm b halo', al: 'end', fill: C.bad });
      let inc = 0;
      f.choice({ l: 'Best fit line', o: ['Leave out site 4', 'Include site 4'], v: 0, on: i => { inc = i; upd(); } });
      const sd = f.slider({ l: 'Distance downstream', min: 0, max: 12, step: 0.5, v: 5, u: 'km', on: upd });
      function upd() {
        const Q = P.filter((p, i) => inc || i !== 3), n = Q.length, mx = Q.reduce((s, p) => s + p[0], 0) / n, my = Q.reduce((s, p) => s + p[1], 0) / n;
        const m = Q.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / Q.reduce((s, p) => s + (p[0] - mx) ** 2, 0), c = my - m * mx, W = d => m * d + c;
        f.set(fitIn, { x1: X(0.5), y1: Y(W(0.5)), x2: X(8), y2: Y(W(8)) });
        f.set(fitOut, { d: `M${X(0)} ${Y(W(0)).toFixed(1)}L${X(0.5)} ${Y(W(0.5)).toFixed(1)}M${X(8)} ${Y(W(8)).toFixed(1)}L${X(12)} ${Y(W(12)).toFixed(1)}` });
        const d = sd.get(), w = W(d), px = X(d), py = Y(w);
        f.set(rd, { d: `M${px} ${yb}V${py.toFixed(1)}H${x0}` }); f.set(rp, { cx: px, cy: py.toFixed(1) });
        const right = px > 500; f.set(rT, { x: right ? px - 10 : px + 10, y: py - 10, al: right ? 'end' : 'start' }); f.say(rT, dp(w, 1) + ' m');
        const inside = d >= 0.5 && d <= 8;
        f.out(`At ${dp(d, 1)} km the line gives a width of about <b>${dp(w, 1)} m</b>. ${inside ? 'This is <b>interpolation</b>: within the range of the data (0.5 to 8 km), so it is a fair estimate.' : '<b>Extrapolation</b>: beyond the data, where nothing was measured, so it is less reliable; the trend may not continue.'}${inc ? ' Including site 4 pulls the line down, away from the middle of the other points: leave anomalies out when you place it.' : ''}`);
      }
      upd();
    }
  });

  /* ================= k3-1 Photographs, images and texts ================= */

  G.def('sk-photo-sketch', {
    t: 'From photograph to labelled field sketch', k: 'sim', h: 330,
    c: 'A drawn view of a river valley. Divide it into foreground, middle ground and background, then turn it into a field sketch. Tap a label in the sketch to read its annotation.',
    draw(f) {
      const C = f.C, shapes = [];
      const add = (el, photo, sketch) => { shapes.push({ el, photo, sketch: sketch || { fill: C.paper, stroke: C.ink, 'stroke-width': 1.3 } }); return el; };
      add(f.rect(0, 0, 640, 330, { stroke: 'none' }), { fill: '#dfeaf0', stroke: 'none' }, { fill: C.paper, stroke: 'none' });
      add(f.path('M0 132 Q70 92 150 112 T300 98 T450 86 T640 112 V200 H0Z'), { fill: '#a9bd9f', stroke: 'none' }, { fill: C.paper, stroke: C.ink, 'stroke-width': 1.5 });
      add(f.path('M0 158 Q110 126 230 146 T470 136 T640 150 V210 H0Z'), { fill: '#93ad84', stroke: 'none' }, { fill: C.paper, stroke: C.ink, 'stroke-width': 1.2 });
      [[90, 110, 50], [380, 96, 60], [520, 100, 46]].forEach(([x, y, w]) => add(f.path(`M${x - w} ${y + 14} Q${x - w * 0.6} ${y - 8} ${x} ${y - 4} Q${x + w * 0.7} ${y - 6} ${x + w} ${y + 14}Z`), { fill: '#5f7f4c', stroke: 'none' }, { fill: 'none', stroke: C.ink, 'stroke-width': 1, 'stroke-dasharray': '2 3' }));
      const F = [['M0 178 L150 168 L170 205 L0 214Z', '#c9cf86'], ['M150 168 L300 162 L310 196 L170 205Z', '#a8c178'], ['M300 162 L360 160 L370 192 L310 196Z', '#d8cf8e'], ['M0 214 L170 205 L190 238 L0 248Z', '#b3c97e'], ['M170 205 L310 196 L330 232 L190 238Z', '#d2c98a'], ['M310 196 L560 186 L640 190 L640 228 L330 232Z', '#aac27a']];
      F.forEach(([d, col]) => add(f.path(d), { fill: col, stroke: 'rgba(77,106,53,.55)', 'stroke-width': 1.2 }, { fill: 'none', stroke: C.ink3, 'stroke-width': 0.9 }));
      const H = [[390, 176], [404, 180], [420, 174], [436, 179], [452, 176], [468, 181], [412, 190], [446, 191]];
      H.forEach(([x, y]) => { add(f.rect(x, y, 12, 9), { fill: '#efe6d2', stroke: C.ink3, 'stroke-width': 0.6 }, { fill: 'none', stroke: C.ink, 'stroke-width': 1 }); add(f.path(`M${x - 1} ${y}L${x + 6} ${y - 6}L${x + 13} ${y}Z`), { fill: '#a0523a', stroke: 'none' }, { fill: 'none', stroke: C.ink, 'stroke-width': 1 }); });
      add(f.rect(482, 170, 12, 18), { fill: '#e0d6c0', stroke: C.ink3, 'stroke-width': 0.6 }, { fill: 'none', stroke: C.ink, 'stroke-width': 1 });
      add(f.path('M482 170 L488 146 L494 170Z'), { fill: '#7a7468', stroke: 'none' }, { fill: 'none', stroke: C.ink, 'stroke-width': 1 });
      [[40, 192], [62, 190], [84, 189], [106, 188], [128, 186]].forEach(([x, y]) => { add(f.line(x, y, x, y + 10), { stroke: '#6b5338', 'stroke-width': 2 }, { stroke: C.ink, 'stroke-width': 1 }); add(f.circle(x, y - 6, 10), { fill: '#4d6a35', stroke: 'none' }, { fill: 'none', stroke: C.ink, 'stroke-width': 1 }); });
      add(f.path('M0 250 L190 238 L330 232 L640 228 V330 H0Z'), { fill: '#9fbf6c', stroke: 'none' }, { fill: C.paper, stroke: 'none' });
      add(f.path('M120 330 C180 300 230 270 330 262 S520 258 640 246 V276 C520 286 420 286 360 292 S250 316 230 330Z'), { fill: '#7fb0bb', stroke: 'none' }, { fill: 'none', stroke: C.ink, 'stroke-width': 1.6 });
      add(f.path('M70 330 C130 300 190 268 300 258 L330 262 C230 270 180 300 120 330Z'), { fill: '#a8835a', stroke: 'none' }, { fill: 'none', stroke: C.ink, 'stroke-width': 1.2 });
      add(f.path('M150 300 l14 6 l-6 -14 M206 274 l12 8 l-2 -14'), { stroke: '#6b5338', 'stroke-width': 2 }, { stroke: C.ink, 'stroke-width': 1.4 });
      const person = f.g({ transform: 'translate(560 300)' });
      add(f.path('M0 -26 a3.2 3.2 0 1 0 0.1 0 M0 -20 V-6 M-6 -15 H6 M0 -6 L-4 4 M0 -6 L4 4', {}, person), { stroke: C.ink, 'stroke-width': 1.8, fill: 'none' }, { stroke: C.ink, 'stroke-width': 1.4, fill: 'none' });
      const grid = f.g({ display: 'none' });
      f.line(0, 160, 640, 160, { stroke: C.ink, 'stroke-width': 1.6, 'stroke-dasharray': '7 5' }, grid);
      f.line(0, 238, 640, 238, { stroke: C.ink, 'stroke-width': 1.6, 'stroke-dasharray': '7 5' }, grid);
      f.line(213, 0, 213, 330, { stroke: C.ink, 'stroke-width': 1, 'stroke-dasharray': '3 5' }, grid); f.line(427, 0, 427, 330, { stroke: C.ink, 'stroke-width': 1, 'stroke-dasharray': '3 5' }, grid);
      f.text(12, 70, 'Background', { cls: 'b halo', al: 'start' }, grid); f.text(12, 186, 'Middle ground', { cls: 'b halo', al: 'start' }, grid); f.text(12, 270, 'Foreground', { cls: 'b halo', al: 'start' }, grid);
      f.text(320, 30, 'Centre', { cls: 'sm halo', al: 'middle' }, grid); f.text(533, 30, 'Right', { cls: 'sm halo', al: 'middle' }, grid); f.text(150, 30, 'Left', { cls: 'sm halo', al: 'middle' }, grid);
      const title = f.text(628, 24, 'Field sketch', { cls: 'sm b', al: 'end', display: 'none' });
      const L = [
        f.label(300, 96, 'Rounded hills', { at: [256, 52], al: 'end', d: 'background: rounded hills, with woodland on the upper slopes.' }),
        f.label(440, 176, 'Village', { at: [500, 132], al: 'start', d: 'middle ground, right: a cluster of houses around a church.' }),
        f.label(250, 214, 'Fields', { at: [258, 150], al: 'middle', d: 'middle ground: fields divided by hedges, which suggests farming.' }),
        f.label(84, 182, 'Line of trees', { at: [60, 132], al: 'start', d: 'middle ground, left: a line of trees along a field edge.' }),
        f.label(500, 266, 'River bend', { at: [470, 316], al: 'end', d: 'foreground: the river bends to the right as it flows away from us.' }),
        f.label(160, 304, 'Collapsed bank', { at: [24, 282], al: 'start', d: 'foreground, left: bare soil, collapsed in two places on the outside of the bend, where the flow is fastest. This is an annotation: it describes and explains, not just names.' })
      ];
      const MODES = [
        'A ground-level view. Look at what is there before you explain anything: relief, water, vegetation, land use, buildings. The person in the foreground (about 1.7 m) helps you estimate size.',
        'Divide the view into <b>foreground</b>, <b>middle ground</b> and <b>background</b>, and <b>left, centre and right</b>, and use these words to locate each feature: "In the foreground, left, the river bank has collapsed."',
        'A <b>field sketch</b> keeps only the key features, as outlines, with labels. Tap a label: an <b>annotation</b> describes or explains, which is more than a label that only names.'
      ];
      function show(i) {
        shapes.forEach(s => f.set(s.el, i === 2 ? s.sketch : s.photo));
        grid.setAttribute('display', i === 1 ? 'inline' : 'none');
        title.setAttribute('display', i === 2 ? 'inline' : 'none');
        L.forEach(g => g.setAttribute('display', i === 2 ? 'inline' : 'none'));
        f.out(MODES[i]);
      }
      f.choice({ l: 'View', o: ['Photograph', 'Divide it up', 'Field sketch'], v: 0, on: show });
      show(0);
    }
  });

  G.def('sk-satellite', {
    t: 'Reading a satellite image', k: 'sim', h: 316,
    c: 'A model image (not a real place). Compare two dates, switch to false colour, change the resolution, or add cloud.',
    draw(f) {
      const C = f.C, ix = 20, iy = 20, IW = 600, IH = 240;
      const town = (x, y, yr) => { const dx = x - 330, dy = y - 150, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy); const R = yr ? 66 + 26 * Math.cos(a + 2.36) + 6 * Math.sin(5 * a) : 46 + 6 * Math.sin(3 * a); return r < R; };
      const roadD = (x, y) => segDist(x, y, [330, 150], [600, 58]);
      const cls = (x, y, yr) => {
        if (((x - 110) / 62) ** 2 + ((y - 70) / 36) ** 2 < 1) return 2;
        if (x > 160 && Math.abs(y - (75 + 0.25 * (x - 160) + 25 * Math.sin((x - 160) / 70))) < 5) return 2;
        if (yr && x > 370 && roadD(x, y) < 5) return 3;
        if (town(x, y, yr)) return 3;
        const forest = x + 40 * Math.sin(y / 30) > 410 || (y < 40 && x > 250);
        if (yr && forest && x > 380 && roadD(x, y) < 34 + 8 * Math.sin(x / 17)) return 4;
        if (forest) return 0;
        return 1;
      };
      const PAL = [['#3f6b3a', '#a9b86a', '#2d5778', '#9a9a94', '#c4a77d'], ['#b8312f', '#d98a8a', '#141f33', '#6f8f96', '#a9c1c6']];
      const NM = ['Forest', 'Farmland', 'Water', 'Built-up', 'Cleared'];
      const paths = NM.map(() => f.path('', { stroke: 'none' }));
      f.rect(ix, iy, IW, IH, { fill: 'none', stroke: C.ink2, 'stroke-width': 1 });
      const cloud = f.g({ display: 'none' });
      [[470, 70, 70, 34], [520, 110, 60, 28], [210, 210, 64, 26], [160, 196, 40, 22]].forEach(([x, y, rx, ry]) => f.path(f.smooth(blob(x, y, rx, ry, [[0.12, 4, 0.3], [0.08, 7, 1.1]], 50), true), { fill: '#fbfbfb', stroke: 'rgba(24,48,44,.12)', 'stroke-width': 1, opacity: 0.95 }, cloud));
      const key = NM.map((n, i) => { const x = 20 + i * 122; return [f.rect(x, 274, 18, 14, { stroke: C.line, 'stroke-width': 1 }), f.text(x + 24, 286, n, { cls: 'sm', al: 'start' })]; });
      let yr = 0, fc = 0, res = 0;
      const RES = [10, 20, 40];
      const share = (yy, k) => { let c = 0, t = 0; for (let y = 5; y < IH; y += 10) for (let x = 5; x < IW; x += 10) { t++; if (cls(x, y, yy) === k) c++; } return Math.round(c / t * 100); };
      const F0 = share(0, 0), F1 = share(1, 0), B0 = share(0, 3), B1 = share(1, 3);
      function upd() {
        const s = RES[res], D = NM.map(() => '');
        for (let y = 0; y < IH; y += s) for (let x = 0; x < IW; x += s) { const k = cls(x + s / 2, y + s / 2, yr); D[k] += `M${ix + x} ${iy + y}h${s}v${s}h${-s}z`; }
        paths.forEach((p, i) => f.set(p, { d: D[i], fill: PAL[fc][i] }));
        key.forEach((k, i) => f.set(k[0], { fill: PAL[fc][i] }));
        const thin = yr ? 'the river and the new road' : 'the river', resS = [`Small pixels show even ${thin}.`, `With bigger pixels ${thin} break${yr ? '' : 's'} up into blocks.`, `At this coarse <b>resolution</b> ${thin} ${yr ? 'are' : 'is'} lost or shown as odd blocks: narrower than one pixel.`][res];
        f.out(`${yr ? `Year 2: forest cover has fallen from ${F0}% to <b>${F1}%</b> of the image, cleared along the new road in the east, and the built-up area has grown from ${B0}% to <b>${B1}%</b>, most of all to the north-west.` : `Year 1: forest covers about <b>${F0}%</b> of the image and the built-up area ${B0}%.`} ${fc ? 'In <b>false colour</b>, healthy vegetation shows <b>red</b> and water almost black; read the key before you interpret colours.' : ''} ${resS}${cloud.getAttribute('display') === 'inline' ? ' <b>Cloud</b> hides part of the ground.' : ''}`);
      }
      f.choice({ l: 'Date', o: ['Year 1', 'Year 2'], v: 0, on: i => { yr = i; upd(); } });
      f.choice({ l: 'Colour', o: ['True colour', 'False colour'], v: 0, on: i => { fc = i; upd(); } });
      f.choice({ l: 'Resolution', o: ['Fine', 'Medium', 'Coarse'], v: 0, on: i => { res = i; upd(); } });
      const cb = f.btn('Add cloud', () => { const on = cloud.getAttribute('display') !== 'inline'; cloud.setAttribute('display', on ? 'inline' : 'none'); cb.textContent = on ? 'Remove cloud' : 'Add cloud'; upd(); });
      upd();
    }
  });

  /* ================= k3-2 GIS ================= */

  G.def('sk-gis-layers', {
    t: 'GIS: overlay layers to choose a clinic site', k: 'sim', h: 400,
    c: 'The worked example from the notes, in a made-up town. Switch layers on and off, then overlay all four to find the best sites. One square cell = 0.25 km².',
    draw(f) {
      const C = f.C, mx = 20, my = 20, MW = 440, MH = 360, S = 20, KM = 40;
      const pop = (x, y) => 3.2 * Math.exp(-(((x - 230) / 120) ** 2 + ((y - 180) / 100) ** 2)) + 2.6 * Math.exp(-(((x - 330) / 70) ** 2 + ((y - 290) / 60) ** 2)) + 0.4;
      const pc = (x, y) => Math.min(3, Math.floor(pop(x, y)));
      const clinics = [[170, 140], [330, 100]];
      const bus = [[[20, 262], [120, 250], [220, 262], [320, 278], [460, 300]], [[236, 20], [244, 120], [252, 220], [290, 300], [312, 380]]];
      const river = [[350, 380], [380, 320], [420, 270], [460, 230]];
      const flood = [[300, 380], [340, 310], [390, 250], [440, 200], [460, 190], [460, 300], [430, 330], [410, 380]];
      f.rect(mx, my, MW, MH, { fill: '#f6f2e4', stroke: 'none' });
      const POPC = ['#f1ece0', '#e6cfa6', '#d9a86c', '#b8763d'];
      const Lp = f.g(), Lf = f.g(), Lb = f.g(), Lc = f.g(), Lr = f.g();
      const D = ['', '', '', ''];
      for (let y = my; y < my + MH; y += S) for (let x = mx; x < mx + MW; x += S) D[pc(x + S / 2, y + S / 2)] += `M${x} ${y}h${S}v${S}h${-S}z`;
      D.forEach((d, i) => f.path(d, { fill: POPC[i], stroke: 'none' }, Lp));
      f.path(f.smooth(river), { stroke: C.water2, 'stroke-width': 3 });
      f.poly(flood, { fill: 'rgba(60,127,160,.28)', stroke: C.cool, 'stroke-width': 1.4, 'stroke-dasharray': '5 3' }, Lf);
      bus.forEach(b => f.path(f.smooth(b), { stroke: C.slate, 'stroke-width': 3.4 }, Lb));
      clinics.forEach(([x, y]) => { f.circle(x, y, 2 * KM, { fill: 'rgba(22,147,90,.10)', stroke: C.good, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, Lc); f.rect(x - 7, y - 7, 14, 14, { fill: '#fff', stroke: C.good, 'stroke-width': 1.6 }, Lc); f.path(`M${x - 4} ${y}h8M${x} ${y - 4}v8`, { stroke: C.good, 'stroke-width': 2 }, Lc); });
      const Lres = f.path('', { fill: 'rgba(240,154,46,.45)', stroke: C.sun, 'stroke-width': 2.2 });
      f.rect(mx, my, MW, MH, { fill: 'none', stroke: C.ink2, 'stroke-width': 1 });
      f.rect(mx + 12, my + MH - 22, KM, 6, { fill: C.ink, stroke: 'none' }); f.text(mx + 12 + KM + 6, my + MH - 14, '1 km', { cls: 'sm halo', al: 'start' });
      void Lr;
      const kx = 476, rows = [
        ['Population', y => [0, 1, 2, 3].forEach(i => f.rect(kx + i * 6, y - 8, 6, 16, { fill: POPC[i], stroke: 'none' }))],
        ['Clinic', y => { f.rect(kx + 3, y - 7, 14, 14, { fill: '#fff', stroke: C.good, 'stroke-width': 1.6 }); }],
        ['2 km buffer', y => f.circle(kx + 10, y, 9, { fill: 'rgba(22,147,90,.10)', stroke: C.good, 'stroke-width': 1.4, 'stroke-dasharray': '4 3' })],
        ['Bus route', y => f.line(kx, y, kx + 22, y, { stroke: C.slate, 'stroke-width': 3.4 })],
        ['Flood zone', y => f.rect(kx, y - 8, 22, 16, { fill: 'rgba(60,127,160,.28)', stroke: C.cool, 'stroke-width': 1.2, 'stroke-dasharray': '4 2' })],
        ['River', y => f.line(kx, y, kx + 22, y, { stroke: C.water2, 'stroke-width': 3 })],
        ['Best site', y => f.rect(kx + 2, y - 8, 16, 16, { fill: 'rgba(240,154,46,.45)', stroke: C.sun, 'stroke-width': 2 })]
      ];
      f.text(kx, 40, 'Key', { cls: 'sm b', al: 'start' });
      rows.forEach((r, i) => { const y = 72 + i * 32; r[1](y); f.text(kx + 30, y + 5, r[0], { cls: 'sm', al: 'start' }); });
      const best = [];
      for (let y = my; y < my + MH; y += S) for (let x = mx; x < mx + MW; x += S) {
        const cx = x + S / 2, cy = y + S / 2;
        if (pc(cx, cy) >= 2 && clinics.every(c => Math.hypot(cx - c[0], cy - c[1]) > 2 * KM) && Math.min(...bus.map(b => lineDist(cx, cy, b))) < 26 && !inPoly(cx, cy, flood)) best.push([x, y]);
      }
      const LAY = [['Population', Lp, '<b>Population density</b>, a <b>raster</b> layer: a grid of cells, darker where more people live.'], ['Clinics', Lc, 'Existing <b>clinics</b> (points), each with a 2 km <b>buffer</b>: the area they already serve.'], ['Bus routes', Lb, '<b>Bus routes</b>, a layer of lines: places near them are easy to reach.'], ['Flood zone', Lf, 'The <b>flood zone</b>, an area (polygon) layer: unsafe land to rule out.']];
      const btns = LAY.map(([n, g, say]) => {
        const b = f.btn(n, () => { const on = g.getAttribute('display') === 'none'; g.setAttribute('display', on ? 'inline' : 'none'); b.setAttribute('aria-pressed', String(on)); f.out((on ? 'Layer on: ' : 'Layer off: ') + say); });
        b.classList.add('gfig-tool'); b.setAttribute('aria-pressed', 'true'); return b;
      });
      void btns;
      const ob = f.btn('Overlay: find the best sites', () => {
        const on = !Lres.getAttribute('d'); f.set(Lres, { d: on ? best.map(([x, y]) => `M${x} ${y}h${S}v${S}h${-S}z`).join('') : '' }); ob.setAttribute('aria-pressed', String(on));
        f.out(on ? `Overlaying all four layers leaves <b>${best.length} cells</b> (about ${dp(best.length * 0.25, 2)} km²) that are densely populated, outside every 2 km buffer, near a bus route and outside the flood zone. These are the sites to visit and compare.` : 'Overlay off.');
      });
      ob.classList.add('gfig-tool'); ob.setAttribute('aria-pressed', 'false');
      f.out('Each <b>layer</b> holds one kind of data for the same area. Switch them on and off, then overlay them.');
    }
  });

  G.def('sk-gis-types', {
    t: 'GIS layers: points, lines, areas and raster', k: 'dia', h: 372,
    c: 'Four layers of the same area, each holding one kind of data. Tap a label, or press Hide labels and name each kind.',
    draw(f) {
      const C = f.C, x0 = 150, W = 300, skew = 70, hh = 56, LW = 320, LH = 160;
      const sheet = (y, fill) => {
        f.path(`M${x0 + skew} ${y}h${W}l${-skew} ${hh}h${-W}Z`, { fill, stroke: C.ink2, 'stroke-width': 1.2 });
        return f.g({ transform: `matrix(${W / LW} 0 ${-skew / LH} ${hh / LH} ${x0 + skew} ${y})` });
      };
      const ns = { 'vector-effect': 'non-scaling-stroke' };
      const ys = [28, 112, 196, 280];
      const g1 = sheet(ys[0], 'rgba(255,255,255,.92)');
      [[60, 40], [140, 100], [230, 60], [270, 130], [100, 130], [200, 20]].forEach(([x, y]) => f.circle(x, y, 9, Object.assign({ fill: C.warm, stroke: '#fff', 'stroke-width': 1.2 }, ns), g1));
      const g2 = sheet(ys[1], 'rgba(255,255,255,.92)');
      f.path('M0 120 C80 100 140 140 320 60', Object.assign({ stroke: C.water2, 'stroke-width': 3 }, ns), g2);
      f.path('M30 0 L120 80 L300 160 M120 80 L160 0', Object.assign({ stroke: C.road, 'stroke-width': 2 }, ns), g2);
      const g3 = sheet(ys[2], 'rgba(255,255,255,.92)');
      f.path('M0 0 H140 L120 90 L0 110Z', Object.assign({ fill: '#cfe0b0', stroke: C.veg2, 'stroke-width': 1 }, ns), g3);
      f.path('M180 30 Q260 10 320 50 V160 H200 Q170 90 180 30Z', Object.assign({ fill: 'rgba(60,127,160,.35)', stroke: C.cool, 'stroke-width': 1 }, ns), g3);
      f.path('M60 120 H160 V160 H40Z', Object.assign({ fill: '#e3c9a0', stroke: C.soil2, 'stroke-width': 1 }, ns), g3);
      const g4 = sheet(ys[3], '#fff');
      const RC = ['#3f6b3a', '#a9b86a', '#c4a77d'], D = ['', '', ''];
      for (let j = 0; j < 8; j++) for (let i = 0; i < 16; i++) { const v = Math.sin(i * 0.7) + Math.cos(j * 0.9 + i * 0.2); D[v > 0.6 ? 0 : v > -0.4 ? 1 : 2] += `M${i * 20} ${j * 20}h20v20h-20z`; }
      D.forEach((d, i) => f.path(d, { fill: RC[i], stroke: 'none' }, g4));
      const lx = x0 + W + skew / 2 + 8;
      const LBL = [['Points', 'single places: schools, sample sites, wells. A pin for each school.'], ['Lines', 'roads, rivers and railways, such as the road network.'], ['Areas', 'polygons: land use zones, flood zones, countries, such as the area at risk of flooding.'], ['Raster', 'a grid of cells or pixels: a satellite image, an aerial photograph or the height of the land, such as a false colour image of a forest.']];
      LBL.forEach((l, i) => f.label(x0 + W + skew / 2, ys[i] + hh / 2, l[0], { at: [lx + 24, ys[i] + hh / 2], al: 'start', d: l[1] }));
      f.arrow(70, 70, 70, 318, { stroke: C.ink2, 'stroke-width': 1.6 });
      f.label(70, 70, 'Overlay', { at: [70, 46], al: 'middle', d: 'placing one layer on top of another to see how the two sets of data are related, such as housing on top of flood zones.' });
    }
  });

  /* ================= k4-1 Command words and marking ================= */

  G.def('sk-command-ladder', {
    t: 'Command words: what each one asks for', k: 'dia', h: 392,
    c: 'A rough guide, from naming to judging. Tap a word for its meaning as Cambridge gives it, or press Hide labels and recall them.',
    draw(f) {
      const C = f.C, r1 = 90, r2 = 150, ys = [346, 290, 234, 178, 122, 66];
      f.line(r1, 28, r1, 376, { stroke: C.soil2, 'stroke-width': 4 }); f.line(r2, 28, r2, 376, { stroke: C.soil2, 'stroke-width': 4 });
      const W = [
        ['Identify, state', 'name it', 'identify: name/select/recognise. State: express in clear terms. One clear point for each mark.'],
        ['Describe', 'what, where, how much', 'state the points of a topic / give characteristics and main features. With a graph or map: the trend, figures with units and any anomaly. No reasons.'],
        ['Explain', 'why or how', 'set out purposes or reasons / make the relationships between things clear / say why and/or how and support with relevant evidence. Link each point with because or so.'],
        ['Compare', 'alike and different', 'identify/comment on similarities and/or differences. Both things in the same sentence, with whereas, while or higher than.'],
        ['Suggest', 'apply to new places', 'apply knowledge and understanding to situations where there are a range of valid responses in order to make proposals / put forward considerations.'],
        ['Assess, evaluate', 'weigh up and judge', 'assess: make an informed judgement. Evaluate: judge or calculate the quality, importance, amount, or value of something. Give both sides and a judgement you justify.']
      ];
      W.forEach((w, i) => {
        const y = ys[i];
        f.line(r1, y, r2, y, { stroke: C.soil2, 'stroke-width': 3.4 });
        f.label(r2, y, w[0], { at: [r2 + 34, y], al: 'start', d: w[2] });
        f.text(398, y + 5, w[1], { cls: 'sm mute', al: 'start' });
      });
      f.arrow(36, 360, 36, 44, { stroke: C.warm, 'stroke-width': 2 });
      f.text(36, 30, 'More', { cls: 'sm b', al: 'middle', fill: C.warm });
    }
  });

  G.def('sk-levels', {
    t: 'Levels marking: quality, not quantity', k: 'sim', h: 330,
    c: 'Build a 7-mark answer and see where it might land. A rough model of best fit for illustration, not a real mark scheme.',
    draw(f) {
      const C = f.C, x0 = 60, cw = 65, sy = 76;
      const BAND = ['#e8e6df', '#f3dfc0', '#f3dfc0', '#d7e7cf', '#d7e7cf', '#d7e7cf', '#bfd9d6', '#bfd9d6'];
      for (let m = 0; m <= 7; m++) { f.rect(x0 + m * cw, sy, cw - 3, 30, { fill: BAND[m], stroke: 'none' }); f.text(x0 + m * cw + (cw - 3) / 2, sy + 21, String(m), { cls: 'b', al: 'middle' }); }
      f.text(x0 + 2 * cw - 1.5, sy - 10, 'Level 1', { cls: 'sm b', al: 'middle', fill: '#a85d00' });
      f.text(x0 + 4 * cw + 31, sy - 10, 'Level 2', { cls: 'sm b', al: 'middle', fill: C.moss });
      f.text(x0 + 7 * cw - 1.5, sy - 10, 'Level 3', { cls: 'sm b', al: 'middle', fill: C.teal });
      f.text(x0 + 31, sy - 10, 'Marks', { cls: 'sm mute', al: 'middle' });
      const mark = f.path('', { fill: C.ink, stroke: 'none' });
      const res = f.text(320, 150, '', { cls: 'lg b', al: 'middle' });
      f.text(20, 205, 'Simple', { cls: 'sm mute', al: 'start' }); f.text(20, 255, 'Developed', { cls: 'sm mute', al: 'start' });
      const blocks = f.g();
      f.text(130, 286, 'Developed = point, why, result', { cls: 'sm mute', al: 'start' });
      const chip1 = f.text(20, 318, '', { cls: 'sm b', al: 'start' }), chip2 = f.text(380, 318, '', { cls: 'sm b', al: 'start' });
      const sS = f.slider({ l: 'Simple points', min: 0, max: 8, step: 1, v: 6, on: upd });
      const sD = f.slider({ l: 'Developed points', min: 0, max: 4, step: 1, v: 0, on: upd });
      const cP = f.choice({ l: 'Place-specific detail', o: ['No', 'Yes'], v: 0, on: upd });
      const cJ = f.choice({ l: 'Judgement given', o: ['No', 'Yes'], v: 0, on: upd });
      function score(s, d, p, j) {
        if (s + d === 0) return [0, 'Nothing creditable yet.'];
        if (d >= 3 && p) return [j ? 7 : 6, j ? 'Developed points, place-specific detail and a clear judgement: the top of <b>Level 3</b>.' : 'Developed, detailed points with place-specific detail reach <b>Level 3</b>; a clear judgement, where one is asked for, would make it convincing.'];
        if (d >= 3) return [5, 'Several developed points reach <b>Level 2</b>, but without place-specific detail the answer could be about anywhere, so it cannot reach Level 3.'];
        if (d === 2) return [p ? 5 : 4, '<b>Level 2</b>: several developed points.' + (p ? ' Specific detail helps, but more development is needed for Level 3.' : ' Add place-specific detail and another developed point.')];
        if (d === 1) return s >= 2 ? [4, 'One developed point among simple ones: the middle of <b>Level 2</b>. Develop more of the points.'] : [3, 'A single developed point is still thin: just into <b>Level 2</b>.'];
        if (s >= 5 && p) return [3, 'A range of simple points with some detail: low <b>Level 2</b> at best. Simple points, however many, cannot go higher.'];
        return [Math.min(2, s), `${s} simple point${s > 1 ? 's' : ''}: <b>Level 1</b>. ${s >= 4 ? 'More simple points do not lift the level: <b>develop</b> them with because and so.' : 'Develop each point: what happens, why, and what it leads to.'}`];
      }
      function upd() {
        const s = sS.get(), d = sD.get(), p = cP.get(), j = cJ.get(), r = score(s, d, p, j), m = r[0], lv = m === 0 ? 0 : m <= 2 ? 1 : m <= 5 ? 2 : 3;
        const mx = x0 + m * cw + (cw - 3) / 2; f.set(mark, { d: `M${mx} ${sy + 34}l-8 12h16z` });
        f.say(res, lv ? `Level ${lv}, about ${m} mark${m > 1 ? 's' : ''}` : '0 marks');
        f.clear(blocks);
        for (let i = 0; i < s; i++) f.rect(130 + i * 46, 192, 38, 20, { fill: '#e8e6df', stroke: C.ink3, 'stroke-width': 1 }, blocks);
        for (let i = 0; i < d; i++) {
          const bx = 130 + i * 112;
          [0, 1, 2].forEach(k => { f.rect(bx + k * 34, 242, 26, 20, { fill: k ? '#d7e7cf' : '#bfd9d6', stroke: C.ink3, 'stroke-width': 1 }, blocks); if (k) f.line(bx + k * 34 - 7, 252, bx + k * 34 - 1, 252, { stroke: C.ink3, 'stroke-width': 1.4 }, blocks); });
        }
        f.say(chip1, 'Place-specific detail: ' + (p ? 'yes' : 'no')); f.set(chip1, { fill: p ? C.good : C.ink3 });
        f.say(chip2, 'Judgement: ' + (j ? 'yes' : 'no')); f.set(chip2, { fill: j ? C.good : C.ink3 });
        f.out(r[1]);
      }
      upd();
    }
  });
})(window.GeoFig);
