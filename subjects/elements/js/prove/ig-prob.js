/* Elements — Prove it simulations: Cambridge IGCSE 0580 · Probability. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const fr = (a, b) => R`\frac{${a}}{${b}}`;
  EL.prove.add({
    'ig-prob': [
      { v: { n: [10, 500, 10, 120], p: [0.05, 0.95, 0.05, 0.25] },
        lab: { p: R`P(A)` },
        sim: R`Do $n$ trials in which $A$ happens with probability $P(A)$ and count how often it happens. Repeat the whole experiment 200 times and average the counts. The formula predicts $n \times P(A)$.`,
        a: 'Average count over 200 runs', b: R`$n \times P(A)$`,
        run: (v, S) => {
          const runs = [];
          for (let k = 0; k < 200; k++) { let c = 0; for (let i = 0; i < v.n; i++) if (S.rand() < v.p) c++; runs.push(c); }
          const m = S.mean(runs), e = v.n * v.p, sd = Math.sqrt(v.n * v.p * (1 - v.p));
          return { a: m, b: e, ok: Math.abs(m - e) <= 3.5 * sd / Math.sqrt(200),
            note: R`Single runs ranged from $${Math.min(...runs)}$ to $${Math.max(...runs)}$: the real count varies around $${+e.toFixed(2)}$, and the average settles on it.`,
            fig: { bars: { l: runs.slice(0, 8).map((x, i) => 'run ' + (i + 1)), a: runs.slice(0, 8), b: runs.slice(0, 8).map(() => e) } } };
        }, mc: true, dp: 2 },
      { v: { p: [0.05, 0.95, 0.05, 0.3], n: [100, 5000, 100, 1000] },
        lab: { p: R`\text{true } P(\text{six})`, n: R`\text{trials}` },
        sim: R`Roll a biased dice $n$ times and keep a running count of sixes. The relative frequency, $\frac{\text{sixes}}{\text{rolls}}$, wobbles at first and then settles towards the true probability.`,
        a: 'Relative frequency', b: 'True probability',
        run: (v, S) => {
          let k = 0; const path = [];
          for (let i = 1; i <= v.n; i++) { if (S.rand() < v.p) k++; if (i % Math.max(1, Math.floor(v.n / 200)) === 0 || i === v.n) path.push([i, k / i]); }
          const rf = k / v.n, sd = Math.sqrt(v.p * (1 - v.p) / v.n);
          return { a: rf, b: v.p, ok: Math.abs(rf - v.p) <= 3.5 * sd,
            note: R`$${k}$ sixes in $${v.n}$ rolls. With $${v.n}$ rolls the estimate is usually within $${(2 * sd).toFixed(3)}$ of the truth; more trials make it closer.`,
            fig: { x: [0, v.n], y: [0, 1], polys: [{ p: path, open: true }], segs: [{ x1: 0, y1: v.p, x2: v.n, y2: v.p, c: 1, d: true }] } };
        }, mc: true, dp: 3 },
      { v: { n: [1, 5, 1, 4], t: [1, 3, 1, 1] },
        lab: { n: R`\text{rolls}`, t: R`\text{winning faces}` },
        sim: R`Roll a dice $n$ times; a roll wins if it shows one of the top $t$ faces. List every possible sequence of rolls and count those with at least one win. Then use $P(\text{at least one}) = 1 - P(\text{none})$.`,
        a: R`$P(\text{at least one})$, by listing`, b: R`$1 - P(\text{none})$`,
        run: (v) => {
          const N = 6 ** v.n; let k = 0;
          for (let c = 0; c < N; c++) { let x = c, win = false; for (let i = 0; i < v.n; i++) { if (x % 6 >= 6 - v.t) win = true; x = Math.floor(x / 6); } if (win) k++; }
          const none = ((6 - v.t) / 6) ** v.n;
          return { a: k / N, b: 1 - none, note: R`$${k}$ of the $${N}$ sequences have a win. $P(\text{none}) = \left(${fr(6 - v.t, 6)}\right)^{${v.n}}$.`,
            fig: { bars: { l: ['at least one', 'none'], a: [k / N, (N - k) / N], b: [1 - none, none] } } };
        }, tol: 1e-12 }
    ],
    'ig-combined': [
      { v: { r1: [1, 9, 1, 4], r2: [1, 7, 1, 3] },
        lab: { r1: R`\text{red in bag 1 (of 10)}`, r2: R`\text{red in bag 2 (of 8)}` },
        sim: R`Take one ball from each of two bags. List all $10 \times 8 = 80$ equally likely pairs and count those where both are red. The rule for independent events multiplies: $P(\text{red}) \times P(\text{red})$.`,
        a: 'Both red, counted', b: R`$P(A) \times P(B)$`,
        run: (v) => {
          let k = 0; const pts = [];
          for (let i = 0; i < 10; i++) for (let j = 0; j < 8; j++) { const a = i < v.r1, b = j < v.r2; if (a && b) k++; pts.push({ x: i, y: j, r: 4, c: a && b ? 2 : a ? 0 : b ? 1 : 5 }); }
          return { a: k / 80, b: (v.r1 / 10) * (v.r2 / 8), note: R`$${k}$ of the $80$ pairs are both red (pink): $${fr(k, 80)} = ${fr(v.r1, 10)} \times ${fr(v.r2, 8)}$.`,
            fig: { x: [-1, 10], y: [-1, 8], axes: false, pts, text: [{ x: 4.5, y: -0.8, s: 'ball from bag 1', c: 5 }] } };
        }, tol: 1e-12 },
      { v: { r: [1, 8, 1, 3], s: [1, 8, 1, 5] },
        lab: { r: R`\text{red}`, s: R`\text{blue}` },
        sim: R`Take two balls, without replacement, from a bag of $r$ red and $s$ blue. List every ordered pair and count those with one of each colour. The tree diagram adds the two branches that give it: $P(RB) + P(BR)$.`,
        a: 'One of each, counted', b: R`$P(RB) + P(BR)$`,
        run: (v) => {
          const n = v.r + v.s; let k = 0;
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && (i < v.r) !== (j < v.r)) k++;
          const rb = v.r / n * v.s / (n - 1), br = v.s / n * v.r / (n - 1);
          return { a: k / (n * (n - 1)), b: rb + br, note: R`$${k}$ of the $${n * (n - 1)}$ ordered pairs. $P(RB) = ${fr(v.r, n)} \times ${fr(v.s, n - 1)}$ and $P(BR) = ${fr(v.s, n)} \times ${fr(v.r, n - 1)}$.`,
            fig: { x: [-0.5, 5], y: [-3, 3], axes: false,
              segs: [{ x1: 0, y1: 0, x2: 2, y2: 1.5, c: 5 }, { x1: 0, y1: 0, x2: 2, y2: -1.5, c: 5 }, { x1: 2, y1: 1.5, x2: 4, y2: 2.25, c: 5 }, { x1: 2, y1: 1.5, x2: 4, y2: 0.75, c: 1, w: 3 }, { x1: 2, y1: -1.5, x2: 4, y2: -0.75, c: 1, w: 3 }, { x1: 2, y1: -1.5, x2: 4, y2: -2.25, c: 5 }],
              text: [{ x: 2, y: 1.85, s: 'R' }, { x: 2, y: -1.95, s: 'B' }, { x: 4.4, y: 2.15, s: 'RR', c: 5 }, { x: 4.4, y: 0.65, s: 'RB', c: 1 }, { x: 4.4, y: -0.85, s: 'BR', c: 1 }, { x: 4.4, y: -2.35, s: 'BB', c: 5 }] } };
        }, tol: 1e-12 }
    ],
    'ig-condprob': [
      { v: { k: [2, 12, 1, 9], m: [1, 6, 1, 4] },
        lab: { k: R`A: \text{ sum at least}`, m: R`B: \text{ first dice at least}` },
        sim: R`Roll two dice $20\,000$ times. Throw away every roll where $B$ did not happen, and find the fraction of the rest in which $A$ happened. The formula counts the 36 outcomes instead: $\frac{n(A \cap B)}{n(B)}$.`,
        a: R`Fraction of the $B$ rolls with $A$`, b: R`$\frac{n(A \cap B)}{n(B)}$`,
        run: (v, S) => {
          let nB = 0, nAB = 0, cB = 0, cAB = 0; const pts = [];
          for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) { const A = i + j >= v.k, B = i >= v.m; if (B) cB++; if (A && B) cAB++; pts.push({ x: i, y: j, r: 4, c: A && B ? 2 : B ? 0 : 5 }); }
          for (let t = 0; t < 20000; t++) { const i = 1 + Math.floor(6 * S.rand()), j = 1 + Math.floor(6 * S.rand()); if (i >= v.m) { nB++; if (i + j >= v.k) nAB++; } }
          const a = nAB / nB, b = cAB / cB;
          return { a, b, ok: Math.abs(a - b) <= 4 * Math.sqrt(b * (1 - b) / nB) + 1e-12,
            note: R`$B$ happened in $${nB}$ rolls, and $A$ in $${nAB}$ of those. Counting: $${fr(cAB, cB)}$ (pink out of pink and blue).`,
            fig: { x: [0, 7], y: [0, 7], eq: true, pts, text: [{ x: 3.5, y: -0.6, s: 'first dice', c: 5 }] } };
        }, mc: true, dp: 3 }
    ]
  });
})();
