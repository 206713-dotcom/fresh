/* Elements — Prove it simulations: Cambridge IGCSE 0580 Core · Trigonometry. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const D = Math.PI / 180;
  const n4 = (x) => String(+x.toFixed(4)).replace('-', '−');
  /* count the points of an N × N grid inside a convex polygon (corners anticlockwise), times one cell's area */
  const countIn = (P, N) => {
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const hx = (x1 - x0) / N, hy = (y1 - y0) / N; let k = 0;
    for (let i = 0; i < N; i++) { const x = x0 + (i + 0.5) * hx; for (let j = 0; j < N; j++) { const y = y0 + (j + 0.5) * hy; let ins = true; for (let e = 0; e < P.length && ins; e++) { const p = P[e], q = P[(e + 1) % P.length]; if ((q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) < 0) ins = false; } if (ins) k++; } }
    return k * hx * hy;
  };
  /* a bearing in three figures, to 1 decimal place */
  const three = (b) => { const r = Math.round(b * 10) / 10 % 360, ip = Math.floor(r), d = Math.round((r - ip) * 10); return String(ip).padStart(3, '0') + (d ? '.' + d : ''); };
  EL.prove.add({
    'ic-pyth': [
      { v: { a: [1, 8, 0.5, 3], b: [1, 8, 0.5, 4] },
        sim: R`Draw the square on the hypotenuse of a right-angled triangle with shorter sides $a$ and $b$. Cover it with a grid of $160\,000$ tiny squares and count those inside. Pythagoras says its area, $c^2$, equals $a^2 + b^2$.`,
        a: R`Area of the square on $c$, counted`, b: R`$a^2 + b^2$`,
        run: (v) => {
          const P = [v.a, 0], Q = [0, v.b], sq = [P, [v.a + v.b, v.a], [v.b, v.a + v.b], Q], A = countIn(sq, 400), f = v.a * v.a + v.b * v.b;
          return { a: A, b: f, ok: Math.abs(A - f) <= 0.005 * f, note: R`Counting squares gets within $0.5\%$; here it is out by $${(100 * (A - f) / f).toFixed(3)}\%$.`,
            fig: { eq: true, axes: false, polys: [{ p: [[0, 0], P, Q], c: 4, fill: true }, { p: sq, c: 1, fill: true }, { p: [[0, 0], [v.a, 0], [v.a, -v.a], [0, -v.a]], c: 0, fill: true }, { p: [[0, 0], [0, v.b], [-v.b, v.b], [-v.b, 0]], c: 2, fill: true }],
              text: [{ x: v.a / 2, y: -v.a / 2, s: 'a²' }, { x: -v.b / 2, y: v.b / 2, s: 'b²' }, { x: (v.a + v.b) / 2, y: (v.a + v.b) / 2, s: 'c²' }] } };
        }, dp: 2 }
    ],
    'ic-trig': [
      { v: { t: [5, 85, 1, 35], H: [1, 10, 0.5, 5] },
        lab: { t: R`\theta`, H: R`\text{hypotenuse}` },
        sim: R`Make a right-angled triangle with angle $\theta$ by walking round a circle of radius $H$, in 400 small steps, through the angle $\theta$; then measure its sides. The ratios $\frac{\text{opp}}{\text{hyp}}$, $\frac{\text{adj}}{\text{hyp}}$, $\frac{\text{opp}}{\text{adj}}$ come out as the calculator's $\sin\theta$, $\cos\theta$, $\tan\theta$, whatever the size.`,
        a: 'opp/hyp, adj/hyp, opp/adj measured', b: R`$\sin\theta$, $\cos\theta$, $\tan\theta$`,
        run: (v, S) => {
          const end = S.ode((s, p) => [-p[1] / v.H, p[0] / v.H], 0, [v.H, 0], v.H * v.t * D), adj = end[0], opp = end[1];
          const m = [opp / v.H, adj / v.H, opp / adj], f = [Math.sin(v.t * D), Math.cos(v.t * D), Math.tan(v.t * D)];
          const arc = []; for (let i = 0; i <= 30; i++) arc.push([0.25 * v.H * Math.cos(v.t * D * i / 30), 0.25 * v.H * Math.sin(v.t * D * i / 30)]);
          return { a: m.map(n4).join(', '), b: f.map(n4).join(', '), ok: m.every((x, i) => Math.abs(x - f[i]) < 1e-8 * Math.max(1, f[i])),
            fig: { eq: true, x: [-0.5, 10.5], y: [-0.5, 10.5], polys: [{ p: [[0, 0], [adj, 0], [adj, opp]], fill: true }, { p: arc, open: true, c: 1 }], fns: [{ f: (x) => Math.sqrt(Math.max(0, v.H * v.H - x * x)), a: 0, b: v.H, c: 5, d: true }],
              text: [{ x: adj / 2, y: -0.35, s: 'adj' }, { x: adj + 0.5, y: opp / 2, s: 'opp' }, { x: adj / 2 - 0.4, y: opp / 2 + 0.4, s: 'hyp' }] } };
        } },
      { v: { e: [-6, 6, 0.5, 3], n: [-6, 6, 0.5, -4] },
        lab: { e: R`B\text{: km east of } A`, n: R`B\text{: km north of } A` },
        sim: R`Stand at $A$ facing north and turn clockwise, a degree at a time and then by halving, until you face $B$; read how far you turned. The working way: draw the right-angled triangle, find its angle with $\tan^{-1}$, and turn it into a bearing for the quarter that $B$ is in.`,
        a: 'Turned clockwise from north', b: R`Right-angled triangle, then a bearing`,
        run: (v, S) => {
          if (!v.e && !v.n) return { a: 'B is at A', b: 'B is at A', fig: { x: [-7, 7], y: [-7, 7], eq: true, axes: false, pts: [{ x: 0, y: 0, l: 'A' }] } };
          /* facing a bearing t, B is dead ahead when it is neither to the left nor the right, and in front */
          const side = (t) => Math.sin(t * D) * v.n - Math.cos(t * D) * v.e, ahead = (t) => Math.sin(t * D) * v.e + Math.cos(t * D) * v.n > 0;
          let turned = null;
          for (let t = -0.5; t < 360 && turned == null; t += 1) if (side(t) * side(t + 1) <= 0 && ahead(t + 0.5)) turned = S.root(side, t, t + 1);
          turned = ((turned % 360) + 360) % 360; if (turned > 359.999999) turned -= 360;
          const a = Math.atan(Math.abs(v.e) / Math.abs(v.n || 1e-300)) / D;
          let b;
          if (v.n === 0) b = v.e > 0 ? 90 : 270;
          else if (v.e >= 0 && v.n > 0) b = a; else if (v.e >= 0) b = 180 - a; else if (v.n < 0) b = 180 + a; else b = 360 - a;
          const arc = []; for (let i = 0; i <= 40; i++) { const t = turned * D * i / 40; arc.push([1.5 * Math.sin(t), 1.5 * Math.cos(t)]); }
          return { a: turned, b, note: v.n === 0 ? R`$B$ is due ${v.e > 0 ? 'east' : 'west'} of $A$: bearing $${three(b)}^\circ$.` : v.e === 0 ? R`$B$ is due ${v.n > 0 ? 'north' : 'south'} of $A$: bearing $${three(b)}^\circ$.` : R`The triangle has $${Math.abs(v.e)}$ km across and $${Math.abs(v.n)}$ km up or down, so its angle at $A$ is $\tan^{-1}\left(\frac{${Math.abs(v.e)}}{${Math.abs(v.n)}}\right) = ${n4(a)}^\circ$. Bearing: $${three(b)}^\circ$.`,
            fig: { x: [-7, 7], y: [-7, 7], eq: true, axes: false, segs: [{ x1: 0, y1: 0, x2: 0, y2: 6.5, c: 5, d: true }, { x1: v.e, y1: 0, x2: v.e, y2: v.n, c: 3, d: true }, { x1: 0, y1: 0, x2: v.e, y2: 0, c: 3, d: true }], polys: [{ p: arc, open: true, c: 1 }], arrows: [{ x1: 0, y1: 0, x2: v.e, y2: v.n }],
              pts: [{ x: 0, y: 0, l: 'A' }, { x: v.e, y: v.n, c: 2, l: 'B' }], text: [{ x: 0, y: 6.8, s: 'N' }] } };
        }, tol: 1e-9, dp: 2 }
    ]
  });
})();
