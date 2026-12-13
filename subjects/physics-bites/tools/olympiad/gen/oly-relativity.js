  G('oly-relativity', [
    // Lorentz factor from speed
    { d: 1, make(R) {
      const b = R.pick([R.step(0.1, 0.9, 0.05), R.step(0.9, 0.995, 0.005)]), gm = 1 / Math.sqrt(1 - b * b);
      return N(`A particle moves at ${f(b)}c. What is its Lorentz factor γ?`, gm, '',
        ['γ = 1/√(1 − β²)', `= 1/√(1 − ${f(b)}²) = 1/√(${s3(1 - b * b, 4)})`, `γ = ${ans(gm, '')}`], 'γ grows slowly at first and very fast as v approaches c.');
    } },
    // time dilation: lifetime in the lab
    { d: 1, make(R) {
      const [nm, tau] = R.pick([['muon', 2.20], ['charged pion', 0.0260], ['charged kaon', 0.0124]]), b = R.step(0.5, 0.995, 0.005), gm = 1 / Math.sqrt(1 - b * b), t = gm * tau;
      return N(`A ${nm} has a mean lifetime of ${f(tau)} μs in its rest frame. What is its mean lifetime in a laboratory where it moves at ${f(b)}c?`, t, 'μs',
        [`γ = 1/√(1 − ${f(b)}²) = ${s3(gm)}`, 'The rest-frame lifetime is the proper time, so the laboratory time is γτ', `t = ${s3(gm)} × ${f(tau)} μs = ${ans(t, 'μs')}`], 'Moving clocks run slow, so the laboratory sees a longer lifetime.');
    } },
    // length contraction
    { d: 1, make(R) {
      const L0 = R.int(5, 500), b = R.step(0.3, 0.99, 0.01), gm = 1 / Math.sqrt(1 - b * b), L = L0 / gm;
      return N(`A spacecraft is ${f(L0)} m long in its own rest frame. How long is it, as measured from a planet it passes at ${f(b)}c?`, L, 'm',
        [`γ = 1/√(1 − ${f(b)}²) = ${s3(gm)}`, 'L = L₀/γ', `= ${f(L0)} ÷ ${s3(gm)} = ${ans(L, 'm')}`], 'Lengths along the motion contract by γ; the proper length is the longest.');
    } },
    // velocity addition
    { d: 2, make(R) {
      const v = R.step(0.2, 0.9, 0.05), u = R.step(0.2, 0.9, 0.05), opp = R.r() < 0.4, w = (u + v) / (1 + u * v);
      return N(opp ? `Two spaceships approach the Earth from opposite sides, at ${f(v)}c and ${f(u)}c relative to the Earth. What speed, as a fraction of c, does one ship measure for the other?`
        : `A spaceship moving at ${f(v)}c relative to the Earth fires a probe forward at ${f(u)}c relative to the ship. What is the probe’s speed relative to the Earth, as a fraction of c?`, w, '',
        ['u = (u′ + v)/(1 + u′v/c²)', `= (${f(u)} + ${f(v)}) ÷ (1 + ${f(u)} × ${f(v)}) = ${s3(u + v, 4)} ÷ ${s3(1 + u * v, 4)}`, `= ${ans(w, '')}c`], 'Relativistic velocity addition never gives more than c.');
    } },
    // kinetic energy from speed
    { d: 2, make(R) {
      const [nm, mc2] = R.pick([['An electron', 0.511], ['A proton', 938], ['A muon', 106], ['An alpha particle', 3727]]), b = R.step(0.3, 0.99, 0.01), gm = 1 / Math.sqrt(1 - b * b), K = (gm - 1) * mc2;
      return N(`${nm} (rest energy ${f(mc2)} MeV) moves at ${f(b)}c. What is its kinetic energy?`, K, 'MeV',
        [`γ = 1/√(1 − ${f(b)}²) = ${s3(gm, 4)}`, 'K = (γ − 1)mc²', `= ${s3(gm - 1, 4)} × ${f(mc2)} = ${ans(K, 'MeV')}`], 'Kinetic energy is (γ − 1)mc², not ½mv².');
    } },
    // relativistic Doppler wavelength
    { d: 2, make(R) {
      const [nm, l0] = R.pick([['hydrogen-alpha', 656.3], ['hydrogen-beta', 486.1], ['calcium K', 393.4], ['Lyman-alpha', 121.6], ['sodium', 589.0]]), b = R.step(0.02, 0.6, 0.01), away = R.r() < 0.75,
        l = away ? l0 * Math.sqrt((1 + b) / (1 - b)) : l0 * Math.sqrt((1 - b) / (1 + b));
      return N(`The ${nm} line has a laboratory wavelength of ${f(l0)} nm. A source moves directly ${away ? 'away from' : 'towards'} us at ${f(b)}c. At what wavelength do we observe the line?`, l, 'nm',
        [away ? 'Receding: λ = λ₀√((1 + β)/(1 − β))' : 'Approaching: λ = λ₀√((1 − β)/(1 + β))', `= ${f(l0)} × √(${away ? f(1 + b) + '/' + f(1 - b) : f(1 - b) + '/' + f(1 + b)})`, `= ${ans(l, 'nm')}`], 'For light only the relative velocity counts, and time dilation is built into the formula.');
    } },
    // relativity of simultaneity
    { d: 2, make(R) {
      const dx = R.int(1, 30) * 100, b = R.step(0.1, 0.95, 0.05), gm = 1 / Math.sqrt(1 - b * b), dt = gm * b * dx / c * 1e6;
      return N(`Two flashes happen at the same moment in the frame of a long platform, ${f(dx)} m apart along it. A train passes along the platform at ${f(b)}c. How far apart in time are the flashes in the train’s frame?`, dt, 'μs',
        ['Δt′ = γ(Δt − vΔx/c²), with Δt = 0', `γ = ${s3(gm)}`, `|Δt′| = ${s3(gm)} × ${f(b)} × ${f(dx)} ÷ 3.00 × 10⁸ = ${ans(dt, 'μs')}`], 'Events simultaneous in one frame but at different places are not simultaneous in another.');
    } },
    // momentum from kinetic energy
    { d: 3, make(R) {
      const [nm, mc2] = R.pick([['An electron', 0.511], ['A proton', 938], ['A muon', 106], ['A charged pion', 140]]), K = +(mc2 * R.pick([0.2, 0.5, 1, 2, 3, 5, 10]) * R.step(0.5, 1.5, 0.1)).toPrecision(3), E = K + mc2, pc = Math.sqrt(E * E - mc2 * mc2);
      return N(`${nm} (rest energy ${f(mc2)} MeV) has a kinetic energy of ${f(K)} MeV. What is pc, its momentum times c, in MeV?`, pc, 'MeV',
        [`E = K + mc² = ${f(K)} + ${f(mc2)} = ${s3(E, 4)} MeV`, '(pc)² = E² − (mc²)²', `pc = √(${s3(E, 4)}² − ${f(mc2)}²) = ${ans(pc, 'MeV')}`], 'E² = (pc)² + (mc²)² links energy and momentum without γ.');
    } },
    // threshold energy on a fixed target
    { d: 3, make(R) {
      const it = R.pick([
        { r: 'p + p → p + p + π⁰', m: 938, M: 938, out: 2 * 938 + 135, beam: 'proton' },
        { r: 'p + p → p + n + π⁺', m: 938, M: 938, out: 938 + 940 + 140, beam: 'proton' },
        { r: 'p + p → p + p + p + p̄', m: 938, M: 938, out: 4 * 938, beam: 'proton' },
        { r: 'p + p → p + p + η', m: 938, M: 938, out: 2 * 938 + 548, beam: 'proton' },
        { r: 'p + p → p + p + π⁰ + π⁰', m: 938, M: 938, out: 2 * 938 + 270, beam: 'proton' },
        { r: 'π⁻ + p → K⁰ + Λ', m: 140, M: 938, out: 498 + 1116, beam: 'pion' },
        { r: 'π⁻ + p → n + η', m: 140, M: 938, out: 940 + 548, beam: 'pion' },
        { r: 'γ + p → p + π⁰', m: 0, M: 938, out: 938 + 135, beam: 'photon' },
        { r: 'γ + p → n + π⁺', m: 0, M: 938, out: 940 + 140, beam: 'photon' },
        { r: 'γ + p → p + η', m: 0, M: 938, out: 938 + 548, beam: 'photon' }
      ]);
      const kin = it.m > 0, E = (it.out * it.out - it.m * it.m - it.M * it.M) / (2 * it.M), n = kin ? E - it.m : E;
      const masses = 'Rest energies: proton 938 MeV, neutron 940 MeV, π⁰ 135 MeV, charged pions 140 MeV, η 548 MeV, K⁰ 498 MeV, Λ 1116 MeV.';
      return N(`A beam of ${it.beam}s hits protons at rest and makes the reaction ${it.r}. ${masses} What is the threshold ${kin ? 'kinetic energy of a beam ' + it.beam : 'energy of the photon'}?`, n, 'MeV',
        [`At threshold, the invariant mass equals the total mass of the products: ${f(it.out)} MeV`, `m² + M² + 2EM = ${f(it.out)}², so E = (${f(it.out)}² − ${f(it.m)}² − ${f(it.M)}²) ÷ (2 × ${f(it.M)}) = ${s3(E, 4)} MeV`, kin ? `K = E − mc² = ${ans(n, 'MeV')}` : `E_γ = ${ans(n, 'MeV')}`], 'Momentum must be conserved, so the products move and the threshold is above the new mass.');
    } },
    // muon survival fraction
    { d: 3, make(R) {
      const H = R.int(5, 20), b = R.step(0.98, 0.999, 0.001), gm = 1 / Math.sqrt(1 - b * b), t = H * 1000 / (b * c), tp = t / gm, fr = Math.exp(-tp / 2.2e-6);
      return N(`Muons (mean lifetime 2.20 μs at rest) are made ${f(H)} km above the ground and travel straight down at ${f(b)}c. What fraction of them reach the ground?`, fr, '',
        [`γ = ${s3(gm)}; Earth-frame travel time = ${f(H * 1000)} ÷ (${f(b)} × 3.00 × 10⁸) = ${s3(t)} s`, `Proper time = ${s3(t)} ÷ ${s3(gm)} = ${s3(tp)} s = ${s3(tp / 2.2e-6)} lifetimes`, `Fraction = e^(−${s3(tp / 2.2e-6)}) = ${ans(fr, '')}`], 'Use the muon’s own time for the decay law.');
    } },
    facts(1, [
      { q: 'The proper time between two events is measured by', a: 'a single clock present at both events', x: ['any clock at rest on the Earth', 'the observer moving fastest', 'two clocks synchronised in the laboratory'] },
      { q: 'A spaceship passes at 0.6c. Its length measured from the Earth is', a: '0.8 of its rest length', x: ['1.25 times its rest length', '0.6 of its rest length', 'equal to its rest length'] },
      { q: 'A particle with γ = 3 has a total energy of', a: '3mc²', x: ['2mc²', 'mc²', '9mc²'] },
      { q: 'For a photon, the energy and momentum are related by', a: 'E = pc', x: ['E = ½pc', 'E = p²/2m', 'E = pc²'] },
      { q: 'Which quantity has the same value in every inertial frame?', a: '(cΔt)² − Δx² for two events', x: ['the time between two events', 'the length of a rod', 'the kinetic energy of a particle'] },
      { q: 'A light source moves directly away from an observer. The light received is', a: 'shifted to longer wavelengths', x: ['shifted to shorter wavelengths', 'unchanged in wavelength', 'slower than c'] },
      { q: 'Adding 0.9c and 0.9c relativistically gives about', a: '0.994c', x: ['1.8c', 'c', '0.9c'] },
      { q: 'The invariant mass of two photons moving in exactly the same direction is', a: 'zero', x: ['the sum of their energies divided by c²', 'twice the energy of one photon divided by c²', 'infinite'] }
    ], 'Relativity rests on proper time, the Lorentz factor and invariants.')
  ]);
