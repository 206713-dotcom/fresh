/* Elements — Prove it simulations: Additional Mathematics 0606 · Permutations and combinations. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const LET = 'ABCDEFGHIJ'.split('');
  /* a picture listing the first few cases, in columns of text */
  const listFig = (cases, total) => {
    const show = cases.slice(0, 24), text = show.map((c, i) => ({ x: 1 + Math.floor(i / 8) * 3.2, y: 8 - (i % 8), s: c.join(''), c: 0, al: 'left' }));
    if (total > show.length) text.push({ x: 1, y: -0.6, s: `… and ${total - show.length} more`, c: 5, al: 'left' });
    return { x: [0, 10], y: [-1.5, 9], axes: false, text };
  };
  EL.prove.add({
    'am-perm': [
      { v: { n: [1, 7, 1, 5], r: [0, 7, 1, 3] },
        sim: R`List every arrangement of $r$ of the letters $A, B, C, \ldots$ (there are $n$ of them), in order, and count the list. The formula says there are $\frac{n!}{(n - r)!}$.`,
        a: 'Arrangements counted', b: R`$ {}^nP_r = \frac{n!}{(n-r)!}$`,
        run: (v, S) => {
          const r = Math.min(v.r, v.n), L = S.perms(LET.slice(0, v.n), r);
          return { a: L.length, b: S.fact(v.n) / S.fact(v.n - r),
            note: (v.r > v.n ? R`You cannot arrange more than $n$ letters, so $r = ${r}$ here. ` : '') + (r > 1 ? R`Order matters: ${L[0].join('')} and ${L[0].slice().reverse().join('')} count as different.` : r ? '' : R`There is one way to arrange nothing.`),
            fig: listFig(L, L.length) };
        } },
      { v: { n: [1, 10, 1, 6], r: [0, 10, 1, 3] },
        sim: R`List every selection of $r$ of the letters $A, B, C, \ldots$ (there are $n$ of them), taking no notice of order, and count the list. The formula says there are $\frac{n!}{r!\,(n - r)!}$.`,
        a: 'Selections counted', b: R`$ {}^nC_r = \frac{n!}{r!\,(n-r)!}$`,
        run: (v, S) => {
          const r = Math.min(v.r, v.n), L = S.combs(LET.slice(0, v.n), r);
          return { a: L.length, b: S.fact(v.n) / (S.fact(r) * S.fact(v.n - r)),
            note: (v.r > v.n ? R`You cannot choose more than $n$ letters, so $r = ${r}$ here. ` : '') + R`Each selection can be put in order in $${r}! = ${S.fact(r)}$ ways, so $ {}^nP_r = ${S.nPr(v.n, r)}$ is $${S.fact(r)}$ times as many.`,
            fig: listFig(L, L.length) };
        } }
    ]
  });
})();
