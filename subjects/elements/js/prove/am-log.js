/* Elements — Prove it simulations: Additional Mathematics 0606 · Logarithmic and exponential functions. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  /* the power s with a^s = t, found by searching (halving an interval), with no logarithm button */
  const findLog = (S, a, t) => S.root((s) => Math.pow(a, s) - t, -60, 60);
  /* ln x as the area under 1/t from 1 to x, and e^x as the sum of its series: both built from scratch */
  const lnArea = (S, x) => S.area((t) => 1 / t, 1, x, 4000);
  const expSum = (x) => { let s = 1, term = 1; for (let k = 1; k < 60; k++) { term *= x / k; s += term; } return s; };
  EL.prove.add({
    'am-logs': [
      { v: { a: [1.5, 10, 0.5, 2], c: [-3, 4, 0.1, 3] },
        sim: R`Work out $b = a^c$. Then, with no log button, search for the power that takes $a$ to $b$ by halving an interval again and again. It comes back to $c$: $\log_a b = c$ means exactly $a^c = b$.`,
        a: R`Power found by searching`, b: R`$c$`,
        run: (v, S) => {
          const b = Math.pow(v.a, v.c), f = (x) => Math.pow(v.a, x);
          return { a: findLog(S, v.a, b), b: v.c,
            note: R`$b = ${v.a}^{${v.c}} = ${+b.toPrecision(6)}$.`,
            fig: { x: [-3.5, 4.5], y: [-1, Math.min(60, Math.max(4, b * 1.3))], fns: [{ f }], segs: [{ x1: v.c, y1: 0, x2: v.c, y2: b, c: 1, d: true }, { x1: 0, y1: b, x2: v.c, y2: b, c: 1, d: true }], pts: [{ x: v.c, y: b, c: 2, l: '(c, b)' }] } };
        }, tol: 1e-9 },
      { v: { x: [0.5, 10, 0.5, 4], y: [0.5, 10, 0.5, 2], k: [-3, 3, 0.5, 2], a: [2, 10, 1, 10] },
        sim: R`Search for $\log_a(xy)$ and $\log_a(x^k)$ directly, by finding the power of $a$ that gives $xy$ and $x^k$. Compare with $\log_a x + \log_a y$ and $k\log_a x$ from the laws.`,
        a: R`$\log_a(xy)$, found by searching`, b: R`$\log_a x + \log_a y$`,
        run: (v, S) => {
          const L = (t) => Math.log(t) / Math.log(v.a);
          const p1 = findLog(S, v.a, v.x * v.y), q1 = L(v.x) + L(v.y), p2 = findLog(S, v.a, Math.pow(v.x, v.k)), q2 = v.k * L(v.x);
          return { a: p1, b: q1, ok: Math.abs(p1 - q1) < 1e-8 && Math.abs(p2 - q2) < 1e-8,
            note: R`Power law: $\log_a(x^k)$ searched is ${p2.toFixed(4)}; $k\log_a x$ is ${q2.toFixed(4)}. But $\log_a(x + y) = ${findLog(S, v.a, v.x + v.y).toFixed(4)}$, not the sum. In the picture the height at $xy$ is the two heights stacked.`,
            fig: { x: [0, Math.max(12, v.x * v.y + 1)], fns: [{ f: L, a: 0.05 }], pts: [{ x: v.x, y: L(v.x), l: 'x' }, { x: v.y, y: L(v.y), l: 'y' }, { x: v.x * v.y, y: p1, c: 2, l: 'xy' }],
              segs: [{ x1: v.x, y1: 0, x2: v.x, y2: L(v.x), c: 0, w: 3 }, { x1: v.y, y1: 0, x2: v.y, y2: L(v.y), c: 1, w: 3 }, { x1: v.x * v.y, y1: 0, x2: v.x * v.y, y2: L(v.x), c: 0, w: 3 }, { x1: v.x * v.y, y1: L(v.x), x2: v.x * v.y, y2: L(v.x) + L(v.y), c: 1, w: 3 }] } };
        } },
      { v: { a: [1.5, 9, 0.5, 4], b: [0.5, 50, 0.5, 8], c: [2, 10, 1, 2] },
        sim: R`Search for $\log_a b$ directly: the power of $a$ that gives $b$. Then search for $\log_c b$ and $\log_c a$ in a different base $c$ and divide. Change of base says they agree.`,
        a: R`$\log_a b$, found by searching`, b: R`$\log_c b \div \log_c a$`,
        run: (v, S) => {
          const lc = (t) => findLog(S, v.c, t), q = lc(v.a);
          return { a: findLog(S, v.a, v.b), b: lc(v.b) / q,
            note: R`$\log_{${v.c}} ${v.b} = ${lc(v.b).toFixed(4)}$ and $\log_{${v.c}} ${v.a} = ${q.toFixed(4)}$.`,
            fig: { x: [0.05, 52], fns: [{ f: (t) => Math.log(t) / Math.log(v.a), a: 0.05 }, { f: (t) => Math.log(t) / Math.log(v.c) / q, c: 1, d: true, a: 0.05 }], pts: [{ x: v.b, y: Math.log(v.b) / Math.log(v.a), c: 2 }] } };
        }, tol: 1e-9 }
    ],
    'am-expgraph': [
      { v: { x: [0.2, 8, 0.1, 3], t: [-2, 3, 0.1, 1.5] },
        sim: R`Build $\ln$ and $e$ from scratch: $\ln x$ as the area under $y = \frac1t$ from $1$ to $x$, and $e^x$ by adding up its series $1 + x + \frac{x^2}{2!} + \cdots$. Then do one after the other and see that you get back where you started.`,
        a: R`$e^{\ln x}$, built from scratch`, b: R`$x$`,
        run: (v, S) => {
          const p = expSum(lnArea(S, v.x)), q = lnArea(S, expSum(v.t));
          return { a: p, b: v.x, ok: Math.abs(p - v.x) < 1e-7 * Math.max(1, v.x) && Math.abs(q - v.t) < 1e-7,
            note: R`And the other way round: $\ln e^{${v.t}}$ built the same way is ${q.toFixed(6)}.`,
            fig: { x: [-3, 9], y: [-3, 9], eq: true, fns: [{ f: Math.exp }, { f: Math.log, c: 1, a: 0.01 }, { f: (s) => s, c: 5, d: true }], pts: [{ x: Math.log(v.x), y: v.x, l: 'e' }, { x: v.x, y: Math.log(v.x), c: 1, l: 'ln' }] } };
        } },
      { v: { A: [-4, 4, 0.5, 2], k: [-1.5, 1.5, 0.1, 0.5], c: [-3, 3, 0.5, 1], x: [0, 3, 0.1, 2] },
        sim: R`A quantity starts at $A + c$ and its distance from $c$ grows (or shrinks) at $k$ times its size: $\frac{dy}{dx} = k(y - c)$. Step it forward in 400 small steps and compare with $y = Ae^{kx} + c$.`,
        a: 'Value reached step by step', b: R`$Ae^{kx} + c$`,
        run: (v, S) => {
          const F = (x) => v.A * Math.exp(v.k * x) + v.c, y = S.ode((x, y) => v.k * (y - v.c), 0, v.A + v.c, v.x);
          return { a: y, b: F(v.x),
            note: R`The line $y = ${v.c}$ is the asymptote, and the curve crosses the $y$-axis at $A + c = ${v.A + v.c}$.`,
            fig: { x: [-3, 4], fns: [{ f: F }, { f: () => v.c, c: 5, d: true }], pts: [{ x: 0, y: v.A + v.c, c: 4 }, { x: v.x, y, c: 2 }] } };
        }, tol: 1e-7 }
    ]
  });
})();
