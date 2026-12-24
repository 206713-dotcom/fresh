/* Elements — Explore scenes of probability and statistics (drawn by ../../../fresh-explore.js):
     dist    discrete distributions as columns (binomial, Poisson, geometric, negative binomial, your own), the mean as
             the balance point, the running total behind; tests with their critical regions; the generating function;
             chi-squared; a Galton board; the central limit theorem; dice; two-way tables; two dice; probability trees
     curve   continuous distributions: the normal curve and its family, t, a pdf with its cdf behind, the two errors
             of a test, twenty confidence intervals one behind another
     data    data: the mean as a balance, spread as squares, histograms with unequal classes, cumulative frequency,
             box plots, scatter graphs with their least-squares squares, pie and bar charts, sampling */
(function () {
  'use strict';
  const FX = window.FreshExplore; if (!FX) return;
  const { add, sub, scl, norm } = FX.v, { clamp, lerp, ease, PI, TAU } = FX.m, N = FX.n, I = (s) => `<i>${s}</i>`, nCr = FX.s.nCr, Phi = FX.s.Phi, npdf = FX.s.npdf, lgamma = FX.s.lgamma;
  const col = (g, x, h, z, c, w = 0.34, a = 0.2, y0 = -1.6) => { if (h <= 1e-9) { g.l([x - w / 2, y0, z], [x + w / 2, y0, z], c, { a: 0.6 }); return; } g.box([x - w / 2, y0, z - w / 2], [x + w / 2, y0 + h, z + w / 2], c, { w: 1.1 }); g.face([[x - w / 2, y0 + h, z - w / 2], [x + w / 2, y0 + h, z - w / 2], [x + w / 2, y0 + h, z + w / 2], [x - w / 2, y0 + h, z + w / 2]], c, a); };
  const pmfs = {
    binom: (P) => { const out = []; for (let k = 0; k <= P.n; k++) out.push([k, nCr(P.n, k) * Math.pow(P.p, k) * Math.pow(1 - P.p, P.n - k)]); return out; },
    poisson: (P) => { const out = [], top = Math.ceil(Math.max(10, P.l + 4 * Math.sqrt(P.l))); let v = Math.exp(-P.l); for (let k = 0; k <= top; k++) { out.push([k, v]); v *= P.l / (k + 1); } return out; },
    geom: (P) => { const out = []; for (let k = 1; k <= 20; k++) out.push([k, Math.pow(1 - P.p, k - 1) * P.p]); return out; },
    nbin: (P) => { const out = []; for (let x = P.r; x <= P.r + 24; x++) out.push([x, nCr(x - 1, P.r - 1) * Math.pow(P.p, P.r) * Math.pow(1 - P.p, x - P.r)]); return out; },
    drv: (P) => { const p4 = Math.max(0, 1 - P.p1 - P.p2 - P.p3); return [[1, P.p1], [2, P.p2], [3, P.p3], [4, p4]]; }
  };
  const stats = (pm) => { const E = pm.reduce((s, [x, p]) => s + x * p, 0), V = pm.reduce((s, [x, p]) => s + x * x * p, 0) - E * E; return { E, V }; };
  /* the chi-squared cdf, for the critical value and p-value (series for the lower incomplete gamma) */
  const gammaP = (a, x) => { if (x <= 0) return 0; let s = 1 / a, t = s; for (let n = 1; n < 200; n++) { t *= x / (a + n); s += t; if (t < s * 1e-12) break; } return Math.min(1, s * Math.exp(-x + a * Math.log(x) - lgamma(a))); };
  const chiCdf = (x, k) => gammaP(k / 2, x / 2), chiPdf = (x, k) => (x <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - lgamma(k / 2)));
  const invert = (F, p, lo, hi) => { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (F(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  FX.def('dist', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        binom: [['n', 'trials <i>n</i>', 1, 30, 1, 10], ['p', 'chance <i>p</i>', 0, 1, 0.01, 0.35], ['k', 'P(X ≤ <i>k</i>), <i>k</i> =', 0, 30, 1, 4]],
        poisson: [['l', 'rate λ', 0.2, 10, 0.1, 3], ['k', 'P(X ≤ <i>k</i>), <i>k</i> =', 0, 20, 1, 3]],
        geom: [['p', 'chance <i>p</i>', 0.05, 0.9, 0.01, 0.3], ['k', 'P(X ≤ <i>k</i>), <i>k</i> =', 1, 20, 1, 3]],
        nbin: [['r', 'successes <i>r</i>', 1, 6, 1, 3], ['p', 'chance <i>p</i>', 0.1, 0.9, 0.01, 0.4], ['k', 'P(X ≤ <i>k</i>), <i>k</i> =', 1, 30, 1, 8]],
        drv: [['p1', 'P(X = 1)', 0, 1, 0.01, 0.1], ['p2', 'P(X = 2)', 0, 1, 0.01, 0.3], ['p3', 'P(X = 3)', 0, 1, 0.01, 0.4]],
        hyp: [['n', 'trials <i>n</i>', 5, 30, 1, 20], ['p0', 'H₀: <i>p</i> =', 0.05, 0.95, 0.05, 0.3], ['al', 'significance', 1, 10, 0.5, 5, '%'], ['x', 'observed <i>x</i>', 0, 30, 1, 2]],
        hypP: [['l0', 'H₀: λ =', 1, 10, 0.5, 4], ['al', 'significance', 1, 10, 0.5, 5, '%'], ['x', 'observed <i>x</i>', 0, 20, 1, 9]],
        pgf: [['p', 'chance <i>p</i>', 0.05, 0.95, 0.01, 0.4], ['n', '<i>n</i> or λ', 1, 12, 1, 5], ['t', '<i>t</i>', 0, 1.2, 0.01, 0.8]],
        chi: [['s', 'how far from expected', 0, 1.5, 0.05, 0.5], ['al', 'significance', 1, 10, 0.5, 5, '%']],
        galton: [['n', 'rows', 3, 12, 1, 8], ['p', 'chance of going right', 0.1, 0.9, 0.05, 0.5]],
        clt: [['n', 'dice per sample', 1, 30, 1, 4]],
        dice: [['sp', 'rolls each second', 1, 60, 1, 20]],
        twoway: [['a', 'A and B', 0, 30, 1, 12], ['b', 'A, not B', 0, 30, 1, 8], ['c', 'B, not A', 0, 30, 1, 6], ['d', 'neither', 0, 30, 1, 14]],
        sum2: [['k', 'total of the two dice', 2, 12, 1, 7]],
        tree: [['pa', 'P(A)', 0, 1, 0.01, 0.4], ['pb', 'P(B | A)', 0, 1, 0.01, 0.7], ['pc', 'P(B | not A)', 0, 1, 0.01, 0.2]]
      }[m] || [];
    },
    ch(sc) { const m = (sc.o || {}).m; return m === 'hyp' ? [['tail', 'H₁', [['lo', 'p is less'], ['hi', 'p is more'], ['two', 'p is different']], (sc.o || {}).tail || 'lo']] : m === 'pgf' ? [['d', 'Distribution', [['binom', 'binomial'], ['poisson', 'Poisson'], ['geom', 'geometric']], 'binom']] : m === 'sum2' ? [['op', 'Combine', [['sum', 'add'], ['prod', 'multiply'], ['diff', 'difference']], 'sum']] : []; },
    anim: true,
    view: (sc) => ({ yaw: ['sum2', 'twoway', 'tree'].includes((sc.o || {}).m) ? 0.6 : 0.32, pitch: ['sum2', 'twoway'].includes((sc.o || {}).m) ? 0.55 : 0.3, r: 4.6, at: [0, 0, ['binom', 'poisson', 'geom', 'nbin', 'drv'].includes((sc.o || {}).m) ? -0.5 : 0] }),
    build(g, S) { DI[S.o.m](g, S); },
    read(S) { return DIR[S.o.m](S); }
  });
  /* columns for a probability function, the running total behind, and the mean as a balance point */
  const bars = (g, pm, kCut, opts = {}) => {
    const xs = pm.map((q) => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), span = x1 - x0 + 1, s = Math.min(0.62, 7 / span), X = (x) => -3.5 + (x - x0 + 0.5) * s, top = Math.max(...pm.map((q) => q[1]), 1e-9), k = 2.8 / top;
    g.l([X(x0) - s, -1.6, 0.4], [X(x1) + s, -1.6, 0.4], 'g', { a: 0.6 });
    let cum = 0;
    pm.forEach(([x, p]) => { cum += p; const on = opts.on ? opts.on(x) : x <= kCut; col(g, X(x), p * k, 0.4, opts.cl ? opts.cl(x) : on ? 'c' : 'a', s * 0.72, on ? 0.3 : 0.14); if (!opts.noCum) col(g, X(x), cum * 1.5, -1.7, 'h', s * 0.45, 0.04); if (span <= 16 || x % 2 === 0) g.tx([X(x), -1.92, 0.4], String(x), 'g', { size: 10 }); });
    if (!opts.noCum) g.tx([X(x0) - s, -1.6 + 1.5, -1.7], 'running total, up to 1', 'g', { size: 10, al: 'r' });
    const { E } = stats(pm); if (!opts.noMean) { g.pl([[X(E) - 0.18, -2.05, 0.4], [X(E) + 0.18, -2.05, 0.4], [X(E), -1.62, 0.4]], 'e', { close: 1, w: 1.3 }); g.tx([X(E), -2.3, 0.4], 'mean', 'e', { size: 10 }); }
    return { X, s, k };
  };
  const DI = {
    binom(g, S) { bars(g, pmfs.binom(S.P), S.P.k); },
    poisson(g, S) {
      const P = S.P, pm = pmfs.poisson(P); bars(g, pm, P.k);
      /* events arriving at random on a time line in front: the count in each unit of time is Poisson */
      const R = FX.rng(7 + Math.floor(S.t / 6)), T = 6, t = S.t % T, line = (u) => [-3.5 + u * (7 / T), 2.2, 1.4]; g.l(line(0), line(T), 'g', { a: 0.6 });
      for (let i = 1; i < T; i++) g.l(add(line(i), [0, -0.12, 0]), add(line(i), [0, 0.12, 0]), 'g', { a: 0.6 });
      let u = 0; while (true) { u += -Math.log(1 - R()) / P.l; if (u > t) break; g.pt(line(u), 'c', 3); }
    },
    geom(g, S) { bars(g, pmfs.geom(S.P), S.P.k); },
    nbin(g, S) { bars(g, pmfs.nbin(S.P), S.P.k); },
    drv(g, S) { bars(g, pmfs.drv(S.P), -1, { on: () => false }); },
    hyp(g, S) {
      const P = S.P, pm = pmfs.binom({ n: P.n, p: P.p0 }), a = P.al / 100, cdf = (k) => pm.filter(([x]) => x <= k).reduce((s, q) => s + q[1], 0), up = (k) => pm.filter(([x]) => x >= k).reduce((s, q) => s + q[1], 0);
      let lo = -1, hi = P.n + 1; const aa = P.tail === 'two' ? a / 2 : a;
      if (P.tail !== 'hi') { while (lo + 1 <= P.n && cdf(lo + 1) <= aa) lo++; } if (P.tail !== 'lo') { while (hi - 1 >= 0 && up(hi - 1) <= aa) hi--; }
      const inCR = (x) => x <= lo || x >= hi; S.mem.cr = [lo, hi];
      bars(g, pm, -1, { cl: (x) => (x === Math.min(P.x, P.n) ? 'c' : inCR(x) ? 'e' : 'a'), on: (x) => inCR(x) || x === P.x, noCum: true });
    },
    hypP(g, S) {
      const P = S.P, pm = pmfs.poisson({ l: P.l0 }), a = P.al / 100, up = (k) => pm.filter(([x]) => x >= k).reduce((s, q) => s + q[1], 0);
      let hi = pm.length; while (hi - 1 >= 0 && up(hi - 1) <= a) hi--; S.mem.hi = hi;
      bars(g, pm, -1, { cl: (x) => (x === P.x ? 'c' : x >= hi ? 'e' : 'a'), on: (x) => x >= hi || x === P.x, noCum: true });
    },
    pgf(g, S) {
      const P = S.P, pm = P.d === 'binom' ? pmfs.binom({ n: P.n, p: P.p }) : P.d === 'poisson' ? pmfs.poisson({ l: P.n * 0.5 }) : pmfs.geom({ p: P.p }), G = (t) => pm.reduce((s, [x, p]) => s + p * Math.pow(t, x), 0);
      bars(g, pm, -1, { on: () => false, noCum: true });
      const fr = FX.frame({ x: [0, 1.2], y: [0, 1.6], w: 2.6, h: 2.6, at: [2.4, 0.4, -1.8], c: [0.6, 0.8, 0] }); g.axes(fr, { lab: { x: 't', y: 'G(t)' }, tx: 0.5, ty: 0.5 });
      g.cv((t) => { const v = G(t); return v < 1.6 ? fr.M(t, v) : null; }, 0, 1.2, 60, 'c', { w: 1.5 }); g.pt(fr.M(1, 1), 'd', 4); const v = G(P.t); if (v < 1.6) g.pt(fr.M(P.t, v), 'c', 4);
      const m = FX.calc.deriv(G, 1, 1e-4); g.l(fr.M(0.7, 1 - 0.3 * m), fr.M(1.15, 1 + 0.15 * m), 'd', { d: 1 }); S.mem.G = G; S.mem.pm = pm;
    },
    chi(g, S) {
      const P = S.P, E = [20, 20, 20, 20, 20], dev = [8, -5, 3, -9, 3], O = E.map((e, i) => e + dev[i] * P.s), s = 1.1;
      O.forEach((o, i) => { const x = -3.2 + i * s; col(g, x - 0.17, o * 0.09, 0.5, 'a', 0.3, 0.2); col(g, x + 0.17, E[i] * 0.09, 0.5, 'g', 0.3, 0.06); const c = (o - E[i]) ** 2 / E[i]; col(g, x, c * 0.5, -0.9, 'e', 0.3, 0.3); g.tx([x, -1.9, 0.5], 'ABCDE'[i], 'g', { size: 11 }); });
      g.tx([-3.9, -1.2, 0.5], 'observed and expected', 'a', { size: 10, al: 'r' }); g.tx([-3.9, -1.2, -0.9], '(O − E)² ÷ E', 'e', { size: 10, al: 'r' });
      const X2 = O.reduce((acc, o, i) => acc + (o - E[i]) ** 2 / E[i], 0), cv = invert((x) => chiCdf(x, 4), 1 - P.al / 100, 0, 40), fr = FX.frame({ x: [0, 16], y: [0, 0.2], w: 3, h: 1.8, at: [2.6, 1.6, -1.6], c: [8, 0.1, 0] });
      g.axes(fr, { lab: { x: 'χ²', y: '' }, tx: 4, ty: 0, num: true }); g.cv((x) => fr.M(x, chiPdf(x, 4)), 0.01, 16, 80, 'b', { w: 1.3 });
      for (let x = cv; x < 16; x += 0.4) g.l(fr.M(x, 0), fr.M(x, chiPdf(x, 4)), 'e', { a: 0.5 }); if (X2 < 16) { g.pt(fr.M(X2, 0), 'c', 4.5); g.l(fr.M(X2, 0), fr.M(X2, 0.18), 'c', { d: 1 }); }
      S.mem.r = { X2, cv };
    },
    galton(g, S) {
      const P = S.P, n = P.n, s = 3.2 / n, top = 2.2, peg = (r, k) => [(k - r / 2) * s * 1.1, top - r * s * 0.9, 0];
      for (let r = 0; r < n; r++) for (let k = 0; k <= r; k++) g.pt(peg(r, k), 'g', 2.4);
      /* balls: each step goes right with chance p; the counts pile up as the binomial shape */
      const R = FX.rng(11), counts = Array(n + 1).fill(0), done = Math.min(400, Math.floor(S.t * 25));
      for (let b = 0; b < done; b++) { let k = 0; for (let r = 0; r < n; r++) if (R() < P.p) k++; counts[k]++; }
      const maxC = Math.max(1, ...counts), binTop = top - n * s * 0.9 - 0.2, hk = 2.2 / Math.max(maxC, 1);
      counts.forEach((c, k) => { const x = (k - n / 2) * s * 1.1; col(g, x, c * hk, 0, 'a', s * 0.9, 0.2, binTop - 2.4); const pk = nCr(n, k) * Math.pow(P.p, k) * Math.pow(1 - P.p, n - k) * done; g.pt([x, binTop - 2.4 + pk * hk, 0.3], 'c', 3); });
      /* one ball on its way down */
      const step = Math.floor((S.t * 6) % (n + 1)), R2 = FX.rng(100 + Math.floor((S.t * 6) / (n + 1))); let k = 0; for (let r = 0; r < step; r++) if (R2() < P.p) k++; g.sph(add(peg(step, k), [0, 0.15, 0]), 0.09, 'c', {}, 3, 4);
      S.mem.done = done;
    },
    clt(g, S) {
      const P = S.P, n = P.n, R = FX.rng(5), m = Math.min(600, Math.floor(S.t * 30) + 1), bins = 30, lo = 1, hi = 6, cnt = Array(bins).fill(0);
      for (let i = 0; i < m; i++) { let s = 0; for (let j = 0; j < n; j++) s += 1 + Math.floor(R() * 6); const mean = s / n; cnt[Math.min(bins - 1, Math.floor(((mean - lo) / (hi - lo)) * bins))]++; }
      const w = 7 / bins, X = (v) => -3.5 + ((v - lo) / (hi - lo)) * 7, top = Math.max(...cnt, 1), hk = 2.8 / top;
      cnt.forEach((c, i) => col(g, -3.5 + (i + 0.5) * w, c * hk, 0, 'a', w * 0.85, 0.18));
      const sd = Math.sqrt(35 / 12 / n), dens = (v) => npdf(v, 3.5, sd) * m * ((hi - lo) / bins); g.cv((v) => [X(v), -1.6 + dens(v) * hk, 0.4], lo, hi, 120, 'c', { w: 1.6 });
      g.l([-3.6, -1.6, 0], [3.6, -1.6, 0], 'g', {}); [1, 2, 3, 4, 5, 6].forEach((v) => g.tx([X(v), -1.9, 0], String(v), 'g', { size: 10 })); S.mem.m = m;
    },
    dice(g, S) {
      const P = S.P, R = FX.rng(3), n = Math.min(3000, Math.floor(S.t * P.sp) + 1), cnt = Array(6).fill(0), six = []; let c6 = 0;
      for (let i = 0; i < n; i++) { const f = Math.floor(R() * 6); cnt[f]++; if (f === 5) c6++; if (i % Math.max(1, Math.floor(n / 120)) === 0) six.push([i + 1, c6 / (i + 1)]); }
      cnt.forEach((c, i) => col(g, -2.8 + i * 0.75, (c / n) * 10, 0.6, i === 5 ? 'c' : 'a', 0.5, 0.2)); g.l([-3.3, -1.6 + 10 / 6, 0.6], [1.3, -1.6 + 10 / 6, 0.6], 'e', { d: 1 }); g.tx([1.5, -1.6 + 10 / 6, 0.6], '1/6', 'e', { size: 11, al: 'l' });
      [1, 2, 3, 4, 5, 6].forEach((v, i) => g.tx([-2.8 + i * 0.75, -1.9, 0.6], String(v), 'g', { size: 10 }));
      const fr = FX.frame({ x: [0, Math.max(10, n)], y: [0, 0.5], w: 3.4, h: 2.2, at: [2.2, 0.8, -1.6], c: [Math.max(10, n) / 2, 0.25, 0] }); g.axes(fr, { lab: { x: 'rolls', y: '' }, ty: 0.25, tx: 0, num: true });
      g.pl(six.map(([x, y]) => fr.M(x, y)), 'c', { w: 1.3 }); g.l(fr.M(0, 1 / 6), fr.M(Math.max(10, n), 1 / 6), 'e', { d: 1 }); S.mem.r = { n, c6 };
    },
    twoway(g, S) {
      const P = S.P, cells = [[P.a, 'c', 0, 0], [P.b, 'a', 1, 0], [P.c, 'b', 0, 1], [P.d, 'g', 1, 1]], u = 0.3;
      cells.forEach(([n, c, i, j]) => { const ox = -2.3 + i * 2.6, oz = -1.3 + j * 2.4; for (let q = 0; q < n; q++) { const x = ox + (q % 5) * u * 1.15, z = oz + Math.floor(q / 5) % 5 * u * 1.15, y = -1.6 + Math.floor(q / 25) * u * 1.15; g.box([x, y, z], [x + u, y + u, z + u], c, { a: 0.8 }); } });
      g.tx([-1.8, -1.9, -2.0], 'A', 'ink', { bold: 1 }); g.tx([0.8, -1.9, -2.0], 'not A', 'ink', { bold: 1 }); g.tx([-3.2, -1.9, -0.8], 'B', 'ink', { bold: 1 }); g.tx([-3.2, -1.9, 1.6], 'not B', 'ink', { bold: 1 });
    },
    sum2(g, S) {
      const P = S.P, f = { sum: (a, b) => a + b, prod: (a, b) => a * b, diff: (a, b) => Math.abs(a - b) }[P.op], mx = { sum: 12, prod: 36, diff: 5 }[P.op], s = 0.62;
      let hits = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) { const v = f(a, b), on = v === P.k; if (on) hits++; col(g, (a - 3.5) * s, (v / mx) * 2.6, (b - 3.5) * s, on ? 'c' : 'a', s * 0.8, on ? 0.35 : 0.08); }
      for (let a = 1; a <= 6; a++) { g.tx([(a - 3.5) * s, -1.75, 2.6 * s + 0.35], String(a), 'g', { size: 11 }); g.tx([2.6 * s + 0.35, -1.75, (a - 3.5) * s], String(a), 'g', { size: 11 }); }
      g.tx([0, -2.1, 2.6 * s + 0.8], 'first dice', 'g', { size: 11 }); g.tx([2.6 * s + 1.1, -2.1, 0], 'second dice', 'g', { size: 11, al: 'l' }); S.mem.hits = hits;
    },
    tree(g, S) {
      const P = S.P, root = [-3.2, 0, 0], A = [-0.6, 1.3, 0], nA = [-0.6, -1.3, 0], leaves = [[A, [2.4, 2.1, -0.5], P.pb, 'A and B'], [A, [2.4, 0.6, 0.5], 1 - P.pb, 'A, not B'], [nA, [2.4, -0.6, -0.5], P.pc, 'not A, B'], [nA, [2.4, -2.1, 0.5], 1 - P.pc, 'neither']];
      const w = (p) => 0.6 + p * 3.4; g.l(root, A, 'a', { w: w(P.pa) }); g.l(root, nA, 'a', { w: w(1 - P.pa) }); g.tx(add(scl(add(root, A), 0.5), [0, 0.3, 0]), N(P.pa, 2), 'a', { size: 12 }); g.tx(add(scl(add(root, nA), 0.5), [0, -0.3, 0]), N(1 - P.pa, 2), 'a', { size: 12 });
      leaves.forEach(([from, to, p, lab], i) => { const pp = (i < 2 ? P.pa : 1 - P.pa) * p, isB = i === 0 || i === 2; g.l(from, to, isB ? 'c' : 'b', { w: w(p) }); g.tx(add(scl(add(from, to), 0.5), [0, 0.25, 0]), N(p, 2), isB ? 'c' : 'b', { size: 11 }); g.tx(add(to, [0.25, 0, 0]), `${lab}: ${N(pp, 3)}`, isB ? 'c' : 'b', { size: 12, al: 'l' }); g.pt(to, isB ? 'c' : 'b', 3.5); });
      g.pt(root, 'ink', 4); g.pt(A, 'a', 4); g.pt(nA, 'a', 4); g.tx(add(A, [0, 0.35, 0]), 'A', 'ink', { bold: 1 }); g.tx(add(nA, [0, -0.35, 0]), 'not A', 'ink', { bold: 1 });
    }
  };
  const tail = (pm, k) => pm.filter(([x]) => x <= k).reduce((s, q) => s + q[1], 0);
  const DIR = {
    binom(S) { const P = S.P, pm = pmfs.binom(P), { E, V } = stats(pm), k = Math.min(P.k, P.n); return `X ~ B(${P.n}, ${N(P.p)}) · P(X = ${k}) = ${P.n}C${k} × ${N(P.p)}<sup>${k}</sup> × ${N(1 - P.p)}<sup>${P.n - k}</sup> = ${N(pm[k][1], 4)} · P(X ≤ ${k}) = ${N(tail(pm, k), 4)} · mean ${I('np')} = ${N(E, 3)}, variance ${I('np')}(1 − ${I('p')}) = ${N(V, 3)}`; },
    poisson(S) { const P = S.P, pm = pmfs.poisson(P), k = Math.min(P.k, pm.length - 1); return `X ~ Po(${N(P.l)}) · P(X = ${k}) = e<sup>−λ</sup>λ<sup>${k}</sup> ÷ ${k}! = ${N(pm[k][1], 4)} · P(X ≤ ${k}) = ${N(tail(pm, k), 4)} · mean = variance = λ = ${N(P.l)} · above: events at random, ${N(P.l)} a unit on average`; },
    geom(S) { const P = S.P; return `X ~ Geo(${N(P.p)}): the trial with the first success · P(X = ${P.k}) = (1 − ${I('p')})<sup>${P.k - 1}</sup>${I('p')} = ${N(Math.pow(1 - P.p, P.k - 1) * P.p, 4)} · P(X ≤ ${P.k}) = 1 − (1 − ${I('p')})<sup>${P.k}</sup> = ${N(1 - Math.pow(1 - P.p, P.k), 4)} · mean 1 ÷ ${I('p')} = ${N(1 / P.p, 3)}`; },
    nbin(S) { const P = S.P, pm = pmfs.nbin(P); return `X ~ NB(${P.r}, ${N(P.p)}): the trial with the ${P.r}th success · P(X ≤ ${P.k}) = ${N(tail(pm, P.k), 4)} · mean ${I('r')} ÷ ${I('p')} = ${N(P.r / P.p, 3)}, variance ${I('r')}(1 − ${I('p')}) ÷ ${I('p')}² = ${N((P.r * (1 - P.p)) / (P.p * P.p), 3)}`; },
    drv(S) { const P = S.P, pm = pmfs.drv(P), tot = P.p1 + P.p2 + P.p3, { E, V } = stats(pm); return tot > 1 + 1e-9 ? `The probabilities add to more than 1 (${N(tot, 2)}): not a probability distribution. Lower one.` : `P(X = 4) = 1 − ${N(tot, 2)} = ${N(1 - tot, 2)} · E(X) = Σ${I('x')}${I('p')} = ${N(E, 3)}, the balance point · Var(X) = Σ${I('x')}²${I('p')} − E(X)² = ${N(V, 3)}`; },
    hyp(S) { const P = S.P, pm = pmfs.binom({ n: P.n, p: P.p0 }), [lo, hi] = S.mem.cr || [-1, 99], x = Math.min(P.x, P.n), pv = P.tail === 'lo' ? tail(pm, x) : P.tail === 'hi' ? 1 - tail(pm, x - 1) : Math.min(1, 2 * Math.min(tail(pm, x), 1 - tail(pm, x - 1))), cr = [lo >= 0 ? `X ≤ ${lo}` : '', hi <= P.n ? `X ≥ ${hi}` : ''].filter(Boolean).join(' or ') || 'empty';
      return `H₀: ${I('p')} = ${N(P.p0)} · critical region (red) ${cr} at ${N(P.al)}% · observed ${x}: p-value ${N(pv, 4)} ${pv <= P.al / 100 ? '≤' : '>'} ${N(P.al / 100)}, so ${pv <= P.al / 100 ? 'reject H₀' : 'do not reject H₀'}`; },
    hypP(S) { const P = S.P, pm = pmfs.poisson({ l: P.l0 }), pv = 1 - tail(pm, P.x - 1); return `H₀: λ = ${N(P.l0)}, H₁: λ > ${N(P.l0)} · critical region X ≥ ${S.mem.hi} · observed ${P.x}: P(X ≥ ${P.x}) = ${N(pv, 4)}, so ${pv <= P.al / 100 ? 'reject H₀' : 'do not reject H₀'}`; },
    pgf(S) { const G = S.mem.G; if (!G) return ''; const { E } = stats(S.mem.pm); return `G(${I('t')}) = E(${I('t')}<sup>X</sup>) = Σ P(X = ${I('x')})${I('t')}<sup>x</sup> · G(1) = ${N(G(1), 4)} (always 1) · G′(1) = ${N(FX.calc.deriv(G, 1, 1e-4), 3)} = E(X) = ${N(E, 3)} · G(${N(S.P.t)}) = ${N(G(S.P.t), 4)}`; },
    chi(S) { const r = S.mem.r; if (!r) return ''; return `χ² = Σ(O − E)² ÷ E = ${N(r.X2, 3)} with 5 − 1 = 4 degrees of freedom · critical value at ${N(S.P.al)}%: ${N(r.cv, 3)} · ${r.X2 > r.cv ? 'too far from expected: reject the model' : 'close enough: no evidence against the model'}`; },
    galton(S) { const P = S.P; return `${S.mem.done || 0} balls through ${P.n} rows · each row a fair or biased choice (right with chance ${N(P.p)}) · the pile follows B(${P.n}, ${N(P.p)}) (dots): mean ${N(P.n * P.p, 2)}, sd ${N(Math.sqrt(P.n * P.p * (1 - P.p)), 2)}`; },
    clt(S) { const n = S.P.n; return `${S.mem.m || 0} samples of ${n} dice · the means pile up around 3.5 with sd √(35/12 ÷ ${n}) = ${N(Math.sqrt(35 / 12 / n), 3)} · even though one dice is flat, the mean of many is close to normal`; },
    dice(S) { const r = S.mem.r; if (!r) return ''; return `${r.n} rolls · sixes so far ${r.c6}: relative frequency ${N(r.c6 / r.n, 4)} · it settles near the probability 1/6 = 0.1667 as the rolls pile up`; },
    twoway(S) { const P = S.P, T = P.a + P.b + P.c + P.d || 1, pb = (P.a + P.c) / T, pab = P.a + P.c ? P.a / (P.a + P.c) : 0, pa = (P.a + P.b) / T; return `P(A | B) = ${P.a} ÷ ${P.a + P.c} = ${N(pab, 3)} (only the B column counts) · P(A) = ${N(pa, 3)} · ${Math.abs(pab - pa) < 0.01 ? 'equal: A and B are independent' : 'different: knowing B changes the chance of A'} · P(B) = ${N(pb, 3)}`; },
    sum2(S) { return `${S.mem.hits} of the 36 equally likely outcomes give ${S.P.k}: P = ${S.mem.hits}/36 = ${N(S.mem.hits / 36, 4)}`; },
    tree(S) { const P = S.P, pB = P.pa * P.pb + (1 - P.pa) * P.pc; return `Multiply along a branch: P(A and B) = ${N(P.pa)} × ${N(P.pb)} = ${N(P.pa * P.pb, 4)} · add the branches that end in B: P(B) = ${N(pB, 4)} · P(A | B) = ${N(P.pa * P.pb, 4)} ÷ ${N(pB, 4)} = ${N(pB ? (P.pa * P.pb) / pB : 0, 4)}`; }
  };

  /* ---------- continuous distributions ---------- */
  const tpdf = (x, v) => Math.exp(lgamma((v + 1) / 2) - lgamma(v / 2) - 0.5 * Math.log(v * PI) - ((v + 1) / 2) * Math.log(1 + (x * x) / v));
  const PDFS = { tri: { f: (x) => (x >= 0 && x <= 2 ? x / 2 : 0), a: 0, b: 2, name: `${I('f')}(${I('x')}) = ${I('x')} ÷ 2 for 0 ≤ ${I('x')} ≤ 2` }, sq: { f: (x) => (x >= 0 && x <= 2 ? (3 * x * x) / 8 : 0), a: 0, b: 2, name: `${I('f')}(${I('x')}) = 3${I('x')}² ÷ 8 for 0 ≤ ${I('x')} ≤ 2` }, unif: { f: (x) => (x >= 0 && x <= 2 ? 0.5 : 0), a: 0, b: 2, name: `uniform on [0, 2]` }, hump: { f: (x) => (x >= 0 && x <= 2 ? 0.75 * x * (2 - x) : 0), a: 0, b: 2, name: `${I('f')}(${I('x')}) = ¾${I('x')}(2 − ${I('x')})` } };
  FX.def('curve', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        normal: [['mu', 'mean μ', -2, 2, 0.1, 0], ['sd', 'sd σ', 0.4, 2, 0.05, 1], ['a', 'from', -4, 4, 0.1, -1], ['b', 'to', -4, 4, 0.1, 1]],
        t: [['v', 'degrees of freedom ν', 1, 30, 1, 4]],
        pdf: [['c', 'from', 0, 2, 0.05, 0.5], ['d', 'to', 0, 2, 0.05, 1.5]],
        power: [['c', 'critical value', 50, 56, 0.1, 52.6], ['m1', 'true mean', 50, 58, 0.1, 54], ['n', 'sample size', 4, 64, 1, 16]],
        ci: [['n', 'sample size', 4, 100, 1, 20], ['lv', 'confidence', 80, 99, 1, 95, '%']]
      }[m] || [];
    },
    ch(sc) { return (sc.o || {}).m === 'pdf' ? [['f', 'Density', [['tri', 'x ÷ 2'], ['sq', '3x² ÷ 8'], ['unif', 'uniform'], ['hump', '¾x(2 − x)']], 'tri']] : []; },
    anim: true,
    view: (sc) => ({ yaw: (sc.o || {}).m === 'ci' ? 0.75 : 0.35, pitch: 0.28, r: 4.6, at: [0, 0, (sc.o || {}).m === 'ci' ? -1.2 : -0.4] }),
    build(g, S) {
      const P = S.P, m = S.o.m;
      if (m === 'normal') {
        const fr = FX.frame({ x: [-5, 5], y: [0, 1], w: 8, h: 3.6, at: [0, 0.2, 0] }), M = fr.M; g.axes(fr, { lab: { x: 'x', y: '' }, ty: 0 });
        for (let i = 0; i < 7; i++) { const s = 0.4 + i * 0.27, z = (s - P.sd) * -1.2; g.cv((x) => [M(x, 0)[0], M(x, Math.min(1, npdf(x, P.mu, s)))[1], z], -5, 5, 100, 'a', { a: 0.15 }); }
        g.cv((x) => M(x, npdf(x, P.mu, P.sd)), -5, 5, 160, 'a', { w: 1.8 });
        const a = Math.min(P.a, P.b), b = Math.max(P.a, P.b); for (let x = a; x <= b; x += 0.05) g.l(M(x, 0), M(x, npdf(x, P.mu, P.sd)), 'c', { a: 0.4 });
        g.l(M(P.mu, 0), M(P.mu, npdf(P.mu, P.mu, P.sd)), 'g', { d: 1 }); [-1, 1].forEach((k) => g.l(M(P.mu + k * P.sd, 0), M(P.mu + k * P.sd, npdf(P.mu + k * P.sd, P.mu, P.sd)), 'g', { d: 1, a: 0.5 }));
      } else if (m === 't') {
        const fr = FX.frame({ x: [-5, 5], y: [0, 0.42], w: 8, h: 3.6, at: [0, 0.2, 0] }), M = fr.M; g.axes(fr, { lab: { x: 't', y: '' }, ty: 0 });
        [1, 2, 4, 8, 16, 30].forEach((v) => g.cv((x) => [M(x, 0)[0], M(x, tpdf(x, v))[1], (v - P.v) * -0.08], -5, 5, 100, 'a', { a: 0.15 }));
        g.cv((x) => M(x, npdf(x, 0, 1)), -5, 5, 120, 'ink', { d: 1 }); g.cv((x) => M(x, tpdf(x, P.v)), -5, 5, 160, 'a', { w: 1.8 });
        const F = (x) => 0.5 + FX.calc.simpson((u) => tpdf(u, P.v), 0, x, 200), tc = invert(F, 0.975, 0, 30); S.mem.tc = tc; for (let x = Math.min(tc, 5); x <= 5; x += 0.05) { g.l(M(x, 0), M(x, tpdf(x, P.v)), 'e', { a: 0.5 }); g.l(M(-x, 0), M(-x, tpdf(-x, P.v)), 'e', { a: 0.5 }); }
      } else if (m === 'pdf') {
        const D = PDFS[P.f], fr = FX.frame({ x: [-0.4, 2.4], y: [0, 1.6], w: 6, h: 3.4, at: [0, 0.2, 0.6] }), M = fr.M; g.axes(fr, { lab: { x: 'x', y: 'f(x)' }, tx: 0.5, ty: 0.5 });
        g.cv((x) => M(x, D.f(x)), -0.4, 2.4, 200, 'a', { w: 1.8, jump: 0.5 }); const c = Math.min(P.c, P.d), d = Math.max(P.c, P.d); for (let x = c; x <= d + 1e-9; x += 0.025) g.l(M(x, 0), M(x, D.f(x)), 'c', { a: 0.45 });
        const F = (x) => FX.calc.simpson(D.f, 0, clamp(x, 0, 2), 200), fr2 = FX.frame({ x: [-0.4, 2.4], y: [0, 1.6], w: 6, h: 3.4, at: [0, 0.2, -1.6] }); g.l(fr2.M(-0.4, 0), fr2.M(2.4, 0), 'g', { a: 0.6 }); g.cv((x) => fr2.M(x, F(x)), -0.4, 2.4, 120, 'b', { w: 1.5 }); g.tx(fr2.M(2.5, 1.05), 'F(x)', 'b', { size: 12, al: 'l' });
        const med = invert(F, 0.5, 0, 2); g.l(fr2.M(-0.4, 0.5), fr2.M(med, 0.5), 'd', { d: 1 }); g.l(fr2.M(med, 0.5), fr2.M(med, 0), 'd', { d: 1 }); g.pt(fr2.M(med, 0.5), 'd', 4); S.mem.med = med; S.mem.F = F;
      } else if (m === 'power') {
        const se = 8 / Math.sqrt(P.n), fr = FX.frame({ x: [44, 62], y: [0, 0.4], w: 8, h: 3.4, at: [0, 0.2, 0] }), M = fr.M; g.axes(fr, { lab: { x: 'sample mean', y: '' }, ty: 0, tx: 2 });
        const h0 = (x) => npdf(x, 50, se), h1 = (x) => npdf(x, P.m1, se), sc = 0.4 / Math.max(h0(50), 1e-9), Y = (v) => Math.min(0.4, v * sc * 0.9);
        g.cv((x) => M(x, Y(h0(x))), 44, 62, 160, 'a', { w: 1.6 }); g.cv((x) => [M(x, Y(h1(x)))[0], M(x, Y(h1(x)))[1], -1], 44, 62, 160, 'b', { w: 1.6 });
        for (let x = P.c; x <= 62; x += 0.08) g.l(M(x, 0), M(x, Y(h0(x))), 'e', { a: 0.5 }); for (let x = 44; x <= P.c; x += 0.08) g.l([M(x, 0)[0], M(x, 0)[1], -1], [M(x, Y(h1(x)))[0], M(x, Y(h1(x)))[1], -1], 'd', { a: 0.4 });
        g.l([M(P.c, 0)[0], M(P.c, 0)[1], 0.3], [M(P.c, 0.4)[0], M(P.c, 0.4)[1], -1.3], 'c', { w: 1.6 }); g.tx(M(50, 0.42), 'H₀: μ = 50', 'a', { size: 11 }); g.tx([M(P.m1, 0.42)[0], M(P.m1, 0.42)[1], -1], 'true μ', 'b', { size: 11 });
        S.mem.r = { a: 1 - Phi((P.c - 50) / se), b: Phi((P.c - P.m1) / se) };
      } else {
        /* twenty samples; each interval one behind another; the true mean 50 is the plane */
        const lv = P.lv / 100, z = invert((x) => Phi(x), 0.5 + lv / 2, 0, 5), se = 8 / Math.sqrt(P.n), R = FX.rng(1 + Math.floor(S.t / 1.5)), X = (v) => (v - 50) * 0.42;
        g.face([[0, -1.8, 1], [0, 1.6, 1], [0, 1.6, -6], [0, -1.8, -6]], 'g', 0.06); g.l([0, -1.8, 1], [0, -1.8, -6], 'g', {}); g.tx([0, -2.1, 1], 'μ = 50', 'g', { size: 11 });
        let hit = 0; for (let i = 0; i < 20; i++) { let s = 0; for (let j = 0; j < P.n; j++) { const u = 1 - R(), v2 = R(); s += 50 + 8 * Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v2); } const mean = s / P.n, lo = mean - z * se, hi = mean + z * se, ok = lo <= 50 && hi >= 50; if (ok) hit++; const zz = 0.8 - i * 0.34; g.l([X(lo), -1.2 + i * 0.12, zz], [X(hi), -1.2 + i * 0.12, zz], ok ? 'a' : 'e', { w: 1.8 }); g.pt([X(mean), -1.2 + i * 0.12, zz], ok ? 'a' : 'e', 3); }
        S.mem.hit = hit; S.mem.z = z;
      }
    },
    read(S) {
      const P = S.P, m = S.o.m;
      if (m === 'normal') { const a = Math.min(P.a, P.b), b = Math.max(P.a, P.b), za = (a - P.mu) / P.sd, zb = (b - P.mu) / P.sd; return `X ~ N(${N(P.mu)}, ${N(P.sd)}²) · P(${N(a)} < X < ${N(b)}) = Φ(${N(zb, 2)}) − Φ(${N(za, 2)}) = ${N(Phi(zb) - Phi(za), 4)} · ${I('z')} = (${I('x')} − μ) ÷ σ · about 68% lies within one sd of the mean`; }
      if (m === 't') return `t with ν = ${P.v} · two-tailed 5% critical value ±${N(S.mem.tc || 0, 3)} (normal: ±1.960) · fewer degrees of freedom, fatter tails: small samples must allow for not knowing σ`;
      if (m === 'pdf') { const D = PDFS[P.f], E = FX.calc.simpson((x) => x * D.f(x), 0, 2), E2 = FX.calc.simpson((x) => x * x * D.f(x), 0, 2), c = Math.min(P.c, P.d), d = Math.max(P.c, P.d), F = S.mem.F; return `${D.name} · area under it = 1 · P(${N(c)} < X < ${N(d)}) = ${F ? N(F(d) - F(c), 4) : ''} (shaded) · E(X) = ∫${I('x')}${I('f')}(${I('x')}) d${I('x')} = ${N(E, 4)} · Var(X) = ${N(E2 - E * E, 4)} · median ${N(S.mem.med || 0, 3)}, where F(${I('x')}) = 0.5`; }
      if (m === 'power') { const r = S.mem.r; if (!r) return ''; return `Reject H₀ when the mean is above ${N(P.c)} · P(type I error) = α = ${N(r.a, 4)} (red) · if μ is really ${N(P.m1)}: P(type II error) = β = ${N(r.b, 4)} (violet), power 1 − β = ${N(1 - r.b, 4)} · a bigger sample narrows both curves`; }
      return `${S.mem.hit || 0} of these 20 intervals x̄ ± ${N(S.mem.z || 0, 3)} × 8 ÷ √${P.n} contain μ = 50 (red ones miss) · in the long run ${P.lv}% do · a bigger sample makes them shorter, not more likely to contain μ`;
    }
  });

  /* ---------- data ---------- */
  const DATA = [3, 5, 5, 6, 7, 8, 10];
  FX.def('data', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        balance: [['v', 'move the last value', 1, 20, 1, 10], ['f', 'put the pivot at', 1, 14, 0.1, 6.3]],
        spread: [['k', 'spread', 0.2, 2, 0.05, 1], ['sh', 'shift every value', -3, 3, 0.5, 0]],
        hist: [['w', 'width of the last class', 10, 40, 5, 30]],
        cum: [['p', 'read off at', 0, 100, 1, 50, '%'], ['sk', 'skew', -1, 1, 0.1, 0.3]],
        box: [['sk', 'skew', -1, 1, 0.1, 0.4], ['out', 'an extreme value', 0, 40, 1, 30]],
        scatter: [['r', 'correlation', -1, 1, 0.01, 0.75], ['n', 'points', 5, 40, 1, 18], ['b', 'try a gradient', -2, 2, 0.05, 0.6]],
        pie: [['a', 'walk', 0, 30, 1, 12], ['b', 'bus', 0, 30, 1, 8], ['c', 'car', 0, 30, 1, 6], ['d', 'cycle', 0, 30, 1, 4]],
        sample: [['n', 'sample size', 5, 60, 1, 20], ['sd', 'new sample', 1, 30, 1, 1]]
      }[m] || [];
    },
    ch(sc) { const m = (sc.o || {}).m; return m === 'scatter' ? [['sq', 'Show', [['line', 'line of best fit'], ['res', 'residuals'], ['sqr', 'squared residuals']], 'sqr']] : m === 'pie' ? [['ty', 'Chart', [['pie', 'pie chart'], ['bar', 'bar chart']], 'pie']] : m === 'sample' ? [['me', 'Method', [['rand', 'random'], ['sys', 'systematic'], ['strat', 'stratified']], 'rand']] : m === 'hist' ? [['cl', 'Classes', [['eq', 'equal widths'], ['un', 'unequal widths']], 'un']] : []; },
    vis(S) { return S.o.m === 'hist' && S.P.cl === 'eq' ? [] : Object.keys(S.P); },
    view: (sc) => ({ yaw: ['pie', 'sample', 'balance'].includes((sc.o || {}).m) ? 0.5 : (sc.o || {}).m === 'spread' ? 0.85 : 0.3, pitch: (sc.o || {}).m === 'pie' ? 0.6 : 0.3, r: 4.5 }),
    anim: true,
    build(g, S) { DA[S.o.m](g, S); },
    read(S) { return DAR[S.o.m](S); }
  });
  const dataOf = (P) => DATA.slice(0, 6).concat([P.v]);
  const quant = (arr, q) => { const a = arr.slice().sort((x, y) => x - y), pos = q * (a.length - 1), i = Math.floor(pos); return a[i] + (a[Math.min(i + 1, a.length - 1)] - a[i]) * (pos - i); };
  const DA = {
    balance(g, S) {
      const P = S.P, d = dataOf(P), mean = d.reduce((a, b) => a + b, 0) / d.length, X = (v) => -3.6 + (v - 1) * 0.37, torque = d.reduce((s, v) => s + (v - P.f), 0), th = clamp(-torque * 0.012, -0.22, 0.22), piv = [X(P.f), -0.8, 0];
      const R = (p) => FX.v.rot(p, [0, 0, 1], th, piv);
      g.l(R([X(0.5), -0.8, 0]), R([X(20.5), -0.8, 0]), 'a', { w: 2 }); for (let v = 1; v <= 20; v++) { g.l(R([X(v), -0.88, 0]), R([X(v), -0.72, 0]), 'g', { a: 0.6 }); if (v % 5 === 0 || v === 1) g.tx(R([X(v), -1.1, 0.25]), String(v), 'g', { size: 10 }); }
      const cnt = {}; d.forEach((v) => { cnt[v] = (cnt[v] || 0) + 1; g.sph(R([X(v), -0.8 + 0.2 + (cnt[v] - 1) * 0.38, 0]), 0.18, 'c', { a: 0.9 }, 4, 6); });
      g.pl([[piv[0] - 0.3, -1.6, 0], [piv[0] + 0.3, -1.6, 0], piv], 'ink', { close: 1, w: 1.4 }); g.l([X(mean), -2.1, 0.6], [X(mean), -1.7, 0.6], 'e', { w: 1.6 }); g.tx([X(mean), -2.3, 0.6], 'mean', 'e', { size: 11 });
      S.mem.mean = mean; S.mem.tq = torque;
    },
    spread(g, S) {
      const P = S.P, base = [2, 4, 5, 7, 8, 9, 13], d = base.map((v) => 7 + (v - 7) * P.k + P.sh), mean = d.reduce((a, b) => a + b, 0) / d.length, X = (v) => -3.5 + v * 0.35;
      g.l([X(0), -1.6, 0], [X(20), -1.6, 0], 'g', { a: 0.6 }); for (let v = 0; v <= 20; v += 5) g.tx([X(v), -1.9, 0], String(v), 'g', { size: 10 });
      g.l([X(mean), -1.6, 0.4], [X(mean), 1.8, 0.4], 'e', { d: 1 }); g.tx([X(mean), 2, 0.4], 'mean', 'e', { size: 11 });
      d.forEach((v, i) => { const z = -1.6 + i * 0.55, dv = (v - mean) * 0.35, y0 = -1.6; g.pt([X(v), y0, z], 'c', 4); g.l([X(mean), y0, z], [X(v), y0, z], 'b', { w: 1.4 }); g.face([[X(mean), y0, z], [X(v), y0, z], [X(v), y0 + Math.abs(dv), z], [X(mean), y0 + Math.abs(dv), z]], 'b', 0.14); g.pl([[X(v), y0, z], [X(v), y0 + Math.abs(dv), z], [X(mean), y0 + Math.abs(dv), z]], 'b', { a: 0.6 }); });
      S.mem.d = d; S.mem.mean = mean;
    },
    hist(g, S) {
      const P = S.P, eq = P.cl === 'eq', edges = eq ? [0, 10, 20, 30, 40, 50, 60] : [0, 10, 15, 20, 30, 30 + P.w], f = eq ? [4, 9, 15, 12, 7, 3] : [6, 10, 14, 12, Math.round(0.6 * P.w)], k = 0.1, fdk = 0.9, X = (v) => -3.6 + v * k;
      g.l([X(0), -1.6, 0], [X(Math.max(...edges) + 2), -1.6, 0], 'g', { a: 0.6 }); edges.forEach((e) => g.tx([X(e), -1.9, 0], String(e), 'g', { size: 10 }));
      S.mem.rows = [];
      for (let i = 0; i < edges.length - 1; i++) { const w = edges[i + 1] - edges[i], fd = f[i] / w, h = fd * fdk * 2; g.box([X(edges[i]), -1.6, -0.4], [X(edges[i + 1]), -1.6 + h, 0.4], 'a', { w: 1.2 }); g.face([[X(edges[i]), -1.6, 0.4], [X(edges[i + 1]), -1.6, 0.4], [X(edges[i + 1]), -1.6 + h, 0.4], [X(edges[i]), -1.6 + h, 0.4]], 'a', 0.16); g.tx([(X(edges[i]) + X(edges[i + 1])) / 2, -1.6 + h + 0.22, 0.4], N(fd, 2), 'c', { size: 10 }); S.mem.rows.push([edges[i], edges[i + 1], f[i], fd]); }
      g.tx([X(0) - 0.2, 0.4, 0], 'frequency density', 'c', { size: 10, al: 'r' });
    },
    cum(g, S) {
      const P = S.P, R = FX.rng(4), data = Array.from({ length: 80 }, () => { let u = R(); u = P.sk >= 0 ? Math.pow(u, 1 + P.sk * 1.5) : 1 - Math.pow(1 - u, 1 - P.sk * 1.5); return 10 + u * 80; }).sort((a, b) => a - b);
      const fr = FX.frame({ x: [0, 100], y: [0, 80], w: 7, h: 3.6, at: [0, 0.4, 0] }), M = fr.M; g.grid(fr, 'xy'); g.axes(fr, { lab: { x: 'mark', y: 'cumulative frequency' }, tx: 20, ty: 20 });
      const pts = [[0, 0]]; for (let x = 10; x <= 100; x += 10) pts.push([x, data.filter((v) => v <= x).length]); g.pl(pts.map(([x, y]) => M(x, y)), 'a', { w: 1.6 }); pts.forEach(([x, y]) => g.pt(M(x, y), 'a', 2.5));
      const inv = (c) => { for (let i = 1; i < pts.length; i++) if (pts[i][1] >= c) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return x0 + ((c - y0) / Math.max(1e-9, y1 - y0)) * (x1 - x0); } return 100; };
      const c = (P.p / 100) * 80, v = inv(c); g.l(M(0, c), M(v, c), 'c', { d: 1 }); g.l(M(v, c), M(v, 0), 'c', { d: 1 }); g.pt(M(v, c), 'c', 4);
      const q1 = inv(20), q2 = inv(40), q3 = inv(60); [q1, q2, q3].forEach((q) => g.l(M(q, 0), M(q, -6), 'b', {})); const by = -14, bz = 0; g.pl([M(q1, by + 4), M(q3, by + 4), M(q3, by - 4), M(q1, by - 4)].map((p) => [p[0], p[1], bz]), 'b', { close: 1, w: 1.3 }); g.l(M(q2, by + 4), M(q2, by - 4), 'b', { w: 1.6 }); g.l(M(10, by), M(q1, by), 'b', {}); g.l(M(q3, by), M(90, by), 'b', {});
      S.mem.r = { v, q1, q2, q3 };
    },
    box(g, S) {
      const P = S.P, A = [12, 15, 18, 20, 21, 23, 25, 26, 28, 32], B = A.map((v, i) => v + P.sk * (i - 4.5) * (i - 4.5) * 0.25 * Math.sign(i - 4.5)).concat([60 - 30 + P.out]), X = (v) => -3.4 + v * 0.11;
      g.l([X(0), -1.9, 0], [X(65), -1.9, 0], 'g', { a: 0.6 }); for (let v = 0; v <= 60; v += 10) g.tx([X(v), -2.15, 0], String(v), 'g', { size: 10 });
      const draw = (d, y, z, c) => { const s = d.slice().sort((a, b) => a - b), q1 = quant(s, 0.25), q2 = quant(s, 0.5), q3 = quant(s, 0.75), iqr = q3 - q1, lo = s.find((v) => v >= q1 - 1.5 * iqr), hi = s.slice().reverse().find((v) => v <= q3 + 1.5 * iqr);
        g.box([X(q1), y - 0.3, z - 0.3], [X(q3), y + 0.3, z + 0.3], c, { w: 1.3 }); g.l([X(q2), y - 0.3, z + 0.3], [X(q2), y + 0.3, z + 0.3], c, { w: 2 }); g.l([X(lo), y, z], [X(q1), y, z], c, {}); g.l([X(q3), y, z], [X(hi), y, z], c, {}); g.l([X(lo), y - 0.2, z], [X(lo), y + 0.2, z], c, {}); g.l([X(hi), y - 0.2, z], [X(hi), y + 0.2, z], c, {});
        s.filter((v) => v < lo || v > hi).forEach((v) => g.pt([X(v), y, z], 'e', 4)); return { q1, q2, q3, iqr }; };
      S.mem.A = draw(A, 0.4, 0.6, 'a'); S.mem.B = draw(B, -0.9, -0.6, 'c'); g.tx([X(0) - 0.2, 0.4, 0.6], 'group A', 'a', { size: 11, al: 'r' }); g.tx([X(0) - 0.2, -0.9, -0.6], 'group B', 'c', { size: 11, al: 'r' });
    },
    scatter(g, S) {
      const P = S.P, R = FX.rng(9), pts = []; for (let i = 0; i < P.n; i++) { const u = R() * 2 - 1, e = (R() + R() + R() - 1.5) * 1.2; pts.push([u * 3, P.r * u * 2.2 + Math.sqrt(Math.max(0, 1 - P.r * P.r)) * e * 1.4]); }
      const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length, sxx = pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0), sxy = pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0), syy = pts.reduce((s, p) => s + (p[1] - my) ** 2, 0), b = sxy / sxx, a = my - b * mx, r = sxy / Math.sqrt(sxx * syy);
      const fr = FX.frame({ x: [-3.5, 3.5], y: [-3.5, 3.5], w: 6.4, h: 5.2 }), M = fr.M; g.grid(fr, 'xy'); g.axes(fr, { num: false });
      const show = P.sq, bTry = P.b, aTry = my - bTry * mx, line = show === 'sqr' ? [bTry, aTry] : [b, a];
      g.l(M(-3.5, line[1] - 3.5 * line[0]), M(3.5, line[1] + 3.5 * line[0]), show === 'sqr' ? 'd' : 'c', { w: 1.6 }); if (show === 'sqr') g.l(M(-3.5, a - 3.5 * b), M(3.5, a + 3.5 * b), 'c', { d: 1, a: 0.6 });
      let sse = 0; pts.forEach(([x, y]) => { g.pt(M(x, y), 'a', 3.5); const yh = line[1] + line[0] * x, res = y - yh; sse += res * res; if (show !== 'line') { g.l(M(x, y), M(x, yh), 'e', { a: 0.7 }); if (show === 'sqr') { const L = Math.abs(res) * fr.sy, p0 = M(x, y), p1 = M(x, yh); g.face([p0, p1, add(p1, [0, 0, -L]), add(p0, [0, 0, -L])], 'e', 0.1); g.pl([p0, add(p0, [0, 0, -L]), add(p1, [0, 0, -L]), p1], 'e', { a: 0.35 }); } } });
      g.pt(M(mx, my), 'd', 4.5); S.mem.r = { r, a, b, sse, best: pts.reduce((s, [x, y]) => s + (y - a - b * x) ** 2, 0) };
    },
    pie(g, S) {
      const P = S.P, v = [P.a, P.b, P.c, P.d], T = v.reduce((s, x) => s + x, 0) || 1, cols = ['a', 'b', 'c', 'd'], names = ['walk', 'bus', 'car', 'cycle'];
      if (P.ty === 'pie') { let a0 = 0; v.forEach((x, i) => { const a1 = a0 + (x / T) * TAU, h = 0.3 + i * 0.12, mid = (a0 + a1) / 2, off = [0.12 * Math.cos(mid), 0, 0.12 * Math.sin(mid)], R = 2.4; if (x > 0) { const arc = (y) => { const pts = [add([0, y, 0], off)]; for (let k = 0; k <= 24; k++) { const a = a0 + ((a1 - a0) * k) / 24; pts.push(add([R * Math.cos(a), y, R * Math.sin(a)], off)); } return pts; }; const top = arc(-1 + h), bot = arc(-1); g.pl(top, cols[i], { close: 1, w: 1.3 }); g.face(top, cols[i], 0.2); g.pl(bot, cols[i], { close: 1, a: 0.4 }); [top[0], top[1], top[top.length - 1]].forEach((p, k) => g.l(p, [bot[0], bot[1], bot[bot.length - 1]][k], cols[i], { a: 0.5 })); g.tx(add([2.9 * Math.cos(mid), -1 + h, 2.9 * Math.sin(mid)], off), `${names[i]} ${N((x / T) * 360, 0)}°`, cols[i], { size: 12 }); } a0 = a1; }); }
      else v.forEach((x, i) => { col(g, -2.4 + i * 1.6, x * 0.11, 0, cols[i], 0.9, 0.22); g.tx([-2.4 + i * 1.6, -1.9, 0], names[i], cols[i], { size: 12 }); g.tx([-2.4 + i * 1.6, -1.6 + x * 0.11 + 0.25, 0], String(x), cols[i], { size: 11 }); });
    },
    sample(g, S) {
      const P = S.P, R = FX.rng(21), pop = []; for (let i = 0; i < 200; i++) { const grp = i < 120 ? 0 : 1, h = (grp ? 158 : 168) + (R() + R() + R() - 1.5) * 9; pop.push({ x: (i % 20) - 9.5, z: Math.floor(i / 20) - 4.5, grp, h }); }
      const R2 = FX.rng(P.sd * 7919), pick = new Set();
      if (P.me === 'rand') { while (pick.size < P.n) pick.add(Math.floor(R2() * 200)); }
      else if (P.me === 'sys') { const k = Math.floor(200 / P.n), st = Math.floor(R2() * k); for (let i = st; i < 200 && pick.size < P.n; i += k) pick.add(i); }
      else { const n0 = Math.round(P.n * 0.6), n1 = P.n - n0; while ([...pick].filter((i) => i < 120).length < n0) pick.add(Math.floor(R2() * 120)); while ([...pick].filter((i) => i >= 120).length < n1) pick.add(120 + Math.floor(R2() * 80)); }
      pop.forEach((p, i) => { const on = pick.has(i), x = p.x * 0.34, z = p.z * 0.5, h = (p.h - 140) * 0.045; g.l([x, -1.6, z], [x, -1.6 + h, z], on ? 'c' : p.grp ? 'b' : 'a', { a: on ? 1 : 0.3, w: on ? 1.8 : 1 }); if (on) g.pt([x, -1.6 + h, z], 'c', 3); });
      const pm = pop.reduce((s, p) => s + p.h, 0) / 200, sm = [...pick].reduce((s, i) => s + pop[i].h, 0) / pick.size; S.mem.r = { pm, sm };
      g.tx([-3.6, -1.9, -2.6], 'group 1 (120)', 'a', { size: 11, al: 'l' }); g.tx([-3.6, -1.9, 2.6], 'group 2 (80)', 'b', { size: 11, al: 'l' });
    }
  };
  const DAR = {
    balance(S) { const P = S.P, d = dataOf(P).sort((a, b) => a - b), mean = S.mem.mean, cnt = {}; d.forEach((v) => (cnt[v] = (cnt[v] || 0) + 1)); const mode = Object.keys(cnt).filter((k) => cnt[k] === Math.max(...Object.values(cnt))).join(', '); return `Data ${d.join(', ')} · mean ${N(mean, 3)}: the beam balances there (pivot at ${N(P.f, 1)}: ${Math.abs(P.f - mean) < 0.15 ? 'balanced' : P.f < mean ? 'tips right' : 'tips left'}) · median ${d[3]} (the middle value) · mode ${mode} · range ${d[6] - d[0]} · one big value pulls the mean but not the median`; },
    spread(S) { const d = S.mem.d || [], m = S.mem.mean || 0, v = d.reduce((s, x) => s + (x - m) ** 2, 0) / d.length; return `Each square stands on a deviation from the mean (${N(m, 2)}) · variance = mean of the squares = ${N(v, 3)} · standard deviation √${N(v, 3)} = ${N(Math.sqrt(v), 3)} · shifting every value moves the mean, not the spread`; },
    hist(S) { const rows = S.mem.rows || []; return `Area of each bar = frequency, so height = frequency ÷ class width: ${rows.map(([a, b, f, fd]) => `${a}–${b}: ${f} ÷ ${b - a} = ${N(fd, 2)}`).join(' · ')}`; },
    cum(S) { const r = S.mem.r; if (!r) return ''; return `${S.P.p}% of the 80 (that is ${N((S.P.p / 100) * 80, 0)}) scored up to ${N(r.v, 1)} · median ${N(r.q2, 1)} · quartiles ${N(r.q1, 1)} and ${N(r.q3, 1)}, interquartile range ${N(r.q3 - r.q1, 1)} · the box plot below sits on the same scale`; },
    box(S) { const A = S.mem.A, B = S.mem.B; if (!A) return ''; return `Medians ${N(A.q2, 1)} and ${N(B.q2, 1)} · IQRs ${N(A.iqr, 1)} and ${N(B.iqr, 1)} · an outlier is more than 1.5 × IQR beyond a quartile (red dots) · compare a typical value (median) and the spread (IQR)`; },
    scatter(S) { const r = S.mem.r; if (!r) return ''; return `${I('r')} = ${N(r.r, 3)} · least-squares line ${I('y')} = ${N(r.a, 2)} ${r.b < 0 ? '−' : '+'} ${N(Math.abs(r.b), 3)}${I('x')}, through the mean point (violet) · ${S.P.sq === 'sqr' ? `your line's squares add to ${N(r.sse, 2)}; the least-squares line's to ${N(r.best, 2)}, the smallest possible` : 'residuals are the vertical gaps to the line'}`; },
    pie(S) { const P = S.P, v = [P.a, P.b, P.c, P.d], T = v.reduce((s, x) => s + x, 0) || 1; return `Total ${T} · each angle = frequency ÷ ${T} × 360°: ${['walk', 'bus', 'car', 'cycle'].map((n, i) => `${n} ${N((v[i] / T) * 360, 1)}°`).join(', ')}`; },
    sample(S) { const r = S.mem.r; if (!r) return ''; return `${{ rand: 'Random: every member equally likely', sys: 'Systematic: every k-th from a random start', strat: 'Stratified: each group in proportion (60% from group 1)' }[S.P.me]} · sample mean ${N(r.sm, 2)} cm, population mean ${N(r.pm, 2)} cm · bigger samples land closer`; }
  };
})();
