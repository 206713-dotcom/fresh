/* Elements: small still line drawings, worked out here from the mathematics they show. One for each course (its header
   and its card on the home page), one for each unit of every course, and the pictures that go with a result (a ring for a
   score, a scale for a grade). They are inline SVG, drawn once, in the page's own colours (css/el-look.css):
   plain line, .a the blue line, .g faint, .d a dot, .o a small open circle. Nothing here moves. */
(function () {
  'use strict';
  const EL = (window.EL = window.EL || {});
  const PI = Math.PI, r1 = (v) => Math.round(v * 10) / 10;
  const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  /* shapes: k is the class; points are [x, y] */
  const path = (d, k) => `<path${k ? ` class="${k}"` : ''} d="${d}"/>`;
  const pts = (L, close) => 'M' + L.map((p) => r1(p[0]) + ' ' + r1(p[1])).join('L') + (close ? 'Z' : '');
  const poly = (L, k, close) => path(pts(L, close), k);
  const line = (x1, y1, x2, y2, k) => path(`M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`, k);
  const ring = (x, y, r, k) => `<circle${k ? ` class="${k}"` : ''} cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"/>`;
  const dot = (x, y, r = 3) => ring(x, y, r, 'd');
  const rect = (x, y, w, h, k) => `<rect${k ? ` class="${k}"` : ''} x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"/>`;
  const oval = (x, y, a, b, k) => `<ellipse${k ? ` class="${k}"` : ''} cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}"/>`;
  /* y = f(x) from a to b, on axes with the origin at (ox, oy), sx and sy pixels to a unit */
  const graph = (ox, oy, sx, sy) => ({
    at: (x, y) => [ox + x * sx, oy - y * sy],
    f: (f, a, b, k, n = 60) => poly(seq(n + 1, (i) => { const x = a + ((b - a) * i) / n; return [ox + x * sx, oy - f(x) * sy]; }), k)
  });
  const axes = (ox, oy) => line(8, oy, 152, oy, 'g') + line(ox, 8, ox, 102, 'g');
  const arrow = (x1, y1, x2, y2, k, s = 7) => { const t = Math.atan2(y2 - y1, x2 - x1), h = (u) => [x2 - s * Math.cos(t + u), y2 - s * Math.sin(t + u)]; return line(x1, y1, x2, y2, k) + poly([h(0.45), [x2, y2], h(-0.45)], k); };

  /* ---------- units: 160 by 110 ---------- */
  const PRIME = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const U = {
    /* the sieve of Eratosthenes: 1 to 60, the primes filled */
    sieve: () => seq(60, (i) => { const n = i + 1, x = 17 + (i % 10) * 14, y = 20 + Math.floor(i / 10) * 14; return PRIME(n) ? dot(x, y, 4.2) : ring(x, y, 4.2, 'g'); }).join(''),
    /* a quadratic and the line that cuts it */
    quad: () => { const G = graph(74, 74, 17, 9); return axes(74, 74) + G.f((x) => x * x - x - 3, -2.9, 3.9, 'a') + G.f((x) => x * 0.8 + 1.2, -3.4, 4.3) + [[-1.337, 0.13], [3.137, 3.71]].map(([x, y]) => dot(...G.at(x, y))).join(''); },
    /* the gradient of a line, up over across */
    slope: () => seq(9, (i) => line(8 + i * 18, 8, 8 + i * 18, 102, 'g')).join('') + seq(6, (i) => line(8, 10 + i * 18, 152, 10 + i * 18, 'g')).join('') + line(17, 95.5, 143, 14.5, 'a') + poly([[44, 78], [98, 78], [98, 43.4]]) + dot(44, 78) + dot(98, 43.4),
    /* the angle at the centre is twice the angle at the edge */
    circle: () => { const c = [80, 56], r = 45, at = (a) => [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)], A = at(-2.62), B = at(-0.52), C = at(1.9); return ring(80, 56, r) + poly([A, C, B], 'a') + poly([A, c, B]) + [A, B, C].map((p) => dot(...p)).join('') + dot(80, 56, 2.4); },
    /* a cone standing in its cylinder, a third of it */
    solids: () => oval(80, 22, 38, 11) + path('M42 22V86A38 11 0 0 0 118 86V22') + path('M42 86A38 11 0 0 1 118 86', 'g') + path('M42 86L80 22L118 86', 'a') + line(80, 22, 80, 86, 'g') + dot(80, 22, 2.6) + dot(80, 86, 2.6),
    /* the unit circle unrolls into a sine wave */
    wave: () => { const G = graph(66, 55, 14.4, 30), t = 0.9; return ring(34, 55, 26) + line(4, 55, 156, 55, 'g') + G.f((x) => Math.sin(x) * 26 / 30, 0, 2 * PI, 'a') + line(34, 55, 34 + 26 * Math.cos(t), 55 - 26 * Math.sin(t)) + line(34 + 26 * Math.cos(t), 55 - 26 * Math.sin(t), 66 + 14.4 * t, 55 - 26 * Math.sin(t), 'g') + dot(34 + 26 * Math.cos(t), 55 - 26 * Math.sin(t)) + dot(66 + 14.4 * t, 55 - 26 * Math.sin(t)); },
    /* a flag turned about a point, six times */
    turn: () => seq(6, (i) => { const a = (i * PI) / 3 + 0.2, R = (x, y) => [80 + x * Math.cos(a) - y * Math.sin(a), 55 + x * Math.sin(a) + y * Math.cos(a)]; return poly([R(17, -7), R(45, -7), R(45, 10)], i ? (i < 3 ? '' : 'g') : 'a', true); }).join('') + ring(80, 55, 46, 'g') + dot(80, 55),
    /* a tree of two events */
    tree: () => { const A = [[60, 30], [60, 80]], o = [16, 55], B = [[118, 14], [118, 44], [118, 66], [118, 96]]; return line(...o, ...A[0], 'a') + line(...o, ...A[1]) + line(...A[0], ...B[0], 'a') + line(...A[0], ...B[1]) + line(...A[1], ...B[2]) + line(...A[1], ...B[3]) + [o, ...A, ...B].map((p) => dot(...p)).join('') + B.map((p, i) => line(p[0] + 10, p[1], p[0] + 30, p[1], i ? 'g' : 'a')).join(''); },
    /* a histogram and its box plot */
    bars: () => [12, 30, 52, 60, 42, 24, 10].map((h, i) => rect(24 + i * 16, 76 - h, 16, h, i === 3 ? 'a' : '')).join('') + line(12, 76, 148, 76, 'g') + line(26, 94, 52, 94) + rect(52, 87, 36, 14) + line(70, 87, 70, 101, 'a') + line(88, 94, 134, 94) + line(26, 89, 26, 99) + line(134, 89, 134, 99),
    /* a function and its inverse, mirrored in y = x */
    inverse: () => { const G = graph(52, 74, 16, 16); return axes(52, 74) + line(20, 106, 118, 8, 'g') + G.f((x) => Math.pow(1.75, x), -2.6, 2.6, 'a') + G.f((x) => Math.log(x) / Math.log(1.75), 0.24, 5.9); },
    vertex: () => { const G = graph(80, 88, 17, 13); return axes(80, 88) + G.f((x) => 5.4 - 0.75 * (x - 0.8) ** 2, -2, 3.6, 'a') + line(...G.at(0.8, 0), ...G.at(0.8, 5.4), 'g') + dot(...G.at(0.8, 5.4)) + dot(...G.at(-1.883, 0)) + dot(...G.at(3.483, 0)); },
    cubic: () => { const G = graph(80, 58, 24, 11); return axes(80, 58) + G.f((x) => 0.9 * (x + 2) * (x - 0.6) * (x - 2), -2.42, 2.52, 'a') + [-2, 0.6, 2].map((x) => dot(...G.at(x, 0))).join(''); },
    modulus: () => { const G = graph(80, 84, 15, 13); return axes(80, 84) + G.f((x) => Math.abs(1.4 * x + 0.6), -4.4, 3.5, 'a', 158) + G.f((x) => 0.4 * x + 3.1, -4.6, 4.6) + [[2.5, 4.1], [-2.055, 2.278]].map(([x, y]) => dot(...G.at(x, y))).join(''); },
    meet: () => { const G = graph(80, 55, 14, 14), s = [[2.6 * Math.cos(0.43), 2.6 * Math.sin(0.43)], [2.6 * Math.cos(2.87), 2.6 * Math.sin(2.87)]], m = (s[1][1] - s[0][1]) / (s[1][0] - s[0][0]); return axes(80, 55) + ring(80, 55, 2.6 * 14) + G.f((x) => s[0][1] + m * (x - s[0][0]), -4.6, 4.6, 'a', 1) + s.map((p) => dot(...G.at(...p))).join(''); },
    explog: () => { const G = graph(80, 70, 15, 13); return axes(80, 70) + G.f((x) => Math.exp(x * 0.7), -4.6, 2.2, 'a') + G.f((x) => Math.exp(-x * 0.7), -2.2, 4.6) + G.f((x) => 0.5 * Math.exp(x * 0.55), -4.6, 4, 'g') + dot(...G.at(0, 1)); },
    midline: () => axes(38, 88) + line(24, 98, 138, 16, 'a') + line(56, 22, 116, 105.4) + dot(48, 80.7) + dot(114, 33.3) + dot(81, 57) + poly([[86.8, 52.8], [91, 58.7], [85.1, 62.9]]),
    tangent: () => axes(66, 66) + ring(84, 52, 34) + line(84, 52, 84 + 34 * 0.6, 52 - 34 * 0.8) + line(104.4 - 24, 24.8 - 18, 104.4 + 42, 24.8 + 31.5, 'a') + dot(84, 52) + dot(104.4, 24.8),
    sector: () => { const a = 0.85, c = [80, 96], R = 78, at = (t, r) => [c[0] + r * Math.sin(t), c[1] - r * Math.cos(t)], A = at(-a, R), B = at(a, R); return path(`${pts([A, c, B])}`) + path(`M${r1(A[0])} ${r1(A[1])}A${R} ${R} 0 0 1 ${r1(B[0])} ${r1(B[1])}`, 'a') + [18, 33, 48, 63].map((r) => { const p = at(-a, r), q = at(a, r); return path(`M${r1(p[0])} ${r1(p[1])}A${r} ${r} 0 0 1 ${r1(q[0])} ${r1(q[1])}`, 'g'); }).join('') + dot(...c); },
    waves: () => { const G = graph(80, 55, 11, 30); return axes(80, 55) + G.f(Math.sin, -6.4, 6.4, 'a', 90) + G.f(Math.cos, -6.4, 6.4, '', 90) + G.f((x) => 1.25 * Math.sin(x * 2), -6.4, 6.4, 'g', 120); },
    /* ways to the bottom of Pascal's triangle, one of them drawn */
    pascal: () => { const P = (n, k) => [80 + (k - n / 2) * 21, 12 + n * 17], way = [0, 1, 1, 2, 2, 3]; let s = ''; for (let n = 0; n < 5; n++) for (let k = 0; k <= n; k++) s += line(...P(n, k), ...P(n + 1, k), 'g') + line(...P(n, k), ...P(n + 1, k + 1), 'g'); s += poly(way.map((k, n) => P(n, k)), 'a'); for (let n = 0; n < 6; n++) for (let k = 0; k <= n; k++) s += way[n] === k ? dot(...P(n, k), 3.4) : ring(...P(n, k), 2.6); return s; },
    /* a half, a quarter, an eighth: the square fills */
    halves: () => { let x = 32, y = 8, w = 96, h = 94, s = rect(x, y, w, h); for (let i = 0; i < 8; i++) { if (i % 2 === 0) { w /= 2; s += line(x + w, y, x + w, y + h, i < 2 ? 'a' : ''); x += w; } else { h /= 2; s += line(x, y + h, x + w, y + h, i < 4 ? 'a' : ''); y += h; } } return s; },
    vectors: () => { const O = [24, 90], a = [62, -12], b = [34, -58], A = [O[0] + a[0], O[1] + a[1]], B = [O[0] + b[0], O[1] + b[1]], C = [A[0] + b[0], A[1] + b[1]]; return line(...A, ...C, 'g') + line(...B, ...C, 'g') + arrow(...O, ...A) + arrow(...O, ...B) + arrow(...O, ...C, 'a') + dot(...O); },
    /* the area under a curve, in strips, and a tangent */
    strips: () => { const G = graph(20, 92, 15, 10), f = (x) => 2.2 + 2.6 * Math.sin(x * 0.62 - 0.6) + 0.35 * x; return line(8, 92, 152, 92, 'g') + line(20, 8, 20, 102, 'g') + seq(12, (i) => { const x = 1 + i * 0.55, h = f(x) * 10; return rect(20 + x * 15, 92 - h, 0.55 * 15, h, 'g'); }).join('') + G.f(f, 0, 8.6, 'a') + (() => { const x = 1.6, m = 2.6 * 0.62 * Math.cos(x * 0.62 - 0.6) + 0.35; return G.f((u) => f(x) + m * (u - x), -0.4, 3.7, '', 1) + dot(...G.at(x, f(x))); })(); },
    /* chords closing on the tangent */
    chords: () => { const G = graph(26, 92, 22, 8), f = (x) => 0.42 * x * x + 0.8, x0 = 1.6; return line(8, 92, 152, 92, 'g') + line(26, 8, 26, 102, 'g') + [4.6, 3.8, 3].map((x) => { const m = (f(x) - f(x0)) / (x - x0); return G.f((u) => f(x0) + m * (u - x0), 0.6, Math.min(5.4, x0 + (9.6 - f(x0)) / m), 'g', 1) + ring(...G.at(x, f(x)), 2.6); }).join('') + G.f((u) => f(x0) + 0.84 * x0 * (u - x0), 0.3, 5.5, '', 1) + G.f(f, -0.7, 4.75, 'a') + dot(...G.at(x0, f(x0))); },
    /* a box on a slope and the forces on it */
    slopebox: () => { const t = -0.42, R = (x, y) => [80 + x * Math.cos(t) - y * Math.sin(t), 62 + x * Math.sin(t) + y * Math.cos(t)]; return poly([[18, 98], [142, 98], [142, 43]], '', true) + path('M46 98A28 28 0 0 0 43.6 86.7', 'g') + poly([R(-15, -14), R(15, -14), R(15, 10), R(-15, 10)], '', true) + arrow(...R(0, -2), ...R(0, -46), 'a') + arrow(...R(0, -2), R(0, -2)[0], R(0, -2)[1] + 40) + arrow(...R(15, -2), ...R(46, -2)) + dot(...R(0, -2), 2.6); },
    throwing: () => { const G = graph(16, 92, 1, 1), f = (v, a) => (x) => x * Math.tan(a) - (x * x) / (2 * v * Math.cos(a) ** 2); return line(8, 92, 152, 92, 'g') + G.f(f(122, 0.6), 0, 122 * Math.sin(1.2), 'g') + G.f(f(122, 1.25), 0, 122 * Math.sin(2.5) , 'g') + G.f(f(122, PI / 4), 0, 122, '') + G.f(f(150, 0.98), 0, 150 * Math.sin(1.96) * 0.999, 'a') + arrow(16, 92, 36, 62, '') + dot(16, 92); },
    /* the normal curve with its upper tail */
    normal: () => { const G = graph(80, 90, 21, 74), f = (x) => Math.exp(-x * x / 2); return line(8, 90, 152, 90, 'g') + seq(9, (i) => { const x = 1.1 + i * 0.22; return line(...G.at(x, 0), ...G.at(x, f(x))); }).join('') + line(80, 90, 80, 16, 'g') + G.f(f, -3.4, 3.4, 'a') + line(...G.at(1.1, 0), ...G.at(1.1, f(1.1)), 'a'); },
    /* the Argand diagram: a number, its conjugate, and their sum */
    argand: () => { const O = [66, 55], z = [44, -32]; return axes(66, 55) + ring(66, 55, Math.hypot(...z) * 0.86, 'g') + arrow(...O, O[0] + z[0], O[1] + z[1], 'a') + arrow(...O, O[0] + z[0], O[1] - z[1]) + line(O[0] + z[0], O[1] + z[1], O[0] + 2 * z[0], O[1], 'g') + line(O[0] + z[0], O[1] - z[1], O[0] + 2 * z[0], O[1], 'g') + path('M86 55A20 20 0 0 0 82.2 43.2') + dot(O[0] + 2 * z[0] - 0, O[1]); },
    rose: () => poly(seq(241, (i) => { const t = (i * 2 * PI) / 240, r = 47 * Math.cos(2 * t); return [80 + r * Math.cos(t) * 1.02, 55 - r * Math.sin(t)]; }), 'a') + [16, 32, 47].map((r) => ring(80, 55, r, 'g')).join('') + seq(4, (i) => { const t = (i * PI) / 4; return line(80 - 50 * Math.cos(t), 55 - 50 * Math.sin(t), 80 + 50 * Math.cos(t), 55 + 50 * Math.sin(t), 'g'); }).join('') + dot(80, 55),
    conics: () => { const h = (s) => poly(seq(31, (i) => { const t = -1.35 + (2.7 * i) / 30; return [80 + s * 34 * Math.cosh(t), 55 - 24 * Math.sinh(t)]; }), 'a'); return axes(80, 55) + line(12, 103, 148, 7, 'g') + line(12, 7, 148, 103, 'g') + h(1) + h(-1) + oval(80, 55, 34, 24) + dot(80 + 41.6, 55) + dot(80 - 41.6, 55); },
    spiral: () => seq(14, (i) => { const r = 5 + i * 3.3, a = i * 0.42; return poly(seq(5, (k) => [80 + r * Math.cos(a + (k * 2 * PI) / 4), 55 - r * Math.sin(a + (k * 2 * PI) / 4)]), i === 13 || i === 9 ? 'a' : i % 2 ? '' : 'g', true); }).join(''),
    counts: () => { const p = [0.05, 0.149, 0.224, 0.224, 0.168, 0.101, 0.05, 0.022, 0.008]; return line(8, 92, 152, 92, 'g') + p.map((v, i) => line(22 + i * 15, 92, 22 + i * 15, 92 - v * 340, i === 2 || i === 3 ? 'a' : '') + dot(22 + i * 15, 92 - v * 340, 2.8)).join('') + poly(p.map((v, i) => [22 + i * 15, 92 - v * 340]), 'g'); },
    density: () => { const G = graph(18, 92, 22, 58), f = (x) => 1.5 * x * x * Math.exp(-0.95 * x), g = (x) => 0.75 * x * x * Math.exp(-0.7 * x); return line(8, 92, 152, 92, 'g') + line(18, 8, 18, 102, 'g') + seq(10, (i) => line(...G.at(1.2 + i * 0.2, 0), ...G.at(1.2 + i * 0.2, f(1.2 + i * 0.2)), 'g')).join('') + G.f(f, 0, 6, 'a') + G.f(g, 0, 6); },
    collide: () => line(8, 78, 152, 78, 'g') + ring(52, 60, 18) + ring(92, 60, 18, 'a') + ring(34, 60, 18, 'g') + ring(124, 60, 18, 'g') + arrow(34, 28, 62, 28) + arrow(92, 28, 136, 28, 'a') + dot(72, 60, 2.6) + line(72, 38, 72, 78, 'g'),
    orbit: () => oval(80, 74, 56, 18, 'a') + line(80, 8, 80, 74, 'g') + line(80, 8, 126, 63.8) + arrow(126, 63.8, 100, 70) + arrow(126, 63.8, 126, 98) + ring(126, 63.8, 5) + dot(80, 8) + dot(80, 74, 2.4) + dot(126, 63.8, 2.6),
    /* a network with its minimum spanning tree */
    network: () => { const V = [[18, 58], [48, 18], [52, 90], [84, 52], [112, 16], [120, 88], [146, 50]], E = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [3, 4], [3, 5], [2, 5], [4, 6], [5, 6], [3, 6]], T = ['0,1', '1,3', '2,3', '3,4', '3,5', '4,6']; return E.map((e) => line(...V[e[0]], ...V[e[1]], T.includes(e.join()) ? 'a' : 'g')).join('') + V.map((p) => ring(...p, 5, 'n')).join(''); },
    flow: () => { const V = [[14, 55], [54, 20], [54, 90], [106, 20], [106, 90], [146, 55]], s = (a, b, k) => { const [p, q] = [V[a], V[b]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return arrow(p[0] + u[0] * 6, p[1] + u[1] * 6, q[0] - u[0] * 6, q[1] - u[1] * 6, k, 6); }; return s(0, 1, 'a') + s(0, 2) + s(1, 3, 'a') + s(2, 4) + s(1, 4, 'g') + s(2, 3, 'g') + s(3, 5, 'a') + s(4, 5) + V.map((p) => ring(...p, 5, 'n')).join('') + path('M70 4C96 34 66 74 92 106', 'g'); }
  };
  /* which drawing belongs to which unit */
  const IG = { num: 'sieve', alg: 'quad', coord: 'slope', geo: 'circle', mens: 'solids', trig: 'wave', vec: 'turn', prob: 'tree', stat: 'bars' };
  const UNIT = {
    ig: IG, ic: IG,
    am: { fn: 'inverse', qf: 'vertex', poly: 'cubic', eq: 'modulus', sim: 'meet', log: 'explog', line: 'midline', circ: 'tangent', rad: 'sector', trig: 'waves', pc: 'pascal', ser: 'halves', vec: 'vectors', calc: 'strips' },
    ma: { p1: 'chords', s1: 'bars', m1: 'slopebox', p2: 'strips', s2: 'normal', m2: 'throwing' },
    fm: { cp1: 'argand', cp2: 'rose', fp1: 'conics', fp2: 'spiral', fs1: 'counts', fs2: 'density', fm1: 'collide', fm2: 'orbit', d1: 'network', d2: 'flow' }
  };
  const PAPER = { 'ig-p2': 'circle', 'ig-p4': 'wave', 'ic-p1': 'sieve', 'ic-p3': 'solids', 'am-p1': 'cubic', 'am-p2': 'strips', 'al-p1': 'chords', 'al-p3': 'explog', 'al-p4': 'slopebox', 'al-p5': 'tree', 'al-p6': 'normal', 'fm-p1': 'conics', 'fm-p2': 'rose', 'fm-p3': 'orbit', 'fm-p4': 'density' };
  const svg = (w, h, s, k) => `<svg class="dw${k ? ' ' + k : ''}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${s}</svg>`;
  const made = {}, small = (n) => made[n] || (made[n] = svg(160, 110, U[n]()));

  /* ---------- courses: 600 by 400 ---------- */
  const C = {
    /* Euclid's first proposition, an equilateral triangle from two circles, carried on round the centre */
    ig() {
      const c = [300, 200], r = 92, at = (i) => [c[0] + r * Math.cos((i * PI) / 3), c[1] - r * Math.sin((i * PI) / 3)], H = seq(6, at);
      return ring(...c, 2 * r, 'g') + H.map((p, i) => ring(...p, r, i === 0 ? '' : 'g')).join('') + ring(...c, r) + poly(H, '', true) + H.slice(2).map((p) => line(...c, ...p, 'g')).join('')
        + poly([c, H[0], H[1]], 'a', true) + H.map((p) => dot(...p, 4)).join('') + dot(...c, 4.5);
    },
    /* Pythagoras on a 3, 4, 5 triangle, square by square: 9 and 16 make 25 */
    ic() {
      const u = 33, o = [250, 248], P = (x, y) => [o[0] + x * u, o[1] - y * u];
      const grid = (a, e, f, n) => seq(n - 1, (i) => { const k = i + 1; return poly([P(a[0] + e[0] * k, a[1] + e[1] * k), P(a[0] + e[0] * k + f[0] * n, a[1] + e[1] * k + f[1] * n)], 'g') + poly([P(a[0] + f[0] * k, a[1] + f[1] * k), P(a[0] + f[0] * k + e[0] * n, a[1] + f[1] * k + e[1] * n)], 'g'); }).join('');
      const sq = (a, e, f, n) => grid(a, e, f, n) + poly([P(...a), P(a[0] + e[0] * n, a[1] + e[1] * n), P(a[0] + (e[0] + f[0]) * n, a[1] + (e[1] + f[1]) * n), P(a[0] + f[0] * n, a[1] + f[1] * n)], '', true);
      return sq([0, 0], [0, 1], [-1, 0], 3) + sq([0, 0], [1, 0], [0, -1], 4) + sq([0, 3], [0.8, -0.6], [0.6, 0.8], 5) + poly([P(0, 0), P(4, 0), P(0, 3)], 'a', true) + poly([P(0.4, 0), P(0.4, 0.4), P(0, 0.4)]) + [P(0, 0), P(4, 0), P(0, 3)].map((p) => dot(...p, 4.5)).join('');
    },
    /* a parabola made of nothing but its tangents */
    am() {
      const G = graph(300, 330, 62, 31), T = [];
      for (let i = -12; i <= 12; i++) { const a = i * 0.27, f = (x) => 2 * a * x - a * a, x0 = -4.4, x1 = 4.4, lo = -1.9, hi = 9.9; const cut = (x) => { if (!a) return x; const y = Math.min(hi, Math.max(lo, f(x))); return (y + a * a) / (2 * a); }; T.push(poly([G.at(cut(x0), f(cut(x0))), G.at(cut(x1), f(cut(x1)))], i % 4 ? 'g' : '')); }
      return T.join('') + G.f((x) => x * x, -3.14, 3.14, 'a') + [-2.16, -1.08, 0, 1.08, 2.16].map((x) => dot(...G.at(x, x * x), 4)).join('');
    },
    /* the two halves of calculus on one curve: the area in strips, and the tangent */
    ma() {
      const G = graph(70, 340, 48, 34), f = (x) => 2.1 + 2.9 * Math.sin(0.62 * x - 0.7) + 0.42 * x, m = (x) => 2.9 * 0.62 * Math.cos(0.62 * x - 0.7) + 0.42, n = 26, a = 4.1, b = 9.3, w = (b - a) / n, x0 = 2;
      return line(40, 340, 570, 340, 'g') + line(70, 30, 70, 370, 'g') + seq(n, (i) => rect(70 + (a + i * w) * 48, 340 - f(a + (i + 0.5) * w) * 34, w * 48, f(a + (i + 0.5) * w) * 34, i % 5 ? 'g' : '')).join('')
        + G.f((x) => f(x0) + m(x0) * (x - x0), 0.35, 4.3, '', 1) + G.f(f, -0.4, 10.2, 'a', 110) + dot(...G.at(x0, f(x0)), 4.5) + dot(...G.at(a, f(a)), 4) + dot(...G.at(b, f(b)), 4);
    },
    /* the fifteen fifteenth roots of 1, every pair joined; the star that takes seven steps at a time is blue */
    fm() {
      const N = 15, V = seq(N, (i) => [300 + 178 * Math.cos((2 * PI * i) / N), 200 - 178 * Math.sin((2 * PI * i) / N)]); let s = line(90, 200, 510, 200, 'g') + line(300, 6, 300, 394, 'g') + ring(300, 200, 178);
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = Math.min(j - i, N - j + i); if (d > 1 && d !== 7) s += line(...V[i], ...V[j], 'g'); }
      return s + poly(seq(N, (i) => V[(i * 7) % N]), 'a', true) + V.map((p) => dot(...p, 4)).join('');
    }
  };
  const big = {};

  EL.draw = {
    course: (b) => big[b] || (big[b] = svg(600, 400, (C[b] || C.ig)(), 'dw-big')),
    unit: (b, ch) => small((UNIT[b] || {})[ch] || 'quad'),
    paper: (id) => small(PAPER[id] || 'quad'),
    names: () => Object.keys(U), small,
    /* a score as a ring: how much of it is done */
    ring: (part, text, sub) => { const R = 86, L = 2 * PI * R, p = Math.max(0, Math.min(1, part || 0)); return `<svg class="rgx" viewBox="0 0 200 200" aria-hidden="true"><circle class="rgx-b" cx="100" cy="100" r="${R}"/>${p > 0 ? `<circle class="rgx-f" cx="100" cy="100" r="${R}" stroke-dasharray="${r1(L * p)} ${r1(L)}" transform="rotate(-90 100 100)"/>` : ''}${seq(20, (i) => { const t = (i * PI) / 10; return line(100 + 72 * Math.cos(t), 100 + 72 * Math.sin(t), 100 + (i % 5 ? 69 : 66) * Math.cos(t), 100 + (i % 5 ? 69 : 66) * Math.sin(t), 'rgx-t'); }).join('')}<text class="rgx-n" x="100" y="${sub ? 104 : 116}">${text}</text>${sub ? `<text class="rgx-s" x="100" y="130">${sub}</text>` : ''}</svg>`; },
    /* a grade on its scale, U to A*, with the range it most likely lies in */
    scale(g, lo, hi) {
      const S = ['U', 'E', 'D', 'C', 'B', 'A', 'A*'], at = (x) => Math.max(0, S.indexOf(x)), a = Math.min(at(lo), at(hi)), b = Math.max(at(lo), at(hi));
      return `<ol class="gsc" aria-hidden="true">${S.map((x, i) => `<li class="${i >= a && i <= b ? 'in' : ''}${i === at(g) ? ' on' : ''}"><b>${x === 'U' ? '&lt;E' : x}</b></li>`).join('')}</ol>`;
    }
  };
})();
