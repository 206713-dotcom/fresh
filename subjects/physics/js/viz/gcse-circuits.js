/* Twistor visual lecture — Cambridge IGCSE 0625 4.2.4 Resistance. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;
  const lampI = (v) => (v <= 0 ? 0 : v / (5 + 2.5 * v)),   /* R = 5 + 2.5V ohms: 10 Ω at 2 V, 20 Ω at 6 V, and a straight start at 0 V */ diodeI = (v) => (v < 0.5 ? 0 : 0.01 * (Math.exp((v - 0.5) / 0.06) - 1));

  /* the test circuit: battery, variable resistor, ammeter, a component and a voltmeter across it */
  const testCircuit = (r, S, comp, I, Vv, o = {}) => {
    const c = C(), x1 = 80, y1 = 210, x2 = 470, y2 = 420, t = S.w;
    V.comp(r, 'battery', x1 + 150, y2, x1 + 240, y2, { label: '6 V', ly: 30 }); V.comp(r, 'wire', x1 + 240, y2, x2, y2); V.comp(r, 'variable', x2, y2, x2, y1, { label: '', ly: 0 }); V.comp(r, 'ammeter', x2, y1, x2 - 120, y1); V.comp(r, comp, x1 + 120, y1, x2 - 120, y1, { lit: comp === 'lamp' ? clamp(I / 0.3) : 0 }); V.comp(r, 'wire', x1 + 120, y1, x1, y1); V.comp(r, 'wire', x1, y1, x1, y2); V.comp(r, 'wire', x1, y2, x1 + 150, y2);
    V.comp(r, 'voltmeter', x2 - 120, y1 - 70, x1 + 120, y1 - 70); r.line(x2 - 120, y1, x2 - 120, y1 - 70, { c: c.greyB, w: 2 }); r.line(x1 + 120, y1, x1 + 120, y1 - 70, { c: c.greyB, w: 2 });
    if (I > 0.002) V.flow(r, [[x1 + 140, y2], [x1, y2], [x1, y1], [x2, y1], [x2, y2], [x1 + 250, y2]], t, { speed: 30 + 180 * I, a: 0.8 });
    V.readout(r, 175, 285, [['V', `${Vv.toFixed(2)} V`, '', c.yellow], ['I', `${I.toFixed(3)} A`, '', c.blue]], { w: 200, a: o.a == null ? 1 : o.a });
  };

  const hook = {
    say: ['Connect a lamp to a battery through a variable resistor, and slide its control. The lamp brightens and dims.', 'The battery is unchanged. What changes is how much the circuit opposes the flow of charge: its resistance.', ['More resistance, less current. This lecture is about resistance, and about why some components behave in surprising ways.', 1]],
    draw(r, S) {
      const c = C(), k = (Math.sin(S.w * 0.8) + 1) / 2, R = lerp(2, 40, k), I = 6 / (R + 20), x1 = 160, y1 = 170, x2 = 700, y2 = 390, t = S.w;
      V.head(r, S, 'Resistance · 0625 4.2.4', 'Dimming a lamp');
      V.comp(r, 'battery', x1 + 200, y2, x1 + 300, y2, { label: '6 V', ly: 30 }); V.comp(r, 'wire', x1 + 300, y2, x2, y2); V.comp(r, 'variable', x2, y2, x2, y1, { label: `${R.toFixed(0)} Ω`, lx: 50, ly: 0 }); V.comp(r, 'lamp', x2, y1, x1, y1, { lit: clamp(I / 0.25) }); V.comp(r, 'wire', x1, y1, x1, y2); V.comp(r, 'wire', x1, y2, x1 + 200, y2);
      V.flow(r, [[x1 + 190, y2], [x1, y2], [x1, y1], [x2, y1], [x2, y2], [x1 + 310, y2]], t, { speed: 40 + 300 * I });
      V.readout(r, 360, 230, [['current', `${I.toFixed(2)} A`, '', c.blue]], { w: 200, a: S.at(1, 0.6) });
    }
  };

  const ohm = {
    say: ['The resistance of a component is the potential difference across it divided by the current through it: R equals V over I. Its unit is the ohm.', ['To measure it, connect the component in series with an ammeter and a variable resistor, and a voltmeter in parallel across it. Change the variable resistor to take several pairs of readings.', 4], 'For a fixed resistor, at constant temperature, the readings make a straight line through the origin. Double the p.d. and the current doubles.', ['Six volts across it drives zero point three amps, so its resistance is six divided by zero point three: twenty ohms, the same at every point on the line.', 1]],
    draw(r, S) {
      const c = C(), k = S.b < 1 ? 0.3 : (1 - Math.cos(clamp(S.since(1) / 6) * Math.PI)) / 2, Vv = lerp(0.5, 6, k), I = Vv / 20;
      V.head(r, S, 'R = V ÷ I', 'Measuring resistance');
      testCircuit(r, S, 'resistor', I, Vv, { a: S.at(1, 0.6) });
      const G = V.graph(r, { x: 580, y: 420, w: 300, h: 200, xr: [0, 7], yr: [0, 0.4], xt: 1, yt: 0.1, xl: 'V / V', yl: 'I / A', yfmt: (v) => v.toFixed(1) });
      G.draw(S.at(1, 0.8)); if (S.b >= 1) { G.pts([1, 2, 3, 4, 5, 6].map((v) => [v, v / 20]).filter(([v]) => v <= Vv + 0.05), { c: c.yellow }); G.dot(Vv, I, { c: c.red }); }
      G.curve((v) => v / 20, 0, 7, { c: c.blue, p: S.at(2, 1.4) });
      V.eq(r, S, 0, 'R = \\frac{V}{I}', 730, 130, { size: 30, box: [150, 76], out: 3, a: 1 - S.at(3, 0.5) });
      V.eq(r, S, 3, 'R = \\frac{6.0}{0.30} = 20\\ \\Omega', 730, 130, { size: 24, box: [230, 70] });
    }
  };

  const lamp = {
    say: ['Repeat the experiment with a filament lamp, and the graph bends.', ['At first the current rises steadily. But as the current grows, the filament gets hotter, and the line curves over: each extra volt adds less current.', 4], 'The resistance is V over I at each point. At two volts it is ten ohms; at six volts it is twenty ohms. The resistance of a metal filament increases as its temperature rises.', ['A diode is stranger still. Connected one way it lets current through once the p.d. passes about half a volt; reversed, it lets almost none through. It allows current in one direction only.', 1]],
    draw(r, S) {
      const c = C(), dio = S.b >= 3, k = S.b < 1 ? 0.2 : (1 - Math.cos(clamp(S.since(1) / 6) * Math.PI)) / 2, Vv = dio ? lerp(-2, 0.72, (1 - Math.cos(clamp(S.since(3) / 6) * Math.PI)) / 2) : lerp(0.3, 6, k), I = dio ? diodeI(Vv) : lampI(Vv);
      V.head(r, S, dio ? 'The diode' : 'The filament lamp', dio ? 'Current in one direction only' : 'Resistance rises as it heats');
      testCircuit(r, S, dio ? 'diode' : 'lamp', Math.max(0, I), Vv);
      if (!dio) { const G = V.graph(r, { x: 580, y: 420, w: 300, h: 240, xr: [0, 7], yr: [0, 0.4], xt: 1, yt: 0.1, xl: 'V / V', yl: 'I / A', yfmt: (v) => v.toFixed(1) }); G.draw(S.at(0, 0.8)); G.curve(lampI, 0, 6.5, { c: c.yellow, upto: Math.max(0.01, Vv) }); G.curve((v) => v / 20, 0, 7, { c: c.blue, dash: [5, 6], w: 1.5, a: 0.5 }); G.dot(Vv, I, { c: c.red }); const a2 = S.at(2, 0.6); if (a2 > 0) { G.guides(2, lampI(2), { a: a2 }); G.guides(6, lampI(6), { a: a2 }); G.text('10 Ω', 2.2, 0.15, { c: c.green, a: a2 }); G.text('20 Ω', 5.2, 0.33, { c: c.green, a: a2 }); } }
      else { const G = V.graph(r, { x: 600, y: 420, w: 300, h: 240, xr: [-2, 1], yr: [-0.05, 0.4], xt: 0.5, yt: 0.1, xl: 'V / V', yl: 'I / A', yfmt: (v) => v.toFixed(1), xfmt: (v) => v.toFixed(1) }); G.draw(S.at(3, 0.8)); G.curve((v) => Math.min(0.4, diodeI(v)), -2, 0.74, { c: c.green, upto: Vv }); G.dot(Vv, Math.min(0.4, I), { c: c.red }); }
    }
  };

  const wire = {
    say: ['The resistance of a metal wire depends on its shape.', 'Double the length of the wire, and its resistance doubles: the resistance is proportional to the length.', ['Double the cross-sectional area, a thicker wire, and the resistance halves: the resistance is inversely proportional to the area. A thick, short wire has a low resistance; a long, thin one a high resistance.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Length and thickness', 'R ∝ L, R ∝ 1/A');
      const row = (y, L, th, R, a) => { if (a <= 0) return; r.rr(100, y - th / 2, L, th, th / 2, { c: c.goldE, w: 1.5, fill: c.gold, fa: 0.6, a }); r.txt(`${R} Ω`, 120 + L, y, { size: 18, sans: true, c: c.yellow, a }); };
      row(170, 220, 8, 4, S.at(0, 0.6)); row(240, 440, 8, 8, S.at(1, 0.6)); row(330, 220, 16, 2, S.at(2, 0.6));
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('twice as long → twice the resistance', 100, 275, { size: 14, sans: true, c: c.greyB, a: a1 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('twice the area → half the resistance', 100, 370, { size: 14, sans: true, c: c.greyB, a: a2 });
      const G = V.graph(r, { x: 660, y: 420, w: 230, h: 230, xr: [0, 2.2], yr: [0, 10], xt: 0.5, yt: 2, xtl: 1, xl: 'L / m', yl: 'R / Ω' });
      G.draw(S.at(1, 0.8)); G.curve((L) => 4 * L, 0, 2.2, { c: c.yellow, p: S.at(1, 1.4, 0.6) }); G.curve((L) => 2 * L, 0, 2.2, { c: c.teal, p: S.at(2, 1.4, 0.6) }); if (S.b >= 2) G.text('thicker wire', 1.2, 1.4, { c: c.teal, a: S.at(2, 0.6, 1.2) });
    }
  };

  const exam = {
    say: ['An exam-style question. The p.d. across a filament lamp is increased. At two volts the current is zero point two zero amps; at six volts it is zero point three zero amps.', ['Calculate the resistance of the lamp at each p.d., and explain the difference. Pause and try.', 6], 'At two volts: two divided by zero point two, ten ohms. At six volts: six divided by zero point three, twenty ohms.', ['The larger current heats the filament more. The resistance of the metal increases with temperature, so the resistance doubles, and the I–V graph curves.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'The resistance of a lamp');
      const G = V.graph(r, { x: 100, y: 420, w: 360, h: 250, xr: [0, 7], yr: [0, 0.4], xt: 1, yt: 0.1, xl: 'V / V', yl: 'I / A', yfmt: (v) => v.toFixed(1) });
      G.draw(S.at(0, 0.8)); G.curve(lampI, 0, 6.5, { c: c.yellow, p: S.at(0, 1.6) }); G.dot(2, 0.2, { c: c.red, a: S.at(0, 0.6, 1) }); G.dot(6, 0.3, { c: c.red, a: S.at(0, 0.6, 1.4) });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(560, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 586, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'R = \\frac{2.0}{0.20} = 10\\ \\Omega', 700, 210, { size: 24 });
      V.eq(r, S, 2, 'R = \\frac{6.0}{0.30} = 20\\ \\Omega', 700, 290, { size: 24 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('hotter filament → greater resistance', 700, 370, { size: 16, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Resistance is V over I, in ohms, measured with an ammeter in series and a voltmeter in parallel.', 'A fixed resistor gives a straight line through the origin; a filament lamp curves because its resistance rises as it heats; a diode conducts in one direction only.', ['A wire’s resistance is proportional to its length and inversely proportional to its cross-sectional area.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Resistance');
      V.eq(r, S, 1, 'R = \\frac{V}{I}', 200, 200, { size: 34, box: [160, 84] });
      const a2 = S.at(2, 0.6); if (a2 > 0) { const G = V.graph(r, { x: 420, y: 330, w: 220, h: 170, xr: [0, 7], yr: [0, 0.4], grid: false, xl: 'V', yl: 'I', xtl: false, ytl: false }); G.draw(a2); G.curve((v) => v / 20, 0, 7, { c: c.blue, a: a2 }); G.curve(lampI, 0, 7, { c: c.yellow, a: a2 }); G.text('resistor', 4.3, 0.27, { c: c.blue, a: a2 }); G.text('lamp', 5.6, 0.36, { c: c.yellow, a: a2 }); }
      V.eq(r, S, 3, 'R \\propto L,\\quad R \\propto \\frac{1}{A}', 200, 400, { size: 24 });
    }
  };

  WL.vizDef('gcse-circuits', {
    hook: [hook], demo: false,
    plan: ['Resistance: R = V ÷ I', 'I–V graphs: resistor, filament lamp and diode', 'How length and thickness affect resistance'],
    chapters: [['Measuring resistance', [ohm]], ['I–V graphs', [lamp]], ['Length and area', [wire]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
