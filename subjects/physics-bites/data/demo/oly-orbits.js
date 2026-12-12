(window.PB_DEMO = window.PB_DEMO || {})['oly-orbits'] = [
  { after: 0, sim: 'orbit', title: 'Why T² ∝ r³: two effects multiply', steps: [
    { do: [{ set: { 'Orbit radius': 1 } }], say: 'Here is a planet on a circular orbit 1 astronomical unit from a star like the Sun. It moves at 29.8 kilometres per second and goes round once a year.', note: 'r = 1 AU: v = 29.8 km/s, T = 1.00 year' },
    { say: 'Predict: if the orbit is four times wider, how long is its year?', note: 'Predict: r × 4 → T × ?' },
    { do: [{ set: { 'Orbit radius': 4 } }], wait: 2, say: 'Eight years, not four. The readout shows 8.00.', note: 'r = 4 AU: T = 8.00 years' },
    { say: 'Two effects multiply. The path is four times longer. And gravity out there is sixteen times weaker, so the speed needed for a circle, the square root of G M over r, is only half: 14.9 kilometres per second. Four times the distance at half the speed takes eight times as long.', note: 'Path × 4, v = √(GM/r) × ½ = 14.9 km/s → T × 8' },
    { say: 'That is Kepler’s third law: 8 squared is 64, and 4 cubed is 64. The planet’s own mass never appears, because gravity and the force needed to turn it are both proportional to it.', note: 'T² = 8² = 64 = 4³ = r³. The planet’s mass cancels' },
    { do: [{ set: { 'Orbit radius': 0.4 } }], wait: 2, say: 'Closer in, at 0.4, about Mercury’s distance, the planet races along at 47.1 kilometres per second, and its year is just 0.25 of ours, about three months.', note: 'r = 0.4 AU: v = 47.1 km/s, T = 0.25 year' }
  ] },
  { after: 2, sim: 'plot', title: 'The drag paradox: lose energy, go faster', spec: {
      x: [6.4, 8], y: [-70, 100], xl: 'orbit radius r (thousand km from the Earth’s centre)', yl: 'energy per kilogram (MJ/kg)',
      params: [{ n: 'r', label: 'Orbit radius r', min: 6.6, max: 10, step: 0.01, v: 6.79, unit: 'thousand km' }],
      curves: [
        { f: '199.3/x', c: 'green', label: 'kinetic energy GM/2r' },
        { f: '-199.3/x', c: 'blue', label: 'total energy −GM/2r' },
        { f: '-398.6/x', c: 'orange', label: 'potential energy −GM/r' }],
      ghost: true,
      dots: [{ x: 'r', y: '199.3/r', c: 'green' }, { x: 'r', y: '-199.3/r', c: 'blue' }, { x: 'r', y: '-398.6/r', c: 'orange' }],
      read: [{ label: 'Speed', f: 'sqrt(398.6/r)', unit: 'km/s', d: 2 }, { label: 'KE', f: '199.3/r', unit: 'MJ/kg', d: 1 }, { label: 'Total', f: '-199.3/r', unit: 'MJ/kg', d: 1 }, { label: 'PE', f: '-398.6/r', unit: 'MJ/kg', d: 1 }] },
    steps: [
      { say: 'These are the energies of each kilogram of a satellite in a circular orbit round the Earth, against the radius of its orbit. The dots are at the Space Station, 6790 kilometres from the Earth’s centre.', note: 'Circular orbits, per kg. ISS: r = 6790 km' },
      { say: 'The kinetic energy, in green, is 29.4 megajoules per kilogram. The potential energy, in orange, is minus 58.7, twice as big and negative. So the total, in blue, is minus 29.4: always exactly minus the kinetic energy.', note: 'KE = 29.4, PE = −58.7, E = −29.4 MJ/kg: E = −KE' },
      { say: 'Air drag takes energy away. Predict: does the satellite slow down?', note: 'Predict: drag removes energy → slower?' },
      { do: [{ set: { 'Orbit radius': 6.7 } }], say: 'Drag lowers it by 90 kilometres. Its total energy falls to minus 29.7, but its kinetic energy rises to 29.7, and its speed goes up from 7.66 to 7.71 kilometres per second.', note: 'r = 6700 km: E −29.7, KE 29.7 MJ/kg, v 7.66 → 7.71 km/s' },
      { say: 'Look at the slopes: the orange curve is twice as steep as the green. As the satellite spirals down, gravity does twice as much work as drag takes away. Half of it pays for the drag, the other half speeds the satellite up.', note: 'ΔPE = 2ΔE, ΔKE = −ΔE: gravity’s work is twice drag’s' },
      { say: 'So a force pointing backwards ends up making the satellite faster, because it is not the only force. The same rule says that to catch up with a craft ahead of you in orbit, you first slow down.', note: 'Drag backwards, yet v rises. To catch up in orbit, brake' }
    ] },
  { after: 3, sim: 'plot', title: 'Reading orbits from the effective potential', spec: {
      x: [0, 6], y: [-1.6, 2], xl: 'distance from the star r (radius of the circle for L = 1)', yl: 'energy (in units of GMm per that radius)',
      params: [{ n: 'L', label: 'Angular momentum L', min: 0.5, max: 1.5, step: 0.05, v: 1 },
               { n: 'En', label: 'Total energy E', min: -0.5, max: 0.3, step: 0.05, v: -0.3 }],
      curves: [
        { f: 'L*L/(2*x*x) - 1/x', c: 'blue', label: 'U_eff = L²/2mr² − GMm/r' },
        { f: '-1/x', c: 'orange', dash: true, label: 'gravity −GMm/r' },
        { f: 'L*L/(2*x*x)', c: 'green', dash: true, label: 'centrifugal barrier L²/2mr²' },
        { f: 'En', c: 'red', label: 'total energy E' }],
      dots: [
        { x: 'L*L/(1+sqrt(1+2*En*L*L))', y: 'En', label: 'closest', c: 'yellow' },
        { x: '(1+sqrt(1+2*En*L*L))/(-2*En)', y: 'En', label: 'furthest', c: 'yellow' }],
      read: [{ label: 'Closest approach', f: 'L*L/(1+sqrt(1+2*En*L*L))', d: 2 }] },
    steps: [
      { say: 'This graph turns an orbit into motion along one line, the distance from the star. Orange is gravity’s potential energy, pulling in. Green is the centrifugal barrier: the energy locked in sideways motion, which grows fast close in. Blue is their sum.', note: 'U_eff = barrier + gravity, as a function of r only' },
      { say: 'The red line is the planet’s total energy. It can only be where the line is above the blue curve, because the gap is its energy of moving in or out. So it swings between the yellow dots, from 0.61 to 2.72: an ellipse.', note: 'E = −0.3: turning points 0.61 and 2.72, an ellipse' },
      { say: 'Predict: what orbit do we get if the energy drops to the very bottom of the well?', note: 'Predict: E at the bottom of the well?' },
      { do: [{ set: { 'Total energy': -0.5 } }], say: 'The two turning points merge at a distance of 1. The distance can never change: a circle, the lowest energy possible for this angular momentum.', note: 'E = −0.5: one point, r = 1 always, a circle' },
      { do: [{ set: { 'Total energy': 0.1 } }], say: 'Raise the energy above zero and only one turning point is left, at 0.48. The body swings past once and escapes on a hyperbola. Zero energy is the exact boundary, a parabola, at escape speed.', note: 'E = 0.1 > 0: only r_min = 0.48, a hyperbola' },
      { do: [{ set: { 'Angular momentum': 0.6 } }], say: 'Less angular momentum lowers the barrier, and the closest approach drops to 0.18. But unless L is zero, the barrier grows as 1 over r squared, faster than gravity’s 1 over r, so close in it always wins: an orbiting body never falls straight in.', note: 'L = 0.6: r_min = 0.18. 1/r² beats 1/r: no falling in if L ≠ 0' }
    ] }
];
