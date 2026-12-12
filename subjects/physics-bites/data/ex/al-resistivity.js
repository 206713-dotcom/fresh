(window.PB_EX = window.PB_EX || {})['al-resistivity'] = { sec: [
  { ex: [
    'A resistor with 6.0 V across it and 0.020 A through it has a resistance of 300 Ω. If doubling the voltage to 12.0 V doubles the current to 0.040 A, it is ohmic.',
    'A diode passing 20 mA at 0.70 V has R = 0.70 ÷ 0.020 = 35 Ω at that point, but a little more voltage would make the current shoot up, so its resistance is not fixed.',
    'Always find R from V divided by I at the point, not from the gradient of the graph.'
  ], leg: [
    { s: '<i>R</i>', m: 'the resistance', u: 'Ω', us: 'ohms' },
    { s: '<i>V</i>', m: 'the potential difference across the component', u: 'V', us: 'volts' },
    { s: '<i>I</i>', m: 'the current through it', u: 'A', us: 'amps' }
  ] },
  { ex: [
    'To make a 20 Ω heating element from nichrome wire 0.50 mm in diameter, you need L = RA ÷ ρ = 20 × 1.96 × 10⁻⁷ ÷ 1.1 × 10⁻⁶, about 3.6 m of wire.',
    'Double the length and the resistance doubles; double the diameter and the area becomes four times larger, so the resistance falls to a quarter.',
    'The unit of resistivity is the ohm metre, not ohms per metre: it describes the material, not a piece of it.'
  ], leg: [
    { s: '<i>R</i>', m: 'the resistance of the wire', u: 'Ω', us: 'ohms' },
    { s: 'ρ', m: 'the resistivity of the material', u: 'Ω m', us: 'ohm metres' },
    { s: '<i>L</i>', m: 'the length of the wire', u: 'm', us: 'metres' },
    { s: '<i>A</i>', m: 'the cross-sectional area', u: 'm²', us: 'square metres' }
  ] },
  { ex: [
    'A fixed resistor at steady temperature gives a straight line through the origin. A filament lamp’s line bends over towards the voltage axis, because the hotter filament lets less extra current through for each extra volt.',
    'A silicon diode passes almost no current until the forward voltage reaches about 0.6 V, then the current rises steeply; in reverse it passes practically none.',
    'An NTC thermistor curves the other way from a lamp: as current warms it, its resistance falls and the current rises faster than the voltage.'
  ] },
  { ex: [
    'Picture the electrons as people walking through a crowd: when the crowd jostles harder, they bump into it more often and get through more slowly.',
    'At about 0.4% per kelvin, the copper winding of a motor that warms from 20 °C to 60 °C gains about 16% in resistance.',
    'This rise is exactly why a filament lamp’s I–V graph curves: every extra volt heats the filament and raises its resistance.'
  ] },
  { ex: [
    'A typical LDR might be about 1 MΩ in darkness and only a few hundred ohms in bright light.',
    'A common NTC thermistor is 10 kΩ at 25 °C and falls to about 1 kΩ near 85 °C.',
    'Both are made from semiconductors, where extra light or heat frees many more charge carriers; in a metal the number of carriers is fixed, so it cannot behave like this.'
  ] }
] };
