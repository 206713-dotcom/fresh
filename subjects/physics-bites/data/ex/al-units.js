(window.PB_EX = window.PB_EX || {})['al-units'] = { sec: [
  { ex: [
    'To find the base units of any unit, go back to an equation that defines it. The pascal is a newton per square metre, so it is kg m s⁻² divided by m², which is kg m⁻¹ s⁻².',
    'Use the same idea to test an equation. In v² = u² + 2as every term comes out in m² s⁻², because a times s is m s⁻² times m.',
    'If one term came out in m s⁻¹ instead, you would know at once that the equation is wrong, before trying a single number.'
  ], leg: [
    { s: '<i>F</i>', m: 'a force, with square brackets meaning its base units', u: 'N', us: 'newtons' },
    { s: '<i>E</i>', m: 'an energy', u: 'J', us: 'joules' },
    { s: '<i>P</i>', m: 'a power', u: 'W', us: 'watts' }
  ] },
  { ex: [
    'Estimates let you check an answer in your head. A 2 kW kettle running for three minutes uses 2000 × 180 = 360 000 J, close to the 336 000 J needed to heat a litre of water by 80 °C, so both numbers are believable.',
    'Prefixes on squared and cubed units catch many students out. One millimetre is 10⁻³ m, but one square millimetre is 10⁻⁶ m², and one cubic centimetre is 10⁻⁶ m³.',
    'So a wire of cross-section 0.50 mm² has an area of 5.0 × 10⁻⁷ m², not 5.0 × 10⁻⁴ m².'
  ] },
  { ex: [
    'Suppose a micrometer reads 0.02 mm when its jaws are closed. Every diameter you measure is then 0.02 mm too big, and averaging ten readings gives the same wrong answer: you must subtract the zero error.',
    'Reaction time is different, because it makes a stopwatch reading sometimes too long and sometimes too short. Timing 20 swings of a pendulum that lasts 1.5 s, instead of one swing, shrinks a 0.2 s timing error to under 1% of the reading.',
    'Think of darts: a tight cluster off to one side is precise but not accurate, while darts spread evenly around the bullseye are accurate on average but not precise.'
  ] },
  { ex: [
    'For a kinetic energy E = ½mv² with m known to 2% and v to 3%, the uncertainty in E is 2% + 2 × 3% = 8%, because v is squared and the ½ has no uncertainty.',
    'Dividing does not subtract uncertainties: a quantity on the bottom of a fraction still adds its percentage, as c does here.',
    'Subtracting is the dangerous case. Two lengths of 50.0 ± 0.1 cm and 48.0 ± 0.1 cm are each known to 0.2%, but their difference, 2.0 ± 0.2 cm, is uncertain by 10%.'
  ], leg: [
    { s: '<i>y</i>', m: 'the quantity calculated from the others', u: '', us: '' },
    { s: '<i>a</i>', m: 'a measured quantity on the top of the fraction', u: '', us: '' },
    { s: '<i>b</i>', m: 'a measured quantity that is squared', u: '', us: '' },
    { s: '<i>c</i>', m: 'a measured quantity on the bottom of the fraction', u: '', us: '' },
    { s: 'Δ<i>y</i>', m: 'the absolute uncertainty in y', u: '', us: '' },
    { s: 'Δ<i>a</i>, Δ<i>b</i>, Δ<i>c</i>', m: 'the absolute uncertainties in a, b and c', u: '', us: '' }
  ] },
  { ex: [
    'Pull a sledge with 50 N along a rope at 30° above the ground. The part that pulls it forwards is 50 cos 30° = 43.3 N, and the part that lifts it is 50 sin 30° = 25.0 N, which reduces how hard it presses on the snow.',
    'Cosine goes with the component next to the angle and sine with the one opposite it. If the angle is measured from the vertical instead, the two swap, which is a very common slip.',
    'To subtract a vector, reverse it and add: a ball arriving at 5 m/s and leaving at 5 m/s the other way has changed its velocity by 10 m/s, not zero.'
  ], leg: [
    { s: '<i>F</i><sub><i>x</i></sub>', m: 'the component of the force along the x-axis', u: 'N', us: 'newtons' },
    { s: '<i>F</i>', m: 'the size of the whole force', u: 'N', us: 'newtons' },
    { s: 'θ', m: 'the angle between the force and the x-axis', u: '°', us: 'degrees' },
    { s: '<i>F</i><sub><i>y</i></sub>', m: 'the component of the force at right angles to the x-axis', u: 'N', us: 'newtons' }
  ] }
] };
