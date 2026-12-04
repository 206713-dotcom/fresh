/* Twistor visual lecture — Cambridge 9702 21: alternating current, r.m.s. values, mean power, rectification and smoothing. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2;

  /* full-wave rectified and smoothed output: the capacitor follows |sin| up to each peak, then decays as e^(−t/RC) until the input catches up */
  const smooth = (tau) => { const out = [], N = 1200, T = 1, dt = (3 * T) / N; let v = 0; for (let i = 0; i <= N; i++) { const t = i * dt, vin = Math.abs(Math.sin((TAU * t) / T)); v = vin >= v ? vin : v * Math.exp(-dt / tau); out.push([t, v]); } return out; };

  const hook = {
    say: ['The mains supply in a wall socket is not steady: it reverses direction a hundred times a second. Its voltage swings between plus and minus three hundred and twenty-five volts, fifty times a second.', ['Yet we call it two hundred and thirty volts. Why that number? Because two hundred and thirty volts of steady d.c. would heat a kettle at exactly the same average rate. This lecture is about how to describe alternating currents, and how to turn them into direct current.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 120, y: 450, w: 620, h: 310, xr: [0, 0.06], yr: [-360, 360], xt: 0.01, yt: 100, xl: 't / s', yl: 'V / V', grid: true, xfmt: (v) => v.toFixed(2) }), t = (S.w * 0.02) % 0.06, a1 = S.at(1, 0.6);
      V.head(r, S, 'Alternating current · 9702 21', 'Why “230 V” peaks at 325 V');
      G.draw(1); G.curve((u) => 325 * Math.sin(TAU * 50 * u), 0, 0.06, { upto: t, c: c.yellow, w: 2.5, n: 600 });
      r.txt('peak 325 V', G.X(0.005) + 8, G.Y(325) - 12, { size: 13, sans: true, c: c.yellow });
      if (a1 > 0) { r.line(G.X(0), G.Y(230), G.X(0.06), G.Y(230), { c: c.green, w: 2, dash: [6, 5], a: a1 }); r.txt('230 V r.m.s.', G.X(0.06) + 10, G.Y(230), { size: 14, sans: true, c: c.green, a: a1 }); }
    }
  };

  /* describing a.c.: period, frequency, peak; V = V₀ sin ωt */
  const terms = {
    say: ['A sinusoidal alternating voltage is described by V equals V nought sin omega t. V nought is the peak value; the period T is the time for one complete cycle; the frequency f is one over T, and omega is two pi f.', ['The same description works for current: I equals I nought sin omega t. In a resistor, current and voltage rise and fall together, in phase.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 120, y: 440, w: 560, h: 270, xr: [0, 2.2], yr: [-1.3, 1.3], xl: 't', yl: 'V', grid: false }), a1 = S.at(1, 0.6);
      V.head(r, S, 'Describing a.c.', 'V = V₀ sin ωt');
      G.draw(1); G.curve((u) => Math.sin(TAU * u), 0, 2.2, { c: c.yellow, w: 3, n: 400 });
      r.arrow(G.X(0.25), G.Y(0), G.X(0.25), G.Y(1), { c: c.green, w: 1.5, head: 7 }); r.txt('V₀', G.X(0.25) + 8, G.Y(0.5), { size: 15, c: c.green });
      r.arrow(G.X(0.25), G.Y(1.18), G.X(1.25), G.Y(1.18), { c: c.blueA, w: 1.5, head: 7, both: true }); r.txt('T', G.X(0.75), G.Y(1.18) - 12, { size: 15, c: c.blueA });
      V.eq(r, S, 0, 'f = \\frac{1}{T}, \\quad \\omega = 2\\pi f', 790, 170, { size: 22 });
      if (a1 > 0) { G.curve((u) => 0.6 * Math.sin(TAU * u), 0, 2.2, { c: c.orange, w: 2, n: 400, a: a1 }); r.txt('I = I₀ sin ωt (in phase, for a resistor)', 800, 300, { size: 14, sans: true, align: 'center', c: c.orange, a: a1 }); }
    }
  };

  /* mean power and r.m.s.: sin² averages to ½ */
  const rms = {
    say: ['The power in a resistor is I squared R. With I equal to I nought sin omega t, the power is I nought squared R sin squared omega t: it pulses between zero and a peak of I nought squared R, twice every cycle.', 'The sin squared curve is perfectly symmetric about one half: the bits above fill the gaps below. So the mean power is exactly half the peak power: one half I nought squared R.', ['The root-mean-square current is the steady d.c. current that gives the same mean power: I r m s squared R equals one half I nought squared R, so I r m s equals I nought over root two. Likewise V r m s equals V nought over root two: three twenty-five over root two is two hundred and thirty.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 120, y: 430, w: 560, h: 230, xr: [0, 2], yr: [0, 1.15], yt: 0.5, xl: 't', yl: 'P / P_max', grid: true, yfmt: (v) => v.toFixed(1) }), a1 = S.at(1, 0.6), q = S.b >= 1 ? 2 : 2 * ease(clamp(S.since(0) / 3));
      V.head(r, S, 'Mean power and r.m.s. values', 'Mean P = ½ P_max');
      G.draw(1); G.fill((u) => Math.sin(TAU * u * 0.5 * 2) ** 2, 0, 2, { upto: q, c: c.orange, fa: 0.25 }); G.curve((u) => Math.sin(TAU * u * 0.5 * 2) ** 2, 0, 2, { upto: q, c: c.orange, w: 3, n: 400 });
      if (a1 > 0) { r.line(G.X(0), G.Y(0.5), G.X(2), G.Y(0.5), { c: c.green, w: 2.5, a: a1 }); r.txt('mean = ½ P_max', G.X(2) + 10, G.Y(0.5), { size: 14, sans: true, c: c.green, a: a1 }); }
      V.eq(r, S, 0, 'P = I_{0}^{2}R\\sin^{2}\\omega t', 280, 150, { size: 22 });
      V.eq(r, S, 2, 'I_{\\text{rms}} = \\frac{I_{0}}{\\sqrt{2}} \\qquad V_{\\text{rms}} = \\frac{V_{0}}{\\sqrt{2}}', 700, 150, { size: 22, c: WL.C.yellow });
    }
  };

  /* rectification: half-wave and full-wave (bridge) */
  const rectify = {
    say: ['Many devices need direct current. A single diode in series with the load passes current only one way: the negative half-cycles are blocked. That is half-wave rectification: the output is a series of positive bumps with gaps between.', 'Four diodes in a bridge do better. In each half-cycle, two of the diodes conduct, and they always steer the current through the load in the same direction. Both halves of the cycle are used: full-wave rectification.', ['Either way, the output is direct, always one direction, but far from steady: it rises and falls to zero a hundred times a second.', 1]],
    draw(r, S) {
      const c = C(), full = S.b >= 1, G1 = V.graph(r, { x: 100, y: 250, w: 360, h: 110, xr: [0, 2], yr: [-1.2, 1.2], xl: 't', yl: 'in', grid: false }), G2 = V.graph(r, { x: 100, y: 420, w: 360, h: 110, xr: [0, 2], yr: [-1.2, 1.2], xl: 't', yl: 'out', grid: false }), t = (S.w * 0.5) % 2, pos = Math.sin(TAU * t) >= 0;
      V.head(r, S, 'Rectification', full ? 'Full-wave: a diode bridge' : 'Half-wave: one diode');
      G1.draw(1); G1.curve((u) => Math.sin(TAU * u), 0, 2, { c: c.yellow, w: 2.5, n: 300 }); G1.dot(t, Math.sin(TAU * t), { r: 5, c: c.yellow });
      G2.draw(1); G2.curve((u) => (full ? Math.abs(Math.sin(TAU * u)) : Math.max(0, Math.sin(TAU * u))), 0, 2, { c: c.green, w: 2.5, n: 300 });
      const X = 700, Y = 290;
      if (!full) { V.comp(r, 'supply', 540, 200, 540, 380, {}); r.line(540, 200, 620, 200, { c: c.greyB, w: 2 }); V.comp(r, 'diode', 620, 200, 760, 200, {}); r.line(760, 200, 840, 200, { c: c.greyB, w: 2 }); V.comp(r, 'resistor', 840, 200, 840, 380, { label: 'load', lx: 30 }); r.line(840, 380, 540, 380, { c: c.greyB, w: 2 }); r.txt(pos ? 'conducting' : 'blocked', 690, 170, { size: 14, sans: true, align: 'center', c: pos ? c.green : c.red }); }
      else {
        const T = [X, Y - 90], B = [X, Y + 90], L = [X - 90, Y], R = [X + 90, Y], d1 = pos ? c.green : c.greyD, d2 = pos ? c.greyD : c.green;
        V.comp(r, 'diode', L[0], L[1], T[0], T[1], { c: d1 }); V.comp(r, 'diode', B[0], B[1], R[0], R[1], { c: d1 }); V.comp(r, 'diode', R[0], R[1], T[0], T[1], { c: d2 }); V.comp(r, 'diode', B[0], B[1], L[0], L[1], { c: d2 });
        r.line(L[0], L[1], L[0] - 60, L[1], { c: c.greyB, w: 2 }); r.line(R[0], R[1], R[0] + 60, R[1], { c: c.greyB, w: 2 }); r.txt('a.c. in', X, Y + 0, { size: 12, sans: true, align: 'center', c: c.greyB });
        r.line(T[0], T[1], T[0], T[1] - 40, { c: c.greyB, w: 2 }); r.line(B[0], B[1], B[0], B[1] + 40, { c: c.greyB, w: 2 }); r.txt('+ to load', T[0] + 10, T[1] - 46, { size: 12, sans: true, c: c.green }); r.txt('− from load', B[0] + 10, B[1] + 50, { size: 12, sans: true, c: c.greyB });
        r.txt(pos ? 'positive half: green pair conducts' : 'negative half: the other pair', X, 124, { size: 13, sans: true, align: 'center', c: c.green });
      }
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('one direction, but not steady', 280, 455, { size: 14, sans: true, align: 'center', c: c.orange, a: a2 });
    }
  };

  /* smoothing: a capacitor across the load; ripple shrinks as RC grows */
  const smoothing = {
    say: ['To smooth the output, connect a capacitor across the load. As the rectified voltage rises to each peak, the capacitor charges. As it falls, the diodes stop conducting and the capacitor discharges slowly through the load, holding the voltage up until the next peak.', 'The output now ripples gently instead of falling to zero. The ripple depends on the time constant R C compared with the time between peaks: a larger capacitance, or a larger load resistance, means a slower discharge and a smaller ripple.', ['A smoothing capacitor with R C much longer than the time between peaks gives an almost steady d.c. output.', 1]],
    draw(r, S) {
      const c = C(), tau = S.b >= 1 ? lerp(0.25, 4, (Math.sin(S.since(1) * 0.5 - Math.PI / 2) + 1) / 2) : 0.25, G = V.graph(r, { x: 120, y: 420, w: 560, h: 250, xr: [0, 3], yr: [0, 1.15], xl: 't / T', yl: 'V_out', grid: true, ytl: false }), data = smooth(tau);
      V.head(r, S, 'Smoothing', 'A capacitor fills the gaps');
      G.draw(1); G.curve((u) => Math.abs(Math.sin(TAU * u)), 0, 3, { c: c.greyB, w: 1.5, n: 400, a: 0.6 }); r.poly(data.map(([t, v]) => [G.X(t), G.Y(v)]), { c: c.yellow, w: 3 });
      V.readout(r, 720, 150, [['RC / T', tau.toFixed(2), ''], ['ripple', `${((1 - Math.min(...data.slice(800).map((p) => p[1]))) * 100).toFixed(0)}%`, '', c.yellow]], { w: 200 });
      r.txt('grey: rectified input', 820, 270, { size: 13, sans: true, align: 'center', c: c.greyB }); r.txt('yellow: smoothed output', 820, 296, { size: 13, sans: true, align: 'center', c: c.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('RC ≫ time between peaks → nearly steady d.c.', 770, 360, { size: 14, sans: true, align: 'center', c: c.green, a: a2 });
    }
  };

  const exam = {
    say: ['An exam-style question. A sinusoidal alternating supply of peak voltage twelve volts is connected across a six point zero ohm resistor.', ['Calculate the r.m.s. voltage, the r.m.s. current, and the mean power. Pause and try.', 6], 'V r m s is twelve over root two: eight point five volts. I r m s is that over six ohms: one point four amperes.', ['The mean power is V r m s times I r m s, or V r m s squared over R: seventy-two over six, twelve watts. Check: half the peak power, a hundred and forty-four over six over two, is twelve watts.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Peak, r.m.s. and mean power');
      r.txt('V₀ = 12 V,  R = 6.0 Ω', 480, 160, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'V_{\\text{rms}} = \\frac{12}{\\sqrt{2}} = 8.5\\ \\text{V}, \\quad I_{\\text{rms}} = \\frac{8.5}{6.0} = 1.4\\ \\text{A}', 480, 275, { size: 20 });
      V.eq(r, S, 3, '\\langle P \\rangle = \\frac{V_{\\text{rms}}^{2}}{R} = \\frac{72}{6.0} = 12\\ \\text{W}', 480, 365, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Sinusoidal a.c.: V equals V nought sin omega t, with period T, frequency f, and peak value V nought.', 'In a resistor the mean power is half the peak power, so the r.m.s. values are the peak values over root two.', ['A diode rectifies half-wave; a bridge of four, full-wave. A capacitor across the load smooths the output, better when R C is large.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Alternating current');
      V.eq(r, S, 1, 'V = V_{0}\\sin\\omega t', 480, 180, { size: 26 });
      V.eq(r, S, 2, '\\langle P \\rangle = \\tfrac{1}{2}P_{\\max} \\qquad I_{\\text{rms}} = \\frac{I_{0}}{\\sqrt{2}} \\qquad V_{\\text{rms}} = \\frac{V_{0}}{\\sqrt{2}}', 480, 280, { size: 24, c: WL.C.yellow });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('half-wave: one diode · full-wave: bridge · smoothing: C across the load, large RC', 480, 380, { size: 16, sans: true, align: 'center', c: c.ink, a: a3 });
    }
  };

  WL.vizDef('al-ac', {
    hook: [hook], demo: false,
    plan: ['Describing a.c.', 'Mean power and r.m.s. values', 'Rectification', 'Smoothing'],
    chapters: [['Describing a.c.', [terms, rms]], ['Rectification and smoothing', [rectify, smoothing]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
