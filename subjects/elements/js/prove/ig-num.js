/* Elements — Prove it simulations: Cambridge IGCSE 0580 · Number. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const n4 = (x) => String(+x.toFixed(4));
  const money = (x) => '£' + x.toFixed(2);
  /* numbers that are not perfect squares, for the surds */
  const NS = []; for (let n = 2; NS.length < 20; n++) if (Math.round(Math.sqrt(n)) ** 2 !== n) NS.push(n);
  EL.prove.add({
    'ig-types': [
      { v: { a: [2, 400, 1, 84], b: [2, 400, 1, 360] },
        sim: R`Find the HCF by listing every number that divides both $a$ and $b$, and the LCM by running through the multiples of $a$ until one is also a multiple of $b$. Then multiply them. The rule says $\text{HCF} \times \text{LCM} = a \times b$.`,
        a: 'HCF × LCM, found by listing', b: R`$a \times b$`,
        run: (v) => {
          const common = []; for (let d = 1; d <= Math.min(v.a, v.b); d++) if (v.a % d === 0 && v.b % d === 0) common.push(d);
          const hcf = common[common.length - 1]; let lcm = v.a; while (lcm % v.b) lcm += v.a;
          const dots = [];
          if (lcm / v.a <= 200) for (let m = v.a; m <= lcm; m += v.a) dots.push([m, 1, 0]);
          if (lcm / v.b <= 200) for (let m = v.b; m <= lcm; m += v.b) dots.push([m, 0, 1]);
          return { a: hcf * lcm, b: v.a * v.b,
            note: R`HCF $= ${hcf}$ (common factors: ${common.length > 12 ? common.slice(0, 12).join(', ') + ', …' : common.join(', ')}) and LCM $= ${lcm}$.`,
            fig: { x: [0, lcm * 1.05], y: [-1, 2], axes: false, dots, pts: [{ x: lcm, y: 0.5, c: 2, l: 'LCM' }], text: [{ x: lcm * 0.02, y: 1.5, s: 'multiples of a', c: 0, al: 'left' }, { x: lcm * 0.02, y: -0.5, s: 'multiples of b', c: 1, al: 'left' }] } };
        } },
      { v: { p: [2, 10, 1, 2], q: [2, 10, 1, 3], N: [20, 200, 10, 60] },
        sim: R`Let $A$ be the multiples of $p$ and $B$ the multiples of $q$, from 1 to $N$. Check every number and count those in $A$ or $B$. The rule adds $n(A)$ and $n(B)$, then takes away the overlap, which was counted twice.`,
        a: R`$n(A \cup B)$, counted`, b: R`$n(A) + n(B) - n(A \cap B)$`,
        run: (v) => {
          let u = 0, nA = 0, nB = 0, nAB = 0; const dots = [];
          for (let k = 1; k <= v.N; k++) {
            const a = k % v.p === 0, b = k % v.q === 0;
            if (a || b) u++; if (a) nA++; if (b) nB++; if (a && b) nAB++;
            dots.push([(k - 1) % 20, -Math.floor((k - 1) / 20), a && b ? 2 : a ? 0 : b ? 1 : 5]);
          }
          return { a: u, b: nA + nB - nAB, note: R`$n(A) = ${nA}$, $n(B) = ${nB}$ and $n(A \cap B) = ${nAB}$ (pink).`,
            fig: { x: [-1, 20], y: [-10, 1], axes: false, dots } };
        } }
    ],
    'ig-fdp': [
      { v: { k: [1, 3, 1, 2], d1: [0, 8, 1, 4], d2: [0, 9, 1, 5], d3: [0, 9, 1, 1] },
        lab: { k: R`\text{digits in the block}`, d1: R`\text{1st digit}`, d2: R`\text{2nd digit}`, d3: R`\text{3rd digit}` },
        sim: R`The repeating block is made of the first $k$ digits. Work out $\frac{\text{block}}{99\ldots9}$ by long division, digit by digit, and compare it with the block written out again and again.`,
        a: 'Long division of the fraction', b: 'The block repeated',
        run: (v) => {
          const blk = [v.d1, v.d2, v.d3].slice(0, v.k), num = +blk.join(''), den = 10 ** v.k - 1;
          let r = num, s = Math.floor(r / den) + '.'; r %= den;
          for (let i = 0; i < 12; i++) { r *= 10; s += Math.floor(r / den); r %= den; }
          let t = '0.'; while (t.length < 14) t += blk.join(''); t = t.slice(0, 14);
          const g = (a, b) => (b ? g(b, a % b) : a), h = g(num, den) || 1, pts = [];
          let ps = 0; for (let i = 1; i <= 4; i++) { ps += num / 10 ** (v.k * i); pts.push({ x: i, y: ps, c: 1, r: 3 }); }
          return { a: s + '…', b: t + '…', note: R`$\frac{${num}}{${den}}${h > 1 ? R` = \frac{${num / h}}{${den / h}}` : ''}$`,
            fig: { x: [0, 5], y: [0, 1], fns: [{ f: () => num / den, c: 0, d: true }], pts } };
        } },
      { v: { a: [1, 9, 1, 3], b: [1, 9, 1, 4], c: [1, 9, 1, 1], d: [1, 9, 1, 2] },
        sim: R`Search, halving the range each time, for the number $x$ that gives $\frac ab$ when it is multiplied by $\frac cd$: that is what $\frac ab \div \frac cd$ means. The rule says $x = \frac ab \times \frac dc$.`,
        a: 'The number found by searching', b: R`$\frac ab \times \frac dc$`,
        run: (v, S) => {
          const A = v.a / v.b, C = v.c / v.d, x = S.root((x) => x * C - A, 0, 100), segs = [];
          for (let i = 0; i < Math.min(40, Math.ceil(x)); i++) segs.push({ x1: i * C, y1: 0.4, x2: Math.min((i + 1) * C, x * C), y2: 0.4, c: i % 2 ? 3 : 1, w: 6 });
          return { a: x, b: A * v.d / v.c, note: R`So $${x.toFixed(3)}$ lots of $\frac{${v.c}}{${v.d}}$ fit into $\frac{${v.a}}{${v.b}}$.`,
            fig: { x: [-0.2, Math.max(A, 1) * 1.1], y: [-0.5, 1.5], segs: [{ x1: 0, y1: 1, x2: A, y2: 1, w: 6 }].concat(segs), text: [{ x: A / 2, y: 1.3, s: 'a/b' }, { x: C / 2, y: 0.05, s: 'c/d', c: 1 }] } };
        }, tol: 1e-9 }
    ],
    'ig-stdform': [
      { v: { a: [2, 100, 1, 27], m: [1, 5, 1, 2], n: [2, 5, 1, 3] },
        sim: R`Find the $n$th root of $a$ by searching for the number that gives $a$ when multiplied by itself $n$ times, then multiply that root by itself $m$ times. The rule says this is $a^{\frac mn}$.`,
        a: R`$\left(\sqrt[n]{a}\right)^m$, by searching`, b: R`$a^{\frac mn}$`,
        run: (v, S) => {
          const pw = (t, k) => { let p = 1; for (let i = 0; i < k; i++) p *= t; return p; };
          const t = S.root((t) => pw(t, v.n) - v.a, 0, v.a), val = pw(t, v.m);
          return { a: val, b: Math.pow(v.a, v.m / v.n), note: R`The root is $\sqrt[${v.n}]{${v.a}} = ${t.toFixed(4)}$.`,
            fig: { x: [0, t * 1.5], y: [0, v.a * 1.6], fns: [{ f: (x) => pw(x, v.n), a: 0 }, { f: () => v.a, c: 5, d: true }], segs: [{ x1: t, y1: 0, x2: t, y2: v.a, c: 1, d: true }], pts: [{ x: t, y: v.a, c: 1 }] } };
        }, tol: 1e-9 },
      { v: { u: [1, 9.9, 0.1, 4.5], p: [-6, 6, 1, 3], w: [1, 9.9, 0.1, 6], q: [-6, 6, 1, -2] },
        sim: R`Multiply $u \times 10^{p}$ by $w \times 10^{q}$ as ordinary numbers, then move the decimal point one place at a time until one digit is left in front of it. The rule multiplies $u \times w$, adds the powers, and readjusts so that $1 \le A < 10$.`,
        a: 'Moving the point', b: 'Multiply, add the powers, readjust',
        run: (v) => {
          let x = v.u * 10 ** v.p * v.w * 10 ** v.q, n = 0;
          while (x >= 10) { x /= 10; n++; } while (x < 1) { x *= 10; n--; }
          let A = v.u * v.w, m = v.p + v.q; if (A >= 10) { A /= 10; m++; }
          const sf = (y, k) => R`$${+y.toPrecision(4)} \times 10^{${k}}$`;
          return { a: sf(x, n), b: sf(A, m), fig: { x: [0, 11], y: [-0.5, 1.5], axes: false, segs: [{ x1: 1, y1: 0.5, x2: 10, y2: 0.5, c: 5 }], pts: [{ x: 1, y: 0.5, c: 5, l: '1' }, { x: 10, y: 0.5, c: 5, l: '10' }, { x, y: 0.5, c: 1, r: 5, l: 'A' }] } };
        } }
    ],
    'ig-accuracy': [
      { v: { k: [10, 99, 1, 37], j: [0, 3, 1, 1] },
        lab: { k: R`\text{value in units}`, j: R`\text{unit: } 10, 1, 0.1, 0.01` },
        sim: R`A value is rounded to the nearest unit $u$. Try every number from one unit below to one unit above, in steps of $\frac{u}{1000}$, round each one, and keep those that give the value. The rule says they run from $x - \frac12u$ up to, but not including, $x + \frac12u$.`,
        a: 'Every number that rounds to it', b: R`$x \pm \frac12u$`,
        run: (v) => {
          const u = [10, 1, 0.1, 0.01][v.j], dp = [0, 0, 2, 3][v.j], fm = (i) => (i * u / 1000).toFixed(dp).replace(/\.?0+$/, '');
          let lo = null, hi = null;
          for (let i = v.k * 1000 - 1000; i <= v.k * 1000 + 1000; i++) if (Math.round(i / 1000) === v.k) { if (lo == null) lo = i; hi = i; }
          const x = fm(v.k * 1000), dots = [];
          for (let i = v.k * 1000 - 1000; i <= v.k * 1000 + 1000; i += 25) dots.push([i / 1000, 0, Math.round(i / 1000) === v.k ? 1 : 5]);
          return { a: R`$${fm(lo)} \le \text{value} < ${fm(hi + 1)}$`, b: R`$${fm(v.k * 1000 - 500)} \le \text{value} < ${fm(v.k * 1000 + 500)}$`,
            note: R`The rounded value is $${x}$. The largest number tried that still rounds to it is $${(hi * u / 1000).toFixed(dp + 3).replace(/\.?0+$/, '')}$; the next one, $${fm(hi + 1)}$, rounds up.`,
            fig: { x: [v.k - 1.1, v.k + 1.1], y: [-1, 1], axes: false, dots, pts: [{ x: v.k, y: 0, c: 2, l: x }, { x: lo / 1000, y: 0.3, c: 3, l: 'lower' }, { x: (hi + 1) / 1000, y: 0.3, c: 3, l: 'upper' }] } };
        } },
      { v: { a: [10, 99, 1, 50], b: [2, 20, 1, 8] },
        lab: { a: R`a \text{ (nearest 1)}`, b: R`b \text{ (nearest 1)}` },
        sim: R`$a$ and $b$ are both rounded to the nearest whole number. Try $201 \times 201$ pairs of possible true values and keep the largest $\frac ab$. The rule says the largest is the upper bound of $a$ over the lower bound of $b$.`,
        a: R`Largest $\frac ab$ of 40 401 tries`, b: R`$\frac{\text{UB of } a}{\text{LB of } b}$`,
        run: (v) => {
          let mx = -Infinity, at = null;
          for (let i = 0; i <= 200; i++) { const x = v.a - 0.5 + i / 200; for (let j = 0; j <= 200; j++) { const y = v.b - 0.5 + j / 200, q = x / y; if (q > mx) { mx = q; at = [x, y]; } } }
          return { a: mx, b: (v.a + 0.5) / (v.b - 0.5),
            note: R`The largest comes at $a = ${at[0]}$, $b = ${at[1]}$. (The true values never quite reach the upper bound, but they get as close as you like.)`,
            fig: { x: [v.a - 1, v.a + 1], y: [v.b - 1, v.b + 1], polys: [{ p: [[v.a - 0.5, v.b - 0.5], [v.a + 0.5, v.b - 0.5], [v.a + 0.5, v.b + 0.5], [v.a - 0.5, v.b + 0.5]], fill: true }],
              pts: [{ x: v.a, y: v.b, c: 5, l: '(a, b)' }, { x: at[0], y: at[1], c: 1, l: 'largest a ÷ b' }] } };
        }, tol: 1e-9 }
    ],
    'ig-ratio': [
      { v: { p: [1, 9, 1, 3], q: [1, 9, 1, 5], m: [10, 500, 5, 120] },
        lab: { p: R`\text{your parts}`, q: R`\text{their parts}`, m: R`\text{amount (£)}` },
        sim: R`Share $£m$ in the ratio $p : q$ by dealing it out a penny at a time: $p$ pennies to you, $q$ to them, round after round. The formula says your share is $\frac{p}{p + q} \times m$.`,
        a: 'Your share, dealt in pennies', b: R`$\frac{p}{p + q} \times m$`,
        run: (v) => {
          let left = Math.round(v.m * 100), you = 0, them = 0;
          while (left >= v.p + v.q) { you += v.p; them += v.q; left -= v.p + v.q; }
          const extra = Math.min(left, Math.round(left * v.p / (v.p + v.q))); you += extra; them += left - extra;
          const f = v.p / (v.p + v.q) * v.m;
          return { a: you / 100, b: f, ok: Math.abs(you / 100 - f) <= 0.01,
            note: R`Dealing in whole pennies can be out by at most 1p. They get ${money(them / 100)}.`,
            fig: { bars: { l: ['you', 'them'], a: [you / 100, them / 100], b: [f, v.m - f] } } };
        }, dp: 2 },
      { v: { v1: [20, 120, 5, 60], d1: [10, 200, 10, 60], v2: [20, 120, 5, 100], d2: [10, 200, 10, 100] },
        lab: { v1: R`v_1 \text{ (km/h)}`, d1: R`d_1 \text{ (km)}`, v2: R`v_2 \text{ (km/h)}`, d2: R`d_2 \text{ (km)}` },
        sim: R`A car drives $d_1$ km at $v_1$ km/h, then $d_2$ km at $v_2$ km/h. Step the journey forward in moments of $0.0001$ hours, read the speedometer at each one, and average the readings. The formula says average speed $= \frac{\text{total distance}}{\text{total time}}$.`,
        a: 'Average of the speedometer', b: R`$\frac{\text{total distance}}{\text{total time}}$`,
        run: (v) => {
          const dt = 1e-4, D = v.d1 + v.d2; let x = 0, sum = 0, n = 0; const path = [[0, 0]];
          while (x < D) { const sp = x < v.d1 ? v.v1 : v.v2; sum += sp; n++; x += sp * dt; if (n % 200 === 0) path.push([n * dt, x]); }
          path.push([n * dt, D]);
          const T = v.d1 / v.v1 + v.d2 / v.v2;
          return { a: sum / n, b: D / T, ok: Math.abs(sum / n - D / T) <= (Math.abs(v.v1 - v.v2) + Math.max(v.v1, v.v2)) * dt / T,
            note: R`Readings every $0.0001$ h give the average to within a step's worth. The mean of the two speeds, $${(v.v1 + v.v2) / 2}$ km/h, is not the average speed: the car spends longer at the slower one.`,
            fig: { x: [0, T * 1.05], polys: [{ p: path, open: true }], segs: [{ x1: 0, y1: 0, x2: T, y2: D, c: 1, d: true }], text: [{ x: T * 0.3, y: D * 0.9, s: 'distance against time', c: 4 }] } };
        }, dp: 3 }
    ],
    'ig-percent': [
      { v: { P: [10, 500, 10, 80], r: [1, 90, 1, 15], s: [-1, 1, 2, 1] },
        lab: { r: 'r', s: R`\text{up } (1) \text{ or down } (-1)` },
        sim: R`Cut the original amount into 100 equal pieces of $1\%$ each, and add (or take away) $r$ of them, one at a time. The formula does it in one go: multiply by $1 \pm \frac{r}{100}$.`,
        a: R`Adding $1\%$ pieces one by one`, b: R`$\text{original} \times \left(1 \pm \frac{r}{100}\right)$`,
        run: (v) => {
          const piece = v.P / 100; let x = v.P; for (let i = 0; i < v.r; i++) x += v.s * piece;
          const m = 1 + v.s * v.r / 100;
          return { a: x, b: v.P * m, note: R`The multiplier is $${m.toFixed(2)}$.`,
            fig: { bars: { l: ['original', 'new'], a: [v.P, x], b: [v.P, v.P * m] } } };
        }, tol: 1e-9, dp: 2 },
      { v: { o: [10, 500, 5, 80], n: [10, 500, 5, 100] },
        lab: { o: R`\text{original}`, n: R`\text{new}` },
        sim: R`Search, halving each time, for the percentage $r$ that turns the original into the new amount. The formula divides the change by the original: $\frac{\text{new} - \text{original}}{\text{original}} \times 100$.`,
        a: 'The percentage found by searching', b: 'The formula',
        run: (v, S) => {
          const r = S.root((r) => v.o * (1 + r / 100) - v.n, -100, 10000);
          return { a: r, b: (v.n - v.o) / v.o * 100, note: R`Dividing by the new amount instead would give $${((v.n - v.o) / v.n * 100).toFixed(2)}\%$: wrong.`,
            fig: { bars: { l: ['original', 'new'], a: [v.o, v.n], b: [v.o, v.o * (1 + r / 100)] } } };
        }, tol: 1e-9, dp: 2 },
      { v: { P: [100, 5000, 100, 1000], R: [0.5, 10, 0.5, 4], T: [1, 20, 1, 5] },
        sim: R`Run a savings account month by month: each month it pays $\frac{R}{12}\%$ of the original $P$ (never of the interest). Add up the payments. The formula says the total is $\frac{PRT}{100}$.`,
        a: 'Interest added month by month', b: R`$\frac{PRT}{100}$`,
        run: (v) => {
          let I = 0; const pts = [{ x: 0, y: v.P, r: 2 }];
          for (let k = 1; k <= 12 * v.T; k++) { I += v.P / 100 * v.R / 12; if (k % 12 === 0) pts.push({ x: k / 12, y: v.P + I, r: 3 }); }
          return { a: I, b: v.P * v.R * v.T / 100, note: R`Compound interest would have paid $${(v.P * ((1 + v.R / 100) ** v.T - 1)).toFixed(2)}$ (gold).`,
            fig: { x: [0, v.T * 1.05], fns: [{ f: (t) => v.P * (1 + v.R / 100) ** t, c: 1, a: 0, d: true }], pts } };
        }, tol: 1e-9, dp: 2 }
    ],
    'ig-growth': [
      { v: { P: [100, 5000, 100, 1000], r: [1, 20, 0.5, 5], n: [1, 30, 1, 10], s: [-1, 1, 2, 1] },
        lab: { s: R`\text{growth } (1) \text{ or decay } (-1)` },
        sim: R`Step through the periods one at a time, each time working out $r\%$ of the amount you have now and adding it (or taking it away). The formula does all $n$ steps at once: $P\left(1 \pm \frac{r}{100}\right)^n$.`,
        a: 'Stepped period by period', b: R`$P\left(1 \pm \frac{r}{100}\right)^n$`,
        run: (v) => {
          let A = v.P; const pts = [{ x: 0, y: A, r: 3 }];
          for (let k = 1; k <= v.n; k++) { A += v.s * A * v.r / 100; pts.push({ x: k, y: A, r: 3, c: 1 }); }
          const m = 1 + v.s * v.r / 100;
          return { a: A, b: v.P * Math.pow(m, v.n), fig: { x: [0, v.n * 1.05], fns: [{ f: (t) => v.P * Math.pow(m, t), a: 0 }], pts } };
        }, tol: 1e-9, dp: 2 }
    ],
    'ig-surds': [
      { v: { a: [1, 50, 1, 8], b: [1, 50, 1, 18] },
        sim: R`Find $\sqrt{ab}$ by searching, halving each time, for the number whose square is $ab$. Compare it with $\sqrt a \times \sqrt b$. The square and the rectangle have the same area.`,
        a: R`$\sqrt{ab}$, by searching`, b: R`$\sqrt a \times \sqrt b$`,
        run: (v, S) => {
          const t = S.root((t) => t * t - v.a * v.b, 0, v.a * v.b + 1);
          return { a: t, b: Math.sqrt(v.a) * Math.sqrt(v.b), note: R`But $\sqrt{a + b} = ${Math.sqrt(v.a + v.b).toFixed(3)}$, while $\sqrt a + \sqrt b = ${(Math.sqrt(v.a) + Math.sqrt(v.b)).toFixed(3)}$: no rule for $+$.`,
            fig: { eq: true, axes: false, polys: [{ p: [[0, 0], [v.a, 0], [v.a, v.b], [0, v.b]], fill: true }, { p: [[0, 0], [-t, 0], [-t, t], [0, t]], c: 1, fill: true }], text: [{ x: v.a / 2, y: v.b / 2, s: 'a × b' }, { x: -t / 2, y: t / 2, s: '√(ab)²', c: 1 }] } };
        }, tol: 1e-9 },
      { v: { a: [1, 9, 1, 3], k: [0, 19, 1, 3] },
        lab: { k: R`\text{which } b \text{ (not a square)}` },
        sim: R`Work out $\frac{1}{a + \sqrt b}$ directly, finding $\sqrt b$ by searching. Then multiply the top and bottom by the conjugate $a - \sqrt b$: the bottom becomes $a^2 - b$, with no surd. Both give the same number.`,
        a: R`$\frac{1}{a + \sqrt b}$, worked out directly`, b: R`$\frac{a - \sqrt b}{a^2 - b}$`,
        run: (v, S) => {
          const b = NS[v.k], rb = S.root((t) => t * t - b, 0, b), direct = 1 / (v.a + rb);
          return { a: direct, b: (v.a - Math.sqrt(b)) / (v.a * v.a - b), note: R`Here $b = ${b}$, so the new bottom is $${v.a}^2 - ${b} = ${v.a * v.a - b}$.`,
            fig: { bars: { l: ['1 ÷ (a + √b)'], a: [direct], b: [(v.a - Math.sqrt(b)) / (v.a * v.a - b)] } } };
        }, tol: 1e-9 }
    ]
  });
})();
