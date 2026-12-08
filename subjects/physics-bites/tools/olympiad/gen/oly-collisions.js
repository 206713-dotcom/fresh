G('oly-collisions', [
  // centre of mass of two bodies
  { d: 1, make(R) {
    const m1 = R.step(0.5, 6, 0.5), m2 = R.step(0.5, 6, 0.5), L = R.step(0.5, 5, 0.5), X = m2 * L / (m1 + m2);
    return N(`A ${f(m1)} kg mass sits at <i>x</i> = 0 and a ${f(m2)} kg mass at <i>x</i> = ${f(L)} m. Where is their centre of mass?`, X, 'm',
      ['X = (m₁x₁ + m₂x₂) ÷ (m₁ + m₂)', `= (${f(m1)} × 0 + ${f(m2)} × ${f(L)}) ÷ ${f(m1 + m2)}`, `= ${ans(X, 'm')}`], 'The centre of mass is the mass-weighted average position, nearer the heavier body.');
  } },
  // person walking on a boat
  { d: 1, make(R) {
    const m = R.int(40, 90), M = R.int(10, 60) * 10, L = R.step(2, 8, 0.5), x = m * L / (m + M);
    return N(`A ${f(m)} kg person walks ${f(L)} m from one end of a ${f(M)} kg boat to the other. The boat floats at rest on still water at the start, and water resistance is negligible. How far does the boat move?`, x, 'm',
      ['No horizontal external force and everything starts at rest, so the centre of mass stays put', `${f(m)}(${f(L)} − x) = ${f(M)}x, so x = ${f(m)} × ${f(L)} ÷ ${f(m + M)}`, `= ${ans(x, 'm')}`], 'The boat moves backwards so that the centre of mass of person and boat stays still.');
  } },
  // perfectly inelastic: energy lost
  { d: 1, make(R) {
    const m1 = R.step(0.5, 5, 0.5), m2 = R.step(0.5, 5, 0.5), u = R.int(2, 12), V = m1 * u / (m1 + m2), loss = 0.5 * m1 * u * u - 0.5 * (m1 + m2) * V * V;
    return N(`A ${f(m1)} kg trolley moving at ${f(u)} m/s hits a ${f(m2)} kg trolley at rest, and they stick together. How much kinetic energy is lost?`, loss, 'J',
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
    return N(`A ${f(m1)} kg ball moving at ${f(u1)} m/s collides head-on and elastically with a ${f(m2)} kg ball ${st}. Taking the first ball’s original direction as positive, what is the final velocity of the ${f(which === 1 ? m1 : m2)} kg ball?`, v, 'm/s',
      [`V = (${f(m1)} × ${f(u1)} + ${f(m2)} × ${pf(u2)}) ÷ ${f(m1 + m2)} = ${s3(V).replace('-', '−')} m/s`, `In the CM frame the velocity reverses, so v = 2V − u = 2 × ${ps(V)} − ${pf(which === 1 ? u1 : u2)}`, `= ${ans(v, 'm/s')}`], 'Elastic in one dimension: subtract V, reverse, add V back, so v = 2V − u.');
  } },
  // energy lost from e and the reduced mass
  { d: 2, make(R) {
    const m1 = R.step(0.5, 5, 0.5), m2 = R.step(0.5, 5, 0.5), ur = R.int(2, 15), e = R.step(0.1, 0.9, 0.1), mu = m1 * m2 / (m1 + m2), loss = 0.5 * mu * ur * ur * (1 - e * e);
    return N(`A ${f(m1)} kg body and a ${f(m2)} kg body approach each other head-on with a relative speed of ${f(ur)} m/s. The coefficient of restitution is ${f(e)}. How much kinetic energy is lost in the collision?`, loss, 'J',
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
    return N(`A ${f(m1)} kg ball moving at ${f(u1)} m/s strikes a ${f(m2)} kg ball at rest, head-on. The coefficient of restitution is ${f(e)}. What is the speed of the ${f(m2)} kg ball after the collision?`, v2, 'm/s',
      [`V = ${f(m1)} × ${f(u1)} ÷ ${f(m1 + m2)} = ${s3(V)} m/s; in the CM frame the second ball moves at −${s3(V)} m/s`, `After: +e × ${s3(V)} in the CM frame, so v = V + eV = (1 + e)V`, `= ${f(1 + e)} × ${s3(V)} = ${ans(v2, 'm/s')}`], 'In the CM frame the collision reverses each velocity and multiplies it by e.');
  } }
]);
