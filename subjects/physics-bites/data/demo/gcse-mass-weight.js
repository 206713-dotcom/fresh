(window.PB_DEMO = window.PB_DEMO || {})['gcse-mass-weight'] = [
  { after: 0, sim: 'plot', title: 'The same mass on Earth, the Moon and Jupiter', spec: {
      x: [0, 100], y: [0, 1300], xl: 'mass m (kg)', yl: 'weight W (N)',
      params: [{ n: 'g', label: 'Gravitational field strength g', min: 1, max: 25, step: 0.1, v: 9.8, unit: 'N/kg' }],
      curves: [{ f: 'g*x', c: 'blue', label: 'W = mg' }],
      marks: [{ x: '50', label: '50 kg student', c: 'yellow' }],
      dots: [{ x: '50', y: '50*g' }],
      read: [{ label: 'Weight of the 50 kg student', f: '50*g', unit: 'N', d: 0 }],
      ghost: true },
    steps: [
      { say: 'This line shows weight against mass on Earth, where g is 9.8 newtons on every kilogram. The slope of the line is g.', note: 'On Earth: g = 9.8 N/kg, the slope of the line' },
      { say: 'Find the 50 kilogram student. Her weight is 50 times 9.8, which is 490 newtons: the pull of the Earth on her.', note: 'W = 50 × 9.8 = 490 N' },
      { say: 'Predict: when she lands on the Moon, what changes, her mass, her weight, or both?', note: 'Predict: what changes on the Moon?' },
      { do: [{ set: { 'Gravitational': 1.6 } }], say: 'On the Moon, g is only 1.6 newtons per kilogram, so the line is much flatter. Her weight drops to 80 newtons.', note: 'Moon: W = 50 × 1.6 = 80 N' },
      { say: 'But the dot has not moved sideways: she is still 50 kilograms. She is made of exactly the same matter; the Moon just pulls on each kilogram more weakly.', note: 'Mass is still 50 kg: only the pull changed' },
      { do: [{ set: { 'Gravitational': 25 } }], say: 'On Jupiter, g is about 25 newtons per kilogram. The same 50 kilograms now weighs 1250 newtons, more than two and a half times her weight on Earth.', note: 'Jupiter: W = 50 × 25 = 1250 N' },
      { say: 'The faint dashed line is Earth for comparison. Mass stays the same everywhere; weight depends on where you are.', note: 'Mass: same everywhere · weight: depends on g' }
    ] },
  { after: 1, sim: 'plot', title: 'Why heavy and light things fall together', spec: {
      x: [0, 3], y: [0, 30], xl: 'time falling t (s)', yl: 'speed v (m/s)',
      params: [{ n: 'm', label: 'Mass of the ball', min: 0.5, max: 5, step: 0.5, v: 0.5, unit: 'kg' },
               { n: 'g', label: 'Field strength g', min: 1.6, max: 25, step: 0.1, v: 9.8, unit: 'N/kg' }],
      curves: [{ f: '(m*g/m)*x', c: 'blue', label: 'speed of the falling ball (no air)' }],
      read: [{ label: 'Weight', f: 'm*g', unit: 'N', d: 1 }, { label: 'Acceleration = weight ÷ mass', f: 'm*g/m', unit: 'm/s²', d: 1 }],
      trace: 0, ghost: true, xn: 't', xu: 's', yn: 'v', yu: 'm/s' },
    steps: [
      { say: 'A 0.5 kilogram football is dropped, with no air resistance. The line shows its speed as it falls. Its weight, in the readout, is 4.9 newtons.', note: 'Football: m = 0.5 kg, W = 4.9 N' },
      { say: 'Its acceleration is its weight divided by its mass: 4.9 divided by 0.5 is 9.8 metres per second squared. It gains 9.8 metres per second every second.', note: 'a = W ÷ m = 4.9 ÷ 0.5 = 9.8 m/s²' },
      { say: 'Predict: swap it for a 5 kilogram bowling ball, ten times heavier. Will its line be steeper?', note: 'Predict: 10 times the mass?' },
      { do: [{ set: { 'Mass of the ball': 5 } }], wait: 1, say: 'The line does not move at all. The weight is now 49 newtons, ten times more, but there is also ten times as much mass to speed up.', note: 'W = 49 N, but m = 5 kg: a = 49 ÷ 5 = 9.8 m/s²' },
      { say: 'Ten times the pull on ten times the mass gives the same acceleration. That is why g, in newtons per kilogram, is also the acceleration of free fall in metres per second squared.', note: 'g = 9.8 N/kg = 9.8 m/s² for every object' },
      { do: [{ set: { 'Field strength': 1.6 } }], say: 'On the Moon, g is 1.6, so every falling object gains only 1.6 metres per second each second. The line is much flatter: after 3 seconds it is going under 5 metres per second.', note: 'Moon: a = 1.6 m/s² → 4.8 m/s after 3 s' }
    ] },
  { after: 4, sim: 'plot', title: 'Density decides: float or sink?', spec: {
      x: [0, 120], y: [0, 300], xl: 'volume V (cm³)', yl: 'mass m (g)',
      params: [{ n: 'r', label: 'Density of the object', min: 0.3, max: 3, step: 0.1, v: 2.7, unit: 'g/cm³' }],
      curves: [{ f: 'x', c: 'blue', dash: true, label: 'water, 1.0 g/cm³' }, { f: 'r*x', c: 'orange', label: 'the object' }],
      dots: [{ x: '100', y: '100*r', label: '100 cm³ of the object' }],
      read: [{ label: 'Mass of 100 cm³ of the object', f: '100*r', unit: 'g', d: 0 }, { label: '100 cm³ of water', f: '100', unit: 'g', d: 0 }] },
    steps: [
      { say: 'Each line shows mass against volume. The steeper the line, the more mass is packed into each cubic centimetre: the slope is the density.', note: 'Slope of the m–V line = density ρ = m ÷ V' },
      { say: 'The dashed blue line is water: 100 cubic centimetres have a mass of 100 grams, so its density is 1 gram per cubic centimetre.', note: 'Water: 100 g ÷ 100 cm³ = 1.0 g/cm³' },
      { say: 'The orange line is a block of aluminium, 2.7 grams per cubic centimetre: 100 cubic centimetres of it have a mass of 270 grams. Predict: will it float in water?', note: 'Aluminium: 270 g ÷ 100 cm³ = 2.7 g/cm³. Float?' },
      { say: 'It sinks. Its line lies above the water line: every cubic centimetre of it has more mass than the water it pushes aside, so it is denser than water.', note: 'Line above water’s → denser → sinks' },
      { do: [{ set: { 'Density': 0.9 } }], say: 'Now make the object from something less dense, 0.9 grams per cubic centimetre, close to cooking oil. Its line drops below the water line, so it floats.', note: 'ρ = 0.9 g/cm³: line below water’s → floats' },
      { do: [{ set: { 'Density': 0.5 } }], say: 'A steel ship works the same way. Steel alone would be far above the water line, but the hull holds a lot of air, so the average density of steel plus air can be well below water.', note: 'Ship: steel + air inside → average ρ below 1.0' }
    ] }
];
