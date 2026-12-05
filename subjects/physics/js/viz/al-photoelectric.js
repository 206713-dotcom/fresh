/* Twistor visual lecture — Cambridge 9702 22.2: the photoelectric effect, threshold frequency, work function, hf = Φ + ½mv²max. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const h = 6.63e-34, c0 = 3.0e8, e = 1.6e-19;
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const PH = (() => { const R = rng(17), o = []; for (let i = 0; i < 40; i++) o.push([R(), R(), R()]); return o; })();
  /* a metal surface hit by photons of energy Ep (eV) at rate n per unit time; electrons leave with KE = Ep − Φ (some less, from deeper) */
  const surface = (r, x, y, H, t, Ep, phi, n, col) => { const c = C(), out = Ep > phi; r.rect(x, y, 40, H, { fill: c.greyB, fa: 0.6, stroke: false }); r.txt(`Φ = ${phi} eV`, x + 20, y + H + 18, { size: 12, sans: true, align: 'center', c: c.greyB }); PH.slice(0, n).forEach(([u, v, w], i) => { const ph = (t * 0.7 + u) % 1, yy = y + 10 + v * (H - 20); if (ph < 0.5) { const xx = lerp(x - 260, x, ph * 2), pts = []; for (let k = 0; k <= 14; k++) pts.push([xx - 24 + k * 1.7, yy + 5 * Math.sin(k * 1.2) * Math.sin((Math.PI * k) / 14)]); r.poly(pts, { c: col, w: 2 }); } else if (out) { const q = (ph - 0.5) * 2, ke = (Ep - phi) * (0.55 + 0.45 * w), sp = 40 + 60 * Math.sqrt(ke); r.dot(x + 40 + sp * q, yy - 20 * q, { r: 3.5, c: c.blueA }); } }); };

  const hook = {
    say: ['Charge a zinc plate negatively, on top of an electroscope, and shine light on it. The brightest visible lamp does nothing: the leaf stays up. A dim ultraviolet lamp makes the leaf fall at once.', ['Ultraviolet light knocks electrons out of the zinc; visible light cannot, however bright. The wave picture of light cannot explain that. Explaining it won Einstein his Nobel prize: this is the photoelectric effect.', 1]],
    draw(r, S) {
      const c = C(), uv = S.b >= 1 || (S.w % 6) > 3, t = S.w, drop = uv ? clamp(((S.w % 6) - 3) / 1.5) : 0, ang = S.b >= 1 ? 0.05 : lerp(0.6, 0.05, drop);
      V.head(r, S, 'The photoelectric effect · 9702 22.2', 'Bright light fails; dim UV succeeds');
      r.rect(260, 190, 160, 12, { fill: c.greyB, fa: 0.9, stroke: false }); r.txt('zinc plate (−)', 340, 178, { size: 12, sans: true, align: 'center', c: c.greyB }); r.line(340, 202, 340, 300, { c: c.greyB, w: 3 }); r.rr(280, 260, 120, 160, 12, { c: c.greyD, w: 2 });
      r.line(340, 300, 340 + 60 * Math.sin(ang), 300 + 60 * Math.cos(ang), { c: c.gold, w: 3 }); r.txt('leaf', 380, 380, { size: 12, sans: true, c: c.gold });
      r.circle(700, 190, 30, { fill: uv ? c.purple : c.yellow, fa: 0.8, stroke: false }); r.glow(700, 190, 80, uv ? c.purple : c.yellow, uv ? 0.3 : 0.6); r.txt(uv ? 'dim UV lamp' : 'bright visible lamp', 700, 245, { size: 13, sans: true, align: 'center', c: uv ? c.purpleA || c.purple : c.yellow });
      for (let k = 0; k < (uv ? 3 : 9); k++) { const ph = (t * 0.8 + k / (uv ? 3 : 9)) % 1, x = lerp(660, 430, ph), y = 190 + (k - 1) * 4; r.dot(x, y, { r: 2.5, c: uv ? c.purple : c.yellow }); }
      if (uv) for (let k = 0; k < 3; k++) { const ph = (t * 1.2 + k / 3) % 1; r.dot(300 + 40 * k, 186 - 70 * ph, { r: 3, c: c.blueA, a: 1 - ph }); }
    }
  };

  /* the observations, and why waves fail */
  const facts = {
    say: ['Four observations. Below a threshold frequency, no electrons are emitted at all, however intense the light. Above it, emission starts instantly, even with very dim light.', 'The maximum kinetic energy of the emitted electrons depends on the frequency of the light, not its intensity. And the number of electrons emitted per second, the photoelectric current, is proportional to the intensity.', ['A wave would deliver energy continuously: bright enough light of any frequency should eventually free electrons, and brighter light should give faster ones. Experiment says no on every count.', 1]],
    draw(r, S) {
      const c = C(), rows = [['below threshold f₀: no electrons, however bright', c.red], ['above f₀: emission is instant', c.green], ['KE max depends on f, not on intensity', c.yellow], ['current ∝ intensity', c.blueA]], a2 = S.at(2, 0.6);
      V.head(r, S, 'What experiments show', 'Four facts waves cannot explain');
      rows.forEach(([s, col], i) => { const a = S.at(i < 2 ? 0 : 1, 0.5, (i % 2) * 2.5); if (a <= 0) return; r.txt(`${i + 1}.  ${s}`, 140, 170 + i * 58, { size: 18, sans: true, c: col, a }); });
      if (a2 > 0) r.txt('wave picture: energy arrives continuously → wrong on every count', 480, 430, { size: 16, sans: true, align: 'center', c: c.red, a: a2 });
    }
  };

  /* Einstein's equation: one photon, one electron; hf = Φ + KE_max */
  const einstein = {
    say: ['Einstein’s explanation: light arrives as photons, each of energy h f, and each photon gives all its energy to a single electron. To escape, an electron must use at least the work function, Phi: the minimum energy needed to free an electron from the surface.', 'Whatever is left over becomes kinetic energy. For the electrons that escape most easily: h f equals Phi plus the maximum kinetic energy, one half m v max squared. If h f is less than Phi, no electron can escape, however many photons arrive: that is the threshold, f nought equals Phi over h.', ['Brighter light means more photons per second, so more electrons per second, but each photon still has the same energy, so the maximum kinetic energy does not change.', 1]],
    draw(r, S) {
      const c = C(), Ep = S.b >= 1 ? lerp(1.5, 4.5, (Math.sin(S.since(1) * 0.5 - Math.PI / 2) + 1) / 2) : 3.5, phi = 2.3, a1 = S.at(1, 0.6), lam = (h * c0) / (Ep * e) * 1e9;
      V.head(r, S, 'Einstein’s photoelectric equation', 'hf = Φ + ½mv²max');
      surface(r, 600, 160, 240, S.w, Ep, phi, 14, lam < 400 ? (c.purpleA || c.purple) : c.yellow);
      const X = 790, base = 420, k = 40; r.rect(X, base - Ep * k, 40, Ep * k, { fill: c.yellow, fa: 0.4, c: c.yellow, w: 1.5 }); r.txt('hf', X + 20, base + 18, { size: 14, sans: true, align: 'center', c: c.yellow }); r.rect(X + 60, base - phi * k, 40, phi * k, { fill: c.red, fa: 0.4, c: c.red, w: 1.5 }); r.txt('Φ', X + 80, base + 18, { size: 14, sans: true, align: 'center', c: c.red }); if (Ep > phi) { r.rect(X + 60, base - Ep * k, 40, (Ep - phi) * k, { fill: c.blueA, fa: 0.4, c: c.blueA, w: 1.5 }); r.txt('KE max', X + 108, base - (phi + (Ep - phi) / 2) * k, { size: 13, sans: true, c: c.blueA }); }
      V.readout(r, 90, 150, [['photon energy hf', Ep.toFixed(2), 'eV', c.yellow], ['wavelength', lam.toFixed(0), 'nm'], ['KE max', Ep > phi ? (Ep - phi).toFixed(2) : 'none', Ep > phi ? 'eV' : '', Ep > phi ? c.blueA : c.red]], { w: 240 });
      V.eq(r, S, 0, 'hf = \\Phi + \\tfrac{1}{2}mv_{\\max}^{2}', 230, 330, { size: 22, c: WL.C.yellow });
      V.eq(r, S, 1, 'f_{0} = \\frac{\\Phi}{h}', 230, 400, { size: 22 });
      void a1;
    }
  };

  /* KE max against f: gradient h, intercepts f₀ and −Φ */
  const graph = {
    say: ['Plot the maximum kinetic energy against frequency. Rearranged, Einstein’s equation is KE max equals h f minus Phi: a straight line.', 'Its gradient is the Planck constant, the same for every metal. It cuts the frequency axis at the threshold frequency f nought, and extended backwards it meets the energy axis at minus Phi.', ['A metal with a larger work function gives a parallel line, shifted to the right: a higher threshold frequency.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 160, y: 430, w: 520, h: 250, xr: [0, 15], yr: [-4, 5], xt: 5, yt: 2, xl: 'f / 10¹⁴ Hz', yl: 'KE max / eV', grid: true }), hk = (h * 1e14) / e, a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      V.head(r, S, 'KE max against frequency', 'Gradient h');
      G.draw(1); const phi = 2.3, f0 = phi / hk; G.curve((f) => hk * f - phi, f0, 15, { c: c.yellow, w: 3 });
      if (a1 > 0) { G.curve((f) => hk * f - phi, 0, f0, { c: c.yellow, w: 1.5, dash: [5, 5], a: a1 }); G.dot(f0, 0, { r: 6, c: c.green, a: a1 }); r.txt('f₀', G.X(f0), G.Y(0) + 22, { size: 14, sans: true, align: 'center', c: c.green, a: a1 }); G.dot(0, -phi, { r: 6, c: c.red, a: a1 }); r.txt('−Φ', G.X(0) + 10, G.Y(-phi) + 4, { size: 14, sans: true, c: c.red, a: a1 }); r.txt('gradient = h', G.X(11), G.Y(hk * 11 - phi) - 14, { size: 14, sans: true, align: 'right', c: c.yellow, a: a1 }); }
      if (a2 > 0) { const p2 = 4.3; G.curve((f) => hk * f - p2, p2 / hk, 15, { c: c.orange, w: 3, a: a2 }); r.txt('larger Φ', G.X(14.5), G.Y(hk * 14.5 - p2) + 20, { size: 13, sans: true, align: 'right', c: c.orange, a: a2 }); }
      V.eq(r, S, 0, 'E_{k,\\max} = hf - \\Phi', 800, 170, { size: 22, c: WL.C.yellow });
    }
  };

  const exam = {
    say: ['An exam-style question. Sodium has a work function of two point three electronvolts. Light of wavelength four hundred nanometres falls on it.', ['Calculate the maximum kinetic energy of the photoelectrons, in joules, and the threshold wavelength for sodium. Pause and try.', 6], 'The photon energy is h c over lambda: four point nine seven times ten to the minus nineteen joules, three point one one electronvolts. Minus the work function, two point three electronvolts: point eight one electronvolts, one point three times ten to the minus nineteen joules.', ['At threshold, h c over lambda nought equals Phi: lambda nought equals h c over Phi, six point six three times ten to the minus thirty-four times three times ten to the eight, over two point three times one point six times ten to the minus nineteen: five hundred and forty nanometres. Green light and beyond cannot free electrons from sodium.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Light on sodium');
      r.txt('Φ = 2.3 eV,  λ = 400 nm', 480, 160, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'hf = \\frac{hc}{\\lambda} = 4.97\\times10^{-19}\\ \\text{J} = 3.11\\ \\text{eV} \\Rightarrow E_{k,\\max} = 0.81\\ \\text{eV} = 1.3\\times10^{-19}\\ \\text{J}', 480, 270, { size: 18 });
      V.eq(r, S, 3, '\\lambda_{0} = \\frac{hc}{\\Phi} = \\frac{6.63\\times10^{-34}\\times3.0\\times10^{8}}{2.3\\times1.60\\times10^{-19}} = 540\\ \\text{nm}', 480, 360, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Light releases electrons from a metal only above a threshold frequency, instantly, with maximum kinetic energy set by frequency and a rate set by intensity.', 'Each photon gives its energy to one electron: h f equals Phi plus the maximum kinetic energy. The threshold is f nought equals Phi over h.', ['A graph of maximum kinetic energy against frequency has gradient h and meets the energy axis at minus Phi.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'The photoelectric effect');
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('threshold f₀ · instant · KE max set by f · current set by intensity', 480, 180, { size: 17, sans: true, align: 'center', c: c.ink, a: a1 });
      V.eq(r, S, 2, 'hf = \\Phi + \\tfrac{1}{2}mv_{\\max}^{2} \\qquad f_{0} = \\frac{\\Phi}{h}', 480, 280, { size: 26, box: [520, 86], c: WL.C.yellow });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('KE max–f graph: gradient h, intercept −Φ', 480, 380, { size: 17, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  WL.vizDef('al-photoelectric', {
    hook: [hook], demo: false,
    plan: ['The experimental facts', 'Einstein’s equation: hf = Φ + KE max', 'The KE max–frequency graph'],
    chapters: [['The observations', [facts]], ['The photon explanation', [einstein, graph]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
