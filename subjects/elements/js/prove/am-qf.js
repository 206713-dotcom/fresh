/* Elements — Prove it simulations: Additional Mathematics 0606 · Quadratic functions. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  /* the lowest point of f between a and b (golden-section search) */
  const gold = (f, a, b) => { const g = (Math.sqrt(5) - 1) / 2; let c = b - g * (b - a), d = a + g * (b - a), fc = f(c), fd = f(d); for (let i = 0; i < 90; i++) { if (fc < fd) { b = d; d = c; fd = fc; c = b - g * (b - a); fc = f(c); } else { a = c; c = d; fc = fd; d = a + g * (b - a); fd = f(d); } } return (a + b) / 2; };
  const num = (x) => (Math.abs(x) < 5e-5 ? 0 : x).toFixed(3).replace('-', '−');
  EL.prove.add({
    'am-quad': [
      { v: { a: [0.5, 3, 0.5, 2], b: [-12, 12, 1, -12], c: [-10, 10, 1, 5] },
        sim: R`Search along $y = ax^2 + bx + c$ for its lowest point, narrowing in on it step by step. Completing the square, $a(x + p)^2 + q$ with $p = \frac{b}{2a}$ and $q = c - \frac{b^2}{4a}$, says the lowest point is $(-p, q)$.`,
        a: 'Lowest value found by searching', b: R`$q$ from the completed square`,
        run: (v) => {
          const f = (x) => v.a * x * x + v.b * x + v.c, xm = gold(f, -20, 20), p = v.b / (2 * v.a), q = v.c - v.b * v.b / (4 * v.a);
          return { a: f(xm), b: q, ok: Math.abs(f(xm) - q) < 1e-9 * Math.max(1, Math.abs(q)) && Math.abs(xm + p) < 1e-6,
            note: R`The search stops at $x = ${xm.toFixed(4)}$; the formula says $-p = ${(-p).toFixed(4)}$. So $${v.a}x^2 ${v.b < 0 ? '-' : '+'} ${Math.abs(v.b)}x ${v.c < 0 ? '-' : '+'} ${Math.abs(v.c)} = ${v.a}(x ${p < 0 ? '-' : '+'} ${+Math.abs(p).toFixed(4)})^2 ${q < 0 ? '-' : '+'} ${+Math.abs(q).toFixed(4)}$.`,
            fig: { x: [-p - 5, -p + 5], y: [q - 2, q + 20], fns: [{ f }], segs: [{ x1: -p, y1: q - 2, x2: -p, y2: q + 20, c: 5, d: true }], pts: [{ x: xm, y: f(xm), c: 2, l: '(−p, q)' }] } };
        } },
      { v: { al: [-5, 2, 0.5, -1], be: [2.5, 6, 0.5, 3] },
        lab: { al: R`\alpha`, be: R`\beta` },
        sim: R`Test every $x$ from $-10$ to $10$ in steps of $0.01$ to see where $(x - \alpha)(x - \beta) > 0$, and pin down where each stretch ends. The rule says: $x < \alpha$ or $x > \beta$, outside the roots.`,
        a: 'Where it is true, by testing', b: R`$x < \alpha$ or $x > \beta$`,
        run: (v, S) => {
          const f = (x) => (x - v.al) * (x - v.be), runs = [];
          let st = null, prev = -10;
          for (let i = 0; i <= 2000; i++) {
            const x = -10 + i * 0.01, h = f(x) > 0;
            if (h && st == null) st = !i ? -Infinity : f(prev) === 0 ? prev : S.root(f, prev, x);
            if (!h && st != null) { runs.push([st, S.root(f, prev, x)]); st = null; }
            prev = x;
          }
          if (st != null) runs.push([st, Infinity]);
          const show = (r) => (r[0] === -Infinity ? 'x < ' + num(r[1]) : r[1] === Infinity ? 'x > ' + num(r[0]) : num(r[0]) + ' < x < ' + num(r[1]));
          return { a: runs.map(show).join(' or '), b: 'x < ' + num(v.al) + ' or x > ' + num(v.be),
            fig: { x: [-7, 8], y: [-15, 20], fns: [{ f }], segs: runs.map((r) => ({ x1: Math.max(-7, r[0]), y1: 0, x2: Math.min(8, r[1]), y2: 0, c: 3, w: 5 })), pts: [{ x: v.al, y: 0, c: 2 }, { x: v.be, y: 0, c: 2 }] } };
        } }
    ],
    'am-disc': [
      { v: { a: [0.5, 3, 0.5, 1], b: [-6, 6, 1, 4], c: [-5, 5, 1, 2] },
        sim: R`Search for the lowest point of $y = ax^2 + bx + c$. Its height $q$ decides how many times the curve meets the $x$-axis. The discriminant is $-4a$ times that height, so it gives the same answer without drawing: $b^2 - 4ac$.`,
        a: R`$-4a \times$ lowest height, measured`, b: R`$\Delta = b^2 - 4ac$`,
        run: (v) => {
          const f = (x) => v.a * x * x + v.b * x + v.c, xm = gold(f, -20, 20), q = f(xm), D = v.b * v.b - 4 * v.a * v.c;
          const n = Math.abs(q) < 1e-9 ? 1 : q < 0 ? 2 : 0;
          return { a: -4 * v.a * q, b: D,
            note: R`The lowest point is at height ${num(q)}, so the curve meets the axis ${['nowhere', 'once (it touches)', 'twice'][n]}: $\Delta ${D > 0 ? '> 0' : D < 0 ? '< 0' : '= 0'}$, ${['no real roots', 'equal roots', 'two real roots'][n]}.`,
            fig: { x: [xm - 5, xm + 5], y: [Math.min(-3, q - 2), Math.max(8, q + 10)], fns: [{ f }], segs: [{ x1: xm, y1: 0, x2: xm, y2: q, c: 1, d: true }], pts: [{ x: xm, y: q, c: 2, l: 'q' }] } };
        }, tol: 1e-8 }
    ]
  });
})();
