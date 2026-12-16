(window.PB_EX = window.PB_EX || {})['oly-collisions'] = { sec: [
  { ex: [
    'A 70 kg person walks 3.0 m from the back to the front of a 140 kg boat floating at rest. The centre of mass cannot move, so the boat slides back by 70 × 3.0 ÷ 210 = 1.0 m, and the person moves only 2.0 m relative to the water.',
    'The common slip is to divide by the boat’s mass alone and get 1.5 m. The 3.0 m is measured relative to the boat, which is itself moving, so you must share it between the two.',
    'The same rule follows a firework shell that bursts in mid-air: the fragments fly everywhere, but their centre of mass carries on along the original parabola until the first piece lands.'
  ], leg: [
    { s: '<i>M</i>', m: 'the total mass of the system', u: 'kg', us: 'kilograms' },
    { s: '<b>V</b>', m: 'the velocity of the centre of mass', u: 'm/s', us: 'metres per second' },
    { s: '<i>m</i><sub><i>i</i></sub>', m: 'the mass of one part of the system', u: 'kg', us: 'kilograms' },
    { s: '<b>v</b><sub><i>i</i></sub>', m: 'the velocity of that part', u: 'm/s', us: 'metres per second' },
    { s: '<b>p</b><sub>total</sub>', m: 'the total momentum of the system', u: 'kg m/s', us: 'kilogram metres per second' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' },
    { s: '<b>F</b><sub>ext</sub>', m: 'the total external force on the system', u: 'N', us: 'newtons' }
  ] },
  { ex: [
    'A 1000 kg car at 20 m/s runs into an identical parked car. The total kinetic energy is 200 kJ, but the reduced mass is 500 kg, so only ½ × 500 × 20², which is 100 kJ, can ever be turned into crumpled metal and heat.',
    'The other 100 kJ belongs to the centre of mass, which must keep moving at 10 m/s whatever happens. If instead both cars meet head-on at 20 m/s each, the centre of mass is at rest and all 400 kJ is available, four times the damage of the first crash.'
  ], leg: [
    { s: '<i>E</i><sub>k</sub>', m: 'the total kinetic energy', u: 'J', us: 'joules' },
    { s: '<i>M</i>', m: 'the total mass', u: 'kg', us: 'kilograms' },
    { s: '<i>V</i>', m: 'the speed of the centre of mass', u: 'm/s', us: 'metres per second' },
    { s: 'μ', m: 'the reduced mass of the pair', u: 'kg', us: 'kilograms' },
    { s: '<i>v</i><sub>rel</sub>', m: 'the speed of one body relative to the other', u: 'm/s', us: 'metres per second' },
    { s: '<i>m</i><sub>1</sub>', m: 'the mass of the first body', u: 'kg', us: 'kilograms' },
    { s: '<i>m</i><sub>2</sub>', m: 'the mass of the second body', u: 'kg', us: 'kilograms' }
  ] },
  { ex: [
    'A 2.0 kg trolley at 6.0 m/s hits a 1.0 kg trolley at rest, with <i>e</i> = 0.5. The centre of mass moves at 12 ÷ 3 = 4.0 m/s, so the first trolley leaves at 1.5 × 4.0 − 0.5 × 6.0 = 3.0 m/s and the second at 1.5 × 4.0 − 0 = 6.0 m/s.',
    'Check both facts at once: the momentum is 2.0 × 3.0 + 1.0 × 6.0 = 12 kg m/s as before, and they separate at 3.0 m/s after approaching at 6.0 m/s, which is half, as <i>e</i> requires.',
    'For the bouncing ball, a drop from 2.0 m that rebounds to 1.28 m gives <i>e</i> = √0.64 = 0.8, not 0.64. The usual slip is to divide the heights, forgetting that <i>e</i> is a ratio of speeds.'
  ], leg: [
    { s: '<i>v</i>', m: 'the velocity of a body after the collision', u: 'm/s', us: 'metres per second' },
    { s: '<i>e</i>', m: 'the coefficient of restitution', u: '', us: '' },
    { s: '<i>V</i>', m: 'the velocity of the centre of mass', u: 'm/s', us: 'metres per second' },
    { s: '<i>u</i>', m: 'the velocity of the same body before the collision', u: 'm/s', us: 'metres per second' },
    { s: '<i>h</i><sub>rebound</sub>', m: 'the height the ball bounces back to', u: 'm', us: 'metres' },
    { s: '<i>h</i>', m: 'the height it was dropped from', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'Use the circle on a 2.0 kg puck hitting a 1.0 kg puck at rest, elastically, at speed <i>u</i>. The centre of mass moves at two thirds of <i>u</i>, and in the CM frame the heavy puck moves at one third of <i>u</i>.',
    'So its possible final velocities lie on a circle of radius <i>u</i>/3 whose centre is 2<i>u</i>/3 from the origin. The steepest line from the origin that still touches the circle has a sine of one half, so the heavy puck can be deflected by at most 30°, however the pucks meet.',
    'That is a general rule: a heavy body hitting a light one at rest can only be turned a little, which is why an alpha particle ploughing through matter is hardly deflected by the electrons it knocks out of atoms.'
  ] },
  { ex: [
    'Take a rocket of 50 000 kg with exhaust at 3000 m/s burning 200 kg/s. Its thrust is 600 kN, more than its weight of 490 kN, so it lifts off; with more than 61 000 kg on board it would just sit on the pad.',
    'If it burns until it is a quarter of its starting mass, the burn lasts 187.5 s. The logarithm gives 3000 ln 4, which is 4160 m/s, but gravity takes away 9.81 × 187.5, about 1840 m/s, leaving 2320 m/s.',
    'So more than 40% of the ideal speed is lost to gravity on a slow vertical climb, which is why real rockets burn hard at first and soon tip over towards horizontal flight.'
  ], leg: [
    { s: '<i>u</i>', m: 'the exhaust speed relative to the rocket', u: 'm/s', us: 'metres per second' },
    { s: '<i>m</i>', m: 'the mass of the rocket at time <i>t</i>', u: 'kg', us: 'kilograms' },
    { s: '<i>t</i>', m: 'the time since the engine started', u: 's', us: 'seconds' },
    { s: '<i>v</i>', m: 'the speed of the rocket', u: 'm/s', us: 'metres per second' },
    { s: '<i>m</i><sub>0</sub>', m: 'the starting mass of the rocket', u: 'kg', us: 'kilograms' },
    { s: '<i>g</i>', m: 'the gravitational field strength', u: 'm/s²', us: 'metres per second squared' }
  ] },
  { ex: [
    'Sand drops at 50 kg/s onto a belt running at 2.0 m/s. The motor must push with 2.0 × 50 = 100 N and supply 200 W, but the sand gains kinetic energy at only ½ × 50 × 2.0², which is 100 W. The other 100 W heats the sand and belt as the grains skid up to speed.',
    'To see why the warning matters, think of a cart leaking sand through a hole in its floor while it rolls at a steady speed. The sand leaves with the cart’s own velocity, so no force is needed at all.',
    'The careless formula would put in a term <i>v</i> d<i>m</i>/d<i>t</i> and claim a force acts. Always ask how fast the mass is moving relative to the body as it joins or leaves.'
  ] }
] };
