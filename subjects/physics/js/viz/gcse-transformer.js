/* Twistor visual lecture — Cambridge IGCSE 0625 4.5.6 The transformer and high-voltage transmission. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI, W = TAU * 0.6;

  /* turns of wire round a vertical limb (x1–x2) between y1 and y2; leads on the left (side −1) or right (side 1) */
  const coilV = (r, x1, x2, y1, y2, n, side, front, a = 1) => {
    const c = C(), p = (y2 - y1) / n, L = side < 0 ? x1 - 9 : x2 + 9, R = side < 0 ? x2 + 9 : x1 - 9;
    for (let i = 0; i < n; i++) { const y = y1 + p * (i + 0.5); if (front) r.line(L, y + p * 0.3, R, y - p * 0.3, { c: c.orange, w: 3, a }); else r.line(R, y - p * 0.3, L, y + p * 0.7, { c: c.orange, w: 2, a: 0.35 * a }); }
    return [[L, y1 + p * 0.8], [L, y2 + p * 0.2]];
  };
  /* the transformer: soft iron core, primary (np turns, left), secondary (ns turns, right), supply, load, field B (−1…1) */
  const XL = 300, XR = 620, YT = 175, YB = 435, T = 60;
  const xf = (r, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, np = o.np || 6, ns = o.ns || 6, B = o.B || 0;
    coilV(r, XL, XL + T, YT + T, YB - T, np, -1, false, a); coilV(r, XR - T, XR, YT + T, YB - T, ns, 1, false, a);
    [[XL, YT, XR - XL, T], [XL, YB - T, XR - XL, T], [XL, YT + T, T, YB - YT - 2 * T], [XR - T, YT + T, T, YB - YT - 2 * T]].forEach(([x, y, w, h]) => r.rect(x, y, w, h, { fill: '#4a515c', fa: 1, stroke: false, a }));
    r.rect(XL, YT, XR - XL, YB - YT, { c: c.greyB, w: 1.5, a }); r.rect(XL + T, YT + T, XR - XL - 2 * T, YB - YT - 2 * T, { c: c.greyB, w: 1.5, a });
    if (Math.abs(B) > 0.02) { const s = Math.sign(B), fa = Math.min(1, Math.abs(B)) * a, m = [[(XL + XR) / 2, YT + T / 2, 1, 0], [XR - T / 2, (YT + YB) / 2, 0, 1], [(XL + XR) / 2, YB - T / 2, -1, 0], [XL + T / 2, (YT + YB) / 2, 0, -1]];
      r.poly([[XL + T / 2, YT + T / 2], [XR - T / 2, YT + T / 2], [XR - T / 2, YB - T / 2], [XL + T / 2, YB - T / 2]], { c: c.blueA, w: 1.5, close: true, dash: [6, 6], a: 0.6 * fa });
      m.forEach(([x, y, dx, dy]) => r.arrow(x - dx * s * 12, y - dy * s * 12, x + dx * s * 12, y + dy * s * 12, { c: c.blueA, w: 3, head: 11, a: fa })); }
    const P = coilV(r, XL, XL + T, YT + T, YB - T, np, -1, true, a), Q = coilV(r, XR - T, XR, YT + T, YB - T, ns, 1, true, a);
    r.poly([P[0], [220, P[0][1]]], { c: c.greyB, w: 2, a }); r.poly([P[1], [220, P[1][1]]], { c: c.greyB, w: 2, a }); V.comp(r, o.dc ? 'battery' : 'supply', 220, P[0][1], 220, P[1][1], { a, c: c.ink });
    r.poly([Q[0], [720, Q[0][1]]], { c: c.greyB, w: 2, a }); r.poly([Q[1], [720, Q[1][1]]], { c: c.greyB, w: 2, a }); V.comp(r, 'lamp', 720, Q[0][1], 720, Q[1][1], { a, lit: o.lit || 0 });
    if (o.labels) { const la = o.labels; r.txt('primary coil', XL + T / 2, YB + 18, { size: 13, sans: true, align: 'center', c: c.orange, a: la }); r.txt('secondary coil', XR - T / 2, YB + 18, { size: 13, sans: true, align: 'center', c: c.orange, a: la }); r.txt('soft iron core', (XL + XR) / 2, YT - 14, { size: 13, sans: true, align: 'center', c: c.greyB, a: la }); r.txt(o.dc ? 'd.c. supply' : 'a.c. supply', 200, 160, { size: 13, sans: true, align: 'center', c: c.ink, a: la }); r.txt('output', 740, 160, { size: 13, sans: true, align: 'center', c: c.ink, a: la }); }
  };
  /* a small scrolling trace of f(t) over the last 2.5 s */
  const trace = (r, x, f, t, col, name, a = 1, yr = 2.4) => { const c = C(), G = V.graph(r, { x, y: 455, w: 150, h: 56, xr: [0, 2.5], yr: [-yr, yr], xl: 't', yl: name, grid: false }); G.draw(a); G.curve((u) => f(t - 2.5 + u), 0, 2.5, { c: col, w: 2, a, n: 140 }); G.dot(2.5, f(t), { r: 4, c: col, a }); };

  const hook = {
    say: ['A power station generates electricity at about twenty-five thousand volts. Cables across the country carry it at up to four hundred thousand volts. Your home uses two hundred and thirty.', ['Something changes the voltage up, and then back down, without wasting much energy. That something is the transformer.', 1]],
    draw(r, S) {
      const c = C(), items = [[120, 'power station', '25 kV', c.ink], [300, 'step-up', '', c.orange], [480, 'transmission lines', '400 kV', c.yellow], [660, 'step-down', '', c.orange], [840, 'home', '230 V', c.green]];
      V.head(r, S, 'Transformers · 0625 4.5.6', 'Changing the voltage');
      r.line(120, 290, 840, 290, { c: c.greyB, w: 2 }); V.flow(r, [[120, 290], [840, 290]], S.w, { speed: 70, gap: 30 });
      items.forEach(([x, name, v, col], i) => {
        const a = S.at(0, 0.6, i * 0.9); if (a <= 0) return;
        if (name.startsWith('step')) { r.rect(x - 26, 262, 52, 56, { fill: '#4a515c', fa: 1, c: c.greyB, w: 1.5, a }); r.rect(x - 12, 276, 24, 28, { fill: '#0d1118', fa: 1, c: c.greyB, w: 1.5, a }); [[-26, -14], [14, 26]].forEach(([u0, u1]) => { for (let k = 0; k < 4; k++) r.line(x + u0 - 3, 268 + k * 13, x + u1 + 3, 274 + k * 13, { c: c.orange, w: 2, a }); }); }
        else r.rr(x - 50, 262, 100, 56, 10, { fill: '#0d1118', fa: 1, c: col, w: 2, a });
        r.txt(name, x, 340, { size: 14, sans: true, align: 'center', c: c.greyB, a }); if (v) r.txt(v, x, 291, { size: 18, sans: true, align: 'center', c: col, a });
      });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('transformers change the voltage', 480, 410, { size: 18, sans: true, align: 'center', c: c.orange, a: a1 });
    }
  };

  const structure = {
    say: ['A transformer is two coils of wire wound on the same soft iron core. The primary coil is connected to an alternating supply; the secondary coil is connected to the output.', 'The alternating current in the primary makes an alternating magnetic field. The iron core carries this changing field round, through the secondary coil.', ['So the field linking the secondary keeps changing, and an alternating e.m.f. is induced in it. There is no electrical connection between the two coils at all: the energy crosses through the magnetic field.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, on = S.at(1, 0.8), Vp = (u) => Math.sin(W * u), Vs = (u) => on * Math.sin(W * u);
      V.head(r, S, 'Inside a transformer', 'Two coils, one iron core');
      xf(r, { B: -on * Math.cos(W * t), lit: Math.abs(Vs(t)), labels: S.at(0, 0.6, 1) });
      trace(r, 50, Vp, t, c.yellow, 'input p.d.'); if (S.at(2, 0.6) > 0) trace(r, 765, Vs, t, c.green, 'output p.d.', S.at(2, 0.6));
      const a1 = S.at(1, 0.6, 1); if (a1 > 0) r.txt('changing field in the core', 460, 305, { size: 13, sans: true, align: 'center', c: c.blueA, a: a1 });
    }
  };

  const dc = {
    say: ['Why must the supply be alternating? Connect a steady, direct current instead.', 'The core is magnetised, but its field is constant. A steady field induces nothing, so the output is zero, apart from a brief kick at the moment the current is switched on.', ['A transformer only works with alternating current, because only a changing field induces an e.m.f. in the secondary.', 1]],
    draw(r, S) {
      const c = C(), t = S.t, ton = (S.B[1] == null ? 1e9 : S.B[1]) + 1, B = t > ton ? 1 - Math.exp(-(t - ton) / 0.12) : 0, Vs = (u) => (u > ton ? 1.8 * Math.exp(-(u - ton) / 0.12) : 0), Vp = (u) => (u > ton ? 1 : 0);
      V.head(r, S, 'Why not d.c.?', 'A steady field induces nothing');
      xf(r, { dc: true, B, lit: Math.min(1, Vs(t)), labels: S.at(0, 0.6, 1) });
      trace(r, 50, Vp, t, c.yellow, 'input p.d.'); trace(r, 765, Vs, t, c.green, 'output p.d.');
      r.txt(t > ton + 0.6 ? 'constant field: no output' : t > ton ? 'switch-on: a brief kick' : 'switched off', 460, 305, { size: 13, sans: true, align: 'center', c: t > ton + 0.6 ? c.red : c.greyB });
    }
  };

  const ratio = {
    say: ['The output voltage depends on the numbers of turns. The ratio of the voltages equals the ratio of the turns: V p over V s equals N p over N s.', 'With more turns on the secondary than on the primary, the voltage is stepped up. This is a step-up transformer: twice the turns, twice the voltage.', 'With fewer turns on the secondary, the voltage is stepped down. One thousand turns on the primary and fifty on the secondary turn two hundred and thirty volts into eleven point five volts.', ['Every turn of the secondary sits in the same changing field, so each turn gets the same small e.m.f. More turns, more volts.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, down = S.b >= 2, np = down ? 8 : 4, ns = down ? 2 : 8, k = ns / np;
      V.head(r, S, 'The turns ratio', 'Step-up and step-down');
      xf(r, { np, ns, B: -Math.cos(W * t), lit: Math.min(1, Math.abs(k * Math.sin(W * t)) / 2), labels: 0 });
      r.txt(`${np} turns`, XL + T / 2, YB + 18, { size: 14, sans: true, align: 'center', c: c.orange }); r.txt(`${ns} turns`, XR - T / 2, YB + 18, { size: 14, sans: true, align: 'center', c: c.orange });
      trace(r, 50, (u) => Math.sin(W * u), t, c.yellow, 'input p.d.'); trace(r, 765, (u) => k * Math.sin(W * u), t, c.green, 'output p.d.');
      V.eq(r, S, 0, '\\frac{V_p}{V_s} = \\frac{N_p}{N_s}', 460, 120, { size: 26, out: 2 });
      const a1 = S.at(1, 0.6) * (1 - S.at(2, 0.5)); if (a1 > 0) r.txt('step-up: output ×2', 460, 305, { size: 15, sans: true, align: 'center', c: c.green, a: a1 });
      V.eq(r, S, 2, 'V_s = 230 \\times \\frac{50}{1000} = 11.5\\ \\text{V}', 460, 120, { size: 24, c: WL.C.green });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('step-down: output ÷4', 460, 305, { size: 15, sans: true, align: 'center', c: c.green, a: a2 });
    }
  };

  /* power as a rectangle: height = p.d. (1 px per volt), width = current (40 px per amp) */
  const power = {
    say: ['An ideal transformer wastes no energy, so the power going in equals the power coming out: V p times I p equals V s times I s.', 'Draw each power as a rectangle, with the p.d. as its height and the current as its width. Stepping the p.d. down by ten makes the current ten times bigger: the rectangle changes shape, but its area stays the same.', ['So a transformer giving twenty-four volts at five amps, from a two hundred and forty volt supply, draws only zero point five amps from the mains. Step the voltage up, and the current steps down.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.8), a2 = S.at(1, 1.2, 1.4);
      V.head(r, S, 'Power in, power out', 'V × I stays the same');
      V.eq(r, S, 0, 'V_p I_p = V_s I_s', 480, 130, { size: 28 });
      if (a1 > 0) { r.rect(200, 420 - 240 * a1, 20, 240 * a1, { fill: c.yellow, fa: 0.5, c: c.yellow, w: 1.5 }); r.txt('240 V', 186, 300, { size: 14, sans: true, align: 'right', c: c.yellow, a: a1 }); r.txt('0.5 A', 210, 440, { size: 14, sans: true, align: 'center', c: c.yellow, a: a1 }); r.txt('input: 120 W', 210, 166, { size: 14, sans: true, align: 'center', c: c.yellow, a: a1 }); }
      if (a2 > 0) { r.rect(440, 420 - 24 * a2, 200 * a2, 24 * a2, { fill: c.green, fa: 0.5, c: c.green, w: 1.5 }); r.txt('24 V', 426, 408, { size: 14, sans: true, align: 'right', c: c.green, a: a2 }); r.txt('5.0 A', 540, 440, { size: 14, sans: true, align: 'center', c: c.green, a: a2 }); r.txt('output: 120 W', 540, 370, { size: 14, sans: true, align: 'center', c: c.green, a: a2 }); r.txt('same area', 330, 300, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 }); }
      V.eq(r, S, 2, '240 \\times I_p = 24 \\times 5.0', 780, 250, { size: 22 });
      V.eq(r, S, 2, 'I_p = 0.50\\ \\text{A}', 780, 320, { size: 24, c: WL.C.green });
    }
  };

  const transmission = {
    say: ['Electricity travels across the country through long cables. The cables have resistance, so the current heats them and wastes power: the power lost is I squared R.', 'For the same power, a higher voltage means a smaller current. Transmit at four hundred thousand volts instead of twenty-five thousand, and the current is sixteen times smaller.', 'Because the power lost depends on the current squared, it falls by sixteen squared: two hundred and fifty-six times less power is wasted as heat.', ['So transformers step the voltage up at the power station and down again near our homes. Smaller currents also allow thinner, cheaper cables.', 1]],
    draw(r, S) {
      const c = C(), hi = S.b >= 1 ? ease(S.since(1) / 1.5) : 0, I = lerp(16, 1, hi), heat = (I * I) / 256;
      V.head(r, S, 'High-voltage transmission', 'Less current, far less heat');
      r.rr(70, 240, 100, 80, 10, { fill: '#0d1118', fa: 1, c: c.ink, w: 2 }); r.txt('power station', 120, 340, { size: 13, sans: true, align: 'center', c: c.greyB });
      r.rr(790, 240, 100, 80, 10, { fill: '#0d1118', fa: 1, c: c.green, w: 2 }); r.txt('town', 840, 340, { size: 13, sans: true, align: 'center', c: c.greyB });
      if (heat > 0.02) for (let x = 190; x <= 770; x += 40) r.glow(x, 270, 22 + 26 * heat, c.red, 0.5 * heat);
      r.line(170, 270, 790, 270, { c: heat > 0.3 ? c.orange : c.greyB, w: 3 }); r.line(170, 290, 790, 290, { c: heat > 0.3 ? c.orange : c.greyB, w: 3 });
      V.flow(r, [[170, 270], [790, 270]], S.w, { speed: 12 + 6 * I, gap: 120 / Math.sqrt(I) + 14 });
      V.readout(r, 350, 118, [['power sent', '400 MW', '', c.ink], ['p.d.', hi > 0.5 ? '400 kV' : '25 kV', '', c.yellow], ['current', `${I.toFixed(I < 10 ? 1 : 0)} kA`, '', c.blueA]], { w: 250, a: S.at(0, 0.6) });
      V.eq(r, S, 0, 'P_{\\text{lost}} = I^2 R', 780, 160, { size: 24 });
      const a2 = S.at(2, 0.8); if (a2 > 0) V.bars(r, 330, 440, [['25 kV', 256, c.red], ['400 kV', 1, c.green]], { max: 256, h: 120, bw: 70, gap: 90, a: a2, fmt: (v) => `${v}`, ls: 13 });
      if (a2 > 0) r.txt('power lost (relative)', 600, 400, { size: 13, sans: true, c: c.greyB, a: a2 });
    }
  };

  const exam = {
    say: ['An exam-style question. A transformer has two thousand turns on its primary coil and one hundred turns on its secondary. The input is two hundred and thirty volts.', ['Calculate the output voltage. The output current is two point zero amps: calculate the input current, assuming the transformer is one hundred percent efficient. Pause and try.', 6], 'Use the turns ratio: V s equals two hundred and thirty times one hundred over two thousand, which is eleven point five volts.', ['Then power in equals power out: two hundred and thirty times I p equals eleven point five times two point zero, so I p is zero point one zero amps.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Turns, p.d.s and currents');
      const bumps = (x, y1, y2, n, dir) => { const d = (y2 - y1) / n, pts = []; for (let i = 0; i < n; i++) for (let j = 0; j <= 10; j++) { const ph = (j / 10) * Math.PI; pts.push([x + dir * (d / 2) * Math.sin(ph), y1 + d * i + (d / 2) * (1 - Math.cos(ph))]); } r.poly(pts, { c: c.orange, w: 2.5 }); };
      bumps(205, 200, 380, 8, 1); bumps(285, 250, 330, 3, -1); r.line(238, 190, 238, 390, { c: c.greyB, w: 2.5 }); r.line(252, 190, 252, 390, { c: c.greyB, w: 2.5 });
      r.poly([[205, 200], [140, 200], [140, 380], [205, 380]], { c: c.greyB, w: 2 }); r.poly([[285, 250], [350, 250], [350, 330], [285, 330]], { c: c.greyB, w: 2 });
      r.txt('2000 turns', 140, 410, { size: 14, sans: true, align: 'center', c: c.orange }); r.txt('230 V a.c.', 140, 432, { size: 14, sans: true, align: 'center', c: c.yellow });
      r.txt('100 turns', 350, 410, { size: 14, sans: true, align: 'center', c: c.orange }); r.txt('output 2.0 A', 350, 432, { size: 14, sans: true, align: 'center', c: c.green });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(500, 160, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 526, 161, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'V_s = 230 \\times \\frac{100}{2000} = 11.5\\ \\text{V}', 670, 240, { size: 23 });
      V.eq(r, S, 3, 'I_p = \\frac{11.5 \\times 2.0}{230} = 0.10\\ \\text{A}', 670, 340, { size: 23, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A transformer is two coils on a soft iron core. An alternating current in the primary makes a changing field, which induces an alternating e.m.f. in the secondary. It does not work with d.c.', 'The turns ratio sets the voltage, V p over V s equals N p over N s; and for an ideal transformer, V p I p equals V s I s.', ['Electricity is transmitted at high voltage so that the current is small, because the power wasted in the cables is I squared R.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.8);
      V.head(r, S, 'Summary', 'Transformers');
      if (a1 > 0) { r.rect(120, 190, 200, 170, { c: c.greyB, w: 14, a: a1 * 0.6 }); for (let k = 0; k < 6; k++) r.line(106, 222 + k * 20, 134, 214 + k * 20, { c: c.orange, w: 3, a: a1 }); for (let k = 0; k < 3; k++) r.line(334, 242 + k * 34, 306, 234 + k * 34, { c: c.orange, w: 3, a: a1 }); r.txt('a.c. only', 220, 390, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      V.eq(r, S, 2, '\\frac{V_p}{V_s} = \\frac{N_p}{N_s}', 560, 200, { size: 26, box: [200, 80] });
      V.eq(r, S, 2, 'V_p I_p = V_s I_s', 560, 300, { size: 24 });
      V.eq(r, S, 3, 'P_{\\text{lost}} = I^2 R', 560, 390, { size: 24, c: WL.C.yellow });
    }
  };

  WL.vizDef('gcse-transformer', {
    hook: [hook], demo: false,
    plan: ['How a transformer works', 'Why it needs a.c.', 'The turns ratio: step-up and step-down', 'Power in, power out', 'Why electricity is sent at high voltage'],
    chapters: [['How it works', [structure, dc]], ['The turns ratio', [ratio]], ['Power in, power out', [power]], ['High-voltage transmission', [transmission]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
