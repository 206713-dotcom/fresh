/* Elements — Prove it simulations: A Level Mathematics · Pure Year 1. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const D = Math.PI / 180;
  /* a number rounded to d places, written without trailing zeros (and never as −0) */
  const fx = (x, d = 2) => String(Math.round(x * Math.pow(10, d)) / Math.pow(10, d) + 0);
  /* the pieces of [lo, hi] where pred holds, found by testing x on a fine grid (nudged off the round numbers) */
  const pieces = (pred, lo, hi, h = 0.001) => {
    const out = []; let st = null, last = null;
    for (let i = 0, x = lo + 1.234e-4; x < hi; i++, x = lo + 1.234e-4 + i * h) {
      if (pred(x)) { if (st == null) st = x; last = x; } else if (st != null) { out.push([st, last]); st = null; }
    }
    if (st != null) out.push([st, last]);
    return out;
  };
  /* a set written from its pieces: a piece that reaches an end of the scan runs on for ever */
  const setText = (ps, lo, hi) => ps.length ? ps.map(([s, e]) => {
    const l = s - lo < 0.01, r = hi - e < 0.01;
    return l && r ? R`$x \in \mathbb R$` : l ? `$x < ${fx(e)}$` : r ? `$x > ${fx(s)}$` : `$${fx(s)} < x < ${fx(e)}$`;
  }).join(' or ') : 'no $x$';
  /* the roots of f in [lo, hi]: every change of sign on a fine grid, pinned down by halving */
  const roots = (S, f, lo, hi, n = 4000) => {
    const out = [], h = (hi - lo) / n; let x0 = lo + 1.234e-5, f0 = f(x0);
    for (let i = 1; i <= n; i++) { const x1 = lo + 1.234e-5 + i * h, f1 = f(x1); if (f0 * f1 < 0) out.push(S.root(f, x0, x1)); x0 = x1; f0 = f1; }
    return out;
  };
  /* the lowest point of f on [lo, hi] (f with one dip), by repeatedly cutting the interval in three */
  const lowest = (f, lo, hi) => { for (let i = 0; i < 300; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (f(a) < f(b)) hi = b; else lo = a; } return (lo + hi) / 2; };
  /* an arm of length r turned through ang about (cx, cy), as a point moving round at a steady rate (small Runge–Kutta steps) */
  const turn = (S, cx, cy, x0, y0, ang) => {
    const [x, y] = S.ode((t, p) => [-(p[1] - cy), p[0] - cx], 0, [x0, y0], ang, 600);
    return [x, y];
  };
  /* sin and cos added up term by term from their series */
  const sinS = (x) => { let t = x, s = x; for (let k = 1; k < 40; k++) { t *= -x * x / ((2 * k) * (2 * k + 1)); s += t; } return s; };
  const cosS = (x) => { let t = 1, s = 1; for (let k = 1; k < 40; k++) { t *= -x * x / ((2 * k - 1) * (2 * k)); s += t; } return s; };
  const lin = (t) => (t === 0 ? 'x' : t > 0 ? `x - ${t}` : `x + ${-t}`);
  const deg = (x) => fx(x, 2) + R`^\circ`;

  EL.prove.add({
    'ma-algebra': [
      { v: { a: [1.2, 3, 0.1, 2], m: [-3, 4, 1, 3], n: [-3, 4, 1, 2] },
        sim: R`Build $a^m$ and $a^n$ the long way, by multiplying (or dividing) by $a$ one factor at a time, then multiply them. The law says the answer is $a^{m + n}$; the same count of factors gives $(a^m)^n = a^{mn}$.`,
        a: R`$a^m \times a^n$, factor by factor`, b: R`$a^{m+n}$`,
        run: (v) => {
          const build = (k) => { let p = 1; for (let i = 0; i < Math.abs(k); i++) p = k > 0 ? p * v.a : p / v.a; return p; };
          const am = build(v.m), lhs = am * build(v.n), rhs = Math.pow(v.a, v.m + v.n);
          let pw = 1; for (let i = 0; i < Math.abs(v.n); i++) pw = v.n > 0 ? pw * am : pw / am;
          const pw2 = Math.pow(v.a, v.m * v.n), ok2 = Math.abs(pw - pw2) <= 1e-9 * Math.max(1, Math.abs(pw2));
          const f = (x) => Math.pow(v.a, x);
          return { a: lhs, b: rhs, ok: Math.abs(lhs - rhs) <= 1e-9 * Math.max(1, Math.abs(rhs)) && ok2,
            note: R`And $(a^m)^n$ built as $n$ lots of $a^m$: ${pw.toPrecision(6)}, against $a^{mn}$ = ${pw2.toPrecision(6)}.`,
            fig: { x: [-6.5, 8.5], y: [-0.5, Math.min(30, Math.max(4, rhs * 1.2, f(v.m) * 1.2, f(v.n) * 1.2))], fns: [{ f, c: 5 }],
              pts: [{ x: v.m, y: f(v.m), c: 0, l: 'm' }, { x: v.n, y: f(v.n), c: 3, l: 'n' }, { x: v.m + v.n, y: rhs, c: 1, l: 'm + n' }] } };
        }, tol: 1e-9 },
      { v: { a: [5, 20, 1, 7], b: [1, 4, 1, 3] },
        sim: R`Work out $\frac{1}{\sqrt a + \sqrt b}$ as it stands, then the rationalised form $\frac{\sqrt a - \sqrt b}{a - b}$. The squares show why: the blue L-shape left when the small square is cut out has area $a - b$, and cut and turned it is a $(\sqrt a + \sqrt b)$ by $(\sqrt a - \sqrt b)$ strip.`,
        a: R`$\frac{1}{\sqrt a + \sqrt b}$ as it stands`, b: R`$\frac{\sqrt a - \sqrt b}{a - b}$`,
        run: (v) => {
          const ra = Math.sqrt(v.a), rb = Math.sqrt(v.b);
          return { a: 1 / (ra + rb), b: (ra - rb) / (v.a - v.b),
            fig: { x: [-0.3, 4.8], y: [-0.3, 4.8], eq: true, polys: [{ p: [[0, 0], [ra, 0], [ra, ra], [0, ra]], c: 0, fill: true }, { p: [[0, 0], [rb, 0], [rb, rb], [0, rb]], c: 2, fill: true }],
              text: [{ x: ra / 2, y: ra + 0.25, s: 'a', c: 0 }, { x: rb / 2, y: rb / 2, s: 'b', c: 2 }] } };
        }, dp: 6 }
    ],
    'ma-quad': [
      { v: { a: [0.5, 3, 0.5, 1], b: [-6, 6, 1, 4], c: [-5, 5, 1, 1] },
        sim: R`Search for the lowest point of $y = ax^2 + bx + c$ by cutting an interval in three again and again, keeping the lower part. Completing the square says it is at $x = -\frac{b}{2a}$, with $y = c - \frac{b^2}{4a}$.`,
        a: 'Lowest $y$, found by searching', b: R`$c - \frac{b^2}{4a}$`,
        run: (v) => {
          const f = (x) => v.a * x * x + v.b * x + v.c, x0 = lowest(f, -20, 20), y0 = f(x0), X = -v.b / (2 * v.a), Y = v.c - v.b * v.b / (4 * v.a);
          return { a: y0, b: Y, ok: Math.abs(x0 - X) < 1e-5 && Math.abs(y0 - Y) < 1e-8,
            note: R`The search found the bottom at $x$ = ${x0.toFixed(5)}; the formula's $-\frac{b}{2a}$ = ${X.toFixed(5)}.`,
            fig: { x: [X - 4, X + 4], fns: [{ f }], segs: [{ x1: X, y1: Y - 1, x2: X, y2: Y + 8, c: 5, d: true }], pts: [{ x: x0, y: y0 }] } };
        } },
      { v: { a: [1, 4, 1, 1], b: [-6, 6, 1, 2], c: [-5, 5, 1, 1] },
        sim: R`Scan $y = ax^2 + bx + c$ across a fine grid and count where it changes sign; if it never does, search for its lowest point to see whether it just touches the axis. The discriminant $b^2 - 4ac$ predicts the answer without drawing anything.`,
        a: 'Roots counted on the graph', b: R`From $b^2 - 4ac$`,
        run: (v, S) => {
          const f = (x) => v.a * x * x + v.b * x + v.c, rs = roots(S, f, -20, 20, 40000);
          let a;
          if (rs.length === 2) a = 'two roots';
          else if (rs.length === 0) a = Math.abs(f(lowest(f, -20, 20))) < 1e-9 ? 'one repeated root' : 'no real roots';
          else a = rs.length + ' roots';
          const d = v.b * v.b - 4 * v.a * v.c, b = d > 0 ? 'two roots' : d === 0 ? 'one repeated root' : 'no real roots', m = -v.b / (2 * v.a);
          return { a, b, note: R`$b^2 - 4ac$ = ${d}.`,
            fig: { x: [m - 4, m + 4], fns: [{ f }], pts: rs.map((x) => ({ x, y: 0 })).concat(rs.length ? [] : [{ x: m, y: f(m), c: d === 0 ? 1 : 2 }]) } };
        } }
    ],
    'ma-ineq': [
      { v: { p: [-4, 1, 0.5, -1], q: [1.5, 5, 0.5, 2] },
        lab: { p: R`\alpha`, q: R`\beta` },
        sim: R`Test every $x$ from $-10$ to $10$, a thousandth apart, and keep those with $(x - \alpha)(x - \beta) < 0$. The rule says they form one piece, $\{x : \alpha < x < \beta\}$: the ∪-shaped curve is below the axis between its roots.`,
        a: 'Where it holds, found by testing', b: R`$\alpha < x < \beta$`,
        run: (v) => {
          const f = (x) => (x - v.p) * (x - v.q), ps = pieces((x) => f(x) < 0, -10, 10);
          return { a: setText(ps, -10, 10), b: `$${fx(v.p)} < x < ${fx(v.q)}$`,
            fig: { x: [-5, 6], fns: [{ f }], shade: [{ f, a: v.p, b: v.q, c: 3 }], pts: [{ x: v.p, y: 0, l: 'α' }, { x: v.q, y: 0, l: 'β' }] } };
        } },
      { v: { k: [0.5, 6, 0.5, 3] },
        sim: R`Test every $x \ne 0$ from $-10$ to $10$ and keep those with $\frac kx < 1$. Multiplying by $x^2$, which is never negative, gives $kx < x^2$, so $x(x - k) > 0$: $x < 0$ or $x > k$. Multiplying by $x$ instead would lose the negative half.`,
        a: R`Where $\frac kx < 1$, by testing`, b: R`From $kx < x^2$`,
        run: (v) => {
          const ps = pieces((x) => x !== 0 && v.k / x < 1, -10, 10);
          return { a: setText(ps, -10, 10), b: `$x < 0$ or $x > ${fx(v.k)}$`,
            fig: { x: [-8, 8], y: [-6, 6], fns: [{ f: (x) => v.k / x, a: -8, b: -0.01 }, { f: (x) => v.k / x, a: 0.01, b: 8 }, { f: () => 1, c: 1, d: true }],
              shade: [{ f: () => 1, g: (x) => Math.max(-6, v.k / x), a: -8, b: -0.02, c: 3 }, { f: () => 1, g: (x) => v.k / x, a: v.k, b: 8, c: 3 }], pts: [{ x: v.k, y: 1, l: 'x = k' }] } };
        } }
    ],
    'ma-graphs': [
      { v: { a: [-3, 3, 0.5, 2], b: [-3, 3, 0.5, 1] },
        sim: R`$y = x^3 - 3x$ has its hump at $(-1, 2)$. Find the hump of $y = f(x - a) + b$ by searching where its measured gradient turns from up to down, and see how far it has moved. The rule says by $\binom ab$.`,
        a: 'How far the hump moved', b: R`$\binom ab$`,
        run: (v, S) => {
          const f = (x) => x * x * x - 3 * x, g = (x) => f(x - v.a) + v.b, dg = (x) => S.slope(g, x);
          const top = roots(S, dg, -8, 8, 1600).find((x) => S.slope2(g, x) < 0), y = g(top);
          return { a: `$(${fx(top + 1, 3)}, ${fx(y - 2, 3)})$`, b: `$(${fx(v.a, 3)}, ${fx(v.b, 3)})$`,
            fig: { x: [-6, 6], y: [-7, 7], fns: [{ f, c: 5 }, { f: g }], arrows: [{ x1: -1, y1: 2, x2: top, y2: y, c: 1 }], pts: [{ x: -1, y: 2, c: 5 }, { x: top, y }] } };
        } },
      { v: { a: [0.5, 3, 0.25, 2], b: [0.5, 3, 0.25, 1.5] },
        sim: R`Find the hump of $y = a\,f(bx)$, for $f(x) = x^3 - 3x$, by searching where its measured gradient turns. The rule says the hump at $(-1, 2)$ moves to $\left(-\frac1b, 2a\right)$: $x$ divided by $b$, $y$ multiplied by $a$.`,
        a: 'The hump, found by searching', b: R`$\left(-\frac1b, 2a\right)$`,
        run: (v, S) => {
          const f = (x) => x * x * x - 3 * x, g = (x) => v.a * f(v.b * x), dg = (x) => S.slope(g, x);
          const top = roots(S, dg, -6, 0, 1200).find((x) => S.slope2(g, x) < 0), y = g(top);
          return { a: `$(${fx(top, 3)}, ${fx(y, 3)})$`, b: `$(${fx(-1 / v.b, 3)}, ${fx(2 * v.a, 3)})$`,
            note: R`A negative $a$ would also reflect the graph in the $x$-axis, and a negative $b$ in the $y$-axis.`,
            fig: { x: [-4, 4], y: [-7, 7], fns: [{ f, c: 5 }, { f: g }], arrows: [{ x1: -1, y1: 2, x2: top, y2: y, c: 1 }], pts: [{ x: -1, y: 2, c: 5 }, { x: top, y }] } };
        } }
    ],
    'ma-coord': [
      { v: { a: [-5, 5, 1, 2], b: [1, 5, 1, 3], c: [-6, 6, 1, -3] },
        sim: R`Find two points on $ax + by + c = 0$ by searching for the $y$ that fits at $x = -2$ and at $x = 2$, then measure rise over run. The formula reads the gradient straight off: $m = -\frac ab$.`,
        a: 'Rise over run, measured', b: R`$-\frac ab$`,
        run: (v, S) => {
          const yAt = (x) => S.root((y) => v.a * x + v.b * y + v.c, -100, 100), y1 = yAt(-2), y2 = yAt(2);
          return { a: (y2 - y1) / 4, b: -v.a / v.b,
            fig: { x: [-5, 5], fns: [{ f: (x) => -(v.a * x + v.c) / v.b }], segs: [{ x1: -2, y1, x2: 2, y2: y1, c: 1, d: true }, { x1: 2, y1, x2: 2, y2, c: 1, d: true }], pts: [{ x: -2, y: y1 }, { x: 2, y: y2 }] } };
        }, tol: 1e-9 },
      { v: { p: [-4, 4, 1, 1], q: [-4, 4, 1, 2], m: [-3, 3, 0.5, 2], X: [-5, 5, 0.5, 3] },
        lab: { p: R`x_1`, q: R`y_1` },
        sim: R`Start at $(x_1, y_1)$ and walk to $x = X$ in 1000 small steps, each rising $m$ times as far as it goes across: that is what gradient $m$ means. The formula $y = y_1 + m(x - x_1)$ says where you end up.`,
        a: 'Height reached by walking', b: R`$y_1 + m(X - x_1)$`,
        run: (v) => {
          let x = v.p, y = v.q; const n = 1000, dx = (v.X - v.p) / n;
          for (let i = 0; i < n; i++) { x += dx; y += v.m * dx; }
          return { a: y, b: v.q + v.m * (v.X - v.p),
            fig: { x: [-6, 6], fns: [{ f: (t) => v.q + v.m * (t - v.p), c: 5, d: true }], pts: [{ x: v.p, y: v.q, c: 0, l: '(x₁, y₁)' }, { x: v.X, y, c: 1 }] } };
        }, tol: 1e-9 }
    ],
    'ma-circles': [
      { v: { a: [-3, 3, 1, 1], b: [-3, 3, 1, -1], r: [1, 5, 0.5, 3], t: [0, 360, 5, 50] },
        sim: R`Swing a compass of radius $r$ about $(a, b)$ through $t$ degrees, following the pencil in 600 small steps, and put its coordinates into $(x - a)^2 + (y - b)^2$. The equation says you always get $r^2$.`,
        a: R`$(x - a)^2 + (y - b)^2$ at the pencil`, b: R`$r^2$`,
        run: (v, S) => {
          const [x, y] = turn(S, v.a, v.b, v.a + v.r, v.b, v.t * D);
          return { a: (x - v.a) ** 2 + (y - v.b) ** 2, b: v.r * v.r,
            fig: { x: [-9, 9], y: [-9, 9], eq: true, circles: [{ x: v.a, y: v.b, r: v.r, c: 5 }], segs: [{ x1: v.a, y1: v.b, x2: x, y2: y, c: 1 }], pts: [{ x: v.a, y: v.b, c: 5 }, { x, y }] } };
        }, tol: 1e-7 },
      { v: { a: [-3, 3, 1, 1], r: [1, 5, 0.5, 3], t: [10, 80, 1, 35], q: [1, 4, 1, 1] },
        sim: R`Take the point at angle $t$ in quarter $q$ of a circle with centre $(a, 1)$. Measure the circle's gradient there from a tiny chord, and compare it with $-\frac{1}{m}$, where $m$ is the radius's gradient.`,
        a: 'Gradient of the circle, measured', b: R`$-\frac{1}{m_{\text{radius}}}$`,
        run: (v, S) => {
          const th = (v.t + 90 * (v.q - 1)) * D, b = 1, x = v.a + v.r * Math.cos(th), y = b + v.r * Math.sin(th), up = Math.sin(th) > 0;
          const half = (X) => b + (up ? 1 : -1) * Math.sqrt(Math.max(0, v.r * v.r - (X - v.a) ** 2)), m = S.slope(half, x, 1e-6), mr = (y - b) / (x - v.a);
          return { a: m, b: -1 / mr,
            fig: { x: [-9, 9], y: [-7, 9], eq: true, circles: [{ x: v.a, y: b, r: v.r, c: 5 }], segs: [{ x1: v.a, y1: b, x2: x, y2: y, c: 0 }, { x1: x - 3 / Math.hypot(1, m), y1: y - 3 * m / Math.hypot(1, m), x2: x + 3 / Math.hypot(1, m), y2: y + 3 * m / Math.hypot(1, m), c: 1 }], pts: [{ x, y }] } };
        }, tol: 1e-5 }
    ],
    'ma-poly': [
      { v: { p: [-3, 3, 1, 1], q: [-3, 3, 1, -2], t: [-4, 4, 1, 1] },
        sim: R`Divide $f(x) = (x - p)(x - q)(x - 3)$, multiplied out, by $(x - t)$ with long division and look at the remainder. The factor theorem says it is a factor exactly when $f(t) = 0$.`,
        a: 'By long division', b: R`From $f(t)$`,
        run: (v) => {
          const c = [1, -(v.p + v.q + 3), v.p * v.q + 3 * v.p + 3 * v.q, -3 * v.p * v.q], rem = c.slice(), quo = [];
          for (let i = 0; i < 3; i++) { const lead = rem[i]; quo.push(lead); rem[i] -= lead; rem[i + 1] += lead * v.t; }
          const R0 = rem[3], f = (x) => (x - v.p) * (x - v.q) * (x - 3), ft = f(v.t), lab = `$(${lin(v.t)})$`;
          return { a: lab + (R0 === 0 ? ' is a factor' : ' is not a factor'), b: lab + (ft === 0 ? ' is a factor' : ' is not a factor'),
            note: `Long division leaves remainder ${R0}; $f(${v.t})$ = ${ft}.`,
            fig: { x: [-5, 5], y: [-40, 40], fns: [{ f }], pts: [{ x: v.t, y: ft, c: ft === 0 ? 3 : 2 }] } };
        } },
      { v: { a: [-5, 5, 1, 1], c: [-5, 5, 1, 0] },
        sim: R`Test every whole number $n$ from $-100$ to $100$: is $n^2 + an + c$ even or odd? The proof writes $n = 2k$ or $n = 2k + 1$: the first gives $4k^2 + 2ak + c$, the second $2(2k^2 + 2k + ak) + 1 + a + c$, so only $c$ and $1 + a + c$ decide.`,
        a: 'By testing 201 numbers', b: 'By the two cases',
        run: (v) => {
          const par = (x) => (((x % 2) + 2) % 2 ? 'odd' : 'even'), seen = { even: new Set(), odd: new Set() }, pts = [];
          for (let n = -100; n <= 100; n++) { const val = n * n + v.a * n + v.c; seen[par(n)].add(par(val)); if (Math.abs(n) <= 6) pts.push({ x: n, y: val, c: par(val) === 'even' ? 1 : 0 }); }
          const say = (s) => (s.size === 1 ? 'always ' + [...s][0] : 'mixed');
          return { a: `even $n$: ${say(seen.even)}; odd $n$: ${say(seen.odd)}`, b: `even $n$: always ${par(v.c)}; odd $n$: always ${par(1 + v.a + v.c)}`,
            note: 'Gold points are even values, blue ones odd.',
            fig: { x: [-6.5, 6.5], fns: [{ f: (x) => x * x + v.a * x + v.c, c: 5 }], pts } };
        } }
    ],
    'ma-binomial': [
      { v: { a: [-3, 3, 0.5, 2], b: [-3, 3, 0.5, 1], n: [1, 10, 1, 5] },
        sim: R`Multiply out $(a + b)^n$ the long way: every one of the $2^n$ ways of picking $a$ or $b$ from each bracket, added up. The bars count how many picks have $r$ lots of $b$; the gold marks are $\binom nr$.`,
        a: R`All $2^n$ picks added`, b: R`$\sum \binom nr a^{n-r}b^r$`,
        run: (v, S) => {
          let tot = 0; const cnt = new Array(v.n + 1).fill(0);
          for (let w = 0; w < 1 << v.n; w++) { let p = 1, r = 0; for (let i = 0; i < v.n; i++) if (w >> i & 1) { p *= v.b; r++; } else p *= v.a; tot += p; cnt[r]++; }
          const b = S.sum(0, v.n, (r) => S.nCr(v.n, r) * Math.pow(v.a, v.n - r) * Math.pow(v.b, r));
          return { a: tot, b, fig: { bars: { l: cnt.map((_, r) => 'r=' + r), a: cnt, b: cnt.map((_, r) => S.nCr(v.n, r)) } } };
        }, tol: 1e-9 },
      { v: { n: [6, 12, 1, 7], r: [0, 6, 1, 3] },
        sim: R`List every way of choosing $r$ things from $n$ and count them. The formula says there are $\frac{n!}{r!\,(n - r)!}$. The bars count every $r$ for this $n$, with the formula's values as gold marks.`,
        a: 'Choices listed and counted', b: R`$\frac{n!}{r!\,(n-r)!}$`,
        run: (v, S) => {
          const items = S.range(1, v.n), all = S.range(0, v.n).map((r) => S.combs(items, r).length);
          return { a: S.combs(items, v.r).length, b: S.fact(v.n) / (S.fact(v.r) * S.fact(v.n - v.r)),
            fig: { bars: { l: all.map((_, r) => 'r=' + r), a: all, b: all.map((_, r) => S.fact(v.n) / (S.fact(r) * S.fact(v.n - r))) } } };
        } }
    ],
    'ma-trigratio': [
      { v: { b: [2, 10, 0.5, 5], c: [2, 10, 0.5, 7], B: [11, 79, 2, 41] },
        sim: R`Draw angle $B$ with side $c = AB$, then swing side $b$ from $A$ and search for where it meets the base: there may be two places, one or none. Measure angle $C$ at each. The sine rule gives $C$ or $180^\circ - C$, keeping only angles that fit in a triangle.`,
        a: 'Angles $C$ measured in the drawing', b: 'From the sine rule',
        run: (v, S) => {
          const Ax = v.c * Math.cos(v.B * D), Ay = v.c * Math.sin(v.B * D), g = (x) => Math.hypot(x - Ax, Ay) - v.b, Cs = [];
          if (g(1e-9) * g(Ax) < 0) Cs.push(S.root(g, 1e-9, Ax));
          if (g(Ax) * g(Ax + 50) < 0) Cs.push(S.root(g, Ax, Ax + 50));
          const ang = Cs.map((x) => Math.atan2(Ay, x - Ax) / D).sort((p, q) => p - q);
          const s = v.c * Math.sin(v.B * D) / v.b, F = [];
          if (s <= 1) { const C1 = Math.asin(s) / D; F.push(C1); if (180 - C1 + v.B < 180 - 1e-7 && Math.abs(180 - 2 * C1) > 1e-9) F.push(180 - C1); }
          const say = (L) => (L.length ? '$C = ' + L.sort((p, q) => p - q).map(deg).join(R`\text{ or }`) + '$' : 'no triangle');
          return { a: say(ang), b: say(F),
            fig: { eq: true, x: [-1, 16], y: [-1, 11], circles: [{ x: Ax, y: Ay, r: v.b, c: 5 }], polys: Cs.map((x, i) => ({ p: [[0, 0], [Ax, Ay], [x, 0]], c: i ? 2 : 0, fill: true })),
              segs: [{ x1: 0, y1: 0, x2: 16, y2: 0, c: 4 }], pts: [{ x: 0, y: 0, l: 'B', c: 4 }, { x: Ax, y: Ay, l: 'A', c: 4 }].concat(Cs.map((x) => ({ x, y: 0, l: 'C' }))) } };
        } },
      { v: { b: [1, 8, 0.5, 5], c: [1, 8, 0.5, 6], A: [5, 175, 1, 50] },
        sim: R`Draw the triangle on a grid: $A$ at the origin, $B$ at $(c, 0)$ and $C$ at angle $A$, $b$ along. Measure $BC$ from the coordinates. The cosine rule says $a^2 = b^2 + c^2 - 2bc\cos A$.`,
        a: R`$a^2$, measured on the grid`, b: R`$b^2 + c^2 - 2bc\cos A$`,
        run: (v) => {
          const Cx = v.b * Math.cos(v.A * D), Cy = v.b * Math.sin(v.A * D), a2 = (Cx - v.c) ** 2 + Cy ** 2;
          return { a: a2, b: v.b * v.b + v.c * v.c - 2 * v.b * v.c * Math.cos(v.A * D),
            fig: { eq: true, x: [-9, 9], y: [-1, 9], polys: [{ p: [[0, 0], [v.c, 0], [Cx, Cy]], fill: true }], segs: [{ x1: v.c, y1: 0, x2: Cx, y2: Cy, c: 1, w: 3 }], pts: [{ x: 0, y: 0, l: 'A', c: 4 }, { x: v.c, y: 0, l: 'B', c: 4 }, { x: Cx, y: Cy, l: 'C', c: 4 }] } };
        }, tol: 1e-9 }
    ],
    'ma-trig1': [
      { v: { t: [0, 360, 1, 50] },
        lab: { t: R`\theta^\circ` },
        sim: R`Work out $\sin\theta$ and $\cos\theta$ from scratch by adding up their series term by term, then add their squares. The identity says the total is always exactly 1, and that $\frac{\sin\theta}{\cos\theta}$ is $\tan\theta$.`,
        a: R`$\sin^2\theta + \cos^2\theta$ from the series`, b: '1',
        run: (v) => {
          const x = v.t * D, s = sinS(x), c = cosS(x), t = Math.tan(x), tanOk = Math.abs(c) < 1e-6 || Math.abs(s / c - t) <= 1e-8 * Math.max(1, Math.abs(t));
          return { a: s * s + c * c, b: 1, ok: Math.abs(s * s + c * c - 1) < 1e-10 && tanOk,
            note: Math.abs(c) < 1e-6 ? R`Here $\cos\theta = 0$, so $\tan\theta$ is undefined.` : R`From the series $\frac{\sin\theta}{\cos\theta}$ = ${(s / c).toFixed(6)}; the calculator's $\tan\theta$ = ${t.toFixed(6)}.`,
            fig: { eq: true, x: [-1.4, 1.4], y: [-1.3, 1.3], circles: [{ x: 0, y: 0, r: 1, c: 5 }], segs: [{ x1: 0, y1: 0, x2: c, y2: s, c: 4 }, { x1: 0, y1: 0, x2: c, y2: 0, c: 0, w: 3 }, { x1: c, y1: 0, x2: c, y2: s, c: 1, w: 3 }],
              text: [{ x: c / 2, y: s >= 0 ? -0.12 : 0.12, s: 'cos', c: 0 }, { x: c + (c >= 0 ? 0.18 : -0.18), y: s / 2, s: 'sin', c: 1 }], pts: [{ x: c, y: s }] } };
        }, dp: 10 },
      { v: { k: [1, 4, 1, 2], c: [-0.95, 0.95, 0.05, 0.5] },
        sim: R`Search $0 \le \theta < 360^\circ$ finely for every solution of $\sin k\theta = c$. The method solves $\sin\phi = c$ for $\phi = k\theta$ over the stretched range $0 \le \phi < k \times 360^\circ$, then divides by $k$.`,
        a: 'Solutions found by searching', b: R`From $0 \le k\theta < k \times 360^\circ$`,
        run: (v, S) => {
          const f = (t) => Math.sin(v.k * t * D) - v.c, found = [];
          let t0 = -1e-4, f0 = f(t0);
          for (let i = 1; i <= 7200; i++) { const t1 = -1e-4 + i * 0.05, f1 = f(t1); if (f0 * f1 < 0 || f1 === 0) found.push(S.root(f, t0, t1)); t0 = t1; f0 = f1; }
          let p1 = Math.asin(v.c) / D; if (p1 < 0) p1 += 360; const p2 = 180 - Math.asin(v.c) / D, F = [];
          for (let n = 0; n < v.k; n++) [p1, p2].forEach((p) => { const ph = p + 360 * n; if (ph < 360 * v.k - 1e-9) F.push(ph / v.k); });
          const say = (L) => R`$\theta = ` + L.filter((x) => x < 360 - 1e-9).sort((p, q) => p - q).map(deg).join(', ') + '$';
          return { a: say(found), b: say(F),
            fig: { x: [0, 360], y: [-1.3, 1.3], fns: [{ f: (t) => Math.sin(v.k * t * D) }, { f: () => v.c, c: 1, d: true }], pts: found.map((t) => ({ x: t, y: v.c })) } };
        } }
    ],
    'ma-vectors': [
      { v: { a: [-6, 6, 1, 3], b: [-6, 6, 1, 4] },
        sim: R`Turn the arrow $a\mathbf i + b\mathbf j$ about the origin until it lies flat along the positive $x$-axis, using a rotation, which never changes lengths. Then read its length off the axis and the angle turned. The formula says $\sqrt{a^2 + b^2}$, at angle $\theta$ with $\tan\theta = \frac ba$.`,
        a: 'Length read off the axis', b: R`$\sqrt{a^2 + b^2}$`,
        run: (v, S) => {
          const rot = (p) => [v.a * Math.cos(p) + v.b * Math.sin(p), -v.a * Math.sin(p) + v.b * Math.cos(p)];
          let phi = 0;
          if (v.a || v.b) { const zs = roots(S, (p) => rot(p)[1], -Math.PI, Math.PI, 720).concat([-Math.PI, 0].filter((p) => Math.abs(rot(p)[1]) < 1e-12)); phi = zs.find((p) => rot(p)[0] > 0); }
          const L = rot(phi)[0], meas = ((phi / D) % 360 + 360) % 360;
          let th = v.a === 0 ? (v.b > 0 ? 90 : 270) : Math.atan(v.b / v.a) / D; if (v.a < 0) th += 180; else if (v.b < 0 && v.a > 0) th += 360;
          const angOk = !(v.a || v.b) || Math.abs(((meas - th + 540) % 360) - 180) < 1e-6;
          return { a: L, b: Math.hypot(v.a, v.b), ok: Math.abs(L - Math.hypot(v.a, v.b)) < 1e-9 && angOk,
            note: v.a || v.b ? R`The arrow turned through ${meas.toFixed(3)}°; from $\tan\theta = \frac ba$ and a sketch of the quadrant, $\theta$ = ${(th % 360).toFixed(3)}°.` : 'The zero vector has no direction.',
            fig: { eq: true, x: [-9, 9], y: [-7, 7], arrows: [{ x1: 0, y1: 0, x2: v.a, y2: v.b, c: 0 }, { x1: 0, y1: 0, x2: L, y2: 0, c: 1, d: true }], circles: [{ x: 0, y: 0, r: L, c: 5 }] } };
        } },
      { v: { l: [-4, 4, 0.5, 2], m: [-4, 4, 0.5, 1], t: [20, 160, 5, 60] },
        lab: { l: R`\lambda`, m: R`\mu`, t: R`\text{angle}` },
        sim: R`Make $\mathbf v = \lambda\mathbf a + \mu\mathbf b$ for two vectors that are not parallel. Then try every pair $\lambda', \mu'$ on a grid from $-5$ to $5$ and list those that give $\mathbf v$ too. Comparing coefficients says only $\lambda' = \lambda$, $\mu' = \mu$ can.`,
        a: 'Pairs that work, from a search', b: R`$\lambda' = \lambda,\ \mu' = \mu$`,
        run: (v) => {
          const A = [1.5, 0], B = [1.2 * Math.cos(v.t * D), 1.2 * Math.sin(v.t * D)], V = [v.l * A[0] + v.m * B[0], v.l * A[1] + v.m * B[1]], hits = [];
          for (let i = 0; i <= 200; i++) for (let j = 0; j <= 200; j++) { const L = -5 + i * 0.05, M = -5 + j * 0.05; if (Math.abs(L * A[0] + M * B[0] - V[0]) + Math.abs(L * A[1] + M * B[1] - V[1]) < 1e-6) hits.push(R`\lambda' = ${fx(L)},\ \mu' = ${fx(M)}`); }
          const P = [v.l * A[0], v.l * A[1]];
          return { a: hits.length ? '$' + hits.join(R`;\ `) + '$' : 'none', b: R`$\lambda' = ${fx(v.l)},\ \mu' = ${fx(v.m)}$`,
            fig: { eq: true, x: [-Math.max(3, Math.hypot(...V), Math.abs(v.l) * 1.5) - 0.5, Math.max(3, Math.hypot(...V), Math.abs(v.l) * 1.5) + 0.5], y: [-Math.max(3, Math.hypot(...V)) - 0.5, Math.max(3, Math.hypot(...V)) + 0.5], arrows: [{ x1: 0, y1: 0, x2: A[0], y2: A[1], c: 0, w: 3 }, { x1: 0, y1: 0, x2: B[0], y2: B[1], c: 2, w: 3 }, { x1: 0, y1: 0, x2: P[0], y2: P[1], c: 0, d: true }, { x1: P[0], y1: P[1], x2: V[0], y2: V[1], c: 2, d: true }, { x1: 0, y1: 0, x2: V[0], y2: V[1], c: 1 }],
              text: [{ x: A[0] / 2, y: -0.5, s: 'a', c: 0 }, { x: B[0] / 2 - 0.4, y: B[1] / 2, s: 'b', c: 2 }] } };
        } }
    ],
    'ma-diff1': [
      { v: { x: [-2, 2, 0.1, 1], h: [0.05, 1, 0.05, 0.5] },
        sim: R`For $f(x) = x^3$ work out the chord's gradient $\frac{f(x + h) - f(x)}{h}$, shrinking $h$ to a millionth. The limit, from the algebra, is $3x^2$. The slider $h$ shows the chord at a size you can see.`,
        a: R`Chord gradient with $h = 10^{-6}$`, b: R`The limit $3x^2$`,
        run: (v) => {
          const f = (x) => x * x * x, q = (h) => (f(v.x + h) - f(v.x)) / h;
          return { a: q(1e-6), b: 3 * v.x * v.x,
            note: R`With $h$ = ${v.h} the chord's gradient is ${q(v.h).toFixed(4)}, too big by $3xh + h^2$ = ${(3 * v.x * v.h + v.h * v.h).toFixed(4)}.`,
            fig: { x: [-2.6, 3.2], y: [-10, 15], fns: [{ f }, { f: (x) => f(v.x) + 3 * v.x * v.x * (x - v.x), c: 5, d: true }], segs: [{ x1: v.x - 1, y1: f(v.x) - q(v.h), x2: v.x + v.h + 1, y2: f(v.x + v.h) + q(v.h), c: 1 }], pts: [{ x: v.x, y: f(v.x) }, { x: v.x + v.h, y: f(v.x + v.h), c: 2 }] } };
        }, tol: 1e-5 },
      { v: { n: [-3, 4, 0.5, 2], x: [0.2, 3, 0.1, 1.5] },
        sim: R`Measure the gradient of $y = x^n$ from a tiny chord. The rule says $nx^{n - 1}$, whether $n$ is whole, negative or a fraction.`,
        a: 'Gradient measured from a tiny chord', b: R`$nx^{n-1}$`,
        run: (v, S) => {
          const f = (x) => Math.pow(x, v.n), m = S.slope(f, v.x, 1e-6), y0 = f(v.x);
          return { a: m, b: v.n * Math.pow(v.x, v.n - 1),
            fig: { x: [0.05, 3.5], y: [-1, Math.min(30, Math.max(4, y0 * 2))], fns: [{ f, a: 0.05 }, { f: (x) => y0 + m * (x - v.x), c: 1, d: true }], pts: [{ x: v.x, y: y0 }] } };
        }, tol: 1e-5 }
    ],
    'ma-int1': [
      { v: { n: [-3, 3, 0.5, 2], X: [1.5, 4, 0.1, 2] },
        sim: R`Add up 2000 thin strips under $y = x^n$ from $1$ to $X$. The formula's antiderivative gives $\frac{X^{n + 1}}{n + 1} - \frac{1}{n + 1}$ (the $+c$ cancels). At $n = -1$ it would divide by 0.`,
        a: 'Area of 2000 strips', b: R`$\left[\frac{x^{n+1}}{n+1}\right]_1^X$`,
        run: (v, S) => {
          const f = (x) => Math.pow(x, v.n), F = (x) => Math.pow(x, v.n + 1) / (v.n + 1), m1 = v.n === -1;
          return { a: S.area(f, 1, v.X), b: m1 ? Math.log(v.X) : F(v.X) - F(1),
            note: m1 ? R`$n = -1$ is the exception: the formula would divide by 0. The area is $\ln X$ instead, shown on the right.` : '',
            fig: { x: [0, v.X + 0.5], y: [0, Math.max(2, f(v.X), f(1)) * 1.1], fns: [{ f, a: 0.15 }], shade: [{ f, a: 1, b: v.X, n: 20 }] } };
        }, tol: 1e-7 },
      { v: { a: [-2, 1, 0.1, -1.5], b: [1.5, 3.5, 0.1, 3] },
        sim: R`Add up thin strips of $y = x^2 - x - 2$ from $a$ to $b$, counting strips below the axis as negative. The formula takes $F(x) = \frac{x^3}{3} - \frac{x^2}{2} - 2x$ and works out $F(b) - F(a)$.`,
        a: 'Signed area of 4000 strips', b: '$F(b) - F(a)$',
        run: (v, S) => {
          const f = (x) => x * x - x - 2, F = (x) => x ** 3 / 3 - x * x / 2 - 2 * x;
          return { a: S.strips(f, v.a, v.b, 4000), b: F(v.b) - F(v.a),
            note: R`For the total area, split at the roots $x = -1$ and $x = 2$ and add the sizes.`,
            fig: { x: [-2.5, 4], fns: [{ f }], shade: [{ f, a: v.a, b: v.b, n: 30 }] } };
        }, tol: 1e-6 }
    ],
    'ma-explog': [
      { v: { k: [-2, 2, 0.1, 0.5], x: [-2, 2, 0.1, 1] },
        sim: R`Measure the gradient of $y = e^{kx}$ from a tiny chord. The rule says it is $ke^{kx}$: the gradient is always $k$ times the height.`,
        a: 'Gradient measured from a tiny chord', b: R`$ke^{kx}$`,
        run: (v, S) => {
          const f = (x) => Math.exp(v.k * x), m = S.slope(f, v.x), y0 = f(v.x);
          return { a: m, b: v.k * y0,
            fig: { x: [-2.5, 2.5], y: [-0.5, Math.min(60, Math.max(3, f(-2.5), f(2.5)))], fns: [{ f }, { f: (x) => y0 + m * (x - v.x), c: 1, d: true }], pts: [{ x: v.x, y: y0 }] } };
        }, tol: 1e-6 },
      { v: { a: [1.2, 5, 0.1, 3], b: [0.2, 50, 0.1, 20] },
        sim: R`Search for the power $x$ with $a^x = b$ by halving an interval, again and again. Taking logs gives it at once: $x = \frac{\ln b}{\ln a}$.`,
        a: 'Power found by halving', b: R`$\frac{\ln b}{\ln a}$`,
        run: (v, S) => {
          const x = S.root((t) => Math.pow(v.a, t) - v.b, -30, 30), f = (t) => Math.pow(v.a, t);
          return { a: x, b: Math.log(v.b) / Math.log(v.a),
            fig: { x: [Math.min(-1, x - 2), Math.max(3, x + 2)], y: [-2, Math.max(4, v.b * 1.3)], fns: [{ f }, { f: () => v.b, c: 1, d: true }], pts: [{ x, y: v.b }] } };
        }, tol: 1e-9 },
      { v: { a: [0.5, 5, 0.5, 2], b: [0.5, 3, 0.1, 1.5] },
        lab: { a: 'a', b: 'b' },
        sim: R`Make six data points from $y = ab^x$, plot $\log y$ against $x$ and fit the best straight line by least squares. The formula says the gradient is $\log b$ and the intercept $\log a$.`,
        a: 'Gradient of the fitted line', b: R`$\log b$`,
        run: (v) => {
          const xs = [0, 1, 2, 3, 4, 5], ys = xs.map((x) => Math.log10(v.a * Math.pow(v.b, x))), mx = 2.5, my = ys.reduce((s, y) => s + y, 0) / 6;
          const m = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0), c = my - m * mx;
          return { a: m, b: Math.log10(v.b), ok: Math.abs(m - Math.log10(v.b)) < 1e-9 && Math.abs(c - Math.log10(v.a)) < 1e-9,
            note: R`The fitted intercept is ${c.toFixed(4)}; $\log a$ = ${Math.log10(v.a).toFixed(4)}. Every point lies on the line, so the data really are exponential.`,
            fig: { x: [-0.5, 5.5], fns: [{ f: (x) => c + m * x, c: 1, d: true }], pts: xs.map((x, i) => ({ x, y: ys[i] })) } };
        } }
    ]
  });
})();
