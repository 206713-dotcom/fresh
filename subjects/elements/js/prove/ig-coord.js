/* Elements — Prove it simulations: Cambridge IGCSE 0580 · Coordinate geometry. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const D = Math.PI / 180;
  const n3 = (x) => String(+x.toFixed(3)).replace('-', '−');
  const pt = (x, y) => `$(${n3(x)}, ${n3(y)})$`;
  /* walk along a ruler from (x0, y0) at angle th in steps of length h until x reaches x1; the height reached */
  const walk = (x0, y0, th, x1, h) => {
    const dx = Math.cos(th) * h, dy = Math.sin(th) * h, dir = x1 >= x0 ? 1 : -1;
    let x = x0, y = y0;
    while ((x1 - x) * dir > Math.abs(dx) / 2) { x += dx * dir; y += dy * dir; }
    return y;
  };
  EL.prove.add({
    'ig-lines': [
      { v: { t: [-70, 70, 5, 35], s1: [-4, -0.5, 0.5, -2], s2: [0.5, 4, 0.5, 3] },
        lab: { t: R`\text{angle of the line}`, s1: 'A', s2: 'B' },
        sim: R`A ruler is laid at an angle through $(1, 1)$, and two points $A$ and $B$ are marked on it. Walk along the ruler in tiny steps and measure how much it rises for one step of 1 across. The formula takes any two points: $m = \frac{y_2 - y_1}{x_2 - x_1}$.`,
        a: 'Rise for 1 across, walked', b: R`$\frac{y_2 - y_1}{x_2 - x_1}$`,
        run: (v) => {
          const th = v.t * D, P = (s) => [1 + s * Math.cos(th), 1 + s * Math.sin(th)], A = P(v.s1), B = P(v.s2);
          const rise = walk(1, 1, th, -2, 1e-5) - walk(1, 1, th, -3, 1e-5);
          const m = (B[1] - A[1]) / (B[0] - A[0]);
          return { a: rise, b: m,
            note: R`Measured between $x = -3$ and $x = -2$, nowhere near $A$ or $B$: a straight line rises by the same amount everywhere.`,
            fig: { x: [-5, 6], y: [-5, 6], eq: true, segs: [{ x1: 1 - 8 * Math.cos(th), y1: 1 - 8 * Math.sin(th), x2: 1 + 8 * Math.cos(th), y2: 1 + 8 * Math.sin(th) }, { x1: A[0], y1: A[1], x2: B[0], y2: A[1], c: 1, d: true }, { x1: B[0], y1: A[1], x2: B[0], y2: B[1], c: 2, d: true }],
              pts: [{ x: A[0], y: A[1], c: 1, l: 'A' }, { x: B[0], y: B[1], c: 1, l: 'B' }] } };
        }, tol: 1e-4 },
      { v: { x1: [-5, 5, 0.5, -3], y1: [-5, 5, 0.5, -1], x2: [-5, 5, 0.5, 4], y2: [-5, 5, 0.5, 3] },
        lab: { x1: 'x_1', y1: 'y_1', x2: 'x_2', y2: 'y_2' },
        sim: R`Lay a ruler marked every $0.001$ along the segment from $(x_1, y_1)$ to $(x_2, y_2)$ and count the marks. Pythagoras says the length is $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`,
        a: 'Length counted with the ruler', b: 'Pythagoras',
        run: (v) => {
          const dx = v.x2 - v.x1, dy = v.y2 - v.y1, h = 1e-3, th = Math.atan2(dy, dx);
          const ux = Math.cos(th) * h, uy = Math.sin(th) * h, big = Math.abs(dx) >= Math.abs(dy);
          let x = v.x1, y = v.y1, k = 0;
          if (dx || dy) while (big ? (v.x2 - x) * Math.sign(dx) > 1e-12 : (v.y2 - y) * Math.sign(dy) > 1e-12) { x += ux; y += uy; k++; }
          const d = Math.sqrt(dx * dx + dy * dy);
          return { a: k * h, b: d, ok: Math.abs(k * h - d) <= h + 1e-9,
            note: R`The ruler's marks are $0.001$ apart, so the count is right to within $0.001$.`,
            fig: { x: [-6, 6], y: [-6, 6], eq: true, segs: [{ x1: v.x1, y1: v.y1, x2: v.x2, y2: v.y2, w: 3 }, { x1: v.x1, y1: v.y1, x2: v.x2, y2: v.y1, c: 1, d: true }, { x1: v.x2, y1: v.y1, x2: v.x2, y2: v.y2, c: 2, d: true }],
              pts: [{ x: v.x1, y: v.y1 }, { x: v.x2, y: v.y2 }] } };
        }, dp: 3 },
      { v: { x1: [-5, 5, 0.5, -4], y1: [-5, 5, 0.5, 1], x2: [-5, 5, 0.5, 3], y2: [-5, 5, 0.5, -2] },
        lab: { x1: 'x_1', y1: 'y_1', x2: 'x_2', y2: 'y_2' },
        sim: R`Slide a point along the segment, halving the search each time, until it is exactly as far from one end as from the other. The formula says that point is $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$.`,
        a: 'The point found by sliding', b: 'The midpoint formula',
        run: (v, S) => {
          const P = (t) => [v.x1 + t * (v.x2 - v.x1), v.y1 + t * (v.y2 - v.y1)];
          const t = (v.x1 === v.x2 && v.y1 === v.y2) ? 0 : S.root((t) => { const p = P(t); return Math.hypot(p[0] - v.x1, p[1] - v.y1) - Math.hypot(p[0] - v.x2, p[1] - v.y2); }, 0, 1);
          const M = P(t), F = [(v.x1 + v.x2) / 2, (v.y1 + v.y2) / 2];
          return { a: pt(M[0], M[1]), b: pt(F[0], F[1]), ok: Math.hypot(M[0] - F[0], M[1] - F[1]) < 1e-9,
            fig: { x: [-6, 6], y: [-6, 6], eq: true, segs: [{ x1: v.x1, y1: v.y1, x2: v.x2, y2: v.y2 }, { x1: v.x1, y1: v.y1, x2: v.x1, y2: F[1], c: 5, d: true }],
              pts: [{ x: v.x1, y: v.y1 }, { x: v.x2, y: v.y2 }, { x: M[0], y: M[1], c: 1, r: 5, l: 'M' }] } };
        } }
    ],
    'ig-lineq': [
      { v: { m: [-3, 3, 0.25, 1.5], c: [-4, 4, 0.5, -1], x: [-4, 4, 0.5, 2] },
        sim: R`Start where the line crosses the $y$-axis and walk along it, in steps of $0.00001$, until you are above $x$. Then read off the height. The equation says the height is $y = mx + c$.`,
        a: 'Height reached by walking', b: R`$mx + c$`,
        run: (v) => {
          const th = Math.atan(v.m), y = walk(0, v.c, th, v.x, 1e-5);
          return { a: y, b: v.m * v.x + v.c,
            fig: { x: [-5, 5], y: [-8, 8], fns: [{ f: (x) => v.m * x + v.c }], segs: [{ x1: v.x, y1: 0, x2: v.x, y2: y, c: 1, d: true }],
              pts: [{ x: 0, y: v.c, c: 2, l: '(0, c)' }, { x: v.x, y, c: 1 }] } };
        }, tol: 1e-4 },
      { v: { x1: [-4, 4, 0.5, -2], y1: [-4, 4, 0.5, 1], m: [-3, 3, 0.25, 0.75], x: [-4, 4, 0.5, 3] },
        lab: { x1: 'x_1', y1: 'y_1' },
        sim: R`A ruler with gradient $m$ is pinned at $(x_1, y_1)$. Search up and down the vertical line at $x$, halving each time, for the point that lies on the ruler. The formula says it is at $y = y_1 + m(x - x_1)$.`,
        a: 'Point on the ruler, searched', b: R`$y_1 + m(x - x_1)$`,
        run: (v, S) => {
          const th = Math.atan(v.m), y = S.root((y) => Math.cos(th) * (y - v.y1) - Math.sin(th) * (v.x - v.x1), -100, 100);
          return { a: y, b: v.y1 + v.m * (v.x - v.x1),
            fig: { x: [-5, 5], y: [-8, 8], fns: [{ f: (x) => v.y1 + v.m * (x - v.x1) }], segs: [{ x1: v.x, y1: -8, x2: v.x, y2: 8, c: 5, d: true }],
              pts: [{ x: v.x1, y: v.y1, c: 2, l: '(x₁, y₁)' }, { x: v.x, y, c: 1 }] } };
        }, tol: 1e-9 },
      { v: { t: [-87.5, 87.5, 5, 27.5] },
        lab: { t: R`\text{angle of the first line}` },
        sim: R`Turn the first line through $90^\circ$ about the origin by rotating two of its points, then measure the gradient of the turned line. The rule says the new gradient is $-\frac{1}{m_1}$, so the two gradients multiply to $-1$.`,
        a: 'Gradient of the turned line', b: R`$-\frac{1}{m_1}$`,
        run: (v) => {
          const th = v.t * D, m1 = Math.tan(th), c = Math.cos(Math.PI / 2), s = Math.sin(Math.PI / 2);
          const P = [Math.cos(th), Math.sin(th)], Q = [-2 * Math.cos(th), -2 * Math.sin(th)];
          const rot = (p) => [c * p[0] - s * p[1], s * p[0] + c * p[1]], P2 = rot(P), Q2 = rot(Q);
          const m2 = (P2[1] - Q2[1]) / (P2[0] - Q2[0]);
          return { a: m2, b: -1 / m1, note: R`Here $m_1 = ${m1.toFixed(3)}$ and $m_1 \times m_2 = ${(m1 * m2).toFixed(6)}$.`,
            fig: { x: [-4, 4], y: [-4, 4], eq: true, segs: [{ x1: -6 * Math.cos(th), y1: -6 * Math.sin(th), x2: 6 * Math.cos(th), y2: 6 * Math.sin(th) }, { x1: 6 * Math.sin(th), y1: -6 * Math.cos(th), x2: -6 * Math.sin(th), y2: 6 * Math.cos(th), c: 1 }],
              pts: [{ x: P[0], y: P[1] }, { x: P2[0], y: P2[1], c: 1 }] } };
        }, tol: 1e-6 }
    ]
  });
})();
