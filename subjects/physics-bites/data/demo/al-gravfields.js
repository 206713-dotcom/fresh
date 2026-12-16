(window.PB_DEMO = window.PB_DEMO || {})['al-gravfields'] = [
  { after: 1, sim: 'plot', title: 'Field strength is the slope of the potential', spec: {
      x: [1, 6], y: [-70, 10], xl: 'distance from the centre of the Earth r (Earth radii)', yl: 'potential φ (MJ/kg)',
      params: [{ n: 'r', label: 'Distance r', min: 1, max: 5, step: 0.5, v: 1.5, unit: 'Earth radii' }],
      curves: [{ f: '-62.6/x', c: 'blue', label: 'φ = −GM/r' }, { f: '-62.6/r + 62.6/(r*r)*(x - r)', c: 'orange', dash: true, label: 'tangent: its slope is g' }],
      dots: [{ x: 'r', y: '-62.6/r', label: 'here' }],
      read: [{ label: 'Potential φ', f: '-62.6/r', unit: 'MJ/kg', d: 1 }, { label: 'Field strength g', f: '9.81/(r*r)', unit: 'N/kg', d: 2 }] },
    steps: [
      { say: 'The blue curve is the gravitational potential around the Earth, from its surface out to 6 Earth radii. It is negative everywhere and climbs towards zero far away, because you would have to do work to lift a mass out to where gravity no longer holds it.', note: 'φ is negative and rises towards zero far away' },
      { say: 'The dot is at 1.5 Earth radii. The dashed orange line just touches the curve there, and its steepness is the field strength: 4.36 newtons per kilogram, in the readout.', note: 'At 1.5 R: slope of the curve = g = 4.36 N/kg' },
      { say: 'Before I move the dot out to 3 Earth radii, predict: will the touching line be steeper or flatter?', note: 'Predict: steeper or flatter at 3 R?' },
      { do: [{ set: { 'Distance': 3 } }], wait: 1, say: 'Flatter. The field is now 1.09 newtons per kilogram, a quarter of before: twice as far, so the field falls by two squared.', note: 'Twice as far → g is ¼: 4.36 → 1.09 N/kg' },
      { say: 'But look at the potential: it only halved, from minus 41.7 to minus 20.9 megajoules per kilogram. Potential falls as one over r, the field as one over r squared, because the field is the slope of the potential.', note: 'φ ∝ 1/r halves; g ∝ 1/r² quarters' },
      { do: [{ set: { 'Distance': 1 } }], wait: 1, say: 'At the surface the line is steepest: 9.81 newtons per kilogram, the familiar g. And the curve starts at minus 62.6 megajoules per kilogram: the energy needed to lift each kilogram free of the Earth.', note: 'Surface: g = 9.81 N/kg, φ = −62.6 MJ/kg' }
    ] },
  { after: 2, sim: 'orbit', title: 'Kepler’s third law: wider orbits, much longer years', steps: [
      { do: [{ set: { 'Orbit radius': 1 } }], say: 'This planet is on the Earth’s orbit, one astronomical unit from its star. The readout shows 29.8 kilometres per second and a period of 1.00 years.', note: 'r = 1 AU: v = 29.8 km/s, T = 1.00 year' },
      { say: 'The orange arrow is gravity, always pointing at the star; the blue arrow is the velocity. Gravity acts at right angles to the motion, so it bends the path into a circle without speeding the planet up.', note: 'Gravity ⊥ velocity: it turns the planet, never speeds it up' },
      { say: 'Before I move the planet out to 4 astronomical units, predict: how many times longer will its year be?', note: 'Predict: T at 4 AU?' },
      { do: [{ set: { 'Orbit radius': 4 } }], wait: 3, say: 'Watch how slowly it crawls. The speed has halved, to 14.9 kilometres per second: gravity out here is 16 times weaker, and v squared equals G M over r, so four times the radius means half the speed.', note: 'v = √(GM/r): 4 × r → ½ v = 14.9 km/s' },
      { say: 'Now the year. The path is 4 times longer and the planet goes at half the speed, so one lap takes 8 times as long: 8.00 years, in the readout.', note: '4 × the distance at ½ the speed → 8 × the time' },
      { say: 'That is Kepler’s third law: the period squared is proportional to the radius cubed. 4 cubed is 64, and the square root of 64 is 8. The planet’s own mass never came into it; it cancelled.', note: 'T² ∝ r³: 4³ = 64, √64 = 8' },
      { do: [{ set: { 'Orbit radius': 0.4 } }], wait: 2, say: 'Move it in to 0.4 astronomical units, close to Mercury’s orbit. It races round at 47.1 kilometres per second, and its year is only 0.25 of ours.', note: 'r = 0.4 AU: v = 47.1 km/s, T = 0.25 years' }
    ] }
];
