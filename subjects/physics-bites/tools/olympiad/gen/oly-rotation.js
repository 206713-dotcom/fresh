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
