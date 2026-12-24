/* Elements — Explore scenes of shape and number (drawn by ../../../fresh-explore.js):
     shape   solids with their nets, similar solids, the space diagonal, the open box, volumes of revolution, bounds
     blocks  number made of cubes: (a + b)², (a + b)³, a² − b², ratio, percentages, fractions, powers of ten,
             the HCF and LCM lattice, Pascal's triangle, sums of r and r²
     geo     plane geometry turned in space: circle theorems, polygons, triangles, Pythagoras, lines and gradients,
             transformations (a reflection is a half turn out of the page), loci, the circle cut into sectors,
             constructions */
(function () {
  'use strict';
  const FX = window.FreshExplore; if (!FX) return;
  const { add, sub, scl, dot, cross, len, norm, rot } = FX.v, { clamp, lerp, ease, PI, TAU } = FX.m, N = FX.n, I = (s) => `<i>${s}</i>`;
  const quad = (g, q, col, a, o) => { g.face(q, col, a); g.pl(q, col, Object.assign({ close: 1 }, o)); };
  const deg = (r) => (r * 180) / PI, rad = (d) => (d * PI) / 180;
  const gcd = (a, b) => { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) [a, b] = [b, a % b]; return a || 1; };

  /* ---------- solids ---------- */
  FX.def('shape', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        solid: [['a', 'length / radius', 0.5, 4, 0.1, 2], ['b', 'width', 0.5, 4, 0.1, 1.5], ['h', 'height', 0.5, 4, 0.1, 2.5], ['u', 'open the net', 0, 1, 0.01, 0]],
        similar: [['k', 'scale factor <i>k</i>', 0.5, 3, 0.1, 2]],
        diag: [['l', 'length', 1, 6, 0.1, 4], ['w', 'width', 1, 5, 0.1, 3], ['h', 'height', 1, 5, 0.1, 2.5]],
        openbox: [['x', 'cut out <i>x</i>', 0.2, 5.8, 0.1, 1.5, 'cm'], ['u', 'fold up', 0, 1, 0.01, 1]],
        volrev: [['a', 'from', 0, 3, 0.1, 0.5], ['b', 'to', 0.5, 4, 0.1, 3], ['ph', 'turn', 0, 360, 5, 270, '°'], ['n', 'discs', 0, 16, 1, 6]],
        bounds: [['l', 'length', 2, 9, 1, 6, 'cm'], ['w', 'width', 2, 9, 1, 4, 'cm'], ['h', 'height', 2, 9, 1, 3, 'cm']]
      }[m] || [];
    },
    ch(sc) {
      const m = (sc.o || {}).m;
      if (m === 'solid') return [['sol', 'Solid', [['cuboid', 'cuboid'], ['cyl', 'cylinder'], ['cone', 'cone'], ['pyr', 'pyramid'], ['prism', 'prism'], ['sphere', 'sphere'], ['hemi', 'hemisphere']], (sc.o || {}).sol || 'cuboid']];
      if (m === 'similar') return [['sol', 'Solid', [['cone', 'cone'], ['cuboid', 'cuboid'], ['cyl', 'cylinder']], 'cone']];
      if (m === 'volrev') return [['f', 'Curve', [['sqrt', '√x'], ['lin', 'x ÷ 2'], ['sq', 'x² ÷ 4'], ['semi', '√(9 − x²)'], ['inv', '1 ÷ x'], ['sin', 'sin x']], (sc.o || {}).f || 'sqrt'], ['ax', 'About', [['x', 'x-axis'], ['y', 'y-axis']], 'x']];
      if (m === 'bounds') return [['acc', 'Measured to the nearest', [[1, '1 cm'], [0.5, '0.5 cm'], [0.1, '0.1 cm']], 1]];
      return [];
    },
    vis(S) { if (S.o.m !== 'solid') return Object.keys(S.P); const s = S.P.sol; return { cuboid: ['a', 'b', 'h', 'u'], cyl: ['a', 'h', 'u'], cone: ['a', 'h', 'u'], pyr: ['a', 'h'], prism: ['a', 'b', 'h'], sphere: ['a'], hemi: ['a'] }[s]; },
    view: (sc) => ({ yaw: 0.65, pitch: 0.42, r: (sc.o || {}).m === 'volrev' ? 4.6 : 4.2, at: [0, (sc.o || {}).m === 'openbox' ? -0.6 : 0, 0] }),
    build(g, S) { SH[S.o.m](g, S); },
    read(S) { return SR[S.o.m](S); }
  });
  const SH = {
    solid(g, S) {
      const P = S.P, s = P.sol, u = ease(P.u), y0 = -1.6;
      if (s === 'cuboid') {
        const k = 3.4 / Math.max(P.a + P.h, P.b + P.h, 2), l = P.a * k, w = P.b * k, h = P.h * k, x0 = -l / 2, z0 = -w / 2, ph = (PI / 2) * u;
        const base = [[x0, y0, z0], [x0 + l, y0, z0], [x0 + l, y0, z0 + w], [x0, y0, z0 + w]]; quad(g, base, 'a', 0.1, { w: 1.4 });
        /* each side turns down about its bottom edge; the top rides on the front side */
        const side = (p, q) => { const up = [0, h, 0], f = [p, q, add(q, up), add(p, up)], ax = sub(q, p); return f.map((v) => rot(v, ax, ph, p)); };
        [side(base[3], base[2]), side(base[1], base[0]), side(base[0], base[3]), side(base[2], base[1])].forEach((f) => quad(g, f, 'a', 0.07, { w: 1.3 }));
        const topF = [[x0, y0 + h, z0 + w], [x0 + l, y0 + h, z0 + w], [x0 + l, y0 + h, z0], [x0, y0 + h, z0]].map((v) => rot(rot(v, [1, 0, 0], ph, [0, y0 + h, z0 + w]), sub(base[2], base[3]), ph, base[3]));
        quad(g, topF, 'c', 0.08, { w: 1.3 });
      } else if (s === 'cyl' || s === 'cone') {
        const k = 2.5 / Math.max(2.2 * P.a, P.h, 1), r = P.a * k, h = P.h * k, L = Math.hypot(r, h), A = (r / L) * TAU, Q = [0, y0 + L, r + 0.02];
        /* a point on the side at angle th, a fraction t of the way up, and where it lands on the net */
        const surf = (th, t) => {
          const onS = s === 'cyl' ? [r * Math.sin(th), y0 + h * t, r * Math.cos(th)] : [r * (1 - t) * Math.sin(th), y0 + h * t, r * (1 - t) * Math.cos(th)];
          let flat; if (s === 'cyl') flat = [r * (th - PI), y0 + h * t, r + 0.02]; else { const a = (th / TAU) * A - A / 2, d = L * (1 - t); flat = [Q[0] + d * Math.sin(a), Q[1] - d * Math.cos(a), Q[2]]; }
          return [lerp(onS[0], flat[0], u), lerp(onS[1], flat[1], u), lerp(onS[2], flat[2], u)];
        };
        const t0 = 1e-4, t1 = TAU - 1e-4;
        for (let i = 0; i <= 12; i++) { const th = t0 + ((t1 - t0) * i) / 12; g.cv((t) => surf(th, t), 0, 1, 12, 'a', { a: 0.7 }); }
        g.cv((th) => surf(th, 0), t0, t1, 72, 'a', { w: 1.4 }); if (s === 'cyl') g.cv((th) => surf(th, 1), t0, t1, 72, 'a', { w: 1.4 });
        g.ring([0, y0, 0], [0, 1, 0], r, 'b', { a: 0.6 }, 60); if (s === 'cyl') g.ring([0, y0 + h, 0], [0, 1, 0], r, 'b', { a: 0.6 }, 60);
        if (u < 0.05) { g.l([0, y0, 0], [0, y0 + h, 0], 'g', { d: 1 }); g.l([0, y0, 0], [r, y0, 0], 'g', { d: 1 }); g.tx([0.18, y0 + h / 2, 0], 'h', 'g', { it: 1 }); g.tx([r / 2, y0 - 0.22, 0], 'r', 'g', { it: 1 }); if (s === 'cone') g.tx([r / 2 + 0.22, y0 + h / 2 + 0.2, 0], 'l', 'c', { it: 1 }); }
      } else if (s === 'pyr') {
        const k = 2.4 / Math.max(P.a, P.h), a = P.a * k, h = P.h * k, b = [[-a / 2, y0, -a / 2], [a / 2, y0, -a / 2], [a / 2, y0, a / 2], [-a / 2, y0, a / 2]], ap = [0, y0 + h, 0];
        quad(g, b, 'a', 0.1, { w: 1.4 }); b.forEach((p, i) => { g.l(p, ap, 'a', { w: 1.3 }); g.face([p, b[(i + 1) % 4], ap], 'a', 0.05); }); g.l([0, y0, 0], ap, 'g', { d: 1 }); g.tx([0.18, y0 + h / 2, 0], 'h', 'g', { it: 1 });
      } else if (s === 'prism') {
        const k = 2.4 / Math.max(P.a, P.b * 1.2, P.h), a = P.a * k, w = P.b * k * 1.2, h = P.h * k * 0.8, tri = [[-a / 2, y0, 0], [a / 2, y0, 0], [0, y0 + h, 0]], front = tri.map((p) => add(p, [0, 0, w / 2])), backT = tri.map((p) => add(p, [0, 0, -w / 2]));
        quad(g, front, 'c', 0.14, { w: 1.4 }); quad(g, backT, 'a', 0.06, { w: 1.4 }); front.forEach((p, i) => g.l(p, backT[i], 'a', { w: 1.3 })); g.tx([0, y0 + h / 3, w / 2 + 0.25], 'cross-section', 'c', { size: 11 });
      } else {
        const r = Math.min(P.a, 2.2) * (2.2 / Math.max(2.2, P.a)), c0 = s === 'sphere' ? [0, 0, 0] : [0, y0, 0];
        if (s === 'sphere') g.sph(c0, r, 'a', { a: 0.6 }, 9, 12);
        else { for (let i = 1; i < 6; i++) { const th = (i * PI) / 12; g.ring([0, y0 + r * Math.cos(th), 0], [0, 1, 0], r * Math.sin(th), 'a', { a: 0.6 }); } for (let j = 0; j < 12; j++) { const ph = (j * PI) / 6; g.cv((t) => [r * Math.cos(t) * Math.cos(ph), y0 + r * Math.sin(t), r * Math.cos(t) * Math.sin(ph)], 0, PI / 2, 24, 'a', { a: 0.6 }); } g.ring(c0, [0, 1, 0], r, 'b', { w: 1.4 }); g.face(Array.from({ length: 48 }, (_, i) => [r * Math.cos((i * TAU) / 48), y0, r * Math.sin((i * TAU) / 48)]), 'b', 0.08); }
        g.l(c0, add(c0, [r, 0, 0]), 'c', { w: 1.4 }); g.tx(add(c0, [r / 2, 0.22, 0]), 'r', 'c', { it: 1 });
      }
    },
    similar(g, S) {
      const P = S.P, k = P.k, s = P.sol, y0 = -1.8;
      const draw = (cx, sc, col) => {
        if (s === 'cone') { const r = 0.8 * sc, h = 1.6 * sc; g.ring([cx, y0, 0], [0, 1, 0], r, col, { w: 1.3 }); for (let i = 0; i < 10; i++) { const th = (i * TAU) / 10; g.l([cx + r * Math.cos(th), y0, r * Math.sin(th)], [cx, y0 + h, 0], col, { a: 0.5 }); } }
        else if (s === 'cyl') { const r = 0.6 * sc, h = 1.4 * sc; g.ring([cx, y0, 0], [0, 1, 0], r, col, { w: 1.3 }); g.ring([cx, y0 + h, 0], [0, 1, 0], r, col, { w: 1.3 }); for (let i = 0; i < 8; i++) { const th = (i * TAU) / 8; g.l([cx + r * Math.cos(th), y0, r * Math.sin(th)], [cx + r * Math.cos(th), y0 + h, r * Math.sin(th)], col, { a: 0.5 }); } }
        else { g.box([cx - 0.6 * sc, y0, -0.4 * sc], [cx + 0.6 * sc, y0 + 1.1 * sc, 0.4 * sc], col, { w: 1.3 }); }
      };
      draw(-2.6, 1, 'a'); draw(-2.6 + 1.6 + 0.9 * k, k, 'c');
      g.tx([-2.6, y0 - 0.35, 0], 'scale 1', 'a', { size: 12 }); g.tx([-1 + 0.9 * k, y0 - 0.35, 0], `scale ${N(k)}`, 'c', { size: 12 });
    },
    diag(g, S) {
      const P = S.P, sc = 3.6 / Math.max(P.l, P.w * 1.2, P.h * 1.3), l = P.l * sc, w = P.w * sc, h = P.h * sc, A = [-l / 2, -h / 2, -w / 2], C = [l / 2, -h / 2, w / 2], G = [l / 2, h / 2, w / 2];
      g.box(A, G, 'a', { w: 1.3 }); g.face([[A[0], A[1], A[2]], [C[0], C[1], A[2]], C, [A[0], A[1], C[2]]], 'a', 0.06);
      g.face([A, C, G], 'c', 0.16); g.l(A, C, 'b', { w: 1.6 }); g.l(C, G, 'b', { w: 1.6 }); g.l(A, G, 'c', { w: 2 });
      g.pt(A, 'c', 4); g.pt(G, 'c', 4); g.tx(add(A, [-0.25, -0.2, 0]), 'A', 'ink', { bold: 1 }); g.tx(add(G, [0.25, 0.2, 0]), 'G', 'ink', { bold: 1 });
      const th = Math.atan2(h, Math.hypot(l, w)), u = norm(sub(C, A)); g.cv((t) => add(A, add(scl(u, 0.8 * Math.cos(t)), [0, 0.8 * Math.sin(t), 0])), 0, th, 16, 'c'); g.tx(add(A, add(scl(u, 1.15), [0, 0.25, 0])), N(deg(th), 1) + '°', 'c', { size: 12 });
    },
    openbox(g, S) {
      const P = S.P, L = 12, x = Math.min(P.x, 5.9), k = 0.42, u = ease(P.u), y0 = -1.5, s = (L / 2) * k, c = x * k, ph = (PI / 2) * u;
      const inner = [[-s + c, y0, -s + c], [s - c, y0, -s + c], [s - c, y0, s - c], [-s + c, y0, s - c]]; quad(g, inner, 'a', 0.1, { w: 1.4 });
      for (let i = 0; i < 4; i++) {
        const p = inner[i], q = inner[(i + 1) % 4], ax = sub(q, p), outD = norm(cross([0, 1, 0], ax)), flap = [p, q, add(q, scl(outD, -c)), add(p, scl(outD, -c))].map((v) => rot(v, ax, -ph, p));
        quad(g, flap, 'a', 0.07, { w: 1.3 });
      }
      if (u < 0.5) for (let i = 0; i < 4; i++) { const p = inner[i], d1 = norm(sub(p, inner[(i + 1) % 4])), d2 = norm(sub(p, inner[(i + 3) % 4])); g.pl([p, add(p, scl(d1, c)), add(add(p, scl(d1, c)), scl(d2, c)), add(p, scl(d2, c))], 'e', { d: 1, a: 1 - u * 2 }); }
      /* the volume against x, on a board behind */
      const fr = FX.frame({ x: [0, 6], y: [0, 140], w: 2.8, h: 2.0, at: [2.2, 1.0, -2.4], c: [3, 70, 0] }), V = (t) => t * (L - 2 * t) ** 2;
      g.axes(fr, { lab: { x: 'x', y: 'V' }, tx: 2, ty: 50 }); g.cv((t) => fr.M(t, V(t)), 0, 6, 80, 'c', { w: 1.4 }); g.pt(fr.M(x, V(x)), 'c', 4.5); g.pt(fr.M(2, 128), 'd', 3); g.tx(add(fr.M(2, 128), [0, 0.25, 0]), 'max', 'd', { size: 11 });
    },
    volrev(g, S) {
      const P = S.P, fs = { sqrt: (x) => (x >= 0 ? Math.sqrt(x) : NaN), lin: (x) => x / 2, sq: (x) => (x * x) / 4, semi: (x) => (Math.abs(x) <= 3 ? Math.sqrt(9 - x * x) : NaN), inv: (x) => (x > 0.05 ? 1 / x : NaN), sin: (x) => Math.sin(x) }, f = fs[P.f];
      const a = Math.min(P.a, P.b - 0.1), b = Math.max(P.b, a + 0.1), ph = rad(P.ph), k = 1.05, O = [-1.8, -0.2, 0];
      const W = (x, y, z) => [O[0] + x * k, O[1] + y * k, O[2] + z * k];
      g.l(W(-0.5, 0, 0), W(4.4, 0, 0), 'g', { a: 0.7 }); g.l(W(0, -0.3, 0), W(0, 3.4, 0), 'g', { a: 0.7 }); g.tx(W(4.6, 0, 0), 'x', 'g', { it: 1 }); g.tx(W(0, 3.6, 0), 'y', 'g', { it: 1 });
      g.cv((x) => { const y = f(x); return isFinite(y) && y < 3.6 ? W(x, y, 0) : null; }, -0.3, 4.2, 120, 'a', { w: 1.8, jump: 1 });
      if (P.ax === 'x') {
        for (let i = 0; i <= 10; i++) { const x = a + ((b - a) * i) / 10, y = f(x); if (isFinite(y)) g.cv((t) => W(x, y * Math.cos(t), y * Math.sin(t)), 0, ph, 48, 'b', { a: 0.5 }); }
        for (let j = 0; j <= 8; j++) { const t = (ph * j) / 8; g.cv((x) => { const y = f(x); return isFinite(y) ? W(x, y * Math.cos(t), y * Math.sin(t)) : null; }, a, b, 40, 'b', { a: 0.45 }); }
        for (let i = 0; i < P.n; i++) { const x0 = a + ((b - a) * (i + 0.5)) / P.n, y = f(x0); if (isFinite(y)) { g.ring(W(x0, 0, 0), [1, 0, 0], y * k, 'c', { a: 0.8 }, 40); } }
      } else {
        for (let i = 0; i <= 10; i++) { const x = a + ((b - a) * i) / 10, y = f(x); if (isFinite(y)) g.cv((t) => W(x * Math.cos(t), y, x * Math.sin(t)), 0, ph, 48, 'b', { a: 0.5 }); }
        for (let j = 0; j <= 8; j++) { const t = (ph * j) / 8; g.cv((x) => { const y = f(x); return isFinite(y) ? W(x * Math.cos(t), y, x * Math.sin(t)) : null; }, a, b, 40, 'b', { a: 0.45 }); }
      }
      g.l(W(a, 0, 0), W(a, f(a) || 0, 0), 'c', { d: 1 }); g.l(W(b, 0, 0), W(b, f(b) || 0, 0), 'c', { d: 1 });
    },
    bounds(g, S) {
      const P = S.P, d = P.acc / 2, k = 0.5, bx = (l, w, h, col, o) => g.box([-(l * k) / 2, -1.6, -(w * k) / 2], [(l * k) / 2, -1.6 + h * k, (w * k) / 2], col, o);
      bx(P.l, P.w, P.h, 'a', { w: 1.5 }); bx(P.l - d, P.w - d, P.h - d, 'b', { d: 1 }); bx(P.l + d, P.w + d, P.h + d, 'e', { d: 1 });
      g.tx([0, -1.6 + (P.h + d) * k + 0.35, 0], `${P.l} × ${P.w} × ${P.h} cm, each ± ${N(d)} cm`, 'ink', { size: 12 });
    }
  };
  const SR = {
    solid(S) {
      const P = S.P, s = P.sol, a = P.a, b = P.b, h = P.h, L = Math.hypot(a, h), sl = Math.hypot(a / 2, h);
      const v = { cuboid: [a * b * h, 2 * (a * b + a * h + b * h), `${I('V')} = ${I('lwh')}`, `${I('A')} = 2(${I('lw')} + ${I('lh')} + ${I('wh')})`], cyl: [PI * a * a * h, 2 * PI * a * a + 2 * PI * a * h, `${I('V')} = π${I('r')}²${I('h')}`, `${I('A')} = 2π${I('r')}² + 2π${I('rh')}`],
        cone: [(PI * a * a * h) / 3, PI * a * a + PI * a * L, `${I('V')} = ⅓π${I('r')}²${I('h')}`, `${I('A')} = π${I('r')}² + π${I('rl')}, slant ${I('l')} = ${N(L, 2)}`], pyr: [(a * a * h) / 3, a * a + 2 * a * sl, `${I('V')} = ⅓ × base area × ${I('h')}`, 'surface = base + four triangles'],
        prism: [0.5 * a * (h * 0.8) * (b * 1.2), 0, `${I('V')} = area of cross-section × length`, ''], sphere: [(4 / 3) * PI * a ** 3, 4 * PI * a * a, `${I('V')} = ⁴⁄₃π${I('r')}³`, `${I('A')} = 4π${I('r')}²`], hemi: [(2 / 3) * PI * a ** 3, 3 * PI * a * a, `${I('V')} = ⅔π${I('r')}³`, `${I('A')} = 2π${I('r')}² + π${I('r')}² (the flat face)`] }[s];
      return `${v[2]} = ${N(v[0], 3)}${v[1] ? ` · ${v[3]} = ${N(v[1], 3)}` : ''}${(s === 'cuboid' || s === 'cyl' || s === 'cone') && P.u > 0.9 ? ' · opened out flat: the net' : ''}`;
    },
    similar(S) { const k = S.P.k; return `Lengths × ${N(k)} · areas × ${N(k)}² = ${N(k * k, 3)} · volumes × ${N(k)}³ = ${N(k ** 3, 3)}`; },
    diag(S) { const P = S.P, b = Math.hypot(P.l, P.w), d = Math.hypot(b, P.h); return `Across the base: √(${N(P.l)}² + ${N(P.w)}²) = ${N(b, 3)} · AG = √(${N(b, 3)}² + ${N(P.h)}²) = √(${N(P.l)}² + ${N(P.w)}² + ${N(P.h)}²) = ${N(d, 3)} · angle with the base tan⁻¹(${N(P.h)} ÷ ${N(b, 3)}) = ${N(deg(Math.atan2(P.h, b)), 1)}°`; },
    openbox(S) { const x = Math.min(S.P.x, 5.9), V = x * (12 - 2 * x) ** 2; return `From a 12 cm square: ${I('V')} = ${I('x')}(12 − 2${I('x')})² = ${N(V, 1)} cm³ · d${I('V')}/d${I('x')} = (12 − 2${I('x')})(12 − 6${I('x')}) = 0 at ${I('x')} = 2, the largest box: 128 cm³`; },
    volrev(S) {
      const P = S.P, fs = { sqrt: (x) => Math.sqrt(Math.max(0, x)), lin: (x) => x / 2, sq: (x) => (x * x) / 4, semi: (x) => Math.sqrt(Math.max(0, 9 - x * x)), inv: (x) => 1 / x, sin: (x) => Math.sin(x) }, f = fs[P.f], a = Math.min(P.a, P.b - 0.1), b = Math.max(P.b, a + 0.1);
      if (P.ax === 'x') { const V = PI * FX.calc.simpson((x) => f(x) ** 2, Math.max(a, P.f === 'inv' ? 0.05 : a), b); return `${I('V')} = π∫ ${I('y')}² d${I('x')} from ${N(a)} to ${N(b)} = ${N(V, 4)} · each disc has volume π${I('y')}² δ${I('x')}`; }
      const V = PI * FX.calc.simpson((x) => x * x * FX.calc.deriv(f, x), Math.max(a, 0.05), b); return `About the ${I('y')}-axis: ${I('V')} = π∫ ${I('x')}² d${I('y')} = ${N(Math.abs(V), 4)}`;
    },
    bounds(S) { const P = S.P, d = P.acc / 2, lo = (P.l - d) * (P.w - d) * (P.h - d), hi = (P.l + d) * (P.w + d) * (P.h + d); return `Lower bound ${N(P.l - d)} × ${N(P.w - d)} × ${N(P.h - d)} = ${N(lo, 3)} cm³ · upper bound ${N(P.l + d)} × ${N(P.w + d)} × ${N(P.h + d)} = ${N(hi, 3)} cm³ · each length can be up to ${N(d)} cm either way`; }
  };

  /* ---------- numbers made of cubes ---------- */
  const cube = (g, a, b, col, al = 0.12) => { g.box(a, b, col, { w: 1.1 }); g.face([[a[0], b[1], a[2]], [b[0], b[1], a[2]], [b[0], b[1], b[2]], [a[0], b[1], b[2]]], col, al); };
  const LIST = [12, 18, 20, 24, 30, 36, 40, 45, 50, 60, 72, 75, 90, 100, 120, 150, 180, 360];
  const fac = (n) => { const e = [0, 0, 0]; [2, 3, 5].forEach((p, i) => { while (n % p === 0) { n /= p; e[i]++; } }); return e; };
  const fmtF = (e) => [[2, e[0]], [3, e[1]], [5, e[2]]].filter(([, k]) => k).map(([p, k]) => (k > 1 ? `${p}<sup>${k}</sup>` : p)).join(' × ') || '1';
  FX.def('blocks', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        alg: [['a', '<i>a</i>', 1, 3, 0.5, 2], ['b', '<i>b</i>', 0.5, 2, 0.5, 1], ['e', 'pull apart', 0, 1, 0.01, 0.4]],
        ratio: [['a', 'parts A', 1, 6, 1, 3], ['b', 'parts B', 1, 6, 1, 2], ['c', 'parts C', 0, 6, 1, 0], ['k', 'each part', 1, 10, 1, 4]],
        percent: [['p', 'percentage', 0, 100, 1, 35, '%'], ['r', 'then change by', -50, 100, 5, 20, '%']],
        frac: [['n', 'numerator', 0, 20, 1, 3], ['d', 'denominator', 1, 20, 1, 8]],
        pow10: [['n', 'power of ten', -3, 6, 1, 3], ['A', 'times', 1, 9.9, 0.1, 4.2]],
        lattice: [['i', 'first number', 0, LIST.length - 1, 1, 5, '', (v) => LIST[v]], ['j', 'second number', 0, LIST.length - 1, 1, 10, '', (v) => LIST[v]]],
        pascal: [['n', 'row <i>n</i>', 0, 9, 1, 4]],
        sums: [['n', '<i>n</i>', 1, 9, 1, 5]]
      }[m] || [];
    },
    ch(sc) { const m = (sc.o || {}).m; return m === 'alg' ? [['id', 'Identity', [['sq', '(a + b)²'], ['cube', '(a + b)³'], ['diff', 'a² − b²']], (sc.o || {}).id || 'cube']] : m === 'sums' ? [['s', 'Sum', [['r', 'Σ r'], ['r2', 'Σ r²']], (sc.o || {}).s || 'r2']] : []; },
    view: (sc) => ({ yaw: 0.6, pitch: 0.5, r: (sc.o || {}).m === 'pascal' ? 4.6 : 4.2 }),
    build(g, S) { BK[S.o.m](g, S); },
    read(S) { return BR[S.o.m](S); }
  });
  const BK = {
    alg(g, S) {
      const P = S.P, a = P.a * 1.15, b = P.b * 1.15, e = P.e * 1.1, o0 = [-(a + b) / 2, -1.4, -(a + b) / 2];
      if (P.id === 'cube') {
        for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) {
          const lo = [i ? a : 0, j ? a : 0, k ? a : 0], hi = [i ? a + b : a, j ? a + b : a, k ? a + b : a], off = [(i * 2 - 1) * e * 0.5, (j * 2 - 1) * e * 0.5, (k * 2 - 1) * e * 0.5], nb = i + j + k;
          cube(g, add(add(o0, lo), off), add(add(o0, hi), off), ['a', 'b', 'c', 'e'][nb], 0.1);
        }
      } else if (P.id === 'sq') {
        const t = 0.25; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const lo = [i ? a : 0, 0, j ? a : 0], hi = [i ? a + b : a, t, j ? a + b : a], off = [(i * 2 - 1) * e * 0.5, i + j === 1 ? e * 0.6 : 0, (j * 2 - 1) * e * 0.5]; cube(g, add(add(o0, lo), off), add(add(o0, hi), off), ['a', 'b', 'e'][i + j], 0.14); }
      } else {
        /* a² − b²: the a by a square without its b by b corner; the strip moves round to make (a + b) by (a − b) */
        const t = 0.25, u = ease(P.e); cube(g, add(o0, [0, 0, 0]), add(o0, [a, t, a - b]), 'a', 0.14);
        /* the strip a − b by b turns a quarter turn as it moves */
        const c0 = [0, 0, a - b], strip = [[0, 0, 0], [a - b, 0, 0], [a - b, 0, b], [0, 0, b]], ctr = [(a - b) / 2, 0, b / 2], tgt = [a + b / 2, 0, (a - b) / 2];
        const placed = strip.map((p) => { const q = rot(sub(p, ctr), [0, 1, 0], (PI / 2) * u); return add(add(o0, [lerp(c0[0] + ctr[0], tgt[0], u), 0, lerp(c0[2] + ctr[2], tgt[2], u)]), q); });
        const top = placed.map((p) => add(p, [0, t, 0])); g.pl(placed, 'c', { close: 1 }); g.pl(top, 'c', { close: 1 }); placed.forEach((p, i) => g.l(p, top[i], 'c')); g.face(top, 'c', 0.14);
        g.pl([add(o0, [a - b, t + 0.01, a - b]), add(o0, [a, t + 0.01, a - b]), add(o0, [a, t + 0.01, a]), add(o0, [a - b, t + 0.01, a])], 'e', { d: 1, a: 1 - u });
      }
    },
    ratio(g, S) {
      const P = S.P, parts = [[P.a, 'a'], [P.b, 'c'], [P.c, 'b']], n = P.a + P.b + P.c, s = Math.min(0.85, 6.6 / n), hgt = Math.min(0.42, 3.2 / P.k);
      let x = -(n * s) / 2;
      parts.forEach(([cnt, col]) => { for (let i = 0; i < cnt; i++) { for (let k = 0; k < P.k; k++) cube(g, [x + 0.04, -1.6 + k * hgt, -0.5], [x + s - 0.04, -1.6 + (k + 1) * hgt - 0.03, 0.5], col, 0.16); x += s; } x += cnt ? 0.25 : 0; });
    },
    percent(g, S) {
      const P = S.P, s = 0.36, o0 = [-1.8 - 1.2, -1.2, -1.8];
      for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10, on = i < P.p, lo = add(o0, [c * s, 0, r * s]), hi = add(o0, [(c + 1) * s - 0.04, on ? 0.35 : 0.06, (r + 1) * s - 0.04]); if (on) cube(g, lo, hi, 'a', 0.2); else g.pl([lo, [hi[0], lo[1], lo[2]], [hi[0], lo[1], hi[2]], [lo[0], lo[1], hi[2]]], 'g', { close: 1, a: 0.4 }); }
      const m = 1 + P.r / 100, base = [2.4, -1.2, 0]; cube(g, base, add(base, [0.6, 2.4, 0.6]), 'g', 0.1); cube(g, add(base, [1, 0, 0]), add(base, [1.6, 2.4 * m, 0.6]), P.r >= 0 ? 'b' : 'e', 0.18);
      g.tx(add(base, [0.3, -0.3, 0.3]), '100%', 'g', { size: 11 }); g.tx(add(base, [1.3, -0.3, 0.3]), `${N(100 * m)}%`, P.r >= 0 ? 'b' : 'e', { size: 11 });
    },
    frac(g, S) {
      const P = S.P, d = P.d, n = Math.min(P.n, 20), L = 6.4, w = L / d, wholes = Math.ceil(Math.max(n, 1) / d);
      for (let k = 0; k < wholes; k++) { const y = 0.6 - k * 1.1; for (let i = 0; i < d; i++) { const on = k * d + i < n, x0 = -L / 2 + i * w; cube(g, [x0 + 0.02, y, -0.4], [x0 + w - 0.02, y + 0.5, 0.4], on ? 'a' : 'g', on ? 0.22 : 0.02); } }
      g.tx([-L / 2 - 0.3, 0.85, 0], '1 whole', 'g', { size: 11, al: 'r' });
    },
    pow10(g, S) {
      const P = S.P, n = P.n, u = 0.32;
      if (n >= 0) {
        /* 10ⁿ unit cubes: a rod, a slab, a cube, then rods, slabs and a cube of those */
        const dims = [[1, 1, 1], [10, 1, 1], [10, 1, 10], [10, 10, 10]][Math.min(n, 3)], sc = n > 3 ? 0.06 : u, S3 = n > 3 ? [[10, 1, 1], [10, 1, 10], [10, 10, 10]][n - 4] : [1, 1, 1];
        const sz = dims.map((v) => v * sc), gap = n > 3 ? 0.03 : 0, tot = S3.map((c, k) => c * (sz[k] + gap));
        for (let i = 0; i < S3[0]; i++) for (let j = 0; j < S3[1]; j++) for (let k = 0; k < S3[2]; k++) {
          const lo = [-tot[0] / 2 + i * (sz[0] + gap), -1.6 + j * (sz[1] + gap), -tot[2] / 2 + k * (sz[2] + gap)], hi = add(lo, sz);
          if (n <= 3) { g.box(lo, hi, 'a', { w: 1.3 }); for (let q = 1; q < dims[0]; q++) g.l([lo[0] + q * sc, hi[1], lo[2]], [lo[0] + q * sc, hi[1], hi[2]], 'a', { a: 0.35 }); for (let q = 1; q < dims[2]; q++) g.l([lo[0], hi[1], lo[2] + q * sc], [hi[0], hi[1], lo[2] + q * sc], 'a', { a: 0.35 }); for (let q = 1; q < dims[1]; q++) g.l([lo[0], lo[1] + q * sc, hi[2]], [hi[0], lo[1] + q * sc, hi[2]], 'a', { a: 0.35 }); }
          else g.box(lo, hi, 'a', { a: 0.55 });
        }
      } else {
        /* a unit cube cut into tenths, a tenth into hundredths, a hundredth into thousandths */
        const L = 2.6, lo = [-L / 2, -1.4, -L / 2]; g.box(lo, add(lo, [L, L, L]), 'g', { a: 0.6 });
        for (let q = 1; q < 10; q++) g.l(add(lo, [q * L / 10, L, 0]), add(lo, [q * L / 10, L, L]), 'g', { a: 0.3 });
        const sl = [L / 10, L, L], rd = [L / 10, L / 10, L], cb = [L / 10, L / 10, L / 10];
        cube(g, lo, add(lo, sl), n === -1 ? 'a' : 'g', n === -1 ? 0.25 : 0.05); if (n <= -2) cube(g, lo, add(lo, rd), n === -2 ? 'a' : 'g', n === -2 ? 0.3 : 0.06); if (n <= -3) cube(g, lo, add(lo, cb), 'a', 0.4);
      }
    },
    lattice(g, S) {
      const a = LIST[S.P.i], b = LIST[S.P.j], ea = fac(a), eb = fac(b), mx = ea.map((v, k) => Math.max(v, eb[k])), mn = ea.map((v, k) => Math.min(v, eb[k])), s = 1.25, o0 = [-2, -1.9, -1];
      const W = (e) => add(o0, [e[0] * s, e[1] * s, e[2] * s * 1.6]);
      for (let i = 0; i <= 3; i++) for (let j = 0; j <= 2; j++) for (let k = 0; k <= 1; k++) { const inA = i <= ea[0] && j <= ea[1] && k <= ea[2], inB = i <= eb[0] && j <= eb[1] && k <= eb[2], inL = i <= mx[0] && j <= mx[1] && k <= mx[2]; g.pt(W([i, j, k]), inA && inB ? 'c' : inA ? 'a' : inB ? 'b' : inL ? 'g' : 'h', inA && inB ? 4.2 : inL ? 3.2 : 2); }
      const bx = (e, col, o) => g.box(W([0, 0, 0]), W(e), col, o);
      bx(ea, 'a', { w: 1.2 }); bx(eb, 'b', { w: 1.2 }); bx(mn, 'c', { w: 2 }); bx(mx, 'g', { d: 1 });
      g.tx(add(W([3, 0, 0]), [0.4, -0.25, 0]), 'powers of 2 →', 'g', { size: 11, al: 'l' }); g.tx(add(W([0, 2, 0]), [-0.2, 0.4, 0]), 'powers of 3 ↑', 'g', { size: 11 }); g.tx(add(W([0, 0, 1]), [-0.3, -0.25, 0.3]), 'powers of 5', 'g', { size: 11, al: 'r' });
      g.pt(W(mn), 'c', 5.5); g.tx(add(W(mn), [0.25, 0.28, 0]), `HCF ${FX.lat.h(a, b)}`, 'c', { size: 12, al: 'l', bold: 1 }); g.pt(W(mx), 'd', 5.5); g.tx(add(W(mx), [0.25, 0.28, 0]), `LCM ${FX.lat.l(a, b)}`, 'd', { size: 12, al: 'l', bold: 1 });
    },
    pascal(g, S) {
      /* rows 0 to n as columns standing on a triangle; the newest row is lit and labelled */
      const n = S.P.n, s = 0.62, top = Math.max(1, FX.s.nCr(n, Math.floor(n / 2)));
      for (let r = 0; r <= n; r++) for (let k = 0; k <= r; k++) {
        const c = FX.s.nCr(r, k), x = (k - r / 2) * s, z = (r - n / 2) * s * 0.95, h = 0.12 + (c / top) * 2.6, on = r === n;
        cube(g, [x - 0.24, -1.6, z - 0.24], [x + 0.24, -1.6 + h, z + 0.24], on ? 'c' : 'a', on ? 0.25 : 0.06);
        if (on || r < 4) g.tx([x, -1.6 + h + 0.24, z], String(c), on ? 'c' : 'g', { size: on ? 12 : 10 });
      }
    },
    sums(g, S) {
      const n = S.P.n, s = 0.52;
      if (S.P.s === 'r') { for (let i = 1; i <= n; i++) for (let k = 0; k < i; k++) cube(g, [(i - n / 2 - 1) * s, -1.6 + k * s, -s / 2], [(i - n / 2) * s - 0.03, -1.6 + (k + 1) * s - 0.03, s / 2], i === n ? 'c' : 'a', 0.12);
        for (let i = 1; i <= n; i++) for (let k = i; k < n + 1; k++) g.box([(i - n / 2 - 1) * s, -1.6 + k * s, -s / 2], [(i - n / 2) * s - 0.03, -1.6 + (k + 1) * s - 0.03, s / 2], 'g', { a: 0.25, d: 1 }); }
      else for (let i = n; i >= 1; i--) { const y = -1.6 + (n - i) * s; for (let p = 0; p < i; p++) for (let q = 0; q < i; q++) cube(g, [(p - i / 2) * s, y, (q - i / 2) * s], [(p - i / 2 + 1) * s - 0.03, y + s - 0.03, (q - i / 2 + 1) * s - 0.03], i === n ? 'c' : 'a', 0.08); }
    }
  };
  FX.lat = { h: (a, b) => { const x = gcd(a, b); return x; }, l: (a, b) => (a * b) / gcd(a, b) };
  const recur = (n, d) => {
    if (d === 0) return '–'; const g0 = gcd(n, d), nn = n / g0, dd = d / g0; let dd2 = dd; while (dd2 % 2 === 0) dd2 /= 2; while (dd2 % 5 === 0) dd2 /= 5;
    if (dd2 === 1) return N(nn / dd, 8);
    /* long division, marking the repeating block */
    const ip = Math.floor(nn / dd); let r = nn % dd; const seen = {}, digs = []; while (r && seen[r] == null && digs.length < 30) { seen[r] = digs.length; r *= 10; digs.push(Math.floor(r / dd)); r %= dd; }
    if (!r) return ip + '.' + digs.join(''); const st = seen[r]; return `${ip}.${digs.slice(0, st).join('')}<span style="text-decoration:overline">${digs.slice(st).join('')}</span> (the overlined digits repeat)`;
  };
  const BR = {
    alg(S) { const a = S.P.a, b = S.P.b; return S.P.id === 'cube' ? `(${I('a')} + ${I('b')})³ = ${I('a')}³ + 3${I('a')}²${I('b')} + 3${I('ab')}² + ${I('b')}³ · ${N((a + b) ** 3)} = ${N(a ** 3)} + ${N(3 * a * a * b)} + ${N(3 * a * b * b)} + ${N(b ** 3)} · one big cube, three slabs, three rods, one small cube` : S.P.id === 'sq' ? `(${I('a')} + ${I('b')})² = ${I('a')}² + 2${I('ab')} + ${I('b')}² · ${N((a + b) ** 2)} = ${N(a * a)} + ${N(2 * a * b)} + ${N(b * b)}` : `${I('a')}² − ${I('b')}² = (${I('a')} + ${I('b')})(${I('a')} − ${I('b')}) · ${N(a * a)} − ${N(b * b)} = ${N(a + b)} × ${N(a - b)} = ${N(a * a - b * b)}: the cut-off strip fits along the side`; },
    ratio(S) { const P = S.P, n = P.a + P.b + P.c, t = n * P.k; return `Ratio ${P.a} : ${P.b}${P.c ? ' : ' + P.c : ''} · ${n} parts of ${P.k} make ${t} · shares ${P.a * P.k}, ${P.b * P.k}${P.c ? ', ' + P.c * P.k : ''} · A is ${P.a}/${n} = ${N((P.a / n) * 100, 1)}% of the whole`; },
    percent(S) { const P = S.P, m = 1 + P.r / 100; return `${P.p}% of 100 squares is ${P.p} squares = ${N(P.p / 100)} as a decimal · a change of ${P.r > 0 ? '+' : ''}${P.r}% multiplies by ${N(m, 2)} · reversing it divides by ${N(m, 2)}, not ${P.r >= 0 ? 'take away' : 'add'} ${Math.abs(P.r)}%`; },
    frac(S) { const P = S.P, g0 = gcd(P.n, P.d); return `${P.n}/${P.d}${g0 > 1 ? ` = ${P.n / g0}/${P.d / g0}` : ''} = ${recur(P.n, P.d)} = ${N((P.n / P.d) * 100, 2)}% · ${P.d / g0 > 1 && [2, 5].every((p) => true) ? (/(span)/.test(recur(P.n, P.d)) ? 'the denominator has a prime factor other than 2 and 5, so the decimal recurs' : 'the denominator is made of 2s and 5s only, so the decimal stops') : ''}`; },
    pow10(S) { const P = S.P, n = P.n; return `${N(P.A)} × 10<sup>${String(n).replace('-', '−')}</sup> = ${N(P.A * 10 ** n, 6)} · shown: ${n >= 0 ? `10<sup>${n}</sup> = ${10 ** n} unit cubes` : `10<sup>${String(n).replace('-', '−')}</sup> = ${N(10 ** n, 3)} of a cube`}`; },
    lattice(S) { const a = LIST[S.P.i], b = LIST[S.P.j], ea = fac(a), eb = fac(b); return `${a} = ${fmtF(ea)} · ${b} = ${fmtF(eb)} · HCF takes each prime's lower power: ${fmtF(ea.map((v, k) => Math.min(v, eb[k])))} = ${FX.lat.h(a, b)} · LCM the higher: ${fmtF(ea.map((v, k) => Math.max(v, eb[k])))} = ${FX.lat.l(a, b)}`; },
    pascal(S) { const n = S.P.n; return `(${I('a')} + ${I('b')})<sup>${n}</sup> has coefficients ${Array.from({ length: n + 1 }, (_, k) => FX.s.nCr(n, k)).join(', ')} · each is the sum of the two above it · ⁿC<sub>r</sub> = ${n}! ÷ (r!(${n} − r)!)`; },
    sums(S) { const n = S.P.n; return S.P.s === 'r' ? `1 + 2 + … + ${n} = ½${I('n')}(${I('n')} + 1) = ${(n * (n + 1)) / 2} · two staircases make an ${I('n')} by ${I('n')} + 1 rectangle` : `1² + 2² + … + ${n}² = ⅙${I('n')}(${I('n')} + 1)(2${I('n')} + 1) = ${(n * (n + 1) * (2 * n + 1)) / 6} cubes · the new layer (orange) adds ${n}² = ${n * n}`; }
  };

  /* ---------- plane geometry, turned in space ---------- */
  const P2 = (x, y) => [x, y, 0];
  const arcMark = (g, c, a0, a1, r, col, lab) => { let d = a1 - a0; while (d > PI) d -= TAU; while (d < -PI) d += TAU; g.cv((t) => add(c, [r * Math.cos(t), r * Math.sin(t), 0]), a0, a0 + d, 20, col, { w: 1.2 }); if (lab) g.tx(add(c, [(r + 0.32) * Math.cos(a0 + d / 2), (r + 0.32) * Math.sin(a0 + d / 2), 0]), lab, col, { size: 12 }); };
  const angAt = (p, a, b) => { const u = norm(sub(a, p)), v = norm(sub(b, p)); return Math.acos(clamp(dot(u, v), -1, 1)); };
  const dirA = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);
  const angleMark = (g, p, a, b, col, r = 0.45) => { const A = dirA(p, a), B = dirA(p, b), v = angAt(p, a, b); let s = A, e = B, d = e - s; while (d > PI) d -= TAU; while (d < -PI) d += TAU; if (Math.abs(v - PI / 2) < 0.01) { const u = norm(sub(a, p)), w = norm(sub(b, p)); g.pl([add(p, scl(u, 0.3)), add(add(p, scl(u, 0.3)), scl(w, 0.3)), add(p, scl(w, 0.3))], col, {}); g.tx(add(p, scl(norm(add(u, w)), 0.65)), '90°', col, { size: 11 }); return; } arcMark(g, p, s, s + d, r, col, N(deg(v), 0) + '°'); };
  FX.def('geo', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        circle: [['A', 'point A', 0, 360, 1, 200, '°'], ['B', 'point B', 0, 360, 1, 330, '°'], ['C', 'point C', 0, 360, 1, 80, '°'], ['D', 'point D', 0, 360, 1, 130, '°']],
        poly: [['n', 'sides', 3, 12, 1, 6], ['h', 'make it a prism', 0, 1, 0.01, 0.6]],
        tri: [['b', 'side <i>b</i>', 1, 6, 0.1, 4], ['c', 'side <i>c</i>', 1, 6, 0.1, 3], ['A', 'angle <i>A</i>', 5, 175, 1, 50, '°'], ['a', 'side <i>a</i>', 0.5, 6, 0.1, 2.6]],
        pyth: [['a', 'side <i>a</i>', 0.5, 3, 0.1, 1.5], ['b', 'side <i>b</i>', 0.5, 3, 0.1, 2], ['u', 'lift the squares', 0, 1, 0.01, 0.35]],
        right: [['th', 'angle θ', 5, 85, 1, 35, '°'], ['h', 'hypotenuse', 1, 5, 0.1, 4]],
        line2: [['x1', '<i>x</i>₁', -4, 4, 0.5, -2], ['y1', '<i>y</i>₁', -3, 3, 0.5, -1], ['x2', '<i>x</i>₂', -4, 4, 0.5, 3], ['y2', '<i>y</i>₂', -3, 3, 0.5, 2]],
        lineq: [['m', 'gradient <i>m</i>', -3, 3, 0.25, 0.5], ['c', 'intercept <i>c</i>', -3, 3, 0.5, 1], ['px', 'point <i>x</i>', -3, 3, 0.5, 2], ['py', 'point <i>y</i>', -3, 3, 0.5, -1]],
        transf: [['t', 'carry it out', 0, 1, 0.01, 0.5], ['k', 'mirror at', -3, 3, 0.5, 1], ['ang', 'angle', -270, 270, 90, 90, '°'], ['sf', 'scale factor', -2, 3, 0.5, 2], ['cx', 'centre / vector <i>x</i>', -3, 3, 0.5, 1], ['cy', 'centre / vector <i>y</i>', -3, 3, 0.5, 0]],
        locus: [['r', 'compass radius', 0.5, 4, 0.05, 2.2], ['u', 'into 3D', 0, 1, 0.01, 0]],
        sector: [['n', 'sectors', 4, 32, 2, 12], ['u', 'rearrange', 0, 1, 0.01, 0.5], ['r', 'radius', 1, 2.5, 0.1, 2]],
        construct: [['r', 'compass radius', 1, 4, 0.05, 2.4], ['ang', 'the angle', 20, 160, 1, 70, '°']]
      }[m] || [];
    },
    ch(sc) {
      const m = (sc.o || {}).m;
      if (m === 'circle') return [['th', 'Theorem', [['centre', 'angle at the centre'], ['semi', 'semicircle'], ['segment', 'same segment'], ['cyclic', 'cyclic quadrilateral'], ['tangent', 'tangent and radius'], ['alt', 'alternate segment']], (sc.o || {}).th || 'centre']];
      if (m === 'tri') return [['md', 'Given', [['sas', 'two sides and the angle between'], ['ssa', 'two sides and an angle not between']], 'sas']];
      if (m === 'transf') return [['ty', 'Transformation', [['ref', 'reflection'], ['rot', 'rotation'], ['tr', 'translation'], ['enl', 'enlargement']], 'ref'], ['mir', 'Mirror', [['x', 'x = k'], ['y', 'y = k'], ['yx', 'y = x'], ['ynx', 'y = −x']], 'x']];
      if (m === 'construct') return [['cn', 'Construct', [['perp', 'perpendicular bisector'], ['bis', 'angle bisector']], 'perp']];
      return [];
    },
    vis(S) {
      const m = S.o.m, P = S.P; if (m === 'circle') return { centre: ['A', 'B', 'C'], semi: ['C'], segment: ['A', 'B', 'C', 'D'], cyclic: ['A', 'B', 'C', 'D'], tangent: ['A', 'B'], alt: ['A', 'B', 'C'] }[P.th];
      if (m === 'tri') return P.md === 'sas' ? ['b', 'c', 'A'] : ['b', 'a', 'A'];
      if (m === 'transf') return { ref: ['t', 'k'], rot: ['t', 'ang', 'cx', 'cy'], tr: ['t', 'cx', 'cy'], enl: ['t', 'sf', 'cx', 'cy'] }[P.ty];
      return Object.keys(P);
    },
    view: (sc) => ({ yaw: (sc.o || {}).m === 'locus' || (sc.o || {}).m === 'poly' ? 0.6 : 0.22, pitch: (sc.o || {}).m === 'poly' ? 0.6 : (sc.o || {}).m === 'locus' ? 0.35 : 0.12, r: 4.2 }),
    build(g, S) { GE[S.o.m](g, S); },
    read(S) { return GR[S.o.m](S); }
  });
  const onC = (deg0, R = 2.4) => P2(R * Math.cos(rad(deg0)), R * Math.sin(rad(deg0)));
  const GE = {
    circle(g, S) {
      const P = S.P, R = 2.4, O = P2(0, 0); g.ring(O, [0, 0, 1], R, 'a', { w: 1.5 }, 96); g.pt(O, 'g', 3); g.tx(add(O, [0.2, -0.25, 0]), 'O', 'g', { size: 12 });
      const lab = (p, s) => g.tx(add(p, scl(norm(p), 0.35)), s, 'ink', { bold: 1 });
      const A = onC(P.A), B = onC(P.B), C = onC(P.C), D = onC(P.D), th = P.th;
      if (th === 'centre') { g.pl([A, O, B], 'c', { w: 1.4 }); g.pl([A, C, B], 'b', { w: 1.4 }); angleMark(g, O, A, B, 'c', 0.5); angleMark(g, C, A, B, 'b', 0.55); [['A', A], ['B', B], ['C', C]].forEach(([s, p]) => { g.pt(p, 'ink', 3.5); lab(p, s); }); }
      else if (th === 'semi') { const A2 = onC(180), B2 = onC(0); g.l(A2, B2, 'c', { w: 1.4 }); g.pl([A2, C, B2], 'b', { w: 1.4 }); angleMark(g, C, A2, B2, 'b'); [['A', A2], ['B', B2], ['C', C]].forEach(([s, p]) => { g.pt(p, 'ink', 3.5); lab(p, s); }); }
      else if (th === 'segment') { g.l(A, B, 'g', { a: 0.6 }); g.pl([A, C, B], 'b', { w: 1.4 }); g.pl([A, D, B], 'c', { w: 1.4 }); angleMark(g, C, A, B, 'b', 0.55); angleMark(g, D, A, B, 'c', 0.55); [['A', A], ['B', B], ['C', C], ['D', D]].forEach(([s, p]) => { g.pt(p, 'ink', 3.5); lab(p, s); }); }
      else if (th === 'cyclic') { const pts = [P.A, P.B, P.C, P.D].map((v, i) => [v, i]).sort((x, y) => x[0] - y[0]).map(([v]) => onC(v)); g.pl(pts, 'b', { w: 1.4, close: 1 }); pts.forEach((p, i) => angleMark(g, p, pts[(i + 3) % 4], pts[(i + 1) % 4], i % 2 ? 'c' : 'b', 0.45)); pts.forEach((p, i) => { g.pt(p, 'ink', 3.5); lab(p, 'PQRS'[i]); }); }
      else if (th === 'tangent') { const t = rad(P.A), tg = [-Math.sin(t), Math.cos(t), 0]; g.l(O, A, 'c', { w: 1.4 }); g.l(add(A, scl(tg, -3)), add(A, scl(tg, 3)), 'b', { w: 1.4 }); angleMark(g, A, O, add(A, tg), 'b'); g.pt(A, 'ink', 3.5); lab(A, 'A');
        /* two tangents from an outside point P are the same length */
        const Pp = P2(3.9 * Math.cos(rad(P.B)), 3.9 * Math.sin(rad(P.B))), dOP = len(Pp), be = Math.acos(R / dOP), pa = rad(P.B), T1 = onC(deg(pa + be)), T2 = onC(deg(pa - be));
        g.l(Pp, T1, 'c', { w: 1.3 }); g.l(Pp, T2, 'c', { w: 1.3 }); g.l(O, T1, 'g', { d: 1 }); g.l(O, T2, 'g', { d: 1 }); g.pt(Pp, 'c', 4); g.tx(add(Pp, scl(norm(Pp), 0.35)), 'P', 'ink', { bold: 1 }); g.tx(add(scl(add(Pp, T1), 0.5), [0.15, 0.2, 0]), N(len(sub(Pp, T1)), 2), 'c', { size: 11 }); g.tx(add(scl(add(Pp, T2), 0.5), [0.15, -0.2, 0]), N(len(sub(Pp, T2)), 2), 'c', { size: 11 }); }
      else { const t = rad(P.A), tg = [-Math.sin(t), Math.cos(t), 0]; g.l(add(A, scl(tg, -3)), add(A, scl(tg, 3)), 'g', { w: 1.3 }); g.l(A, B, 'b', { w: 1.4 }); g.pl([A, C, B], 'c', { w: 1.4 }); angleMark(g, C, A, B, 'c', 0.5);
        const T = add(A, scl(tg, Math.sign(dot(sub(B, A), tg)) || 1)); angleMark(g, A, T, B, 'c', 0.6); [['A', A], ['B', B], ['C', C]].forEach(([s, p]) => { g.pt(p, 'ink', 3.5); lab(p, s); }); }
    },
    poly(g, S) {
      const n = S.P.n, R = 2.2, h = S.P.h * 2.2, V = Array.from({ length: n }, (_, i) => [R * Math.cos(PI / 2 + (i * TAU) / n), -1.2, R * Math.sin(PI / 2 + (i * TAU) / n)]);
      quad(g, V, 'a', 0.1, { w: 1.5 }); if (h > 0.05) { const T = V.map((p) => add(p, [0, h, 0])); g.pl(T, 'a', { close: 1, w: 1.3 }); V.forEach((p, i) => g.l(p, T[i], 'a', { a: 0.7 }));
        /* the vertical planes of symmetry, faintly */
        for (let i = 0; i < n; i++) { const a0 = PI / 2 + (i * PI) / n, d = [Math.cos(a0), 0, Math.sin(a0)]; g.pl([add([0, -1.2, 0], scl(d, -2.6)), add([0, -1.2, 0], scl(d, 2.6)), add([0, -1.2 + h, 0], scl(d, 2.6)), add([0, -1.2 + h, 0], scl(d, -2.6))], 'b', { close: 1, a: 0.16 }); } }
      /* one exterior angle: carry on along a side and see how far you turn */
      const p0 = V[0], p1 = V[1], d0 = norm(sub(p1, p0)), ext = add(p1, scl(d0, 1.2)); g.l(p1, ext, 'c', { d: 1 });
      const u = d0, w = norm(sub(V[2], p1)), ang = Math.acos(clamp(dot(u, w), -1, 1)); g.cv((t) => add(p1, scl(norm(add(scl(u, Math.cos(t)), scl(norm(sub(w, scl(u, dot(u, w)))), Math.sin(t)))), 0.6)), 0, ang, 16, 'c'); g.tx(add(p1, scl(norm(add(u, w)), 0.95)), N(360 / n, 1) + '°', 'c', { size: 12 });
    },
    tri(g, S) {
      const P = S.P, A0 = rad(P.A), sc = 0.95, Ap = P2(-2.9, -1.6);
      if (P.md === 'sas') { const B = add(Ap, [P.c * sc, 0, 0]), C = add(Ap, [P.b * sc * Math.cos(A0), P.b * sc * Math.sin(A0), 0]); g.pl([Ap, B, C], 'a', { close: 1, w: 1.5 }); g.face([Ap, B, C], 'a', 0.08); angleMark(g, Ap, B, C, 'c', 0.5); angleMark(g, B, C, Ap, 'g', 0.45); angleMark(g, C, Ap, B, 'g', 0.45);
        g.tx(add(scl(add(Ap, C), 0.5), [-0.3, 0.15, 0]), 'b', 'b', { it: 1 }); g.tx(add(scl(add(Ap, B), 0.5), [0, -0.3, 0]), 'c', 'b', { it: 1 }); g.tx(add(scl(add(B, C), 0.5), [0.3, 0.15, 0]), 'a', 'e', { it: 1, bold: 1 }); [['A', Ap], ['B', B], ['C', C]].forEach(([s, p]) => g.tx(add(p, [0, -0.3, 0]), s, 'ink', { bold: 1 })); }
      else {
        /* given b = AC, a = BC and angle A: B lies on the base line where the circle of radius a about C meets it */
        const C = add(Ap, [P.b * sc * Math.cos(A0), P.b * sc * Math.sin(A0), 0]); g.l(Ap, add(Ap, [6.2, 0, 0]), 'g', { a: 0.7 }); g.l(Ap, C, 'a', { w: 1.5 }); g.ring(C, [0, 0, 1], P.a * sc, 'c', { d: 1, a: 0.7 }, 80);
        const dx = C[0] - Ap[0], dy = C[1] - Ap[1], disc = (P.a * sc) ** 2 - dy * dy, sols = disc < 0 ? [] : [dx - Math.sqrt(disc), dx + Math.sqrt(disc)].filter((x, i, arr) => x > 1e-6 && (i === 0 || Math.abs(x - arr[0]) > 1e-6));
        sols.forEach((x, i) => { const B = add(Ap, [x, 0, 0]); g.l(C, B, i ? 'e' : 'b', { w: 1.5 }); g.pt(B, i ? 'e' : 'b', 4); g.tx(add(B, [0, -0.32, 0]), `B${sols.length > 1 ? i + 1 : ''}`, i ? 'e' : 'b', { bold: 1 }); });
        g.tx(add(Ap, [0, -0.3, 0]), 'A', 'ink', { bold: 1 }); g.tx(add(C, [0, 0.3, 0]), 'C', 'ink', { bold: 1 }); arcMark(g, Ap, 0, A0, 0.5, 'c', P.A + '°'); S.mem.sols = sols.length;
      }
    },
    pyth(g, S) {
      const P = S.P, a = P.a, b = P.b, u = ease(P.u) * (PI / 2) * 0.9, C = [-0.6, -0.8, 0], A = add(C, [b, 0, 0]), B = add(C, [0, a, 0]);
      g.pl([C, A, B], 'ink', { close: 1, w: 1.6 }); angleMark(g, C, A, B, 'g');
      /* a square on each side, hinged on that side and lifted out of the page */
      const sq = (p, q, col, side) => { const d = sub(q, p), n0 = norm(cross(d, [0, 0, 1])), out = side > 0 ? n0 : scl(n0, -1), L = len(d), pts = [p, q, add(q, scl(out, L)), add(p, scl(out, L))].map((v) => rot(v, d, u * side, p)); quad(g, pts, col, 0.16, { w: 1.4 }); return pts; };
      sq(C, A, 'a', 1); sq(B, C, 'b', 1); sq(A, B, 'c', 1);
      g.tx(add(scl(add(C, A), 0.5), [0, 0.25, 0]), 'b', 'a', { it: 1 }); g.tx(add(scl(add(C, B), 0.5), [0.25, 0, 0]), 'a', 'b', { it: 1 }); g.tx(add(scl(add(A, B), 0.5), [-0.2, -0.2, 0]), 'c', 'c', { it: 1 });
    },
    right(g, S) {
      const P = S.P, th = rad(P.th), h = P.h * 1.25, A = P2(-2.6, -1.8), B = add(A, [h * Math.cos(th), 0, 0]), C = add(B, [0, h * Math.sin(th), 0]);
      g.pl([A, B, C], 'a', { close: 1, w: 1.6 }); g.face([A, B, C], 'a', 0.07); angleMark(g, B, A, C, 'g'); arcMark(g, A, 0, th, 0.6, 'c', P.th + '°');
      g.tx(add(scl(add(A, C), 0.5), [-0.35, 0.25, 0]), 'hypotenuse', 'ink', { size: 12 }); g.tx(add(scl(add(A, B), 0.5), [0, -0.3, 0]), 'adjacent', 'b', { size: 12 }); g.tx(add(scl(add(B, C), 0.5), [0.35, 0, 0]), 'opposite', 'e', { size: 12, al: 'l' });
    },
    line2(g, S) {
      const P = S.P, fr = FX.frame({ x: [-5, 5], y: [-4, 4], w: 7.6, h: 6 }), M = fr.M; g.grid(fr, 'xy', 1); g.axes(fr, {});
      const A = M(P.x1, P.y1), B = M(P.x2, P.y2), Mid = M((P.x1 + P.x2) / 2, (P.y1 + P.y2) / 2), K = M(P.x2, P.y1);
      g.l(A, B, 'a', { w: 1.8 }); g.l(A, K, 'b', { d: 1 }); g.l(K, B, 'c', { d: 1 }); g.pt(A, 'a', 4); g.pt(B, 'a', 4); g.pt(Mid, 'd', 4.5);
      g.tx(add(A, [-0.2, -0.3, 0]), `(${N(P.x1)}, ${N(P.y1)})`, 'a', { size: 12 }); g.tx(add(B, [0.2, 0.3, 0]), `(${N(P.x2)}, ${N(P.y2)})`, 'a', { size: 12 }); g.tx(add(Mid, [0.25, 0.28, 0]), 'midpoint', 'd', { size: 11, al: 'l' });
      g.tx(add(scl(add(A, K), 0.5), [0, -0.3, 0]), `run ${N(P.x2 - P.x1)}`, 'b', { size: 11 }); g.tx(add(scl(add(K, B), 0.5), [0.3, 0, 0]), `rise ${N(P.y2 - P.y1)}`, 'c', { size: 11, al: 'l' });
      /* the line as a ramp: the same rise over run, standing up */
      g.face([A, K, B], 'b', 0.08);
    },
    lineq(g, S) {
      const P = S.P, fr = FX.frame({ x: [-5, 5], y: [-5, 5], w: 6.6, h: 6.6 }), M = fr.M; g.grid(fr, 'xy', 1); g.axes(fr, {});
      const L = (m, c, col, o) => { const pts = []; for (let x = -5; x <= 5; x += 0.1) { const y = m * x + c; if (Math.abs(y) <= 5) pts.push(M(x, y)); } g.pl(pts, col, o); };
      L(P.m, P.c, 'a', { w: 1.8 }); L(P.m, P.py - P.m * P.px, 'b', { d: 1, w: 1.3 }); if (Math.abs(P.m) > 1e-9) { const mp = -1 / P.m; L(mp, P.py - mp * P.px, 'c', { w: 1.5 }); }
      g.pt(M(P.px, P.py), 'ink', 4); g.tx(add(M(P.px, P.py), [0.25, 0.28, 0]), `(${N(P.px)}, ${N(P.py)})`, 'ink', { size: 12, al: 'l' });
    },
    transf(g, S) {
      const P = S.P, fr = FX.frame({ x: [-5, 5], y: [-5, 5], w: 6.6, h: 6.6 }), M = fr.M, t = ease(P.t); g.grid(fr, 'xy', 1); g.axes(fr, {});
      const shape = [[1, 1], [3, 1], [3, 1.6], [1.6, 1.6], [1.6, 3], [1, 3]];
      g.pl(shape.map(([x, y]) => M(x, y)), 'a', { close: 1, w: 1.5 }); g.face(shape.map(([x, y]) => M(x, y)), 'a', 0.1);
      let img;
      if (P.ty === 'ref') {
        const mir = P.mir, k = P.k, ax = mir === 'x' ? [0, 1, 0] : mir === 'y' ? [1, 0, 0] : mir === 'yx' ? [1, 1, 0] : [1, -1, 0], o0 = mir === 'x' ? M(k, 0) : mir === 'y' ? M(0, k) : M(0, 0);
        const ln = mir === 'x' ? [M(k, -5), M(k, 5)] : mir === 'y' ? [M(-5, k), M(5, k)] : mir === 'yx' ? [M(-5, -5), M(5, 5)] : [M(-5, 5), M(5, -5)]; g.l(ln[0], ln[1], 'c', { d: 1, w: 1.3 });
        img = shape.map(([x, y]) => rot(M(x, y), ax, PI * t, o0));
      } else if (P.ty === 'rot') { const c = M(P.cx, P.cy); img = shape.map(([x, y]) => rot(M(x, y), [0, 0, 1], rad(P.ang) * t, c)); g.pt(c, 'c', 4.5); g.tx(add(c, [0.25, -0.28, 0]), 'centre', 'c', { size: 11, al: 'l' }); }
      else if (P.ty === 'tr') { img = shape.map(([x, y]) => M(x + P.cx * t, y + P.cy * t)); g.ar(M(1, 1), M(1 + P.cx, 1 + P.cy), 'c', { w: 1.4 }); }
      else { const k = lerp(1, P.sf, t), c = M(P.cx, P.cy); img = shape.map(([x, y]) => add(c, scl(sub(M(x, y), c), k))); g.pt(c, 'c', 4.5); shape.forEach(([x, y]) => g.l(c, add(c, scl(sub(M(x, y), c), P.sf)), 'g', { a: 0.3, d: 1 })); }
      g.pl(img, 'd', { close: 1, w: 1.6 }); g.face(img, 'd', 0.12);
    },
    locus(g, S) {
      const P = S.P, u = ease(P.u), A = [-1.4, -0.4, 0], B = [1.4, -0.4, 0], d = len(sub(B, A)), r = P.r;
      g.pt(A, 'a', 5); g.pt(B, 'b', 5); g.tx(add(A, [0, -0.3, 0]), 'A', 'a', { bold: 1 }); g.tx(add(B, [0, -0.3, 0]), 'B', 'b', { bold: 1 }); g.l(A, B, 'g', { d: 1, a: 0.6 });
      if (u < 0.99) { g.ring(A, [0, 0, 1], r, 'a', { a: (1 - u) * 0.9, d: 1 }, 80); g.ring(B, [0, 0, 1], r, 'b', { a: (1 - u) * 0.9, d: 1 }, 80); g.l([0, -3, 0], [0, 2.4, 0], 'c', { w: 1.6, a: 1 - u * 0.5 }); }
      if (u > 0.01) { g.sph(A, r, 'a', { a: 0.35 * u }, 7, 10); g.sph(B, r, 'b', { a: 0.35 * u }, 7, 10); g.pl([[0, -3, -2.6], [0, 2.4, -2.6], [0, 2.4, 2.6], [0, -3, 2.6]], 'c', { close: 1, a: u }); g.face([[0, -3, -2.6], [0, 2.4, -2.6], [0, 2.4, 2.6], [0, -3, 2.6]], 'c', 0.08 * u); }
      if (r > d / 2) { const hgt = Math.sqrt(r * r - (d / 2) ** 2); if (u > 0.01) g.ring([0, -0.4, 0], [1, 0, 0], hgt, 'e', { w: 2, a: u }, 64); g.pt([0, -0.4 + hgt, 0], 'e', 4.5); g.pt([0, -0.4 - hgt, 0], 'e', 4.5); }
    },
    sector(g, S) {
      /* even sectors stand on their tip, odd ones hang from it, side by side: almost a rectangle πr by r */
      const P = S.P, n = P.n, R = P.r, u = ease(P.u), D = TAU / n, w = R * D, x0 = -(n / 2) * (w / 2) + w / 4;
      for (let i = 0; i < n; i++) {
        const up = i % 2 === 0, k = up ? i / 2 : (i - 1) / 2, apex1 = up ? [x0 + k * w, -R / 2, 0] : [x0 + k * w + w / 2, R / 2, 0], mid1 = up ? PI / 2 : -PI / 2;
        const mid0 = (i + 0.5) * D; let dm = mid1 - mid0; while (dm > PI) dm -= TAU; while (dm < -PI) dm += TAU;
        const ang = mid0 + dm * u, apex = mix3([0, 0, 0], apex1, u), lift = Math.sin(PI * u) * 0.6 * ((i % 3) - 1);
        const pts = [apex]; for (let q = 0; q <= 8; q++) { const a = ang - D / 2 + (D * q) / 8; pts.push(add(apex, [R * Math.cos(a), R * Math.sin(a), 0])); }
        const lifted = pts.map((p) => add(p, [0, 0, lift])); g.pl(lifted, up ? 'a' : 'b', { close: 1, w: 1.2 }); g.face(lifted, up ? 'a' : 'b', 0.12);
      }
      if (u > 0.95) { const L = x0 - w / 2, Rr = x0 + (n / 2) * w; g.l([L, -R / 2 - 0.35, 0], [Rr, -R / 2 - 0.35, 0], 'c', {}); g.tx([(L + Rr) / 2, -R / 2 - 0.62, 0], 'half the circumference, π' + 'r', 'c', { size: 12 }); g.l([Rr + 0.3, -R / 2, 0], [Rr + 0.3, R / 2, 0], 'c', {}); g.tx([Rr + 0.55, 0, 0], 'r', 'c', { it: 1 }); }
    },
    construct(g, S) {
      const P = S.P, r = P.r;
      if (P.cn === 'perp') { const A = [-1.6, -0.6, 0], B = [1.6, -0.6, 0], d = 3.2; g.l(A, B, 'a', { w: 1.6 }); g.pt(A, 'a', 4); g.pt(B, 'a', 4); g.tx(add(A, [0, -0.3, 0]), 'A', 'ink', { bold: 1 }); g.tx(add(B, [0, -0.3, 0]), 'B', 'ink', { bold: 1 });
        if (r > d / 2) { const h = Math.sqrt(r * r - (d / 2) ** 2), th = Math.atan2(h, d / 2); g.cv((t) => add(A, [r * Math.cos(t), r * Math.sin(t), 0]), -th - 0.35, -th + 0.35, 16, 'c'); g.cv((t) => add(A, [r * Math.cos(t), r * Math.sin(t), 0]), th - 0.35, th + 0.35, 16, 'c'); g.cv((t) => add(B, [r * Math.cos(t), r * Math.sin(t), 0]), PI - th - 0.35, PI - th + 0.35, 16, 'c'); g.cv((t) => add(B, [r * Math.cos(t), r * Math.sin(t), 0]), PI + th - 0.35, PI + th + 0.35, 16, 'c');
          g.l([0, -0.6 - h - 0.4, 0], [0, -0.6 + h + 0.4, 0], 'b', { w: 1.6 }); g.pt([0, -0.6 + h, 0], 'c', 4); g.pt([0, -0.6 - h, 0], 'c', 4); }
        S.mem.ok = r > d / 2;
      } else { const O = [-2, -1.2, 0], a = rad(P.ang), A = add(O, [4, 0, 0]), B = add(O, [4 * Math.cos(a), 4 * Math.sin(a), 0]); g.l(O, A, 'a', { w: 1.6 }); g.l(O, B, 'a', { w: 1.6 }); const rr = Math.min(r, 3.5);
        const p = add(O, [rr, 0, 0]), q = add(O, [rr * Math.cos(a), rr * Math.sin(a), 0]); g.cv((t) => add(O, [rr * Math.cos(t), rr * Math.sin(t), 0]), -0.1, a + 0.1, 24, 'c'); g.pt(p, 'c', 3.5); g.pt(q, 'c', 3.5);
        const s2 = 0.8 * rr, mid = add(O, scl([Math.cos(a / 2), Math.sin(a / 2), 0], rr * Math.cos(a / 2) + Math.sqrt(Math.max(0, s2 * s2 - (rr * Math.sin(a / 2)) ** 2))));
        [p, q].forEach((c) => { const ph = dirA(c, mid); g.cv((t) => add(c, [s2 * Math.cos(t), s2 * Math.sin(t), 0]), ph - 0.35, ph + 0.35, 12, 'b'); });
        g.l(O, add(O, scl([Math.cos(a / 2), Math.sin(a / 2), 0], 4.4)), 'd', { w: 1.6 }); g.pt(mid, 'b', 4); arcMark(g, O, 0, a / 2, 1.1, 'd', N(P.ang / 2, 1) + '°'); arcMark(g, O, a / 2, a, 1.35, 'd', N(P.ang / 2, 1) + '°'); }
    }
  };
  const mix3 = FX.v.mix3;
  const GR = {
    circle(S) {
      const P = S.P, A = onC(P.A), B = onC(P.B), C = onC(P.C), D = onC(P.D), O = [0, 0, 0], d = (v) => N(deg(v), 0) + '°';
      if (P.th === 'centre') return `Angle at the centre AOB = ${d(angAt(O, A, B))} · angle at the circumference ACB = ${d(angAt(C, A, B))} · the one at the centre is twice the other (when C is on the major arc; on the minor arc AOB is the reflex angle)`;
      if (P.th === 'semi') return `AB is a diameter, so the angle in the semicircle is ${d(angAt(C, onC(180), onC(0)))}, wherever C is`;
      if (P.th === 'segment') return `ACB = ${d(angAt(C, A, B))}, ADB = ${d(angAt(D, A, B))}: equal while C and D are on the same side of AB (the same segment)`;
      if (P.th === 'cyclic') { const pts = [P.A, P.B, P.C, P.D].slice().sort((x, y) => x - y).map((v) => onC(v)), a = pts.map((p, i) => angAt(p, pts[(i + 3) % 4], pts[(i + 1) % 4])); return `Opposite angles: ${d(a[0])} + ${d(a[2])} = ${d(a[0] + a[2])} and ${d(a[1])} + ${d(a[3])} = ${d(a[1] + a[3])}: they add to 180° in a cyclic quadrilateral`; }
      if (P.th === 'tangent') return 'The tangent at A meets the radius OA at 90°. Two tangents from one outside point are the same length.';
      const t = rad(P.A), tg = [-Math.sin(t), Math.cos(t), 0], T = add(A, scl(tg, Math.sign(dot(sub(B, A), tg)) || 1)); return `Between the tangent and the chord AB: ${d(angAt(A, T, B))} · in the alternate segment ACB: ${d(angAt(C, A, B))} · equal (C on the other side of AB)`;
    },
    poly(S) { const n = S.P.n; return `Regular ${n}-sided polygon: exterior angle 360° ÷ ${n} = ${N(360 / n, 2)}° · interior angle ${N(180 - 360 / n, 2)}° · interior angles add to (${n} − 2) × 180° = ${(n - 2) * 180}° · ${n} lines of symmetry, rotational symmetry of order ${n} · as a prism: ${n + 1} planes of symmetry`; },
    tri(S) { const P = S.P, A0 = rad(P.A); if (P.md === 'sas') { const a = Math.sqrt(P.b * P.b + P.c * P.c - 2 * P.b * P.c * Math.cos(A0)), B0 = Math.asin(clamp((P.b * Math.sin(A0)) / a, -1, 1)); return `${I('a')}² = ${I('b')}² + ${I('c')}² − 2${I('bc')} cos ${I('A')} → ${I('a')} = ${N(a, 3)} · area ½${I('bc')} sin ${I('A')} = ${N(0.5 * P.b * P.c * Math.sin(A0), 3)} · sine rule: ${I('a')}/sin ${I('A')} = ${N(a / Math.sin(A0), 3)} for every side`; }
      const n = S.mem.sols; return n === 2 ? `Two triangles fit: ${I('a')} is shorter than ${I('b')} but longer than ${I('b')} sin ${I('A')} = ${N(P.b * Math.sin(A0), 2)}, so the sine rule gives an acute and an obtuse angle B` : n === 1 ? 'One triangle fits' : `No triangle: ${I('a')} is shorter than ${I('b')} sin ${I('A')} = ${N(P.b * Math.sin(A0), 2)}, so it cannot reach the base`; },
    pyth(S) { const a = S.P.a, b = S.P.b; return `${I('a')}² + ${I('b')}² = ${N(a * a, 2)} + ${N(b * b, 2)} = ${N(a * a + b * b, 2)} = ${I('c')}², so ${I('c')} = ${N(Math.hypot(a, b), 3)} · the two smaller squares hold exactly as much as the largest`; },
    right(S) { const P = S.P, th = rad(P.th), h = P.h; return `opposite = ${N(h * Math.sin(th), 3)}, adjacent = ${N(h * Math.cos(th), 3)} · sin ${P.th}° = opp ÷ hyp = ${N(Math.sin(th), 4)} · cos ${P.th}° = adj ÷ hyp = ${N(Math.cos(th), 4)} · tan ${P.th}° = opp ÷ adj = ${N(Math.tan(th), 4)} · the ratios depend on the angle, not the size`; },
    line2(S) { const P = S.P, dx = P.x2 - P.x1, dy = P.y2 - P.y1; return `gradient = rise ÷ run = ${N(dy)} ÷ ${N(dx)} = ${dx ? N(dy / dx, 3) : 'undefined (vertical)'} · length √(${N(dx)}² + ${N(dy)}²) = ${N(Math.hypot(dx, dy), 3)} · midpoint (${N((P.x1 + P.x2) / 2)}, ${N((P.y1 + P.y2) / 2)})`; },
    lineq(S) { const P = S.P, m = P.m; return `${I('y')} = ${FX.poly([[m, 'x'], [P.c, '']])} · parallel through the point: ${I('y')} = ${FX.poly([[m, 'x'], [P.py - m * P.px, '']])}${Math.abs(m) > 1e-9 ? ` · perpendicular: gradient −1 ÷ ${N(m)} = ${N(-1 / m, 3)}, ${I('y')} = ${FX.poly([[-1 / m, 'x'], [P.py + P.px / m, '']])}` : ' · perpendicular: the vertical line ' + I('x') + ' = ' + N(P.px)}`; },
    transf(S) { const P = S.P; return { ref: `Reflection in ${P.mir === 'x' ? I('x') + ' = ' + N(P.k) : P.mir === 'y' ? I('y') + ' = ' + N(P.k) : P.mir === 'yx' ? I('y') + ' = ' + I('x') : I('y') + ' = −' + I('x')}: the shape turns over the mirror line, half a turn out of the page, and lands the same distance on the other side`, rot: `Rotation ${Math.abs(P.ang)}° ${P.ang >= 0 ? 'anticlockwise' : 'clockwise'} about (${N(P.cx)}, ${N(P.cy)})`, tr: `Translation by the vector (${N(P.cx)}, ${N(P.cy)}): every point moves the same way`, enl: `Enlargement, scale factor ${N(P.sf)}, centre (${N(P.cx)}, ${N(P.cy)})${P.sf < 0 ? ': negative, so the image is on the other side of the centre, upside down' : ''} · lengths × ${N(Math.abs(P.sf))}, area × ${N(P.sf * P.sf)}` }[P.ty]; },
    locus(S) { const P = S.P; return `Points the same distance from A and B lie on the perpendicular bisector of AB${P.u > 0.5 ? '; in space, on the plane that bisects AB, where the two spheres meet in a circle' : ''} · compass radius ${N(P.r)}: ${P.r > 1.4 ? 'the arcs cross on the bisector' : 'too short: the arcs do not meet (it must be more than half of AB)'}`; },
    sector(S) { const P = S.P; return `${P.n} sectors of a circle of radius ${N(P.r)} laid head to tail make almost a rectangle: base ≈ π${I('r')} = ${N(PI * P.r, 3)}, height ≈ ${I('r')} = ${N(P.r)} · area = π${I('r')}² = ${N(PI * P.r * P.r, 3)} · more sectors, closer to a rectangle`; },
    construct(S) { const P = S.P; return P.cn === 'perp' ? (S.mem.ok ? 'Arcs of the same radius from A and from B cross at two points; the line through them is the perpendicular bisector: every point on it is the same distance from A and B' : 'Open the compass more: the radius must be more than half of AB') : `The arc from the corner, then equal arcs from where it cuts the arms, meet on the bisector: two angles of ${N(P.ang / 2, 1)}°`; }
  };
})();
