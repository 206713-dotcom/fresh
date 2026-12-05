/* Twistor visual lecture — Cambridge 9702 3.3: linear momentum and its conservation; elastic and inelastic collisions in one and two dimensions. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;

  /* a momentum bar chart: items [label, value, colour]; zero line at y0 */
  const pbars = (r, x, y0, items, sc, a = 1, title) => { const c = C(); r.line(x - 20, y0, x + items.length * 70, y0, { c: c.greyB, w: 1.5, a }); items.forEach(([n, v, col], i) => { const X = x + i * 70, h = v * sc; if (Math.abs(h) > 0.5) r.rect(X, h > 0 ? y0 - h : y0, 44, Math.abs(h), { fill: col, fa: 0.6, c: col, w: 1.5, a }); r.txt(n, X + 22, y0 + 18, { size: 12, sans: true, align: 'center', c: c.greyB, a }); r.txt((Math.abs(v) < 0.005 ? 0 : v).toFixed(1), X + 22, h >= 0 ? y0 - h - 12 : y0 - h + 14, { size: 13, sans: true, align: 'center', c: col, a }); }); if (title) r.txt(title, x - 34, y0 - 50, { size: 13, sans: true, align: 'right', c: c.greyB, a }); };
  const cart = (r, x, y, w, col, label, a = 1) => { const c = C(); r.rr(x - w / 2, y - 26, w, 26, 6, { fill: col, fa: 0.55, c: col, w: 2, a }); r.circle(x - w / 4, y + 4, 6, { c: c.ink, w: 1.5, fill: '#111', fa: 1, a }); r.circle(x + w / 4, y + 4, 6, { c: c.ink, w: 1.5, fill: '#111', fa: 1, a }); if (label) r.txt(label, x, y - 13, { size: 12, sans: true, align: 'center', c: c.ink, a }); };

  const hook = {
    say: ['Lift one ball of a Newton’s cradle and let it go. It stops dead, and the ball at the far end flies out, alone, at the same speed.', ['Why one ball and not two at half the speed? Two quantities must both be conserved: momentum, and, in this nearly elastic collision, kinetic energy. This lecture is about momentum and why it is always conserved.', 1]],
    draw(r, S) {
      const c = C(), T = 1.6, ph = (S.w % (2 * T)) / T, A0 = 0.5, L = 190, R = 20, top = 140, cx = 480;
      V.head(r, S, 'Momentum · 9702 3.3', 'Newton’s cradle');
      r.line(320, top, 640, top, { c: c.greyB, w: 3 });
      for (let i = 0; i < 5; i++) {
        const x0 = cx + (i - 2) * 2 * R; let th = 0;   /* u in [0, 1): the end ball swings out and back; [1, 2): the first ball does */
        if (i === 4 && ph < 1) th = A0 * Math.sin(Math.PI * ph); if (i === 0 && ph >= 1) th = -A0 * Math.sin(Math.PI * (ph - 1));
        const bx = x0 + L * Math.sin(th), by = top + L * Math.cos(th); r.line(x0, top, bx, by, { c: c.greyD, w: 1.2 }); r.circle(bx, by, R, { c: c.greyB, w: 1.5, fill: '#c9d2dc', fa: 0.9 });
      }
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('momentum and kinetic energy both conserved', 480, 440, { size: 16, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  /* a sticky collision: 2 kg at 3 m/s hits 1 kg at rest */
  const conservation = {
    say: ['Momentum is mass times velocity. Its direction matters: take one direction as positive. The principle of conservation of momentum: in any interaction, the total momentum of a system stays the same, provided no resultant external force acts.', 'A two kilogram trolley at three metres per second hits a one kilogram trolley at rest, and they stick together. Before: six kilogram metres per second. After: three kilograms moving at two metres per second, still six.', ['Momentum is conserved because of Newton’s third law: during the collision each trolley pushes the other with an equal and opposite force for the same time, so one gains exactly the momentum the other loses.', 1]],
    draw(r, S) {
      const c = C(), t = S.b >= 1 ? S.since(1) % 6 : 0, tc = 2, xA = t < tc ? 137 + 100 * t : 337 + 66.7 * (t - tc), xB = t < tc ? 400 : 400 + 66.7 * (t - tc), after = t >= tc;
      V.head(r, S, 'Conservation of momentum', 'Total momentum stays the same');
      V.eq(r, S, 0, 'p = mv', 480, 140, { size: 28 });
      r.line(80, 260, 900, 260, { c: c.greyD, w: 2 });
      cart(r, xA, 254, 76, c.blue, '2 kg'); cart(r, xB, 254, 50, c.orange, '1 kg');
      const pA = after ? 2 * 2 : 6, pB = after ? 1 * 2 : 0, a1 = S.at(1, 0.6);
      if (a1 > 0) pbars(r, 420, 440, [['A', pA, c.blue], ['B', pB, c.orange], ['total', pA + pB, c.yellow]], 14, a1, 'momentum / kg m s⁻¹');
      const a2 = S.at(2, 0.6);
      if (a2 > 0) {
        r.txt('during contact: equal and opposite forces for the same time', 400, 292, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
        const G = V.graph(r, { x: 690, y: 440, w: 190, h: 120, xr: [0, 1], yr: [-1.2, 1.2], xl: 't', yl: 'F', grid: false }), f = (x) => Math.sin(Math.PI * x), g = (x) => -f(x);
        G.draw(a2); G.fill(f, 0, 1, { c: c.orange, fa: 0.35, a: a2 }); G.fill(g, 0, 1, { c: c.blue, fa: 0.35, a: a2 }); G.curve(f, 0, 1, { c: c.orange, w: 2.5, a: a2 }); G.curve(g, 0, 1, { c: c.blue, w: 2.5, a: a2 });
        r.txt('on B', G.X(0.5), G.Y(0.5), { size: 12, sans: true, align: 'center', c: c.ink, a: a2 }); r.txt('on A', G.X(0.5), G.Y(-0.5), { size: 12, sans: true, align: 'center', c: c.ink, a: a2 });
        r.txt('equal areas: Δp_B = −Δp_A', 785, 458, { size: 12, sans: true, align: 'center', c: c.greyB, a: S.at(2, 0.6, 1.2) });
      }
    }
  };

  /* elastic and inelastic collisions of equal masses */
  const elastic = {
    say: ['Momentum is always conserved in a collision, but kinetic energy usually is not: some becomes thermal energy and sound. A collision in which kinetic energy is also conserved is called elastic; otherwise it is inelastic.', 'In a perfectly elastic head-on collision between equal masses, the moving one stops and the other moves off with all of its velocity, exactly as in Newton’s cradle.', ['For any elastic collision, the relative speed of approach equals the relative speed of separation. That is a quick test: if the objects separate more slowly than they approached, kinetic energy has been lost.', 1]],
    draw(r, S) {
      const c = C(), t = S.since(0) % 6, tc = 2, el = (S.b >= 1), xA = t < tc ? 144 + 110 * t : el ? 364 : 364 + 55 * (t - tc), xB = t < tc ? 420 : el ? 420 + 110 * (t - tc) : 420 + 55 * (t - tc), KE = t < tc ? [1, 0] : el ? [0, 1] : [0.25, 0.25];
      V.head(r, S, 'Elastic and inelastic', 'Is kinetic energy conserved?');
      r.line(80, 250, 900, 250, { c: c.greyD, w: 2 }); cart(r, Math.min(xA, 860), 244, 56, c.blue, 'm'); cart(r, Math.min(xB, 900), 244, 56, c.orange, 'm');
      r.txt(el ? 'elastic' : 'inelastic (they stick)', 480, 140, { size: 18, sans: true, align: 'center', c: el ? c.green : c.red });
      ['A', 'B'].forEach((n, i) => { const h = 120 * KE[i]; r.rect(250 + i * 70, 420 - h, 44, h, { fill: i ? c.orange : c.blue, fa: 0.6, stroke: false }); r.txt(n, 272 + i * 70, 438, { size: 12, sans: true, align: 'center', c: c.greyB }); });
      const tot = KE[0] + KE[1]; r.rect(390, 420 - 120 * tot, 44, 120 * tot, { fill: c.yellow, fa: 0.6, stroke: false }); r.txt('total KE', 412, 438, { size: 12, sans: true, align: 'center', c: c.greyB }); if (!el && t >= tc) { r.rect(390, 300, 44, 60, { c: c.red, w: 1.5, dash: [4, 4] }); r.txt('lost: thermal energy, sound', 450, 330, { size: 13, sans: true, c: c.red }); }
      V.eq(r, S, 2, 'u_{A} - u_{B} = v_{B} - v_{A}', 720, 330, { size: 24 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('elastic: approach speed = separation speed', 720, 380, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  const explosion = {
    say: ['Momentum is conserved in explosions too. Two trolleys at rest are pushed apart by a released spring. The total momentum before is zero, so it must still be zero afterwards.', 'So the trolleys move off in opposite directions with equal and opposite momenta: the heavier one more slowly. This is why a gun recoils when it fires.', ['Here kinetic energy is not conserved: it increases, from zero, supplied by the elastic potential energy stored in the spring.', 1]],
    draw(r, S) {
      const c = C(), t = S.since(0) % 5, go = t > 1.5, dt = clamp(t - 1.5, 0, 2.6), xA = 450 - 60 * dt, xB = 510 + 120 * dt;
      V.head(r, S, 'Explosions and recoil', 'From zero momentum to zero momentum');
      r.line(80, 250, 900, 250, { c: c.greyD, w: 2 }); cart(r, xA, 244, 70, c.blue, '2 kg'); cart(r, xB, 244, 50, c.orange, '1 kg');
      if (!go) { r.spring(472, 214, 498, 214, { coils: 4, amp: 5, c: c.yellow }); r.txt('compressed spring', 485, 196, { size: 12, sans: true, align: 'center', c: c.yellow }); }
      if (go) { r.arrow(xA - 40, 205, xA - 40 - 30, 205, { c: c.green, w: 2.5, head: 9 }); r.txt('−0.5 m/s', xA - 40, 190, { size: 12, sans: true, align: 'center', c: c.green }); r.arrow(xB + 30, 205, xB + 30 + 60, 205, { c: c.green, w: 2.5, head: 9 }); r.txt('+1.0 m/s', xB + 60, 190, { size: 12, sans: true, align: 'center', c: c.green }); }
      const a0 = S.at(1, 0.6); if (a0 > 0) pbars(r, 420, 380, [['A', go ? -1 : 0, c.blue], ['B', go ? 1 : 0, c.orange], ['total', 0, c.yellow]], 60, a0, 'momentum / kg m s⁻¹');
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('kinetic energy: 0 → 0.75 J, from the spring', 770, 330, { size: 14, sans: true, align: 'center', c: c.orange, a: a2 });
    }
  };

  /* a glancing collision in two dimensions: momentum vectors add to the same total */
  const twoD = {
    say: ['In two dimensions, momentum is conserved as a vector: in each direction separately. A moving puck strikes a stationary puck of the same mass, off-centre, and they fly apart at angles.', 'Draw the momentum vectors. The two momenta after the collision add, tip to tail, to exactly the momentum before.', ['So the components are conserved: along the original direction, p cos alpha plus p cos beta equals the initial momentum; at right angles, the two sideways components cancel. For equal masses in an elastic glancing collision, the pucks separate at ninety degrees.', 1]],
    draw(r, S) {
      /* smooth equal pucks, B at rest: B leaves along the line of centres at β below the axis; elastic → α + β = 90°, v_A = u cos α, v_B = u cos β */
      const c = C(), t = Math.min(S.since(0) % 5, 3.8), tc = 1.5, al = 0.6, be = Math.PI / 2 - al, u = 120, v1 = u * Math.cos(al), v2 = u * Math.cos(be), O = [250, 250], B0 = [O[0] + 26 * Math.cos(be), O[1] + 26 * Math.sin(be)];
      V.head(r, S, 'Collisions in two dimensions', 'Momentum is a vector');
      const pA = t < tc ? [O[0] - u * (tc - t), O[1]] : [O[0] + v1 * (t - tc) * Math.cos(al), O[1] - v1 * (t - tc) * Math.sin(al)], pB = t < tc ? B0 : [B0[0] + v2 * (t - tc) * Math.cos(be), B0[1] + v2 * (t - tc) * Math.sin(be)];
      r.line(O[0] - 190, O[1], O[0] + 170, O[1], { c: c.greyD, w: 1.2, dash: [5, 5] });
      if (t >= tc) { r.line(O[0], O[1], O[0] + 150 * Math.cos(al), O[1] - 150 * Math.sin(al), { c: c.blue, w: 1, dash: [4, 4], a: 0.6 }); r.line(B0[0], B0[1], B0[0] + 150 * Math.cos(be), B0[1] + 150 * Math.sin(be), { c: c.orange, w: 1, dash: [4, 4], a: 0.6 }); r.angle(O[0], O[1], 46, 0, al, { c: c.blueA, w: 1.5 }); r.txt('α', O[0] + 58, O[1] - 16, { size: 15, c: c.blueA }); r.angle(B0[0], B0[1], 46, -be, 0, { c: c.orange, w: 1.5 }); r.txt('β', B0[0] + 52, B0[1] + 26, { size: 15, c: c.orange }); }
      r.circle(pA[0], pA[1], 13, { c: c.blue, w: 2, fill: c.blue, fa: 0.6 }); r.circle(pB[0], pB[1], 13, { c: c.orange, w: 2, fill: c.orange, fa: 0.6 });
      const a1 = S.at(1, 0.8);
      if (a1 > 0) { const P = [880, 300], s = 1.4, st = [P[0] - u * s, P[1]], Q = [st[0] + v1 * s * Math.cos(al), st[1] - v1 * s * Math.sin(al)]; r.arrow(st[0], st[1], P[0], P[1], { c: c.yellow, w: 3, head: 12, a: a1 }); r.txt('p before', (st[0] + P[0]) / 2, P[1] + 20, { size: 13, sans: true, align: 'center', c: c.yellow, a: a1 }); r.arrow(st[0], st[1], Q[0], Q[1], { c: c.blue, w: 3, head: 12, a: S.at(1, 0.6, 1) }); r.arrow(Q[0], Q[1], P[0], P[1], { c: c.orange, w: 3, head: 12, a: S.at(1, 0.6, 1.8) }); r.txt('A after', (st[0] + Q[0]) / 2 - 10, (st[1] + Q[1]) / 2 - 8, { size: 13, sans: true, align: 'right', c: c.blueA, a: S.at(1, 0.6, 1) }); r.txt('B after', (Q[0] + P[0]) / 2 + 12, (Q[1] + P[1]) / 2 - 8, { size: 13, sans: true, c: c.orange, a: S.at(1, 0.6, 1.8) }); }
      V.eq(r, S, 2, 'mu = mv_{A}\\cos\\alpha + mv_{B}\\cos\\beta', 700, 395, { size: 20 });
      V.eq(r, S, 2, '0 = mv_{A}\\sin\\alpha - mv_{B}\\sin\\beta', 700, 440, { size: 20, dl: 0.8 });
    }
  };

  const exam = {
    say: ['An exam-style question. A trolley of mass two point zero kilograms, moving at three point zero metres per second, collides with a stationary trolley of mass one point zero kilogram. They stick together.', ['Calculate their common velocity after the collision, and the kinetic energy lost. Pause and try.', 6], 'Total momentum before: two times three, six kilogram metres per second. After: three kilograms times v. So v is two point zero metres per second.', ['Kinetic energy before: a half times two times three squared, nine joules. After: a half times three times two squared, six joules. Three joules are lost, so the collision is inelastic.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A sticky collision');
      r.line(100, 250, 560, 250, { c: c.greyD, w: 2 }); cart(r, 220, 244, 76, c.blue, '2.0 kg'); cart(r, 420, 244, 50, c.orange, '1.0 kg'); r.arrow(262, 210, 322, 210, { c: c.green, w: 2.5, head: 9 }); r.txt('3.0 m/s', 292, 195, { size: 13, sans: true, align: 'center', c: c.green }); r.txt('at rest', 420, 200, { size: 13, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(620, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 646, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '2.0 \\times 3.0 = 3.0\\,v \\Rightarrow v = 2.0\\ \\text{m/s}', 480, 340, { size: 22 });
      V.eq(r, S, 3, '\\tfrac{1}{2}(2)(3^{2}) - \\tfrac{1}{2}(3)(2^{2}) = 9 - 6 = 3\\ \\text{J lost}', 480, 410, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Momentum, mass times velocity, is a vector. With no resultant external force, the total momentum of a system is conserved, in every collision and explosion, and in each direction separately.', 'Kinetic energy is conserved only in elastic collisions, where the relative speed of approach equals the relative speed of separation. In inelastic collisions some kinetic energy is transferred to other forms.', ['Momentum is conserved because the forces between colliding objects are equal and opposite, by Newton’s third law.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Momentum');
      V.eq(r, S, 1, '\\sum p_{\\text{before}} = \\sum p_{\\text{after}}', 480, 190, { size: 30, box: [400, 74] });
      V.eq(r, S, 2, '\\text{elastic: } u_{A} - u_{B} = v_{B} - v_{A}', 480, 300, { size: 22 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('Newton’s third law → conservation of momentum', 480, 390, { size: 17, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  WL.vizDef('al-momentum', {
    hook: [hook], demo: false,
    plan: ['Conservation of momentum', 'Elastic and inelastic collisions', 'Explosions and recoil', 'Collisions in two dimensions'],
    chapters: [['Conservation of momentum', [conservation]], ['Elastic and inelastic', [elastic, explosion]], ['Two dimensions', [twoD]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
