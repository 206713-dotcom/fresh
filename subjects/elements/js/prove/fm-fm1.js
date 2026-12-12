/* Elements — Prove it simulations: Further Mathematics · Further Mechanics 1. Format in js/el-prove.js. */
(function () {
  const R = String.raw, g = 9.8, rad = Math.PI / 180;
  /* the damping of a spring contact that gives roughly a coefficient of restitution e */
  const zeta = (e) => (e >= 1 ? 0 : -Math.log(e) / Math.sqrt(Math.PI * Math.PI + Math.log(e) ** 2));
  /* a direct collision on a line: the bodies touch at t = 0 and press on each other through a stiff spring with a damper,
     which can push but never pull. Followed in tiny steps until they separate. W adds up force × distance squashed. */
  const collide = (m1, m2, u1, u2, e, dt = 2e-5) => {
    const mu = m1 * m2 / (m1 + m2), w = 50, k = mu * w * w, c = 2 * zeta(e) * mu * w, tr = [], every = Math.round(8e-4 / dt);
    let x1 = 0, x2 = 0, v1 = u1, v2 = u2, W = 0, t = 0, i = 0;
    while (i < 100000) {
      const d = x1 - x2; if (d < 0 && i > 0) break;
      const F = Math.max(0, k * d + c * (v1 - v2));
      v1 -= F / m1 * dt; v2 += F / m2 * dt;
      const dx1 = v1 * dt, dx2 = v2 * dt; x1 += dx1; x2 += dx2; W += F * (dx1 - dx2); t += dt; i++;
      if (i % every === 0) tr.push({ t, v1, v2, F, W, K: 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2 });
    }
    return { v1, v2, W, t, tr };
  };
  /* the same contact for a ball against a fixed smooth wall, in two dimensions: only the push at right angles acts */
  const wall = (m, ux, uy, e) => {
    const w = 50, k = m * w * w, c = 2 * zeta(e) * m * w, dt = 2e-5, force = (x, vx) => (x < 0 ? 0 : Math.max(0, k * x + c * vx)), Fs = [];
    let x = 0, y = 0, vx = ux, vy = uy, i = 0, A = 0, F = force(0, ux);
    while (i < 100000) {
      vx -= F / m * dt; x += vx * dt; y += vy * dt; i++;
      const F2 = force(x, vx); A += (F + F2) / 2 * dt; F = F2;
      if (i % 20 === 0) Fs.push([i * dt, F]);
      if (x < 0) break;
    }
    return { vx, vy, Fs, A, t: i * dt };
  };
  const arrow = (x, y, dx, dy, c) => ({ x1: x, y1: y, x2: x + dx, y2: y + dy, c, w: 3 });
  EL.prove.add({
    'fm1-momentum': [
      { v: { m: [0.1, 2, 0.1, 0.5], u: [1, 20, 0.5, 8], e: [0.2, 1, 0.05, 0.7] },
        sim: R`A ball of $m$ kg hits a wall at $u$ m/s. The wall is a stiff spring with a damper ($e$ sets how bouncy). Record the wall's force every hundred-thousandth of a second and add up the area under the force–time graph. Compare it with $mv - mu$, taking away from the wall as positive.`,
        a: 'Area under the force–time graph', b: R`$mv - mu$`,
        run: (v) => {
          const o = wall(v.m, v.u, 0, v.e), vout = -o.vx, I = v.m * vout - v.m * (-v.u);
          const poly = [[0, 0]].concat(o.Fs, [[o.t, 0]]);
          return { a: o.A, b: I, note: R`It came in at ${v.u} m/s and left at ${vout.toFixed(3)} m/s, after ${(1000 * o.t).toFixed(1)} ms against the wall.`,
            fig: { x: [-0.005, o.t * 1.15], polys: [{ p: poly, c: 1, fill: true }], text: [{ x: o.t * 0.5, y: -0.06 * Math.max(...o.Fs.map((p) => p[1])), s: 'time (s)', c: 5 }] } };
        }, tol: 2e-3 },
      { v: { m1: [0.5, 5, 0.5, 2], m2: [0.5, 5, 0.5, 3], u1: [1, 10, 0.5, 5], u2: [-6, 0.5, 0.5, -2] },
        lab: { m1: R`m_1`, m2: R`m_2`, u1: R`u_1`, u2: R`u_2` },
        sim: R`Two balls collide head-on, pressing on each other through a stiff spring with a damper. Follow them in tiny steps until they part, read their velocities, and compare the total momentum after with the total before.`,
        a: R`$m_1v_1 + m_2v_2$, measured after`, b: R`$m_1u_1 + m_2u_2$ before`,
        run: (v) => {
          const o = collide(v.m1, v.m2, v.u1, v.u2, 0.6), r1 = 0.3 * Math.sqrt(v.m1), r2 = 0.3 * Math.sqrt(v.m2), s = 0.35;
          return { a: v.m1 * o.v1 + v.m2 * o.v2, b: v.m1 * v.u1 + v.m2 * v.u2,
            note: R`After: $v_1 = ${o.v1.toFixed(3)}$, $v_2 = ${o.v2.toFixed(3)}$ m/s. Each ball's change in momentum is equal and opposite.`,
            fig: { x: [-5, 5], y: [-2.2, 2.2], eq: true, axes: false,
              circles: [{ x: -r1, y: 1, r: r1, c: 0, fill: true }, { x: r2, y: 1, r: r2, c: 1, fill: true }, { x: -r1 - 0.6, y: -1, r: r1, c: 0, fill: true }, { x: r2 + 0.6, y: -1, r: r2, c: 1, fill: true }],
              arrows: [arrow(-r1, 1, s * v.u1, 0, 0), arrow(r2, 1, s * v.u2, 0, 1), arrow(-r1 - 0.6, -1, s * o.v1, 0, 0), arrow(r2 + 0.6, -1, s * o.v2, 0, 1)],
              text: [{ x: -4, y: 1, s: 'before', c: 5 }, { x: -4, y: -1, s: 'after', c: 5 }] } };
        }, tol: 1e-9 }
    ],
    'fm1-work': [
      { v: { F: [5, 50, 1, 20], th: [0, 75, 1, 30], d: [1, 10, 0.5, 5] },
        lab: { th: R`\theta^\circ` },
        sim: R`A rope pulls a 10 kg box from rest along a smooth floor with $F$ newtons at $\theta$ above the horizontal. Follow it in thousandth-of-a-second steps until it has gone $d$ metres and measure the kinetic energy it has gained: that is the work done. Compare with $Fd\cos\theta$.`,
        a: R`Kinetic energy gained, $\tfrac12mv^2$`, b: R`$Fd\cos\theta$`,
        run: (v) => {
          const m = 10, f = [v.F * Math.cos(v.th * rad), v.F * Math.sin(v.th * rad)], dt = 1e-3;
          let x = 0, u = 0, i = 0, KE = NaN;
          while (i < 1e6) { const u2 = u + f[0] / m * dt, x2 = x + (u + u2) / 2 * dt; i++; if (x2 >= v.d) { const s = (v.d - x) / (x2 - x), w = u + s * (u2 - u); KE = 0.5 * m * w * w; break; } x = x2; u = u2; }
          const L = v.F / 20;
          return { a: KE, b: v.F * v.d * Math.cos(v.th * rad), note: R`Only the part of the pull along the floor, $F\cos\theta = ${f[0].toFixed(2)}$ N, speeds the box up; the upward part just lightens it.`,
            fig: { x: [-1, 12], y: [-1, 4], eq: true, axes: false, segs: [{ x1: -1, y1: 0, x2: 12, y2: 0, c: 5 }, { x1: v.d + 0.5, y1: -0.3, x2: v.d + 0.5, y2: 0.3, c: 3, d: true }],
              polys: [{ p: [[0, 0], [1, 0], [1, 0.8], [0, 0.8]], c: 5 }, { p: [[v.d, 0], [v.d + 1, 0], [v.d + 1, 0.8], [v.d, 0.8]], c: 0, fill: true }],
              arrows: [arrow(v.d + 1, 0.4, L * Math.cos(v.th * rad), L * Math.sin(v.th * rad), 1), arrow(v.d + 1, 0.4, L * Math.cos(v.th * rad), 0, 2)], text: [{ x: v.d / 2 + 0.5, y: -0.5, s: 'd', c: 3 }] } };
        }, tol: 1e-5 },
      { v: { m: [1, 10, 0.5, 2], al: [0, 30, 1, 15], P: [0, 100, 5, 30], k: [0, 5, 0.5, 1] },
        lab: { al: R`\alpha^\circ` },
        sim: R`A body of $m$ kg starts up a slope at 5 m/s, pushed by $P$ newtons and slowed by air resistance $kv$. Follow it for 3 seconds, adding up the work done by $P$ and the resistance step by step, and compare with the change in $\frac12mv^2 + mgh$. Gravity is left out of the work: it is already in $mgh$.`,
        a: R`Work by $P$ and the resistance`, b: R`Change in $\tfrac12mv^2 + mgh$`,
        run: (v, S) => {
          const sa = Math.sin(v.al * rad), f = (t, s) => [s[1], (v.P - v.k * s[1]) / v.m - g * sa, (v.P - v.k * s[1]) * s[1]];
          const E = (s) => 0.5 * v.m * s[1] * s[1] + v.m * g * s[0] * sa, pw = [[0, 0]], pe = [[0, 0]], E0 = E([0, 5]);
          let st = [0, 5, 0];
          for (let i = 1; i <= 30; i++) { st = S.ode(f, 0, st, 0.1, 40); pw.push([0.1 * i, st[2]]); pe.push([0.1 * i, E(st) - E0]); }
          return { a: st[2], b: E(st) - E0, note: R`After 3 s it has gone ${st[0].toFixed(2)} m up the slope and is moving at ${st[1].toFixed(2)} m/s.`,
            fig: { x: [-0.1, 3.1], polys: [{ p: pe, open: true, c: 0, w: 4 }, { p: pw, open: true, c: 1 }], text: [{ x: 1.5, y: pw[15][1], s: 'energy (blue) and work (gold) against time', c: 5 }] } };
        } },
      { v: { F: [100, 5000, 100, 2000], u: [1, 40, 1, 15] },
        lab: { u: 'v' },
        sim: R`A 1000 kg car's engine drives it with $F$ newtons against 500 N of resistance. At the moment its speed is $v$, follow it for a hundredth of a second either side and measure the work the engine does, force × distance; divide by the time to get the power. Compare with $Fv$.`,
        a: 'Work ÷ time, measured', b: R`$Fv$`,
        run: (v) => {
          const a = (v.F - 500) / 1000, go = (T) => { let x = 0, w = v.u; const n = 100, dt = T / n; for (let i = 0; i < n; i++) { const w2 = w + a * dt; x += (w + w2) / 2 * dt; w = w2; } return x; };
          const h = 0.01, P = v.F * (go(h) - go(-h)) / (2 * h), curve = [];
          for (let i = -20; i <= 20; i++) curve.push([i / 10, v.F * go(i / 10) / 1000]);
          return { a: P, b: v.F * v.u, note: R`That is ${(P / 1000).toFixed(2)} kW. The car is ${a >= 0 ? 'speeding up' : 'slowing down'}, but at this moment its power is $Fv$.`,
            fig: { x: [-2, 2], polys: [{ p: curve, open: true }], segs: [{ x1: -1.2, y1: -1.2 * v.F * v.u / 1000, x2: 1.2, y2: 1.2 * v.F * v.u / 1000, c: 1, d: true }], pts: [{ x: 0, y: 0, l: 'work (kJ) against time' }] } };
        } }
    ],
    'fm1-elastic': [
      { v: { lam: [5, 100, 5, 20], l: [0.5, 3, 0.1, 1], x: [0.05, 1, 0.05, 0.3] },
        lab: { lam: R`\lambda` },
        sim: R`Build the string from pieces 10 cm long, each needing a pull of $\lambda$ to double its length. Stretch the whole string by $x$, let its beads slide until they settle, and read the tension in the last piece. Compare with $\frac{\lambda x}{l}$: a longer string shares the stretch among more pieces.`,
        a: 'Tension in the settled chain', b: R`$\frac{\lambda x}{l}$`,
        run: (v) => {
          const N = Math.round(v.l / 0.1), L = v.l + v.x, kp = v.lam / 0.1, p = new Array(N + 1).fill(0); p[N] = L;
          for (let s = 0; s < 4000; s++) for (let i = 1; i < N; i++) p[i] = (p[i - 1] + p[i + 1]) / 2;
          const T = kp * (p[N] - p[N - 1] - 0.1);
          return { a: T, b: v.lam * v.x / v.l, note: R`${N} pieces, each stretched ${(100 * (p[N] - p[N - 1] - 0.1)).toFixed(2)} cm.`,
            fig: { x: [-0.2, 4.4], y: [-1.2, 1], axes: false, segs: [{ x1: 0, y1: 0.5, x2: v.l, y2: 0.5, c: 5 }, { x1: 0, y1: -0.5, x2: L, y2: -0.5, c: 0 }],
              pts: Array.from({ length: N + 1 }, (_, i) => ({ x: i * 0.1, y: 0.5, c: 5, r: 2.5 })).concat(p.map((x) => ({ x, y: -0.5, c: 0, r: 2.5 }))),
              arrows: [arrow(L, -0.5, 0.3 + T / 100, 0, 1)], text: [{ x: 0.4, y: 0.75, s: 'natural', c: 5 }, { x: 0.4, y: -0.95, s: 'stretched', c: 0 }] } };
        } },
      { v: { lam: [5, 100, 5, 20], l: [0.5, 3, 0.1, 1], x: [0.05, 1, 0.05, 0.4] },
        lab: { lam: R`\lambda` },
        sim: R`Stretch a string by $x$, tie a 0.5 kg mass to it on a smooth table and let go. Follow the motion in small steps, with tension $\frac{\lambda s}{l}$ at extension $s$, and measure the kinetic energy when the string goes slack. All the stored energy has turned into motion: compare with $\frac{\lambda x^2}{2l}$.`,
        a: 'Kinetic energy when slack', b: R`$\frac{\lambda x^2}{2l}$`,
        run: (v) => {
          const m = 0.5, acc = (s) => -(s > 0 ? v.lam * s / v.l : 0) / m, dt = 1e-4;
          let s = v.x, u = 0, KE = NaN;
          for (let i = 0; i < 2e5; i++) {
            const k1 = [u, acc(s)], k2 = [u + k1[1] * dt / 2, acc(s + k1[0] * dt / 2)], k3 = [u + k2[1] * dt / 2, acc(s + k2[0] * dt / 2)], k4 = [u + k3[1] * dt, acc(s + k3[0] * dt)];
            const s2 = s + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), u2 = u + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
            if (s2 <= 0) { const f = s / (s - s2), w = u + f * (u2 - u); KE = 0.5 * m * w * w; break; }
            s = s2; u = u2;
          }
          const T = (e) => v.lam * e / v.l;
          return { a: KE, b: v.lam * v.x * v.x / (2 * v.l), note: R`The shaded triangle under the tension–extension line has the same area: $\frac12 \times x \times \frac{\lambda x}{l}$.`,
            fig: { x: [-0.05, 1.05], fns: [{ f: T, a: 0, b: 1, c: 5 }], shade: [{ f: T, a: 0, b: v.x, c: 1 }], pts: [{ x: v.x, y: T(v.x), l: 'T' }] } };
        } }
    ],
    'fm1-coll1': [
      { v: { e: [0.1, 1, 0.05, 0.6], m1: [0.5, 5, 0.5, 2], m2: [0.5, 5, 0.5, 1], u1: [1, 10, 0.5, 4] },
        lab: { m1: R`m_1`, m2: R`m_2`, u1: R`u_1` },
        sim: R`Two balls collide head-on through a stiff spring with a damper; $u_2 = -1$ m/s. First a test collision at 1 m/s measures $e$ for this pair. Then collide them at $u_1$ and measure how fast they separate. Newton's law says $e$ times as fast as they approached, whatever the speed.`,
        a: R`Speed of separation $v_2 - v_1$`, b: R`$e(u_1 - u_2)$`,
        run: (v) => {
          const t = collide(v.m1, v.m2, 1, 0, v.e), e = t.v2 - t.v1, o = collide(v.m1, v.m2, v.u1, -1, v.e);
          return { a: o.v2 - o.v1, b: e * (v.u1 + 1), note: R`The test collision gave $e = ${e.toFixed(4)}$. The spring and damper are not the law, but they obey it at every speed.`,
            fig: { x: [0, o.t * 1.05], polys: [{ p: [[0, v.u1]].concat(o.tr.map((q) => [q.t, q.v1])), open: true, c: 0 }, { p: [[0, -1]].concat(o.tr.map((q) => [q.t, q.v2])), open: true, c: 1 }], text: [{ x: o.t * 0.15, y: v.u1 * 0.9, s: 'velocities during contact', c: 5 }] } };
        } },
      { v: { e: [0.1, 1, 0.05, 0.5], m1: [0.5, 5, 0.5, 2], m2: [0.5, 5, 0.5, 3], u1: [1, 10, 0.5, 5] },
        lab: { m1: R`m_1`, m2: R`m_2`, u1: R`u_1` },
        sim: R`Two balls collide head-on through a stiff spring with a damper; $u_2 = -1$ m/s. Add up the energy the contact takes, force × distance squashed, step by step. Compare with the kinetic energy before minus the kinetic energy after.`,
        a: 'Energy taken by the contact', b: R`$\sum\tfrac12mu^2 - \sum\tfrac12mv^2$`,
        run: (v) => {
          const o = collide(v.m1, v.m2, v.u1, -1, v.e, 4e-6), K0 = 0.5 * v.m1 * v.u1 * v.u1 + 0.5 * v.m2, K1 = 0.5 * v.m1 * o.v1 * o.v1 + 0.5 * v.m2 * o.v2 * o.v2;
          const mu = v.m1 * v.m2 / (v.m1 + v.m2), ee = (o.v2 - o.v1) / (v.u1 + 1);
          return { a: o.W, b: K0 - K1, ok: Math.abs(o.W - K0 + K1) <= 2e-3 * K0, note: R`Stepping costs a little accuracy: they agree to within 0.2% of the energy before. With $e = ${ee.toFixed(3)}$ the loss is $\tfrac12\frac{m_1m_2}{m_1 + m_2}(1 - e^2)(u_1 - u_2)^2 = ${(0.5 * mu * (1 - ee * ee) * (v.u1 + 1) ** 2).toFixed(3)}$ J. With $e = 1$ none is lost.`,
            fig: { x: [0, o.t * 1.05], y: [0, K0 * 1.15], polys: [{ p: [[0, K0]].concat(o.tr.map((q) => [q.t, q.K])), open: true, c: 0 }, { p: [[0, 0]].concat(o.tr.map((q) => [q.t, q.W])), open: true, c: 1 }, { p: [[0, K0]].concat(o.tr.map((q) => [q.t, q.K + q.W])), open: true, c: 4 }],
              text: [{ x: o.t * 0.5, y: K0 * 1.07, s: 'kinetic energy (blue) + taken (gold) = white', c: 5 }] } };
        }, tol: 2e-3 }
    ],
    'fm1-coll2': [
      { v: { u: [2, 20, 0.5, 10], th: [10, 80, 1, 40], e: [0.1, 1, 0.05, 0.7] },
        lab: { th: R`\theta^\circ` },
        sim: R`A ball hits a smooth wall at $u$ m/s, at $\theta$ to the wall. The wall pushes only at right angles to itself, through a stiff spring with a damper; a test throw straight at it measures $e$. Follow the impact in tiny steps and measure the angle the ball leaves at. The formula keeps the part along the wall and multiplies the part into it by $e$: $\tan^{-1}(e\tan\theta)$.`,
        a: 'Angle it leaves at, measured', b: R`$\tan^{-1}(e\tan\theta)$`,
        run: (v) => {
          const e = -wall(1, 1, 0, v.e).vx, t = v.th * rad, o = wall(1, v.u * Math.sin(t), v.u * Math.cos(t), v.e);
          const ang = Math.atan2(-o.vx, o.vy) / rad, f = Math.atan(e * Math.tan(t)) / rad, s = 0.12;
          const along = Math.abs(o.vy - v.u * Math.cos(t)), perp = Math.abs(-o.vx - e * v.u * Math.sin(t));
          return { a: ang, b: f, ok: Math.abs(ang - f) < 1e-6 * Math.max(1, f) && along < 1e-9 * v.u && perp < 1e-6 * v.u,
            note: R`Along the wall: ${(v.u * Math.cos(t)).toFixed(3)} m/s before, ${o.vy.toFixed(3)} after. Into it: ${(v.u * Math.sin(t)).toFixed(3)} m/s before, ${(-o.vx).toFixed(3)} after, with $e = ${e.toFixed(4)}$ from the test throw.`,
            fig: { x: [-3, 1], y: [-1.6, 2.6], eq: true, axes: false, segs: [{ x1: 0, y1: -1.6, x2: 0, y2: 2.6, c: 4, w: 4 }, { x1: 0, y1: 0, x2: -2.5, y2: 0, c: 5, d: true }],
              arrows: [{ x1: -s * v.u * Math.sin(t) * 1.4, y1: -s * v.u * Math.cos(t) * 1.4, x2: 0, y2: 0, c: 5, w: 3 }, arrow(0, 0, s * 1.4 * o.vx, s * 1.4 * o.vy, 1)],
              text: [{ x: -2.4, y: 2.3, s: 'smooth wall on the right', c: 5 }] } };
        } },
      { v: { mB: [0.5, 4, 0.5, 1], sp: [0, 0.9, 0.05, 0.5], e: [0.1, 1, 0.05, 0.8], u: [1, 6, 0.5, 4] },
        lab: { mB: R`m_B`, sp: R`\sin\phi`, e: 'e', u: 'u' },
        sim: R`Smooth sphere $A$ (1 kg) at $u$ m/s strikes sphere $B$, at rest, off-centre: at impact the line of centres is at $\phi$ to $A$'s path. The spheres push only along the line between their centres, through a stiff spring with a damper. Follow the impact in tiny steps and measure $B$'s speed. The formula: a head-on collision along the line of centres, the other components unchanged.`,
        a: R`$B$'s speed after, measured`, b: 'Along the line of centres',
        run: (v) => {
          const mA = 1, mu = mA * v.mB / (mA + v.mB), w = 1e4, k = mu * w * w, c = 2 * zeta(v.e) * mu * w, dt = 1e-6;
          const hit = (u, sp) => {
            const cp = Math.sqrt(1 - sp * sp); let A = [-2 * cp, 2 * sp], B = [0, 0], vA = [u, 0], vB = [0, 0];
            for (let i = 0; i < 200000; i++) {
              const d = [B[0] - A[0], B[1] - A[1]], L = Math.hypot(d[0], d[1]), dl = 2 - L; if (dl < 0 && i > 0) break;
              const n = [d[0] / L, d[1] / L], rate = (vA[0] - vB[0]) * n[0] + (vA[1] - vB[1]) * n[1], F = Math.max(0, k * dl + c * rate);
              vA = [vA[0] - F * n[0] / mA * dt, vA[1] - F * n[1] / mA * dt]; vB = [vB[0] + F * n[0] / v.mB * dt, vB[1] + F * n[1] / v.mB * dt];
              A = [A[0] + vA[0] * dt, A[1] + vA[1] * dt]; B = [B[0] + vB[0] * dt, B[1] + vB[1] * dt];
            }
            return { vA, vB };
          };
          const t1 = hit(1, 0), e = t1.vB[0] - t1.vA[0], o = hit(v.u, v.sp);
          const cp = Math.sqrt(1 - v.sp * v.sp), n0 = [cp, -v.sp], t0 = [v.sp, cp], un = v.u * cp;
          const vAn = (mA - e * v.mB) / (mA + v.mB) * un, vBn = (1 + e) * mA / (mA + v.mB) * un;
          const fA = [vAn * n0[0] + v.u * v.sp * t0[0], vAn * n0[1] + v.u * v.sp * t0[1]], fB = [vBn * n0[0], vBn * n0[1]];
          const sB = Math.hypot(...o.vB), err = Math.max(Math.hypot(o.vA[0] - fA[0], o.vA[1] - fA[1]), Math.hypot(o.vB[0] - fB[0], o.vB[1] - fB[1]));
          const s = 0.35, P = [-2 * cp, 2 * v.sp];
          return { a: sB, b: vBn, ok: err < 3e-3 * v.u,
            note: R`$e = ${e.toFixed(3)}$ from a head-on test. $B$ leaves along the line of centres; $A$ keeps its ${(v.u * v.sp).toFixed(3)} m/s across it. The tiny gap: the line of centres turns a little while the spheres are squashed.`,
            fig: { x: [-4, 3], y: [-2.5, 3], eq: true, axes: false, circles: [{ x: P[0], y: P[1], r: 1, c: 0 }, { x: 0, y: 0, r: 1, c: 1 }],
              segs: [{ x1: P[0] - n0[0], y1: P[1] - n0[1], x2: 2 * n0[0], y2: 2 * n0[1], c: 5, d: true }],
              arrows: [{ x1: P[0] - s * v.u, y1: P[1], x2: P[0], y2: P[1], c: 5, w: 2 }, arrow(P[0], P[1], s * o.vA[0], s * o.vA[1], 0), arrow(0, 0, s * o.vB[0], s * o.vB[1], 1)],
              text: [{ x: P[0], y: P[1] + 1.3, s: 'A', c: 0 }, { x: 0, y: -1.3, s: 'B', c: 1 }] } };
        }, tol: 3e-3 }
    ]
  });
})();
