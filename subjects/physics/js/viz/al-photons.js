/* Twistor visual lecture — Cambridge 9702 22.1, 22.3: photons (E = hf, eV, p = E/c), wave–particle duality, electron diffraction and the de Broglie wavelength. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2, h = 6.63e-34, c0 = 3.0e8, e = 1.6e-19, me = 9.11e-31;
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  /* photon hits on a screen, sampled from a two-slit pattern cos²(πy/14)·sinc²(πy/70) by rejection: a fixed sequence */
  const HITS = (() => { const R = rng(5), out = []; const I = (y) => { const b = (Math.PI * y) / 70, s = Math.abs(b) < 1e-6 ? 1 : Math.sin(b) / b; return Math.cos((Math.PI * y) / 14) ** 2 * s * s; }; while (out.length < 1400) { const y = (R() - 0.5) * 300, x = (R() - 0.5) * 60; if (R() < I(y)) out.push([x, y]); } return out; })();
  const spec = (nm) => { const s = [[400, [140, 80, 255]], [440, [60, 90, 255]], [490, [40, 200, 230]], [530, [70, 220, 90]], [580, [250, 230, 60]], [620, [255, 140, 40]], [700, [230, 30, 30]]]; for (let i = 0; i < s.length - 1; i++) if (nm <= s[i + 1][0]) { const f = (nm - s[i][0]) / (s[i + 1][0] - s[i][0]), q = s[i][1].map((v, j) => Math.round(lerp(v, s[i + 1][1][j], f))); return `rgb(${q[0]},${q[1]},${q[2]})`; } return 'rgb(230,30,30)'; };

  const hook = {
    say: ['Send light through two slits so faint that only one photon is in the apparatus at a time. Each photon arrives at the screen as a single dot, in one place, like a particle.', ['But as thousands of dots build up, an interference pattern appears: bright and dark fringes, exactly as a wave would make. Light is neither simply a wave nor simply a particle. This lecture is about photons, and about how matter itself behaves as a wave.', 1]],
    draw(r, S) {
      const c = C(), n = Math.min(HITS.length, Math.floor(Math.pow(S.since(0) * 3, 1.6) + (S.b >= 1 ? S.since(1) * 120 : 0))), X = 640, Y = 290;
      V.head(r, S, 'Photons · 9702 22', 'One dot at a time');
      r.rect(200, 140, 8, 300, { fill: c.greyB, fa: 1, stroke: false }); r.rect(200, 270, 8, 12, { fill: '#0a0d12', fa: 1, stroke: false }); r.rect(200, 298, 8, 12, { fill: '#0a0d12', fa: 1, stroke: false }); r.txt('two slits', 204, 460, { size: 12, sans: true, align: 'center', c: c.greyB });
      r.rect(X - 40, 130, 80, 320, { fill: '#05070a', fa: 1, c: c.greyD, w: 1 }); HITS.slice(0, n).forEach(([x, y], i) => r.dot(X + x * 0.6, Y + y, { r: i === n - 1 ? 3.5 : 1.6, c: i === n - 1 ? c.yellow : c.green, a: i === n - 1 ? 1 : 0.8 }));
      r.txt(`${n} photons`, X, 470, { size: 13, sans: true, align: 'center', c: c.greyB });
      if (n > 0) { const [, y] = HITS[n - 1]; const ph = (S.w * 3) % 1; r.dot(lerp(80, X, ph), lerp(Y, Y + y, ph), { r: 3, c: c.yellow, a: 0.8 }); }
    }
  };

  /* photon energy: E = hf = hc/λ; the electronvolt; momentum p = E/c */
  const energy = {
    say: ['Light, and all electromagnetic radiation, comes in packets of energy called photons. The energy of one photon is E equals h f, where h is the Planck constant, six point six three times ten to the minus thirty-four joule seconds. Using c equals f lambda, E is also h c over lambda: shorter wavelength, more energy per photon.', 'Photon energies are tiny in joules, so we often use the electronvolt: the energy an electron gains moving through a potential difference of one volt, one point six times ten to the minus nineteen joules. Red photons carry about one point eight electronvolts; violet, about three point one.', ['A photon has no mass, but it does carry momentum: p equals E over c. Light shining on a surface pushes on it, very gently.', 1]],
    draw(r, S) {
      const c = C(), X0 = 140, X1 = 820, nmX = (nm) => X0 + ((nm - 380) / 340) * (X1 - X0), a1 = S.at(1, 0.6);
      V.head(r, S, 'Photon energy', 'E = hf = hc/λ');
      V.eq(r, S, 0, 'E = hf = \\frac{hc}{\\lambda}', 480, 150, { size: 26, c: WL.C.yellow });
      for (let nm = 380; nm <= 720; nm += 2) r.rect(nmX(nm), 230, nmX(nm + 2) - nmX(nm) + 0.5, 34, { fill: spec(Math.max(400, Math.min(700, nm))), fa: 1, stroke: false });
      [400, 500, 600, 700].forEach((nm) => { r.line(nmX(nm), 264, nmX(nm), 272, { c: c.greyB, w: 1 }); r.txt(`${nm} nm`, nmX(nm), 286, { size: 12, sans: true, align: 'center', c: c.greyB }); });
      if (a1 > 0) [700, 600, 500, 400].forEach((nm, i) => { const E = (h * c0) / (nm * 1e-9) / e, H = 30 * E; r.rect(nmX(nm) - 16, 420 - H, 32, H, { fill: spec(nm), fa: 0.7, stroke: false, a: S.at(1, 0.4, i * 0.4) }); r.txt(`${E.toFixed(2)} eV`, nmX(nm), 420 - H - 12, { size: 12, sans: true, align: 'center', c: c.ink, a: S.at(1, 0.4, i * 0.4) }); });
      if (a1 > 0) r.txt('1 eV = 1.60 × 10⁻¹⁹ J', 480, 322, { size: 14, sans: true, align: 'center', c: c.green, a: a1 });
      V.eq(r, S, 2, 'p = \\frac{E}{c}', 810, 150, { size: 24 });
      void TAU;
    }
  };

  /* duality: light diffracts (wave), and ejects electrons one photon at a time (particle) */
  const duality = {
    say: ['So which is light, a wave or a stream of particles? Interference and diffraction can only be explained by waves. The photoelectric effect, which we meet in the next lecture, can only be explained by particles: each electron is ejected by a single photon.', ['Light has both natures, and which one shows depends on the experiment. That is wave–particle duality, and it turns out to apply to matter too.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, a1 = S.at(0, 0.6, 2.5);
      V.head(r, S, 'Wave–particle duality', 'Two pictures, both needed');
      r.rr(80, 140, 380, 280, 14, { c: c.blueA, w: 1.5 }); r.txt('wave: interference, diffraction', 270, 165, { size: 15, sans: true, align: 'center', c: c.blueA });
      for (let k = 0; k < 6; k++) { const R = ((t * 40 + k * 30) % 180); r.ctx.save(); r.ctx.beginPath(); r.ctx.rect(80, 180, 380, 240); r.ctx.clip(); r.circle(200, 330, R, { c: c.blueA, w: 1.5, a: 1 - R / 180 }); r.circle(200, 270, R, { c: c.blueA, w: 1.5, a: 1 - R / 180 }); r.ctx.restore(); }
      r.rr(500, 140, 380, 280, 14, { c: c.yellow, w: 1.5, a: a1 }); r.txt('particle: photoelectric effect', 690, 165, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 });
      if (a1 > 0) { r.rect(780, 220, 20, 170, { fill: c.greyB, fa: 0.7, stroke: false, a: a1 }); for (let k = 0; k < 4; k++) { const ph = ((t * 0.6 + k * 0.25) % 1), x = lerp(540, 780, Math.min(1, ph * 1.4)), y = 240 + k * 40; if (ph < 0.72) { const pts = []; for (let i = 0; i <= 20; i++) pts.push([x - 30 + i * 1.5, y + 6 * Math.sin(i * 0.9) * Math.sin((Math.PI * i) / 20)]); r.poly(pts, { c: c.yellow, w: 2, a: a1 }); } else { const q = (ph - 0.72) / 0.28; r.dot(780 - 40 * q, y - 30 * q, { r: 4, c: c.blueA, a: a1 }); } } r.txt('one photon in → one electron out', 690, 405, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); }
    }
  };

  /* electron diffraction and the de Broglie wavelength */
  const debroglie = {
    say: ['In nineteen twenty-four, de Broglie suggested that particles have a wavelength too: lambda equals h over p, the Planck constant divided by the momentum. For everyday objects it is absurdly small; for electrons it is about the spacing of atoms in a crystal.', 'Fire a beam of electrons through a thin layer of graphite, and they form rings on a fluorescent screen: a diffraction pattern, made by particles. Electron diffraction is the evidence that matter behaves as a wave.', ['Raise the accelerating voltage: the electrons move faster, their momentum rises, their wavelength shrinks, and the rings get smaller.', 1]],
    draw(r, S) {
      const c = C(), Vv = S.b >= 2 ? lerp(2000, 6000, (Math.sin(S.since(2) * 0.6) + 1) / 2) : 3000, lam = h / Math.sqrt(2 * me * e * Vv), k = 3.2e12, X = 680, Y = 290, a1 = S.at(1, 0.6);
      V.head(r, S, 'Matter waves', 'λ = h / p');
      V.eq(r, S, 0, '\\lambda = \\frac{h}{p} = \\frac{h}{mv}', 220, 170, { size: 28, c: WL.C.yellow });
      r.circle(X, Y, 150, { fill: '#07160c', fa: 1, c: c.greyD, w: 2 });
      if (a1 > 0) [1, Math.sqrt(3)].forEach((m) => { const R = 2.8e12 * lam * m;   /* graphite: two ring spacings in the ratio 1 : √3; radius ∝ λ */ r.circle(X, Y, R, { c: c.green, w: 6, a: 0.55 * a1 }); r.glow(X, Y, 10, c.green, 0.5 * a1); });
      r.txt('fluorescent screen', X, Y + 175, { size: 12, sans: true, align: 'center', c: c.greyB });
      V.readout(r, 110, 270, [['accelerating p.d.', `${(Vv / 1000).toFixed(1)}`, 'kV'], ['electron λ', `${(lam * 1e12).toFixed(1)}`, 'pm', c.yellow]], { w: 250, a: S.at(1, 0.6) });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('higher V → larger p → shorter λ → smaller rings', 235, 380, { size: 14, sans: true, align: 'center', c: c.green, a: a2 });
    }
  };

  const exam = {
    say: ['An exam-style question. First: calculate the energy, in electronvolts, of a photon of blue light of wavelength four hundred and fifty nanometres. Second: an electron is accelerated from rest through two point zero kilovolts; calculate its de Broglie wavelength.', ['Pause and try.', 6], 'E equals h c over lambda: six point six three times ten to the minus thirty-four times three times ten to the eight, over four fifty times ten to the minus nine: four point four two times ten to the minus nineteen joules. Divide by one point six times ten to the minus nineteen: two point seven six electronvolts.', ['The electron gains kinetic energy e V. Its momentum is root two m e V: two point four two times ten to the minus twenty-three. Lambda is h over p: two point seven times ten to the minus eleven metres.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A photon and an electron');
      r.txt('(a) λ = 450 nm photon: E in eV      (b) electron through 2.0 kV: λ', 480, 160, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'E = \\frac{hc}{\\lambda} = \\frac{6.63\\times10^{-34}\\times3.0\\times10^{8}}{450\\times10^{-9}} = 4.42\\times10^{-19}\\ \\text{J} = 2.76\\ \\text{eV}', 480, 270, { size: 19 });
      V.eq(r, S, 3, 'p = \\sqrt{2m_{e}eV} = 2.42\\times10^{-23}\\ \\text{N s}, \\quad \\lambda = \\frac{h}{p} = 2.7\\times10^{-11}\\ \\text{m}', 480, 360, { size: 19, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Electromagnetic radiation comes in photons of energy E equals h f, equal to h c over lambda, and momentum E over c. One electronvolt is one point six times ten to the minus nineteen joules.', 'Light behaves as a wave in interference and diffraction, and as particles in the photoelectric effect: wave–particle duality.', ['Matter has a wavelength too: lambda equals h over p, revealed by electron diffraction.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Photons and matter waves');
      V.eq(r, S, 1, 'E = hf = \\frac{hc}{\\lambda} \\qquad p = \\frac{E}{c} \\qquad 1\\ \\text{eV} = 1.60\\times10^{-19}\\ \\text{J}', 480, 190, { size: 24 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('wave: interference, diffraction  ·  particle: photoelectric effect', 480, 285, { size: 17, sans: true, align: 'center', c: c.ink, a: a2 });
      V.eq(r, S, 3, '\\lambda = \\frac{h}{p}', 480, 375, { size: 32, box: [200, 84], c: WL.C.yellow });
    }
  };

  WL.vizDef('al-photons', {
    hook: [hook], demo: false,
    plan: ['Photon energy and momentum', 'Wave–particle duality', 'Electron diffraction and λ = h/p'],
    chapters: [['Photons', [energy]], ['Wave–particle duality', [duality, debroglie]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
