  G('oly-kinetic', [
    // root mean square speed of a gas
    { d: 1, make(R) {
      const [name, M] = R.pick([['helium', 0.004], ['neon', 0.0202], ['nitrogen', 0.028], ['oxygen', 0.032], ['argon', 0.040], ['carbon dioxide', 0.044], ['hydrogen', 0.002]]),
        T = R.step(150, 900, 10), v = Math.sqrt(3 * Rm * T / M);
      return N(`What is the root mean square speed of ${name} molecules (molar mass ${f(M * 1000)} g/mol) at ${f(T)} K? Take R = 8.31 J mol⁻¹ K⁻¹.`, v, 'm/s',
        ['c_rms = √(3RT/M), with M in kg/mol', `= √(3 × 8.31 × ${f(T)} ÷ ${f(M)})`, `= ${ans(v, 'm/s')}`], 'The molar mass must be in kilograms per mole.');
    } },
    // pressure from density and rms speed
    { d: 1, make(R) {
      const rho = R.step(0.1, 2.5, 0.05), c = R.step(300, 1500, 10), p = rho * c * c / 3;
      return N(`A gas of density ${f(rho)} kg/m³ has molecules with a root mean square speed of ${f(c)} m/s. What is its pressure?`, p, 'Pa',
        ['p = ⅓ρ⟨c²⟩', `= ⅓ × ${f(rho)} × ${f(c)}²`, `= ${ans(p, 'Pa')}`], 'The one third comes from sharing the motion equally between three directions.');
    } },
    // heat flow through a slab
    { d: 1, make(R) {
      const [mat, k] = R.pick([['glass', 1.0], ['brick', 0.72], ['concrete', 1.4], ['wood', 0.15], ['ice', 2.2]]),
        A = R.step(0.5, 12, 0.5), L = R.step(0.02, 0.25, 0.005), dT = R.int(5, 40), P = k * A * dT / L;
      return N(`A ${mat} slab (k = ${f(k)} W m⁻¹ K⁻¹) has area ${f(A)} m² and thickness ${f(L * 1000)} mm. Its faces differ in temperature by ${f(dT)} K. What is the rate of heat flow through it?`, P, 'W',
        ['P = kAΔT/L', `= ${f(k)} × ${f(A)} × ${f(dT)} ÷ ${f(L)}`, `= ${ans(P, 'W')}`], 'Fourier’s law: thickness in metres.');
    } },
    // interface temperature of a two-layer wall
    { d: 2, make(R) {
      const A = R.step(1, 10, 0.5), L1 = R.step(0.05, 0.2, 0.01), k1 = R.pick([0.6, 0.72, 0.8, 1.0, 1.2]), L2 = R.step(0.02, 0.1, 0.01), k2 = R.pick([0.025, 0.03, 0.035, 0.04]),
        Tin = R.int(18, 24), Tout = R.int(-10, 5), R1 = L1 / (k1 * A), R2 = L2 / (k2 * A), P = (Tin - Tout) / (R1 + R2), Ti = Tin - P * R1;
      return N(`A wall of area ${f(A)} m² has an inner layer of brick ${f(L1 * 100)} cm thick (k = ${f(k1)} W m⁻¹ K⁻¹) and an outer layer of foam ${f(L2 * 100)} cm thick (k = ${f(k2)} W m⁻¹ K⁻¹). The inside surface is at ${f(Tin)} °C and the outside surface at ${f(Tout).replace('-', '−')} °C. What is the temperature where the brick meets the foam?`, Ti, '°C',
        [`R_brick = L/(kA) = ${s3(R1)} K/W, R_foam = ${s3(R2)} K/W`, `P = ΔT/(R_brick + R_foam) = ${f(Tin - Tout)} ÷ ${s3(R1 + R2)} = ${ans(P, 'W')}`, `T = ${f(Tin)} − P × R_brick = ${ans(Ti, '°C')}`], 'The same heat flows through both layers, so each drop is in proportion to its resistance.');
    } },
    // Wien's law
    { d: 2, make(R) {
      const [what, T] = R.pick([['a red dwarf star', R.step(2800, 3800, 100)], ['a star', R.step(4000, 12000, 250)], ['a lamp filament', R.step(2400, 3200, 100)], ['a hot plate', R.step(500, 900, 50)], ['the skin of a person', R.step(305, 310, 1)]]),
        lam = 2.9e-3 / T * 1e9;
      return N(`What is the wavelength of peak emission from ${what} at ${f(T)} K? Take Wien’s constant as 2.90 × 10⁻³ m K and give the answer in nanometres.`, lam, 'nm',
        ['λ_max = b/T', `= 2.90 × 10⁻³ ÷ ${f(T)} m`, `= ${ans(lam, 'nm')}`], 'Hotter bodies peak at shorter wavelengths.');
    } },
    // radius of a star from luminosity and temperature
    { d: 2, make(R) {
      const Lr = R.step(0.2, 50, 0.1), T = R.step(3000, 12000, 100), L = Lr * 3.83e26, r = Math.sqrt(L / (4 * PI * sig * Math.pow(T, 4)));
      return N(`A star has a luminosity of ${f(Lr)} times the Sun’s (the Sun’s is 3.83 × 10²⁶ W) and a surface temperature of ${f(T)} K. Treating it as a black body, what is its radius? Take σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.`, r, 'm',
        ['L = 4πr²σT⁴', `r = √(L/(4πσT⁴)) = √(${f(L)} ÷ (4π × 5.67 × 10⁻⁸ × ${f(T)}⁴))`, `= ${ans(r, 'm')}`], 'The whole spherical surface radiates.');
    } },
    // equilibrium temperature of a planet
    { d: 3, make(R) {
      const T = R.step(3500, 9000, 100), Rs = R.step(0.5, 2, 0.1) * 6.96e8, dAU = R.step(0.1, 5, 0.1), d = dAU * 1.5e11, a = R.step(0, 0.6, 0.05), Tp = T * Math.sqrt(Rs / (2 * d)) * Math.pow(1 - a, 0.25);
      return N(`A planet with albedo ${f(a)} orbits a star of radius ${f(Rs)} m and surface temperature ${f(T)} K at a distance of ${f(d)} m. Assuming the planet spins fast and has no atmosphere to trap heat, what is its equilibrium temperature?`, Tp, 'K',
        ['Absorbed (1 − a)πr²σT_s⁴(R_s/d)² = emitted 4πr²σT⁴', `T = T_s √(R_s/2d)(1 − a)^¼ = ${f(T)} × √(${s3(Rs / (2 * d))}) × ${s3(Math.pow(1 - a, 0.25))}`, `= ${ans(Tp, 'K')}`], 'Absorb on the disc πr², emit from the sphere 4πr².');
    } },
    // Newton's law of cooling: time to reach a temperature
    { d: 3, make(R) {
      const T0 = R.int(15, 25), T1 = R.int(70, 95), t1 = R.int(3, 12), T2 = R.int(Math.ceil((T0 + T1) / 2) + 2, T1 - 8), T3 = R.int(T0 + 3, Math.floor((T0 + T2) / 2)),
        tau = t1 / Math.log((T1 - T0) / (T2 - T0)), t = tau * Math.log((T1 - T0) / (T3 - T0));
      return N(`A drink at ${f(T1)} °C is left in a room at ${f(T0)} °C. It cools to ${f(T2)} °C in ${f(t1)} minutes. Assuming Newton’s law of cooling, how many minutes after it was left does it reach ${f(T3)} °C?`, t, 'min',
        [`The excess temperature decays exponentially: ${f(T1 - T0)} K to ${f(T2 - T0)} K in ${f(t1)} min`, `τ = ${f(t1)} ÷ ln(${f(T1 - T0)}/${f(T2 - T0)}) = ${s3(tau)} min`, `t = τ ln(${f(T1 - T0)}/${f(T3 - T0)}) = ${ans(t, 'min')}`], 'Equal times give equal fractional drops in the temperature difference.');
    } },
    // mean free path
    { d: 3, make(R) {
      const p = R.pick([1e5, 5e4, 2e4, 1e3, 100, 10]), T = R.step(250, 500, 10), d = R.step(2.5, 4, 0.1) * 1e-10, n = p / (kB * T), lam = 1 / (Math.SQRT2 * n * PI * d * d);
      return N(`A gas at ${f(p)} Pa and ${f(T)} K has molecules of effective diameter ${f(d)} m. What is their mean free path? Take k = 1.38 × 10⁻²³ J/K.`, lam, 'm',
        [`n = p/kT = ${s3(n)} m⁻³`, 'λ = 1/(√2 nπd²)', `= ${ans(lam, 'm')}`], 'The mean free path is inversely proportional to the pressure.');
    } },
    // wall and window in parallel
    { d: 2, make(R) {
      const Aw = R.step(1, 4, 0.5), At = Aw + R.step(6, 20, 1), Uwall = R.step(0.2, 0.6, 0.05), Uwin = R.step(1.2, 5.6, 0.2), dT = R.int(10, 30),
        P = (Uwall * (At - Aw) + Uwin * Aw) * dT;
      return N(`An outside wall has total area ${f(At)} m², including a window of ${f(Aw)} m². The wall loses ${f(Uwall)} W per square metre per kelvin and the window loses ${f(Uwin)} W per square metre per kelvin. What is the total rate of heat loss when the inside is ${f(dT)} K warmer than outside?`, P, 'W',
        ['Wall and window are side by side, so their heat flows add (parallel paths)', `P = (${f(Uwall)} × ${f(At - Aw)} + ${f(Uwin)} × ${f(Aw)}) × ${f(dT)}`, `= ${ans(P, 'W')}`], 'Parallel thermal paths: add the conductances.');
    } },
    // equipartition: heat at constant volume
    { d: 2, make(R) {
      const [gas, fdeg] = R.pick([['helium', 3], ['argon', 3], ['nitrogen', 5], ['oxygen', 5], ['hydrogen', 5]]), n = R.step(0.2, 5, 0.1), dT = R.int(10, 200), Q = n * fdeg / 2 * Rm * dT;
      return N(`How much heat is needed to raise the temperature of ${f(n)} mol of ${gas} by ${f(dT)} K at constant volume, near room temperature? Take R = 8.31 J mol⁻¹ K⁻¹.`, Q, 'J',
        [`For ${gas}, f = ${fdeg} degrees of freedom here, so C_V = ${fdeg}/2 R`, `Q = n(f/2)RΔT = ${f(n)} × ${fdeg / 2} × 8.31 × ${f(dT)}`, `= ${ans(Q, 'J')}`], 'Each degree of freedom holds ½kT per molecule, ½RT per mole.');
    } },
    facts(1, [
      { q: 'At the same temperature, which molecules have the largest root mean square speed?', a: 'Hydrogen', x: ['Oxygen', 'Carbon dioxide', 'Nitrogen'], w: 'Equal mean kinetic energy means c_rms ∝ 1/√M, so the lightest molecule is fastest.' },
      { q: 'What does the absolute temperature of an ideal gas measure?', a: 'The mean translational kinetic energy of its molecules', x: ['The total momentum of its molecules', 'The number of molecules per unit volume', 'The mean free path of its molecules'], w: '½m⟨c²⟩ = 3/2 kT.' },
      { q: 'Layers of a composite wall are in series. Which quantity is the same for every layer in the steady state?', a: 'The rate of heat flow', x: ['The temperature drop', 'The thermal resistance', 'The temperature gradient'], w: 'Heat cannot pile up between layers, so the same power crosses each one.' },
      { q: 'How many degrees of freedom does a nitrogen molecule have at room temperature?', a: '5', x: ['3', '6', '7'], w: 'Three translations and two rotations; the vibration is frozen out.' },
      { q: 'A planet absorbs sunlight on which area?', a: 'Its cross-section πr²', x: ['Its whole surface 4πr²', 'Half its surface 2πr²', 'Its volume divided by its radius'], w: 'Sunlight arrives as a parallel beam, so it is caught by the disc the planet presents.' },
      { q: 'How does the total power radiated by a black body depend on its absolute temperature T?', a: 'It is proportional to T⁴', x: ['It is proportional to T', 'It is proportional to T²', 'It is proportional to 1/T'], w: 'Stefan–Boltzmann law: P = σAT⁴.' },
      { q: 'The pressure of a gas is doubled at constant temperature. What happens to the mean free path of its molecules?', a: 'It halves', x: ['It doubles', 'It stays the same', 'It falls by a factor of √2'], w: 'λ = kT/(√2πd²p): twice as many molecules per cubic metre means half the distance between collisions.' },
      { q: 'What is the ratio of heat capacities γ for a monatomic ideal gas?', a: '5/3', x: ['7/5', '9/7', '4/3'], w: 'f = 3, so γ = 1 + 2/3 = 5/3.' },
      { q: 'In Newton’s law of cooling, what happens in each equal interval of time?', a: 'The temperature difference falls by the same factor', x: ['The temperature falls by the same number of degrees', 'The rate of cooling stays the same', 'The temperature difference falls by the same amount'], w: 'The temperature difference decays exponentially.' },
      { q: 'A good absorber of radiation at some wavelength is also', a: 'a good emitter at that wavelength', x: ['a good reflector at that wavelength', 'a poor emitter at that wavelength', 'transparent at that wavelength'], w: 'Kirchhoff’s law of radiation: emissivity equals absorptivity, otherwise a body could heat itself above its surroundings.' }
    ])
  ]);
