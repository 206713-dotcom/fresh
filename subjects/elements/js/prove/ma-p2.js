/* Elements — Prove it simulations: A Level Mathematics · Pure Year 2. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const D = Math.PI / 180;
  /* a number rounded to d places, written without trailing zeros (and never as −0) */
  const fx = (x, d = 2) => String(Math.round(x * Math.pow(10, d)) / Math.pow(10, d) + 0);
  /* the roots of f in [lo, hi]: every change of sign on a fine grid, pinned down by halving */
  const roots = (S, f, lo, hi, n = 4000) => {
    const out = [], h = (hi - lo) / n; let x0 = lo + 1.234e-5, f0 = f(x0);
    for (let i = 1; i <= n; i++) { const x1 = lo + 1.234e-5 + i * h, f1 = f(x1); if (f0 * f1 < 0) out.push(S.root(f, x0, x1)); x0 = x1; f0 = f1; }
    return out;
  };
  /* the highest point of f on [lo, hi] (f with one hump there), by repeatedly cutting the interval in three */
  const highest = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (f(a) > f(b)) hi = b; else lo = a; } return (lo + hi) / 2; };
  /* a point turned through ang radians about the origin, followed as it moves round at a steady rate (small Runge–Kutta steps) */
  const turn = (S, ang) => S.ode((t, p) => [-p[1], p[0]], 0, [1, 0], ang, 800);
  /* the binomial series for (1 + x)^n, added term by term */
  const bin = (n, x, terms = 400) => { let t = 1, s = 1; for (let r = 1; r < terms && t !== 0; r++) { t *= (n - r + 1) / r * x; s += t; } return s; };
  /* a cobweb diagram for x -> g(x) from x0 */
  const cobweb = (g, x0, k) => { const p = [[x0, 0]]; let x = x0; for (let i = 0; i < k; i++) { const y = g(x); p.push([x, y], [y, y]); x = y; } return p; };
  /* 3D drawn on paper: x comes towards you */
  const sci = (x) => { const [m, e] = x.toExponential(2).split('e'); return `$${m} \\times 10^{${+e}}$`; };
  const pr = (x, y, z) => [y - 0.6 * x, z - 0.4 * x];
  const box = (a, b, c) => {
    const P = (x, y, z) => pr(x, y, z), out = [];
    [[0, 0, 0, a, 0, 0], [0, b, 0, a, b, 0], [0, 0, c, a, 0, c], [0, b, c, a, b, c], [0, 0, 0, 0, b, 0], [a, 0, 0, a, b, 0], [0, 0, c, 0, b, c], [a, 0, c, a, b, c], [0, 0, 0, 0, 0, c], [a, 0, 0, a, 0, c], [0, b, 0, 0, b, c], [a, b, 0, a, b, c]]
      .forEach(([x1, y1, z1, x2, y2, z2]) => { const p = P(x1, y1, z1), q = P(x2, y2, z2); out.push({ x1: p[0], y1: p[1], x2: q[0], y2: q[1], c: 5, w: 1 }); });
    return out;
  };
  const axes3 = () => [[6, 0, 0], [0, 6, 0], [0, 0, 6]].map(([x, y, z]) => { const q = pr(x, y, z); return { x1: 0, y1: 0, x2: q[0], y2: q[1], c: 5, d: true }; });
  const lab3 = () => [[6.6, 0, 0, 'x'], [0, 6.6, 0, 'y'], [0, 0, 6.6, 'z']].map(([x, y, z, s]) => { const q = pr(x, y, z); return { x: q[0], y: q[1], s, c: 5 }; });

  EL.prove.add({
    'ma-partial': [
      { v: { p: [-4, 4, 1, 2], q: [-5, 5, 1, 1], a: [0, 3, 1, 1], b: [-4, -1, 1, -2] },
        sim: R`Find $A$ and $B$ for $\frac{px + q}{(x - a)(x - b)}$ by putting two ordinary values, $x = 10$ and $x = 20$, into the identity and solving the two equations. The cover-up rule gives them at once: $A = \frac{pa + q}{a - b}$, $B = \frac{pb + q}{b - a}$.`,
        a: R`$A$ from two values of $x$`, b: R`$A$ by the cover-up rule`,
        run: (v) => {
          const F = (x) => (v.p * x + v.q) / ((x - v.a) * (x - v.b)), m = [[1 / (10 - v.a), 1 / (10 - v.b)], [1 / (20 - v.a), 1 / (20 - v.b)]], r = [F(10), F(20)];
          const det = m[0][0] * m[1][1] - m[0][1] * m[1][0], A = (r[0] * m[1][1] - m[0][1] * r[1]) / det, B = (m[0][0] * r[1] - r[0] * m[1][0]) / det;
          const A2 = (v.p * v.a + v.q) / (v.a - v.b), B2 = (v.p * v.b + v.q) / (v.b - v.a);
          return { a: A, b: A2, ok: Math.abs(A - A2) < 1e-9 && Math.abs(B - B2) < 1e-9,
            note: R`And $B$: ${B.toFixed(4)} from the equations, ${B2.toFixed(4)} by cover-up. The gold dashes, the two fractions added, lie on the curve.`,
            fig: { x: [-6, 6], y: [-10, 10], fns: [{ f: F }, { f: (x) => A2 / (x - v.a) + B2 / (x - v.b), c: 1, d: true }], segs: [{ x1: v.a, y1: -10, x2: v.a, y2: 10, c: 5, d: true }, { x1: v.b, y1: -10, x2: v.b, y2: 10, c: 5, d: true }] } };
        } },
      { v: { p: [-3, 3, 1, 1], q: [-4, 4, 1, 2], a: [0, 3, 1, 1], b: [-3, -1, 1, -2] },
        sim: R`Split $\frac{px^2 + qx + 1}{(x - a)^2(x - b)}$ by putting $x = 5, 7, 9$ into the identity and solving the three equations. The usual way: cover up for $B = \frac{f(a)}{a - b}$ and $C = \frac{f(b)}{(b - a)^2}$, then compare $x^2$ terms for $A = p - C$.`,
        a: R`$A$ from three values of $x$`, b: R`$A = p - C$`,
        run: (v, S) => {
          const f = (x) => v.p * x * x + v.q * x + 1, F = (x) => f(x) / ((x - v.a) ** 2 * (x - v.b)), xs = [5, 7, 9];
          const M = xs.map((x) => [1 / (x - v.a), 1 / (x - v.a) ** 2, 1 / (x - v.b)]), r = xs.map(F), d = S.det(M);
          const sol = [0, 1, 2].map((j) => S.det(M.map((row, i) => row.map((e, k) => (k === j ? r[i] : e)))) / d);
          const B = f(v.a) / (v.a - v.b), C = f(v.b) / (v.b - v.a) ** 2, A = v.p - C;
          return { a: sol[0], b: A, ok: Math.abs(sol[0] - A) < 1e-8 && Math.abs(sol[1] - B) < 1e-8 && Math.abs(sol[2] - C) < 1e-8,
            note: R`From the equations $B$ = ${sol[1].toFixed(4)} and $C$ = ${sol[2].toFixed(4)}; by cover-up ${B.toFixed(4)} and ${C.toFixed(4)}.`,
            fig: { x: [-5, 6], y: [-10, 10], fns: [{ f: F }, { f: (x) => A / (x - v.a) + B / (x - v.a) ** 2 + C / (x - v.b), c: 1, d: true }], segs: [{ x1: v.a, y1: -10, x2: v.a, y2: 10, c: 5, d: true }, { x1: v.b, y1: -10, x2: v.b, y2: 10, c: 5, d: true }] } };
        } }
    ],
    'ma-functions': [
      { v: { c: [-3, 3, 0.5, 1], k: [-3, 3, 0.5, 0] },
        sim: R`Take $g(x) = x^2 + c$ and $f(x) = \sqrt{x - k}$. Try $f(g(x))$ for 2001 values of $x$ from $-10$ to $10$ and see whether it ever breaks. The rule says it never does exactly when the range of $g$, $y \ge c$, lies inside the domain of $f$, $x \ge k$.`,
        a: 'By trying 2001 values', b: R`Range of $g$ against domain of $f$`,
        run: (v) => {
          let bad = null, bads = [];
          for (let i = -1000; i <= 1000; i++) { const x = i / 100, gx = x * x + v.c; if (!(gx - v.k >= 0)) { if (bad == null) bad = x; if (i % 10 === 0) bads.push([x, gx, 2]); } }
          return { a: bad == null ? '$fg$ exists' : '$fg$ does not exist', b: v.c >= v.k ? '$fg$ exists' : '$fg$ does not exist',
            note: bad == null ? R`$g(x)$ never went below $k$.` : R`It first broke at $x$ = ${fx(bad)}, where $g(x) < k$ and the square root has nothing to work on.`,
            fig: { x: [-4, 4], y: [-4, 8], fns: [{ f: (x) => x * x + v.c }, { f: () => v.k, c: 1, d: true }], dots: bads, text: [{ x: 3.2, y: v.k - 0.6, s: 'x = k', c: 1 }] } };
        } },
      { v: { a: [-2.5, 2.5, 0.1, 1] },
        sim: R`$f(x) = \frac{x^3}{4} + x$ has no neat inverse. Take the point $(a, b)$ on $y = f(x)$, then find $f^{-1}(b)$ by halving an interval until $f$ of it is $b$. The rule says it is $a$: $(b, a)$ is on the inverse, the mirror image in $y = x$.`,
        a: R`$f^{-1}(b)$, found by halving`, b: '$a$',
        run: (v, S) => {
          const f = (x) => x * x * x / 4 + x, b = f(v.a), inv = S.root((x) => f(x) - b, -10, 10), cur = [];
          for (let t = -2.4; t <= 2.4 + 1e-9; t += 0.1) cur.push([f(t), t]);
          return { a: inv, b: v.a,
            fig: { eq: true, x: [-6, 6], y: [-5, 5], fns: [{ f }, { f: (x) => x, c: 5, d: true }], polys: [{ p: cur, c: 1, open: true }], segs: [{ x1: v.a, y1: b, x2: b, y2: v.a, c: 5, d: true }],
              pts: [{ x: v.a, y: b, c: 0, l: '(a, b)' }, { x: b, y: inv, c: 1, l: '(b, a)' }] } };
        }, tol: 1e-9 },
      { v: { k: [0.25, 7.75, 0.5, 2.25], c: [-5, 3, 1, -3] },
        sim: R`For $f(x) = x^2 - 2x + c$, scan both graphs, $y = |f(x)|$ and $y = f(|x|)$, and count where each crosses the line $y = k$. The theory: $|f(x)| = k$ means $f(x) = \pm k$, and $f(|x|) = k$ takes each positive root of $f(x) = k$ with its mirror image.`,
        a: R`Counted: $|f(x)| = k$ and $f(|x|) = k$`, b: 'From the two quadratics',
        run: (v, S) => {
          const f = (x) => x * x - 2 * x + v.c, n1 = roots(S, (x) => Math.abs(f(x)) - v.k, -10, 10).length, n2 = roots(S, (x) => f(Math.abs(x)) - v.k, -10, 10).length;
          const rts = (m) => { const d = 4 - 4 * m; return d > 0 ? [1 - Math.sqrt(d) / 2, 1 + Math.sqrt(d) / 2] : []; };
          const m1 = rts(v.c - v.k).length + rts(v.c + v.k).length, m2 = 2 * rts(v.c - v.k).filter((x) => x > 0).length;
          return { a: `${n1} and ${n2}`, b: `${m1} and ${m2}`,
            note: 'Blue is $y = |f(x)|$, gold is $y = f(|x|)$.',
            fig: { x: [-5, 5], y: [-6, 10], fns: [{ f: (x) => Math.abs(f(x)) }, { f: (x) => f(Math.abs(x)), c: 1, d: true }, { f: () => v.k, c: 4 }] } };
        } }
    ],
    'ma-series': [
      { v: { a: [-10, 10, 1, 3], d: [-3, 3, 0.5, 2], n: [1, 50, 1, 10] },
        sim: R`Add up the first $n$ terms of the arithmetic sequence $a, a + d, a + 2d, \ldots$ one at a time. The formula pairs the first term with the last: $S_n = \frac n2(a + l)$, where $l = a + (n - 1)d$.`,
        a: 'Terms added one by one', b: R`$\frac n2(a + l)$`,
        run: (v) => {
          let s = 0; const pts = [];
          for (let k = 1; k <= v.n; k++) { const u = v.a + (k - 1) * v.d; s += u; pts.push({ x: k, y: u, r: v.n > 25 ? 2.5 : 4 }); }
          const l = v.a + (v.n - 1) * v.d;
          return { a: s, b: v.n / 2 * (v.a + l),
            note: R`Every term pairs with one the same distance from the other end to make $a + l$; the white line is their average, $\frac{a + l}{2}$.`,
            fig: { x: [0, v.n + 1], segs: [{ x1: 1, y1: v.a, x2: v.n, y2: l, c: 5, d: true }, { x1: 0.5, y1: (v.a + l) / 2, x2: v.n + 0.5, y2: (v.a + l) / 2, c: 4 }], pts } };
        }, tol: 1e-9 },
      { v: { a: [-5, 5, 0.5, 4], r: [-0.9, 0.9, 0.05, 0.5] },
        sim: R`Keep adding terms of $a + ar + ar^2 + \cdots$ until they are too small to matter. The formula says the total settles on $\frac{a}{1 - r}$, as long as $|r| < 1$.`,
        a: 'Terms added until they vanish', b: R`$\frac{a}{1 - r}$`,
        run: (v) => {
          let s = 0, t = v.a, k = 0; const pts = [];
          while (k < 5000 && (k < 3 || Math.abs(t) > 1e-16 * Math.max(1, Math.abs(s)))) { s += t; t *= v.r; k++; if (k <= 30) pts.push({ x: k, y: s, r: 3 }); }
          const L = v.a / (1 - v.r);
          return { a: s, b: L, note: `That took ${k} terms.`,
            fig: { x: [0, 31], fns: [{ f: () => L, c: 1, d: true }], pts } };
        }, tol: 1e-9 },
      { v: { p: [-0.9, 0.9, 0.1, 0.5], q: [-3, 3, 0.5, 2], u: [-5, 5, 0.5, 0] },
        lab: { u: R`u_1` },
        sim: R`Run $u_{n + 1} = pu_n + q$ from $u_1$, step by step, 300 times. If it settles on a limit $L$, then $L = f(L)$, so $L = pL + q$ and $L = \frac{q}{1 - p}$. The cobweb shows the steps.`,
        a: R`$u_{301}$, by running it`, b: R`$L$ from $L = f(L)$`,
        run: (v) => {
          const g = (x) => v.p * x + v.q; let u = v.u;
          for (let i = 0; i < 300; i++) u = g(u);
          const L = v.q / (1 - v.p), lo = Math.min(v.u, L) - 2, hi = Math.max(v.u, L) + 2;
          return { a: u, b: L, note: R`With $p = -1$ instead it would be periodic: $u_1, q - u_1, u_1, \ldots$, period 2.`,
            fig: { eq: true, x: [lo, hi], y: [lo, hi], fns: [{ f: g }, { f: (x) => x, c: 5, d: true }], polys: [{ p: cobweb(g, v.u, 12), c: 1, open: true, w: 1.5 }], pts: [{ x: L, y: L }] } };
        }, tol: 1e-9 }
    ],
    'ma-binomial2': [
      { v: { n: [-3, 3, 0.5, -0.5], x: [-0.8, 0.8, 0.05, 0.2] },
        sim: R`Work out $(1 + x)^n$ directly, then add up the binomial series $1 + nx + \frac{n(n - 1)}{2!}x^2 + \cdots$ term by term, 400 terms. They agree while $|x| < 1$; the dashed curves are the series cut after 2, 3 and 4 terms.`,
        a: R`$(1 + x)^n$ directly`, b: 'The series, 400 terms',
        run: (v) => {
          const f = (x) => Math.pow(1 + x, v.n), cut = (k) => (x) => bin(v.n, x, k), four = bin(v.n, v.x, 4);
          return { a: f(v.x), b: bin(v.n, v.x),
            note: R`The first four terms alone give ${four.toFixed(5)}, out by ${sci(Math.abs(four - f(v.x)))}: a good approximation only for small $x$.`,
            fig: { x: [-1, 1], y: [-0.5, 5], fns: [{ f, a: -0.97 }, { f: cut(2), c: 5, d: true }, { f: cut(3), c: 2, d: true }, { f: cut(4), c: 1, d: true }], pts: [{ x: v.x, y: f(v.x) }] } };
        }, tol: 1e-9 },
      { v: { a: [2, 4, 0.5, 2], b: [-2, 2, 0.5, 1], n: [-2, 2, 0.5, -1], x: [-0.8, 0.8, 0.05, 0.3] },
        sim: R`Work out $(a + bx)^n$ directly. Then take out $a^n$ and add up the series for $\left(1 + \frac bax\right)^n$ term by term. They agree while $\left|\frac bax\right| < 1$: inside the dashed lines.`,
        a: R`$(a + bx)^n$ directly`, b: R`$a^n\left(1 + \frac bax\right)^n$, as a series`,
        run: (v) => {
          const f = (x) => Math.pow(v.a + v.b * x, v.n), t = v.b / v.a, ser = Math.pow(v.a, v.n) * bin(v.n, t * v.x), lim = v.b ? Math.abs(v.a / v.b) : 99;
          const three = (x) => Math.pow(v.a, v.n) * bin(v.n, t * x, 3);
          return { a: f(v.x), b: ser,
            note: R`Valid for $|x| < \left|\frac ab\right|$ ${v.b ? '= ' + fx(lim, 3) : R`(every $x$, as $b = 0$)`}. The gold dashes are the first three terms.`,
            fig: { x: [-2.5, 2.5], y: [-0.5, Math.max(2, Math.pow(v.a, v.n) * 3)], fns: [{ f }, { f: three, c: 1, d: true }],
              segs: lim < 2.5 ? [{ x1: -lim, y1: -0.5, x2: -lim, y2: 99, c: 5, d: true }, { x1: lim, y1: -0.5, x2: lim, y2: 99, c: 5, d: true }] : [], pts: [{ x: v.x, y: f(v.x) }] } };
        }, tol: 1e-9 }
    ],
    'ma-radians': [
      { v: { t: [-0.5, 0.5, 0.01, 0.1] },
        lab: { t: R`\theta` },
        sim: R`For an angle $\theta$ in radians, compare $\sin\theta$, $\tan\theta$ and $\cos\theta$ with $\theta$, $\theta$ and $1 - \frac{\theta^2}{2}$. These are approximations: the errors are about $\frac{\theta^3}{6}$, $\frac{\theta^3}{3}$ and $\frac{\theta^4}{24}$, tiny for small $\theta$.`,
        a: R`$\sin\theta$`, b: R`$\theta$`,
        run: (v) => {
          const t = v.t, s = Math.sin(t), tn = Math.tan(t), c = Math.cos(t), a3 = Math.abs(t) ** 3;
          const ok = Math.abs(s - t) <= a3 / 6 + 1e-15 && Math.abs(tn - t) <= 0.4 * a3 + 1e-15 && Math.abs(c - (1 - t * t / 2)) <= t ** 4 / 24 + 1e-15;
          return { a: s, b: t, ok,
            note: R`An approximation, not an equation: $\sin\theta - \theta$ = ${sci(s - t)}, $\tan\theta - \theta$ = ${sci(tn - t)}, $\cos\theta - \left(1 - \frac{\theta^2}{2}\right)$ = ${sci(c - 1 + t * t / 2)}, each within its bound.`,
            fig: { eq: true, x: [1 - 1.5 * Math.abs(t) - 0.03, 1 + 0.5 * Math.abs(t) + 0.03], y: [-1.2 * Math.abs(t) - 0.03, 1.2 * Math.abs(t) + 0.03], axes: false, polys: [{ p: [[0, 0], [1, 0], [1, tn]], c: 1, open: true }, { p: Array.from({ length: 41 }, (_, i) => [Math.cos(t * i / 40), Math.sin(t * i / 40)]), c: 0, open: true, w: 3 }],
              circles: [{ x: 0, y: 0, r: 1, c: 5 }], segs: [{ x1: 0, y1: 0, x2: c, y2: s, c: 4 }, { x1: c, y1: 0, x2: c, y2: s, c: 2, w: 3 }],
              text: [{ x: 1 + 0.2 * Math.abs(t) + 0.01, y: tn / 2, s: 'tan', c: 1 }, { x: c - 0.2 * Math.abs(t) - 0.01, y: s / 2, s: 'sin', c: 2 }, { x: (1 - 0.9 * Math.abs(t)) * Math.cos(t / 2), y: (1 - 0.9 * Math.abs(t)) * Math.sin(t / 2) - 0.004, s: 'θ', c: 4 }] } };
        }, dp: 6 },
      { v: { r: [1, 10, 0.5, 5], t: [0.1, 6.2, 0.1, 1.2] },
        lab: { t: R`\theta` },
        sim: R`Walk round the arc in 20000 tiny straight steps and add their lengths, and cut the sector into 20000 thin triangles and add their areas. The formulas say $s = r\theta$ and $A = \frac12r^2\theta$.`,
        a: 'Arc length, step by step', b: R`$r\theta$`,
        run: (v) => {
          const N = 20000; let L = 0, A = 0, px = v.r, py = 0;
          for (let i = 1; i <= N; i++) { const x = v.r * Math.cos(v.t * i / N), y = v.r * Math.sin(v.t * i / N); L += Math.hypot(x - px, y - py); A += (px * y - x * py) / 2; px = x; py = y; }
          const ok = Math.abs(L - v.r * v.t) < 1e-7 * v.r * v.t && Math.abs(A - v.r * v.r * v.t / 2) < 1e-7 * v.r * v.r * v.t;
          return { a: L, b: v.r * v.t, ok,
            note: R`The triangles add up to ${A.toFixed(4)}; $\frac12r^2\theta$ = ${(v.r * v.r * v.t / 2).toFixed(4)}.`,
            fig: { eq: true, x: [-11, 11], y: [-11, 11], polys: [{ p: [[0, 0]].concat(Array.from({ length: 61 }, (_, i) => [v.r * Math.cos(v.t * i / 60), v.r * Math.sin(v.t * i / 60)])), c: 0, fill: true }], circles: [{ x: 0, y: 0, r: v.r, c: 5 }] } };
        } }
    ],
    'ma-trigfun': [
      { v: { t: [-80, 80, 1, 40] },
        lab: { t: R`\theta^\circ` },
        sim: R`On a circle of radius 1, draw the tangent at $P$ and search along it for where it meets the $x$-axis, at $T$. Measure $PT$, which is $|\tan\theta|$, from the coordinates. The identity says $1 + \tan^2\theta = \sec^2\theta$: Pythagoras in the right-angled triangle $OPT$.`,
        a: R`$1 + PT^2$, measured`, b: R`$\sec^2\theta = \frac{1}{\cos^2\theta}$`,
        run: (v, S) => {
          const th = v.t * D, P = [Math.cos(th), Math.sin(th)], dir = [-Math.sin(th), Math.cos(th)], s = S.root((u) => P[1] + u * dir[1], -50, 50), T = [P[0] + s * dir[0], P[1] + s * dir[1]];
          const PT = Math.hypot(T[0] - P[0], T[1] - P[1]);
          return { a: 1 + PT * PT, b: 1 / Math.cos(th) ** 2,
            note: R`$OT$, measured, is ${Math.abs(T[0]).toFixed(4)}: that is $\sec\theta$.`,
            fig: { eq: true, x: [-1.3, 6.2], y: [-3.2, 3.2], circles: [{ x: 0, y: 0, r: 1, c: 5 }], segs: [{ x1: 0, y1: 0, x2: P[0], y2: P[1], c: 4 }, { x1: P[0], y1: P[1], x2: T[0], y2: T[1], c: 1, w: 3 }, { x1: 0, y1: 0, x2: T[0], y2: 0, c: 0, w: 3 }],
              pts: [{ x: P[0], y: P[1], l: 'P', c: 4 }, { x: T[0], y: 0, l: 'T', c: 4 }] } };
        }, tol: 1e-9 },
      { v: { t: [10, 170, 1, 50] },
        lab: { t: R`\theta^\circ` },
        sim: R`On a circle of radius 1, draw the tangent at $P$ and search along it for where it meets the $y$-axis, at $T$. Measure $PT$, which is $|\cot\theta|$. The identity says $1 + \cot^2\theta = \operatorname{cosec}^2\theta$: Pythagoras again in triangle $OPT$.`,
        a: R`$1 + PT^2$, measured`, b: R`$\operatorname{cosec}^2\theta = \frac{1}{\sin^2\theta}$`,
        run: (v, S) => {
          const th = v.t * D, P = [Math.cos(th), Math.sin(th)], dir = [-Math.sin(th), Math.cos(th)], s = S.root((u) => P[0] + u * dir[0], -50, 50), T = [P[0] + s * dir[0], P[1] + s * dir[1]];
          const PT = Math.hypot(T[0] - P[0], T[1] - P[1]);
          return { a: 1 + PT * PT, b: 1 / Math.sin(th) ** 2,
            note: R`$OT$, measured, is ${Math.abs(T[1]).toFixed(4)}: that is $\operatorname{cosec}\theta$.`,
            fig: { eq: true, x: [-3.2, 3.2], y: [-1.3, 6.2], circles: [{ x: 0, y: 0, r: 1, c: 5 }], segs: [{ x1: 0, y1: 0, x2: P[0], y2: P[1], c: 4 }, { x1: P[0], y1: P[1], x2: T[0], y2: T[1], c: 1, w: 3 }, { x1: 0, y1: 0, x2: 0, y2: T[1], c: 0, w: 3 }],
              pts: [{ x: P[0], y: P[1], l: 'P', c: 4 }, { x: 0, y: T[1], l: 'T', c: 4 }] } };
        }, tol: 1e-9 }
    ],
    'ma-trig2': [
      { v: { A: [0, 180, 1, 30], B: [0, 180, 1, 45] },
        sim: R`Turn a point on a circle of radius 1 through $A$ and then $B$ more, following it round in 800 small steps, and read its height: $\sin(A + B)$. Compare with $\sin A\cos B + \cos A\sin B$.`,
        a: R`Height after turning $A + B$`, b: R`$\sin A\cos B + \cos A\sin B$`,
        run: (v, S) => {
          const p = turn(S, (v.A + v.B) * D), a = v.A * D, b = v.B * D, q = [Math.cos(a), Math.sin(a)];
          return { a: p[1], b: Math.sin(a) * Math.cos(b) + Math.cos(a) * Math.sin(b),
            fig: { eq: true, x: [-1.3, 1.3], y: [-1.2, 1.2], circles: [{ x: 0, y: 0, r: 1, c: 5 }], segs: [{ x1: 0, y1: 0, x2: q[0], y2: q[1], c: 0 }, { x1: 0, y1: 0, x2: p[0], y2: p[1], c: 1 }, { x1: p[0], y1: 0, x2: p[0], y2: p[1], c: 2, w: 3 }], pts: [{ x: p[0], y: p[1] }] } };
        }, tol: 1e-7 },
      { v: { A: [0, 360, 1, 50] },
        sim: R`Turn a point on a circle of radius 1 through $2A$, following it round in 800 small steps, and read across: $\cos 2A$. Compare with $\cos^2 A - \sin^2 A$, $2\cos^2 A - 1$ and $1 - 2\sin^2 A$.`,
        a: R`Across after turning $2A$`, b: R`$\cos^2 A - \sin^2 A$`,
        run: (v, S) => {
          const p = turn(S, 2 * v.A * D), c = Math.cos(v.A * D), s = Math.sin(v.A * D), f1 = c * c - s * s, f2 = 2 * c * c - 1, f3 = 1 - 2 * s * s;
          return { a: p[0], b: f1, ok: [f1, f2, f3].every((f) => Math.abs(f - p[0]) < 1e-7),
            note: R`$2\cos^2 A - 1$ = ${f2.toFixed(6)} and $1 - 2\sin^2 A$ = ${f3.toFixed(6)}.`,
            fig: { eq: true, x: [-1.3, 1.3], y: [-1.2, 1.2], circles: [{ x: 0, y: 0, r: 1, c: 5 }], segs: [{ x1: 0, y1: 0, x2: c, y2: s, c: 0 }, { x1: 0, y1: 0, x2: p[0], y2: p[1], c: 1 }, { x1: 0, y1: 0, x2: p[0], y2: 0, c: 3, w: 3 }], pts: [{ x: p[0], y: p[1] }] } };
        } },
      { v: { a: [0.5, 5, 0.5, 3], b: [0.5, 5, 0.5, 4] },
        sim: R`Search the wave $a\cos\theta + b\sin\theta$ for its highest point, and read off how high it is and where. The formula says it is one wave $R\cos(\theta - \alpha)$: height $R = \sqrt{a^2 + b^2}$, peak at $\theta = \alpha$ with $\tan\alpha = \frac ba$.`,
        a: 'Highest value, found by searching', b: R`$R = \sqrt{a^2 + b^2}$`,
        run: (v) => {
          const w = (t) => v.a * Math.cos(t * D) + v.b * Math.sin(t * D);
          let best = 0; for (let t = 0; t < 360; t += 0.5) if (w(t) > w(best)) best = t;
          const pk = highest(w, best - 1, best + 1), Rr = Math.hypot(v.a, v.b), al = Math.atan(v.b / v.a) / D;
          return { a: w(pk), b: Rr, ok: Math.abs(w(pk) - Rr) < 1e-9 && Math.abs(pk - al) < 1e-4,
            note: R`The peak is at $\theta$ = ${pk.toFixed(4)}°; $\alpha = \tan^{-1}\frac ba$ = ${al.toFixed(4)}°.`,
            fig: { x: [0, 360], y: [-7.5, 7.5], fns: [{ f: w }, { f: (t) => Rr * Math.cos((t - al) * D), c: 1, d: true }], pts: [{ x: pk, y: w(pk) }] } };
        } }
    ],
    'ma-param': [
      { v: { a: [1, 5, 0.5, 3], b: [1, 5, 0.5, 2], t: [0, 6.28, 0.01, 1] },
        sim: R`Trace $x = a\cos t$, $y = b\sin t$ at 2000 values of $t$ and put every point into $\frac{x^2}{a^2} + \frac{y^2}{b^2}$. Removing the parameter with $\cos^2 t + \sin^2 t = 1$ says every point gives exactly 1: the curve is that ellipse.`,
        a: R`$\frac{x^2}{a^2} + \frac{y^2}{b^2}$ at $t$`, b: '1',
        run: (v) => {
          const val = (t) => (v.a * Math.cos(t)) ** 2 / (v.a * v.a) + (v.b * Math.sin(t)) ** 2 / (v.b * v.b);
          let lo = Infinity, hi = -Infinity; for (let i = 0; i < 2000; i++) { const z = val(2 * Math.PI * i / 2000); lo = Math.min(lo, z); hi = Math.max(hi, z); }
          const x = v.a * Math.cos(v.t), y = v.b * Math.sin(v.t);
          return { a: val(v.t), b: 1, ok: Math.abs(val(v.t) - 1) < 1e-12 && hi - 1 < 1e-12 && 1 - lo < 1e-12,
            note: `Over all 2000 traced points the value stayed between ${lo.toFixed(12)} and ${hi.toFixed(12)}.`,
            fig: { eq: true, x: [-6, 6], y: [-5.5, 5.5], polys: [{ p: Array.from({ length: 121 }, (_, i) => [v.a * Math.cos(i * Math.PI / 60), v.b * Math.sin(i * Math.PI / 60)]), c: 0, open: true }], segs: [{ x1: 0, y1: 0, x2: x, y2: y, c: 5, d: true }], pts: [{ x, y }] } };
        } },
      { v: { p: [-3, 0.5, 0.5, -2], q: [1, 3, 0.5, 3] },
        lab: { p: R`t_{\min}`, q: R`t_{\max}` },
        sim: R`Run $t$ from $t_{\min}$ to $t_{\max}$ in 5000 steps along $x = t^2$, $y = 2t$, and record the smallest and largest $x$ reached. Since $x = t^2$, $x$ is never negative, and it is 0 only if $t = 0$ is allowed.`,
        a: '$x$ reached, by running $t$', b: 'From the values of $t$',
        run: (v) => {
          let lo = Infinity, hi = -Infinity; for (let i = 0; i <= 5000; i++) { const t = v.p + (v.q - v.p) * i / 5000; lo = Math.min(lo, t * t); hi = Math.max(hi, t * t); }
          const mn = v.p <= 0 ? 0 : v.p * v.p, mx = Math.max(v.p * v.p, v.q * v.q);
          return { a: R`$${fx(lo)} \le x \le ${fx(hi)}$`, b: R`$${fx(mn)} \le x \le ${fx(mx)}$`,
            fig: { eq: true, x: [-1, 10], y: [-7, 7], polys: [{ p: Array.from({ length: 71 }, (_, i) => { const t = -3.5 + i * 0.1; return [t * t, 2 * t]; }), c: 5, open: true, w: 1 }, { p: Array.from({ length: 61 }, (_, i) => { const t = v.p + (v.q - v.p) * i / 60; return [t * t, 2 * t]; }), c: 0, open: true, w: 3 }],
              pts: [{ x: v.p * v.p, y: 2 * v.p, c: 1 }, { x: v.q * v.q, y: 2 * v.q, c: 1 }] } };
        } }
    ],
    'ma-diff2': [
      { v: { k: [-2, 2, 0.5, 1], x: [-2, 2, 0.05, 0.5] },
        sim: R`Take $u = e^{kx}$ on top and $v = x^2 + 1$ underneath. Measure the gradient of $\frac uv$ from a tiny chord and compare it with the quotient rule, $\frac{u'v - uv'}{v^2}$.`,
        a: R`Gradient of $\frac uv$, measured`, b: 'The quotient rule',
        run: (v, S) => {
          const u = (x) => Math.exp(v.k * x), w = (x) => x * x + 1, q = (x) => u(x) / w(x), x = v.x, m = S.slope(q, x);
          return { a: m, b: (v.k * u(x) * w(x) - u(x) * 2 * x) / (w(x) * w(x)),
            fig: { x: [-2.5, 2.5], fns: [{ f: q }, { f: (t) => q(x) + m * (t - x), c: 1, d: true }], pts: [{ x, y: q(x) }] } };
        }, tol: 1e-6 },
      { v: { x: [-3, 3, 0.05, 1], K: [1, 20, 1, 11] },
        sim: R`On the curve $x^2 + 3xy + y^2 = K$, find $y$ just either side of $x$ by searching, and measure the gradient of the chord. Differentiating implicitly, with $\frac{d}{dx}(y^2) = 2y\frac{dy}{dx}$, gives $\frac{dy}{dx} = -\frac{2x + 3y}{3x + 2y}$.`,
        a: 'Gradient of a tiny chord', b: 'By implicit differentiation',
        run: (v, S) => {
          const yAt = (x) => S.root((y) => x * x + 3 * x * y + y * y - v.K, -1.5 * x, -1.5 * x + 100), h = 1e-5, y = yAt(v.x), m = (yAt(v.x + h) - yAt(v.x - h)) / (2 * h);
          const up = (x) => (-3 * x + Math.sqrt(5 * x * x + 4 * v.K)) / 2, dn = (x) => (-3 * x - Math.sqrt(5 * x * x + 4 * v.K)) / 2;
          return { a: m, b: -(2 * v.x + 3 * y) / (3 * v.x + 2 * y),
            fig: { eq: true, x: [-6, 6], y: [-8, 8], fns: [{ f: up }, { f: dn, c: 5 }, { f: (t) => y + m * (t - v.x), c: 1, d: true }], pts: [{ x: v.x, y }] } };
        }, tol: 1e-5 },
      { v: { t: [0.2, 2.5, 0.05, 1] },
        sim: R`Follow $x = t^2 + 1$, $y = t^3 - 2t$ to the points at $t \pm 0.00001$ and measure the chord's gradient $\frac{\delta y}{\delta x}$. The formula divides the two rates: $\frac{dy/dt}{dx/dt} = \frac{3t^2 - 2}{2t}$.`,
        a: 'Gradient of a tiny chord', b: R`$\frac{dy/dt}{dx/dt}$`,
        run: (v) => {
          const X = (t) => t * t + 1, Y = (t) => t ** 3 - 2 * t, h = 1e-5, m = (Y(v.t + h) - Y(v.t - h)) / (X(v.t + h) - X(v.t - h)), x0 = X(v.t), y0 = Y(v.t);
          return { a: m, b: (3 * v.t * v.t - 2) / (2 * v.t),
            fig: { x: [0, 8], y: [-4, 10], polys: [{ p: Array.from({ length: 61 }, (_, i) => { const t = -2.6 + i * 5.2 / 60; return [X(t), Y(t)]; }), c: 0, open: true }], segs: [{ x1: x0 - 1.5, y1: y0 - 1.5 * m, x2: x0 + 1.5, y2: y0 + 1.5 * m, c: 1, d: true }], pts: [{ x: x0, y: y0 }] } };
        }, tol: 1e-5 }
    ],
    'ma-numeric': [
      { v: { k: [-10, 10, 0.5, 5], x: [-3, 3, 0.1, 1] },
        lab: { x: R`x_0` },
        sim: R`Find the root of $f(x) = x^3 + x - k$ slowly, by halving an interval 200 times. Then run Newton–Raphson from $x_0$: each step slides down the tangent to the axis. It lands on the same root in a handful of steps.`,
        a: 'Root by halving', b: 'Newton–Raphson',
        run: (v, S) => {
          const f = (x) => x ** 3 + x - v.k, df = (x) => 3 * x * x + 1, segs = [];
          let x = v.x, n = 0;
          for (; n < 100; n++) { const nx = x - f(x) / df(x); if (n < 6) segs.push({ x1: x, y1: 0, x2: x, y2: f(x), c: 5, d: true }, { x1: x, y1: f(x), x2: nx, y2: 0, c: 1 }); if (Math.abs(nx - x) < 1e-15) { x = nx; break; } x = nx; }
          const r = S.root(f, -10, 10);
          return { a: r, b: x, note: `Newton–Raphson settled after ${n + 1} steps.`,
            fig: { x: [-3.5, 3.5], y: [-Math.min(40, Math.max(6, Math.abs(f(v.x)) * 1.3)), Math.min(40, Math.max(6, Math.abs(f(v.x)) * 1.3))], fns: [{ f }], segs, pts: [{ x: r, y: 0 }] } };
        }, tol: 1e-10 },
      { v: { k: [1, 10, 0.5, 2], x: [0, 5, 0.1, 1] },
        lab: { x: R`x_0` },
        sim: R`Solve $x^3 - x - k = 0$ by halving an interval. Then rearrange to $x = \sqrt[3]{x + k}$ and iterate $x_{n + 1} = g(x_n)$ from $x_0$. It converges because $|g'(x)| < 1$ near the root; the cobweb spirals in.`,
        a: 'Root by halving', b: R`$x_{100}$ by iteration`,
        run: (v, S) => {
          const g = (x) => Math.cbrt(x + v.k); let x = v.x;
          for (let i = 0; i < 100; i++) x = g(x);
          const r = S.root((t) => t ** 3 - t - v.k, 0.5, 5);
          return { a: r, b: x, note: R`At the root $|g'(x)| = \frac{1}{3(x + k)^{2/3}}$ = ${(1 / (3 * Math.cbrt(r + v.k) ** 2)).toFixed(3)}: below 1, so each step shrinks the error.`,
            fig: { eq: true, x: [-0.5, 5.5], y: [-0.5, 5.5], fns: [{ f: g, a: -0.5 }, { f: (t) => t, c: 5, d: true }], polys: [{ p: cobweb(g, v.x, 8), c: 1, open: true, w: 1.5 }], pts: [{ x: r, y: r }] } };
        }, tol: 1e-10 }
    ],
    'ma-int2': [
      { v: { k: [0.5, 3, 0.25, 1], X: [0.5, 4, 0.1, 2] },
        sim: R`Add up 2000 thin strips under $y = x\cos kx$ from $0$ to $X$. By parts, with $u = x$ and $v = \frac{\sin kx}{k}$: $\left[\frac{x\sin kx}{k}\right]_0^X - \int_0^X \frac{\sin kx}{k}\,dx = \frac{X\sin kX}{k} + \frac{\cos kX - 1}{k^2}$.`,
        a: 'Area of 2000 strips', b: 'By parts',
        run: (v, S) => {
          const f = (x) => x * Math.cos(v.k * x);
          return { a: S.area(f, 0, v.X), b: v.X * Math.sin(v.k * v.X) / v.k + (Math.cos(v.k * v.X) - 1) / (v.k * v.k),
            fig: { x: [-0.2, 4.3], fns: [{ f }], shade: [{ f, a: 0, b: v.X, n: 30 }] } };
        }, tol: 1e-8 },
      { v: { a: [-1.8, 0.9, 0.1, -0.5], b: [1, 1.9, 0.1, 1.5] },
        sim: R`Add up 2000 thin strips under $y = \frac{2x}{x^2 - 4}$ from $a$ to $b$. The top is the derivative of the bottom, so the integral is $\Big[\ln|x^2 - 4|\Big]_a^b$. Here $x^2 - 4$ is negative: without the modulus the logarithm would not exist.`,
        a: 'Area of 2000 strips', b: R`$\Big[\ln|f(x)|\Big]_a^b$`,
        run: (v, S) => {
          const f = (x) => 2 * x / (x * x - 4), F = (x) => Math.log(Math.abs(x * x - 4));
          return { a: S.area(f, v.a, v.b), b: F(v.b) - F(v.a),
            fig: { x: [-2, 2], y: [-12, 4], fns: [{ f, a: -1.99, b: 1.99 }], shade: [{ f, a: v.a, b: v.b, n: 30 }] } };
        }, tol: 1e-7 },
      { v: { n: [1, 16, 1, 4], B: [0.5, 4, 0.1, 2] },
        sim: R`Estimate the area under $y = \frac{1}{1 + x^2}$ from $0$ to $B$ with $n$ trapezia, and compare with the area found by 2000 thin strips. It is an approximation: the error is at most $\frac{Bh^2}{12}\max|y''| = \frac{Bh^2}{6}$, so it shrinks like $h^2$.`,
        a: 'Area of 2000 strips', b: 'The trapezium rule',
        run: (v, S) => {
          const f = (x) => 1 / (1 + x * x), h = v.B / v.n, ys = S.range(0, v.n).map((i) => f(i * h));
          const T = h / 2 * (ys[0] + 2 * ys.slice(1, -1).reduce((s, y) => s + y, 0) + ys[v.n]), A = S.area(f, 0, v.B), bound = v.B * h * h / 6;
          return { a: A, b: T, ok: Math.abs(T - A) <= bound + 1e-12,
            note: R`The trapezia ${T > A ? 'overestimate' : 'underestimate'} by ${sci(Math.abs(T - A))}; the bound is ${sci(bound)}. Double $n$ and the error drops to about a quarter.`,
            fig: { x: [-0.2, 4.2], y: [-0.1, 1.15], fns: [{ f }], polys: ys.map((y, i) => (i < v.n ? { p: [[i * h, 0], [i * h, y], [(i + 1) * h, ys[i + 1]], [(i + 1) * h, 0]], c: 1, fill: true, w: 1.2 } : null)).filter(Boolean) } };
        } }
    ],
    'ma-vectors3d': [
      { v: { a: [-5, 5, 1, 3], b: [-5, 5, 1, 2], c: [-5, 5, 1, 4] },
        sim: R`Turn the vector $a\mathbf i + b\mathbf j + c\mathbf k$ twice, first about the $z$-axis and then about the new $y$-axis, until it lies along the $x$-axis. Turning never changes lengths, so read the length off the axis. The formula says $\sqrt{a^2 + b^2 + c^2}$.`,
        a: 'Length read off the axis', b: R`$\sqrt{a^2 + b^2 + c^2}$`,
        run: (v) => {
          const ph = Math.atan2(v.b, v.a), x1 = v.a * Math.cos(ph) + v.b * Math.sin(ph), ps = Math.atan2(v.c, x1), x2 = x1 * Math.cos(ps) + v.c * Math.sin(ps), tip = pr(v.a, v.b, v.c);
          return { a: x2, b: Math.sqrt(v.a * v.a + v.b * v.b + v.c * v.c),
            fig: { eq: true, axes: false, x: [-8, 8], y: [-6, 7.5], text: lab3(), segs: axes3().concat(box(v.a, v.b, v.c)), arrows: [{ x1: 0, y1: 0, x2: tip[0], y2: tip[1], c: 1, w: 3 }] } };
        }, tol: 1e-9 },
      { v: { a: [-5, 5, 1, 3], b: [-5, 5, 1, 2], c: [1, 5, 1, 4] },
        sim: R`Measure the angle between $\mathbf v = a\mathbf i + b\mathbf j + c\mathbf k$ and the $x$-axis from the right-angled triangle it makes with the axis: $a$ along it and the distance from the tip to the axis across it. The formula says $\cos\theta_x = \frac{a}{|\mathbf v|}$.`,
        a: R`$\theta_x$ measured, degrees`, b: R`$\cos^{-1}\frac{a}{|\mathbf v|}$`,
        run: (v) => {
          const off = Math.hypot(v.b, v.c), th = Math.atan2(off, v.a) / D, L = Math.sqrt(v.a * v.a + v.b * v.b + v.c * v.c), tip = pr(v.a, v.b, v.c), foot = pr(v.a, 0, 0);
          return { a: th, b: Math.acos(v.a / L) / D,
            fig: { eq: true, axes: false, x: [-8, 8], y: [-6, 7.5], text: lab3(), segs: axes3().concat([{ x1: tip[0], y1: tip[1], x2: foot[0], y2: foot[1], c: 2, d: true }, { x1: 0, y1: 0, x2: foot[0], y2: foot[1], c: 0, w: 3 }]), arrows: [{ x1: 0, y1: 0, x2: tip[0], y2: tip[1], c: 1, w: 3 }] } };
        }, tol: 1e-9 }
    ]
  });
})();
