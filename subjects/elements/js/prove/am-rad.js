/* Elements — Prove it simulations: Additional Mathematics 0606 · Circular measure. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  EL.prove.add({
    'am-radians': [
      { v: { r: [1, 8, 0.5, 5], t: [0.1, 6.2, 0.05, 1.2] },
        lab: { t: R`\theta` },
        sim: R`Mark 2000 points along the arc and add up the lengths of the tiny straight pieces between them; cut the sector into 2000 thin triangles and add up their areas. The formulas say $s = r\theta$ and $A = \frac12 r^2\theta$, with $\theta$ in radians.`,
        a: 'Arc length, piece by piece', b: R`$s = r\theta$`,
        run: (v) => {
          const N = 2000, P = []; for (let i = 0; i <= N; i++) P.push([v.r * Math.cos(v.t * i / N), v.r * Math.sin(v.t * i / N)]);
          let s = 0, A = 0;
          for (let i = 0; i < N; i++) { const [x1, y1] = P[i], [x2, y2] = P[i + 1]; s += Math.hypot(x2 - x1, y2 - y1); A += 0.5 * Math.abs(x1 * y2 - x2 * y1); }
          const sF = v.r * v.t, AF = 0.5 * v.r * v.r * v.t;
          return { a: s, b: sF, ok: Math.abs(s - sF) < 1e-5 * sF && Math.abs(A - AF) < 1e-5 * AF,
            note: R`Area of the triangles: ${A.toFixed(4)}; $\frac12 r^2\theta = ${AF.toFixed(4)}$. The straight pieces fall short of the arc by less than a millionth of its length.`,
            fig: { x: [-9, 9], y: [-9, 9], eq: true, polys: [{ p: [[0, 0]].concat(P.filter((p, i) => i % 50 === 0 || i === N)), fill: true }, { p: P.filter((p, i) => i % 20 === 0 || i === N), c: 1, open: true, w: 3 }], circles: [{ x: 0, y: 0, r: v.r, c: 5, w: 1 }] } };
        } },
      { v: { r: [1, 8, 0.5, 5], t: [0.2, 6, 0.05, 1.6] },
        lab: { t: R`\theta` },
        sim: R`Turn the circle so the chord stands upright, and fill the segment beyond it with 4000 thin strips, each as tall as the circle is there. The formula says the segment is $\frac12 r^2(\theta - \sin\theta)$.`,
        a: 'Area of 4000 strips', b: R`$\frac12 r^2(\theta - \sin\theta)$`,
        run: (v, S) => {
          const d = v.r * Math.cos(v.t / 2), top = (x) => Math.sqrt(Math.max(0, v.r * v.r - x * x)), bot = (x) => -top(x);
          const a = S.strips((x) => 2 * top(x), d, v.r, 4000), b = 0.5 * v.r * v.r * (v.t - Math.sin(v.t));
          return { a, b, ok: Math.abs(a - b) < 2e-5 * v.r * v.r,
            note: R`The strips miss a sliver at the curved end, so they agree to about four decimal places of the circle's area.`,
            fig: { x: [-9, 9], y: [-9, 9], eq: true, circles: [{ x: 0, y: 0, r: v.r, c: 5 }], shade: [{ f: top, g: bot, a: d, b: v.r, c: 1 }],
              segs: [{ x1: d, y1: -top(d), x2: d, y2: top(d), c: 1 }, { x1: 0, y1: 0, x2: d, y2: top(d), c: 4, w: 1 }, { x1: 0, y1: 0, x2: d, y2: -top(d), c: 4, w: 1 }] } };
        } }
    ]
  });
})();
