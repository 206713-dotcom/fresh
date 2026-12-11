/* Twistor visual lecture — Cambridge 9702 10.1–10.2: e.m.f. and internal resistance, Kirchhoff's laws, series and parallel resistors. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;

  /* dots flowing along a polyline at speed v px/s, spacing gap px */
  const flow = (r, pts, t, o = {}) => { const c = C(), seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } const gap = o.gap || 34; for (let s0 = ((o.v || 40) * t) % gap; s0 < L; s0 += gap) { let s = s0, i = 0; while (i < seg.length && s > seg[i]) { s -= seg[i]; i++; } if (i >= seg.length) break; const f = s / seg[i], x = lerp(pts[i][0], pts[i + 1][0], f), y = lerp(pts[i][1], pts[i + 1][1], f); r.dot(x, y, { r: o.r || 3.5, c: o.c || c.yellow, a: o.a }); } };

  const hook = {
    say: ['Turn the key in a car with its headlights on. While the starter motor turns, the headlights dim noticeably, even though nothing has changed in the headlight circuit.', ['The starter draws a huge current from the battery, and the battery itself has resistance inside it. Part of its energy is spent pushing charge through itself. This lecture is about the e.m.f. and internal resistance of a source, and the two laws that let us solve any circuit.', 1]],
    draw(r, S) {
      const c = C(), on = Math.floor(S.w / 3) % 2 === 1, E = 12.6, rI = 0.02, Ihead = 10, Ist = on ? 150 : 0, I = Ihead + Ist, Vt = E - I * rI;
      V.head(r, S, 'D.C. circuits · 9702 10.1–10.2', 'Why do the headlights dim?');
      r.rr(120, 190, 200, 150, 10, { c: c.greyB, w: 2, dash: [6, 5] }); r.txt('battery', 220, 178, { size: 13, sans: true, align: 'center', c: c.greyB });
      V.comp(r, 'cell', 140, 265, 220, 265, { label: 'E = 12.6 V', ly: -26 }); V.comp(r, 'resistor', 220, 265, 300, 265, { label: 'r', ly: -24 });
      r.line(300, 265, 340, 265, { c: c.greyB, w: 2 }); r.line(140, 265, 120, 265, { c: c.greyB, w: 2 }); r.line(340, 265, 340, 160, { c: c.greyB, w: 2 }); r.line(340, 160, 700, 160, { c: c.greyB, w: 2 }); r.line(80, 265, 80, 400, { c: c.greyB, w: 2 }); r.line(80, 400, 700, 400, { c: c.greyB, w: 2 }); r.line(80, 265, 120, 265, { c: c.greyB, w: 2 });
      V.comp(r, 'lamp', 480, 160, 480, 400, { lit: clamp((Vt - 9) / 3.6), label: 'headlights', ly: -54, size: 13 }); V.comp(r, 'motor', 700, 160, 700, 400, { label: 'starter', ly: -44, size: 13 });
      if (on) r.glow(700, 280, 50, c.orange, 0.3);
      V.readout(r, 740, 300, [['starter', on ? 'ON' : 'off', '', on ? c.orange : c.greyB], ['current', `${I}`, 'A'], ['terminal p.d.', Vt.toFixed(1), 'V', c.yellow]], { w: 200 });
    }
  };

  /* e.m.f. versus p.d., per coulomb: E = Ir + V */
  const emf = {
    say: ['Electromotive force, e.m.f., is the energy a source transfers to each unit of charge driving it round a complete circuit, from chemical or other forms into electrical energy. Like p.d., it is measured in volts, joules per coulomb.', 'The difference is the direction of the transfer. E.m.f.: other forms into electrical. Potential difference: electrical into other forms, in a component.', ['A real cell has internal resistance r. Each coulomb gets E joules from the chemistry, but spends I r joules pushing through the cell itself. Only the rest, the terminal p.d. V, reaches the external circuit: E equals V plus I r.', 1]],
    draw(r, S) {
      const c = C(), E = 6, rI = 2, R = 4, I = E / (R + rI), Vt = I * R, a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), X = 200, base = 420, k = 40;
      V.head(r, S, 'E.m.f. and terminal p.d.', 'Energy per coulomb, in and out');
      r.rect(X, base - E * k, 90, E * k, { fill: c.green, fa: 0.45, c: c.green, w: 1.5 }); r.txt('E = 6.0 J/C', X + 45, base - E * k - 14, { size: 14, sans: true, align: 'center', c: c.green }); r.txt('from the cell’s chemistry', X + 45, base + 20, { size: 13, sans: true, align: 'center', c: c.greyB });
      if (a2 > 0) { r.rect(X + 180, base - E * k, 90, I * rI * k, { fill: c.red, fa: 0.45, c: c.red, w: 1.5, a: a2 }); r.txt('Ir = 2.0 J/C', X + 225 + 100, base - E * k + (I * rI * k) / 2, { size: 14, sans: true, c: c.red, a: a2 }); r.txt('lost inside the cell', X + 225 + 100, base - E * k + (I * rI * k) / 2 + 18, { size: 12, sans: true, c: c.red, a: a2 }); }
      if (a1 > 0) { r.rect(X + 180, base - Vt * k, 90, Vt * k, { fill: c.yellow, fa: 0.45, c: c.yellow, w: 1.5, a: a1 }); r.txt('V = 4.0 J/C', X + 225 + 100, base - (Vt * k) / 2, { size: 14, sans: true, c: c.yellow, a: a1 }); r.txt('to the external circuit', X + 225 + 100, base - (Vt * k) / 2 + 18, { size: 12, sans: true, c: c.yellow, a: a1 }); }
      r.line(X - 20, base, X + 300, base, { c: c.greyB, w: 1.5 });
      V.eq(r, S, 2, 'E = V + Ir', 760, 230, { size: 30, c: WL.C.yellow });
      const a3 = S.at(2, 0.6, 2); if (a3 > 0) r.txt('E = 6.0 V,  r = 2.0 Ω,  R = 4.0 Ω  →  I = 1.0 A', 760, 300, { size: 14, sans: true, align: 'center', c: c.greyB, a: a3 });
    }
  };

  /* terminal p.d. falls linearly with current: intercept E, gradient −r */
  const internal = {
    say: ['Connect a variable resistor to the cell, with an ammeter and a voltmeter across the terminals. As the external resistance is turned down, the current rises, and the terminal p.d. falls.', 'Plot terminal p.d. against current: a straight line. Rearranging, V equals E minus r I: the intercept on the voltage axis is the e.m.f., and the gradient is minus the internal resistance.', ['That is exactly how to measure E and r in the lab. When the current is zero, the terminal p.d. equals the e.m.f.: a high-resistance voltmeter across an open cell reads very nearly E.', 1]],
    draw(r, S) {
      const c = C(), E = 6, rI = 2, Rx = S.b >= 1 ? lerp(20, 1, (Math.sin(S.since(1) * 0.5 - Math.PI / 2) + 1) / 2) : 20, I = E / (Rx + rI), Vt = E - I * rI;
      V.head(r, S, 'Measuring internal resistance', 'V = E − rI');
      r.rr(90, 160, 150, 80, 10, { c: c.greyB, w: 1.5, dash: [6, 5] }); V.comp(r, 'cell', 100, 200, 160, 200, { label: 'E', ly: -24 }); V.comp(r, 'resistor', 160, 200, 230, 200, { label: 'r', ly: -24 });
      r.line(230, 200, 400, 200, { c: c.greyB, w: 2 }); r.line(100, 200, 70, 200, { c: c.greyB, w: 2 }); r.line(70, 200, 70, 380, { c: c.greyB, w: 2 }); V.comp(r, 'ammeter', 70, 380, 230, 380, {}); V.comp(r, 'variable', 230, 380, 400, 380, { label: `R = ${Rx.toFixed(1)} Ω`, ly: 30 }); r.line(400, 380, 400, 200, { c: c.greyB, w: 2 });
      r.dot(70, 280, { r: 4, c: c.greyB }); r.dot(400, 280, { r: 4, c: c.greyB }); r.line(70, 280, 40, 280, { c: c.greyB, w: 1.5 }); r.line(40, 280, 40, 440, { c: c.greyB, w: 1.5 }); r.line(400, 280, 440, 280, { c: c.greyB, w: 1.5 }); r.line(440, 280, 440, 440, { c: c.greyB, w: 1.5 }); V.comp(r, 'voltmeter', 40, 440, 440, 440, {});
      const G = V.graph(r, { x: 560, y: 420, w: 330, h: 230, xr: [0, 3], yr: [0, 7], xt: 1, yt: 1, xl: 'I / A', yl: 'V / V', grid: true }), a1 = S.at(1, 0.6); G.draw(1);
      if (a1 > 0) { G.curve((i) => E - rI * i, 0, 3, { c: c.yellow, w: 2.5, a: a1 * 0.5 }); G.dot(I, Vt, { r: 6, c: c.green, a: a1 }); }
      V.readout(r, 700, 116, [['I', I.toFixed(2), 'A'], ['V', Vt.toFixed(2), 'V', c.yellow]], { w: 180 });
      const a2 = S.at(2, 0.6, 0); if (a2 > 0) { r.txt('intercept = E = 6.0 V', G.X(0) + 12, G.Y(6) - 14, { size: 13, sans: true, c: c.green, a: a2 }); r.txt('gradient = −r = −2.0 Ω', G.X(1.6), G.Y(3.4), { size: 13, sans: true, c: c.green, a: a2 }); }
    }
  };

  /* Kirchhoff's first law: charge is conserved at a junction */
  const k1 = {
    say: ['Kirchhoff’s first law: at any junction, the total current flowing in equals the total current flowing out. It is conservation of charge: charge cannot pile up at a point, or vanish there.', ['Five amperes arrive; three leave along one branch and two along the other. Watch the charges: none is created or lost where the wire splits.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, J = [480, 280];
      V.head(r, S, 'Kirchhoff’s first law', 'Current in = current out');
      r.line(120, 280, J[0], J[1], { c: c.greyB, w: 3 }); r.line(J[0], J[1], 840, 170, { c: c.greyB, w: 3 }); r.line(J[0], J[1], 840, 390, { c: c.greyB, w: 3 }); r.dot(...J, { r: 7, c: c.ink });
      flow(r, [[120, 280], J], t, { v: 50, gap: 20 }); flow(r, [J, [840, 170]], t, { v: 50, gap: 20 * (5 / 3) }); flow(r, [J, [840, 390]], t, { v: 50, gap: 20 * (5 / 2) });
      r.txt('5.0 A', 260, 260, { size: 17, sans: true, align: 'center', c: c.yellow }); r.txt('3.0 A', 700, 185, { size: 17, sans: true, align: 'center', c: c.yellow }); r.txt('2.0 A', 700, 395, { size: 17, sans: true, align: 'center', c: c.yellow });
      V.eq(r, S, 0, '\\sum I_{\\text{in}} = \\sum I_{\\text{out}}', 480, 150, { size: 26 });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('5.0 = 3.0 + 2.0  (conservation of charge)', 480, 450, { size: 16, sans: true, align: 'center', c: c.green, a: a1 });
    }
  };

  /* Kirchhoff's second law: around a loop, e.m.f.s = p.d.s; a potential profile */
  const k2 = {
    say: ['Kirchhoff’s second law: around any closed loop, the sum of the e.m.f.s equals the sum of the potential differences. It is conservation of energy: each coulomb that goes round must end with the energy it started with.', 'Follow the potential around this loop. The nine volt cell lifts each coulomb up nine volts; the two ohm resistor drops it six, the one ohm resistor three. Back where it started.', ['Write it as an equation: nine equals two I plus one I, so I is three amperes. With several loops, write one equation per loop and one per junction, and solve them together.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, I = 3, pts = [[120, 340], [120, 160], [420, 160], [420, 340], [120, 340]];
      V.head(r, S, 'Kirchhoff’s second law', 'Around a loop: Σ e.m.f. = Σ p.d.');
      V.comp(r, 'cell', 120, 300, 120, 200, { label: '9.0 V', lx: -48, flip: true }); V.comp(r, 'resistor', 160, 160, 380, 160, { label: '2.0 Ω', ly: -22 }); V.comp(r, 'resistor', 420, 200, 420, 300, { label: '1.0 Ω', lx: 30 });
      r.line(120, 200, 120, 160, { c: c.greyB, w: 2 }); r.line(120, 160, 160, 160, { c: c.greyB, w: 2 }); r.line(380, 160, 420, 160, { c: c.greyB, w: 2 }); r.line(420, 160, 420, 200, { c: c.greyB, w: 2 }); r.line(420, 300, 420, 340, { c: c.greyB, w: 2 }); r.line(420, 340, 120, 340, { c: c.greyB, w: 2 }); r.line(120, 340, 120, 300, { c: c.greyB, w: 2 });
      flow(r, pts, t, { v: 60, gap: 40 });
      const a1 = S.at(1, 0.6), G = V.graph(r, { x: 520, y: 420, w: 340, h: 240, xr: [0, 1], yr: [0, 10], yt: 3, xl: 'position', yl: 'V / V', grid: true, xtl: false }); G.draw(a1);
      if (a1 > 0) { const prof = (u) => (u < 0.2 ? 9 * (u / 0.2) : u < 0.55 ? 9 : u < 0.75 ? 9 - 6 * ((u - 0.55) / 0.2) : u < 0.8 ? 3 : u < 0.95 ? 3 - 3 * ((u - 0.8) / 0.15) : 0); G.curve(prof, 0, 1, { c: c.yellow, w: 3, a: a1, n: 400 }); r.txt('cell: +9 V', G.X(0.22) + 6, G.Y(9) + 18, { size: 12, sans: true, c: c.green, a: a1 }); r.txt('2 Ω: −6', G.X(0.65) + 30, G.Y(6) - 6, { size: 12, sans: true, c: c.red, a: a1 }); r.txt('1 Ω: −3', G.X(0.875) + 12, G.Y(1.8), { size: 12, sans: true, c: c.red, a: a1 }); }
      V.eq(r, S, 2, '9.0 = 2.0I + 1.0I \\Rightarrow I = 3.0\\ \\text{A}', 270, 420, { size: 20, c: WL.C.yellow });
      void I;
    }
  };

  /* deriving the series and parallel formulae from Kirchhoff's laws */
  const combine = {
    say: ['Kirchhoff’s laws give us the rules for combining resistors. In series, the same current I flows through each resistor, and by the second law the p.d.s add: V equals I R one plus I R two. So the total resistance is R one plus R two.', 'In parallel, each resistor has the same p.d. V across it, and by the first law the currents add: I equals V over R one plus V over R two. So one over R equals one over R one plus one over R two.', ['A check worth remembering: the total resistance of resistors in parallel is always less than the smallest one.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6);
      V.head(r, S, 'Series and parallel', 'Derived from Kirchhoff’s laws');
      r.txt('series', 240, 118, { size: 16, sans: true, align: 'center', c: c.blueA }); V.comp(r, 'resistor', 90, 200, 230, 200, { label: 'R₁', ly: -22 }); V.comp(r, 'resistor', 230, 200, 390, 200, { label: 'R₂', ly: -22 }); r.txt('same I through each', 240, 250, { size: 13, sans: true, align: 'center', c: c.greyB });
      V.eq(r, S, 0, 'V = IR_{1} + IR_{2}', 240, 310, { size: 20 }); V.eq(r, S, 0, 'R = R_{1} + R_{2}', 240, 370, { size: 24, c: WL.C.yellow, dl: 2 });
      if (a1 > 0) { r.txt('parallel', 720, 118, { size: 16, sans: true, align: 'center', c: c.blueA, a: a1 }); r.line(560, 200, 600, 200, { c: c.greyB, w: 2, a: a1 }); r.line(840, 200, 880, 200, { c: c.greyB, w: 2, a: a1 }); r.line(600, 170, 600, 230, { c: c.greyB, w: 2, a: a1 }); r.line(840, 170, 840, 230, { c: c.greyB, w: 2, a: a1 }); V.comp(r, 'resistor', 600, 170, 840, 170, { label: 'R₁', ly: -22, a: a1 }); V.comp(r, 'resistor', 600, 230, 840, 230, { label: 'R₂', ly: 26, a: a1 }); r.txt('same V across each', 720, 280, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      V.eq(r, S, 1, 'I = \\frac{V}{R_{1}} + \\frac{V}{R_{2}}', 720, 330, { size: 20 }); V.eq(r, S, 1, '\\frac{1}{R} = \\frac{1}{R_{1}} + \\frac{1}{R_{2}}', 720, 400, { size: 24, c: WL.C.yellow, dl: 2 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('parallel total < smallest resistor', 720, 462, { size: 14, sans: true, align: 'center', c: c.green, a: a2 });
    }
  };

  const exam = {
    say: ['An exam-style question. A battery of e.m.f. twelve volts and internal resistance one point zero ohm is connected to a three ohm resistor in series with a parallel pair: six ohms and three ohms.', ['Calculate the current from the battery, the terminal p.d., and the current in the six ohm resistor. Pause and try.', 6], 'The parallel pair: one over R is a sixth plus a third, so R is two ohms. Total resistance: one plus three plus two, six ohms. Current: twelve over six, two point zero amperes. Terminal p.d.: twelve minus two times one, ten volts.', ['The p.d. across the parallel pair is two amperes times two ohms, four volts, so the six ohm resistor carries four over six: point six seven amperes.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A battery with internal resistance');
      r.rr(80, 140, 170, 70, 10, { c: c.greyB, w: 1.5, dash: [6, 5] }); V.comp(r, 'battery', 90, 175, 165, 175, { label: '12 V', ly: -24 }); V.comp(r, 'resistor', 165, 175, 240, 175, { label: '1.0 Ω', ly: -24 });
      r.line(240, 175, 300, 175, { c: c.greyB, w: 2 }); r.line(90, 175, 60, 175, { c: c.greyB, w: 2 }); r.line(60, 175, 60, 400, { c: c.greyB, w: 2 }); V.comp(r, 'resistor', 300, 175, 300, 300, { label: '3.0 Ω', lx: 26 }); r.line(300, 300, 300, 330, { c: c.greyB, w: 2 });
      r.line(220, 330, 380, 330, { c: c.greyB, w: 2 }); r.dot(300, 330, { r: 4, c: c.greyB }); V.comp(r, 'resistor', 220, 330, 220, 400, { label: '6.0 Ω', lx: -56 }); V.comp(r, 'resistor', 380, 330, 380, 400, { label: '3.0 Ω', lx: 22 }); r.line(60, 400, 380, 400, { c: c.greyB, w: 2 }); r.dot(220, 400, { r: 4, c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(600, 140, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 626, 141, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'R_{\\parallel} = 2.0\\ \\Omega,\\quad I = \\frac{12}{1.0 + 3.0 + 2.0} = 2.0\\ \\text{A}', 690, 210, { size: 18 });
      V.eq(r, S, 2, 'V = E - Ir = 12 - 2.0 = 10\\ \\text{V}', 690, 280, { size: 18, dl: 2 });
      V.eq(r, S, 3, 'I_{6} = \\frac{2.0 \\times 2.0}{6.0} = 0.67\\ \\text{A}', 690, 360, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'E.m.f. is energy transferred to each coulomb by a source; p.d. is energy transferred from each coulomb in a component. With internal resistance, E equals V plus I r, and the terminal p.d. falls as the current rises.', 'Kirchhoff’s first law, conservation of charge: current in equals current out at a junction. The second law, conservation of energy: around a loop, the e.m.f.s equal the p.d.s.', ['In series, R equals R one plus R two; in parallel, one over R equals one over R one plus one over R two.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'D.C. circuits');
      V.eq(r, S, 1, 'E = V + Ir', 480, 180, { size: 30, box: [260, 70] });
      V.eq(r, S, 2, '\\sum I_{\\text{in}} = \\sum I_{\\text{out}} \\qquad \\sum E = \\sum IR', 480, 280, { size: 24 });
      V.eq(r, S, 3, 'R = R_{1} + R_{2} \\qquad \\frac{1}{R} = \\frac{1}{R_{1}} + \\frac{1}{R_{2}}', 480, 380, { size: 24, c: WL.C.yellow });
    }
  };

  WL.vizDef('al-dc-circuits', {
    hook: [hook], demo: false,
    plan: ['E.m.f. and internal resistance', 'Kirchhoff’s first law', 'Kirchhoff’s second law', 'Series and parallel'],
    chapters: [['E.m.f. and internal resistance', [emf, internal]], ['Kirchhoff’s laws', [k1, k2]], ['Combining resistors', [combine]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
