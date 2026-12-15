/* Elements — Prove it simulations: Cambridge IGCSE 0580 Core · Transformations. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const n3 = (x) => String(+(+x.toFixed(3) || 0)).replace('-', '−');
  const pt = (p) => `$(${n3(p[0])}, ${n3(p[1])})$`;
  /* turn a point about the origin through angle t (radians, clockwise when negative) in 400 small steps */
  const turn = (S, p, t) => (t ? S.ode((s, q) => [-q[1] * Math.sign(t), q[0] * Math.sign(t)], 0, p, Math.abs(t), 400) : p.slice());
  const SHAPE = [[0, 0], [2, 0], [0, 1.5]];
  const near = (A, B, e) => A.every((p, i) => Math.hypot(p[0] - B[i][0], p[1] - B[i][1]) < e);
  EL.prove.add({
    'ic-transform': [
      { v: { p: [-5, 5, 1, 4], q: [-5, 5, 1, -2], x: [-3, 3, 1, -1], y: [-3, 3, 1, 1] },
        lab: { x: R`\text{shape's corner: } x`, y: R`\text{shape's corner: } y` },
        sim: R`Slide a triangle: point it in the direction of the arrow $\begin{pmatrix} p \\ q \end{pmatrix}$ and push every corner the arrow's length along that direction, in 1000 small steps. Read off where the corners end up. The rule adds the vector: $(x + p, y + q)$.`,
        a: 'Corner after sliding, read off', b: R`$(x + p,\ y + q)$`,
        run: (v) => {
          const T = SHAPE.map((c) => [c[0] + v.x, c[1] + v.y]), L = Math.hypot(v.p, v.q), th = Math.atan2(v.q, v.p);
          const moved = T.map((c) => { let x = c[0], y = c[1]; for (let i = 0; i < 1000; i++) { x += L / 1000 * Math.cos(th); y += L / 1000 * Math.sin(th); } return [x, y]; });
          const form = T.map((c) => [c[0] + v.p, c[1] + v.q]);
          return { a: pt(moved[0]), b: pt(form[0]), ok: near(moved, form, 1e-9),
            note: R`Every corner moves by the same amount: ${moved.map((m, i) => pt([m[0] - T[i][0], m[1] - T[i][1]])).join(', ')}.`,
            fig: { eq: true, x: [-9, 9], y: [-8, 8], polys: [{ p: T, fill: true }, { p: moved, c: 1, fill: true }], arrows: T.map((c, i) => ({ x1: c[0], y1: c[1], x2: moved[i][0], y2: moved[i][1], c: 5, d: true })),
              pts: [{ x: T[0][0], y: T[0][1], l: '(x, y)' }, { x: moved[0][0], y: moved[0][1], c: 1, l: 'image' }] } };
        } },
      { v: { k: [0.5, 3, 0.25, 2], cx: [-4, 2, 1, -2], cy: [-4, 2, 1, -3] },
        lab: { cx: R`\text{centre: } x`, cy: R`\text{centre: } y` },
        sim: R`Enlarge a triangle from a centre with a ruler: for each corner, measure its distance from the centre, multiply that distance by $k$, and mark the new corner along the same line. The rule takes the step from the centre to the corner, multiplies it by $k$, and adds it on to the centre.`,
        a: 'Corner after enlarging, by ruler', b: R`$\text{centre} + k \times \text{step}$`,
        run: (v) => {
          const C = [v.cx, v.cy], T = SHAPE.map((c) => [c[0] + 0.5, c[1] + 0.5]);
          const ruler = T.map((p) => { const d = Math.hypot(p[0] - C[0], p[1] - C[1]), f = Math.atan2(p[1] - C[1], p[0] - C[0]); return [C[0] + v.k * d * Math.cos(f), C[1] + v.k * d * Math.sin(f)]; });
          const form = T.map((p) => [C[0] + v.k * (p[0] - C[0]), C[1] + v.k * (p[1] - C[1])]);
          const side = (A, i) => Math.hypot(A[1][0] - A[0][0], A[1][1] - A[0][1]);
          return { a: pt(ruler[0]), b: pt(form[0]), ok: near(ruler, form, 1e-9),
            note: R`The step from the centre to the corner is $\begin{pmatrix} ${n3(T[0][0] - C[0])} \\ ${n3(T[0][1] - C[1])} \end{pmatrix}$. The base grows from $${n3(side(T))}$ to $${n3(side(ruler))}$: scale factor $${n3(side(ruler) / side(T))}$.`,
            fig: { eq: true, x: [-6, 9], y: [-6, 7], segs: ruler.map((p, i) => ({ x1: C[0], y1: C[1], x2: v.k >= 1 ? p[0] : T[i][0], y2: v.k >= 1 ? p[1] : T[i][1], c: 5, d: true })),
              polys: [{ p: T, fill: true }, { p: ruler, c: 1, fill: true }], pts: [{ x: C[0], y: C[1], c: 2, l: 'centre' }] } };
        } },
      { v: { x: [-5, 5, 0.5, 3], y: [-5, 5, 0.5, 1] },
        sim: R`Turn the point $(x, y)$ clockwise about the origin in 400 tiny steps until it has gone a quarter turn, and again until it has gone a half turn, and see where it lands each time. The rules say $(y, -x)$ for $90^\circ$ clockwise and $(-x, -y)$ for $180^\circ$.`,
        a: 'Where the turned point lands', b: R`$(y, -x)$ and $(-x, -y)$`,
        run: (v, S) => {
          const q = turn(S, [v.x, v.y], -Math.PI / 2), h = turn(S, [v.x, v.y], -Math.PI), r = Math.hypot(v.x, v.y), f0 = Math.atan2(v.y, v.x), arc = [];
          for (let i = 0; i <= 40; i++) arc.push([r * Math.cos(f0 - Math.PI * i / 40), r * Math.sin(f0 - Math.PI * i / 40)]);
          return { a: pt(q) + ' and ' + pt(h), b: pt([v.y, -v.x]) + ' and ' + pt([-v.x, -v.y]), ok: near([q, h], [[v.y, -v.x], [-v.x, -v.y]], 1e-8),
            fig: { eq: true, x: [-6, 6], y: [-6, 6], polys: [{ p: arc, open: true, c: 5 }], segs: [{ x1: 0, y1: 0, x2: v.x, y2: v.y }, { x1: 0, y1: 0, x2: q[0], y2: q[1], c: 1 }, { x1: 0, y1: 0, x2: h[0], y2: h[1], c: 2 }],
              pts: [{ x: v.x, y: v.y, l: '(x, y)' }, { x: q[0], y: q[1], c: 1, l: '90°' }, { x: h[0], y: h[1], c: 2, l: '180°' }] } };
        } }
    ]
  });
})();
