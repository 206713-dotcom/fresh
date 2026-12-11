/* Twistor visual lecture — Cambridge 9702 14: thermal equilibrium, temperature scales, specific heat capacity and specific latent heat. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const P = (() => { const R = rng(4), o = []; for (let i = 0; i < 60; i++) o.push([R(), R(), R() * 6.28, R() * 6.28, 0.6 + R()]); return o; })();
  /* jiggling particles in a box: amplitude grows with temperature */
  const box = (r, x, y, w, h, T, t, col, a = 1) => { const c = C(), amp = 2 + 0.09 * T, sp = 3 + 0.12 * T; r.rect(x, y, w, h, { fill: col, fa: 0.12, c: col, w: 2, a }); P.slice(0, 30).forEach(([u, v, p, q, k]) => { r.dot(x + 10 + u * (w - 20) + amp * Math.sin(sp * k * t + p), y + 10 + v * (h - 20) + amp * Math.cos(sp * 1.3 * k * t + q), { r: 3.2, c: col, a }); }); };
  const tcol = (T) => { const c = C(); return T > 50 ? c.red : T > 30 ? c.orange : c.blueA; };

  const hook = {
    say: ['On a cool morning, a metal bench feels much colder than a wooden one beside it. Yet a thermometer says they are at exactly the same temperature.', ['Your hand is not a thermometer: it senses how fast energy flows out of it, and metal conducts energy away much faster. Temperature and thermal energy are different things. This lecture is about what temperature really measures, and how much energy it takes to change it.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Temperature · 9702 14', 'Same temperature, different feel');
      box(r, 120, 200, 280, 160, 15, t, c.greyB); r.txt('metal bench: 15 °C', 260, 390, { size: 15, sans: true, align: 'center', c: c.greyB });
      box(r, 560, 200, 280, 160, 15, t, c.gold); r.txt('wooden bench: 15 °C', 700, 390, { size: 15, sans: true, align: 'center', c: c.gold });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.arrow(260, 180, 260, 120, { c: c.red, w: 6, head: 16, a: a1 }); r.arrow(700, 180, 700, 150, { c: c.red, w: 2.5, head: 10, a: a1 }); r.txt('fast energy flow from your hand', 260, 450, { size: 14, sans: true, align: 'center', c: c.red, a: a1 }); r.txt('slow energy flow', 700, 450, { size: 14, sans: true, align: 'center', c: c.red, a: a1 }); }
    }
  };

  /* thermal equilibrium: energy flows hot → cold until temperatures are equal */
  const equilibrium = {
    say: ['Put a hot object in contact with a cold one. Energy flows by heating from the hotter to the colder: the fast-jiggling particles of the hot one pass energy on to the slower ones of the cold one.', 'The hot object cools, the cold one warms, and the flow slows as the difference shrinks. When their temperatures are equal, there is no net flow of energy: they are in thermal equilibrium.', ['So temperature tells us the direction thermal energy will flow. Two objects at the same temperature, in contact, exchange no net energy, whatever their sizes or materials.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, tt = S.b >= 1 ? S.since(1) : 0, k = 0.35, Teq = 40, TA = Teq + 40 * Math.exp(-k * tt), TB = Teq - 40 * Math.exp(-k * tt);
      V.head(r, S, 'Thermal equilibrium', 'No net energy flow');
      box(r, 120, 180, 240, 160, TA, t, tcol(TA)); box(r, 360, 180, 240, 160, TB, t, tcol(TB));
      r.txt(`${TA.toFixed(0)} °C`, 240, 365, { size: 16, sans: true, align: 'center', c: tcol(TA) }); r.txt(`${TB.toFixed(0)} °C`, 480, 365, { size: 16, sans: true, align: 'center', c: tcol(TB) });
      const flow = (TA - TB) / 80; if (flow > 0.03) r.arrow(320, 160, 400, 160, { c: c.red, w: 1 + 7 * flow, head: 8 + 8 * flow }); r.txt(flow > 0.03 ? 'energy flows hot → cold' : 'no net flow', 360, 135, { size: 14, sans: true, align: 'center', c: flow > 0.03 ? c.red : c.green });
      const G = V.graph(r, { x: 660, y: 400, w: 240, h: 200, xr: [0, 12], yr: [0, 90], xl: 't', yl: 'θ / °C', grid: false, yt: 20 }), a1 = S.at(1, 0.6); G.draw(a1);
      if (a1 > 0) { G.curve((x) => Teq + 40 * Math.exp(-k * x), 0, 12, { upto: Math.min(12, tt), c: c.red, w: 2.5, a: a1 }); G.curve((x) => Teq - 40 * Math.exp(-k * x), 0, 12, { upto: Math.min(12, tt), c: c.blueA, w: 2.5, a: a1 }); }
    }
  };

  /* thermometric properties; thermometers agree only at their fixed points */
  const scales = {
    say: ['A thermometer uses a property that changes with temperature: the length of a liquid column, the resistance of a metal wire, the e.m.f. of a thermocouple, the pressure of a gas at constant volume.', 'Calibrate two different thermometers at the same two fixed points, the ice point and the steam point, and assume each property changes linearly between them. They agree at both fixed points, but in between they can disagree, because the properties do not change in exactly the same way.', ['That is why physics needs a scale that does not depend on any particular substance: the thermodynamic, or kelvin, scale.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 140, y: 420, w: 420, h: 270, xr: [0, 100], yr: [0, 1], xt: 20, xl: 'true θ / °C', yl: 'property', grid: true }), a1 = S.at(1, 0.6);
      V.head(r, S, 'Thermometric properties', 'Thermometers can disagree');
      const pA = (x) => x / 100, pB = (x) => (Math.exp(x / 60) - 1) / (Math.exp(100 / 60) - 1);
      G.draw(1); G.curve(pA, 0, 100, { c: c.blue, w: 2.5 }); r.txt('liquid column (≈ linear)', G.X(58), G.Y(0.62) - 18, { size: 13, sans: true, align: 'right', c: c.blueA });
      if (a1 > 0) { G.curve(pB, 0, 100, { c: c.orange, w: 2.5, a: a1 }); r.txt('thermistor-like (curved)', G.X(70), G.Y(0.38) + 20, { size: 13, sans: true, c: c.orange, a: a1 }); [0, 100].forEach((x) => G.dot(x, pA(x), { r: 6, c: c.green, a: a1 })); const x0 = 50, yB = pB(x0); r.line(G.X(x0), G.Y(yB), G.X(100 * yB), G.Y(yB), { c: c.orange, w: 1, dash: [4, 4], a: a1 }); r.txt(`reads ${(100 * yB).toFixed(0)} °C at a true 50 °C`, 760, 300, { size: 15, sans: true, align: 'center', c: c.orange, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('so we need a scale independent', 760, 360, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 }); r.txt('of any substance: the kelvin scale', 760, 382, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 }); }
      r.txt('ice point', G.X(0), G.Y(0) + 34, { size: 12, sans: true, align: 'center', c: c.green }); r.txt('steam point', G.X(100), G.Y(0) + 34, { size: 12, sans: true, align: 'center', c: c.green });
    }
  };

  /* absolute zero: gas pressure at constant volume extrapolates to −273.15 °C */
  const absolute = {
    say: ['Heat a fixed volume of gas and its pressure rises in a straight line. Do it with different gases, or different amounts: the lines have different slopes, but extend them backwards and they all meet the axis at the same temperature: minus two hundred and seventy-three point one five degrees Celsius.', 'That temperature is absolute zero, the zero of the thermodynamic scale: zero kelvin. It is the temperature at which a substance has minimum internal energy; nothing can be colder.', ['To convert: T in kelvin equals theta in degrees Celsius plus two hundred and seventy-three point one five. A change of one kelvin is the same size as a change of one degree Celsius.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 120, y: 420, w: 560, h: 270, xr: [-300, 100], yr: [0, 160], xt: 100, yt: 40, xl: 'θ / °C', yl: 'p / kPa', grid: true }), a0 = S.at(0, 0.6, 2.5);
      V.head(r, S, 'Absolute zero', 'Where every gas line meets');
      G.draw(1); [[1.1, c.blue], [0.8, c.green], [0.5, c.orange]].forEach(([k, col]) => { const f = (x) => (k * 100 * (x + 273.15)) / 273.15; G.curve(f, 0, 100, { c: col, w: 3 }); if (a0 > 0) G.curve(f, -273.15, 0, { c: col, w: 1.5, a: a0, dash: [6, 5] }); });
      if (a0 > 0) { G.dot(-273.15, 0, { r: 7, c: c.yellow, a: a0 }); r.txt('−273.15 °C', G.X(-273.15), G.Y(0) + 34, { size: 13, sans: true, align: 'center', c: c.yellow, a: a0 }); }
      V.eq(r, S, 1, '0\\ \\text{K} = -273.15\\ ^{\\circ}\\text{C}', 800, 170, { size: 22, c: WL.C.yellow });
      V.eq(r, S, 2, 'T/\\text{K} = \\theta/^{\\circ}\\text{C} + 273.15', 800, 250, { size: 20 });
      const a2 = S.at(2, 0.6, 1.5); if (a2 > 0) r.txt('ΔT of 1 K = Δθ of 1 °C', 800, 300, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  /* specific heat capacity: Q = mcΔθ, measured with an electrical heater */
  const shc = {
    say: ['The specific heat capacity of a substance is the energy needed to raise the temperature of one kilogram of it by one kelvin: Q equals m c delta theta. Water’s is large: four thousand two hundred joules per kilogram per kelvin.', 'To measure it, put an electrical heater and a thermometer in an insulated block. The heater supplies V I t joules. Plot temperature against time: in the straight early part, the gradient is the rate of temperature rise, and c equals V I over m times the gradient.', ['Later the line curves over, as the block, now warmer than the room, loses energy faster. Insulation, and using the early gradient, reduce that error.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 520, y: 420, w: 360, h: 250, xr: [0, 600], yr: [15, 45], xt: 100, yt: 5, xl: 't / s', yl: 'θ / °C', grid: true }), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), th = (t) => 18 + 30 * (1 - Math.exp(-t / 650)), tt = Math.min(600, S.b >= 1 ? S.since(1) * 70 : 0);
      V.head(r, S, 'Specific heat capacity', 'Q = mcΔθ');
      V.eq(r, S, 0, 'Q = mc\\Delta\\theta', 260, 140, { size: 28 });
      r.rect(150, 220, 200, 130, { fill: c.greyD, fa: 0.9, c: c.greyB, w: 2 }); r.rect(200, 205, 14, 95, { fill: c.red, fa: 0.7, stroke: false }); r.rect(290, 196, 8, 104, { fill: c.ink, fa: 0.8, stroke: false }); r.txt('heater (V, I)', 207, 192, { size: 12, sans: true, align: 'center', c: c.red }); r.txt('thermometer', 300, 180, { size: 12, sans: true, align: 'center', c: c.ink }); r.txt('1.0 kg aluminium block (insulated)', 250, 372, { size: 13, sans: true, align: 'center', c: c.greyB });
      G.draw(a1); if (a1 > 0) { G.curve(th, 0, 600, { upto: tt, c: c.orange, w: 3, a: a1 }); G.dot(tt, th(tt), { r: 5, c: c.yellow, a: a1 }); }
      if (a2 > 0) { r.line(G.X(0), G.Y(18), G.X(300), G.Y(18 + (30 / 650) * 300), { c: c.green, w: 2, dash: [6, 4], a: a2 }); r.txt('initial gradient', G.X(220), G.Y(34), { size: 13, sans: true, c: c.green, a: a2 }); r.txt('losses: curve bends', G.X(450), G.Y(39) - 8, { size: 13, sans: true, align: 'center', c: c.orange, a: a2 }); }
      V.eq(r, S, 1, 'c = \\frac{VI}{m \\times \\text{gradient}}', 260, 428, { size: 20, c: WL.C.yellow });
    }
  };

  /* specific latent heat: plateaus on the heating curve */
  const latent = {
    say: ['Heat ice from minus twenty degrees at a steady rate. Its temperature rises, then stops at zero while it melts, rises again, and stops at one hundred while the water boils.', 'During a change of state, the energy supplied breaks the bonds between molecules, increasing their potential energy rather than their kinetic energy, so the temperature does not change. The energy per kilogram is the specific latent heat: Q equals m L.', ['Boiling takes far more energy than melting: the specific latent heat of vaporisation of water, two point two six megajoules per kilogram, is nearly seven times that of fusion, because the molecules must be separated completely and pushed back against the atmosphere.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 120, y: 420, w: 560, h: 270, xr: [0, 100], yr: [-30, 130], xt: 20, yt: 20, xl: 'energy supplied', yl: 'θ / °C', grid: true, xtl: false }), prof = (x) => (x < 1.4 ? -20 + (20 * x) / 1.4 : x < 12.2 ? 0 : x < 25.7 ? (100 * (x - 12.2)) / 13.5 : x < 98.5 ? 100 : 100 + (25 * (x - 98.5)) / 1.5),   /* energy shares for water: ice 2100×20, L_f, 4200×100, L_v, steam 2000×25 J/kg */ q = S.b >= 1 ? 100 : 100 * ease(clamp(S.since(0) / 5)), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      V.head(r, S, 'Specific latent heat', 'Q = mL');
      G.draw(1); G.curve(prof, 0, 100, { upto: q, c: c.yellow, w: 3, n: 600 });
      if (a1 > 0) { r.txt('melting', G.X(6.8), G.Y(0) - 14, { size: 13, sans: true, align: 'center', c: c.blueA, a: a1 }); r.txt('boiling (takes the most energy)', G.X(62), G.Y(100) - 14, { size: 13, sans: true, align: 'center', c: c.red, a: a1 }); r.txt('ice', G.X(1), G.Y(-20) + 20, { size: 12, sans: true, c: c.greyB, a: a1 }); r.txt('water', G.X(19) + 8, G.Y(50) + 4, { size: 12, sans: true, c: c.greyB, a: a1 }); r.txt('steam', G.X(99), G.Y(125) - 12, { size: 12, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      V.eq(r, S, 1, 'Q = mL', 820, 170, { size: 28, c: WL.C.yellow });
      if (a2 > 0) { r.txt('L_f (water) = 3.34 × 10⁵ J kg⁻¹', 820, 240, { size: 14, sans: true, align: 'center', c: c.blueA, a: a2 }); r.txt('L_v (water) = 2.26 × 10⁶ J kg⁻¹', 820, 270, { size: 14, sans: true, align: 'center', c: c.red, a: a2 }); r.txt('flat: energy raises PE, not KE', 820, 320, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. Ice of mass point two zero kilograms at minus ten degrees Celsius is heated until it is water at twenty degrees. Specific heat capacities: ice two thousand one hundred, water four thousand two hundred joules per kilogram per kelvin. Specific latent heat of fusion: three point three four times ten to the five joules per kilogram.', ['Calculate the total energy needed. Pause and try.', 6], 'Three stages. Warm the ice by ten kelvin: point two times two thousand one hundred times ten, four point two kilojoules. Melt it: point two times three point three four times ten to the five, sixty-six point eight kilojoules.', ['Warm the water by twenty kelvin: point two times four thousand two hundred times twenty, sixteen point eight kilojoules. Total: eighty-eight kilojoules. Most of it goes into melting.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'From ice to warm water');
      r.txt('m = 0.20 kg;  −10 °C ice → 20 °C water', 480, 160, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'Q_{1} = 0.20 \\times 2100 \\times 10 = 4.2\\ \\text{kJ}', 480, 250, { size: 20 });
      V.eq(r, S, 2, 'Q_{2} = 0.20 \\times 3.34\\times10^{5} = 66.8\\ \\text{kJ}', 480, 305, { size: 20, dl: 2.5 });
      V.eq(r, S, 3, 'Q_{3} = 0.20 \\times 4200 \\times 20 = 16.8\\ \\text{kJ} \\qquad Q = 88\\ \\text{kJ}', 480, 375, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Thermal energy flows from hotter to colder; at thermal equilibrium there is no net flow. The thermodynamic scale is independent of any substance: T in kelvin equals theta in Celsius plus two seventy-three point one five, and zero kelvin is absolute zero.', 'Q equals m c delta theta for a temperature change.', ['Q equals m L for a change of state, at constant temperature.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Temperature and thermal energy');
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('hot → cold until equal;  T/K = θ/°C + 273.15;  0 K is absolute zero', 480, 180, { size: 17, sans: true, align: 'center', c: c.ink, a: a1 });
      V.eq(r, S, 2, 'Q = mc\\Delta\\theta', 320, 290, { size: 30, box: [260, 80] });
      V.eq(r, S, 3, 'Q = mL', 650, 290, { size: 30, box: [200, 80], c: WL.C.yellow });
    }
  };

  WL.vizDef('al-temperature', {
    hook: [hook], demo: false,
    plan: ['Thermal equilibrium', 'Temperature scales and absolute zero', 'Specific heat capacity', 'Specific latent heat'],
    chapters: [['Thermal equilibrium', [equilibrium]], ['Temperature scales', [scales, absolute]], ['Heating', [shc, latent]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
