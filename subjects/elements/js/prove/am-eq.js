/* Elements — Prove it simulations: Additional Mathematics 0606 · Equations, inequalities and graphs. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  /* the lowest point of f between a and b (golden-section search) */
  const gold = (f, a, b) => { const g = (Math.sqrt(5) - 1) / 2; let c = b - g * (b - a), d = a + g * (b - a), fc = f(c), fd = f(d); for (let i = 0; i < 90; i++) { if (fc < fd) { b = d; d = c; fd = fc; c = b - g * (b - a); fc = f(c); } else { a = c; c = d; fc = fd; d = a + g * (b - a); fd = f(d); } } return (a + b) / 2; };
  /* every x in [lo, hi] where f(x) = 0, found by scanning n steps: where the sign changes, and where |f| touches 0 */
  const zeros = (S, f, lo, hi, n) => {
    const h = (hi - lo) / n, X = [], Y = [], out = [];
    for (let i = 0; i <= n; i++) { X.push(lo + i * h); Y.push(f(lo + i * h)); }
    for (let i = 0; i < n; i++) { if (Y[i] === 0) out.push(X[i]); else if (Y[i] * Y[i + 1] < 0) out.push(S.root(f, X[i], X[i + 1])); }
    for (let i = 1; i < n; i++) if (Math.abs(Y[i]) <= Math.abs(Y[i - 1]) && Math.abs(Y[i]) <= Math.abs(Y[i + 1])) { const x = gold((t) => Math.abs(f(t)), X[i - 1], X[i + 1]); if (Math.abs(f(x)) < 1e-9) out.push(x); }
    out.sort((p, q) => p - q);
    return out.filter((x, i) => !i || x - out[i - 1] > 1e-5);
  };
  const num = (x) => (Math.abs(x) < 5e-5 ? 0 : x).toFixed(3).replace('-', '−');
  const list = (xs) => (xs.length ? xs.map(num).join(', ') : 'none');
  EL.prove.add({
    'am-modulus': [
      { v: { p: [-2, 2, 1, 1], q: [-6, 4, 1, -2], k: [0.25, 5.75, 0.5, 2.25] },
        sim: R`Scan along the graph of $y = |f(x)|$ with $f(x) = x^2 + 2px + q$ and mark every $x$ where it meets the line $y = k$. Then solve the two equations $f(x) = k$ and $f(x) = -k$ with the quadratic formula: together they give the same list.`,
        a: 'Where the graphs meet, by scanning', b: R`Roots of $f = k$ and $f = -k$`,
        run: (v, S) => {
          const f = (x) => x * x + 2 * v.p * x + v.q, g = (x) => Math.abs(f(x)) - v.k;
          const found = zeros(S, g, -10, 10, 2000), sol = [];
          [v.k, -v.k].forEach((k) => { const D = v.p * v.p - v.q + k; if (D > 0) sol.push(-v.p - Math.sqrt(D), -v.p + Math.sqrt(D)); });
          sol.sort((x, y) => x - y);
          return { a: list(found), b: list(sol),
            note: R`$f(x) = -k$ has ${v.p * v.p - v.q - v.k > 0 ? 'two roots too: the curve dips below $-k$, and the modulus reflects that part up' : 'no roots here: $f(x)$ never goes down to $-k$'}.`,
            fig: { x: [-8, 8], y: [-2, 12], fns: [{ f: (x) => Math.abs(f(x)) }, { f, c: 5, d: true }, { f: () => v.k, c: 1 }], pts: found.map((x) => ({ x, y: v.k, c: 2 })) } };
        } },
      { v: { a: [-5, 5, 0.5, 2], b: [0.5, 6, 0.5, 3] },
        sim: R`Test every $x$ from $-15$ to $15$ in steps of $0.01$ to see where $|x - a| < b$ is true, then pin down the ends of that stretch. The rule says it is the single interval $a - b < x < a + b$.`,
        a: 'Where it is true, by testing', b: R`$a - b < x < a + b$`,
        run: (v, S) => {
          const holds = (x) => Math.abs(x - v.a) < v.b, g = (x) => Math.abs(x - v.a) - v.b, runs = [];
          let st = null, prev = -15;
          for (let i = 0; i <= 3000; i++) {
            const x = -15 + i * 0.01, h = holds(x);
            if (h && st == null) st = g(prev) === 0 ? prev : S.root(g, prev, x);
            if (!h && st != null) { runs.push([st, S.root(g, prev, x)]); st = null; }
            prev = x;
          }
          const show = (lo, hi) => num(lo) + ' < x < ' + num(hi);
          return { a: runs.map((r) => show(r[0], r[1])).join(' and '), b: show(v.a - v.b, v.a + v.b),
            fig: { x: [-12, 12], y: [-1, 10], fns: [{ f: (x) => Math.abs(x - v.a) }, { f: () => v.b, c: 1, d: true }],
              segs: runs.map((r) => ({ x1: r[0], y1: 0, x2: r[1], y2: 0, c: 3, w: 5 })), pts: [{ x: v.a - v.b, y: v.b, c: 2 }, { x: v.a + v.b, y: v.b, c: 2 }] } };
        } }
    ]
  });
})();
