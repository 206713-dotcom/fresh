/* Elements — Prove it simulations: Cambridge IGCSE 0580 Core · Probability. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const fr = (a, b) => R`\frac{${a}}{${b}}`;
  /* within 4 standard errors of p for n trials */
  const near = (f, p, n) => Math.abs(f - p) <= 4 * Math.sqrt(p * (1 - p) / n) + 1e-12;
  EL.prove.add({
    'ic-prob': [
      { v: { r: [1, 10, 1, 3], o: [1, 10, 1, 7] },
        lab: { r: R`\text{red counters}`, o: R`\text{other counters}` },
        sim: R`A bag holds $r$ red counters and some others. Pick one at random $20\,000$ times, putting it back each time, and find the fraction of picks that are red. The rule counts instead: $\frac{\text{red counters}}{\text{all counters}}$.`,
        a: 'Fraction of 20 000 picks that are red', b: R`$\frac{\text{red}}{\text{all}}$`,
        run: (v, S) => {
          const n = v.r + v.o, f = S.mc(20000, () => Math.floor(S.rand() * n) < v.r), p = v.r / n;
          return { a: f, b: p, ok: near(f, p, 20000),
            note: R`$${Math.round(f * 20000)}$ red picks out of $20\,000$; the rule says $${fr(v.r, n)} = ${+p.toFixed(4)}$.`,
            fig: { x: [-1, 10], y: [-1, 2.2], axes: false, eq: true, circles: Array.from({ length: n }, (_, i) => ({ x: i % 10, y: 1 - Math.floor(i / 10) * 1.1, r: 0.4, c: i < v.r ? 2 : 5, fill: true })) } };
        }, mc: true, dp: 4 },
      { v: { k: [2, 12, 1, 9] },
        lab: { k: R`A: \text{ the two dice add up to at least}` },
        sim: R`Roll two dice $20\,000$ times and find the fraction of rolls in which $A$ does not happen. Then list the 36 outcomes to find the probability of $A$, and take it from 1.`,
        a: R`Fraction of rolls without $A$`, b: R`$1 - P(A)$`,
        run: (v, S) => {
          let cA = 0; const pts = [];
          for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) { const A = i + j >= v.k; if (A) cA++; pts.push({ x: i, y: j, r: 4, c: A ? 2 : 0 }); }
          const f = S.mc(20000, () => (1 + Math.floor(6 * S.rand())) + (1 + Math.floor(6 * S.rand())) < v.k), p = 1 - cA / 36;
          return { a: f, b: p, ok: near(f, p, 20000),
            note: R`$A$ is $${cA}$ of the $36$ outcomes (pink), so $P(A) = ${fr(cA, 36)}$ and $P(\text{not } A) = 1 - ${fr(cA, 36)} = ${fr(36 - cA, 36)}$.`,
            fig: { x: [0, 7], y: [0, 7], eq: true, pts, text: [{ x: 3.5, y: -0.6, s: 'first dice', c: 5 }] } };
        }, mc: true, dp: 4 },
      { v: { n: [10, 500, 10, 120], p: [0.05, 0.95, 0.05, 0.25] },
        lab: { n: R`\text{trials}`, p: R`\text{probability}` },
        sim: R`Do $n$ trials of an event with the given probability and count the successes. The relative frequency, $\frac{\text{successes}}{\text{trials}}$, estimates the probability. Repeat the whole experiment 200 times and average the counts: the expected frequency predicts $\text{trials} \times \text{probability}$.`,
        a: 'Average count over 200 experiments', b: R`$\text{trials} \times \text{probability}$`,
        run: (v, S) => {
          const runs = [];
          for (let k = 0; k < 200; k++) { let c = 0; for (let i = 0; i < v.n; i++) if (S.rand() < v.p) c++; runs.push(c); }
          const m = S.mean(runs), e = v.n * v.p, sd = Math.sqrt(v.n * v.p * (1 - v.p));
          return { a: m, b: e, ok: Math.abs(m - e) <= 3.5 * sd / Math.sqrt(200),
            note: R`The first experiment had $${runs[0]}$ successes: relative frequency $${fr(runs[0], v.n)} = ${(runs[0] / v.n).toFixed(3)}$, close to $${v.p}$. Single experiments ranged from $${Math.min(...runs)}$ to $${Math.max(...runs)}$.`,
            fig: { bars: { l: runs.slice(0, 8).map((x, i) => 'run ' + (i + 1)), a: runs.slice(0, 8), b: runs.slice(0, 8).map(() => e) } } };
        }, mc: true, dp: 2 }
    ],
    'ic-combined': [
      { v: { m: [2, 6, 1, 4], n: [2, 6, 1, 6], s: [2, 12, 1, 7] },
        lab: { m: R`\text{sides on spinner 1}`, n: R`\text{sides on spinner 2}`, s: R`\text{total wanted}` },
        sim: R`Spin two fair spinners, numbered from 1, $20\,000$ times and find the fraction of spins whose total is $s$. The sample space diagram lists every equally likely pair: count the cells with total $s$ and divide by all the cells.`,
        a: 'Fraction of 20 000 spins', b: R`$\frac{\text{cells wanted}}{\text{all cells}}$`,
        run: (v, S) => {
          let k = 0; const pts = [];
          for (let i = 1; i <= v.m; i++) for (let j = 1; j <= v.n; j++) { const w = i + j === v.s; if (w) k++; pts.push({ x: i, y: j, r: 4, c: w ? 2 : 5 }); }
          const f = S.mc(20000, () => 1 + Math.floor(v.m * S.rand()) + 1 + Math.floor(v.n * S.rand()) === v.s), p = k / (v.m * v.n);
          return { a: f, b: p, ok: near(f, p, 20000),
            note: R`$${k}$ of the $${v.m * v.n}$ cells have total $${v.s}$ (pink), so the probability is $${fr(k, v.m * v.n)}$.`,
            fig: { x: [0, 7], y: [0, 7], eq: true, pts, text: [{ x: 3.5, y: -0.6, s: 'spinner 1', c: 5 }] } };
        }, mc: true, dp: 4 },
      { v: { r: [1, 8, 1, 3], b: [1, 8, 1, 5] },
        lab: { r: R`\text{red}`, b: R`\text{blue}` },
        sim: R`A bag holds $r$ red and $b$ blue counters. Take one, put it back, then take another. List every equally likely ordered pair and count those that are red, then blue. The tree diagram multiplies along the branches: $P(\text{red}) \times P(\text{blue})$.`,
        a: 'Red then blue, counted', b: R`$P(\text{red}) \times P(\text{blue})$`,
        run: (v) => {
          const n = v.r + v.b; let k = 0;
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i < v.r && j >= v.r) k++;
          const pr = v.r / n, pb = v.b / n;
          return { a: k / (n * n), b: pr * pb, note: R`$${k}$ of the $${n * n}$ ordered pairs: $${fr(k, n * n)} = ${fr(v.r, n)} \times ${fr(v.b, n)}$. Blue then red is just as likely; for "one of each", add the two routes.`,
            fig: { x: [-0.5, 5], y: [-3, 3], axes: false,
              segs: [{ x1: 0, y1: 0, x2: 2, y2: 1.5, c: 1, w: 3 }, { x1: 0, y1: 0, x2: 2, y2: -1.5, c: 5 }, { x1: 2, y1: 1.5, x2: 4, y2: 2.25, c: 5 }, { x1: 2, y1: 1.5, x2: 4, y2: 0.75, c: 1, w: 3 }, { x1: 2, y1: -1.5, x2: 4, y2: -0.75, c: 5 }, { x1: 2, y1: -1.5, x2: 4, y2: -2.25, c: 5 }],
              text: [{ x: 0.9, y: 1.2, s: v.r + '/' + n, c: 1 }, { x: 0.9, y: -1.3, s: v.b + '/' + n, c: 5 }, { x: 3, y: 1.45, s: v.b + '/' + n, c: 1 }, { x: 2, y: 1.85, s: 'R' }, { x: 2, y: -1.95, s: 'B' }, { x: 4.4, y: 2.15, s: 'RR', c: 5 }, { x: 4.4, y: 0.65, s: 'RB', c: 1 }, { x: 4.4, y: -0.85, s: 'BR', c: 5 }, { x: 4.4, y: -2.35, s: 'BB', c: 5 }] } };
        }, tol: 1e-12 }
    ]
  });
})();
