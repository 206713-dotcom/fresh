/* Twistor visual lecture — Cambridge 9702 topic 1: physical quantities, SI units, uncertainties and vectors. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI;

  const hook = {
    say: ['In 1999 NASA lost the Mars Climate Orbiter. One team’s software gave the thrust of the engines in pound-force seconds; the other team’s software read the numbers as newton seconds.', ['A number on its own means nothing: every physical quantity is a number and a unit. This lecture is about units, about how sure we can be of a measurement, and about quantities that have a direction.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, k = S.at(0, 3, 2);
      V.head(r, S, 'Physical quantities · 9702 topic 1', 'A spacecraft lost to a unit');
      r.glow(160, 300, 70, c.red, 0.5); r.dot(160, 300, { r: 50, c: '#b5543b' }); r.txt('Mars', 160, 390, { size: 14, sans: true, align: 'center', c: c.greyB });
      const path = (dip) => { const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push([900 - 640 * u, 220 + 80 * u * u + dip * u * u * u]); } return pts; };
      r.poly(path(0), { c: c.green, w: 1.5, dash: [5, 5] }); r.txt('planned path', 640, 210, { size: 13, sans: true, c: c.green });
      const P = path(70); r.poly(P.slice(0, 1 + Math.floor(60 * k)), { c: c.red, w: 2.5 }); const [x, y] = P[Math.floor(60 * k)]; r.dot(x, y, { r: 5, c: c.ink });
      const a1 = S.at(0, 0.6, 3); if (a1 > 0) r.txt('actual path: too low', 520, 330, { size: 13, sans: true, c: c.red, a: a1 });
      const a2 = S.at(1, 0.6); if (a2 > 0) V.eq(r, S, 1, '\\text{quantity} = \\text{number} \\times \\text{unit}', 560, 430, { size: 24, c: WL.C.yellow });
    }
  };

  /* base units as coloured blocks; derived units built from them */
  const BASE = [['kg', 'mass', 'orange'], ['m', 'length', 'blue'], ['s', 'time', 'green'], ['A', 'current', 'yellow'], ['K', 'temperature', 'red'], ['mol', 'amount', 'purpleA']];
  const si = {
    say: ['The International System of units is built on a few base quantities: mass in kilograms, length in metres, time in seconds, electric current in amperes, and temperature in kelvin. Later we add the mole, for amount of substance.', 'Every other unit is built from these. A newton is the force that gives one kilogram an acceleration of one metre per second squared: kilogram metre per second squared.', ['A joule is a newton metre, so kilogram metre squared per second squared. A coulomb is an ampere second. Writing a unit in base units is like taking it apart to see its pieces.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'SI base units', 'Everything is built from a few blocks');
      BASE.forEach(([u, q, col], i) => { const a = S.at(0, 0.5, i * 0.4); if (a <= 0) return; const x = 110 + i * 130; r.rr(x - 50, 140, 100, 60, 10, { fill: c[col], fa: 0.25, c: c[col], w: 2, a }); r.txt(u, x, 166, { size: 22, sans: true, align: 'center', c: c.ink, a }); r.txt(q, x, 190, { size: 12, sans: true, align: 'center', c: c.greyB, a }); });
      const rows = [[1, 'newton', 'N', 'kg\\,m\\,s^{-2}', 'F = ma'], [2, 'joule', 'J', 'kg\\,m^{2}\\,s^{-2}', 'W = Fs'], [2, 'coulomb', 'C', 'A\\,s', 'Q = It'], [2, 'pascal', 'Pa', 'kg\\,m^{-1}\\,s^{-2}', 'p = F/A']];
      rows.forEach(([k, n, sym, base, why], i) => { const a = S.at(k, 0.6, (i === 0 ? 0 : i - 1) * 0.9); if (a <= 0) return; const y = 260 + i * 52; r.txt(`${n} (${sym})`, 130, y, { size: 17, sans: true, c: c.ink, a }); r.txt('=', 320, y, { size: 18, sans: true, align: 'center', c: c.greyB, a }); r.txt(why, 780, y, { size: 14, sans: true, align: 'center', c: c.greyB, a }); });
      V.eq(r, S, 1, '\\text{kg\\,m\\,s}^{-2}', 480, 260, { size: 22 });
      V.eq(r, S, 2, '\\text{kg\\,m}^{2}\\text{s}^{-2}', 480, 312, { size: 22 });
      V.eq(r, S, 2, '\\text{A\\,s}', 480, 364, { size: 22, dl: 0.9 });
      V.eq(r, S, 2, '\\text{kg\\,m}^{-1}\\text{s}^{-2}', 480, 416, { size: 22, dl: 1.8 });
    }
  };

  const homogeneity = {
    say: ['Units give a powerful check on any equation. Every term that is added, subtracted or equated must have the same base units: the equation must be homogeneous.', 'Check s equals u t plus a half a t squared. Metres on the left; metres per second times seconds, metres; metres per second squared times seconds squared, metres. Every term is in metres.', ['But homogeneity cannot catch a wrong number. The factor of one half has no units, so s equals u t plus a t squared would pass the test too, and it is wrong. Homogeneous is necessary, not sufficient.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Homogeneity', 'Checking an equation with units');
      V.eq(r, S, 0, 's = ut + \\tfrac{1}{2}at^{2}', 480, 170, { size: 34 });
      const a1 = S.at(1, 0.6);
      if (a1 > 0) [[330, '\\text{m}', 0], [480, '(\\text{m\\,s}^{-1})(\\text{s})', 0.8], [660, '(\\text{m\\,s}^{-2})(\\text{s}^{2})', 1.6]].forEach(([x, tex, dl]) => { V.eq(r, S, 1, tex, x, 250, { size: 20, c: WL.C.blueA, dl }); const a = S.at(1, 0.6, dl + 0.6); if (a > 0) r.txt('= m ✓', x, 300, { size: 15, sans: true, align: 'center', c: c.green, a }); });
      const a2 = S.at(2, 0.6); if (a2 > 0) { V.eq(r, S, 2, 's = ut + at^{2}', 480, 380, { size: 28, c: WL.C.red }); r.txt('also homogeneous, but wrong: units cannot check pure numbers', 480, 440, { size: 15, sans: true, align: 'center', c: c.red, a: a2 }); }
    }
  };

  /* powers of ten with prefixes */
  const PRE = [['p', -12, 'pico'], ['n', -9, 'nano'], ['μ', -6, 'micro'], ['m', -3, 'milli'], ['c', -2, 'centi'], ['d', -1, 'deci'], ['', 0, ''], ['k', 3, 'kilo'], ['M', 6, 'mega'], ['G', 9, 'giga'], ['T', 12, 'tera']];
  const prefixes = {
    say: ['Physics spans enormous ranges, so units carry prefixes that stand for powers of ten. Going down: milli is ten to the minus three, micro minus six, nano minus nine, pico minus twelve. Centi and deci are minus two and minus one.', 'Going up: kilo is ten to the three, mega six, giga nine, tera twelve.', ['A good physicist can also estimate. The mass of an adult is about seventy kilograms; a door is about two metres high; the wavelength of visible light is about five hundred nanometres; a car might have a mass of a tonne, ten to the three kilograms.', 1]],
    draw(r, S) {
      const c = C(), X = (e) => 90 + ((e + 12) / 24) * 780;
      V.head(r, S, 'Prefixes and estimates', 'Powers of ten');
      r.arrow(70, 300, 900, 300, { c: c.greyB, w: 1.5, head: 9 });
      PRE.forEach(([p, e, n], i) => { const a = e < 0 ? S.at(0, 0.5, (6 - i) * 0.3) : e > 0 ? S.at(1, 0.5, (i - 7) * 0.4) : S.at(0, 0.5); if (a <= 0) return; const x = X(e); r.line(x, 292, x, 308, { c: c.greyB, w: 1.5, a }); r.txt(p || '1', x, 272, { size: 20, sans: true, align: 'center', c: e < 0 ? c.blueA : e > 0 ? c.orange : c.ink, a }); if (e <= -3 || e >= 3) { r.txt(`10${e < 0 ? '⁻' : ''}${String(Math.abs(e)).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('')}`, x, 328, { size: 13, sans: true, align: 'center', c: c.greyB, a }); r.txt(n, x, 348, { size: 11, sans: true, align: 'center', c: c.dim, a }); } });
      const ac = S.at(0, 0.5, 2.4); if (ac > 0) r.txt('c = 10⁻², d = 10⁻¹', X(-1.5), 240, { size: 13, sans: true, align: 'center', c: c.blueA, a: ac });
      const a2 = S.at(2, 0.6); if (a2 > 0) [['light: ~500 nm', -7, 400], ['adult: ~70 kg', 1.8, 400], ['car: ~10³ kg', 3, 430], ['door: ~2 m', 0.3, 430]].forEach(([n, e, y]) => { r.line(X(e), 308, X(e), y - 16, { c: c.yellow, w: 1, dash: [3, 3], a: a2 }); r.txt(n, X(e), y, { size: 13, sans: true, align: 'center', c: c.yellow, a: a2 }); });
    }
  };

  /* precision and accuracy on a target */
  const R = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const SHOTS = (() => { const g = R(4), n = () => Math.sqrt(-2 * Math.log(1 - g())) * Math.cos(TAU * g()); return Array.from({ length: 12 }, () => [n(), n()]); })();
  const errors = {
    say: ['Every measurement has some error. Random errors scatter readings unpredictably either side of the true value; repeating and averaging reduces their effect.', 'Systematic errors shift every reading the same way, like a zero error on a scale that reads two grams with nothing on it. Repeating does not help: you must find and correct the cause.', ['Precise readings agree closely with each other: small scatter, small random error. Accurate readings are close to the true value: small systematic error. You can have either without the other.', 1]],
    draw(r, S) {
      const c = C(), cases = [['precise and accurate', 0.12, 0, 0], ['precise, not accurate', 0.12, 0.45, -0.3], ['accurate, not precise', 0.42, 0, 0], ['neither', 0.42, 0.42, 0.3]];
      V.head(r, S, 'Errors, precision and accuracy', 'Random and systematic');
      cases.forEach(([n, sp, dx, dy], i) => {
        const k = i === 0 ? 0 : i === 1 ? 1 : i === 2 ? 0 : 2, a = Math.max(S.at(k, 0.6, i === 2 ? 1.5 : 0), S.at(2, 0.6, i * 0.4)); if (a <= 0) return;
        const x = 150 + i * 220, y = 270, Rr = 80; [80, 54, 28].forEach((rr, j) => r.circle(x, y, rr, { c: c.greyD, w: 1.2, fill: j === 2 ? c.red : '#0d1118', fa: j === 2 ? 0.25 : 1, a }));
        SHOTS.forEach(([sx, sy]) => r.dot(x + (dx + sp * sx) * Rr, y + (dy + sp * sy) * Rr, { r: 3.5, c: c.yellow, a }));
        r.txt(n, x, y + 110, { size: 13, sans: true, align: 'center', c: c.ink, a });
      });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('systematic error: every reading shifted the same way', 480, 440, { size: 14, sans: true, align: 'center', c: c.orange, a: a1 * (1 - S.at(2, 0.5)) });
    }
  };

  const uncertainty = {
    say: ['We state how sure we are with an uncertainty: a length of twenty point zero plus or minus zero point one centimetres. As a fraction of the reading that is a percentage uncertainty of zero point five percent.', 'When quantities are added or subtracted, add their absolute uncertainties. When they are multiplied or divided, add their percentage uncertainties.', ['A power multiplies the percentage uncertainty: a radius squared has twice the radius’s percentage uncertainty. So the area of a circle with a two percent uncertainty in r has a four percent uncertainty.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Combining uncertainties', 'Absolute and percentage');
      const a0 = S.at(0, 0.6); if (a0 > 0) { r.line(160, 200, 800, 200, { c: c.greyB, w: 1.5, a: a0 }); const X = (v) => 160 + ((v - 19.5) / 1) * 640; r.rect(X(19.9), 186, X(20.1) - X(19.9), 28, { fill: c.yellow, fa: 0.3, stroke: false, a: a0 }); r.dot(X(20), 200, { r: 5, c: c.yellow, a: a0 }); r.txt('20.0 ± 0.1 cm', X(20), 172, { size: 15, sans: true, align: 'center', c: c.yellow, a: a0 }); r.txt('0.1/20.0 = 0.5 %', 640, 236, { size: 14, sans: true, align: 'center', c: c.greyB, a: a0 }); }
      V.eq(r, S, 1, 'x = a \\pm b:\\quad \\Delta x = \\Delta a + \\Delta b', 300, 310, { size: 20 });
      V.eq(r, S, 1, 'x = ab \\text{ or } a/b:\\quad \\tfrac{\\Delta x}{x} = \\tfrac{\\Delta a}{a} + \\tfrac{\\Delta b}{b}', 680, 310, { size: 20 });
      V.eq(r, S, 2, 'A = \\pi r^{2}:\\quad \\tfrac{\\Delta A}{A} = 2\\,\\tfrac{\\Delta r}{r} = 2 \\times 2\\% = 4\\%', 480, 400, { size: 22, c: WL.C.green });
    }
  };

  /* vectors: tip-to-tail addition and resolution into components */
  const vectors = {
    say: ['A scalar has only a size, like mass, speed or energy. A vector has a size and a direction, like displacement, velocity, force or momentum.', 'To add two vectors, draw them tip to tail. The resultant goes from the start of the first to the end of the second. Here a force of three newtons east and four newtons north add to five newtons.', ['Any vector can also be split into two perpendicular components. A force F at an angle theta to the horizontal has a horizontal component F cos theta and a vertical component F sin theta.', 1]],
    draw(r, S) {
      const c = C(), s = 40, o = [170, 400];
      V.head(r, S, 'Scalars and vectors', 'Adding and resolving');
      const a0 = S.at(0, 0.6); if (a0 > 0 && S.b < 1) { r.txt('scalars: mass · speed · energy · time', 480, 220, { size: 18, sans: true, align: 'center', c: c.ink, a: a0 }); r.txt('vectors: displacement · velocity · force · momentum', 480, 270, { size: 18, sans: true, align: 'center', c: c.yellow, a: a0 }); }
      const a1 = S.at(1, 0.8);
      if (a1 > 0) { const k = ease(clamp(S.since(1) / 2.5)); r.arrow(o[0], o[1], o[0] + 3 * s, o[1], { c: c.blueA, w: 4, head: 14, a: a1 }); r.txt('3 N', o[0] + 1.5 * s, o[1] + 22, { size: 15, sans: true, align: 'center', c: c.blueA, a: a1 }); r.arrow(o[0] + 3 * s, o[1], o[0] + 3 * s, o[1] - 4 * s * k, { c: c.green, w: 4, head: 14, a: a1 }); r.txt('4 N', o[0] + 3 * s + 26, o[1] - 2 * s, { size: 15, sans: true, c: c.green, a: a1 * k }); const a2 = S.at(1, 0.6, 2.8); if (a2 > 0) { r.arrow(o[0], o[1], o[0] + 3 * s, o[1] - 4 * s, { c: c.yellow, w: 4, head: 14, a: a2 }); r.txt('5 N', o[0] + 1.2 * s, o[1] - 2.4 * s, { size: 16, sans: true, align: 'right', c: c.yellow, a: a2 }); } }
      const a3 = S.at(2, 0.8);
      if (a3 > 0) { const p = [600, 400], F = 200, th = 0.6, ex = p[0] + F * Math.cos(th), ey = p[1] - F * Math.sin(th); r.arrow(p[0], p[1], ex, ey, { c: c.yellow, w: 4, head: 14, a: a3 }); r.txt('F', ex + 10, ey - 6, { size: 18, c: c.yellow, a: a3 }); r.angle(p[0], p[1], 40, 0, th, { c: c.ink, w: 1.5, a: a3 }); r.txt('θ', p[0] + 52, p[1] - 14, { size: 16, c: c.ink, a: a3 });
        const k = S.at(2, 0.8, 1.5); if (k > 0) { r.arrow(p[0], p[1], ex, p[1], { c: c.blueA, w: 3, head: 12, a: k }); r.arrow(ex, p[1], ex, ey, { c: c.green, w: 3, head: 12, a: k }); r.txt('F cos θ', (p[0] + ex) / 2, p[1] + 22, { size: 15, sans: true, align: 'center', c: c.blueA, a: k }); r.txt('F sin θ', ex + 12, (p[1] + ey) / 2, { size: 15, sans: true, c: c.green, a: k }); } }
    }
  };

  const exam = {
    say: ['An exam-style question. The density of a metal cylinder is found from rho equals m over pi r squared h. The mass is fifty point zero plus or minus zero point five grams, the radius one point two zero plus or minus zero point zero two centimetres, and the height four point zero plus or minus zero point one centimetres.', ['Calculate the percentage uncertainty in the density. Pause and try.', 6], 'Percentage uncertainties: mass one percent; radius zero point zero two over one point two zero, one point seven percent; height zero point one over four point zero, two point five percent.', ['The radius is squared, so its percentage counts twice: one plus two times one point seven plus two point five, about seven percent.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Uncertainty in a derived quantity');
      V.eq(r, S, 0, '\\rho = \\frac{m}{\\pi r^{2} h}', 220, 230, { size: 34 });
      [['m = 50.0 ± 0.5 g', '1.0 %', 0], ['r = 1.20 ± 0.02 cm', '1.7 %', 1], ['h = 4.0 ± 0.1 cm', '2.5 %', 2]].forEach(([q, p], i) => { r.txt(q, 480, 190 + i * 44, { size: 17, sans: true, c: c.ink }); const a = S.at(2, 0.6, i * 0.6); if (a > 0) r.txt(p, 840, 190 + i * 44, { size: 17, sans: true, align: 'right', c: c.yellow, a }); });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 3, '1.0 + 2(1.7) + 2.5 \\approx 7\\%', 480, 400, { size: 26, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Every quantity is a number and a unit. Derived units can be written in the base units kilogram, metre, second, ampere and kelvin, and every term in a valid equation has the same base units.', 'Random errors scatter readings and limit precision; systematic errors shift them and limit accuracy. Add absolute uncertainties for sums and differences; add percentage uncertainties for products and quotients, multiplying by the power.', ['Vectors have direction: add them tip to tail, and resolve them into components F cos theta and F sin theta.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Quantities, units, uncertainties, vectors');
      const a1 = S.at(1, 0.6); if (a1 > 0) BASE.slice(0, 5).forEach(([u, , col], i) => { const x = 160 + i * 70; r.rr(x - 28, 160, 56, 40, 8, { fill: c[col], fa: 0.25, c: c[col], w: 1.5, a: a1 }); r.txt(u, x, 181, { size: 17, sans: true, align: 'center', c: c.ink, a: a1 }); });
      V.eq(r, S, 2, '\\tfrac{\\Delta x}{x} = \\tfrac{\\Delta a}{a} + \\tfrac{\\Delta b}{b}', 300, 320, { size: 24, box: [260, 70] });
      const a3 = S.at(3, 0.6); if (a3 > 0) { const p = [640, 400]; r.arrow(p[0], p[1], p[0] + 180, p[1] - 120, { c: c.yellow, w: 3, head: 12, a: a3 }); r.arrow(p[0], p[1], p[0] + 180, p[1], { c: c.blueA, w: 2.5, head: 10, a: a3 }); r.arrow(p[0] + 180, p[1], p[0] + 180, p[1] - 120, { c: c.green, w: 2.5, head: 10, a: a3 }); }
    }
  };

  WL.vizDef('al-units', {
    hook: [hook], demo: false,
    plan: ['SI base units and derived units', 'Homogeneity: checking equations', 'Prefixes and estimates', 'Errors, precision and accuracy', 'Combining uncertainties', 'Scalars and vectors'],
    chapters: [['SI units', [si, homogeneity, prefixes]], ['Errors and uncertainties', [errors, uncertainty]], ['Scalars and vectors', [vectors]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
