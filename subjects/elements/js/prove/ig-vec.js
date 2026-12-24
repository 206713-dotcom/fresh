/* Elements — Prove it simulations: Cambridge IGCSE 0580 · Transformations and vectors. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const n3 = (x) => String(+(+x.toFixed(3) || 0)).replace('-', '−');
  const pt = (p) => `$(${n3(p[0])}, ${n3(p[1])})$`;
  const col = (x, y) => R`$\begin{pmatrix} ${n3(x)} \\ ${n3(y)} \end{pmatrix}$`;
  /* turn a point about the origin through angle t (radians) in 400 small steps */
  const turn = (S, p, t) => (t ? S.ode((s, q) => [-q[1], q[0]], 0, p, t, 400) : p.slice());
  EL.prove.add({
    'ig-transform': [
      { v: { k: [-2, 3, 0.25, 2], px: [-3, 3, 0.5, 1], py: [-3, 3, 0.5, 0.5] },
        lab: { px: R`\text{move shape across}`, py: R`\text{move shape up}` },
        sim: R`Enlarge a triangle from the origin $O$ by scale factor $k$ with a ruler: measure how far each corner is from $O$, multiply that distance by $k$, and mark it along the same line (backwards if $k$ is negative). The formula says each corner goes to $k\,\overrightarrow{OP}$.`,
        a: R`Image of $P$, by ruler`, b: R`$k\,\overrightarrow{OP}$`,
        run: (v) => {
          const T = [[0, 0], [2, 0], [0, 1.5]].map((p) => [p[0] + v.px, p[1] + v.py]);
          const ruler = T.map((p) => { const d = Math.hypot(p[0], p[1]), f = Math.atan2(p[1], p[0]); return [v.k * d * Math.cos(f), v.k * d * Math.sin(f)]; });
          const form = T.map((p) => [v.k * p[0], v.k * p[1]]);
          const ok = ruler.every((p, i) => Math.hypot(p[0] - form[i][0], p[1] - form[i][1]) < 1e-9);
          return { a: pt(ruler[0]), b: pt(form[0]), ok,
            fig: { eq: true, x: [-8, 8], y: [-8, 8], segs: T.map((p, i) => ({ x1: 0, y1: 0, x2: v.k < 0 ? ruler[i][0] : (Math.abs(v.k) > 1 ? ruler[i][0] : p[0]), y2: v.k < 0 ? ruler[i][1] : (Math.abs(v.k) > 1 ? ruler[i][1] : p[1]), c: 5, d: true })),
              polys: [{ p: T, fill: true }, { p: ruler, c: 1, fill: true }], pts: [{ x: 0, y: 0, c: 4, l: 'O' }, { x: T[0][0], y: T[0][1], l: 'P' }, { x: ruler[0][0], y: ruler[0][1], c: 1, l: "P'" }] } };
        } },
      { v: { x: [-5, 5, 0.5, 3], y: [-5, 5, 0.5, 1] },
        sim: R`Turn the point $(x, y)$ anticlockwise about the origin in 400 tiny steps until it has gone a quarter turn, and see where it lands. The rule says $(x, y) \to (-y, x)$.`,
        a: 'Where the turned point lands', b: R`$(-y, x)$`,
        run: (v, S) => {
          const p = turn(S, [v.x, v.y], Math.PI / 2), r = Math.hypot(v.x, v.y), f0 = Math.atan2(v.y, v.x), arc = [];
          for (let i = 0; i <= 30; i++) arc.push([r * Math.cos(f0 + Math.PI / 2 * i / 30), r * Math.sin(f0 + Math.PI / 2 * i / 30)]);
          return { a: pt(p), b: pt([-v.y, v.x]), ok: Math.hypot(p[0] + v.y, p[1] - v.x) < 1e-8,
            fig: { eq: true, x: [-6, 6], y: [-6, 6], polys: [{ p: arc, open: true, c: 5 }], segs: [{ x1: 0, y1: 0, x2: v.x, y2: v.y }, { x1: 0, y1: 0, x2: p[0], y2: p[1], c: 1 }],
              pts: [{ x: v.x, y: v.y, l: '(x, y)' }, { x: p[0], y: p[1], c: 1, l: '(−y, x)' }] } };
        } }
    ],
    'ig-vectors': [
      { v: { a1: [-5, 5, 1, -3], a2: [-5, 5, 1, -1], b1: [-5, 5, 1, 4], b2: [-5, 5, 1, 2] },
        lab: { a1: R`A_x`, a2: R`A_y`, b1: R`B_x`, b2: R`B_y` },
        sim: R`Walk from $A$ to $B$ along the grid, one square at a time, counting the steps across and up (backwards counts as negative). The rule says $\overrightarrow{AB} = \mathbf b - \mathbf a$: end minus start.`,
        a: 'Steps counted on the grid', b: R`$\mathbf b - \mathbf a$`,
        run: (v) => {
          let x = v.a1, y = v.a2, sx = 0, sy = 0;
          while (x !== v.b1) { const d = v.b1 > x ? 1 : -1; x += d; sx += d; }
          while (y !== v.b2) { const d = v.b2 > y ? 1 : -1; y += d; sy += d; }
          return { a: col(sx, sy), b: col(v.b1 - v.a1, v.b2 - v.a2),
            fig: { eq: true, x: [-6, 6], y: [-6, 6], segs: [{ x1: 0, y1: 0, x2: v.a1, y2: v.a2, c: 5, d: true }, { x1: 0, y1: 0, x2: v.b1, y2: v.b2, c: 5, d: true }, { x1: v.a1, y1: v.a2, x2: v.b1, y2: v.a2, c: 1, d: true }, { x1: v.b1, y1: v.a2, x2: v.b1, y2: v.b2, c: 1, d: true }],
              arrows: [{ x1: v.a1, y1: v.a2, x2: v.b1, y2: v.b2, w: 3 }], pts: [{ x: v.a1, y: v.a2, l: 'A' }, { x: v.b1, y: v.b2, l: 'B' }, { x: 0, y: 0, c: 4, l: 'O' }] } };
        } },
      { v: { x: [-6, 6, 0.5, 3], y: [-6, 6, 0.5, 4] },
        sim: R`Turn the arrow about its tail, in 400 tiny steps, until it lies flat along the $x$-axis, then read its length off the axis. The formula says $\left|\begin{pmatrix} x \\ y \end{pmatrix}\right| = \sqrt{x^2 + y^2}$.`,
        a: 'Length read after turning flat', b: R`$\sqrt{x^2 + y^2}$`,
        run: (v, S) => {
          const f = Math.atan2(v.y, v.x), p = turn(S, [v.x, v.y], -f), r = Math.hypot(v.x, v.y), arc = [];
          for (let i = 0; i <= 30; i++) arc.push([r * Math.cos(f * i / 30), r * Math.sin(f * i / 30)]);
          return { a: p[0], b: Math.sqrt(v.x * v.x + v.y * v.y),
            fig: { eq: true, x: [-7, 7], y: [-7, 7], polys: [{ p: arc, open: true, c: 5 }], arrows: [{ x1: 0, y1: 0, x2: v.x, y2: v.y, w: 3 }, { x1: 0, y1: 0, x2: p[0], y2: p[1], c: 1 }], segs: [{ x1: v.x, y1: 0, x2: v.x, y2: v.y, c: 2, d: true }] } };
        }, tol: 1e-8 },
      { v: { c1: [-8, 8, 1, 4], c2: [-8, 8, 1, 4] },
        lab: { c1: R`C_x`, c2: R`C_y` },
        sim: R`$A$ is at $(-4, -2)$ and $B$ at $(0, 1)$; move $C$. Stand at $B$ and measure, with a protractor, whether the path from $A$ carries straight on to $C$ (or doubles straight back). The vector test asks whether $\overrightarrow{AB} = k\,\overrightarrow{BC}$ for some number $k$.`,
        a: 'Protractor at B', b: R`Is $\overrightarrow{AB} = k\,\overrightarrow{BC}$?`,
        run: (v) => {
          const A = [-4, -2], B = [0, 1], C = [v.c1, v.c2], AB = [4, 3], BC = [C[0] - B[0], C[1] - B[1]];
          let a, b, k = null;
          if (!BC[0] && !BC[1]) a = b = 'C is on B';
          else {
            const t = Math.atan2(BC[1], BC[0]) - Math.atan2(AB[1], AB[0]);
            a = Math.abs(Math.sin(t)) < 1e-12 ? 'On one line' : 'Not on one line';
            k = BC[0] ? AB[0] / BC[0] : AB[1] / BC[1];
            b = Math.abs(k * BC[0] - AB[0]) < 1e-12 && Math.abs(k * BC[1] - AB[1]) < 1e-12 ? 'On one line' : 'Not on one line';
          }
          const on = b === 'On one line';
          return { a, b, note: on ? R`$\overrightarrow{AB} = \begin{pmatrix} 4 \\ 3 \end{pmatrix}$ and $\overrightarrow{BC} = \begin{pmatrix} ${BC[0]} \\ ${BC[1]} \end{pmatrix}$, so $k = ${n3(k)}$.` : R`$\overrightarrow{BC} = \begin{pmatrix} ${BC[0]} \\ ${BC[1]} \end{pmatrix}$ is not a multiple of $\begin{pmatrix} 4 \\ 3 \end{pmatrix}$.`,
            fig: { eq: true, x: [-9, 9], y: [-9, 9], segs: [{ x1: -12, y1: -8, x2: 12, y2: 10, c: 5, d: true }], arrows: [{ x1: A[0], y1: A[1], x2: B[0], y2: B[1], w: 3 }, { x1: B[0], y1: B[1], x2: C[0], y2: C[1], c: on ? 3 : 2, w: 3 }],
              pts: [{ x: A[0], y: A[1], l: 'A' }, { x: B[0], y: B[1], l: 'B' }, { x: C[0], y: C[1], c: on ? 3 : 2, l: 'C' }] } };
        } }
    ]
  });
})();
