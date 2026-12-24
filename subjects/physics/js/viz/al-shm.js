/* Twistor visual lecture — Cambridge 9702 17.1–17.2: simple harmonic motion, a = −ω²x, the reference circle, x/v/a graphs, energy. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2;

  /* a horizontal spring–mass oscillator: wall at x0, equilibrium at xe, displacement d px */
  const oscillator = (r, x0, xe, y, d, o = {}) => { const c = C(); r.line(x0, y - 40, x0, y + 40, { c: c.greyB, w: 4 }); r.line(x0 - 20, y + 40, xe + 200, y + 40, { c: c.greyD, w: 2 }); r.spring(x0, y, xe + d - 28, y, { coils: 10, amp: 10, c: c.blueA }); r.rr(xe + d - 28, y - 26, 56, 52, 8, { fill: c.red, fa: 0.6, c: c.red, w: 2 }); if (o.eq !== false) r.line(xe, y - 50, xe, y + 50, { c: c.greyB, w: 1, dash: [4, 5] }); };

  const hook = {
    say: ['A mass bouncing on a spring. A pendulum swinging. The shadow of a peg on a turning wheel. Three very different things, moving in exactly the same way.', ['That way is simple harmonic motion, the most common kind of oscillation in nature: vibrating atoms, guitar strings, swaying bridges. This lecture finds what they have in common, and the equations that describe them all.', 1]],
    draw(r, S) {
      const c = C(), w = 2.2, t = S.w, s = Math.sin(w * t);
      V.head(r, S, 'Simple harmonic motion · 9702 17', 'Three motions, one pattern');
      r.line(120, 140, 120, 160, { c: c.greyB, w: 3 }); r.line(80, 140, 160, 140, { c: c.greyB, w: 4 }); r.spring(120, 150, 120, 270 + 60 * s, { coils: 10, amp: 12, c: c.blueA }); r.rr(96, 270 + 60 * s, 48, 40, 6, { fill: c.red, fa: 0.6, c: c.red, w: 2 }); r.txt('spring', 120, 440, { size: 14, sans: true, align: 'center', c: c.greyB });
      const th = 0.32 * s, px = 400 + 220 * Math.sin(th), py = 140 + 220 * Math.cos(th); r.line(360, 140, 440, 140, { c: c.greyB, w: 4 }); r.line(400, 140, px, py, { c: c.greyB, w: 1.5 }); r.circle(px, py, 16, { fill: c.yellow, fa: 0.7, c: c.yellow, w: 2 }); r.txt('pendulum', 400, 440, { size: 14, sans: true, align: 'center', c: c.greyB });
      const q = w * t, cx = 720, cy = 260; r.circle(cx, cy, 80, { c: c.greyD, w: 2 }); const pgx = cx + 80 * Math.cos(q), pgy = cy - 80 * Math.sin(q); r.dot(pgx, pgy, { r: 7, c: c.green }); r.line(pgx, pgy, pgx, 400, { c: c.green, w: 1, dash: [3, 4], a: 0.5 }); r.line(620, 400, 820, 400, { c: c.greyD, w: 2 }); r.dot(pgx, 400, { r: 7, c: c.green }); r.txt('shadow of a turning peg', 720, 440, { size: 14, sans: true, align: 'center', c: c.greyB });
    }
  };

  /* the definition: a = −ω²x */
  const define = {
    say: ['Simple harmonic motion is defined by its acceleration: it is proportional to the displacement from the equilibrium position, and always directed back towards it. a equals minus omega squared x.', 'Pull the mass right and the spring pulls it left; push it left and the spring pushes it right. The further from the middle, the bigger the pull: on a graph of a against x, a straight line through the origin with a negative gradient, minus omega squared.', ['Omega here is the angular frequency, two pi f, in radians per second. It measures how fast the oscillation runs: a stiffer spring or a lighter mass gives a larger omega.', 1]],
    draw(r, S) {
      const c = C(), w = 2, A = 90, x = A * Math.sin(w * S.w), a = -w * w * x, G = V.graph(r, { x: 600, y: 430, w: 290, h: 220, xr: [-1.2, 1.2], yr: [-1.3, 1.3], xl: 'x', yl: 'a', grid: false });
      V.head(r, S, 'Defining SHM', 'a = −ω²x');
      oscillator(r, 80, 300, 250, x); if (Math.abs(x) > 8) r.arrow(300, 200, 300 + x, 200, { c: c.yellow, w: 3, head: 10 }); r.txt('x', 300 + x / 2, 186, { size: 15, c: c.yellow }); if (Math.abs(a) > 20) V.force(r, 300 + x, 320, -Math.sign(x), 0, Math.abs(a) * 0.23, 'a', { c: c.red, w: 3 });
      V.eq(r, S, 0, 'a = -\\omega^{2}x', 300, 400, { size: 30, c: WL.C.yellow });
      const a1 = S.at(1, 0.6); G.draw(a1); if (a1 > 0) { G.curve((u) => -u, -1.2, 1.2, { c: c.red, w: 3, a: a1 }); G.dot(x / A, -x / A, { r: 6, c: c.yellow, a: a1 }); r.txt('gradient = −ω²', G.X(0.5) + 10, G.Y(-0.5) + 6, { size: 14, sans: true, c: c.red, a: a1 }); }
      V.eq(r, S, 2, '\\omega = 2\\pi f', 745, 160, { size: 24 });
    }
  };

  /* SHM is the shadow of uniform circular motion: x = x₀ sin ωt */
  const circle = {
    say: ['Here is the most useful picture of SHM. A point goes round a circle of radius x zero at constant angular speed omega. Its shadow on a vertical line moves with simple harmonic motion.', 'At time t the angle is omega t, so the shadow’s displacement is x zero sin omega t. Trace it out against time and you get a perfect sine wave, with period two pi over omega.', ['The amplitude is the radius of the circle; the period, the time for one turn. Starting the clock at a different point just shifts the sine wave: that is the phase.', 1]],
    draw(r, S) {
      const c = C(), w = 1.2, t = S.w, cx = 220, cy = 290, R = 110, q = w * t, px = cx + R * Math.cos(q), py = cy - R * Math.sin(q), Tp = TAU / w, G = V.graph(r, { x: 380, y: cy + 140, w: 500, h: 280, xr: [0, 2 * Tp], yr: [-1.25, 1.25], xl: 't', yl: 'x', grid: false });
      V.head(r, S, 'The reference circle', 'x = x₀ sin ωt');
      r.circle(cx, cy, R, { c: c.greyD, w: 2 }); r.line(cx, cy, px, py, { c: c.green, w: 2 }); r.dot(px, py, { r: 7, c: c.green }); r.angle(cx, cy, 30, 0, q % TAU, { c: c.ink, w: 1.5 }); r.txt('ωt', cx + 38, cy - 12, { size: 14, c: c.ink });
      r.line(px, py, 380, py, { c: c.yellow, w: 1, dash: [3, 4], a: 0.7 }); r.dot(cx, py, { r: 6, c: c.yellow }); r.line(cx, cy - R - 10, cx, cy + R + 10, { c: c.greyB, w: 1 });
      G.draw(S.at(1, 0.6)); const a1 = S.at(1, 0.6); if (a1 > 0) { const tt = t % (2 * Tp); G.curve((u) => Math.sin(w * u), 0, 2 * Tp, { upto: tt, c: c.yellow, w: 3, a: a1 }); G.dot(tt, Math.sin(w * tt), { r: 5, c: c.yellow, a: a1 }); }
      r.txt('x₀', cx + R / 2 * Math.cos(q) - 14, cy - (R / 2) * Math.sin(q) - 10, { size: 14, c: c.green });
      V.eq(r, S, 1, 'x = x_{0}\\sin\\omega t', 640, 128, { size: 24, c: WL.C.yellow });
    }
  };

  /* x, v and a against time, stacked */
  const graphs = {
    say: ['Differentiate x zero sin omega t: the velocity is v zero cos omega t, where v zero, the maximum speed, is omega x zero. Differentiate again: the acceleration is minus omega squared x zero sin omega t, which is minus omega squared x, exactly the definition.', 'Line the three graphs up. Velocity is a quarter cycle ahead of displacement: it is greatest as the mass passes through the middle, and zero at the ends. Acceleration is in antiphase with displacement: greatest at the ends, zero in the middle.', ['So the mass is fastest where the force on it is zero, and momentarily stationary where the force is greatest.', 1]],
    draw(r, S) {
      const c = C(), w = 1.4, Tp = TAU / w, t = S.w % (2 * Tp), rows = [['x', (u) => Math.sin(w * u), c.yellow, 'x = x₀ sin ωt'], ['v', (u) => Math.cos(w * u), c.green, 'v = v₀ cos ωt'], ['a', (u) => -Math.sin(w * u), c.red, 'a = −ω²x₀ sin ωt']];
      V.head(r, S, 'Displacement, velocity, acceleration', 'Three graphs, a quarter cycle apart');
      rows.forEach(([n, f, col, lab], i) => { const a = i === 0 ? 1 : S.at(0, 0.6, i * 2.5), G = V.graph(r, { x: 120, y: 212 + i * 105, w: 560, h: 80, xr: [0, 2 * Tp], yr: [-1.3, 1.3], xl: 't', yl: n, grid: false }); G.draw(a); if (a > 0) { G.curve(f, 0, 2 * Tp, { c: col, w: 2.5, a }); G.dot(t, f(t), { r: 5, c: col, a }); r.txt(lab, 720, 172 + i * 105, { size: 15, sans: true, c: col, a }); } });
      r.line(120 + (560 * t) / (2 * Tp), 130, 120 + (560 * t) / (2 * Tp), 432, { c: c.greyB, w: 1, dash: [3, 4], a: 0.5 });
      V.eq(r, S, 0, 'v_{0} = \\omega x_{0}', 790, 420, { size: 22 });
    }
  };

  /* v = ±ω√(x₀² − x²): the phase portrait */
  const speed = {
    say: ['How fast is the mass moving at a given displacement? From the reference circle, or from energy, v equals plus or minus omega times the square root of x zero squared minus x squared.', 'Plot velocity against displacement and the oscillator goes round an ellipse: fastest at x equals zero, where v is omega x zero; stationary at the two ends, x equals plus or minus x zero.', ['The plus or minus is there because at each displacement the mass passes twice per cycle, once in each direction.', 1]],
    draw(r, S) {
      const c = C(), w = 1.3, t = S.w, x0 = 1, x = x0 * Math.sin(w * t), v = w * x0 * Math.cos(w * t), G = V.graph(r, { x: 140, y: 430, w: 420, h: 280, xr: [-1.3, 1.3], yr: [-1.8, 1.8], xl: 'x', yl: 'v', grid: false });
      V.head(r, S, 'Speed at a displacement', 'v = ±ω√(x₀² − x²)');
      V.eq(r, S, 0, 'v = \\pm\\omega\\sqrt{x_{0}^{2} - x^{2}}', 740, 170, { size: 24, c: WL.C.yellow });
      const a1 = S.at(1, 0.6); G.draw(a1); if (a1 > 0) { const pts = []; for (let i = 0; i <= 120; i++) { const q = (i / 120) * TAU; pts.push([G.X(Math.sin(q)), G.Y(w * Math.cos(q))]); } r.poly(pts, { c: c.green, w: 2.5, a: a1 }); G.dot(x, v, { r: 6, c: c.yellow, a: a1 }); r.txt('ωx₀', G.X(0) + 8, G.Y(w) - 10, { size: 13, sans: true, c: c.green, a: a1 }); r.txt('x₀', G.X(1) + 6, G.Y(0) + 16, { size: 13, sans: true, c: c.green, a: a1 }); }
      oscillator(r, 600, 760, 330, 80 * x, { eq: true }); V.force(r, 760 + 80 * x, 270, Math.sign(v) || 1, 0, Math.abs(v) * 40, 'v', { c: c.green, w: 3 });
    }
  };

  /* energy: KE and PE swap; the total is ½mω²x₀² */
  const energy = {
    say: ['As the mass oscillates, energy flows back and forth between kinetic energy and potential energy. At the ends it is all potential; in the middle, all kinetic.', 'The potential energy is one half m omega squared x squared: a parabola. The total stays constant at one half m omega squared x zero squared, so the kinetic energy is the gap between them: one half m omega squared, times x zero squared minus x squared.', ['Double the amplitude, and the total energy goes up four times: energy is proportional to amplitude squared.', 1]],
    draw(r, S) {
      const c = C(), w = 1.3, x = Math.sin(w * S.w), G = V.graph(r, { x: 140, y: 420, w: 420, h: 270, xr: [-1.3, 1.3], yr: [0, 1.25], xl: 'x', yl: 'E', grid: false }), PE = x * x, KE = 1 - x * x;
      V.head(r, S, 'Energy in SHM', 'KE ⇄ PE, total constant');
      G.draw(1); G.curve((u) => u * u, -1, 1, { c: c.blue, w: 3 }); r.line(G.X(-1), G.Y(1), G.X(1), G.Y(1), { c: c.yellow, w: 2.5 }); r.line(G.X(x), G.Y(0), G.X(x), G.Y(PE), { c: c.blue, w: 6, a: 0.7 }); r.line(G.X(x), G.Y(PE), G.X(x), G.Y(1), { c: c.orange, w: 6, a: 0.7 });
      r.txt('PE = ½mω²x²', G.X(1) + 8, G.Y(1) + 32, { size: 13, sans: true, c: c.blue }); r.txt('total = ½mω²x₀²', G.X(1) + 8, G.Y(1) - 6, { size: 13, sans: true, c: c.yellow });
      V.bars(r, 700, 400, [['KE', KE, c.orange], ['PE', PE, c.blue], ['total', 1, c.yellow]], { max: 1.1, h: 200, bw: 44, gap: 20, values: false });
      V.eq(r, S, 1, 'E = \\tfrac{1}{2}m\\omega^{2}x_{0}^{2}', 770, 150, { size: 24, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('double x₀ → four times E', 770, 450, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  const exam = {
    say: ['An exam-style question. A mass on a spring oscillates with simple harmonic motion of amplitude five point zero centimetres and frequency two point zero hertz.', ['Calculate its maximum speed, its maximum acceleration, and its speed when the displacement is three point zero centimetres. Pause and try.', 6], 'Omega is two pi f: four pi, twelve point six radians per second. Maximum speed: omega x zero, point six three metres per second. Maximum acceleration: omega squared x zero, seven point nine metres per second squared.', ['At x equals point zero three metres: omega times the square root of point zero five squared minus point zero three squared, twelve point six times point zero four: point five zero metres per second.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'An oscillating mass');
      r.txt('x₀ = 5.0 cm,  f = 2.0 Hz', 480, 160, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\omega = 4\\pi = 12.6\\ \\text{rad s}^{-1}, \\quad v_{0} = \\omega x_{0} = 0.63\\ \\text{m s}^{-1}', 480, 260, { size: 20 });
      V.eq(r, S, 2, 'a_{\\max} = \\omega^{2}x_{0} = 7.9\\ \\text{m s}^{-2}', 480, 320, { size: 20, dl: 2.5 });
      V.eq(r, S, 3, 'v = \\omega\\sqrt{0.050^{2} - 0.030^{2}} = 12.6 \\times 0.040 = 0.50\\ \\text{m s}^{-1}', 480, 395, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Simple harmonic motion: acceleration proportional to displacement and directed towards the equilibrium position, a equals minus omega squared x.', 'It is the shadow of uniform circular motion: x equals x zero sin omega t, v equals v zero cos omega t, with v zero equals omega x zero, and v equals plus or minus omega root x zero squared minus x squared.', ['Energy swaps between kinetic and potential; the total is one half m omega squared x zero squared.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Simple harmonic motion');
      V.eq(r, S, 1, 'a = -\\omega^{2}x', 480, 175, { size: 30, box: [260, 74] });
      V.eq(r, S, 2, 'x = x_{0}\\sin\\omega t \\quad v = v_{0}\\cos\\omega t \\quad v = \\pm\\omega\\sqrt{x_{0}^{2} - x^{2}}', 480, 275, { size: 22 });
      V.eq(r, S, 3, 'E = \\tfrac{1}{2}m\\omega^{2}x_{0}^{2}', 480, 370, { size: 26, c: WL.C.yellow });
      void c;
    }
  };

  WL.vizDef('al-shm', {
    hook: [hook], demo: false,
    plan: ['Defining SHM: a = −ω²x', 'The reference circle', 'Graphs of x, v and a', 'Speed and energy'],
    chapters: [['Defining SHM', [define, circle]], ['Graphs', [graphs, speed]], ['Energy', [energy]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
