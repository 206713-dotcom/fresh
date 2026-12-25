/* Fresh Beyond: exact plane geometry, on js/la-kit.js. A figure is a construction: every point is worked out from the ones
   before it, so nothing is drawn by eye, and a point that runs or is dragged takes the whole figure with it.
   It works in the notes (!fig), in the films (kind "la") and in the lab "geo".
   geo { def, draw, runs, off, labs, s }   centred on (cx, cy); lengths in pixels, y goes up, angles in degrees; s scales it
     def: steps in order, [name, kind, …]
       points:  [A, "xy", x, y] · [P, "on", c, degrees] · [P, "at", A, B, t] · [M, "mid", A, B] · [D, "foot", A, B, C] (from A to BC)
                [X, "meet", A, B, C, D] (AB and CD) · [Q, "again", P, A, c] (the other point of line PA on circle c, seen from A)
                [T, "tan", P, c, 1 | -1] · [O, "circum" | "incentre" | "ortho" | "centroid", A, B, C] · [R, "mirror", A, M] (A through M)
                [D, "bis", A, B, C] (the bisector of angle A meets BC) · [Q, "par", P, A, B] (P moved by the arrow AB)
       circles: [c, "circ", O, A] (centre, a point on it) · [c, "rad", O, r] · [c, "circ3", A, B, C]
     draw: what is shown, in order, each with at (a sentence) or t (seconds), off, col, w, dash
       { s: "seg" | "line", a, b, lab, n (ticks) } · { s: "circ", c } · { s: "poly", p: [A, B, C] } · { s: "right", a, b, c }
       { s: "ang", a, b, c, lab: "deg" | text, r, n } (at b) · { s: "pt", p, lab } (a point that comes later) · { s: "val", x, y, v, f, d } (v, then f worked out)
     f is made of lengths and angles: "PA*PB", "BD/DC*CE/EA", "<ABC+<CDA"
     runs: [{ p, to, at | t, dur }]   a point "on" a circle, "at" a segment or "xy" moves there */
