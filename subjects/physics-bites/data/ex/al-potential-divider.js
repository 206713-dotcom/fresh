(window.PB_EX = window.PB_EX || {})['al-potential-divider'] = { sec: [
  { ex: [
    'With 4.7 kΩ and 2.2 kΩ in series across 12 V, the output across the 2.2 kΩ resistor is 12 × 2.2 ÷ 6.9 = 3.8 V.',
    'Only the ratio matters: 47 kΩ and 22 kΩ would give the same 3.8 V, just with a smaller current.',
    'Put the resistor you take the output across on top of the fraction; using the other one gives the remaining 8.2 V instead.'
  ], leg: [
    { s: '<i>V</i><sub><span class="up">out</span></sub>', m: 'the output p.d. across R₂', u: 'V', us: 'volts' },
    { s: '<i>V</i><sub><span class="up">in</span></sub>', m: 'the supply p.d. across both resistors', u: 'V', us: 'volts' },
    { s: '<i>R</i><sub>2</sub>', m: 'the resistor the output is taken across', u: 'Ω', us: 'ohms' },
    { s: '<i>R</i><sub>1</sub>', m: 'the other resistor', u: 'Ω', us: 'ohms' },
    { s: '<i>V</i><sub>1</sub>', m: 'the p.d. across R₁', u: 'V', us: 'volts' },
    { s: '<i>V</i><sub>2</sub>', m: 'the p.d. across R₂', u: 'V', us: 'volts' }
  ] },
  { ex: [
    'Put an NTC thermistor in series with a fixed 5.0 kΩ resistor on 6.0 V, and take the output across the fixed resistor. If the thermistor is 15 kΩ when cold, the output is 1.5 V; when it warms to 5.0 kΩ, the output rises to 3.0 V.',
    'Swap the two components and the output falls as it warms instead, which suits a circuit that switches a heater on in the cold.',
    'The volume knob on many amplifiers is a sliding contact on a resistance track, used as a potential divider.'
  ] },
  { ex: [
    'Two 10 kΩ resistors on 10 V give 5.0 V. Connect a voltmeter of only 10 kΩ across one of them, and that part drops to 5.0 kΩ, so the reading is just 3.3 V.',
    'A voltmeter of 1 MΩ changes things far less: the reading is 4.98 V, about half a percent low.',
    'So a voltmeter, or any load, should have a resistance much larger than the part of the divider it is connected across.'
  ] },
  { ex: [
    'If the driver cell keeps 2.00 V across a 1.00 m wire, each metre gives 2.00 V, so a cell that balances at 0.745 m has an e.m.f. of 1.49 V.',
    'A voltmeter across the same cell would draw a little current and read slightly less, its terminal p.d.; at balance no current flows, so there are no lost volts.',
    'The driver cell must have a larger e.m.f. than the cell being tested, or there is no balance point on the wire.'
  ], leg: [
    { s: '<i>E</i><sub>1</sub>', m: 'the e.m.f. of the first cell', u: 'V', us: 'volts' },
    { s: '<i>E</i><sub>2</sub>', m: 'the e.m.f. of the second cell', u: 'V', us: 'volts' },
    { s: '<i>l</i><sub>1</sub>', m: 'the balance length for the first cell', u: 'm', us: 'metres' },
    { s: '<i>l</i><sub>2</sub>', m: 'the balance length for the second cell', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'An old beam balance works the same way: it compares two masses by adjusting until the pointer sits in the middle, and no calibrated spring is needed.',
    'In a Wheatstone bridge, four resistors are joined in a diamond with a meter across the middle. With 100 Ω and 200 Ω on one side and 150 Ω on the other, the meter reads zero when the fourth resistor is 300 Ω, because the two ratios match.'
  ] }
] };
