/* Twistor visual lecture — Cambridge 9702 19: capacitance, combinations, energy stored, discharge through a resistor. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;

  /* a parallel-plate capacitor drawn as two plates with +/− charges (n of each) */
  const plates = (r, x, y, h, n, o = {}) => { const c = C(), a = o.a == null ? 1 : o.a, gap = o.gap || 40; r.rect(x - gap / 2 - 6, y - h / 2, 6, h, { fill: c.greyB, fa: 1, stroke: false, a }); r.rect(x + gap / 2, y - h / 2, 6, h, { fill: c.greyB, fa: 1, stroke: false, a }); for (let i = 0; i < n; i++) { const yy = y - h / 2 + ((i + 0.5) * h) / Math.max(n, 1); r.txt('+', x - gap / 2 - 16, yy, { size: 13, sans: true, align: 'center', c: c.red, a }); r.txt('−', x + gap / 2 + 16, yy, { size: 15, sans: true, align: 'center', c: c.blueA, a }); } };

  const hook = {
    say: ['A camera flash charges up for a second or two, then empties in a thousandth of a second, giving a burst of light far brighter than its small battery could manage directly.', ['The energy waits in a capacitor: two conducting plates holding equal and opposite charges. This lecture is about how much charge a capacitor stores, the energy in it, and how it empties.', 1]],
    draw(r, S) {
      const c = C(), t = S.w % 4, q = t < 3 ? 1 - Math.exp(-t * 1.6) : Math.exp(-(t - 3) * 25), flash = t > 3 && t < 3.15;
      V.head(r, S, 'Capacitors · 9702 19', 'Charge slowly, discharge fast');
      plates(r, 300, 290, 160, Math.round(8 * q), { gap: 50 });
      r.rect(240, 410, 120 * q, 10, { fill: c.yellow, fa: 0.8, stroke: false }); r.rect(240, 410, 120, 10, { c: c.greyB, w: 1 }); r.txt('charge stored', 300, 440, { size: 13, sans: true, align: 'center', c: c.greyB });
      r.circle(660, 290, 50, { c: c.greyB, w: 2, fill: flash ? '#fff7d6' : '#222', fa: flash ? 1 : 0.6 }); if (flash) r.glow(660, 290, 160, c.yellow, 0.8); r.txt('flash tube', 660, 370, { size: 13, sans: true, align: 'center', c: c.greyB });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt(t < 3 ? 'charging: seconds' : 'discharging: a millisecond', 480, 160, { size: 16, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  /* capacitance: Q ∝ V, C = Q/V */
  const capacitance = {
    say: ['Connect a capacitor to a supply and charge flows until the p.d. across the plates equals the supply’s. One plate ends up with charge plus Q, the other minus Q; the charge stored is Q.', 'Double the p.d. and the charge doubles: Q is proportional to V. The constant of proportionality is the capacitance: C equals Q over V, the charge stored per unit potential difference, measured in farads.', ['An isolated metal sphere has a capacitance too. Its potential is Q over four pi epsilon nought r, so its capacitance is four pi epsilon nought r. Even the whole Earth comes out at under a millifarad: a farad is a very large unit.', 1]],
    draw(r, S) {
      const c = C(), Vs = S.b >= 1 ? 1 + 5 * ((Math.sin(S.since(1) * 0.6 - Math.PI / 2) + 1) / 2) : 3, Cc = 2, Q = Cc * Vs, G = V.graph(r, { x: 560, y: 430, w: 320, h: 240, xr: [0, 6.5], yr: [0, 13], xt: 1, yt: 2, xl: 'V / V', yl: 'Q / μC', grid: true }), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      V.head(r, S, 'Capacitance', 'C = Q / V');
      plates(r, 260, 280, 160, Math.round(Q * 0.8), { gap: 50 }); r.txt(`+${Q.toFixed(0)} μC`, 200, 380, { size: 14, sans: true, align: 'center', c: c.red }); r.txt(`−${Q.toFixed(0)} μC`, 320, 380, { size: 14, sans: true, align: 'center', c: c.blueA }); r.txt(`V = ${Vs.toFixed(1)} V`, 260, 180, { size: 15, sans: true, align: 'center', c: c.yellow });
      G.draw(a1); if (a1 > 0) { G.curve((v) => Cc * v, 0, 6.5, { c: c.green, w: 2.5, a: a1 }); G.dot(Vs, Q, { r: 6, c: c.yellow, a: a1 }); r.txt('gradient = C = 2.0 μF', G.X(3.2) + 10, G.Y(9) , { size: 13, sans: true, c: c.green, a: a1 }); }
      V.eq(r, S, 1, 'C = \\frac{Q}{V}', 720, 140, { size: 28, c: WL.C.yellow });
      if (a2 > 0) r.txt('isolated sphere: C = 4πε₀r  (Earth ≈ 0.7 mF)', 260, 440, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  /* combining capacitors: parallel add; series add reciprocals */
  const combos = {
    say: ['In parallel, each capacitor has the same p.d. V across it, and the total charge is the sum: Q equals C one V plus C two V. So the combined capacitance is C one plus C two: parallel capacitances simply add.', 'In series, each capacitor carries the same charge Q, because charge moved off one plate arrives on the next. The p.d.s add: V equals Q over C one plus Q over C two. So one over C equals one over C one plus one over C two.', ['Notice that it is the opposite way round from resistors: capacitors in parallel add like resistors in series.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), cap = (x1, y1, x2, y2, lab, a = 1) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, hz = y1 === y2; r.line(x1, y1, hz ? mx - 6 : x1, hz ? y1 : my - 6, { c: c.greyB, w: 2, a }); r.line(hz ? mx + 6 : x2, hz ? y2 : my + 6, x2, y2, { c: c.greyB, w: 2, a }); if (hz) { r.line(mx - 6, y1 - 16, mx - 6, y1 + 16, { c: c.ink, w: 3, a }); r.line(mx + 6, y1 - 16, mx + 6, y1 + 16, { c: c.ink, w: 3, a }); r.txt(lab, mx, y1 - 28, { size: 14, sans: true, align: 'center', c: c.ink, a }); } };
      V.head(r, S, 'Capacitors in combination', 'Parallel add; series add reciprocals');
      r.txt('parallel', 240, 130, { size: 16, sans: true, align: 'center', c: c.blueA }); r.line(100, 230, 140, 230, { c: c.greyB, w: 2 }); r.line(340, 230, 380, 230, { c: c.greyB, w: 2 }); r.line(140, 190, 140, 270, { c: c.greyB, w: 2 }); r.line(340, 190, 340, 270, { c: c.greyB, w: 2 }); cap(140, 190, 340, 190, 'C₁'); cap(140, 270, 340, 270, 'C₂'); r.txt('same V', 240, 305, { size: 13, sans: true, align: 'center', c: c.greyB });
      V.eq(r, S, 0, 'Q = C_{1}V + C_{2}V \\Rightarrow C = C_{1} + C_{2}', 240, 370, { size: 18, c: WL.C.yellow });
      if (a1 > 0) { r.txt('series', 720, 130, { size: 16, sans: true, align: 'center', c: c.blueA, a: a1 }); cap(560, 230, 720, 230, 'C₁', a1); cap(720, 230, 880, 230, 'C₂', a1); r.txt('same Q on each', 720, 280, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      V.eq(r, S, 1, 'V = \\frac{Q}{C_{1}} + \\frac{Q}{C_{2}} \\Rightarrow \\frac{1}{C} = \\frac{1}{C_{1}} + \\frac{1}{C_{2}}', 720, 370, { size: 18, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('the opposite of resistors', 480, 450, { size: 15, sans: true, align: 'center', c: c.orange, a: a2 });
    }
  };

  /* energy stored: the area under the V–Q graph, ½QV */
  const energy = {
    say: ['Charging a capacitor takes work, because each extra bit of charge has to be pushed onto a plate against the charge already there. At first the p.d. is zero and it is easy; it gets harder as the p.d. rises.', 'The work done adding a small charge delta Q at p.d. V is V delta Q: a thin strip under the graph of V against Q. Add up the strips, and the energy stored is the area of the triangle: one half Q V.', ['With Q equals C V, that is one half C V squared, or Q squared over two C. Note: the supply gave out Q V in total. The other half was dissipated in the resistance of the circuit while charging.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 140, y: 420, w: 440, h: 270, xr: [0, 10], yr: [0, 6], xt: 2, yt: 1, xl: 'Q', yl: 'V', grid: true, xtl: false, ytl: false }), q = S.b >= 1 ? 10 : 10 * ease(clamp(S.since(0) / 4)), a1 = S.at(1, 0.6);
      V.head(r, S, 'Energy stored', 'W = ½QV = ½CV²');
      G.draw(1); G.curve((x) => 0.5 * x, 0, 10, { upto: q, c: c.yellow, w: 3 });
      if (a1 > 0) { for (let k = 0; k < 10; k++) { const x0 = k, x1 = k + 1; r.rect(G.X(x0), G.Y(0.5 * x0), G.X(x1) - G.X(x0) - 1, G.Y(0) - G.Y(0.5 * x0), { fill: c.blue, fa: 0.25, c: c.blueA, w: 0.8, a: a1 * S.at(1, 0.3, k * 0.25) }); } r.txt('V ΔQ', G.X(7.5), G.Y(1.5), { size: 14, sans: true, align: 'center', c: c.blueA, a: a1 }); }
      V.eq(r, S, 1, 'W = \\tfrac{1}{2}QV', 760, 170, { size: 28, c: WL.C.yellow });
      V.eq(r, S, 2, '= \\tfrac{1}{2}CV^{2} = \\frac{Q^{2}}{2C}', 760, 245, { size: 24 });
      const a2 = S.at(2, 0.6, 2); if (a2 > 0) r.txt('supply gave QV: the other half was lost in R', 760, 320, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  /* discharge: Q = Q₀ e^(−t/RC); the time constant */
  const discharge = {
    say: ['Connect a charged capacitor across a resistor. The p.d. drives a current V over R, which carries charge off the plates, so the p.d. falls, so the current falls. The more charge left, the faster it leaves: exponential decay.', 'Charge, p.d. and current all follow x equals x nought e to the minus t over R C. The time constant, tau, equals R C: in one time constant, everything falls to one over e, about thirty-seven per cent.', ['The tangent at the start would reach zero after exactly one time constant. After five time constants, less than one per cent remains. A bigger capacitor or a bigger resistor means a slower discharge.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 140, y: 420, w: 500, h: 260, xr: [0, 5], yr: [0, 1.1], xt: 1, yt: 0.2, xl: 't / RC', yl: 'Q / Q₀', grid: true, yfmt: (v) => v.toFixed(1) }), t = S.b >= 1 ? 5 : 5 * clamp(S.since(0) / 6), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      V.head(r, S, 'Discharging a capacitor', 'Q = Q₀ e^(−t/RC)');
      G.draw(1); G.curve((x) => Math.exp(-x), 0, 5, { upto: t, c: c.yellow, w: 3 }); G.dot(Math.min(t, 5), Math.exp(-Math.min(t, 5)), { r: 5, c: c.yellow });
      if (a1 > 0) { G.dot(1, Math.exp(-1), { r: 6, c: c.green, a: a1 }); r.line(G.X(1), G.Y(0), G.X(1), G.Y(Math.exp(-1)), { c: c.green, w: 1, dash: [4, 4], a: a1 }); r.line(G.X(0), G.Y(Math.exp(-1)), G.X(1), G.Y(Math.exp(-1)), { c: c.green, w: 1, dash: [4, 4], a: a1 }); r.txt('0.37 at t = RC', G.X(1) + 10, G.Y(Math.exp(-1)) - 12, { size: 13, sans: true, c: c.green, a: a1 }); }
      if (a2 > 0) { r.line(G.X(0), G.Y(1), G.X(1), G.Y(0), { c: c.red, w: 2, dash: [6, 4], a: a2 }); r.txt('initial tangent hits zero at τ', G.X(1.2), G.Y(0.7), { size: 13, sans: true, c: c.red, a: a2 }); }
      V.eq(r, S, 1, 'x = x_{0}e^{-t/RC}', 790, 160, { size: 24, c: WL.C.yellow });
      V.eq(r, S, 1, '\\tau = RC', 790, 230, { size: 26, dl: 1.5 });
      const X = 790, Y = 340; V.comp(r, 'resistor', X - 60, Y - 60, X + 60, Y - 60, { label: 'R', ly: -22 }); r.line(X - 60, Y - 60, X - 60, Y + 30, { c: c.greyB, w: 2 }); r.line(X + 60, Y - 60, X + 60, Y + 30, { c: c.greyB, w: 2 }); r.line(X - 60, Y + 30, X - 6, Y + 30, { c: c.greyB, w: 2 }); r.line(X + 6, Y + 30, X + 60, Y + 30, { c: c.greyB, w: 2 }); r.line(X - 6, Y + 14, X - 6, Y + 46, { c: c.ink, w: 3 }); r.line(X + 6, Y + 14, X + 6, Y + 46, { c: c.ink, w: 3 }); r.txt('C', X, Y + 64, { size: 14, sans: true, align: 'center', c: c.ink });
    }
  };

  const exam = {
    say: ['An exam-style question. A four hundred and seventy microfarad capacitor is charged to twelve volts, then discharged through a ten kilohm resistor.', ['Calculate the initial charge and energy stored, the time constant, and the time for the p.d. to fall to three volts. Pause and try.', 7], 'Q equals C V: four seventy microfarads times twelve, five point six four millicoulombs. Energy: one half C V squared: point zero three four joules. Time constant: R C, ten thousand times four seventy times ten to the minus six, four point seven seconds.', ['Three volts is a quarter of twelve. So e to the minus t over R C equals a quarter: t equals R C times the natural log of four: four point seven times one point three nine, six point five seconds.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Discharging through 10 kΩ');
      r.txt('C = 470 μF,  V₀ = 12 V,  R = 10 kΩ', 480, 160, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 7)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'Q_{0} = CV = 5.64\\ \\text{mC}, \\quad W = \\tfrac{1}{2}CV^{2} = 0.034\\ \\text{J}, \\quad \\tau = RC = 4.7\\ \\text{s}', 480, 265, { size: 18 });
      V.eq(r, S, 3, '\\tfrac{3}{12} = e^{-t/RC} \\Rightarrow t = RC\\ln 4 = 4.7 \\times 1.39 = 6.5\\ \\text{s}', 480, 350, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Capacitance is charge stored per unit p.d.: C equals Q over V. In parallel capacitances add; in series their reciprocals add.', 'The energy stored is the area under the V–Q graph: one half Q V, one half C V squared.', ['Discharging through a resistor, Q, V and I all decay exponentially, with time constant R C.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Capacitors');
      V.eq(r, S, 1, 'C = \\frac{Q}{V} \\qquad C_{\\parallel} = C_{1} + C_{2} \\qquad \\frac{1}{C_{s}} = \\frac{1}{C_{1}} + \\frac{1}{C_{2}}', 480, 185, { size: 22 });
      V.eq(r, S, 2, 'W = \\tfrac{1}{2}QV = \\tfrac{1}{2}CV^{2}', 480, 285, { size: 26 });
      V.eq(r, S, 3, 'x = x_{0}e^{-t/RC}, \\quad \\tau = RC', 480, 380, { size: 26, box: [400, 80], c: WL.C.yellow });
      void c;
    }
  };

  WL.vizDef('al-capacitors', {
    hook: [hook], demo: false,
    plan: ['Capacitance: C = Q/V', 'Capacitors in series and parallel', 'Energy stored', 'Discharge and the time constant'],
    chapters: [['Capacitance', [capacitance, combos]], ['Energy', [energy]], ['Discharge', [discharge]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
