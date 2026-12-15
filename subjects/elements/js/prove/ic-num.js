/* Elements — Prove it simulations: Cambridge IGCSE 0580 Core · Number. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const money = (x) => '£' + x.toFixed(2);
  const isPrime = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  /* primes [p, p, q, …] written as powers: 2^3 × 3^2 */
  const powers = (L) => { const c = {}; L.forEach((p) => { c[p] = (c[p] || 0) + 1; }); return '$' + Object.keys(c).map(Number).sort((x, y) => x - y).map((p) => (c[p] > 1 ? p + '^{' + c[p] + '}' : String(p))).join(R` \times `) + '$'; };
  /* the integer I times 10^p, written out exactly and cut to k significant figures */
  const sfStr = (I, p, k) => {
    let s = String(I);
    if (p >= 0) s += '0'.repeat(p); else { while (s.length <= -p) s = '0' + s; s = s.slice(0, s.length + p) + '.' + s.slice(s.length + p); }
    const dot = s.indexOf('.'); if (dot < 0) return s;
    let i = 0; while (s[i] === '0' || s[i] === '.') i++;
    let e = i, c = 0; while (e < s.length && c < k) { if (s[e] !== '.') c++; e++; }
    return e <= dot ? s.slice(0, dot) : s.slice(0, e);
  };
  EL.prove.add({
    'ic-types': [
      { v: { N: [4, 1000, 1, 72] },
        sim: R`Break $N$ into a factor tree by splitting it at random into two factors, again and again, until only primes are left (a prime is found by trying every divisor). Then do it the textbook way, dividing by the smallest prime that works each time. The answers match: every number has just one product of primes.`,
        a: 'Primes from a random factor tree', b: 'Dividing by the smallest prime',
        run: (v, S) => {
          const leaves = [], nodes = [], segs = [];
          let col = 0;
          const tree = (n, depth) => {
            const ds = []; for (let d = 2; d < n; d++) if (n % d === 0) ds.push(d);
            if (!ds.length) { const x = col++; leaves.push(n); nodes.push({ x, y: -depth, s: String(n), c: 1 }); return x; }
            const d = S.pick(ds), xa = tree(d, depth + 1), xb = tree(n / d, depth + 1), x = (xa + xb) / 2;
            segs.push({ x1: x, y1: -depth - 0.2, x2: xa, y2: -depth - 0.8, c: 5 }, { x1: x, y1: -depth - 0.2, x2: xb, y2: -depth - 0.8, c: 5 });
            nodes.push({ x, y: -depth, s: String(n), c: 4 }); return x;
          };
          tree(v.N, 0);
          const div = []; let m = v.N, p = 2; while (m > 1) { if (m % p === 0) { div.push(p); m /= p; } else p++; }
          const prod = leaves.reduce((s, x) => s * x, 1);
          return { a: powers(leaves), b: powers(div),
            note: isPrime(v.N) ? R`$${v.N}$ is prime: it has no factors except $1$ and itself.` : R`Multiplying back: $${leaves.slice().sort((x, y) => x - y).join(' \\times ')} = ${prod}$.`,
            fig: { x: [-1, Math.max(col, 3)], y: [-Math.max(...nodes.map((n) => -n.y)) - 0.6, 0.6], axes: false, segs, text: nodes.map((n) => ({ x: n.x, y: n.y - 0.1, s: n.s, c: n.c })) } };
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
    'ic-fdp': [
      { v: { a: [1, 9, 1, 3], b: [1, 9, 1, 4], c: [1, 9, 1, 1], d: [1, 9, 1, 2] },
        sim: R`Search, halving the range each time, for the number $x$ that gives $\frac ab$ when it is multiplied by $\frac cd$: that is what $\frac ab \div \frac cd$ means. The rule says $x = \frac ab \times \frac dc$.`,
        a: 'The number found by searching', b: R`$\frac ab \times \frac dc$`,
        run: (v, S) => {
          const A = v.a / v.b, C = v.c / v.d, x = S.root((x) => x * C - A, 0, 100), segs = [];
          for (let i = 0; i < Math.min(40, Math.ceil(x)); i++) segs.push({ x1: i * C, y1: 0.4, x2: Math.min((i + 1) * C, x * C), y2: 0.4, c: i % 2 ? 3 : 1, w: 6 });
          return { a: x, b: A * v.d / v.c, note: R`So $${x.toFixed(3)}$ lots of $\frac{${v.c}}{${v.d}}$ fit into $\frac{${v.a}}{${v.b}}$.`,
            fig: { x: [-0.2, Math.max(A, 1) * 1.1], y: [-0.5, 1.5], segs: [{ x1: 0, y1: 1, x2: A, y2: 1, w: 6 }].concat(segs), text: [{ x: A / 2, y: 1.3, s: 'a/b' }, { x: C / 2, y: 0.05, s: 'c/d', c: 1 }] } };
        }, tol: 1e-9 },
      { v: { a: [1, 19, 1, 3], b: [2, 20, 1, 8] },
        sim: R`Work out $a \div b$ by long division, digit by digit, to get the decimal. Then move the decimal point two places to the right, which counts the hundredths. The rule says the percentage is $(a \div b) \times 100$.`,
        a: 'Long division, point moved two places', b: R`$(a \div b) \times 100$`,
        run: (v) => {
          let r = v.a, s = Math.floor(r / v.b) + '.'; r %= v.b; const seen = {}; let rec = false;
          for (let i = 0; i < 12; i++) { if (seen[r] && r) rec = true; seen[r] = 1; r *= 10; s += Math.floor(r / v.b); r %= v.b; }
          const [ip, fp] = s.split('.'), pctStr = (ip + fp.slice(0, 2)).replace(/^0+(?=\d)/, '') + '.' + fp.slice(2), pct = Number(pctStr);
          const dec = rec ? s + '…' : s.replace(/0+$/, '').replace(/\.$/, '');
          const P = v.a / v.b * 100, polys = [];
          for (let k = 0; k < 200; k++) {
            const g = Math.floor(k / 100), i = k % 10, j = Math.floor((k % 100) / 10), x = g * 11 + i, y = 9 - j, f = Math.max(0, Math.min(1, P - k));
            if (k < 100 || P > 100) polys.push({ p: [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], c: 5, w: 0.5 });
            if (f > 0) polys.push({ p: [[x, y], [x + f, y], [x + f, y + 1], [x, y + 1]], c: 0, fill: true, w: 0.5 });
          }
          return { a: pct, b: P, note: R`$\frac{${v.a}}{${v.b}} = ${dec}$${rec ? ' (it recurs)' : ''}, so about $${+P.toFixed(2)}\%$: that many of the hundred squares are shaded.`,
            fig: { eq: true, axes: false, x: [-0.5, P > 100 ? 21.5 : 10.5], y: [-0.5, 10.5], polys } };
        }, tol: 1e-8 }
    ],
    'ic-stdform': [
      { v: { a: [2, 5, 1, 2], m: [-4, 6, 1, 3], n: [-4, 6, 1, 2] },
        sim: R`Start with $1$ and multiply by $a$ $m$ times (dividing instead when $m$ is negative), then $n$ times more. Then count how many times you must divide by $a$ (or multiply) to get back to $1$. The rule says it is $m + n$ times.`,
        a: 'Steps back to 1, counted', b: R`$m + n$`,
        run: (v) => {
          let x = 1; const step = (k) => { for (let i = 0; i < Math.abs(k); i++) x = k > 0 ? x * v.a : x / v.a; };
          step(v.m); const after = x; step(v.n); const val = x;
          let c = 0; while (x > 1 + 1e-9) { x /= v.a; c++; } while (x < 1 - 1e-9) { x *= v.a; c--; }
          const w = (k) => (k ? Array(Math.abs(k)).fill(String(v.a)).join(k > 0 ? ' × ' : ' ÷ ') : '1');
          return { a: c, b: v.m + v.n, note: R`$${v.a}^{${v.m}} = ${+after.toPrecision(6)}$ and $${v.a}^{${v.m}} \times ${v.a}^{${v.n}} = ${+val.toPrecision(6)} = ${v.a}^{${c}}$.`,
            fig: { x: [0, 10], y: [0, 4], axes: false, text: [{ x: 0.3, y: 3, s: 'a^m: ' + (v.m < 0 ? '1 ÷ ' : '') + w(v.m).replace(/^1$/, '1'), c: 0, al: 'left' }, { x: 0.3, y: 2, s: 'a^n: ' + (v.n < 0 ? '1 ÷ ' : '') + w(v.n), c: 1, al: 'left' }, { x: 0.3, y: 1, s: 'together: ' + (v.m + v.n < 0 ? '1 ÷ ' : '') + w(v.m + v.n), c: 3, al: 'left' }] } };
        } },
      { v: { m: [1, 999, 1, 45], p: [-9, 9, 1, 3] },
        lab: { m: R`\text{digits}`, p: R`\text{zeros (or places)}` },
        sim: R`Write the number $m \times 10^p$ out in full. Move the decimal point one place at a time until exactly one digit that is not zero stands in front of it, counting the moves (left counts up, right counts down). Standard form says $A \times 10^n$ with $1 \le A < 10$.`,
        a: 'Moving the point', b: R`$A \times 10^n$`,
        run: (v) => {
          let s = String(v.m); if (v.p >= 0) s += '0'.repeat(v.p); else { while (s.length <= -v.p) s = '0' + s; s = s.slice(0, s.length + v.p) + '.' + s.slice(s.length + v.p); }
          const full = s.replace(/\.?0+$/, (t) => (s.includes('.') ? '' : t));
          const digits = s.replace('.', ''), dot = s.includes('.') ? s.indexOf('.') : s.length, first = digits.search(/[1-9]/);
          const moves = dot - (first + 1), sig = digits.slice(first).replace(/0+$/, ''), A1 = sig.length > 1 ? sig[0] + '.' + sig.slice(1) : sig;
          const x = v.m * Math.pow(10, v.p), n = Math.floor(Math.log10(x) + 1e-10), A2 = +(x / Math.pow(10, n)).toPrecision(10);
          const sf = (A, k) => R`$${A} \times 10^{${k}}$`;
          return { a: sf(A1, moves), b: sf(A2, n), note: R`In full: $${full.replace(/^\d+/, (t) => t.replace(/\B(?=(\d{3})+$)/g, '\\,'))}$. ` + (moves ? R`The point moved $${Math.abs(moves)}$ place${Math.abs(moves) === 1 ? '' : 's'} to the ${moves > 0 ? 'left' : 'right'}.` : 'The point did not need to move.'),
            fig: { x: [0, 11], y: [-0.5, 1.5], axes: false, segs: [{ x1: 1, y1: 0.5, x2: 10, y2: 0.5, c: 5 }], pts: [{ x: 1, y: 0.5, c: 5, l: '1' }, { x: 10, y: 0.5, c: 5, l: '10' }, { x: A2, y: 0.5, c: 1, r: 5, l: 'A' }] } };
        } }
    ],
    'ic-accuracy': [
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
      { v: { N: [1000, 9999, 1, 4816], p: [-7, 3, 1, -6], k: [1, 3, 1, 2] },
        lab: { N: R`\text{four digits}`, p: R`\text{power of } 10`, k: R`\text{significant figures}` },
        sim: R`The number is $N \times 10^p$. List every number with $k$ significant figures near it (all the steps of the last figure kept) and pick the one closest to it, measuring each distance. The rule only looks at the next digit: 5 or more rounds up, 4 or less does not.`,
        a: 'Closest of the listed numbers', b: 'The next-digit rule',
        run: (v) => {
          const s = Math.pow(10, 4 - v.k); let best = 0;
          for (let c = 0; c <= 11000; c += s) { const d = Math.abs(c - v.N), db = Math.abs(best - v.N); if (d < db || (d === db && c > best)) best = c; }
          const ds = String(v.N), keep = Number(ds.slice(0, v.k)), next = Number(ds[v.k]), rule = (keep + (next >= 5 ? 1 : 0)) * s;
          const x = sfStr(v.N, v.p, 4), lo = Math.floor(v.N / s) * s, cand = [lo - s, lo, lo + s, lo + 2 * s].filter((c) => c >= 0);
          return { a: sfStr(best, v.p, v.k), b: sfStr(rule, v.p, v.k),
            note: R`$${x}$ to $${v.k}$ s.f.: keep $${ds.slice(0, v.k)}$; the next digit is $${next}$, so ${next >= 5 ? 'round up' : 'leave it'}. The zeros at the front only show where the point is.`,
            fig: { x: [lo - 1.5 * s, lo + 2.5 * s], y: [-1, 1], axes: false, segs: [{ x1: lo - 1.5 * s, y1: 0, x2: lo + 2.5 * s, y2: 0, c: 5 }],
              pts: cand.map((c) => ({ x: c, y: 0, c: c === best ? 2 : 5, r: 4, l: sfStr(c, v.p, v.k) })).concat([{ x: v.N, y: 0.4, c: 1, r: 4, l: x }]) } };
        } }
    ],
    'ic-ratio': [
      { v: { a: [1, 9, 1, 2], b: [1, 9, 1, 3], T: [10, 500, 5, 60] },
        lab: { T: R`\text{total (£)}` },
        sim: R`Share $£T$ in the ratio $a : b$ by dealing it out a penny at a time: $a$ pennies to the first person, $b$ to the second, round after round. One round is one part each. The formula finds one part as $\frac{\text{total}}{a + b}$, then gives out $a$ parts and $b$ parts.`,
        a: 'Shares dealt in pennies', b: R`$a \times$ one part, $b \times$ one part`,
        run: (v) => {
          let left = Math.round(v.T * 100), A = 0, B = 0, rounds = 0;
          while (left >= v.a + v.b) { A += v.a; B += v.b; left -= v.a + v.b; rounds++; }
          const extra = Math.min(left, Math.round(left * v.a / (v.a + v.b))); A += extra; B += left - extra;
          const part = v.T / (v.a + v.b), fA = v.a * part, fB = v.b * part;
          return { a: money(A / 100) + ' and ' + money(B / 100), b: money(fA) + ' and ' + money(fB), ok: Math.abs(A / 100 - fA) <= 0.01 && Math.abs(B / 100 - fB) <= 0.01,
            note: R`There were $${rounds}$ full rounds, so one part is about $${rounds}$p, or ${money(rounds / 100)}; the formula gives ${money(part)}. Dealing in whole pennies can be out by at most 1p.`,
            fig: { bars: { l: ['first', 'second'], a: [A / 100, B / 100], b: [fA, fB] } } };
        } },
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
    'ic-percent': [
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
      { v: { P: [100, 5000, 100, 1000], R: [0.5, 10, 0.5, 4], T: [1, 20, 1, 5] },
        sim: R`Run a savings account month by month: each month it pays $\frac{R}{12}\%$ of the original $P$ (never of the interest). Add up the payments. The formula says the total is $\frac{PRT}{100}$.`,
        a: 'Interest added month by month', b: R`$\frac{PRT}{100}$`,
        run: (v) => {
          let I = 0; const pts = [{ x: 0, y: v.P, r: 2 }];
          for (let k = 1; k <= 12 * v.T; k++) { I += v.P / 100 * v.R / 12; if (k % 12 === 0) pts.push({ x: k / 12, y: v.P + I, r: 3 }); }
          return { a: I, b: v.P * v.R * v.T / 100, note: R`Compound interest would have paid $${(v.P * ((1 + v.R / 100) ** v.T - 1)).toFixed(2)}$ (gold).`,
            fig: { x: [0, v.T * 1.05], fns: [{ f: (t) => v.P * (1 + v.R / 100) ** t, c: 1, a: 0, d: true }], pts } };
        }, tol: 1e-9, dp: 2 }
    ]
  });
})();
