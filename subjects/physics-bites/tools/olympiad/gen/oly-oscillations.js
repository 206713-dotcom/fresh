  /* ---------- Olympiad: small oscillations ---------- */
  G('oly-oscillations', [
    { d: 1, make(R) {
      const m = R.step(0.1, 2, 0.1), k1 = R.int(10, 200), k2 = R.int(10, 200), ser = R.r() < 0.5, k = ser ? k1 * k2 / (k1 + k2) : k1 + k2, T = 2 * PI * Math.sqrt(m / k);
      return N(`${AN(m)} kg mass is attached to two springs of stiffness ${f(k1)} N/m and ${f(k2)} N/m, connected ${ser ? 'one after the other (in series)' : 'side by side (in parallel)'}. What is the period of its oscillations?`, T, 's',
        [ser ? `In series the compliances add: k = k₁k₂/(k₁ + k₂) = ${s3(k)} N/m` : `In parallel the stiffnesses add: k = k₁ + k₂ = ${f(k)} N/m`, `T = 2π√(m/k) = 2π√(${f(m)} / ${s3(k)})`, `= ${ans(T, 's')}`],
        ser ? 'In series each spring carries the whole force, so the combination is softer than either spring.' : 'In parallel both springs stretch by the same amount, so their forces add.');
    } },
    { d: 1, make(R) {
      const Lc = R.step(0.2, 1.6, 0.05), liq = R.pick(['water', 'mercury', 'oil', 'alcohol']), T = 2 * PI * Math.sqrt(Lc / (2 * g));
      return N(`A column of ${liq} of total length ${f(Lc)} m, measured along the tube, sits in a narrow U-tube. It is disturbed slightly. What is the period of its oscillations?`, T, 's',
        ['Raising one side by y gives a height difference of 2y, so the restoring force is 2ρgAy on a mass ρAL', `ω² = 2g/L, so T = 2π√(L/2g) = 2π√(${f(Lc)} / ${f(2 * g)})`, `= ${ans(T, 's')}`], 'The density cancels: it appears in both the restoring force and the mass.');
    } },
    { d: 1, make(R) {
      const A = R.step(20, 200, 10), rho = R.pick([1000, 1030, 800]), m = p3(rho * A * 1e-4 * R.step(0.05, 0.6, 0.01)), h = m / (rho * A * 1e-4), T = 2 * PI * Math.sqrt(h / g);
      return N(`A cylinder of mass ${f(m)} kg and cross-sectional area ${f(A)} cm² floats upright in a liquid of density ${f(rho)} kg/m³. It is pushed down slightly and released. What is the period of its bobbing?`, T, 's',
        [`Floating: m = ρAh, so h = ${f(m)} / (${f(rho)} × ${f(A * 1e-4)}) = ${s3(h)} m`, 'The stiffness is ρgA, so ω² = ρgA/m = g/h', `T = 2π√(h/g) = 2π√(${s3(h)} / 9.81) = ${ans(T, 's')}`], 'A float bobs like a pendulum whose length is the depth it sits at.');
    } },
    facts(1, [
      { q: 'A mass on a vertical spring is taken to the Moon, where gravity is weaker. Its period of oscillation', a: 'is unchanged, because gravity only moves the equilibrium point', x: ['increases, because the weight is smaller', 'decreases, because the spring stretches less', 'becomes zero'] },
      { q: 'The small-oscillation frequency about an equilibrium of a potential U(x) depends on', a: 'the second derivative of U at the equilibrium and the mass', x: ['the value of U at the equilibrium', 'the first derivative of U at the equilibrium', 'only the depth of the potential well'] },
      { q: 'An equilibrium where U″(x₀) is negative is', a: 'unstable: a small displacement grows instead of oscillating', x: ['stable, with a high frequency', 'stable, with a low frequency', 'neutral: the particle stays wherever it is put'] },
      { q: 'Two identical springs are put side by side and both attached to the same mass. Compared with one spring, the period', a: 'falls by a factor of √2', x: ['rises by a factor of √2', 'halves', 'doubles'] },
      { q: 'A floating log bobs up and down. The deeper it floats, the', a: 'longer its period, because T = 2π√(h/g)', x: ['shorter its period', 'higher its frequency', 'faster its damping, but the period is fixed'] },
      { q: 'For a lightly damped oscillator, the energy decays', a: 'twice as fast as the amplitude, because energy goes as amplitude squared', x: ['at the same rate as the amplitude', 'half as fast as the amplitude', 'linearly with time'] },
      { q: 'Water in a U-tube is replaced by mercury filling the same length of tube. The period of oscillation', a: 'stays the same, because density cancels', x: ['becomes shorter, because mercury is denser', 'becomes longer, because mercury is heavier', 'becomes zero, because mercury does not wet glass'] },
      { q: 'A simple pendulum and a uniform rod of the same length both swing from one end. Which has the shorter period?', a: 'The rod, because its equivalent length is only two thirds of its length', x: ['The pendulum, because its mass is concentrated at the bottom', 'They have the same period, because the lengths are equal', 'It depends on the masses'] }
    ], 'Small oscillations: ω² = stiffness ÷ effective mass, where the stiffness is the curvature of the potential energy.'),
    { d: 2, make(R) {
      const Lr = R.step(0.4, 2, 0.1), x = R.step(0.05, 0.4, 0.05), d = Lr * (0.5 - x), Le = Lr * Lr / (12 * d) + d, T = 2 * PI * Math.sqrt(Le / g);
      return N(`A uniform rod ${f(Lr)} m long swings in a vertical plane about a horizontal axis through a point ${f(+(x * Lr).toFixed(4))} m from one end. What is its period of small oscillations?`, T, 's',
        [`The pivot is d = ${f(Lr / 2)} − ${f(+(x * Lr).toFixed(4))} = ${s3(d)} m from the centre`, `I = mL²/12 + md², so the equivalent length is L²/12d + d = ${s3(Le)} m`, `T = 2π√(${s3(Le)} / 9.81) = ${ans(T, 's')}`], 'Physical pendulum: T = 2π√(I/mgd), with I from the parallel axis theorem.');
    } },
    { d: 2, make(R) {
      const [nm, fac, fs] = R.pick([['solid ball', 7 / 5, '7/5'], ['thin hollow ball', 5 / 3, '5/3'], ['solid cylinder', 3 / 2, '3/2'], ['thin-walled pipe', 2, '2']]);
      const Rb = R.step(0.2, 2, 0.1), r = R.step(1, 5, 0.5), T = 2 * PI * Math.sqrt(fac * (Rb - r / 100) / g);
      return N(`A ${nm} of radius ${f(r)} cm rolls without slipping back and forth near the bottom of a ${nm.includes('ball') ? 'spherical bowl' : 'cylindrical trough'} of radius ${f(Rb)} m. What is the period of its small oscillations?`, T, 's',
        [`The centre moves on a circle of radius R − r = ${s3(Rb - r / 100)} m`, `Rolling multiplies the kinetic energy by 1 + I/mr² = ${fs}, so ω² = g/(${fs} × (R − r))`, `T = 2π√(${fs} × ${s3(Rb - r / 100)} / 9.81) = ${ans(T, 's')}`], 'Spin energy acts like extra mass and slows the oscillation.');
    } },
    { d: 2, make(R) {
      const fr = R.pick([0.5, 1, 2, 5, 50, 110, 220, 440]), n = R.int(5, 400), [txt, r] = R.pick([['half', 0.5], ['a third', 1 / 3], ['a tenth', 0.1], ['a quarter', 0.25]]), Q = PI * n / Math.log(1 / r);
      return N(`An oscillator of frequency ${f(fr)} Hz is lightly damped. Its amplitude falls to ${txt} of its starting value in ${f(n)} complete cycles. What is its quality factor Q?`, Q, '',
        ['Each cycle the amplitude falls by the factor e^(−π/Q)', `After N cycles: Nπ/Q = ln(1/${s3(r)}) = ${s3(Math.log(1 / r))}`, `Q = ${f(n)}π / ${s3(Math.log(1 / r))} = ${ans(Q, '')}`], 'Q is about π times the number of cycles for the amplitude to fall by a factor e.');
    } },
    { d: 2, make(R) {
      const m = R.step(0.1, 2, 0.1), M = R.step(0.1, 2, 0.1), k = R.int(20, 400), [nm, c, cs] = R.pick([['uniform disc', 0.5, 'M/2'], ['thin ring', 1, 'M']]), Me = m + c * M, T = 2 * PI * Math.sqrt(Me / k);
      return N(`${AN(m)} kg mass hangs from a light string that passes over a pulley, a ${nm} of mass ${f(M)} kg, and is tied to a vertical spring of stiffness ${f(k)} N/m fixed to the floor. The string does not slip. What is the period of small vertical oscillations?`, T, 's',
        [`The pulley adds I/r² = ${cs} to the moving mass`, `Effective mass = ${f(m)} + ${f(c * M)} = ${s3(Me)} kg`, `T = 2π√(${s3(Me)} / ${f(k)}) = ${ans(T, 's')}`], 'Energy method: every moving part adds to the effective mass; gravity only shifts equilibrium.');
    } },
    { d: 3, make(R) {
      const a = R.step(0.5, 5, 0.5), b = R.step(1, 8, 0.5), m = R.step(0.1, 1, 0.1), x0 = 2 * a / b, U2 = 6 * a / Math.pow(x0, 4) - 2 * b / Math.pow(x0, 3), w = Math.sqrt(U2 / m);
      return N(`A particle of mass ${f(m)} kg moves along the x-axis (x > 0) in the potential U(x) = a/x² − b/x, with a = ${f(a)} J m² and b = ${f(b)} J m. What is the angular frequency of its small oscillations about equilibrium?`, w, 'rad/s',
        [`U′ = −2a/x³ + b/x² = 0 gives x₀ = 2a/b = ${s3(x0)} m`, `U″(x₀) = 6a/x₀⁴ − 2b/x₀³ = ${s3(U2)} J/m²`, `ω = √(U″/m) = √(${s3(U2)} / ${f(m)}) = ${ans(w, 'rad/s')}`], 'Any stable equilibrium is a spring of stiffness U″(x₀).');
    } },
    { d: 3, make(R) {
      const Lp = R.step(0.3, 2, 0.1), m = R.step(0.1, 1, 0.05), k = R.step(0.02, 0.5, 0.02), w1 = Math.sqrt(g / Lp), w2 = Math.sqrt(g / Lp + 2 * k / m), t = PI / (w2 - w1);
      return N(`Two identical pendulums of length ${f(Lp)} m with bobs of mass ${f(m)} kg are joined by a light spring of stiffness ${f(k)} N/m. One bob is pulled aside and released; the other starts at rest at equilibrium. After how long has all the motion passed to the second pendulum?`, t, 's',
        [`In-step mode: ω₁ = √(g/L) = ${s3(w1, 4)} rad/s`, `Opposite mode: ω₂ = √(g/L + 2k/m) = ${s3(w2, 4)} rad/s`, `t = π/(ω₂ − ω₁) = π / ${s3(w2 - w1)} = ${ans(t, 's')}`], 'The two modes drift out of phase; the energy swaps when they are half a cycle apart.');
    } },
    { d: 3, make(R) {
      const m = R.step(0.05, 0.5, 0.05), k = R.int(10, 100), l0 = R.step(0.1, 0.3, 0.05), d = +(l0 + R.step(0.05, 0.3, 0.05)).toFixed(3), K = k * (1 - l0 / d), T = 2 * PI * Math.sqrt(m / K);
      return N(`A bead of mass ${f(m)} kg slides on a smooth straight horizontal wire. A spring of stiffness ${f(k)} N/m and natural length ${f(l0)} m joins it to a fixed point ${f(d)} m from the wire. What is the period of small oscillations of the bead along the wire?`, T, 's',
        [`For small x the spring length is √(d² + x²) ≈ d + x²/2d`, `U ≈ const + ½k(1 − l₀/d)x², so K = ${f(k)} × (1 − ${f(l0)}/${f(d)}) = ${s3(K)} N/m`, `T = 2π√(m/K) = 2π√(${f(m)} / ${s3(K)}) = ${ans(T, 's')}`], 'The sideways stiffness is the spring tension divided by its length.');
    } },
    facts(3, [
      { q: 'One of two coupled identical pendulums is set swinging. Why does its motion die away and then return?', a: 'It excites both normal modes, which drift in and out of phase', x: ['The spring absorbs the energy and then gives it back to the same pendulum', 'Damping removes the energy and the spring restores it', 'The pendulums resonate at twice the natural frequency'] },
      { q: 'An oscillator with Q = 1000 is driven near resonance. The width of its resonance peak in angular frequency is about', a: 'ω₀/1000', x: ['1000ω₀', 'ω₀/√1000', 'independent of Q'] },
      { q: 'A uniform rod swings about a pivot that is moved closer and closer to its centre. Its period', a: 'first falls, then rises without limit as the pivot reaches the centre', x: ['falls steadily to zero', 'rises steadily the whole time', 'stays the same, because the length is unchanged'] },
      { q: 'A spring of mass mₛ supports a mass m. To a good approximation the effective oscillating mass is', a: 'm + mₛ/3', x: ['m + mₛ', 'm + mₛ/2', 'm'] },
      { q: 'A ball rolls without slipping in a bowl. Making the ball out of a denser material of the same size', a: 'leaves the period unchanged, because mass cancels', x: ['makes the period shorter', 'makes the period longer', 'stops it rolling without slipping'] },
      { q: 'For small oscillations of an angle θ, the angular frequency is', a: 'ω² = U″(θ₀)/I, using the moment of inertia', x: ['ω² = U″(θ₀)/m, using the mass', 'ω² = U′(θ₀)/I', 'ω² = I/U″(θ₀)'] },
      { q: 'A lightly damped oscillator has quality factor Q. In each cycle it loses a fraction of its energy equal to about', a: '2π/Q', x: ['1/Q', 'Q/2π', 'π/Q'] },
      { q: 'Two identical masses on springs are coupled by a much weaker spring. Making the coupling spring weaker still', a: 'makes the energy take longer to swap from one mass to the other', x: ['makes the energy swap faster', 'stops the energy swapping at all', 'changes the in-step mode frequency'] }
    ], 'Normal modes, Q and effective inertia: the deeper ideas behind small oscillations.')
  ]);
