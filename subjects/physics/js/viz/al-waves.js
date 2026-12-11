/* Twistor visual lecture — Cambridge 9702 7.1–7.2: progressive waves, v = fλ, phase difference, the CRO, intensity, transverse and longitudinal waves. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2;

  /* a row of particles carrying s = A sin(kx − ωt), positive displacement drawn upwards: x0..x1 px, wavelength L px, period T s */
  const rope = (r, t, o) => { const c = C(), k = TAU / o.L, w = TAU / o.T, pts = []; for (let x = o.x0; x <= o.x1 + 0.1; x += o.dx || 12) { const y = o.y - o.A * Math.sin(k * (x - o.x0) - w * t); pts.push([x, y]); } r.poly(pts, { c: c.greyD, w: 1.5, a: o.a }); pts.forEach(([x, y]) => r.dot(x, y, { r: 3.2, c: c.blueA, a: o.a })); return (x) => o.y - o.A * Math.sin(k * (x - o.x0) - w * t); };

  const hook = {
    say: ['Flick a long rope and a wave runs along it. Watch the red bead: it only moves up and down. Nothing travels along the rope except the pattern, and the energy it carries.', ['That is a progressive wave: a disturbance that transfers energy from place to place without transferring matter. This lecture gives the words, the graphs and the equation that describe one.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, o = { x0: 80, x1: 880, y: 270, A: 60, L: 300, T: 2 }, Y = rope(r, t, o), xp = 380;
      V.head(r, S, 'Progressive waves · 9702 7.1', 'Energy moves; the rope does not');
      r.dot(xp, Y(xp), { r: 7, c: c.red }); r.line(xp, o.y - 80, xp, o.y + 80, { c: c.red, w: 1, dash: [4, 5], a: 0.5 });
      const crest = 80 + ((((o.L / o.T) * t + o.L / 4) % o.L) + o.L) % o.L; for (let x = crest; x <= 880; x += o.L) r.arrow(x - 30, o.y - 96, x + 30, o.y - 96, { c: c.yellow, w: 2, head: 9 });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('the pattern moves →   the bead does not', 480, 420, { size: 16, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  /* the two graphs: displacement–distance (a snapshot) and displacement–time (one particle) */
  const terms = {
    say: ['Freeze the wave and plot displacement against distance along it. The distance from one crest to the next is the wavelength, lambda. The maximum displacement from the equilibrium position is the amplitude.', 'Now follow one particle and plot its displacement against time. The time for one complete oscillation is the period, T, and the number of oscillations per second is the frequency: f equals one over T.', ['The two graphs look alike, but read the axis! On one, a full cycle is a wavelength, a distance; on the other it is a period, a time.', 1]],
    draw(r, S) {
      const c = C(), Tp = 2.4, t = S.w, o = { x0: 80, x1: 560, y: 220, A: 54, L: 240, T: Tp }, Y = rope(r, t, o), xp = 260;
      V.head(r, S, 'Describing a wave', 'Wavelength, amplitude, period, frequency');
      r.line(70, o.y, 570, o.y, { c: c.greyD, w: 1, dash: [5, 5] }); r.txt('displacement–distance (a snapshot)', 320, 305, { size: 13, sans: true, align: 'center', c: c.greyB });
      const k = TAU / o.L, w = TAU / Tp, ph = (w * t) / k, cx1 = 80 + ((((o.L / 4 + ph) % o.L) + o.L) % o.L), cx2 = cx1 + o.L;
      if (cx2 <= 560) { r.arrow(cx1, o.y - o.A - 22, cx2, o.y - o.A - 22, { c: c.yellow, w: 1.5, head: 8, both: true }); r.txt('λ', (cx1 + cx2) / 2, o.y - o.A - 36, { size: 17, c: c.yellow }); } else { r.arrow(cx1 - o.L, o.y - o.A - 22, cx1, o.y - o.A - 22, { c: c.yellow, w: 1.5, head: 8, both: true }); r.txt('λ', cx1 - o.L / 2, o.y - o.A - 36, { size: 17, c: c.yellow }); }
      r.arrow(cx1, o.y, cx1, o.y - o.A, { c: c.green, w: 1.5, head: 7 }); r.txt('A', cx1 + 8, o.y - o.A / 2, { size: 15, c: c.green });
      r.dot(xp, Y(xp), { r: 7, c: c.red });
      const a1 = S.at(1, 0.6), G = V.graph(r, { x: 620, y: 410, w: 270, h: 150, xr: [0, 2 * Tp], yr: [-1.2, 1.2], xl: 't', yl: 's', grid: false }); G.draw(a1);
      if (a1 > 0) { const tt = t % (2 * Tp), f = (q) => Math.sin(k * (xp - 80) - w * q); G.curve(f, 0, 2 * Tp, { upto: tt, c: c.red, w: 2.5, a: a1 }); G.dot(tt, f(tt), { r: 4, c: c.red, a: a1 }); r.txt('displacement–time (red particle)', 755, 438, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); const t0 = (k * (xp - 80) - Math.PI / 2) / w, tA = ((t0 % Tp) + Tp) % Tp; if (tA + Tp <= tt) { r.arrow(G.X(tA), G.Y(1.15), G.X(tA + Tp), G.Y(1.15), { c: c.yellow, w: 1.5, head: 7, both: true, a: a1 }); r.txt('T', G.X(tA + Tp / 2), G.Y(1.15) - 12, { size: 16, c: c.yellow, a: a1 }); } }
      V.eq(r, S, 1, 'f = \\frac{1}{T}', 240, 400, { size: 26 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('check the axis: distance → λ;  time → T', 380, 455, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  /* v = fλ: in one period, a crest moves one wavelength */
  const speed = {
    say: ['How fast does the pattern move? Follow one crest. In one period, each particle completes one oscillation, and the crest moves forward exactly one wavelength.', 'So the wave speed is distance over time: lambda over T. And since one over T is the frequency, v equals f lambda. This holds for every kind of wave: on ropes, sound, light.', ['For a given medium, the speed is fixed. Raise the frequency and the wavelength must shrink in proportion.', 1]],
    draw(r, S) {
      const c = C(), Tp = 2, L = 240, t = S.w % (Tp * 1.6), o = { x0: 80, x1: 880, y: 250, A: 50, L, T: Tp }; rope(r, t, o);
      V.head(r, S, 'Wave speed', 'v = fλ');
      const x0c = 80 + L / 4 + L, xc = x0c + (L / Tp) * t; r.dot(Math.min(xc, 880), o.y - o.A, { r: 7, c: c.yellow });
      r.line(x0c, o.y - o.A - 30, x0c, o.y + o.A + 30, { c: c.yellow, w: 1, dash: [4, 4] }); r.line(x0c - L, o.y - o.A - 30, x0c - L, o.y + o.A + 30, { c: c.greyD, w: 1, dash: [4, 4] });
      const dt = Math.min(t, Tp); r.arrow(x0c, o.y - o.A - 40, x0c + (L / Tp) * dt, o.y - o.A - 40, { c: c.yellow, w: 2, head: 9 }); r.txt(`t = ${dt.toFixed(1)} s`, x0c + (L / Tp) * dt + 10, o.y - o.A - 40, { size: 14, sans: true, c: c.yellow });
      if (t >= Tp) r.txt('one period → one wavelength', x0c + L / 2, o.y + o.A + 50, { size: 14, sans: true, align: 'center', c: c.yellow });
      V.eq(r, S, 1, 'v = \\frac{\\lambda}{T} = f\\lambda', 780, 420, { size: 28, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) { const f = 1 + 0.5 * Math.sin(S.since(2) * 0.8); r.txt(`same medium, v fixed:  f ×${f.toFixed(2)}  →  λ ×${(1 / f).toFixed(2)}`, 480, 430, { size: 15, sans: true, align: 'center', c: c.greyB, a: a2 }); }
    }
  };

  /* phase difference between two particles Δx apart */
  const phase = {
    say: ['Two particles on the same wave oscillate with the same frequency, but generally not in step. Their phase difference measures how far one is ahead of the other in its cycle.', 'Particles a quarter of a wavelength apart are ninety degrees, or pi over two radians, out of phase; half a wavelength apart, one hundred and eighty degrees: in antiphase, always moving in opposite directions.', ['A whole wavelength apart, the phase difference is three hundred and sixty degrees: they are back in phase. In general, phase difference equals two pi delta x over lambda.', 1]],
    draw(r, S) {
      const c = C(), Tp = 2.4, L = 240, t = S.w, o = { x0: 80, x1: 620, y: 210, A: 50, L, T: Tp }, Y = rope(r, t, o), fr = S.b >= 2 ? 1 : S.b >= 1 ? (S.since(1) > 3.5 ? 0.5 : 0.25) : 0.25, xP = 160, xQ = xP + fr * L;
      V.head(r, S, 'Phase difference', 'How far apart in the cycle?');
      r.dot(xP, Y(xP), { r: 7, c: c.red }); r.dot(xQ, Y(xQ), { r: 7, c: c.green }); r.txt('P', xP - 14, Y(xP) - 12, { size: 15, c: c.red }); r.txt('Q', xQ + 10, Y(xQ) - 12, { size: 15, c: c.green });
      r.arrow(xP, 300, xQ, 300, { c: c.yellow, w: 1.5, head: 7, both: true }); r.txt(`Δx = ${fr === 1 ? 'λ' : fr === 0.5 ? 'λ/2' : 'λ/4'}`, (xP + xQ) / 2, 318, { size: 14, sans: true, align: 'center', c: c.yellow });
      const k = TAU / L, w = TAU / Tp, G = V.graph(r, { x: 120, y: 440, w: 420, h: 90, xr: [0, 2 * Tp], yr: [-1.2, 1.2], xl: 't', yl: 's', grid: false }); G.draw(1);
      const tt = t % (2 * Tp); G.curve((q) => Math.sin(k * (xP - 80) - w * q), 0, 2 * Tp, { upto: tt, c: c.red, w: 2.5 }); G.curve((q) => Math.sin(k * (xQ - 80) - w * q), 0, 2 * Tp, { upto: tt, c: c.green, w: 2.5 });
      V.readout(r, 690, 150, [['Δx / λ', fr === 1 ? '1' : fr === 0.5 ? '1/2' : '1/4', ''], ['phase difference', `${Math.round(fr * 360)}°`, '', c.yellow], ['', `${fr === 1 ? '2π' : fr === 0.5 ? 'π' : 'π/2'} rad`, '', c.yellow]], { w: 230 });
      V.eq(r, S, 2, '\\phi = \\frac{2\\pi\\,\\Delta x}{\\lambda}', 800, 330, { size: 28, c: WL.C.yellow });
      const a1 = S.at(1, 0.6, 3.5); if (a1 > 0 && fr === 0.5) r.txt('antiphase', 800, 270, { size: 15, sans: true, align: 'center', c: c.green, a: a1 });
    }
  };

  /* transverse vs longitudinal; and how to read a longitudinal wave's displacement–distance graph */
  const types = {
    say: ['In a transverse wave, the particles oscillate at right angles to the direction the wave travels: ropes, water ripples, and all electromagnetic waves.', 'In a longitudinal wave, the particles oscillate along the direction of travel, bunching into compressions and spreading into rarefactions. Sound is longitudinal.', ['A longitudinal wave can still be drawn as a displacement–distance graph: plot each particle’s displacement to the right as a height. The compressions are where the graph crosses zero going downwards: particles on the left are pushed right, particles on the right are pushed left.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, L = 240, Tp = 2.4, k = TAU / L, w = TAU / Tp, A = 26;
      V.head(r, S, 'Transverse and longitudinal', 'Which way do the particles move?');
      r.txt('transverse', 80, 132, { size: 14, sans: true, c: c.greyB }); rope(r, t, { x0: 80, x1: 880, y: 175, A: 28, L, T: Tp, dx: 16 }); r.dot(80 + 16 * 20, 175 - 28 * Math.sin(k * 320 - w * t), { r: 6, c: c.red });
      const a1 = S.at(1, 0.6);
      if (a1 > 0) {
        r.txt('longitudinal', 80, 238, { size: 14, sans: true, c: c.greyB, a: a1 });
        for (let row = 0; row < 4; row++) for (let i = 0; i <= 50; i++) { const x0 = 80 + i * 16, s = A * Math.sin(k * (x0 - 80) - w * t); r.dot(x0 + s, 262 + row * 16, { r: 3, c: i === 20 ? c.red : c.blueA, a: a1 }); }
        if (S.b < 2) r.txt('compression  ·  rarefaction', 480, 345, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 });
      }
      const a2 = S.at(2, 0.6);
      if (a2 > 0) {
        const G = V.graph(r, { x: 80, y: 410, w: 800, h: 70, xr: [0, 800], yr: [-1.3, 1.3], xl: 'x', yl: 's', grid: false }), f = (x) => Math.sin(k * x - w * t); G.draw(a2); G.curve(f, 0, 800, { c: c.orange, w: 2, a: a2 });
        for (let n = 0; n < 4; n++) { const xc = (((Math.PI + w * t) / k) % L) + n * L; if (xc >= 0 && xc <= 800) { r.line(80 + xc, 250, 80 + xc, 410, { c: c.yellow, w: 1, dash: [3, 4], a: a2 }); r.txt('C', 80 + xc + 9, 326, { size: 13, sans: true, c: c.yellow, a: a2 }); } }
      }
    }
  };

  /* a cathode-ray oscilloscope: count divisions, multiply by the settings */
  const cro = {
    say: ['A cathode-ray oscilloscope draws a graph of voltage against time. To read it, count divisions on the grid, and multiply by the settings.', 'The time-base gives time per horizontal division: here two milliseconds. One cycle spans four divisions, so the period is eight milliseconds and the frequency one hundred and twenty-five hertz.', ['The y-gain gives voltage per vertical division: five millivolts. The peak is two and a half divisions above the centre line, so the amplitude is twelve and a half millivolts.', 1]],
    draw(r, S) {
      const c = C(), X0 = 90, Y0 = 130, D = 34, W = 10 * D, H = 8 * D, cy = Y0 + H / 2, sweep = (S.w % 2.5) / 2.5;
      V.head(r, S, 'The oscilloscope', 'Time-base and y-gain');
      r.rr(X0 - 12, Y0 - 12, W + 24, H + 24, 10, { fill: '#0b1612', fa: 1, c: c.greyB, w: 1.5 });
      for (let i = 0; i <= 10; i++) r.line(X0 + i * D, Y0, X0 + i * D, Y0 + H, { c: 'rgba(131,193,103,0.18)', w: 1 }); for (let j = 0; j <= 8; j++) r.line(X0, Y0 + j * D, X0 + W, Y0 + j * D, { c: 'rgba(131,193,103,0.18)', w: 1 });
      for (let i = 0; i <= 50; i++) r.line(X0 + (i * D) / 5, cy - 3, X0 + (i * D) / 5, cy + 3, { c: 'rgba(131,193,103,0.35)', w: 1 });
      const pts = []; for (let i = 0; i <= 200 * sweep; i++) { const x = (W * i) / 200; pts.push([X0 + x, cy - 2.5 * D * Math.sin((TAU * x) / (4 * D))]); } if (pts.length > 1) r.poly(pts, { c: c.green, w: 2.5 }); if (pts.length) r.glow(pts[pts.length - 1][0], pts[pts.length - 1][1], 14, c.green, 0.5);
      V.readout(r, 560, 140, [['time-base', '2.0', 'ms / div'], ['y-gain', '5.0', 'mV / div']], { w: 250 });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.arrow(X0, Y0 + H + 22, X0 + 4 * D, Y0 + H + 22, { c: c.yellow, w: 1.5, head: 7, both: true, a: a1 }); r.txt('4 div', X0 + 2 * D, Y0 + H + 38, { size: 13, sans: true, align: 'center', c: c.yellow, a: a1 }); }
      V.eq(r, S, 1, 'T = 4 \\times 2.0\\ \\text{ms} = 8.0\\ \\text{ms} \\Rightarrow f = 125\\ \\text{Hz}', 710, 280, { size: 18, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.line(X0 + 5 * D, cy - 2.5 * D, X0 + W + 18, cy - 2.5 * D, { c: c.orange, w: 1, dash: [4, 4], a: a2 }); r.arrow(X0 + W + 18, cy, X0 + W + 18, cy - 2.5 * D, { c: c.orange, w: 1.5, head: 7, a: a2 }); r.txt('2.5 div', X0 + W + 26, cy - 1.25 * D, { size: 13, sans: true, c: c.orange, a: a2 }); }
      V.eq(r, S, 2, 'A = 2.5 \\times 5.0\\ \\text{mV} = 12.5\\ \\text{mV}', 710, 350, { size: 18, c: WL.C.orange });
    }
  };

  /* intensity = power / area; I ∝ A² */
  const intensity = {
    say: ['A wave carries energy. Its intensity is the power passing through unit area at right angles to the direction of travel: watts per square metre.', 'Intensity is proportional to the square of the amplitude. Double the amplitude, and each particle moves twice as far in the same time, at twice the speed, with four times the kinetic energy: the intensity is four times as large.', ['So on a graph of intensity against amplitude you get a parabola, not a straight line: three times the amplitude means nine times the intensity.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Intensity', 'Power per unit area');
      V.eq(r, S, 0, 'I = \\frac{P}{A_{\\text{area}}}', 220, 160, { size: 26 });
      const a1 = S.at(1, 0.6);
      if (a1 > 0) { rope(r, t, { x0: 80, x1: 420, y: 250, A: 20, L: 170, T: 1.6, a: a1 }); rope(r, t, { x0: 80, x1: 420, y: 370, A: 40, L: 170, T: 1.6, a: a1 }); r.txt('amplitude A', 440, 250, { size: 14, sans: true, c: c.greyB, a: a1 }); r.txt('amplitude 2A', 440, 370, { size: 14, sans: true, c: c.greyB, a: a1 }); r.txt('I', 560, 250, { size: 16, sans: true, c: c.yellow, a: a1 }); r.txt('4I', 560, 370, { size: 16, sans: true, c: c.yellow, a: a1 }); }
      const G = V.graph(r, { x: 640, y: 430, w: 250, h: 230, xr: [0, 3.2], yr: [0, 10], xt: 1, yt: 2, xl: 'A', yl: 'I', grid: true }), a2 = S.at(2, 0.6); G.draw(a2);
      if (a2 > 0) { G.curve((x) => x * x, 0, 3.15, { c: c.yellow, w: 3, a: a2 }); [1, 2, 3].forEach((x) => G.dot(x, x * x, { r: 5, c: c.ink, a: a2 })); r.txt('I ∝ A²', G.X(1.4), G.Y(7), { size: 18, sans: true, c: c.yellow, a: a2 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A microphone connected to an oscilloscope picks up a sound. The time-base is set to point five zero milliseconds per division, and one complete cycle covers four point zero divisions. The speed of sound is three hundred and forty metres per second.', ['Calculate the frequency and the wavelength of the sound. Pause and try.', 6], 'The period is four point zero times point five zero milliseconds: two point zero milliseconds. The frequency is one over that: five hundred hertz.', ['The wavelength is v over f: three hundred and forty over five hundred, point six eight metres.', 1]],
    draw(r, S) {
      const c = C(), X0 = 90, Y0 = 140, D = 30, W = 10 * D, H = 8 * D, cy = Y0 + H / 2;
      V.head(r, S, 'Exam practice', 'From an oscilloscope trace to a wavelength');
      r.rr(X0 - 10, Y0 - 10, W + 20, H + 20, 10, { fill: '#0b1612', fa: 1, c: c.greyB, w: 1.5 }); for (let i = 0; i <= 10; i++) r.line(X0 + i * D, Y0, X0 + i * D, Y0 + H, { c: 'rgba(131,193,103,0.18)', w: 1 }); for (let j = 0; j <= 8; j++) r.line(X0, Y0 + j * D, X0 + W, Y0 + j * D, { c: 'rgba(131,193,103,0.18)', w: 1 });
      const pts = []; for (let i = 0; i <= 200; i++) { const x = (W * i) / 200; pts.push([X0 + x, cy - 2 * D * Math.sin((TAU * x) / (4 * D))]); } r.poly(pts, { c: c.green, w: 2.5 });
      r.txt('time-base 0.50 ms/div;  v = 340 m s⁻¹', 650, 180, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(560, 130, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 586, 131, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'T = 4.0 \\times 0.50\\ \\text{ms} = 2.0\\ \\text{ms},\\quad f = \\frac{1}{T} = 500\\ \\text{Hz}', 650, 260, { size: 18 });
      V.eq(r, S, 3, '\\lambda = \\frac{v}{f} = \\frac{340}{500} = 0.68\\ \\text{m}', 650, 340, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A progressive wave transfers energy without transferring matter. Wavelength and amplitude come from a displacement–distance graph; period from a displacement–time graph; frequency is one over the period.', 'The wave speed is v equals f lambda. Particles delta x apart differ in phase by two pi delta x over lambda.', ['Intensity is power per unit area, proportional to amplitude squared. Transverse waves oscillate across the direction of travel; longitudinal waves along it.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Progressive waves');
      V.eq(r, S, 1, 'f = \\frac{1}{T}', 300, 190, { size: 26 });
      V.eq(r, S, 2, 'v = f\\lambda', 480, 280, { size: 32, box: [240, 74] });
      V.eq(r, S, 2, '\\phi = \\frac{2\\pi\\,\\Delta x}{\\lambda}', 660, 190, { size: 26, dl: 1 });
      V.eq(r, S, 3, 'I = \\frac{P}{A} \\qquad I \\propto A^{2}', 480, 390, { size: 24, c: WL.C.yellow });
    }
  };

  WL.vizDef('al-waves', {
    hook: [hook], demo: false,
    plan: ['Wavelength, amplitude, period, frequency', 'Wave speed: v = fλ', 'Phase difference', 'Transverse and longitudinal waves', 'The oscilloscope; intensity'],
    chapters: [['Describing a wave', [terms, speed, phase]], ['Types of wave', [types]], ['Measuring and energy', [cro, intensity]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
