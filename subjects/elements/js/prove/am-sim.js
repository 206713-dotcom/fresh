/* Elements — Prove it simulations: Additional Mathematics 0606 · Simultaneous equations. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const num = (x) => (Math.abs(x) < 5e-5 ? 0 : x).toFixed(3).replace('-', '−');
  const list = (xs) => (xs.length ? xs.map(num).join(', ') : 'none');
  EL.prove.add({
    'am-simul': [
      { v: { m: [-2, 2, 0.5, 1], c: [-4.75, 4.75, 0.5, 1.25], r: [1, 5, 1, 3] },
        sim: R`Walk along the line $y = mx + c$ in small steps and mark every place where your distance from the centre of the circle $x^2 + y^2 = r^2$ is exactly $r$. Then substitute: solve $x^2 + (mx + c)^2 = r^2$ with the quadratic formula. Same $x$-values.`,
        a: R`$x$ where they meet, by walking`, b: 'Roots of the substituted quadratic',
        run: (v, S) => {
          const g = (x) => Math.hypot(x, v.m * x + v.c) - v.r, found = [];
          for (let i = 0; i < 2000; i++) { const x1 = -10 + i * 0.01, x2 = x1 + 0.01; if (g(x1) === 0) found.push(x1); else if (g(x1) * g(x2) < 0) found.push(S.root(g, x1, x2)); }
          const A = 1 + v.m * v.m, B = 2 * v.m * v.c, C = v.c * v.c - v.r * v.r, D = B * B - 4 * A * C;
          const sol = D > 0 ? [(-B - Math.sqrt(D)) / (2 * A), (-B + Math.sqrt(D)) / (2 * A)] : [];
          return { a: list(found), b: list(sol),
            note: R`The quadratic is $${+A.toFixed(4)}x^2 ${B < 0 ? '-' : '+'} ${+Math.abs(B).toFixed(4)}x ${C < 0 ? '-' : '+'} ${+Math.abs(C).toFixed(4)} = 0$, with discriminant ${+D.toFixed(4)}: ${D > 0 ? 'two meeting points' : 'the line misses the circle'}.`,
            fig: { x: [-7, 7], y: [-7, 7], eq: true, circles: [{ x: 0, y: 0, r: v.r }], fns: [{ f: (x) => v.m * x + v.c, c: 1 }], pts: found.map((x) => ({ x, y: v.m * x + v.c, c: 2 })) } };
        } }
    ]
  });
})();
