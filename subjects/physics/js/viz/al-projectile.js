/* Twistor visual lecture — Cambridge 9702 2.1.9: uniform velocity in one direction, uniform acceleration at right angles (projectiles). See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const g = 9.81;
  /* a trajectory with quadratic air resistance, integrated once (units m, s) */
  const DRAG = (() => { let x = 0, y = 0, vx = 20 * Math.cos(Math.PI / 4), vy = 20 * Math.sin(Math.PI / 4); const k = 0.035, pts = [[0, 0]]; for (let i = 0; i < 4000; i++) { const v = Math.hypot(vx, vy), dt = 0.001; vx -= k * v * vx * dt; vy -= (g + k * v * vy) * dt; x += vx * dt; y += vy * dt; if (i % 20 === 0) pts.push([x, y]); if (y < 0) break; } pts.push([x, Math.max(0, y)]); return pts; })();

  const hook = {
    say: ['At the same instant, one ball is dropped and another is fired horizontally from the same height.', ['Which lands first? Neither: they hit the ground together. The horizontal motion makes no difference to how fast a ball falls. That single fact unlocks every projectile problem.', 1]],
    draw(r, S) {
      const c = C(), k = clamp((S.w % 4) / 1.6), t = k * 0.9, Y = (y) => 160 + y * 46, X = (x) => 200 + x * 120;
      V.head(r, S, 'Projectiles · 9702 2.1', 'Dropped or fired: which lands first?');
      r.line(120, 160 + 0.5 * g * 0.81 * 46 + 10, 900, 160 + 0.5 * g * 0.81 * 46 + 10, { c: c.greyB, w: 2 });
      r.rect(150, 146, 50, 14, { fill: c.greyD, fa: 1, stroke: false });
      r.circle(X(0) - 30, Y(0.5 * g * t * t), 10, { c: c.blueA, w: 2, fill: c.blueA, fa: 0.6 }); r.circle(X(5 * t), Y(0.5 * g * t * t), 10, { c: c.orange, w: 2, fill: c.orange, fa: 0.6 });
      r.line(X(0) - 30, Y(0.5 * g * t * t), X(5 * t), Y(0.5 * g * t * t), { c: c.yellow, w: 1, dash: [4, 4], a: 0.7 });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('same height at every instant', 600, 140, { size: 16, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  const independence = {
    say: ['Take snapshots at equal time intervals of a ball launched horizontally. Look at its shadow on the floor, which shows only the horizontal motion: the shadow moves equal distances in equal times. Horizontally there is no force, so the velocity is constant.', 'Now look at its shadow on the wall, which shows only the vertical motion: the gaps grow, exactly as for a dropped ball. Vertically, the acceleration is g.', ['The two motions are independent. Treat a projectile as two separate problems sharing the same time: constant velocity across, constant acceleration down.', 1]],
    draw(r, S) {
      const c = C(), ux = 3.2, X = (x) => 200 + x * 120, Y = (y) => 150 + y * 48;
      V.head(r, S, 'Two independent motions', 'Across and down');
      r.line(160, 150, 160, 440, { c: c.greyD, w: 3 }); r.line(160, 440, 900, 440, { c: c.greyD, w: 3 });
      for (let k = 0; k <= 7; k++) { const t = 0.2 * k, x = ux * t, y = 0.5 * g * t * t; if (Y(y) > 438) break; const a = S.at(0, 0.3, k * 0.25); if (a <= 0) continue; r.circle(X(x), Y(y), 9, { c: c.orange, w: 2, fill: c.orange, fa: 0.5, a });
        const a0 = S.at(0, 0.5, 2.5); if (a0 > 0) { r.dot(X(x), 440, { r: 5, c: c.blueA, a: a0 }); r.line(X(x), Y(y) + 10, X(x), 434, { c: c.blueA, w: 1, dash: [2, 5], a: 0.4 * a0 }); }
        const a1 = S.at(1, 0.5, 0.5); if (a1 > 0) { r.dot(160, Y(y), { r: 5, c: c.green, a: a1 }); r.line(170, Y(y), X(x) - 10, Y(y), { c: c.green, w: 1, dash: [2, 5], a: 0.4 * a1 }); } }
      const a0 = S.at(0, 0.6, 3); if (a0 > 0) r.txt('equal spacing: constant velocity', 560, 465 - 6, { size: 14, sans: true, align: 'center', c: c.blueA, a: a0 });
      const a1 = S.at(1, 0.6, 1); if (a1 > 0) { r.txt('growing gaps:', 148, 300, { size: 14, sans: true, align: 'right', c: c.green, a: a1 }); r.txt('acceleration g', 148, 320, { size: 14, sans: true, align: 'right', c: c.green, a: a1 }); }
      V.eq(r, S, 2, 'x = u_{x} t \\qquad y = \\tfrac{1}{2} g t^{2}', 700, 200, { size: 24, c: WL.C.yellow });
    }
  };

  const components = {
    say: ['Launch at speed u at an angle theta above the horizontal. Resolve the velocity: u cos theta horizontally, which never changes, and u sin theta vertically, which is reduced by g every second.', 'At the top of the path the vertical velocity is momentarily zero, but the horizontal velocity is still u cos theta: the ball is not at rest. That takes a time u sin theta over g.', ['The flight lasts twice that, two u sin theta over g, and in that time the ball travels a range u cos theta times the time of flight. The path is a parabola.', 1]],
    draw(r, S) {
      const c = C(), u = 18, th = 0.95, ux = u * Math.cos(th), uy = u * Math.sin(th), T = (2 * uy) / g, X = (x) => 120 + x * 26, Y = (y) => 430 - y * 26, t = ((S.w * 0.6) % (T + 0.6)), tt = Math.min(t, T), x = ux * tt, y = uy * tt - 0.5 * g * tt * tt, vy = uy - g * tt;
      V.head(r, S, 'Launching at an angle', 'Components of velocity');
      r.line(100, 430, 900, 430, { c: c.greyB, w: 2 });
      const pts = []; for (let i = 0; i <= 80; i++) { const s = (T * i) / 80; pts.push([X(ux * s), Y(uy * s - 0.5 * g * s * s)]); } r.poly(pts, { c: c.greyB, w: 1.2, dash: [5, 5] });
      r.circle(X(x), Y(y), 9, { c: c.orange, w: 2, fill: c.orange, fa: 0.6 });
      const k = 3.2; r.arrow(X(x), Y(y), X(x) + ux * k, Y(y), { c: c.blueA, w: 3, head: 10 }); if (Math.abs(vy) > 0.4) r.arrow(X(x), Y(y), X(x), Y(y) - vy * k, { c: c.green, w: 3, head: 10 }); r.arrow(X(x), Y(y), X(x) + ux * k, Y(y) - vy * k, { c: c.yellow, w: 2, head: 9, a: 0.7 });
      const a0 = S.at(0, 0.6); if (a0 > 0) { r.txt('horizontal: u cos θ (constant)', 110, 150, { size: 15, sans: true, c: c.blueA, a: a0 }); r.txt('vertical: u sin θ − gt', 110, 176, { size: 15, sans: true, c: c.green, a: a0 }); }
      V.eq(r, S, 1, 't_{\\text{top}} = \\frac{u \\sin\\theta}{g}', 450, 320, { size: 22 });
      V.eq(r, S, 2, 'R = u\\cos\\theta \\times \\frac{2u \\sin\\theta}{g}', 450, 390, { size: 22, c: WL.C.yellow });
    }
  };

  const angles = {
    say: ['Fire at the same speed at different angles. Low angles give short, flat paths; high angles give tall paths that come down close by.', 'Without air resistance the range is u squared sin two theta over g, so it is greatest at forty-five degrees, and complementary angles, like thirty and sixty degrees, give exactly the same range.', ['With air resistance everything changes. The horizontal velocity no longer stays constant, the path is lopsided, steeper on the way down, and the range is much shorter.', 1]],
    draw(r, S) {
      const c = C(), u = 20, X = (x) => 100 + x * 16, Y = (y) => 430 - y * 16, cols = [c.blueA, c.teal, c.yellow, c.orange, c.red];
      V.head(r, S, 'Angle and range', 'Same speed, different angles');
      r.line(80, 430, 900, 430, { c: c.greyB, w: 2 });
      [15, 30, 45, 60, 75].forEach((d, i) => { const th = (d * Math.PI) / 180, T = (2 * u * Math.sin(th)) / g, a = S.at(0, 1.2, i * 0.5); if (a <= 0) return; const pts = []; for (let j = 0; j <= 80; j++) { const s = (T * j) / 80; pts.push([X(u * Math.cos(th) * s), Y(u * Math.sin(th) * s - 0.5 * g * s * s)]); } r.poly(pts, { c: cols[i], w: d === 45 ? 3 : 2, p: a }); const R = (u * u * Math.sin(2 * th)) / g; if (i < 3) r.txt(i < 2 ? `${d}° and ${90 - d}°` : '45°', X(R), 450, { size: 12, sans: true, align: 'center', c: i < 2 ? c.greyB : cols[i], a }); });
      V.eq(r, S, 1, 'R = \\frac{u^{2}\\sin 2\\theta}{g}', 760, 160, { size: 24 });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('30° and 60°: same range', 760, 215, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 });
      const a2 = S.at(2, 1); if (a2 > 0) { r.poly(DRAG.map(([x, y]) => [X(x), Y(y)]), { c: c.ink, w: 3, p: a2 }); const top = DRAG.reduce((m, p) => (p[1] > m[1] ? p : m), [0, 0]); r.txt('45° with air resistance', X(top[0]), Y(top[1]) - 14, { size: 13, sans: true, align: 'center', c: c.ink, a: a2 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A ball is kicked from level ground at twenty metres per second, at thirty degrees above the horizontal. Ignore air resistance.', ['Calculate the time of flight, the range and the maximum height. Pause and try.', 6], 'Components: vertical, twenty sin thirty, ten metres per second; horizontal, twenty cos thirty, seventeen point three metres per second. The time to the top is ten over nine point eight one, one point zero two seconds, so the flight lasts two point zero four seconds.', ['Range: seventeen point three times two point zero four, about thirty-five metres. Maximum height: ten squared over two g, five point one metres.', 1]],
    draw(r, S) {
      const c = C(), u = 20, th = Math.PI / 6, T = (2 * u * Math.sin(th)) / g, X = (x) => 110 + x * 12, Y = (y) => 430 - y * 30;
      V.head(r, S, 'Exam practice', 'Time of flight, range, height');
      r.line(90, 430, 560, 430, { c: c.greyB, w: 2 }); const pts = []; for (let j = 0; j <= 60; j++) { const s = (T * j) / 60; pts.push([X(u * Math.cos(th) * s), Y(u * Math.sin(th) * s - 0.5 * g * s * s)]); } r.poly(pts, { c: c.orange, w: 2.5 });
      r.arrow(X(0), Y(0), X(0) + 110, Y(0) - 63, { c: c.yellow, w: 2.5, head: 10 }); r.txt('20 m/s, 30°', X(0) + 60, Y(0) - 70, { size: 13, sans: true, c: c.yellow });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(620, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 646, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'u_y = 10,\\ u_x = 17.3\\ \\text{m/s}', 760, 210, { size: 20 });
      V.eq(r, S, 2, 'T = \\tfrac{2 \\times 10}{9.81} = 2.04\\ \\text{s}', 760, 262, { size: 20, dl: 1.2 });
      V.eq(r, S, 3, 'R = 17.3 \\times 2.04 = 35\\ \\text{m}', 760, 320, { size: 20, c: WL.C.green });
      V.eq(r, S, 3, 'H = \\tfrac{10^{2}}{2 \\times 9.81} = 5.1\\ \\text{m}', 760, 375, { size: 20, c: WL.C.green, dl: 1 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A projectile’s horizontal and vertical motions are independent, linked only by time. Horizontally the velocity is constant; vertically the acceleration is g.', 'Resolve the launch velocity into u cos theta and u sin theta. The time of flight on level ground is two u sin theta over g, and the range is u squared sin two theta over g, greatest at forty-five degrees.', ['Air resistance shortens the range and makes the path lopsided.', 1]],
    draw(r, S) {
      const c = C(), u = 16, th = 0.9, T = (2 * u * Math.sin(th)) / g, X = (x) => 120 + x * 16, Y = (y) => 420 - y * 16;
      V.head(r, S, 'Summary', 'Projectile motion');
      const a1 = S.at(1, 0.8); if (a1 > 0) { r.line(100, 420, 560, 420, { c: c.greyB, w: 2, a: a1 }); for (let k = 0; k <= 8; k++) { const s = (T * k) / 8; r.circle(X(u * Math.cos(th) * s), Y(u * Math.sin(th) * s - 0.5 * g * s * s), 6, { c: c.orange, w: 1.5, fill: c.orange, fa: 0.5, a: a1 }); } }
      V.eq(r, S, 2, 'T = \\frac{2u\\sin\\theta}{g} \\qquad R = \\frac{u^{2}\\sin 2\\theta}{g}', 720, 220, { size: 22 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('air resistance: shorter, lopsided path', 720, 320, { size: 16, sans: true, align: 'center', c: c.greyB, a: a3 });
    }
  };

  WL.vizDef('al-projectile', {
    hook: [hook], demo: false,
    plan: ['Independent horizontal and vertical motion', 'Resolving the launch velocity', 'Angle, range and air resistance'],
    chapters: [['Two independent motions', [independence]], ['Launching at an angle', [components, angles]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
