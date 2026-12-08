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
    return N(`A ${f(m)} kg person stands on scales in a lift that accelerates ${up ? 'upwards' : 'downwards'} at ${f(a)} m/s². What do the scales read?`, F, 'N',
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
    if (R.r() < 0.6) { const A = m * g * s * co / D; return N(`A ${f(m)} kg block slides down the frictionless ${f(th)}° face of a ${f(M)} kg wedge that rests on a frictionless horizontal table. What is the acceleration of the wedge?`, A, 'm/s²',
      ['Wedge: N sin θ = MA. Block, perpendicular to the slope in the wedge’s frame: N + mA sin θ = mg cos θ', `A = mg sin θ cos θ ÷ (M + m sin²θ) = ${f(m)} × 9.81 × ${s3(s * co)} ÷ ${s3(D)}`, `= ${ans(A, 'm/s²')}`], 'The wedge recoils, so the block presses on it with less than mg cos θ.'); }
    const N2 = M * m * g * co / D;
    return N(`A ${f(m)} kg block slides down the frictionless ${f(th)}° face of a ${f(M)} kg wedge that rests on a frictionless horizontal table. What is the normal force between the block and the wedge?`, N2, 'N',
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
    return N(`A ${f(m)} kg ${what} moves at ${f(v)} m/s due north at latitude ${f(lat)}° N. The Earth turns once in 86 164 s. What horizontal Coriolis force acts on it, as seen in the Earth’s frame?`, F, 'N',
      [`Ω = 2π ÷ 86 164 = 7.29 × 10⁻⁵ rad/s`, `F = 2mΩv sin λ = 2 × ${f(m)} × 7.29 × 10⁻⁵ × ${f(v)} × sin ${f(lat)}°`, `= ${ans(F, 'N')}, towards the east`], 'Only the vertical part of the Earth’s spin, Ω sin λ, gives a horizontal Coriolis force for horizontal motion.');
  } },
  // movable pulley
  { d: 2, make(R) {
    let m1 = R.int(1, 6), m2 = R.int(1, 10);
    if (2 * m1 === m2) m2 += 1;
    const a1 = g * (2 * m1 - m2) / (2 * m1 + m2 / 2), a = Math.abs(a1);
    return N(`A string tied to the ceiling passes under a light movable pulley carrying a ${f(m2)} kg mass, then over a fixed pulley to a hanging ${f(m1)} kg mass. What is the size of the acceleration of the ${f(m1)} kg mass?`, a, 'm/s²',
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
