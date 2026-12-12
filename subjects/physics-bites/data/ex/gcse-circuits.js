(window.PB_EX = window.PB_EX || {})['gcse-circuits'] = { sec: [
  { ex: [
    'A resistor with 6.0 V across it and 0.20 A through it has a resistance of 30 Ω. Double the voltage to 12 V and the current doubles to 0.40 A, so the resistance is still 30 Ω.',
    'A lamp behaves differently: it might pass 0.20 A at 2.0 V, which is 10 Ω, but only 0.30 A at 6.0 V, which is 20 Ω, because the hotter filament resists more.',
    'Work out resistance as V divided by I at one point on the graph, not from the slope of a curve. Hold a thermistor in your warm hand and you can watch its resistance fall on a meter.'
  ], leg: [
    { s: '<i>V</i>', m: 'the potential difference across the component', u: 'V', us: 'volts' },
    { s: '<i>I</i>', m: 'the current through it', u: 'A', us: 'amperes' },
    { s: '<i>R</i>', m: 'its resistance', u: 'Ω', us: 'ohms' }
  ] },
  { ex: [
    'Put 2.0 Ω, 3.0 Ω and 5.0 Ω in series on a 12 V battery. The total is 10 Ω, so 1.2 A flows through all three, and their voltages are 2.4 V, 3.6 V and 6.0 V, adding back up to 12 V.',
    'Two identical lamps in series glow equally brightly. The first one does not get more current, because current is not used up along the way.',
    'Adding another resistor in series raises the total resistance, so the current through every component falls.'
  ], leg: [
    { s: '<i>V</i>', m: 'the supply voltage across the whole chain', u: 'V', us: 'volts' },
    { s: '<i>I</i>', m: 'the current, the same through every part', u: 'A', us: 'amperes' },
    { s: '<i>R</i><sub>1</sub>', m: 'the resistance of the first resistor', u: 'Ω', us: 'ohms' },
    { s: '<i>R</i><sub>2</sub>', m: 'the resistance of the second resistor', u: 'Ω', us: 'ohms' },
    { s: '<i>R</i><sub><span class="up">series</span></sub>', m: 'the total resistance in series', u: 'Ω', us: 'ohms' }
  ] },
  { ex: [
    'Put 6.0 Ω and 3.0 Ω in parallel on 6.0 V. The branches carry 1.0 A and 2.0 A, so 3.0 A leaves the battery, and the total resistance is 6.0 V divided by 3.0 A, which is 2.0 Ω.',
    'The common slip is to add the reciprocals and stop: one sixth plus one third is 0.5, and 0.5 Ω is wrong. Turn it over to get 2.0 Ω.',
    'A quick check is that the answer must be smaller than the smallest branch, here less than 3.0 Ω.'
  ], leg: [
    { s: '<i>I</i>', m: 'the total current from the supply', u: 'A', us: 'amperes' },
    { s: '<i>V</i>', m: 'the voltage across each branch', u: 'V', us: 'volts' },
    { s: '<i>R</i><sub>1</sub>', m: 'the resistance of the first branch', u: 'Ω', us: 'ohms' },
    { s: '<i>R</i><sub>2</sub>', m: 'the resistance of the second branch', u: 'Ω', us: 'ohms' },
    { s: '<i>R</i><sub><span class="up">parallel</span></sub>', m: 'the total resistance of the parallel group', u: 'Ω', us: 'ohms' }
  ] },
  { ex: [
    'A current of 2.0 A through a 5.0 Ω resistor gives P = 2.0<sup>2</sup> × 5.0 = 20 W. Check with P = VI: the voltage is 10 V, and 10 × 2.0 is also 20 W.',
    'Because the current is squared, doubling the current through a wire makes it heat up four times as fast. That is why power lines carry small currents at high voltage.',
    'Do not forget to square: using 2.0 instead of 4.0 in this example would give half the true power.'
  ], leg: [
    { s: '<i>P</i>', m: 'the power, the energy transferred each second', u: 'W', us: 'watts' },
    { s: '<i>V</i>', m: 'the voltage across the resistor', u: 'V', us: 'volts' },
    { s: '<i>I</i>', m: 'the current through it', u: 'A', us: 'amperes' },
    { s: '<i>R</i>', m: 'its resistance', u: 'Ω', us: 'ohms' }
  ] },
  { ex: [
    'Put a 10 kΩ resistor in series with an LDR on a 9.0 V supply. In the dark the LDR might be 90 kΩ, so it takes 8.1 V. In bright light it drops to 1 kΩ and takes only about 0.82 V.',
    'So the voltage across the LDR is high when it is dark, and that high output can switch on a street light.',
    'The mistake to avoid is mixing up which resistor goes on top of the fraction: R<sub>2</sub> is always the one the output is taken across.'
  ], leg: [
    { s: '<i>V</i><sub><span class="up">out</span></sub>', m: 'the output voltage, across R<sub>2</sub>', u: 'V', us: 'volts' },
    { s: '<i>V</i><sub><span class="up">in</span></sub>', m: 'the input or supply voltage', u: 'V', us: 'volts' },
    { s: '<i>R</i><sub>2</sub>', m: 'the resistor the output is taken across', u: 'Ω', us: 'ohms' },
    { s: '<i>R</i><sub>1</sub>', m: 'the other resistor in the chain', u: 'Ω', us: 'ohms' }
  ] },
  { ex: [
    'A 2000 W kettle on 230 V draws about 8.7 A, so it needs a 13 A fuse. A 60 W lamp draws only about 0.26 A, so a 3 A fuse is enough.',
    'Because the sockets are in parallel, a lamp that blows does not switch off the fridge or the television.',
    'A glowing 60 W lamp has a resistance of about 880 Ω, but cold it may be near 88 Ω, so at the moment you switch it on it draws about 2.6 A, ten times its normal current.'
  ] }
] };
