/* Elements — Prove it simulations: Cambridge IGCSE 0580 Core · Coordinate geometry. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const n3 = (x) => String(+(+x.toFixed(3) || 0)).replace('-', '−');
  /* walk along a ruler from (x0, y0) at angle th in steps of length h until x reaches x1; the height reached */
  const walk = (x0, y0, th, x1, h) => {
    const dx = Math.cos(th) * h, dy = Math.sin(th) * h, dir = x1 >= x0 ? 1 : -1;
    let x = x0, y = y0;
    while ((x1 - x) * dir > Math.abs(dx) / 2) { x += dx * dir; y += dy * dir; }
    return y;
  };
  /* grid lines one unit apart over [lo, hi] × [lo, hi] */
  const grid = (lo, hi) => { const s = []; for (let k = lo; k <= hi; k++) s.push({ x1: k, y1: lo, x2: k, y2: hi, c: 5, w: 0.4 }, { x1: lo, y1: k, x2: hi, y2: k, c: 5, w: 0.4 }); return s; };
  EL.prove.add({
    'ic-lines': [
      { v: { p: [-6, 6, 1, 3], q: [1, 6, 1, 2], s1: [-2, 0, 1, -1], s2: [1, 3, 1, 1] },
        lab: { p: R`\text{up per block}`, q: R`\text{across per block}`, s1: R`\text{first point}`, s2: R`\text{second point}` },
        sim: R`A line goes through grid corners: up $p$ for every $q$ across. Pick two corners on it and count the units up (rise) and across (run) between them. Then walk along the line in tiny steps somewhere else and measure how far it rises for one unit across.`,
        a: 'Rise for 1 across, walked', b: R`$\frac{\text{rise}}{\text{run}}$, counted between the corners`,
        run: (v) => {
          const th = Math.atan2(v.p, v.q), A = [v.s1 * v.q, v.s1 * v.p], B = [v.s2 * v.q, v.s2 * v.p];
          let rise = 0, run = 0; for (let x = A[0]; x < B[0]; x++) run++; const st = B[1] > A[1] ? 1 : -1; for (let y = A[1]; y !== B[1]; y += st) rise += st;
          const walked = walk(0, 0, th, 1.5, 1e-5) - walk(0, 0, th, 0.5, 1e-5);
          const L = 12;
          return { a: walked, b: rise / run,
            note: R`Between the two corners: rise $${rise}$, run $${run}$. Any two corners give $\frac{${rise}}{${run}} = ${n3(rise / run)}$.`,
            fig: { x: [-8, 8], y: [-8, 8], eq: true, segs: grid(-8, 8).concat([{ x1: -L * Math.cos(th), y1: -L * Math.sin(th), x2: L * Math.cos(th), y2: L * Math.sin(th), w: 2.5 }, { x1: A[0], y1: A[1], x2: B[0], y2: A[1], c: 1, d: true }, { x1: B[0], y1: A[1], x2: B[0], y2: B[1], c: 2, d: true }]),
              pts: [{ x: A[0], y: A[1], c: 1, l: 'A' }, { x: B[0], y: B[1], c: 1, l: 'B' }] } };
        }, tol: 1e-4 },
      { v: { m: [-3, 3, 0.5, 2], c: [-5, 5, 1, -1], x: [-3, 3, 0.5, 1.5] },
        sim: R`Make a table of values for $x = -3$ and $x = 3$, plot the two points and join them with a ruler. Then search up and down the vertical line through $x$, halving each time, for where the ruled line crosses it. The rule says that point is at $y = mx + c$.`,
        a: 'Height where the ruled line crosses', b: R`$mx + c$`,
        run: (v, S) => {
          const P = [-3, -3 * v.m + v.c], Q = [3, 3 * v.m + v.c];
          const side = (y) => (Q[0] - P[0]) * (y - P[1]) - (Q[1] - P[1]) * (v.x - P[0]);
          const y = S.root(side, -100, 100);
          return { a: y, b: v.m * v.x + v.c,
            fig: { x: [-5, 5], y: [-15, 15], segs: [{ x1: P[0], y1: P[1], x2: Q[0], y2: Q[1] }, { x1: v.x, y1: -15, x2: v.x, y2: 15, c: 5, d: true }],
              pts: [{ x: P[0], y: P[1], c: 4, l: '(−3, ' + n3(P[1]) + ')' }, { x: Q[0], y: Q[1], c: 4, l: '(3, ' + n3(Q[1]) + ')' }, { x: v.x, y, c: 1, r: 5 }] } };
        }, tol: 1e-9 }
    ],
    'ic-lineq': [
      { v: { m: [-3, 3, 0.25, 1.5], c: [-4, 4, 0.5, -1], x: [-4, 4, 0.5, 2] },
        sim: R`Start where the line crosses the $y$-axis and walk along it, in steps of $0.00001$, until you are above $x$. Then read off the height. The equation says the height is $y = mx + c$.`,
        a: 'Height reached by walking', b: R`$mx + c$`,
        run: (v) => {
          const th = Math.atan(v.m), y = walk(0, v.c, th, v.x, 1e-5);
          return { a: y, b: v.m * v.x + v.c,
            fig: { x: [-5, 5], y: [-8, 8], fns: [{ f: (x) => v.m * x + v.c }], segs: [{ x1: v.x, y1: 0, x2: v.x, y2: y, c: 1, d: true }],
              pts: [{ x: 0, y: v.c, c: 2, l: '(0, c)' }, { x: v.x, y, c: 1 }] } };
        }, tol: 1e-4 },
      { v: { a: [-5, 5, 0.5, 3], b: [-5, 5, 0.5, -2] },
        sim: R`Rule one line through $(a, -6)$ and $(a, 6)$, and another through $(-6, b)$ and $(6, b)$. Test every point of a half-unit grid to see whether it lies exactly on each ruler (in line with its two ends), and look at what the points found have in common. The equations say: $x = a$ on the first, $y = b$ on the second.`,
        a: 'What the points on each line share', b: R`$x = a$ and $y = b$`,
        run: (v) => {
          const on = (P, Q, x, y) => (Q[0] - P[0]) * (y - P[1]) - (Q[1] - P[1]) * (x - P[0]) === 0;
          const V = [], H = [];
          for (let i = -12; i <= 12; i++) for (let j = -12; j <= 12; j++) { const x = i / 2, y = j / 2; if (on([v.a, -6], [v.a, 6], x, y)) V.push([x, y]); if (on([-6, v.b], [6, v.b], x, y)) H.push([x, y]); }
          const xs = [...new Set(V.map((p) => p[0]))], ys = [...new Set(H.map((p) => p[1]))];
          const say = (L, w) => (L.length === 1 ? R`$${w} = ${n3(L[0])}$` : R`$${w}$ varies`);
          return { a: say(xs, 'x') + ' and ' + say(ys, 'y'), b: R`$x = ${n3(v.a)}$ and $y = ${n3(v.b)}$`,
            note: R`$${V.length}$ grid points lie on the first line, with $y$ running from $-6$ to $6$; $${H.length}$ lie on the second. $x = ${n3(v.a)}$ is parallel to the $y$-axis and $y = ${n3(v.b)}$ to the $x$-axis; they cross at $(${n3(v.a)}, ${n3(v.b)})$.`,
            fig: { x: [-6.5, 6.5], y: [-6.5, 6.5], eq: true, segs: [{ x1: v.a, y1: -6, x2: v.a, y2: 6, w: 1.5 }, { x1: -6, y1: v.b, x2: 6, y2: v.b, c: 1, w: 1.5 }], dots: V.map((p) => [p[0], p[1], 0]).concat(H.map((p) => [p[0], p[1], 1])), pts: [{ x: v.a, y: v.b, c: 2, l: '(a, b)' }] } };
        } },
      { v: { m: [-3, 3, 0.5, 2], x1: [-4, 4, 0.5, 1], y1: [-6, 6, 0.5, 5] },
        lab: { x1: 'x_1', y1: 'y_1' },
        sim: R`Take the line $y = mx + 2$ and slide a copy of it straight up or down, keeping its slope, searching by halving until it passes through the point $(x_1, y_1)$. Read where the copy crosses the $y$-axis. The rule puts the point into $y = mx + c$ and solves: $c = y_1 - mx_1$.`,
        a: 'Where the slid copy crosses the y-axis', b: R`$y_1 - mx_1$`,
        run: (v, S) => {
          const th = Math.atan(v.m), P = [-1, -v.m + 2], Q = [1, v.m + 2];
          const miss = (s) => (Q[0] - P[0]) * (v.y1 - (P[1] + s)) - (Q[1] - P[1]) * (v.x1 - P[0]);
          const s = S.root(miss, -100, 100), c = 2 + s;
          const slope = ((Q[1] + s) - (P[1] + s)) / (Q[0] - P[0]);
          return { a: c, b: v.y1 - v.m * v.x1, note: R`The copy was moved by $${n3(s)}$ and its gradient is still $${n3(slope)}$. Its equation is $y = ${n3(v.m)}x ${c < 0 ? '-' : '+'} ${n3(Math.abs(c))}$.`,
            fig: { x: [-6, 6], y: [-12, 14], fns: [{ f: (x) => v.m * x + 2, c: 5, d: true }, { f: (x) => v.m * x + c }], pts: [{ x: v.x1, y: v.y1, c: 2, l: '(x₁, y₁)' }, { x: 0, y: c, c: 1, l: '(0, c)' }] } };
        }, tol: 1e-9 }
    ]
  });
})();
