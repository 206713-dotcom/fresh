/* Twistor visual lecture — Cambridge 9702 9.3: resistance, I–V characteristics, Ohm's law, resistivity, LDRs and thermistors. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;

  const lampI = (v) => v / (4 + (20 / 12) * Math.abs(v));   /* filament lamp: R = 4 Ω cold, rising to 24 Ω (0.5 A) at 12 V */
  const diodeI = (v) => 8 * Math.log(1 + Math.exp((v - 0.6) / 0.03));   /* mA, illustrative: negligible below ~0.5 V, then steep */

  const hook = {
    say: ['Connect a lamp to a variable supply. At two volts it takes about a quarter of an ampere. At twelve volts, six times the voltage, the current is less than twice as large.', ['So the lamp’s resistance is not constant: it rises as the filament heats up. This lecture is about resistance: how to define it, how to read it from graphs, and what decides it.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 140, y: 430, w: 440, h: 280, xr: [0, 12], yr: [0, 0.6], xt: 2, yt: 0.1, xl: 'V / V', yl: 'I / A', grid: true, yfmt: (v) => v.toFixed(1) }), ga = S.at(0, 0.8), v = 12 * ((S.w * 0.08) % 1);
      V.head(r, S, 'Resistance · 9702 9.3', 'Six times the voltage, not six times the current');
      G.draw(ga); G.curve(lampI, 0, 12, { c: c.yellow, w: 3, a: ga, upto: Math.max(0.01, v) }); G.dot(v, lampI(v), { r: 6, c: c.yellow, a: ga });
      V.readout(r, 640, 160, [['V', v.toFixed(1), 'V'], ['I', lampI(v).toFixed(2), 'A'], ['R = V / I', v > 0.2 ? (v / lampI(v)).toFixed(1) : '—', 'Ω', c.yellow]], { w: 230, a: ga });
      V.comp(r, 'lamp', 700, 340, 820, 340, { lit: clamp(v / 12) });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('hotter filament → higher resistance', 755, 410, { size: 15, sans: true, align: 'center', c: c.orange, a: a1 });
    }
  };

  /* R = V/I at a point: the chord from the origin, not the tangent */
  const define = {
    say: ['Resistance is defined as potential difference divided by current: R equals V over I. Its unit is the ohm: one volt per ampere.', 'On a current–voltage graph, read the resistance at a point as V over I for that point: the slope of the straight line from the origin to the point is one over R.', ['It is not the gradient of the tangent there. For the lamp at eight volts, V over I is about seventeen ohms; one over the tangent’s gradient would give seventy-five ohms, which is wrong.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 120, y: 430, w: 440, h: 280, xr: [0, 12], yr: [0, 0.6], xt: 2, yt: 0.1, xl: 'V / V', yl: 'I / A', grid: true, yfmt: (v) => v.toFixed(1) }), v0 = 8, i0 = lampI(v0), sl = (lampI(v0 + 0.01) - lampI(v0 - 0.01)) / 0.02;
      V.head(r, S, 'Defining resistance', 'R = V / I');
      G.draw(1); G.curve(lampI, 0, 12, { c: c.yellow, w: 3 });
      V.eq(r, S, 0, 'R = \\frac{V}{I}', 760, 170, { size: 30 });
      const a1 = S.at(1, 0.6); if (a1 > 0) { G.dot(v0, i0, { r: 6, c: c.green, a: a1 }); r.line(G.X(0), G.Y(0), G.X(v0), G.Y(i0), { c: c.green, w: 2.5, a: a1 }); r.line(G.X(v0), G.Y(i0), G.X(v0), G.Y(0), { c: c.green, w: 1, dash: [4, 4], a: a1 }); r.line(G.X(v0), G.Y(i0), G.X(0), G.Y(i0), { c: c.green, w: 1, dash: [4, 4], a: a1 }); r.txt(`R = ${v0} / ${i0.toFixed(3)} = ${(v0 / i0).toFixed(0)} Ω`, 760, 250, { size: 16, sans: true, align: 'center', c: c.green, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.line(G.X(v0 - 5), G.Y(i0 - 5 * sl), G.X(Math.min(12, v0 + 4)), G.Y(i0 + Math.min(4, 12 - v0) * sl), { c: c.red, w: 2, dash: [7, 5], a: a2 }); r.txt('tangent: NOT 1/R', 760, 300, { size: 16, sans: true, align: 'center', c: c.red, a: a2 }); r.txt(`(1 / gradient = ${(1 / sl).toFixed(0)} Ω, wrong)`, 760, 326, { size: 13, sans: true, align: 'center', c: c.red, a: a2 }); }
    }
  };

  /* three I–V characteristics */
  const iv = {
    say: ['Three components, three characteristic shapes. A metal wire at constant temperature gives a straight line through the origin: current proportional to voltage. That is Ohm’s law, and such a conductor is ohmic.', 'A filament lamp curves over, the same way in both directions: as the current grows, the filament gets hotter, its metal ions vibrate more, the free electrons collide with them more often, and the resistance rises.', ['A semiconductor diode lets almost no current through in reverse. Forwards, it conducts only once the voltage passes about point six volts, then the current rises very steeply.', 1]],
    draw(r, S) {
      const c = C(), mk = (x, xr, yr, f, col, a, title, yl) => { const G = V.graph(r, { x, y: 300, w: 230, h: 130, xr, yr, xl: 'V', yl: yl || 'I', grid: false }); G.draw(a); G.curve(f, xr[0], xr[1], { c: col, w: 3, a, n: 300 }); r.txt(title, x + 115, 360, { size: 15, sans: true, align: 'center', c: col, a }); };
      V.head(r, S, 'I–V characteristics', 'Resistor, lamp, diode');
      mk(60, [-12, 12], [-0.6, 0.6], (v) => v / 24, c.blue, S.at(0, 0.6), 'metal wire (constant T)');
      mk(360, [-12, 12], [-0.6, 0.6], lampI, c.yellow, S.at(1, 0.6), 'filament lamp');
      mk(660, [-1, 1], [-20, 140], (v) => (v < 0 ? -0.0001 : diodeI(v)), c.green, S.at(2, 0.6), 'diode');
      const a2 = S.at(2, 0.6, 1); if (a2 > 0) r.txt('≈ 0.6 V', 660 + 115 * (1 + 0.62) - 6, 318, { size: 13, sans: true, align: 'center', c: c.green, a: a2 });
      const a1 = S.at(1, 0.6, 2); if (a1 > 0) r.txt('I ∝ V  ↔  ohmic', 175, 400, { size: 14, sans: true, align: 'center', c: c.blue, a: a1 });
      const a3 = S.at(1, 0.6, 4); if (a3 > 0) r.txt('hotter → more collisions → R rises', 475, 400, { size: 14, sans: true, align: 'center', c: c.yellow, a: a3 });
      const a4 = S.at(2, 0.6, 2); if (a4 > 0) r.txt('reverse: tiny current', 775, 400, { size: 14, sans: true, align: 'center', c: c.green, a: a4 });
    }
  };

  /* resistivity: R = ρL/A */
  const resistivity = {
    say: ['What decides the resistance of a wire? Its length, its cross-sectional area, and the material. R equals rho L over A, where rho is the resistivity, a property of the material, in ohm metres.', 'Double the length and the resistance doubles: the electrons must make their way through twice as much metal.', ['Double the cross-sectional area and the resistance halves: twice as many paths side by side. A thick, short wire has a low resistance; a long, thin one a high resistance.', 1]],
    draw(r, S) {
      const c = C(), Lf = S.b >= 1 ? lerp(1, 2, ease(clamp(S.since(1) / 2))) : 1, Af = S.b >= 2 ? lerp(1, 2, ease(clamp(S.since(2) / 2))) : 1, x0 = 120, L = 260 * Lf, h = 36 * Math.sqrt(Af), y = 260, R = (1.7e-8 * (0.5 * Lf)) / (1e-7 * Af);
      V.head(r, S, 'Resistivity', 'R = ρL / A');
      r.rr(x0, y - h / 2, L, h, h / 2, { fill: c.orange, fa: 0.35, c: c.orange, w: 2 }); r.ctx.save(); r.ctx.beginPath(); r.ctx.ellipse(x0 + L, y, h / 5, h / 2, 0, 0, Math.PI * 2); r.ctx.fillStyle = 'rgba(240,172,95,0.5)'; r.ctx.fill(); r.ctx.restore();
      r.arrow(x0, y + h / 2 + 24, x0 + L, y + h / 2 + 24, { c: c.greyB, w: 1.2, head: 7, both: true }); r.txt(`L = ${(0.5 * Lf).toFixed(2)} m`, x0 + L / 2, y + h / 2 + 42, { size: 14, sans: true, align: 'center', c: c.greyB }); r.txt(`A = ${(1.0 * Af).toFixed(1)} × 10⁻⁷ m²`, x0 + L + 30, y - h / 2 - 14, { size: 14, sans: true, c: c.greyB });
      V.readout(r, 650, 330, [['copper, ρ', '1.7 × 10⁻⁸', 'Ω m'], ['R = ρL/A', R.toFixed(3), 'Ω', c.yellow]], { w: 250 });
      V.eq(r, S, 0, 'R = \\frac{\\rho L}{A}', 760, 170, { size: 32, c: WL.C.yellow });
    }
  };

  /* light-dependent resistor and NTC thermistor */
  const sensors = {
    say: ['Two components are designed so their resistance changes with the surroundings. In a light-dependent resistor, the resistance falls as the light intensity increases.', 'In a negative temperature coefficient thermistor, the resistance falls as the temperature rises: very steeply, from about thirty kilohms at zero degrees to about one kilohm at a hundred.', ['Both are made of semiconductors. Light or heat releases more charge carriers: n in I equals n A v q goes up, so the resistance goes down. The opposite of a metal wire, whose resistance rises with temperature.', 1]],
    draw(r, S) {
      const c = C(), G1 = V.graph(r, { x: 100, y: 410, w: 320, h: 220, xr: [0, 100], yr: [0, 12], xt: 20, yt: 4, xl: 'light intensity', yl: 'R / kΩ', grid: true }), G2 = V.graph(r, { x: 560, y: 410, w: 320, h: 220, xr: [0, 100], yr: [0, 32], xt: 20, yt: 10, xl: 'θ / °C', yl: 'R / kΩ', grid: true }), a0 = S.at(0, 0.6), a1 = S.at(1, 0.6);
      V.head(r, S, 'LDRs and thermistors', 'Resistance that responds');
      G1.draw(a0); if (a0 > 0) { G1.curve((x) => 10 / (1 + x / 8), 0, 100, { c: c.yellow, w: 3, a: a0 }); r.txt('LDR', 260, 160, { size: 16, sans: true, align: 'center', c: c.yellow, a: a0 }); }
      G2.draw(a1); if (a1 > 0) { G2.curve((th) => 10 * Math.exp(3500 * (1 / (th + 273) - 1 / 298)), 0, 100, { c: c.red, w: 3, a: a1 }); r.txt('NTC thermistor', 720, 160, { size: 16, sans: true, align: 'center', c: c.red, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('semiconductor: more light or heat → more charge carriers (n↑) → R↓', 480, 462, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  const exam = {
    say: ['An exam-style question. A nichrome wire is point eight zero metres long and has a diameter of point four zero millimetres. The resistivity of nichrome is one point one times ten to the minus six ohm metres.', ['Calculate the resistance of the wire, and the current when a potential difference of three point zero volts is applied. Pause and try.', 6], 'The cross-sectional area is pi r squared: pi times point two zero times ten to the minus three, squared, one point two six times ten to the minus seven square metres. R equals rho L over A: seven point zero ohms.', ['The current: three point zero over seven point zero, point four three amperes.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A nichrome wire');
      r.rr(110, 236, 340, 14, 7, { fill: c.orange, fa: 0.4, c: c.orange, w: 1.5 }); r.txt('L = 0.80 m,  d = 0.40 mm,  ρ = 1.1 × 10⁻⁶ Ω m', 280, 290, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(600, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 626, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'A = \\pi(0.20\\times10^{-3})^{2} = 1.26\\times10^{-7}\\ \\text{m}^{2}', 680, 220, { size: 18 });
      V.eq(r, S, 2, 'R = \\frac{\\rho L}{A} = \\frac{1.1\\times10^{-6}\\times0.80}{1.26\\times10^{-7}} = 7.0\\ \\Omega', 680, 290, { size: 18, dl: 2 });
      V.eq(r, S, 3, 'I = \\frac{V}{R} = \\frac{3.0}{7.0} = 0.43\\ \\text{A}', 680, 370, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Resistance is V over I, read from a graph as V over I at a point, not from the tangent. Ohm’s law: for a metal at constant temperature, I is proportional to V.', 'A filament lamp’s resistance rises with temperature; a diode conducts in one direction above about point six volts.', ['Resistance depends on the wire: R equals rho L over A. LDR and NTC thermistor resistances fall with more light, or higher temperature.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Resistance');
      V.eq(r, S, 1, 'R = \\frac{V}{I}', 300, 200, { size: 30 });
      V.eq(r, S, 3, 'R = \\frac{\\rho L}{A}', 660, 200, { size: 30, box: [220, 90] });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('wire: straight line  ·  lamp: curves over  ·  diode: one way, above ≈ 0.6 V', 480, 320, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('LDR: more light → lower R      NTC thermistor: hotter → lower R', 480, 380, { size: 16, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  WL.vizDef('al-resistivity', {
    hook: [hook], demo: false,
    plan: ['Defining resistance', 'I–V characteristics and Ohm’s law', 'Resistivity', 'LDRs and thermistors'],
    chapters: [['Resistance', [define, iv]], ['Resistivity', [resistivity]], ['Sensors', [sensors]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
