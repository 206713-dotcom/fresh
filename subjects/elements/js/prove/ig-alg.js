/* Elements — Prove it simulations: IGCSE 0580 · Algebra and graphs. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  /* the lowest point of f between a and b (golden-section search) */
  const gold = (f, a, b) => { const g = (Math.sqrt(5) - 1) / 2; let c = b - g * (b - a), d = a + g * (b - a), fc = f(c), fd = f(d); for (let i = 0; i < 90; i++) { if (fc < fd) { b = d; d = c; fd = fc; c = b - g * (b - a); fc = f(c); } else { a = c; c = d; fc = fd; d = a + g * (b - a); fd = f(d); } } return (a + b) / 2; };
  /* every x in [lo, hi] where f(x) = 0, found by scanning n steps: where the sign changes, and where |f| touches 0 */
  const zeros = (S, f, lo, hi, n) => {
    const h = (hi - lo) / n, X = [], Y = [], out = [];
    for (let i = 0; i <= n; i++) { X.push(lo + i * h); Y.push(f(lo + i * h)); }
    for (let i = 0; i < n; i++) { if (Y[i] === 0) out.push(X[i]); else if (Y[i] * Y[i + 1] < 0) out.push(S.root(f, X[i], X[i + 1])); }
    for (let i = 1; i < n; i++) if (Math.abs(Y[i]) <= Math.abs(Y[i - 1]) && Math.abs(Y[i]) <= Math.abs(Y[i + 1])) { const x = gold((t) => Math.abs(f(t)), X[i - 1], X[i + 1]); if (Math.abs(f(x)) < 1e-9) out.push(x); }
    out.sort((p, q) => p - q);
    return out.filter((x, i) => !i || x - out[i - 1] > 1e-5);
  };
  const num = (x) => (Math.abs(x) < 5e-5 ? 0 : x).toFixed(3).replace('-', '−');
  const list = (xs) => (xs.length ? xs.map(num).join(', ') : 'none');
  /* the straight line of best fit through points [[X, Y], …] (least squares): [gradient, intercept] */
  const fit = (P) => {
    const n = P.length, mx = P.reduce((s, p) => s + p[0], 0) / n, my = P.reduce((s, p) => s + p[1], 0) / n;
    let sxy = 0, sxx = 0; P.forEach((p) => { sxy += (p[0] - mx) * (p[1] - my); sxx += (p[0] - mx) ** 2; });
    const m = sxy / sxx; return [m, my - m * mx];
  };
  const S0 = Array.from({ length: 13 }, (_, i) => i);
  const sq = (x, y, s) => [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];
  EL.prove.add({
    'ig-manip': [
      { v: { a: [2, 12, 1, 7], b: [1, 11, 1, 3] },
        sim: R`Draw an $a$ by $a$ square of unit tiles, take away a $b$ by $b$ square from its corner, and count the tiles left one by one. The formula says there are $(a - b)(a + b)$ of them.`,
        a: 'Tiles counted', b: R`$(a - b)(a + b)$`,
        run: (v) => {
          let n = 0; const big = Math.max(v.a, v.b), small = Math.min(v.a, v.b);
          for (let i = 0; i < big; i++) for (let j = 0; j < big; j++) if (!(i < small && j < small)) n++;
          return { a: v.a >= v.b ? n : -n, b: (v.a - v.b) * (v.a + v.b),
            note: v.a >= v.b ? R`The L-shape cuts into two rectangles that fit together as one $(a - b)$ by $(a + b)$ rectangle.` : R`Here $b > a$, so $a^2 - b^2$ is negative: the count is of the tiles in the $b$-square outside the $a$-square.`,
            fig: { x: [-0.5, 12.5], y: [-0.5, 12.5], eq: true, axes: false, polys: [{ p: sq(0, 0, v.a), fill: true }, { p: sq(0, 0, Math.min(v.a, v.b)), c: 5, fill: true }, { p: sq(0, 0, Math.max(v.a, v.b)), c: 4 }], segs: S0.slice(1, Math.max(v.a, v.b)).flatMap((k) => [{ x1: k, y1: 0, x2: k, y2: Math.max(v.a, v.b), c: 5, w: 0.5 }, { x1: 0, y1: k, x2: Math.max(v.a, v.b), y2: k, c: 5, w: 0.5 }]) } };
        } },
      { v: { b: [-10, 10, 1, 6], c: [-10, 10, 1, 4] },
        sim: R`Search along $y = x^2 + bx + c$ for its lowest point. Completing the square, $\left(x + \frac b2\right)^2 - \left(\frac b2\right)^2 + c$, says the turning point is at $x = -\frac b2$, with $y = c - \left(\frac b2\right)^2$.`,
        a: 'Lowest value found by searching', b: R`$c - \left(\frac b2\right)^2$`,
        run: (v) => {
          const f = (x) => x * x + v.b * x + v.c, xm = gold(f, -20, 20), q = v.c - (v.b / 2) ** 2;
          return { a: f(xm), b: q, ok: Math.abs(f(xm) - q) < 1e-9 * Math.max(1, Math.abs(q)) && Math.abs(xm + v.b / 2) < 1e-6,
            note: R`The search stops at $x = ${xm.toFixed(4)}$; $-\frac b2 = ${-v.b / 2}$.`,
            fig: { x: [-v.b / 2 - 5, -v.b / 2 + 5], y: [q - 2, q + 20], fns: [{ f }], pts: [{ x: xm, y: f(xm), c: 2, l: 'turning point' }] } };
        } }
    ],
    'ig-algfrac': [
      { v: { a: [1, 9, 1, 2], b: [2, 9, 1, 3], c: [1, 9, 1, 1], d: [2, 9, 1, 4] },
        sim: R`Cut a strip into $bd$ equal pieces. Count the pieces that make up $\frac ab$, then the pieces that make up $\frac cd$, and add the counts. The formula says the total is $ad + cb$ pieces out of $bd$.`,
        a: R`Pieces counted (out of $bd$)`, b: R`$ad + cb$`,
        run: (v) => {
          const N = v.b * v.d; let n1 = 0, n2 = 0;
          for (let k = 0; (k + 0.5) / N < v.a / v.b; k++) n1++;
          for (let k = 0; (k + 0.5) / N < v.c / v.d; k++) n2++;
          const W = Math.max(v.a / v.b, v.c / v.d, 1), segs = [];
          for (let k = 0; k <= Math.ceil(W * N) && N * W <= 300; k++) segs.push({ x1: k / N, y1: 0, x2: k / N, y2: 0.8, c: 5, w: 0.5 }, { x1: k / N, y1: 1.2, x2: k / N, y2: 2, c: 5, w: 0.5 });
          return { a: n1 + n2, b: v.a * v.d + v.c * v.b,
            note: R`$\frac{${v.a}}{${v.b}}$ is $${n1}$ pieces and $\frac{${v.c}}{${v.d}}$ is $${n2}$ pieces, each $\frac{1}{${N}}$, so the sum is $\frac{${n1 + n2}}{${N}}$.`,
            fig: { x: [-0.1, W + 0.1], y: [-0.5, 2.5], axes: false, polys: [{ p: [[0, 1.2], [v.a / v.b, 1.2], [v.a / v.b, 2], [0, 2]], fill: true }, { p: [[0, 0], [v.c / v.d, 0], [v.c / v.d, 0.8], [0, 0.8]], c: 1, fill: true }, { p: [[0, 0], [1, 0], [1, 2], [0, 2]], c: 4, w: 1 }], segs } };
        } },
      { v: { k: [1, 5, 1, 2], m: [1, 4, 1, 3], n: [1, 5, 1, 4] },
        sim: R`Write $kx^m$ out $n$ times and multiply the copies together one at a time, keeping track of every power of $x$. The rule says the answer is $k^n x^{mn}$: the number is raised to the power too.`,
        a: 'Multiplied out', b: R`$k^n x^{mn}$`,
        run: (v) => {
          const mono = new Array(v.m + 1).fill(0); mono[v.m] = v.k;
          let p = [1];
          for (let i = 0; i < v.n; i++) { const q = new Array(p.length + v.m).fill(0); p.forEach((a, s) => mono.forEach((b, t) => { q[s + t] += a * b; })); p = q; }
          const show = (co, pw) => '$' + co + 'x^{' + pw + '}$', sup = (n) => String(n).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''), top = p.findIndex((c, i) => c && p.slice(i + 1).every((d) => !d));
          return { a: show(p[top], top), b: show(Math.pow(v.k, v.n), v.m * v.n),
            note: R`So $(${v.k}x^{${v.m}})^{${v.n}} = ${Math.pow(v.k, v.n)}x^{${v.m * v.n}}$. Forgetting to raise the number would give $${v.k}x^{${v.m * v.n}}$.`,
            fig: { x: [0, 10], y: [0, 4], axes: false, text: [{ x: 0.3, y: 3, s: Array(v.n).fill('(' + v.k + 'x' + sup(v.m) + ')').join(' × '), c: 0, al: 'left' }, { x: 0.3, y: 2, s: '= ' + Array(v.n).fill(v.k).join(' × ') + '  ×  x^(' + Array(v.n).fill(v.m).join(' + ') + ')', c: 4, al: 'left' }, { x: 0.3, y: 1, s: '= ' + p[top] + 'x' + sup(top), c: 1, al: 'left' }] } };
        } }
    ],
    'ig-linear': [
      { v: { a: [1, 6, 1, 5], b: [-10, 10, 1, -3], c: [-5, 0, 1, -2], d: [-15, 15, 1, 11] },
        sim: R`Draw $y = ax + b$ and $y = cx + d$ and search for where they cross. The rearranged equation says the crossing is at $x = \frac{d - b}{a - c}$.`,
        a: 'Where the lines cross, by searching', b: R`$\frac{d - b}{a - c}$`,
        run: (v, S) => {
          const f = (x) => v.a * x + v.b - (v.c * x + v.d), x = S.root(f, -50, 50);
          return { a: x, b: (v.d - v.b) / (v.a - v.c),
            fig: { x: [x - 6, x + 6], fns: [{ f: (t) => v.a * t + v.b }, { f: (t) => v.c * t + v.d, c: 1 }], pts: [{ x, y: v.a * x + v.b, c: 2 }] } };
        }, tol: 1e-9 },
      { v: { u: [0, 10, 0.5, 2], v: [11, 30, 0.5, 20], a: [0.5, 5, 0.5, 3] },
        sim: R`A car starts at $u$ m/s and speeds up at $a$ m/s². Step it forward a hundredth of a second at a time, adding up the distance, until it reaches $v$ m/s. The rearranged formula says the distance is $s = \frac{v^2 - u^2}{2a}$.`,
        a: 'Distance added up step by step', b: R`$\frac{v^2 - u^2}{2a}$`,
        run: (v) => {
          let vel = v.u, s = 0, t = 0; const dt = 0.01;
          while (vel + v.a * dt < v.v) { s += (vel + vel + v.a * dt) / 2 * dt; vel += v.a * dt; t += dt; }
          const tl = (v.v - vel) / v.a; s += (vel + v.v) / 2 * tl; t += tl;
          const vt = (x) => v.u + v.a * x;
          return { a: s, b: (v.v * v.v - v.u * v.u) / (2 * v.a),
            note: R`It takes ${t.toFixed(2)} s. The distance is the area under the speed–time graph.`,
            fig: { x: [-1, t + 1], y: [0, 32], fns: [{ f: vt, a: 0, b: t }], shade: [{ f: vt, a: 0, b: t, n: Math.min(40, Math.max(4, Math.round(t))) }] } };
        }, tol: 1e-8 }
    ],
    'ig-quadratic': [
      { v: { a: [1, 5, 1, 1], b: [-10, 10, 1, -3], c: [-10, 10, 1, -4] },
        sim: R`Scan along $y = ax^2 + bx + c$ and mark every $x$ where it meets the $x$-axis. Then use the formula $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$: the same roots, or none when $b^2 - 4ac < 0$.`,
        a: 'Roots found by scanning', b: 'The quadratic formula',
        run: (v, S) => {
          const f = (x) => v.a * x * x + v.b * x + v.c, D = v.b * v.b - 4 * v.a * v.c;
          const sol = D < 0 ? [] : D === 0 ? [-v.b / (2 * v.a)] : [(-v.b - Math.sqrt(D)) / (2 * v.a), (-v.b + Math.sqrt(D)) / (2 * v.a)];
          const found = zeros(S, f, -15, 15, 3000);
          return { a: list(found), b: list(sol),
            note: R`$b^2 - 4ac = ${D}$: ${D > 0 ? 'two roots' : D === 0 ? 'one repeated root, where the curve touches the axis' : 'no real roots, the curve never reaches the axis'}.`,
            fig: { x: [-v.b / (2 * v.a) - 6, -v.b / (2 * v.a) + 6], y: [-20, 20], fns: [{ f }], pts: found.map((x) => ({ x, y: 0, c: 2 })) } };
        } },
      { v: { p: [-5, 5, 0.5, 1], q: [-5, 5, 0.5, 3] },
        sim: R`Scan for every $x$ that makes $(x - p)(x - q) = 0$. Two numbers multiply to $0$ only when one of them is $0$, so the answers should be exactly $x = p$ and $x = q$.`,
        a: 'Solutions found by scanning', b: R`$x = p$ or $x = q$`,
        run: (v, S) => {
          const f = (x) => (x - v.p) * (x - v.q), found = zeros(S, f, -10, 10, 2000), want = [...new Set([v.p, v.q])].sort((x, y) => x - y);
          return { a: list(found), b: list(want),
            note: R`Try the trap: $(x - p)(x - q) = 6$ is not solved by $x - p = 6$. Its roots are ${list(zeros(S, (x) => f(x) - 6, -15, 15, 3000))}.`,
            fig: { x: [-7, 7], y: [-10, 15], fns: [{ f }, { f: () => 6, c: 5, d: true }], pts: found.map((x) => ({ x, y: 0, c: 2 })) } };
        } }
    ],
    'ig-ineq': [
      { v: { a: [-5, 5, 0.5, -1], g: [0.5, 5, 0.5, 2], k: [-5, -0.5, 0.5, -2] },
        lab: { g: R`b - a` },
        sim: R`Take $a < b$ and a negative $k$, and multiply both by $k$. Then do the same for 2000 random pairs with $a < b$ and count how often $ka > kb$. The rule says the sign always turns round.`,
        a: R`Fraction of pairs with $ka > kb$`, b: 'Always (1)',
        run: (v, S) => {
          const frac = S.mc(2000, () => { const p = -10 + 20 * S.rand(), q = p + 0.001 + 10 * S.rand(); return v.k * p > v.k * q; });
          const b = v.a + v.g, ka = v.k * v.a, kb = v.k * b;
          return { a: frac, b: 1,
            note: R`Here $a = ${v.a} < b = ${b}$ and $k = ${v.k}$, so $ka = ${ka} > kb = ${kb}$.`,
            fig: { x: [-30, 30], y: [-2, 2], axes: false, segs: [{ x1: -30, y1: 1, x2: 30, y2: 1, c: 5 }, { x1: -30, y1: -1, x2: 30, y2: -1, c: 5 }], arrows: [{ x1: v.a, y1: 0.85, x2: ka, y2: -0.85, c: 0, w: 1 }, { x1: b, y1: 0.85, x2: kb, y2: -0.85, c: 1, w: 1 }],
              pts: [{ x: v.a, y: 1, c: 0, l: 'a' }, { x: b, y: 1, c: 1, l: 'b' }, { x: ka, y: -1, c: 0, l: 'ka' }, { x: kb, y: -1, c: 1, l: 'kb' }] } };
        }, mc: true },
      { v: { m: [-3, 3, 0.5, 1], c: [-4, 4, 0.5, 1] },
        sim: R`Scatter 4000 random points over the square from $-5$ to $5$ and keep those with $y \ge mx + c$. The fraction kept should match the area of the shaded part above the line, as a fraction of the square.`,
        a: 'Fraction of points that fit', b: 'Area above the line ÷ square',
        run: (v, S) => {
          const dots = []; let n = 0;
          for (let i = 0; i < 4000; i++) { const x = -5 + 10 * S.rand(), y = -5 + 10 * S.rand(), ok = y >= v.m * x + v.c; if (ok) n++; if (i < 1500) dots.push([x, y, ok ? 3 : 5]); }
          const above = S.area((x) => Math.min(10, Math.max(0, 5 - (v.m * x + v.c))), -5, 5, 4000) / 100;
          return { a: n / 4000, b: above,
            note: R`Test $(0, 0)$: $0 \ge ${v.c}$ is ${0 >= v.c ? 'true, so the origin is in the region' : 'false, so the origin is not in the region'}.`,
            fig: { x: [-5, 5], y: [-5, 5], eq: true, dots, fns: [{ f: (x) => v.m * x + v.c, c: 1 }], pts: [{ x: 0, y: 0, c: 0 < v.m * 0 + v.c ? 2 : 3, r: 3.5 }] } };
        }, tol: 0.035, mc: true }
    ],
    'ig-seq': [
      { v: { u1: [-10, 10, 1, 5], d: [-5, 5, 1, 3], n: [1, 30, 1, 10] },
        lab: { u1: 'u_1' },
        sim: R`Start at $u_1$ and keep adding $d$ until you reach the $n$th term. The formula jumps straight there: $u_n = dn + (u_1 - d)$.`,
        a: R`$u_n$ by adding $d$ again and again`, b: R`$dn + (u_1 - d)$`,
        run: (v) => {
          let t = v.u1; const pts = [{ x: 1, y: t, c: v.n === 1 ? 2 : 0, r: 3.5 }];
          for (let i = 2; i <= v.n; i++) { t += v.d; pts.push({ x: i, y: t, c: i === v.n ? 2 : 0, r: 3.5 }); }
          return { a: t, b: v.d * v.n + (v.u1 - v.d), fig: { x: [0, 31], fns: [{ f: (x) => v.d * x + v.u1 - v.d, c: 5, d: true }], pts } };
        } },
      { v: { a: [-3, 3, 0.5, 2], b: [-5, 5, 1, -1], c: [-5, 5, 1, 3] },
        sim: R`Write out the first six terms of $an^2 + bn + c$, as you would see them in a question. Work out the differences, then the differences of those, and halve the second difference. The rule says that gives $a$.`,
        a: 'Half the second difference', b: R`$a$`,
        run: (v) => {
          const u = [1, 2, 3, 4, 5, 6].map((n) => v.a * n * n + v.b * n + v.c), d1 = u.slice(1).map((x, i) => x - u[i]), d2 = d1.slice(1).map((x, i) => x - d1[i]);
          const A = d2[0] / 2, rest = u.map((x, i) => x - A * (i + 1) * (i + 1)), B = rest[1] - rest[0], C = rest[0] - B;
          return { a: A, b: v.a, ok: d2.every((x) => Math.abs(x - d2[0]) < 1e-9) && Math.abs(A - v.a) < 1e-9 && Math.abs(B - v.b) < 1e-9 && Math.abs(C - v.c) < 1e-9,
            note: R`Terms ${u.join(', ')}; differences ${d1.join(', ')}; second differences ${d2.join(', ')}. Taking away $${A}n^2$ leaves a linear sequence that gives $b = ${B}$, $c = ${C}$.`,
            fig: { x: [0, 7], fns: [{ f: (n) => v.a * n * n + v.b * n + v.c, c: 5, d: true }], pts: u.map((y, i) => ({ x: i + 1, y })) } };
        } },
      { v: { u1: [-5, 5, 0.5, 3], r: [-2, 2, 0.5, 2], n: [1, 12, 1, 6] },
        lab: { u1: 'u_1' },
        sim: R`Start at $u_1$ and keep multiplying by $r$ until you reach the $n$th term. The formula jumps straight there: $u_n = u_1 r^{n - 1}$.`,
        a: R`$u_n$ by multiplying again and again`, b: R`$u_1 r^{n-1}$`,
        run: (v) => {
          let t = v.u1; const pts = [{ x: 1, y: t, r: 3.5 }];
          for (let i = 2; i <= v.n; i++) { t *= v.r; pts.push({ x: i, y: t, r: 3.5, c: i === v.n ? 2 : 1 }); }
          return { a: t, b: v.u1 * Math.pow(v.r, v.n - 1), fig: { x: [0, v.n + 1], pts } };
        } }
    ],
    'ig-prop': [
      { v: { k: [0.5, 5, 0.5, 2], n: [0.5, 3, 0.5, 2] },
        sim: R`Take six readings of a quantity with $y = kx^n$, at $x = 1, 2, \ldots, 6$. Plot $y$ against $x^n$ (not against $x$) and fit the best straight line: it goes through the origin and its gradient is $k$.`,
        a: 'Gradient of the line of best fit', b: R`$k$`,
        run: (v) => {
          const P = [1, 2, 3, 4, 5, 6].map((x) => [Math.pow(x, v.n), v.k * Math.pow(x, v.n)]), [m, c] = fit(P);
          return { a: m, b: v.k, ok: Math.abs(m - v.k) < 1e-9 * Math.max(1, v.k) && Math.abs(c) < 1e-7,
            note: R`The line crosses the $y$-axis at ${num(c)}: through the origin. Doubling $x$ multiplies $y$ by $2^{${v.n}} = ${+Math.pow(2, v.n).toFixed(4)}$.`,
            fig: { x: [0, Math.pow(6, v.n) * 1.05], fns: [{ f: (X) => m * X + c, c: 1 }], pts: P.map((p) => ({ x: p[0], y: p[1] })) } };
        } },
      { v: { k: [1, 50, 1, 12], n: [0.5, 3, 0.5, 1] },
        sim: R`Take six readings of a quantity with $y = \frac{k}{x^n}$, at $x = 1, 2, \ldots, 6$. Work out $x^n \times y$ for each reading, and fit the best straight line to $y$ against $\frac{1}{x^n}$: its gradient is $k$.`,
        a: 'Gradient of the line of best fit', b: R`$k$`,
        run: (v) => {
          const xs = [1, 2, 3, 4, 5, 6], P = xs.map((x) => [1 / Math.pow(x, v.n), v.k / Math.pow(x, v.n)]), [m, c] = fit(P), prod = xs.map((x) => Math.pow(x, v.n) * v.k / Math.pow(x, v.n));
          return { a: m, b: v.k, ok: Math.abs(m - v.k) < 1e-9 * v.k && Math.abs(c) < 1e-7 * v.k && prod.every((p) => Math.abs(p - v.k) < 1e-9 * v.k),
            note: R`$x^n y$ is ${+prod[0].toFixed(4)} for every reading. Doubling $x$ divides $y$ by $2^{${v.n}} = ${+Math.pow(2, v.n).toFixed(4)}$.`,
            fig: { x: [0.5, 6.5], fns: [{ f: (x) => v.k / Math.pow(x, v.n), a: 0.6 }], pts: xs.map((x) => ({ x, y: v.k / Math.pow(x, v.n) })) } };
        } }
    ],
    'ig-practical': [
      { v: { s: [0.5, 20, 0.5, 12], t1: [0, 4, 0.5, 1], t2: [5, 10, 0.5, 8] },
        lab: { s: R`\text{speed}`, t1: 't_1', t2: 't_2' },
        sim: R`A cyclist rides at a steady speed. Step the ride forward a hundredth of a second at a time to draw the distance–time graph, then read two points off it and work out change in $y$ over change in $x$. It comes out as the speed.`,
        a: 'Gradient read off the graph', b: 'The speed',
        run: (v) => {
          const D = [0]; for (let i = 1; i <= 1000; i++) D.push(D[i - 1] + v.s * 0.01);
          const at = (t) => D[Math.round(t * 100)], g = (at(v.t2) - at(v.t1)) / (v.t2 - v.t1);
          return { a: g, b: v.s,
            note: R`Change in distance ${(at(v.t2) - at(v.t1)).toFixed(2)} m over ${v.t2 - v.t1} s.`,
            fig: { x: [-0.5, 10.5], y: [0, 210], fns: [{ f: (t) => v.s * t, a: 0, b: 10 }], segs: [{ x1: v.t1, y1: at(v.t1), x2: v.t2, y2: at(v.t1), c: 1, d: true }, { x1: v.t2, y1: at(v.t1), x2: v.t2, y2: at(v.t2), c: 2, d: true }], pts: [{ x: v.t1, y: at(v.t1) }, { x: v.t2, y: at(v.t2) }] } };
        }, tol: 1e-9 },
      { v: { a: [0, 20, 1, 4], b: [0, 30, 1, 16], h: [1, 20, 1, 10] },
        sim: R`A car's speed changes steadily from $a$ to $b$ m/s over $h$ seconds. Step it forward in 1000 short moments, each adding speed $\times$ time, and total the distance. The trapezium under the speed–time graph has area $\frac12(a + b)h$.`,
        a: 'Distance added up step by step', b: R`$\frac12(a + b)h$`,
        run: (v, S) => {
          const sp = (t) => v.a + (v.b - v.a) * t / v.h;
          return { a: S.strips(sp, 0, v.h, 1000), b: 0.5 * (v.a + v.b) * v.h,
            fig: { x: [-0.5, 21], y: [0, 32], fns: [{ f: sp, a: 0, b: v.h }], shade: [{ f: sp, a: 0, b: v.h, n: 20 }] } };
        }, tol: 1e-9 }
    ],
    'ig-graphs': [
      { v: { m: [-4, 4, 0.5, 1], c: [-6, 6, 1, 1] },
        sim: R`Draw the curve $y = x^2 - 2x - 3$ and the line $y = mx + c$, and scan along them for where they cross. Those $x$-values solve $x^2 - 2x - 3 = mx + c$, which the quadratic formula also solves.`,
        a: R`$x$ where the graphs cross`, b: 'Roots of the equation',
        run: (v, S) => {
          const f = (x) => x * x - 2 * x - 3, g = (x) => v.m * x + v.c, found = zeros(S, (x) => f(x) - g(x), -15, 15, 3000);
          const B = -(2 + v.m), C = -3 - v.c, D = B * B - 4 * C, sol = D < 0 ? [] : D === 0 ? [-B / 2] : [(-B - Math.sqrt(D)) / 2, (-B + Math.sqrt(D)) / 2];
          return { a: list(found), b: list(sol),
            fig: { x: [-5, 7], y: [-8, 15], fns: [{ f }, { f: g, c: 1 }], pts: found.map((x) => ({ x, y: f(x), c: 2 })) } };
        } },
      { v: { a: [0.5, 3, 0.5, 1], b: [-6, 6, 1, -2], c: [-6, 6, 1, -3] },
        sim: R`Search along $y = ax^2 + bx + c$ for its turning point, and scan for where it crosses the axes. The equation says: it crosses the $y$-axis at $c$, and the turning point lies on the line of symmetry $x = -\frac{b}{2a}$, halfway between the roots.`,
        a: 'Turning point found by searching', b: R`$x = -\frac{b}{2a}$`,
        run: (v, S) => {
          const f = (x) => v.a * x * x + v.b * x + v.c, xm = gold(f, -20, 20), ax = -v.b / (2 * v.a), roots = zeros(S, f, -20, 20, 4000);
          return { a: xm, b: ax, ok: Math.abs(xm - ax) < 1e-6 && (roots.length < 2 || Math.abs((roots[0] + roots[1]) / 2 - ax) < 1e-6) && f(0) === v.c,
            note: R`Roots found: ${list(roots)}${roots.length === 2 ? ', with midpoint ' + num((roots[0] + roots[1]) / 2) : ''}. The curve crosses the $y$-axis at $${f(0)}$.`,
            fig: { x: [ax - 6, ax + 6], y: [Math.min(-3, f(xm) - 2), Math.max(10, f(xm) + 10)], fns: [{ f }], segs: [{ x1: ax, y1: -50, x2: ax, y2: 50, c: 5, d: true }], pts: [{ x: xm, y: f(xm), c: 2, l: 'turning point' }, { x: 0, y: v.c, c: 3 }].concat(roots.map((x) => ({ x, y: 0, c: 1, r: 3.5 }))) } };
        } }
    ],
    'ig-diff': [
      { v: { a: [-3, 3, 0.5, 2], n: [-2, 5, 1, 3], x: [0.5, 3, 0.1, 1.5] },
        sim: R`Zoom in on $y = ax^n$ until the curve looks straight and measure its gradient from a tiny chord. The rule says the gradient is $anx^{n - 1}$.`,
        a: 'Gradient measured from a tiny chord', b: R`$anx^{n-1}$`,
        run: (v, S) => {
          const f = (x) => v.a * Math.pow(x, v.n), m = S.slope(f, v.x), y0 = f(v.x);
          return { a: m, b: v.a * v.n * Math.pow(v.x, v.n - 1),
            fig: { x: [0.1, 3.5], y: [-20, 20], fns: [{ f, a: 0.1 }, { f: (x) => y0 + m * (x - v.x), c: 1, d: true }], pts: [{ x: v.x, y: y0 }] } };
        }, tol: 1e-5 },
      { v: { p: [-4, 4, 1, -3], q: [-6, 6, 1, 0] },
        sim: R`Walk along $y = x^3 + px^2 + qx$ and find every point higher (or lower) than the points on both sides of it. Then solve $\frac{dy}{dx} = 3x^2 + 2px + q = 0$ and use the sign of $\frac{d^2y}{dx^2} = 6x + 2p$ to say which is which.`,
        a: 'Turning points found by walking', b: R`$\frac{dy}{dx} = 0$ and $\frac{d^2y}{dx^2}$`,
        run: (v, S) => {
          const f = (x) => x ** 3 + v.p * x * x + v.q * x, h = 0.01, out = [];
          for (let i = 1; i < 1200; i++) {
            const x = -6 + i * h, l = f(x - h), m = f(x), r = f(x + h);
            if (m > l && m > r) { const t = gold((s) => -f(s), x - h, x + h); out.push([t, 'max']); }
            if (m < l && m < r) { const t = gold(f, x - h, x + h); out.push([t, 'min']); }
          }
          const show = (L) => (L.length ? L.map((e) => e[1] + ' at (' + num(e[0]) + ', ' + num(f(e[0])) + ')').join('; ') : 'none');
          const A = 3, B = 2 * v.p, C = v.q, D = B * B - 4 * A * C, F = [];
          if (D > 0) [(-B - Math.sqrt(D)) / (2 * A), (-B + Math.sqrt(D)) / (2 * A)].forEach((x) => { const d2 = 6 * x + 2 * v.p; F.push([x, d2 > 0 ? 'min' : 'max']); });
          return { a: show(out), b: show(F),
            note: D > 0 ? R`$\frac{d^2y}{dx^2}$ is $${(6 * F[0][0] + 2 * v.p).toFixed(3)}$ at the first and $${(6 * F[1][0] + 2 * v.p).toFixed(3)}$ at the second.` : R`$\frac{dy}{dx} = 0$ has ${D === 0 ? 'one repeated root, a point of inflection' : 'no roots'}, so there are no turning points.`,
            fig: { x: [-5, 5], y: [-30, 30], fns: [{ f }], pts: out.map((e) => ({ x: e[0], y: f(e[0]), c: e[1] === 'max' ? 2 : 3, l: e[1] })) } };
        } }
    ],
    'ig-func': [
      { v: { a: [-5, 5, 1, 3], b: [-3, 3, 1, 2], c: [-4, 4, 1, 1], x: [-3, 3, 0.1, 1] },
        sim: R`Take $f(x) = x^2 + a$ and $g(x) = bx + c$. Feed $x$ into $g$, then feed what comes out into $f$. Compare with $fg(x) = (bx + c)^2 + a = b^2x^2 + 2bcx + c^2 + a$, found by replacing every $x$ in $f$ by $g(x)$.`,
        a: R`$x$ through $g$, then $f$`, b: R`$b^2x^2 + 2bcx + c^2 + a$`,
        run: (v) => {
          const f = (x) => x * x + v.a, g = (x) => v.b * x + v.c, fg = (x) => v.b * v.b * x * x + 2 * v.b * v.c * x + v.c * v.c + v.a, gf = (x) => g(f(x));
          return { a: f(g(v.x)), b: fg(v.x),
            note: R`In the other order, $gf(${v.x}) = ${+gf(v.x).toFixed(4)}$.`,
            fig: { x: [-3.5, 3.5], fns: [{ f: fg }, { f: gf, c: 2, d: true }], pts: [{ x: v.x, y: fg(v.x), l: 'fg' }, { x: v.x, y: gf(v.x), c: 2, l: 'gf' }] } };
        }, tol: 1e-9 },
      { v: { a: [1, 5, 0.5, 2], b: [-6, 6, 1, 3], x: [-5, 5, 0.1, 2] },
        sim: R`Take $f(x) = ax + b$ and its inverse $f^{-1}(x) = \frac{x - b}{a}$, found by swapping $x$ and $y$ and rearranging. Send $x$ through $f$, then through $f^{-1}$: you get back the $x$ you started with.`,
        a: R`$x$ through $f$, then $f^{-1}$`, b: R`$x$`,
        run: (v) => {
          const f = (x) => v.a * x + v.b, inv = (x) => (x - v.b) / v.a;
          return { a: inv(f(v.x)), b: v.x,
            note: R`$f(${v.x}) = ${+f(v.x).toFixed(4)}$, and $f^{-1}$ takes it back. ` + (f(v.x) ? R`But $\frac{1}{f(x)} = ${+(1 / f(v.x)).toFixed(4)}$: that is not the inverse.` : R`And $\frac{1}{f(x)}$ does not even exist here: it is not the inverse.`),
            fig: { x: [-8, 8], y: [-8, 8], eq: true, fns: [{ f }, { f: inv, c: 1 }, { f: (t) => t, c: 5, d: true }], pts: [{ x: v.x, y: f(v.x), l: 'f' }, { x: f(v.x), y: v.x, c: 1, l: 'back' }] } };
        } }
    ]
  });
})();
