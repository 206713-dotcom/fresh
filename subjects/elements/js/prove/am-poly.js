/* Elements — Prove it simulations: Additional Mathematics 0606 · Factors of polynomials. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  /* long division of a polynomial (coefficients, highest power first) by another: [quotient, remainder] */
  const divide = (num, den) => {
    const r = num.slice(), q = [];
    while (r.length >= den.length) {
      const k = r[0] / den[0]; q.push(k);
      for (let i = 0; i < den.length; i++) r[i] -= k * den[i];
      r.shift();
    }
    return [q, r];
  };
  const poly = (c) => c.map((k, i) => ({ k, p: c.length - 1 - i })).filter((t) => t.k).map((t, i) => (t.k < 0 ? ' − ' : i ? ' + ' : '') + (Math.abs(t.k) !== 1 || !t.p ? +Math.abs(t.k).toFixed(4) : '') + (t.p ? 'x' + (t.p > 1 ? '^' + t.p : '') : '')).join('') || '0';
  EL.prove.add({
    'am-poly': [
      { v: { b: [-5, 5, 1, -3], c: [-5, 5, 1, 1], d: [-6, 6, 1, 4], a: [-3, 3, 1, 2] },
        sim: R`Divide $p(x) = 2x^3 + bx^2 + cx + d$ by $x - a$ with long division, term by term, and keep the remainder. The remainder theorem says it is just $p(a)$, with no division at all.`,
        a: 'Remainder from long division', b: R`$p(a)$`,
        run: (v) => {
          const P = [2, v.b, v.c, v.d], [q, r] = divide(P, [1, -v.a]), p = (x) => 2 * x ** 3 + v.b * x * x + v.c * x + v.d;
          return { a: r[0], b: p(v.a),
            note: R`Quotient $q(x) = ${poly(q)}$. ` + (Math.abs(p(v.a)) < 1e-9 ? R`$p(${v.a}) = 0$, so $x ${v.a < 0 ? '+' : '−'} ${Math.abs(v.a)}$ is a factor.` : ''),
            fig: { x: [-4, 4], y: [-40, 40], fns: [{ f: p }, { f: () => p(v.a), c: 5, d: true }], pts: [{ x: v.a, y: p(v.a), c: 2, l: '(a, r)' }] } };
        } }
    ]
  });
})();
