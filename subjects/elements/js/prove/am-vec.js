/* Elements — Prove it simulations: Additional Mathematics 0606 · Vectors in two dimensions. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  EL.prove.add({
    'am-vectors': [
      { v: { vx: [-6, 6, 1, 3], vy: [1, 6, 1, 4], k: [1, 10, 0.5, 5] },
        lab: { vx: R`v_x`, vy: R`v_y`, k: R`\text{speed}` },
        sim: R`Set off from $O$ in the direction of $\mathbf v = \binom{v_x}{v_y}$ and search along that line for the point exactly one unit away, and the point a whole speed away. The formula says they are $\hat{\mathbf v} = \frac{\mathbf v}{|\mathbf v|}$ and speed $\times\ \hat{\mathbf v}$.`,
        a: R`$x$-part of the point found`, b: R`$x$-part of $\frac{\mathbf v}{|\mathbf v|}$`,
        run: (v, S) => {
          const t1 = S.root((t) => Math.hypot(t * v.vx, t * v.vy) - 1, 0, 10), tk = S.root((t) => Math.hypot(t * v.vx, t * v.vy) - v.k, 0, 20);
          const L = Math.hypot(v.vx, v.vy), ux = v.vx / L, uy = v.vy / L;
          return { a: t1 * v.vx, b: ux, ok: Math.abs(t1 * v.vx - ux) < 1e-9 && Math.abs(t1 * v.vy - uy) < 1e-9 && Math.abs(tk * v.vx - v.k * ux) < 1e-8 && Math.abs(tk * v.vy - v.k * uy) < 1e-8,
            note: R`Unit vector found: $(${(t1 * v.vx).toFixed(4)}, ${(t1 * v.vy).toFixed(4)})$; $\frac{\mathbf v}{|\mathbf v|} = (${ux.toFixed(4)}, ${uy.toFixed(4)})$ with $|\mathbf v| = ${+L.toFixed(4)}$. The velocity is $(${(tk * v.vx).toFixed(3)}, ${(tk * v.vy).toFixed(3)})$.`,
            fig: { x: [-10, 10], y: [-1, 10], eq: true, circles: [{ x: 0, y: 0, r: 1, c: 5, w: 1 }], arrows: [{ x1: 0, y1: 0, x2: v.vx, y2: v.vy, c: 0 }, { x1: 0, y1: 0, x2: tk * v.vx, y2: tk * v.vy, c: 3, w: 1.5, d: true }, { x1: 0, y1: 0, x2: t1 * v.vx, y2: t1 * v.vy, c: 1, w: 3 }],
              text: [{ x: v.vx + 0.4, y: v.vy + 0.4, s: 'v', c: 0 }] } };
        } },
      { v: { vx: [-3, 3, 0.5, 2], vy: [-3, 3, 0.5, 1], t: [0, 5, 0.1, 3] },
        lab: { vx: R`v_x`, vy: R`v_y` },
        sim: R`A boat starts at $\mathbf r_0 = \binom{-3}{-2}$ with velocity $\mathbf v = \binom{v_x}{v_y}$. Move it on in 1000 tiny steps, each adding $\mathbf v$ times the step's time, and compare where it ends up with $\mathbf r = \mathbf r_0 + t\mathbf v$.`,
        a: R`$x$ after stepping`, b: R`$x$-part of $\mathbf r_0 + t\mathbf v$`,
        run: (v) => {
          let x = -3, y = -2; const dt = v.t / 1000, path = [[x, y]];
          for (let i = 0; i < 1000; i++) { x += v.vx * dt; y += v.vy * dt; if (i % 100 === 99) path.push([x, y]); }
          const X = -3 + v.t * v.vx, Y = -2 + v.t * v.vy;
          return { a: x, b: X, ok: Math.abs(x - X) < 1e-9 && Math.abs(y - Y) < 1e-9,
            note: R`After stepping: $(${x.toFixed(4)}, ${y.toFixed(4)})$; the formula: $(${X.toFixed(4)}, ${Y.toFixed(4)})$.`,
            fig: { x: [-18, 12], y: [-18, 13], eq: true, arrows: [{ x1: 0, y1: 0, x2: -3, y2: -2, c: 5 }, { x1: -3, y1: -2, x2: x, y2: y, c: 1 }], dots: path.map((p) => [p[0], p[1], 0]), pts: [{ x, y, c: 2, l: 't' }] } };
        } }
    ]
  });
})();
