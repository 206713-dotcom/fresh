/* Twistor visual lecture — Cambridge 9702 25.3: redshift, Hubble's law, the expanding Universe and the Big Bang. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2;
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const tag = (r, s, x, y, col, a, align = 'center', size = 13, bg = false) => { if (bg && a > 0) { const w = s.length * size * 0.52 + 8, x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w + 4 : x - 4; r.rr(x0, y - size * 0.7, w, size * 1.4, 4, { fill: '#0b0f14', fa: 0.8, stroke: false, a }); } r.txt(s, x, y, { size, sans: true, align, c: col, a }); };
  const clipView = (r, fn) => { r.ctx.save(); r.ctx.beginPath(); r.ctx.rect(30, 110, 900, 356); r.ctx.clip(); fn(); r.ctx.restore(); };
  const galaxy = (r, x, y, s, rot, col, a) => { const cx = r.ctx; cx.save(); cx.globalAlpha = a; cx.fillStyle = col; cx.beginPath(); cx.ellipse(x, y, s, s * 0.45, rot, 0, TAU); cx.fill(); cx.globalAlpha = a * 0.9; cx.fillStyle = '#ffffff'; cx.beginPath(); cx.arc(x, y, s * 0.3, 0, TAU); cx.fill(); cx.restore(); };

  /* ---------------------------------------------------------------- hook */
  const GX = (() => { const R = rng(4), o = []; for (let i = 0; i < 80; i++) o.push([50 + 340 * Math.sqrt(R()), R() * TAU, 3 + 4 * R(), R() * Math.PI, R()]); return o; })();
  const hook = {
    say: ['In the 1920s, astronomers found that the light from almost every galaxy is shifted towards the red end of the spectrum. Nearly every galaxy is moving away from us.', ['And the further away a galaxy is, the faster it is receding. Run the film backwards, and everything was once together: the Big Bang.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), A = 1 + 0.015 * S.w;
      V.head(r, S, 'Cosmology · 9702 25.3', 'A Universe in flight');
      clipView(r, () => {
        GX.forEach(([rho, th, s, rot, k]) => { const x = 480 + A * rho * Math.cos(th), y = 290 + 0.62 * A * rho * Math.sin(th); galaxy(r, x, y, s, rot, k > 0.7 ? c.gold : k > 0.35 ? c.blueA : c.purpleA, 0.85); if (a1 > 0) r.arrow(x, y, x + 0.24 * rho * Math.cos(th), y + 0.62 * 0.24 * rho * Math.sin(th), { c: c.red, w: 1.5, head: 7, a: a1 * 0.8 }); });
      });
      galaxy(r, 480, 290, 9, 0.4, c.yellow, 1); tag(r, 'us', 480, 310, c.yellow, 1, 'center', 13);
    }
  };

  /* ------------------------------------------------------------ redshift */
  const wl2rgb = (w) => { let R = 0, G = 0, B = 0; if (w < 440) { R = -(w - 440) / 60; B = 1; } else if (w < 490) { G = (w - 440) / 50; B = 1; } else if (w < 510) { G = 1; B = -(w - 510) / 20; } else if (w < 580) { R = (w - 510) / 70; G = 1; } else if (w < 645) { R = 1; G = -(w - 645) / 65; } else R = 1; let f = 1; if (w < 420) f = 0.3 + (0.7 * (w - 380)) / 40; else if (w > 700) f = 0.3 + (0.7 * (780 - w)) / 80; const g = (v) => Math.round(255 * Math.pow(Math.max(0, v * f), 0.8)); return [g(R), g(G), g(B)]; };
  let RB = null; const rainbow = () => { if (RB || typeof document === 'undefined') return RB; RB = document.createElement('canvas'); RB.width = 340; RB.height = 1; const cx = RB.getContext('2d'), im = cx.createImageData(340, 1); for (let i = 0; i < 340; i++) { const [R, G, B] = wl2rgb(380 + i); im.data[4 * i] = R; im.data[4 * i + 1] = G; im.data[4 * i + 2] = B; im.data[4 * i + 3] = 255; } cx.putImageData(im, 0, 0); return RB; };
  const LX = (l) => 150 + ((l - 380) * 720) / 340;
  const HL = [[410.2, 'Hδ'], [434.0, 'Hγ'], [486.1, 'Hβ'], [656.3, 'Hα']];
  const redshift = {
    say: ['Light from a distant galaxy carries the fingerprints of familiar elements: the same pattern of spectral lines we measure in the laboratory, here the absorption lines of hydrogen. But the whole pattern is shifted to longer wavelengths: a redshift.', 'For a source moving away from us at a speed v much less than the speed of light, the fractional change in wavelength equals the fractional change in frequency, which equals v over c.', ['Every line shifts by the same fraction, not the same amount: the line at six hundred and fifty-six nanometres moves further than the one at four hundred and ten. That is how we know the pattern is the same element, stretched.', 1]],
    draw(r, S) {
      const c = C(), z = S.b >= 1 ? 0.05 : 0.05 * ease(clamp((S.since(0) - 2.5) / 4)), a2 = S.at(2, 0.6), RBc = rainbow();
      V.head(r, S, 'Redshift', 'Stretched fingerprints');
      [[150, 'laboratory'], [260, 'distant galaxy']].forEach(([y, s]) => { if (RBc) { const cx = r.ctx; cx.save(); cx.imageSmoothingEnabled = true; cx.drawImage(RBc, 150, y, 720, 50); cx.restore(); } r.rect(150, y, 720, 50, { c: c.greyD, w: 1 }); tag(r, s, 140, y + 25, c.greyB, 1, 'right', 13); });
      HL.forEach(([l, n]) => { const x0 = LX(l), x1 = LX(l * (1 + z)); r.rect(x0 - 1.5, 150, 3, 50, { fill: '#05070a', fa: 1, stroke: false }); r.rect(x1 - 1.5, 260, 3, 50, { fill: '#05070a', fa: 1, stroke: false }); r.line(x0, 202, x1, 258, { c: c.greyB, w: 1.2, dash: [3, 3] }); tag(r, n, x0, 138, c.ink, 1, 'center', 13); });
      tag(r, 'λ / nm', 884, 326, c.greyB, 1, 'left', 12); [400, 500, 600, 700].forEach((l) => tag(r, `${l}`, LX(l), 326, c.greyB, 1, 'center', 11));
      if (a2 > 0) [[656.3, c.green], [410.2, c.green]].forEach(([l, col]) => { tag(r, `Δλ = ${(l * z).toFixed(1)} nm`, LX(l * (1 + z)), 348, col, a2, 'center', 13); });
      V.readout(r, 650, 380, [['z = Δλ / λ', z.toFixed(3), '', c.ink], ['v = zc', `${((z * 3e8) / 1e7).toFixed(2)} × 10⁷`, 'm s⁻¹', c.yellow]], { w: 250 });
      V.eq(r, S, 1, '\\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{\\Delta f}{f} \\approx \\frac{v}{c}', 330, 410, { size: 28, c: WL.C.yellow });
    }
  };

  /* -------------------------------------------------------- Hubble's law */
  const HD = (() => { const R = rng(9), o = []; for (let i = 0; i < 16; i++) { const d = 0.25 + (3.9 * (i + 0.8 * R())) / 16; o.push([d, 2.3 * d * (1 + 0.16 * (R() - 0.5)) + 0.3 * (R() - 0.5)]); } return o; })();
  const hubble = {
    say: ['Hubble measured the distances to galaxies, using standard candles, and their speeds of recession, from their redshifts. Plot speed against distance.', 'The points lie close to a straight line through the origin: the speed of recession is proportional to distance. This is Hubble’s law: v equals H nought d.', ['The gradient is the Hubble constant, about two point three times ten to the minus eighteen per second. Every second, each metre of space between distant galaxies grows by about two times ten to the minus eighteen metres.', 1]],
    draw(r, S) {
      const c = C(), n = S.b >= 1 ? 16 : Math.floor(16 * clamp(S.since(0) / 6)), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), G = V.graph(r, { x: 110, y: 430, w: 520, h: 280, xr: [0, 4.4], yr: [0, 11], xt: 1, yt: 2, xl: 'd / 10²⁴ m', yl: 'v / 10⁶ m s⁻¹', grid: true });
      V.head(r, S, 'Hubble’s law', 'Further means faster');
      G.draw(1);
      HD.slice(0, n).forEach(([d, v]) => G.dot(d, v, { r: 5, c: c.blueA }));
      if (a1 > 0) G.curve((d) => 2.3 * d, 0, 4.4, { upto: 4.4 * a1, c: c.yellow, w: 2.5 });
      if (a2 > 0) { r.line(G.X(1), G.Y(2.3), G.X(3), G.Y(2.3), { c: c.green, w: 1.5, a: a2 }); r.line(G.X(3), G.Y(2.3), G.X(3), G.Y(6.9), { c: c.green, w: 1.5, a: a2 }); tag(r, 'Δd = 2.0', G.X(2), G.Y(2.3) + 14, c.green, a2, 'center', 12); tag(r, 'Δv = 4.6', G.X(3) + 6, G.Y(4.6), c.green, a2, 'left', 12); }
      V.eq(r, S, 1, 'v = H_{0}d', 800, 190, { size: 30, c: WL.C.yellow });
      V.eq(r, S, 2, 'H_{0} = \\frac{4.6\\times10^{6}}{2.0\\times10^{24}} = 2.3\\times10^{-18}\\ \\text{s}^{-1}', 790, 280, { size: 18, c: WL.C.green });
      tag(r, '(≈ 70 km s⁻¹ per megaparsec)', 790, 322, c.greyB, a2, 'center', 12);
    }
  };

  const expand = {
    say: ['Why should speed be proportional to distance? Because space itself is expanding. Picture the galaxies as dots on a sheet that is being stretched evenly in every direction.', 'Watch from the yellow galaxy. In each second every gap grows by the same fraction, so a galaxy twice as far away moves away twice as fast: exactly Hubble’s law.', ['Now watch from a different galaxy. It sees exactly the same pattern, with everything receding from it. There is no centre. The redshift of the galaxies is the evidence that the whole Universe is expanding.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), two = S.b >= 2, ph = ((two ? S.since(2) : S.w) % 6) / 6, A = 1 + 0.45 * ease(ph), al = Math.min(clamp(ph / 0.08), clamp((1 - ph) / 0.1)), ref = two ? [666, 228] : [480, 290];
      V.head(r, S, 'An expanding Universe', 'No centre, no edge');
      const P = (i, j) => { const bx = 480 + 62 * (i - 5), by = 290 + 62 * (j - 2); return [ref[0] + A * (bx - ref[0]), ref[1] + A * (by - ref[1]), bx - ref[0], by - ref[1]]; };
      clipView(r, () => {
        for (let i = 0; i < 11; i++) for (let j = 0; j < 5; j++) { const [x, y] = P(i, j); if (i < 10) { const [x2, y2] = P(i + 1, j); r.line(x, y, x2, y2, { c: c.blueE, w: 1, a: 0.35 * al }); } if (j < 4) { const [x2, y2] = P(i, j + 1); r.line(x, y, x2, y2, { c: c.blueE, w: 1, a: 0.35 * al }); } }
        for (let i = 0; i < 11; i++) for (let j = 0; j < 5; j++) { const [x, y, dx, dy] = P(i, j), me = Math.abs(dx) < 1 && Math.abs(dy) < 1; if (!me) { galaxy(r, x, y, 5, 0.3 + i, c.blueA, al); if (a1 > 0) r.arrow(x, y, x + 0.3 * dx, y + 0.3 * dy, { c: c.red, w: 1.6, head: 7, a: a1 * al * 0.85 }); } }
      });
      galaxy(r, ref[0], ref[1], 8, 0.4, c.yellow, 1); r.circle(ref[0], ref[1], 16, { c: c.yellow, w: 2 }); tag(r, 'watching from here', ref[0], ref[1] + 28, c.yellow, 1, 'center', 12, true);
      if (a1 > 0) tag(r, 'arrow length ∝ distance', 820, 455, c.red, a1, 'center', 12, true);
    }
  };

  /* ------------------------------------------------------------ Big Bang */
  const bigbang = {
    say: ['Now run the expansion backwards. If every galaxy has always moved at its present speed, a galaxy now at distance d set off from our neighbourhood a time d over v ago. By Hubble’s law that time is one over H nought, the same for every galaxy.', 'One over two point three times ten to the minus eighteen per second is four point three times ten to the seventeen seconds: about fourteen billion years.', ['So everything was once together, in an extremely hot, dense state, and the Universe has been expanding ever since. This is the Big Bang theory. The faint microwave glow left over from the hot early Universe, discovered in 1965, is further strong evidence.', 1]],
    draw(r, S) {
      const c = C(), q = S.b >= 1 ? 1 : ease(clamp(S.since(0) / ((S.D[0] || 12) * 0.85))), A = 1 - 0.98 * q, a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), G = V.graph(r, { x: 520, y: 395, w: 340, h: 225, xr: [-15, 4], yr: [0, 1.4], xt: 5, yt: 0.5, xl: 't / Gyr', yl: 'separation d / d₀', grid: true });
      V.head(r, S, 'The Big Bang', 'Running the film backwards');
      tag(r, 'time running backwards', 250, 140, c.greyB, 1 - a1, 'center', 13);
      for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { const x = 250 + 48 * A * (i - 3), y = 290 + 48 * A * (j - 2); galaxy(r, x, y, 3 + 3 * A, i + j, q > 0.85 ? c.yellow : c.blueA, 0.9); }
      r.glow(250, 290, 20 + 90 * q, c.yellow, 0.75 * q * q);
      if (a1 > 0) tag(r, 'hot, dense beginning', 250, 410, c.yellow, a1, 'center', 15);
      G.draw(1); G.curve((t) => 1 + t / 13.8, -13.8 * q, 4, { c: c.yellow, w: 2.5 }); G.dot(0, 1, { r: 6, c: c.ink }); tag(r, 'now', G.X(0) + 8, G.Y(1) - 12, c.ink, 1, 'left', 12);
      if (a1 > 0) { G.dot(-13.8, 0, { r: 6, c: c.orange, a: a1 }); tag(r, 'Big Bang', G.X(-13.8) + 8, G.Y(0) - 14, c.orange, a1, 'left', 13); }
      V.eq(r, S, 0, 't_{0} \\approx \\frac{d}{v} = \\frac{1}{H_{0}}', 640, 136, { size: 22 });
      V.eq(r, S, 1, '\\frac{1}{2.3\\times10^{-18}} = 4.3\\times10^{17}\\ \\text{s} \\approx 1.4\\times10^{10}\\ \\text{years}', 690, 446, { size: 16, c: WL.C.green });
      if (a2 > 0) tag(r, 'simple model: constant speeds', G.X(-8), G.Y(1.25), c.greyB, a2, 'center', 12, true);
    }
  };

  const exam = {
    say: ['An exam-style question. The hydrogen-alpha line has a wavelength of six hundred and fifty-six point three nanometres in the laboratory. In the spectrum of a distant galaxy, it is observed at six hundred and seventy-eight point nine nanometres.', ['Calculate the galaxy’s speed of recession and its distance, taking H nought as two point three times ten to the minus eighteen per second. Pause and try.', 7], 'Delta lambda is twenty-two point six nanometres, so delta lambda over lambda is zero point zero three four four. Times the speed of light: the galaxy recedes at one point oh three times ten to the seven metres per second.', ['Distance: v over H nought. One point oh three times ten to the seven, over two point three times ten to the minus eighteen: four point five times ten to the twenty-four metres.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'How far is the galaxy?');
      r.txt('λ(lab) = 656.3 nm,  λ(observed) = 678.9 nm,  H₀ = 2.3 × 10⁻¹⁸ s⁻¹,  c = 3.00 × 10⁸ m s⁻¹', 480, 160, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 7)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'v = c\\,\\frac{\\Delta\\lambda}{\\lambda} = 3.00\\times10^{8} \\times \\frac{22.6}{656.3} = 1.03\\times10^{7}\\ \\text{m s}^{-1}', 480, 280, { size: 21 });
      V.eq(r, S, 3, 'd = \\frac{v}{H_{0}} = \\frac{1.03\\times10^{7}}{2.3\\times10^{-18}} = 4.5\\times10^{24}\\ \\text{m}', 480, 370, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Light from distant galaxies is redshifted: delta lambda over lambda is approximately delta f over f, approximately v over c.', 'Speed of recession is proportional to distance: Hubble’s law, v equals H nought d. Space itself is expanding, with no centre.', ['Running the expansion backwards, the Universe began roughly one over H nought ago, about fourteen billion years, in a hot, dense Big Bang.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'The expanding Universe');
      V.eq(r, S, 1, '\\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{\\Delta f}{f} \\approx \\frac{v}{c}', 480, 180, { size: 28 });
      V.eq(r, S, 2, 'v = H_{0}d', 480, 280, { size: 30 });
      V.eq(r, S, 3, 't_{0} \\approx \\frac{1}{H_{0}} \\approx 14\\ \\text{billion years}', 480, 380, { size: 26, box: [420, 80], c: WL.C.yellow });
      [['redshift', 180, 1], ['Hubble’s law', 280, 2], ['Big Bang', 380, 3]].forEach(([s, y, k]) => { const a = S.at(k, 0.6); if (a > 0) tag(r, s, 110, y, c.greyB, a, 'left', 16); });
    }
  };

  WL.vizDef('al-cosmology', {
    hook: [hook], demo: false,
    plan: ['Redshift', 'Hubble’s law', 'An expanding Universe', 'The Big Bang'],
    chapters: [['Redshift', [redshift]], ['Hubble’s law', [hubble, expand]], ['The Big Bang', [bigbang]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
