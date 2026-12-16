  G('oly-quantum', [
    // photon energy in eV
    { d: 1, make(R) {
      const lam = R.int(10, 90) * 10, E = h * c / (lam * 1e-9) / e;
      return N(`What is the energy, in eV, of a photon of wavelength ${f(lam)} nm?`, E, 'eV',
        ['E = hc/λ', `= 6.63 × 10⁻³⁴ × 3.00 × 10⁸ ÷ ${f(lam)} × 10⁻⁹ = ${s3(E * e)} J`, `÷ 1.60 × 10⁻¹⁹ = ${ans(E, 'eV')}`], 'hc ≈ 1240 eV nm turns a wavelength in nm into an energy in eV.');
    } },
    // photon momentum
    { d: 1, make(R) {
      const [nm, lam] = R.pick([['a visible photon', R.int(40, 70) * 10], ['an ultraviolet photon', R.int(10, 39) * 10], ['an infrared photon', R.int(8, 30) * 100], ['an X-ray photon', R.step(0.05, 0.5, 0.01)]]), p = h / (lam * 1e-9);
      return N(`What is the momentum of ${nm} of wavelength ${f(lam)} nm?`, p, 'kg m/s',
        ['p = h/λ', `= 6.63 × 10⁻³⁴ ÷ ${f(lam)} × 10⁻⁹`, `= ${ans(p, 'kg m/s')}`], 'A photon has momentum h/λ even though it has no mass.');
    } },
    // stopping potential
    { d: 1, make(R) {
      const [metal, phi] = R.pick([['caesium', 2.10], ['potassium', 2.30], ['sodium', 2.36], ['calcium', 2.87], ['zinc', 4.30], ['copper', 4.70]]);
      let lam; do { lam = R.int(15, 45) * 10; } while (h * c / (lam * 1e-9) / e - phi < 0.2);
      const E = h * c / (lam * 1e-9) / e, V = E - phi;
      return N(`Light of wavelength ${f(lam)} nm falls on ${metal}, whose work function is ${phi.toFixed(2)} eV. What is the stopping potential?`, V, 'V',
        [`Photon energy hc/λ = ${s3(E)} eV`, `Maximum kinetic energy = ${s3(E)} − ${phi.toFixed(2)} = ${s3(V)} eV`, `V_s = ${ans(V, 'V')}`], 'One photon gives its energy to one electron: hf = φ + eV_s.');
    } },
    // de Broglie wavelength of an electron accelerated through V
    { d: 2, make(R) {
      const V = R.pick([R.int(10, 99), R.int(1, 50) * 100]), p = Math.sqrt(2 * me * e * V), lam = h / p * 1e9;
      return N(`Electrons are accelerated from rest through ${f(V)} V. What is their de Broglie wavelength, in nm? (They are not relativistic.)`, lam, 'nm',
        [`K = eV = ${s3(e * V)} J`, `p = √(2m_eK) = ${s3(p)} kg m/s`, `λ = h/p = ${ans(lam, 'nm')}`], 'λ = h/p with p = √(2meV).');
    } },
    // Compton scattered wavelength
    { d: 2, make(R) {
      const lam = R.step(2, 100, 1), th = R.pick([30, 45, 60, 90, 120, 135, 150, 180]), dl = h / (me * c) * (1 - cos(th)) * 1e12, l2 = lam + dl;
      return N(`X-rays of wavelength ${f(lam)} pm are scattered by free electrons at rest. What is the wavelength of the rays scattered through ${f(th)}°?`, l2, 'pm',
        ['Δλ = (h/m_ec)(1 − cos θ), with h/m_ec = 2.43 pm', `Δλ = 2.43 × (1 − cos ${f(th)}°) = ${s3(dl)} pm`, `λ′ = ${f(lam)} + ${s3(dl)} = ${ans(l2, 'pm')}`], 'The Compton shift depends only on the angle, not on the wavelength.');
    } },
    // Bohr transition wavelength (hydrogen)
    { d: 2, make(R) {
      const n1 = R.pick([1, 2, 2, 3]), n2 = n1 + R.int(1, 4), dE = 13.6 * (1 / (n1 * n1) - 1 / (n2 * n2)), lam = h * c / (dE * e) * 1e9;
      return N(`In the Bohr model of hydrogen (E_n = −13.6 eV/n²), what is the wavelength of the photon emitted when the electron drops from n = ${n2} to n = ${n1}?`, lam, 'nm',
        [`ΔE = 13.6 × (1/${n1 * n1} − 1/${n2 * n2}) = ${s3(dE)} eV`, `λ = hc/ΔE = 6.63 × 10⁻³⁴ × 3.00 × 10⁸ ÷ (${s3(dE)} × 1.60 × 10⁻¹⁹)`, `= ${ans(lam, 'nm')}`], 'The photon carries away the difference between the two levels.');
    } },
    // radiation pressure force
    { d: 2, make(R) {
      const refl = R.r() < 0.5, [src, I, A] = R.pick([['sunlight of intensity 1360 W/m²', 1360, R.int(2, 400)], ['sunlight of intensity 1000 W/m²', 1000, R.int(1, 50)], ['a laser beam of intensity 5.00 × 10⁵ W/m²', 5e5, R.step(0.001, 0.02, 0.001)]]), F = (refl ? 2 : 1) * I * A / c;
      return N(`${src.charAt(0).toUpperCase() + src.slice(1)} falls at normal incidence on a flat surface of area ${f(A)} m², which ${refl ? 'reflects all of it straight back' : 'absorbs all of it'}. What force does the light exert?`, F, 'N',
        [refl ? 'Reflected light reverses its momentum: pressure = 2I/c' : 'Absorbed light gives up its momentum: pressure = I/c', `F = ${refl ? '2 × ' : ''}${f(I)} × ${f(A)} ÷ 3.00 × 10⁸`, `= ${ans(F, 'N')}`], 'Light carries momentum I/c per unit area per second; a mirror doubles the push.');
    } },
    // particle in a box
    { d: 3, make(R) {
      const it = R.pick([{ nm: 'An electron', m: me, L: R.step(0.1, 2, 0.05), u: 'nm', s: 1e-9 }, { nm: 'An electron', m: me, L: R.step(0.1, 2, 0.05), u: 'nm', s: 1e-9 }, { nm: 'A proton', m: mp, L: R.step(2, 20, 1), u: '', s: 1e-15 }]),
        n = R.int(1, 3), big = it.m === mp, E = n * n * h * h / (8 * it.m * Math.pow(it.L * it.s, 2)) / e / (big ? 1e6 : 1), un = big ? 'MeV' : 'eV';
      return N(`${it.nm} is confined in a one-dimensional box of width ${it.u ? f(it.L) + ' ' + it.u : f(it.L * it.s) + ' m'}. What is the energy of its level n = ${n}, in ${un}?`, E, un,
        ['E_n = n²h²/8mL²', `= ${n * n} × (6.63 × 10⁻³⁴)² ÷ (8 × ${big ? '1.67 × 10⁻²⁷' : '9.11 × 10⁻³¹'} × (${f(it.L * it.s)})²) = ${s3(E * e * (big ? 1e6 : 1))} J`, `= ${ans(E, un)}`], 'A smaller box or a lighter particle means a larger confinement energy.');
    } },
    // binding energy per nucleon from atomic masses
    { d: 3, make(R) {
      const it = R.pick([['helium-4', 2, 4, 4.002603], ['lithium-7', 3, 7, 7.016003], ['beryllium-9', 4, 9, 9.012183], ['carbon-12', 6, 12, 12.000000], ['nitrogen-14', 7, 14, 14.003074], ['oxygen-16', 8, 16, 15.994915], ['neon-20', 10, 20, 19.992440], ['iron-56', 26, 56, 55.934936], ['nickel-62', 28, 62, 61.928345]]),
        [nm, Z, A, M] = it, dm = Z * 1.007825 + (A - Z) * 1.008665 - M, B = dm * 931.5 / A;
      return N(`An atom of ${nm} (${Z} protons, ${A - Z} neutrons) has a mass of ${M.toFixed(6)} u. A hydrogen-1 atom has a mass of 1.007825 u and a neutron 1.008665 u. Taking 1 u as 931.5 MeV, what is the binding energy per nucleon?`, B, 'MeV',
        [`Mass defect = ${Z} × 1.007825 + ${A - Z} × 1.008665 − ${M.toFixed(6)} = ${dm.toFixed(6)} u`, `B = ${dm.toFixed(6)} × 931.5 = ${s3(dm * 931.5, 4)} MeV`, `B/A = ${s3(dm * 931.5, 4)} ÷ ${A} = ${ans(B, 'MeV')}`], 'Using hydrogen atoms rather than bare protons makes the electron masses cancel.');
    } },
    // Compton: kinetic energy of the recoil electron
    { d: 3, make(R) {
      const lam = R.step(5, 80, 1), th = R.pick([45, 60, 90, 120, 180]), dl = h / (me * c) * (1 - cos(th)), l1 = lam * 1e-12, K = h * c * (1 / l1 - 1 / (l1 + dl)) / e / 1000;
      return N(`A photon of wavelength ${f(lam)} pm Compton-scatters off a free electron at rest and leaves at ${f(th)}° to its original direction. What kinetic energy, in keV, does the electron receive?`, K, 'keV',
        [`Δλ = 2.43 pm × (1 − cos ${f(th)}°) = ${s3(dl * 1e12)} pm, so λ′ = ${s3(lam + dl * 1e12, 4)} pm`, 'K = hc(1/λ − 1/λ′)', `= ${s3(K * 1000 * e)} J = ${ans(K, 'keV')}`], 'The electron takes the energy the photon loses.');
    } },
    // hydrogen-like ion
    { d: 3, make(R) {
      const [ion, Z] = R.pick([['He⁺', 2], ['Li²⁺', 3], ['Be³⁺', 4]]), n1 = R.int(1, 3), n2 = n1 + R.int(1, 3), dE = 13.6 * Z * Z * (1 / (n1 * n1) - 1 / (n2 * n2)), lam = h * c / (dE * e) * 1e9;
      return N(`The ion ${ion} has a single electron and a nucleus of charge +${Z}e. Using the Bohr model, what is the wavelength of the photon emitted when the electron drops from n = ${n2} to n = ${n1}?`, lam, 'nm',
        [`For charge Ze, E_n = −13.6Z²/n² eV = −${s3(13.6 * Z * Z)}/n² eV`, `ΔE = ${s3(13.6 * Z * Z)} × (1/${n1 * n1} − 1/${n2 * n2}) = ${s3(dE)} eV`, `λ = hc/ΔE = ${ans(lam, 'nm')}`], 'One electron: every hydrogen energy is multiplied by Z².');
    } },
    facts(1, [
      { q: 'Making monochromatic light brighter, at a frequency above the threshold, increases', a: 'the number of photoelectrons emitted each second', x: ['the maximum kinetic energy of the photoelectrons', 'the work function of the metal', 'the threshold frequency'] },
      { q: 'The Compton shift is largest when the photon is scattered through', a: '180°', x: ['90°', '0°', '45°'] },
      { q: 'An electron and a proton have equal kinetic energies. The one with the shorter de Broglie wavelength is', a: 'the proton', x: ['the electron', 'neither, because they are equal', 'whichever is moving faster'] },
      { q: 'In the Bohr model of hydrogen, the radius of the orbit with quantum number n is proportional to', a: 'n²', x: ['n', '1/n²', '√n'] },
      { q: 'A perfectly reflecting surface in a beam of intensity I feels a radiation pressure of', a: '2I/c', x: ['I/c', 'I/2c', 'Ic'] },
      { q: 'The ground-state energy of a particle in a box is proportional to', a: '1/(mL²)', x: ['1/(mL)', 'mL²', 'L²/m'] },
      { q: 'The binding energy of a nucleus is', a: 'the energy needed to separate it into its protons and neutrons', x: ['the energy stored inside the nucleus that it can release', 'the rest energy of the nucleus', 'the energy of the electrons around it'] },
      { q: 'A useful value of hc for photon problems is about', a: '1240 eV nm', x: ['12.4 eV nm', '124 000 eV nm', '1.24 eV nm'] }
    ], 'Each of these follows from one quantum rule: E = hf, p = h/λ, quantised levels or the mass defect.')
  ]);