(function (root) {
  'use strict';
  const L = root.LA; if (!L) return;
  const { C, col, alpha, STILL, cl, lerp, ease, line, text, ITEMS, KINDS } = L, TAU = Math.PI * 2, R = Math.PI / 180;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), dot = (a, b) => a[0] * b[0] + a[1] * b[1], crs = (a, b) => a[0] * b[1] - a[1] * b[0];
  const along = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const foot = (p, a, b) => { const d = sub(b, a); return along(a, b, dot(sub(p, a), d) / (dot(d, d) || 1)); };
  const meet = (a, b, c, d) => { const u = sub(b, a), v = sub(d, c), k = crs(u, v); return Math.abs(k) < 1e-9 ? [1e5, 1e5] : along(a, b, crs(sub(c, a), v) / k); };
  const circum = (a, b, c) => { const d = 2 * crs(sub(b, a), sub(c, a)), B = sub(b, a), D = sub(c, a), p = dot(B, B), q = dot(D, D); return Math.abs(d) < 1e-6 ? [1e5, 1e5] : [a[0] + (D[1] * p - B[1] * q) / d, a[1] + (B[0] * q - D[0] * p) / d]; };
  const KIND = {
    xy: (P, x, y) => [x, y], on: (P, c, d) => { const k = P[c]; return [k.o[0] + k.r * Math.cos(d * R), k.o[1] + k.r * Math.sin(d * R)]; }, at: (P, a, b, t) => along(P[a], P[b], t), mid: (P, a, b) => along(P[a], P[b], .5),
    foot: (P, a, b, c) => foot(P[a], P[b], P[c]), meet: (P, a, b, c, d) => meet(P[a], P[b], P[c], P[d]), mirror: (P, a, m) => along(P[a], P[m], 2), par: (P, p, a, b) => [P[p][0] + P[b][0] - P[a][0], P[p][1] + P[b][1] - P[a][1]],
    again: (P, p, a, c) => { const k = P[c], f = foot(k.o, P[p], P[a]); return along(P[a], f, 2); },
    tan: (P, p, c, s) => { const k = P[c], d = len(P[p], k.o); if (d <= k.r) return P[p].slice(); const a = Math.atan2(P[p][1] - k.o[1], P[p][0] - k.o[0]) + (s || 1) * Math.acos(k.r / d); return [k.o[0] + k.r * Math.cos(a), k.o[1] + k.r * Math.sin(a)]; },
    circum: (P, a, b, c) => circum(P[a], P[b], P[c]), centroid: (P, a, b, c) => [(P[a][0] + P[b][0] + P[c][0]) / 3, (P[a][1] + P[b][1] + P[c][1]) / 3],
    ortho: (P, a, b, c) => { const o = circum(P[a], P[b], P[c]); return [P[a][0] + P[b][0] + P[c][0] - 2 * o[0], P[a][1] + P[b][1] + P[c][1] - 2 * o[1]]; },
    incentre: (P, a, b, c) => { const x = len(P[b], P[c]), y = len(P[c], P[a]), z = len(P[a], P[b]), s = x + y + z; return [(x * P[a][0] + y * P[b][0] + z * P[c][0]) / s, (x * P[a][1] + y * P[b][1] + z * P[c][1]) / s]; },
    bis: (P, a, b, c) => { const x = len(P[a], P[b]), y = len(P[a], P[c]); return along(P[b], P[c], x / (x + y)); },
    circ: (P, o, a) => ({ o: P[o], r: len(P[o], P[a]) }), rad: (P, o, r) => ({ o: P[o], r }), circ3: (P, a, b, c) => { const o = circum(P[a], P[b], P[c]); return { o, r: len(o, P[a]) }; },
  };
  function solve(def, set) { const P = {}; def.forEach(([n, k, ...a]) => { const v = set && set[n]; if (v != null) a = k === 'xy' ? v : k === 'on' ? [a[0], v] : k === 'at' ? [a[0], a[1], v] : a; P[n] = KIND[k](P, ...a); }); return P; }
  const angle = (P, a, b, c) => { const u = sub(P[a], P[b]), v = sub(P[c], P[b]); return Math.atan2(Math.abs(crs(u, v)), dot(u, v)) / R; };
  // names are one capital letter each, with an optional digit or dash
  const names = s => s.match(/[A-Z][0-9']?/g) || [];
  function value(P, f, u) { const one = s => { s = s.trim(); if (/^[\d.]+$/.test(s)) return +s; const n = names(s); return s[0] === '<' ? angle(P, ...n) : len(P[n[0]], P[n[1]]) / u; }; return f.split('+').reduce((S, t) => S + t.split(/(?=[*/])/).reduce((v, q) => q[0] === '*' ? v * one(q.slice(1)) : q[0] === '/' ? v / one(q.slice(1)) : one(q), 1), 0); }
  const show = (v, d) => { const k = d == null ? 1 : d; return v.toFixed(k); };

  function geo(g, it, k, t) {
    const S = it.s || 1, u = it.u || 40, set = Object.assign({}, it.set); (it.runs || []).forEach(q => { const d = it.def.find(z => z[0] === q.p), now = set[q.p] != null ? set[q.p] : d[1] === 'xy' ? d.slice(2) : d[d.length - 1], a = STILL ? (q.end ? 1 : 0) : ease(cl((t - (q._t != null ? q._t : q.t || 0)) / (q.dur || 3))); set[q.p] = Array.isArray(now) ? now.map((v, i) => lerp(v, q.to[i], a)) : lerp(now, q.to, a); });
    const P = solve(it.def, set), G = g.globalAlpha, X = p => it.cx + p[0] * S, Y = p => it.cy - p[1] * S, D = it.draw || [], late = {};
    const when = q => STILL ? 1 : cl((t - (q._t != null ? q._t : q.t || 0)) / .7) * (q._off != null ? 1 - cl((t - q._off) / .5) : 1);
    D.forEach(q => { if (q.s === 'pt') late[q.p] = q; });
    D.forEach(q => {
      const a = when(q) * cl(k * 2); if (a <= 0) return; g.globalAlpha = G * a; const c = col(q.col || 'ink'), w = q.w || 2.6, dash = q.dash ? [9, 7] : null;
      if (q.s === 'poly') { g.fillStyle = alpha(q.col || 'gold', q.o || .2); g.beginPath(); q.p.forEach((n, i) => i ? g.lineTo(X(P[n]), Y(P[n])) : g.moveTo(X(P[n]), Y(P[n]))); g.closePath(); g.fill(); }
      else if (q.s === 'circ') { const z = P[q.c]; if (z.r > 5000) return; g.strokeStyle = c; g.lineWidth = w; g.setLineDash(dash || []); g.beginPath(); g.arc(X(z.o), Y(z.o), z.r * S, -Math.PI / 2, -Math.PI / 2 + TAU * ease(a)); g.stroke(); g.setLineDash([]); }
      else if (q.s === 'seg' || q.s === 'line') {
        const A = P[q.a], B = P[q.b], m = len(A, B) || 1, e = q.s === 'line' ? (q.ext == null ? 50 : q.ext) / m : 0, p = along(A, B, -e), z = along(A, B, lerp(-e, 1 + e, ease(a))); line(g, X(p), Y(p), X(z), Y(z), c, w, dash);
        const mx = (X(A) + X(B)) / 2, my = (Y(A) + Y(B)) / 2, nx = -(Y(B) - Y(A)) / m / S, ny = (X(B) - X(A)) / m / S;
        for (let i = 0; i < (q.n || 0); i++) { const o = (i - (q.n - 1) / 2) * 7, x = mx + ny * o, y = my - nx * o; line(g, x - nx * 8, y - ny * 8, x + nx * 8, y + ny * 8, c, 2.4); }
        if (q.lab != null) text(g, q.lab === 'len' ? show(len(A, B) / u, q.d) : q.lab, mx + nx * (q.side || 1) * 20, my + ny * (q.side || 1) * 20, c, q.px || 19, 'center', '600');
      } else if (q.s === 'ang' || q.s === 'right') {
        const B = P[q.b], a1 = Math.atan2(P[q.a][1] - B[1], P[q.a][0] - B[0]); let da = Math.atan2(P[q.c][1] - B[1], P[q.c][0] - B[0]) - a1; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; if (q.big) da -= Math.sign(da) * TAU;
        const x = X(B), y = Y(B), r = q.r || 34; g.strokeStyle = c; g.lineWidth = 2.6;
        if (q.s === 'right') { const z = 15, p = [Math.cos(a1), Math.sin(a1)], v = [Math.cos(a1 + da), Math.sin(a1 + da)]; g.beginPath(); g.moveTo(x + p[0] * z, y - p[1] * z); g.lineTo(x + (p[0] + v[0]) * z, y - (p[1] + v[1]) * z); g.lineTo(x + v[0] * z, y - v[1] * z); g.stroke(); }
        else {
          g.fillStyle = alpha(q.col || 'ink', .24); g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, -a1, -(a1 + da), da > 0); g.closePath(); g.fill(); for (let i = 0; i < (q.n || 1); i++) { g.beginPath(); g.arc(x, y, r - i * 6, -a1, -(a1 + da), da > 0); g.stroke(); }
          if (q.lab != null) { const m = a1 + da / 2, s = q.lab === 'deg' ? Math.round(Math.abs(da) / R) + '°' : q.lab, z = r + (q.gap || 8 + 7 * Math.min(3, String(s).length)); text(g, s, x + Math.cos(m) * z, y - Math.sin(m) * z, c, q.px || 19, 'center', '600'); }
        }
      } else if (q.s === 'val') text(g, (q.v || '') + (q.f ? show(value(P, q.f, u), q.d) + (q.unit || '') : ''), it.cx + q.x * S, it.cy - q.y * S, c, q.px || 22, q.al || 'center', '600');
    });
    // the points, over everything; a label stands away from the middle of the figure
    const ps = it.def.filter(d => Array.isArray(P[d[0]]) && !(it.hide || []).includes(d[0]) && Math.abs(P[d[0]][0]) < 4000), M = ps.reduce((s, d) => [s[0] + P[d[0]][0] / ps.length, s[1] + P[d[0]][1] / ps.length], [0, 0]);
    ps.forEach(([n, kind]) => {
      const q = late[n], a = (q ? when(q) : 1) * cl(k * 2); if (a <= 0) return; const p = P[n], c = col(q && q.col || (it.drag && it.drag.includes(n) ? 'gold' : 'ink')); g.globalAlpha = G * a;
      if (it.drag && it.drag.includes(n)) { g.fillStyle = alpha('gold', .22); g.beginPath(); g.arc(X(p), Y(p), 15, 0, TAU); g.fill(); } g.fillStyle = c; g.beginPath(); g.arc(X(p), Y(p), 5, 0, TAU); g.fill();
      const l = it.labs && it.labs[n] != null ? it.labs[n] : q && q.lab != null ? q.lab : n; if (!l) return; let v = it.off && it.off[n]; if (!v) { const d = sub(p, M), m = Math.hypot(...d) || 1; v = m < 4 ? [0, 22] : [d[0] / m * 23, d[1] / m * 23]; } text(g, l, X(p) + v[0], Y(p) - v[1], c, it.px || 21, 'center', 'italic 600');
    }); g.globalAlpha = G;
  }
  ITEMS.geo = (g, it, k, t) => geo(g, it.cx == null || it.cy == null ? { ...it, cx: it.cx == null ? 480 : it.cx, cy: it.cy == null ? 290 : it.cy } : it, k, t);
  KINDS.push('geo'); if (L.CENTRED) L.CENTRED.push('geo'); L.geo = { solve, value, foot, len };

  /* ---------- the lab: drag the gold points ---------- */
  const A3 = [['A', 'xy', -40, 150], ['B', 'xy', -190, -120], ['C', 'xy', 180, -120]], seg = (a, b, o) => ({ s: 'seg', a, b, ...o }), tri = [seg('A', 'B'), seg('B', 'C'), seg('C', 'A')];
  const PRE = {
    inscribed: { name: 'Angles on a circle', help: 'Drag P round the circle. The angle at P does not change, and the angle at the centre is twice as big. Then see what happens on the other side of AB.', drag: ['A', 'B', 'P'], def: [['O', 'xy', 0, 0], ['c', 'rad', 'O', 165], ['A', 'on', 'c', 205], ['B', 'on', 'c', 335], ['P', 'on', 'c', 100]], draw: [{ s: 'circ', c: 'c', col: 'lime' }, seg('A', 'O', { col: 'blue' }), seg('B', 'O', { col: 'blue' }), seg('A', 'P', { col: 'gold' }), seg('B', 'P', { col: 'gold' }), { s: 'ang', a: 'A', b: 'P', c: 'B', col: 'gold', lab: 'deg', r: 40 }, { s: 'ang', a: 'A', b: 'O', c: 'B', col: 'blue', lab: 'deg', r: 32 }], read: P => `Angle at P: <b>${show(angle(P, 'A', 'P', 'B'))}°</b>. Angle at the centre: <b>${show(angle(P, 'A', 'O', 'B'))}°</b>.` },
    cyclic: { name: 'Four points on a circle', help: 'Drag the four points round. The two opposite angles always add up to 180°, as long as A, B, C and D stay in this order.', drag: ['A', 'B', 'C', 'D'], def: [['O', 'xy', 0, 0], ['c', 'rad', 'O', 165], ['A', 'on', 'c', 115], ['B', 'on', 'c', 205], ['C', 'on', 'c', 315], ['D', 'on', 'c', 35]], hide: ['O'], draw: [{ s: 'circ', c: 'c', col: 'lime' }, seg('A', 'B'), seg('B', 'C'), seg('C', 'D'), seg('D', 'A'), { s: 'ang', a: 'D', b: 'A', c: 'B', col: 'gold', lab: 'deg' }, { s: 'ang', a: 'B', b: 'C', c: 'D', col: 'blue', lab: 'deg' }], read: P => { const a = angle(P, 'D', 'A', 'B'), b = angle(P, 'B', 'C', 'D'); return `Angle A + angle C = ${show(a)}° + ${show(b)}° = <b>${show(a + b)}°</b>.`; } },
    power: { name: 'The power of a point', help: 'Two lines through P cut the circle. Drag P anywhere, inside or outside, and turn the lines by dragging A and C. The two products stay equal.', drag: ['P', 'A', 'C'], def: [['O', 'xy', 0, 0], ['c', 'rad', 'O', 150], ['P', 'xy', -45, 30], ['A', 'on', 'c', 150], ['C', 'on', 'c', 70], ['B', 'again', 'P', 'A', 'c'], ['D', 'again', 'P', 'C', 'c']], hide: ['O'], draw: [{ s: 'circ', c: 'c', col: 'lime' }, seg('P', 'A', { col: 'gold' }), seg('P', 'B', { col: 'gold' }), seg('P', 'C', { col: 'blue' }), seg('P', 'D', { col: 'blue' })], read: P => { const v = (a, b) => len(P[a], P[b]) / 40; return `PA · PB = ${show(v('P', 'A'), 2)} · ${show(v('P', 'B'), 2)} = <b>${show(v('P', 'A') * v('P', 'B'), 2)}</b> &nbsp; PC · PD = ${show(v('P', 'C'), 2)} · ${show(v('P', 'D'), 2)} = <b>${show(v('P', 'C') * v('P', 'D'), 2)}</b>`; } },
    ceva: { name: 'Three lines through one point', help: 'Drag the corners, D and E. F is made so that all three lines meet. Watch the product of the three ratios.', drag: ['A', 'B', 'C', 'D', 'E'], def: [...A3, ['D', 'at', 'B', 'C', .4], ['E', 'at', 'C', 'A', .45], ['P', 'meet', 'A', 'D', 'B', 'E'], ['F', 'meet', 'C', 'P', 'A', 'B']], draw: [...tri, seg('A', 'D', { col: 'gold' }), seg('B', 'E', { col: 'blue' }), seg('C', 'F', { col: 'rose' })], read: P => { const r = ['BD/DC', 'CE/EA', 'AF/FB'].map(f => value(P, f, 1)); return `BD/DC · CE/EA · AF/FB = ${r.map(v => show(v, 2)).join(' · ')} = <b>${show(r[0] * r[1] * r[2], 2)}</b>`; } },
    centres: { name: 'Three centres on one line', help: 'O is the centre of the circle through the corners, G is where the medians meet, H is where the heights meet. Drag the corners: the three stay on one line.', drag: ['A', 'B', 'C'], def: [...A3, ['c', 'circ3', 'A', 'B', 'C'], ['O', 'circum', 'A', 'B', 'C'], ['G', 'centroid', 'A', 'B', 'C'], ['H', 'ortho', 'A', 'B', 'C']], off: { O: [18, 14], G: [18, 14], H: [18, 14] }, draw: [...tri, { s: 'circ', c: 'c', col: 'lime', dash: 1, w: 1.6 }, { s: 'line', a: 'O', b: 'H', col: 'gold' }], read: P => { const o = len(P.O, P.G) / 40, h = len(P.G, P.H) / 40; return o < .02 ? 'All three are the same point: the triangle is equilateral.' : `OG = ${show(o, 2)}, GH = ${show(h, 2)}, so GH / OG = <b>${show(h / o, 2)}</b>.`; } },
    simson: { name: 'A surprise line', help: 'P lies on the circle through A, B and C. Drop perpendiculars from P to the three sides. Drag P: the three feet always lie on one line.', drag: ['P', 'A', 'B', 'C'], def: [['O', 'xy', 0, 0], ['c', 'rad', 'O', 160], ['A', 'on', 'c', 110], ['B', 'on', 'c', 205], ['C', 'on', 'c', 330], ['P', 'on', 'c', 45], ['X', 'foot', 'P', 'B', 'C'], ['Y', 'foot', 'P', 'C', 'A'], ['Z', 'foot', 'P', 'A', 'B']], hide: ['O'], draw: [{ s: 'circ', c: 'c', col: 'lime' }, { s: 'line', a: 'A', b: 'B', w: 2 }, { s: 'line', a: 'B', b: 'C', w: 2 }, { s: 'line', a: 'C', b: 'A', w: 2 }, seg('P', 'X', { col: 'blue', dash: 1 }), seg('P', 'Y', { col: 'blue', dash: 1 }), seg('P', 'Z', { col: 'blue', dash: 1 }), { s: 'line', a: 'X', b: 'Z', col: 'gold', w: 3.6 }, { s: 'line', a: 'X', b: 'Y', col: 'gold', w: 3.6 }], read: () => 'X, Y and Z lie on one line: the <b>Simson line</b> of P.' },
  };
  L.geoLab = PRE;
  if (!L.lab || !root.Labs) return;
  Labs.add('geo', el => {
    const { board, drag } = L.lab, keys = (el.dataset.arg || '').split(/\s+/).filter(k => PRE[k]); if (!keys.length) keys.push('inscribed'); let q = PRE[keys[0]], set = {};
    const F = Labs.frame(el, q.name, q.help, () => (keys.length > 1 ? `<div class="lab-fns" role="group" aria-label="Figures">${keys.map((k, i) => `<button type="button" class="chip${i ? '' : ' is-on'}" data-pre="${k}">${PRE[k].name}</button>`).join('')}</div>` : '') + '<div class="lab-fns"><button type="button" class="btn small" data-do="reset">Start again</button></div>');
    const Z = () => Math.min(B.w / 480, B.h / 410), B = board(F.canvas, (g, w, h) => geo(g, { ...q, set, cx: w / 2, cy: h / 2, s: Z() }, 1, 99), .74);
    const upd = () => { F.read.innerHTML = q.read(solve(q.def, set)); B.draw(); };
    drag(F.canvas, (x, y, r) => { const P = solve(q.def, set); let b = null, d0 = r; q.drag.forEach(n => { const d = Math.hypot(x - B.w / 2 - P[n][0] * Z(), y - B.h / 2 + P[n][1] * Z()); if (d < d0) { d0 = d; b = n; } }); return b; }, (n, x, y) => {
      const p = [cl((x - B.w / 2) / Z(), -B.w / 2 / Z() + 14, B.w / 2 / Z() - 14), cl((B.h / 2 - y) / Z(), -B.h / 2 / Z() + 14, B.h / 2 / Z() - 14)], d = q.def.find(z => z[0] === n), P = solve(q.def, set);
      if (d[1] === 'xy') set[n] = p; else if (d[1] === 'on') { const k = P[d[2]]; set[n] = Math.atan2(p[1] - k.o[1], p[0] - k.o[0]) / R; } else { const a = P[d[2]], b = P[d[3]], v = sub(b, a); set[n] = cl(dot(sub(p, a), v) / dot(v, v), .04, .96); } upd();
    });
    F.ctl.addEventListener('click', e => { const b = e.target.closest('[data-pre]'); if (b) { q = PRE[b.dataset.pre]; F.ctl.querySelectorAll('[data-pre]').forEach(x => x.classList.toggle('is-on', x === b)); const h = el.querySelector('h3,h4,.lab-title'), H = [...el.querySelectorAll('p')].pop(); if (h) h.textContent = q.name; if (H) H.textContent = q.help; } if (b || e.target.closest('[data-do]')) { set = {}; upd(); } });
    upd(); return () => B.destroy();
  });
})(typeof window !== 'undefined' ? window : globalThis);
