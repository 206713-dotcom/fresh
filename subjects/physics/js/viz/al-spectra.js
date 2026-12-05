/* Twistor visual lecture — Cambridge 9702 22.4: discrete energy levels, emission and absorption line spectra, hf = E₁ − E₂. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const h = 6.63e-34, c0 = 3.0e8, e = 1.6e-19;
  const En = (n) => -13.6 / (n * n);
  const lamOf = (n1, n2) => (h * c0) / ((En(n1) - En(n2)) * e) * 1e9;   /* nm, for n1 > n2 */
  const spec = (nm) => { if (nm < 380 || nm > 720) return null; const s = [[380, [120, 60, 220]], [440, [60, 90, 255]], [490, [40, 200, 230]], [530, [70, 220, 90]], [580, [250, 230, 60]], [620, [255, 140, 40]], [720, [210, 20, 20]]]; for (let i = 0; i < s.length - 1; i++) if (nm <= s[i + 1][0]) { const f = (nm - s[i][0]) / (s[i + 1][0] - s[i][0]), q = s[i][1].map((v, j) => Math.round(lerp(v, s[i + 1][1][j], f))); return `rgb(${q[0]},${q[1]},${q[2]})`; } return null; };
  const BALMER = [3, 4, 5, 6].map((n) => lamOf(n, 2));
  /* a spectrum strip from 380 to 720 nm: 'emission' (dark with bright lines) or 'absorption' (continuous with dark lines) */
  const strip = (r, x, y, w, hh, lines, mode, a = 1) => { const X = (nm) => x + ((nm - 380) / 340) * w; if (mode === 'absorption') for (let nm = 380; nm < 720; nm += 2) r.rect(X(nm), y, X(nm + 2) - X(nm) + 0.5, hh, { fill: spec(nm), fa: 1, stroke: false, a }); else r.rect(x, y, w, hh, { fill: '#05070a', fa: 1, stroke: false, a }); lines.forEach((nm) => { if (nm < 380 || nm > 720) return; r.rect(X(nm) - 2, y, 4, hh, { fill: mode === 'absorption' ? '#05070a' : spec(nm), fa: 1, stroke: false, a }); if (mode !== 'absorption') { const cx = r.ctx; cx.save(); cx.globalAlpha = 0.35 * a; cx.fillStyle = spec(nm); cx.fillRect(X(nm) - 5, y, 10, hh); cx.restore(); } }); };

  const hook = {
    say: ['Pass the light from a hot solid, like a filament lamp, through a prism, and you get a continuous rainbow. But light from a glowing gas, at low pressure, is different: just a few sharp, bright lines of colour, on a dark background.', ['Each element has its own pattern of lines, as distinctive as a fingerprint. Those lines are telling us that the energy of an electron in an atom can only take certain values. This lecture explains line spectra.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(0, 0.6, 2);
      V.head(r, S, 'Line spectra · 9702 22.4', 'A fingerprint in light');
      r.txt('filament lamp: continuous spectrum', 480, 160, { size: 15, sans: true, align: 'center', c: c.greyB }); strip(r, 160, 175, 640, 50, [], 'absorption');
      if (a1 > 0) { r.txt('hydrogen gas lamp: emission line spectrum', 480, 290, { size: 15, sans: true, align: 'center', c: c.greyB, a: a1 }); strip(r, 160, 305, 640, 50, BALMER, 'emission', a1); BALMER.forEach((nm) => r.txt(`${nm.toFixed(0)}`, 160 + ((nm - 380) / 340) * 640, 372, { size: 12, sans: true, align: 'center', c: c.greyB, a: a1 })); r.txt('wavelength / nm', 480, 400, { size: 12, sans: true, align: 'center', c: c.greyB, a: a1 }); }
    }
  };

  /* energy levels and transitions */
  const levels = {
    say: ['The electrons in an isolated atom can only have certain discrete energies: energy levels. For hydrogen they are minus thirteen point six electronvolts divided by n squared: the ground state at minus thirteen point six, then minus three point four, minus one point five one, and so on up towards zero, where the electron is free.', 'When an electron drops from a higher level to a lower one, the atom emits a single photon carrying exactly the energy difference: h f equals E one minus E two. A large drop gives a high-frequency photon; a small drop, a low-frequency one.', ['Because the levels are fixed, only certain photon energies, and so only certain wavelengths, can ever be emitted. The four visible lines of hydrogen are the drops down to the level n equals two.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), tr = [[3, 2], [4, 2], [5, 2], [6, 2], [2, 1], [3, 1]], k = Math.floor(S.w / 1.8) % tr.length, ph = (S.w % 1.8) / 1.8;
      V.head(r, S, 'Energy levels', 'hf = E₁ − E₂');
      /* to scale from 0 to −3.4 eV (200 px); the ground state sits below an axis break */
      const LY = (E) => (E >= -3.41 ? 140 + (-E / 3.4) * 200 : 440);
      [1, 2, 3, 4, 5, 6].forEach((n) => { const y = LY(En(n)); r.line(140, y, 560, y, { c: n === 1 ? c.blueA : c.greyB, w: 2 }); if (n <= 4) { r.txt(`n = ${n}`, 128, y, { size: 13, sans: true, align: 'right', c: c.greyB }); r.txt(`${En(n).toFixed(2)} eV`, 572, y, { size: 13, sans: true, c: c.greyB }); } });
      r.line(140, 140, 560, 140, { c: c.green, w: 1.5, dash: [5, 4] }); r.txt('0 eV (free)', 572, 140, { size: 13, sans: true, c: c.green });
      r.poly([[90, 372], [100, 380], [80, 388], [100, 396], [90, 404]], { c: c.greyB, w: 1.5 }); r.txt('not to scale', 96, 418, { size: 11, sans: true, align: 'center', c: c.greyB });
      if (a1 > 0) { const [n1, n2] = tr[k], y1 = LY(En(n1)), y2 = LY(En(n2)), x = 220 + k * 60, lam = lamOf(n1, n2), col = spec(lam) || (lam < 380 ? c.purple : c.red); r.arrow(x, y1, x, lerp(y1, y2, Math.min(1, ph * 1.6)), { c: col, w: 3, head: 10, a: a1 }); if (ph > 0.6) { const q = (ph - 0.6) / 0.4, pts = []; for (let i = 0; i <= 24; i++) pts.push([x + 10 + q * 200 + i * 2, y2 - 8 + 6 * Math.sin(i * (1.2 + (3 / lam) * 400)) * Math.sin((Math.PI * i) / 24)]); r.poly(pts, { c: col, w: 2, a: a1 }); } V.readout(r, 650, 150, [['transition', `${n1} → ${n2}`, ''], ['ΔE', (En(n1) - En(n2)).toFixed(2), 'eV'], ['λ', lam.toFixed(0), 'nm', col]], { w: 230, a: a1 }); r.txt(lam < 380 ? 'ultraviolet' : 'visible', 765, 270, { size: 14, sans: true, align: 'center', c: col, a: a1 }); }
      V.eq(r, S, 1, 'hf = E_{1} - E_{2}', 765, 360, { size: 26, c: WL.C.yellow });
    }
  };

  /* emission vs absorption: the same lines */
  const absorption = {
    say: ['A hot, low-pressure gas gives an emission spectrum: bright lines on a dark background, one line for each possible downward jump.', 'Shine white light through a cool gas instead. The atoms absorb exactly the photons whose energies match an upward jump, and re-emit them in all directions. Looking through the gas, those wavelengths are missing: dark lines on a continuous spectrum, an absorption spectrum.', ['The dark lines of the absorption spectrum sit at exactly the same wavelengths as the bright lines of the emission spectrum, because they belong to the same energy gaps. Dark lines in sunlight told us which elements the Sun is made of.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      V.head(r, S, 'Emission and absorption', 'Same lines, opposite ways');
      r.txt('emission: hot gas', 160, 160, { size: 15, sans: true, c: c.ink }); strip(r, 160, 175, 640, 60, BALMER, 'emission');
      if (a1 > 0) { r.txt('absorption: white light through cool gas', 160, 290, { size: 15, sans: true, c: c.ink, a: a1 }); strip(r, 160, 305, 640, 60, BALMER, 'absorption', a1); }
      if (a2 > 0) BALMER.forEach((nm) => { const x = 160 + ((nm - 380) / 340) * 640; r.line(x, 240, x, 300, { c: c.yellow, w: 1, dash: [3, 3], a: a2 }); });
      if (a2 > 0) r.txt('same wavelengths: the same energy gaps', 480, 410, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  const exam = {
    say: ['An exam-style question. Two energy levels of an atom are at minus three point four zero and minus one point five one electronvolts.', ['Calculate the wavelength of the photon emitted when an electron falls from the higher level to the lower one, and state which region of the spectrum it is in. Pause and try.', 6], 'The energy difference is one point eight nine electronvolts: times one point six times ten to the minus nineteen, three point zero two times ten to the minus nineteen joules.', ['Lambda equals h c over delta E: six point six three times ten to the minus thirty-four times three times ten to the eight, over three point zero two times ten to the minus nineteen: six point five eight times ten to the minus seven metres, six hundred and fifty-eight nanometres. Visible red: the hydrogen red line.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A transition between two levels');
      r.line(140, 200, 400, 200, { c: c.greyB, w: 2 }); r.txt('−1.51 eV', 410, 200, { size: 14, sans: true, c: c.greyB }); r.line(140, 330, 400, 330, { c: c.greyB, w: 2 }); r.txt('−3.40 eV', 410, 330, { size: 14, sans: true, c: c.greyB }); r.arrow(270, 200, 270, 330, { c: c.red, w: 3, head: 10 });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(620, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 646, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\Delta E = 1.89\\ \\text{eV} = 3.02\\times10^{-19}\\ \\text{J}', 680, 240, { size: 20 });
      V.eq(r, S, 3, '\\lambda = \\frac{hc}{\\Delta E} = 6.58\\times10^{-7}\\ \\text{m} = 658\\ \\text{nm (red)}', 680, 320, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Electrons in isolated atoms occupy discrete energy levels. A transition between levels emits or absorbs one photon of energy equal to the gap: h f equals E one minus E two.', 'So hot low-pressure gases give emission line spectra, and cool gases in front of white light give absorption line spectra.', ['The lines appear at the same wavelengths, unique to each element.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Line spectra');
      V.eq(r, S, 1, 'hf = \\frac{hc}{\\lambda} = E_{1} - E_{2}', 480, 200, { size: 30, box: [380, 86], c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) { strip(r, 240, 290, 480, 34, BALMER, 'emission', a2); strip(r, 240, 340, 480, 34, BALMER, 'absorption', a2); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('same lines: each element’s fingerprint', 480, 410, { size: 16, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  WL.vizDef('al-spectra', {
    hook: [hook], demo: false,
    plan: ['Discrete energy levels', 'Photon emission: hf = E₁ − E₂', 'Emission and absorption spectra'],
    chapters: [['Energy levels', [levels]], ['Emission and absorption', [absorption]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
