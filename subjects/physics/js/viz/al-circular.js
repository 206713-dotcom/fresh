/* Twistor visual lecture — Cambridge 9702 12: radians, angular speed, centripetal acceleration and force. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2;

  const hook = {
    say: ['Whirl a ball on a string, then let go. Which way does it fly: straight outwards, or along the circle’s edge?', ['It flies off along the tangent, in a straight line, in the direction it was already moving. While it was going round, the string had to keep pulling it inwards, towards the centre. This lecture is about that inward pull, and the mathematics of going round in circles.', 1]],
    draw(r, S) {
      const c = C(), cx = 360, cy = 290, R = 130, w = 2.2, T = 6, t = S.w % T, rel = 2.4, th = (tt) => -w * tt, P = (a) => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
      V.head(r, S, 'Circular motion · 9702 12', 'Let go: which way?');
      r.circle(cx, cy, R, { c: c.greyD, w: 1, dash: [4, 6] }); r.dot(cx, cy, { r: 5, c: c.greyB });
      if (t < rel) { const a = th(t), [x, y] = P(a); r.line(cx, cy, x, y, { c: c.greyB, w: 1.5 }); r.circle(x, y, 12, { fill: c.red, fa: 0.8, c: c.red, w: 2 }); V.force(r, x, y, cx - x, cy - y, 50, 'tension', { c: c.yellow, size: 13, w: 3 }); }
      else { const a0 = th(rel), [x0, y0] = P(a0), vx = R * w * Math.sin(a0) * 1, vy = -R * w * Math.cos(a0), dt = t - rel, x = x0 + vx * dt, y = y0 + vy * dt; r.line(x0, y0, x0 + vx * 3, y0 + vy * 3, { c: c.red, w: 1, dash: [5, 5], a: 0.6 }); r.circle(x, y, 12, { fill: c.red, fa: 0.8, c: c.red, w: 2 }); r.txt('released: straight on, along the tangent', 700, 150, { size: 15, sans: true, align: 'center', c: c.red }); }
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('while circling, the string pulls inwards', 360, 460, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  /* the radian: the angle whose arc equals the radius */
  const radian = {
    say: ['First, a better unit of angle. One radian is the angle at the centre of a circle subtended by an arc whose length equals the radius.', 'In general, the angle in radians is arc length divided by radius: theta equals s over r. Walk once round the circle and you have covered two pi radii: so a full turn is two pi radians, three hundred and sixty degrees.', ['One radian is about fifty-seven point three degrees. Radians make the equations of circular motion clean, which is why we use them.', 1]],
    draw(r, S) {
      const c = C(), cx = 330, cy = 290, R = 120, n = S.b >= 1 ? Math.min(TAU, 1 + ease(clamp(S.since(1) / 4)) * (TAU - 1)) : ease(clamp(S.since(0) / 2.5));
      V.head(r, S, 'The radian', 'θ = s / r');
      r.circle(cx, cy, R, { c: c.greyD, w: 1.5 }); r.line(cx, cy, cx + R, cy, { c: c.blue, w: 3 }); r.txt('r', cx + R / 2, cy + 18, { size: 16, c: c.blue });
      const pts = []; for (let i = 0; i <= 80; i++) { const a = (n * i) / 80; pts.push([cx + R * Math.cos(a), cy - R * Math.sin(a)]); } r.poly(pts, { c: c.yellow, w: 4 });
      for (let k = 1; k <= Math.floor(n + 1e-6); k++) { const a = k; r.line(cx, cy, cx + R * Math.cos(a), cy - R * Math.sin(a), { c: c.yellow, w: 1, a: 0.5 }); r.txt(`${k}`, cx + (R + 18) * Math.cos(a - 0.5), cy - (R + 18) * Math.sin(a - 0.5), { size: 13, sans: true, align: 'center', c: c.yellow }); }
      r.angle(cx, cy, 30, 0, Math.min(n, 1), { c: c.ink, w: 1.5 });
      V.readout(r, 600, 160, [['arc s', `${n.toFixed(2)} r`, ''], ['angle', `${n.toFixed(2)}`, 'rad', c.yellow], ['', `${((n * 180) / Math.PI).toFixed(0)}`, '°']], { w: 220 });
      V.eq(r, S, 1, '\\theta = \\frac{s}{r} \\qquad 2\\pi\\ \\text{rad} = 360^{\\circ}', 710, 360, { size: 22, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('1 rad ≈ 57.3°', 710, 420, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 });
    }
  };

  /* angular speed: every point on a turning disc has the same ω; v = rω */
  const omega = {
    say: ['Angular speed, omega, is the angle turned per second: omega equals delta theta over delta t, in radians per second. One complete turn takes the period T, so omega equals two pi over T.', 'On a turning disc every point has the same angular speed, but points further out travel further each turn. Their speed is v equals r omega: double the radius, double the speed.', ['Check it: one revolution, a distance two pi r in a time T, so v equals two pi r over T, which is r times two pi over T: r omega.', 1]],
    draw(r, S) {
      const c = C(), cx = 300, cy = 290, R = 150, w = 0.9, a = -w * S.w, r1 = 70, r2 = 140, a1 = S.at(1, 0.6);
      V.head(r, S, 'Angular speed', 'ω = 2π / T,   v = rω');
      r.circle(cx, cy, R, { fill: c.blueE, fa: 0.25, c: c.blueD, w: 2 }); for (let k = 0; k < 8; k++) { const q = a + (k * TAU) / 8; r.line(cx, cy, cx + R * Math.cos(q), cy + R * Math.sin(q), { c: c.blueD, w: 1, a: 0.5 }); }
      [[r1, c.green], [r2, c.yellow]].forEach(([rr, col], i) => { const x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a); r.dot(x, y, { r: 7, c: col }); if (a1 > 0) r.arrow(x, y, x + rr * w * Math.sin(a) * 1.1, y - rr * w * Math.cos(a) * 1.1, { c: col, w: 3, head: 10, a: a1 }); });
      V.eq(r, S, 0, '\\omega = \\frac{\\Delta\\theta}{\\Delta t} = \\frac{2\\pi}{T}', 700, 170, { size: 24 });
      V.eq(r, S, 1, 'v = r\\omega', 700, 260, { size: 30, c: WL.C.yellow });
      if (a1 > 0) { r.txt('same ω;  r doubled → v doubled', 700, 320, { size: 15, sans: true, align: 'center', c: c.ink, a: a1 }); }
      V.eq(r, S, 2, 'v = \\frac{2\\pi r}{T} = r\\cdot\\frac{2\\pi}{T}', 700, 390, { size: 22 });
    }
  };

  /* centripetal acceleration: the velocity turns; Δv points to the centre */
  const accel = {
    say: ['An object moving in a circle at constant speed is accelerating, because its velocity keeps changing direction. Take two velocity arrows a short time apart, and place them tail to tail.', 'The change, delta v, points towards the centre of the circle. For a small angle delta theta, its size is v delta theta, so the acceleration is v times delta theta over delta t: v omega.', ['Using v equals r omega, that is a equals v squared over r, or r omega squared, always directed towards the centre: the centripetal acceleration.', 1]],
    draw(r, S) {
      const c = C(), cx = 280, cy = 290, R = 150, a0 = -0.95, dth = S.b >= 1 ? 0.5 : 0.5 * ease(clamp(S.since(0) / 2)), v = 110, A = (q) => [cx + R * Math.cos(q), cy + R * Math.sin(q)], T = (q) => [Math.sin(q), -Math.cos(q)];
      V.head(r, S, 'Centripetal acceleration', 'a = v² / r = rω²');
      r.circle(cx, cy, R, { c: c.greyD, w: 1.5 }); r.dot(cx, cy, { r: 4, c: c.greyB });
      const q1 = a0, q2 = a0 - dth, P1 = A(q1), P2 = A(q2), t1 = T(q1), t2 = T(q2);
      r.dot(...P1, { r: 6, c: c.blueA }); r.dot(...P2, { r: 6, c: c.green }); r.arrow(P1[0], P1[1], P1[0] + v * t1[0], P1[1] + v * t1[1], { c: c.blueA, w: 3, head: 10 }); r.arrow(P2[0], P2[1], P2[0] + v * t2[0], P2[1] + v * t2[1], { c: c.green, w: 3, head: 10 }); r.txt('v₁', P1[0] + v * t1[0] + 10, P1[1] + v * t1[1], { size: 15, c: c.blueA }); r.txt('v₂', P2[0] + v * t2[0] - 22, P2[1] + v * t2[1] - 6, { size: 15, c: c.green });
      const a1 = S.at(1, 0.6);
      if (a1 > 0) { const O = [690, 330]; r.arrow(O[0], O[1], O[0] + v * t1[0], O[1] + v * t1[1], { c: c.blueA, w: 3, head: 10, a: a1 }); r.arrow(O[0], O[1], O[0] + v * t2[0], O[1] + v * t2[1], { c: c.green, w: 3, head: 10, a: a1 }); r.arrow(O[0] + v * t1[0], O[1] + v * t1[1], O[0] + v * t2[0], O[1] + v * t2[1], { c: c.red, w: 3, head: 10, a: a1 }); r.txt('Δv', (2 * O[0] + v * (t1[0] + t2[0])) / 2 + 20, (2 * O[1] + v * (t1[1] + t2[1])) / 2 - 18, { size: 16, c: c.red, a: a1 }); r.txt('tail to tail', O[0], O[1] + 30, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); const qm = (q1 + q2) / 2, Pm = A(qm); r.arrow(Pm[0], Pm[1], lerp(Pm[0], cx, 0.45), lerp(Pm[1], cy, 0.45), { c: c.red, w: 3, head: 10, a: a1 }); r.txt('towards the centre', lerp(Pm[0], cx, 0.45) + 8, lerp(Pm[1], cy, 0.45) + 18, { size: 13, sans: true, c: c.red, a: a1 }); }
      V.eq(r, S, 1, '|\\Delta v| = v\\,\\Delta\\theta \\Rightarrow a = v\\omega', 700, 160, { size: 20 });
      V.eq(r, S, 2, 'a = \\frac{v^{2}}{r} = r\\omega^{2}', 700, 225, { size: 26, c: WL.C.yellow });
    }
  };

  /* centripetal force: always supplied by a real force */
  const force = {
    say: ['By Newton’s second law, a centripetal acceleration needs a resultant force towards the centre: F equals m v squared over r, or m r omega squared. Because it is always at right angles to the velocity, it changes the direction of motion, never the speed, and does no work.', 'This is not a new kind of force. Something real must provide it: the tension in a string, friction between tyres and road on a bend, gravity for a satellite.', ['On a vertical circle the forces change around the loop. At the bottom, the string must hold up the weight and provide the centripetal force: T minus m g equals m v squared over r, so the tension is greatest there.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), t = S.w;
      V.head(r, S, 'Centripetal force', 'F = mv²/r — provided by a real force');
      V.eq(r, S, 0, 'F = \\frac{mv^{2}}{r} = mr\\omega^{2}', 480, 160, { size: 26 });
      if (a1 > 0 && a2 <= 0.01) {
        const panels = [['tension', 170], ['friction', 480], ['gravity', 790]];
        panels.forEach(([n, x], i) => { const cy = 330, R = 70, q = -1.3 * t + i; r.circle(x, cy, R, { c: c.greyD, w: 1, dash: [4, 5], a: a1 }); const px = x + R * Math.cos(q), py = cy + R * Math.sin(q); if (i === 0) r.line(x, cy, px, py, { c: c.greyB, w: 1.5, a: a1 }); if (i === 1) r.rr(px - 12, py - 7, 24, 14, 4, { fill: c.red, fa: 0.8, stroke: false, a: a1 }); else r.circle(px, py, i === 2 ? 7 : 10, { fill: i === 2 ? c.greyB : c.red, fa: 0.85, c: c.ink, w: 1, a: a1 }); if (i === 2) { r.circle(x, cy, 22, { fill: c.blue, fa: 0.6, c: c.blueA, w: 1.5, a: a1 }); } V.force(r, px, py, x - px, cy - py, 38, '', { c: c.yellow, w: 3, a: a1 }); r.txt(n, x, cy + R + 30, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 }); });
        r.txt('ball on a string', 170, 222, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); r.txt('car on a bend', 480, 222, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); r.txt('satellite', 790, 222, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 });
      }
      if (a2 > 0) { const cx = 300, cy = 300, R = 110, q = Math.PI / 2; r.circle(cx, cy, R, { c: c.greyD, w: 1, dash: [4, 5], a: a2 }); r.line(cx, cy, cx, cy + R, { c: c.greyB, w: 1.5, a: a2 }); r.circle(cx, cy + R, 12, { fill: c.red, fa: 0.8, c: c.red, w: 2, a: a2 }); V.force(r, cx, cy + R - 14, 0, -1, 80, 'T', { c: c.green, size: 15, a: a2 }); V.force(r, cx, cy + R + 14, 0, 1, 40, 'mg', { c: c.red, size: 15, a: a2 }); void q; V.eq(r, S, 2, 'T - mg = \\frac{mv^{2}}{r}', 680, 300, { size: 26, c: WL.C.yellow }); r.txt('bottom of a vertical circle: tension is largest', 680, 360, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A ball of mass point two zero kilograms on a string of length point five zero metres is whirled in a horizontal circle on a smooth table, making two point zero revolutions per second.', ['Calculate its angular speed, its speed, and the tension in the string. Pause and try.', 6], 'Two revolutions per second: omega equals two pi times two, twelve point six radians per second. The speed is r omega: point five times twelve point six, six point three metres per second.', ['The tension provides the centripetal force: m r omega squared, point two times point five times twelve point six squared: sixteen newtons.', 1]],
    draw(r, S) {
      const c = C(), cx = 220, cy = 300, R = 110, q = -4 * Math.PI * S.w * 0.25;
      V.head(r, S, 'Exam practice', 'A ball on a string');
      r.circle(cx, cy, R, { c: c.greyD, w: 1, dash: [4, 5] }); r.dot(cx, cy, { r: 5, c: c.greyB }); const px = cx + R * Math.cos(q), py = cy + R * Math.sin(q); r.line(cx, cy, px, py, { c: c.greyB, w: 1.5 }); r.circle(px, py, 11, { fill: c.red, fa: 0.8, c: c.red, w: 2 });
      r.txt('m = 0.20 kg,  r = 0.50 m,  2.0 rev s⁻¹', 220, 450, { size: 14, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(600, 140, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 626, 141, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\omega = 2\\pi \\times 2.0 = 12.6\\ \\text{rad s}^{-1}', 660, 220, { size: 20 });
      V.eq(r, S, 2, 'v = r\\omega = 0.50 \\times 12.6 = 6.3\\ \\text{m s}^{-1}', 660, 280, { size: 20, dl: 2 });
      V.eq(r, S, 3, 'T = mr\\omega^{2} = 0.20 \\times 0.50 \\times 12.6^{2} = 16\\ \\text{N}', 660, 360, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Angles in radians: theta equals s over r; a full turn is two pi. Angular speed omega equals two pi over T, and speed v equals r omega.', 'Motion in a circle at constant speed needs a centripetal acceleration, v squared over r or r omega squared, towards the centre.', ['That needs a resultant centripetal force, m v squared over r, supplied by a real force such as tension, friction or gravity.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Circular motion');
      V.eq(r, S, 1, '\\theta = \\frac{s}{r} \\qquad \\omega = \\frac{2\\pi}{T} \\qquad v = r\\omega', 480, 190, { size: 26 });
      V.eq(r, S, 2, 'a = \\frac{v^{2}}{r} = r\\omega^{2}', 480, 285, { size: 26 });
      V.eq(r, S, 3, 'F = \\frac{mv^{2}}{r} = mr\\omega^{2}', 480, 380, { size: 28, box: [380, 88] });
    }
  };

  WL.vizDef('al-circular', {
    hook: [hook], demo: false,
    plan: ['Radians', 'Angular speed and v = rω', 'Centripetal acceleration', 'Centripetal force'],
    chapters: [['Describing rotation', [radian, omega]], ['Centripetal acceleration and force', [accel, force]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
