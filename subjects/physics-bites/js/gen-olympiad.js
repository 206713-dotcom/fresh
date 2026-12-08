/* Physics Bites: made by tools/olympiad/build.js from tools/olympiad/. Do not edit by hand. (gen-head.js and gen/<id>.js) */
(function () {
  const G = PB.gen, f = PB.fnum;
  // constants (SI); olympiad questions use these values unless they say otherwise
  const g = 9.81, c = 3.00e8, e = 1.60e-19, h = 6.63e-34, me = 9.11e-31, mp = 1.67e-27, amu = 1.66e-27, e0 = 8.85e-12, mu0 = 4 * Math.PI * 1e-7,
    Gc = 6.67e-11, NA = 6.02e23, kB = 1.38e-23, Rm = 8.31, sig = 5.67e-8, ke = 8.99e9;
  const PI = Math.PI, deg = PI / 180, sin = x => Math.sin(x * deg), cos = x => Math.cos(x * deg), tan = x => Math.tan(x * deg);
  // x rounded properly to n s.f. (3 by default) as a string
  const s3 = (x, n) => { n = n || 3; return PB.sf(+(+x).toPrecision(n), n); };
  // an answer with its unit
  const ans = (x, u, n) => s3(x, n) + (u ? (u === '°' ? '' : ' ') + u : '');
  // a given value rounded to 3 s.f. (so the answer is worked from what is printed)
  const p3 = x => +(+x).toPrecision(3);
  const N = (q, n, u, steps, w) => ({ q, n, u, steps, w });
  // 'a 5' but 'an 8', 'an 11', 'an 18'
  const aN = x => (/^(8|1[18](\.\d+)?$|1[18]\d{3}(\.\d+)?$)/.test(f(x)) ? 'an ' : 'a ') + f(x), AN = x => { const s = aN(x); return s[0].toUpperCase() + s.slice(1); };
  const C = (R, q, right, wrong, w) => { const m = R.mc(right, wrong); return { q, o: m.o, k: m.k, w }; };
  // a choice template from a list of facts { q, a, x: [wrong, ...], w? }; w is the shared key idea
  const facts = (d, list, w) => ({ d, make: R => { const it = R.pick(list); return C(R, it.q, it.a, R.shuffle(it.x).slice(0, 3), it.w || w); } });
  void [g, c, e, h, me, mp, amu, e0, mu0, Gc, NA, kB, Rm, sig, ke, sin, cos, tan, p3, aN, AN, facts];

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

G('oly-frames', [
  // rain on a moving vehicle
  { d: 1, make(R) {
    const vr = R.int(4, 12), vc = R.int(3, 30), who = R.pick(['a car', 'a cyclist', 'a runner', 'a train']), th = Math.atan(vc / vr) / deg;
    return N(`Rain falls vertically at ${f(vr)} m/s. ${who[0].toUpperCase() + who.slice(1)} moves horizontally at ${f(vc)} m/s. At what angle to the vertical does the rain seem to fall, as seen by ${who.replace(/^a /, 'the ')}?`, th, '°',
      [`Relative to ${who.replace(/^a /, 'the ')}, the rain moves ${f(vr)} m/s down and ${f(vc)} m/s backwards.`, `tan θ = ${f(vc)} ÷ ${f(vr)}`, `θ = ${ans(th, '°')}`], 'Subtract the observer’s velocity: the rain gains a backward horizontal component.');
  } },
  // apparent weight in a lift
  { d: 1, make(R) {
    const m = R.int(40, 95), a = R.step(0.5, 4, 0.5), up = R.r() < 0.5, F = m * (g + (up ? a : -a));
    return N(`${AN(m)} kg person stands on scales in a lift that accelerates ${up ? 'upwards' : 'downwards'} at ${f(a)} m/s². What do the scales read?`, F, 'N',
      [`In the lift’s frame, g_eff = 9.81 ${up ? '+' : '−'} ${f(a)} = ${s3(g + (up ? a : -a))} m/s²`, `reading = m g_eff = ${f(m)} × ${s3(g + (up ? a : -a))}`, `= ${ans(F, 'N')}`], 'The pseudo-force −ma adds to or subtracts from the weight.');
  } },
  // river crossing
  { d: 2, make(R) {
    const w = R.int(4, 30) * 5, v = R.step(1.5, 5, 0.5), u = R.step(0.5, v - 0.5, 0.5), k = R.int(0, 2);
    if (k === 0) { const x = u * w / v; return N(`A river ${f(w)} m wide flows at ${f(u)} m/s. A boat that moves at ${f(v)} m/s relative to the water crosses in the shortest possible time. How far downstream does it land?`, x, 'm',
      [`Point straight across: t = ${f(w)} ÷ ${f(v)} = ${s3(w / v)} s`, `drift = ${f(u)} × ${s3(w / v)}`, `= ${ans(x, 'm')}`], 'The current does not change the crossing time; it only carries the boat downstream.'); }
    if (k === 1) { const th = Math.asin(u / v) / deg; return N(`A river flows at ${f(u)} m/s. A boat moves at ${f(v)} m/s relative to the water. At what angle upstream of the straight-across direction must it head to land directly opposite?`, th, '°',
      [`The upstream component must cancel the current: v sin θ = u`, `sin θ = ${f(u)} ÷ ${f(v)}`, `θ = ${ans(th, '°')}`], 'Only the upstream part of the boat’s velocity fights the current.'); }
    const t = w / (v * Math.sqrt(1 - (u / v) * (u / v)));
    return N(`A river ${f(w)} m wide flows at ${f(u)} m/s. A boat moving at ${f(v)} m/s relative to the water heads upstream at the angle needed to land directly opposite. How long does it take to cross?`, t, 's',
      [`sin θ = ${f(u)} ÷ ${f(v)}, so the speed across is √(${f(v)}² − ${f(u)}²) = ${s3(Math.sqrt(v * v - u * u))} m/s`, `t = ${f(w)} ÷ ${s3(Math.sqrt(v * v - u * u))}`, `= ${ans(t, 's')}`], 'Heading upstream leaves only v cos θ to carry the boat across.');
  } },
  // aircraft in a crosswind
  { d: 2, make(R) {
    const va = R.int(15, 30) * 10, wv = R.int(2, 8) * 10, dir = R.pick(['north', 'east', 'south']), side = { north: 'west to east', east: 'south to north', south: 'east to west' }[dir];
    if (R.r() < 0.5) { const th = Math.asin(wv / va) / deg; return N(`An aircraft flies at ${f(va)} m/s relative to the air and must travel due ${dir}. A wind blows from ${side} at ${f(wv)} m/s. At what angle to due ${dir} must it head, into the wind?`, th, '°',
      [`The cross-wind component of its air velocity must cancel the wind: ${f(va)} sin θ = ${f(wv)}`, `sin θ = ${s3(wv / va)}`, `θ = ${ans(th, '°')}`], 'Head partly into the wind so the resultant points along the track.'); }
    const vg = Math.sqrt(va * va - wv * wv);
    return N(`An aircraft flies at ${f(va)} m/s relative to the air and keeps to a track due ${dir}, while a wind blows from ${side} at ${f(wv)} m/s. What is its speed over the ground?`, vg, 'm/s',
      ['Air velocity, wind and ground velocity form a right-angled triangle with the air velocity as hypotenuse', `v = √(${f(va)}² − ${f(wv)}²)`, `= ${ans(vg, 'm/s')}`], 'Part of the aircraft’s air speed is used up cancelling the cross-wind.');
  } },
  // pendulum in an accelerating vehicle
  { d: 2, make(R) {
    const a = R.step(1, 6, 0.5), L = R.step(0.3, 2, 0.1), ge = Math.sqrt(g * g + a * a);
    if (R.r() < 0.5) { const th = Math.atan(a / g) / deg; return N(`A plumb line hangs from the roof of a train that accelerates steadily at ${f(a)} m/s². At what angle to the vertical does it hang?`, th, '°',
      ['In the train’s frame, a backward pseudo-force ma acts on the bob', `tan θ = a/g = ${f(a)} ÷ 9.81`, `θ = ${ans(th, '°')}`], 'The string lines up with the effective gravity g − A.'); }
    const T = 2 * PI * Math.sqrt(L / ge);
    return N(`A pendulum ${f(L)} m long hangs in a van that accelerates steadily forwards at ${f(a)} m/s². What is its period for small swings?`, T, 's',
      [`g_eff = √(9.81² + ${f(a)}²) = ${s3(ge)} m/s²`, `T = 2π√(${f(L)} ÷ ${s3(ge)})`, `= ${ans(T, 's')}`], 'In the accelerating frame the pendulum swings in the effective field √(g² + a²).');
  } },
  // closest approach on perpendicular roads
  { d: 3, make(R) {
    const xa = R.int(2, 9) * 100, yb = R.int(2, 9) * 100, va = R.int(10, 30), vb = R.int(10, 30);
    // A at (−xa, 0) moving +x, B at (0, −yb) moving +y; B relative to A
    const rx = xa, ry = -yb, vx = -va, vy = vb, v2 = vx * vx + vy * vy, d = Math.abs(rx * vy - ry * vx) / Math.sqrt(v2), t = -(rx * vx + ry * vy) / v2;
    if (R.r() < 0.5) return N(`Car A is ${f(xa)} m west of a crossroads, driving east at ${f(va)} m/s. Car B is ${f(yb)} m south of it, driving north at ${f(vb)} m/s. What is the closest distance between the cars?`, d, 'm',
      [`In A’s frame, B starts at (${f(rx)}, ${f(ry)}) m and moves with (${f(vx)}, ${f(vy)}) m/s`, `d = |r_x v_y − r_y v_x| ÷ |v| = ${f(Math.abs(rx * vy - ry * vx))} ÷ ${s3(Math.sqrt(v2))}`, `= ${ans(d, 'm')}`], 'Sit on one car: the other moves in a straight line, and the closest distance is perpendicular to it.');
    return N(`Car A is ${f(xa)} m west of a crossroads, driving east at ${f(va)} m/s. Car B is ${f(yb)} m south of it, driving north at ${f(vb)} m/s. After how long are the cars closest together?`, t, 's',
      [`In A’s frame, B starts at r = (${f(rx)}, ${f(ry)}) m with v = (${f(vx)}, ${f(vy)}) m/s`, `t = −(r · v)/|v|² = ${f(-(rx * vx + ry * vy))} ÷ ${f(v2)}`, `= ${ans(t, 's')}`], 'The closest point is where the relative position is at right angles to the relative velocity.');
  } },
  // wedge on a frictionless table
  { d: 3, make(R) {
    const m = R.step(0.5, 3, 0.5), M = R.step(2, 8, 0.5), th = R.int(20, 50), s = sin(th), co = cos(th), D = M + m * s * s;
    if (R.r() < 0.6) { const A = m * g * s * co / D; return N(`${AN(m)} kg block slides down the frictionless ${f(th)}° face of ${aN(M)} kg wedge that rests on a frictionless horizontal table. What is the acceleration of the wedge?`, A, 'm/s²',
      ['Wedge: N sin θ = MA. Block, perpendicular to the slope in the wedge’s frame: N + mA sin θ = mg cos θ', `A = mg sin θ cos θ ÷ (M + m sin²θ) = ${f(m)} × 9.81 × ${s3(s * co)} ÷ ${s3(D)}`, `= ${ans(A, 'm/s²')}`], 'The wedge recoils, so the block presses on it with less than mg cos θ.'); }
    const N2 = M * m * g * co / D;
    return N(`${AN(m)} kg block slides down the frictionless ${f(th)}° face of ${aN(M)} kg wedge that rests on a frictionless horizontal table. What is the normal force between the block and the wedge?`, N2, 'N',
      ['N sin θ = MA and N + mA sin θ = mg cos θ', `N = Mmg cos θ ÷ (M + m sin²θ) = ${f(M)} × ${f(m)} × 9.81 × ${s3(co)} ÷ ${s3(D)}`, `= ${ans(N2, 'N')}`], 'Because the wedge moves away, the normal force is less than mg cos θ.');
  } },
  // artificial gravity
  { d: 2, make(R) {
    const r = R.int(4, 50) * 10, gg = R.pick([9.81, 9.81, 4.9, 3.7, 1.6]), w = Math.sqrt(gg / r);
    if (R.r() < 0.5) return N(`A space station is a ring of radius ${f(r)} m. How fast must it spin, in rad/s, to give an artificial gravity of ${f(gg)} m/s² at the rim?`, w, 'rad/s',
      ['In the station’s frame the centrifugal force mω²r plays the part of weight', `ω = √(${f(gg)} ÷ ${f(r)})`, `= ${ans(w, 'rad/s')}`], 'The floor must provide the centripetal acceleration ω²r.');
    const T = 2 * PI / w;
    return N(`A space station is a ring of radius ${f(r)} m that spins to give an artificial gravity of ${f(gg)} m/s² at the rim. How long does it take to turn once?`, T, 's',
      [`ω = √(${f(gg)} ÷ ${f(r)}) = ${s3(w)} rad/s`, `T = 2π/ω`, `= ${ans(T, 's')}`], 'Artificial gravity is ω²r, the centripetal acceleration of the rim.');
  } },
  // Coriolis on Earth
  { d: 3, make(R) {
    const m = R.int(2, 20) * 1000, v = R.int(10, 80), lat = R.int(20, 70), W = 2 * PI / 86164, F = 2 * m * W * v * sin(lat);
    const what = R.pick(['lorry', 'train carriage', 'boat']);
    return N(`${AN(m)} kg ${what} moves at ${f(v)} m/s due north at latitude ${f(lat)}° N. The Earth turns once in 86 164 s. What horizontal Coriolis force acts on it, as seen in the Earth’s frame?`, F, 'N',
      [`Ω = 2π ÷ 86 164 = 7.29 × 10⁻⁵ rad/s`, `F = 2mΩv sin λ = 2 × ${f(m)} × 7.29 × 10⁻⁵ × ${f(v)} × sin ${f(lat)}°`, `= ${ans(F, 'N')}, towards the east`], 'Only the vertical part of the Earth’s spin, Ω sin λ, gives a horizontal Coriolis force for horizontal motion.');
  } },
  // movable pulley
  { d: 2, make(R) {
    let m1 = R.int(1, 6), m2 = R.int(1, 10);
    if (2 * m1 === m2) m2 += 1;
    const a1 = g * (2 * m1 - m2) / (2 * m1 + m2 / 2), a = Math.abs(a1);
    return N(`A string tied to the ceiling passes under a light movable pulley carrying ${aN(m2)} kg mass, then over a fixed pulley to a hanging ${f(m1)} kg mass. What is the size of the acceleration of the ${f(m1)} kg mass?`, a, 'm/s²',
      [`Constraint: the pulley moves at half the acceleration of the free end. ${f(m1)} × 9.81 − T = ${f(m1)}a and 2T − ${f(m2)} × 9.81 = ${f(m2)} × a/2`, `a = g(2 × ${f(m1)} − ${f(m2)}) ÷ (2 × ${f(m1)} + ${f(m2)}/2) = ${s3(a1)} m/s²`, `size = ${ans(a, 'm/s²')}, ${a1 > 0 ? 'downwards' : 'upwards'}`], 'The string pulls up on the movable pulley with twice its tension, and the pulley moves half as fast.');
  } },
  // bounce off a moving wall
  { d: 2, make(R) {
    const u = R.int(5, 40), V = R.int(3, 25), what = R.pick([['a tennis ball', 'racket'], ['a cricket ball', 'bat'], ['a ping-pong ball', 'bat']]), out = u + 2 * V;
    return N(`${what[0][0].toUpperCase() + what[0].slice(1)} moving at ${f(u)} m/s meets a heavy ${what[1]} moving towards it at ${f(V)} m/s. Treat the collision as elastic and the ${what[1]} as very massive. How fast does the ball leave?`, out, 'm/s',
      [`In the ${what[1]}’s frame the ball arrives at ${f(u)} + ${f(V)} = ${f(u + V)} m/s and bounces back at the same speed`, `Back in the ground frame add the ${what[1]}’s ${f(V)} m/s`, `${f(u + V)} + ${f(V)} = ${ans(out, 'm/s')}`], 'In the frame of the heavy body the bounce just reverses the velocity; then change back.');
  } },
  // concepts
  { d: 1, make(R) {
    const list = [
      { q: 'In which of these frames does Newton’s first law hold without any pseudo-forces?', a: 'a train moving at a steady 30 m/s on a straight track', x: ['a car going round a roundabout at steady speed', 'a lift that is speeding up', 'a merry-go-round turning steadily'] },
      { q: 'A car brakes hard. In the car’s frame, which way does the pseudo-force on a passenger point?', a: 'forwards', x: ['backwards', 'downwards', 'there is no pseudo-force'] },
      { q: 'Which quantity has the same value in every inertial frame?', a: 'the acceleration of a body', x: ['the velocity of a body', 'the kinetic energy of a body', 'the momentum of a body'] },
      { q: 'The Coriolis force on a body in a rotating frame does no work. Why?', a: 'it is always at right angles to the body’s velocity in that frame', x: ['it is always very small', 'it always points away from the axis', 'it acts only on bodies at rest'] },
      { q: 'A plumb line hangs in a car accelerating forwards. Which way does it lean?', a: 'backwards', x: ['forwards', 'it stays vertical', 'sideways'] },
      { q: 'Air is pushed north towards a low-pressure region in the northern hemisphere. Which way is it deflected?', a: 'to the east, to its right', x: ['to the west, to its left', 'not at all', 'straight upwards'] },
      { q: 'A boat crosses a river pointing straight across. What happens to the crossing time if the current becomes faster?', a: 'it stays the same', x: ['it increases', 'it decreases', 'it depends on the width only if the current is faster than the boat'] },
      { q: 'A block slides down a frictionless wedge that is free to slide on a frictionless table. What is conserved for the block and wedge together?', a: 'horizontal momentum', x: ['vertical momentum', 'the momentum of the block alone', 'the kinetic energy of the block alone'] },
      { q: 'In which hemisphere does the Coriolis effect deflect moving air to the left of its motion?', a: 'the southern hemisphere', x: ['the northern hemisphere', 'both hemispheres equally', 'neither, only at the equator'] }
    ];
    const it = R.pick(list);
    return C(R, it.q, it.a, R.shuffle(it.x).slice(0, 3), 'Pseudo-forces appear only in accelerating or rotating frames, and always point opposite to the frame’s own acceleration.');
  } }
]);

G('oly-collisions', [
  // centre of mass of two bodies
  { d: 1, make(R) {
    const m1 = R.step(0.5, 6, 0.5), m2 = R.step(0.5, 6, 0.5), L = R.step(0.5, 5, 0.5), X = m2 * L / (m1 + m2);
    return N(`${AN(m1)} kg mass sits at <i>x</i> = 0 and ${aN(m2)} kg mass at <i>x</i> = ${f(L)} m. Where is their centre of mass?`, X, 'm',
      ['X = (m₁x₁ + m₂x₂) ÷ (m₁ + m₂)', `= (${f(m1)} × 0 + ${f(m2)} × ${f(L)}) ÷ ${f(m1 + m2)}`, `= ${ans(X, 'm')}`], 'The centre of mass is the mass-weighted average position, nearer the heavier body.');
  } },
  // person walking on a boat
  { d: 1, make(R) {
    const m = R.int(40, 90), M = R.int(10, 60) * 10, L = R.step(2, 8, 0.5), x = m * L / (m + M);
    return N(`${AN(m)} kg person walks ${f(L)} m from one end of ${aN(M)} kg boat to the other. The boat floats at rest on still water at the start, and water resistance is negligible. How far does the boat move?`, x, 'm',
      ['No horizontal external force and everything starts at rest, so the centre of mass stays put', `${f(m)}(${f(L)} − x) = ${f(M)}x, so x = ${f(m)} × ${f(L)} ÷ ${f(m + M)}`, `= ${ans(x, 'm')}`], 'The boat moves backwards so that the centre of mass of person and boat stays still.');
  } },
  // perfectly inelastic: energy lost
  { d: 1, make(R) {
    const m1 = R.step(0.5, 5, 0.5), m2 = R.step(0.5, 5, 0.5), u = R.int(2, 12), V = m1 * u / (m1 + m2), loss = 0.5 * m1 * u * u - 0.5 * (m1 + m2) * V * V;
    return N(`${AN(m1)} kg trolley moving at ${f(u)} m/s hits ${aN(m2)} kg trolley at rest, and they stick together. How much kinetic energy is lost?`, loss, 'J',
      [`V = ${f(m1)} × ${f(u)} ÷ ${f(m1 + m2)} = ${s3(V)} m/s`, `loss = ½ × ${f(m1)} × ${f(u)}² − ½ × ${f(m1 + m2)} × ${s3(V)}²`, `= ${ans(loss, 'J')}`], 'All the kinetic energy in the CM frame is lost; the ½MV² of the centre of mass survives.');
  } },
  // elastic head-on, via the CM frame
  { d: 2, make(R) {
    let m1, m2, u1, u2, V, v;
    const which = R.int(1, 2);
    for (let k = 0; k < 20; k++) {
      m1 = R.int(1, 8); m2 = R.int(1, 8); u1 = R.int(2, 10); u2 = R.pick([0, 0, -R.int(1, 6), R.int(1, u1 - 1 || 1)]);
      V = (m1 * u1 + m2 * u2) / (m1 + m2); v = 2 * V - (which === 1 ? u1 : u2);
      if (Math.abs(v) > 0.1 && u1 !== u2) break;
    }
    const pf = (x) => (x < 0 ? '(−' + f(-x) + ')' : f(x)), ps = (x) => (x < 0 ? '(−' + s3(-x) + ')' : s3(x));
    const st = u2 === 0 ? 'at rest' : u2 < 0 ? `moving towards it at ${f(-u2)} m/s` : `moving the same way at ${f(u2)} m/s`;
    return N(`${AN(m1)} kg ball moving at ${f(u1)} m/s collides head-on and elastically with ${aN(m2)} kg ball ${st}. Taking the first ball’s original direction as positive, what is the final velocity of the ${f(which === 1 ? m1 : m2)} kg ball?`, v, 'm/s',
      [`V = (${f(m1)} × ${f(u1)} + ${f(m2)} × ${pf(u2)}) ÷ ${f(m1 + m2)} = ${s3(V).replace('-', '−')} m/s`, `In the CM frame the velocity reverses, so v = 2V − u = 2 × ${ps(V)} − ${pf(which === 1 ? u1 : u2)}`, `= ${ans(v, 'm/s')}`], 'Elastic in one dimension: subtract V, reverse, add V back, so v = 2V − u.');
  } },
  // energy lost from e and the reduced mass
  { d: 2, make(R) {
    const m1 = R.step(0.5, 5, 0.5), m2 = R.step(0.5, 5, 0.5), ur = R.int(2, 15), e = R.step(0.1, 0.9, 0.1), mu = m1 * m2 / (m1 + m2), loss = 0.5 * mu * ur * ur * (1 - e * e);
    return N(`${AN(m1)} kg body and ${aN(m2)} kg body approach each other head-on with a relative speed of ${f(ur)} m/s. The coefficient of restitution is ${f(e)}. How much kinetic energy is lost in the collision?`, loss, 'J',
      [`μ = ${f(m1)} × ${f(m2)} ÷ ${f(m1 + m2)} = ${s3(mu)} kg`, `ΔE = ½μu²(1 − e²) = ½ × ${s3(mu)} × ${f(ur)}² × (1 − ${f(e)}²)`, `= ${ans(loss, 'J')}`], 'Only the CM-frame energy ½μu² can be lost, and the relative speed shrinks by a factor e.');
  } },
  // rocket equation
  { d: 2, make(R) {
    const u = R.int(15, 45) * 100, ff = R.int(50, 92), dv = u * Math.log(100 / (100 - ff));
    if (R.r() < 0.6) return N(`A rocket in deep space has an exhaust speed of ${f(u)} m/s. ${f(ff)}% of its starting mass is fuel. What speed does it gain by burning all the fuel?`, dv, 'm/s',
      [`m₀/m₁ = 100 ÷ ${f(100 - ff)} = ${s3(100 / (100 - ff))}`, `Δv = u ln(m₀/m₁) = ${f(u)} × ln ${s3(100 / (100 - ff))}`, `= ${ans(dv, 'm/s')}`], 'The rocket equation: only the exhaust speed and the mass ratio matter.');
    const want = R.int(2, 12) * 1000, ratio = Math.exp(want / u);
    return N(`A rocket in deep space has an exhaust speed of ${f(u)} m/s. What ratio of starting mass to final mass does it need to gain ${f(want)} m/s?`, ratio, '',
      [`Δv = u ln(m₀/m₁), so m₀/m₁ = exp(Δv/u)`, `= exp(${f(want)} ÷ ${f(u)}) = exp(${s3(want / u)})`, `= ${ans(ratio, '')}`], 'Invert the logarithm: the mass ratio grows exponentially with the speed wanted.');
  } },
  // conveyor belt
  { d: 2, make(R) {
    const k = R.int(5, 60), v = R.step(0.5, 4, 0.5), P = k * v * v, which = R.int(0, 2);
    if (which === 0) return N(`Sand falls vertically onto a conveyor belt at ${f(k)} kg/s. The belt moves at a steady ${f(v)} m/s. What power must the motor supply?`, P, 'W',
      [`F = rate of change of momentum = ${f(k)} × ${f(v)} = ${f(k * v)} N`, `P = Fv = ${f(k * v)} × ${f(v)}`, `= ${ans(P, 'W')}`], 'The belt must keep giving momentum kv every second, so P = kv².');
    if (which === 1) return N(`Sand falls vertically onto a conveyor belt at ${f(k)} kg/s. The belt moves at a steady ${f(v)} m/s. At what rate is heat produced as the sand slides on the belt?`, P / 2, 'W',
      [`Power supplied = kv² = ${f(k)} × ${f(v)}² = ${s3(P)} W`, `Kinetic energy gained per second = ½kv² = ${s3(P / 2)} W`, `heat = ${ans(P / 2, 'W')}`], 'Exactly half the power is lost to friction while the sand catches up with the belt.');
    return N(`Coal falls vertically onto a conveyor belt at ${f(k)} kg/s. The belt moves at a steady ${f(v)} m/s. What extra horizontal force must the motor apply to keep the belt moving at this speed?`, k * v, 'N',
      ['F = rate of change of momentum = (dm/dt) × v', `= ${f(k)} × ${f(v)}`, `= ${ans(k * v, 'N')}`], 'Use F = dp/dt: the coal’s mass changes, not the belt’s speed.');
  } },
  // maximum deflection
  { d: 3, make(R) {
    let m1 = R.int(2, 12), m2 = R.int(1, 11);
    if (m2 >= m1) { const t = m1; m1 = m2 + 1; m2 = t; }
    if (m2 >= m1) m1 = m2 + 1;
    const th = Math.asin(m2 / m1) / deg;
    return N(`A particle of mass ${f(m1)} u collides elastically with a particle of mass ${f(m2)} u at rest. What is the largest angle through which the ${f(m1)} u particle can be deflected?`, th, '°',
      [`In the CM frame the heavy particle moves at ${f(m2)}u/${f(m1 + m2)} and V = ${f(m1)}u/${f(m1 + m2)}`, `Its lab velocity lies on a circle of radius ${f(m2)}u/${f(m1 + m2)} centred on V, so sin θ = ${f(m2)}/${f(m1)}`, `θ = ${ans(th, '°')}`], 'A heavy body hitting a lighter one at rest can be turned only through sin θ = m₂/m₁.');
  } },
  // bouncing ball series
  { d: 3, make(R) {
    const h = R.step(0.5, 3, 0.1), e = R.step(0.3, 0.9, 0.05), t0 = Math.sqrt(2 * h / g);
    if (R.r() < 0.5) { const T = t0 * (1 + e) / (1 - e); return N(`A ball is dropped from ${f(h)} m onto a hard floor. The coefficient of restitution is ${f(e)}. How long is it before the ball comes to rest?`, T, 's',
      [`t₀ = √(2h/g) = ${s3(t0)} s`, `Each bounce lasts 2t₀ times a power of e: t = t₀(1 + 2e + 2e² + …) = t₀(1 + e)/(1 − e)`, `= ${s3(t0)} × ${f(1 + e)} ÷ ${f(+(1 - e).toFixed(2))} = ${ans(T, 's')}`], 'Flight time is proportional to launch speed, so the bounce times form a geometric series.'); }
    const D = h * (1 + e * e) / (1 - e * e);
    return N(`A ball is dropped from ${f(h)} m onto a hard floor. The coefficient of restitution is ${f(e)}. What total distance does it travel before coming to rest?`, D, 'm',
      ['Each rebound height is e² times the one before', `d = h(1 + e²)/(1 − e²) = ${f(h)} × ${s3(1 + e * e)} ÷ ${s3(1 - e * e)}`, `= ${ans(D, 'm')}`], 'Rebound speed is e times impact speed, so heights fall by e² each bounce.');
  } },
  // vertical launch with gravity loss
  { d: 3, make(R) {
    const m0 = R.int(2, 9) * 1e5, ff = R.int(60, 90) / 100, u = R.int(20, 40) * 100, rate = Math.ceil(1.2 * m0 * g / u / 100) * 100 + R.int(0, 10) * 100;
    const mf = m0 * ff, tb = mf / rate;
    const v = u * Math.log(1 / (1 - ff)) - g * tb;
    return N(`A rocket of starting mass ${f(m0)} kg, of which ${f(ff * 100)}% is fuel, is launched vertically. It burns fuel at ${f(rate)} kg/s with an exhaust speed of ${f(u)} m/s. Ignoring air resistance and taking g as constant, what is its speed when the fuel runs out?`, v, 'm/s',
      [`Burn time = ${f(mf)} ÷ ${f(rate)} = ${s3(tb)} s`, `v = u ln(m₀/m₁) − gt = ${f(u)} × ln ${s3(1 / (1 - ff))} − 9.81 × ${s3(tb)}`, `= ${ans(v, 'm/s')}`], 'Gravity removes g of speed every second the engines burn.');
  } },
  // equal masses at right angles
  { d: 2, make(R) {
    const u = R.step(1, 6, 0.5), th = R.int(10, 80), first = R.r() < 0.5, v = first ? u * cos(th) : u * sin(th);
    return N(`A puck moving at ${f(u)} m/s hits an identical puck at rest, elastically. The first puck moves off at ${f(th)}° to its original direction. What is the speed of the ${first ? 'first' : 'second'} puck afterwards?`, v, 'm/s',
      ['Equal masses, elastic, one at rest: the final velocities are at right angles', `They form a right-angled triangle with the initial velocity as hypotenuse, so v = ${f(u)} × ${first ? 'cos' : 'sin'} ${f(th)}°`, `= ${ans(v, 'm/s')}`], 'Momentum makes a vector triangle and energy makes it obey Pythagoras, so the angle between the final velocities is 90°.');
  } },
  // concepts
  { d: 1, make(R) {
    const list = [
      { q: 'In which frame is the total momentum of two colliding bodies always zero?', a: 'the centre-of-mass frame', x: ['the laboratory frame', 'the frame of the heavier body', 'the frame of the lighter body'] },
      { q: 'Which part of the kinetic energy of two colliding bodies can never be lost in the collision?', a: 'the part ½MV² belonging to the motion of the centre of mass', x: ['the kinetic energy of the lighter body', 'the kinetic energy in the CM frame', 'none of it: all can be lost'] },
      { q: 'A shell explodes in mid-air. What happens to the centre of mass of the fragments until the first one lands?', a: 'it carries on along the original parabola', x: ['it stops', 'it falls straight down', 'it moves in a straight line at steady speed'] },
      { q: 'What is the coefficient of restitution for a collision in which the bodies stick together?', a: '0', x: ['1', '0.5', 'it cannot be defined'] },
      { q: 'Two equal masses collide elastically, one at rest, not head-on. What is the angle between their final velocities?', a: '90°', x: ['45°', '180°', '60°'] },
      { q: 'What does the speed gained by a rocket in deep space depend on?', a: 'only the exhaust speed and the ratio of starting to final mass', x: ['only the rate at which fuel is burnt', 'the thrust and the burn time only', 'the exhaust speed and the starting mass only'] },
      { q: 'Sand falls onto a conveyor belt moving at steady speed. What fraction of the motor’s power becomes heat?', a: 'one half', x: ['none of it', 'one quarter', 'all of it'] },
      { q: 'A very light ball hits a very heavy wall at rest elastically. What happens to the light ball?', a: 'it bounces back with almost the same speed', x: ['it stops', 'it bounces back at twice its speed', 'it moves on with the wall'] },
      { q: 'What is the reduced mass of two bodies of mass <i>m</i> and <i>m</i>?', a: '<i>m</i>/2', x: ['2<i>m</i>', '<i>m</i>', '<i>m</i>²'] }
    ];
    const it = R.pick(list);
    return C(R, it.q, it.a, R.shuffle(it.x).slice(0, 3), 'Think in the centre-of-mass frame: total momentum zero there, and only the energy measured there can be lost.');
  } },
  // partly elastic collision in the CM frame
  { d: 3, make(R) {
    const m1 = R.int(1, 6), m2 = R.int(1, 6), u1 = R.int(3, 12), e = R.step(0.2, 0.9, 0.1), V = m1 * u1 / (m1 + m2), v2 = (1 + e) * V;
    return N(`${AN(m1)} kg ball moving at ${f(u1)} m/s strikes ${aN(m2)} kg ball at rest, head-on. The coefficient of restitution is ${f(e)}. What is the speed of the ${f(m2)} kg ball after the collision?`, v2, 'm/s',
      [`V = ${f(m1)} × ${f(u1)} ÷ ${f(m1 + m2)} = ${s3(V)} m/s; in the CM frame the second ball moves at −${s3(V)} m/s`, `After: +e × ${s3(V)} in the CM frame, so v = V + eV = (1 + e)V`, `= ${f(1 + e)} × ${s3(V)} = ${ans(v2, 'm/s')}`], 'In the CM frame the collision reverses each velocity and multiplies it by e.');
  } }
]);

G('oly-rotation', [
  // moment of inertia of a standard shape
  { d: 1, make(R) {
    const M = R.step(0.2, 5, 0.1), r = R.step(0.05, 0.6, 0.05);
    const [name, k, fo, len, ax] = R.pick([
      ['thin hoop', 1, 'MR²', 'radius', 'about its central axis'], ['uniform disc', 0.5, '½MR²', 'radius', 'about its central axis'], ['uniform solid sphere', 0.4, '(2/5)MR²', 'radius', 'about a diameter'],
      ['thin hollow sphere', 2 / 3, '(2/3)MR²', 'radius', 'about a diameter'], ['thin uniform rod', 1 / 12, 'ML²/12', 'length', 'about a perpendicular axis through its centre'], ['thin uniform rod', 1 / 3, 'ML²/3', 'length', 'about a perpendicular axis through one end']
    ]);
    const L = len === 'length' ? r * 4 : r, I = k * M * L * L;
    return N(`What is the moment of inertia of a ${name} of mass ${f(M)} kg and ${len} ${f(L)} m, ${ax}?`, I, 'kg m²',
      [`I = ${fo}`, `= ${{ 1: '', 0.5: '½ × ', 0.4: '(2/5) × ' }[k] ?? (k > 0.6 ? '(2/3) × ' : k > 0.3 ? '(1/3) × ' : '(1/12) × ')}${f(M)} × ${f(L)}²`, `= ${ans(I, 'kg m²')}`], 'Mass far from the axis counts more: I = Σmr².');
  } },
  // parallel axis theorem
  { d: 1, make(R) {
    const M = R.step(0.2, 3, 0.1);
    if (R.r() < 0.5) {
      const L = R.step(0.4, 2, 0.1), d = R.step(0.05, L / 2, 0.05), I = M * L * L / 12 + M * d * d;
      return N(`A thin uniform rod of mass ${f(M)} kg and length ${f(L)} m turns about an axis perpendicular to it, ${f(d)} m from its centre. What is its moment of inertia about this axis?`, I, 'kg m²',
        ['I = ML²/12 + Md²', `= ${f(M)} × ${f(L)}² ÷ 12 + ${f(M)} × ${f(d)}²`, `= ${ans(I, 'kg m²')}`], 'Parallel axis theorem: start from the axis through the centre of mass and add Md².');
    }
    const r = R.step(0.05, 0.5, 0.05), I = 1.5 * M * r * r;
    return N(`A uniform disc of mass ${f(M)} kg and radius ${f(r)} m turns about an axis perpendicular to the disc through a point on its rim. What is its moment of inertia?`, I, 'kg m²',
      ['I = ½MR² + MR² = (3/2)MR²', `= 1.5 × ${f(M)} × ${f(r)}²`, `= ${ans(I, 'kg m²')}`], 'Parallel axis theorem with d = R.');
  } },
  // rolling down a slope
  { d: 2, make(R) {
    const [name, k] = R.pick([['solid sphere', 0.4], ['solid cylinder', 0.5], ['thin hoop', 1], ['hollow sphere', 2 / 3]]), h = R.step(0.2, 5, 0.1), v = Math.sqrt(2 * g * h / (1 + k));
    return N(`A ${name} rolls without slipping from rest down a slope, dropping through a height of ${f(h)} m. How fast is it moving at the bottom?`, v, 'm/s',
      [`mgh = ½mv²(1 + k), with k = I/mr² = ${s3(k)}`, `v = √(2 × 9.81 × ${f(h)} ÷ ${s3(1 + k)})`, `= ${ans(v, 'm/s')}`], 'Part of the energy goes into spin, so a rolling body is slower than a sliding one.');
  } },
  // heavy pulley
  { d: 2, make(R) {
    const M = R.step(0.5, 6, 0.5), m = R.step(0.2, 4, 0.2), r = R.step(0.05, 0.3, 0.05), a = m * g / (m + M / 2);
    return N(`A light string is wound round a uniform disc-shaped pulley of mass ${f(M)} kg and radius ${f(r)} m, free to turn on a fixed axle. ${AN(m)} kg mass hangs from the string. What is the acceleration of the mass?`, a, 'm/s²',
      ['mg − T = ma and Tr = (½Mr²)(a/r), so T = ½Ma', `a = mg ÷ (m + ½M) = ${f(m)} × 9.81 ÷ ${f(m + M / 2)}`, `= ${ans(a, 'm/s²')}`], 'The radius cancels: the pulley adds an effective mass I/r² = ½M.');
  } },
  // conservation of angular momentum
  { d: 2, make(R) {
    if (R.r() < 0.5) {
      const I1 = R.step(2, 6, 0.2), I2 = R.step(0.8, I1 - 0.6, 0.2), w1 = R.step(1, 5, 0.5), w2 = I1 * w1 / I2;
      return N(`A skater spins at ${f(w1)} rad/s with moment of inertia ${f(I1)} kg m². She pulls in her arms, reducing her moment of inertia to ${f(I2)} kg m². What is her new angular velocity?`, w2, 'rad/s',
        ['No external torque, so I₁ω₁ = I₂ω₂', `ω₂ = ${f(I1)} × ${f(w1)} ÷ ${f(I2)}`, `= ${ans(w2, 'rad/s')}`], 'Angular momentum is conserved; kinetic energy is not.');
    }
    const I = R.step(0.05, 0.5, 0.05), w = R.step(1, 8, 0.5), m = R.step(0.1, 1, 0.1), r = R.step(0.05, 0.3, 0.05), w2 = I * w / (I + m * r * r);
    return N(`A turntable of moment of inertia ${f(I)} kg m² spins freely at ${f(w)} rad/s. ${AN(m)} kg lump of clay is dropped onto it and sticks ${f(r)} m from the axis. What is the new angular velocity?`, w2, 'rad/s',
      [`I₂ = ${f(I)} + ${f(m)} × ${f(r)}² = ${s3(I + m * r * r)} kg m²`, `ω₂ = ${f(I)} × ${f(w)} ÷ ${s3(I + m * r * r)}`, `= ${ans(w2, 'rad/s')}`], 'The clay was moving straight down, so it brings no angular momentum about the vertical axis.');
  } },
  // sliding into rolling
  { d: 3, make(R) {
    const [name, k] = R.pick([['solid sphere', 0.4], ['solid cylinder', 0.5], ['thin hoop', 1]]), v0 = R.step(2, 10, 0.5), mu = R.step(0.05, 0.3, 0.01), v = v0 / (1 + k);
    if (R.r() < 0.5) return N(`A ${name} is launched along a level floor at ${f(v0)} m/s with no spin. What is its speed when it starts to roll without slipping?`, v, 'm/s',
      ['Angular momentum about a point on the floor is conserved: mv₀r = mvr + Iv/r', `v = v₀/(1 + k) = ${f(v0)} ÷ ${s3(1 + k)}`, `= ${ans(v, 'm/s')}`], 'Friction acts at floor level, so it has no torque about a point on the floor.');
    const s = (v0 * v0 - v * v) / (2 * mu * g);
    return N(`A ${name} is launched along a level floor at ${f(v0)} m/s with no spin. The coefficient of kinetic friction is ${f(mu)}. How far does it slide before it rolls without slipping?`, s, 'm',
      [`Final speed v = v₀/(1 + k) = ${f(v0)} ÷ ${s3(1 + k)} = ${s3(v)} m/s`, `The centre decelerates at μg = ${s3(mu * g)} m/s², so s = (v₀² − v²) ÷ 2μg`, `= ${ans(s, 'm')}`], 'Find the final speed from angular momentum, then use constant deceleration μg.');
  } },
  // ball sticks to a pivoted rod
  { d: 3, make(R) {
    const M = R.step(0.5, 3, 0.1), L = R.step(0.5, 1.5, 0.1), m = R.step(0.02, 0.3, 0.02), v = R.int(3, 20), I = M * L * L / 3 + m * L * L, w = m * v * L / I;
    return N(`A uniform rod of mass ${f(M)} kg and length ${f(L)} m hangs at rest from a pivot at its top. ${AN(m)} kg lump of putty moving horizontally at ${f(v)} m/s hits its bottom end and sticks. What is the angular velocity just after the impact?`, w, 'rad/s',
      ['Angular momentum about the pivot is conserved (the pivot force has no torque about it)', `I = ML²/3 + mL² = ${s3(I)} kg m², and mvL = ${s3(m * v * L)} kg m²/s`, `ω = ${s3(m * v * L)} ÷ ${s3(I)} = ${ans(w, 'rad/s')}`], 'Linear momentum is not conserved, because the pivot pushes during the impact.');
  } },
  // flywheel brought to rest by a torque
  { d: 2, make(R) {
    const M = R.int(5, 60), r = R.step(0.1, 0.6, 0.05), rpm = R.int(3, 30) * 100, Fb = R.int(5, 80), mu = R.step(0.2, 0.8, 0.1);
    const I = 0.5 * M * r * r, w = rpm * 2 * PI / 60, tau = mu * Fb * r, t = I * w / tau;
    return N(`A flywheel is a uniform disc of mass ${f(M)} kg and radius ${f(r)} m, spinning at ${f(rpm)} revolutions per minute. A brake pad presses on its rim with a force of ${f(Fb)} N, with coefficient of friction ${f(mu)}. How long does it take to stop?`, t, 's',
      [`I = ½Mr² = ${s3(I)} kg m², ω = ${f(rpm)} × 2π ÷ 60 = ${s3(w)} rad/s`, `τ = μFr = ${f(mu)} × ${f(Fb)} × ${f(r)} = ${s3(tau)} N m`, `t = Iω/τ = ${ans(t, 's')}`], 'The friction torque gives a steady angular deceleration α = τ/I.');
  } },
  // concepts
  { d: 1, make(R) {
    const list = [
      { q: 'Why does a solid ball beat a hoop of the same mass and radius in a rolling race down a slope?', a: 'less of its energy goes into spinning, because its mass is nearer the axis', x: ['it has more mass', 'friction does more work on the hoop', 'the hoop has a larger radius'] },
      { q: 'A ball rolls down a slope without slipping. How much work does static friction do on it?', a: 'none, because the contact point is momentarily at rest', x: ['a negative amount equal to the rotational energy', 'a positive amount equal to the rotational energy', 'a negative amount equal to μmgd'] },
      { q: 'A ball hits a rod hanging from a pivot. Which quantity is conserved during the impact?', a: 'angular momentum about the pivot', x: ['linear momentum', 'kinetic energy', 'angular momentum about the ball’s centre'] },
      { q: 'For which of these bodies does the perpendicular axis theorem apply?', a: 'a thin flat plate', x: ['a solid sphere', 'a solid cube', 'a long solid cylinder'] },
      { q: 'About which axis is the moment of inertia of a body smallest, among a set of parallel axes?', a: 'the axis through its centre of mass', x: ['an axis at its edge', 'an axis as far from it as possible', 'all parallel axes give the same value'] },
      { q: 'A skater pulls in her arms. Where does her extra kinetic energy come from?', a: 'the work her muscles do pulling her arms inwards', x: ['the ice', 'her angular momentum increases', 'there is no extra kinetic energy'] },
      { q: 'A wheel rolls without slipping at speed <i>v</i>. How fast is the top of the wheel moving relative to the ground?', a: '2<i>v</i>', x: ['<i>v</i>', 'zero', '√2 <i>v</i>'] },
      { q: 'A ball is launched sliding with no spin along a rough floor. About which point is its angular momentum conserved while it slides?', a: 'any fixed point on the floor', x: ['its centre', 'its top', 'no point at all'] },
      { q: 'Where is the centre of percussion of a uniform rod held at one end?', a: 'two thirds of the way along from the held end', x: ['at its centre', 'at the far end', 'one third of the way along from the held end'] }
    ];
    const it = R.pick(list);
    return C(R, it.q, it.a, R.shuffle(it.x).slice(0, 3), 'Choose the axis carefully: about a fixed pivot or a point on the ground, unknown forces have no torque.');
  } },
  // sweet spot of a rod held away from its end
  { d: 3, make(R) {
    const L = R.step(0.6, 1.2, 0.05), gr = R.step(0, 0.15, 0.05), h = L / 2 - gr, b = L * L / (12 * h) + h;
    return N(`A bat is modelled as a uniform rod ${f(L)} m long, held ${gr ? f(gr) + ' m from one end' : 'at one end'}. How far from the hands is its sweet spot, the centre of percussion?`, b, 'm',
      [gr ? `Distance from the hands to the centre of mass: h = ${f(L / 2)} − ${f(gr)} = ${s3(h)} m` : `The hands are at the end, so h = L/2 = ${s3(h)} m`, `b = I_pivot/(Mh) = (L²/12 + h²)/h = ${f(L)}² ÷ (12 × ${s3(h)}) + ${s3(h)}`, `= ${ans(b, 'm')}`], 'Struck at I_pivot/Mh from the pivot, the body turns about the pivot without pushing on it.');
  } },
  // least friction for rolling
  { d: 2, make(R) {
    const [name, k] = R.pick([['solid sphere', 0.4], ['solid cylinder', 0.5], ['thin hoop', 1], ['hollow sphere', 2 / 3]]), th = R.int(10, 60), mu = tan(th) * k / (1 + k);
    return N(`A ${name} rolls down a slope inclined at ${f(th)}° to the horizontal. What is the least coefficient of static friction for it to roll without slipping?`, mu, '',
      [`Friction needed: f = mg sin θ × k/(1 + k), with k = ${s3(k)}`, `μ ≥ tan θ × k/(1 + k) = tan ${f(th)}° × ${s3(k / (1 + k))}`, `= ${ans(mu, '')}`], 'Friction must spin the body up; the more its mass is at the rim, the more friction it needs.');
  } },
  // kinetic energy of a rolling body
  { d: 2, make(R) {
    const [name, k] = R.pick([['solid sphere', 0.4], ['solid cylinder', 0.5], ['thin hoop', 1], ['hollow sphere', 2 / 3]]), m = R.step(0.2, 8, 0.2), v = R.step(0.5, 8, 0.5), E = 0.5 * m * v * v * (1 + k), rot = R.r() < 0.5;
    const n = rot ? 0.5 * m * v * v * k : E;
    return N(`${AN(m)} kg ${name} rolls without slipping at ${f(v)} m/s. What is its ${rot ? 'rotational' : 'total'} kinetic energy?`, n, 'J',
      [`k = I/mr² = ${s3(k)}, and ω = v/r so ½Iω² = ½kmv²`, rot ? `E_rot = ½ × ${s3(k)} × ${f(m)} × ${f(v)}²` : `E = ½mv²(1 + k) = ½ × ${f(m)} × ${f(v)}² × ${s3(1 + k)}`, `= ${ans(n, 'J')}`], 'The radius cancels: only the shape, through k, decides how the energy is shared.');
  } }
]);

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

/* ---------- Olympiad: orbits and the effective potential ---------- */
  {
  const ORB_PL = [['the Earth', 5.97e24, 6.37e6], ['Mars', 6.42e23, 3.39e6], ['the Moon', 7.35e22, 1.74e6], ['Venus', 4.87e24, 6.05e6], ['Mercury', 3.30e23, 2.44e6], ['Jupiter', 1.90e27, 6.99e7]];
  const GME = 3.98e14, GMS = 1.33e20, AU = 1.50e11;
  G('oly-orbits', [
    { d: 1, make(R) {
      const [nm, Mp, Rp] = R.pick(ORB_PL), hk = R.step(100, 2000, 50), r = Rp + hk * 1000, v = Math.sqrt(Gc * Mp / r);
      return N(`A satellite orbits ${nm} (mass ${f(Mp)} kg, radius ${f(Rp)} m) in a circular orbit ${f(hk)} km above the surface. What is its orbital speed? (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`, v, 'm/s',
        [`r = R + h = ${f(Rp)} + ${f(hk * 1000)} = ${s3(r)} m`, `v = √(GM/r) = √(6.67 × 10⁻¹¹ × ${f(Mp)} / ${s3(r)})`, `= ${ans(v, 'm/s')}`], 'Gravity provides the centripetal force; measure r from the centre.');
    } },
    { d: 1, make(R) {
      const [nm, Mp, Rp] = R.pick(ORB_PL), hk = R.pick([0, 0, 200, 500, 1000, 5000]), r = Rp + hk * 1000, v = Math.sqrt(2 * Gc * Mp / r);
      return N(`What is the escape speed from ${hk ? 'a point ' + f(hk) + ' km above the surface of ' : 'the surface of '}${nm} (mass ${f(Mp)} kg, radius ${f(Rp)} m)? (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`, v, 'm/s',
        [`Escape needs zero total energy: ½v² = GM/r`, `r = ${s3(r)} m, so v = √(2 × 6.67 × 10⁻¹¹ × ${f(Mp)} / ${s3(r)})`, `= ${ans(v, 'm/s')}`], 'Escape speed is √2 times the circular orbit speed at the same distance.');
    } },
    { d: 1, make(R) {
      const hk = R.step(200, 3000, 100), r = 6.37e6 + hk * 1000, T = 2 * PI * Math.sqrt(r * r * r / GME);
      return N(`A satellite is in a circular orbit ${f(hk)} km above the Earth’s surface. Taking GM for the Earth as 3.98 × 10¹⁴ m³ s⁻² and the Earth’s radius as 6.37 × 10⁶ m, what is its period?`, T, 's',
        [`r = 6.37 × 10⁶ + ${f(hk * 1000)} = ${s3(r)} m`, `T = 2π√(r³/GM) = 2π√((${s3(r)})³ / 3.98 × 10¹⁴)`, `= ${ans(T, 's')} (${s3(T / 60)} minutes)`], 'Kepler’s third law: T² = 4π²r³/GM.');
    } },
    facts(1, [
      { q: 'Kepler’s second law, equal areas in equal times, is a consequence of', a: 'conservation of angular momentum, because gravity exerts no torque about the Sun', x: ['conservation of energy', 'the inverse-square law in particular', 'the Sun being much heavier than the planet'] },
      { q: 'A planet moves fastest when it is', a: 'nearest to the Sun', x: ['furthest from the Sun', 'at the ends of the short axis of the ellipse', 'moving at the same speed everywhere'] },
      { q: 'Two satellites of different masses orbit the Earth on the same circle. Their periods are', a: 'the same, because the satellite’s mass cancels', x: ['longer for the heavier one', 'shorter for the heavier one', 'in the ratio of their masses'] },
      { q: 'The total energy of a bound orbit is', a: 'negative, and depends only on the semi-major axis', x: ['positive', 'zero', 'negative, and depends on how stretched the ellipse is'] },
      { q: 'A body has exactly zero total energy in the Sun’s gravity. Its path is', a: 'a parabola, and it just escapes', x: ['a circle', 'an ellipse', 'a straight line into the Sun'] },
      { q: 'In Kepler’s third law for an elliptical orbit, the length that appears is', a: 'the semi-major axis, half the longest diameter', x: ['the nearest distance', 'the furthest distance', 'the semi-minor axis'] },
      { q: 'A geostationary satellite must orbit', a: 'above the equator, in the direction the Earth turns, with a period of one sidereal day', x: ['above the poles', 'at any inclination, with a period of 24 hours', 'just above the atmosphere'] },
      { q: 'The centrifugal term L²/2mr² in the effective potential', a: 'stops a body with angular momentum from falling straight into the centre', x: ['is the gravitational potential energy', 'is zero for elliptical orbits', 'makes the orbit escape'] }
    ], 'Orbits: angular momentum and energy are conserved, and the energy depends only on the semi-major axis.'),
    { d: 2, make(R) {
      const a = R.step(0.3, 40, 0.1), Ms = R.pick([0.5, 0.8, 1, 1, 1.5, 2, 3]), T = Math.sqrt(a * a * a / Ms);
      return N(`A planet orbits a star of ${f(Ms)} solar mass${Ms === 1 ? '' : 'es'} with a semi-major axis of ${f(a)} AU. What is its period in years?`, T, 'years',
        ['In AU, years and solar masses, T² = a³/M', `T = √(${f(a)}³ / ${f(Ms)})`, `= ${ans(T, 'years')}`], 'Kepler’s third law with the units chosen so the constants cancel.');
    } },
    { d: 2, make(R) {
      const rp = R.step(6.6, 10, 0.1) * 1e6, ra = R.step(12, 50, 1) * 1e6, a = (rp + ra) / 2, r = R.step(rp / 1e6 + 0.5, ra / 1e6 - 0.5, 0.5) * 1e6, v = Math.sqrt(GME * (2 / r - 1 / a));
      return N(`A satellite’s orbit takes it between ${f(rp)} m and ${f(ra)} m from the Earth’s centre. Taking GM = 3.98 × 10¹⁴ m³ s⁻², what is its speed when it is ${f(r)} m from the centre?`, v, 'm/s',
        [`a = (r_p + r_a)/2 = ${s3(a)} m`, `Vis-viva: v² = GM(2/r − 1/a) = 3.98 × 10¹⁴ × (2/${f(r)} − 1/${s3(a)})`, `v = ${ans(v, 'm/s')}`], 'The vis-viva equation needs only the distance and the semi-major axis.');
    } },
    { d: 2, make(R) {
      const rp = R.step(6.6, 12, 0.1) * 1e6, ra = R.step(15, 60, 1) * 1e6, vp = Math.sqrt(2 * GME * ra / (rp * (rp + ra))), far = R.r() < 0.4, v = far ? vp * rp / ra : vp;
      return N(`A satellite moves between ${f(rp)} m and ${f(ra)} m from the Earth’s centre. Taking GM = 3.98 × 10¹⁴ m³ s⁻², what is its speed at its ${far ? 'furthest' : 'nearest'} point?`, v, 'm/s',
        ['Angular momentum: r_p v_p = r_a v_a; energy: ½v_p² − GM/r_p = ½v_a² − GM/r_a', `v_p = √(2GM r_a / (r_p(r_p + r_a))) = ${s3(vp)} m/s`, far ? `v_a = v_p r_p / r_a = ${ans(v, 'm/s')}` : `v_p = ${ans(v, 'm/s')}`], 'At both ends of the orbit the velocity is at right angles to the radius.');
    } },
    { d: 2, make(R) {
      const a = R.step(0.5, 40, 0.5), T = p3(Math.sqrt(a * a * a / R.step(0.5, 20, 0.1))), M = a * a * a / (T * T);
      return N(`Two stars orbit each other with a separation (semi-major axis) of ${f(a)} AU and a period of ${f(T)} years. What is their total mass, in solar masses?`, M, '',
        ['In AU, years and solar masses, T² = a³/(m₁ + m₂)', `M = a³/T² = ${f(a)}³ / ${f(T)}²`, `= ${ans(M, '')} solar masses`], 'Binary stars weigh themselves: the period gives the total mass.');
    } },
    { d: 2, make(R) {
      const [nm, Mp] = R.pick(ORB_PL.filter((p) => p[0] !== 'the Moon')), Th = R.step(8, 40, 0.1), T = Th * 3600, r = Math.cbrt(Gc * Mp * T * T / (4 * PI * PI));
      return N(`A planet with the mass of ${nm} (${f(Mp)} kg) turns once every ${f(Th)} hours. At what distance from its centre does a satellite stay above one point on its equator? (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`, r, 'm',
        [`T = ${f(Th)} × 3600 = ${s3(T)} s`, `r³ = GMT²/4π² = 6.67 × 10⁻¹¹ × ${f(Mp)} × ${s3(T)}² / 4π²`, `r = ${ans(r, 'm')}`], 'A synchronous orbit has the same period as the planet’s spin.');
    } },
    { d: 3, make(R) {
      const r1 = R.step(0.4, 2, 0.05); let r2 = R.step(0.4, 10, 0.1); if (Math.abs(r1 - r2) < 0.2) r2 = +(r1 + 1).toFixed(2);
      const v1 = Math.sqrt(GMS / (r1 * AU)), dv = Math.abs(v1 * (Math.sqrt(2 * r2 / (r1 + r2)) - 1));
      return N(`A craft moves by a Hohmann transfer from a circular orbit of radius ${f(r1)} AU around the Sun to one of radius ${f(r2)} AU. Taking GM for the Sun as 1.33 × 10²⁰ m³ s⁻² and 1 AU = 1.50 × 10¹¹ m, what is the size of the first speed change?`, dv, 'm/s',
        [`Circular speed at r₁: √(GM/r₁) = ${s3(v1)} m/s`, `Transfer ellipse a = ${s3((r1 + r2) / 2)} AU; vis-viva at r₁ gives ${s3(v1 * Math.sqrt(2 * r2 / (r1 + r2)))} m/s`, `|Δv₁| = ${ans(dv, 'm/s')}, ${r2 > r1 ? 'speeding up' : 'slowing down'}`], 'Δv₁ is the vis-viva speed on the transfer ellipse minus the circular speed.');
    } },
    { d: 3, make(R) {
      const r1 = R.step(0.4, 2, 0.05); let r2 = R.step(0.4, 10, 0.1); if (Math.abs(r1 - r2) < 0.2) r2 = +(r1 + 1).toFixed(2);
      const a = (r1 + r2) / 2 * AU, t = PI * Math.sqrt(a * a * a / GMS) / 86400;
      return N(`How long, in days, does a Hohmann transfer take between circular orbits of radius ${f(r1)} AU and ${f(r2)} AU around the Sun? (GM = 1.33 × 10²⁰ m³ s⁻², 1 AU = 1.50 × 10¹¹ m)`, t, 'days',
        [`Transfer ellipse: a = (r₁ + r₂)/2 = ${s3((r1 + r2) / 2)} AU = ${s3(a)} m`, `t = half a period = π√(a³/GM) = ${s3(t * 86400)} s`, `= ${ans(t, 'days')}`], 'The craft coasts half way round the transfer ellipse.');
    } },
    { d: 3, make(R) {
      const r = R.step(6.6, 12, 0.1) * 1e6, vc = Math.sqrt(GME / r), dv = R.step(100, 2000, 50), v = vc + dv, a = 1 / (2 / r - v * v / GME), ra = 2 * a - r;
      return N(`A satellite is in a circular orbit ${f(r)} m from the Earth’s centre. It fires its engine forwards briefly and gains ${f(dv)} m/s. How far from the Earth’s centre does it reach on its new orbit? (GM = 3.98 × 10¹⁴ m³ s⁻²)`, ra, 'm',
        [`Circular speed: √(GM/r) = ${s3(vc)} m/s, so now v = ${s3(v)} m/s`, `Vis-viva: 1/a = 2/r − v²/GM, so a = ${s3(a)} m`, `The burn point is the nearest point, so r_max = 2a − r = ${ans(ra, 'm')}`], 'A forward burn turns the circle into an ellipse with the burn point as periapsis.');
    } },
    { d: 3, make(R) {
      let r0, v0, th, rmin, rmax, h, eps, n = 0;
      do { r0 = R.step(8, 20, 1) * 1e6; v0 = p3(Math.sqrt(GME / r0) * R.step(0.85, 1.3, 0.05)); th = R.step(10, 40, 5); h = r0 * v0 * cos(th); eps = v0 * v0 / 2 - GME / r0; const D = Math.sqrt(GME * GME + 2 * eps * h * h); rmin = (-GME + D) / (2 * eps); rmax = (-GME - D) / (2 * eps); n++; } while ((rmin < 6.6e6 || eps >= 0) && n < 50);
      return N(`A probe is ${f(r0)} m from the Earth’s centre, moving at ${f(v0)} m/s in a direction ${f(th)}° above the local horizontal. Taking GM = 3.98 × 10¹⁴ m³ s⁻², what is its nearest distance to the Earth’s centre on this orbit?`, rmin, 'm',
        [`L/m = r v cos ${f(th)}° = ${s3(h)} m²/s; E/m = ½v² − GM/r = −${s3(-eps)} J/kg`, 'At a turning point ṙ = 0: (E/m)r² + GMr − (L/m)²/2 = 0', `The roots are ${s3(rmin)} m and ${s3(rmax)} m, so r_min = ${ans(rmin, 'm')}`], 'Effective potential: the turning points are where the energy equals L²/2mr² − GMm/r.');
    } },
    facts(3, [
      { q: 'A Hohmann transfer from the Earth’s orbit to an inner planet needs', a: 'two burns that both slow the craft down', x: ['two burns that both speed it up', 'one burn to speed up and one to slow down', 'only one burn'] },
      { q: 'In a binary star, the star with the smaller mass', a: 'moves on the larger orbit, at the higher speed', x: ['moves on the smaller orbit', 'stays still at the centre', 'has the longer period'] },
      { q: 'A satellite’s circular orbit is very slightly disturbed. Its distance from the planet', a: 'oscillates once per orbit, so the orbit stays closed', x: ['oscillates twice per orbit', 'drifts steadily outwards', 'oscillates with a period unrelated to the orbit'] },
      { q: 'Gravity makes the Earth’s cross-section for capturing slow meteoroids', a: 'larger than its geometric cross-section, by the factor 1 + v_esc²/v∞²', x: ['smaller than its geometric cross-section', 'exactly equal to πR²', 'independent of the meteoroid speed'] },
      { q: 'For a fixed angular momentum, the lowest point of the effective potential corresponds to', a: 'a circular orbit', x: ['an escape orbit', 'a parabola', 'the most stretched ellipse'] },
      { q: 'The reduced mass of two bodies of equal mass m is', a: 'm/2', x: ['2m', 'm', 'm²'] },
      { q: 'A satellite fires its engine at the far point of an ellipse to make the orbit circular. It must', a: 'speed up, because it is moving slower than circular speed there', x: ['slow down', 'fire towards the planet', 'fire away from the planet'] },
      { q: 'If the Sun suddenly lost half its mass, the Earth, moving at its old speed, would', a: 'just escape, because its kinetic energy would equal the new binding energy', x: ['fall into the Sun', 'stay on the same circle', 'move to a smaller ellipse'] }
    ], 'The effective potential, the reduced mass and orbit transfers all come from energy and angular momentum.')
  ]);
  }

/* ---------- Olympiad: fluids ---------- */
  G('oly-fluids', [
    { d: 1, make(R) {
      const h = R.step(0.1, 5, 0.05), v = Math.sqrt(2 * g * h);
      return N(`Water leaves a small hole ${f(h)} m below the surface of the water in a wide open tank. At what speed does it leave?`, v, 'm/s',
        ['Bernoulli between the surface and the hole: both are at atmospheric pressure, and the surface barely moves', `v = √(2gh) = √(2 × 9.81 × ${f(h)})`, `= ${ans(v, 'm/s')}`], 'Torricelli: the jet is as fast as a stone dropped from the surface.');
    } },
    { d: 1, make(R) {
      const bub = R.r() < 0.5, r = R.step(0.5, 5, 0.1), gam = bub ? R.pick([0.025, 0.030, 0.035]) : R.pick([0.072, 0.059, 0.022]), rr = bub ? r / 100 : r / 1000, dp = (bub ? 4 : 2) * gam / rr;
      return N(bub ? `What is the excess pressure inside a soap bubble of radius ${f(r)} cm, if the soap solution has surface tension ${f(gam)} N/m?` : `What is the excess pressure inside a liquid drop of radius ${f(r)} mm, if the liquid has surface tension ${f(gam)} N/m?`, dp, 'Pa',
        [bub ? 'A soap film has two surfaces, so Δp = 4γ/r' : 'A drop has one surface, so Δp = 2γ/r', `Δp = ${bub ? 4 : 2} × ${f(gam)} / ${f(rr)}`, `= ${ans(dp, 'Pa')}`], 'Surface tension squeezes the inside of a curved surface: 2γ/r per surface.');
    } },
    { d: 1, make(R) {
      const r = R.step(0.1, 1, 0.05), [nm, gam, rho, th] = R.pick([['water', 0.072, 1000, 0], ['water', 0.072, 1000, 20], ['ethanol', 0.022, 790, 0], ['glycerol', 0.063, 1260, 0]]), h = 2 * gam * cos(th) / (rho * g * r / 1000);
      return N(`How high does ${nm} (surface tension ${f(gam)} N/m, density ${f(rho)} kg/m³) rise in a glass tube of internal radius ${f(r)} mm${th ? ', if the contact angle is ' + f(th) + '°' : ', with a contact angle of zero'}?`, h, 'm',
        ['Surface tension around the rim holds up the column: 2πrγ cos θ = πr²hρg', `h = 2γ cos θ/(ρgr) = 2 × ${f(gam)} × ${s3(cos(th))} / (${f(rho)} × 9.81 × ${f(r / 1000)})`, `= ${ans(h, 'm')}`], 'Capillary rise is inversely proportional to the radius of the tube.');
    } },
    facts(1, [
      { q: 'The excess pressure inside a soap bubble of radius r is', a: '4γ/r, because the film has two surfaces', x: ['2γ/r, the same as a drop', 'γ/r', '8γ/r'] },
      { q: 'Halving the radius of a capillary tube makes the water rise', a: 'twice as high', x: ['half as high', 'four times as high', 'to the same height'] },
      { q: 'Water in a tank accelerating horizontally has a surface that is', a: 'a tilted plane, higher at the back', x: ['horizontal', 'a tilted plane, higher at the front', 'curved like a parabola'] },
      { q: 'The free surface of water spinning steadily in a bucket is', a: 'a paraboloid', x: ['a cone', 'flat', 'a hemisphere'] },
      { q: 'In Bernoulli’s equation, where a horizontal pipe narrows the pressure', a: 'falls, because the water speeds up', x: ['rises, because the water is squeezed', 'stays the same', 'falls, because the water slows down'] },
      { q: 'A floating body displaces', a: 'its own weight of fluid', x: ['its own volume of fluid', 'half its weight of fluid', 'a volume of fluid set by its shape only'] },
      { q: 'Stokes’ law for the drag on a sphere is valid when', a: 'the Reynolds number is much less than 1', x: ['the Reynolds number is much greater than 1', 'the sphere moves faster than sound', 'the fluid has no viscosity'] },
      { q: 'A small hole is made half way down a tank of water of depth H standing on the ground. The jet lands at a distance', a: 'H, the greatest possible range', x: ['H/2', '2H', '√2 H'] }
    ], 'Fluids: pressure, surface tension and flow in one line each.'),
    { d: 2, make(R) {
      const a = R.step(0.5, 4, 0.1), Lt = R.step(0.5, 3, 0.1), dh = Lt * a / g;
      return N(`A tank ${f(Lt)} m long, partly filled with water, accelerates horizontally along its length at ${f(a)} m/s². How much higher is the water at the back wall than at the front wall?`, dh, 'm',
        [`In the tank’s frame the surface is at right angles to g − a, so tan θ = a/g = ${s3(a / g)}`, `Δh = L tan θ = ${f(Lt)} × ${s3(a / g)}`, `= ${ans(dh, 'm')}`], 'The surface tilts so that it is at right angles to the effective gravity.');
    } },
    { d: 2, make(R) {
      const rpm = R.int(30, 200), Rb = R.step(0.05, 0.3, 0.01), w = rpm * 2 * PI / 60, dz = w * w * Rb * Rb / (2 * g);
      return N(`A cylindrical container of radius ${f(Rb)} m holding water spins steadily about its vertical axis at ${f(rpm)} revolutions per minute. How much higher is the water at the wall than at the centre?`, dz, 'm',
        [`ω = ${f(rpm)} × 2π/60 = ${s3(w)} rad/s`, `The surface is a paraboloid: Δz = ω²R²/2g = ${s3(w)}² × ${f(Rb)}² / 19.62`, `= ${ans(dz, 'm')}`], 'Rotating liquid: the surface slope is ω²r/g.');
    } },
    { d: 2, make(R) {
      const H = R.step(0.5, 3, 0.1), h = R.step(0.1, +(H - 0.1).toFixed(2), 0.05), y = H - h, x = 2 * Math.sqrt(h * y);
      return N(`A wide tank standing on level ground holds water to a depth of ${f(H)} m. A small hole is made in its side ${f(h)} m below the water surface. How far from the tank does the jet land?`, x, 'm',
        [`Speed v = √(2gh); the hole is ${s3(y)} m above the ground, so the fall time is √(2y/g)`, 'Range = v × t = 2√(hy)', `= 2√(${f(h)} × ${s3(y)}) = ${ans(x, 'm')}`], 'Range is largest when the hole is half way down.');
    } },
    { d: 2, make(R) {
      const [nm, rs] = R.pick([['steel', 7800], ['glass', 2500], ['lead', 11300], ['aluminium', 2700]]), [fl, rf, eta] = R.pick([['glycerol', 1260, 1.40], ['castor oil', 960, 0.99], ['golden syrup', 1430, 50]]), r = R.step(0.3, 1.5, 0.1), v = 2 * Math.pow(r / 1000, 2) * (rs - rf) * g / (9 * eta);
      return N(`A small ${nm} sphere (density ${f(rs)} kg/m³) of radius ${f(r)} mm falls through ${fl} (density ${f(rf)} kg/m³, viscosity ${f(eta)} Pa s). Assuming Stokes’ law, what is its terminal velocity?`, v, 'm/s',
        ['Weight − buoyancy = Stokes drag: (4/3)πr³(ρ_s − ρ_f)g = 6πηrv', `v = 2r²(ρ_s − ρ_f)g/9η = 2 × (${f(r / 1000)})² × ${f(rs - rf)} × 9.81 / (9 × ${f(eta)})`, `= ${ans(v, 'm/s')}`], 'Terminal velocity in the Stokes regime grows as the radius squared.');
    } },
    { d: 2, make(R) {
      let d1, d2, Q, v1, v2, n = 0; do { d1 = R.step(3, 10, 0.5); d2 = R.step(1, +(d1 - 1).toFixed(1), 0.5); Q = R.step(0.5, 5, 0.5); v1 = Q / 1000 / (PI * Math.pow(d1 / 200, 2)); v2 = v1 * Math.pow(d1 / d2, 2); n++; } while (v2 > 8 && n < 100);
      const dp = 0.5 * 1000 * (v2 * v2 - v1 * v1);
      return N(`Water flows at ${f(Q)} litres per second along a horizontal pipe that narrows from ${f(d1)} cm to ${f(d2)} cm in diameter. What is the pressure difference between the wide and narrow parts?`, dp, 'Pa',
        [`v₁ = Q/A₁ = ${s3(v1)} m/s; continuity gives v₂ = v₁(d₁/d₂)² = ${s3(v2)} m/s`, 'Bernoulli at one height: Δp = ½ρ(v₂² − v₁²)', `= ½ × 1000 × (${s3(v2)}² − ${s3(v1)}²) = ${ans(dp, 'Pa')}`], 'The water speeds up in the narrow part, so its pressure falls.');
    } },
    { d: 2, make(R) {
      const h = R.step(0.1, 1.5, 0.05), a = R.step(0.5, 5, 0.1), up = R.r() < 0.6, p = 1000 * (up ? g + a : g - a) * h;
      return N(`A tank of water ${f(h)} m deep is in a lift accelerating ${up ? 'upwards' : 'downwards'} at ${f(a)} m/s². What is the gauge pressure at the bottom of the tank?`, p, 'Pa',
        [`In the lift’s frame the effective gravity is g ${up ? '+' : '−'} a = ${s3(up ? g + a : g - a)} m/s²`, `p = ρg_eff h = 1000 × ${s3(up ? g + a : g - a)} × ${f(h)}`, `= ${ans(p, 'Pa')}`], 'In an accelerating container, replace g by the effective gravity.');
    } },
    { d: 3, make(R) {
      const r = R.step(0.5, 2, 0.25), [rs, rf] = R.pick([[7800, 900], [7800, 1260], [2500, 880], [11300, 960]]), v = p3(2 * Math.pow(r / 1000, 2) * (rs - rf) * g / (9 * R.step(1, 6, 0.1))), eta = 2 * Math.pow(r / 1000, 2) * (rs - rf) * g / (9 * v);
      return N(`In a falling-ball viscometer, a sphere of radius ${f(r)} mm and density ${f(rs)} kg/m³ falls through a liquid of density ${f(rf)} kg/m³ at a steady ${f(v)} m/s. Assuming Stokes’ law, what is the viscosity of the liquid?`, eta, 'Pa s',
        ['At terminal velocity: 6πηrv = (4/3)πr³(ρ_s − ρ_f)g', `η = 2r²(ρ_s − ρ_f)g/9v = 2 × (${f(r / 1000)})² × ${f(rs - rf)} × 9.81 / (9 × ${f(v)})`, `= ${ans(eta, 'Pa s')}`], 'Timing a falling ball measures viscosity, if the Reynolds number is small.');
    } },
    { d: 3, make(R) {
      const Rb = R.step(0.05, 0.3, 0.01), h0 = R.step(0.1, 0.4, 0.01), fb0 = R.step(0.03, 0.2, 0.01), fb = fb0 === h0 ? +(fb0 + 0.01).toFixed(2) : fb0, spill = fb < h0, lim = spill ? fb : h0, w = Math.sqrt(4 * g * lim) / Rb;
      return N(`An open cylinder of radius ${f(Rb)} m holds water ${f(h0)} m deep, with the rim ${f(fb)} m above the water. It is spun faster and faster about its vertical axis. At what angular speed does ${spill ? 'water first spill over the rim' : 'the centre of the bottom first become dry'}?`, w, 'rad/s',
        ['The surface is a paraboloid; the edge rises and the centre falls by the same amount, ω²R²/4g', spill ? `Spilling comes first, because ${f(fb)} m < ${f(h0)} m: ω²R²/4g = ${f(fb)}` : `The bottom dries first, because ${f(h0)} m < ${f(fb)} m: ω²R²/4g = ${f(h0)}`, `ω = √(4g × ${f(lim)}) / ${f(Rb)} = ${ans(w, 'rad/s')}`], 'The paraboloid holds half the volume of its cylinder, so the centre drops as much as the edge rises.');
    } },
    { d: 3, make(R) {
      const D = R.step(0.2, 2, 0.1), dh = R.step(0.5, 5, 0.5), H = R.step(0.3, 3, 0.1), ratio = Math.pow(D * 100 / dh, 2), t = ratio * Math.sqrt(2 * H / g);
      return N(`A cylindrical tank of diameter ${f(D)} m holds water ${f(H)} m deep. A hole of diameter ${f(dh)} cm is opened in its base. Using Torricelli’s law, how long does the tank take to empty?`, t, 's',
        [`A dh/dt = −a√(2gh); the area ratio A/a = (${f(D * 100)}/${f(dh)})² = ${s3(ratio)}`, 'Integrating: t = (A/a)√(2H/g)', `t = ${s3(ratio)} × √(2 × ${f(H)} / 9.81) = ${ans(t, 's')}`], 'The outflow slows as the level falls, so the tank takes twice as long as at the starting rate.');
    } },
    facts(3, [
      { q: 'A helium balloon on a string in a car that is turning left moves', a: 'to the left, towards the inside of the bend', x: ['to the right, outwards', 'straight forwards', 'nowhere'] },
      { q: 'A tall, thin block floating upright rolls over because', a: 'its metacentre is below its centre of mass', x: ['its centre of buoyancy is above its centre of mass', 'it displaces less than its own weight', 'surface tension pulls it sideways'] },
      { q: 'In free fall, a bubble in a bottle of water', a: 'does not rise, because the effective gravity is zero', x: ['rises faster than usual', 'sinks to the bottom', 'rises at its usual speed'] },
      { q: 'Water draining through a hole in the base of a tank: halving the depth makes the outflow speed', a: 'fall by a factor of √2', x: ['halve', 'stay the same', 'fall by a factor of 4'] },
      { q: 'When many small droplets merge into one large drop, the temperature of the water', a: 'rises slightly, because surface energy is released', x: ['falls, because energy is needed to merge them', 'does not change', 'rises a lot, enough to boil it'] },
      { q: 'The volume of a paraboloid of rotation is', a: 'half the volume of the cylinder that just contains it', x: ['a third of the cylinder', 'two thirds of the cylinder', 'the same as the cylinder'] },
      { q: 'Inside spinning water, the pressure at a fixed depth below the centre of the surface', a: 'increases with distance from the axis', x: ['decreases with distance from the axis', 'is the same at every radius', 'is zero on the axis'] },
      { q: 'A ball bearing falls through oil in the Stokes regime. If the oil is warmed and its viscosity halves, the terminal velocity', a: 'doubles', x: ['halves', 'rises by √2', 'is unchanged'] }
    ], 'Effective gravity, stability and energy ideas for olympiad fluids.')
  ]);

/* ---------- Olympiad: thermodynamic processes and engines ---------- */
  G('oly-thermo', [
    { d: 1, make(R) {
      const n = R.step(0.2, 5, 0.1), T1 = R.int(250, 400), dT = R.int(20, 300), W = n * Rm * dT;
      return N(`${AN(n)} mol sample of ideal gas is heated at constant pressure from ${f(T1)} K to ${f(T1 + dT)} K. How much work does it do on its surroundings?`, W, 'J',
        ['At constant pressure, W = pΔV = nRΔT', `W = ${f(n)} × 8.31 × ${f(dT)}`, `= ${ans(W, 'J')}`], 'The work at constant pressure depends only on the temperature change.');
    } },
    { d: 1, make(R) {
      const n = R.step(0.1, 3, 0.1), T = R.int(250, 600), r = R.pick([1.5, 2, 2.5, 3, 4, 5]), W = n * Rm * T * Math.log(r);
      return N(`${AN(n)} mol sample of ideal gas expands slowly at a constant ${f(T)} K until its volume is ${f(r)} times larger. How much work does it do?`, W, 'J',
        ['Isothermal: W = nRT ln(V₂/V₁)', `W = ${f(n)} × 8.31 × ${f(T)} × ln ${f(r)}`, `= ${ans(W, 'J')}`], 'At constant temperature ΔU = 0, so the heat absorbed equals the work done.');
    } },
    { d: 1, make(R) {
      const Th = R.int(350, 1200), Tc = R.int(250, Th - 50), C = R.r() < 0.5, eta = (1 - Tc / Th) * 100;
      return N(C ? `What is the greatest possible efficiency, in per cent, of a heat engine working between ${f(Th - 273)} °C and ${f(Tc - 273).replace('-', '−')} °C? (Use T/K = θ/°C + 273.)` : `What is the Carnot efficiency, in per cent, of an engine working between reservoirs at ${f(Th)} K and ${f(Tc)} K?`, eta, '%',
        [C ? `In kelvin: T_h = ${f(Th)} K and T_c = ${f(Tc)} K` : 'η = 1 − T_c/T_h, in kelvin', `η = 1 − ${f(Tc)}/${f(Th)}`, `= ${ans(eta, '%')}`], 'The Carnot efficiency is the upper limit; temperatures must be in kelvin.');
    } },
    facts(1, [
      { q: 'For an ideal gas, the internal energy depends on', a: 'the temperature only', x: ['the pressure only', 'the volume only', 'the path taken to reach the state'] },
      { q: 'In an isothermal expansion of an ideal gas, the heat absorbed', a: 'equals the work done by the gas', x: ['is zero', 'equals the rise in internal energy', 'is greater than the work done'] },
      { q: 'In an adiabatic expansion, a gas', a: 'cools, because it does work with no heat coming in', x: ['warms up', 'stays at the same temperature', 'absorbs heat from its surroundings'] },
      { q: 'On a pV diagram, the net work done by a gas in a cycle is', a: 'the area enclosed by the loop', x: ['the area under the expansion only', 'zero, because it returns to its start', 'the heat rejected'] },
      { q: 'C_p is larger than C_v for a gas because', a: 'at constant pressure the gas also does work as it expands', x: ['the molecules move faster at constant pressure', 'heat is lost through the walls at constant volume', 'pressure adds to the internal energy'] },
      { q: 'At constant volume, the heat supplied to an ideal gas', a: 'all goes into internal energy', x: ['all goes into work', 'is shared equally between work and internal energy', 'is zero'] },
      { q: 'The efficiency of a Carnot engine can be increased by', a: 'lowering the temperature of the cold reservoir', x: ['using a monatomic gas', 'running it faster', 'raising the temperature of the cold reservoir'] },
      { q: 'A process in which the total entropy of the universe stays constant is', a: 'reversible', x: ['impossible', 'adiabatic but irreversible', 'always isothermal'] }
    ], 'The first law, ideal-gas processes and the second law in one line each.'),
    { d: 2, make(R) {
      const [nm, gm, gs] = R.pick([['air', 1.4, '1.40'], ['a monatomic gas', 5 / 3, '5/3'], ['a diatomic gas', 1.4, '7/5']]), T1 = R.int(250, 400), r = R.step(2, 20, 0.5), up = R.r() < 0.7, T2 = up ? T1 * Math.pow(r, gm - 1) : T1 * Math.pow(r, 1 - gm);
      return N(`${nm[0].toUpperCase() + nm.slice(1)} (γ = ${gs}) at ${f(T1)} K is ${up ? 'compressed' : 'expanded'} reversibly and adiabatically until its volume is ${up ? '1/' + f(r) + ' of its starting volume' : f(r) + ' times larger'}. What is its final temperature?`, T2, 'K',
        ['TV^(γ−1) is constant', `T₂ = ${f(T1)} × ${up ? f(r) : '(1/' + f(r) + ')'}^${s3(gm - 1, 3)}`, `= ${ans(T2, 'K')}`], 'With no heat flow, compression warms a gas and expansion cools it.');
    } },
    { d: 2, make(R) {
      const n = R.step(0.1, 3, 0.1), dT = R.int(10, 200), [nm, cv] = R.pick([['helium', 1.5], ['argon', 1.5], ['nitrogen', 2.5], ['oxygen', 2.5]]), cp = R.r() < 0.5, Q = n * (cp ? cv + 1 : cv) * Rm * dT;
      return N(`How much heat is needed to raise the temperature of ${f(n)} mol of ${nm} by ${f(dT)} K at constant ${cp ? 'pressure' : 'volume'}? Treat it as an ideal gas.`, Q, 'J',
        [`${nm[0].toUpperCase() + nm.slice(1)} is ${cv === 1.5 ? 'monatomic, C_v = (3/2)R' : 'diatomic, C_v = (5/2)R'}${cp ? `, so C_p = (${cv === 1.5 ? 5 : 7}/2)R` : ''}`, `Q = n${cp ? 'C_p' : 'C_v'}ΔT = ${f(n)} × ${cp ? cv + 1 : cv} × 8.31 × ${f(dT)}`, `= ${ans(Q, 'J')}`], 'Count the quadratic energy terms, and add R at constant pressure.');
    } },
    { d: 2, make(R) {
      const Tin = R.int(15, 25), Tout = R.int(-15, 10), hp = R.r() < 0.5, Th = Tin + 273, Tc = hp ? Tout + 273 : R.int(-20, 5) + 273, cop = hp ? Th / (Th - Tc) : Tc / (Th - Tc);
      return N(hp ? `What is the best possible coefficient of performance of a heat pump that keeps a house at ${f(Tin)} °C when it is ${f(Tout).replace('-', '−')} °C outside? (Use T/K = θ/°C + 273.)` : `What is the best possible coefficient of performance of a freezer that keeps its inside at ${f(Tc - 273).replace('-', '−')} °C in a room at ${f(Tin)} °C? (Use T/K = θ/°C + 273.)`, cop, '',
        [`In kelvin: T_h = ${f(Th)} K, T_c = ${f(Tc)} K`, hp ? 'COP_heat pump = T_h/(T_h − T_c)' : 'COP_fridge = T_c/(T_h − T_c)', `= ${f(hp ? Th : Tc)}/${f(Th - Tc)} = ${ans(cop, '')}`], 'The smaller the temperature difference, the better a heat pump or fridge can do.');
    } },
    { d: 2, make(R) {
      const Q = R.int(5, 100) * 100, Th = R.int(350, 900), Tc = R.int(250, Th - 50), dS = Q / Tc - Q / Th;
      return N(`${f(Q)} J of heat flows directly from a large reservoir at ${f(Th)} K to another at ${f(Tc)} K. What is the total change in entropy?`, dS, 'J/K',
        [`The hot reservoir loses Q/T_h = ${f(Q)}/${f(Th)} = ${s3(Q / Th)} J/K`, `The cold reservoir gains Q/T_c = ${f(Q)}/${f(Tc)} = ${s3(Q / Tc)} J/K`, `ΔS = ${ans(dS, 'J/K')}`], 'Heat flowing from hot to cold always increases the total entropy.');
    } },
    { d: 2, make(R) {
      const [gm, gs] = R.pick([[1.4, '1.40'], [5 / 3, '5/3']]), p1 = R.step(0.8, 2, 0.1) * 1e5, r = R.step(1.5, 12, 0.5), p2 = p1 * Math.pow(r, gm);
      return N(`A gas with γ = ${gs} at a pressure of ${f(p1)} Pa is compressed reversibly and adiabatically to 1/${f(r)} of its volume. What is its final pressure?`, p2, 'Pa',
        ['pV^γ is constant', `p₂ = p₁(V₁/V₂)^γ = ${f(p1)} × ${f(r)}^${s3(gm, 3)}`, `= ${ans(p2, 'Pa')}`], 'An adiabat is steeper than an isotherm: the pressure rises faster than 1/V.');
    } },
    { d: 3, make(R) {
      const a = R.step(1.5, 4, 0.5), b = R.step(1.5, 4, 0.5), [nm, cv] = R.pick([['monatomic', 1.5], ['diatomic', 2.5]]), W = (a - 1) * (b - 1), Qin = cv * (a - 1) + (cv + 1) * a * (b - 1), eta = W / Qin * 100;
      return N(`A ${nm} ideal gas goes round a rectangle on a pV diagram: from (p₀, V₀) to (${f(a)}p₀, V₀) at constant volume, to (${f(a)}p₀, ${f(b)}V₀) at constant pressure, to (p₀, ${f(b)}V₀) at constant volume, and back to (p₀, V₀). What is its efficiency, in per cent?`, eta, '%',
        [`Net work = area = (${f(a)} − 1)(${f(b)} − 1)p₀V₀ = ${s3(W)}p₀V₀`, `Heat in: constant volume ${f(cv)} × ${f(a - 1)}p₀V₀ = ${s3(cv * (a - 1))}p₀V₀; constant pressure ${f(cv + 1)} × ${f(a)} × ${f(b - 1)}p₀V₀ = ${s3((cv + 1) * a * (b - 1))}p₀V₀`, `η = ${s3(W)} / ${s3(Qin)} = ${ans(eta, '%')}`], 'Efficiency is net work over the heat taken in, counting only the stages where heat flows in.');
    } },
    { d: 3, make(R) {
      const n = R.step(0.1, 3, 0.1), r = R.pick([0.25, 0.4, 0.5, 2, 2.5, 3, 4, 5]), how = R.pick(['slowly at constant temperature', 'freely into a vacuum in an insulated container', 'slowly at constant temperature']), dS = n * Rm * Math.log(r);
      if (r < 1) return N(`${AN(n)} mol sample of ideal gas is compressed slowly at constant temperature to ${f(r)} of its starting volume. What is the change in the entropy of the gas?`, dS, 'J/K',
        ['ΔS = nR ln(V₂/V₁)', `= ${f(n)} × 8.31 × ln ${f(r)}`, `= −${ans(-dS, 'J/K')}`], 'Squeezing a gas at constant temperature lowers its entropy; heat carries the entropy out.');
      return N(`${AN(n)} mol sample of ideal gas expands ${how} until its volume is ${f(r)} times larger. What is the change in the entropy of the gas?`, dS, 'J/K',
        [how.includes('vacuum') ? 'Free expansion: no heat or work, so T is unchanged. Entropy is a function of state, so use the reversible isothermal path' : 'Isothermal: ΔS = Q/T = nR ln(V₂/V₁)', `ΔS = ${f(n)} × 8.31 × ln ${f(r)}`, `= ${ans(dS, 'J/K')}`], 'For an ideal gas at fixed temperature, ΔS = nR ln(V₂/V₁) whatever the path.');
    } },
    { d: 3, make(R) {
      const n = R.step(0.1, 2, 0.1), [nm, cv, gm] = R.pick([['monatomic', 1.5, 5 / 3], ['diatomic', 2.5, 1.4]]), T1 = R.int(250, 500), r = R.step(1.5, 8, 0.5), T2 = T1 * Math.pow(r, 1 - gm), W = n * cv * Rm * (T1 - T2);
      return N(`${AN(n)} mol sample of ${nm} ideal gas at ${f(T1)} K expands reversibly and adiabatically until its volume is ${f(r)} times larger. How much work does it do?`, W, 'J',
        [`TV^(γ−1) is constant: T₂ = ${f(T1)} × ${f(r)}^(−${s3(gm - 1, 3)}) = ${s3(T2)} K`, 'No heat flows, so W = −ΔU = nC_v(T₁ − T₂)', `W = ${f(n)} × ${f(cv)} × 8.31 × ${s3(T1 - T2)} = ${ans(W, 'J')}`], 'In an adiabatic expansion the work comes entirely out of the internal energy.');
    } },
    { d: 3, make(R) {
      const r = R.step(5, 20, 0.5), [gm, gs] = R.pick([[1.4, '1.40'], [1.35, '1.35'], [1.3, '1.30']]), eta = (1 - Math.pow(r, 1 - gm)) * 100;
      return N(`An engine follows the Otto cycle, two adiabats and two constant-volume stages, with compression ratio ${f(r)} and γ = ${gs}. Its efficiency is 1 − r^(1−γ). What is it, in per cent?`, eta, '%',
        ['η = 1 − r^(1−γ)', `= 1 − ${f(r)}^(−${s3(gm - 1, 2)})`, `= ${ans(eta, '%')}`], 'A higher compression ratio raises the efficiency of the Otto cycle.');
    } },
    facts(3, [
      { q: 'Why can no engine between two reservoirs beat the Carnot efficiency?', a: 'Combined with a reversed Carnot engine, it would move heat from cold to hot with no other effect', x: ['Because the working gas would have to be monatomic', 'Because friction can never be removed', 'Because energy would not be conserved'] },
      { q: 'An ideal gas doubles its volume once by free expansion and once slowly at constant temperature. The entropy change of the gas is', a: 'the same in both cases', x: ['larger for the slow expansion', 'larger for the free expansion', 'zero for the free expansion'] },
      { q: 'In a reversible adiabatic expansion, the entropy of the gas', a: 'stays the same', x: ['rises', 'falls', 'rises by nR ln(V₂/V₁)'] },
      { q: 'On a pV diagram through the same point, an adiabat is', a: 'steeper than an isotherm', x: ['less steep than an isotherm', 'the same as an isotherm', 'a horizontal line'] },
      { q: 'A heat pump has a COP of 5. For every 1 J of electrical energy it delivers', a: '5 J of heat, 4 J of it drawn from outside', x: ['5 J of heat, all from the electricity', '1 J of heat', '4 J of heat'] },
      { q: 'A cycle takes in heat over a range of temperatures. Its efficiency compared with a Carnot engine between its extreme temperatures is', a: 'lower, because heat is not all taken in at the highest temperature', x: ['higher', 'the same', 'higher if the gas is diatomic'] },
      { q: 'The heat capacity of a diatomic gas rises at very high temperatures because', a: 'the molecules start to vibrate, adding more energy terms', x: ['the molecules split into atoms first', 'the gas stops being ideal', 'the rotations stop'] },
      { q: 'In a Carnot cycle, the ratio Q_h/Q_c of heat taken in to heat rejected equals', a: 'T_h/T_c', x: ['T_c/T_h', '(T_h − T_c)/T_h', '1'] }
    ], 'The second law and entropy limit what any engine, refrigerator or heat pump can do.')
  ]);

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

G('oly-electrostatics', [
    // flux through one face of a cube with a charge at its centre, or through a closed surface
    { d: 1, make(R) {
      const q = R.step(0.5, 20, 0.5), face = R.r() < 0.5, phi = q * 1e-9 / e0 / (face ? 6 : 1);
      return N(face ? `A point charge of ${f(q)} nC sits at the centre of a cube. What is the electric flux through one face of the cube? Take ε₀ = 8.85 × 10⁻¹² F/m.` : `A closed surface of any shape surrounds a charge of ${f(q)} nC. What is the total electric flux out of it? Take ε₀ = 8.85 × 10⁻¹² F/m.`, phi, 'V m',
        [`Total flux = Q/ε₀ = ${f(q)} × 10⁻⁹ ÷ 8.85 × 10⁻¹² = ${s3(q * 1e-9 / e0)} V m`].concat(face ? ['By symmetry each of the six faces takes one sixth', `= ${ans(phi, 'V m')}`] : [`= ${ans(phi, 'V m')}`]), 'Gauss’s law: the flux depends only on the enclosed charge.');
    } },
    // field outside a charged sphere
    { d: 1, make(R) {
      const Q = R.step(1, 50, 1), Rs = R.step(2, 20, 1), r = Rs + R.step(1, 40, 1), E = ke * Q * 1e-9 / Math.pow(r / 100, 2);
      return N(`A metal sphere of radius ${f(Rs)} cm carries a charge of ${f(Q)} nC. What is the electric field ${f(r)} cm from its centre? Take 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².`, E, 'V/m',
        ['Outside a spherical charge, E = Q/(4πε₀r²), as if all the charge were at the centre', `= 8.99 × 10⁹ × ${f(Q)} × 10⁻⁹ ÷ ${f(r / 100)}²`, `= ${ans(E, 'V/m')}`], 'Measure r from the centre, not from the surface.');
    } },
    // field of a line charge
    { d: 1, make(R) {
      const lam = R.step(0.5, 20, 0.5), r = R.step(0.5, 30, 0.5), E = lam * 1e-9 / (2 * PI * e0 * r / 100);
      return N(`A long straight wire carries ${f(lam)} nC of charge per metre. What is the electric field ${f(r)} cm from it? Take ε₀ = 8.85 × 10⁻¹² F/m.`, E, 'V/m',
        ['A Gaussian cylinder gives E × 2πrl = λl/ε₀', `E = λ/(2πε₀r) = ${f(lam)} × 10⁻⁹ ÷ (2π × 8.85 × 10⁻¹² × ${f(r / 100)})`, `= ${ans(E, 'V/m')}`], 'The field of a line charge falls as 1/r.');
    } },
    // field inside a uniformly charged ball
    { d: 2, make(R) {
      const Q = R.step(1, 30, 1), Rb = R.step(4, 20, 1), r = R.step(1, Rb - 1, 1), E = ke * Q * 1e-9 * (r / 100) / Math.pow(Rb / 100, 3);
      return N(`An insulating ball of radius ${f(Rb)} cm carries ${f(Q)} nC spread uniformly through its volume. What is the electric field ${f(r)} cm from its centre? Take 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².`, E, 'V/m',
        [`Enclosed charge Q(r/R)³ = ${s3(Q * Math.pow(r / Rb, 3))} nC`, `E = Qr/(4πε₀R³) = 8.99 × 10⁹ × ${f(Q)} × 10⁻⁹ × ${f(r / 100)} ÷ ${f(Rb / 100)}³`, `= ${ans(E, 'V/m')}`], 'Inside a uniform ball the field rises linearly with r.');
    } },
    // surface charge density of a conductor at a given potential
    { d: 2, make(R) {
      const V = R.step(1, 100, 1), Rs = R.step(2, 50, 1), E = V * 1000 / (Rs / 100), sig = e0 * E * 1e6;
      return N(`A conducting sphere of radius ${f(Rs)} cm is charged to ${f(V)} kV. What is the surface charge density on it, in μC/m²? Take ε₀ = 8.85 × 10⁻¹² F/m.`, sig, 'μC/m²',
        [`At the surface E = V/R = ${f(V * 1000)} ÷ ${f(Rs / 100)} = ${s3(E)} V/m`, `Just outside a conductor E = σ/ε₀, so σ = ε₀E = 8.85 × 10⁻¹² × ${s3(E)}`, `= ${ans(sig, 'μC/m²')}`], 'Just outside a conductor the field is σ/ε₀, not σ/(2ε₀).');
    } },
    // image force from an earthed plane
    { d: 2, make(R) {
      const q = R.step(0.5, 20, 0.5), d = R.step(0.5, 10, 0.5), F = ke * Math.pow(q * 1e-9, 2) / Math.pow(2 * d / 100, 2);
      return N(`A small sphere carrying ${f(q)} nC is held ${f(d)} cm from a large earthed metal plate. What is the size of the force on it? Take 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².`, F, 'N',
        [`The image charge −${f(q)} nC sits ${f(d)} cm behind the plate, so the separation is ${f(2 * d)} cm`, `F = q²/(4πε₀(2d)²) = 8.99 × 10⁹ × (${f(q)} × 10⁻⁹)² ÷ ${f(2 * d / 100)}²`, `= ${ans(F, 'N')}`], 'The image is as far behind the plate as the charge is in front.');
    } },
    // capacitance with a dielectric
    { d: 2, make(R) {
      const A = R.step(10, 500, 10), d = R.step(0.1, 3, 0.1), er = R.pick([2.1, 2.5, 3.0, 3.7, 4.5, 5.6, 7.0]), C = er * e0 * A / 1e4 / (d / 1000) * 1e12;
      return N(`A capacitor has plates of area ${f(A)} cm² separated by ${f(d)} mm of a dielectric with relative permittivity ${f(er)}. What is its capacitance, in pF? Take ε₀ = 8.85 × 10⁻¹² F/m.`, C, 'pF',
        [`C = ε_rε₀A/d = ${f(er)} × 8.85 × 10⁻¹² × ${f(A / 1e4)} ÷ ${f(d / 1000)}`, `= ${ans(C, 'pF')}`], 'Convert the area to m² and the gap to m.');
    } },
    // force between capacitor plates held at a voltage
    { d: 3, make(R) {
      const A = R.step(0.01, 0.2, 0.01), d = R.step(0.5, 5, 0.5), V = R.step(100, 5000, 100), F = e0 * A * V * V / (2 * Math.pow(d / 1000, 2));
      return N(`The plates of an air-filled capacitor have area ${f(A)} m² and are ${f(d)} mm apart, with ${f(V)} V across them. What is the force of attraction between the plates? Take ε₀ = 8.85 × 10⁻¹² F/m.`, F, 'N',
        [`Each plate feels half the field: F = ½QE = ½ε₀E²A with E = V/d = ${s3(V / (d / 1000))} V/m`, `F = ε₀AV²/(2d²) = 8.85 × 10⁻¹² × ${f(A)} × ${f(V)}² ÷ (2 × ${f(d / 1000)}²)`, `= ${ans(F, 'N')}`], 'Force per unit area equals the energy density ½ε₀E².');
    } },
    // energy stored in the field of a charged sphere
    { d: 3, make(R) {
      const Q = R.step(1, 100, 1), Rs = R.step(1, 30, 1), U = Math.pow(Q * 1e-9, 2) * ke / (2 * Rs / 100);
      return N(`A conducting sphere of radius ${f(Rs)} cm carries ${f(Q)} nC. How much energy is stored in its electric field? Take 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻².`, U, 'J',
        ['U = ½QV with V = Q/(4πε₀R), so U = Q²/(8πε₀R)', `= 8.99 × 10⁹ × (${f(Q)} × 10⁻⁹)² ÷ (2 × ${f(Rs / 100)})`, `= ${ans(U, 'J')}`], 'The same result comes from integrating ½ε₀E² outside the sphere.');
    } },
    // coaxial capacitance per metre
    { d: 3, make(R) {
      const a = R.step(0.2, 2, 0.1), ratio = R.step(1.5, 8, 0.5), b = a * ratio, C = 2 * PI * e0 / Math.log(ratio) * 1e12;
      return N(`A coaxial cable has an inner conductor of radius ${f(a)} mm and an outer conductor of radius ${f(b)} mm, with vacuum between them. What is its capacitance per metre, in pF/m? Take ε₀ = 8.85 × 10⁻¹² F/m.`, C, 'pF/m',
        ['E = λ/(2πε₀r), so V = (λ/2πε₀) ln(b/a)', `C per metre = 2πε₀/ln(b/a) = 2π × 8.85 × 10⁻¹² ÷ ln(${f(ratio)})`, `= ${ans(C, 'pF/m')}`], 'Only the ratio of the radii matters.');
    } },
    // electron orbiting a line charge
    { d: 3, make(R) {
      const lam = R.step(0.1, 5, 0.1), r = R.step(0.5, 10, 0.5), v = Math.sqrt(e * lam * 1e-9 / (2 * PI * e0 * me));
      return N(`A long wire carries a positive charge of ${f(lam)} nC per metre. An electron moves in a circle of radius ${f(r)} cm around it, in a plane at right angles to the wire. What is the electron’s speed? Take e = 1.60 × 10⁻¹⁹ C, m_e = 9.11 × 10⁻³¹ kg and ε₀ = 8.85 × 10⁻¹² F/m.`, v, 'm/s',
        ['eλ/(2πε₀r) = m_e v²/r, and r cancels', `v = √(eλ/(2πε₀m_e)) = √(1.60 × 10⁻¹⁹ × ${f(lam)} × 10⁻⁹ ÷ (2π × 8.85 × 10⁻¹² × 9.11 × 10⁻³¹))`, `= ${ans(v, 'm/s')}`], 'The 1/r force of a line charge makes the orbital speed the same at every radius.');
    } },
    facts(1, [
      { q: 'What is the electric field inside the metal of a conductor in electrostatic equilibrium?', a: 'Zero', x: ['σ/ε₀', 'σ/(2ε₀)', 'The same as just outside'], w: 'Any field would move the free charges until it was cancelled.' },
      { q: 'Where does the net charge on a conductor in equilibrium reside?', a: 'On its surface', x: ['Spread evenly through its volume', 'At its centre', 'Only at its sharpest point'], w: 'A Gaussian surface just inside the metal has zero field on it, so it encloses no charge.' },
      { q: 'How does the field of a large uniformly charged flat sheet vary with distance from it?', a: 'It does not change', x: ['It falls as 1/r', 'It falls as 1/r²', 'It rises as r'], w: 'E = σ/(2ε₀) at every distance, as long as the sheet looks infinite.' },
      { q: 'What is the electric field inside a uniformly charged thin spherical shell?', a: 'Zero everywhere inside', x: ['Largest at the centre', 'The same as just outside', 'Proportional to the distance from the centre'], w: 'A Gaussian sphere inside encloses no charge, and symmetry makes the field radial and uniform on it.' },
      { q: 'A charge q is near a large earthed metal plate. What is the total charge induced on the plate?', a: '−q', x: ['Zero', '+q', '−q/2'], w: 'Every field line from q ends on the plate.' },
      { q: 'At constant charge, what happens to the force between the plates of a parallel-plate capacitor as they are moved apart?', a: 'It stays the same', x: ['It falls as 1/d²', 'It rises in proportion to d', 'It falls as 1/d'], w: 'F = Q²/(2ε₀A) does not involve the separation.' },
      { q: 'What is the energy stored per unit volume in an electric field E in a vacuum?', a: '½ε₀E²', x: ['ε₀E²', '½ε₀E', 'E²/(2ε₀)'], w: 'From ½CV² divided by the volume Ad of a parallel-plate capacitor.' },
      { q: 'Why is the potential of a hollow charged conductor the same everywhere inside the hollow?', a: 'The field inside the hollow is zero', x: ['The charge inside is uniform', 'The potential is always zero inside a conductor', 'The field inside is uniform but not zero'], w: 'Zero field means zero gradient of potential.' },
      { q: 'A dielectric is slid into a capacitor that stays connected to a battery. What happens to the stored energy?', a: 'It increases', x: ['It decreases', 'It stays the same', 'It becomes zero'], w: 'V is fixed and C rises, so ½CV² rises.' }
    ])
  ]);

G('oly-circuits', [
    // maximum power from a source
    { d: 1, make(R) {
      const E = R.step(1.5, 24, 0.5), r = R.step(0.2, 10, 0.1), P = E * E / (4 * r);
      return N(`A battery has an EMF of ${f(E)} V and an internal resistance of ${f(r)} Ω. What is the greatest power it can deliver to an external resistor?`, P, 'W',
        [`Maximum power when the load equals the internal resistance, ${f(r)} Ω`, `P = E²/(4r) = ${f(E)}² ÷ (4 × ${f(r)})`, `= ${ans(P, 'W')}`], 'Maximum power transfer: load resistance = internal resistance.');
    } },
    // the resistor cube
    { d: 1, make(R) {
      const Rr = R.step(1, 60, 1), [where, k, why] = R.pick([['between opposite corners of the cube (across a body diagonal)', 5 / 6, '5R/6'], ['between opposite corners of one face (across a face diagonal)', 3 / 4, '3R/4'], ['between the two ends of one edge', 7 / 12, '7R/12']]), Req = k * Rr;
      return N(`Twelve ${f(Rr)} Ω resistors form the edges of a cube. What is the resistance ${where}?`, Req, 'Ω',
        ['Symmetry makes some corners equipotential, so the current splits equally between identical paths', `R_eq = ${why} = ${why.replace('R', ' × ' + f(Rr))}`, `= ${ans(Req, 'Ω')}`], 'Body diagonal 5R/6, face diagonal 3R/4, edge 7R/12.');
    } },
    // infinite ladder
    { d: 2, make(R) {
      const r = R.step(0.5, 20, 0.5), Rs = R.step(1, 50, 1), Req = (r + Math.sqrt(r * r + 4 * r * Rs)) / 2;
      return N(`An infinite ladder network has ${aN(r)} Ω resistor in series and ${aN(Rs)} Ω resistor across in every section. What is its input resistance?`, Req, 'Ω',
        [`The ladder contains itself: R_eq = ${f(r)} + ${f(Rs)}R_eq/(${f(Rs)} + R_eq)`, `R_eq² − ${r === 1 ? '' : f(r)}R_eq − ${f(r * Rs)} = 0`, `R_eq = (${f(r)} + √(${f(r * r)} + ${f(4 * r * Rs)}))/2 = ${ans(Req, 'Ω')}`], 'Take the positive root.');
    } },
    // voltmeter loading
    { d: 2, make(R) {
      const V = R.step(3, 30, 0.5), R1 = R.pick([10, 22, 47, 100, 220, 470]), Rv = R.pick([100, 200, 500, 1000, 2000]), Rp = R1 * Rv / (R1 + Rv), Vr = V * Rp / (R1 + Rp);
      return N(`Two ${f(R1)} kΩ resistors are in series across ${aN(V)} V supply. A voltmeter of resistance ${f(Rv)} kΩ is connected across one of them. What does it read?`, Vr, 'V',
        [`Meter in parallel with ${f(R1)} kΩ: ${f(R1)} × ${f(Rv)} ÷ ${f(R1 + Rv)} = ${s3(Rp)} kΩ`, `V = ${f(V)} × ${s3(Rp)} ÷ (${f(R1)} + ${s3(Rp)})`, `= ${ans(Vr, 'V')}`], 'A real voltmeter lowers the voltage it measures.');
    } },
    // RC: time to reach a voltage
    { d: 2, make(R) {
      const C = R.pick([10, 22, 47, 100, 220, 470, 1000]), Rk = R.pick([1, 2.2, 4.7, 10, 22, 47, 100]), E = R.step(3, 24, 1), V = R.step(0.5, E - 0.5, 0.5), tau = C * 1e-6 * Rk * 1e3, t = tau * Math.log(E / (E - V));
      return N(`An uncharged ${f(C)} μF capacitor is connected through ${aN(Rk)} kΩ resistor to ${aN(E)} V battery. How long does it take for the capacitor voltage to reach ${f(V)} V?`, t, 's',
        [`RC = ${f(Rk * 1000)} × ${f(C)} × 10⁻⁶ = ${s3(tau)} s`, `${f(V)} = ${f(E)}(1 − e^(−t/RC)), so t = RC ln(${f(E)}/${f(E - V)})`, `= ${ans(t, 's')}`], 'Charging: V = E(1 − e^(−t/RC)).');
    } },
    // Thevenin of a potential divider and maximum power
    { d: 2, make(R) {
      const V = R.step(3, 30, 1), R1 = R.step(1, 20, 1), R2 = R.step(1, 20, 1), Vth = V * R2 / (R1 + R2), Rth = R1 * R2 / (R1 + R2), P = Vth * Vth / (4 * Rth);
      return N(`${AN(V)} V supply of negligible internal resistance is connected across ${aN(R1)} Ω resistor in series with ${aN(R2)} Ω resistor. A load is connected across the ${f(R2)} Ω resistor. What is the greatest power the load can receive?`, P, 'W',
        [`V_th = ${f(V)} × ${f(R2)} ÷ ${f(R1 + R2)} = ${s3(Vth)} V`, `R_th = ${f(R1)} × ${f(R2)} ÷ ${f(R1 + R2)} = ${s3(Rth)} Ω`, `P_max = V_th²/(4R_th) = ${ans(P, 'W')}`], 'Replace the network by its Thevenin equivalent, then match the load.');
    } },
    // energy lost when capacitors share charge
    { d: 3, make(R) {
      const C1 = R.pick([10, 22, 47, 68, 100, 220]), C2 = R.pick([10, 22, 33, 47, 100, 150]), V0 = R.step(5, 50, 1), lost = 0.5 * C1 * C2 / (C1 + C2) * 1e-6 * V0 * V0 * 1000;
      return N(`${AN(C1)} μF capacitor charged to ${f(V0)} V is connected to an uncharged ${f(C2)} μF capacitor. How much energy is lost, in mJ?`, lost, 'mJ',
        [`Charge is conserved: V = ${f(C1)} × ${f(V0)} ÷ ${f(C1 + C2)} = ${s3(C1 * V0 / (C1 + C2))} V`, `Lost = ½ × C₁C₂/(C₁ + C₂) × V₀² = ½ × ${s3(C1 * C2 / (C1 + C2))} × 10⁻⁶ × ${f(V0)}²`, `= ${ans(lost, 'mJ')}`], 'Conserve charge, not energy.');
    } },
    // two batteries in parallel driving a load
    { d: 3, make(R) {
      const E1 = R.step(6, 15, 0.5), E2 = R.step(3, E1 - 0.5, 0.5), r1 = R.step(0.5, 3, 0.5), r2 = R.step(0.5, 3, 0.5), RL = R.step(2, 20, 1),
        V = (E1 / r1 + E2 / r2) / (1 / r1 + 1 / r2 + 1 / RL), I = V / RL;
      return N(`${AN(E1)} V battery of internal resistance ${f(r1)} Ω and ${aN(E2)} V battery of internal resistance ${f(r2)} Ω are connected in parallel, positive to positive, across ${aN(RL)} Ω resistor. What is the current in the resistor?`, I, 'A',
        ['Call the voltage across the resistor V and use the junction law', `(${f(E1)} − V)/${f(r1)} + (${f(E2)} − V)/${f(r2)} = V/${f(RL)}, so V = ${s3(V)} V`, `I = V/${f(RL)} = ${ans(I, 'A')}`], 'One node voltage, one equation.');
    } },
    // heat produced while charging a capacitor
    { d: 1, make(R) {
      const C = R.pick([10, 22, 47, 100, 220, 470, 1000, 2200]), E = R.step(3, 50, 1), Rr = R.pick([10, 100, 470, 1000, 4700]), H = 0.5 * C * 1e-6 * E * E * 1000;
      return N(`An uncharged ${f(C)} μF capacitor is charged fully through ${aN(Rr)} Ω resistor from ${aN(E)} V battery. How much heat is produced in the resistor, in mJ?`, H, 'mJ',
        ['The battery supplies CE²; the capacitor stores ½CE²; the rest is heat', `Heat = ½CE² = ½ × ${f(C)} × 10⁻⁶ × ${f(E)}²`, `= ${ans(H, 'mJ')}`], 'The heat does not depend on the resistance.');
    } },
    // voltage after n sections of an infinite ladder
    { d: 3, make(R) {
      const [r, Rs] = R.pick([[1, 2], [1, 6], [1, 12], [2, 4], [2, 12], [3, 6], [1, 20], [2, 24], [3, 18], [4, 8]]), Req = (r + Math.sqrt(r * r + 4 * r * Rs)) / 2, k = (Req - r) / Req, n = R.int(2, 5), V0 = R.step(5, 50, 1), Vn = V0 * Math.pow(k, n);
      return N(`An infinite ladder has ${aN(r)} Ω resistor in series and ${aN(Rs)} Ω resistor across in every section. ${AN(V0)} V supply is connected to its input. What is the voltage across the input of the ladder after the first ${n} sections?`, Vn, 'V',
        [`R_eq = (${f(r)} + √(${f(r * r)} + ${f(4 * r * Rs)}))/2 = ${s3(Req)} Ω`, `Each section passes on (R_eq − r)/R_eq = ${s3(k)} of the voltage`, `V = ${f(V0)} × ${s3(k)}^${n} = ${ans(Vn, 'V')}`], 'Each section is a potential divider of r and R_eq − r, so the voltage falls by the same factor every section.');
    } },
    facts(2, [
      { q: 'At maximum power transfer, what is the efficiency of the source?', a: '50 %', x: ['100 %', '25 %', '75 %'], w: 'The load and the internal resistance carry the same current and have equal resistance, so they share the power equally.' },
      { q: 'What is the resistance between neighbouring nodes of an infinite square grid of resistors R?', a: 'R/2', x: ['R', 'R/4', '2R'], w: 'By superposition of feeding current in at one node and out at the other, the link carries I/2.' },
      { q: 'Six equal resistors R form the edges of a tetrahedron. What is the resistance between two corners?', a: 'R/2', x: ['R', '2R/3', 'R/3'], w: 'The edge between the other two corners carries no current by symmetry, leaving R in parallel with two paths of 2R.' },
      { q: 'A capacitor charges through a resistor from a battery. What fraction of the energy supplied by the battery ends up stored?', a: 'One half', x: ['All of it', 'One quarter', 'It depends on the resistance'], w: 'The battery supplies CE² and the capacitor stores ½CE².' },
      { q: 'How is the Thevenin resistance of a network of ideal batteries and resistors found?', a: 'Replace each battery by a wire and find the resistance between the terminals', x: ['Short the terminals and measure the current', 'Add all the resistances in the network', 'Remove every resistor and measure the voltage'], w: 'Ideal batteries have no internal resistance.' },
      { q: 'After one time constant, what fraction of its final voltage has a charging capacitor reached?', a: 'About 63 %', x: ['About 37 %', '50 %', 'About 95 %'], w: '1 − e⁻¹ = 0.632.' },
      { q: 'A real voltmeter is connected across a large resistor. Compared with the true voltage, its reading is', a: 'lower', x: ['higher', 'exactly the same', 'zero'], w: 'The meter in parallel lowers the resistance of that part of the circuit, so it takes a smaller share of the voltage.' },
      { q: 'Two points in a network are at the same potential. What happens if they are joined by a resistor?', a: 'No current flows in it and nothing else changes', x: ['The total resistance doubles', 'A current flows that depends on the value of the resistor', 'The total resistance falls to zero'], w: 'With no potential difference there is no current.' },
      { q: 'Kirchhoff’s loop law is a statement of the conservation of', a: 'energy', x: ['charge', 'momentum', 'current'], w: 'A charge going round a loop returns to the same potential, so the energy gained equals the energy given out.' }
    ])
  ]);

G('oly-magnetism', [
    // radius of a charged particle's circle
    { d: 1, make(R) {
      const [name, m, q] = R.pick([['A proton', mp, e], ['An electron', me, e], ['An alpha particle', 4 * amu, 2 * e]]),
        big = m > 1e-28, v = big ? R.step(0.5, 9, 0.5) * 1e6 : R.step(1, 9, 0.5) * 1e6, B = big ? R.step(0.1, 2, 0.1) : R.step(1, 50, 1) / 1000, r = m * v / (q * B);
      return N(`${name} (mass ${s3(m)} kg, charge ${s3(q)} C) moves at ${f(v)} m/s at right angles to a uniform magnetic field of ${f(B)} T. What is the radius of its path?`, r, 'm',
        ['qvB = mv²/r, so r = mv/qB', `= ${s3(m)} × ${f(v)} ÷ (${s3(q)} × ${f(B)})`, `= ${ans(r, 'm')}`], 'The magnetic force provides the centripetal force.');
    } },
    // cyclotron frequency
    { d: 1, make(R) {
      const [name, m, q] = R.pick([['a proton', mp, e], ['a deuteron', 2 * amu, e], ['an alpha particle', 4 * amu, 2 * e]]), B = R.step(0.2, 3, 0.1), fr = q * B / (2 * PI * m);
      return N(`What is the frequency of rotation of ${name} (mass ${s3(m)} kg, charge ${s3(q)} C) in a uniform magnetic field of ${f(B)} T?`, fr, 'Hz',
        ['The period 2πm/qB does not depend on the speed', `f = qB/2πm = ${s3(q)} × ${f(B)} ÷ (2π × ${s3(m)})`, `= ${ans(fr, 'Hz')}`], 'Cyclotron frequency: independent of speed and radius.');
    } },
    // field of a long straight wire
    { d: 1, make(R) {
      const I = R.step(0.5, 50, 0.5), r = R.step(0.5, 20, 0.5), B = mu0 * I / (2 * PI * r / 100) * 1e6;
      return N(`A long straight wire carries a current of ${f(I)} A. What is the magnetic field ${f(r)} cm from it, in μT? Take μ₀ = 4π × 10⁻⁷ T m A⁻¹.`, B, 'μT',
        ['Ampère’s law round a circle of radius r: B × 2πr = μ₀I', `B = μ₀I/2πr = 4π × 10⁻⁷ × ${f(I)} ÷ (2π × ${f(r / 100)})`, `= ${ans(B, 'μT')}`], 'The field of a long wire falls as 1/r.');
    } },
    // field in a solenoid
    { d: 2, make(R) {
      const N0 = R.step(100, 5000, 100), L = R.step(0.1, 1, 0.05), I = R.step(0.5, 10, 0.5), B = mu0 * N0 / L * I * 1000;
      return N(`A long solenoid is ${f(L)} m long, has ${f(N0)} turns and carries ${f(I)} A. What is the field inside it, in mT? Take μ₀ = 4π × 10⁻⁷ T m A⁻¹.`, B, 'mT',
        [`n = ${f(N0)} ÷ ${f(L)} = ${f(N0 / L)} turns per metre`, `B = μ₀nI = 4π × 10⁻⁷ × ${f(N0 / L)} × ${f(I)}`, `= ${ans(B, 'mT')}`], 'Ampère’s law with a rectangle half inside the solenoid.');
    } },
    // force between parallel wires
    { d: 2, make(R) {
      const I1 = R.step(1, 50, 1), I2 = R.step(1, 50, 1), d = R.step(0.5, 20, 0.5), l = R.step(0.5, 5, 0.5), F = mu0 * I1 * I2 * l / (2 * PI * d / 100);
      return N(`Two long parallel wires ${f(d)} cm apart carry ${f(I1)} A and ${f(I2)} A. What is the size of the force on ${aN(l)} m length of either wire? Take μ₀ = 4π × 10⁻⁷ T m A⁻¹.`, F, 'N',
        [`Field of one wire at the other: μ₀I₁/2πd = ${s3(mu0 * I1 / (2 * PI * d / 100))} T`, `F = BI₂l = μ₀I₁I₂l/2πd = 4π × 10⁻⁷ × ${f(I1)} × ${f(I2)} × ${f(l)} ÷ (2π × ${f(d / 100)})`, `= ${ans(F, 'N')}`], 'Newton’s third law: both wires feel the same force.');
    } },
    // motional EMF
    { d: 2, make(R) {
      const B = R.step(0.05, 1.5, 0.05), l = R.step(0.1, 2, 0.1), v = R.step(0.5, 20, 0.5), Rr = R.step(0.5, 20, 0.5), I = B * l * v / Rr;
      return N(`A metal rod ${f(l)} m long slides at ${f(v)} m/s along two parallel rails joined by ${aN(Rr)} Ω resistor. A uniform field of ${f(B)} T acts at right angles to the plane of the rails. What current flows in the resistor?`, I, 'A',
        [`ℰ = Blv = ${f(B)} × ${f(l)} × ${f(v)} = ${s3(B * l * v)} V`, `I = ℰ/R = ${s3(B * l * v)} ÷ ${f(Rr)}`, `= ${ans(I, 'A')}`], 'The rod sweeps out area lv each second.');
    } },
    // terminal speed of a rod on rails
    { d: 3, make(R) {
      const m = R.step(0.01, 0.2, 0.01), l = R.step(0.1, 1, 0.05), B = R.step(0.2, 1.5, 0.1), Rr = R.step(0.2, 5, 0.1), th = R.pick([90, 90, 15, 20, 25, 30, 40, 45]),
        v = m * g * Rr * sin(th) / (B * B * l * l);
      const where = th === 90 ? 'down two vertical rails' : `down two rails inclined at ${th}° to the horizontal`;
      return N(`A rod of mass ${f(m)} kg and length ${f(l)} m slides without friction ${where}. The rails are joined by ${aN(Rr)} Ω resistor, and a field of ${f(B)} T acts at right angles to the plane of the rails. What is the terminal speed of the rod? Take g = 9.81 m/s².`, v, 'm/s',
        ['At terminal speed the braking force B²l²v/R balances the driving force mg sin θ', `v = mgR sin θ/(B²l²) = ${f(m)} × 9.81 × ${f(Rr)} × ${s3(sin(th))} ÷ (${f(B)}² × ${f(l)}²)`, `= ${ans(v, 'm/s')}`], 'The braking force is proportional to the speed.');
    } },
    // LR circuit: current after a time
    { d: 3, make(R) {
      const L = R.step(0.1, 5, 0.1), Rr = R.step(1, 50, 1), E = R.step(1.5, 24, 0.5), tau = L / Rr, t = +(tau * R.step(0.2, 3, 0.1)).toPrecision(2), I = E / Rr * (1 - Math.exp(-t / tau));
      return N(`A coil of inductance ${f(L)} H and resistance ${f(Rr)} Ω is connected to ${aN(E)} V battery at t = 0. What is the current at t = ${f(t)} s?`, I, 'A',
        [`τ = L/R = ${s3(tau)} s, final current E/R = ${s3(E / Rr)} A`, `I = (E/R)(1 − e^(−t/τ)) = ${s3(E / Rr)} × (1 − e^(−${f(t)}/${s3(tau)}))`, `= ${ans(I, 'A')}`], 'The back EMF stops the current jumping: it grows exponentially.');
    } },
    // energy in an inductor or a solenoid's field
    { d: 2, make(R) {
      const L = R.step(0.05, 5, 0.05), I = R.step(0.5, 10, 0.5), U = 0.5 * L * I * I;
      return N(`How much energy is stored in an inductor of ${f(L)} H carrying a steady current of ${f(I)} A?`, U, 'J',
        ['U = ½LI²', `= ½ × ${f(L)} × ${f(I)}²`, `= ${ans(U, 'J')}`], 'The energy is stored in the magnetic field.');
    } },
    // rotating rod EMF
    { d: 3, make(R) {
      const l = R.step(0.1, 1.5, 0.05), rps = R.step(1, 60, 1), B = R.step(0.05, 1.5, 0.05), w = 2 * PI * rps, E = 0.5 * B * w * l * l;
      return N(`A metal rod ${f(l)} m long spins at ${f(rps)} revolutions per second about an axis through one end, at right angles to a uniform field of ${f(B)} T. What is the EMF between its ends?`, E, 'V',
        [`ω = 2π × ${f(rps)} = ${s3(w)} rad/s`, 'The rod sweeps area at a rate ½l²ω, so ℰ = ½Bωl²', `ℰ = ½ × ${f(B)} × ${s3(w)} × ${f(l)}² = ${ans(E, 'V')}`], 'The average speed along the rod is half the speed of its tip.');
    } },
    // velocity selector
    { d: 2, make(R) {
      const V = R.step(100, 5000, 100), d = R.step(0.5, 5, 0.5), B = R.step(0.01, 0.5, 0.01), E = V / (d / 100), v = E / B;
      return N(`In a velocity selector, two parallel plates ${f(d)} cm apart have ${f(V)} V across them, and a magnetic field of ${f(B)} T acts at right angles to both the electric field and the beam. What speed do particles need to pass straight through?`, v, 'm/s',
        [`E = V/d = ${f(V)} ÷ ${f(d / 100)} = ${s3(E)} V/m`, 'qE = qvB, so v = E/B', `v = ${s3(E)} ÷ ${f(B)} = ${ans(v, 'm/s')}`], 'The charge and mass cancel.');
    } },
    // pitch of a helix
    { d: 3, make(R) {
      const v = R.step(1, 9, 0.5) * 1e6, th = R.pick([10, 15, 20, 30, 40, 45, 50, 60, 70, 75]), B = R.step(0.05, 1, 0.05), T = 2 * PI * mp / (e * B), p = v * cos(th) * T;
      return N(`A proton (mass 1.67 × 10⁻²⁷ kg, charge 1.60 × 10⁻¹⁹ C) moves at ${f(v)} m/s at ${th}° to a uniform field of ${f(B)} T. What is the pitch of its helical path, the distance it moves along the field in one turn?`, p, 'm',
        [`Period T = 2πm/eB = ${s3(T)} s`, `Speed along the field: v cos ${th}° = ${s3(v * cos(th))} m/s`, `pitch = ${s3(v * cos(th))} × ${s3(T)} = ${ans(p, 'm')}`], 'Only the part of the velocity across B goes round; the part along B carries on.');
    } },
    facts(1, [
      { q: 'How much work does a magnetic field do on a moving charged particle?', a: 'None', x: ['qvB times the distance moved', 'Half its kinetic energy', 'It depends on the angle'], w: 'The magnetic force is always at right angles to the velocity.' },
      { q: 'What does the period of a charged particle circling in a uniform magnetic field depend on?', a: 'The field and its charge to mass ratio', x: ['Its speed', 'The radius of its path', 'Its kinetic energy'], w: 'T = 2πm/qB.' },
      { q: 'Two parallel wires carry currents in the same direction. What do they do?', a: 'Attract each other', x: ['Repel each other', 'Feel no force', 'Twist to become perpendicular'], w: 'Same direction attracts, opposite directions repel.' },
      { q: 'Lenz’s law is a consequence of the conservation of', a: 'energy', x: ['charge', 'momentum', 'mass'], w: 'If the induced current helped the change, energy would appear from nothing.' },
      { q: 'What is the magnetic field inside a long ideal solenoid?', a: 'Uniform and along the axis', x: ['Zero', 'Largest near the windings', 'In circles around the axis'], w: 'Ampère’s law gives B = μ₀nI throughout the inside.' },
      { q: 'A rod falls at terminal speed on vertical rails in a magnetic field, with a resistor joining the rails. If the field is doubled, the terminal speed becomes', a: 'one quarter as large', x: ['twice as large', 'half as large', 'four times as large'], w: 'v = mgR/B²l².' },
      { q: 'Just after a switch closes in a circuit with an inductor and a resistor, the inductor behaves like', a: 'a break in the circuit', x: ['a plain wire', 'a charged capacitor', 'a battery helping the current'], w: 'The current cannot change instantly, so it starts at zero.' },
      { q: 'What is the energy stored per unit volume in a magnetic field B?', a: 'B²/2μ₀', x: ['μ₀B²/2', 'B/2μ₀', '½μ₀B'], w: 'From ½LI² for a solenoid divided by its volume.' },
      { q: 'A velocity selector passes particles at speed', a: 'E/B, whatever their charge and mass', x: ['B/E', 'qE/m', 'E/B only for protons'], w: 'qE = qvB and q cancels.' }
    ])
  ]);

G('oly-waves', [
    // speed on a string from tension and mass per unit length
    { d: 1, make(R) {
      const T = R.int(20, 400), mu = R.step(0.5, 12, 0.5), v = Math.sqrt(T / (mu / 1000));
      return N(`A stretched string has a mass per unit length of ${f(mu)} g/m and a tension of ${f(T)} N. What is the speed of transverse waves on it?`, v, 'm/s',
        [`μ = ${f(mu / 1000)} kg/m`, `v = √(T/μ) = √(${f(T)} ÷ ${f(mu / 1000)})`, `= ${ans(v, 'm/s')}`], 'Put μ in kg per metre before taking the square root of T/μ.');
    } },
    // fundamental of a string from its mass and length
    { d: 1, make(R) {
      const L = R.step(0.3, 1.5, 0.05), m = R.step(0.5, 8, 0.5), T = R.int(30, 300), mu = m / 1000 / L, v = Math.sqrt(T / mu), fr = v / (2 * L);
      return N(`A wire ${f(L)} m long with a mass of ${f(m)} g is clamped at both ends under a tension of ${f(T)} N. What is its fundamental frequency?`, fr, 'Hz',
        [`μ = ${f(m / 1000)} ÷ ${f(L)} = ${s3(mu)} kg/m`, `v = √(T/μ) = ${s3(v)} m/s`, `The fundamental is half a wavelength: f = v/2L = ${s3(v)} ÷ ${f(2 * L)} = ${ans(fr, 'Hz')}`], 'The fundamental of a string fixed at both ends has λ = 2L.');
    } },
    // resonances of a pipe closed at one end, with end correction
    { d: 1, make(R) {
      const L = R.step(0.2, 1.2, 0.01), n = R.pick([1, 2, 3]), k = 2 * n - 1, vs = R.pick([330, 340, 343, 345]), fr = k * vs / (4 * L);
      const which = ['fundamental', 'second resonance (the third harmonic)', 'third resonance (the fifth harmonic)'][n - 1];
      return N(`A pipe ${f(L)} m long is closed at one end and open at the other. The speed of sound is ${f(vs)} m/s. Ignoring the end correction, what is the frequency of its ${which}?`, fr, 'Hz',
        ['A closed pipe holds an odd number of quarter wavelengths: f = (2n − 1)v/4L', `f = ${k} × ${f(vs)} ÷ (4 × ${f(L)})`, `= ${ans(fr, 'Hz')}`], 'Only odd harmonics fit in a pipe closed at one end.');
    } },
    // beats and retuning by tension
    { d: 2, make(R) {
      const f0 = R.pick([256, 262, 294, 330, 392, 440, 494]), b = R.int(2, 6), up = R.r() < 0.5, fs = up ? f0 + b : f0 - b, T = R.int(40, 200), Tn = T * Math.pow(f0 / fs, 2);
      return N(`A string under a tension of ${f(T)} N gives ${f(b)} beats per second with a ${f(f0)} Hz fork. When the string is ${up ? 'tightened' : 'loosened'} slightly, the beats become faster. What tension would put the string exactly in tune with the fork?`, Tn, 'N',
        [`${up ? 'Tightening raises' : 'Loosening lowers'} the string's frequency, and the beats got faster, so the string was ${up ? 'above' : 'below'} the fork, at ${f(fs)} Hz`, 'f is proportional to √T, so T is proportional to f²', `T = ${f(T)} × (${f(f0)} ÷ ${f(fs)})² = ${ans(Tn, 'N')}`], 'Use the change in the beats to decide which side of the fork the string is on.');
    } },
    // Doppler: moving source and moving observer
    { d: 2, make(R) {
      const fr = R.int(300, 1200), us = R.int(10, 40), uo = R.int(5, 30), vs = 340, app = R.r() < 0.5,
        fo = app ? fr * (vs + uo) / (vs - us) : fr * (vs - uo) / (vs + us);
      return N(`A siren of frequency ${f(fr)} Hz is on a vehicle moving at ${f(us)} m/s. A cyclist moves at ${f(uo)} m/s along the same straight line, and the two are ${app ? 'approaching' : 'moving apart'}. The air is still and the speed of sound is 340 m/s. What frequency does the cyclist hear?`, fo, 'Hz',
        [app ? 'Approaching: f′ = f(v + u_o)/(v − u_s)' : 'Separating: f′ = f(v − u_o)/(v + u_s)', `f′ = ${f(fr)} × ${app ? f(vs + uo) + ' ÷ ' + f(vs - us) : f(vs - uo) + ' ÷ ' + f(vs + us)}`, `= ${ans(fo, 'Hz')}`], 'The source changes the wavelength in the air; the observer changes the rate of meeting crests.');
    } },
    // decibels and distance
    { d: 2, make(R) {
      const L1 = R.int(60, 110), r1 = R.int(2, 40), r2 = r1 * R.pick([3, 5, 8, 10, 20, 25]), L2 = L1 - 20 * Math.log10(r2 / r1);
      return N(`A small source gives a sound level of ${f(L1)} dB at ${f(r1)} m. Treating it as a point source radiating evenly, with no absorption, what is the level at ${f(r2)} m?`, L2, 'dB',
        ['Intensity goes as 1/r², so the level drops by 10 log₁₀(r₂²/r₁²) = 20 log₁₀(r₂/r₁)', `Drop = 20 log₁₀(${f(r2 / r1)}) = ${s3(L1 - L2)} dB`, `L = ${f(L1)} − ${s3(L1 - L2)} = ${ans(L2, 'dB')}`], 'Doubling the distance takes off 6 dB.');
    } },
    // identical sources added
    { d: 2, make(R) {
      const L1 = R.int(50, 95), n = R.int(2, 12), L = L1 + 10 * Math.log10(n);
      return N(`One machine gives a sound level of ${f(L1)} dB at a point. What is the level there when ${f(n)} identical machines run together, not in step with each other?`, L, 'dB',
        ['Sources that are not in step add their intensities', `L = ${f(L1)} + 10 log₁₀(${f(n)})`, `= ${ans(L, 'dB')}`], 'Add intensities, never decibels.');
    } },
    // double Doppler from a moving reflector: beat frequency
    { d: 3, make(R) {
      const fr = R.pick([20, 25, 32, 40, 50]) * 1000, u = R.step(0.5, 15, 0.5), vs = R.pick([340, 343]), fe = fr * (vs + u) / (vs - u), b = fe - fr;
      return N(`A stationary sensor sends out ultrasound of ${f(fr / 1000)} kHz, and a toy car drives straight towards it at ${f(u)} m/s. The echo is mixed with the outgoing signal. The speed of sound is ${f(vs)} m/s. What beat frequency is produced?`, b, 'Hz',
        ['The car receives the sound as a moving observer and re-emits it as a moving source', `f_echo = f(v + u)/(v − u) = ${f(fr)} × ${f(vs + u)} ÷ ${f(vs - u)} = ${s3(fe, 6)} Hz`, `Beat frequency = f_echo − f = ${ans(b, 'Hz')}`], 'A moving reflector shifts the frequency twice: about 2u/v of the original.');
    } },
    // deep-water swell: arrival delay between two periods
    { d: 3, make(R) {
      const T1 = R.pick([14, 15, 16, 18, 20]), T2 = T1 - R.pick([2, 3, 4, 5]), D = R.int(5, 40) * 100, dt = 4 * PI * D * 1000 / g * (1 / T2 - 1 / T1) / 3600;
      return N(`A storm ${f(D)} km away raises swell on deep ocean. How many hours after the ${f(T1)} s swell does the ${f(T2)} s swell arrive? Treat the storm as a single event.`, dt, 'h',
        ['Energy travels at the group velocity, v_g = gT/4π for deep water', `v_g = ${s3(g * T1 / (4 * PI))} m/s for ${f(T1)} s and ${s3(g * T2 / (4 * PI))} m/s for ${f(T2)} s`, `Δt = D/v_g₂ − D/v_g₁ = ${s3(dt * 3600)} s = ${ans(dt, 'h')}`], 'Swell arrives at the group speed, half the phase speed, and longer periods are faster.');
    } },
    // group velocity of deep-water waves from the wavelength
    { d: 3, make(R) {
      const lam = R.int(20, 400), vp = Math.sqrt(g * lam / (2 * PI)), vg = vp / 2;
      return N(`Deep-water waves, for which ω² = gk, have a wavelength of ${f(lam)} m. At what speed does their energy travel?`, vg, 'm/s',
        [`Phase velocity v_p = √(gλ/2π) = √(9.81 × ${f(lam)} ÷ 2π) = ${s3(vp)} m/s`, 'v_g = dω/dk = ½v_p for ω = √(gk)', `v_g = ${ans(vg, 'm/s')}`], 'Energy moves at the group velocity, which for deep water is half the phase velocity.');
    } },
    facts(1, [
      { q: 'A pipe closed at one end has a fundamental of 150 Hz. Which frequency is also one of its resonances?', a: '450 Hz', x: ['300 Hz', '600 Hz', '225 Hz'] },
      { q: 'The tension in a string is increased by a factor of 9. The speed of waves on it', a: 'triples', x: ['increases nine times', 'is unchanged', 'increases by a factor of 81'] },
      { q: 'Two notes of 512 Hz and 508 Hz are sounded together. The beat frequency is', a: '4 Hz', x: ['2 Hz', '8 Hz', '510 Hz'] },
      { q: 'Moving twice as far from a point source of sound changes the sound level by about', a: '−6 dB', x: ['−3 dB', '−2 dB', 'half the number of decibels'] },
      { q: 'In a dispersive medium, the energy of a group of waves travels at', a: 'the group velocity dω/dk', x: ['the phase velocity ω/k', 'the speed of the fastest crest', 'the average of the phase and group velocities'] },
      { q: 'A reflector moves towards a stationary source of sound at a speed u much less than the speed of sound v. The echo is shifted by about', a: '2u/v of the frequency', x: ['u/v of the frequency', 'u/2v of the frequency', 'nothing, because the source is at rest'] },
      { q: 'The fundamental of a string fixed at both ends has a wavelength of', a: 'twice the length of the string', x: ['the length of the string', 'half the length of the string', 'four times the length of the string'] },
      { q: 'A pipe open at both ends and a pipe closed at one end have the same length. The open pipe’s fundamental is', a: 'twice the closed pipe’s fundamental', x: ['half the closed pipe’s fundamental', 'equal to the closed pipe’s fundamental', 'four times the closed pipe’s fundamental'] }
    ], 'Standing waves, beats, decibels and Doppler shifts each follow one simple rule.'),
    facts(2, [
      { q: 'At an open end of a pipe, the air is at', a: 'a displacement antinode, slightly beyond the end of the pipe', x: ['a displacement node', 'a pressure antinode', 'a displacement antinode exactly at the end'] },
      { q: 'A string is fixed at both ends. Which statement about its standing waves is true?', a: 'Every whole-number multiple of the fundamental frequency is possible.', x: ['Only odd multiples of the fundamental are possible.', 'The fundamental has a wavelength equal to the length of the string.', 'The ends are antinodes.'] },
      { q: 'A source moves at the speed of sound directly towards a still listener. What happens?', a: 'The crests pile up into a shock wave, so the formula gives no finite frequency.', x: ['The listener hears twice the frequency.', 'The listener hears the original frequency.', 'The listener hears half the frequency.'] },
      { q: 'The sound level increases by 20 dB. The intensity has been multiplied by', a: '100', x: ['20', '2', '10'] },
      { q: 'At a fixed distance from a point source of sound, the amplitude of the wave is doubled. The sound level rises by about', a: '6 dB', x: ['3 dB', '2 dB', '10 dB'] },
      { q: 'A listener moves at speed u towards a still source of frequency f. The frequency heard is', a: 'f(v + u)/v', x: ['fv/(v − u)', 'f(v − u)/v', 'fv/(v + u)'] },
      { q: 'Deep-water waves obey ω² = gk. Which waves travel fastest?', a: 'The longest waves.', x: ['The shortest waves.', 'All wavelengths travel at the same speed.', 'Waves of one particular wavelength set by g.'] },
      { q: 'A tuning fork and a string give 3 beats per second. Adding a little mass to the string makes the beats faster. The string was', a: 'below the frequency of the fork', x: ['above the frequency of the fork', 'exactly at the frequency of the fork', 'impossible to place from this test'] }
    ], 'Think about the boundary, the frame of the air, or the logarithm.')
  ]);

G('oly-optics', [
    // Snell's law
    { d: 1, make(R) {
      const [nm, n] = R.pick([['water', 1.33], ['glass', 1.50], ['acrylic', 1.49], ['diamond', 2.42], ['crown glass', 1.52]]), a = R.int(10, 80), b = Math.asin(sin(a) / n) / deg;
      return N(`A ray of light in air meets a flat surface of ${nm} (n = ${f(n)}) at ${f(a)}° to the normal. What is the angle of refraction?`, b, '°',
        ['n₁ sin θ₁ = n₂ sin θ₂', `sin θ₂ = sin ${f(a)}° ÷ ${f(n)} = ${s3(sin(a) / n)}`, `θ₂ = ${ans(b, '°')}`], 'Going into a higher index, the ray bends towards the normal.');
    } },
    // critical angle between two media
    { d: 1, make(R) {
      const [n1m, n1] = R.pick([['glass', 1.50], ['diamond', 2.42], ['flint glass', 1.62], ['sapphire', 1.77], ['crown glass', 1.52]]), [n2m, n2] = R.pick([['air', 1.00], ['water', 1.33], ['oil', 1.47]].filter(x => x[1] < n1 - 0.02)), th = Math.asin(n2 / n1) / deg, n2s = n2.toFixed(2);
      return N(`What is the critical angle for light inside ${n1m} (n = ${f(n1)}) meeting a boundary with ${n2m} (n = ${n2s})?`, th, '°',
        ['sin θc = n₂/n₁', `= ${n2s} ÷ ${f(n1)} = ${s3(n2 / n1)}`, `θc = ${ans(th, '°')}`], 'Total internal reflection needs the lower index on the far side.');
    } },
    // apparent depth
    { d: 1, make(R) {
      const [nm, n] = R.pick([['water', 1.33], ['glass', 1.50], ['oil', 1.47], ['alcohol', 1.36]]), dd = R.step(0.05, 3, 0.05), da = dd / n;
      return N(`A coin lies ${f(dd)} m below the flat surface of a layer of ${nm} (n = ${f(n)}). Looking straight down, how deep does it appear to be?`, da, 'm',
        ['Near the normal, apparent depth = real depth ÷ n', `= ${f(dd)} ÷ ${f(n)}`, `= ${ans(da, 'm')}`], 'Rays bend away from the normal as they leave, so the coin looks raised.');
    } },
    // thin lens: real-is-positive, image distance (may be virtual)
    { d: 2, make(R) {
      const fl = R.int(5, 40), conv = R.r() < 0.75; let u; do { u = R.int(4, 100); } while (Math.abs(u - fl) < 2);
      const F = conv ? fl : -fl, v = 1 / (1 / F - 1 / u), real = v > 0;
      return N(`A thin ${conv ? 'converging' : 'diverging'} lens has a focal length of ${f(fl)} cm. An object is ${f(u)} cm from it. Using the real-is-positive convention, what is the image distance v? (A virtual image has a negative v.)`, v, 'cm',
        [`f = ${conv ? '+' : '−'}${f(fl)} cm, u = +${f(u)} cm`, `1/v = 1/f − 1/u = 1/(${f(F)}) − 1/${f(u)}`, `v = ${ans(v, 'cm')}: ${real ? 'a real image on the far side' : 'a virtual image on the same side as the object'}`], 'Real is positive: virtual images and diverging lenses carry a minus sign.');
    } },
    // thin film: minimum thickness
    { d: 2, make(R) {
      const lam = R.int(40, 70) * 10, set = R.pick([
        { s: 'A soap film (n = 1.33) in air', n: 1.33, flips: 1, want: 'reflects strongly' },
        { s: 'An oil film (n = 1.45) floating on water (n = 1.33)', n: 1.45, flips: 1, want: 'reflects strongly' },
        { s: 'A coating of index 1.38 on glass of index 1.52', n: 1.38, flips: 2, want: 'reflects as little as possible' },
        { s: 'A soap film (n = 1.33) in air', n: 1.33, flips: 1, want: 'looks dark in reflected light' }
      ]);
      const strong = set.want === 'reflects strongly', dark1 = set.flips === 1 && !strong;
      // one flip: bright 2nt=(m+1/2)λ (min t = λ/4n), dark 2nt=mλ (min nonzero t = λ/2n). two flips: dark at 2nt = λ/2 (t = λ/4n)
      const t = set.flips === 1 ? (strong ? lam / (4 * set.n) : lam / (2 * set.n)) : lam / (4 * set.n);
      return N(`${set.s} ${set.want} at a wavelength of ${f(lam)} nm, seen at normal incidence. What is the least thickness of the film that does this${dark1 ? ', other than zero' : ''}?`, t, 'nm',
        [set.flips === 1 ? 'Only one of the two reflections is off a higher index, so there is one half-wave flip' : 'Both reflections are off a higher index, so the two flips cancel',
          set.flips === 1 ? (strong ? 'Bright: 2nt = (m + ½)λ, least t = λ/4n' : 'Dark: 2nt = mλ, least non-zero t = λ/2n') : 'Dark: 2nt = λ/2, so t = λ/4n',
          `t = ${f(lam)} ÷ (${set.flips === 1 && !strong ? 2 : 4} × ${f(set.n)}) = ${ans(t, 'nm')}`], 'Count the reflections off a higher index before choosing the condition.');
    } },
    // diffraction grating angle
    { d: 2, make(R) {
      const lines = R.pick([100, 200, 300, 400, 500, 600, 750]), lam = R.int(40, 70) * 10, dd = 1e-3 / lines, mmax = Math.floor(dd / (lam * 1e-9)), m = R.int(1, Math.min(3, mmax)), th = Math.asin(m * lam * 1e-9 / dd) / deg;
      return N(`Light of wavelength ${f(lam)} nm falls normally on a grating with ${f(lines)} lines per millimetre. At what angle is the order ${m} maximum?`, th, '°',
        [`d = 1 mm ÷ ${f(lines)} = ${s3(dd)} m`, `sin θ = mλ/d = ${m} × ${f(lam)} × 10⁻⁹ ÷ ${s3(dd)} = ${s3(m * lam * 1e-9 / dd)}`, `θ = ${ans(th, '°')}`], 'The spacing d is the reciprocal of the number of lines per metre.');
    } },
    // fibre acceptance angle
    { d: 2, make(R) {
      const n1 = R.step(1.45, 1.60, 0.01), n2 = +(n1 - R.step(0.01, 0.06, 0.01)).toFixed(2), na = Math.sqrt(n1 * n1 - n2 * n2), th = Math.asin(na) / deg;
      return N(`An optical fibre has a core of index ${f(n1)} and a cladding of index ${f(n2)}. What is the largest angle to the axis, in air, at which light entering the end stays trapped?`, th, '°',
        ['sin θ_max = √(n₁² − n₂²), the numerical aperture', `= √(${f(n1)}² − ${f(n2)}²) = ${s3(na)}`, `θ_max = ${ans(th, '°')}`], 'Snell’s law at the end face and the critical angle at the wall together give the numerical aperture.');
    } },
    // Rayleigh: distance at which two lights are just resolved
    { d: 3, make(R) {
      const dp = R.step(2, 7, 0.5), sep = R.step(0.5, 2, 0.1), lam = R.int(45, 65) * 10, th = 1.22 * lam * 1e-9 / (dp / 1000), L = sep / th;
      return N(`Two small lamps ${f(sep)} m apart are viewed at night by an eye whose pupil is ${f(dp)} mm across. Taking the wavelength as ${f(lam)} nm and assuming only diffraction limits the eye, how far away can the lamps be and still be seen as two?`, L, 'm',
        [`θ = 1.22λ/D = 1.22 × ${f(lam)} × 10⁻⁹ ÷ ${f(dp / 1000)} = ${s3(th)} rad`, 'L = separation ÷ θ', `L = ${f(sep)} ÷ ${s3(th)} = ${ans(L, 'm')}`], 'Rayleigh: the smallest resolvable angle is 1.22λ/D, in radians.');
    } },
    // two-lens system: final image distance
    { d: 3, make(R) {
      let f1, f2, sep, u1, v1, u2, v2;
      do { f1 = R.int(5, 20); f2 = R.int(5, 25) * (R.r() < 0.3 ? -1 : 1); sep = R.int(10, 60); u1 = R.int(f1 + 3, 60); v1 = 1 / (1 / f1 - 1 / u1); u2 = sep - v1; v2 = 1 / (1 / f2 - 1 / u2); }
      while (Math.abs(u2) < 2 || Math.abs(v2) > 150 || Math.abs(v2) < 1 || Math.abs(u2 - f2) < 1);
      return N(`A converging lens of focal length ${f(f1)} cm stands ${f(sep)} cm in front of a ${f2 > 0 ? 'converging' : 'diverging'} lens of focal length ${f(Math.abs(f2))} cm. An object is ${f(u1)} cm in front of the first lens. Using the real-is-positive convention, where is the final image, measured from the second lens? (Negative means virtual, on the side the light comes from.)`, v2, 'cm',
        [`First lens: 1/v₁ = 1/${f(f1)} − 1/${f(u1)}, so v₁ = ${s3(v1)} cm`, `Object for the second lens: u₂ = ${f(sep)} − ${s3(v1)} = ${s3(u2)} cm${u2 < 0 ? ' (a virtual object)' : ''}`, `1/v₂ = 1/(${f(f2)}) − 1/(${s3(u2)}), so v₂ = ${ans(v2, 'cm')}${v2 < 0 ? ', a virtual image' : ', a real image'}`], 'The image from the first lens is the object for the second; a negative u₂ is a virtual object.');
    } },
    // Young's slits with a thin sheet over one slit
    { d: 3, make(R) {
      const lam = R.int(45, 70) * 10, n = R.pick([1.40, 1.45, 1.50, 1.55, 1.60]), k = R.int(2, 12), t = k * lam * 1e-9 / (n - 1) * 1e6;
      return N(`In a Young’s double-slit experiment with light of wavelength ${f(lam)} nm, a thin transparent sheet of index ${f(n)} is placed over one slit. The central bright fringe moves along by ${f(k)} fringe spacings. How thick is the sheet, in μm?`, t, 'μm',
        ['The sheet adds an optical path (n − 1)t through one slit', `A shift of ${f(k)} fringes means (n − 1)t = ${f(k)}λ`, `t = ${f(k)} × ${f(lam)} × 10⁻⁹ ÷ ${f(n - 1)} = ${ans(t, 'μm')}`], 'Each fringe of shift is one extra wavelength of optical path.');
    } },
    // telescope: apparent angle of an object
    { d: 2, make(R) {
      const fo = R.step(0.5, 2.5, 0.1), fe = R.pick([10, 12.5, 15, 20, 25, 40]), M = fo * 1000 / fe; let ang; do { ang = R.step(0.05, 1, 0.05); } while (ang * M > 30); const app = ang * M;
      return N(`A telescope in normal adjustment has an objective of focal length ${f(fo)} m and an eyepiece of focal length ${f(fe)} mm. An object takes up ${f(ang)}° to the naked eye. What angle does it take up through the telescope, using the small-angle approximation?`, app, '°',
        ['M = f_o/f_e', `= ${f(fo * 1000)} mm ÷ ${f(fe)} mm = ${s3(M)}`, `Angle = ${f(ang)}° × ${s3(M)} = ${ans(app, '°')}`], 'Long objective over short eyepiece.');
    } },
    facts(1, [
      { q: 'Fermat’s principle says light travels between two points along the path that', a: 'takes a stationary, usually least, time', x: ['is geometrically shortest', 'has the fewest bends', 'keeps the speed of light constant'] },
      { q: 'Total internal reflection can happen when light travels from', a: 'glass into air', x: ['air into glass', 'air into water', 'water into glass'] },
      { q: 'In the real-is-positive convention, a diverging lens has', a: 'a negative focal length', x: ['a positive focal length', 'an infinite focal length', 'a focal length equal to its radius'] },
      { q: 'A reflection gives a half-wavelength phase change when light reflects', a: 'off a medium of higher refractive index', x: ['off a medium of lower refractive index', 'at every surface', 'only from metal mirrors'] },
      { q: 'The angular magnification of a telescope in normal adjustment is', a: 'f_o/f_e', x: ['f_e/f_o', 'f_o + f_e', 'f_o × f_e'] },
      { q: 'Making the slits of a Young’s experiment closer together', a: 'spreads the fringes further apart', x: ['brings the fringes closer together', 'leaves the fringe spacing unchanged', 'removes the central fringe'] },
      { q: 'A grating has 300 lines per millimetre. Its line spacing is', a: '3.33 μm', x: ['300 μm', '0.300 μm', '3.33 mm'] },
      { q: 'The Rayleigh criterion says the smallest angle a circular aperture can resolve is about', a: '1.22λ/D', x: ['λD', 'D/λ', '1.22D/λ'] }
    ], 'One principle or rule from geometrical or wave optics settles each of these.')
  ]);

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
})();
