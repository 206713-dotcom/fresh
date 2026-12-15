/* Elements — Prove it simulations: A Level Mathematics · Mechanics Year 1. Format in js/el-prove.js. */
(function () {
  const R = String.raw, g = 9.8;
  /* a box of side s centred at (x, y) */
  const box = (x, y, s) => [[x - s / 2, y - s / 2], [x + s / 2, y - s / 2], [x + s / 2, y + s / 2], [x - s / 2, y + s / 2]];
  EL.prove.add({
    'ma-model': [
      { v: { m: [0.5, 20, 0.5, 5], gg: [1.6, 10, 0.1, 9.8] },
        lab: { gg: 'g' },
        sim: R`Hang a mass of $m$ kg from a spring balance and let it bounce, in steps of a thousandth of a second, until it settles. The pull the balance reads is the weight; compare it with $mg$. Try $g = 1.6$, the Moon.`,
        a: 'Spring balance reading, settled', b: R`$mg$`,
        run: (v) => {
          const k = 2000, c = 1.4 * Math.sqrt(k * v.m), dt = 1e-3, tr = [];
          let x = 0, u = 0;
          for (let i = 0; i <= 3000; i++) {
            if (i % 20 === 0) tr.push([i * dt, k * x]);
            const a = (v.m * v.gg - k * x - c * u) / v.m; u += a * dt; x += u * dt;
          }
          const W = v.m * v.gg;
          return { a: k * x, b: W, note: R`The spring settled at an extension of ${(100 * x).toFixed(2)} cm; the balance turns that stretch into newtons.`,
            fig: { x: [0, 3], polys: [{ p: tr, open: true }], segs: [{ x1: 0, y1: W, x2: 3, y2: W, c: 1, d: true }], text: [{ x: 2.4, y: W * 1.12, s: 'mg', c: 1 }] } };
        } },
      { v: { F: [1, 50, 1, 10], m: [0.5, 10, 0.5, 2] },
        sim: R`Push a mass of $m$ kg with a force of $F$ newtons for 2 seconds, in 2000 small steps, and measure its acceleration from the speed it gains. The mass times that acceleration, in $\text{kg m s}^{-2}$, is the force in newtons.`,
        a: R`$m \times$ measured acceleration`, b: 'The force in newtons',
        run: (v) => {
          const dt = 1e-3, pts = [[0, 0]]; let u = 0;
          for (let i = 1; i <= 2000; i++) { u += v.F / v.m * dt; if (i % 100 === 0) pts.push([i * dt, u]); }
          const acc = u / 2;
          return { a: v.m * acc, b: v.F, note: R`Measured acceleration ${acc.toFixed(3)} $\text{m s}^{-2}$ on ${v.m} kg.`,
            fig: { x: [0, 2.2], polys: [{ p: pts, open: true }], text: [{ x: 1.6, y: u * 0.45, s: 'velocity (m/s)', c: 0 }] } };
        } }
    ],
    'ma-kinematics': [
      { v: { u: [-10, 20, 0.5, 5], a: [-5, 5, 0.1, 2], t: [0, 10, 0.1, 4] },
        sim: R`Follow the particle in 1000 small steps, adding the acceleration's share $a\,\delta t$ to the velocity each time. Compare its velocity at the end with $u + at$.`,
        a: 'Velocity after 1000 steps', b: R`$u + at$`,
        run: (v) => {
          const n = 1000, dt = v.t / n, pts = [[0, v.u]]; let w = v.u;
          for (let i = 1; i <= n; i++) { w += v.a * dt; if (i % 50 === 0) pts.push([i * dt, w]); }
          return { a: w, b: v.u + v.a * v.t,
            fig: { x: [-0.3, 10.3], polys: [{ p: pts, open: true }], pts: [{ x: v.t, y: w, l: 'v' }, { x: 0, y: v.u, c: 5, l: 'u' }] } };
        } },
      { v: { u: [-10, 20, 0.5, 3], a: [-5, 5, 0.1, 2], t: [0, 10, 0.1, 4] },
        sim: R`Follow the particle in 2000 small steps. In each, it moves the step's time times its average speed over the step. Add up the moves and compare with $ut + \frac12at^2$.`,
        a: 'Displacement added up step by step', b: R`$ut + \tfrac12at^2$`,
        run: (v) => {
          const n = 2000, dt = v.t / n, ps = [[0, 0]], pv = [[0, v.u]]; let w = v.u, s = 0;
          for (let i = 1; i <= n; i++) { const w2 = w + v.a * dt; s += (w + w2) / 2 * dt; w = w2; if (i % 100 === 0) { ps.push([i * dt, s]); pv.push([i * dt, w]); } }
          return { a: s, b: v.u * v.t + 0.5 * v.a * v.t * v.t,
            fig: { x: [-0.3, 10.3], polys: [{ p: pv, open: true, c: 5 }, { p: ps, open: true, c: 1 }], pts: [{ x: v.t, y: s, l: 's' }], text: [{ x: 0.9, y: v.u + 1, s: 'v', c: 5 }] } };
        } },
      { v: { u: [10, 25, 0.5, 12], a: [-2, 4, 0.1, 1.5], s: [1, 20, 0.5, 10] },
        sim: R`Start at speed $u$ with acceleration $a$, and step forward a ten-thousandth of a second at a time until the particle has gone $s$ metres. Read its speed there and compare with $\sqrt{u^2 + 2as}$.`,
        a: R`Speed at $s$, by stepping`, b: R`$\sqrt{u^2 + 2as}$`,
        run: (v) => {
          const dt = 1e-4, pts = [[0, v.u]]; let w = v.u, x = 0, i = 0, vs = NaN;
          while (i < 1e6) {
            const w2 = w + v.a * dt, x2 = x + (w + w2) / 2 * dt; i++;
            if (x2 >= v.s) { const f = (v.s - x) / (x2 - x); vs = w + f * (w2 - w); break; }
            w = w2; x = x2; if (i % 500 === 0) pts.push([x, w]);
          }
          pts.push([v.s, vs]);
          return { a: vs, b: Math.sqrt(v.u * v.u + 2 * v.a * v.s), note: R`It took ${(i * dt).toFixed(3)} s to get there, though the formula never needed the time.`,
            fig: { x: [-0.5, 21], y: [0, 30], polys: [{ p: pts, open: true }], pts: [{ x: v.s, y: vs, l: 'v' }], text: [{ x: 17, y: 3, s: 'speed against distance', c: 5 }] } };
        }, tol: 1e-5 }
    ],
    'ma-forces': [
      { v: { P: [0, 50, 1, 20], Rs: [0, 30, 1, 5], m: [1, 10, 0.5, 4] },
        lab: { Rs: 'R' },
        sim: R`The body is ten small particles joined by springs. Pull the front one with $P$ newtons while a push of $R$ newtons acts backwards, shared out. The particles jostle, but measure the acceleration of the whole body and compare it with $\frac{P - R}{m}$.`,
        a: 'Acceleration of the body, measured', b: R`$\frac{P - R}{m}$`,
        run: (v) => {
          const N = 10, mi = v.m / N, k = 400 * v.m, c = 2 * Math.sqrt(k * mi) * 0.15, dt = 1e-3, T = 2;
          const x = Array.from({ length: N }, (_, i) => i * 0.3), u = new Array(N).fill(0), f = new Array(N);
          const front = [[0, 0]], back = [[0, 0]], mid = [[0, 0]];
          for (let s = 1; s <= T / dt; s++) {
            for (let i = 0; i < N; i++) f[i] = -v.Rs / N;
            f[N - 1] += v.P;
            for (let i = 0; i < N - 1; i++) { const t = k * (x[i + 1] - x[i] - 0.3) + c * (u[i + 1] - u[i]); f[i] += t; f[i + 1] -= t; }
            for (let i = 0; i < N; i++) { u[i] += f[i] / mi * dt; x[i] += u[i] * dt; }
            if (s % 20 === 0) { const t = s * dt; front.push([t, u[N - 1]]); back.push([t, u[0]]); mid.push([t, u.reduce((p, q) => p + q, 0) / N]); }
          }
          const vc = u.reduce((p, q) => p + q, 0) / N;
          return { a: vc / T, b: (v.P - v.Rs) / v.m,
            note: R`The front particle's speed wobbles (blue), the back one lags (pink), but the body as a whole (gold) speeds up steadily.`,
            fig: { x: [0, 2.1], polys: [{ p: front, open: true, w: 1.2 }, { p: back, open: true, c: 2, w: 1.2 }, { p: mid, open: true, c: 1, w: 2.5 }] } };
        } },
      { v: { m1: [1, 10, 0.5, 5], m2: [0.5, 10, 0.5, 3] },
        lab: { m1: R`m_1`, m2: R`m_2` },
        sim: R`The string is modelled as a very stiff spring over a smooth pulley. Let the two particles go from rest, follow them in steps of a ten-thousandth of a second, and measure the acceleration. Solving the two equations gives $a = \frac{(m_1 - m_2)g}{m_1 + m_2}$.`,
        a: 'Acceleration, measured', b: 'Solving the two equations',
        run: (v) => {
          const mu = v.m1 * v.m2 / (v.m1 + v.m2), k = 9e4 * mu, c = Math.sqrt(k * mu), dt = 1e-4;
          let x1 = 0, x2 = 0, u1 = 0, u2 = 0, va = 0, Ts = 0, n = 0;
          for (let s = 1; s <= 20000; s++) {
            const T = Math.max(0, k * (x1 - x2) + c * (u1 - u2));
            u1 += (g - T / v.m1) * dt; u2 += (T / v.m2 - g) * dt; x1 += u1 * dt; x2 += u2 * dt;
            if (s === 10000) va = u1;
            if (s > 10000) { Ts += T; n++; }
          }
          const acc = u1 - va, A = (v.m1 - v.m2) * g / (v.m1 + v.m2), T = Ts / n, Tf = v.m2 * (g + A);
          const L1 = v.m1 * g / 60, L2 = v.m2 * g / 60, LT = T / 60, y1 = -2.2 - 0.1 * A, y2 = -2.2 + 0.1 * A;
          return { a: acc, b: A, ok: Math.abs(acc - A) <= 1e-4 * Math.max(1, Math.abs(A)) && Math.abs(T - Tf) <= 1e-3 * Math.max(1, Tf),
            note: R`The tension measured in the string: ${T.toFixed(3)} N. From the equations, $T = m_2(g + a) = ${Tf.toFixed(3)}$ N.`,
            fig: { x: [-3, 3], y: [-4.5, 1], eq: true, axes: false, circles: [{ x: 0, y: 0, r: 0.6, c: 5 }],
              segs: [{ x1: 0.6, y1: 0, x2: 0.6, y2: y1 + 0.3 }, { x1: -0.6, y1: 0, x2: -0.6, y2: y2 + 0.3 }],
              polys: [{ p: box(0.6, y1, 0.6), fill: true, c: 0 }, { p: box(-0.6, y2, 0.5), fill: true, c: 2 }],
              arrows: [{ x1: 0.9, y1: y1, x2: 0.9, y2: y1 - L1, c: 0 }, { x1: 0.9, y1: y1, x2: 0.9, y2: y1 + LT, c: 1 }, { x1: -0.9, y1: y2, x2: -0.9, y2: y2 - L2, c: 2 }, { x1: -0.9, y1: y2, x2: -0.9, y2: y2 + LT, c: 1 }],
              text: [{ x: 1.5, y: y1, s: R`m₁`, c: 0 }, { x: -1.5, y: y2, s: R`m₂`, c: 2 }, { x: 0, y: 0.9, s: 'T in gold', c: 1 }] } };
        } }
    ],
    'ma-varacc': [
      { v: { k: [-3, 3, 0.5, 2], c: [-4, 4, 0.5, -1], u: [-5, 5, 0.5, 1], T: [0.5, 5, 0.1, 3] },
        sim: R`The acceleration is $a = kt + c$. Start with velocity $u$ at $s = 0$ and follow the particle in 20 000 small steps, building up $v$ from $a$ and $s$ from $v$. Integrating gives $s = \frac{kT^3}{6} + \frac{cT^2}{2} + uT$.`,
        a: R`$s$ after 20 000 steps`, b: R`$\int v\,dt$`,
        run: (v) => {
          const n = 20000, dt = v.T / n, A = (t) => v.k * t + v.c, pa = [[0, A(0)]], pv = [[0, v.u]], ps = [[0, 0]];
          let w = v.u, s = 0;
          for (let i = 1; i <= n; i++) { const t = i * dt, w2 = w + (A(t - dt) + A(t)) / 2 * dt; s += (w + w2) / 2 * dt; w = w2; if (i % 500 === 0) { pa.push([t, A(t)]); pv.push([t, w]); ps.push([t, s]); } }
          const T = v.T;
          return { a: s, b: v.k * T ** 3 / 6 + v.c * T * T / 2 + v.u * T, note: R`Velocity at the end: ${w.toFixed(4)} by stepping, $\frac{kT^2}{2} + cT + u = ${(v.k * T * T / 2 + v.c * T + v.u).toFixed(4)}$.`,
            fig: { x: [-0.1, T + 0.1], polys: [{ p: pa, open: true, c: 5 }, { p: pv, open: true }, { p: ps, open: true, c: 1 }], pts: [{ x: T, y: s, l: 's' }, { x: T, y: w, c: 0, l: 'v' }] } };
        } },
      { v: { a: [-5, 5, 0.1, 2], u: [-10, 10, 0.5, 3], t: [0, 8, 0.1, 4] },
        sim: R`With a constant acceleration $a$, add up the area under the acceleration–time graph in 1000 thin strips and add the starting velocity $u$. Integration says the velocity is $at + u$.`,
        a: R`$u$ + area of 1000 strips`, b: R`$at + u$`,
        run: (v, S) => {
          const f = () => v.a, A = S.strips(f, 0, v.t, 1000);
          return { a: v.u + A, b: v.a * v.t + v.u,
            fig: { x: [-0.3, 8.3], fns: [{ f, c: 1, a: 0, b: 8 }, { f: (t) => v.a * t + v.u, a: 0, b: v.t }], shade: v.t > 0 ? [{ f, a: 0, b: v.t, n: 20, c: 1 }] : [], pts: [{ x: v.t, y: v.a * v.t + v.u, c: 0, l: 'v' }] } };
        } }
    ]
  });
})();
