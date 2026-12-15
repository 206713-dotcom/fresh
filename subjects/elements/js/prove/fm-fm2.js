/* Elements — Prove it simulations: Further Mathematics · Further Mechanics 2. Format in js/el-prove.js. */
(function () {
  const R = String.raw, g = 9.8, rad = Math.PI / 180;
  /* one Runge–Kutta step for x'' = acc(x, v) */
  const rk = (x, v, acc, dt) => {
    const a1 = acc(x, v), x2 = x + v * dt / 2, v2 = v + a1 * dt / 2, a2 = acc(x2, v2), x3 = x + v2 * dt / 2, v3 = v + a2 * dt / 2, a3 = acc(x3, v3), x4 = x + v3 * dt, v4 = v + a3 * dt, a4 = acc(x4, v4);
    return [x + dt / 6 * (v + 2 * v2 + 2 * v3 + v4), v + dt / 6 * (a1 + 2 * a2 + 2 * a3 + a4)];
  };
  EL.prove.add({
    'fm2-circular': [
      { v: { r: [0.5, 5, 0.1, 2], w: [0.5, 5, 0.1, 1.5], t: [0, 6.2, 0.05, 1] },
        lab: { w: R`\omega` },
        sim: R`A particle goes round a circle of radius $r$ at $\omega$ rad/s. Measure its acceleration from its positions a tiny moment apart (how its velocity changes), and compare the size with $\frac{v^2}{r}$, where $v = r\omega$. It points to the centre.`,
        a: 'Acceleration measured from positions', b: R`$\frac{v^2}{r}$`,
        run: (v, S) => {
          const X = (t) => v.r * Math.cos(v.w * t), Y = (t) => v.r * Math.sin(v.w * t), ax = S.slope2(X, v.t), ay = S.slope2(Y, v.t), A = Math.hypot(ax, ay);
          const sp = v.r * v.w, P = [X(v.t), Y(v.t)], inward = -(ax * P[0] + ay * P[1]) / v.r, s = 1 / Math.max(1, A / 3), vel = [S.slope(X, v.t), S.slope(Y, v.t)];
          return { a: A, b: sp * sp / v.r, ok: Math.abs(A - sp * sp / v.r) < 1e-5 * Math.max(1, sp * sp / v.r) && Math.abs(inward - A) < 1e-5 * Math.max(1, A),
            note: R`Also $r\omega^2 = ${(v.r * v.w * v.w).toFixed(4)}$, the same, and the measured acceleration points straight at the centre.`,
            fig: { x: [-6.5, 6.5], y: [-6.5, 6.5], eq: true, circles: [{ x: 0, y: 0, r: v.r, c: 5 }], pts: [{ x: P[0], y: P[1] }],
              arrows: [{ x1: P[0], y1: P[1], x2: P[0] + ax * s, y2: P[1] + ay * s, c: 2, w: 3 }, { x1: P[0], y1: P[1], x2: P[0] + vel[0] * 0.3, y2: P[1] + vel[1] * 0.3, c: 1, w: 2 }] } };
        } },
      { v: { r: [0.4, 1, 0.05, 0.8], u: [7.5, 12, 0.5, 9], th: [20, 340, 5, 120] },
        lab: { th: R`\theta^\circ` },
        sim: R`A 0.5 kg particle on a string of length $r$ is set off at $u$ m/s from the lowest point. The string is a very stiff spring. Follow the particle in tiny steps to $\theta$ round from the bottom and read the tension. The formulae: energy gives $v^2 = u^2 - 2gr(1 - \cos\theta)$, then $T - mg\cos\theta = \frac{mv^2}{r}$.`,
        a: 'Tension measured in the string', b: R`$T$ from energy and $\frac{mv^2}{r}$`,
        run: (v) => {
          const m = 0.5, k = 2e6, c = Math.sqrt(k * m), dt = 2.5e-5, target = v.th * rad, path = [];
          let p = [0, -v.r], q = [v.u, 0], prevA = 0, prevT = 0, Tm = NaN, Vm = NaN, prevV = v.u;
          for (let i = 0; i < 400000; i++) {
            const L = Math.hypot(p[0], p[1]), n = [p[0] / L, p[1] / L], Ld = q[0] * n[0] + q[1] * n[1], T = Math.max(0, k * (L - v.r) + c * Ld);
            q = [q[0] - T * n[0] / m * dt, q[1] - T * n[1] / m * dt - g * dt]; p = [p[0] + q[0] * dt, p[1] + q[1] * dt];
            let ang = Math.atan2(p[0], -p[1]); if (ang < 0) ang += 2 * Math.PI; if (ang < prevA - 1) ang += 2 * Math.PI;
            const V = Math.hypot(q[0], q[1]);
            if (ang >= target) { const f = (target - prevA) / (ang - prevA); Tm = prevT + f * (T - prevT); Vm = prevV + f * (V - prevV); break; }
            prevA = ang; prevT = T; prevV = V; if (i % 200 === 0) path.push([p[0], p[1]]);
          }
          const v2 = v.u * v.u - 2 * g * v.r * (1 - Math.cos(target)), Tf = m * v2 / v.r + m * g * Math.cos(target), P = [v.r * Math.sin(target), -v.r * Math.cos(target)];
          return { a: Tm, b: Tf, note: R`Speed there: ${Vm.toFixed(3)} m/s measured, ${Math.sqrt(v2).toFixed(3)} from energy. The string stretches a fraction of a millimetre, so the last digits can differ.`,
            fig: { x: [-1.3, 1.3], y: [-1.3, 1.3], eq: true, axes: false, circles: [{ x: 0, y: 0, r: v.r, c: 5 }], polys: [{ p: path, open: true }], segs: [{ x1: 0, y1: 0, x2: P[0], y2: P[1], c: 1, w: 3 }], pts: [{ x: 0, y: 0, c: 4, r: 3 }, { x: P[0], y: P[1], c: 1 }] } };
        }, tol: 2e-3 }
    ],
    'fm2-com1': [
      { v: { m1: [0.5, 10, 0.5, 2], m2: [0.5, 10, 0.5, 5], m3: [0.5, 10, 0.5, 3], x3: [0, 10, 0.5, 8] },
        lab: { m1: R`m_1`, m2: R`m_2`, m3: R`m_3`, x3: R`x_3` },
        sim: R`Masses $m_1$ at $x = 1$, $m_2$ at $x = 4$ and $m_3$ at $x_3$ sit on a light rod. Try pivots along the rod, seeing which way it tips each time, and halve the gap until it balances. Compare the balance point with $\bar x = \frac{\sum mx}{\sum m}$.`,
        a: 'Balance point found by trial', b: R`$\frac{\sum mx}{\sum m}$`,
        run: (v) => {
          const M = [[v.m1, 1], [v.m2, 4], [v.m3, v.x3]], tipsRight = (p) => M.reduce((s, [m, x]) => s + m * g * (x - p), 0) > 0;
          let lo = 0, hi = 10; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (tipsRight(mid)) lo = mid; else hi = mid; }
          const p = (lo + hi) / 2, b = M.reduce((s, [m, x]) => s + m * x, 0) / M.reduce((s, [m]) => s + m, 0);
          return { a: p, b, fig: { x: [-0.5, 10.5], y: [-2, 2], eq: true, axes: false, segs: [{ x1: 0, y1: 0, x2: 10, y2: 0, c: 4, w: 3 }],
            circles: M.map(([m, x], i) => ({ x, y: 0.15 + 0.15 * Math.sqrt(m), r: 0.15 * Math.sqrt(m), c: i, fill: true })),
            polys: [{ p: [[p, 0], [p - 0.3, -0.5], [p + 0.3, -0.5]], c: 1, fill: true }], arrows: M.map(([m, x], i) => ({ x1: x, y1: -0.05, x2: x, y2: -0.05 - 0.12 * m, c: i })) } };
        }, tol: 1e-9 },
      { v: { r: [0.5, 5, 0.1, 2] },
        sim: R`Cut a semicircle of radius $r$ into 80 000 tiny squares and average their heights above the straight edge: that is the height of the centre of mass. Compare with $\frac{4r}{3\pi}$.`,
        a: 'Average height of the tiny squares', b: R`$\frac{4r}{3\pi}$`,
        run: (v) => {
          const N = 400, h = 2 * v.r / N, dots = []; let n = 0, sy = 0;
          for (let i = 0; i < N; i++) for (let j = 0; j < N / 2; j++) { const x = -v.r + (i + 0.5) * h, y = (j + 0.5) * h; if (x * x + y * y < v.r * v.r) { n++; sy += y; if (i % 16 === 8 && j % 8 === 4) dots.push([x, y, 5]); } }
          const a = sy / n, b = 4 * v.r / (3 * Math.PI), arc = [];
          for (let i = 0; i <= 60; i++) arc.push([v.r * Math.cos(Math.PI * i / 60), v.r * Math.sin(Math.PI * i / 60)]);
          return { a, b, note: R`That is ${(a / v.r).toFixed(4)} of the radius: closer to the straight edge, where more of the area is.`,
            fig: { x: [-5.3, 5.3], y: [-0.5, 5.3], eq: true, polys: [{ p: arc, c: 0, fill: true }], dots, segs: [{ x1: -v.r, y1: b, x2: v.r, y2: b, c: 1, d: true }], pts: [{ x: 0, y: a, c: 1, l: 'G' }] } };
        }, tol: 2e-4 }
    ],
    'fm2-com2': [
      { v: { n: [0.5, 3, 0.5, 2], a: [1, 3, 0.1, 2] },
        sim: R`The lamina is under $y = x^n$ from $x = 0$ to $a$. Cut it into tiny squares and average their positions. Compare with the integrals: $\bar x = \frac{\int xy\,dx}{\int y\,dx}$ and $\bar y = \frac{\int \frac12y^2\,dx}{\int y\,dx}$.`,
        a: R`$\bar x$ from tiny squares`, b: R`$\bar x$ from the integrals`,
        run: (v, S) => {
          const f = (x) => Math.pow(x, v.n), H = f(v.a), N = 400, hx = v.a / N, hy = H / N; let n = 0, sx = 0, sy = 0;
          for (let i = 0; i < N; i++) { const x = (i + 0.5) * hx, top = f(x); for (let j = 0; j < N; j++) { const y = (j + 0.5) * hy; if (y >= top) break; n++; sx += x; sy += y; } }
          const A = S.area(f, 0, v.a), bx = S.area((x) => x * f(x), 0, v.a) / A, by = S.area((x) => 0.5 * f(x) * f(x), 0, v.a) / A, ax = sx / n, ay = sy / n;
          return { a: ax, b: bx, ok: Math.abs(ax - bx) < 2e-3 * Math.max(1, bx) && Math.abs(ay - by) < 2e-3 * Math.max(1, by),
            note: R`$\bar y$: ${ay.toFixed(4)} from the squares, ${by.toFixed(4)} from the integral. The squares at the curved edge cause the tiny gap.`,
            fig: { x: [-0.2, 3.2], fns: [{ f, a: 0, b: v.a, c: 0 }], shade: [{ f, a: 0, b: v.a, c: 0 }], segs: [{ x1: v.a, y1: 0, x2: v.a, y2: H, c: 0 }], pts: [{ x: bx, y: by, c: 1, l: 'G' }] } };
        }, tol: 2e-3 },
      { v: { n: [0.5, 2, 0.5, 1], h: [1, 4, 0.5, 2] },
        sim: R`Spin $y = x^n$, from $x = 0$ to $h$, about the $x$-axis to make a solid. Fill it with tiny cubes and average their distances along the axis. Compare with $\bar x = \frac{\int \pi xy^2\,dx}{\int \pi y^2\,dx}$. With $n = 1$ it is a cone: $\frac34h$ from the point.`,
        a: R`$\bar x$ from tiny cubes`, b: R`$\bar x$ from the integrals`,
        run: (v, S) => {
          const f = (x) => Math.pow(x, v.n), Rm = f(v.h), N = 300, M = 70, hx = v.h / N, hc = 2 * Rm / M; let n = 0, sx = 0;
          for (let i = 0; i < N; i++) { const x = (i + 0.5) * hx, r2 = f(x) ** 2; let c = 0; for (let j = 0; j < M; j++) { const y = -Rm + (j + 0.5) * hc; if (y * y >= r2) continue; for (let k = 0; k < M; k++) { const z = -Rm + (k + 0.5) * hc; if (y * y + z * z < r2) c++; } } n += c; sx += c * x; }
          const a = sx / n, b = S.area((x) => Math.PI * x * f(x) ** 2, 0, v.h) / S.area((x) => Math.PI * f(x) ** 2, 0, v.h);
          const discs = []; for (let i = 1; i <= 12; i++) { const x = v.h * i / 12; discs.push({ x1: x, y1: -f(x), x2: x, y2: f(x), c: 5, w: 1 }); }
          return { a, b, note: R`The centre of mass is ${(a / v.h).toFixed(3)} of the way along. Tiny cubes miss a sliver at the curved surface, so there is a tiny gap.`,
            fig: { x: [-0.3, 4.3], fns: [{ f, a: 0, b: v.h, c: 0 }, { f: (x) => -f(x), a: 0, b: v.h, c: 0 }], segs: discs.concat([{ x1: -0.3, y1: 0, x2: 4.3, y2: 0, c: 5, d: true }]), pts: [{ x: b, y: 0, c: 1, l: 'G' }] } };
        }, tol: 1e-3 }
    ],
    'fm2-kin': [
      { v: { c: [1.5, 4, 0.1, 2], X: [0, 6, 0.05, 1.5] },
        lab: { X: 'x' },
        sim: R`A particle moves so that its velocity at position $x$ is $v = c + \sin x$. Follow it in tiny time steps for a thousandth of a second either side of $x$ and measure its acceleration from how its position changes. Compare with $v\frac{dv}{dx} = (c + \sin x)\cos x$.`,
        a: 'Acceleration measured in time', b: R`$v\frac{dv}{dx}$`,
        run: (v, S) => {
          const vel = (t, x) => v.c + Math.sin(x), h = 1e-3, xp = S.ode(vel, 0, v.X, h, 20), xm = S.ode(vel, 0, v.X, -h, 20);
          const acc = (xp - 2 * v.X + xm) / (h * h), b = (v.c + Math.sin(v.X)) * Math.cos(v.X), y0 = v.c + Math.sin(v.X), m = Math.cos(v.X);
          return { a: acc, b, fig: { x: [-0.2, 6.5], y: [0, 5.2], fns: [{ f: (x) => v.c + Math.sin(x) }, { f: (x) => y0 + m * (x - v.X), c: 1, d: true, a: v.X - 1, b: v.X + 1 }], pts: [{ x: v.X, y: y0, l: R`v against x` }] } };
        }, tol: 1e-5 },
      { v: { k: [0.1, 2, 0.1, 0.5], v0: [6, 30, 1, 20], v1: [0.5, 5, 0.5, 2] },
        lab: { v0: R`v_0`, v1: R`v_1` },
        sim: R`A ball is thrown up at $v_0$ against air resistance, so $\frac{dv}{dt} = -g - kv$. Follow it in tiny steps and time how long it takes to slow to $v_1$. Separating the variables gives $t = \int_{v_1}^{v_0} \frac{dv}{g + kv} = \frac1k\ln\frac{g + kv_0}{g + kv_1}$.`,
        a: R`Time to slow to $v_1$, by stepping`, b: R`$\int \frac{dv}{g + kv}$`,
        run: (v) => {
          const acc = (x, u) => -g - v.k * u, dt = 1e-4, path = [[0, v.v0]]; let x = 0, u = v.v0, t = 0, T = NaN;
          for (let i = 0; i < 1e6; i++) { const [x2, u2] = rk(x, u, acc, dt); if (u2 <= v.v1) { T = t + dt * (u - v.v1) / (u - u2); break; } x = x2; u = u2; t += dt; if (i % 200 === 0) path.push([t, u]); }
          path.push([T, v.v1]);
          return { a: T, b: Math.log((g + v.k * v.v0) / (g + v.k * v.v1)) / v.k, note: R`Without air resistance it would take $\frac{v_0 - v_1}{g} = ${((v.v0 - v.v1) / g).toFixed(3)}$ s.`,
            fig: { x: [-0.1, 3.2], y: [0, 31], polys: [{ p: path, open: true }], segs: [{ x1: 0, y1: v.v1, x2: 3.2, y2: v.v1, c: 5, d: true }], pts: [{ x: T, y: v.v1, c: 1 }] } };
        }, tol: 1e-6 }
    ],
    'fm2-dyn': [
      { v: { lam: [5, 100, 5, 20], l: [0.5, 2, 0.1, 1], m: [0.2, 2, 0.1, 0.5] },
        lab: { lam: R`\lambda` },
        sim: R`Hang a mass $m$ on a spring of natural length $l$ and modulus $\lambda$, and let go at the natural length. Follow it in tiny steps, with forces $mg$ down and $\frac{\lambda e}{l}$ up, and time a full oscillation. Its acceleration is $-\omega^2x$ about the equilibrium, with $\omega^2 = \frac{\lambda}{ml}$, so the period should be $\frac{2\pi}{\omega}$.`,
        a: 'Period measured', b: R`$\frac{2\pi}{\omega}$`,
        run: (v) => {
          const acc = (e, u) => g - v.lam * e / (v.l * v.m), dt = 2e-4, ts = [], path = [];
          let e = 0, u = 0, t = 0;
          for (let i = 0; i < 2e5 && ts.length < 2; i++) { const [e2, u2] = rk(e, u, acc, dt); if (u > 0 && u2 <= 0) ts.push(t + dt * u / (u - u2)); e = e2; u = u2; t += dt; if (i % 25 === 0) path.push([t, -e]); }
          const T = ts[1] - ts[0], w = Math.sqrt(v.lam / (v.m * v.l)), mid = v.m * g * v.l / v.lam;
          return { a: T, b: 2 * Math.PI / w, note: R`It oscillates about the point where the spring holds the weight, ${(100 * mid).toFixed(1)} cm below the natural length; gravity moves the centre, not the period.`,
            fig: { x: [0, t], polys: [{ p: path, open: true }], segs: [{ x1: 0, y1: -mid, x2: t, y2: -mid, c: 5, d: true }], pts: ts.map((s) => ({ x: s, y: -2 * mid, c: 1 })) } };
        }, tol: 1e-6 },
      { v: { w: [0.5, 5, 0.1, 2], A: [0.5, 3, 0.1, 2], p: [-0.95, 0.95, 0.05, 0.5] },
        lab: { w: R`\omega`, A: 'a', p: R`x \div a` },
        sim: R`A particle starts at rest at $x = a$ with $\ddot x = -\omega^2x$. Follow it in tiny steps until it passes $x$ and measure its speed there. Compare $v^2$ with $\omega^2(a^2 - x^2)$. The picture plots its speed against its position: an ellipse.`,
        a: R`$v^2$ measured`, b: R`$\omega^2(a^2 - x^2)$`,
        run: (v) => {
          const acc = (x) => -v.w * v.w * x, dt = 1e-3, X = v.p * v.A, path = [];
          let x = v.A, u = 0, V = NaN;
          for (let i = 0; i < 2e5; i++) { const [x2, u2] = rk(x, u, acc, dt); if (x2 <= X) { let lo = 0, hi = dt; for (let j = 0; j < 50; j++) { const m = (lo + hi) / 2; if (rk(x, u, acc, m)[0] > X) lo = m; else hi = m; } V = rk(x, u, acc, (lo + hi) / 2)[1]; break; } x = x2; u = u2; if (i % 20 === 0) path.push([x, u]); }
          path.push([X, V]);
          const ell = []; for (let i = 0; i <= 80; i++) ell.push([v.A * Math.cos(2 * Math.PI * i / 80), v.A * v.w * Math.sin(2 * Math.PI * i / 80)]);
          return { a: V * V, b: v.w * v.w * (v.A * v.A - X * X), fig: { eq: true, polys: [{ p: ell, c: 5, w: 1 }, { p: path, open: true }], pts: [{ x: X, y: V, c: 1, l: 'v' }] } };
        }, tol: 1e-6 }
    ]
  });
})();
