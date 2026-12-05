/* Twistor visual lecture — Cambridge 9702 11: the nuclear atom, decay, antiparticles and neutrinos, quarks, hadrons and leptons. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;

  /* alpha particles fired past one gold nucleus: Coulomb repulsion integrated once; points relative to the nucleus */
  const PATHS = (() => {
    const v0 = 200, k = (6 * v0 * v0) / 2, out = [];
    [-150, -118, -90, -68, -50, -36, -25, -16, -9, -4, -1.2, 0.4, 2.5, 6, 12, 20, 30, 43, 60, 82, 110, 145].forEach((b) => {
      let x = -470, y = b, vx = v0, vy = 0; const pts = [];
      for (let i = 0; i < 2600; i++) { const r2 = x * x + y * y, r3 = Math.pow(r2, 1.5) + 1e-9, dt = 0.002; vx += ((k * x) / r3) * dt; vy += ((k * y) / r3) * dt; x += vx * dt; y += vy * dt; if (i % 10 === 0) pts.push([x, y]); if (x > 480 || x < -480 || y < -178 || y > 168) break; }
      out.push(pts);
    });
    return out;
  })();
  const nucleus = (r, x, y, np, nn, R, a = 1) => { const c = C(), n = np + nn, s = Math.max(3, (R / Math.sqrt(n)) * 0.95); let p = 0; for (let i = 0; i < n; i++) { const ph = i * 2.39996, rr = R * Math.sqrt((i + 0.5) / n), isP = p < np && (i % 2 === 0 || n - i <= np - p); if (isP) p++; r.circle(x + rr * Math.cos(ph), y + rr * Math.sin(ph), s, { c: isP ? c.red : c.greyB, w: 1.2, fill: isP ? c.red : c.greyD, fa: 0.85, a }); } };
  /* a quark: a coloured ball with its letter (bar drawn for antiquarks) */
  const quark = (r, x, y, f, o = {}) => { const c = C(), col = { u: c.red, d: c.blue, s: c.green, c: c.orange, t: c.purple, b: c.teal }[f] || c.greyB, a = o.a == null ? 1 : o.a, R = o.R || 22; r.circle(x, y, R, { fill: col, fa: 0.45, c: col, w: 2, a }); r.txt(f, x, y + 1, { size: 18, align: 'center', c: c.ink, a }); if (o.anti) r.line(x - 6, y - 12, x + 6, y - 12, { c: c.ink, w: 2, a }); };

  const hook = {
    say: ['Alpha particles fired at thin gold foil: almost all pass straight through, a few are deflected, and about one in eight thousand comes almost straight back.', ['From those few, Rutherford deduced the structure of every atom: a tiny, dense, positive nucleus surrounded by mostly empty space. This lecture goes inside that nucleus, and then inside its protons and neutrons.', 1]],
    draw(r, S) {
      const c = C(), cx = 480, cy = 290, T = 4.6, ph = (S.w % T) / T;
      V.head(r, S, 'Particle physics · 9702 11', 'Inside the atom, inside the nucleus');
      r.glow(cx, cy, 26, c.red, 0.5); r.dot(cx, cy, { r: 6, c: c.red }); r.txt('+', cx, cy - 16, { size: 15, sans: true, align: 'center', c: c.red });
      PATHS.forEach((pts) => { const b = Math.abs(pts[0][1]), close = b < 13, hit = b < 2, col = hit ? c.red : close ? c.orange : c.yellow, P = pts.map(([x, y]) => [cx + x, cy + y]); r.poly(P, { c: col, w: 1.2, a: close ? 0.5 : 0.22 }); const j = Math.min(P.length - 1, Math.floor(ph * 230)); if (j < P.length - 1) r.dot(P[j][0], P[j][1], { r: 3.2, c: col }); });
    }
  };

  /* what the scattering shows; sizes */
  const model = {
    say: ['Three conclusions. Most alpha particles pass undeflected: the atom is mostly empty space. Some are repelled: the nucleus is positively charged.', 'A very few bounce back: the nucleus must contain almost all the mass of the atom, packed into a tiny volume. The nucleus is about ten to the minus fifteen metres across; the atom, about ten to the minus ten.', ['If the nucleus were a marble at the centre of a football stadium, the atom would be the whole stadium.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6);
      V.head(r, S, 'The nuclear model', 'Small, positive, massive');
      [['mostly undeflected', 'atom is mostly empty space', c.yellow, 0], ['some repelled', 'nucleus is positive', c.orange, 0], ['very few bounce back', 'nucleus is tiny and contains most of the mass', c.red, 1]].forEach(([o, d, col, k], i) => { const a = S.at(k, 0.6, i * 1.2); if (a <= 0) return; const y = 160 + i * 52; r.txt(o, 100, y, { size: 16, sans: true, c: col, a }); r.txt('→  ' + d, 330, y, { size: 16, sans: true, c: c.ink, a }); });
      if (a1 > 0) { const X = 480, Y = 380; r.circle(X, Y, 70, { c: c.blueD, w: 1.5, a: a1, fill: c.blueE, fa: 0.15 }); r.dot(X, Y, { r: 2, c: c.red, a: a1 }); r.txt('atom ≈ 10⁻¹⁰ m', X + 90, Y - 30, { size: 14, sans: true, c: c.blueA, a: a1 }); r.txt('nucleus ≈ 10⁻¹⁵ m (100 000 times smaller)', X + 90, Y + 6, { size: 14, sans: true, c: c.red, a: a1 }); }
    }
  };

  /* nuclide notation, isotopes and the unified atomic mass unit */
  const notation = {
    say: ['A nucleus contains protons and neutrons: together, nucleons. The proton number Z decides the element; the nucleon number A counts all the nucleons. They are written to the left of the symbol: A on top, Z below.', 'Isotopes have the same proton number but different numbers of neutrons. Carbon-12 and carbon-14 both have six protons; carbon-14 has eight neutrons.', ['Nuclear masses are often given in unified atomic mass units: one u is one twelfth of the mass of a carbon-12 atom, about one point six six times ten to the minus twenty-seven kilograms. A proton or neutron is close to one u.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6);
      V.head(r, S, 'Nuclide notation and isotopes', 'A on top, Z below');
      nucleus(r, 250, 300, 6, 6, 34); r.txt('carbon-12: 6p, 6n', 250, 380, { size: 15, sans: true, align: 'center', c: c.ink });
      V.eq(r, S, 0, '^{A}_{Z}\\text{X} \\qquad ^{12}_{\\;6}\\text{C}', 250, 170, { size: 34 });
      if (a1 > 0) { nucleus(r, 690, 300, 6, 8, 38, a1); r.txt('carbon-14: 6p, 8n', 690, 380, { size: 15, sans: true, align: 'center', c: c.ink, a: a1 }); }
      V.eq(r, S, 1, '^{14}_{\\;6}\\text{C}', 690, 170, { size: 34 });
      V.eq(r, S, 2, '1\\,\\text{u} = 1.66\\times10^{-27}\\ \\text{kg}', 480, 440, { size: 22, c: WL.C.yellow });
    }
  };

  /* alpha, beta-minus, beta-plus, gamma; conservation of A and Z (and charge) */
  const decays = {
    say: ['An alpha particle is a helium nucleus: two protons and two neutrons, charge plus two e, mass about four u. Alpha decay lowers A by four and Z by two.', 'Beta-minus decay emits a fast electron and an electron antineutrino: a neutron in the nucleus becomes a proton, so Z rises by one and A is unchanged. Beta-plus decay emits a positron, the electron’s antiparticle, and an electron neutrino: a proton becomes a neutron, so Z falls by one.', ['Gamma radiation is a high-energy photon: no charge, no mass, emitted as an excited nucleus drops to a lower energy level. In every equation, nucleon number and charge are conserved: check the tops, and the bottoms.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Radioactive decay', 'α, β⁻, β⁺ and γ');
      V.eq(r, S, 0, '^{226}_{\\;88}\\text{Ra} \\rightarrow\\, ^{222}_{\\;86}\\text{Rn} + \\,^{4}_{2}\\alpha', 480, 160, { size: 26 });
      V.eq(r, S, 1, '^{14}_{\\;6}\\text{C} \\rightarrow\\, ^{14}_{\\;7}\\text{N} + \\,^{\\;\\;0}_{-1}\\text{e} + \\bar{\\nu}_{e}', 480, 240, { size: 26, c: WL.C.blueA });
      V.eq(r, S, 1, '^{11}_{\\;6}\\text{C} \\rightarrow\\, ^{11}_{\\;5}\\text{B} + \\,^{\\;\\;0}_{+1}\\text{e} + \\nu_{e}', 480, 320, { size: 26, c: WL.C.green, dl: 3 });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('γ: photon, no charge, no mass — nucleus drops to a lower energy level', 480, 395, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 }); r.txt('check: top numbers balance (A),  bottom numbers balance (charge)', 480, 440, { size: 15, sans: true, align: 'center', c: c.greyB, a: a2 }); }
    }
  };

  /* alpha energies are discrete; beta energies are continuous because a (anti)neutrino shares the energy */
  const spectra = {
    say: ['Measure the kinetic energies of the particles emitted. All the alpha particles from one kind of decay have the same energy, or one of a few discrete values: the alpha and the nucleus share a fixed energy release in a fixed way.', 'But beta particles come out with a continuous range of energies, from almost zero up to a maximum. If the decay made only two particles, that would break conservation of energy.', ['The missing energy is carried off by a third particle, almost massless and uncharged: the neutrino, or antineutrino. The continuous beta spectrum was the evidence for it, long before it was detected.', 1]],
    draw(r, S) {
      const c = C(), G1 = V.graph(r, { x: 100, y: 420, w: 330, h: 220, xr: [0, 6], yr: [0, 1.1], xl: 'Ek / MeV', yl: 'number', grid: false, xt: 1 }), G2 = V.graph(r, { x: 560, y: 420, w: 300, h: 220, xr: [0, 1.2], yr: [0, 1.1], xl: 'Ek / MeV', yl: 'number', grid: false, xt: 0.4, xfmt: (v) => v.toFixed(1) }), a0 = S.at(0, 0.6), a1 = S.at(1, 0.6);
      V.head(r, S, 'Energy spectra', 'Alpha: lines.  Beta: a continuum.');
      G1.draw(a0); if (a0 > 0) { [[4.78, 1], [4.60, 0.06]].forEach(([e, h]) => r.line(G1.X(e), G1.Y(0), G1.X(e), G1.Y(h), { c: c.red, w: 4, a: a0 })); r.txt('α: one sharp energy (4.78 MeV)', 265, 160, { size: 14, sans: true, align: 'center', c: c.red, a: a0 }); }
      G2.draw(a1); if (a1 > 0) { const Q = 1.0, f = (e) => (e >= Q ? 0 : 4.2 * Math.sqrt(e * (e + 1.022)) * (e + 0.511) * (Q - e) ** 2);   /* allowed-decay shape: p·E·(Q − T)², with T in MeV */ G2.fill(f, 0, Q, { c: c.blue, fa: 0.3, a: a1 }); G2.curve(f, 0, Q, { c: c.blue, w: 2.5, a: a1 }); r.line(G2.X(Q), G2.Y(0), G2.X(Q), G2.Y(0.35), { c: c.greyB, w: 1, dash: [3, 3], a: a1 }); r.txt('E max', G2.X(Q), G2.Y(0.4), { size: 12, sans: true, align: 'center', c: c.greyB, a: a1 }); r.txt('β: every energy from 0 to E max', 725, 160, { size: 14, sans: true, align: 'center', c: c.blueA, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('the rest of the energy: carried by the (anti)neutrino', 480, 462, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  /* quarks: six flavours; protons and neutrons */
  const quarks = {
    say: ['Protons and neutrons are not fundamental: each is made of three quarks. There are six flavours of quark: up, down, strange, charm, top and bottom. Up, charm and top have charge plus two thirds of e; down, strange and bottom, minus one third.', 'A proton is up, up, down: two thirds plus two thirds minus one third, a charge of plus one. A neutron is up, down, down: zero.', ['Every quark has an antiquark, with the opposite charge: the anti-up has minus two thirds. In the same way every particle has an antiparticle of equal mass and opposite charge, like the electron and the positron.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      V.head(r, S, 'Quarks', 'Six flavours, fractional charges');
      [['u', 'up', '+⅔'], ['c', 'charm', '+⅔'], ['t', 'top', '+⅔'], ['d', 'down', '−⅓'], ['s', 'strange', '−⅓'], ['b', 'bottom', '−⅓']].forEach(([f, n, q], i) => { const x = 130 + (i % 3) * 110, y = 170 + Math.floor(i / 3) * 90, a = S.at(0, 0.5, i * 0.3); quark(r, x, y, f, { a }); r.txt(n, x, y + 36, { size: 12, sans: true, align: 'center', c: c.greyB, a }); r.txt(q, x + 32, y - 16, { size: 14, sans: true, c: c.yellow, a }); });
      if (a1 > 0) { r.txt('proton', 640, 140, { size: 16, sans: true, align: 'center', c: c.ink, a: a1 }); quark(r, 610, 190, 'u', { a: a1 }); quark(r, 670, 190, 'u', { a: a1 }); quark(r, 640, 240, 'd', { a: a1 }); r.txt('+⅔ +⅔ −⅓ = +1', 640, 290, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 }); r.txt('neutron', 820, 140, { size: 16, sans: true, align: 'center', c: c.ink, a: a1 }); quark(r, 790, 190, 'u', { a: a1 }); quark(r, 850, 190, 'd', { a: a1 }); quark(r, 820, 240, 'd', { a: a1 }); r.txt('+⅔ −⅓ −⅓ = 0', 820, 290, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 }); }
      if (a2 > 0) { quark(r, 160, 400, 'u', { a: a2, anti: true }); r.txt('anti-up: −⅔', 200, 400, { size: 15, sans: true, c: c.ink, a: a2 }); r.txt('electron e⁻ (−e)   ↔   positron e⁺ (+e): same mass, opposite charge', 600, 400, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 }); }
    }
  };

  /* hadrons (baryons, mesons) and leptons */
  const families = {
    say: ['Particles made of quarks are hadrons, and there are two kinds. Baryons, like the proton and neutron, are made of three quarks. Mesons are made of one quark and one antiquark: the positive pion is an up quark with an anti-down.', ['Electrons and neutrinos are not made of quarks at all. They are leptons, and as far as we know they are fundamental: they have no smaller parts.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6);
      V.head(r, S, 'Hadrons and leptons', 'Baryons, mesons and the rest');
      r.txt('baryon: qqq', 220, 150, { size: 17, sans: true, align: 'center', c: c.yellow }); quark(r, 190, 210, 'u'); quark(r, 250, 210, 'u'); quark(r, 220, 260, 'd'); r.txt('proton', 220, 305, { size: 14, sans: true, align: 'center', c: c.greyB });
      r.txt('meson: q q̄', 500, 150, { size: 17, sans: true, align: 'center', c: c.yellow }); quark(r, 470, 230, 'u'); quark(r, 530, 230, 'd', { anti: true }); r.txt('π⁺ = u d̄: +⅔ +⅓ = +1', 500, 290, { size: 14, sans: true, align: 'center', c: c.greyB });
      if (a1 > 0) { r.txt('leptons: fundamental', 780, 150, { size: 17, sans: true, align: 'center', c: c.green, a: a1 }); r.circle(740, 230, 16, { fill: c.blueA, fa: 0.5, c: c.blueA, w: 2, a: a1 }); r.txt('e⁻', 740, 231, { size: 14, sans: true, align: 'center', c: c.ink, a: a1 }); r.circle(820, 230, 12, { fill: c.greyB, fa: 0.25, c: c.greyB, w: 2, a: a1 }); r.txt('ν', 820, 231, { size: 14, align: 'center', c: c.ink, a: a1 }); r.txt('electron, neutrino', 780, 290, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      r.rr(120, 340, 720, 90, 12, { c: c.greyD, w: 1 }); r.txt('hadrons (feel the strong force): baryons (qqq) and mesons (q q̄)', 480, 370, { size: 15, sans: true, align: 'center', c: c.ink }); if (a1 > 0) r.txt('leptons (do not): electrons, neutrinos', 480, 404, { size: 15, sans: true, align: 'center', c: c.green, a: a1 });
    }
  };

  /* beta decay at quark level */
  const quarkBeta = {
    say: ['Look inside beta-minus decay. A neutron, up down down, becomes a proton, up up down: one down quark has turned into an up quark, and the charge it lost leaves with the electron. d becomes u plus an electron plus an electron antineutrino.', ['Beta-plus is the reverse: an up quark becomes a down quark, emitting a positron and an electron neutrino. Check the charges: plus two thirds equals minus one third plus one.', 1]],
    draw(r, S) {
      const c = C(), plus = S.b >= 1, q = plus ? ease(clamp((S.since(1) - 0.5) / 2)) : ease(clamp((S.since(0) - 1) / 2));
      V.head(r, S, 'Beta decay with quarks', plus ? 'β⁺: u → d' : 'β⁻: d → u');
      const A = plus ? ['u', 'u', 'd'] : ['u', 'd', 'd'], B = plus ? ['u', 'd', 'd'] : ['u', 'u', 'd'];
      r.txt(plus ? 'proton' : 'neutron', 240, 150, { size: 16, sans: true, align: 'center', c: c.ink }); quark(r, 210, 200, A[0]); quark(r, 270, 200, A[1]); quark(r, 240, 250, A[2]);
      r.arrow(330, 225, 430, 225, { c: c.greyB, w: 2, head: 10 });
      r.txt(plus ? 'neutron' : 'proton', 540, 150, { size: 16, sans: true, align: 'center', c: c.ink }); quark(r, 510, 200, B[0], { a: q }); quark(r, 570, 200, B[1], { a: q, R: 22 }); quark(r, 540, 250, B[2], { a: q });
      if (q > 0.2) { const ex = lerp(600, 820, q); r.circle(ex, 170, 12, { fill: plus ? c.green : c.blueA, fa: 0.5, c: plus ? c.green : c.blueA, w: 2 }); r.txt(plus ? 'e⁺' : 'e⁻', ex, 171, { size: 12, sans: true, align: 'center', c: c.ink }); r.circle(ex, 270, 10, { c: c.greyB, w: 2 }); r.txt(plus ? 'ν' : 'ν̄', ex, 271, { size: 13, align: 'center', c: c.ink }); }
      V.eq(r, S, 0, 'd \\rightarrow u + e^{-} + \\bar{\\nu}_{e}', 480, 360, { size: 26, c: WL.C.blueA, out: 1 });
      V.eq(r, S, 1, 'u \\rightarrow d + e^{+} + \\nu_{e}', 480, 360, { size: 26, c: WL.C.green });
      const a1 = S.at(1, 0.6, 1.5); if (a1 > 0) r.txt('charge: +⅔ = −⅓ + 1', 480, 420, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  const exam = {
    say: ['An exam-style question. Strontium-90, proton number thirty-eight, decays by beta-minus emission to yttrium.', ['Write the decay equation, and state the quark change. Then: a particle is made of two anti-up quarks and one anti-down quark. State its charge, and whether it is a baryon or a meson. Pause and try.', 7], 'Nucleon number stays ninety, proton number rises to thirty-nine, with an electron and an electron antineutrino. Inside, a down quark becomes an up quark.', ['Two anti-ups, minus two thirds each, and an anti-down, plus one third: minus one. Three antiquarks make an antibaryon: this is the antiproton.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Decay equations and quarks');
      r.txt('⁹⁰₃₈Sr decays by β⁻ emission to yttrium (Y)', 480, 160, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 7)); r.circle(460, 220, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 221, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '^{90}_{38}\\text{Sr} \\rightarrow\\, ^{90}_{39}\\text{Y} + \\,^{\\;\\;0}_{-1}\\text{e} + \\bar{\\nu}_{e} \\qquad (d \\rightarrow u)', 480, 270, { size: 22 });
      V.eq(r, S, 3, '\\bar{u}\\,\\bar{u}\\,\\bar{d}: \\; -\\tfrac{2}{3} - \\tfrac{2}{3} + \\tfrac{1}{3} = -1 \\quad \\text{antibaryon (antiproton)}', 480, 360, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Alpha scattering revealed a tiny, positive, massive nucleus. Nuclei are described by A and Z; isotopes share Z. In decays, nucleon number and charge are conserved.', 'Beta-minus emits an electron and an antineutrino, beta-plus a positron and a neutrino; the continuous beta spectrum is the evidence for neutrinos. Alpha energies are discrete.', ['Protons, uud, and neutrons, udd, are baryons, made of quarks; mesons are quark–antiquark pairs. Leptons, electrons and neutrinos, are fundamental. In beta-minus decay, d becomes u; in beta-plus, u becomes d.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Particles');
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('small, positive, massive nucleus  ·  nucleon number A, proton number Z  ·  A and charge conserved', 480, 170, { size: 16, sans: true, align: 'center', c: c.ink, a: a1 });
      V.eq(r, S, 2, 'n \\rightarrow p + e^{-} + \\bar{\\nu}_{e} \\qquad p \\rightarrow n + e^{+} + \\nu_{e}', 480, 250, { size: 24 });
      V.eq(r, S, 3, 'p = uud \\quad n = udd \\quad \\text{baryon } qqq \\quad \\text{meson } q\\bar{q}', 480, 340, { size: 22, c: WL.C.yellow });
      const a3 = S.at(3, 0.6, 2); if (a3 > 0) r.txt('leptons (e, ν) are fundamental', 480, 410, { size: 16, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  WL.vizDef('al-particles', {
    hook: [hook], demo: false,
    plan: ['The nuclear model and notation', 'Alpha, beta and gamma; neutrinos', 'Quarks, hadrons and leptons', 'Beta decay at quark level'],
    chapters: [['The nucleus', [model, notation]], ['Decay', [decays, spectra]], ['Quarks', [quarks, families, quarkBeta]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
