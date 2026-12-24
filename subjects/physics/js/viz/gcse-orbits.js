/* Twistor visual lecture — Cambridge IGCSE 0625 6.2.3 The Universe: galaxies, redshift, the Big Bang, the CMBR and the Hubble constant.
   (The topic id is gcse-orbits; its content is syllabus section 6.2.3.) See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI;

  const rng = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const GX = (() => { const R = rng(17); return Array.from({ length: 70 }, () => [R() * 940 + 10, 110 + R() * 350, 3 + R() * 9, R() * Math.PI, 0.25 + R() * 0.6, R() < 0.3]); })();
  const galaxyBlob = (r, x, y, s, ang, flat, a, col) => { const c = C(); for (let k = 0; k < 14; k++) { const u = k * 2.39996, rr = s * Math.sqrt((k + 0.5) / 14); r.dot(x + rr * Math.cos(u) * Math.cos(ang) - rr * flat * Math.sin(u) * Math.sin(ang), y + rr * Math.cos(u) * Math.sin(ang) + rr * flat * Math.sin(u) * Math.cos(ang), { r: 1.2 + s * 0.08, c: col || '#e6d7b8', a: a * 0.55 }); } r.glow(x, y, s * 1.3, col || '#e6d7b8', 0.25 * a); };
  /* a circle drawn only where it lies between y1 and y2 */
  const arcIn = (r, x, y, R, y1, y2, o) => { let run = []; for (let j = 0; j <= 120; j++) { const u = (j / 120) * TAU, px = x + R * Math.cos(u), py = y + R * Math.sin(u); if (py >= y1 && py <= y2) run.push([px, py]); else { if (run.length > 1) r.poly(run, o); run = []; } } if (run.length > 1) r.poly(run, o); };
  const LINES = [410, 434, 486, 656];
  const band = (r, x, y, w, h, z, a = 1, label = '') => {   /* a visible spectrum 400–700 nm with hydrogen absorption lines shifted by (1 + z) */
    const c = C(), X = (lam) => x + ((lam - 400) / 300) * w;
    for (let lam = 400; lam < 700; lam += 3) r.rect(X(lam), y, w / 100 + 0.6, h, { fill: `hsl(${(700 - lam) * 0.9}, 85%, 55%)`, fa: 0.85 * a, stroke: false });
    LINES.forEach((l0) => { const l = l0 * (1 + z); if (l < 700) r.rect(X(l) - 1.5, y, 3, h, { fill: '#05070b', fa: a, stroke: false }); });
    if (label) r.txt(label, x - 12, y + h / 2, { size: 14, sans: true, align: 'right', c: c.ink, a });
    return X;
  };

  const hook = {
    say: ['Point a big telescope at a dark, apparently empty patch of sky and leave it there for days. The picture fills up with smudges of light.', ['Almost every one of them is a galaxy of billions of stars. This lecture is about the Universe on the largest scale, and the evidence that it began in a Big Bang.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'The Universe · 0625 6.2.3', 'Galaxies everywhere');
      GX.forEach(([x, y, s, ang, flat, red], i) => { const a = S.at(0, 0.6, (i % 20) * 0.12); if (a > 0) galaxyBlob(r, x, y, s, ang, flat, a, red ? '#f2b8a0' : '#dfe6ff'); });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.circle(GX[5][0], GX[5][1], 22, { c: c.yellow, w: 1.5, a: a1 }); r.txt('a galaxy', GX[5][0] + 28, GX[5][1] - 16, { size: 13, sans: true, c: c.yellow, a: a1 }); }
    }
  };

  const universe = {
    say: ['Our galaxy, the Milky Way, is a disc of stars about one hundred thousand light-years across. Light takes a hundred thousand years to cross it.', ['And the Milky Way is just one of many billions of galaxies that make up the Universe.', 1]],
    draw(r, S) {
      const c = C(), z = S.b >= 1 ? ease(S.since(1) / 3) : 0, sc = lerp(1, 0.08, z), cx = 480, cy = 290;
      V.head(r, S, 'Our place in the Universe', 'One galaxy among billions');
      for (let i = 0; i < 500; i++) { const arm = i % 2, rr = (12 + 180 * ((i * 0.618) % 1)) * sc, th = arm * Math.PI + Math.log(Math.max(1, rr / sc) / 12) * 2.2 + ((i * 7) % 10) * 0.05; r.dot(cx + rr * Math.cos(th), cy + 0.5 * rr * Math.sin(th), { r: Math.max(0.6, 1.4 * sc + 0.4), c: '#cfe0ff', a: 0.55 }); }
      if (sc > 0.5) { r.arrow(cx - 190 * sc, cy + 110, cx + 190 * sc, cy + 110, { c: c.greyB, w: 1.2, head: 8, both: true, a: S.at(0, 0.6, 1) * (1 - z) }); r.txt('about 100 000 light-years', cx, cy + 132, { size: 14, sans: true, align: 'center', c: c.greyB, a: S.at(0, 0.6, 1) * (1 - z) }); }
      if (z > 0) { GX.forEach(([x, y, s, ang, flat, red]) => { if (Math.hypot(x - cx, y - cy) > 40) galaxyBlob(r, x, y, s * 0.7, ang, flat, z, red ? '#f2b8a0' : '#dfe6ff'); }); r.circle(cx, cy, 14, { c: c.yellow, w: 1.5, a: z }); r.txt('the Milky Way', cx + 20, cy - 16, { size: 13, sans: true, c: c.yellow, a: z }); }
    }
  };

  /* a receding source: wavefronts emitted every 0.4 s from where the source was */
  const redshift = {
    say: ['When a source of waves moves away from you, each wave is emitted from a little further away than the last. The waves reaching you are stretched out: their wavelength is longer.', 'For light, a longer wavelength means a shift towards the red end of the spectrum: a redshift. Redshift is an increase in the observed wavelength of radiation from a receding star or galaxy.', ['Compare the dark lines in sunlight, or in a lamp in the lab, with the same lines in the light from a distant galaxy: in the galaxy’s light they are all shifted towards the red. The galaxy is moving away from us.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, v = 45, cw = 120, sx0 = 520;
      V.head(r, S, 'Redshift', 'Stretched waves from a receding source');
      const T = 0.45, u = t % 6, sx = sx0 + v * u, n = Math.floor(u / T);
      for (let k = 0; k <= n; k++) { const te = k * T, R = cw * (u - te), x = sx0 + v * te; if (R > 0 && R < 520) arcIn(r, x, 250, R, 112, 338, { c: c.yellow, w: 1.4, a: 0.5 * (1 - R / 520) }); }
      galaxyBlob(r, sx, 250, 12, 0.3, 0.5, 1); r.arrow(sx + 18, 250, sx + 58, 250, { c: c.green, w: 2.5, head: 9 }); r.txt('moving away', sx + 40, 232, { size: 12, sans: true, align: 'center', c: c.green });
      r.dot(120, 250, { r: 7, c: c.blue }); r.txt('observer', 120, 276, { size: 13, sans: true, align: 'center', c: c.blue });
      const a1 = S.at(1, 0.6);
      if (a1 > 0) { const X = band(r, 220, 360, 560, 30, 0, a1, 'lab'); band(r, 220, 410, 560, 30, 0.05, a1, 'galaxy'); LINES.slice(0, 3).forEach((l) => r.arrow(X(l), 396, X(l * 1.05), 404, { c: c.ink, w: 1.2, head: 6, a: a1 })); r.txt('400 nm', 220, 452, { size: 11, sans: true, align: 'center', c: c.greyB, a: a1 }); r.txt('700 nm', 780, 452, { size: 11, sans: true, align: 'center', c: c.greyB, a: a1 }); }
    }
  };

  /* expansion: every galaxy moves away from every other, faster the further away it is */
  const expansion = {
    say: ['Light from almost every distant galaxy is redshifted, so almost all galaxies are moving away from us. And the further away a galaxy is, the bigger its redshift: the faster it is receding.', 'That is exactly what you would see if space itself were expanding: every galaxy moving away from every other, like dots on a balloon being blown up. We are not at any special centre.', ['Run the expansion backwards, and everything was once squeezed together in an extremely hot, dense state. This is the Big Bang theory, and redshift is evidence for it.', 1]],
    draw(r, S) {
      const c = C(), back = S.b >= 2, ph = (S.w % 5) / 5, sc = back ? lerp(1.6, 0.15, ease(clamp(S.since(2) / 4))) : lerp(1, 1.6, ph), cx = 480, cy = 290;
      V.head(r, S, 'The expanding Universe', 'Further away, faster away');
      for (let i = -5; i <= 5; i++) for (let j = -3; j <= 3; j++) { const jx = ((i * 7 + j * 13) % 5) * 4, jy = ((i * 11 + j * 3) % 5) * 4, x0 = i * 70 + jx, y0 = j * 50 + jy, x = cx + x0 * sc, y = cy + y0 * sc; if (x < 40 || x > 920 || y < 120 || y > 460) continue; const us = i === 0 && j === 0; r.dot(x, y, { r: us ? 6 : 4, c: us ? c.yellow : '#dfe6ff', a: 0.9 }); if (!us && !back) { const L = 0.32; r.arrow(x, y, x + x0 * L * 0.5, y + y0 * L * 0.5, { c: c.red, w: 1.4, head: 6, a: 0.7 }); } }
      r.txt('us', cx + 10, cy - 12, { size: 13, sans: true, c: c.yellow });
      if (back) { const a3 = S.at(2, 0.6, 3); if (a3 > 0) { r.glow(cx, cy, 60, '#ffffff', 0.6 * a3); r.txt('the Big Bang: hot and dense', cx, 450, { size: 16, sans: true, align: 'center', c: c.ink, a: a3 }); } }
      else r.txt('arrows: speed of recession, proportional to distance', cx, 455, { size: 13, sans: true, align: 'center', c: c.red, a: S.at(0, 0.6, 1) });
    }
  };

  const cmbr = {
    say: ['There is a second piece of evidence. Wherever we point a radio telescope, we detect faint microwave radiation of a particular frequency, coming equally from every direction: the cosmic microwave background radiation, the C.M.B.R.', 'It was produced shortly after the Universe formed, when everything was extremely hot, as very short-wavelength radiation.', ['As the Universe has expanded, the radiation has been stretched with it, until its wavelength is now in the microwave region.', 1]],
    draw(r, S) {
      const c = C(), st = S.b >= 1 ? ease(clamp((S.since(1) - 0.5) / 6)) : 1, lam = lerp(14, 150, st), x0 = 110, x1 = 850;
      V.head(r, S, 'Cosmic microwave background radiation', 'The afterglow of the Big Bang');
      const a0 = S.at(0, 0.6); if (a0 > 0) { const cx = 480, cy = 220; for (let k = 0; k < 24; k++) { const u = (k / 24) * TAU; r.arrow(cx + 110 * Math.cos(u), cy + 70 * Math.sin(u), cx + 40 * Math.cos(u), cy + 26 * Math.sin(u), { c: c.blueA, w: 1.2, head: 6, a: 0.6 * a0 }); } r.dot(cx, cy, { r: 6, c: c.blue, a: a0 }); r.txt('from every direction', cx, cy + 96, { size: 13, sans: true, align: 'center', c: c.blueA, a: a0 }); }
      const a1 = S.at(1, 0.6); if (a1 > 0) { const pts = []; for (let i = 0; i <= 400; i++) { const x = x0 + ((x1 - x0) * i) / 400; pts.push([x, 380 - 26 * Math.sin((TAU * (x - x0)) / lam)]); } r.poly(pts, { c: st > 0.7 ? c.blueA : c.purpleA, w: 2.2, a: a1 }); r.txt(st < 0.25 ? 'very short wavelength (hot early Universe)' : st > 0.9 ? 'stretched into microwaves (today)' : 'stretching as the Universe expands', 480, 440, { size: 15, sans: true, align: 'center', c: c.ink, a: a1 }); }
    }
  };

  const hubble = {
    say: ['Astronomers measure a galaxy’s speed v from the redshift of its light: the bigger the change in wavelength, the faster it is receding. They find its distance d from the brightness of a supernova in it: the fainter it looks, the further away it is.', 'Plot speed against distance for many galaxies and the points lie close to a straight line through the origin. The ratio v over d is the Hubble constant, H nought. Current measurements give about two point two times ten to the minus eighteen per second.', ['Turn it round: d over v is the time a galaxy would have taken to reach its distance at its present speed, so one over H nought estimates the age of the Universe: about four point five times ten to the seventeen seconds, roughly fourteen billion years.', 1]],
    draw(r, S) {
      const c = C(), R = rng(31), P = Array.from({ length: 14 }, (_, i) => { const d = 0.3 + i * 0.28; return [d, 2.2 * d * (0.88 + 0.24 * R())]; });
      V.head(r, S, 'The Hubble constant', 'Speed over distance');
      const G = V.graph(r, { x: 110, y: 420, w: 440, h: 250, xr: [0, 4.5], yr: [0, 10.5], xt: 1, yt: 2, xl: 'd / 10²⁴ m', yl: 'v / 10⁶ m/s', grid: true });
      G.draw(S.at(0, 0.8)); G.pts(P, { n: 14 * S.at(0, 3, 0.5), c: c.yellow });
      const a1 = S.at(1, 0.8); if (a1 > 0) { G.curve((d) => 2.2 * d, 0, 4.5, { c: c.green, w: 2.5, p: a1 }); G.tri(2, 4.4, 4, 8.8, { a: a1, run: 'Δd', rise: 'Δv' }); }
      V.eq(r, S, 1, 'H_0 = \\frac{v}{d} \\approx 2.2 \\times 10^{-18}\\ \\text{s}^{-1}', 750, 190, { size: 22 });
      V.eq(r, S, 2, '\\text{age} \\approx \\frac{1}{H_0} = \\frac{1}{2.2 \\times 10^{-18}} \\approx 4.5 \\times 10^{17}\\ \\text{s}', 750, 290, { size: 20, c: WL.C.green });
      const a2 = S.at(2, 0.6, 1.5); if (a2 > 0) r.txt('≈ 14 billion years', 750, 350, { size: 18, sans: true, align: 'center', c: c.green, a: a2 });
    }
  };

  const exam = {
    say: ['An exam-style question. A galaxy is two point zero times ten to the twenty-four metres away, and is moving away from us at four point four times ten to the six metres per second.', ['Calculate the Hubble constant from these data, and use it to estimate the age of the Universe in years. Pause and try.', 6], 'H nought equals v over d: four point four times ten to the six, divided by two point zero times ten to the twenty-four, which is two point two times ten to the minus eighteen per second.', ['The age is about one over H nought: four point five times ten to the seventeen seconds. Divide by the seconds in a year, three point two times ten to the seven, to get about one point four times ten to the ten years.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'H₀ and the age of the Universe');
      r.dot(150, 260, { r: 6, c: c.blue }); r.txt('us', 150, 284, { size: 13, sans: true, align: 'center', c: c.blue }); galaxyBlob(r, 520, 260, 14, 0.4, 0.5, 1); r.arrow(540, 260, 600, 260, { c: c.green, w: 2.5, head: 9 }); r.txt('4.4 × 10⁶ m/s', 570, 240, { size: 13, sans: true, align: 'center', c: c.green }); r.arrow(160, 300, 510, 300, { c: c.greyB, w: 1.2, head: 8, both: true }); r.txt('2.0 × 10²⁴ m', 335, 320, { size: 13, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(720, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 746, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'H_0 = \\frac{4.4 \\times 10^{6}}{2.0 \\times 10^{24}} = 2.2 \\times 10^{-18}\\ \\text{s}^{-1}', 480, 360, { size: 22 });
      V.eq(r, S, 3, '\\frac{1}{H_0} = 4.5 \\times 10^{17}\\ \\text{s} \\approx \\frac{4.5 \\times 10^{17}}{3.2 \\times 10^{7}} \\approx 1.4 \\times 10^{10}\\ \\text{years}', 480, 428, { size: 19, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'The Milky Way, about one hundred thousand light-years across, is one of billions of galaxies. Light from distant galaxies is redshifted: they are moving away from us.', 'The further away a galaxy is, the faster it recedes: the Universe is expanding, as the Big Bang theory predicts. The cosmic microwave background radiation is the stretched-out radiation from the early Universe.', ['H nought equals v over d, about two point two times ten to the minus eighteen per second, and one over H nought estimates the age of the Universe.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.8);
      V.head(r, S, 'Summary', 'The expanding Universe');
      if (a1 > 0) { band(r, 160, 200, 300, 22, 0, a1, 'lab'); band(r, 160, 236, 300, 22, 0.05, a1, 'galaxy'); r.txt('redshift', 310, 284, { size: 15, sans: true, align: 'center', c: c.red, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('expanding Universe · Big Bang · CMBR', 310, 350, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 }); }
      V.eq(r, S, 3, 'H_0 = \\frac{v}{d}', 720, 230, { size: 30, box: [180, 80] });
      V.eq(r, S, 3, '\\text{age} \\approx \\frac{1}{H_0}', 720, 340, { size: 26, c: WL.C.yellow });
    }
  };

  WL.vizDef('gcse-orbits', {
    hook: [hook], demo: false,
    plan: ['Galaxies, and our place among them', 'Redshift', 'The expanding Universe and the Big Bang', 'The cosmic microwave background', 'The Hubble constant and the age of the Universe'],
    chapters: [['Galaxies', [universe]], ['Redshift', [redshift]], ['The Big Bang', [expansion, cmbr]], ['The Hubble constant', [hubble]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
