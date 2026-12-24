/* Elements — Explore scenes of curves, complex numbers and matrices (drawn by ../../../fresh-explore.js):
     helix   with the angle or the parameter as a third axis: sine and cosine unrolled from a turning point, polar
             curves, parametric curves, the hyperbolic functions, the t-formulae, R sin(x + α), radians, L'Hôpital
     surf    surfaces z = f(x, y): the cone whose level circles are circle equations, |p(z)| over the complex plane
             (complex roots are where it touches down), a linear programme's objective plane, two normal variables
     de      differential equations: slope fields with the family of solutions in depth, Euler's method, the damped
             oscillator as a spiral in (t, x, v)
     seq     sequences and series as columns: arithmetic, geometric, quadratic with its differences, Taylor polynomials
     cplx    the Argand diagram: a number and its conjugate, multiplying, loci, roots, the Riemann sphere and 1/z
     mat     matrices moving the grid: 2 × 2, 3 × 3 on the unit cube, eigenvectors */
(function () {
  'use strict';
  const FX = window.FreshExplore; if (!FX) return;
  const { add, sub, scl, dot, cross, len, norm, rot } = FX.v, { clamp, lerp, ease, PI, TAU } = FX.m, N = FX.n, I = (s) => `<i>${s}</i>`, poly = FX.poly;
  const rad = (d) => (d * PI) / 180, deg = (r) => (r * 180) / PI;
  /* exact values for the angles students learn by heart */
  const EXACT = { 0: ['0', '1', '0'], 30: ['½', '√3⁄2', '1⁄√3'], 45: ['1⁄√2', '1⁄√2', '1'], 60: ['√3⁄2', '½', '√3'], 90: ['1', '0', 'undefined'], 120: ['√3⁄2', '−½', '−√3'], 135: ['1⁄√2', '−1⁄√2', '−1'], 150: ['½', '−√3⁄2', '−1⁄√3'], 180: ['0', '−1', '0'], 210: ['−½', '−√3⁄2', '1⁄√3'], 225: ['−1⁄√2', '−1⁄√2', '1'], 240: ['−√3⁄2', '−½', '√3'], 270: ['−1', '0', 'undefined'], 300: ['−√3⁄2', '½', '−√3'], 315: ['−1⁄√2', '1⁄√2', '−1'], 330: ['−½', '√3⁄2', '−1⁄√3'] };

  /* ---------- helix: the angle (or parameter) as depth ---------- */
  const POLAR = { rose: (t, P) => P.a * Math.cos(P.n * t), card: (t, P) => P.a * (1 + Math.cos(t)), lima: (t, P) => P.a + P.b * Math.cos(t), spiral: (t, P) => P.a * t * 0.25, circ: (t, P) => 2 * P.a * Math.cos(t) };
  const PARAM = { circle: (t, P) => [P.a * Math.cos(t), P.a * Math.sin(t)], ellipse: (t, P) => [P.a * Math.cos(t), P.b * Math.sin(t)], cycloid: (t, P) => [P.a * (t - Math.sin(t)) * 0.27 - 3.4, P.a * (1 - Math.cos(t)) * 0.27], liss: (t, P) => [2.2 * Math.sin(P.a * t), 2.2 * Math.sin(P.b * t)], parab: (t, P) => [P.a * t * t * 0.25, P.a * t * 0.5] };
  const PARAMEQ = { circle: (P) => `${I('x')} = ${N(P.a)} cos ${I('t')}, ${I('y')} = ${N(P.a)} sin ${I('t')} → ${I('x')}² + ${I('y')}² = ${N(P.a * P.a)}`, ellipse: (P) => `${I('x')} = ${N(P.a)} cos ${I('t')}, ${I('y')} = ${N(P.b)} sin ${I('t')} → ${I('x')}²/${N(P.a * P.a)} + ${I('y')}²/${N(P.b * P.b)} = 1`, cycloid: (P) => `${I('x')} = ${N(P.a)}(${I('t')} − sin ${I('t')}), ${I('y')} = ${N(P.a)}(1 − cos ${I('t')}): a point on a rolling wheel (drawn a quarter size)`, liss: (P) => `${I('x')} = sin ${N(P.a)}${I('t')}, ${I('y')} = sin ${N(P.b)}${I('t')}`, parab: (P) => `${I('x')} = ${N(P.a / 4)}${I('t')}², ${I('y')} = ${N(P.a / 2)}${I('t')} → ${I('y')}² = ${N(P.a)}${I('x')}` };
  FX.def('helix', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        trig: [['th', 'angle θ', 0, 720, 1, 40, '°']],
        polar: [['T', 'trace θ to', 0, 720, 5, 360, '°'], ['a', '<i>a</i>', 0.5, 3, 0.1, 2], ['n', '<i>n</i>', 1, 7, 1, 3], ['b', '<i>b</i>', 0, 3, 0.1, 1]],
        param: [['T', 'trace <i>t</i> to', 0, 12.6, 0.1, 6.3], ['a', '<i>a</i>', 0.5, 4, 0.1, 2], ['b', '<i>b</i>', 0.5, 4, 0.1, 3]],
        hyper: [['t', '<i>t</i>', -2, 2, 0.05, 1]],
        tform: [['th', 'angle θ', -170, 170, 1, 70, '°']],
        phasor: [['a', '<i>a</i> (the sin part)', -4, 4, 0.1, 3], ['b', '<i>b</i> (the cos part)', -4, 4, 0.1, 2], ['x', '<i>x</i>', 0, 720, 1, 30, '°']],
        radian: [['th', 'angle', 0, 6.28, 0.01, 1, 'rad'], ['r', 'radius', 0.5, 2.5, 0.1, 1.8]],
        lhop: [['t', 'how close to 0', 0.02, 2, 0.01, 1.2]]
      }[m] || [];
    },
    ch(sc) {
      const m = (sc.o || {}).m;
      if (m === 'polar') return [['c', 'Curve', [['rose', 'rose a cos nθ'], ['card', 'cardioid'], ['lima', 'limaçon a + b cos θ'], ['spiral', 'spiral'], ['circ', 'circle 2a cos θ']], (sc.o || {}).c || 'rose']];
      if (m === 'param') return [['c', 'Curve', [['circle', 'circle'], ['ellipse', 'ellipse'], ['parab', 'parabola'], ['cycloid', 'cycloid'], ['liss', 'Lissajous']], (sc.o || {}).c || 'ellipse']];
      if (m === 'lhop') return [['c', 'Limit', [['sin', 'sin t ÷ t'], ['cos', '(1 − cos t) ÷ t²'], ['exp', '(eᵗ − 1) ÷ t']], 'sin']];
      return [];
    },
    vis(S) { const m = S.o.m, c = S.P.c; if (m === 'polar') return { rose: ['T', 'a', 'n'], card: ['T', 'a'], lima: ['T', 'a', 'b'], spiral: ['T', 'a'], circ: ['T', 'a'] }[c]; if (m === 'param') return c === 'ellipse' || c === 'liss' ? ['T', 'a', 'b'] : ['T', 'a']; return Object.keys(S.P); },
    anim: true,
    view: (sc) => { const m = (sc.o || {}).m; return m === 'phasor' ? { yaw: 0.22, pitch: 0.14, r: 3.9, at: [0.2, 0, 0] } : m === 'trig' ? { yaw: 0.95, pitch: 0.22, r: 4.4, at: [0, 0, -1.6] } : { yaw: 0.42, pitch: 0.3, r: 4.4, at: [0, 0, -0.6] }; },
    build(g, S) { HX[S.o.m](g, S); },
    read(S) { return HR[S.o.m](S); }
  });
  /* the moving value: the slider's, carried on by the clock while playing */
  const moving = (S, key, per, mod) => { const v = S.P[key] + (S.playing || S.t ? S.t * per : 0); return mod ? ((v % mod) + mod) % mod : v; };
  const HX = {
    trig(g, S) {
      const R = 1.8, k = 0.3, th = rad(moving(S, 'th', 40, 720)), C = (t) => [R * Math.cos(t), R * Math.sin(t), -k * t], wallX = -R - 0.9, floorY = -R - 0.9;
      S.mem.th = th;
      g.ring([0, 0, 0], [0, 0, 1], R, 'a', { w: 1.4 }); g.l([-R - 0.3, 0, 0], [R + 0.3, 0, 0], 'g', { a: 0.5 }); g.l([0, -R - 0.3, 0], [0, R + 0.3, 0], 'g', { a: 0.5 });
      g.cv(C, 0, 4 * PI, 200, 'a', { a: 0.18 }); g.cv(C, 0, th, Math.max(2, Math.ceil(th * 16)), 'a', { w: 1.5 });
      /* sine on the wall, cosine on the floor */
      g.l([wallX, 0, 0], [wallX, 0, -k * 4 * PI], 'g', { a: 0.5 }); g.l([0, floorY, 0], [0, floorY, -k * 4 * PI], 'g', { a: 0.5 });
      g.cv((t) => [wallX, R * Math.sin(t), -k * t], 0, 4 * PI, 200, 'b', { a: 0.2 }); g.cv((t) => [wallX, R * Math.sin(t), -k * t], 0, th, Math.max(2, Math.ceil(th * 16)), 'b', { w: 1.6 });
      g.cv((t) => [R * Math.cos(t), floorY, -k * t], 0, 4 * PI, 200, 'c', { a: 0.2 }); g.cv((t) => [R * Math.cos(t), floorY, -k * t], 0, th, Math.max(2, Math.ceil(th * 16)), 'c', { w: 1.6 });
      const p = C(th), q = [R * Math.cos(th), R * Math.sin(th), 0];
      g.l([0, 0, 0], q, 'ink', { w: 1.4 }); g.l(q, [q[0], 0, 0], 'b', { d: 1 }); g.l([0, 0, 0], [q[0], 0, 0], 'c', { d: 1 });
      g.pt(q, 'ink', 4); g.pt(p, 'a', 4.5); g.l(p, [wallX, p[1], p[2]], 'b', { d: 1, a: 0.6 }); g.l(p, [p[0], floorY, p[2]], 'c', { d: 1, a: 0.6 }); g.pt([wallX, p[1], p[2]], 'b', 4); g.pt([p[0], floorY, p[2]], 'c', 4);
      g.tx([wallX, R + 0.35, 0], 'sin θ', 'b', { size: 12 }); g.tx([R + 0.4, floorY, 0], 'cos θ', 'c', { size: 12 }); g.cv((t) => [0.45 * Math.cos(t), 0.45 * Math.sin(t), 0], 0, th % TAU, 24, 'ink', { a: 0.7 });
    },
    polar(g, S) {
      const P = S.P, f = (t) => POLAR[P.c](t, P), T = rad(moving(S, 'T', 60, 720.0001)), k = 0.16, pt = (t, z = 0) => { const r = f(t); return [r * Math.cos(t), r * Math.sin(t), z]; };
      g.l([-3.2, 0, 0], [3.2, 0, 0], 'g', { a: 0.5 }); g.l([0, -3, 0], [0, 3, 0], 'g', { a: 0.5 }); for (let r = 1; r <= 3; r++) g.ring([0, 0, 0], [0, 0, 1], r, 'h', { a: 0.5 }, 64);
      const full = P.c === 'spiral' ? 4 * PI : P.c === 'circ' ? PI : TAU * (P.c === 'rose' && P.n % 2 === 0 ? 1 : P.c === 'rose' ? 0.5 : 1);
      g.cv((t) => pt(t), 0, full, 360, 'a', { a: 0.2 }); g.cv((t) => pt(t), 0, Math.min(T, full), 360, 'a', { w: 1.7 });
      g.cv((t) => pt(t, -k * t), 0, Math.min(T, full), 360, 'd', { a: 0.4 });
      const tc = Math.min(T, full), q = pt(tc); g.l([0, 0, 0], q, 'c', { w: 1.3 }); g.pt(q, 'c', 4.5); g.l(q, pt(tc, -k * tc), 'd', { d: 1, a: 0.5 });
      S.mem.tc = tc; S.mem.full = full;
    },
    param(g, S) {
      const P = S.P, F = (t) => PARAM[P.c](t, P), T = moving(S, 'T', 1.2, 12.6), k = 0.22, W = (t, z) => { const [x, y] = F(t); return [x, y, z]; };
      g.l([-3.4, 0, 0], [3.4, 0, 0], 'g', { a: 0.5 }); g.l([0, -3, 0], [0, 3, 0], 'g', { a: 0.5 });
      const t0 = P.c === 'parab' ? -4 : 0, t1 = P.c === 'parab' ? Math.min(T - 4, 4) : T;
      g.cv((t) => W(t, 0), P.c === 'parab' ? -4 : 0, P.c === 'parab' ? 4 : 12.6, 400, 'a', { a: 0.18 }); g.cv((t) => W(t, 0), t0, t1, 300, 'a', { w: 1.7 }); g.cv((t) => W(t, -k * (t - t0)), t0, t1, 300, 'd', { a: 0.45 });
      const p = W(t1, 0); g.pt(p, 'c', 4.5); g.l(p, W(t1, -k * (t1 - t0)), 'd', { d: 1, a: 0.5 });
      if (P.c === 'cycloid') { const c = [P.a * t1 * 0.27 - 3.4, P.a * 0.27, 0]; g.ring(c, [0, 0, 1], P.a * 0.27, 'g', { a: 0.6 }, 48); g.l(c, p, 'g', {}); }
      S.mem.t1 = t1;
    },
    hyper(g, S) {
      const t = S.P.t, s = 1.5, ch = Math.cosh(t), sh = Math.sinh(t);
      g.l([-3.4, 0, 0], [3.4, 0, 0], 'g', { a: 0.5 }); g.l([0, -3, 0], [0, 3, 0], 'g', { a: 0.5 });
      g.ring([0, 0, 0], [0, 0, 1], s, 'b', { a: 0.6 }, 64); g.cv((u) => [s * Math.cosh(u), s * Math.sinh(u), 0], -1.6, 1.6, 120, 'a', { w: 1.6 }); g.cv((u) => [-s * Math.cosh(u), s * Math.sinh(u), 0], -1.6, 1.6, 120, 'a', { a: 0.35 });
      g.l([-3, -3, 0], [3, 3, 0], 'g', { d: 1, a: 0.4 }); g.l([-3, 3, 0], [3, -3, 0], 'g', { d: 1, a: 0.4 });
      /* the area swept from the origin is t ÷ 2 for both curves */
      const H = [[0, 0, 0]]; for (let i = 0; i <= 30; i++) { const u = (t * i) / 30; H.push([s * Math.cosh(u), s * Math.sinh(u), 0]); } g.face(H, 'a', 0.18);
      const Cq = [[0, 0, -0.01]]; for (let i = 0; i <= 30; i++) { const u = (t * i) / 30; Cq.push([s * Math.cos(u), s * Math.sin(u), -0.01]); } g.face(Cq, 'b', 0.16);
      const p = [s * ch, s * sh, 0]; g.pt(p, 'a', 4.5); g.l(p, [s * ch, 0, 0], 'c', { d: 1 }); g.tx(add(p, [0.25, 0.25, 0]), `(cosh ${N(t)}, sinh ${N(t)})`, 'a', { size: 12, al: 'l' });
      /* cosh and sinh against t, on a wall behind */
      const fr = FX.frame({ x: [-2, 2], y: [-4, 4], w: 2.4, h: 2.6, at: [3.6, 0.6, -2.2], c: [0, 0, 0] }); g.axes(fr, { lab: { x: 't', y: '' }, num: false });
      g.cv((u) => fr.M(u, Math.cosh(u)), -2, 2, 60, 'c', { w: 1.2 }); g.cv((u) => fr.M(u, Math.sinh(u)), -2, 2, 60, 'd', { w: 1.2 }); g.pt(fr.M(t, ch), 'c', 3.5); g.pt(fr.M(t, sh), 'd', 3.5);
      g.tx(fr.M(2.2, Math.cosh(2) - 0.6), 'cosh', 'c', { size: 11, al: 'l' }); g.tx(fr.M(2.2, Math.sinh(2) - 1.2), 'sinh', 'd', { size: 11, al: 'l' });
    },
    tform(g, S) {
      const th = rad(S.P.th), R = 2, A = [-R, 0, 0], Pp = [R * Math.cos(th), R * Math.sin(th), 0], t = Math.tan(th / 2), T = [0, R * t, 0];
      g.ring([0, 0, 0], [0, 0, 1], R, 'a', { w: 1.5 }, 96); g.l([-2.8, 0, 0], [2.8, 0, 0], 'g', { a: 0.5 }); g.l([0, -3.2, 0], [0, 3.2, 0], 'b', { a: 0.8 });
      g.l(A, Math.abs(t) < 2 ? Pp : T, 'c', { w: 1.3 }); if (Math.abs(t * R) < 3.2) g.l(A, T, 'c', { w: 1.3 });
      g.pt(A, 'g', 4); g.pt(Pp, 'a', 4.5); if (Math.abs(t * R) < 3.2) { g.pt(T, 'b', 4.5); g.tx(add(T, [0.3, 0, 0]), `t = ${N(t, 3)}`, 'b', { size: 12, al: 'l' }); }
      g.l([0, 0, 0], Pp, 'ink', { a: 0.6 }); g.cv((u) => [0.5 * Math.cos(u), 0.5 * Math.sin(u), 0], 0, th, 24, 'a'); g.cv((u) => add(A, [0.6 * Math.cos(u), 0.6 * Math.sin(u), 0]), 0, th / 2, 16, 'c');
      g.tx([0.75 * Math.cos(th / 2), 0.75 * Math.sin(th / 2), 0], 'θ', 'a', { it: 1 }); g.tx(add(A, [0.85 * Math.cos(th / 4), 0.85 * Math.sin(th / 4), 0]), 'θ/2', 'c', { size: 11 });
    },
    phasor(g, S) {
      const P = S.P, x = rad(moving(S, 'x', 45, 720)), R = Math.hypot(P.a, P.b), al = Math.atan2(P.b, P.a), sc = 2.2 / Math.max(2.2, R), U = 4 * PI, k = 0.36, x0 = -0.5;
      S.mem.x = x;
      /* a sin x + b cos x is the height of two arrows added nose to tail: a along angle x, b a quarter turn ahead */
      const C = [-2.5, 0, 0], v1 = [P.a * sc * Math.cos(x), P.a * sc * Math.sin(x), 0], v2 = [-P.b * sc * Math.sin(x), P.b * sc * Math.cos(x), 0], p1 = add(C, v1), tip = add(p1, v2);
      g.ring(C, [0, 0, 1], R * sc, 'g', { a: 0.45, d: 1 }, 72); g.l(add(C, [-R * sc - 0.2, 0, 0]), add(C, [R * sc + 0.2, 0, 0]), 'g', { a: 0.4 });
      g.ar(C, p1, 'a', { w: 1.6 }); g.ar(p1, tip, 'b', { w: 1.6 }); g.ar(C, tip, 'c', { w: 2.1 });
      g.tx(add(C, scl(v1, 0.5)), 'a', 'a', { it: 1, dy: -11 }); g.tx(add(p1, scl(v2, 0.5)), 'b', 'b', { it: 1, dx: 11 }); g.tx(add(C, scl(sub(tip, C), 1.15)), 'R', 'c', { it: 1 });
      /* the height of the tip, drawn out against x: one sine wave of height R, the sum of the two dashed waves */
      const W = (f) => (u) => [x0 + k * u, sc * f(u), 0];
      g.l([x0, 0, 0], [x0 + k * U + 0.3, 0, 0], 'g', { a: 0.6 }); [R, -R].forEach((h) => { g.l([x0 - 0.1, h * sc, 0], [x0 + 0.1, h * sc, 0], 'g', {}); g.tx([x0 - 0.2, h * sc, 0], (h > 0 ? '' : '−') + N(R, 2), 'g', { size: 10, al: 'r' }); });
      [180, 360, 540, 720].forEach((d) => g.tx([x0 + k * rad(d), -0.28, 0], d + '°', 'g', { size: 10 }));
      g.cv(W((u) => P.a * Math.sin(u)), 0, U, 160, 'a', { a: 0.5, d: 1 }); g.cv(W((u) => P.b * Math.cos(u)), 0, U, 160, 'b', { a: 0.5, d: 1 });
      g.cv(W((u) => R * Math.sin(u + al)), 0, U, 200, 'c', { a: 0.22 }); g.cv(W((u) => R * Math.sin(u + al)), 0, x, Math.max(2, Math.ceil(x * 16)), 'c', { w: 2 });
      g.tx([x0 + k * U, R * sc + 0.35, 0], 'R sin(x + α)', 'c', { size: 12, al: 'r' });
      const wp = W((u) => R * Math.sin(u + al))(x); g.l(tip, wp, 'c', { d: 1, a: 0.5 }); g.pt(wp, 'c', 4.5); g.pt(tip, 'c', 3.5);
    },
    radian(g, S) {
      const P = S.P, th = P.th, r = P.r, O = [0, 0, 0];
      g.ring(O, [0, 0, 1], r, 'g', { a: 0.5 }, 96); g.l(O, [r, 0, 0], 'a', { w: 1.5 }); g.l(O, [r * Math.cos(th), r * Math.sin(th), 0], 'a', { w: 1.5 });
      const sec = [O]; for (let i = 0; i <= 48; i++) sec.push([r * Math.cos((th * i) / 48), r * Math.sin((th * i) / 48), 0]); g.face(sec, 'a', 0.14);
      g.cv((t) => [r * Math.cos(t), r * Math.sin(t), 0], 0, th, 64, 'c', { w: 2.2 });
      /* the arc, straightened out, standing beside the circle: as long as θ radii */
      const base = [r + 0.9, -2.2, 0], hk = 0.42; g.l(base, add(base, [0, r * th * hk, 0]), 'c', { w: 2.2 }); for (let k = 1; k <= Math.floor(th); k++) { g.l(add(base, [-0.14, r * k * hk, 0]), add(base, [0.14, r * k * hk, 0]), 'a', {}); g.tx(add(base, [-0.3, r * (k - 0.5) * hk, 0]), `${k}`, 'a', { size: 10, al: 'r' }); }
      g.tx(add(base, [0.3, r * th * hk, 0]), `arc = ${N(r * th, 2)}`, 'c', { size: 12, al: 'l' }); g.tx(add(base, [0, -0.3, 0]), 'radii', 'a', { size: 11 });
      g.cv((t) => [0.4 * Math.cos(t), 0.4 * Math.sin(t), 0], 0, th, 24, 'ink'); g.tx([0.65 * Math.cos(th / 2), 0.65 * Math.sin(th / 2), 0], 'θ', 'ink', { it: 1 });
    },
    lhop(g, S) {
      const c = S.P.c, F = { sin: [(t) => Math.sin(t), (t) => t, 1], cos: [(t) => 1 - Math.cos(t), (t) => t * t, 0.5], exp: [(t) => Math.exp(t) - 1, (t) => t, 1] }[c], t = Math.max(0.02, S.P.t - (S.playing ? (S.t * 0.3) % 2 : 0));
      /* the point (g(t), f(t)) with t as depth: the slope of the line to it from the origin is f ÷ g, and it settles on f′ ÷ g′ */
      const s = 1.2, W = (u) => [F[1](u) * s * (c === 'cos' ? 0.8 : 1), F[0](u) * s * (c === 'cos' ? 1.6 : 1), -u * 0.9];
      g.l([-0.4, 0, 0], [3.2, 0, 0], 'g', { a: 0.5 }); g.l([0, -0.4, 0], [0, 3, 0], 'g', { a: 0.5 }); g.tx([3.4, 0, 0], 'g(t)', 'g', { size: 11 }); g.tx([0, 3.2, 0], 'f(t)', 'g', { size: 11 });
      g.cv(W, 0.001, 2.2, 120, 'a', { a: 0.6 }); g.cv((u) => [W(u)[0], W(u)[1], 0], 0.001, 2.2, 120, 'a', { w: 1.6 });
      const q = [W(t)[0], W(t)[1], 0]; g.pt(q, 'c', 4.5); g.l([0, 0, 0], scl(q, 2.4 / (len(q) || 1)), 'c', { w: 1.3 }); g.l(q, W(t), 'g', { d: 1, a: 0.5 }); g.pt(W(t), 'a', 3.5);
      S.mem.t = t; S.mem.F = F;
    }
  };
  const HR = {
    trig(S) { const th = S.mem.th || 0, d = Math.round(deg(th)) % 360, ex = Math.abs(deg(th) - Math.round(deg(th))) < 0.5 && EXACT[d]; return `θ = ${N(deg(th), 0)}° = ${N(th, 3)} rad · sin θ = ${ex ? ex[0] + ' = ' : ''}${N(Math.sin(th), 4)} (the height) · cos θ = ${ex ? ex[1] + ' = ' : ''}${N(Math.cos(th), 4)} (across) · tan θ = ${ex ? ex[2] + (ex[2] === 'undefined' ? '' : ' = ' + N(Math.tan(th), 4)) : Math.abs(Math.cos(th)) < 1e-6 ? 'undefined' : N(Math.tan(th), 4)} · seen from the side, the spiral is the sine wave`; },
    polar(S) { const P = S.P, f = (t) => POLAR[P.c](t, P), tc = S.mem.tc || 0, A = 0.5 * FX.calc.simpson((t) => f(t) ** 2, 0, tc); return `${I('r')} = ${{ rose: N(P.a) + ' cos ' + P.n + 'θ', card: N(P.a) + '(1 + cos θ)', lima: N(P.a) + ' + ' + N(P.b) + ' cos θ', spiral: N(P.a / 4) + 'θ', circ: N(2 * P.a) + ' cos θ' }[P.c]} · at θ = ${N(deg(tc), 0)}°, ${I('r')} = ${N(f(tc), 3)} · area swept = ½∫${I('r')}² dθ = ${N(A, 3)}`; },
    param(S) { const P = S.P, t = S.mem.t1 || 0, F = (u) => PARAM[P.c](u, P), d = FX.calc.deriv((u) => F(u)[0], t), e = FX.calc.deriv((u) => F(u)[1], t); return `${PARAMEQ[P.c](P)} · at ${I('t')} = ${N(t, 2)}: d${I('y')}/d${I('x')} = (d${I('y')}/d${I('t')}) ÷ (d${I('x')}/d${I('t')}) = ${Math.abs(d) < 1e-6 ? 'vertical' : N(e / d, 3)} · the depth is ${I('t')}`; },
    hyper(S) { const t = S.P.t, c = Math.cosh(t), s = Math.sinh(t); return `cosh ${N(t)} = ${N(c, 4)}, sinh ${N(t)} = ${N(s, 4)} · cosh² − sinh² = ${N(c * c - s * s, 6)} = 1, so the point is on ${I('x')}² − ${I('y')}² = 1 · the shaded area is ${I('t')} ÷ 2 = ${N(t / 2, 3)}, like the circle's sector`; },
    tform(S) { const th = rad(S.P.th), t = Math.tan(th / 2); return `${I('t')} = tan(θ/2) = ${N(t, 4)} · sin θ = 2${I('t')} ÷ (1 + ${I('t')}²) = ${N((2 * t) / (1 + t * t), 4)} · cos θ = (1 − ${I('t')}²) ÷ (1 + ${I('t')}²) = ${N((1 - t * t) / (1 + t * t), 4)} · the angle at the edge is half the angle at the centre`; },
    phasor(S) { const P = S.P, R = Math.hypot(P.a, P.b), al = Math.atan2(P.b, P.a), x = S.mem.x || 0; return `${N(P.a)} sin ${I('x')} + ${N(P.b)} cos ${I('x')} = ${N(R, 3)} sin(${I('x')} + ${N(deg(al), 1)}°) · ${I('R')} = √(${N(P.a)}² + ${N(P.b)}²) = ${N(R, 3)}, tan α = ${N(P.b)} ÷ ${N(P.a)} · at ${I('x')} = ${N(deg(x), 0)}°: ${N(P.a * Math.sin(x) + P.b * Math.cos(x), 3)} · largest value ${N(R, 3)}`; },
    radian(S) { const P = S.P; return `θ = ${N(P.th, 2)} rad = ${N(deg(P.th), 1)}° · arc length ${I('s')} = ${I('r')}θ = ${N(P.r * P.th, 3)} · sector area ½${I('r')}²θ = ${N(0.5 * P.r * P.r * P.th, 3)} · one radian is the angle whose arc is one radius long`; },
    lhop(S) { const t = S.mem.t || 1, F = S.mem.F; if (!F) return ''; return `At ${I('t')} = ${N(t, 3)}: ${I('f')} ÷ ${I('g')} = ${N(F[0](t) / F[1](t), 5)} → the limit ${N(F[2], 3)} = ${I('f')}′(0) ÷ ${I('g')}′(0)${S.P.c === 'cos' ? ' after a second differentiation' : ''} · near 0 the curve leaves the origin along a straight line`; }
  };

  /* ---------- surfaces z = f(x, y) ---------- */
  FX.def('surf', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        cone: [['a', 'centre <i>a</i>', -2, 2, 0.1, 0.5], ['b', 'centre <i>b</i>', -2, 2, 0.1, -0.5], ['r', 'radius <i>r</i>', 0.5, 3, 0.1, 2], ['ph', 'tangent at', 0, 360, 5, 40, '°']],
        modz: [['b', '<i>b</i>', -4, 4, 0.1, -2], ['c', '<i>c</i>', -3, 6, 0.1, 2]],
        lp: [['p', 'profit on <i>x</i>', 0, 10, 0.5, 3], ['q', 'profit on <i>y</i>', 0, 10, 0.5, 4]],
        bivar: [['m1', 'mean of X', -2, 2, 0.1, 0.5], ['s1', 'sd of X', 0.3, 2, 0.1, 1], ['m2', 'mean of Y', -2, 2, 0.1, -0.3], ['s2', 'sd of Y', 0.3, 2, 0.1, 0.8], ['s', 'X + Y below', -4, 4, 0.1, 1]]
      }[m] || [];
    },
    view: (sc) => ({ yaw: 0.55, pitch: 0.5, r: 4.4 }),
    build(g, S) { SU[S.o.m](g, S); },
    read(S) { return SUR[S.o.m](S); }
  });
  const LP = { cons: [[1, 1, 8], [2, 1, 12], [0, 1, 6]] };
  const lpVerts = () => {
    const lines = LP.cons.concat([[-1, 0, 0], [0, -1, 0]]), V = [];
    for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const [a1, b1, c1] = lines[i], [a2, b2, c2] = lines[j], D = a1 * b2 - a2 * b1; if (Math.abs(D) < 1e-9) continue; const x = (c1 * b2 - c2 * b1) / D, y = (a1 * c2 - a2 * c1) / D; if (lines.every(([a, b, c]) => a * x + b * y <= c + 1e-9)) V.push([x, y]); }
    const cx = V.reduce((s, p) => s + p[0], 0) / V.length, cy = V.reduce((s, p) => s + p[1], 0) / V.length; return V.filter((p, i) => V.findIndex((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-6) === i).sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx));
  };
  const SU = {
    cone(g, S) {
      const P = S.P, k = 0.62, W = (x, y, h) => [x * k, -1.6 + h * k, -y * k], cnt = W(P.a, P.b, 0);
      for (let x = -4; x <= 4; x++) g.l(W(x, -4, 0), W(x, 4, 0), 'h', { a: 0.5 }); for (let y = -4; y <= 4; y++) g.l(W(-4, y, 0), W(4, y, 0), 'h', { a: 0.5 });
      /* the cone z = distance from the centre: every level circle is a circle equation */
      for (let i = 0; i < 24; i++) { const t = (i * TAU) / 24; g.l(W(P.a, P.b, 0), W(P.a + 4 * Math.cos(t), P.b + 4 * Math.sin(t), 4), 'a', { a: 0.16 }); }
      for (let h = 1; h <= 4; h++) g.cv((t) => W(P.a + h * Math.cos(t), P.b + h * Math.sin(t), h), 0, TAU, 64, 'a', { a: 0.22 });
      g.cv((t) => W(P.a + P.r * Math.cos(t), P.b + P.r * Math.sin(t), P.r), 0, TAU, 80, 'c', { w: 1.6 }); g.cv((t) => W(P.a + P.r * Math.cos(t), P.b + P.r * Math.sin(t), 0), 0, TAU, 80, 'c', { w: 2 });
      const ph = rad(P.ph), Q = [P.a + P.r * Math.cos(ph), P.b + P.r * Math.sin(ph)]; g.l(cnt, W(Q[0], Q[1], 0), 'b', { w: 1.3 }); const tg = [-Math.sin(ph), Math.cos(ph)]; g.l(W(Q[0] - 2 * tg[0], Q[1] - 2 * tg[1], 0), W(Q[0] + 2 * tg[0], Q[1] + 2 * tg[1], 0), 'd', { w: 1.4 });
      g.pt(cnt, 'b', 4.5); g.pt(W(Q[0], Q[1], 0), 'd', 4); for (let i = 0; i < 4; i++) { const t = (i * PI) / 2 + 0.3; g.l(W(P.a + P.r * Math.cos(t), P.b + P.r * Math.sin(t), 0), W(P.a + P.r * Math.cos(t), P.b + P.r * Math.sin(t), P.r), 'c', { d: 1, a: 0.4 }); }
      g.tx(add(W(4.4, 0, 0), [0, 0, 0]), 'x', 'g', { it: 1 }); g.tx(W(0, 4.5, 0), 'y', 'g', { it: 1 });
    },
    modz(g, S) {
      const P = S.P, k = 0.7, cap = 4, W = (x, y, h) => [x * k, -1.4 + h * k * 0.55, -y * k], mod = (x, y) => { const re = x * x - y * y + P.b * x + P.c, im = 2 * x * y + P.b * y; return Math.min(cap, Math.hypot(re, im)); };
      for (let i = -4; i <= 4; i += 0.5) { g.cv((y) => W(i, y, mod(i, y)), -3, 3, 48, 'a', { a: 0.32 }); }
      for (let j = -3; j <= 3; j += 0.5) { g.cv((x) => W(x, j, mod(x, j)), -4, 4, 60, 'a', { a: 0.32 }); }
      g.l(W(-4, 0, 0), W(4, 0, 0), 'g', { a: 0.7 }); g.l(W(0, -3, 0), W(0, 3, 0), 'g', { a: 0.7 }); g.tx(W(4.4, 0, 0), 'real', 'g', { size: 11 }); g.tx(W(0, 3.4, 0), 'imaginary', 'g', { size: 11 });
      /* the ordinary graph y = p(x) stands on the real axis */
      g.cv((x) => { const y = x * x + P.b * x + P.c; return Math.abs(y) < cap ? [x * k, -1.4 + y * k * 0.55, 0] : null; }, -4, 4, 120, 'c', { w: 1.8 });
      const D = P.b * P.b - 4 * P.c, rt = D >= 0 ? [[(-P.b + Math.sqrt(D)) / 2, 0], [(-P.b - Math.sqrt(D)) / 2, 0]] : [[-P.b / 2, Math.sqrt(-D) / 2], [-P.b / 2, -Math.sqrt(-D) / 2]];
      rt.forEach(([x, y]) => { if (Math.abs(x) <= 4 && Math.abs(y) <= 3) { g.pt(W(x, y, 0), 'e', 5); g.tx(add(W(x, y, 0), [0.2, -0.25, 0]), y ? `${N(x, 2)} ${y > 0 ? '+' : '−'} ${N(Math.abs(y), 2)}i` : N(x, 2), 'e', { size: 12, al: 'l' }); } });
      S.mem.rt = rt; S.mem.D = D;
    },
    lp(g, S) {
      const P = S.P, k = 0.5, W = (x, y, h) => [-2.6 + x * k, -1.8 + h, 2 - y * k], V = lpVerts(), val = (p) => P.p * p[0] + P.q * p[1], vmax = Math.max(...V.map(val)) || 1, hk = 2.4 / Math.max(1, P.p * 6 + P.q * 6);
      for (let x = 0; x <= 10; x++) g.l(W(x, 0, 0), W(x, 10, 0), 'h', { a: 0.4 }); for (let y = 0; y <= 10; y++) g.l(W(0, y, 0), W(10, y, 0), 'h', { a: 0.4 });
      g.ar(W(0, 0, 0), W(10.6, 0, 0), 'g', {}); g.ar(W(0, 0, 0), W(0, 10.6, 0), 'g', {}); g.tx(W(11.1, 0, 0), 'x', 'g', { it: 1 }); g.tx(W(0, 11.1, 0), 'y', 'g', { it: 1 });
      LP.cons.forEach(([a, b, c]) => { const pts = []; for (let x = 0; x <= 10; x += 0.25) { const y = b ? (c - a * x) / b : null; if (b && y >= 0 && y <= 10) pts.push(W(x, y, 0)); } if (!b) pts.push(W(c / a, 0, 0), W(c / a, 10, 0)); g.pl(pts, 'g', { a: 0.6 }); });
      const poly0 = V.map((p) => W(p[0], p[1], 0)); g.face(poly0, 'b', 0.16); g.pl(poly0, 'b', { close: 1, w: 1.5 });
      /* the objective as a roof over the region: its highest corner is the answer */
      const roof = V.map((p) => W(p[0], p[1], val(p) * hk)); g.face(roof, 'a', 0.12); g.pl(roof, 'a', { close: 1, w: 1.3 }); V.forEach((p, i) => g.l(poly0[i], roof[i], 'a', { d: 1, a: 0.5 }));
      const best = V.reduce((b, p) => (val(p) > val(b) + 1e-9 ? p : b), V[0]); g.pt(W(best[0], best[1], val(best) * hk), 'c', 5.5); g.pt(W(best[0], best[1], 0), 'c', 4.5);
      /* the objective line through the best corner */
      if (P.q) { const pts = []; for (let x = 0; x <= 10; x += 0.25) { const y = (vmax - P.p * x) / P.q; if (y >= 0 && y <= 10) pts.push(W(x, y, 0)); } g.pl(pts, 'c', { d: 1 }); }
      S.mem.best = best; S.mem.V = V;
    },
    bivar(g, S) {
      const P = S.P, k = 0.75, f = (x, y) => FX.s.npdf(x, P.m1, P.s1) * FX.s.npdf(y, P.m2, P.s2), hmax = f(P.m1, P.m2), W = (x, y, h) => [x * k, -1.6 + (h / hmax) * 2.6, -y * k];
      for (let x = -4; x <= 4; x += 0.4) g.cv((y) => W(x, y, f(x, y)), -4, 4, 48, x + 0 < 99 ? 'a' : 'a', { a: 0.3 }); for (let y = -4; y <= 4; y += 0.4) g.cv((x) => W(x, y, f(x, y)), -4, 4, 48, 'a', { a: 0.3 });
      /* the line x + y = s on the floor, and the slice of the surface above it */
      g.cv((x) => { const y = P.s - x; return Math.abs(y) <= 4 ? W(x, y, 0) : null; }, -4, 4, 40, 'c', { w: 1.8 }); g.cv((x) => { const y = P.s - x; return Math.abs(y) <= 4 ? W(x, y, f(x, y)) : null; }, -4, 4, 60, 'c', { w: 1.4 });
      g.l(W(-4.2, 0, 0), W(4.2, 0, 0), 'g', { a: 0.6 }); g.l(W(0, -4.2, 0), W(0, 4.2, 0), 'g', { a: 0.6 }); g.tx(W(4.5, 0, 0), 'x', 'g', { it: 1 }); g.tx(W(0, 4.5, 0), 'y', 'g', { it: 1 });
    }
  };
  const SUR = {
    cone(S) { const P = S.P; return `(${FX.xm(P.a, I('x'))})² + (${FX.xm(P.b, I('y'))})² = ${N(P.r * P.r)} · centre (${N(P.a)}, ${N(P.b)}), radius ${N(P.r)} · it is the slice of the cone ${I('z')} = distance from the centre at height ${N(P.r)} · the tangent (violet) is at right angles to the radius`; },
    modz(S) { const P = S.P, rt = S.mem.rt || [], D = S.mem.D; return `${I('p')}(${I('z')}) = ${poly([[1, 'z²'], [P.b, 'z'], [P.c, '']])} · the surface is |${I('p')}(${I('z')})| over the complex plane · ${D > 1e-9 ? 'two real roots: the graph crosses the axis' : D > -1e-9 ? 'a repeated root' : `no real roots, but it touches down at ${N(rt[0][0], 2)} ± ${N(Math.abs(rt[0][1]), 2)}i, a conjugate pair`}`; },
    lp(S) { const P = S.P, b = S.mem.best, V = S.mem.V || []; if (!b) return ''; return `Maximise ${I('P')} = ${N(P.p)}${I('x')} + ${N(P.q)}${I('y')} subject to ${I('x')} + ${I('y')} ≤ 8, 2${I('x')} + ${I('y')} ≤ 12, ${I('y')} ≤ 6, ${I('x')}, ${I('y')} ≥ 0 · corners: ${V.map((p) => `(${N(p[0])}, ${N(p[1])}) → ${N(P.p * p[0] + P.q * p[1])}`).join(', ')} · best at (${N(b[0])}, ${N(b[1])})`; },
    bivar(S) { const P = S.P, m = P.m1 + P.m2, sd = Math.sqrt(P.s1 ** 2 + P.s2 ** 2); return `X + Y is normal with mean ${N(m, 2)} and variance ${N(P.s1 ** 2, 2)} + ${N(P.s2 ** 2, 2)} = ${N(sd * sd, 3)} (variances add) · P(X + Y < ${N(P.s)}) = Φ(${N((P.s - m) / sd, 3)}) = ${N(FX.s.Phi((P.s - m) / sd), 4)}`; }
  };

  /* ---------- differential equations ---------- */
  const DEQ = {
    ky: { f: (x, y, k) => k * y, eq: (k) => `d${I('y')}/d${I('x')} = ${N(k)}${I('y')}`, sol: (k) => `${I('y')} = ${I('A')}e<sup>${N(k)}${I('x')}</sup>` },
    x: { f: (x, y, k) => k * x, eq: (k) => `d${I('y')}/d${I('x')} = ${N(k)}${I('x')}`, sol: (k) => `${I('y')} = ${N(k / 2)}${I('x')}² + ${I('c')}` },
    circ: { f: (x, y) => (Math.abs(y) < 1e-3 ? NaN : -x / y), eq: () => `d${I('y')}/d${I('x')} = −${I('x')} ÷ ${I('y')}`, sol: () => `${I('x')}² + ${I('y')}² = ${I('c')}: circles` },
    lin: { f: (x, y, k) => k * (x - y), eq: (k) => `d${I('y')}/d${I('x')} = ${N(k)}(${I('x')} − ${I('y')})`, sol: (k) => `${I('y')} = ${I('x')} − ${N(1 / k, 2)} + ${I('A')}e<sup>−${N(k)}${I('x')}</sup>` },
    logi: { f: (x, y, k) => k * y * (1 - y / 3), eq: (k) => `d${I('y')}/d${I('x')} = ${N(k)}${I('y')}(1 − ${I('y')}/3)`, sol: () => 'logistic growth, levelling off at 3' }
  };
  const rk4 = (f, x, y, h) => { const k1 = f(x, y), k2 = f(x + h / 2, y + (h * k1) / 2), k3 = f(x + h / 2, y + (h * k2) / 2), k4 = f(x + h, y + h * k3); return y + (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6; };
  const solve = (f, x0, y0, x1, n = 120) => { const out = [[x0, y0]]; let y = y0; const h = (x1 - x0) / n; for (let i = 0; i < n; i++) { y = rk4(f, x0 + i * h, y, h); if (!isFinite(y) || Math.abs(y) > 50) break; out.push([x0 + (i + 1) * h, y]); } return out; };
  FX.def('de', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        field: [['y0', 'start at <i>y</i>(0) =', -3, 3, 0.1, 1], ['k', '<i>k</i>', 0.2, 2, 0.1, (sc.o || {}).k0 || 0.6]],
        euler: [['h', 'step <i>h</i>', 0.05, 1, 0.05, 0.5], ['X', 'up to <i>x</i> =', 0.5, 2.5, 0.1, 2]],
        osc: [['g', 'damping γ', 0, 2.5, 0.05, 0.25], ['w', 'natural ω', 0.5, 3, 0.05, 1.5], ['F', 'push strength', 0, 2, 0.1, 0], ['W', 'push frequency', 0.2, 3, 0.05, 1.5]]
      }[m] || [];
    },
    ch(sc) { return (sc.o || {}).m === 'field' ? [['eq', 'Equation', [['ky', 'dy/dx = ky'], ['x', 'dy/dx = kx'], ['lin', 'k(x − y)'], ['circ', '−x ÷ y'], ['logi', 'logistic']], (sc.o || {}).eq || 'ky']] : []; },
    view: (sc) => ({ yaw: (sc.o || {}).m === 'osc' ? 0.7 : 0.45, pitch: 0.28, r: 4.6, at: [0, 0, (sc.o || {}).m === 'field' ? -0.8 : 0] }),
    anim: true,
    build(g, S) { DE[S.o.m](g, S); },
    read(S) { return DR[S.o.m](S); }
  });
  const DE = {
    field(g, S) {
      const P = S.P, Q = DEQ[P.eq], f = (x, y) => Q.f(x, y, P.k), fr = FX.frame({ x: [-4, 4], y: [-3, 3], w: 7.6, h: 5.7 }), M = fr.M;
      g.axes(fr, { num: false });
      for (let x = -3.5; x <= 3.5; x += 0.5) for (let y = -2.5; y <= 2.5; y += 0.5) { const m = f(x, y); if (!isFinite(m)) continue; const d = 0.17 / Math.hypot(1, m); g.l(M(x - d, y - m * d), M(x + d, y + m * d), 'g', { a: 0.6 }); }
      /* other starting values, one behind another: the family of solutions as a surface */
      for (let i = -6; i <= 6; i++) { const y0 = i * 0.5, z = (y0 - P.y0) * -0.32; [[0, 4], [0, -4]].forEach(([a, b]) => { const pts = solve(f, a, y0, b, 80).filter(([, y]) => Math.abs(y) <= 3).map(([x, y]) => [M(x, y)[0], M(x, y)[1], z]); g.pl(pts, 'a', { a: 0.16 }); }); }
      [[0, 4], [0, -4]].forEach(([a, b]) => g.pl(solve(f, a, P.y0, b, 160).filter(([, y]) => Math.abs(y) <= 3).map(([x, y]) => M(x, y)), 'c', { w: 1.8 }));
      g.pt(M(0, P.y0), 'c', 4.5);
    },
    euler(g, S) {
      const P = S.P, f = (x, y) => y, fr = FX.frame({ x: [0, 2.6], y: [0, 14], w: 6.4, h: 5 }), M = fr.M, ex = (x) => Math.exp(x);
      g.grid(fr, 'xy'); g.axes(fr, { lab: { x: 'x', y: 'y' } });
      g.cv((x) => M(x, ex(x)), 0, 2.6, 80, 'a', { w: 1.6 });
      let x = 0, y = 1; const pts = [[x, y]]; while (x < P.X - 1e-9) { const h = Math.min(P.h, P.X - x); y = y + h * f(x, y); x += h; pts.push([x, y]); }
      pts.forEach((p, i) => { if (i) { const q = pts[i - 1]; g.l(M(q[0], q[1]), M(p[0], p[1]), 'c', { w: 1.6 }); g.l(M(p[0], q[1]), M(p[0], p[1]), 'c', { d: 1, a: 0.4 }); g.l(M(q[0], q[1]), M(p[0], q[1]), 'c', { d: 1, a: 0.4 }); } g.pt(M(p[0], p[1]), 'c', 3.5); });
      /* each step's error, standing up behind */
      pts.forEach((p) => g.l([M(p[0], p[1])[0], M(p[0], p[1])[1], -1.2], [M(p[0], ex(p[0]))[0], M(p[0], ex(p[0]))[1], -1.2], 'e', { w: 2, a: 0.7 }));
      S.mem.y = y;
    },
    osc(g, S) {
      const P = S.P, T = 14, n = 700, h = T / n, kx = 0.5, ky = 1.6, kz = 0.85;
      let x = 1.2, v = 0; const pts = [[0, x, v]];
      for (let i = 0; i < n; i++) { const t = i * h, acc = (xx, vv, tt) => -2 * P.g * vv - P.w * P.w * xx + P.F * Math.cos(P.W * tt); const k1x = v, k1v = acc(x, v, t), k2x = v + (h / 2) * k1v, k2v = acc(x + (h / 2) * k1x, v + (h / 2) * k1v, t + h / 2), k3x = v + (h / 2) * k2v, k3v = acc(x + (h / 2) * k2x, v + (h / 2) * k2v, t + h / 2), k4x = v + h * k3v, k4v = acc(x + h * k3x, v + h * k3v, t + h); x += (h / 6) * (k1x + 2 * k2x + 2 * k3x + k4x); v += (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v); pts.push([t + h, x, v]); }
      const W = (p) => [-3.4 + p[0] * kx, p[1] * ky, p[2] * kz * -1], tNow = (S.t * 2) % T, idx = Math.min(n, Math.floor(tNow / h));
      g.pl(pts.map(W), 'a', { a: 0.3 }); g.pl(pts.slice(0, idx + 1).map(W), 'a', { w: 1.6 });
      g.pl(pts.map((p) => [W(p)[0], W(p)[1], -2.2]), 'b', { a: 0.6 }); g.pl(pts.map((p) => [-3.9, W(p)[1], W(p)[2]]), 'c', { a: 0.6 });
      g.l([-3.4, 0, -2.2], [3.8, 0, -2.2], 'g', { a: 0.6 }); g.tx([3.9, 0.2, -2.2], 't', 'g', { it: 1 }); g.tx([-3.9, 1.9, 0], 'phase plane (x, v)', 'c', { size: 11 }); g.tx([0, 1.9, -2.2], 'x against t', 'b', { size: 11 });
      const p = W(pts[idx]); g.pt(p, 'c', 4.5); g.l(p, [p[0], p[1], -2.2], 'g', { d: 1, a: 0.4 }); g.l(p, [-3.9, p[1], p[2]], 'g', { d: 1, a: 0.4 });
    }
  };
  const DR = {
    field(S) { const P = S.P, Q = DEQ[P.eq], f = (x, y) => Q.f(x, y, P.k), y2 = solve(f, 0, P.y0, 2, 200).pop(); return `${Q.eq(P.k)} · general solution ${Q.sol(P.k)} · each short line is the gradient there; the orange curve follows them from (0, ${N(P.y0)})${y2 && y2[0] > 1.99 ? ` and reaches ${I('y')} = ${N(y2[1], 3)} at ${I('x')} = 2` : ''}`; },
    euler(S) { const P = S.P, ex = Math.exp(P.X), y = S.mem.y; return `d${I('y')}/d${I('x')} = ${I('y')}, ${I('y')}(0) = 1 · Euler: ${I('y')}<sub>n+1</sub> = ${I('y')}<sub>n</sub> + ${I('h')}${I('y')}<sub>n</sub> · at ${I('x')} = ${N(P.X)}: estimate ${N(y, 4)}, exact e<sup>${N(P.X)}</sup> = ${N(ex, 4)}, error ${N(ex - y, 4)} · halve ${I('h')} and the error roughly halves`; },
    osc(S) { const P = S.P, g = P.g, w = P.w; const reg = g < w - 1e-6 ? `under-damped: it swings, dying away (γ < ω)` : Math.abs(g - w) < 1e-6 ? 'critically damped: back to rest fastest, with no swing' : 'over-damped: it creeps back without swinging'; return `${I('x')}″ + ${N(2 * g)}${I('x')}′ + ${N(w * w)}${I('x')} = ${N(P.F)} cos ${N(P.W)}${I('t')} · ${reg}${P.F > 0 ? ` · pushed near ${N(Math.sqrt(Math.max(0, w * w - 2 * g * g)), 2)} rad/s it swings most: resonance` : ''} · the spiral is (${I('t')}, ${I('x')}, ${I('v')})`; }
  };

  /* ---------- sequences and series ---------- */
  const TAY = {
    exp: { f: Math.exp, d: (k, a) => Math.exp(a), name: 'e<sup>x</sup>', R: '∞' }, sin: { f: Math.sin, d: (k, a) => Math.sin(a + (k * PI) / 2), name: 'sin x', R: '∞' }, cos: { f: Math.cos, d: (k, a) => Math.cos(a + (k * PI) / 2), name: 'cos x', R: '∞' },
    ln1: { f: (x) => (x > -1 ? Math.log(1 + x) : NaN), d: (k, a) => (k === 0 ? Math.log(1 + a) : ((k % 2 ? 1 : -1) * fact(k - 1)) / Math.pow(1 + a, k)), name: 'ln(1 + x)', R: '1' },
    geo: { f: (x) => (x < 1 ? 1 / (1 - x) : NaN), d: (k, a) => fact(k) / Math.pow(1 - a, k + 1), name: '1 ÷ (1 − x)', R: '1' },
    root: { f: (x) => (x > -1 ? Math.sqrt(1 + x) : NaN), d: (k, a) => { let c = 1; for (let i = 0; i < k; i++) c *= 0.5 - i; return c * Math.pow(1 + a, 0.5 - k); }, name: '√(1 + x)', R: '1' }
  };
  const fact = (n) => { let v = 1; for (let i = 2; i <= n; i++) v *= i; return v; };
  FX.def('seq', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        ap: [['a', 'first term <i>a</i>', -5, 10, 0.5, 2], ['d', 'difference <i>d</i>', -3, 4, 0.5, 1.5], ['n', 'terms', 1, 12, 1, 8]],
        gp: [['a', 'first term <i>a</i>', 0.5, 8, 0.5, 6], ['r', 'ratio <i>r</i>', -1.5, 1.5, 0.05, 0.6], ['n', 'terms', 1, 12, 1, 10]],
        quad: [['a', '<i>a</i>', -1, 2, 0.5, 0.5], ['b', '<i>b</i>', -3, 3, 0.5, 1], ['c', '<i>c</i>', -3, 5, 0.5, 2], ['n', 'terms', 3, 9, 1, 7]],
        taylor: [['N', 'terms', 1, 12, 1, 3], ['x0', 'compare at <i>x</i> =', -2, 2.5, 0.05, 0.8], ['a', 'about <i>x</i> =', -1, 1.5, 0.1, 0]]
      }[m] || [];
    },
    ch(sc) { return (sc.o || {}).m === 'taylor' ? [['f', 'Function', [['exp', 'eˣ'], ['sin', 'sin x'], ['cos', 'cos x'], ['ln1', 'ln(1 + x)'], ['geo', '1 ÷ (1 − x)'], ['root', '√(1 + x)']], (sc.o || {}).f || 'exp']] : []; },
    vis(S) { return S.o.m === 'taylor' && !S.o.about ? ['N', 'x0'] : Object.keys(S.P); },
    view: (sc) => ({ yaw: 0.5, pitch: 0.3, r: 4.6, at: [0, 0, -0.6] }),
    build(g, S) { SQ[S.o.m](g, S); },
    read(S) { return SQR[S.o.m](S); }
  });
  const col3 = (g, x, h, z, col, w = 0.36, a = 0.18) => { if (Math.abs(h) < 1e-9) { g.l([x - w / 2, 0, z], [x + w / 2, 0, z], col, {}); return; } const lo = Math.min(0, h), hi = Math.max(0, h); g.box([x - w / 2, lo, z - w / 2], [x + w / 2, hi, z + w / 2], col, { w: 1.1 }); g.face([[x - w / 2, hi, z - w / 2], [x + w / 2, hi, z - w / 2], [x + w / 2, hi, z + w / 2], [x - w / 2, hi, z + w / 2]], col, a); };
  const SQ = {
    ap(g, S) {
      const P = S.P, u = (k) => P.a + (k - 1) * P.d, Sn = (k) => (k / 2) * (2 * P.a + (k - 1) * P.d), mu = Math.max(1, ...Array.from({ length: P.n }, (_, i) => Math.abs(u(i + 1)))), ms = Math.max(1, ...Array.from({ length: P.n }, (_, i) => Math.abs(Sn(i + 1)))), s = 6.4 / Math.max(P.n, 6);
      g.l([-3.6, -1.2, 0.6], [3.6, -1.2, 0.6], 'g', { a: 0.5 });
      for (let i = 1; i <= P.n; i++) { const x = -3.2 + (i - 0.5) * s; g.tx([x, -1.5, 0.6], String(i), 'g', { size: 10 }); }
      g.l([-3.6, -1.2, 0], [3.6, -1.2, 0], 'g', { a: 0.3 });
      for (let i = 1; i <= P.n; i++) { const x = -3.2 + (i - 0.5) * s; const h = (u(i) / mu) * 2.4; g.box([x - 0.18, -1.2 + Math.min(0, h), 0.42], [x + 0.18, -1.2 + Math.max(0, h), 0.78], 'a', {}); g.face([[x - 0.18, -1.2 + h, 0.42], [x + 0.18, -1.2 + h, 0.42], [x + 0.18, -1.2 + h, 0.78], [x - 0.18, -1.2 + h, 0.78]], 'a', 0.2); const hs = (Sn(i) / ms) * 3.2; g.box([x - 0.18, -1.2 + Math.min(0, hs), -1.4], [x + 0.18, -1.2 + Math.max(0, hs), -1.04], 'c', { a: 0.8 }); }
      g.tx([-3.8, -0.8, 0.6], 'terms', 'a', { size: 11, al: 'r' }); g.tx([-3.8, -0.8, -1.2], 'running total', 'c', { size: 11, al: 'r' });
    },
    gp(g, S) {
      const P = S.P, u = (k) => P.a * Math.pow(P.r, k - 1), Sn = (k) => (Math.abs(P.r - 1) < 1e-9 ? P.a * k : (P.a * (1 - Math.pow(P.r, k))) / (1 - P.r)), ms = Math.max(1, ...Array.from({ length: P.n }, (_, i) => Math.abs(Sn(i + 1))), Math.abs(P.r) < 1 ? Math.abs(P.a / (1 - P.r)) : 0), k = 3.2 / ms, s = 6.4 / Math.max(P.n, 6);
      g.l([-3.6, -1.2, 0.6], [3.6, -1.2, 0.6], 'g', { a: 0.5 });
      for (let i = 1; i <= P.n; i++) { const x = -3.2 + (i - 0.5) * s, h = u(i) * k * 0.9, hs = Sn(i) * k * 0.9; g.box([x - 0.18, -1.2 + Math.min(0, h), 0.42], [x + 0.18, -1.2 + Math.max(0, h), 0.78], 'a', {}); g.box([x - 0.18, -1.2 + Math.min(0, hs), -1.4], [x + 0.18, -1.2 + Math.max(0, hs), -1.04], 'c', { a: 0.8 }); g.tx([x, -1.5, 0.6], String(i), 'g', { size: 10 }); }
      if (Math.abs(P.r) < 1) { const Sinf = (P.a / (1 - P.r)) * k * 0.9; g.l([-3.6, -1.2 + Sinf, -1.22], [3.6, -1.2 + Sinf, -1.22], 'e', { d: 1, w: 1.4 }); g.tx([3.8, -1.2 + Sinf, -1.22], 'sum to infinity', 'e', { size: 11, al: 'l' }); }
      g.tx([-3.8, -0.8, 0.6], 'terms', 'a', { size: 11, al: 'r' }); g.tx([-3.8, -0.8, -1.2], 'running total', 'c', { size: 11, al: 'r' });
    },
    quad(g, S) {
      const P = S.P, u = (n) => P.a * n * n + P.b * n + P.c, vals = Array.from({ length: P.n }, (_, i) => u(i + 1)), d1 = vals.slice(1).map((v, i) => v - vals[i]), d2 = d1.slice(1).map((v, i) => v - d1[i]);
      const mx = Math.max(1, ...vals.map(Math.abs), ...d1.map(Math.abs)), k = 2.6 / mx, s = 6.4 / P.n;
      vals.forEach((v, i) => { const x = -3.2 + (i + 0.5) * s; col3(g, x, v * k, 1.2, 'a'); g.tx([x, -0.35, 1.6], String(i + 1), 'g', { size: 10 }); });
      d1.forEach((v, i) => col3(g, -3.2 + (i + 1) * s, v * k, -0.6, 'b', 0.3)); d2.forEach((v, i) => col3(g, -3.2 + (i + 1.5) * s, v * k, -2.4, 'c', 0.26));
      g.tx([-3.5, -0.3, 1.2], 'terms', 'a', { size: 11, al: 'r' }); g.tx([-3.5, -0.3, -0.6], '1st differences', 'b', { size: 11, al: 'r' }); g.tx([-3.5, -0.3, -2.4], '2nd differences', 'c', { size: 11, al: 'r' });
    },
    taylor(g, S) {
      const P = S.P, T = TAY[P.f], a = S.o.about ? P.a : 0, fr = FX.frame({ x: [-2.5, 3], y: [-3, 6], w: 7, h: 5 }), M = fr.M;
      const PN = (x, n) => { let s = 0; for (let k = 0; k <= n; k++) s += (T.d(k, a) / fact(k)) * Math.pow(x - a, k); return s; };
      g.grid(fr, 'xy'); g.axes(fr, {});
      const cur = (fn, col, op, z) => g.cv((x) => { const y = fn(x); return isFinite(y) && y > -3.3 && y < 6.3 ? [M(x, y)[0], M(x, y)[1], z] : null; }, -2.5, 3, 220, col, Object.assign({ jump: 1 }, op));
      for (let n = 0; n < P.N; n++) cur((x) => PN(x, n), 'a', { a: 0.15 + 0.03 * n }, -0.35 * (P.N - n));
      cur(T.f, 'ink', { d: 1, w: 1.3 }, 0); cur((x) => PN(x, P.N), 'c', { w: 1.8 }, 0);
      g.pt(M(a, T.f(a)), 'd', 4); g.l(M(P.x0, -3), M(P.x0, 6), 'g', { d: 1, a: 0.4 }); const y1 = PN(P.x0, P.N), y2 = T.f(P.x0); if (isFinite(y1) && y1 > -3 && y1 < 6) g.pt(M(P.x0, y1), 'c', 4); if (isFinite(y2) && y2 > -3 && y2 < 6) g.pt(M(P.x0, y2), 'ink', 3.5);
    }
  };
  const SQR = {
    ap(S) { const P = S.P, un = P.a + (P.n - 1) * P.d, Sn = (P.n / 2) * (2 * P.a + (P.n - 1) * P.d); return `${I('u')}<sub>n</sub> = ${I('a')} + (${I('n')} − 1)${I('d')}: ${I('u')}<sub>${P.n}</sub> = ${N(un)} · ${I('S')}<sub>n</sub> = ½${I('n')}(2${I('a')} + (${I('n')} − 1)${I('d')}) = ${N(Sn)} · the terms climb in equal steps; the totals curve`; },
    gp(S) { const P = S.P, un = P.a * Math.pow(P.r, P.n - 1), Sn = Math.abs(P.r - 1) < 1e-9 ? P.a * P.n : (P.a * (1 - Math.pow(P.r, P.n))) / (1 - P.r); return `${I('u')}<sub>n</sub> = ${I('ar')}<sup>n−1</sup>: ${I('u')}<sub>${P.n}</sub> = ${N(un, 4)} · ${I('S')}<sub>${P.n}</sub> = ${I('a')}(1 − ${I('r')}<sup>n</sup>) ÷ (1 − ${I('r')}) = ${N(Sn, 4)} · ${Math.abs(P.r) < 1 ? `|${I('r')}| < 1, so the totals settle at ${I('a')} ÷ (1 − ${I('r')}) = ${N(P.a / (1 - P.r), 4)}` : 'no sum to infinity: |' + I('r') + '| ≥ 1'}`; },
    quad(S) { const P = S.P; return `${I('u')}<sub>n</sub> = ${poly([[P.a, 'n²'], [P.b, 'n'], [P.c, '']])} · the second differences are all 2${I('a')} = ${N(2 * P.a)}, so the ${I('n')}² term is ${N(P.a)}${I('n')}² · take it away and what is left is linear`; },
    taylor(S) { const P = S.P, T = TAY[P.f], a = S.o.about ? P.a : 0; let s = 0; for (let k = 0; k <= P.N; k++) s += (T.d(k, a) / fact(k)) * Math.pow(P.x0 - a, k); const f = T.f(P.x0); return `${T.name} ${a ? 'about ' + I('x') + ' = ' + N(a) : 'by Maclaurin'}, up to the ${I('x')}<sup>${P.N}</sup> term · at ${I('x')} = ${N(P.x0)}: ${N(s, 5)} against ${isFinite(f) ? N(f, 5) : 'undefined'} · error ${isFinite(f) ? N(f - s, 5) : '–'} · ${T.R === '∞' ? 'valid for every ' + I('x') : 'valid only for |' + I('x') + (a ? ' − ' + N(a) : '') + '| < 1'}`; }
  };

  /* ---------- the Argand diagram ---------- */
  const cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], cdiv = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
  const cfmt = (z, dp = 2) => (Math.abs(z[1]) < 1e-9 ? N(z[0], dp) : Math.abs(z[0]) < 1e-9 ? `${N(z[1], dp)}i` : `${N(z[0], dp)} ${z[1] < 0 ? '−' : '+'} ${N(Math.abs(z[1]), dp)}i`);
  FX.def('cplx', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        pt: [['x', 'real part', -3, 3, 0.1, 2], ['y', 'imaginary part', -3, 3, 0.1, 1.5], ['t', 'carry it out', 0, 1, 0.01, 1]],
        mul: [['r1', '|z|', 0.5, 2, 0.05, 1.4], ['a1', 'arg z', -180, 180, 5, 30, '°'], ['r2', '|w|', 0.5, 2, 0.05, 1.5], ['a2', 'arg w', -180, 180, 5, 60, '°']],
        loci: [['ax', '<i>a</i> real', -2, 2, 0.1, 1], ['ay', '<i>a</i> imaginary', -2, 2, 0.1, 0.5], ['r', 'radius / angle', 0.3, 3, 0.05, 1.5]],
        roots: [['n', '<i>n</i>', 2, 9, 1, 5], ['R', '|w|', 0.2, 8, 0.1, 1], ['ph', 'arg w', -180, 180, 5, 0, '°']],
        sphere: [['c', 'line Re z =', -2, 2, 0.05, 0.75], ['s', 'turn the sphere', 0, 1, 0.01, 0.5]]
      }[m] || [];
    },
    ch(sc) { const m = (sc.o || {}).m; return m === 'pt' ? [['op', 'Do', [['conj', 'conjugate z̄'], ['neg', '−z'], ['iz', 'iz'], ['sq', 'z²']], 'conj']] : m === 'loci' ? [['lc', 'Locus', [['circ', '|z − a| = r'], ['arg', 'arg(z − a) = θ'], ['bis', '|z − a| = |z|']], 'circ']] : m === 'roots' ? [['rm', 'Show', [['roots', 'n-th roots of w'], ['pow', 'powers of z']], 'roots']] : m === 'sphere' ? [['sh', 'Shape', [['line', 'a line'], ['circ', 'a circle |z − 1| = 1.5']], 'line']] : []; },
    view: (sc) => ({ yaw: (sc.o || {}).m === 'sphere' ? 0.6 : 0.3, pitch: (sc.o || {}).m === 'sphere' ? 0.45 : 0.25, r: 4.4 }),
    build(g, S) { CX[S.o.m](g, S); },
    read(S) { return CXR[S.o.m](S); }
  });
  const argand = (g, R = 3.2, k = 1) => { for (let i = -3; i <= 3; i++) { g.l([i * k, -R, 0], [i * k, R, 0], 'h', { a: 0.5 }); g.l([-R, i * k, 0], [R, i * k, 0], 'h', { a: 0.5 }); } g.ar([-R, 0, 0], [R + 0.2, 0, 0], 'g', {}); g.ar([0, -R, 0], [0, R + 0.2, 0], 'g', {}); g.tx([R + 0.5, 0, 0], 'Re', 'g', { size: 12 }); g.tx([0, R + 0.5, 0], 'Im', 'g', { size: 12 }); };
  const CX = {
    pt(g, S) {
      const P = S.P, z = [P.x, P.y], k = 1, t = ease(P.t), Z = [z[0] * k, z[1] * k, 0]; argand(g);
      g.ar([0, 0, 0], Z, 'a', { w: 1.8 }); g.pt(Z, 'a', 4); g.tx(add(Z, [0.25, 0.25, 0]), 'z', 'a', { it: 1, bold: 1 });
      const r = Math.hypot(...z), th = Math.atan2(z[1], z[0]); g.cv((u) => [0.5 * Math.cos(u), 0.5 * Math.sin(u), 0], 0, th, 24, 'a', {});
      let img;
      if (P.op === 'conj') img = rot(Z, [1, 0, 0], PI * t, [0, 0, 0]);
      else if (P.op === 'neg') img = rot(Z, [0, 0, 1], PI * t, [0, 0, 0]);
      else if (P.op === 'iz') img = rot(Z, [0, 0, 1], (PI / 2) * t, [0, 0, 0]);
      else { const ang = th * (1 + t), rr = Math.pow(r, 1 + t); img = [rr * Math.cos(ang), rr * Math.sin(ang), 0]; g.cv((u) => { const a2 = th * (1 + u), r2 = Math.pow(r, 1 + u); return [r2 * Math.cos(a2), r2 * Math.sin(a2), 0]; }, 0, t, 40, 'c', { d: 1, a: 0.6 }); }
      if (Math.abs(img[0]) < 6 && Math.abs(img[1]) < 6) { g.ar([0, 0, 0], img, 'c', { w: 1.8 }); g.pt(img, 'c', 4); }
    },
    mul(g, S) {
      const P = S.P, z = [P.r1 * Math.cos(rad(P.a1)), P.r1 * Math.sin(rad(P.a1))], w = [P.r2 * Math.cos(rad(P.a2)), P.r2 * Math.sin(rad(P.a2))], zw = cm(z, w), k = 1; argand(g);
      const V = (c) => [c[0] * k, c[1] * k, 0]; g.ar([0, 0, 0], V(z), 'a', { w: 1.6 }); g.ar([0, 0, 0], V(w), 'b', { w: 1.6 }); g.ar([0, 0, 0], V(zw), 'c', { w: 2 });
      g.tx(add(V(z), [0.2, 0.2, 0]), 'z', 'a', { it: 1, bold: 1 }); g.tx(add(V(w), [0.2, 0.2, 0]), 'w', 'b', { it: 1, bold: 1 }); g.tx(add(V(zw), [0.25, 0.25, 0]), 'zw', 'c', { it: 1, bold: 1 });
      g.cv((u) => [0.6 * Math.cos(u), 0.6 * Math.sin(u), 0], 0, rad(P.a1), 20, 'a'); g.cv((u) => [0.8 * Math.cos(u), 0.8 * Math.sin(u), 0], rad(P.a1), rad(P.a1 + P.a2), 20, 'b'); g.cv((u) => [1 * Math.cos(u), 1 * Math.sin(u), 0.0], 0, rad(P.a1 + P.a2), 30, 'c', { a: 0.6 });
    },
    loci(g, S) {
      const P = S.P, A = [P.ax, P.ay, 0]; argand(g); g.pt(A, 'b', 4.5); g.tx(add(A, [0.2, -0.3, 0]), 'a', 'b', { it: 1 });
      if (P.lc === 'circ') { g.ring(A, [0, 0, 1], P.r, 'c', { w: 1.8 }, 96); for (let i = 0; i < 16; i++) { const t = (i * TAU) / 16; g.l(A, add(A, [2.6 * Math.cos(t), 2.6 * Math.sin(t), 2.6]), 'a', { a: 0.12 }); } g.ring(add(A, [0, 0, P.r]), [0, 0, 1], P.r, 'c', { a: 0.5, d: 1 }, 72); }
      else if (P.lc === 'arg') { const th = rad(P.r * 60 - 90); g.l(A, add(A, [4 * Math.cos(th), 4 * Math.sin(th), 0]), 'c', { w: 1.8 }); g.pt(A, 'b', 5, { ring: 1 }); g.cv((u) => add(A, [0.5 * Math.cos(u), 0.5 * Math.sin(u), 0]), 0, th, 20, 'c'); S.mem.th = th; }
      else { const O = [0, 0, 0], mid = scl(A, 0.5), d = norm([-A[1], A[0], 0]); g.pt(O, 'b', 4.5); g.l(add(mid, scl(d, -4)), add(mid, scl(d, 4)), 'c', { w: 1.8 }); g.l(O, A, 'g', { d: 1 }); }
    },
    roots(g, S) {
      const P = S.P; argand(g);
      if (P.rm === 'roots') { const R = Math.pow(P.R, 1 / P.n), sc = 1.6 / Math.max(1, R), pts = Array.from({ length: P.n }, (_, k) => { const a = (rad(P.ph) + k * TAU) / P.n; return [R * sc * Math.cos(a), R * sc * Math.sin(a), 0]; });
        g.ring([0, 0, 0], [0, 0, 1], R * sc, 'g', { a: 0.5, d: 1 }, 96); g.pl(pts, 'a', { close: 1, w: 1.5 }); pts.forEach((p, i) => { g.pt(p, 'c', 4.5); g.l([0, 0, 0], p, 'a', { a: 0.35 }); g.tx(add(p, scl(norm(p), 0.35)), 'z' + i, 'c', { size: 11 }); });
      }
      else { const r = 0.6 + P.R * 0.06, th = rad(P.ph || 40) || rad(40), pts = []; for (let k = 0; k <= P.n; k++) pts.push([Math.pow(r, k) * Math.cos(k * th) * 1.4, Math.pow(r, k) * Math.sin(k * th) * 1.4, -k * 0.3]); g.pl(pts, 'c', { w: 1.5 }); pts.forEach((p, k) => { g.pt(p, 'a', 3.5); g.l([0, 0, p[2]], p, 'a', { a: 0.3 }); g.tx(add(p, [0.2, 0.2, 0]), `z${k > 1 ? '<sup>' + k + '</sup>' : k ? '' : '⁰'}`.replace(/<\/?sup>/g, ''), 'a', { size: 10 }); }); S.mem.pr = [r, th]; }
    },
    sphere(g, S) {
      /* stereographic projection from the north pole of the unit sphere onto the complex plane; turning the sphere a half turn about the real axis sends z to 1/z */
      const P = S.P, k = 1.5, al = PI * ease(P.s), W = (X, Y, Z) => [X * k, Z * k, -Y * k];
      const toS = (x, y) => { const d = x * x + y * y + 1; return [(2 * x) / d, (2 * y) / d, (x * x + y * y - 1) / d]; }, fromS = (X, Y, Z) => (Z > 0.999 ? null : [X / (1 - Z), Y / (1 - Z)]), turn = ([X, Y, Z]) => [X, Y * Math.cos(al) - Z * Math.sin(al), Y * Math.sin(al) + Z * Math.cos(al)];
      for (let i = -3; i <= 3; i++) { g.l(W(i, -3, 0), W(i, 3, 0), 'h', { a: 0.45 }); g.l(W(-3, i, 0), W(3, i, 0), 'h', { a: 0.45 }); } g.ar(W(-3.2, 0, 0), W(3.4, 0, 0), 'g', {}); g.tx(W(3.7, 0, 0), 'Re', 'g', { size: 11 });
      for (let i = 1; i < 8; i++) { const th = (i * PI) / 8; g.cv((u) => W(...turn([Math.sin(th) * Math.cos(u), Math.sin(th) * Math.sin(u), Math.cos(th)])), 0, TAU, 48, 'g', { a: 0.25 }); }
      for (let j = 0; j < 8; j++) { const ph = (j * PI) / 8; g.cv((u) => W(...turn([Math.sin(u) * Math.cos(ph), Math.sin(u) * Math.sin(ph), Math.cos(u)])), 0, TAU, 48, 'g', { a: 0.25 }); }
      const shape = P.sh === 'line' ? (u) => [P.c, u] : (u) => [1 + 1.5 * Math.cos(u), 1.5 * Math.sin(u)], ur = P.sh === 'line' ? [-40, 40] : [0, TAU], m = 400;
      const spread = (u) => (P.sh === 'line' ? Math.sinh(u / 10) * 10 : u);
      g.cv((u) => { const [x, y] = shape(spread(u)); return Math.hypot(x, y) < 3.5 ? W(x, y, 0) : null; }, ur[0], ur[1], m, 'a', { w: 1.6, jump: 0.8 });
      g.cv((u) => { const [x, y] = shape(spread(u)); return W(...turn(toS(x, y))); }, ur[0], ur[1], m, 'c', { w: 1.6, jump: 0.5 });
      g.cv((u) => { const [x, y] = shape(spread(u)), q = fromS(...turn(toS(x, y))); return q && Math.hypot(q[0], q[1]) < 3.5 ? W(q[0], q[1], 0) : null; }, ur[0], ur[1], m, 'd', { w: 1.8, jump: 0.6 });
      g.pt(W(...turn([0, 0, 1])), 'e', 4); g.tx(add(W(...turn([0, 0, 1])), [0.2, 0.25, 0]), 'N', 'e', { size: 11 });
    }
  };
  const CXR = {
    pt(S) { const P = S.P, z = [P.x, P.y], r = Math.hypot(...z), th = Math.atan2(z[1], z[0]), img = { conj: [z[0], -z[1]], neg: [-z[0], -z[1]], iz: [-z[1], z[0]], sq: cm(z, z) }[P.op]; return `${I('z')} = ${cfmt(z)} · |${I('z')}| = ${N(r, 3)}, arg ${I('z')} = ${N(deg(th), 1)}° · ${{ conj: 'the conjugate is the reflection in the real axis (a half turn out of the page)', neg: '−' + I('z') + ' is a half turn about 0', iz: 'multiplying by i turns it a quarter turn', sq: I('z') + '² squares the length and doubles the angle' }[P.op]}: ${cfmt(img)}`; },
    mul(S) { const P = S.P, z = [P.r1 * Math.cos(rad(P.a1)), P.r1 * Math.sin(rad(P.a1))], w = [P.r2 * Math.cos(rad(P.a2)), P.r2 * Math.sin(rad(P.a2))], zw = cm(z, w); return `${I('zw')} = ${cfmt(zw)} · lengths multiply: ${N(P.r1)} × ${N(P.r2)} = ${N(P.r1 * P.r2, 3)} · angles add: ${P.a1}° + ${P.a2}° = ${P.a1 + P.a2}° · ${I('z')} ÷ ${I('w')} = ${cfmt(cdiv(z, w))}`; },
    loci(S) { const P = S.P; return P.lc === 'circ' ? `|${I('z')} − (${cfmt([P.ax, P.ay])})| = ${N(P.r)}: a circle, centre ${I('a')}, radius ${N(P.r)} · (${FX.xm(P.ax, I('x'))})² + (${FX.xm(P.ay, I('y'))})² = ${N(P.r * P.r, 3)} · the cone shows |${I('z')} − ${I('a')}| as a height` : P.lc === 'arg' ? `arg(${I('z')} − ${I('a')}) = ${N(deg(S.mem.th || 0), 0)}°: a half-line from ${I('a')} (the point itself is left out)` : `|${I('z')} − ${I('a')}| = |${I('z')}|: the perpendicular bisector of 0 and ${I('a')}`; },
    roots(S) { const P = S.P; if (P.rm === 'roots') { const R = Math.pow(P.R, 1 / P.n); return `${I('z')}<sup>${P.n}</sup> = ${N(P.R)}e<sup>${P.ph}°i</sup> has ${P.n} roots, all of size ${N(P.R)}<sup>1/${P.n}</sup> = ${N(R, 3)}, at ${N(P.ph / P.n, 1)}° + ${N(360 / P.n, 1)}°${I('k')}: a regular ${P.n}-gon · they add to 0`; } const [r, th] = S.mem.pr || [1, 0]; return `Powers of ${I('z')} = ${N(r, 2)}(cos ${N(deg(th), 0)}° + i sin ${N(deg(th), 0)}°): by de Moivre ${I('z')}<sup>k</sup> has size ${N(r, 2)}<sup>k</sup> and angle ${N(deg(th), 0)}${I('k')}° · ${r < 1 ? 'spiralling in' : 'spiralling out'}`; },
    sphere(S) { const P = S.P; if (P.sh === 'line') { const c = P.c; return `The line Re ${I('z')} = ${N(c)} (blue) lifted onto the sphere (orange), turned, and dropped back (violet). Turned a half turn it is ${Math.abs(c) < 1e-6 ? 'the imaginary axis again' : `the circle |${I('w')} − ${N(1 / (2 * c), 3)}| = ${N(1 / (2 * Math.abs(c)), 3)}`}: the image under ${I('w')} = 1/${I('z')}`; } return `The circle |${I('z')} − 1| = 1.5 goes through −0.5 and 2.5; under 1/${I('z')} it becomes the circle through −2 and 0.4: centre −0.8, radius 1.2`; }
  };

  /* ---------- matrices ---------- */
  const PRE2 = { rot: [0, -1, 1, 0], ref: [0, 1, 1, 0], enl: [2, 0, 0, 2], shear: [1, 1, 0, 1], stretch: [1, 0, 0, 2], sing: [1, 2, 0.5, 1] };
  FX.def('mat', {
    p(sc) {
      const m = (sc.o || {}).m;
      if (m === 'm3') return [['k', 'angle / factor', -180, 180, 5, 90], ['t', 'carry it out', 0, 1, 0.01, 1]];
      return [['a', '<i>a</i>', -3, 3, 0.5, 1], ['b', '<i>b</i>', -3, 3, 0.5, 1], ['c', '<i>c</i>', -3, 3, 0.5, 0], ['d', '<i>d</i>', -3, 3, 0.5, 1], ['t', 'carry it out', 0, 1, 0.01, 1]];
    },
    ch(sc) { const m = (sc.o || {}).m; return m === 'm3' ? [['ty', 'Matrix', [['rx', 'rotate about x'], ['ry', 'rotate about y'], ['rz', 'rotate about z'], ['refz', 'reflect in z = 0'], ['enl', 'enlarge'], ['sh', 'shear']], 'rz']] : m === 'm2' ? [['pre', 'Start from', [['rot', 'rotation 90°'], ['ref', 'reflect in y = x'], ['enl', 'enlarge ×2'], ['shear', 'shear'], ['stretch', 'stretch'], ['sing', 'singular']], (sc.o || {}).pre || 'shear']] : []; },
    onP(S, key) { if (key === 'pre' && PRE2[S.P.pre]) { const v = PRE2[S.P.pre]; S.P.a = v[0]; S.P.b = v[1]; S.P.c = v[2]; S.P.d = v[3]; return true; } return false; },
    init(S) { if (S.o.m === 'm2' && S.o.pre && !S.scene.p) { const v = PRE2[S.o.pre]; S.P.a = v[0]; S.P.b = v[1]; S.P.c = v[2]; S.P.d = v[3]; } },
    view: (sc) => ({ yaw: (sc.o || {}).m === 'm3' ? 0.6 : 0.25, pitch: (sc.o || {}).m === 'm3' ? 0.45 : 0.25, r: 4.4 }),
    build(g, S) {
      const P = S.P, t = ease(P.t);
      if (S.o.m === 'm3') {
        const th = rad(P.k), c = Math.cos(th * t), s = Math.sin(th * t), f = lerp(1, P.k / 60, t);
        const M = { rx: [[1, 0, 0], [0, c, -s], [0, s, c]], ry: [[c, 0, s], [0, 1, 0], [-s, 0, c]], rz: [[c, -s, 0], [s, c, 0], [0, 0, 1]], refz: [[1, 0, 0], [0, 1, 0], [0, 0, lerp(1, -1, t)]], enl: [[f, 0, 0], [0, f, 0], [0, 0, f]], sh: [[1, 0, P.k / 90 * t], [0, 1, 0], [0, 0, 1]] }[P.ty];
        const ap = (v) => { const r = [0, 1, 2].map((i) => M[i][0] * v[0] + M[i][1] * v[1] + M[i][2] * v[2]); return [r[0] * 1.9, r[2] * 1.9, -r[1] * 1.9]; };
        const fr = FX.frame({ x: [-2, 2], y: [-2, 2], z: [-2, 2], w: 6, h: 6, d: 6 }); g.axes(fr, { num: false, lab: { x: 'x', y: 'z', z: 'y' } });
        const C = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
        const w0 = (v) => [v[0] * 1.9, v[2] * 1.9, -v[1] * 1.9];
        E.forEach(([i, j]) => { g.l(w0(C[i]), w0(C[j]), 'g', { d: 1, a: 0.45 }); g.l(ap(C[i]), ap(C[j]), 'a', { w: 1.5 }); });
        [[1, 0, 0, 'e'], [0, 1, 0, 'b'], [0, 0, 1, 'c']].forEach(([x, y, z, col]) => g.ar([0, 0, 0], ap([x, y, z]), col, { w: 1.8 }));
        S.mem.M = M; return;
      }
      const A = [lerp(1, P.a, t), lerp(0, P.b, t), lerp(0, P.c, t), lerp(1, P.d, t)], ap = (x, y) => [A[0] * x + A[1] * y, A[2] * x + A[3] * y, 0], k = 0.75, W = (v) => [v[0] * k, v[1] * k, v[2]];
      for (let i = -3; i <= 3; i++) { g.l([i * k, -3 * k, -0.6], [i * k, 3 * k, -0.6], 'h', { a: 0.35 }); g.l([-3 * k, i * k, -0.6], [3 * k, i * k, -0.6], 'h', { a: 0.35 }); g.cv((u) => W(ap(i, u)), -3, 3, 2, 'a', { a: 0.35 }); g.cv((u) => W(ap(u, i)), -3, 3, 2, 'a', { a: 0.35 }); }
      const sq = [ap(0, 0), ap(1, 0), ap(1, 1), ap(0, 1)].map(W); g.face(sq, 'c', 0.22); g.pl(sq, 'c', { close: 1, w: 1.4 });
      g.ar([0, 0, 0], W(ap(1, 0)), 'e', { w: 2 }); g.ar([0, 0, 0], W(ap(0, 1)), 'b', { w: 2 });
      if (S.o.m === 'eigen') {
        g.cv((u) => W(ap(Math.cos(u), Math.sin(u))), 0, TAU, 96, 'd', { w: 1.4 }); g.ring([0, 0, -0.6], [0, 0, 1], k, 'g', { d: 1 }, 64);
        const tr = P.a + P.d, det = P.a * P.d - P.b * P.c, disc = tr * tr - 4 * det; S.mem.eig = disc >= 0 ? [(tr + Math.sqrt(disc)) / 2, (tr - Math.sqrt(disc)) / 2] : null;
        if (S.mem.eig) S.mem.eig.forEach((l) => { const v = Math.abs(P.b) > 1e-9 ? norm([P.b, l - P.a, 0]) : Math.abs(P.c) > 1e-9 ? norm([l - P.d, P.c, 0]) : (Math.abs(l - P.a) < 1e-9 ? [1, 0, 0] : [0, 1, 0]); g.l(W(scl(v, -4)), W(scl(v, 4)), 'c', { w: 1.6, d: 1 }); });
      }
    },
    read(S) {
      const P = S.P;
      if (S.o.m === 'm3') { const d = { rx: 1, ry: 1, rz: 1, refz: -1, enl: (P.k / 60) ** 3, sh: 1 }[P.ty]; return `${{ rx: `rotation of ${P.k}° about the ${I('x')}-axis`, ry: `rotation of ${P.k}° about the ${I('y')}-axis`, rz: `rotation of ${P.k}° about the ${I('z')}-axis`, refz: `reflection in the plane ${I('z')} = 0`, enl: `enlargement, scale factor ${N(P.k / 60, 2)}`, sh: 'shear: points move in the ' + I('x') + ' direction in proportion to their ' + I('z') }[P.ty]} · determinant ${N(d, 3)}: the cube's volume × ${N(Math.abs(d), 3)}${d < 0 ? ', turned inside out' : ''} · the arrows are where the unit vectors go: the columns`; }
      const det = P.a * P.d - P.b * P.c;
      let s = `(${N(P.a)} ${N(P.b)} ; ${N(P.c)} ${N(P.d)}) sends ${I('i')} to (${N(P.a)}, ${N(P.c)}) and ${I('j')} to (${N(P.b)}, ${N(P.d)}): its columns · determinant ${N(det)}: areas × ${N(Math.abs(det))}${det < 0 ? ', and the square is flipped over' : det === 0 ? ': everything is squashed onto a line, so no inverse' : ''}`;
      if (S.o.m === 'eigen') s += S.mem.eig ? ` · eigenvalues ${N(S.mem.eig[0], 3)} and ${N(S.mem.eig[1], 3)}: along the dashed lines vectors only stretch` : ' · no real eigenvalues: every direction turns';
      return s;
    }
  });
  /* ---------- conic sections: a double cone cut by a tilting plane ---------- */
  FX.def('conic', {
    p: [['b', 'tilt of the plane', 0, 85, 1, 40, '°'], ['c', 'height of the plane', -1, 1.5, 0.05, 0.6]],
    view: { yaw: 0.7, pitch: 0.25, r: 4.4 },
    build(g, S) {
      const al = rad(32), k = Math.tan(al), be = rad(S.P.b), tb = Math.tan(be), c = S.P.c, H = 2.6;
      for (let i = 0; i < 24; i++) { const t = (i * TAU) / 24; g.l([-H * k * Math.cos(t), -H, -H * k * Math.sin(t)], [H * k * Math.cos(t), H, H * k * Math.sin(t)], 'a', { a: 0.16 }); }
      [-H, -H / 2, H / 2, H].forEach((y) => g.ring([0, y, 0], [0, 1, 0], Math.abs(y) * k, 'a', { a: 0.3 }, 60));
      g.l([0, -H - 0.3, 0], [0, H + 0.3, 0], 'g', { d: 1, a: 0.5 });
      /* the plane y = c + x tan β, and the curve where it meets x² + z² = (k y)² */
      const pl = [[-3, c - 3 * tb, -2.4], [3, c + 3 * tb, -2.4], [3, c + 3 * tb, 2.4], [-3, c - 3 * tb, 2.4]].map((p) => [p[0], clamp(p[1], -4, 4), p[2]]);
      if (be < rad(84)) { g.face(pl, 'b', 0.08); g.pl(pl, 'b', { close: 1, a: 0.5 }); }
      [1, -1].forEach((sg) => g.cv((x) => { const y = c + x * tb, r2 = (k * y) ** 2 - x * x; if (r2 < 0 || Math.abs(y) > H) return null; return [x, y, sg * Math.sqrt(r2)]; }, -3, 3, 600, 'c', { w: 2, jump: 0.5 }));
      S.mem.e = Math.sin(be) / Math.cos(al);
    },
    read(S) { const e = S.mem.e || 0, name = e < 1e-3 ? 'a circle' : e < 0.98 ? 'an ellipse' : e < 1.02 ? 'a parabola' : 'a hyperbola (two branches, one on each cone)'; return `The cut is ${name} · eccentricity ${I('e')} = sin(tilt) ÷ cos(cone angle) = ${N(e, 3)} · ${I('e')} < 1 ellipse, ${I('e')} = 1 parabola (the plane parallel to the side), ${I('e')} > 1 hyperbola`; }
  });

  /* ---------- straight-line form: data on a curve, re-plotted with logarithms ---------- */
  FX.def('linz', {
    p: [['a', '<i>a</i>', 0.5, 5, 0.1, 2], ['n', 'power or base', 0.2, 3, 0.1, 1.6], ['u', 'take logs', 0, 1, 0.01, 0]],
    ch: [['md', 'Model', [['pow', 'y = a xⁿ'], ['exp', 'y = a bˣ']], 'pow']],
    view: { yaw: 0.3, pitch: 0.2, r: 4.4 },
    build(g, S) {
      const P = S.P, u = ease(P.u), xs = [1, 1.5, 2, 3, 4, 5, 6, 7], f = (x) => (P.md === 'pow' ? P.a * Math.pow(x, P.n) : P.a * Math.pow(P.n, x)), lg = Math.log10;
      const raw = xs.map((x) => [x, f(x)]), lgd = xs.map((x) => [P.md === 'pow' ? lg(x) : x, lg(f(x))]);
      const rx = [0, 7.5], ry = [0, Math.max(...raw.map((q) => q[1])) * 1.1], lx = P.md === 'pow' ? [0, 1] : [0, 7.5], ly = [Math.min(0, ...lgd.map((q) => q[1])) - 0.2, Math.max(...lgd.map((q) => q[1])) + 0.3];
      const W = (q0, q1) => { const a = [-3.4 + ((q0[0] - rx[0]) / (rx[1] - rx[0])) * 6.8, -2 + ((q0[1] - ry[0]) / (ry[1] - ry[0])) * 4], b = [-3.4 + ((q1[0] - lx[0]) / (lx[1] - lx[0])) * 6.8, -2 + ((q1[1] - ly[0]) / (ly[1] - ly[0])) * 4]; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.sin(PI * u) * 0.8]; };
      g.l([-3.4, -2, 0], [3.6, -2, 0], 'g', {}); g.l([-3.4, -2, 0], [-3.4, 2.2, 0], 'g', {}); g.tx([3.8, -2, 0], u > 0.5 ? (P.md === 'pow' ? 'lg x' : 'x') : 'x', 'g', { it: 1 }); g.tx([-3.4, 2.45, 0], u > 0.5 ? 'lg y' : 'y', 'g', { it: 1 });
      const pts = xs.map((_, i) => W(raw[i], lgd[i])); g.pl(pts, 'a', { w: 1.6 }); pts.forEach((p) => g.pt(p, 'c', 4));
      if (u > 0.98) { const a = pts[0], b = pts[pts.length - 1], d = sub(b, a); g.l(sub(a, scl(d, 0.12)), add(b, scl(d, 0.12)), 'c', { d: 1 }); }
    },
    read(S) { const P = S.P; return P.md === 'pow' ? `${I('y')} = ${N(P.a)}${I('x')}<sup>${N(P.n)}</sup> → lg ${I('y')} = lg ${N(P.a)} + ${N(P.n)} lg ${I('x')}: a straight line in lg ${I('x')} and lg ${I('y')}, gradient ${I('n')} = ${N(P.n)}, intercept lg ${I('a')} = ${N(Math.log10(P.a), 3)}` : `${I('y')} = ${N(P.a)} × ${N(P.n)}<sup>x</sup> → lg ${I('y')} = lg ${N(P.a)} + ${I('x')} lg ${N(P.n)}: straight in ${I('x')} and lg ${I('y')}, gradient lg ${I('b')} = ${N(Math.log10(P.n), 3)}`; }
  });
})();
