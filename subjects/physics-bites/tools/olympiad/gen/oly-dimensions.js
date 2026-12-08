G('oly-dimensions', [
  // dimensions of a quantity
  { d: 1, make(R) {
    const L = [
      ['force', 'M L T⁻²'], ['energy', 'M L² T⁻²'], ['power', 'M L² T⁻³'], ['pressure', 'M L⁻¹ T⁻²'], ['momentum', 'M L T⁻¹'],
      ['the gravitational constant <i>G</i>', 'M⁻¹ L³ T⁻²'], ['the Planck constant <i>h</i>', 'M L² T⁻¹'], ['viscosity (unit Pa s)', 'M L⁻¹ T⁻¹'],
      ['surface tension (unit N/m)', 'M T⁻²'], ['density', 'M L⁻³'], ['acceleration', 'L T⁻²'], ['impulse', 'M L T⁻¹']
    ];
    const it = R.pick(L), wrong = R.shuffle(L.filter((x) => x[1] !== it[1]).map((x) => x[1]).filter((v, i, a) => a.indexOf(v) === i)).slice(0, 3);
    return C(R, `What are the dimensions of ${it[0]}?`, it[1], wrong, `Build it from a defining equation: force is mass times acceleration, energy is force times distance, and so on. ${it[0][0].toUpperCase() + it[0].slice(1)} has dimensions ${it[1]}.`);
  } },
  // scaling factor with size
  { d: 1, make(R) {
    const k = R.pick([1.5, 2, 2.5, 3, 4, 5, 10]);
    const [what, p, why] = R.pick([
      ['its mass', 3, 'Mass is proportional to volume, which scales as the length cubed.'],
      ['the surface area of its skin', 2, 'Areas scale as the length squared.'],
      ['the cross-sectional area of its leg bones', 2, 'Areas scale as the length squared.'],
      ['the stress in its leg bones when standing', 1, 'Weight scales as k³ and bone area as k², so stress scales as k.'],
      ['its terminal speed when falling through air', 0.5, 'Weight scales as k³ and drag area as k², so v² scales as k and v as √k.'],
      ['the time for one swing of its legs while walking', 0.5, 'A swinging leg is a pendulum, with period proportional to √(l/g).'],
      ['the energy its muscles can deliver in one jump', 3, 'Muscle work is force (∝ k²) times distance (∝ k), so it scales as k³.']
    ]);
    const n = Math.pow(k, p);
    return N(`An animal is scaled up so that every length is multiplied by ${f(k)}, with the same shape and materials. By what factor does ${what} change?`, n, '',
      [`${what[0].toUpperCase() + what.slice(1)} scales as k to the power ${f(p)}.`, `factor = ${f(k)}^${f(p)}`, `= ${ans(n, '')}`], why);
  } },
  // deep-water waves
  { d: 2, make(R) {
    const lam = R.int(4, 60) * 5, v = Math.sqrt(g * lam / (2 * PI));
    if (R.r() < 0.5) return N(`Dimensional analysis shows that the speed of deep-water waves is <i>v</i> = <i>C</i>√(<i>g</i>λ), and the full theory gives <i>C</i> = 1/√(2π). Find the speed of an ocean swell of wavelength ${f(lam)} m.`, v, 'm/s',
      [`v = √(gλ/2π) = √(9.81 × ${f(lam)} ÷ 2π)`, `= √${s3(g * lam / (2 * PI))}`, `= ${ans(v, 'm/s')}`], 'Gravity waves on deep water: only g and the wavelength can set the speed.');
    const vv = R.int(5, 25), L2 = 2 * PI * vv * vv / g;
    return N(`Deep-water waves travel at <i>v</i> = √(<i>g</i>λ/2π). A buoy records a swell moving at ${f(vv)} m/s. What is its wavelength?`, L2, 'm',
      ['λ = 2πv²/g', `= 2π × ${f(vv)}² ÷ 9.81`, `= ${ans(L2, 'm')}`], 'Square both sides and rearrange: longer waves travel faster.');
  } },
  // shallow-water waves: tsunami
  { d: 2, make(R) {
    const h = R.int(10, 60) * 100, D = R.int(10, 80) * 100, v = Math.sqrt(g * h), t = D * 1000 / v / 3600;
    return N(`In shallow water the wave speed can depend only on <i>g</i> and the depth, and the constant is 1. A tsunami crosses ${f(D)} km of ocean of average depth ${f(h)} m. How many hours does it take?`, t, 'h',
      ['v = √(gh) is the only speed that g and h can make', `v = √(9.81 × ${f(h)}) = ${ans(v, 'm/s')}`, `t = ${f(D * 1000)} ÷ ${s3(v)} = ${s3(t * 3600)} s = ${ans(t, 'h')}`], 'For long waves the depth, not the wavelength, sets the speed: v = √(gh).');
  } },
  // Kepler scaling
  { d: 2, make(R) {
    const T1 = R.int(2, 40), r1 = R.int(2, 20) * 10, k = R.pick([1.5, 2, 2.5, 3, 4, 0.5, 0.25]), r2 = r1 * k, T2 = T1 * Math.pow(k, 1.5);
    return N(`A moon orbits a planet at radius ${f(r1)} thousand km with period ${f(T1)} hours. Using only the dimensions of <i>G</i>, the planet’s mass and the radius, find the period of a second moon at ${f(r2)} thousand km, in hours.`, T2, 'h',
      ['[GM] = L³ T⁻², so T ∝ √(r³/GM), that is T ∝ r^(3/2)', `T₂ = ${f(T1)} × (${f(r2)}/${f(r1)})^1.5`, `= ${ans(T2, 'h')}`], 'Kepler’s third law follows from dimensions alone: T² ∝ r³.');
  } },
  // Reynolds number
  { d: 2, make(R) {
    const [what, rho, eta, d, v, vu, vs] = R.pick([
      ['a tennis ball of diameter 6.7 cm flying through air', 1.2, 1.8e-5, 0.067, R.int(10, 50), 'm/s', 1],
      ['a fish 20 cm long swimming in water', 1000, 1.0e-3, 0.2, R.step(0.2, 3, 0.1), 'm/s', 1],
      ['a grain of sand of diameter 0.50 mm sinking in water', 1000, 1.0e-3, 0.0005, R.int(2, 9), 'cm/s', 0.01],
      ['a marble of diameter 1.5 cm sinking in glycerol (density 1260 kg/m³, viscosity 1.4 Pa s)', 1260, 1.4, 0.015, R.int(2, 9), 'cm/s', 0.01],
      ['a pollen grain of diameter 30 μm drifting through air', 1.2, 1.8e-5, 3e-5, R.int(1, 9), 'cm/s', 0.01]
    ]);
    const Re = rho * v * vs * d / eta;
    const fl = rho === 1000 ? ' (water: density 1000 kg/m³, viscosity 1.0 × 10⁻³ Pa s)' : rho === 1.2 ? ' (air: density 1.2 kg/m³, viscosity 1.8 × 10⁻⁵ Pa s)' : '';
    return N(`Find the Reynolds number for ${what}${fl} at ${f(v)} ${vu}.`, Re, '',
      ['Re = ρvd/η', `= ${f(rho)} × ${f(v * vs)} × ${f(d)} ÷ ${f(eta)}`, `= ${ans(Re, '')}`], 'Re compares inertial with viscous forces; use SI units throughout.');
  } },
  // drag power at high Reynolds number
  { d: 2, make(R) {
    const v1 = R.int(10, 25), v2 = v1 + R.int(3, 15), P1 = R.int(4, 20), P2 = P1 * Math.pow(v2 / v1, 3);
    return N(`At high Reynolds number the drag on a cyclist or a car is proportional to ρ<i>v</i>²<i>A</i>. A car needs ${f(P1)} kW to overcome drag at ${f(v1)} m/s. What power does it need to overcome drag at ${f(v2)} m/s?`, P2, 'kW',
      ['F ∝ v², and P = Fv, so P ∝ v³', `P = ${f(P1)} × (${f(v2)}/${f(v1)})³`, `= ${ans(P2, 'kW')}`], 'Power is force times speed, so it rises as the cube of the speed.');
  } },
  // finding an exponent
  { d: 3, make(R) {
    const S = [
      ['The frequency of a wobbling liquid drop depends only on its surface tension γ (unit N/m), its density ρ and its radius <i>r</i>.', [['γ', 0.5], ['ρ', -0.5], ['<i>r</i>', -1.5]], 'f = C√(γ/ρr³)'],
      ['The period of a circular orbit depends only on <i>G</i>, the central mass <i>M</i> and the radius <i>r</i>.', [['<i>G</i>', -0.5], ['<i>M</i>', -0.5], ['<i>r</i>', 1.5]], 'T = C√(r³/GM)'],
      ['The Planck length is made from ħ (unit J s), <i>G</i> and <i>c</i>.', [['ħ', 0.5], ['<i>G</i>', 0.5], ['<i>c</i>', -1.5]], 'l = √(ħG/c³)'],
      ['The Planck time is made from ħ (unit J s), <i>G</i> and <i>c</i>.', [['ħ', 0.5], ['<i>G</i>', 0.5], ['<i>c</i>', -2.5]], 't = √(ħG/c⁵)'],
      ['The Planck mass is made from ħ (unit J s), <i>G</i> and <i>c</i>.', [['ħ', 0.5], ['<i>G</i>', -0.5], ['<i>c</i>', 0.5]], 'm = √(ħc/G)'],
      ['The shortest rotation period of a planet before it flies apart depends only on <i>G</i> and its density ρ.', [['<i>G</i>', -0.5], ['ρ', -0.5]], 'T = C/√(Gρ)'],
      ['The speed of short ripples on water depends only on the surface tension γ (unit N/m), the density ρ and the wavelength λ.', [['γ', 0.5], ['ρ', -0.5], ['λ', -0.5]], 'v = C√(γ/ρλ)'],
      ['The escape speed from a planet depends only on <i>G</i>, its mass <i>M</i> and its radius <i>R</i>.', [['<i>G</i>', 0.5], ['<i>M</i>', 0.5], ['<i>R</i>', -0.5]], 'v = C√(GM/R)'],
      ['The drag on a tiny sphere moving slowly through a liquid depends only on the viscosity η (unit Pa s), its speed <i>v</i> and its radius <i>r</i>.', [['η', 1], ['<i>v</i>', 1], ['<i>r</i>', 1]], 'F = Cηvr'],
      ['The energy released by a blast wave of radius <i>R</i> at time <i>t</i> in air of density ρ depends only on these three.', [['ρ', 1], ['<i>R</i>', 5], ['<i>t</i>', -2]], 'E = CρR⁵/t²']
    ];
    const [setup, pw, res] = R.pick(S), [sym, n] = R.pick(pw);
    return N(`${setup} The result is written as a constant times a product of powers of these quantities. What is the power of ${sym}?`, n, '',
      ['Write each quantity in terms of M, L and T and match the powers on both sides.', `The result is ${res}.`, `The power of ${sym.replace(/<[^>]+>/g, '')} is ${f(n)}.`], 'Match the powers of mass, length and time; with three base dimensions you can solve for three powers.');
  } },
  // spin limit of a planet
  { d: 3, make(R) {
    if (R.r() < 0.5) {
      const rho = R.int(10, 80) * 100, T = Math.sqrt(3 * PI / (Gc * rho));
      return N(`Dimensional analysis shows that a uniform planet of density ρ flies apart if it spins with a period shorter than a constant times (<i>G</i>ρ)<sup>−1/2</sup>, and balancing gravity against the centripetal force at the equator gives the constant √(3π). Find the shortest safe period for a planet of density ${f(rho)} kg/m³.`, T, 's',
        ['GM/R² = ω²R with M = (4/3)πR³ρ gives ω² = (4/3)πGρ', `T = √(3π/Gρ) = √(3π ÷ (6.67 × 10⁻¹¹ × ${f(rho)}))`, `= ${ans(T, 's')}`], 'The radius cancels: only the density sets the spin limit.');
    }
    const fr = R.int(10, 700), T = 1 / fr, rho = 3 * PI / (Gc * T * T);
    return N(`A uniform star flies apart if its rotation period is shorter than √(3π/<i>G</i>ρ). A pulsar spins ${f(fr)} times per second. What is the least possible density of the pulsar?`, rho, 'kg/m³',
      [`T = 1/${f(fr)} = ${s3(T)} s`, `ρ ≥ 3π/(GT²) = 3π ÷ (6.67 × 10⁻¹¹ × ${s3(T)}²)`, `= ${ans(rho, 'kg/m³')}`], 'Gravity at the equator must supply the centripetal force, and the radius cancels.');
  } },
  // Stokes terminal speed
  { d: 2, make(R) {
    const r = R.int(2, 30), v = 2 * Math.pow(r * 1e-6, 2) * 1000 * g / (9 * 1.8e-5) * 1000;
    return N(`A water droplet of radius ${f(r)} μm falls through air of viscosity 1.8 × 10⁻⁵ Pa s. Its Reynolds number is small, so the drag is given by Stokes’ law, <i>F</i> = 6πη<i>r</i><i>v</i>. Ignoring buoyancy, find its terminal speed in mm/s.`, v, 'mm/s',
      ['(4/3)πr³ρg = 6πηrv, so v = 2r²ρg/9η', `= 2 × (${f(r)} × 10⁻⁶)² × 1000 × 9.81 ÷ (9 × 1.8 × 10⁻⁵)`, `= ${ans(v, 'mm/s')}`], 'At low Reynolds number drag is proportional to speed, and terminal speed grows as r².');
  } },
  // molecules in a room
  { d: 1, make(R) {
    const a = R.int(3, 12), b = R.int(3, 10), hh = R.step(2.4, 4, 0.2), T = R.int(15, 25), V = a * b * hh, Nm = 1.01e5 * V / (kB * (T + 273));
    return N(`Estimate the number of gas molecules in a room ${f(a)} m by ${f(b)} m by ${f(hh)} m, at ${f(T)} °C and a pressure of 1.01 × 10⁵ Pa.`, Nm, '',
      [`V = ${f(a)} × ${f(b)} × ${f(hh)} = ${f(V)} m³`, `N = pV/kT = 1.01 × 10⁵ × ${f(V)} ÷ (1.38 × 10⁻²³ × ${f(T + 273)})`, `= ${ans(Nm, '')}`], 'Use pV = NkT with the temperature in kelvin.');
  } },
  // dimensionless or not
  { d: 1, make(R) {
    const list = [
      { q: 'A fluid of density ρ and viscosity η flows at speed <i>v</i> past an object of size <i>d</i>. Which of these quantities is dimensionless?', a: 'the Reynolds number ρ<i>v</i><i>d</i>/η', x: ['viscosity η', 'the product ρ<i>v</i><i>d</i>', 'the ratio <i>v</i>/<i>d</i>', 'the product η<i>v</i>'] },
      { q: 'Which of these angular quantities has no dimensions?', a: 'an angle measured in radians', x: ['an angular velocity', 'a frequency', 'the period of an orbit', 'an angular acceleration'] },
      { q: 'A wire is stretched. Which of these quantities has no dimensions?', a: 'the strain, extension divided by original length', x: ['the stress, force divided by area', 'the Young modulus', 'the spring constant', 'the extension'] },
      { q: 'In <i>x</i> = <i>A</i> e<sup>−<i>bt</i></sup>, where <i>t</i> is a time, what must the dimensions of <i>b</i> be?', a: 'T⁻¹', x: ['T', 'L T⁻¹', 'none', 'L'] },
      { q: 'In <i>y</i> = <i>A</i> sin(<i>kx</i> − ω<i>t</i>), where <i>x</i> is a distance, what must the dimensions of <i>k</i> be?', a: 'L⁻¹', x: ['L', 'T⁻¹', 'none', 'L T⁻¹'] },
      { q: 'Which pair of quantities has the same dimensions?', a: 'torque and energy', x: ['force and momentum', 'power and energy', 'pressure and force', 'impulse and energy'] },
      { q: 'The Planck constant has the same dimensions as which quantity?', a: 'angular momentum', x: ['energy', 'torque', 'momentum', 'power'] },
      { q: 'Which of these is the dimensionless Froude number, for a walker of leg length <i>l</i> moving at speed <i>v</i>?', a: '<i>v</i>²/<i>gl</i>', x: ['<i>v</i>/<i>gl</i>', '<i>v</i><i>l</i>/<i>g</i>', '<i>gl</i>/<i>v</i>', '<i>v</i>²<i>l</i>/<i>g</i>'] },
      { q: 'Pressure has the same dimensions as which of these?', a: 'energy per unit volume', x: ['energy per unit area', 'force per unit length', 'power per unit area', 'momentum per unit volume'] },
      { q: 'Surface tension (unit N/m) has the same dimensions as which of these?', a: 'energy per unit area', x: ['energy per unit volume', 'force per unit area', 'pressure', 'power per unit length'] }
    ];
    const it = R.pick(list);
    return C(R, it.q, it.a, R.shuffle(it.x).slice(0, 3), 'Write each quantity in terms of M, L and T and compare. Anything inside an exponential or a sine must be a pure number.');
  } }
]);
