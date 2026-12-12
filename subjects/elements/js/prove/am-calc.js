/* Elements — Prove it simulations: Additional Mathematics 0606 · Differentiation and integration. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  EL.prove.add({
    'am-diff': [
      { v: { a: [1, 4, 1, 2], b: [-3, 3, 1, 1], n: [2, 5, 1, 3], x: [-1, 1, 0.05, 0.3] },
        sim: R`Zoom in on $y = (ax + b)^n$ until the curve looks straight and measure its gradient from a tiny chord. Then use the chain rule: $n(ax + b)^{n - 1}$ for the outside times $a$ for the inside.`,
        a: 'Gradient measured from a tiny chord', b: 'The chain rule',
        run: (v, S) => {
          const f = (x) => Math.pow(v.a * x + v.b, v.n), m = S.slope(f, v.x), y0 = f(v.x);
          return { a: m, b: v.n * Math.pow(v.a * v.x + v.b, v.n - 1) * v.a,
            fig: { x: [v.x - 0.7, v.x + 0.7], fns: [{ f }, { f: (x) => y0 + m * (x - v.x), c: 1, d: true }], pts: [{ x: v.x, y: y0 }] } };
        }, tol: 1e-5 },
      { v: { x: [0.2, 3, 0.05, 1.2] },
        sim: R`Take $u = x^2$ and $v = \sin x$. Measure the gradient of the product $uv$ from a tiny chord, and compare it with $u\frac{dv}{dx} + v\frac{du}{dx}$. The rectangle shows why: its area $uv$ grows by two strips.`,
        a: 'Gradient of $uv$, measured', b: 'The product rule',
        run: (v, S) => {
          const u = (x) => x * x, w = (x) => Math.sin(x) + 1.5, x = v.x;
          return { a: S.slope((t) => u(t) * w(t), x), b: u(x) * Math.cos(x) + w(x) * 2 * x,
            note: R`Here $v = \sin x + 1.5$, so that the rectangle's sides stay positive.`,
            fig: { x: [0, 10], y: [0, 3], eq: true, polys: [{ p: [[0, 0], [u(x), 0], [u(x), w(x)], [0, w(x)]], fill: true }, { p: [[u(x), 0], [u(x + 0.25), 0], [u(x + 0.25), w(x)], [u(x), w(x)]], c: 1, fill: true }, { p: [[0, w(x)], [u(x), w(x)], [u(x), w(x + 0.25)], [0, w(x + 0.25)]], c: 2, fill: true }],
              text: [{ x: u(x) / 2, y: w(x) / 2, s: 'uv' }] } };
        }, tol: 1e-5 },
      { v: { x: [0.3, 4, 0.05, 1.5] },
        sim: R`Take $u = \ln x + 2$ on top and $v = x^2 + 1$ underneath. Measure the gradient of $\frac uv$ from a tiny chord and compare it with $\frac{v u' - u v'}{v^2}$.`,
        a: R`Gradient of $\frac uv$, measured`, b: 'The quotient rule',
        run: (v, S) => {
          const u = (x) => Math.log(x) + 2, w = (x) => x * x + 1, q = (x) => u(x) / w(x), x = v.x;
          return { a: S.slope(q, x), b: (w(x) / x - u(x) * 2 * x) / (w(x) * w(x)),
            fig: { x: [0.1, 4.5], fns: [{ f: q, a: 0.1 }], pts: [{ x, y: q(x) }], segs: [{ x1: x - 0.8, y1: q(x) - 0.8 * S.slope(q, x), x2: x + 0.8, y2: q(x) + 0.8 * S.slope(q, x), c: 1, d: true }] } };
        }, tol: 1e-5 }
    ],
    'am-diffapp': [
      { v: { r: [1, 10, 0.5, 4], k: [0.5, 5, 0.5, 2] },
        sim: R`A circle's radius $r$ grows at $k$ cm/s. Let the clock run for a hundredth of a second and measure how fast the area $A = \pi r^2$ changes. The formula says $\frac{dA}{dt} = \frac{dA}{dr}\times\frac{dr}{dt} = 2\pi r \times k$.`,
        lab: { r: 'r', k: R`\frac{dr}{dt}` },
        a: R`$\frac{dA}{dt}$ measured over a moment`, b: R`$2\pi r \times \frac{dr}{dt}$`,
        run: (v) => {
          const h = 1e-6, A = (t) => Math.PI * Math.pow(v.r + v.k * t, 2);
          return { a: (A(h) - A(-h)) / (2 * h), b: 2 * Math.PI * v.r * v.k,
            fig: { x: [-12, 12], y: [-12, 12], eq: true, axes: false, circles: [{ x: 0, y: 0, r: v.r, fill: true }, { x: 0, y: 0, r: v.r + v.k, c: 1 }], text: [{ x: 0, y: -v.r - v.k - 1.2, s: 'one second later', c: 1 }] } };
        }, tol: 1e-5 },
      { v: { x: [1, 4, 0.1, 2], dx: [0.001, 0.2, 0.001, 0.05] },
        lab: { dx: R`\delta x` },
        sim: R`For $y = x^3$, change $x$ by a small $\delta x$ and work out the true change in $y$. The estimate $\frac{dy}{dx}\,\delta x = 3x^2\,\delta x$ gets closer as $\delta x$ shrinks: the error shrinks like $\delta x^2$.`,
        a: R`True change $\delta y$`, b: R`Estimate $3x^2\,\delta x$`,
        run: (v) => {
          const f = (x) => x * x * x, dy = f(v.x + v.dx) - f(v.x), est = 3 * v.x * v.x * v.dx;
          return { a: dy, b: est, ok: Math.abs(dy - est) <= 4 * (3 * v.x + v.dx) * v.dx * v.dx,
            note: R`The difference is ${(dy - est).toPrecision(3)}, about $3x\,\delta x^2$: tiny next to $\delta y$ when $\delta x$ is small.`,
            fig: { x: [v.x - 0.6, v.x + 0.6], fns: [{ f }, { f: (x) => f(v.x) + 3 * v.x * v.x * (x - v.x), c: 1, d: true }], pts: [{ x: v.x, y: f(v.x) }, { x: v.x + v.dx, y: f(v.x + v.dx), c: 2 }] } };
        } }
    ],
    'am-int': [
      { v: { n: [0, 5, 1, 2], b: [0.5, 3, 0.1, 2] },
        sim: R`Fill the area under $y = x^n$ from $0$ to $b$ with 2000 thin strips and add them up. The formula says the area is $\frac{b^{n + 1}}{n + 1}$.`,
        a: 'Area of 2000 strips', b: R`$\frac{b^{n+1}}{n+1}$`,
        run: (v, S) => {
          const f = (x) => Math.pow(x, v.n);
          return { a: S.strips(f, 0, v.b, 2000), b: Math.pow(v.b, v.n + 1) / (v.n + 1),
            fig: { x: [-0.2, v.b + 0.4], fns: [{ f, a: 0 }], shade: [{ f, a: 0, b: v.b, n: 24 }] } };
        }, tol: 1e-5 },
      { v: { a: [1, 4, 1, 2], b: [1, 4, 1, 1], n: [1, 4, 1, 3], u: [0.5, 2, 0.1, 1] },
        sim: R`Add up thin strips under $y = (ax + b)^n$ from $0$ to $u$, and compare with the formula $\left[\frac{(ax + b)^{n + 1}}{a(n + 1)}\right]_0^u$. Forget to divide by $a$ and they differ by exactly that factor.`,
        a: 'Area of 4000 strips', b: 'The formula',
        run: (v, S) => {
          const f = (x) => Math.pow(v.a * x + v.b, v.n), F = (x) => Math.pow(v.a * x + v.b, v.n + 1) / (v.a * (v.n + 1));
          return { a: S.strips(f, 0, v.u, 4000), b: F(v.u) - F(0), fig: { x: [-0.1, v.u + 0.3], fns: [{ f }], shade: [{ f, a: 0, b: v.u, n: 20 }] } };
        }, tol: 1e-5 },
      { v: { a: [0, 2, 0.1, 0.5], b: [2.2, 4, 0.1, 3] },
        sim: R`The area under $y = x^2 - 2x + 3$ between $a$ and $b$: count it as thin strips, then work out $\int_a^b y\,dx = \left[\frac{x^3}{3} - x^2 + 3x\right]_a^b$.`,
        a: 'Area of 4000 strips', b: R`$\int_a^b y\,dx$`,
        run: (v, S) => {
          const f = (x) => x * x - 2 * x + 3, F = (x) => x * x * x / 3 - x * x + 3 * x;
          return { a: S.strips(f, v.a, v.b, 4000), b: F(v.b) - F(v.a), fig: { x: [-0.5, 4.5], fns: [{ f }], shade: [{ f, a: v.a, b: v.b, n: 30 }] } };
        }, tol: 1e-5 }
    ],
    'am-kinem': [
      { v: { t: [0, 4, 0.05, 1.5] },
        sim: R`A particle has $s = t^3 - 6t^2 + 9t$. Measure its velocity from the change in $s$ over a tiny moment, and compare with $v = \frac{ds}{dt} = 3t^2 - 12t + 9$. The gold line is the velocity graph.`,
        a: 'Velocity measured', b: R`$\frac{ds}{dt}$`,
        run: (v, S) => {
          const s = (t) => t ** 3 - 6 * t * t + 9 * t, vel = (t) => 3 * t * t - 12 * t + 9;
          return { a: S.slope(s, v.t), b: vel(v.t), fig: { x: [-0.2, 4.2], fns: [{ f: s }, { f: vel, c: 1 }], pts: [{ x: v.t, y: s(v.t), l: 's' }, { x: v.t, y: vel(v.t), c: 1, l: 'v' }] } };
        }, tol: 1e-5 },
      { v: { t1: [1.5, 5, 0.1, 4] },
        lab: { t1: R`t_1` },
        sim: R`A particle with $v = 4 - 2t$ turns at $T = 2$. Follow it in 4000 tiny steps and add up every step's length, forwards or back. Then use $|s(T) - s(0)| + |s(t_1) - s(T)|$.`,
        a: 'Distance walked, step by step', b: 'The formula',
        run: (v) => {
          const s = (t) => 4 * t - t * t, N = 4000; let d = 0;
          for (let i = 0; i < N; i++) d += Math.abs(s((i + 1) * v.t1 / N) - s(i * v.t1 / N));
          const b = v.t1 > 2 ? Math.abs(s(2) - s(0)) + Math.abs(s(v.t1) - s(2)) : Math.abs(s(v.t1) - s(0));
          return { a: d, b, fig: { x: [-0.2, 5.2], fns: [{ f: s, a: 0, b: v.t1 }], pts: [{ x: 2, y: s(2), c: 2, l: 'turns' }, { x: v.t1, y: s(v.t1) }] } };
        }, tol: 1e-6 }
    ]
  });
})();
