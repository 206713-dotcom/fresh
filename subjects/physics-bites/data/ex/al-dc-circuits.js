(window.PB_EX = window.PB_EX || {})['al-dc-circuits'] = { sec: [
  { ex: [
    'A 9.0 V battery gives each coulomb that passes through it 9.0 J. If a lamp in the circuit has 7.5 V across it, each coulomb turns 7.5 J into light and heat there, and the other 1.5 J is used elsewhere in the circuit.',
    'So e.m.f. is energy put in per coulomb and p.d. is energy taken out per coulomb, and both are measured in volts, joules per coulomb.',
    'Despite its name, an electromotive force is not a force at all.'
  ] },
  { ex: [
    'A car battery of e.m.f. 12.0 V with an internal resistance of 0.020 Ω loses 150 × 0.020 = 3.0 V inside itself when the starter motor draws 150 A, so only 9.0 V reaches the circuit, and the headlights dim while the engine turns over.',
    'With a voltmeter alone across the terminals, almost no current flows, so it reads very nearly the e.m.f.',
    'If the terminal p.d. falls from 1.50 V with no current to 1.20 V at 0.40 A, the internal resistance is 0.30 ÷ 0.40 = 0.75 Ω.'
  ], leg: [
    { s: '<i>E</i>', m: 'the e.m.f. of the source', u: 'V', us: 'volts' },
    { s: '<i>I</i>', m: 'the current', u: 'A', us: 'amps' },
    { s: '<i>R</i>', m: 'the external resistance', u: 'Ω', us: 'ohms' },
    { s: '<i>r</i>', m: 'the internal resistance', u: 'Ω', us: 'ohms' },
    { s: '<i>V</i>', m: 'the terminal potential difference', u: 'V', us: 'volts' }
  ] },
  { ex: [
    'Kirchhoff’s first law is conservation of charge: if 3.0 A flows into a junction and 1.2 A leaves along one branch, 1.8 A must leave along the other.',
    'His second law is conservation of energy: round any closed loop, the e.m.f.s add up to the sum of the p.d.s. With two lamps in series on a 6.0 V battery, if one has 2.5 V across it, the other has 3.5 V.',
    'When you go round a loop through a cell from its positive to its negative terminal, count its e.m.f. as negative.'
  ] },
  { ex: [
    '10 Ω and 40 Ω in series give 50 Ω. In parallel, 1/10 + 1/40 = 0.125, so the total is 1 ÷ 0.125 = 8.0 Ω, less than the smaller resistor alone.',
    'Forgetting that last step, and giving the answer as 0.125 Ω, is a very common mistake.',
    'Adding a branch in parallel always lowers the total resistance, because it gives the current another path. That is why appliances at home are in parallel: each gets the full mains voltage.'
  ], leg: [
    { s: '<i>R</i><sub><i>s</i></sub>', m: 'the total resistance in series', u: 'Ω', us: 'ohms' },
    { s: '<i>R</i><sub><i>i</i></sub>', m: 'each separate resistance', u: 'Ω', us: 'ohms' },
    { s: '<i>R</i><sub><i>p</i></sub>', m: 'the total resistance in parallel', u: 'Ω', us: 'ohms' }
  ] },
  { ex: [
    'A 12 V source with 3.0 Ω internal resistance, connected to a 3.0 Ω load, drives 2.0 A: 12 W in the load and 12 W wasted inside, an efficiency of only 50%.',
    'With a 9.0 Ω load instead, the current is 1.0 A, the load gets 9.0 W and the efficiency rises to 75%.',
    'A very small load draws a big current but has little p.d. across it, and a very large one has a big p.d. but little current, so the power is greatest in between.'
  ] }
] };
