/* Elements — Prove it simulations: Additional Mathematics 0606 · Series. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  EL.prove.add({
    'am-binom': [
      { v: { n: [1, 8, 1, 5], r: [0, 8, 1, 2], a: [-3, 3, 1, 2], b: [-3, 3, 1, -1] },
        sim: R`Multiply out $(a + bx)^n$ the long way: from each of the $n$ brackets pick either $a$ or $bx$, in all $2^n$ possible ways, and add up the products. Read off the term in $x^r$ and compare with $ {}^nC_r\,a^{n - r}\,b^r$.`,
        a: R`Coefficient of $x^r$, multiplied out`, b: R`$ {}^nC_r\,a^{n-r}\,b^r$`,
        run: (v, S) => {
          const n = v.n, r = Math.min(v.r, n), co = new Array(n + 1).fill(0);
          for (let m = 0; m < 1 << n; m++) { let p = 1, k = 0; for (let i = 0; i < n; i++) if (m >> i & 1) { p *= v.b; k++; } else p *= v.a; co[k] += p; }
          const term = (k) => S.nCr(n, k) * Math.pow(v.a, n - k) * Math.pow(v.b, k);
          return { a: co[r], b: term(r),
            note: (v.r > n ? R`There is no $x^{${v.r}}$ term in a power $${n}$ expansion, so $r = ${r}$ here. ` : '') + R`$${S.nCr(n, r)}$ of the $${1 << n}$ choices give $x^{${r}}$. The bars show the size of each coefficient; a minus sign marks a negative one.`,
            fig: { bars: { l: S.range(0, n).map((k) => (co[k] < 0 ? '−' : '') + 'x^' + k), a: co.map(Math.abs), b: S.range(0, n).map((k) => Math.abs(term(k))) } } };
        } }
    ],
    'am-apgp': [
      { v: { n: [1, 40, 1, 10], a: [-10, 10, 0.5, 3], d: [-3, 3, 0.5, 2] },
        sim: R`Write out the first $n$ terms $a, a + d, a + 2d, \ldots$ and add them one at a time. The formula says the total is $\frac n2\left[2a + (n - 1)d\right]$.`,
        a: 'Terms added one by one', b: R`$\frac n2[2a + (n-1)d]$`,
        run: (v) => {
          let s = 0, t = v.a; const cols = [];
          for (let i = 0; i < v.n; i++) { s += t; cols.push({ p: [[i, 0], [i + 0.85, 0], [i + 0.85, t], [i, t]], fill: true, c: t < 0 ? 2 : 0 }); t += v.d; }
          return { a: s, b: v.n / 2 * (2 * v.a + (v.n - 1) * v.d),
            note: R`The last term is $l = ${v.a + (v.n - 1) * v.d}$, and $\frac n2(a + l)$ gives the same total.`,
            fig: { x: [-1, v.n + 1], polys: cols } };
        } },
      { v: { a: [-5, 5, 0.5, 3], r: [-0.95, 0.95, 0.05, 0.5], n: [1, 30, 1, 8] },
        sim: R`Write out $a, ar, ar^2, \ldots$ and add the first $n$ terms one at a time, then keep going to 2000 terms. The formulas say $S_n = \frac{a(1 - r^n)}{1 - r}$ and, as $-1 < r < 1$ here, the total settles at $S_\infty = \frac{a}{1 - r}$.`,
        a: R`$S_n$, terms added one by one`, b: R`$\frac{a(1 - r^n)}{1 - r}$`,
        run: (v) => {
          let s = 0, t = v.a, sn = 0; const pts = [];
          for (let i = 1; i <= 2000; i++) { s += t; t *= v.r; if (i === v.n) sn = s; if (i <= 30) pts.push({ x: i, y: s, c: i <= v.n ? 0 : 5, r: 3.5 }); }
          const SN = v.a * (1 - Math.pow(v.r, v.n)) / (1 - v.r), Si = v.a / (1 - v.r);
          return { a: sn, b: SN, ok: Math.abs(sn - SN) < 1e-9 * Math.max(1, Math.abs(SN)) && Math.abs(s - Si) < 1e-9 * Math.max(1, Math.abs(Si)),
            note: R`After 2000 terms the total is ${s.toFixed(6)}; $\frac{a}{1 - r} = ${Si.toFixed(6)}$.`,
            fig: { x: [0, 31], fns: [{ f: () => Si, c: 1, d: true }], pts } };
        } }
    ]
  });
})();
