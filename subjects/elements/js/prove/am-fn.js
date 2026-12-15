/* Elements — Prove it simulations: Additional Mathematics 0606 · Functions. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  EL.prove.add({
    'am-func': [
      { v: { a: [-2, 2, 0.5, 1], b: [-3, 3, 0.5, 1], y: [-3, 4, 0.1, 2] },
        sim: R`For $f(x) = \ln(x + a) + b$, search for the input $x$ that $f$ sends to $y$, by halving an interval again and again. Then use the inverse $f^{-1}(y) = e^{y - b} - a$, found by undoing the steps of $f$ in reverse.`,
        a: 'Input found by searching', b: R`$f^{-1}(y)$`,
        run: (v, S) => {
          const f = (x) => Math.log(x + v.a) + v.b, inv = (y) => Math.exp(y - v.b) - v.a;
          const x = S.root((t) => f(t) - v.y, -v.a + 1e-12, 2000);
          return { a: x, b: inv(v.y),
            note: R`The domain of $f^{-1}$ is the range of $f$, every real number here; its range is $x > ${-v.a}$, the domain of $f$.`,
            fig: { x: [-6, 8], y: [-6, 8], eq: true, fns: [{ f, a: -v.a + 1e-3 }, { f: inv, c: 1 }, { f: (t) => t, c: 5, d: true }],
              pts: [{ x, y: v.y, l: '(x, y)' }, { x: v.y, y: inv(v.y), c: 1, l: '(y, x)' }] } };
        }, tol: 1e-9 },
      { v: { a: [-3, 3, 1, 2], b: [-5, 5, 1, 3], c: [-4, 4, 1, 1], x: [-3, 3, 0.1, 1.5] },
        sim: R`Take $f(x) = ax + b$ and $g(x) = x^2 + c$. Feed $x$ into $g$, then feed what comes out into $f$. Compare with the formula $fg(x) = ax^2 + (ac + b)$, found by putting $g(x)$ in place of $x$ in $f$.`,
        a: R`$x$ through $g$, then $f$`, b: R`$fg(x) = ax^2 + ac + b$`,
        run: (v) => {
          const f = (x) => v.a * x + v.b, g = (x) => x * x + v.c, fg = (x) => v.a * x * x + v.a * v.c + v.b, gf = (x) => g(f(x));
          return { a: f(g(v.x)), b: fg(v.x),
            note: R`The other order, $gf(${v.x})$, is ${(+gf(v.x).toFixed(4))}: ${Math.abs(gf(v.x) - fg(v.x)) < 1e-9 ? 'the same here, by chance' : 'different, so the order matters'}.`,
            fig: { x: [-3.5, 3.5], fns: [{ f: fg }, { f: gf, c: 2, d: true }], pts: [{ x: v.x, y: fg(v.x), l: 'fg' }, { x: v.x, y: gf(v.x), c: 2, l: 'gf' }] } };
        } }
    ]
  });
})();
