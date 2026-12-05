/* Twistor visual lecture — Cambridge IGCSE 0625 1.1 Physical quantities and measurement techniques. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  /* a ruler from x0, at height y, `mm` millimetres long at `s` px per mm, numbered every cm */
  const ruler = (r, x0, y, mm, s, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0) return;
    r.rect(x0 - 8, y, mm * s + 16, 46, { fill: '#2a2414', fa: 0.9, c: c.goldE, w: 1.5, a });
    for (let k = 0; k <= mm; k++) { const X = x0 + k * s, L = k % 10 === 0 ? 20 : k % 5 === 0 ? 14 : 9; r.line(X, y, X, y + L, { c: c.gold, w: 1.4, a }); if (k % 10 === 0 && o.nums !== false) r.txt(String(k / 10), X, y + 32, { size: 13, sans: true, align: 'center', c: c.gold, a }); }
  };

  const hook = {
    say: ['A ruler measures to the nearest millimetre. One sheet of paper is about a tenth of a millimetre thick.', 'A pendulum swings in about one and a half seconds, and your reaction time on a stop-watch is about a fifth of a second.', ['So how can a ruler and a stop-watch measure things this small and this quick? The trick is the same for both, and it is the first idea of this lecture.', 1]],
    draw(r, S) {
      const c = C(), a = S.in(0.2, 0.8);
      V.head(r, S, 'Measurement · 0625 1.1', 'Too thin, too quick');
      /* a magnified millimetre scale with one sheet against it */
      ruler(r, 120, 230, 3, 120, { a, nums: false });
      r.txt('1 mm', 300, 300, { size: 15, sans: true, align: 'center', c: c.gold, a });
      const sh = 0.12 * 120; r.rect(120, 190, sh, 36, { fill: c.ink, fa: 0.85, stroke: false, a }); r.txt('one sheet: 0.12 mm', 150, 175, { size: 15, sans: true, c: c.ink, a });
      /* a stop-watch with a reaction-time blur */
      const b = S.at(1, 0.7); if (b > 0) {
        r.circle(690, 260, 62, { c: c.greyB, w: 3, a: b }); r.rect(680, 186, 20, 12, { c: c.greyB, w: 2, a: b });
        const ang = -Math.PI / 2 + S.w * 2.2; r.line(690, 260, 690 + 50 * Math.cos(ang), 260 + 50 * Math.sin(ang), { c: c.yellow, w: 3, a: b });
        r.txt('reaction time ≈ 0.2 s', 690, 350, { size: 15, sans: true, align: 'center', c: c.yellow, a: b });
        r.txt('one swing ≈ 1.5 s', 690, 374, { size: 15, sans: true, align: 'center', c: c.greyB, a: b });
      }
    }
  };

  const stack = {
    say: ['Do not measure one sheet. Stack fifty of them.', 'The stack is six point zero millimetres thick, which a ruler reads easily.', 'Divide by fifty: each sheet is zero point one two millimetres thick.', ['And the reading error, about half a millimetre, is now shared between fifty sheets: only a hundredth of a millimetre each. Measure many, then divide.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Measuring multiples', 'Measure many, then divide');
      const n = Math.round(50 * ease(S.at(0, 2.4))), base = 380, pxmm = 30;
      for (let i = 0; i < n; i++) r.line(260, base - i * (6 * pxmm / 50) - 1, 420, base - i * (6 * pxmm / 50) - 1, { c: i % 2 ? c.greyB : c.ink, w: 2.2 });
      r.txt(`${n} sheets`, 340, base + 26, { size: 15, sans: true, align: 'center', c: c.greyB });
      const b = S.at(1, 0.8); if (b > 0) {
        /* a vertical ruler beside the stack, 0 at the bottom */
        r.rect(200, base - 8 * pxmm, 40, 8 * pxmm + 8, { fill: '#2a2414', fa: 0.9, c: c.goldE, w: 1.5, a: b });
        for (let k = 0; k <= 8; k++) { const Y = base - k * pxmm; r.line(240, Y, 226, Y, { c: c.gold, w: 1.4, a: b }); r.txt(String(k), 214, Y, { size: 12, sans: true, align: 'center', c: c.gold, a: b }); }
        r.txt('mm', 220, base - 8 * pxmm - 16, { size: 12, sans: true, align: 'center', c: c.gold, a: b });
        r.line(240, base - 6 * pxmm, 430, base - 6 * pxmm, { c: c.yellow, w: 1.5, dash: [5, 5], a: b });
        r.txt('6.0 mm', 440, base - 6 * pxmm, { size: 16, sans: true, c: c.yellow, a: b });
      }
      V.eq(r, S, 2, '\\text{one sheet} = \\frac{6.0\\ \\text{mm}}{50} = 0.12\\ \\text{mm}', EQX - 30, 230, { size: 24 });
      V.eq(r, S, 3, '\\text{error per sheet} = \\frac{0.5\\ \\text{mm}}{50} = 0.01\\ \\text{mm}', EQX - 30, 320, { size: 22, c: WL.C.green });
    }
  };

  const L = 1.58, period = (t) => Math.sin((2 * Math.PI * t) / L);
  const pendulum = {
    say: ['The same trick times a pendulum. Starting and stopping a watch by hand can be wrong by about a fifth of a second each time.', ['So time twenty complete swings: thirty-one point six seconds.', 4], 'One swing, the period, is thirty-one point six divided by twenty: one point five eight seconds.', 'The reaction-time error is now spread over twenty swings, about one hundredth of a second each.', ['Start and stop the watch as the bob passes the centre of the swing, where it moves fastest, and mark that point with a fiducial marker.', 1]],
    draw(r, S) {
      const c = C(), tt = V.clock(S, [[1, 0, 31.6]], 6), sw = Math.min(20, tt / L);
      V.head(r, S, 'Timing oscillations', 'Time twenty swings, then divide');
      const px = 300, py = 140, len = 230, th = 0.38 * period(S.w * 0.8), bx = px + len * Math.sin(th), by = py + len * Math.cos(th);
      r.line(220, py, 380, py, { c: c.greyB, w: 4 }); r.line(px, py, bx, by, { c: c.greyB, w: 2 }); V.ball(r, bx, by, 15, { c: c.yellow, glow: true });
      const fm = S.at(4, 0.6); if (fm > 0) { r.line(px, py + len + 26, px, py + len + 56, { c: c.green, w: 3, a: fm }); r.txt('fiducial marker', px, py + len + 70, { size: 14, sans: true, align: 'center', c: c.green, a: fm }); }
      V.readout(r, PX, 200, [['time', tt.toFixed(1), 's', c.ink], ['swings', String(Math.floor(sw)), '', c.yellow]], { a: S.at(1, 0.5), w: PW });
      V.eq(r, S, 2, 'T = \\frac{31.6\\ \\text{s}}{20} = 1.58\\ \\text{s}', EQX, 330, { size: 26 });
      V.eq(r, S, 3, '\\pm\\frac{0.2\\ \\text{s}}{20} = \\pm 0.01\\ \\text{s}', EQX, 400, { size: 22, c: WL.C.green });
    }
  };

  const reading = {
    say: ['Reading a scale needs care too. Here is water in a measuring cylinder. Its surface curves: the curve is called the meniscus.', 'Look from above and you read too high. Look from below and you read too low. Either way the error is called parallax.', ['Put your eye level with the surface and read the bottom of the meniscus: forty-five cubic centimetres.', 1], 'A ruler has the same problem, and one more: a worn end. Measure from the one-centimetre mark instead of the end, and subtract.'],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Reading instruments', 'Eye level, bottom of the meniscus');
      const x = 300, y = 140, w = 70, h = 260;   /* cylinder, 50 cm³ over h */
      const lv = 45 / 50 * h;
      r.rect(x, y + h - lv, w, lv, { fill: c.blueE, fa: 0.55, stroke: false });
      r.poly(Array.from({ length: 21 }, (_, i) => { const u = i / 20; return [x + u * w, y + h - lv - 8 * (2 * u - 1) ** 2]; }), { c: c.blue, w: 2 });
      r.poly([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], { c: c.greyB, w: 2.4 });
      for (let v = 0; v <= 50; v += 5) { const Y = y + h - (v / 50) * h; r.line(x + w, Y, x + w + (v % 10 ? 8 : 14), Y, { c: c.greyB, w: 1.3 }); if (v % 10 === 0) r.txt(String(v), x + w + 30, Y, { size: 12, sans: true, c: c.greyB, align: 'center' }); }
      r.txt('cm³', x + w + 30, y - 14, { size: 12, sans: true, c: c.greyB, align: 'center' });
      const Ym = y + h - lv;
      const eye = (ex, ey, col, lab, a) => { if (a <= 0) return; r.circle(ex, ey, 9, { c: col, w: 2, a }); r.dot(ex - 3, ey, { r: 3.5, c: col, a }); r.line(ex - 12, ey, x + w / 2, Ym, { c: col, w: 1.4, dash: [6, 5], a }); r.txt(lab, ex + 16, ey, { size: 15, sans: true, c: col, a }); };
      eye(560, Ym - 110, c.red, 'reads too high', V.on(S, 1, 2));
      eye(560, Ym + 110, c.red, 'reads too low', V.on(S, 1, 2) * S.at(1, 0.6, 1.2));
      eye(560, Ym, c.green, 'eye level: 45 cm³', S.at(2, 0.6));
      const rb = S.at(3, 0.7); if (rb > 0) r.txt('worn ruler end? start at 1.0 cm, then subtract', 560, 430, { size: 15, sans: true, c: c.gold, a: rb });
    }
  };

  const vectors = {
    say: ['Some quantities need only a size. A mass of two kilograms is just two kilograms. These are scalars.', 'Others need a direction as well. A force of two newtons could push up, down or sideways, and each does something different. These are vectors, drawn as arrows.', ['Scalars: distance, speed, time, mass, energy and temperature.', 1], ['Vectors: force, weight, velocity, acceleration, momentum, and the strengths of electric and gravitational fields.', 1], 'A useful pair to remember: speed is a scalar, velocity is a vector. Velocity is speed in a stated direction.'],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Scalars and vectors', 'Size only, or size and direction');
      const a0 = S.at(0, 0.6), a1 = S.at(1, 0.6);
      r.txt('scalar', 230, 150, { size: 20, align: 'center', c: c.blue, a: a0 }); r.txt('2 kg', 230, 200, { size: 32, align: 'center', c: c.ink, a: a0 });
      r.txt('vector', 640, 150, { size: 20, align: 'center', c: c.yellow, a: a1 });
      [0, 1, 2, 3].forEach((i) => { const an = -Math.PI / 2 + i * Math.PI / 2 + 0.3 * Math.sin(S.w * 0.7 + i); r.arrow(640, 220, 640 + 55 * Math.cos(an), 220 + 55 * Math.sin(an), { c: c.yellow, w: 3, head: 12, a: a1 * S.at(1, 0.5, i * 0.3) }); });
      r.txt('2 N, but which way?', 640, 300, { size: 15, sans: true, align: 'center', c: c.greyB, a: a1 });
      const s2 = S.at(2, 0.6), s3 = S.at(3, 0.6);
      ['distance', 'speed', 'time', 'mass', 'energy', 'temperature'].forEach((w, i) => r.txt(w, 230, 340 + i * 22, { size: 17, sans: true, align: 'center', c: c.blue, a: s2 * S.at(2, 0.4, i * 0.25) }));
      ['force, weight', 'velocity', 'acceleration', 'momentum', 'electric field strength', 'gravitational field strength'].forEach((w, i) => r.txt(w, 640, 340 + i * 22, { size: 17, sans: true, align: 'center', c: c.yellow, a: s3 * S.at(3, 0.4, i * 0.25) }));
    }
  };

  const adding = {
    say: ['How do two vectors add? Put them tip to tail.', 'Six newtons east, then from its tip, eight newtons north.', 'The resultant runs from the start of the first arrow to the tip of the second.', 'The arrows make a right-angled triangle, so Pythagoras gives its size: the square root of six squared plus eight squared, ten newtons.', ['And the angle comes from tan: tan theta equals eight over six, so the resultant points fifty-three degrees north of east.', 1], 'You can also find it by a scale drawing: draw the arrows to scale, then measure the resultant with a ruler and protractor.'],
    draw(r, S) {
      const c = C(), s = 30, x0 = 150, y0 = 420;
      V.head(r, S, 'Adding vectors at right angles', 'Tip to tail');
      r.grid({ c: 'rgba(88,196,221,0.06)', step: 30 });
      const a1 = S.at(1, 1), a2 = S.at(1, 1, 1.2);
      r.arrow(x0, y0, x0 + 6 * s * a1, y0, { c: c.blue, w: 4, head: 14, p: 1 }); if (a1 > 0.9) r.txt('6.0 N', x0 + 3 * s, y0 + 22, { size: 17, sans: true, align: 'center', c: c.blue });
      if (a2 > 0) { r.arrow(x0 + 6 * s, y0, x0 + 6 * s, y0 - 8 * s * a2, { c: c.yellow, w: 4, head: 14 }); if (a2 > 0.9) r.txt('8.0 N', x0 + 6 * s + 16, y0 - 4 * s, { size: 17, sans: true, c: c.yellow }); }
      const a3 = S.at(2, 1.2); if (a3 > 0) { r.arrow(x0, y0, x0 + 6 * s * a3, y0 - 8 * s * a3, { c: c.green, w: 4.5, head: 15 }); if (a3 > 0.9) r.txt('resultant', x0 + 2 * s - 10, y0 - 4.8 * s, { size: 17, sans: true, c: c.green, align: 'right' }); }
      const a5 = S.at(4, 0.6); if (a5 > 0) { r.angle(x0, y0, 34, 0, Math.atan2(8, 6), { c: c.pink, w: 2, a: a5 }); r.txt('θ', x0 + 46, y0 - 18, { size: 18, c: c.pink, a: a5 }); }
      V.eq(r, S, 3, 'R = \\sqrt{6.0^2 + 8.0^2} = 10\\ \\text{N}', EQX - 20, 230, { size: 26 });
      V.eq(r, S, 4, '\\tan\\theta = \\frac{8.0}{6.0} \\Rightarrow \\theta = 53^\\circ', EQX - 20, 310, { size: 24, c: WL.C.pink });
      const a6 = S.at(5, 0.6); if (a6 > 0) r.txt('scale drawing: 1 cm for 1 N, then measure', EQX - 20, 390, { size: 15, sans: true, align: 'center', c: c.greyB, a: a6 });
    }
  };

  const river = {
    say: ['An exam favourite. A boat points straight across a river at three metres per second, while the current carries it downstream at four metres per second.', ['What is its resultant velocity? Pause and try it.', 6], 'The two velocities are at right angles: five metres per second, by Pythagoras.', 'Its direction: tan theta equals three over four, so it travels at about thirty-seven degrees to the bank.', ['So the boat reaches the far bank downstream of where it pointed. Its velocity is the vector sum of its own velocity and the water’s.', 1]],
    draw(r, S) {
      const c = C(), top = 150, bot = 420, x0 = 140;
      V.head(r, S, 'Exam practice', 'Crossing a river');
      r.rect(80, top, 520, bot - top, { fill: c.blueE, fa: 0.25, stroke: false });
      r.line(80, top, 600, top, { c: c.green, w: 3 }); r.line(80, bot, 600, bot, { c: c.green, w: 3 });
      for (let i = 0; i < 7; i++) { const xx = 90 + ((i * 80 + S.w * 40) % 500); r.arrow(xx, top + 30 + i * 36, xx + 30, top + 30 + i * 36, { c: 'rgba(199,233,241,0.35)', w: 1.5, head: 6 }); }
      const k = S.b >= 2 ? clamp((S.t - S.B[2]) / 6) : 0, bx = x0 + ((bot - top) * 4) / 3 * k, by = bot - (bot - top) * k;
      if (k > 0) r.line(x0, bot, bx, by, { c: c.yellow, w: 1.5, dash: [6, 6] });
      r.line(x0, bot, x0, top, { c: 'rgba(244,211,69,0.35)', w: 1.2, dash: [3, 7] });
      V.ball(r, bx, by, 10, { c: c.yellow, glow: true });
      const s = 32, ox = 660, oy = 440, av = S.at(1, 0.8);
      if (av > 0) { r.arrow(ox, oy, ox, oy - 3 * s, { c: c.yellow, w: 3.5, head: 12, a: av }); r.txt('3.0 m/s', ox - 10, oy - 1.5 * s, { size: 15, sans: true, c: c.yellow, align: 'right', a: av }); r.arrow(ox, oy - 3 * s, ox + 4 * s, oy - 3 * s, { c: c.blue, w: 3.5, head: 12, a: av * S.at(1, 0.6, 0.6) }); r.txt('4.0 m/s', ox + 2 * s, oy - 3 * s - 16, { size: 15, sans: true, c: c.blue, align: 'center', a: av }); }
      const a2 = S.at(2, 1); if (a2 > 0) r.arrow(ox, oy, ox + 4 * s * a2, oy - 3 * s * a2, { c: c.green, w: 4, head: 13 });
      V.eq(r, S, 2, 'v = \\sqrt{3.0^2 + 4.0^2} = 5.0\\ \\text{m/s}', 790, 190, { size: 22 });
      V.eq(r, S, 3, '\\tan\\theta = \\frac{3.0}{4.0} \\Rightarrow \\theta = 37^\\circ', 790, 262, { size: 22, c: WL.C.pink });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'To measure something too small or too quick, measure many of them and divide.', 'Read scales at eye level, from the bottom of the meniscus, and watch for zero errors.', 'Scalars have size only; vectors have size and direction.', ['Vectors at right angles add tip to tail: Pythagoras for the size, tan for the direction.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Measuring well, and adding arrows');
      const rows = [['measure many, divide', 'one sheet = stack ÷ 50   ·   T = (time for 20) ÷ 20', c.blue], ['read carefully', 'eye level · bottom of the meniscus · zero errors', c.gold], ['scalar vs vector', 'speed (scalar) · velocity (vector)', c.yellow], ['right-angle vectors', 'R = √(a² + b²) · tan θ = b ÷ a', c.green]];
      rows.forEach(([k, v, col], i) => { const a = S.at(i + 1, 0.6); if (a <= 0) return; r.txt(k, 90, 170 + i * 70, { size: 22, c: col, a }); r.txt(v, 90, 198 + i * 70, { size: 16, sans: true, c: c.greyB, a }); });
    }
  };

  WL.vizDef('gcse-measurement', {
    hook: [hook], demo: false,
    chapters: [['Measure many, then divide', [stack, pendulum]], ['Reading instruments', [reading]], ['Scalars and vectors', [vectors]], ['Adding vectors', [adding]], ['An exam question', [river]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
