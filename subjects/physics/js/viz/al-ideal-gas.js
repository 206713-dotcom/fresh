/* Twistor visual lecture — Cambridge 9702 15: the mole, the ideal gas equation, kinetic theory, pV = ⅓Nm⟨c²⟩ and ½m⟨c²⟩ = 3/2 kT. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const gauss = (R) => Math.sqrt(-2 * Math.log(R() + 1e-12)) * Math.cos(6.2832 * R());
  /* ideal-gas molecules: no collisions between them, elastic bounces off the walls, solved exactly with a triangle wave */
  const MOL = (() => { const R = rng(21), o = []; for (let i = 0; i < 70; i++) o.push({ x: R(), y: R(), vx: gauss(R), vy: gauss(R) }); return o; })();
  const tri = (u, L) => { const m = ((u % (2 * L)) + 2 * L) % (2 * L); return m <= L ? m : 2 * L - m; };
  const gas = (r, x, y, W, H, t, s, o = {}) => { const c = C(), n = o.n || 50; let hits = 0; MOL.slice(0, n).forEach((m, i) => { const px = tri(m.x * W + m.vx * 60 * s * t, W), py = tri(m.y * H + m.vy * 60 * s * t, H); if (W - px < 6) hits++; r.dot(x + px, y + py, { r: o.r || 3.2, c: i === 0 && o.mark ? c.red : o.c || c.blueA, a: o.a }); }); return hits; };
  /* mean of vx² over the sample, for the analytic wall pressure */
  const VX2 = (n) => MOL.slice(0, n).reduce((a, m) => a + m.vx * m.vx, 0) / n;

  const hook = {
    say: ['A gas is a crowd of molecules flying about at hundreds of metres per second, bouncing off each other and off the walls. Every bounce gives the wall a tiny push. Billions of billions of pushes each second add up to a steady pressure.', ['Heat the gas and the molecules move faster: they hit the walls harder and more often, so the pressure rises. This lecture turns that picture into equations, and finds out what temperature really is.', 1]],
    draw(r, S) {
      const c = C(), T = S.b >= 1 ? 300 + 300 * ease(clamp(S.since(1) / 2)) : 300, s = Math.sqrt(T / 300), X = 140, Y = 140, W = 420, H = 300;
      V.head(r, S, 'Ideal gases · 9702 15', 'Pressure from collisions');
      r.rect(X, Y, W, H, { c: c.greyB, w: 3 }); gas(r, X, Y, W, H, S.w, s, { n: 60 }); r.rect(X + W - 3, Y, 6, H, { fill: c.yellow, fa: 0.25 + 0.35 * (s - 1), stroke: false });
      V.readout(r, 620, 170, [['temperature', T.toFixed(0), 'K', c.red], ['mean speed', `${(470 * s).toFixed(0)}`, 'm/s'], ['pressure', `${(100 * T / 300).toFixed(0)}`, 'kPa', c.yellow]], { w: 260 });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('double T → double p (fixed volume)', 750, 330, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  /* the mole */
  const mole = {
    say: ['Gases contain enormous numbers of particles, so we count them in moles. One mole is the amount of substance containing as many particles as there are atoms in twelve grams of carbon-twelve: the Avogadro constant, six point zero two times ten to the twenty-three.', ['The number of molecules N is the amount n in moles times N A. Two moles of any gas contain one point two times ten to the twenty-four molecules.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6);
      V.head(r, S, 'The mole', 'Counting particles in bulk');
      V.eq(r, S, 0, 'N_{A} = 6.02\\times10^{23}\\ \\text{mol}^{-1}', 480, 170, { size: 28, c: WL.C.yellow });
      r.rr(330, 230, 300, 120, 14, { fill: c.greyD, fa: 0.6, c: c.greyB, w: 1.5 }); r.txt('12 g of carbon-12', 480, 270, { size: 17, sans: true, align: 'center', c: c.ink }); r.txt('= 1 mol = 6.02 × 10²³ atoms', 480, 304, { size: 15, sans: true, align: 'center', c: c.greyB });
      V.eq(r, S, 1, 'N = nN_{A}', 480, 410, { size: 28 });
      void a1;
    }
  };

  /* the gas laws combine to pV = nRT */
  const laws = {
    say: ['Experiments on a fixed amount of gas give three laws. At constant temperature, pressure is inversely proportional to volume. At constant pressure, volume is proportional to the thermodynamic temperature. At constant volume, pressure is proportional to temperature.', 'All three fit one equation: p V is proportional to T. For n moles, p V equals n R T, with R the molar gas constant, eight point three one joules per mole per kelvin. A gas that obeys this exactly is an ideal gas.', ['Counting molecules instead of moles: p V equals N k T, where k, the Boltzmann constant, is R divided by the Avogadro constant: one point three eight times ten to the minus twenty-three joules per kelvin. Always use temperatures in kelvin.', 1]],
    draw(r, S) {
      const c = C(), mk = (x, f, xl, yl, title, col, a, xr = [0.2, 4]) => { const G = V.graph(r, { x, y: 330, w: 220, h: 150, xr, yr: [0, 4], xl, yl, grid: false }); G.draw(a); G.curve(f, xr[0], xr[1], { c: col, w: 2.5, a }); r.txt(title, x + 110, 360, { size: 13, sans: true, align: 'center', c: col, a }); };
      V.head(r, S, 'The ideal gas equation', 'pV = nRT');
      mk(60, (v) => Math.min(4, 1 / v), 'V', 'p', 'constant T: p ∝ 1/V', c.blue, S.at(0, 0.6), [0.25, 4]); mk(360, (t) => t, 'T', 'V', 'constant p: V ∝ T', c.green, S.at(0, 0.6, 1.5), [0, 4]); mk(660, (t) => t, 'T', 'p', 'constant V: p ∝ T', c.orange, S.at(0, 0.6, 3), [0, 4]);
      V.eq(r, S, 1, 'pV = nRT', 300, 420, { size: 30, c: WL.C.yellow });
      V.eq(r, S, 2, 'pV = NkT, \\quad k = \\frac{R}{N_{A}}', 690, 420, { size: 24 });
    }
  };

  /* derivation: one molecule, one wall, then all of them */
  const derive = {
    say: ['The kinetic model of an ideal gas assumes: a very large number of molecules in random motion; their volume is negligible compared with the container; there are no forces between them except during collisions; and all collisions are elastic and take negligible time.', 'Follow one molecule of mass m in a cube of side L. Each time it hits the right wall, its x-velocity reverses: momentum change two m c x. It returns every two L over c x seconds, so the average force it exerts is m c x squared over L.', 'Add up all N molecules and divide by the wall’s area: p equals N m times the mean of c x squared, over V. Motion is random, so the mean of c squared is three times the mean of c x squared. So p V equals one third N m times the mean square speed.', ['Notice every assumption was used: point molecules so L is the free path; no forces so speeds are constant between walls; elastic so the momentum change is two m c x.', 1]],
    draw(r, S) {
      const c = C(), X = 100, Y = 160, L = 240, t = S.w, cx = 160, xx = tri(30 + cx * t, L - 16) + 8, vdir = Math.sign(Math.sin(0)) >= 0 ? 1 : -1, back = ((30 + cx * t) % (2 * (L - 16))) > L - 16;
      V.head(r, S, 'Deriving pV = ⅓Nm⟨c²⟩', 'One molecule, then all of them');
      const a0 = S.at(0, 0.6); if (S.b === 0 && a0 > 0) { const rows = ['very many molecules, in random motion', 'molecules’ volume negligible', 'no forces except in collisions', 'collisions elastic, of negligible duration']; rows.forEach((s, i) => r.txt(`• ${s}`, 480, 180 + i * 40, { size: 17, sans: true, align: 'center', c: c.ink, a: S.at(0, 0.5, i * 1.6) })); }
      if (S.b >= 1) {
        r.rect(X, Y, L, L, { c: c.greyB, w: 2.5 }); r.txt('L', X + L / 2, Y + L + 20, { size: 15, c: c.greyB }); r.circle(X + xx, Y + L / 2, 8, { fill: c.red, fa: 0.85, c: c.red, w: 1.5 }); r.arrow(X + xx, Y + L / 2 - 22, X + xx + (back ? -40 : 40), Y + L / 2 - 22, { c: c.yellow, w: 2.5, head: 9 }); r.txt('cₓ', X + xx + (back ? -46 : 46), Y + L / 2 - 30, { size: 14, c: c.yellow });
        if (L - 16 + 8 - xx < 10 && !back) r.glow(X + L, Y + L / 2, 26, c.yellow, 0.6);
        V.eq(r, S, 1, '\\Delta p = 2mc_{x},\\quad \\Delta t = \\frac{2L}{c_{x}}', 680, 170, { size: 20 }); V.eq(r, S, 1, 'F = \\frac{\\Delta p}{\\Delta t} = \\frac{mc_{x}^{2}}{L}', 680, 235, { size: 22, dl: 2 });
        V.eq(r, S, 2, 'p = \\frac{F_{\\text{total}}}{L^{2}} = \\frac{Nm\\langle c_{x}^{2}\\rangle}{V}', 680, 305, { size: 20 }); V.eq(r, S, 2, '\\langle c^{2}\\rangle = 3\\langle c_{x}^{2}\\rangle \\Rightarrow pV = \\tfrac{1}{3}Nm\\langle c^{2}\\rangle', 640, 380, { size: 22, c: WL.C.yellow, dl: 3 });
      }
      void vdir;
    }
  };

  /* temperature is mean kinetic energy: ½m⟨c²⟩ = 3/2 kT; speed distributions */
  const kinetic = {
    say: ['Now compare the two equations for p V: N k T from experiment, and one third N m mean c squared from the model. Equate them, and the mean kinetic energy of a molecule is three halves k T.', 'Temperature, on the kelvin scale, is a measure of the average kinetic energy of the molecules. Double the thermodynamic temperature, and the mean kinetic energy doubles; the root-mean-square speed rises by root two.', ['The molecules do not all have the same speed: they share out a range. The root-mean-square speed, the square root of the mean of c squared, equals the square root of three k T over m. At higher temperature the whole distribution shifts to higher speeds and spreads out.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 120, y: 420, w: 480, h: 220, xr: [0, 1500], yr: [0, 2.2e-3], xt: 300, xl: 'c / m s⁻¹', yl: 'fraction', grid: true, ytl: false }), m = 4.65e-26, k = 1.38e-23, mb = (T) => (v) => 4 * Math.PI * Math.pow(m / (2 * Math.PI * k * T), 1.5) * v * v * Math.exp((-m * v * v) / (2 * k * T)), a2 = S.at(2, 0.6);
      V.head(r, S, 'Temperature and molecular speed', '½m⟨c²⟩ = 3/2 kT');
      V.eq(r, S, 0, 'NkT = \\tfrac{1}{3}Nm\\langle c^{2}\\rangle \\Rightarrow \\tfrac{1}{2}m\\langle c^{2}\\rangle = \\tfrac{3}{2}kT', 480, 150, { size: 22, c: WL.C.yellow });
      G.draw(S.at(1, 0.6)); if (S.at(1, 0.6) > 0) { [[300, c.blue], [600, c.red]].forEach(([T, col], i) => { const a = i === 0 ? S.at(1, 0.6) : S.at(1, 0.6, 2); G.curve(mb(T), 0, 1500, { c: col, w: 3, a }); const cr = Math.sqrt((3 * k * T) / m); r.line(G.X(cr), G.Y(0), G.X(cr), G.Y(mb(T)(cr)), { c: col, w: 1.2, dash: [4, 4], a }); r.txt(`${T} K: c_rms = ${cr.toFixed(0)} m/s`, 760, 250 + i * 34, { size: 15, sans: true, align: 'center', c: col, a }); }); r.txt('nitrogen', 760, 216, { size: 14, sans: true, align: 'center', c: c.greyB, a: S.at(1, 0.6) }); }
      V.eq(r, S, 2, 'c_{\\text{rms}} = \\sqrt{\\langle c^{2}\\rangle} = \\sqrt{\\frac{3kT}{m}}', 760, 370, { size: 22 });
      void a2;
    }
  };

  const exam = {
    say: ['An exam-style question. A cylinder of volume point zero two zero cubic metres holds nitrogen at a pressure of two point zero times ten to the six pascals and a temperature of two hundred and ninety kelvin. A nitrogen molecule has mass four point six five times ten to the minus twenty-six kilograms.', ['Calculate the amount of gas in moles, the number of molecules, and the root-mean-square speed. Pause and try.', 6], 'n equals p V over R T: two times ten to the six times point zero two, over eight point three one times two ninety: sixteen point six moles. Times the Avogadro constant: ten to the twenty-five molecules.', ['c r m s is the square root of three k T over m: three times one point three eight times ten to the minus twenty-three times two ninety, over four point six five times ten to the minus twenty-six: five hundred and eight metres per second.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A cylinder of nitrogen');
      r.txt('V = 0.020 m³,  p = 2.0 × 10⁶ Pa,  T = 290 K,  m = 4.65 × 10⁻²⁶ kg', 480, 160, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'n = \\frac{pV}{RT} = \\frac{2.0\\times10^{6}\\times0.020}{8.31\\times290} = 16.6\\ \\text{mol}', 480, 260, { size: 20 });
      V.eq(r, S, 2, 'N = nN_{A} = 1.0\\times10^{25}', 480, 320, { size: 20, dl: 2.5 });
      V.eq(r, S, 3, 'c_{\\text{rms}} = \\sqrt{\\frac{3\\times1.38\\times10^{-23}\\times290}{4.65\\times10^{-26}}} = 508\\ \\text{m s}^{-1}', 480, 395, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Amounts of gas in moles: N equals n N A. An ideal gas obeys p V equals n R T, or N k T, with T in kelvin.', 'The kinetic model, with its assumptions, gives p V equals one third N m mean c squared.', ['Together: the mean kinetic energy of a molecule is three halves k T. Temperature measures average molecular kinetic energy.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Ideal gases');
      V.eq(r, S, 1, 'pV = nRT = NkT', 480, 180, { size: 28 });
      V.eq(r, S, 2, 'pV = \\tfrac{1}{3}Nm\\langle c^{2}\\rangle', 480, 270, { size: 28 });
      V.eq(r, S, 3, '\\tfrac{1}{2}m\\langle c^{2}\\rangle = \\tfrac{3}{2}kT', 480, 370, { size: 30, box: [360, 84], c: WL.C.yellow });
    }
  };

  WL.vizDef('al-ideal-gas', {
    hook: [hook], demo: false,
    plan: ['The mole and the Avogadro constant', 'pV = nRT', 'The kinetic model and pV = ⅓Nm⟨c²⟩', 'Temperature and molecular kinetic energy'],
    chapters: [['Counting gas', [mole, laws]], ['Kinetic theory', [derive, kinetic]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
