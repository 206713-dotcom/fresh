/* Elements — Prove it simulations: A Level Mathematics · Mechanics Year 2. Format in js/el-prove.js. */
(function () {
  const R = String.raw, g = 9.8, rad = Math.PI / 180;
  /* a block on a rough floor pulled by P newtons at th radians above the horizontal, after a 0.05 s settle and a steady ramp of ramp seconds.
     The floor is a stiff damped spring; friction comes from a bristle model of the two surfaces (LuGre), whose bristles
     can hold at most mu times the push between the surfaces. Returns the block's motion. */
  const slide = (m, mu, P, th, T, ramp = 0.05) => {
    const dt = 2e-4, kn = 1e5 * m, cn = 1.4 * Math.sqrt(kn * m), s0 = 1e5 * m, s1 = 1.4 * Math.sqrt(s0 * m), out = {};
    let x = 0, v = 0, y = 0, vy = 0, z = 0, t = 0;
    const t0 = 0.05 + ramp, steps = Math.round((t0 + T) / dt);
    for (let i = 0; i < steps; i++) {
      const p = t < 0.05 ? 0 : t < t0 ? P * (t - 0.05) / ramp : P;
      const N = Math.max(0, -kn * y - cn * vy), Fc = mu * N;
      const zn = Fc > 0 ? (z + v * dt) / (1 + s0 * Math.abs(v) * dt / Fc) : 0, zd = (zn - z) / dt;
      const F = s0 * zn + s1 * zd;
      v += (p * Math.cos(th) - F) / m * dt; vy += ((p * Math.sin(th) + N) / m - g) * dt; x += v * dt; y += vy * dt; z = zn; t += dt;
      if (Math.abs(t - (t0 + T - 0.3)) < dt / 2) { out.v1 = v; out.t1 = t; }
      if (Math.abs(t - t0) < dt / 2) out.x0 = x;
    }
    out.x = x; out.v = v; out.t = t; out.N = Math.max(0, -kn * y - cn * vy);
    return out;
  };
  const box = (cx, cy, s, a) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => [cx + s / 2 * (p * Math.cos(a) - q * Math.sin(a)), cy + s / 2 * (p * Math.sin(a) + q * Math.cos(a))]);
  /* one Runge–Kutta step of a projectile, state [x, y, vx, vy] */
  const proj = (st, h) => EL.prove.tools(1).ode((t, s) => [s[2], s[3], 0, -g], 0, st, h, 1);
  EL.prove.add({
    'ma-moments': [
      { v: { F: [1, 20, 0.5, 8], r: [0.5, 4, 0.1, 3], th: [10, 170, 5, 60] },
        lab: { th: R`\theta^\circ` },
        sim: R`A force $F$ pulls the end of a rod, $r$ from the pivot, at $\theta$ to the rod. Turn the rod through a tiny angle and measure the work the force does; work per radian is the turning effect. Compare with $F \times d$, where $d = r\sin\theta$ is the perpendicular distance to the line of action.`,
        a: 'Work per radian of turn', b: R`$F \times d$`,
        run: (v) => {
          const t = v.th * rad, f = [v.F * Math.cos(t), v.F * Math.sin(t)], h = 1e-6;
          const W = (q) => f[0] * (v.r * Math.cos(q) - v.r) + f[1] * v.r * Math.sin(q);
          const d = v.r * Math.sin(t), L = 1 + v.F / 10, e = [Math.cos(t), Math.sin(t)];
          const k = -v.r * e[0], foot = [v.r + k * e[0], k * e[1]];
          return { a: (W(h) - W(-h)) / (2 * h), b: v.F * d,
            fig: { x: [-3, 6], y: [-2.5, 4.5], eq: true, axes: false,
              segs: [{ x1: 0, y1: 0, x2: v.r, y2: 0, c: 4, w: 4 }, { x1: v.r - 6 * e[0], y1: -6 * e[1], x2: v.r + 6 * e[0], y2: 6 * e[1], c: 5, d: true }, { x1: 0, y1: 0, x2: foot[0], y2: foot[1], c: 2 }],
              arrows: [{ x1: v.r, y1: 0, x2: v.r + L * e[0], y2: L * e[1], c: 1, w: 3 }],
              pts: [{ x: 0, y: 0, c: 4, l: 'pivot' }, { x: foot[0], y: foot[1], c: 2, r: 3 }],
              text: [{ x: foot[0] / 2 - 0.3, y: foot[1] / 2 + 0.3, s: 'd', c: 2 }, { x: v.r + L * e[0] + 0.3, y: L * e[1] + 0.3, s: 'F', c: 1 }] } };
        } },
      { v: { W: [0, 100, 5, 40], xw: [0, 6, 0.1, 4.5], P: [0, 6, 0.5, 0] },
        lab: { xw: R`x_W` },
        sim: R`A 6 m beam weighing 50 N rests on supports at $A$ ($x = 1$) and $B$ ($x = 6$), with a load $W$ at $x_W$. Let the supports be stiff springs and find where the beam settles by sliding downhill in energy. Then take moments about any point $P$ and resolve: the reactions come out the same wherever $P$ is.`,
        a: R`$R_B$ from the springs settling`, b: R`$R_B$ from moments about $P$`,
        run: (v) => {
          const xa = 1, xb = 6, k = 1e4, loads = [[50, 3], [v.W, v.xw]];
          const U = (ya, yb) => 0.5 * k * (ya * ya + yb * yb) - loads.reduce((s, [w, x]) => s + w * (ya + (yb - ya) * (x - xa) / (xb - xa)), 0);
          let ya = 0, yb = 0; const h = 1e-6;
          for (let i = 0; i < 80; i++) {
            const ga = (U(ya + h, yb) - U(ya - h, yb)) / (2 * h), gb = (U(ya, yb + h) - U(ya, yb - h)) / (2 * h);
            ya -= 0.5 * ga / k; yb -= 0.5 * gb / k;
          }
          const RA = k * ya, RB = k * yb, Wt = 50 + v.W, MP = loads.reduce((s, [w, x]) => s + w * (x - v.P), 0);
          const RBf = (MP - Wt * (xa - v.P)) / (xb - xa), RAf = Wt - RBf, sc = 1 / 40;
          return { a: RB, b: RBf, ok: Math.abs(RB - RBf) < 1e-6 * Math.max(1, RBf) && Math.abs(RA - RAf) < 1e-6 * Math.max(1, RAf),
            note: R`$R_A = ${RAf.toFixed(2)}$ N and $R_B = ${RBf.toFixed(2)}$ N, whichever point you take moments about. The springs gave ${RA.toFixed(2)} N and ${RB.toFixed(2)} N.`,
            fig: { x: [-0.5, 6.5], y: [-2.2, 2.6], eq: true, axes: false,
              polys: [{ p: [[0, 0], [6, 0], [6, 0.15], [0, 0.15]], c: 4, fill: true }, { p: [[xa, 0], [xa - 0.2, -0.35], [xa + 0.2, -0.35]], c: 5 }, { p: [[xb, 0], [xb - 0.2, -0.35], [xb + 0.2, -0.35]], c: 5 }],
              arrows: [{ x1: 3, y1: 0.15, x2: 3, y2: 0.15 - 50 * sc, c: 4 }, { x1: v.xw, y1: 0.15, x2: v.xw, y2: 0.15 - v.W * sc, c: 2 }, { x1: xa, y1: 0, x2: xa, y2: RAf * sc, c: 1 }, { x1: xb - 0.12, y1: 0, x2: xb - 0.12, y2: RBf * sc, c: 1 }],
              pts: [{ x: v.P, y: 0.075, c: 3, r: 5, l: 'P' }], text: [{ x: xa, y: -0.7, s: 'A', c: 5 }, { x: xb, y: -0.7, s: 'B', c: 5 }] } };
        } }
    ],
    'ma-friction': [
      { v: { P: [0, 60, 0.5, 20], m: [1, 10, 0.5, 4], mu: [0.1, 0.8, 0.05, 0.4] },
        lab: { mu: R`\mu` },
        sim: R`Pull a block of $m$ kg along a rough floor with $P$ newtons. The surfaces are modelled as tiny bristles that bend and grip. Measure the friction from the motion, $P - ma$, and compare with the law: friction matches $P$ up to its limit $\mu R$, then stays at $\mu R$.`,
        a: R`Friction measured, $P - ma$`, b: R`The law: $P$, at most $\mu R$`,
        run: (v) => {
          const o = slide(v.m, v.mu, v.P, 0, 1), acc = (o.v - o.v1) / (o.t - o.t1), F = v.P - v.m * acc, lim = v.mu * v.m * g;
          return { a: F, b: Math.min(v.P, lim),
            note: o.x - o.x0 > 1e-3 ? R`It slides: friction has reached its limit $\mu R = ${lim.toFixed(2)}$ N. The bristle model is not the law, so tiny differences remain.` : R`It holds: friction is only as large as it needs to be, below its limit $\mu R = ${lim.toFixed(2)}$ N.`,
            fig: { x: [0, 62], y: [0, 82], fns: [{ f: (p) => Math.min(p, lim), c: 1 }], pts: [{ x: v.P, y: F, c: 0, l: 'measured' }], text: [{ x: 45, y: lim + 5, s: R`μR`, c: 1 }, { x: 52, y: 6, s: 'pull P', c: 5 }] } };
        }, tol: 1e-3 },
      { v: { m: [1, 10, 0.5, 3], al: [5, 80, 1, 30] },
        lab: { al: R`\alpha^\circ` },
        sim: R`A block of $m$ kg sits on a smooth slope, held by a spring parallel to the slope. The slope itself is a stiff spring. Let it settle, then read the spring's pull and the slope's push. Compare them with $mg\sin\alpha$ and $mg\cos\alpha$: the dashed parts of the weight, which they balance.`,
        a: 'Pull in the spring, measured', b: R`$mg\sin\alpha$`,
        run: (v) => {
          const a = v.al * rad, t = [Math.cos(a), Math.sin(a)], n = [-Math.sin(a), Math.cos(a)], k = 1e6 * v.m, ks = 1e4 * v.m, c = 1.4 * Math.sqrt(ks * v.m), cn = 1.4 * Math.sqrt(k * v.m), dt = 5e-5;
          const A = [3 * t[0], 3 * t[1]]; let p = [2 * t[0], 2 * t[1]], u = [0, 0], N = 0, T = 0;
          for (let i = 0; i < 40000; i++) {
            const h = p[0] * n[0] + p[1] * n[1], un = u[0] * n[0] + u[1] * n[1];
            N = h < 0 ? Math.max(0, -k * h - cn * un) : 0;
            const d = [A[0] - p[0], A[1] - p[1]], L = Math.hypot(d[0], d[1]); T = ks * (L - 1);
            const f = [N * n[0] + T * d[0] / L - c * u[0], N * n[1] + T * d[1] / L - c * u[1] - v.m * g];
            u = [u[0] + f[0] / v.m * dt, u[1] + f[1] / v.m * dt]; p = [p[0] + u[0] * dt, p[1] + u[1] * dt];
          }
          const W = v.m * g, Ws = W * Math.sin(a), Wc = W * Math.cos(a), b = [2.5 * t[0], 2.5 * t[1]], c0 = [b[0] + 0.32 * n[0], b[1] + 0.32 * n[1]], L = 1.4;
          return { a: T, b: Ws, ok: Math.abs(T - Ws) <= 1e-3 * Math.max(1, Ws) && Math.abs(N - Wc) <= 1e-3 * Math.max(1, Wc),
            note: R`The slope pushes back with ${N.toFixed(3)} N; $mg\cos\alpha = ${Wc.toFixed(3)}$ N. (The slope gives a little, so the last digits can differ.)`,
            fig: { x: [-0.5, 5.5], y: [-0.5, 5.5], eq: true, axes: false,
              polys: [{ p: [[0, 0], [5 * t[0], 0], [5 * t[0], 5 * t[1]]], c: 5 }, { p: box(c0[0], c0[1], 0.64, a), c: 0, fill: true }],
              arrows: [{ x1: c0[0], y1: c0[1], x2: c0[0], y2: c0[1] - L, c: 4 }, { x1: c0[0], y1: c0[1], x2: c0[0] - L * Math.sin(a) * t[0], y2: c0[1] - L * Math.sin(a) * t[1], c: 2, d: true }, { x1: c0[0], y1: c0[1], x2: c0[0] - L * Math.cos(a) * n[0], y2: c0[1] - L * Math.cos(a) * n[1], c: 3, d: true },
                { x1: c0[0], y1: c0[1], x2: c0[0] + L * T / W * t[0], y2: c0[1] + L * T / W * t[1], c: 1, w: 3 }, { x1: c0[0], y1: c0[1], x2: c0[0] + L * N / W * n[0], y2: c0[1] + L * N / W * n[1], c: 0, w: 3 }],
              text: [{ x: c0[0] + 0.25, y: c0[1] - L - 0.2, s: 'mg', c: 4 }, { x: 1.1, y: 0.2, s: 'α', c: 5 }] } };
        } }
    ],
    'ma-projectiles': [
      { v: { u: [5, 30, 0.5, 20], al: [5, 85, 1, 40], t: [0, 4, 0.05, 1.5] },
        lab: { al: R`\alpha^\circ` },
        sim: R`Launch at speed $u$ and angle $\alpha$, with gravity the only force, and follow the projectile in small steps for $t$ seconds. Compare its position with $x = (u\cos\alpha)t$ and $y = (u\sin\alpha)t - \frac12gt^2$.`,
        a: R`Height $y$ after stepping`, b: R`$(u\sin\alpha)t - \tfrac12gt^2$`,
        run: (v, S) => {
          const a = v.al * rad, st0 = [0, 0, v.u * Math.cos(a), v.u * Math.sin(a)], path = [[0, 0]];
          let st = st0;
          for (let i = 1; i <= 40; i++) { st = S.ode((t, s) => [s[2], s[3], 0, -g], 0, st, v.t / 40, 10); path.push([st[0], st[1]]); }
          const X = v.u * Math.cos(a) * v.t, Y = v.u * Math.sin(a) * v.t - 0.5 * g * v.t * v.t;
          return { a: st[1], b: Y, ok: Math.abs(st[1] - Y) < 1e-6 * Math.max(1, Math.abs(Y)) && Math.abs(st[0] - X) < 1e-6 * Math.max(1, X),
            note: R`Across: ${st[0].toFixed(4)} m by stepping, $(u\cos\alpha)t = ${X.toFixed(4)}$ m.`,
            fig: { x: [-2, 95], polys: [{ p: path, open: true }], pts: [{ x: st[0], y: st[1] }], arrows: [{ x1: st[0], y1: st[1], x2: st[0] + st[2] / 2, y2: st[1], c: 1 }, { x1: st[0], y1: st[1], x2: st[0], y2: st[1] + st[3] / 2, c: 2 }] } };
        } },
      { v: { u: [2, 40, 0.5, 20], al: [5, 85, 1, 30] },
        lab: { al: R`\alpha^\circ` },
        sim: R`Launch from level ground and follow the projectile in hundredth-of-a-second steps until it lands; measure how far it went. Compare with $\frac{u^2\sin 2\alpha}{g}$. The dashed path, at $90^\circ - \alpha$, lands in the same place.`,
        a: 'Range measured by stepping', b: R`$\frac{u^2\sin 2\alpha}{g}$`,
        run: (v, S) => {
          const fly = (al) => {
            let st = [0, 0, v.u * Math.cos(al), v.u * Math.sin(al)]; const path = [[0, 0]];
            for (let i = 0; i < 100000; i++) {
              const nx = proj(st, 0.01);
              if (nx[1] < 0) { const tau = S.root((h) => proj(st, h)[1], 0, 0.01); st = proj(st, tau); path.push([st[0], 0]); break; }
              st = nx; if (i % 5 === 0) path.push([st[0], st[1]]);
            }
            return { x: st[0], path };
          };
          const a = v.al * rad, A = fly(a), B = fly(Math.PI / 2 - a), Rf = v.u * v.u * Math.sin(2 * a) / g;
          return { a: A.x, b: Rf, fig: { x: [-1, Math.max(4, Rf * 1.1)], polys: [{ p: B.path, open: true, c: 5 }, { p: A.path, open: true }], pts: [{ x: A.x, y: 0, l: 'lands' }] } };
        }, tol: 1e-6 }
    ],
    'ma-appforces': [
      { v: { W: [5, 100, 5, 40], t1: [10, 80, 1, 30], t2: [10, 80, 1, 50] },
        lab: { t1: R`\theta_1^\circ`, t2: R`\theta_2^\circ` },
        sim: R`A weight $W$ hangs from two stiff elastic strings, at about $\theta_1$ and $\theta_2$ above the horizontal. Let it drop and settle, and read the tensions from the strings' stretch. Then resolve at the settled position: $\sum F_x = 0$ and $\sum F_y = 0$ give the tensions too.`,
        a: R`$T_1$ from the stretch`, b: R`$T_1$ from resolving`,
        run: (v) => {
          const m = v.W / g, k = 2e4 * m, c = 1.4 * Math.sqrt(k * m), dt = 5e-4;
          const A1 = [-Math.cos(v.t1 * rad), Math.sin(v.t1 * rad)], A2 = [Math.cos(v.t2 * rad), Math.sin(v.t2 * rad)];
          let p = [0, 0], u = [0, 0], T1 = 0, T2 = 0, e1, e2;
          for (let i = 0; i < 3000; i++) {
            const d1 = [A1[0] - p[0], A1[1] - p[1]], d2 = [A2[0] - p[0], A2[1] - p[1]], L1 = Math.hypot(...d1), L2 = Math.hypot(...d2);
            T1 = Math.max(0, k * (L1 - 1)); T2 = Math.max(0, k * (L2 - 1)); e1 = [d1[0] / L1, d1[1] / L1]; e2 = [d2[0] / L2, d2[1] / L2];
            const f = [T1 * e1[0] + T2 * e2[0] - c * u[0], T1 * e1[1] + T2 * e2[1] - v.W - c * u[1]];
            u = [u[0] + f[0] / m * dt, u[1] + f[1] / m * dt]; p = [p[0] + u[0] * dt, p[1] + u[1] * dt];
          }
          /* resolve: T1 e1 + T2 e2 = (0, W) */
          const D = e1[0] * e2[1] - e1[1] * e2[0], R1 = (0 * e2[1] - v.W * e2[0]) / D, R2 = (e1[0] * v.W - e1[1] * 0) / D, s = 0.9 / v.W;
          return { a: T1, b: R1, ok: Math.abs(T1 - R1) < 1e-5 * Math.max(1, R1) && Math.abs(T2 - R2) < 1e-5 * Math.max(1, R2),
            note: R`$T_2$: ${T2.toFixed(3)} N from the stretch, ${R2.toFixed(3)} N from resolving.`,
            fig: { x: [-1.4, 1.4], y: [-1.2, 1.1], eq: true, axes: false,
              segs: [{ x1: p[0], y1: p[1], x2: A1[0], y2: A1[1], c: 5 }, { x1: p[0], y1: p[1], x2: A2[0], y2: A2[1], c: 5 }],
              arrows: [{ x1: p[0], y1: p[1], x2: p[0] + T1 * s * e1[0], y2: p[1] + T1 * s * e1[1], c: 0, w: 3 }, { x1: p[0], y1: p[1], x2: p[0] + T2 * s * e2[0], y2: p[1] + T2 * s * e2[1], c: 1, w: 3 }, { x1: p[0], y1: p[1], x2: p[0], y2: p[1] - 0.9, c: 4, w: 3 }],
              pts: [{ x: A1[0], y: A1[1], c: 5 }, { x: A2[0], y: A2[1], c: 5 }, { x: p[0], y: p[1], c: 4 }],
              text: [{ x: p[0] + 0.15, y: p[1] - 0.95, s: 'W', c: 4 }] } };
        } },
      { v: { m: [1, 10, 0.5, 5], mu: [0.1, 0.8, 0.05, 0.4], th: [0, 60, 5, 20] },
        lab: { mu: R`\mu`, th: R`\theta^\circ` },
        sim: R`A rope at $\theta$ above the horizontal pulls a block of $m$ kg on a rough floor, whose surfaces are modelled as gripping bristles. Try pull after pull, halving the gap each time, to find the least pull that moves it. At the point of slipping $F = \mu R$, with $R = mg - P\sin\theta$, so $P = \frac{\mu mg}{\cos\theta + \mu\sin\theta}$.`,
        a: 'Least pull that moves it, by trial', b: R`From $F = \mu R$`,
        run: (v) => {
          const th = v.th * rad, moves = (P) => { const o = slide(v.m, v.mu, P, th, 0.6, 0.6); return o.x - o.x0 > 1e-3; };
          let lo = 0, hi = v.m * g;
          for (let i = 0; i < 18; i++) { const mid = (lo + hi) / 2; if (moves(mid)) hi = mid; else lo = mid; }
          const P = (lo + hi) / 2, Pf = v.mu * v.m * g / (Math.cos(th) + v.mu * Math.sin(th)), Rr = v.m * g - Pf * Math.sin(th), L = 1.2 / (v.m * g);
          return { a: P, b: Pf,
            note: R`At that pull the floor pushes up with $R = ${Rr.toFixed(2)}$ N, less than $mg = ${(v.m * g).toFixed(2)}$ N, because the rope lifts a little. The bristle model is not the law, so tiny differences remain.`,
            fig: { x: [-2, 2.5], y: [-0.6, 2], eq: true, axes: false,
              segs: [{ x1: -2, y1: 0, x2: 2.5, y2: 0, c: 5 }], polys: [{ p: [[-0.4, 0], [0.4, 0], [0.4, 0.6], [-0.4, 0.6]], fill: true, c: 0 }],
              arrows: [{ x1: 0.4, y1: 0.3, x2: 0.4 + Pf * L * Math.cos(th) * 1.5, y2: 0.3 + Pf * L * Math.sin(th) * 1.5, c: 1, w: 3 }, { x1: -0.4, y1: 0.02, x2: -0.4 - v.mu * Rr * L * 1.5, y2: 0.02, c: 2, w: 3 }, { x1: 0, y1: 0, x2: 0, y2: Rr * L, c: 3 }],
              text: [{ x: 1.4, y: 1.2, s: 'P', c: 1 }, { x: -1.2, y: 0.25, s: 'μR', c: 2 }, { x: 0.18, y: Rr * L + 0.12, s: 'R', c: 3 }] } };
        }, tol: 0.005 }
    ],
    'ma-furtherkin': [
      { v: { p: [-2, 2, 0.5, 1], q: [0.5, 3, 0.5, 1], t: [0, 4, 0.05, 1.5] },
        sim: R`The particle moves along $\mathbf r = (pt^2 - 3t)\mathbf i + 2\sin(qt)\,\mathbf j$. Measure its velocity from a tiny step along the path, $\frac{\delta\mathbf r}{\delta t}$, and compare with differentiating each component: $(2pt - 3)\mathbf i + 2q\cos(qt)\,\mathbf j$.`,
        a: R`Speed from a tiny step $\frac{|\delta\mathbf r|}{\delta t}$`, b: R`Speed from $\frac{d\mathbf r}{dt}$`,
        run: (v) => {
          const r = (t) => [v.p * t * t - 3 * t, 2 * Math.sin(v.q * t)], h = 1e-6, A = r(v.t + h), B = r(v.t - h);
          const m = [(A[0] - B[0]) / (2 * h), (A[1] - B[1]) / (2 * h)], d = [2 * v.p * v.t - 3, 2 * v.q * Math.cos(v.q * v.t)], P = r(v.t), path = [];
          for (let i = 0; i <= 120; i++) path.push(r(4 * i / 120));
          return { a: Math.hypot(...m), b: Math.hypot(...d), ok: Math.abs(m[0] - d[0]) < 1e-5 * Math.max(1, Math.abs(d[0])) && Math.abs(m[1] - d[1]) < 1e-5 * Math.max(1, Math.abs(d[1])),
            note: R`Measured $\mathbf v = (${m[0].toFixed(4)}, ${m[1].toFixed(4)})$; by differentiating, $(${d[0].toFixed(4)}, ${d[1].toFixed(4)})$.`,
            fig: { eq: true, x: [-14, 26], y: [-6, 6], polys: [{ p: path, open: true, c: 5 }], pts: [{ x: P[0], y: P[1] }], arrows: [{ x1: P[0], y1: P[1], x2: P[0] + d[0] / 2, y2: P[1] + d[1] / 2, c: 1, w: 3 }] } };
        } },
      { v: { ax: [-3, 3, 0.5, 1], ay: [-6, 2, 0.5, -2], t: [0, 5, 0.1, 3] },
        lab: { ax: R`a_x`, ay: R`a_y` },
        sim: R`Start at $\mathbf r_0 = \mathbf i + 2\mathbf j$ with velocity $\mathbf u = 3\mathbf i + 4\mathbf j$ and a constant acceleration $\mathbf a$. Follow the particle in small steps for $t$ seconds and compare where it is with $\mathbf r_0 + \mathbf ut + \frac12\mathbf at^2$.`,
        a: R`Distance from $\mathbf r_0$, by stepping`, b: R`$|\mathbf ut + \tfrac12\mathbf at^2|$`,
        run: (v, S) => {
          const f = (t, s) => [s[2], s[3], v.ax, v.ay], path = [[1, 2]]; let st = [1, 2, 3, 4];
          for (let i = 1; i <= 40; i++) { st = S.ode(f, 0, st, v.t / 40, 10); path.push([st[0], st[1]]); }
          const X = 1 + 3 * v.t + 0.5 * v.ax * v.t * v.t, Y = 2 + 4 * v.t + 0.5 * v.ay * v.t * v.t;
          const dm = Math.hypot(st[0] - 1, st[1] - 2), df = Math.hypot(X - 1, Y - 2);
          return { a: dm, b: df, ok: Math.abs(st[0] - X) < 1e-6 * Math.max(1, Math.abs(X)) && Math.abs(st[1] - Y) < 1e-6 * Math.max(1, Math.abs(Y)),
            note: R`By stepping it is at $(${st[0].toFixed(3)}, ${st[1].toFixed(3)})$; the formula says $(${X.toFixed(3)}, ${Y.toFixed(3)})$.`,
            fig: { eq: true, polys: [{ p: path, open: true }], pts: [{ x: 1, y: 2, c: 5, l: 'start' }, { x: st[0], y: st[1] }], arrows: [{ x1: st[0], y1: st[1], x2: st[0] + v.ax, y2: st[1] + v.ay, c: 2 }] } };
        } }
    ]
  });
})();
