// Calculus 3, topic 3 — Partial derivatives. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the surface and its contours lime, x and the straight way blue, the gradient gold, y and the constraint rose, answers violet.
(function () {
  const PI = Math.PI, LINE = 0.01, S5 = Math.sqrt(5), r1 = x => +x.toFixed(1), rng = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  const loop = (w, L) => `(${w}*t-${L}*floor(${w}*t/${L}))`;                        // a clock that starts again at L
  const late = T => `/(1+exp(5*(${T}-t)))`;                                         // on the same clock, but nothing before T seconds
  const still = L => L.map(x => { const y = Object.assign({}, x); delete y.at; return y; });
  // a camera: ph turns it, ps tips it down. p for numbers, X and Y for expressions in t, near for what stands in front
  const cam = (cx, cy, s, ph, ps) => {
    const a = -s * Math.sin(ph), b = s * Math.cos(ph), c = s * Math.cos(ph) * Math.sin(ps), d = s * Math.sin(ph) * Math.sin(ps), e = s * Math.cos(ps), f = x => x.toFixed(3);
    return { p: (x, y, z) => [r1(cx + a * x + b * y), r1(cy + c * x + d * y - e * z)], near: (x, y, z) => (x * Math.cos(ph) + y * Math.sin(ph)) * Math.cos(ps) + z * Math.sin(ps), front: (x, y) => x * Math.cos(ph) + y * Math.sin(ph) > 0,
      X: (x, y) => `${f(cx)}+(${f(a)})*(${x})+(${f(b)})*(${y})`, Y: (x, y, z) => `${f(cy)}+(${f(c)})*(${x})+(${f(d)})*(${y})-(${f(e)})*(${z})` };
  };
  // a surface as lit tiles, far ones first. f(u, v) for u, v from 0 to 1 gives [x, y, z]
  const surf = (C, f, nu, nv, lo, hi, at, al) => {
    const Q = [];
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const P = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => f(a / nu, b / nv)), A = [0, 1, 2].map(k => P[2][k] - P[0][k]), B = [0, 1, 2].map(k => P[3][k] - P[1][k]);
      let N = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]]; const L = Math.hypot(...N) || 1; N = N.map(x => x / L * (N[2] < 0 ? -1 : 1));
      const q = P.map(w => C.p(...w)), m = [0, 1, 2].map(k => (P[0][k] + P[1][k] + P[2][k] + P[3][k]) / 4), lx = q[0][0] - q[2][0] || 1, sun = Math.max(0, Math.min(1, 0.5 * N[2] + 0.5 * (-0.62 * (N[0] * C.sx + N[1] * C.sy) + 0.3) + 0.12));
      Q.push({ n: C.near(...m), d: 'M' + q.map(w => w.join(' ')).join('L') + 'Z', c: `rgba(${lo.map((c, k) => Math.round(c + (hi[k] - c) * sun)).join(',')},${al || 0.96})` });
    }
    Q.sort((a, b) => a.n - b.n); return { t: 'art', x: 0, y: 0, at, paths: Q.map(q => ({ d: q.d, fill: q.c, col: 'rgba(214,240,190,.13)', w: 0.9 })) };
  };
  const mk = (cx, cy, s, ph, ps) => Object.assign(cam(cx, cy, s, ph, ps), { sx: -Math.sin(ph), sy: Math.cos(ph) });   // sx, sy: which way is right
  const LO = [14, 44, 38], HI = [132, 178, 112];
  // a curve on a surface: what is behind is faint
  const space = (C, f, n, col, at, w, x) => { const out = []; let cur = null, was = null; rng(n, f).forEach(q => { const fr = C.front(q[0], q[1]), P = C.p(...q); if (cur && fr !== was) { cur.push(P); out.push([cur, was]); cur = null; } if (!cur) cur = []; cur.push(P); was = fr; }); out.push([cur, was]); return out.map(([pts, fr]) => Object.assign({ t: 'path', pts, col, w: fr ? w || 3 : 1.6, dash: fr ? undefined : [3, 6], at, dur: 0.8 }, x)); };
  const poly = (pts, col, at, w, x) => Object.assign({ t: 'path', pts, col, w: w || 3, at }, x);
  const dot = (p, col, at, r, x) => Object.assign({ t: 'circle', x: p[0], y: p[1], r: r || 8, fill: col, col, at }, x);
  const seg = (p, q, col, at, w, x) => Object.assign({ t: 'line', x1: p[0], y1: p[1], x2: q[0], y2: q[1], col, w: w || 2, at }, x);
  const arr = (p, q, col, at, w, x) => Object.assign({ t: 'arrow', x1: p[0], y1: p[1], x2: q[0], y2: q[1], col, w: w || 4, at }, x);
  const txt = (x, y, s, col, px, at, al, z) => Object.assign({ t: 'text', x, y, s, col, px, at, al }, z);

  // THE HILL h = 500 - 0.001x^2 - 0.004y^2, in hundreds of metres, true to scale; contours are ellipses x = 2R cos, y = R sin with h = 500 - 40R^2 (R in hundreds)
  const hR = h => Math.sqrt((500 - h) / 40), hz = h => (h - 340) / 100, onHill = (x, y) => [x, y, hz(500 - 10 * x * x - 40 * y * y)];
  const hill = (C, at) => surf(C, (u, v) => { const R = 2 * u, a = 2 * PI * v; return [2 * R * Math.cos(a), R * Math.sin(a), hz(500 - 40 * R * R)]; }, 9, 32, LO, HI, at);
  const shore = (C, h, col, at, w) => space(C, u => { const a = 2 * PI * u - PI, R = hR(h); return [2 * R * Math.cos(a), R * Math.sin(a), hz(h)]; }, 72, col, at, w || 1.8);
  // its map: centre, pixels for 100 m
  const map = (cx, cy, k) => ({ p: (x, y) => [r1(cx + k * x), r1(cy - k * y)], ell: (h, col, at, w) => poly(rng(64, u => [r1(cx + 2 * k * hR(h) * Math.cos(2 * PI * u)), r1(cy - k * hR(h) * Math.sin(2 * PI * u))]), col, at, w || 2) });
  const C0 = mk(335, 390, 77, -1.3, 0.5), C1 = mk(250, 392, 56, -1.3, 0.5), M1 = map(725, 290, 50);
  const way = rng(50, u => { const x = -2 * (1 - u); return onHill(x, -Math.pow(x / 2, 4)); });
  // the water level, 420 give or take 60, as a ring of short lines on the hill and on the map
  const WR = '(sqrt((80-55*sin(0.55*t))/40))', WZ = '(0.8+0.55*sin(0.55*t))';
  const ringOn = at => rng(35, u => Math.round(u * 35)).flatMap(i => { const a = 2 * PI * i / 36, b = 2 * PI * (i + 1) / 36, P = q => [`${(2 * Math.cos(q)).toFixed(4)}*${WR}`, `${Math.sin(q).toFixed(4)}*${WR}`], A = P(a), B = P(b), fr = C1.front(Math.cos(a) * 2, Math.sin(a));
    return [{ t: 'line', x1: C1.X(...A), y1: C1.Y(...A, WZ), x2: C1.X(...B), y2: C1.Y(...B, WZ), col: 'blue', w: fr ? 5 : 1.6, at, dur: 0.1 }, { t: 'line', x1: `725+50*${A[0]}`, y1: `290-50*${A[1]}`, x2: `725+50*${B[0]}`, y2: `290-50*${B[1]}`, col: 'blue', w: 4, at, dur: 0.1 }]; });
  // the trap: x^2 y / (x^4 + y^2), 300 px to the unit from (90, 470)
  const TX = `(1-0.97*${loop(0.2, 1)})`, tp = (x, y) => [r1(90 + 340 * x), r1(470 - 340 * y)];
  // the small hill z = 9 - x^2 - 2y^2, heights drawn at 0.36
  const C2 = mk(290, 378, 74, 0.72, 0.5), K2 = 0.36, on2 = (x, y) => [x, y, K2 * (9 - x * x - 2 * y * y)], small = (C, at, al) => surf(C, (u, v) => { const R = 3 * u, a = 2 * PI * v; return [R * Math.cos(a), R * Math.sin(a) / Math.SQRT2, K2 * (9 - R * R)]; }, 9, 30, LO, HI, at, al);
  const SY = '(1-2.3*exp(-0.65*t))', sheet = at => { const q = x => [`${x.toFixed(2)}*sqrt(9-2*${SY}^2)`, SY], z = x => `${K2}*(9-2*${SY}^2)*(1-${(x * x).toFixed(4)})`, out = []; for (let i = -9; i < 9; i++) { const a = i / 9, b = (i + 1) / 9; out.push({ t: 'line', x1: C2.X(...q(a)), y1: C2.Y(...q(a), z(a)), x2: C2.X(...q(b)), y2: C2.Y(...q(b), z(b)), col: 'blue', w: 4.5, at, dur: 0.1 }); } out.push({ t: 'line', x1: C2.X(...q(-1)), y1: C2.Y(...q(-1), '0'), x2: C2.X(...q(1)), y2: C2.Y(...q(1), '0'), col: 'blue', w: 2.5, at, dur: 0.1 }); return out; };
  // zooming in on (1, 1): with the zoom e, the contour f = 6 - e c is 2u + 4v + e(u^2 + 2v^2) = c
  const C3 = mk(235, 420, 64, 0.72, 0.5), ZE = '(0.01+0.29*exp(-0.16*t))', Z = [735, 228, 96];
  const zoom = at => [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6].flatMap(c => { const u0 = c > 3 ? 0 : -1.2, u1 = c < -3 ? 0 : c < -2 ? 0.6 : 1.2, du = (u1 - u0) / 10; const v = u => { const k = `(${c}-${(2 * u).toFixed(3)}-${(u * u).toFixed(4)}*${ZE})`; return `2*${k}/(4+sqrt(16+8*${ZE}*${k}))`; }; return rng(9, q => Math.round(q * 9)).map(i => { const a = u0 + du * i, b = a + du; return { t: 'line', x1: r1(Z[0] + Z[2] * a), y1: `${Z[1]}-${Z[2]}*(${v(a)})`, x2: r1(Z[0] + Z[2] * b), y2: `${Z[1]}-${Z[2]}*(${v(b)})`, col: 'lime', w: c ? 2.4 : 4, at, dur: 0.1 }; }); });
  // the bug: x = 1 + s, y = 1 + 2s, 88 px to the unit from (215, 350)
  const BS = `(-1.05+${loop(0.16, 1.55)})`, BP = (x, y) => [r1(215 + 88 * x), r1(360 - 88 * y)];
  // turning on the spot
  const PSI = '(0.5+0.56*t)', PHI = `(${PSI}-6.2832*floor(${PSI}/6.2832))`, P0 = [r1(235 + 130 * Math.cos(0.5)), r1(310 - 130 * Math.sin(0.5))], G0 = [235, 310];
  // the steepest way: x falls like e^-t/4, y like e^-t
  const M5 = map(330, 300, 73), GT = loop(1, 13), gx = `(-2*exp(-0.25*${GT}))`, gy = `(-exp(-${GT}))`;
  // three places where it is flat, one unit = 76 px
  const flat = (cx, s1, s2, lo, hi, at) => { const C = mk(cx, s1 + s2 > 0 ? 375 : s1 + s2 < 0 ? 270 : 312, 76, 0.62, 0.5); return { C, s: surf(C, (u, v) => { const R = 1.55 * u, a = 2 * PI * v, x = R * Math.cos(a), y = R * Math.sin(a); return [x, y, 0.5 * (s1 * x * x + s2 * y * y)]; }, 7, 26, lo, hi, at) }; };
  const F1 = flat(165, 1, 1, [16, 42, 66], [120, 176, 214], 1), F2 = flat(480, -1, -1, [60, 48, 20], [226, 190, 104], 0), F3 = flat(795, 1, -1, [58, 26, 48], [222, 138, 160], 2);
  const roll = (F, x, y, z, at) => ({ t: 'mover', x: F.C.X(x, y), y: F.C.Y(x, y, z), r: 8, col: 'ink', at });
  // the fence x^2 + 4y^2 = 8 and the contours of xy, 92 px to the unit from (300, 305)
  const fp = (x, y) => [r1(300 + 92 * x), r1(305 - 92 * y)], TH = loop(0.4, 6.2832), lx = `(2.8284*cos${TH})`, ly = `(1.4142*sin${TH})`, LXX = `300+92*${lx}`, LYY = `305-92*${ly}`;
  const hyp = (c, k, col, at, w, x) => { const a = Math.abs(c) / 1.95, b = 3.05; return poly(rng(40, u => { const q = a * Math.pow(b / a, u); return fp(k * q, k * c / q); }), col, at, w, x); };
  // contours of any f, by squares
  const iso = (f, c, x0, x1, y0, y1, n, P) => { let d = ''; const hx = (x1 - x0) / n, hy = (y1 - y0) / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => { const x = x0 + a * hx, y = y0 + b * hy; return [x, y, f(x, y) - c]; }), e = []; q.forEach((A, k) => { const B = q[(k + 1) % 4]; if ((A[2] < 0) !== (B[2] < 0)) { const s = A[2] / (A[2] - B[2]); e.push(P(A[0] + s * (B[0] - A[0]), A[1] + s * (B[1] - A[1]))); } }); for (let k = 0; k + 1 < e.length; k += 2) d += `M${e[k].join(' ')}L${e[k + 1].join(' ')}`; } return d; };
  const fol = (x, y) => x * x * x + y * y * y - 3 * x * y, FP = (x, y) => [r1(645 + 90 * x), r1(455 - 90 * y)];
  // part of the hill's map for the worked example: 130 px for 100 m, the top at (880, 215)
  const M6 = map(880, 205, 130), arc = h => { const out = []; let cur = []; rng(120, u => { const a = PI / 2 + PI * u, R = hR(h); return M6.p(2 * R * Math.cos(a), R * Math.sin(a)); }).forEach(q => { if (q[0] > 590 && q[1] > 128 && q[1] < 424) cur.push(q); else { if (cur.length > 2) out.push(cur); cur = []; } }); if (cur.length > 2) out.push(cur); return out.map(pts => poly(pts, h === 420 ? 'ink' : 'lime', 0, h === 420 ? 3 : 1.8)); };
  const C8 = mk(735, 400, 62, 0.6, 0.35), bx = [[0, 0], [Math.SQRT2, 0], [Math.SQRT2, Math.SQRT2], [0, Math.SQRT2]], BZ = 2 * Math.SQRT2, side = (i, j) => [C8.p(...bx[i], 0), C8.p(...bx[j], 0), C8.p(...bx[j], BZ), C8.p(...bx[i], BZ)];

  BVL.add('calc3-t3', {
    title: 'Partial derivatives',
    intro: 'A hill has a slope in every direction at once. Change one thing at a time, add the changes up, and you can find the steepest way, the top, and the best you can do when you are not free to roam.',
    chapters: [
      { t: 'Lost on a hill', sub: 'Which way is steepest?', s: [
        { k: 'draw', h: 'The steepest way is not towards the top',
          n: "You're on this hill, in fog, at the white dot. You can see one pace, and you want the steepest way up. Most people say it's straight towards the top, the blue arrow. It isn't. On this hill the steepest way is the gold one, and it misses the summit by thirty seven degrees. Yet keep following gold, and you still get there. By the end you'll work out that arrow in two lines.",
          items: [
            hill(C0, 0), ...[460, 420, 380].flatMap(h => shore(C0, h, 'rgba(228,238,178,.55)', 0.4, 1.6)),
            dot(C0.p(0, 0, 1.6), 'rose', 0.6, 6), txt(C0.p(0, 0, 1.6)[0] + 50, C0.p(0, 0, 1.6)[1] - 40, 'summit, 500 m', 'rose', 20, 0.6),
            arr(C0.p(...onHill(-2, -1)), C0.p(-2 + 1.5 * 2 / S5, -1 + 1.5 / S5, 0.8 + 1.5 * 0.716), 'blue', 2, 5), arr(C0.p(...onHill(-2, -1)), C0.p(-2 + 1.5 / S5, -1 + 1.5 * 2 / S5, 0.8 + 1.5 * 0.894), 'gold', 4, 5),
            poly(way.map(q => C0.p(...q)), 'gold', 5, 3.4, { dur: 5, dash: [9, 6] }), dot(C0.p(...onHill(-2, -1)), 'ink', 0, 9),
            txt(550, 150, '$h = 500-0.001x^2-0.004y^2$', 'ink', 20, 1), txt(660, 245, 'towards the top', 'blue', 22, 2), txt(660, 295, 'the steepest way', 'gold', 22, 4), txt(660, 345, '$37^\\circ$ apart', 'ink', 22, 4.5) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Turn a surface into a map, and see where it is steep', 'Differentiate one variable at a time', 'Replace a surface by a flat ramp, and add up small changes', 'Find the steepest way, and the peaks, pits and passes', 'Find the best point when you have to stay on a track'],
          n: 'One idea runs through all of it. Change one thing at a time, then add the changes up. The rest is what that buys you.' },
      ] },

      { t: 'A map of a surface', sub: 'Contours, and one trap', s: [
        { k: 'draw', h: 'Flood it, then look straight down',
          n: "The height depends on how far east you are and how far north. So h is a function of x and y, and its graph is a surface. Map makers do something cleverer. Flood the hill. All along the shore, the height is the same. Look straight down, and that shoreline is a contour. Here every one is an ellipse. Where the lines crowd together, a few paces climb a lot, so it's steep. Near the top they spread out.",
          items: [
            hill(C1, 0), ...ringOn(3), dot(C1.p(0, 0, 1.6), 'rose', 1, 5), txt(250, 130, 'the surface', 'dim', 19, 1, 'c'),
            ...[480, 460, 440, 420, 400, 380, 360].map(h => M1.ell(h, 'lime', 5, 1.8)), dot(M1.p(0, 0), 'rose', 5, 5), txt(725, 130, 'the map', 'dim', 19, 5, 'c'),
            arr([560, 430], [620, 430], 'dim', 5, 2), txt(630, 430, 'east, $x$', 'dim', 18, 5), arr([560, 430], [560, 375], 'dim', 5, 2), txt(545, 358, '$y$', 'dim', 19, 5),
            txt(725, 480, 'crowded: steep', 'ink', 21, 7, 'c'), arr([725, 462], [725, 388], 'ink', 7, 2), txt(725, 310, '$480$', 'dim', 17, 6.4, 'c'), txt(250, 490, '$x^2+4y^2 = $ a constant', 'lime', 21, 6, 'c') ] },
        { k: 'q', q: 'The contours for heights $1, 2, 3, 4$ are circles of radius $1, 2, 3, 4$. Which surface is it?',
          qn: 'A map has circles for heights one, two, three and four, and their radii are one, two, three and four as well. Which surface is it?',
          o: ['the bowl $z = x^2+y^2$', 'the cone $z = \\sqrt{x^2+y^2}$', 'the plane $z = x+y$', 'the dome $z = \\sqrt{25-x^2-y^2}$'], c: 1, a: 'The cone $z = \\sqrt{x^2+y^2}$',
          w: ['The height equals the distance from the middle: evenly spaced, so one steady slope', 'The bowl\'s circles have radius $1, 1.41, 1.73, 2$: they crowd as it steepens', 'A plane has straight contours. The dome\'s circles shrink as you go up'],
          an: "The cone. Height equals distance from the middle, so the slope is steady and the circles evenly spaced. A bowl gives circles too, but they crowd together as it steepens." },
        { k: 'draw', h: 'Every straight road says nought',
          n: "A trap, before we go on. What does this formula do as you walk in to the origin? At the origin it's nought over nought. So walk in along a straight line. The value climbs, then drops to nought. Try a flatter line. It drops too, only later. Every straight line ends at nought. Case closed? Now come in along the parabola, y equals x squared. It's a half, the whole way. Two roads, two answers: there's no limit. Paths can prove a limit wrong. They can never prove it right.",
          items: [
            txt(245, 155, '$f = \\dfrac{x^2y}{x^4+y^2}$', 'ink', 24, 1, 'c'),
            arr([70, 470], [470, 470], 'dim', 1, 1.8), txt(480, 470, '$x$', 'dim', 19, 1), arr([90, 490], [90, 100], 'dim', 1, 1.8), txt(72, 110, '$y$', 'dim', 19, 1, 'c'),
            seg(tp(1, 0.75), tp(0, 0), 'blue', 3, 3), seg(tp(1, 0.3), tp(0, 0), 'violet', 5, 3), poly(rng(40, u => tp(1 - u, (1 - u) ** 2)), 'rose', 9, 4),
            { t: 'graph', x: 590, y: 170, w: 320, h: 250, xr: [0, 1], yr: [0, 0.6], yt: [0.5], fns: [{ f: '0.75*x/(x^2+0.5625)', col: 'blue', w: 3 }], at: 3 }, txt(905, 442, '$x$', 'dim', 19, 3), txt(605, 158, 'value of $f$', 'dim', 19, 3),
            { t: 'graph', x: 590, y: 170, w: 320, h: 250, xr: [0, 1], yr: [0, 0.6], axes: false, fns: [{ f: '0.3*x/(x^2+0.09)', col: 'violet', w: 3 }], at: 5 }, { t: 'graph', x: 590, y: 170, w: 320, h: 250, xr: [0, 1], yr: [0, 0.6], axes: false, fns: [{ f: '0.5', col: 'rose', w: 4 }], at: 10 },
            { t: 'mover', x: `90+340*${TX}`, y: `470-340*0.75*${TX}`, r: 8, col: 'blue', at: 3 }, { t: 'mover', x: `590+320*${TX}`, y: `420-250/0.6*(0.75*${TX}/(${TX}^2+0.5625))`, r: 8, col: 'blue', at: 3 },
            { t: 'mover', x: `90+340*${TX}`, y: `470-340*0.3*${TX}`, r: 8, col: 'violet', at: 5 }, { t: 'mover', x: `590+320*${TX}`, y: `420-250/0.6*(0.3*${TX}/(${TX}^2+0.09))`, r: 8, col: 'violet', at: 5 },
            { t: 'mover', x: `90+340*${TX}`, y: `470-340*${TX}^2`, r: 8, col: 'rose', at: 9 }, { t: 'mover', x: `590+320*${TX}`, y: '420-250/0.6*0.5', r: 8, col: 'rose', at: 9 },
            txt(440, 165, '$y = x^2$', 'rose', 20, 9, 'l'), txt(750, 480, 'no limit at $(0,0)$', 'rose', 22, 11, 'c') ] },
      ] },

      { t: 'One at a time', sub: 'Partial derivatives', s: [
        { k: 'draw', h: 'Cut it, and it is ordinary calculus',
          n: "Here's a smaller hill: nine, minus x squared, minus two y squared. How steep is it at one, one? Which way, though? Freeze one variable. Slide an upright sheet across, and stop it at y equals one. It cuts the hill in an ordinary curve. The slope is minus two x, so here it's minus two. That's the partial derivative, f x. Now freeze x, and cut the other way. Minus four y, so minus four. Same spot, twice as steep.",
          items: [
            small(C2, 0), arr(C2.p(3, 0, 0), C2.p(3.9, 0, 0), 'dim', 0, 1.8), txt(C2.p(3.9, 0, 0)[0] - 4, C2.p(3.9, 0, 0)[1] + 18, '$x$', 'dim', 19, 0, 'c'), arr(C2.p(0, 2.12, 0), C2.p(0, 3.2, 0), 'dim', 0, 1.8), txt(C2.p(0, 3.2, 0)[0] + 14, C2.p(0, 3.2, 0)[1] + 4, '$y$', 'dim', 19, 0, 'c'),
            txt(600, 140, '$f = 9-x^2-2y^2$', 'lime', 24, 0), dot(C2.p(...on2(1, 1)), 'ink', 1, 8),
            ...sheet(4), { t: 'path', pts: rng(30, u => { const x = (2 * u - 1) * Math.sqrt(7); return C2.p(...on2(x, 1)); }), close: true, col: 'blue', w: 1, fill: 'rgba(140,200,255,.28)', at: 5.5 },
            txt(600, 192, '$y = 1$: $\\;f = 7-x^2$', 'blue', 23, 5), txt(600, 262, '$f_x = \\dfrac{\\partial f}{\\partial x} = -2x$', 'blue', 23, 6), txt(600, 332, '$f_x(1,1) = -2$', 'blue', 25, 6.6),
            seg(C2.p(-0.1, 1, K2 * 8.2), C2.p(2.1, 1, K2 * 3.8), 'gold', 6, 4),
            poly(rng(30, u => C2.p(...on2(1, 2 - 4 * u))), 'rose', 8, 4.5), seg(C2.p(1, 0.45, K2 * 8.2), C2.p(1, 1.75, K2 * 3), 'gold', 9, 4),
            txt(600, 408, '$x = 1$: $\\;f = 8-2y^2$', 'rose', 23, 8), txt(600, 460, '$f_y(1,1) = -4$', 'rose', 25, 9) ] },
        { k: 'q', q: '$f(x,y) = x^2y^3$. What is $f_y$?', qn: 'f is x squared y cubed. What is the partial derivative with respect to y?',
          o: ['$6xy^2$', '$3y^2$', '$3x^2y^2$', '$2xy^3$'], c: 2, a: '$f_y = 3x^2y^2$',
          w: ['Hold $x$ still: $x^2$ is a number in front, like the $5$ in $5y^3$', '$3y^2$ throws the $x^2$ away. It multiplies, so it stays', '$6xy^2$ differentiated both at once. $2xy^3$ is $f_x$'],
          an: 'Three x squared y squared. Hold x still, and x squared is just a number in front, like the five in five y cubed. It multiplies, so it stays. Six x y squared comes from doing both at once.' },
        { k: 'draw', h: 'Does the order matter?',
          n: "Take the x slope, and ask how that changes with y. Or start the other way round. Does the order matter? Here are four corners, with the height of x squared y on each. Along the bottom, going east adds three. Along the top, it adds six. So going north changed it by three. Now the other way. Up the left side, one. Up the right, four. Three again! And it has to be. Both are the same four numbers: add these two corners, take away those two. So f x y equals f y x, wherever they're continuous.",
          items: [
            ...[[[130, 430], '1'], [[450, 430], '4'], [[130, 170], '2'], [[450, 170], '8']].flatMap(([p, s]) => [{ t: 'circle', x: p[0], y: p[1], r: 27, col: 'lime', fill: 'rgba(10,25,20,.9)', w: 3, at: 3 }, txt(p[0], p[1], `$${s}$`, 'ink', 26, 3.2, 'c')]),
            txt(130, 478, '$(1,1)$', 'dim', 18, 3, 'c'), txt(450, 478, '$(2,1)$', 'dim', 18, 3, 'c'), txt(130, 120, '$(1,2)$', 'dim', 18, 3, 'c'), txt(450, 120, '$(2,2)$', 'dim', 18, 3, 'c'),
            arr([165, 430], [414, 430], 'blue', 4, 4), txt(290, 455, '$+3$', 'blue', 24, 4, 'c'), arr([165, 170], [414, 170], 'blue', 5, 4), txt(290, 145, '$+6$', 'blue', 24, 5, 'c'),
            arr([130, 395], [130, 206], 'rose', 8, 4), txt(108, 300, '$+1$', 'rose', 24, 8, 'r'), arr([450, 395], [450, 206], 'rose', 9, 4), txt(472, 300, '$+4$', 'rose', 24, 9),
            txt(600, 150, '$f = x^2y$', 'lime', 24, 3), txt(600, 215, '$6-3 = 3$', 'blue', 25, 6), txt(600, 265, '$4-1 = 3$', 'rose', 25, 10), txt(600, 335, '$8-2-4+1$', 'ink', 25, 12), txt(600, 415, '$f_{xy} = f_{yx}$', 'gold', 29, 13) ] },
      ] },

      { t: 'Close up, it is flat', sub: 'Tangent planes and the chain rule', s: [
        { k: 'draw', h: 'Zoom in until it is a ramp',
          n: "Stay at one, one. Here's the map round that point, and we're zooming in. The contours straighten, and they space themselves evenly. That's the map of a plane. So close up, the hill is a flat ramp, and two numbers fix it. One step along x, drop two. One step along y, drop four. Here's that ramp: the tangent plane. For a small step, just add the two drops. The error shrinks with the square of the step. That needs a smooth surface, and continuous partials are enough to promise it.",
          items: [
            small(C3, 0), dot(C3.p(...on2(1, 1)), 'ink', 0, 8),
            { t: 'rect', x: Z[0] - 118, y: Z[1] - 118, w: 236, h: 236, col: 'dim', fill: 'rgba(240,244,232,.04)', lw: 2, at: 1 }, ...zoom(1), dot([Z[0], Z[1]], 'ink', 1, 7), 
            { t: 'path', pts: [[0.1, 0.35], [1.9, 0.35], [1.9, 1.65], [0.1, 1.65]].map(([x, y]) => C3.p(x, y, K2 * (6 - 2 * (x - 1) - 4 * (y - 1)))), close: true, col: 'gold', w: 2.5, fill: 'rgba(245,200,90,.42)', at: 7 },
            txt(560, 385, '$f_x = -2,\\;\\; f_y = -4$', 'ink', 23, 5), txt(560, 435, '$z = 6-2(x-1)-4(y-1)$', 'gold', 20.5, 7), txt(560, 485, '$dz = f_x\\,dx+f_y\\,dy$', 'violet', 24, 8) ] },
        { k: 'calc', h: 'How far out is the can?', q: 'You measure a can: $r = 3\\,$cm, give or take $0.05$, and $h = 10\\,$cm, give or take $0.1$. How far out could its volume be?',
          qn: 'You measure a can. Its radius is three centimetres, give or take a twentieth. Its height is ten, give or take a tenth. How far out could its volume be?',
          fig: [
            { t: 'path', pts: rng(40, u => [r1(745 + 75 * Math.cos(2 * PI * u)), r1(150 + 20 * Math.sin(2 * PI * u))]), close: true, col: 'lime', w: 3, fill: 'rgba(160,210,130,.16)' }, { t: 'path', pts: [[670, 150], [670, 400]].concat(rng(24, u => [r1(745 - 75 * Math.cos(PI * u)), r1(400 + 20 * Math.sin(PI * u))]), [[820, 400], [820, 150]]), col: 'lime', w: 3 },
            { t: 'line', x1: 745, y1: 150, x2: 820, y2: 150, col: 'blue', w: 3 }, txt(782, 114, '$3$', 'blue', 21, undefined, 'c'), txt(838, 280, '$10$', 'rose', 21),
            { t: 'path', pts: [[652, 142], [652, 408]], col: 'blue', w: 3, dash: [6, 5], step: 2 }, { t: 'path', pts: [[838, 142], [838, 240]], col: 'blue', w: 3, dash: [6, 5], step: 2 }, { t: 'path', pts: [[838, 315], [838, 408]], col: 'blue', w: 3, dash: [6, 5], step: 2 }, txt(640, 275, '$3\\pi$', 'blue', 22, undefined, 'r', { step: 2 }),
            { t: 'path', pts: [[672, 440], [818, 440]], col: 'rose', w: 3, dash: [6, 5], step: 2 }, txt(745, 464, '$0.9\\pi$', 'rose', 22, undefined, 'c', { step: 2 }) ],
          steps: [
            { s: '$V = \\pi r^2h$: $\\;dV = 2\\pi rh\\,dr+\\pi r^2\\,dh$', why: 'one change for $r$, one for $h$', n: 'Two partials: two pi r h for the radius, and pi r squared for the height.' },
            { s: '$60\\pi(0.05)+9\\pi(0.1) = 3\\pi+0.9\\pi$', why: 'worst case: both errors push the same way', n: 'Take the worst case, with both errors the same way. Three pi from the radius, and nought point nine pi from the height.' },
            { s: '$3.9\\pi \\approx 12\\,\\text{cm}^3$, about $4.3\\%$ of $90\\pi$', why: 'the radius does most of the damage', n: 'About twelve cubic centimetres, or four per cent. And the smaller error, on the radius, does three times the damage. Measure that one again.' } ] },
        { k: 'draw', h: 'A cold bug on a warming plate',
          n: "A bug walks over a hot plate, hottest in the middle, and slowly warming. At one, one, it's moving one across and two up each second. How fast does its temperature change? Draw who depends on whom. T depends on x, on y, and on the time. And x and y depend on the time too. Every road down to t is one reason for T to change. Multiply along each road, then add the roads. Minus two, minus eight, plus a half. It's cooling by nine and a half degrees a second, on a warming plate.",
          items: [
            ...[0.8, 1.6, 2.4, 3.2].map(k => poly(rng(60, u => BP(k * 0.72 * Math.cos(2 * PI * u), k * 0.72 * Math.sin(2 * PI * u) / Math.SQRT2)), 'rgba(238,150,130,.75)', 0, 2)), dot(BP(0, 0), 'rose', 0, 7), txt(60, 172, 'hottest in the middle', 'rose', 18, 0),
            poly([BP(-0.05, -1.1), BP(1.5, 2)], 'dim', 0, 1.6, { dash: [5, 6] }), { t: 'mover', x: `215+88*(1+${BS})`, y: `360-88*(1+2*${BS})`, r: 9, col: 'gold', at: 0 }, { t: 'arrow', x1: `215+88*(1+${BS})`, y1: `360-88*(1+2*${BS})`, x2: `215+88*(1+${BS})+32`, y2: `360-88*(1+2*${BS})-64`, col: 'gold', w: 4, at: 0, dur: 0.1 },
            { t: 'circle', x: BP(1, 1)[0], y: BP(1, 1)[1], r: 13, col: 'ink', w: 2, at: 1 }, txt(BP(1, 1)[0] + 20, BP(1, 1)[1] + 8, '$(1,1)$', 'ink', 20, 1),
            txt(60, 130, '$T = 30-x^2-2y^2+\\tfrac12t$', 'ink', 21, 0.5),
            { t: 'boxes', px: 21, at: 3, list: [{ x: 750, y: 130, w: 62, h: 46, s: 'T', col: 'ink', at: 3 }, { x: 625, y: 245, w: 62, h: 46, s: 'x', col: 'blue', at: 4 }, { x: 750, y: 245, w: 62, h: 46, s: 'y', col: 'rose', at: 4 }, { x: 875, y: 245, w: 62, h: 46, s: 't', col: 'violet', at: 4 }, { x: 625, y: 360, w: 62, h: 46, s: 't', col: 'violet', at: 5 }, { x: 750, y: 360, w: 62, h: 46, s: 't', col: 'violet', at: 5 }],
              links: [{ a: 0, b: 1, col: 'blue', at: 4 }, { a: 0, b: 2, col: 'rose', at: 4 }, { a: 0, b: 3, col: 'violet', at: 4 }, { a: 1, b: 4, col: 'blue', at: 5 }, { a: 2, b: 5, col: 'rose', at: 5 }] },
            txt(668, 178, '$-2$', 'blue', 21, 8, 'r'), txt(760, 192, '$-4$', 'rose', 21, 8), txt(830, 178, '$\\tfrac12$', 'violet', 23, 8), txt(636, 303, '$1$', 'blue', 21, 8), txt(761, 303, '$2$', 'rose', 21, 8),
            txt(745, 430, '$(-2)(1)+(-4)(2)+\\tfrac12 = -9.5$', 'gold', 20, 9, 'c'), txt(750, 490, '$\\dfrac{dT}{dt} = T_x\\,x\'+T_y\\,y\'+T_t$', 'ink', 21, 7, 'c') ] },
      ] },

      { t: 'Which way is up?', sub: 'The gradient', s: [
        { k: 'draw', h: 'Turn on the spot',
          n: "Back to the fog. Here the two partials are nought point four going east, and nought point eight going north. Take one pace, u, any way you like: some of it east, some of it north. So the climb is nought point four times the east part, plus nought point eight times the north part. That's a dot product! That arrow of partials is the gradient. Now turn on the spot, and watch the slope. It's a cosine. Biggest facing along the gradient, and nought when you're square to it. That biggest slope is the gradient's own length.",
          items: [
            { t: 'circle', x: G0[0], y: G0[1], r: 130, col: 'dim', w: 2, dash: [5, 7], at: 2 }, arr([60, 310], [425, 310], 'dim', 0, 1.5), txt(436, 310, 'E', 'dim', 19, 0, 'l'), arr([235, 480], [235, 125], 'dim', 0, 1.5), txt(235, 108, 'N', 'dim', 19, 0, 'c'),
            arr(G0, [235 + 0.4 * 190, 310 - 0.8 * 190], 'gold', 5, 6), txt(330, 148, '$\\nabla h = \\langle 0.4,\\,0.8\\rangle$', 'gold', 22, 5),
            arr(G0, P0, 'blue', 2, 5, { until: 6 }), { t: 'arrow', x1: 235, y1: 310, x2: `235+130*cos${PHI}`, y2: `310-130*sin${PHI}`, col: 'blue', w: 5, at: 6, dur: 0.1 }, { t: 'mover', x: `235+130*cos${PHI}`, y: `310-130*sin${PHI}`, r: 7, col: 'blue', at: 6 }, txt(P0[0] + 12, P0[1] - 14, '$\\mathbf u$', 'blue', 24, 2, undefined, { until: 6 }), dot(G0, 'ink', 0, 8),
            { t: 'line', x1: 235 - 150 * 2 / S5, y1: 310 - 150 / S5, x2: 235 + 150 * 2 / S5, y2: 310 + 150 / S5, col: 'rose', w: 2.5, dash: [8, 6], at: 8.5 }, txt(345, 405, 'level', 'rose', 20, 8.5),
            txt(480, 507, '$D_{\\mathbf u}h = 0.4u_1+0.8u_2 = \\nabla h\\cdot\\mathbf u$', 'ink', 22, 3, 'c'),
            { t: 'graph', x: 580, y: 190, w: 320, h: 220, xr: [0, 360], yr: [-1, 1], xt: [90, 180, 270, 360], yt: [-0.5, 0.5], fns: [{ f: '0.4*cos(x*0.0174533)+0.8*sin(x*0.0174533)', col: 'lime', w: 4 }], at: 6 }, txt(590, 172, 'slope', 'lime', 19, 6), txt(914, 344, 'angle', 'dim', 18, 6, 'r'),
            { t: 'mover', x: `580+320*${PHI}/6.2832`, y: `300-110*(0.4*cos${PHI}+0.8*sin${PHI})`, r: 9, col: 'blue', at: 6 },
            { t: 'line', x1: 636.4, y1: 300, x2: 636.4, y2: 201.6, col: 'gold', w: 2, dash: [5, 5], at: 8 }, txt(660, 192, '$0.894$ at $63^\\circ$', 'gold', 21, 8), txt(740, 460, 'steepest slope $= |\\nabla h|$', 'gold', 22, 9, 'c') ] },
        { k: 'q', q: 'The steepest slope here is $6$, facing north. What is the slope if you face $60^\\circ$ away from north?', qn: 'The steepest slope here is six, facing north. What is it if you face sixty degrees away from north?',
          o: ['$2$', '$3$', '$5.2$', '$6$'], c: 1, a: '$3$',
          w: ['$6\\cos60^\\circ = 3$: slope is $|\\nabla f|$ times the cosine of the angle from $\\nabla f$', '$2$ shares it out evenly over the $90^\\circ$, and a cosine isn\'t a straight line', '$5.2$ is $6\\sin60^\\circ$: the wrong one of the two'],
          an: 'Three: six times the cosine of sixty. Two comes from sharing it out evenly over ninety degrees, and a cosine is not a straight line.' },
        { k: 'calc', h: 'The gold arrow, settled', q: 'You stand at $(-200,\\,-100)$ on $h = 500-0.001x^2-0.004y^2$. Find the steepest slope, and the slope if you head straight for the summit at $(0,0)$.',
          qn: 'You stand two hundred metres west and a hundred metres south of the summit. Find the steepest slope, and the slope if you head straight for the summit.',
          fig: [...still([440, 460, 480].flatMap(arc)), ...still(arc(420)), ...still(arc(400)), dot(M6.p(0, 0), 'rose', undefined, 7), txt(880, 180, 'summit', 'rose', 18, undefined, 'c'), dot(M6.p(-2, -1), 'ink', undefined, 8),
            arr(M6.p(-2, -1), M6.p(-2 + 1 / S5, -1 + 2 / S5), 'gold', undefined, 5, { step: 2 }), txt(700, 200, '$0.894$', 'gold', 21, undefined, 'l', { step: 2 }), arr(M6.p(-2, -1), M6.p(-2 + 2 / S5, -1 + 1 / S5), 'blue', undefined, 5, { step: 3 }), txt(750, 300, '$0.716$', 'blue', 21, undefined, 'l', { step: 3 }) ],
          steps: [
            { s: '$\\nabla h = \\langle -0.002x,\\,-0.008y\\rangle = \\langle 0.4,\\,0.8\\rangle$', why: 'one partial at a time, then put the point in', n: 'Two partials, then put the point in.' },
            { s: 'Steepest: $\\sqrt{0.4^2+0.8^2} = 0.894$, along $\\langle 1,2\\rangle$', why: 'the length of $\\nabla h$; about $42^\\circ$ up', n: 'The steepest slope is its length, nought point eight nine. That is about forty two degrees, so use your hands.' },
            { s: 'Summit: $\\mathbf u = \\dfrac{\\langle 2,1\\rangle}{\\sqrt5}$, $\\;\\nabla h\\cdot\\mathbf u = \\dfrac{1.6}{\\sqrt5} = 0.716$', why: 'divide by the length first: $\\mathbf u$ must be one unit long', n: 'The summit is two east for every one north. Divide by the root of five, to make it one unit long, or the slope comes out far too big. The dot product is nought point seven two.' },
            { s: '$\\cos\\theta = \\dfrac{0.716}{0.894} = 0.8$, $\\;\\theta = 37^\\circ$', why: 'slope $= |\\nabla h|\\cos\\theta$', n: 'Divide them, and that is the cosine of the angle between. Thirty seven degrees, as promised.' } ] },
        { k: 'draw', h: 'Follow the gold arrow',
          n: "So why does it miss? The gradient knows nothing about the summit, only about the ground under your feet. Walk along a contour, and your height doesn't change. So the gradient, dotted with your velocity, is nought. That makes the gradient square to the contour, always. On a round hill, square to the contour means straight at the middle. On a long ridge, it doesn't. Follow it, and you climb on to the ridge first, then turn and take the ridge home. You cross every contour at a right angle.",
          items: [
            ...[480, 460, 440, 400, 380, 360].map(h => M5.ell(h, 'lime', 0, 1.8)), M5.ell(420, 'ink', 2, 3), dot(M5.p(0, 0), 'rose', 0, 7), txt(M5.p(0, 0)[0] + 12, 282, 'summit', 'rose', 18, 0),
            seg(M5.p(-2, -1), M5.p(0, 0), 'blue', 0, 2, { dash: [7, 6] }), { t: 'line', x1: M5.p(-3.1, -0.45)[0], y1: M5.p(-3.1, -0.45)[1], x2: M5.p(-0.9, -1.55)[0], y2: M5.p(-0.9, -1.55)[1], col: 'violet', w: 2.5, at: 2 },
            poly(rng(80, u => { const s = 13 * u; return M5.p(-2 * Math.exp(-s / 4), -Math.exp(-s)); }), 'gold', 7, 4, { dur: 3 }),
            { t: 'arrow', x1: `330+73*${gx}`, y1: `300-73*${gy}`, x2: `330+73*${gx}-60*${gx}*0.5`, y2: `300-73*${gy}+60*${gy}*2`, col: 'gold', w: 5, at: 7, dur: 0.1 }, arr(M5.p(-2, -1), [330 - 146 + 60, 300 + 73 - 120], 'gold', 4, 5, { until: 7 }), dot(M5.p(-2, -1), 'ink', 0, 9, { until: 7 }), { t: 'mover', x: `330+73*${gx}`, y: `300-73*${gy}`, r: 9, col: 'ink', at: 7 },
            txt(655, 180, '$\\nabla h\\cdot\\mathbf r\' = 0$', 'violet', 26, 3), txt(655, 232, 'along a contour', 'violet', 20, 3.5), txt(655, 300, '$\\nabla h\\perp$ contour', 'gold', 24, 4), txt(655, 380, '$y = -100\\left(\\dfrac{x}{200}\\right)^{4}$', 'gold', 22, 7.5), txt(330, 490, 'on to the ridge, then along it', 'gold', 20, 7.5, 'c') ] },
        { k: 'q', q: 'The tangent plane to the surface $x^2+2y^2+3z^2 = 6$ at $(1,1,1)$ is', qn: 'In three dimensions, the gradient is square to a whole surface. So what is the tangent plane here, at one, one, one?',
          o: ['$x+y+z = 3$', '$x+2y+3z = 6$', '$x+2y+3z = 0$', '$2x+4y+6z = 6$'], c: 1, a: '$x+2y+3z = 6$',
          w: ['$\\nabla F = \\langle 2x,4y,6z\\rangle = \\langle 2,4,6\\rangle$ at the point: a normal to the surface', 'The plane must pass through the point: $1+2+3 = 6$, not $0$', '$x+y+z = 3$ uses the point as the normal, which works only for a sphere. The last one doubled one side only'],
          an: "x plus two y plus three z equals six. The gradient at the point is two, four, six, and that's the normal. Then make the plane go through the point. The first answer uses the point itself as the normal, which only works for a sphere." },
      ] },

      { t: 'Peaks, pits and passes', sub: 'Where the gradient vanishes', s: [
        { k: 'draw', h: 'Three ways to be flat',
          n: "At the top of a hill, the gradient is nought. But it's nought at the bottom of a pit as well. And on a mountain pass, the lowest point one way and the highest the other. To tell them apart, work out D. It's f x x times f y y, minus f x y squared. Positive, and every direction bends the same way, so it's a pit or a peak, and f x x says which. Negative, and directions disagree, so it's a pass, or saddle. If D is nought, the test tells you nothing. And your calculator's line of best fit sits at the bottom of a bowl like the blue one.",
          items: [
            F2.s, F1.s, F3.s, txt(480, 130, 'peak', 'gold', 24, 0, 'c'), txt(165, 130, 'pit', 'blue', 24, 1, 'c'), txt(795, 130, 'pass', 'rose', 24, 2, 'c'),
            roll(F2, `0.06*exp(${loop(0.9, 3.1)})`, `0.03*exp(${loop(0.9, 3.1)})`, `-0.5*0.0045*exp(2*${loop(0.9, 3.1)})`, 0), roll(F1, '1.2*cos(1.7*t)', '0.3*cos(1.7*t)', '0.5*1.53*cos(1.7*t)^2', 1),
            roll(F3, '1.3*cos(1.5*t)', '0', '0.5*1.69*cos(1.5*t)^2', 2), roll(F3, '0', `0.07*exp(${loop(0.9, 3)})`, `-0.5*0.0049*exp(2*${loop(0.9, 3)})`, 2),
            txt(480, 505, '$D = f_{xx}f_{yy}-f_{xy}^2$', 'ink', 25, 4, 'c'),
            txt(165, 450, '$D > 0,\\;\\; f_{xx} > 0$', 'blue', 22, 5, 'c'), txt(480, 450, '$D > 0,\\;\\; f_{xx} < 0$', 'gold', 22, 5, 'c'), txt(795, 450, '$D < 0$', 'rose', 22, 6, 'c'), txt(795, 505, '$D = 0$: no news', 'dim', 20, 7, 'c') ] },
        { k: 'tip', warn: true, h: 'Two good signs are not enough', wrong: '$f_{xx} > 0$ and $f_{yy} > 0$, so it is a minimum', strikeAt: 2,
          p: 'Take $f = x^2+y^2-3xy$. Both are $2$. But walk along $y = x$ and $f = -x^2$, which goes down. $D = 2\\cdot2-(-3)^2 = -5$: a pass.',
          n: "It bends up going east. It bends up going north. So it's a minimum? No. Walk along the diagonal, and this one goes down. You only checked two directions. D checks them all, and here it's minus five." },
      ] },

      { t: 'When you can\'t roam free', sub: 'Lagrange multipliers', s: [
        { k: 'draw', h: 'The best point is where they touch',
          n: "Now you have to stay on a track: x squared plus four y squared is eight. How big can x times y get? Here are the contours of x y. Walk round the track. Where it cuts across a contour, one way along the track is higher. So that can't be the best. At the best point, the track only touches the contour. Curves that touch share a perpendicular, so the two gradients line up. Grad f is a number, lambda, times grad g. Here it happens at two, one, and the best value is two.",
          items: [
            arr([20, 305], [590, 305], 'dim', 0, 1.3), arr([300, 485], [300, 112], 'dim', 0, 1.3), txt(584, 325, '$x$', 'dim', 18, 0, 'c'), txt(316, 116, '$y$', 'dim', 18, 0, 'c'),
            poly(rng(80, u => fp(2.8284 * Math.cos(2 * PI * u), 1.4142 * Math.sin(2 * PI * u))), 'rose', 0, 4),
            ...[0.5, 1, 3].flatMap(c => [hyp(c, 1, 'lime', 2, 1.8), hyp(c, -1, 'lime', 2, 1.8)]), ...[0.5, 1, 2, 3].flatMap(c => [hyp(-c, 1, 'dim', 2, 1.2, { dash: [4, 6] }), hyp(-c, -1, 'dim', 2, 1.2, { dash: [4, 6] })]), hyp(2, 1, 'lime', 2, 2.2), hyp(2, -1, 'lime', 2, 2.2), hyp(2, 1, 'lime', 6, 5), hyp(2, -1, 'lime', 6, 5),
            { t: 'arrow', x1: LXX, y1: LYY, x2: `${LXX}+40*${ly}${late(23.5)}`, y2: `${LYY}-40*${lx}${late(23.5)}`, col: 'gold', w: 4, at: 0, dur: 0.1 }, { t: 'arrow', x1: LXX, y1: LYY, x2: `${LXX}+11*2*${lx}${late(23.5)}`, y2: `${LYY}-11*8*${ly}${late(23.5)}`, col: 'violet', w: 4, at: 0, dur: 0.1 }, { t: 'mover', x: LXX, y: LYY, r: 9, col: 'ink', at: 0 }, arr(fp(2, 1), [484 + 10.5 * 4, 213 - 10.5 * 8], 'violet', 8, 7), arr(fp(2, 1), [484 + 30, 213 - 60], 'gold', 8, 4), dot(fp(2, 1), 'ink', 8, 7),
            { t: 'graph', x: 635, y: 150, w: 275, h: 130, xr: [0, 360], yr: [-2.4, 2.4], yt: [-2, 2], fns: [{ f: '2*sin(x*0.0349066)', col: 'lime', w: 3.4 }], at: 3 }, txt(645, 130, '$xy$ on the way round', 'lime', 19, 3), { t: 'mover', x: `635+275*${TH}/6.2832`, y: `215-54.17*sin(2*${TH})`, r: 8, col: 'ink', at: 0 },
            txt(640, 345, '$\\nabla f = \\langle y,\\,x\\rangle$', 'gold', 23, 7), txt(640, 390, '$\\nabla g = \\langle 2x,\\,8y\\rangle$', 'violet', 23, 7), txt(640, 445, '$\\nabla f = \\lambda\\,\\nabla g$', 'ink', 28, 8), txt(640, 495, 'at $(2,1)$: $\\;xy = 2$', 'rose', 22, 9) ] },
        { k: 'calc', h: 'The biggest box for the money', q: 'A closed box $x$ by $y$ by $z$ has a top and base costing $2$ a square metre, and sides costing $1$. You have $24$ to spend. What is the biggest volume?',
          qn: 'A closed box has a top and a base that cost two for each square metre, and sides that cost one. You have twenty four to spend. What is the biggest volume you can buy?',
          fig: [
            { t: 'path', pts: side(1, 2), close: true, col: 'ink', w: 2.5, fill: 'rgba(140,200,255,.2)' }, { t: 'path', pts: side(2, 3), close: true, col: 'ink', w: 2.5, fill: 'rgba(140,200,255,.34)' }, { t: 'path', pts: bx.map(b => C8.p(...b, BZ)), close: true, col: 'ink', w: 2.5, fill: 'rgba(245,200,90,.4)' },
            txt(C8.p(1.41, 0.7, 0)[0] - 8, C8.p(1.41, 0.7, 0)[1] + 22, '$y$', 'blue', 21, undefined, 'c'), txt(C8.p(0.7, 1.41, 0)[0] + 12, C8.p(0.7, 1.41, 0)[1] + 20, '$x$', 'blue', 21, undefined, 'c'), txt(C8.p(0, 1.41, 1.4)[0] + 14, C8.p(0, 1.41, 1.4)[1], '$z$', 'blue', 21), txt(735, C8.p(0, 0, BZ)[1] - 26, 'top: costs double', 'gold', 18, undefined, 'c') ],
          steps: [
            { s: 'Maximise $xyz$, with $4xy+2xz+2yz = 24$', why: 'top and base: $2\\times2xy$', n: 'The cost is four x y, for the top and base, plus two x z, plus two y z.' },
            { s: '$yz = \\lambda(4y+2z)$, $\\;xz = \\lambda(4x+2z)$, $\\;{xy = \\lambda(2x+2y)}$', why: '$\\nabla f = \\lambda\\nabla g$, one line for each variable', n: 'Grad f equals lambda grad g, one line for each variable. Start substituting and it gets horrible.' },
            { s: '$4xy+2xz = 4xy+2yz = 2xz+2yz$', why: 'times $x$, $y$, $z$: every left side becomes $xyz$', n: 'So multiply the first by x, the second by y and the third by z. Now every left side is x y z, so the right sides are equal, and lambda drops out.' },
            { s: '$y = x$, $\\;z = 2x$, then $12x^2 = 24$', why: 'put both back in the cost', n: 'Compare the first two: x equals y. Compare the last two: z is twice x. Back in the cost, twelve x squared is twenty four.' },
            { s: '$x = y = \\sqrt2$, $\\;z = 2\\sqrt2$, $\\;V = 4\\sqrt2 \\approx 5.66\\,\\text{m}^3$', why: '$\\lambda = \\tfrac{\\sqrt2}{4} \\approx 0.35$: what one more unit of money buys', n: 'So x and y are root two, and the volume is about five point seven. And lambda means something. It is nought point three five: roughly the extra volume for spending one more.' } ] },
        { k: 'q', q: 'What is the largest value of $x+2y$ on the circle $x^2+y^2 = 5$?', qn: 'What is the largest value of x plus two y on the circle x squared plus y squared equals five?',
          o: ['there isn\'t one: $\\nabla f$ is never $\\mathbf 0$', '$\\sqrt5$', '$3$', '$5$'], c: 3, a: '$5$, at $(1,2)$',
          w: ['$\\langle 1,2\\rangle = \\lambda\\langle 2x,2y\\rangle$, so $y = 2x$ and $5x^2 = 5$: $(1,2)$ gives $5$, $(-1,-2)$ gives $-5$', 'On a track, $\\nabla f$ need not vanish. It only has to line up with $\\nabla g$', '$\\sqrt5$ is the answer on the unit circle. $3$ is at $(1,1)$, which is not on the circle'],
          an: 'Five, at one, two. The gradients line up when y is twice x. The tempting one is the first. Grad f is never nought, true. But on a track it only has to line up with grad g.' },
        { k: 'xq', ctx: 'Let $f(x,y) = x^3+y^3-3xy$.', ctxn: 'Let f be x cubed plus y cubed, minus three x y.',
          fig: [arr([572, 455], [860, 455], 'dim', undefined, 1.6), txt(846, 475, '$x$', 'dim', 18, undefined, 'c'), arr([645, 505], [645, 236], 'dim', undefined, 1.6), txt(626, 282, '$y$', 'dim', 18, undefined, 'c'),
            { t: 'art', x: 0, y: 0, paths: [-0.75, -0.4, 1, 3, 6].map(c => ({ d: iso(fol, c, -0.7, 2.3, -0.5, 2.4, 44, FP), col: 'lime', w: 1.8 })).concat([{ d: iso(fol, 0, -0.7, 2.3, -0.5, 2.4, 44, FP), col: 'gold', w: 3.4 }]) }, dot(FP(0, 0), 'rose', undefined, 7), dot(FP(1, 1), 'blue', undefined, 7) ],
          parts: [
            { q: 'Find the two critical points.', qn: 'Find the two critical points.', m: 3, a: ['M1 $3x^2-3y = 0$ and $3y^2-3x = 0$', 'M1 $y = x^2$, so $x = x^4$', 'A1 $(0,0)$ and $(1,1)$'], an: 'Both partials must be nought together. So y is x squared, and x is y squared. Then x equals x to the fourth, so x is nought or one.' },
            { q: 'Decide what each one is.', qn: 'Decide what each one is.', m: 3, a: ['M1 $D = (6x)(6y)-(-3)^2 = 36xy-9$', 'A1 $(0,0)$: $D = -9$, a saddle', 'A1 $(1,1)$: $D = 27$, $f_{xx} > 0$: minimum $-1$'], an: 'D is thirty six x y minus nine. At the origin it is minus nine, a saddle, and the gold contour crosses itself there. At one, one it is twenty seven, and f x x is positive. So it is a minimum.' },
            { q: 'Find the greatest value of $f$ for $0\\le x,y\\le2$.', qn: 'Find the greatest value of f on the square, with x and y from nought to two.', m: 3, a: ['B1 no maximum inside, so look at the edges', 'M1 $x = 0$: $y^3$; $\\;x = 2$: $8-6y+y^3$', 'A1 $8$, at $(2,0)$ and $(0,2)$'], an: 'Neither critical point is a maximum, so look at the edges. Along x equals nought you have y cubed, which reaches eight. Along x equals two, it starts at eight, dips, and comes back only to four. The other edges match. So it is eight, at two corners.' } ] },
        { k: 'tip', more: true, h: 'One peak, and not the highest point',
          p: 'With one variable, a smooth curve whose only flat spot is a local maximum is highest there. With two it need not be: $f = 3xe^y-x^3-e^{3y}$ has one critical point, a local maximum with $f(1,0) = 1$. But $f(-3,y)$ gets close to $27$ as $y\\to-\\infty$.',
          n: "With one variable, if the only flat spot is a peak, it's the highest point. With two, that's false. This surface has one peak, of height one, and no other flat spot anywhere. Yet it climbs past twenty six, without ever needing a pit or a pass." },
        { k: 'sum', p: ['$f_x$: hold $y$ still and differentiate. $\\;f_{xy} = f_{yx}$ when they are continuous', 'Small changes add: $\\;dz = f_x\\,dx+f_y\\,dy$. The chain rule multiplies along each road and adds', '$D_{\\mathbf u}f = \\nabla f\\cdot\\mathbf u$: steepest along $\\nabla f$, level square to it', '$\\nabla f = \\mathbf 0$, then $D = f_{xx}f_{yy}-f_{xy}^2$. Check the edges too', 'On a track: $\\;\\nabla f = \\lambda\\,\\nabla g$'],
          n: "So: one variable at a time, and add the changes up. That gives you the ramp and the chain rule. Put the two slopes in an arrow, and it points the steepest way, square to the contour. Where it vanishes, test D. On a track, line it up with the track's own gradient. And in fog, trust your feet." },
      ] },
    ],
  });
})();
