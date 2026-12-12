(window.PB_DEMO = window.PB_DEMO || {})['gcse-solar-system'] = [
  { after: 2, sim: 'orbit', title: 'Further from the Sun: slower, and a longer year', steps: [
    { do: [{ set: { 'Orbit radius': 1 } }], say: 'This is the Earth, one astronomical unit from the Sun. The orange arrow is the Sun\'s gravity, pulling towards the centre; the blue arrow is the Earth\'s speed, along its orbit.', note: 'Earth: 1 AU, 29.8 km/s, period 1.00 year' },
    { say: 'The speed is at right angles to the pull. Gravity does not speed the planet up; it keeps bending its path round, so it falls round the Sun instead of flying off in a straight line.', note: 'Gravity bends the path: it does not speed it up' },
    { say: 'Now move out to where Mars is, at 1.5 AU. Will the planet move faster or slower, and will its year be longer or shorter? Predict.', note: 'Predict: 1.5 AU' },
    { do: [{ set: { 'Orbit radius': 1.5 } }], wait: 2, say: 'The orange arrow is shorter, because the Sun\'s pull is weaker further out, and the planet moves more slowly: 24.3 kilometres per second. A weaker pull can only bend a slower path into a circle.', note: '1.5 AU: weaker pull → slower, 24.3 km/s' },
    { say: 'Its year is 1.84 Earth years. It is moving slower and it also has further to go.', note: 'Period 1.84 years: slower, and further to go' },
    { do: [{ set: { 'Orbit radius': 4 } }], wait: 2, say: 'At 4 AU the speed is down to 14.9 kilometres per second and one orbit takes 8 years. Neptune, at 30 AU, takes 165 years.', note: '4 AU: 14.9 km/s, 8.00 years' },
    { do: [{ set: { 'Orbit radius': 0.4 } }], wait: 2, say: 'Move in to 0.4 AU, about where Mercury is, and the planet races round at 47.1 kilometres per second. Its year is just a quarter of an Earth year.', note: '0.4 AU: 47.1 km/s, 0.25 years' }
  ] },
  { after: 3, sim: 'plot', title: 'A comet\'s speed along its stretched orbit', spec: {
      x: [0, 40], y: [0, 60], xl: 'distance from the Sun (AU)', yl: 'speed (km/s)',
      curves: [{ f: '29.78*sqrt(2/x - 1/17.8)', c: 'orange', label: 'Halley\'s comet' }, { f: '29.78/sqrt(x)', c: 'blue', dash: true, label: 'a circular orbit at that distance' }],
      dots: [{ x: '0.59', y: '29.78*sqrt(2/0.59 - 1/17.8)', label: 'closest' }, { x: '35', y: '29.78*sqrt(2/35 - 1/17.8)', label: 'furthest' }],
      trace: 0, xn: 'r', xu: 'AU', yn: 'v', yu: 'km/s' },
    steps: [
      { say: 'Halley\'s comet has a very stretched orbit. It swings in to just over half an AU from the Sun, and out to about 35 AU, beyond Neptune. This graph shows its speed at each distance.', note: 'Halley\'s comet: from 0.59 AU out to 35 AU' },
      { say: 'Close to the Sun it races along at over 50 kilometres per second. Far out it crawls at under 1 kilometre per second.', note: 'Closest: over 50 km/s · furthest: under 1 km/s' },
      { say: 'Why? As it falls in towards the Sun it loses gravitational potential energy and gains the same amount of kinetic energy, like a ball rolling downhill. On the way out it climbs back up and slows down.', note: 'Falling in: GPE → KE, faster · climbing out: KE → GPE, slower' },
      { say: 'The dashed line is the speed of a planet on a circular orbit at each distance. On a circle the distance never changes, so neither does the speed. Earth\'s orbit is nearly a circle, so its speed hardly changes through the year.', note: 'Circular orbit: steady distance, steady speed' },
      { say: 'Because it is so slow far out, the comet spends most of its 76 year orbit out there, and only a few months near the Sun, where we can see it.', note: 'Most of the 76 years far out, only months near the Sun' }
    ] }
];
