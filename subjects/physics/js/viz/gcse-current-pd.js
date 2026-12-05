/* Twistor visual lecture — Cambridge IGCSE 0625 4.2.2 Electric current, 4.2.3 Electromotive force and potential difference. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  /* a rectangular loop circuit: corners, with components on its sides */
  const loop = (x1, y1, x2, y2) => [[x1, y1], [x2, y1], [x2, y2], [x1, y2], [x1, y1]];

  const hook = {
    say: ['Connect a cell to a lamp with two wires and close the switch. The lamp lights at once.', 'Something flows round the circuit, from the cell, through the lamp and back again. That something is electric charge, and its flow is called a current.', ['But the charge is not used up. What the lamp takes from it is energy. Current and potential difference are the two ideas that describe this, and this lecture separates them.', 1]],
    draw(r, S) {
      const c = C(), on = S.at(0, 0.3, 1.5) > 0.5, t = S.w, x1 = 200, y1 = 160, x2 = 760, y2 = 400;
      V.head(r, S, 'Current and voltage · 0625 4.2.2, 4.2.3', 'What flows in a circuit?');
      V.comp(r, 'cell', x1, y2, x1 + 280, y2, { label: 'cell' }); V.comp(r, 'wire', x1 + 280, y2, x2, y2); V.comp(r, 'switch', x2, y2, x2, y1, { closed: on }); V.comp(r, 'lamp', x2, y1, x1, y1, { lit: on ? 1 : 0, label: 'lamp' }); V.comp(r, 'wire', x1, y1, x1, y2);
      if (on) V.flow(r, [[x1 + 270, y2], [x1, y2], [x1, y1], [x2, y1], [x2, y2], [x1 + 290, y2]], t, { a: S.at(1, 0.6), speed: 50 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('charge flows round · energy is transferred', 480, 470 - 20, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  const current = {
    say: ['Electric current is the rate of flow of charge: the charge passing a point in the circuit each second.', ['In a metal wire the moving charges are free electrons. Count how much charge passes the gate each second.', 3], 'The unit of current is the ampere. One ampere is a flow of one coulomb of charge each second. So charge equals current times time: Q equals I t.', 'A current of six amps for two minutes carries six times one hundred and twenty: seven hundred and twenty coulombs.', ['Current is measured with an ammeter, connected in series, so that all the charge flows through it. It can be analogue, with a needle, or digital.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, y = 250, gx = 480;
      V.head(r, S, 'Electric current', 'I = Q ÷ t');
      r.rect(80, y - 30, 800, 60, { c: c.goldE, w: 2, fill: c.goldE, fa: 0.15 });
      for (let k = 0; k < 40; k++) { const x = 80 + ((k * 23 + t * 70) % 800), yy = y - 20 + ((k * 17) % 40); r.dot(x, yy, { r: 3.4, c: c.blueA }); }
      r.line(gx, y - 46, gx, y + 46, { c: c.yellow, w: 2, dash: [5, 4], a: S.at(1, 0.6) });
      const a1 = S.at(1, 0.6); if (a1 > 0) { const cnt = Math.floor(clamp(S.since(1), 0, 99) * 2); V.readout(r, gx - 130, 320, [['time', `${clamp(S.since(1), 0, 99).toFixed(1)} s`, '', c.ink], ['charge passed', `${cnt} C`, '', c.yellow], ['current', '2 A', '', c.green]], { w: 260 }); }
      V.eq(r, S, 2, 'I = \\frac{Q}{t} \\qquad Q = It', 250, 150, { size: 26, box: [270, 60] });
      V.eq(r, S, 3, 'Q = 6.0 \\times 120 = 720\\ \\text{C}', 720, 150, { size: 22 });
      const a4 = S.at(4, 0.6); if (a4 > 0) { V.comp(r, 'ammeter', 640, 430, 900, 430, { a: a4 }); r.txt('ammeter: in series', 770, 465, { size: 13, sans: true, align: 'center', c: c.greyB, a: a4 }); }
    }
  };

  const direction = {
    say: ['Which way does the current flow? By a convention agreed long before electrons were discovered, current flows from the positive terminal of the cell, round the circuit, to the negative terminal.', 'The electrons themselves, being negative, actually move the other way: from the negative terminal round to the positive.', ['Both descriptions are of the same thing. Circuit diagrams always use the conventional current, from positive to negative.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, x1 = 220, y1 = 170, x2 = 740, y2 = 400, P = [[x1 + 240, y2], [x1, y2], [x1, y1], [x2, y1], [x2, y2], [x1 + 280, y2]];
      V.head(r, S, 'Conventional current', 'Positive to negative');
      V.comp(r, 'cell', x1 + 220, y2, x1 + 300, y2, { label: '+   −', ly: -28 }); V.comp(r, 'wire', x1 + 300, y2, x2, y2); V.comp(r, 'resistor', x2, y2, x2, y1); V.comp(r, 'wire', x2, y1, x1, y1); V.comp(r, 'wire', x1, y1, x1, y2); V.comp(r, 'wire', x1, y2, x1 + 220, y2);
      const a0 = S.at(0, 0.6); if (a0 > 0) { V.flow(r, P, t, { a: a0, c: c.red, speed: 55, r: 3 }); r.txt('conventional current: + → −', 480, 140, { size: 15, sans: true, align: 'center', c: c.red, a: a0 }); }
      const a1 = S.at(1, 0.6); if (a1 > 0) { V.flow(r, P.slice().reverse().map(([x, y]) => [x, y + 14]), t, { a: a1, c: c.blueA, speed: 55, r: 3 }); r.txt('electron flow: − → +', 480, 440, { size: 15, sans: true, align: 'center', c: c.blueA, a: a1 }); }
    }
  };

  const acdc = {
    say: ['A cell or battery gives a direct current, d.c.: the charge always flows the same way round the circuit.', 'The mains supply gives alternating current, a.c.: the current reverses direction many times each second, fifty times in many countries.', ['On a graph of current against time, d.c. is a line on one side of the axis; a.c. swings above and below it.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Direct and alternating current', 'One way, or back and forth');
      const G1 = V.graph(r, { x: 90, y: 300, w: 340, h: 140, xr: [0, 4], yr: [-1.5, 1.5], xl: 'time', yl: 'current', xtl: false, ytl: false, grid: false });
      G1.draw(S.at(0, 1)); G1.curve(() => 1, 0, 4, { c: c.yellow, p: S.at(0, 1.4, 0.4) }); r.txt('d.c.', 260, 140, { size: 18, align: 'center', c: c.yellow, a: S.at(0, 0.6) });
      const G2 = V.graph(r, { x: 520, y: 300, w: 340, h: 140, xr: [0, 4], yr: [-1.5, 1.5], xl: 'time', yl: 'current', xtl: false, ytl: false, grid: false });
      G2.draw(S.at(1, 1)); G2.curve((x) => Math.sin(2 * Math.PI * x), 0, 4, { c: c.green, p: S.at(1, 1.8, 0.4) }); r.txt('a.c.', 690, 140, { size: 18, align: 'center', c: c.green, a: S.at(1, 0.6) });
    }
  };

  const emf = {
    say: ['A cell gives energy to the charge that flows through it. Its electromotive force, e.m.f., is the energy it transfers to each coulomb of charge driven round the circuit. Its unit is the volt.', ['A six volt battery gives six joules to every coulomb that passes through it.', 3], 'The charge carries that energy round the circuit. The potential difference, p.d., across a component is the energy each coulomb transfers to that component.', ['So the lamp has a p.d. of six volts across it: each coulomb transfers six joules there. One volt is one joule per coulomb, V equals W over Q. A voltmeter measures p.d. and is connected in parallel, across the component.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, x1 = 160, y1 = 170, x2 = 640, y2 = 400;
      V.head(r, S, 'e.m.f. and potential difference', 'Energy per unit charge');
      V.comp(r, 'battery', x1 + 200, y2, x1 + 280, y2, { label: '6 V', ly: 32 }); V.comp(r, 'wire', x1 + 280, y2, x2, y2); V.comp(r, 'lamp', x2, y2, x2, y1, { lit: 1, label: 'lamp', lx: -48, ly: 0 }); V.comp(r, 'wire', x2, y1, x1, y1); V.comp(r, 'wire', x1, y1, x1, y2); V.comp(r, 'wire', x1, y2, x1 + 200, y2);
      /* each charge carries an energy bar: full after the battery, empty after the lamp */
      const tot = 2 * (x2 - x1) + 2 * (y2 - y1), sp = 45, n = 8;
      for (let k = 0; k < n; k++) { const d = (t * sp + (k * tot) / n) % tot; let x, y, e; const d0 = 200; if (d < d0) { x = x1 + 200 - d; y = y2; e = 1; } else if (d < d0 + (y2 - y1)) { x = x1; y = y2 - (d - d0); e = 1; } else if (d < d0 + (y2 - y1) + (x2 - x1)) { x = x1 + (d - d0 - (y2 - y1)); y = y1; e = 1; } else if (d < d0 + 2 * (y2 - y1) + (x2 - x1)) { x = x2; y = y1 + (d - d0 - (y2 - y1) - (x2 - x1)); e = 1 - clamp((y - (y1 + y2) / 2 + 30) / 60); } else { x = x2 - (d - d0 - 2 * (y2 - y1) - (x2 - x1)); y = y2; e = 0; if (x < x1 + 280) e = clamp((x1 + 280 - x) / 80); } r.dot(x, y, { r: 4, c: c.blueA, a: S.at(0, 0.6) }); if (S.b >= 1) { r.rect(x - 8, y - 22, 16, 10, { c: c.greyB, w: 1, a: 0.8 }); r.rect(x - 8, y - 22, 16 * e, 10, { fill: c.yellow, fa: 0.9, stroke: false }); } }
      V.eq(r, S, 0, '\\text{e.m.f.} = \\frac{\\text{energy}}{\\text{charge}}', 800, 160, { size: 22 });
      V.eq(r, S, 3, 'V = \\frac{W}{Q}', 800, 260, { size: 30, box: [140, 70] });
      const a3 = S.at(3, 0.6); if (a3 > 0) { V.comp(r, 'voltmeter', x2 + 60, y2 - 40, x2 + 60, y1 + 40, { a: a3 }); r.line(x2, y2 - 40, x2 + 60, y2 - 40, { c: c.greyB, w: 2, a: a3 }); r.line(x2, y1 + 40, x2 + 60, y1 + 40, { c: c.greyB, w: 2, a: a3 }); r.txt('voltmeter: in parallel', 800, 360, { size: 14, sans: true, align: 'center', c: c.greyB, a: a3 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A twelve volt battery lights a lamp. In one minute, three hundred coulombs of charge flow through the lamp.', ['Find the current, and the energy transferred in the lamp. Pause and try.', 6], 'Current is charge over time: three hundred coulombs in sixty seconds, five amps.', ['Each coulomb transfers twelve joules in the lamp, so the energy is twelve times three hundred: three thousand six hundred joules.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Charge, current and energy');
      V.readout(r, 90, 150, [['battery e.m.f.', '12', 'V', c.ink], ['charge', '300', 'C', c.blueA], ['time', '60', 's', c.ink]], { w: 300, a: S.at(0, 0.6) });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 300, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 301, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'I = \\frac{Q}{t} = \\frac{300}{60} = 5.0\\ \\text{A}', 680, 180, { size: 26 });
      V.eq(r, S, 3, 'W = VQ = 12 \\times 300 = 3600\\ \\text{J}', 680, 280, { size: 24, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Current is the rate of flow of charge, I equals Q over t, measured in amperes with an ammeter in series. Conventional current flows from positive to negative.', 'e.m.f. is the energy given to each coulomb by the source; potential difference is the energy each coulomb transfers in a component. Both are in volts, joules per coulomb.', ['A voltmeter goes in parallel. Direct current flows one way; alternating current keeps reversing.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Current and potential difference');
      V.eq(r, S, 1, 'I = \\frac{Q}{t}', 260, 200, { size: 34, box: [160, 84] });
      V.eq(r, S, 2, 'V = \\frac{W}{Q}', 680, 200, { size: 34, box: [160, 84], bc: WL.C.yellow });
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.txt('ammeter: series', 260, 320, { size: 16, sans: true, align: 'center', c: c.greyB, a: a3 }); r.txt('voltmeter: parallel', 680, 320, { size: 16, sans: true, align: 'center', c: c.greyB, a: a3 }); }
    }
  };

  WL.vizDef('gcse-current-pd', {
    hook: [hook], demo: false,
    plan: ['Current as the flow of charge: I = Q ÷ t', 'Conventional current and electron flow', 'Direct and alternating current', 'e.m.f. and potential difference: V = W ÷ Q'],
    chapters: [['Current', [current, direction, acdc]], ['e.m.f. and potential difference', [emf]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
