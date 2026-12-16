(window.PB_DEMO = window.PB_DEMO || {})['al-circular'] = [
  { after: 2, sim: 'orbit', title: 'Gravity doing the centripetal job', steps: [
    { say: 'A planet orbits a star at 1 astronomical unit, like the Earth: 29.8 kilometres per second, once a year.', note: 'r = 1.0 AU: v = 29.8 km/s, T = 1.00 year' },
    { wait: 2, say: 'The orange arrow is gravity, always pointing at the star, at right angles to the blue velocity. So it does no work and the speed stays the same, but it keeps turning the velocity round. Gravity is providing the centripetal force.', note: 'Gravity ⊥ velocity: no work done, it only turns the motion' },
    { say: 'So G M m over r squared must equal m v squared over r. Predict: further out, will the planet move faster or slower?', note: 'GMm/r² = mv²/r. Predict: move it further out' },
    { do: [{ set: { 'Orbit radius': 4 }, secs: 2 }], wait: 1, say: 'Slower. At 4 times the distance, gravity is 16 times weaker and can only bend a slower path into a circle: the speed halves, to 14.9 kilometres per second. From the equation, v squared equals G M over r.', note: 'r = 4.0 AU: v = 14.9 km/s, half (v ∝ 1/√r)' },
    { say: 'And with 4 times as far to go at half the speed, one orbit takes 8 years. T squared is proportional to r cubed: 8 squared and 4 cubed are both 64.', note: 'T = 8.00 years: T² = 64 = r³' },
    { do: [{ set: { 'Orbit radius': 0.4 }, secs: 2 }], wait: 2, say: 'Close in, at 0.4 astronomical units, like Mercury, it races round at 47.1 kilometres per second, and its year lasts only a quarter of ours.', note: 'r = 0.4 AU: v = 47.1 km/s, T = 0.25 years' }
  ] },
  { after: 3, sim: 'plot', title: 'The top speed on a flat bend', spec: {
      x: [0, 200], y: [0, 50], xl: 'radius of the bend r (m)', yl: 'top speed (m/s)',
      params: [{ n: 'mu', label: 'Friction coefficient μ', min: 0.1, max: 1, step: 0.1, v: 0.8 },
               { n: 'r', label: 'Bend radius', min: 10, max: 200, step: 10, v: 50, unit: 'm' }],
      curves: [{ f: 'sqrt(mu*9.81*x)', c: 'blue', label: 'v_max = √(μgr)' }],
      ghost: true,
      marks: [{ x: 'r' }],
      dots: [{ x: 'r', y: 'sqrt(mu*9.81*r)' }],
      read: [{ label: 'Top speed', f: 'sqrt(mu*9.81*r)', unit: 'm/s', d: 1 }, { label: 'which is', f: '3.6*sqrt(mu*9.81*r)', unit: 'km/h', d: 0 }] },
    steps: [
      { say: 'A car goes round a flat bend of radius 50 metres. Only friction from the road can supply the centripetal force, and with dry tyres it can be at most 0.8 times the car\'s weight.', note: 'Flat bend, r = 50 m, μ = 0.8: friction ≤ μmg' },
      { say: 'So m v squared over r can be at most mu m g. The mass cancels, and the top speed is the square root of mu g r: 19.8 metres per second, about 71 kilometres per hour.', note: 'mv²/r ≤ μmg → v_max = √(μgr) = 19.8 m/s' },
      { say: 'A heavy lorry needs more centripetal force, but it also presses down harder and so gets more friction, in exactly the same proportion. The top speed does not depend on the mass.', note: 'Mass cancels: the same top speed for a lorry' },
      { say: 'Predict: on a wet road the friction coefficient halves, to 0.4. Does the top speed halve too?', note: 'Predict: a wet road, μ = 0.4' },
      { do: [{ set: { 'Friction': 0.4 } }], say: 'No: it falls to 14 metres per second, about 0.7 of the dry value, because the speed goes as the square root of mu. Still, that is a big drop, and the reason for lower limits in the rain.', note: 'μ = 0.4: v_max = 14.0 m/s (× 1/√2)' },
      { do: [{ set: { 'Bend radius': 200 } }], say: 'A wider bend helps in the same way: 4 times the radius doubles the safe speed, to 28 metres per second. That is why motorway curves are so gentle.', note: 'r = 200 m: v_max = 28.0 m/s, double' },
      { say: 'Banking the road helps further. Tilt it, and the horizontal part of the normal force also points towards the centre, so less friction is needed.', note: 'Banked: part of the normal force provides mv²/r' }
    ] },
  { after: 4, sim: 'plot', title: 'Feeling heavy and weightless in a loop', spec: {
      x: [0, 25], y: [-2, 8], xl: 'speed v (m/s)', yl: 'force from the seat ÷ your weight',
      params: [{ n: 'r', label: 'Loop radius', min: 5, max: 20, step: 5, v: 10, unit: 'm' },
               { n: 'v', label: 'Speed', min: 0, max: 25, step: 1, v: 15, unit: 'm/s' }],
      curves: [{ f: '1 + x*x/(9.81*r)', c: 'orange', label: 'at the bottom: 1 + v²/gr' }, { f: 'x*x/(9.81*r) - 1', c: 'blue', label: 'at the top: v²/gr − 1' }],
      marks: [{ y: '0', label: 'weightless', c: 'green' }, { x: 'sqrt(9.81*r)', label: 'least speed at the top', c: 'red' }, { x: 'v' }],
      dots: [{ x: 'v', y: '1 + v*v/(9.81*r)', c: 'orange' }, { x: 'v', y: 'v*v/(9.81*r) - 1', c: 'blue' }],
      read: [{ label: 'Bottom', f: '1 + v*v/(9.81*r)', unit: '× weight', d: 2 }, { label: 'Top', f: 'v*v/(9.81*r) - 1', unit: '× weight', d: 2 }, { label: 'Minimum speed at the top √(gr)', f: 'sqrt(9.81*r)', unit: 'm/s', d: 1 }] },
    steps: [
      { say: 'A roller coaster car goes round a vertical loop of radius 10 metres. The graph shows the force from the seat, as a multiple of your weight, against speed: orange at the bottom, blue at the top.', note: 'Loop r = 10 m: the seat\'s push ÷ your weight' },
      { say: 'At the bottom, at 15 metres per second, the seat must hold you up and also provide the centripetal force, so you feel 3.29 times your normal weight.', note: 'Bottom: N = mg + mv²/r → 3.29 × your weight' },
      { say: 'At the top, your weight points towards the centre too, so it does part of the job, and the seat only adds the rest: 1.29 times your weight.', note: 'Top: N + mg = mv²/r → 1.29 × your weight' },
      { say: 'Predict: what happens at the top if the car goes more slowly?', note: 'Predict: slow down' },
      { do: [{ set: { 'Speed': 10 } }], say: 'At 10 metres per second the blue value is almost zero. Your weight alone provides the centripetal force, and you feel weightless, in free fall, just like an astronaut in orbit.', note: 'v = 10 m/s: N = 0.02 × your weight: nearly weightless' },
      { do: [{ set: { 'Speed': 8 } }], say: 'Any slower and the graph says the seat would have to pull you upwards, which it cannot. Your weight is then more than enough to curve your path, and you fall inside the loop. The minimum speed at the top is the square root of g r: 9.9 metres per second.', note: 'v < √(gr) = 9.9 m/s: N would be negative, so the car falls' }
    ] }
];
