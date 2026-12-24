/* Twistor visual lecture — Cambridge 9702 10.3: potential dividers, sensors in dividers, the potentiometer and null methods. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const W = (r, pts, a = 1) => { const c = C(); for (let i = 1; i < pts.length; i++) r.line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], { c: c.greyB, w: 2, a }); };

  /* LDR: resistance falls with light (arbitrary units 0–1) */
  const ldrR = (L) => 1000 + 99000 * Math.exp(-6 * L);

  const hook = {
    say: ['A garden light switches itself on as dusk falls. Inside, there is no clock and no computer: just a light-dependent resistor and a fixed resistor, sharing a supply voltage between them.', ['As the light fades, the LDR’s resistance rises, it takes a bigger share of the voltage, and past a threshold that switches the lamp on. That sharing circuit is a potential divider.', 1]],
    draw(r, S) {
      const c = C(), L = (Math.cos(S.w * 0.45) + 1) / 2, Rl = ldrR(L), R1 = 10000, Vout = (9 * Rl) / (Rl + R1), on = Vout > 4.5;
      V.head(r, S, 'Potential dividers · 9702 10.3', 'A light that switches on at dusk');
      r.rect(0, 100, 960, 440, { fill: `rgba(255,220,120,${(0.07 * L).toFixed(3)})`, stroke: false });
      W(r, [[200, 150], [360, 150]]); r.txt('+9 V', 180, 150, { size: 14, sans: true, align: 'right', c: c.ink }); V.comp(r, 'resistor', 360, 150, 360, 280, { label: '10 kΩ', lx: 30 }); V.comp(r, 'ldr', 360, 280, 360, 410, { label: 'LDR', lx: 24 }); W(r, [[360, 410], [200, 410]]); r.txt('0 V', 180, 410, { size: 14, sans: true, align: 'right', c: c.ink });
      W(r, [[360, 280], [560, 280]]); r.dot(360, 280, { r: 4, c: c.greyB }); r.txt('V_out', 470, 264, { size: 14, sans: true, align: 'center', c: c.yellow });
      r.rr(560, 250, 140, 60, 10, { fill: '#2b3139', fa: 1, c: c.greyB, w: 1.5 }); r.txt('switch: on if V_out > 4.5 V', 630, 330, { size: 12, sans: true, align: 'center', c: c.greyB }); r.txt('switch', 630, 280, { size: 13, sans: true, align: 'center', c: c.greyB });
      V.comp(r, 'lamp', 700, 280, 840, 280, { lit: on ? 1 : 0 });
      V.readout(r, 620, 130, [['light', `${Math.round(L * 100)}%`, ''], ['R of LDR', `${(Rl / 1000).toFixed(1)}`, 'kΩ'], ['V_out', Vout.toFixed(2), 'V', c.yellow]], { w: 200 });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt(on ? 'dark: LDR takes most of the 9 V → lamp on' : 'bright: LDR small → V_out small → lamp off', 480, 455, { size: 15, sans: true, align: 'center', c: on ? c.yellow : c.blueA, a: a1 });
    }
  };

  /* the divider formula with a potential ladder */
  const divider = {
    say: ['Two resistors in series across a supply share its voltage in proportion to their resistances. The same current flows through both, so the bigger resistor has the bigger p.d. across it.', 'The output, taken across R two, is V out equals R two over R one plus R two, times V in. Watch the potential fall step by step down the chain: nine volts at the top, zero at the bottom, and the output wherever the junction sits.', ['Change either resistor and the junction’s potential moves. A potential divider is how you get any voltage you want, between zero and the supply, from a fixed supply.', 1]],
    draw(r, S) {
      const c = C(), R1 = 6, R2 = S.b >= 1 ? lerp(3, 12, (Math.sin(S.since(1) * 0.6) + 1) / 2) : 3, Vin = 9, Vout = (Vin * R2) / (R1 + R2), top = 150, bot = 420, mid = top + ((bot - top) * R1) / (R1 + R2);
      V.head(r, S, 'The potential divider', 'Sharing a voltage');
      W(r, [[160, top], [300, top]]); W(r, [[160, bot], [300, bot]]); r.txt('V_in = 9.0 V', 150, (top + bot) / 2, { size: 14, sans: true, align: 'right', c: c.ink }); r.line(160, top, 160, bot, { c: c.greyD, w: 1, dash: [4, 5] });
      V.comp(r, 'resistor', 300, top, 300, mid, { label: `R₁ = ${R1.toFixed(0)} Ω`, lx: 40 }); V.comp(r, 'resistor', 300, mid, 300, bot, { label: `R₂ = ${R2.toFixed(1)} Ω`, lx: 44 }); r.dot(300, mid, { r: 5, c: c.yellow }); W(r, [[300, mid], [420, mid]]); W(r, [[300, bot], [420, bot]]); r.arrow(430, bot, 430, mid, { c: c.yellow, w: 2, head: 9 }); r.txt('V_out', 442, (mid + bot) / 2, { size: 15, sans: true, c: c.yellow });
      const X = 580, k = (bot - top) / Vin; r.line(X, top, X, bot, { c: c.greyB, w: 1.5 }); for (let v = 0; v <= 9; v += 3) { r.line(X - 5, bot - v * k, X + 5, bot - v * k, { c: c.greyB, w: 1.2 }); r.txt(`${v} V`, X - 12, bot - v * k, { size: 12, sans: true, align: 'right', c: c.greyB }); }
      r.rect(X + 10, top, 40, mid - top, { fill: c.blue, fa: 0.4, c: c.blue, w: 1 }); r.rect(X + 10, mid, 40, bot - mid, { fill: c.yellow, fa: 0.4, c: c.yellow, w: 1 }); r.txt(`${(Vin - Vout).toFixed(1)} V across R₁`, X + 60, (top + mid) / 2, { size: 13, sans: true, c: c.blueA }); r.txt(`${Vout.toFixed(1)} V across R₂`, X + 60, (mid + bot) / 2, { size: 13, sans: true, c: c.yellow });
      V.eq(r, S, 1, 'V_{\\text{out}} = \\frac{R_{2}}{R_{1} + R_{2}}\\,V_{\\text{in}}', 780, 150, { size: 20, c: WL.C.yellow });
    }
  };

  /* a thermistor in a divider: which position gives a rising output? */
  const sensor = {
    say: ['Put an N T C thermistor in a divider and the output depends on temperature. With the thermistor at the bottom, heating it lowers its resistance, so it takes a smaller share: V out falls as it gets hotter.', 'Swap the two components, so the output is across the fixed resistor. Now heating the thermistor makes V out rise: useful for a fire alarm.', ['The same reasoning works for an LDR and light. Always ask: which component is the output across, and is its share going up or down?', 1]],
    draw(r, S) {
      const c = C(), th = 20 + 60 * (Math.sin(S.w * 0.5) + 1) / 2, RT = 10 * Math.exp(3500 * (1 / (th + 273) - 1 / 298)), Rf = 10, Vin = 6, VA = (Vin * RT) / (RT + Rf), VB = (Vin * Rf) / (RT + Rf);
      V.head(r, S, 'Sensors in dividers', 'Thermistor: top or bottom?');
      const draw = (x, topT, Vo, a, lab) => { if (a <= 0) return; W(r, [[x - 90, 150], [x, 150]], a); W(r, [[x - 90, 410], [x, 410]], a); r.txt('6 V', x - 98, 150, { size: 13, sans: true, align: 'right', c: c.ink, a }); r.txt('0 V', x - 98, 410, { size: 13, sans: true, align: 'right', c: c.ink, a }); V.comp(r, topT ? 'thermistor' : 'resistor', x, 150, x, 280, { label: topT ? 'thermistor' : '10 kΩ', lx: 46, a }); V.comp(r, topT ? 'resistor' : 'thermistor', x, 280, x, 410, { label: topT ? '10 kΩ' : 'thermistor', lx: 46, a }); W(r, [[x, 280], [x + 120, 280]], a); W(r, [[x, 410], [x + 120, 410]], a); r.arrow(x + 130, 410, x + 130, 280, { c: c.yellow, w: 2, head: 8, a }); r.txt(`${Vo.toFixed(2)} V`, x + 140, 345, { size: 15, sans: true, c: c.yellow, a }); r.txt(lab, x, 450, { size: 13, sans: true, align: 'center', c: c.greyB, a }); };
      draw(240, false, VA, S.at(0, 0.6), 'output across the thermistor'); draw(720, true, VB, S.at(1, 0.6), 'output across the fixed resistor');
      V.readout(r, 380, 370, [['temperature', th.toFixed(0), '°C', c.red], ['thermistor R', RT.toFixed(1), 'kΩ']], { w: 200 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('hotter → V_out falls (left), rises (right)', 480, 124, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  /* the potentiometer: a uniform wire, a jockey, and a galvanometer null */
  const potentiometer = {
    say: ['A potentiometer compares voltages without drawing current from them. A driver cell keeps a steady current in a long uniform resistance wire, so the potential falls evenly along it: the p.d. between the end A and any point is proportional to the length.', 'Connect a test cell, through a sensitive galvanometer, between A and a sliding contact, the jockey. Slide it until the galvanometer reads zero. At this balance point, the p.d. along that length of wire exactly equals the cell’s e.m.f.', ['Because no current flows through the test cell at balance, there is no voltage lost inside it: a null method measures the true e.m.f. Comparing two cells, the ratio of their e.m.f.s is the ratio of their balance lengths.', 1]],
    draw(r, S) {
      const c = C(), A = [140, 330], B = [780, 330], Vw = 2.0, Ex = 1.43, Lw = B[0] - A[0], lb = (Ex / Vw) * Lw, xj = S.b >= 1 ? lerp(A[0] + 120, B[0] - 60, (Math.sin(S.since(1) * 0.5) + 1) / 2) : A[0] + 120, lam = (xj - A[0]) / Lw, Vaj = Vw * lam, bal = S.b >= 2, xJ = bal ? A[0] + lb : xj, dev = clamp(((bal ? Ex : Vaj) - Ex) * 1.6, -1, 1);
      V.head(r, S, 'The potentiometer', 'A null method');
      r.line(A[0], A[1], B[0], B[1], { c: c.orange, w: 3 }); r.txt('A', A[0] - 16, A[1] + 4, { size: 15, c: c.ink }); r.txt('B', B[0] + 16, B[1] + 4, { size: 15, c: c.ink });
      W(r, [[A[0], A[1]], [A[0], 180], [380, 180]]); V.comp(r, 'cell', 380, 180, 540, 180, { label: 'driver cell', ly: -26 }); W(r, [[540, 180], [B[0], 180], [B[0], B[1]]]);
      W(r, [[A[0], A[1]], [A[0], 430], [250, 430]]); V.comp(r, 'cell', 250, 430, 330, 430, { label: 'E = 1.43 V (test)', ly: 28 }); r.line(330, 430, 400, 430, { c: c.greyB, w: 2 }); V.meter(r, 440, 430, dev, { r: 30, label: 'G' }); r.line(480, 430, xJ, 430, { c: c.greyB, w: 2 }); r.line(xJ, 430, xJ, A[1] + 6, { c: c.greyB, w: 2 }); r.poly([[xJ - 8, A[1] + 18], [xJ + 8, A[1] + 18], [xJ, A[1] + 3]], { fill: c.yellow, fa: 1, close: true, stroke: false }); r.txt('jockey', xJ + 12, A[1] + 34, { size: 12, sans: true, c: c.yellow });
      r.line(A[0], 290, B[0], 290, { c: c.greyD, w: 1 }); r.poly([[A[0], 290], [B[0], 214]], { c: c.blue, w: 2, a: 0.8 }); const yJ = 290 - 76 * ((xJ - A[0]) / Lw); r.line(xJ, 290, xJ, yJ, { c: c.blue, w: 1, dash: [3, 3] }); r.dot(xJ, yJ, { r: 4, c: c.blue }); r.txt('p.d. between A and the jockey: rises evenly along the wire', 400, 226, { size: 12, sans: true, align: 'center', c: c.blueA });
      V.readout(r, 780, 380, [['V(AJ)', (bal ? Ex : Vaj).toFixed(2), 'V'], ['G', Math.abs(dev) < 0.03 ? 'zero' : dev > 0 ? '→' : '←', '', Math.abs(dev) < 0.03 ? c.green : c.red]], { w: 160 });
      if (bal) { r.arrow(A[0], 300, A[0] + lb, 300, { c: c.green, w: 1.5, head: 7, both: true }); r.txt('balance length l', A[0] + lb / 2, 290, { size: 13, sans: true, align: 'center', c: c.green }); }
      V.eq(r, S, 2, '\\frac{E_{1}}{E_{2}} = \\frac{l_{1}}{l_{2}}', 860, 150, { size: 22, c: WL.C.yellow });
    }
  };

  const exam = {
    say: ['An exam-style question. In a potentiometer, a standard cell of e.m.f. one point zero one eight volts balances at a length of fifty point nine centimetres. A second cell balances at seventy-three point five centimetres.', ['Calculate the e.m.f. of the second cell, and explain why the potentiometer measures e.m.f. rather than terminal p.d. Pause and try.', 6], 'The p.d. per unit length of the wire is the same in both cases, so e.m.f.s are proportional to balance lengths: E equals one point zero one eight times seventy-three point five over fifty point nine, one point four seven volts.', ['At balance the galvanometer shows no current, so no current flows through the cell: there is no I r drop inside it, and the p.d. it supplies equals its e.m.f.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Comparing two cells');
      r.txt('standard cell: 1.018 V balances at 50.9 cm;   test cell balances at 73.5 cm', 480, 170, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(450, 230, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 476, 231, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'E = 1.018 \\times \\frac{73.5}{50.9} = 1.47\\ \\text{V}', 480, 280, { size: 24 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('at balance I = 0 through the cell → no Ir loss → p.d. = e.m.f.', 480, 370, { size: 17, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Two resistors in series share the supply voltage in proportion to their resistances: V out equals R two over R one plus R two, times V in.', 'With a thermistor or LDR in a divider, the output responds to temperature or light: which way depends on which component the output is taken across.', ['A potentiometer compares e.m.f.s by a null method: at balance no current flows in the test circuit, and e.m.f.s are proportional to balance lengths.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Dividing potential');
      V.eq(r, S, 1, 'V_{\\text{out}} = \\frac{R_{2}}{R_{1} + R_{2}}\\,V_{\\text{in}}', 480, 190, { size: 28, box: [420, 90] });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('sensor in a divider: output follows its share of the supply', 480, 290, { size: 17, sans: true, align: 'center', c: c.ink, a: a2 });
      V.eq(r, S, 3, '\\frac{E_{1}}{E_{2}} = \\frac{l_{1}}{l_{2}} \\quad (\\text{null: no current at balance})', 480, 370, { size: 22, c: WL.C.yellow });
    }
  };

  WL.vizDef('al-potential-divider', {
    hook: [hook], demo: false,
    plan: ['The potential divider', 'Sensors in dividers', 'The potentiometer and null methods'],
    chapters: [['Potential dividers', [divider, sensor]], ['The potentiometer', [potentiometer]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
