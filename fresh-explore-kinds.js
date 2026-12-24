/* Fresh — Explore: the kinds of scene both Elements and Twistor use (fresh-explore.js draws them).
     plot    y = f(x) for a family of functions, with the family as a surface, roots, turning points, a tangent or a
             chord, strips under the curve, the inverse turned over y = x, the modulus turned over the x-axis, a second
             line, Newton–Raphson and cobweb steps
     vec     vectors: adding in 2D, a point in 3D, resolving, the vector product, a line meeting a plane, steady motion
     mech    mechanics: constant acceleration, calculus kinematics, a journey, projectiles, slopes with friction,
             pulleys, beams on supports, collisions, springs, conical pendulums, vertical circles, forces in balance,
             work and impulse
   Everything is drawn from the formulas it shows, so what is on the screen is what the readout says.
   Mechanics uses g = 10 m s⁻² unless the topic says otherwise (o.g). */
(function () {
  'use strict';
  const FX = window.FreshExplore; if (!FX) return;
  const { add, sub, scl, dot, cross, len, norm, rot, perp } = FX.v, { clamp, lerp, ease, PI, TAU } = FX.m, N = FX.n, SF = FX.sf;
  const I = (s) => `<i>${s}</i>`;
  /* a polynomial written neatly: terms [[coefficient, 'x²'], …] */
  const poly = (terms, dp = 2) => {
    let out = '';
    terms.forEach(([c, v]) => {
      if (Math.abs(c) < 1e-9) return; const neg = c < 0, a = Math.abs(c), num = v && Math.abs(a - 1) < 1e-9 ? '' : N(a, dp);
      out += out ? (neg ? ' − ' : ' + ') : neg ? '−' : ''; out += num + (v ? I(v.replace(/([a-zθ])/g, '$1')) : '');
    });
    return out || '0';
  };
  FX.poly = poly;
  const sup = (s) => `<sup>${s}</sup>`;
  /* x − a written with the right sign: x − 2, x + 1, x */
  const xm = (a, v = 'x') => (Math.abs(a) < 1e-9 ? v : `${v} ${a > 0 ? '−' : '+'} ${N(Math.abs(a))}`);
  FX.xm = xm;
  /* + c written with its sign, or nothing when c is 0 */
  const pc = (c) => (Math.abs(c) < 1e-9 ? '' : ` ${c > 0 ? '+' : '−'} ${N(Math.abs(c))}`);

  /* ---------- the families of functions ---------- */
  const FN = {
    lin: { p: [['m', 'gradient <i>m</i>', -3, 3, 0.1, 1], ['c', 'intercept <i>c</i>', -4, 4, 0.1, 1]], f: (x, P) => P.m * x + P.c, eq: (P) => `${I('y')} = ${poly([[P.m, 'x'], [P.c, '']])}`, inv: (P) => (Math.abs(P.m) > 1e-9 ? `${I('y')} = (${xm(P.c, I('x'))}) ÷ ${N(P.m)}` : 'no inverse: the line is flat') },
    quad: { p: [['a', '<i>a</i>', -3, 3, 0.1, 1], ['b', '<i>b</i>', -6, 6, 0.1, -2], ['c', '<i>c</i>', -6, 6, 0.1, -3]], f: (x, P) => P.a * x * x + P.b * x + P.c, eq: (P) => `${I('y')} = ${poly([[P.a, 'x²'], [P.b, 'x'], [P.c, '']])}`,
      more: (P) => { if (Math.abs(P.a) < 1e-9) return ''; const D = P.b * P.b - 4 * P.a * P.c; return ` · discriminant ${I('b')}² − 4${I('ac')} = ${N(D)}: ${D > 1e-9 ? 'two real roots' : D > -1e-9 ? 'one repeated root' : 'no real roots'}`; } },
    vtx: { p: [['a', '<i>a</i>', -3, 3, 0.1, 1], ['h', '<i>h</i>', -4, 4, 0.1, 1], ['k', '<i>k</i>', -5, 5, 0.1, -2]], f: (x, P) => P.a * (x - P.h) ** 2 + P.k,
      eq: (P) => `${I('y')} = ${Math.abs(P.a - 1) < 1e-9 ? '' : Math.abs(P.a + 1) < 1e-9 ? '−' : N(P.a)}(${xm(P.h, I('x'))})²${pc(P.k)}`, more: (P) => ` · turning point (${N(P.h)}, ${N(P.k)}), line of symmetry ${I('x')} = ${N(P.h)}` },
    cubic: { p: [['p', 'root <i>p</i>', -4, 4, 0.1, -2], ['q', 'root <i>q</i>', -4, 4, 0.1, 0.5], ['r', 'root <i>r</i>', -4, 4, 0.1, 3], ['a', '<i>a</i>', -1, 1, 0.05, 0.3]], f: (x, P) => P.a * (x - P.p) * (x - P.q) * (x - P.r),
      eq: (P) => `${I('y')} = ${N(P.a)}(${xm(P.p, I('x'))})(${xm(P.q, I('x'))})(${xm(P.r, I('x'))})` },
    recip: { p: [['k', '<i>k</i>', -6, 6, 0.1, 2], ['h', 'shift right', -3, 3, 0.1, 0], ['v', 'shift up', -3, 3, 0.1, 0]], f: (x, P) => (Math.abs(x - P.h) < 1e-6 ? NaN : P.k / (x - P.h) + P.v),
      eq: (P) => `${I('y')} = ${N(P.k)} ÷ (${xm(P.h, I('x'))})${pc(P.v)}`, more: (P) => ` · asymptotes ${I('x')} = ${N(P.h)} and ${I('y')} = ${N(P.v)}` },
    exp: { p: [['a', 'start value <i>a</i>', 0.2, 4, 0.1, 1], ['b', 'multiplier <i>b</i>', 0.2, 3, 0.05, 2]], f: (x, P) => P.a * Math.pow(P.b, x), eq: (P) => `${I('y')} = ${N(P.a)} × ${N(P.b)}${sup(I('x'))}`, more: (P) => ` · ${P.b > 1 ? 'growth' : P.b < 1 ? 'decay' : 'constant'}; it never reaches ${I('y')} = 0`, inv: (P) => `${I('y')} = log${'<sub>' + N(P.b) + '</sub>'}(${I('x')} ÷ ${N(P.a)})` },
    ek: { p: [['A', '<i>A</i>', 0.2, 3, 0.1, 1], ['k', '<i>k</i>', -2, 2, 0.05, 0.6]], f: (x, P) => P.A * Math.exp(P.k * x), eq: (P) => `${I('y')} = ${N(P.A)}e${sup(N(P.k) + I('x'))}`, more: (P) => ` · gradient at any point = ${N(P.k)} × ${I('y')}`, inv: (P) => `${I('y')} = ln(${I('x')} ÷ ${N(P.A)}) ÷ ${N(P.k)}` },
    log: { p: [['b', 'base <i>b</i>', 1.2, 10, 0.1, 2]], f: (x, P) => (x > 0 ? Math.log(x) / Math.log(P.b) : NaN), eq: (P) => `${I('y')} = log<sub>${N(P.b)}</sub> ${I('x')}`, more: () => ` · it crosses the ${I('x')}-axis at 1 for every base`, inv: (P) => `${I('y')} = ${N(P.b)}${sup(I('x'))}` },
    ln: { p: [['h', 'shift right', -3, 3, 0.1, 0], ['v', 'shift up', -3, 3, 0.1, 0]], f: (x, P) => (x > P.h ? Math.log(x - P.h) + P.v : NaN), eq: (P) => `${I('y')} = ln(${xm(P.h, I('x'))})${pc(P.v)}`, inv: (P) => `${I('y')} = e${sup('(' + I('x') + ' − ' + N(P.v) + ')')} + ${N(P.h)}` },
    trig: { p: [['A', 'amplitude <i>A</i>', -3, 3, 0.1, 1], ['B', 'stretch <i>B</i>', 0.25, 4, 0.25, 1], ['C', 'shift <i>C</i>', -180, 180, 5, 0, '°'], ['D', 'up <i>D</i>', -2, 2, 0.1, 0]],
      ch: [['fn', 'Function', [['sin', 'sin'], ['cos', 'cos'], ['tan', 'tan'], ['sec', 'sec'], ['cosec', 'cosec'], ['cot', 'cot']], 'sin']],
      f: (x, P) => { const u = (P.B * (x - P.C) * PI) / 180, s = Math.sin(u), c = Math.cos(u), v = { sin: s, cos: c, tan: Math.abs(c) < 0.02 ? NaN : s / c, sec: Math.abs(c) < 0.02 ? NaN : 1 / c, cosec: Math.abs(s) < 0.02 ? NaN : 1 / s, cot: Math.abs(s) < 0.02 ? NaN : c / s }[P.fn]; return P.A * v + P.D; },
      eq: (P) => `${I('y')} = ${Math.abs(P.A - 1) < 1e-9 ? '' : Math.abs(P.A + 1) < 1e-9 ? '−' : N(P.A)}${P.fn} ${Math.abs(P.C) < 1e-9 ? (Math.abs(P.B - 1) < 1e-9 ? '' : N(P.B)) + I('x') : (Math.abs(P.B - 1) < 1e-9 ? '' : N(P.B)) + '(' + xm(P.C, I('x')) + '°)'}${pc(P.D)}`,
      more: (P) => (P.fn === 'tan' || P.fn === 'cot' ? ` · period ${N(180 / P.B)}°` : P.fn === 'sin' || P.fn === 'cos' ? ` · amplitude ${N(Math.abs(P.A))}, period ${N(360 / P.B)}°` : ` · ${P.fn} = 1 ÷ ${P.fn === 'sec' ? 'cos' : 'sin'}: asymptotes where ${P.fn === 'sec' ? 'cos' : 'sin'} is 0, period ${N(360 / P.B)}°`) },
    pow: { p: [['n', 'power <i>n</i>', -2, 3, 0.5, 2]], f: (x, P) => (Number.isInteger(P.n) ? Math.pow(x, P.n) : x > 0 ? Math.pow(x, P.n) : NaN),
      eq: (P) => `${I('y')} = ${I('x')}${sup(N(P.n))}`, more: (P) => (P.n === 0.5 ? ` = √${I('x')}` : P.n === -1 ? ` = 1 ÷ ${I('x')}` : P.n === -2 ? ` = 1 ÷ ${I('x')}²` : P.n === -0.5 ? ` = 1 ÷ √${I('x')}` : P.n === 1.5 ? ` = ${I('x')}√${I('x')}` : '') },
    prop: { p: [['k', 'constant <i>k</i>', 0.2, 4, 0.1, 1.5]], ch: [['n', 'y varies as', [[1, 'x'], [2, 'x²'], [3, 'x³'], [0.5, '√x'], [-1, '1/x'], [-2, '1/x²']], 2]],
      f: (x, P) => (x <= 0 && !Number.isInteger(P.n) ? NaN : Math.abs(x) < 1e-6 && P.n < 0 ? NaN : P.k * Math.pow(x, P.n)),
      eq: (P) => `${I('y')} = ${N(P.k)}${{ 1: I('x'), 2: I('x') + '²', 3: I('x') + '³', 0.5: '√' + I('x'), '-1': ' ÷ ' + I('x'), '-2': ' ÷ ' + I('x') + '²' }[P.n]}`,
      more: (P) => ` · double ${I('x')} and ${I('y')} is multiplied by ${N(Math.pow(2, P.n), 3)}` },
    trans: { p: [['a', 'stretch <i>a</i>', -3, 3, 0.1, 1], ['b', 'squeeze <i>b</i>', -3, 3, 0.1, 1], ['c', 'shift <i>c</i>', -4, 4, 0.1, 0], ['d', 'up <i>d</i>', -4, 4, 0.1, 0]],
      ch: [['g', 'Start from', [['x²', 'x²'], ['x³', 'x³'], ['1/x', '1/x'], ['√x', '√x'], ['sin', 'sin x'], ['|x|', '|x|']], 'x²']],
      base: (u, g) => (g === 'x²' ? u * u : g === 'x³' ? u * u * u : g === '1/x' ? (Math.abs(u) < 1e-6 ? NaN : 1 / u) : g === '√x' ? (u >= 0 ? Math.sqrt(u) : NaN) : g === 'sin' ? Math.sin(u) : Math.abs(u)),
      f: (x, P) => P.a * FN.trans.base(P.b * (x + P.c), P.g) + P.d,
      eq: (P) => `${I('y')} = ${N(P.a)} · ${I('f')}(${N(P.b)}(${xm(-P.c, I('x'))}))${pc(P.d)}, where ${I('f')}(${I('x')}) = ${P.g === 'sin' ? 'sin ' + I('x') : P.g}`,
      more: (P) => ` · ${I('a')} stretches up by ${N(P.a)}, ${I('b')} squeezes across by ${N(P.b)}, ${I('c')} moves it ${P.c >= 0 ? 'left' : 'right'} by ${N(Math.abs(P.c))}, ${I('d')} moves it ${P.d >= 0 ? 'up' : 'down'} by ${N(Math.abs(P.d))}` },
    partial: { p: [['a', 'pole <i>a</i>', -4, 0, 0.1, -1], ['b', 'pole <i>b</i>', 0.5, 4, 0.1, 2], ['p', 'top <i>p</i>', -3, 3, 0.1, 1], ['q', 'top <i>q</i>', -4, 4, 0.1, 4]],
      A: (P) => (P.p * P.a + P.q) / (P.a - P.b), B: (P) => (P.p * P.b + P.q) / (P.b - P.a),
      f: (x, P) => (Math.abs(x - P.a) < 1e-4 || Math.abs(x - P.b) < 1e-4 ? NaN : (P.p * x + P.q) / ((x - P.a) * (x - P.b))),
      eq: (P) => `${I('y')} = (${poly([[P.p, 'x'], [P.q, '']])}) ÷ ((${xm(P.a, I('x'))})(${xm(P.b, I('x'))}))`,
      more: (P) => ` = ${N(FN.partial.A(P))} ÷ (${xm(P.a, I('x'))}) + ${N(FN.partial.B(P))} ÷ (${xm(P.b, I('x'))})` },
    rat: { p: [['a', 'top <i>a</i>', -4, 4, 0.1, 1], ['b', 'pole <i>b</i>', -3, 3, 0.1, 2]], f: (x, P) => (Math.abs(x - P.b) < 1e-4 ? NaN : (x + P.a) / (x - P.b)),
      eq: (P) => `${I('y')} = (${xm(-P.a, I('x'))}) ÷ (${xm(P.b, I('x'))})` },
    hyp: { p: [['k', 'power <i>p</i>', 0.5, 3, 0.1, 2]], f: (x, P) => (x > 0 ? 1 / Math.pow(x, P.k) : NaN), eq: (P) => `${I('y')} = 1 ÷ ${I('x')}${sup(N(P.k))}` },
    rec: { p: [['r', 'rate <i>r</i>', 0.5, 3.9, 0.05, 2.8]], f: (x, P) => P.r * x * (1 - x), eq: (P) => `${I('u')}<sub>n+1</sub> = ${N(P.r)}${I('u')}<sub>n</sub>(1 − ${I('u')}<sub>n</sub>)` },
    root: { p: [['c', 'take away <i>c</i>', 1, 10, 0.5, 5]], f: (x, P) => x * x * x - P.c, eq: (P) => `${I('y')} = ${I('x')}³ − ${N(P.c)}`, more: (P) => ` · its root is ∛${N(P.c)} = ${N(Math.cbrt(P.c), 5)}` }
  };
  FX.FN = FN;
  const deriv = (f, x, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);
  const simpson = (f, a, b, n = 600) => { if (a === b) return 0; const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
  const rootsOf = (f, a, b, n = 600) => { const out = []; let x0 = a, y0 = f(a); for (let i = 1; i <= n; i++) { const x1 = a + ((b - a) * i) / n, y1 = f(x1);
    if (isFinite(y0) && isFinite(y1)) { if (y0 === 0) out.push(x0); else if (y0 * y1 < 0 && Math.abs(y0 - y1) < 50) { let lo = x0, hi = x1, flo = y0; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2, fm = f(m); if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; } } out.push((lo + hi) / 2); } } x0 = x1; y0 = y1; }
    return out.filter((r, i) => !i || Math.abs(r - out[i - 1]) > 1e-6); };
  FX.calc = { deriv, simpson, rootsOf };

  /* ---------- plot ---------- */
  FX.def('plot', {
    p(sc) {
      const o = sc.o || {}, F = FN[o.f || 'quad'], x = o.x || [-5, 5], out = (F.p || []).slice();
      if (o.tan || o.chord || o.der) out.push(['X', 'point <i>x</i>', x[0] + 0.2, x[1] - 0.2, 0.05, o.x0 != null ? o.x0 : (x[0] + x[1]) / 2 + 1]);
      if (o.chord) out.push(['H', 'width <i>h</i>', 0.01, 3, 0.01, 1.5]);
      if (o.area) out.push(['A', 'from', x[0], x[1], 0.1, o.a0 != null ? o.a0 : x[0] + 1], ['B', 'to', x[0], x[1], 0.1, o.b0 != null ? o.b0 : x[1] - 1], ['Nn', 'strips', 1, 40, 1, 5]);
      if (o.inv || o.mod) out.push(['Sf', 'turn it over', 0, 1, 0.01, 0]);
      if (o.hline) out.push(['Kh', 'line <i>y</i> = <i>k</i>', (o.y || [-4, 6])[0], (o.y || [-4, 6])[1], 0.05, o.k0 != null ? o.k0 : 0.5]);
      if (o.line) out.push(['M2', 'line gradient', -4, 4, 0.1, o.m2 != null ? o.m2 : 1], ['C2', 'line intercept', -6, 6, 0.1, o.c2 != null ? o.c2 : -1]);
      if (o.newton || o.cobweb) out.push(['X0', 'start <i>x</i><sub>0</sub>', x[0], x[1], 0.01, o.s0 != null ? o.s0 : x[1] - 1], ['It', 'steps', 0, 8, 1, 3]);
      return out;
    },
    ch(sc) { const o = sc.o || {}; return (FN[o.f || 'quad'].ch || []).slice(); },
    view: (sc) => ({ yaw: (sc.o && sc.o.fan) || (sc.o && (sc.o.der || sc.o.newton || sc.o.cobweb)) ? 0.62 : 0.32, pitch: 0.22, r: 4.6, at: [0, 0, (sc.o && sc.o.der) ? -1 : 0] }),
    build(g, S) {
      const o = S.o, Fm = FN[o.f || 'quad'], P = S.P, X = o.x || [-5, 5], Y = o.y || [-4, 6];
      const fr = FX.frame({ x: X, y: Y, w: o.w || 8, h: o.h || 5.6 }), M = fr.M, f = (x) => Fm.f(x, P);
      const inY = (y) => isFinite(y) && y >= Y[0] - (Y[1] - Y[0]) * 0.02 && y <= Y[1] + (Y[1] - Y[0]) * 0.02;
      const curve = (fn, col, op, z = 0, xr = X) => g.cv((x) => { const y = fn(x); return inY(y) ? M(x, y, 0).slice(0, 2).concat(z) : null; }, xr[0], xr[1], 320, col, Object.assign({ jump: 1.2 }, op));
      if (o.grid !== false) g.grid(fr, 'xy');
      g.axes(fr, { lab: { x: o.lx || 'x', y: o.ly || 'y' }, fx: o.fx, fy: o.fy, tx: o.tx, ty: o.ty });
      /* the family: the curves for other values of one constant, spread out in depth so they make a surface */
      if (o.fan) {
        const spec = S.kindP.find((s) => s.key === o.fan), lo = spec.min, hi = spec.max, D = o.fanD || 3.2, cur = P[o.fan], zOf = (v) => ((v - cur) / (hi - lo)) * D;
        for (let i = 0; i <= 8; i++) { const v = lo + ((hi - lo) * i) / 8, Q = Object.assign({}, P, { [o.fan]: v }); curve((x) => Fm.f(x, Q), 'a', { a: 0.2 }, zOf(v)); }
        for (let j = 0; j <= 10; j++) { const x = X[0] + ((X[1] - X[0]) * j) / 10; g.cv((v) => { const y = Fm.f(x, Object.assign({}, P, { [o.fan]: v })); return inY(y) ? [M(x, y)[0], M(x, y)[1], zOf(v)] : null; }, lo, hi, 40, 'a', { a: 0.13 }); }
        g.tx([M(X[1], Y[0])[0] + 0.3, M(X[1], Y[0])[1], zOf(hi)], `${o.fan} = ${N(hi)}`, 'g', { size: 11, al: 'l' }); g.tx([M(X[1], Y[0])[0] + 0.3, M(X[1], Y[0])[1], zOf(lo)], `${o.fan} = ${N(lo)}`, 'g', { size: 11, al: 'l' });
      }
      /* the modulus: the parts below the axis turn over it */
      if (o.mod) {
        const th = PI * ease(P.Sf);
        g.cv((x) => { const y = f(x); if (!inY(y) && !inY(-y)) return null; const p = M(x, y); return y >= 0 ? p : rot(p, [1, 0, 0], th, M(0, 0)); }, X[0], X[1], 360, 'a', { w: 1.8, jump: 1.2 });
        if (P.Sf > 0.02) curve(f, 'a', { a: 0.25, d: 1 });
      } else if (!o.hideF) curve(f, 'a', { w: 1.8 });
      /* the inverse: the whole graph turns over the line y = x */
      if (o.inv) {
        const o0 = M(0, 0), u = sub(M(1, 1), o0), th = PI * ease(P.Sf);
        g.l(M(Math.max(X[0], Y[0]), Math.max(X[0], Y[0])), M(Math.min(X[1], Y[1]), Math.min(X[1], Y[1])), 'g', { d: 1, a: 0.8 });
        g.tx(add(M(Math.min(X[1], Y[1]), Math.min(X[1], Y[1])), [0.2, 0.15, 0]), 'y = x', 'g', { size: 12, al: 'l' });
        g.cv((x) => { const y = f(x); if (!isFinite(y) || Math.abs(y) > 40) return null; const p = rot(M(x, y), u, th, o0); return Math.abs(p[0]) < 6 && Math.abs(p[1]) < 5 ? p : null; }, X[0], X[1], 360, 'd', { w: 1.6, jump: 1 });
      }
      const marks = [];
      if (o.roots) rootsOf(f, X[0], X[1]).forEach((r) => { g.pt(M(r, 0), 'c', 4); marks.push(r); if (o.roots !== 'quiet') g.tx(add(M(r, 0), [0, -0.32, 0]), N(r), 'c', { size: 12 }); });
      if (o.tp) rootsOf((x) => deriv(f, x), X[0], X[1]).forEach((r) => { const y = f(r); if (inY(y)) { g.pt(M(r, y), 'd', 4); g.tx(add(M(r, y), [0, y > 0 ? 0.32 : -0.32, 0]), `(${N(r)}, ${N(y)})`, 'd', { size: 12 }); } });
      /* a second graph: a straight line, and where they meet */
      if (o.line) {
        const h = (x) => P.M2 * x + P.C2; curve(h, 'd', { w: 1.4 });
        rootsOf((x) => f(x) - h(x), X[0], X[1]).forEach((r) => { const y = h(r); if (inY(y)) { g.pt(M(r, y), 'c', 4); g.tx(add(M(r, y), [0.15, 0.3, 0]), `(${N(r)}, ${N(y)})`, 'c', { size: 12, al: 'l' }); } });
      }
      /* the horizontal line y = k and the solutions of f(x) = k */
      if (o.hline) { g.l(M(X[0], P.Kh), M(X[1], P.Kh), 'c', { d: 1 }); rootsOf((x) => f(x) - P.Kh, X[0], X[1]).forEach((r) => { g.pt(M(r, P.Kh), 'c', 4); g.l(M(r, P.Kh), M(r, 0), 'c', { a: 0.5, d: 1 }); g.tx(add(M(r, P.Kh), [0, P.Kh >= 0 ? 0.32 : -0.32, 0]), N(r, 1), 'c', { size: 12 }); }); }
      /* the solution of f(x) > 0 marked along the x-axis */
      if (o.sign) { const s = o.sign; let st = null; for (let i = 0; i <= 400; i++) { const x = X[0] + ((X[1] - X[0]) * i) / 400, y = f(x), on = isFinite(y) && (s === '>' ? y > 0 : y < 0); if (on && st == null) st = x; if ((!on || i === 400) && st != null) { g.l(M(st, 0), M(on ? x : x - (X[1] - X[0]) / 400, 0), 'b', { w: 4 }); st = null; } } }
      /* the tangent at x, the chord to x + h, and the gradient function behind */
      if (o.tan || o.chord || o.der) {
        const x0 = P.X, y0 = f(x0), m = deriv(f, x0);
        if (isFinite(y0) && isFinite(m)) {
          const dx = 2.2 / Math.hypot(fr.sx, m * fr.sy);
          if (o.tan || o.der) { g.l(M(x0 - dx, y0 - m * dx), M(x0 + dx, y0 + m * dx), 'c', { w: 1.5 }); g.pt(M(x0, y0), 'c', 4.2); }
          if (o.chord) { const x1 = x0 + P.H, y1 = f(x1), mc = (y1 - y0) / P.H, d2 = 3.2 / Math.hypot(fr.sx, mc * fr.sy); if (isFinite(y1)) { g.l(M(x0 - d2 * 0.4, y0 - mc * d2 * 0.4), M(x1 + d2 * 0.4, y1 + mc * d2 * 0.4), 'e', { w: 1.3 }); g.pt(M(x1, y1), 'e', 4); g.l(M(x0, y0), M(x1, y0), 'e', { d: 1, a: 0.6 }); g.l(M(x1, y0), M(x1, y1), 'e', { d: 1, a: 0.6 }); } }
          if (o.der) {
            const dz = -2.4, fd = (x) => deriv(f, x);
            g.l(M(X[0], 0).slice(0, 2).concat(dz), M(X[1], 0).slice(0, 2).concat(dz), 'g', { a: 0.6 });
            g.tx([M(X[1], 0)[0] + 0.3, M(X[1], 0)[1], dz], 'x', 'g', { it: 1 });
            curve(fd, 'b', { w: 1.5 }, dz); g.tx([M(X[0], 0)[0], M(X[0], Y[1])[1] - 0.2, dz], 'gradient function f ′(x)', 'b', { size: 12, al: 'l' });
            if (o.der2) { const d2z = -4.8, f2 = (x) => deriv(fd, x, 1e-3); g.l(M(X[0], 0).slice(0, 2).concat(d2z), M(X[1], 0).slice(0, 2).concat(d2z), 'g', { a: 0.5 }); curve(f2, 'd', { w: 1.3 }, d2z); g.tx([M(X[0], 0)[0], M(X[0], Y[1])[1] - 0.2, d2z], 'f ″(x)', 'd', { size: 12, al: 'l' }); const yy = f2(x0); if (inY(yy)) g.pt([M(x0, yy)[0], M(x0, yy)[1], d2z], 'd', 3.6); }
            if (inY(m)) { const q = [M(x0, m)[0], M(x0, m)[1], dz]; g.pt(q, 'b', 4); g.l(M(x0, y0), q, 'b', { d: 1, a: 0.7 }); }
          }
        }
      }
      /* strips under the curve: rectangles or trapezia, and the exact area for comparison */
      if (o.area) {
        const a = Math.min(P.A, P.B), b = Math.max(P.A, P.B), n = P.Nn, w = (b - a) / n;
        for (let i = 0; i < n; i++) {
          const x0 = a + i * w, x1 = x0 + w, ya = o.area === 'mid' ? f(x0 + w / 2) : f(x0), yb = o.area === 'trap' ? f(x1) : ya;
          if (!isFinite(ya) || !isFinite(yb)) continue; const q = [M(x0, 0), M(x1, 0), M(x1, clamp(yb, Y[0], Y[1])), M(x0, clamp(ya, Y[0], Y[1]))];
          g.face(q, ya >= 0 ? 'b' : 'e', 0.16); g.pl(q, ya >= 0 ? 'b' : 'e', { a: 0.75, close: 1 });
        }
      }
      /* Newton–Raphson: each step a tangent down to the axis, one step further back each time */
      if (o.newton) { let x = P.X0; S.mem.nr = [x]; for (let k = 0; k < P.It; k++) { const y = f(x), m = deriv(f, x); if (!isFinite(y) || !isFinite(m) || Math.abs(m) < 1e-9) break; const xn = x - y / m, z = -0.22 * k, yc = clamp(y, Y[0], Y[1]); g.l([M(x, 0)[0], M(x, 0)[1], z], [M(x, yc)[0], M(x, yc)[1], z], 'g', { d: 1, a: 0.6 }); if (inY(y)) g.l([M(x, y)[0], M(x, y)[1], z], [M(xn, 0)[0], M(xn, 0)[1], z], 'c', { w: 1.3, a: 1 - k * 0.1 }); g.pt([M(xn, 0)[0], M(xn, 0)[1], z], 'c', 3.4); x = xn; S.mem.nr.push(x); } g.pt(M(P.X0, 0), 'e', 4); }
      /* a cobweb: up to the curve, across to y = x, again and again */
      if (o.cobweb) { g.l(M(Math.max(X[0], Y[0]), Math.max(X[0], Y[0])), M(Math.min(X[1], Y[1]), Math.min(X[1], Y[1])), 'g', { d: 1 }); let x = P.X0; S.mem.cw = [x]; let prev = M(x, 0); for (let k = 0; k < P.It; k++) { const y = f(x); if (!inY(y)) break; const z = -0.18 * k, a1 = [M(x, y)[0], M(x, y)[1], z], b1 = [M(y, y)[0], M(y, y)[1], z]; g.l(prev, a1, 'c', { w: 1.3 }); g.l(a1, b1, 'c', { w: 1.3 }); prev = b1; x = y; S.mem.cw.push(x); } g.pt(M(P.X0, 0), 'e', 4); }
      /* partial fractions: the two simple pieces on their own planes behind the sum */
      if (o.f === 'partial') { const A = FN.partial.A(P), B = FN.partial.B(P); curve((x) => (Math.abs(x - P.a) < 1e-4 ? NaN : A / (x - P.a)), 'b', { w: 1.2 }, -1.6); curve((x) => (Math.abs(x - P.b) < 1e-4 ? NaN : B / (x - P.b)), 'c', { w: 1.2 }, -3.2);
        g.tx([M(X[0], Y[1])[0], M(X[0], Y[1])[1], -1.6], `${N(A)} ÷ (${xm(P.a)})`, 'b', { size: 12, al: 'l' }); g.tx([M(X[0], Y[1])[0], M(X[0], Y[1])[1] - 0.45, -3.2], `${N(B)} ÷ (${xm(P.b)})`, 'c', { size: 12, al: 'l' }); }
      if (o.f === 'trans') { const Q = { a: 1, b: 1, c: 0, d: 0, g: P.g }; curve((x) => FN.trans.f(x, Q), 'g', { a: 0.55, d: 1 }); }
      if (o.asym && o.f === 'recip') { g.l(M(P.h, Y[0]), M(P.h, Y[1]), 'g', { d: 1, a: 0.6 }); g.l(M(X[0], P.v), M(X[1], P.v), 'g', { d: 1, a: 0.6 }); }
    },
    init(S) { S.kindP = (typeof this.p === 'function' ? this.p(S.scene) : this.p).map(([key, label, min, max]) => { const ov = (S.scene.p || {})[key]; return Array.isArray(ov) ? { key, min: ov[0], max: ov[1] } : { key, min, max }; }); },
    read(S) {
      const o = S.o, Fm = FN[o.f || 'quad'], P = S.P, f = (x) => Fm.f(x, P), X = o.x || [-5, 5];
      let s = Fm.eq(P) + (Fm.more && !o.noMore ? Fm.more(P) : '');
      if (o.roots && o.roots !== 'quiet') { const r = rootsOf(f, X[0], X[1]); s += `<br>${r.length ? `Crosses the ${I('x')}-axis at ${r.map((v) => I('x') + ' = ' + N(v)).join(', ')}` : `Does not cross the ${I('x')}-axis here`}`; }
      if (o.tan || o.der) { const m = deriv(f, P.X); s += `<br>At ${I('x')} = ${N(P.X)}: gradient of the tangent = ${N(m, 3)}`; }
      if (o.chord) { const mc = (f(P.X + P.H) - f(P.X)) / P.H; s += `<br>Chord from ${I('x')} = ${N(P.X)} to ${N(P.X + P.H)}: gradient = ${N(mc, 4)} → the tangent's ${N(deriv(f, P.X), 4)} as ${I('h')} → 0`; }
      if (o.area) { const a = Math.min(P.A, P.B), b = Math.max(P.A, P.B), n = P.Nn, w = (b - a) / n; let sum = 0; for (let i = 0; i < n; i++) { const x0 = a + i * w; sum += o.area === 'trap' ? (w * (f(x0) + f(x0 + w))) / 2 : o.area === 'mid' ? w * f(x0 + w / 2) : w * f(x0); }
        s += `<br>${n} ${o.area === 'trap' ? 'trapezia' : 'strips'}: ${N(sum, 4)} · exact ∫ from ${N(a)} to ${N(b)} = ${N(simpson(f, a, b), 4)}`; }
      if (o.inv) s += `<br>${P.Sf > 0.98 ? 'Turned over: the inverse' : 'Turn it over the line ' + I('y') + ' = ' + I('x') + ' to get the inverse'}${Fm.inv ? ': ' + Fm.inv(P) : ''}`;
      if (o.mod) s += `<br>${I('y')} = |${I('f')}(${I('x')})|: ${P.Sf > 0.98 ? 'every part below the axis has turned over it' : 'turn the parts below the axis over it'}`;
      if (o.hline) { const r = rootsOf((x) => f(x) - P.Kh, X[0], X[1]); s += `<br>${I('f')}(${I('x')}) = ${N(P.Kh)}: ${r.length ? r.map((v) => I('x') + ' = ' + N(v, 1)).join(', ') : 'no solutions here'}`; }
      if (o.line) { const r = rootsOf((x) => f(x) - (P.M2 * x + P.C2), X[0], X[1]); s += `<br>Line ${I('y')} = ${poly([[P.M2, 'x'], [P.C2, '']])}: ${r.length ? 'meets the curve at ' + r.map((v) => `(${N(v)}, ${N(P.M2 * v + P.C2)})`).join(', ') : 'misses the curve'}`; }
      if (o.sign) { s += `<br>Shown along the ${I('x')}-axis: where ${I('f')}(${I('x')}) ${o.sign} 0`; }
      if (o.newton && S.mem.nr) s += `<br>${S.mem.nr.map((x, k) => `${I('x')}<sub>${k}</sub> = ${N(x, 5)}`).join(' · ')}`;
      if (o.cobweb && S.mem.cw) s += `<br>${S.mem.cw.map((x, k) => `${I('u')}<sub>${k}</sub> = ${N(x, 4)}`).join(' · ')}`;
      return s;
    }
  });

  /* ---------- vectors ---------- */
  const colVec = (a) => `(${a.map((v) => N(v)).join(', ')})`;
  FX.def('vec', {
    p(sc) {
      const m = (sc.o || {}).m || 'v2';
      if (m === 'v2') return [['a1', '<b>a</b> across', -4, 4, 0.5, 3], ['a2', '<b>a</b> up', -4, 4, 0.5, 1], ['b1', '<b>b</b> across', -4, 4, 0.5, 1], ['b2', '<b>b</b> up', -4, 4, 0.5, 2], ['k', 'scalar <i>k</i>', -2, 3, 0.5, 2]];
      if (m === 'v3') return [['x', '<i>x</i>', -4, 4, 0.5, 3], ['y', '<i>y</i>', -4, 4, 0.5, 2], ['z', '<i>z</i>', -4, 4, 0.5, 2]];
      if (m === 'resolve') return [['F', 'size', 1, 10, 0.5, 6, (sc.o || {}).unit || 'N'], ['th', 'angle', 0, 90, 1, 35, '°']];
      if (m === 'cross') return [['a', '|<b>a</b>|', 1, 4, 0.1, 3], ['b', '|<b>b</b>|', 1, 4, 0.1, 2.5], ['th', 'angle between', 0, 180, 1, 60, '°'], ['h', 'height of <b>c</b>', 0, 3, 0.1, 1.5]];
      if (m === 'line3') return [['ph', 'direction turn', 0, 360, 5, 40, '°'], ['ps', 'direction tilt', -80, 80, 5, -35, '°'], ['l', 'λ', -4, 4, 0.1, 1]];
      return [['vx', 'velocity east', -4, 4, 0.5, 2], ['vy', 'velocity north', -4, 4, 0.5, 1], ['t', 'time <i>t</i>', 0, 4, 0.1, 1.5]];
    },
    ch(sc) { const m = (sc.o || {}).m || 'v2'; return m === 'v2' ? [['op', 'Show', [['sum', 'a + b'], ['diff', 'a − b'], ['k', 'k a']], 'sum']] : m === 'cross' ? [['c3', 'Show', [['ab', 'a × b'], ['vol', 'volume a · (b × c)']], 'ab']] : []; },
    view: (sc) => ({ yaw: 0.5, pitch: (sc.o || {}).m === 'v2' || (sc.o || {}).m === 'motion' || (sc.o || {}).m === 'resolve' ? 0.25 : 0.42, r: 4.6 }),
    build(g, S) {
      const P = S.P, m = S.o.m || 'v2', O = [0, 0, 0];
      if (m === 'v2' || m === 'motion' || m === 'resolve') {
        const fr = FX.frame({ x: [-5, 5], y: [-4, 5], w: 8, h: 7.2 }); g.grid(fr, 'xy', 1); g.axes(fr, { num: false, lab: { x: m === 'motion' ? 'east' : 'x', y: m === 'motion' ? 'north' : 'y' } });
        const M = fr.M;
        if (m === 'v2') {
          const a = [P.a1, P.a2], b = [P.b1, P.b2], A = M(a[0], a[1]), B = M(b[0], b[1]), o0 = M(0, 0);
          if (P.op === 'k') { g.ar(o0, A, 'a', { w: 1.6 }); g.ar(o0, M(P.k * a[0], P.k * a[1]), 'c', { w: 1.3 }); g.tx(add(A, [0.2, 0.2, 0]), 'a', 'a', { it: 1, bold: 1 }); g.tx(add(M(P.k * a[0], P.k * a[1]), [0.2, -0.2, 0]), N(P.k) + 'a', 'c', { bold: 1 }); return; }
          const bb = P.op === 'diff' ? [-b[0], -b[1]] : b, R = M(a[0] + bb[0], a[1] + bb[1]);
          g.ar(o0, A, 'a', { w: 1.6 }); g.ar(A, R, 'b', { w: 1.6 }); g.ar(o0, R, 'c', { w: 2 });
          g.ar(o0, M(bb[0], bb[1]), 'b', { a: 0.35, d: 1 }); g.l(M(bb[0], bb[1]), R, 'a', { a: 0.35, d: 1 });
          g.tx(add(M(a[0] / 2, a[1] / 2), [0, 0.3, 0]), 'a', 'a', { it: 1, bold: 1 }); g.tx(add(M(a[0] + bb[0] / 2, a[1] + bb[1] / 2), [0.3, 0, 0]), P.op === 'diff' ? '−b' : 'b', 'b', { it: 1, bold: 1 });
          g.tx(add(R, [0.3, 0.25, 0]), P.op === 'diff' ? 'a − b' : 'a + b', 'c', { bold: 1 });
          /* lift the triangle a little out of the page so it reads as a path walked */
          g.ar([o0[0], o0[1], 0.9], [A[0], A[1], 0.9], 'a', { a: 0.25 }); g.ar([A[0], A[1], 0.9], [R[0], R[1], 0.9], 'b', { a: 0.25 });
        } else if (m === 'resolve') {
          const th = (P.th * PI) / 180, s = 0.5, o0 = M(-3, -2.5), tip = add(o0, [P.F * s * Math.cos(th), P.F * s * Math.sin(th), 0]);
          g.ar(o0, tip, 'a', { w: 2 }); g.ar(o0, [tip[0], o0[1], 0], 'b', { w: 1.5 }); g.ar([tip[0], o0[1], 0], tip, 'c', { w: 1.5 });
          g.cv((t) => add(o0, [0.9 * Math.cos(t), 0.9 * Math.sin(t), 0]), 0, th, 30, 'g');
          g.tx(add(o0, [1.15 * Math.cos(th / 2), 1.15 * Math.sin(th / 2), 0]), P.th + '°', 'g', { size: 12 });
          g.tx(add(tip, [0.25, 0.2, 0]), `${N(P.F)} ${S.o.unit || 'N'}`, 'a', { bold: 1 }); g.tx([(o0[0] + tip[0]) / 2, o0[1] - 0.35, 0], `${N(P.F * Math.cos(th), 2)} cos part`, 'b', { size: 12 }); g.tx([tip[0] + 0.25, (o0[1] + tip[1]) / 2, 0], `${N(P.F * Math.sin(th), 2)} sin part`, 'c', { size: 12, al: 'l' });
        } else {
          const r0 = [-3, -2], v = [P.vx, P.vy], r = [r0[0] + v[0] * P.t, r0[1] + v[1] * P.t];
          g.cv((t) => M(r0[0] + v[0] * t, r0[1] + v[1] * t), -1, 6, 40, 'g', { d: 1, a: 0.6 });
          for (let k = 0; k <= 4; k++) g.pt(M(r0[0] + v[0] * k, r0[1] + v[1] * k), 'g', 2.4);
          g.ar(M(0, 0), M(r[0], r[1]), 'c', { w: 1.4 }); g.pt(M(r[0], r[1]), 'a', 5); g.ar(M(r[0], r[1]), M(r[0] + v[0], r[1] + v[1]), 'b', { w: 1.6 });
          g.tx(add(M(r[0], r[1]), [0.3, 0.35, 0]), `t = ${N(P.t)}`, 'a', { size: 12, al: 'l' }); g.tx(M(r0[0], r0[1] - 0.45), 'start (−3, −2)', 'g', { size: 11 });
        }
        return;
      }
      if (m === 'v3') {
        const fr = FX.frame({ x: [-4, 4], y: [-4, 4], z: [-4, 4], w: 6, h: 6, d: 6 }), M = fr.M, p = M(P.x, P.y, P.z), o0 = M(0, 0, 0);
        g.axes(fr, { num: false }); g.box(o0, p, 'g', { a: 0.45, d: 1 }); g.ar(o0, p, 'a', { w: 2 }); g.pt(p, 'a', 4);
        g.tx(add(p, [0.3, 0.3, 0]), `(${N(P.x)}, ${N(P.y)}, ${N(P.z)})`, 'a', { size: 12, al: 'l' });
        const L = Math.hypot(P.x, P.y, P.z); if (L > 0) g.ar(o0, M(P.x / L, P.y / L, P.z / L), 'c', { w: 2 });
        return;
      }
      if (m === 'cross') {
        const th = (P.th * PI) / 180, a = [P.a, 0, 0], b = [P.b * Math.cos(th), 0, -P.b * Math.sin(th)], c = cross(a, b), s0 = [-1.6, -1.2, 1.2];
        const A = add(s0, a), B = add(s0, b), AB = add(s0, add(a, b));
        g.face([s0, A, AB, B], 'b', 0.12); g.pl([s0, A, AB, B], 'b', { close: 1, a: 0.6 });
        g.ar(s0, A, 'a', { w: 1.8 }); g.ar(s0, B, 'b', { w: 1.8 }); g.tx(add(A, [0.25, 0.2, 0]), 'a', 'a', { it: 1, bold: 1 }); g.tx(add(B, [0, 0.3, -0.2]), 'b', 'b', { it: 1, bold: 1 });
        const L = len(c), cs = L > 0 ? scl(norm(c), Math.min(3.4, L * 0.45)) : [0, 0, 0];
        if (P.c3 === 'vol') {
          const cv = [0.6, P.h, 0.3]; const C = add(s0, cv), top = [s0, A, AB, B].map((q) => add(q, cv));
          g.pl(top, 'c', { close: 1, a: 0.6 }); [s0, A, AB, B].forEach((q, i) => g.l(q, top[i], 'c', { a: 0.5 })); g.ar(s0, C, 'c', { w: 1.8 }); g.tx(add(C, [0.2, 0.2, 0]), 'c', 'c', { it: 1, bold: 1 });
        } else if (L > 1e-6) { g.ar(s0, add(s0, cs), 'c', { w: 2 }); g.tx(add(s0, add(cs, [0.2, 0.2, 0])), 'a × b', 'c', { bold: 1, al: 'l' }); }
        g.cv((t) => add(s0, [0.7 * Math.cos(t), 0, -0.7 * Math.sin(t)]), 0, th, 30, 'g');
        return;
      }
      if (m === 'line3') {
        /* the plane x + y + 2z = 6 (n = (1, 1, 2)) and the line through A = (−2, 3, 4) with direction d */
        const fr = FX.frame({ x: [-4, 6], y: [-2, 6], z: [-2, 6], w: 6, h: 4.8, d: 4.8 }), M = fr.M, Ap = [-2, 3, 4];
        const ph = (P.ph * PI) / 180, ps = (P.ps * PI) / 180, d = [Math.cos(ps) * Math.cos(ph), Math.sin(ps), Math.cos(ps) * Math.sin(ph)], n = [1, 1, 2];
        g.axes(fr, { num: false });
        const pl = (u, v) => [u, v, (6 - u - v) / 2]; for (let i = 0; i <= 6; i++) { const u = -2 + i * 1.3; g.cv((v) => M(...pl(u, v)), -1, 6, 10, 'b', { a: 0.35 }); g.cv((v) => M(...pl(v, u)), -1, 6, 10, 'b', { a: 0.35 }); }
        g.cv((l) => M(Ap[0] + l * d[0], Ap[1] + l * d[1], Ap[2] + l * d[2]), -6, 6, 40, 'a', { w: 1.6 });
        g.pt(M(...Ap), 'a', 4); g.tx(add(M(...Ap), [0.2, 0.3, 0]), 'A (−2, 3, 4)', 'a', { size: 12, al: 'l' });
        const q = [Ap[0] + P.l * d[0], Ap[1] + P.l * d[1], Ap[2] + P.l * d[2]]; g.pt(M(...q), 'c', 4);
        const dn = dot(d, n); if (Math.abs(dn) > 1e-6) { const lam = (6 - dot(Ap, n)) / dn, X = add(Ap, scl(d, lam)); g.pt(M(...X), 'e', 5); g.tx(add(M(...X), [0.25, -0.3, 0]), 'meets the plane', 'e', { size: 12, al: 'l' }); S.mem.hit = { lam, X }; } else S.mem.hit = null;
        g.ar(M(2, 2, 1), M(2.6, 2.6, 2.2), 'g', {}); g.tx(M(2.7, 2.8, 2.4), 'n', 'g', { it: 1, bold: 1 });
      }
    },
    read(S) {
      const P = S.P, m = S.o.m || 'v2';
      if (m === 'v2') { const a = [P.a1, P.a2], b = [P.b1, P.b2]; if (P.op === 'k') return `${N(P.k)}<b>a</b> = ${colVec(a.map((v) => v * P.k))}, length ${N(Math.abs(P.k) * Math.hypot(...a), 3)} = ${N(Math.abs(P.k))} × |<b>a</b>|`;
        const r = P.op === 'diff' ? [a[0] - b[0], a[1] - b[1]] : [a[0] + b[0], a[1] + b[1]]; return `<b>a</b> = ${colVec(a)}, <b>b</b> = ${colVec(b)} · <b>a</b> ${P.op === 'diff' ? '−' : '+'} <b>b</b> = ${colVec(r)} = ${poly([[r[0], 'i'], [r[1], 'j']])} · length √(${N(r[0] ** 2)} + ${N(r[1] ** 2)}) = ${N(Math.hypot(...r), 3)}`; }
      if (m === 'v3') { const L = Math.hypot(P.x, P.y, P.z); return `<b>p</b> = ${poly([[P.x, 'i'], [P.y, 'j'], [P.z, 'k']])} · |<b>p</b>| = √(${N(P.x ** 2)} + ${N(P.y ** 2)} + ${N(P.z ** 2)}) = ${N(L, 3)}${L ? ` · unit vector ${colVec([P.x / L, P.y / L, P.z / L].map((v) => +v.toFixed(3)))}` : ''}`; }
      if (m === 'resolve') { const th = (P.th * PI) / 180; return `Across: ${N(P.F)} cos ${P.th}° = ${N(P.F * Math.cos(th), 3)} · Up: ${N(P.F)} sin ${P.th}° = ${N(P.F * Math.sin(th), 3)} · together they make the original: √(${N(P.F * Math.cos(th), 2)}² + ${N(P.F * Math.sin(th), 2)}²) = ${N(P.F)}`; }
      if (m === 'cross') { const th = (P.th * PI) / 180, A = P.a * P.b * Math.sin(th); return P.c3 === 'vol' ? `Volume of the box = |<b>a</b> · (<b>b</b> × <b>c</b>)| = base area ${N(A, 3)} × height ${N(P.h)} = ${N(A * P.h, 3)}` : `|<b>a</b> × <b>b</b>| = |<b>a</b>||<b>b</b>| sin θ = ${N(P.a)} × ${N(P.b)} × sin ${P.th}° = ${N(A, 3)}, the area of the parallelogram; it points at right angles to both`; }
      if (m === 'line3') { const h = S.mem.hit; const ph = (P.ph * PI) / 180, ps = (P.ps * PI) / 180, d = [Math.cos(ps) * Math.cos(ph), Math.sin(ps), Math.cos(ps) * Math.sin(ph)], ang = Math.asin(Math.abs(dot(d, [1, 1, 2])) / Math.sqrt(6));
        return `<b>r</b> = (−2, 3, 4) + λ${colVec(d.map((v) => +v.toFixed(2)))} · plane ${I('x')} + ${I('y')} + 2${I('z')} = 6 · ${h ? `meets it at λ = ${N(h.lam, 2)}, point ${colVec(h.X.map((v) => +v.toFixed(2)))}; angle between line and plane ${N((ang * 180) / PI, 1)}°` : 'the line is parallel to the plane'}`; }
      const r = [-3 + P.vx * P.t, -2 + P.vy * P.t]; return `<b>r</b> = (−3, −2) + ${I('t')}(${N(P.vx)}, ${N(P.vy)}) = (${N(r[0])}, ${N(r[1])}) · speed ${N(Math.hypot(P.vx, P.vy), 3)} · distance from the start ${N(Math.hypot(P.vx, P.vy) * P.t, 3)}`;
    }
  });

  /* ---------- mechanics ---------- */
  const spring3 = (g, a, b, coils, r, col, o) => { const d = sub(b, a), L = len(d), u = scl(d, 1 / (L || 1)), [x, y] = perp(u); g.cv((t) => add(add(a, scl(u, L * t)), add(scl(x, r * Math.cos(t * coils * TAU)), scl(y, r * Math.sin(t * coils * TAU)))), 0.04, 0.96, coils * 24, col, o); g.l(a, add(a, scl(u, L * 0.04)), col, o); g.l(add(a, scl(u, L * 0.96)), b, col, o); };
  FX.spring3 = spring3;
  const blockAt = (g, c, ex, ey, ez, col, o) => g.box(sub(c, [ex, ey, ez]), add(c, [ex, ey, ez]), col, o);
  const loopT = (t, T, rest = 1) => t % (T + rest);
  FX.def('mech', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        suvat: [['u', 'start velocity <i>u</i>', -6, 12, 0.5, 2, 'm/s'], ['a', 'acceleration <i>a</i>', -4, 4, 0.1, 1.5, 'm/s²'], ['T', 'time', 1, 8, 0.5, 5, 's']],
        kinem: [['k', 'stretch', 0.5, 2, 0.1, 1]],
        journey: [['v1', 'speed out', 1, 30, 1, 12, 'm/s'], ['t1', 'time out', 2, 20, 1, 10, 's'], ['t2', 'stop', 0, 15, 1, 6, 's'], ['v3', 'speed back', 1, 30, 1, 20, 'm/s']],
        proj: [['u', 'speed <i>u</i>', 2, 30, 0.5, 15, 'm/s'], ['th', 'angle', 0, 90, 1, 40, '°'], ['h', 'height', 0, 20, 0.5, 0, 'm']],
        incline: [['th', 'slope', 0, 60, 1, 25, '°'], ['mu', 'friction μ', 0, 1, 0.01, 0.3], ['m', 'mass', 1, 10, 0.5, 4, 'kg']],
        pulley: [['m1', 'mass on table', 0.5, 8, 0.5, 3, 'kg'], ['m2', 'hanging mass', 0.5, 8, 0.5, 2, 'kg'], ['mu', 'friction μ', 0, 0.8, 0.05, 0.2]],
        beam: [['x', 'load at', 0, 6, 0.1, 4.5, 'm'], ['W', 'load', 0, 300, 10, 120, 'N'], ['c2', 'right support at', 3.5, 6, 0.1, 5, 'm']],
        collide: [['m1', 'mass A', 0.5, 6, 0.5, 2, 'kg'], ['u1', 'velocity A', -6, 8, 0.5, 5, 'm/s'], ['m2', 'mass B', 0.5, 6, 0.5, 3, 'kg'], ['u2', 'velocity B', -6, 8, 0.5, -1, 'm/s'], ['e', 'restitution <i>e</i>', 0, 1, 0.05, 0.5]],
        collide2: [['u', 'speed', 1, 10, 0.5, 6, 'm/s'], ['al', 'angle to the wall', 10, 90, 1, 40, '°'], ['e', 'restitution <i>e</i>', 0, 1, 0.05, 0.6]],
        spring: [['k', 'stiffness <i>k</i>', 5, 80, 1, 30, 'N/m'], ['m', 'mass', 0.2, 4, 0.1, 1, 'kg'], ['A', 'pulled down by', 0, 0.4, 0.01, 0.15, 'm']],
        conical: [['l', 'string', 0.5, 3, 0.1, 1.5, 'm'], ['w', 'angular speed ω', 0.5, 8, 0.1, 3.5, 'rad/s']],
        vcircle: [['u', 'speed at the bottom', 1, 12, 0.1, 7.5, 'm/s'], ['r', 'radius', 0.5, 2, 0.1, 1, 'm']],
        forces: [['F1', 'force 1', 0, 10, 0.5, 6, 'N'], ['F2', 'force 2', 0, 10, 0.5, 5, 'N'], ['a2', 'angle of force 2', 0, 360, 5, 120, '°'], ['F3', 'force 3', 0, 10, 0.5, 4, 'N'], ['a3', 'angle of force 3', 0, 360, 5, 240, '°']],
        work: [['P', 'pull', 0, 80, 1, 40, 'N'], ['al', 'pull above the slope', 0, 60, 1, 20, '°'], ['th', 'slope', 0, 40, 1, 15, '°'], ['mu', 'friction μ', 0, 0.8, 0.05, 0.2]],
        impulse: [['m', 'mass', 0.1, 2, 0.05, 0.5, 'kg'], ['u', 'speed in', 1, 20, 0.5, 10, 'm/s'], ['al', 'angle to the wall', 15, 90, 1, 60, '°'], ['e', 'restitution <i>e</i>', 0, 1, 0.05, 0.7]]
      }[m] || [];
    },
    ch(sc) { const m = (sc.o || {}).m; return m === 'kinem' ? [['s', 'Motion', [['c', 's = t³ − 6t² + 9t'], ['q', 's = 8t − t²'], ['w', 's = 2 sin t']], 'c']] : m === 'pulley' ? [['ty', 'Set-up', [['table', 'table and pulley'], ['both', 'both hanging']], 'table']] : []; },
    anim: true,
    view: (sc) => ({ yaw: { proj: 0.25, beam: 0.35, forces: 0.2, collide2: 0.6, conical: 0.5, vcircle: 0.15, kinem: 0.35 }[(sc.o || {}).m] || 0.4, pitch: { forces: 0.3, collide2: 0.75, conical: 0.35, kinem: 0.18 }[(sc.o || {}).m] || 0.24, r: { kinem: 4.6, proj: 4.6, journey: 4.6, suvat: 4.4 }[(sc.o || {}).m] || 4 }),
    build(g, S) { MECH[S.o.m](g, S, S.o.g || 10); },
    read(S) { return MREAD[S.o.m](S, S.o.g || 10); }
  });
  /* each motion, drawn and read from the same formulas */
  const MECH = {
    suvat(g, S) {
      const P = S.P, T = P.T, t = loopT(S.t, T), s = (x) => P.u * x + 0.5 * P.a * x * x, v = (x) => P.u + P.a * x;
      let lo = 0, hi = 0; for (let i = 0; i <= 40; i++) { const q = s((T * i) / 40); lo = Math.min(lo, q); hi = Math.max(hi, q); }
      const k = 7 / Math.max(4, hi - lo), x0 = -3.5 - lo * k, track = (q) => [x0 + q * k, -1.9, 1.4];
      g.l(track(lo - 0.5 / k), track(hi + 0.5 / k), 'g', { a: 0.6 }); for (let i = 0; i <= Math.floor(T); i++) g.pt(track(s(i)), 'g', 2.3);
      const p = track(s(Math.min(t, T))); g.pt(p, 'a', 6); g.ar(p, add(p, [v(Math.min(t, T)) * 0.12, 0, 0]), 'c', { w: 1.6 });
      /* the velocity–time graph on a wall behind */
      const vs = [v(0), v(T)], V0 = Math.min(0, ...vs) - 1, V1 = Math.max(0, ...vs) + 1, fr = FX.frame({ x: [0, T], y: [V0, V1], w: 7, h: 3.6, at: [0, 0.6, -1.2], c: [T / 2, (V0 + V1) / 2, 0] }), M = fr.M;
      g.axes(fr, { lab: { x: 't (s)', y: 'v (m/s)' }, tx: T > 5 ? 2 : 1 });
      g.cv((x) => M(x, v(x)), 0, T, 60, 'a', { w: 1.6 });
      const tc = Math.min(t, T), n = 24; for (let i = 0; i < n; i++) { const a = (tc * i) / n, b = (tc * (i + 1)) / n; g.face([M(a, 0), M(b, 0), M(b, v(b)), M(a, v(a))], v(a) + v(b) >= 0 ? 'b' : 'e', 0.18); }
      g.l(M(tc, V0), M(tc, V1), 'c', { d: 1, a: 0.6 });
    },
    kinem(g, S) {
      const P = S.P, fns = { c: [(t) => t ** 3 - 6 * t * t + 9 * t, (t) => 3 * t * t - 12 * t + 9, (t) => 6 * t - 12, 4.2], q: [(t) => 8 * t - t * t, (t) => 8 - 2 * t, () => -2, 8], w: [(t) => 2 * Math.sin(t), (t) => 2 * Math.cos(t), (t) => -2 * Math.sin(t), 2 * TAU] }[P.s];
      const T = fns[3] * P.k, tt = loopT(S.t * (T / 6), T, 0.6), tc = Math.min(tt, T), sc = (t) => t / P.k;
      const names = [['s (displacement)', 'a'], ['v = ds/dt', 'b'], ['a = dv/dt', 'c']];
      names.forEach(([nm, col], i) => {
        const fn = (t) => fns[i](sc(t)) / Math.pow(P.k, i); let lo = 0, hi = 0; for (let j = 0; j <= 60; j++) { const y = fn((T * j) / 60); lo = Math.min(lo, y); hi = Math.max(hi, y); }
        const pad = (hi - lo || 1) * 0.15, fr = FX.frame({ x: [0, T], y: [lo - pad, hi + pad], w: 6.4, h: 1.55, at: [0.4, 2.3 - i * 1.85, -i * 0.7], c: [T / 2, (lo + hi) / 2, 0] });
        g.axes(fr, { lab: { x: 't', y: '' }, ty: 0, num: false }); g.tx([fr.M(0, 0)[0] - 0.35, fr.M(0, (lo + hi) / 2)[1], -i * 0.7], nm, col, { size: 12, al: 'r' }); g.cv((t) => fr.M(t, fn(t)), 0, T, 120, col, { w: 1.5 }); g.pt(fr.M(tc, fn(tc)), col, 4); g.l(fr.M(tc, lo - pad), fr.M(tc, hi + pad), 'g', { d: 1, a: 0.4 });
      });
      const s0 = fns[0], lo = Math.min(...Array.from({ length: 61 }, (_, j) => s0(sc((T * j) / 60)))), hi = Math.max(...Array.from({ length: 61 }, (_, j) => s0(sc((T * j) / 60)))), k = 6 / Math.max(1, hi - lo);
      const X = (q) => [-2.6 + (q - lo) * k, -3.4, 1.4]; g.l(X(lo), X(hi), 'g', { a: 0.6 }); g.pt(X(0), 'g', 3); g.tx(add(X(0), [0, -0.3, 0]), 'O', 'g', { size: 11 }); g.pt(X(s0(sc(tc))), 'a', 6); const vv = fns[1](sc(tc)) / P.k; g.ar(X(s0(sc(tc))), add(X(s0(sc(tc))), [vv * 0.15, 0, 0]), 'b', { w: 1.5 });
      S.mem.tc = tc; S.mem.f = fns;
    },
    journey(g, S) {
      const P = S.P, d1 = P.v1 * P.t1, t3 = d1 / P.v3, T = P.t1 + P.t2 + t3, t = Math.min(loopT(S.t * 4, T, 4), T);
      const d = (x) => (x <= P.t1 ? P.v1 * x : x <= P.t1 + P.t2 ? d1 : Math.max(0, d1 - P.v3 * (x - P.t1 - P.t2)));
      const fr = FX.frame({ x: [0, T], y: [0, d1 * 1.1], w: 7, h: 3.8, at: [0, 0.6, -0.8], c: [T / 2, d1 * 0.55, 0] }), M = fr.M;
      g.grid(fr, 'xy'); g.axes(fr, { lab: { x: 'time (s)', y: 'distance from home (m)' } });
      g.cv((x) => M(x, d(x)), 0, T, 200, 'a', { a: 0.25 }); g.cv((x) => M(x, d(x)), 0, t, 200, 'a', { w: 1.8 }); g.pt(M(t, d(t)), 'c', 4.5);
      const road = (q) => [-3.5 + (q / (d1 * 1.1)) * 7, -2.3, 1.6]; g.l(road(0), road(d1 * 1.1), 'g', { a: 0.6 }); g.tx(add(road(0), [0, -0.3, 0]), 'home', 'g', { size: 11 }); blockAt(g, add(road(d(t)), [0, 0.2, 0]), 0.3, 0.17, 0.2, 'c', { w: 1.3 });
      S.mem.T = T; S.mem.d1 = d1; S.mem.t3 = t3;
    },
    proj(g, S, G) {
      const P = S.P, th = (P.th * PI) / 180, ux = P.u * Math.cos(th), uy = P.u * Math.sin(th), Tf = (uy + Math.sqrt(uy * uy + 2 * G * P.h)) / G, R = ux * Tf, H = P.h + (uy * uy) / (2 * G);
      const span = Math.max(10, R * 1.1, H * 1.6), k = 8 / span, O = [-4, -2.2, 0], W = (x, y, z = 0) => [O[0] + x * k, O[1] + y * k, O[2] + z];
      g.l(W(0, 0), W(span, 0), 'g', { a: 0.6 }); if (P.h > 0) g.l(W(0, 0), W(0, P.h), 'g', { a: 0.6 });
      /* the paths at other angles, one behind another */
      for (let a = 10; a <= 80; a += 10) { if (Math.abs(a - P.th) < 1) continue; const tt = (a * PI) / 180, vx = P.u * Math.cos(tt), vy = P.u * Math.sin(tt), T2 = (vy + Math.sqrt(vy * vy + 2 * G * P.h)) / G, z = (a - P.th) * 0.03; g.cv((s) => W(vx * s, P.h + vy * s - 0.5 * G * s * s, z), 0, T2, 50, 'a', { a: 0.16 }); }
      g.cv((s) => W(ux * s, P.h + uy * s - 0.5 * G * s * s), 0, Tf, 90, 'a', { w: 1.6 });
      const t = Math.min(loopT(S.t, Tf, 1), Tf), p = W(ux * t, P.h + uy * t - 0.5 * G * t * t), vy = uy - G * t;
      g.pt(p, 'c', 5.5); g.ar(p, add(p, [ux * k * 0.35, 0, 0]), 'b', { w: 1.4 }); g.ar(p, add(p, [0, vy * k * 0.35, 0]), 'e', { w: 1.4 }); g.ar(p, add(p, [ux * k * 0.35, vy * k * 0.35, 0]), 'c', { w: 1.6 });
      g.l([p[0], O[1], 0], p, 'g', { d: 1, a: 0.35 }); g.pt(W(R, 0), 'd', 3.5); g.tx(add(W(R, 0), [0, -0.3, 0]), N(R, 1) + ' m', 'd', { size: 12 });
      S.mem.r = { Tf, R, H };
    },
    incline(g, S, G) {
      const P = S.P, th = (P.th * PI) / 180, L = 7, base = [-3.5, -2, 0], top = add(base, [L * Math.cos(th), L * Math.sin(th), 0]), u = [-Math.cos(th), -Math.sin(th), 0], nrm = [-Math.sin(th), Math.cos(th), 0];
      g.face([base, add(base, [L * Math.cos(th), 0, 0]), top], 'g', 0.08); g.pl([base, add(base, [L * Math.cos(th), 0, 0]), top], 'g', { close: 1, a: 0.7 });
      [[0, -1.2], [0, 1.2]].forEach(([, z]) => g.pl([add(base, [0, 0, z]), add(base, [L * Math.cos(th), 0, z]), add(top, [0, 0, z])], 'g', { close: 1, a: 0.25 }));
      const slides = Math.tan(th) > P.mu + 1e-9, a = slides ? G * (Math.sin(th) - P.mu * Math.cos(th)) : 0, tt = loopT(S.t, 2.4, 0.8), s = slides ? Math.min(0.5 * a * tt * tt, L - 2.2) : 0;
      const c = add(add(top, scl(u, 1.2 + s)), scl(nrm, 0.52)), bw = 0.52;
      const corner = (i, j, z) => add(add(c, add(scl(u, i * bw), scl(nrm, j * bw))), [0, 0, z]); const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      [-0.45, 0.45].forEach((z) => g.pl(q.map(([i, j]) => corner(i, j, z)), 'a', { close: 1, w: 1.4 })); q.forEach(([i, j]) => g.l(corner(i, j, -0.45), corner(i, j, 0.45), 'a', { w: 1.4 }));
      const F = 0.03, W = P.m * G, R = W * Math.cos(th), Fr = slides ? P.mu * R : W * Math.sin(th);
      g.ar(c, add(c, [0, -W * F, 0]), 'e', { w: 1.6 }); g.tx(add(c, [0.3, -W * F, 0]), `weight ${N(W)} N`, 'e', { size: 12, al: 'l' });
      g.ar(c, add(c, scl(nrm, R * F)), 'b', { w: 1.6 }); g.tx(add(c, scl(nrm, R * F + 0.3)), `R = ${N(R, 1)} N`, 'b', { size: 12 });
      if (Fr > 1e-6) { g.ar(c, add(c, scl(u, -Fr * F)), 'c', { w: 1.6 }); g.tx(add(c, add(scl(u, -Fr * F - 0.2), [0, 0.3, 0])), `friction ${N(Fr, 1)} N`, 'c', { size: 12 }); }
      g.l(c, add(c, scl(u, W * Math.sin(th) * F)), 'e', { d: 1, a: 0.55 }); g.l(c, add(c, scl(nrm, -W * Math.cos(th) * F)), 'e', { d: 1, a: 0.55 });
      g.cv((t) => add(base, [1.1 * Math.cos(t), 1.1 * Math.sin(t), 0]), 0, th, 20, 'g'); g.tx(add(base, [1.45 * Math.cos(th / 2), 1.45 * Math.sin(th / 2), 0]), P.th + '°', 'g', { size: 12 });
      S.mem.r = { slides, a, W, R };
    },
    pulley(g, S, G) {
      const P = S.P, both = P.ty === 'both';
      let a, T; if (both) { a = ((P.m2 - P.m1) * G) / (P.m1 + P.m2); T = (2 * P.m1 * P.m2 * G) / (P.m1 + P.m2); }
      else { const drive = P.m2 * G - P.mu * P.m1 * G; a = drive > 0 ? drive / (P.m1 + P.m2) : 0; T = drive > 0 ? P.m1 * (a + P.mu * G) : P.m2 * G; }
      const tt = loopT(S.t, 1.6, 0.8), s = Math.min(0.5 * Math.abs(a) * tt * tt, 1.4) * Math.sign(a);
      if (both) {
        const pc = [0, 2, 0]; g.ring(pc, [0, 0, 1], 0.45, 'g', {}, 40); g.l([0, 2.6, 0], [0, 3.2, 0], 'g');
        const y1 = -0.6 + s, y2 = -0.6 - s, b1 = [-0.45, y1, 0], b2 = [0.45, y2, 0];
        g.l([-0.45, 2, 0], b1, 'g'); g.l([0.45, 2, 0], b2, 'g'); g.cv((t) => [0.45 * Math.cos(t), 2 + 0.45 * Math.sin(t), 0], 0, PI, 20, 'g');
        blockAt(g, add(b1, [0, -0.3 * Math.cbrt(P.m1), 0]), 0.3 * Math.cbrt(P.m1), 0.3 * Math.cbrt(P.m1), 0.3 * Math.cbrt(P.m1), 'a', { w: 1.4 });
        blockAt(g, add(b2, [0, -0.3 * Math.cbrt(P.m2), 0]), 0.3 * Math.cbrt(P.m2), 0.3 * Math.cbrt(P.m2), 0.3 * Math.cbrt(P.m2), 'c', { w: 1.4 });
        g.tx(add(b1, [-0.9, -0.3, 0]), N(P.m1) + ' kg', 'a', { size: 12 }); g.tx(add(b2, [0.9, -0.3, 0]), N(P.m2) + ' kg', 'c', { size: 12 });
      } else {
        const tbl = [[-4, 0.6, -1], [1.6, 0.6, -1], [1.6, 0.6, 1], [-4, 0.6, 1]]; g.pl(tbl, 'g', { close: 1, a: 0.6 }); g.l([1.6, 0.6, 1], [1.6, -2.6, 1], 'g', { a: 0.4 }); g.l([1.6, 0.6, -1], [1.6, -2.6, -1], 'g', { a: 0.4 });
        const pc = [1.9, 0.9, 0]; g.ring(pc, [0, 0, 1], 0.3, 'g', {}, 30);
        const bx = -1.6 + s, e1 = 0.36 * Math.cbrt(P.m1), e2 = 0.3 * Math.cbrt(P.m2); blockAt(g, [bx, 0.6 + e1, 0], e1, e1, e1, 'a', { w: 1.4 });
        g.l([bx + e1, 0.6 + e1, 0], [1.9, 1.2, 0], 'g'); const hy = -0.4 - s; g.l([2.2, 0.9, 0], [2.2, hy, 0], 'g'); blockAt(g, [2.2, hy - e2, 0], e2, e2, e2, 'c', { w: 1.4 });
        g.tx([bx, 1.6 + e1, 0], N(P.m1) + ' kg', 'a', { size: 12 }); g.tx([2.9, hy - e2, 0], N(P.m2) + ' kg', 'c', { size: 12, al: 'l' });
        if (P.mu > 0) g.ar([bx - e1, 0.6 + e1 * 0.5, 0], [bx - e1 - 0.6, 0.6 + e1 * 0.5, 0], 'e', { w: 1.2 });
      }
      S.mem.r = { a, T };
    },
    beam(g, S, G) {
      const P = S.P, L = 6, Wb = 200, c1 = 1, c2 = P.c2, x = Math.min(P.x, L);
      /* reactions from moments about each support */
      let Rd = (Wb * (L / 2 - c1) + P.W * (x - c1)) / (c2 - c1), Rc = Wb + P.W - Rd, tip = 0;
      if (Rc < -1e-9) { tip = 1; } if (Rd < -1e-9) { tip = -1; }
      const sx = 1.2, X = (q) => -3.6 + q * sx, th = tip ? Math.min(0.18, (S.t % 3) * 0.12) * (tip > 0 ? -1 : 1) : 0, piv = tip > 0 ? [X(c2), 0, 0] : [X(c1), 0, 0];
      const R = (p) => (tip ? rot(p, [0, 0, 1], th, piv) : p);
      const bh = 0.18, bz = 0.5, pts = [[X(0), 0, -bz], [X(L), 0, -bz], [X(L), bh, -bz], [X(0), bh, -bz]];
      [-bz, bz].forEach((z) => g.pl(pts.map((p) => R([p[0], p[1], z])), 'a', { close: 1, w: 1.4 })); pts.forEach((p) => g.l(R([p[0], p[1], -bz]), R([p[0], p[1], bz]), 'a', { w: 1.2 }));
      [c1, c2].forEach((c) => { g.pl([[X(c) - 0.3, -0.7, 0], [X(c) + 0.3, -0.7, 0], [X(c), 0, 0]], 'g', { close: 1 }); });
      const F = 0.008;
      g.ar(R([X(L / 2), 0, 0]), R([X(L / 2), -Wb * F, 0]), 'e', { w: 1.4 }); g.tx(R([X(L / 2), -Wb * F - 0.25, 0]), '200 N (beam)', 'e', { size: 11 });
      if (P.W > 0) { g.ar(R([X(x), bh + P.W * F + 0.3, 0]), R([X(x), bh, 0]), 'c', { w: 1.6 }); g.tx(R([X(x), bh + P.W * F + 0.55, 0]), `${N(P.W)} N`, 'c', { size: 12 }); }
      if (!tip) { g.ar([X(c1), -0.7 - Rc * F, 0], [X(c1), -0.7, 0], 'b', { w: 1.6 }); g.ar([X(c2), -0.7 - Rd * F, 0], [X(c2), -0.7, 0], 'b', { w: 1.6 });
        g.tx([X(c1) - 0.15, -0.95 - Rc * F, 0], `${N(Rc, 1)} N`, 'b', { size: 12, al: 'r' }); g.tx([X(c2) + 0.15, -0.95 - Rd * F, 0], `${N(Rd, 1)} N`, 'b', { size: 12, al: 'l' }); }
      for (let i = 0; i <= L; i++) g.tx([X(i), -0.25, bz + 0.3], i + ' m', 'g', { size: 10 });
      S.mem.r = { Rc, Rd, tip, x };
    },
    collide(g, S) {
      const P = S.P, will = P.u1 > P.u2, mom = P.m1 * P.u1 + P.m2 * P.u2;
      const v1 = will ? (mom - P.m2 * P.e * (P.u1 - P.u2)) / (P.m1 + P.m2) : P.u1, v2 = will ? (mom + P.m1 * P.e * (P.u1 - P.u2)) / (P.m1 + P.m2) : P.u2;
      const r1 = 0.42 * Math.cbrt(P.m1), r2 = 0.42 * Math.cbrt(P.m2), tc = will ? 1.6 : 99, k = will ? 2.6 / ((P.u1 - P.u2) * tc) : 0.3, T = will ? 2 * tc : 3, t = loopT(S.t, T, 0.6);
      const xa = (q) => -1.3 - r1 + P.u1 * k * Math.min(q, tc) + v1 * k * Math.max(0, q - tc), xb = (q) => 1.3 + r2 + P.u2 * k * Math.min(q, tc) + v2 * k * Math.max(0, q - tc), y0 = -0.3;
      g.l([-6, y0, 0], [6, y0, 0], 'g', { a: 0.5 });
      const A = [clamp(xa(t), -5.6, 5.6), y0 + r1, 0], B = [clamp(xb(t), -5.6, 5.6), y0 + r2, 0];
      g.sph(A, r1, 'a', { a: 0.85 }, 6, 8); g.sph(B, r2, 'c', { a: 0.85 }, 6, 8);
      const va = t < tc ? P.u1 : v1, vb = t < tc ? P.u2 : v2;
      if (Math.abs(va) > 0.05) g.ar(add(A, [0, r1 + 0.35, 0]), add(A, [va * 0.25, r1 + 0.35, 0]), 'a', { w: 1.5 }); if (Math.abs(vb) > 0.05) g.ar(add(B, [0, r2 + 0.35, 0]), add(B, [vb * 0.25, r2 + 0.35, 0]), 'c', { w: 1.5 });
      /* momentum as bars laid end to end: before and after reach the same place */
      const s = 0.16, row = (y, p1, p2, lab) => { const x0 = -1.2, x1 = x0 + p1 * s, x2 = x1 + p2 * s; g.face([[x0, y, -1.2], [x1, y, -1.2], [x1, y + 0.32, -1.2], [x0, y + 0.32, -1.2]], 'a', 0.5); g.face([[x1, y, -1.2], [x2, y, -1.2], [x2, y + 0.32, -1.2], [x1, y + 0.32, -1.2]], 'c', 0.5); g.l([x2, y - 0.1, -1.2], [x2, y + 0.42, -1.2], 'ink', { a: 0.7 }); g.tx([x0 - 0.25, y + 0.16, -1.2], lab, 'g', { size: 12, al: 'r' }); };
      row(-1.9, P.m1 * P.u1, P.m2 * P.u2, 'momentum before'); row(-2.6, P.m1 * v1, P.m2 * v2, 'after');
      S.mem.r = { v1, v2, will };
    },
    collide2(g, S) {
      const P = S.P, al = (P.al * PI) / 180, up = P.u * Math.cos(al), un = P.u * Math.sin(al), vn = P.e * un, be = Math.atan2(vn, up), T = 2.4, t = loopT(S.t, T, 0.5), k = 0.45;
      g.face([[-4, -0.4, 0], [4, -0.4, 0], [4, 1.2, 0], [-4, 1.2, 0]], 'g', 0.16); g.pl([[-4, -0.4, 0], [4, -0.4, 0], [4, 1.2, 0], [-4, 1.2, 0]], 'g', { close: 1 }); g.tx([3.2, 1.45, 0], 'smooth wall', 'g', { size: 12 });
      for (let i = 0; i <= 6; i++) g.l([-4, -0.4, i * 0.5], [4, -0.4, i * 0.5], 'h', { a: 0.5 });
      const hit = [0, -0.12, 0.28], inD = [Math.cos(al), 0, -Math.sin(al)], outD = [Math.cos(be), 0, Math.sin(be)];
      const before = (q) => add(hit, scl(inD, -(T / 2 - q) * P.u * k * 0.5)), after = (q) => add(hit, scl(outD, (q - T / 2) * Math.hypot(up, vn) * k * 0.5));
      g.l(before(0), hit, 'a', { d: 1, a: 0.6 }); g.l(hit, after(T), 'c', { d: 1, a: 0.6 });
      const p = t < T / 2 ? before(t) : after(t); g.sph(p, 0.28, t < T / 2 ? 'a' : 'c', { a: 0.9 }, 5, 6);
      g.ar(hit, add(hit, scl(inD, -1.5)), 'a', {}); g.ar(hit, add(hit, scl(outD, 1.5 * Math.hypot(up, vn) / P.u)), 'c', {});
      g.cv((th) => add(hit, [-1 * Math.cos(th), 0, 1 * Math.sin(th)]), 0, al, 20, 'a', { a: 0.7 }); g.cv((th) => add(hit, [1.1 * Math.cos(th), 0, 1.1 * Math.sin(th)]), 0, be, 20, 'c', { a: 0.7 });
      S.mem.r = { up, vn, be };
    },
    spring(g, S, G) {
      const P = S.P, e = (P.m * G) / P.k, w = Math.sqrt(P.k / P.m), y = e + P.A * Math.cos(w * S.t), sc = 3.2 / Math.max(0.5, e + P.A + 0.3), top = [0, 2.6, 0];
      g.l([-1, 2.6, -0.6], [1, 2.6, -0.6], 'g'); g.l([-1, 2.6, 0.6], [1, 2.6, 0.6], 'g'); g.l([-1, 2.6, -0.6], [-1, 2.6, 0.6], 'g'); g.l([1, 2.6, -0.6], [1, 2.6, 0.6], 'g');
      const L0 = 1.2, bob = add(top, [0, -(L0 + y * sc), 0]); spring3(g, top, bob, 12, 0.22, 'a', { w: 1.2 });
      const r = 0.25 * Math.cbrt(P.m); blockAt(g, add(bob, [0, -r, 0]), r, r, r, 'c', { w: 1.4 });
      g.l([1.2, 2.6 - (L0 + e * sc), 0], [1.8, 2.6 - (L0 + e * sc), 0], 'b', { d: 1 }); g.tx([1.95, 2.6 - (L0 + e * sc), 0], 'rest position', 'b', { size: 11, al: 'l' });
      /* the energy stores as bars: kinetic, elastic, and gravity measured from the lowest point; their total never changes */
      const x = y, ke = 0.5 * P.m * (P.A * w * Math.sin(w * S.t)) ** 2, epe = 0.5 * P.k * x * x, gpe = P.m * G * (e + P.A - x), tot = ke + epe + gpe || 1, base = [-3.4, -2.4, 0];
      [['kinetic', ke, 'c'], ['elastic', epe, 'a'], ['gravity', gpe, 'b']].forEach(([nm, v, col], i) => { const h = (Math.max(0, v) / tot) * 2.6, x0 = base[0] + i * 1.25; g.face([[x0, base[1], 0], [x0 + 0.55, base[1], 0], [x0 + 0.55, base[1] + h, 0], [x0, base[1] + h, 0]], col, 0.45); g.pl([[x0, base[1] + h, 0], [x0 + 0.55, base[1] + h, 0]], col, {}); g.tx([x0 + 0.27, base[1] - 0.25, 0], nm, col, { size: 10 }); });
      S.mem.r = { e, w };
    },
    conical(g, S, G) {
      const P = S.P, c = G / (P.w * P.w * P.l), th = c >= 1 ? 0 : Math.acos(c), r = P.l * Math.sin(th), h = P.l * Math.cos(th), sc = 3.2 / Math.max(1, P.l), top = [0, 2.4, 0];
      const ang = P.w * S.t, bob = add(top, [r * sc * Math.cos(ang), -h * sc, r * sc * Math.sin(ang)]);
      g.l([-0.8, 2.6, 0], [0.8, 2.6, 0], 'g', { w: 1.4 }); g.l(top, bob, 'a', { w: 1.4 }); g.sph(bob, 0.18, 'c', { a: 0.9 }, 4, 6);
      if (th > 0.01) { g.ring(add(top, [0, -h * sc, 0]), [0, 1, 0], r * sc, 'c', { a: 0.45, d: 1 }); for (let k = 0; k < 12; k++) { const a = (k * TAU) / 12; g.l(top, add(top, [r * sc * Math.cos(a), -h * sc, r * sc * Math.sin(a)]), 'a', { a: 0.12 }); } g.l(top, add(top, [0, -h * sc, 0]), 'g', { d: 1, a: 0.5 }); g.l(add(top, [0, -h * sc, 0]), bob, 'g', { d: 1, a: 0.5 }); }
      g.ar(bob, add(bob, [0, -0.9, 0]), 'e', {}); const td = norm(sub(top, bob)); g.ar(bob, add(bob, scl(td, 0.9 / Math.max(0.2, Math.cos(th)))), 'b', {});
      S.mem.r = { th, r };
    },
    vcircle(g, S, G) {
      const P = S.P, R = P.r, sc = 2.2 / R, O = [0, 0.2, 0], vAt = (ph) => P.u * P.u - 2 * G * R * (1 - Math.cos(ph)), TAt = (ph) => vAt(ph) / R + G * Math.cos(ph);
      /* where the string first goes slack (tension per kg below zero), if it does */
      let slack = null; for (let i = 0; i <= 720; i++) { const ph = (i * PI) / 720; if (TAt(ph) < 0) { slack = ph; break; } }
      let stop = null; if (slack == null) for (let i = 0; i <= 720; i++) { const ph = (i * PI) / 720; if (vAt(ph) < 0) { stop = ph; break; } }
      const pos = (ph) => add(O, [R * sc * Math.sin(ph), -R * sc * Math.cos(ph), 0]);
      g.ring(O, [0, 0, 1], R * sc, 'g', { a: 0.4, d: 1 }); g.pt(O, 'g', 3);
      const lim = slack != null ? slack : stop != null ? stop : TAU, T = 4, tt = loopT(S.t, T, 0.4) / T;
      let ph = Math.min(lim, tt * (slack == null && stop == null ? TAU : lim * 1.0)), p = pos(ph);
      if (slack != null && tt * TAU > slack) { const v = Math.sqrt(Math.max(0, vAt(slack))), p0 = pos(slack), vd = [Math.cos(slack) * v, Math.sin(slack) * v, 0], s = (tt * TAU - slack) * 0.35; p = add(p0, [vd[0] * s * sc * 0.25, (vd[1] * s - 0.5 * G * s * s) * sc * 0.25, 0]); g.cv((q) => add(p0, [vd[0] * q * sc * 0.25, (vd[1] * q - 0.5 * G * q * q) * sc * 0.25, 0]), 0, 1.2, 40, 'e', { d: 1, a: 0.6 }); }
      else g.l(O, p, 'a', { w: 1.3 });
      g.cv((q) => pos(q), 0, Math.min(lim, TAU), 120, 'c', { a: 0.5 }); g.sph(p, 0.16, 'c', { a: 0.9 }, 4, 6);
      if (slack != null) { g.pt(pos(slack), 'e', 5); g.tx(add(pos(slack), [0.3, 0.2, 0]), 'string goes slack', 'e', { size: 12, al: 'l' }); }
      S.mem.r = { slack, stop };
    },
    forces(g, S) {
      const P = S.P, F = [[P.F1, 0], [P.F2, (P.a2 * PI) / 180], [P.F3, (P.a3 * PI) / 180]], v = F.map(([f, a]) => [f * Math.cos(a), f * Math.sin(a)]), Rr = v.reduce((s, q) => [s[0] + q[0], s[1] + q[1]], [0, 0]), k = 0.3;
      const O = [-1.9, 0.3, 0.8], cols = ['a', 'b', 'c'];
      g.sph(O, 0.14, 'g', {}, 3, 4); v.forEach((q, i) => { if (F[i][0] > 0) { g.ar(O, add(O, [q[0] * k, q[1] * k, 0]), cols[i], { w: 1.7 }); g.tx(add(O, [q[0] * k * 1.15, q[1] * k * 1.15 + 0.12, 0]), `${N(F[i][0])} N`, cols[i], { size: 12 }); } });
      if (Math.hypot(...Rr) > 0.05) { g.ar(O, add(O, [Rr[0] * k, Rr[1] * k, 0]), 'e', { w: 2.2 }); g.tx(add(O, [Rr[0] * k * 0.6, Rr[1] * k * 0.6 - 0.32, 0]), 'resultant', 'e', { size: 12 }); }
      /* the same forces nose to tail on a plane behind: the gap that closes the shape is the resultant */
      let p = [1.6, -1.2, -1.4]; const start = p;
      v.forEach((q, i) => { if (F[i][0] > 0) { const np = add(p, [q[0] * k, q[1] * k, 0]); g.ar(p, np, cols[i], { w: 1.4 }); p = np; } });
      if (Math.hypot(...Rr) > 0.05) g.ar(start, p, 'e', { w: 1.8, d: 1 }); g.tx(add(start, [0, -0.35, 0]), 'nose to tail', 'g', { size: 11 });
      S.mem.R = Rr;
    },
    work(g, S, G) {
      const P = S.P, th = (P.th * PI) / 180, al = (P.al * PI) / 180, m = 5, d = 4, L = 7.4, base = [-3.7, -2, 0], dir = [Math.cos(th), Math.sin(th), 0], nrm = [-Math.sin(th), Math.cos(th), 0];
      g.pl([base, add(base, [L * Math.cos(th), 0, 0]), add(base, scl(dir, L))], 'g', { close: 1, a: 0.6 });
      const R = m * G * Math.cos(th) - P.P * Math.sin(al), Fr = P.mu * Math.max(0, R), net = P.P * Math.cos(al) - m * G * Math.sin(th) - Fr, a = net / m;
      const tt = loopT(S.t, 2, 0.8), s = net > 0 ? Math.min(0.5 * a * tt * tt, d) : 0, c = add(add(base, scl(dir, 1.3 + s)), scl(nrm, 0.35));
      blockAt(g, c, 0.35, 0.35, 0.35, 'a', { w: 1.3 }); const pd = add(scl(dir, Math.cos(al)), scl(nrm, Math.sin(al)));
      g.ar(c, add(c, scl(pd, 0.3 + P.P * 0.025)), 'c', { w: 1.6 }); g.tx(add(c, scl(pd, 0.55 + P.P * 0.025)), `${N(P.P)} N`, 'c', { size: 12 });
      g.l(add(base, scl(dir, 1.3)), add(base, scl(dir, 1.3 + d)), 'b', { w: 3, a: 0.5 }); g.tx(add(add(base, scl(dir, 1.3 + d / 2)), [0, -0.3, 0]), `${d} m`, 'b', { size: 12 });
      S.mem.r = { R, Fr, net, m, d };
    },
    impulse(g, S) {
      const P = S.P, al = (P.al * PI) / 180, u = [P.u * Math.cos(al), -P.u * Math.sin(al)], v = [P.u * Math.cos(al), P.e * P.u * Math.sin(al)], J = [P.m * (v[0] - u[0]), P.m * (v[1] - u[1])], k = 0.16, hit = [0, -1.6, 0];
      g.l([-4, -1.6, 0], [4, -1.6, 0], 'g', { w: 1.6 }); g.l([-4, -1.6, -1], [4, -1.6, -1], 'g', { a: 0.3 }); g.l([-4, -1.6, 1], [4, -1.6, 1], 'g', { a: 0.3 });
      g.ar(add(hit, [-u[0] * k, -u[1] * k, 0]), hit, 'a', { w: 1.6 }); g.ar(hit, add(hit, [v[0] * k, v[1] * k, 0]), 'c', { w: 1.6 });
      g.ar([2.2, -0.5, 0], [2.2 + J[0] * k * 2, -0.5 + J[1] * k * 2, 0], 'e', { w: 2 }); g.tx([2.2, -0.75, 0], 'impulse on the ball', 'e', { size: 12 });
      const T = 2, t = loopT(S.t, T, 0.4), p = t < T / 2 ? add(hit, scl([-u[0] * k, -u[1] * k, 0], 1 - (2 * t) / T)) : add(hit, scl([v[0] * k, v[1] * k, 0], (2 * t) / T - 1)); g.sph(add(p, [0, 0.18, 0]), 0.18, 'b', {}, 4, 6);
      S.mem.J = J;
    }
  };
  const MREAD = {
    suvat(S) { const P = S.P, t = Math.min(loopT(S.t, P.T), P.T), v = P.u + P.a * t, s = P.u * t + 0.5 * P.a * t * t; return `${I('t')} = ${N(t, 1)} s · ${I('v')} = ${I('u')} + ${I('at')} = ${N(P.u)} + ${N(P.a)} × ${N(t, 1)} = ${N(v, 2)} m/s · ${I('s')} = ${I('ut')} + ½${I('at')}² = ${N(s, 2)} m (the shaded area) · check ${I('v')}² = ${I('u')}² + 2${I('as')}: ${N(v * v, 2)} = ${N(P.u * P.u + 2 * P.a * s, 2)}`; },
    kinem(S) { const tc = S.mem.tc || 0, f = S.mem.f; if (!f) return ''; const k = S.P.k, t = tc / k; return `${I('t')} = ${N(tc, 2)} · ${I('s')} = ${N(f[0](t), 2)} · ${I('v')} = ${N(f[1](t) / k, 2)} · ${I('a')} = ${N(f[2](t) / k / k, 2)}${Math.abs(f[1](t)) < 0.15 ? ' · at rest for an instant: the graph of ' + I('s') + ' turns here' : ''}`; },
    journey(S) { const P = S.P, r = S.mem; if (!r.T) return ''; return `Out: gradient ${N(P.v1)} m/s for ${N(P.t1)} s (${N(r.d1)} m) · stopped ${N(P.t2)} s (flat line) · back at ${N(P.v3)} m/s in ${N(r.t3, 1)} s · average speed = total distance ÷ total time = ${N(2 * r.d1)} ÷ ${N(r.T, 1)} = ${N((2 * r.d1) / r.T, 2)} m/s`; },
    proj(S, G) { const r = S.mem.r; if (!r) return ''; return `Time of flight ${N(r.Tf, 2)} s · range ${N(r.R, 2)} m · greatest height ${N(r.H, 2)} m (${I('g')} = ${G} m/s²) · across: steady ${N(S.P.u * Math.cos((S.P.th * PI) / 180), 2)} m/s; up and down: changes by ${G} m/s each second`; },
    incline(S, G) { const r = S.mem.r, P = S.P, th = (P.th * PI) / 180; if (!r) return ''; return `Down the slope: ${N(r.W, 1)} sin ${P.th}° = ${N(r.W * Math.sin(th), 2)} N · friction can give at most μ${I('R')} = ${N(P.mu)} × ${N(r.R, 2)} = ${N(P.mu * r.R, 2)} N · ${r.slides ? `it slides: ${I('a')} = ${I('g')}(sin θ − μ cos θ) = ${N(r.a, 2)} m/s²` : 'it stays put: friction matches the pull down the slope'}`; },
    pulley(S, G) { const r = S.mem.r; if (!r) return ''; return `${I('a')} = ${N(r.a, 2)} m/s² · tension ${I('T')} = ${N(r.T, 2)} N${r.a === 0 && S.P.ty !== 'both' ? ' · friction holds it: nothing moves' : ''} (${I('g')} = ${G} m/s²)`; },
    beam(S) { const r = S.mem.r; if (!r) return ''; return r.tip ? `It tips about the ${r.tip > 0 ? 'right' : 'left'} support: the other reaction would have to pull down, and supports can only push. Move the load back.` : `Reactions ${N(r.Rc, 1)} N and ${N(r.Rd, 1)} N · up = down: ${N(r.Rc + r.Rd, 1)} N = 200 + ${N(S.P.W)} N · moments balance about any point`; },
    collide(S) { const P = S.P, r = S.mem.r; if (!r) return ''; if (!r.will) return 'A is not catching B: they never meet. Make A faster than B.'; const ke0 = 0.5 * P.m1 * P.u1 ** 2 + 0.5 * P.m2 * P.u2 ** 2, ke1 = 0.5 * P.m1 * r.v1 ** 2 + 0.5 * P.m2 * r.v2 ** 2; return `After: A ${N(r.v1, 2)} m/s, B ${N(r.v2, 2)} m/s · momentum ${N(P.m1 * P.u1 + P.m2 * P.u2, 2)} before and ${N(P.m1 * r.v1 + P.m2 * r.v2, 2)} after · speed of separation = ${I('e')} × speed of approach = ${N(P.e)} × ${N(P.u1 - P.u2)} · kinetic energy lost ${N(ke0 - ke1, 2)} J`; },
    collide2(S) { const P = S.P, r = S.mem.r; if (!r) return ''; return `Along the wall: ${N(r.up, 2)} m/s, unchanged (smooth wall) · away from the wall: ${N(P.e)} × ${N(P.u * Math.sin((P.al * PI) / 180), 2)} = ${N(r.vn, 2)} m/s · leaves at ${N((r.be * 180) / PI, 1)}° to the wall with speed ${N(Math.hypot(r.up, r.vn), 2)} m/s`; },
    spring(S, G) { const P = S.P, r = S.mem.r; if (!r) return ''; return `At rest it stretches ${I('mg')} ÷ ${I('k')} = ${N(r.e, 3)} m · it bobs with period 2π√(${I('m')} ÷ ${I('k')}) = ${N((TAU / r.w), 2)} s, whatever the pull · total energy stays the same`; },
    conical(S, G) { const P = S.P, r = S.mem.r; if (!r) return ''; return r.th > 0.01 ? `cos θ = ${I('g')} ÷ (ω²${I('l')}) = ${N(G / (P.w * P.w * P.l), 3)}, so θ = ${N((r.th * 180) / PI, 1)}° · radius ${N(r.r, 2)} m · one turn every ${N(TAU / P.w, 2)} s · tension = ${I('m')}ω²${I('l')} (it grows with ω²)` : `Too slow: ω² ${I('l')} < ${I('g')}, so the string hangs straight down`; },
    vcircle(S, G) { const P = S.P, r = S.mem.r; if (!r) return ''; const need = Math.sqrt(5 * G * P.r); return r.slack != null ? `Speed ${N(P.u)} m/s at the bottom is less than √(5${I('gr')}) = ${N(need, 2)} m/s: the string goes slack ${N((r.slack * 180) / PI, 0)}° round, and the ball falls as a projectile` : r.stop != null ? `Too slow to reach the side: it swings back like a pendulum` : `Fast enough: at the top the tension is still ${N(P.u * P.u / P.r - 5 * G, 2)} N per kg · it needs at least √(5${I('gr')}) = ${N(need, 2)} m/s at the bottom`; },
    forces(S) { const R = S.mem.R; if (!R) return ''; const m = Math.hypot(...R); return m < 0.05 ? 'In balance: the forces add to nothing, and nose to tail they close into a triangle' : `Resultant ${N(m, 2)} N at ${N((Math.atan2(R[1], R[0]) * 180) / PI, 0)}° · on a 2 kg mass it gives ${I('a')} = ${I('F')} ÷ ${I('m')} = ${N(m / 2, 2)} m/s²`; },
    work(S, G) { const P = S.P, r = S.mem.r; if (!r) return ''; const wp = P.P * Math.cos((P.al * PI) / 180) * r.d, wg = r.m * G * Math.sin((P.th * PI) / 180) * r.d, wf = r.Fr * r.d; return `Over ${r.d} m: the pull does ${N(wp, 1)} J · lifting takes ${N(wg, 1)} J · friction takes ${N(wf, 1)} J · ${wp - wg - wf > 0 ? `kinetic energy gained ${N(wp - wg - wf, 1)} J` : 'the pull is not enough to drag it up'}`; },
    impulse(S) { const J = S.mem.J; if (!J) return ''; return `Impulse = change in momentum = ${N(Math.hypot(...J), 2)} N s, straight out of the wall: along the wall nothing changes`; }
  };
})();
