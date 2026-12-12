(window.PB_EX = window.PB_EX || {})['al-astro'] = { sec: [
  { ex: [
    'Mars is about 1.52 times as far from the Sun as the Earth, so it receives 1360 ÷ 1.52², about 590 W/m², less than half the sunlight we get.',
    'Doubling the distance spreads the same power over four times the area, so the flux drops to a quarter.',
    'Luminosity belongs to the star and never changes with distance; flux is what arrives at the observer.'
  ], leg: [
    { s: '<i>F</i>', m: 'the radiant flux intensity received', u: 'W/m²', us: 'watts per square metre' },
    { s: '<i>L</i>', m: 'the luminosity of the star', u: 'W', us: 'watts' },
    { s: '<i>d</i>', m: 'the distance from the star', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'If two type Ia supernovae have the same peak luminosity and one looks 100 times fainter, it is 10 times further away.',
    'A type Ia supernova peaks at about 10³⁶ W, so one measured at a flux of 1.0 × 10⁻¹⁵ W/m² is about 9 × 10²⁴ m away, close to 300 megaparsecs.',
    'For Cepheids, a star that pulses with a longer period is more luminous, so timing its brightness changes tells you its luminosity without knowing how far away it is.'
  ] },
  { ex: [
    'Your body, at about 310 K, radiates most strongly at about 9.4 μm, in the infrared, which is the band thermal cameras are built to see.',
    'A blue-white star at 12 000 K peaks at about 240 nm, in the ultraviolet, even though it looks blue-white to us.',
    'The constant is in metre kelvin, so λ_max comes out in metres: 9.4 × 10⁻⁶ m is 9.4 μm.'
  ], leg: [
    { s: 'λ<sub>max</sub>', m: 'the wavelength at which the emission peaks', u: 'm', us: 'metres' },
    { s: '<i>T</i>', m: 'the thermodynamic temperature of the surface', u: 'K', us: 'kelvin' }
  ] },
  { ex: [
    'With the Sun’s radius, 6.96 × 10⁸ m, and surface temperature, 5800 K, the formula gives a luminosity of about 3.9 × 10²⁶ W, matching the measured value.',
    'Because of the fourth power, a star twice as hot as another of the same size gives out sixteen times the power.',
    'To find a radius, rearrange to r = √(L/4πσT⁴), and remember to raise T to the fourth power before multiplying by σ.'
  ], leg: [
    { s: '<i>L</i>', m: 'the luminosity of the star', u: 'W', us: 'watts' },
    { s: '<i>r</i>', m: 'the radius of the star', u: 'm', us: 'metres' },
    { s: 'σ', m: 'the Stefan–Boltzmann constant, 5.67 × 10⁻⁸', u: 'W m⁻² K⁻⁴', us: 'watts per square metre per kelvin to the fourth' },
    { s: '<i>T</i>', m: 'the surface temperature', u: 'K', us: 'kelvin' }
  ] },
  { ex: [
    'A star 10 000 times as luminous as the Sun but only half as hot must have a radius 100 × 4 = 400 times the Sun’s, because r is proportional to √L divided by T².',
    'A star four times as hot as the Sun but only 1% as luminous has a radius 0.1 ÷ 16, a hundred-and-sixtieth of the Sun’s, about 4400 km, smaller than the Earth.',
    'So on a plot of luminosity against temperature, the giants sit at the top right and the white dwarfs at the bottom left.'
  ] }
] };
