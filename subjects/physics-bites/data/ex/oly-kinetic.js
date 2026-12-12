(window.PB_EX = window.PB_EX || {})['oly-kinetic'] = { sec: [
  { ex: [
    'Since <i>Nm</i>/<i>V</i> is the density, the formula says ⟨<i>c</i>²⟩ = 3<i>p</i>/ρ. For air at 10⁵ Pa and 1.2 kg/m³ that gives a root mean square speed of 500 m/s, found from a barometer and a pair of scales, with no molecule in sight.',
    'The two factors students drop are the 2 in the momentum change, because the molecule reverses rather than stops, and the one third, which shares ⟨<i>c</i>²⟩ between three directions.',
    'Leaving out either gives a speed that is wrong by a factor of about 1.4 or 1.7, which looks plausible and so is hard to spot.'
  ], leg: [
    { s: '<i>p</i>', m: 'the pressure of the gas', u: 'Pa', us: 'pascals' },
    { s: '<i>V</i>', m: 'the volume of the container', u: 'm³', us: 'cubic metres' },
    { s: '<i>N</i>', m: 'the number of molecules', u: '', us: '' },
    { s: '<i>m</i>', m: 'the mass of one molecule', u: 'kg', us: 'kilograms' },
    { s: '⟨<i>c</i><sup>2</sup>⟩', m: 'the mean of the squared molecular speeds', u: 'm²/s²', us: 'metres squared per second squared' }
  ] },
  { ex: [
    'Nitrogen at 300 K has a root mean square speed of about 517 m/s, faster than sound. Hydrogen, fourteen times lighter, moves at about 1930 m/s.',
    'In the thin, hot upper atmosphere, near 1000 K, hydrogen reaches about 3.5 km/s. That is more than a sixth of the escape speed of 11.2 km/s, enough for the fast tail of the Maxwell distribution to leak away over millions of years, which is why the Earth has kept so little free hydrogen.',
    'The classic slip is to put the molar mass in grams per mole into √(3<i>RT</i>/<i>M</i>), which makes the speed about 32 times too small. It must be in kilograms per mole.'
  ], leg: [
    { s: '<i>c</i><sub>rms</sub>', m: 'the root mean square speed of the molecules', u: 'm/s', us: 'metres per second' },
    { s: '<i>k</i>', m: 'the Boltzmann constant, 1.38 × 10⁻²³ J/K', u: 'J/K', us: 'joules per kelvin' },
    { s: '<i>T</i>', m: 'the absolute temperature', u: 'K', us: 'kelvin' },
    { s: '<i>m</i>', m: 'the mass of one molecule', u: 'kg', us: 'kilograms' },
    { s: '<i>R</i>', m: 'the molar gas constant, 8.31 J/(mol K)', u: 'J/(mol K)', us: 'joules per mole per kelvin' },
    { s: '<i>M</i>', m: 'the molar mass', u: 'kg/mol', us: 'kilograms per mole' }
  ] },
  { ex: [
    'Water vapour is a bent molecule, so it rotates about three axes: <i>f</i> is 6, <i>C</i><sub>V</sub> is 3<i>R</i> and γ is 4/3.',
    'The same counting works for a solid. Each atom vibrates in three directions, with kinetic and potential energy for each, so <i>f</i> is 6 and the molar heat capacity is about 3<i>R</i>, 24.9 J/(mol K). For copper, with a molar mass of 63.5 g/mol, that predicts 393 J/(kg K), close to the measured 385 J/(kg K).',
    'Hydrogen shows the quantum twist clearly: below about 80 K its rotations freeze out too, and its <i>C</i><sub>V</sub> falls to that of a monatomic gas.'
  ], leg: [
    { s: '<i>C</i><sub>V</sub>', m: 'the molar heat capacity at constant volume', u: 'J/(mol K)', us: 'joules per mole per kelvin' },
    { s: '<i>f</i>', m: 'the number of active degrees of freedom', u: '', us: '' },
    { s: '<i>R</i>', m: 'the molar gas constant', u: 'J/(mol K)', us: 'joules per mole per kelvin' },
    { s: '<i>C</i><sub>p</sub>', m: 'the molar heat capacity at constant pressure', u: 'J/(mol K)', us: 'joules per mole per kelvin' },
    { s: 'γ', m: 'the ratio of the two heat capacities', u: '', us: '' }
  ] },
  { ex: [
    'With λ about 7 × 10⁻⁸ m and a mean speed of about 470 m/s, a nitrogen molecule collides about 7 × 10⁹ times a second. In one second it travels 470 m, but its random walk takes it only about 6 mm from where it began.',
    'Pump a vacuum chamber down to 10⁻⁴ Pa, a billion times lower pressure, and λ grows to about 70 m. Molecules then cross the chamber without meeting each other, which is what makes thin-film coating and particle beams possible.',
    'Notice that at fixed temperature λ depends only on pressure, so halving the pressure doubles the mean free path.'
  ], leg: [
    { s: 'λ', m: 'the mean free path between collisions', u: 'm', us: 'metres' },
    { s: '<i>n</i>', m: 'the number of molecules per unit volume', u: 'm⁻³', us: 'per cubic metre' },
    { s: '<i>d</i>', m: 'the diameter of a molecule', u: 'm', us: 'metres' },
    { s: '<i>k</i>', m: 'the Boltzmann constant', u: 'J/K', us: 'joules per kelvin' },
    { s: '<i>T</i>', m: 'the absolute temperature', u: 'K', us: 'kelvin' },
    { s: '<i>p</i>', m: 'the pressure', u: 'Pa', us: 'pascals' }
  ] },
  { ex: [
    'A single pane of glass 4 mm thick and 1 m², with <i>k</i> = 1.0 W/(m K), has a resistance of only 0.004 K/W. On its own it would let 5000 W through for a 20 K difference; in reality thin layers of still air on each face limit it.',
    'Double glazing with a 12 mm gap of still air, <i>k</i> = 0.025 W/(m K), adds 0.48 K/W in series. The heat flow drops to about 41 W, and nearly all of the 20 K drop, about 19.7 K, happens across the air.',
    'The glass hardly matters at all: the whole job is done by the layer of poor conductor.'
  ], leg: [
    { s: '<i>R</i><sub>series</sub>', m: 'the total thermal resistance of layers one after another', u: 'K/W', us: 'kelvin per watt' },
    { s: '<i>R</i><sub>1</sub>', m: 'the thermal resistance of the first layer or path', u: 'K/W', us: 'kelvin per watt' },
    { s: '<i>R</i><sub>2</sub>', m: 'the thermal resistance of the second layer or path', u: 'K/W', us: 'kelvin per watt' },
    { s: '<i>R</i><sub>parallel</sub>', m: 'the total thermal resistance of paths side by side', u: 'K/W', us: 'kelvin per watt' }
  ] },
  { ex: [
    'For the Earth, with the Sun’s output of 3.83 × 10²⁶ W, a distance of 1.50 × 10¹¹ m and an albedo of 0.30, the balance gives 255 K, about −18 °C. The real average is about 288 K; the 33 K difference is the greenhouse effect.',
    'If the Earth kept one face to the Sun, that dayside would be about 303 K. If you wrongly let the planet emit only from its disc, you get 360 K, hotter than boiling water, which shows how much the factor of four in area matters.',
    'Notice that the planet’s radius cancels: a pebble and a planet at the same distance with the same albedo reach the same temperature.'
  ], leg: [
    { s: '<i>a</i>', m: 'the albedo, the fraction of sunlight reflected', u: '', us: '' },
    { s: '<i>r</i>', m: 'the radius of the planet', u: 'm', us: 'metres' },
    { s: '<i>L</i><sub>s</sub>', m: 'the luminosity of the star, its total power output', u: 'W', us: 'watts' },
    { s: '<i>d</i>', m: 'the distance from the star to the planet', u: 'm', us: 'metres' },
    { s: 'σ', m: 'the Stefan–Boltzmann constant, 5.67 × 10⁻⁸ W/(m² K⁴)', u: 'W/(m² K⁴)', us: 'watts per square metre per kelvin to the fourth' },
    { s: '<i>T</i>', m: 'the temperature of the planet', u: 'K', us: 'kelvin' }
  ] },
  { ex: [
    'Tea at 90 °C in a 20 °C room falls to 55 °C in 10 minutes. The difference has halved from 70 K to 35 K, so after another 10 minutes it is 17.5 K, and the tea is at 37.5 °C; the time constant is 10 ÷ ln 2, about 14.4 minutes.',
    'The slip is to halve the temperature itself in degrees Celsius. It is the difference from the room that decays, so the tea never falls below 20 °C.',
    'This settles an old puzzle: if you must wait before drinking, add the cold milk at once. The cooler mixture loses heat to the room more slowly, and the cold milk warms while you wait, so the tea ends up hotter than with milk added at the end.'
  ], leg: [
    { s: '<i>T</i>', m: 'the temperature of the object at time <i>t</i>', u: '°C', us: 'degrees Celsius' },
    { s: '<i>T</i><sub>0</sub>', m: 'the temperature of the surroundings', u: '°C', us: 'degrees Celsius' },
    { s: '<i>T</i><sub>1</sub>', m: 'the starting temperature of the object', u: '°C', us: 'degrees Celsius' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' },
    { s: 'τ', m: 'the time constant, the heat capacity divided by <i>hA</i>', u: 's', us: 'seconds' }
  ] }
] };
