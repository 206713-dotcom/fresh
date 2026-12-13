(window.PB_EX = window.PB_EX || {})['al-ideal-gas'] = { sec: [
  { ex: [
    'One mole of any ideal gas at 0 °C and atmospheric pressure, 101 kPa, takes up 0.0224 m³, which is 22.4 litres, whatever the gas is.',
    'Forgetting to convert to kelvin is the classic error: at 27 °C, T is 300 K, and putting in 27 would make the calculated pressure about eleven times too small.',
    'Volumes must be in cubic metres, so 500 cm³ is 5.0 × 10⁻⁴ m³ and 2.0 litres is 2.0 × 10⁻³ m³.'
  ], leg: [
    { s: '<i>p</i>', m: 'the pressure of the gas', u: 'Pa', us: 'pascals' },
    { s: '<i>V</i>', m: 'the volume of the gas', u: 'm³', us: 'cubic metres' },
    { s: '<i>n</i>', m: 'the amount of gas', u: 'mol', us: 'moles' },
    { s: '<i>R</i>', m: 'the molar gas constant, 8.31', u: 'J mol⁻¹ K⁻¹', us: 'joules per mole per kelvin' },
    { s: '<i>T</i>', m: 'the thermodynamic temperature', u: 'K', us: 'kelvin' },
    { s: '<i>N</i>', m: 'the number of molecules', u: '', us: '' },
    { s: '<i>k</i>', m: 'the Boltzmann constant, 1.38 × 10⁻²³', u: 'J/K', us: 'joules per kelvin' }
  ] },
  { ex: [
    'Since Nm/V is the density ρ, the equation can be written p = ⅓ρ⟨c²⟩: air at 100 kPa with a density of 1.2 kg/m³ gives a root-mean-square speed of 500 m/s.',
    'A single nitrogen molecule hitting a wall head-on at 500 m/s hands it only 4.7 × 10⁻²³ kg m/s of momentum, but so many hit every second that the result is a steady push.',
    'The factor of one third appears because a molecule moving in a random direction has, on average, only a third of its c² in the direction towards any one wall.'
  ], leg: [
    { s: '<i>p</i>', m: 'the pressure of the gas', u: 'Pa', us: 'pascals' },
    { s: '<i>V</i>', m: 'the volume of the container', u: 'm³', us: 'cubic metres' },
    { s: '<i>N</i>', m: 'the number of molecules', u: '', us: '' },
    { s: '<i>m</i>', m: 'the mass of one molecule', u: 'kg', us: 'kilograms' },
    { s: '⟨<i>c</i><sup>2</sup>⟩', m: 'the mean of the squared speeds of the molecules', u: 'm²/s²', us: 'metres squared per second squared' }
  ] },
  { ex: [
    'At 300 K every gas molecule has, on average, 6.2 × 10⁻²¹ J of kinetic energy, so hydrogen molecules, sixteen times lighter than oxygen, move four times faster: about 1930 m/s against 480 m/s.',
    'Doubling the kelvin temperature doubles the average kinetic energy but raises the root-mean-square speed only by a factor of √2, about 1.41.',
    'Warming a gas from 20 °C to 40 °C raises the average kinetic energy by only about 7%, not 100%, because what matters is 293 K going to 313 K.'
  ], leg: [
    { s: '<i>m</i>', m: 'the mass of one molecule', u: 'kg', us: 'kilograms' },
    { s: '⟨<i>c</i><sup>2</sup>⟩', m: 'the mean square speed of the molecules', u: 'm²/s²', us: 'metres squared per second squared' },
    { s: '<i>k</i>', m: 'the Boltzmann constant', u: 'J/K', us: 'joules per kelvin' },
    { s: '<i>T</i>', m: 'the thermodynamic temperature', u: 'K', us: 'kelvin' },
    { s: '<i>c</i><sub>rms</sub>', m: 'the root-mean-square speed', u: 'm/s', us: 'metres per second' }
  ] },
  { ex: [
    'A cylinder holding 10 mol of helium at 300 K has an internal energy of about 37 kJ, all of it in the motion of its atoms.',
    'Squeeze the helium into half the volume while keeping it at 300 K and its internal energy does not change at all, because U depends on n and T only, not on the pressure or volume.',
    'Air holds more energy than this at the same temperature, because its two-atom molecules also spin, and the formula with three halves applies only to single atoms such as helium, neon and argon.'
  ] },
  { ex: [
    'In room air, each molecule has on average a cube about 3.5 nm across to itself, while the molecule is only about 0.3 nm wide, so the molecules themselves fill less than a tenth of one per cent of the space.',
    'If collisions were not perfectly elastic, a sealed gas would lose kinetic energy with every bounce and cool down on its own, which a gas in an insulated box never does.',
    'Squeeze a gas hard or cool it a lot and the molecules come close enough to attract each other, so the pressure drops below the ideal value and eventually the gas turns into a liquid.'
  ] }
] };
