(window.PB_EX = window.PB_EX || {})['al-capacitors'] = { sec: [
  { ex: [
    'Two metal plates 10 cm by 10 cm, 1.0 mm apart in air, have a capacitance of only about 89 pF.',
    'To reach 1 F with the same 1 mm air gap, the plates would have to be about 10.6 km square, which is why real capacitors use thin, rolled-up layers and dielectrics.',
    'Q is the charge on one plate: the other carries −Q, so the capacitor as a whole stays neutral.'
  ], leg: [
    { s: '<i>C</i>', m: 'the capacitance', u: 'F', us: 'farads' },
    { s: '<i>Q</i>', m: 'the charge on one plate', u: 'C', us: 'coulombs' },
    { s: '<i>V</i>', m: 'the potential difference across the plates', u: 'V', us: 'volts' },
    { s: 'ε<sub>0</sub>', m: 'the permittivity of free space', u: 'F/m', us: 'farads per metre' },
    { s: 'ε<sub><i>r</i></sub>', m: 'the relative permittivity of the material between the plates', u: '', us: '' },
    { s: '<i>A</i>', m: 'the area of overlap of the plates', u: 'm²', us: 'square metres' },
    { s: '<i>d</i>', m: 'the separation of the plates', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'Charging a 1000 μF capacitor to 12 V moves 0.012 C, so the battery supplies 0.144 J, but the capacitor ends up storing only 0.072 J.',
    'Because energy depends on V², charging the same capacitor to twice the voltage stores four times the energy.',
    'The early charge went on when the voltage was low, so it took little work, and only the last bit was pushed against the full 12 V: that is where the half comes from.'
  ], leg: [
    { s: '<i>W</i>', m: 'the energy stored', u: 'J', us: 'joules' },
    { s: '<i>Q</i>', m: 'the charge on the capacitor', u: 'C', us: 'coulombs' },
    { s: '<i>V</i>', m: 'the potential difference across it', u: 'V', us: 'volts' },
    { s: '<i>C</i>', m: 'the capacitance', u: 'F', us: 'farads' }
  ] },
  { ex: [
    'A 2200 μF capacitor discharging through 1.0 kΩ has RC = 2.2 s: its voltage halves every 1.5 s, and after 10 s only about 1% is left.',
    'The time constant is the time to fall to 37%, not to half; the half-life is shorter, about 0.69 of RC.',
    'Plotting ln V against t gives a straight line of gradient −1/RC, which is the reliable way to find RC from experimental readings.'
  ], leg: [
    { s: '<i>Q</i>', m: 'the charge left at time t', u: 'C', us: 'coulombs' },
    { s: '<i>Q</i><sub>0</sub>', m: 'the charge at the start; V₀ and I₀ are the starting p.d. and current in the same way', u: 'C', us: 'coulombs' },
    { s: '<i>t</i>', m: 'the time since the discharge began', u: 's', us: 'seconds' },
    { s: '<i>R</i>', m: 'the resistance it discharges through', u: 'Ω', us: 'ohms' },
    { s: '<i>C</i>', m: 'the capacitance', u: 'F', us: 'farads' },
    { s: '<i>V</i>', m: 'the p.d. across the capacitor at time t', u: 'V', us: 'volts' },
    { s: '<i>t</i><sub>1/2</sub>', m: 'the time for the charge, p.d. or current to halve', u: 's', us: 'seconds' }
  ] },
  { ex: [
    'Charging a 100 μF capacitor from 6.0 V through 47 kΩ, the current starts at 0.13 mA and RC is 4.7 s.',
    'After one time constant the capacitor is at 3.8 V, which is 63% of the supply, and after five time constants it is at 5.96 V, close enough to full.',
    'Students often say 37% for charging: the capacitor voltage reaches 63% after RC, while it is the current that has fallen to 37%.'
  ], leg: [
    { s: '<i>V</i><sub><i>C</i></sub>', m: 'the p.d. across the capacitor', u: 'V', us: 'volts' },
    { s: '<i>V</i><sub>0</sub>', m: 'the e.m.f. of the charging supply', u: 'V', us: 'volts' },
    { s: '<i>t</i>', m: 'the time since charging began', u: 's', us: 'seconds' },
    { s: '<i>R</i>', m: 'the resistance in series', u: 'Ω', us: 'ohms' },
    { s: '<i>C</i>', m: 'the capacitance', u: 'F', us: 'farads' },
    { s: '<i>I</i>', m: 'the charging current', u: 'A', us: 'amperes' }
  ] },
  { ex: [
    'A 100 μF and a 50 μF capacitor give 150 μF in parallel but only 33 μF in series, less than the smaller one alone.',
    'In series on a 9.0 V supply both carry the same 3.0 × 10⁻⁴ C, so the 100 μF capacitor has 3.0 V across it and the 50 μF capacitor has 6.0 V.',
    'The smaller capacitor takes the larger share of the voltage, the opposite of resistors in series.'
  ], leg: [
    { s: '<i>C</i><sub>∥</sub>', m: 'the total capacitance in parallel', u: 'F', us: 'farads' },
    { s: '<i>C</i><sub>1</sub>', m: 'the first capacitance', u: 'F', us: 'farads' },
    { s: '<i>C</i><sub>2</sub>', m: 'the second capacitance', u: 'F', us: 'farads' },
    { s: '<i>C</i><sub>series</sub>', m: 'the total capacitance in series', u: 'F', us: 'farads' }
  ] },
  { ex: [
    'A camera flash charges its capacitor over a few seconds from a small battery, then dumps the energy into the lamp in about a millisecond, a power far beyond what the battery could give.',
    'A 3000 F supercapacitor at 2.7 V stores about 11 kJ and, unlike a battery, can take or give it in seconds, so buses and trams use them to catch braking energy.',
    'In timing circuits, choosing R and C sets a delay: a 100 μF capacitor and a 100 kΩ resistor give a time constant of 10 s.'
  ] }
] };
