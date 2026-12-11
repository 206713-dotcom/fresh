/* Twistor visual lecture — Cambridge IGCSE 0625 4.3 Electric circuits: series, parallel and potential dividers. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;
  const broken = (r, x, y, a = 1) => { const c = C(); r.line(x - 10, y - 10, x + 10, y + 10, { c: c.red, w: 3, a }); r.line(x - 10, y + 10, x + 10, y - 10, { c: c.red, w: 3, a }); };

  const hook = {
    say: ['Old strings of fairy lights had a famous problem: when one bulb failed, they all went out.', 'In your home, one lamp can fail and the others stay on.', ['The difference is in how the lamps are connected: in series, one after another in a single loop, or in parallel, each on its own branch. This lecture is about both.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, brk = S.at(0, 0.3, 3) > 0.5;
      V.head(r, S, 'Circuits · 0625 4.3', 'Series or parallel?');
      const x1 = 70, x2 = 420, y1 = 170, y2 = 380;
      V.comp(r, 'cell', x1 + 140, y2, x1 + 210, y2); V.comp(r, 'wire', x1 + 210, y2, x2, y2); V.comp(r, 'wire', x2, y2, x2, y1); [0, 1, 2].forEach((i) => V.comp(r, 'lamp', x2 - i * 117, y1, x2 - (i + 1) * 117, y1, { lit: brk ? 0 : 1 })); V.comp(r, 'wire', x1, y1, x1, y2); V.comp(r, 'wire', x1, y2, x1 + 140, y2);
      if (brk) broken(r, x2 - 175, y1); else V.flow(r, [[x1 + 130, y2], [x1, y2], [x1, y1], [x2, y1], [x2, y2], [x1 + 220, y2]], t, { speed: 50 });
      r.txt('series', (x1 + x2) / 2, 440, { size: 16, sans: true, align: 'center', c: c.ink });
      const a1 = S.at(1, 0.6); if (a1 > 0) { const X1 = 540, X2 = 900; V.comp(r, 'cell', X1 + 150, y2, X1 + 210, y2, { a: a1 }); V.comp(r, 'wire', X1 + 210, y2, X2, y2, { a: a1 }); V.comp(r, 'wire', X1, y2, X1 + 150, y2, { a: a1 }); [0, 1, 2].forEach((i) => { const y = y1 + i * 60; V.comp(r, 'lamp', X1, y, X2, y, { lit: brk && i === 1 ? 0 : 1, a: a1 }); }); r.line(X1, y1, X1, y2, { c: c.greyB, w: 2, a: a1 }); r.line(X2, y1, X2, y2, { c: c.greyB, w: 2, a: a1 }); if (brk) broken(r, (X1 + X2) / 2, y1 + 60, a1); r.txt('parallel', (X1 + X2) / 2, 440, { size: 16, sans: true, align: 'center', c: c.ink, a: a1 }); }
    }
  };

  const series = {
    say: ['In a series circuit there is only one path, so the same current flows through every component. Ammeters anywhere in the loop give the same reading.', 'The resistances add up. A ten ohm and a twenty ohm resistor in series make thirty ohms, so a six volt supply drives zero point two amps.', 'The supply’s p.d. is shared between the components, and the shares add up to the total: two volts across the ten ohm resistor and four volts across the twenty ohm resistor. The bigger resistance takes the bigger share.', ['Cells in series add their e.m.f.s too: three one point five volt cells give four point five volts.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, x1 = 100, y1 = 180, x2 = 640, y2 = 400;
      V.head(r, S, 'Series circuits', 'One path: same current, shared p.d.');
      V.comp(r, 'battery', x1 + 230, y2, x1 + 310, y2, { label: '6 V', ly: 32 }); V.comp(r, 'wire', x1 + 310, y2, x2, y2); V.comp(r, 'ammeter', x2, y2, x2, y1, { label: '0.20 A', lx: 40, ly: 0, lc: c.blue }); V.comp(r, 'resistor', x2, y1, x2 - 200, y1, { label: '20 Ω', ly: -26 }); V.comp(r, 'resistor', x2 - 200, y1, x1 + 140, y1, { label: '10 Ω', ly: -26 }); V.comp(r, 'ammeter', x1 + 140, y1, x1, y1, { label: '0.20 A', ly: -26, lc: c.blue }); V.comp(r, 'wire', x1, y1, x1, y2); V.comp(r, 'wire', x1, y2, x1 + 230, y2);
      V.flow(r, [[x1 + 220, y2], [x1, y2], [x1, y1], [x2, y1], [x2, y2], [x1 + 320, y2]], t, { speed: 45 });
      V.eq(r, S, 1, 'R = R_1 + R_2 = 30\\ \\Omega', 800, 180, { size: 22 });
      V.eq(r, S, 1, 'I = \\frac{6}{30} = 0.20\\ \\text{A}', 800, 240, { size: 22 });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('2 V', x1 + 240, y1 - 30, { size: 17, sans: true, align: 'center', c: c.yellow, a: a2 }); r.txt('4 V', x2 - 100, y1 - 30, { size: 17, sans: true, align: 'center', c: c.yellow, a: a2 }); V.eq(r, S, 2, '2 + 4 = 6\\ \\text{V}', 800, 310, { size: 24, c: WL.C.yellow }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('cells in series: 1.5 + 1.5 + 1.5 = 4.5 V', 800, 380, { size: 14, sans: true, align: 'center', c: c.greyB, a: a3 });
    }
  };

  const parallel = {
    say: ['In a parallel circuit each component is on its own branch, connected directly across the supply. So every branch has the full p.d. of the supply across it.', 'The current splits at a junction and joins up again. Six volts drives zero point six amps through the ten ohm branch and zero point three amps through the twenty ohm branch.', 'The current from the supply is the sum of the branch currents: zero point nine amps. The current into a junction always equals the current out of it.', ['So two resistors in parallel let more current through than either alone: their combined resistance, six divided by zero point nine, about six point seven ohms, is less than either. One over R equals one over R one plus one over R two.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, x1 = 100, x2 = 600, yT = 160, yM = 260, yB = 400, jx1 = 220, jx2 = 520;
      V.head(r, S, 'Parallel circuits', 'Same p.d., currents add');
      V.comp(r, 'battery', x1 + 200, yB, x1 + 280, yB, { label: '6 V', ly: 32 }); V.comp(r, 'wire', x1 + 280, yB, x2, yB); V.comp(r, 'ammeter', x2, yB, x2, yM + 40, { label: '0.90 A', lx: 46, ly: 0, lc: c.blue }); r.line(x2, yM + 40, x2, yM, { c: c.greyB, w: 2 }); r.line(x2, yM, jx2, yM, { c: c.greyB, w: 2 }); r.line(jx2, yT, jx2, yM + 80, { c: c.greyB, w: 2 }); r.line(jx1, yT, jx1, yM + 80, { c: c.greyB, w: 2 });
      V.comp(r, 'resistor', jx2, yT, jx1, yT, { label: '10 Ω · 0.60 A', ly: -26 }); V.comp(r, 'resistor', jx2, yM + 80, jx1, yM + 80, { label: '20 Ω · 0.30 A', ly: 26 }); r.line(jx1, yM, x1, yM, { c: c.greyB, w: 2 }); V.comp(r, 'wire', x1, yM, x1, yB); V.comp(r, 'wire', x1, yB, x1 + 200, yB); r.dot(jx1, yM, { r: 5, c: c.ink }); r.dot(jx2, yM, { r: 5, c: c.ink });
      V.flow(r, [[x1 + 190, yB], [x1, yB], [x1, yM], [jx1, yM], [jx1, yT], [jx2, yT], [jx2, yM], [x2, yM], [x2, yB], [x1 + 290, yB]], t, { speed: 60, gap: 22 });
      V.flow(r, [[jx1, yM], [jx1, yM + 80], [jx2, yM + 80], [jx2, yM]], t, { speed: 30, gap: 22, c: c.orange });
      const a2 = S.at(2, 0.6); if (a2 > 0) V.eq(r, S, 2, '0.60 + 0.30 = 0.90\\ \\text{A}', 790, 170, { size: 22 });
      V.eq(r, S, 3, '\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}', 790, 260, { size: 26 });
      V.eq(r, S, 3, 'R = \\frac{6}{0.90} = 6.7\\ \\Omega', 790, 340, { size: 22, c: WL.C.green });
      const a1 = S.at(0, 0.6); if (a1 > 0) r.txt('6 V across each branch', (jx1 + jx2) / 2, yM + 2, { size: 14, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  const divider = {
    say: ['Two resistors in series across a supply share its p.d. in proportion to their resistances: V one over V two equals R one over R two. This is a potential divider.', ['Replace one resistor with a light-dependent resistor, an LDR. Its resistance is large in the dark and falls as the light gets brighter.', 3], ['So the share of the p.d. across the fixed resistor changes with the light level. A circuit like this can switch street lamps on at dusk; with a thermistor, whose resistance falls as it warms, it becomes a temperature sensor.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, light = S.b >= 1 ? (Math.sin(S.w * 0.6) + 1) / 2 : 0.5, Rl = S.b >= 1 ? lerp(10000, 400, light) : 2000, Rf = 2000, Vs = 6, Vout = (Vs * Rf) / (Rf + Rl), Vl = Vs - Vout;
      V.head(r, S, 'The potential divider', 'Sharing out the p.d.');
      const x = 260, yT = 150, yM = 290, yB = 430;
      V.comp(r, 'battery', 120, yB, 120, yT, { label: '6 V', lx: -40, ly: 0 }); r.line(120, yT, x, yT, { c: c.greyB, w: 2 }); r.line(120, yB, x, yB, { c: c.greyB, w: 2 });
      V.comp(r, S.b >= 1 ? 'ldr' : 'resistor', x, yT, x, yM, { label: S.b >= 1 ? `LDR ${Math.round(Rl)} Ω` : '2000 Ω', lx: -88, ly: 0 }); V.comp(r, 'resistor', x, yM, x, yB, { label: '2000 Ω', lx: -66, ly: 0 });
      r.line(x, yM, x + 120, yM, { c: c.greyB, w: 2 }); r.line(x, yB, x + 120, yB, { c: c.greyB, w: 2 }); r.dot(x + 120, yM, { r: 5, c: c.ink }); r.dot(x + 120, yB, { r: 5, c: c.ink });
      r.arrow(x + 140, yB - 6, x + 140, yM + 6, { c: c.yellow, w: 2, head: 8 }); r.txt(`Vout = ${Vout.toFixed(2)} V`, x + 154, (yM + yB) / 2, { size: 16, sans: true, c: c.yellow });
      if (S.b >= 1) { r.glow(x + 60, yT + 20, 24 + 26 * light, c.yellow, 0.5 * light); r.txt(light > 0.5 ? 'bright' : 'dark', x + 60, yT + 70, { size: 13, sans: true, align: 'center', c: c.yellow, a: 0.8 }); }
      V.eq(r, S, 0, '\\frac{V_1}{V_2} = \\frac{R_1}{R_2}', 720, 170, { size: 30 });
      const a1 = S.at(1, 0.6); if (a1 > 0) { const G = V.graph(r, { x: 600, y: 430, w: 280, h: 160, xr: [0, 1], yr: [0, 6], xl: 'light', yl: 'Vout / V', xtl: false, yt: 2, grid: false }); G.draw(a1); G.curve((L) => (Vs * Rf) / (Rf + lerp(10000, 400, L)), 0, 1, { c: c.yellow }); G.dot(light, Vout, { c: c.red }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A four ohm resistor and a twelve ohm resistor are connected in parallel across a six volt supply.', ['Find the current in each resistor, the current from the supply, and the combined resistance. Pause and try.', 6], 'Each resistor has the full six volts across it. Four ohms: six over four, one point five amps. Twelve ohms: six over twelve, zero point five amps.', ['The supply current is the sum: two point zero amps. The combined resistance is six over two, three ohms: smaller than either resistor, as it must be. Check with one over four plus one over twelve: one third, so three ohms.', 1]],
    draw(r, S) {
      const c = C(), x1 = 120, x2 = 520, yT = 180, yM = 250, yL = 320, yB = 420;
      V.head(r, S, 'Exam practice', 'Resistors in parallel');
      V.comp(r, 'battery', x1 + 150, yB, x1 + 230, yB, { label: '6 V', ly: 30 }); r.line(x1 + 230, yB, x2, yB, { c: c.greyB, w: 2 }); r.line(x2, yB, x2, yM, { c: c.greyB, w: 2 }); r.line(x1, yB, x1 + 150, yB, { c: c.greyB, w: 2 }); r.line(x1, yB, x1, yM, { c: c.greyB, w: 2 });
      [[yT, '4 Ω'], [yL, '12 Ω']].forEach(([y, n]) => { V.comp(r, 'resistor', x1 + 80, y, x2 - 80, y, { label: n }); r.line(x1 + 80, y, x1 + 80, yM, { c: c.greyB, w: 2 }); r.line(x2 - 80, y, x2 - 80, yM, { c: c.greyB, w: 2 }); });
      r.line(x1, yM, x1 + 80, yM, { c: c.greyB, w: 2 }); r.line(x2 - 80, yM, x2, yM, { c: c.greyB, w: 2 }); r.dot(x1 + 80, yM, { r: 5, c: c.ink }); r.dot(x2 - 80, yM, { r: 5, c: c.ink });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 140, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 141, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'I_1 = \\frac{6}{4} = 1.5\\ \\text{A},\\ I_2 = \\frac{6}{12} = 0.50\\ \\text{A}', 740, 180, { size: 20 });
      V.eq(r, S, 3, 'I = 2.0\\ \\text{A},\\quad R = \\frac{6}{2.0} = 3.0\\ \\Omega', 740, 260, { size: 22, c: WL.C.green });
      V.eq(r, S, 3, '\\frac{1}{4} + \\frac{1}{12} = \\frac{1}{3}', 740, 340, { size: 22 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Series: one path, the same current everywhere, p.d.s that add up to the supply, and resistances that add.', 'Parallel: each branch has the full p.d.; branch currents add up to the supply current; the combined resistance is less than any branch.', ['A potential divider shares the p.d. in the ratio of the resistances; with an LDR or a thermistor it becomes a sensor.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Series and parallel');
      V.eq(r, S, 1, 'R = R_1 + R_2', 250, 190, { size: 28, box: [240, 60] }); const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('series: same I, V shared', 250, 250, { size: 15, sans: true, align: 'center', c: c.greyB, a: a1 });
      V.eq(r, S, 2, '\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}', 680, 190, { size: 26, box: [260, 80] }); const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('parallel: same V, I shared', 680, 260, { size: 15, sans: true, align: 'center', c: c.greyB, a: a2 });
      V.eq(r, S, 3, '\\frac{V_1}{V_2} = \\frac{R_1}{R_2}', 460, 360, { size: 28, c: WL.C.yellow });
    }
  };

  WL.vizDef('gcse-series-parallel', {
    hook: [hook], demo: false,
    plan: ['Series circuits: one current, shared p.d.', 'Parallel circuits: one p.d., shared current', 'Combining resistances', 'Potential dividers and sensors'],
    chapters: [['Series circuits', [series]], ['Parallel circuits', [parallel]], ['Potential dividers', [divider]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
