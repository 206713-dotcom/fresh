(window.PB_EX = window.PB_EX || {})['oly-thermo'] = { sec: [
  { ex: [
    'Heat 1.0 mol of helium from 300 K to 400 K at constant pressure. First find Δ<i>U</i> = 1.5 × 8.31 × 100, about 1250 J; the gas also expands and does <i>nR</i>Δ<i>T</i> = 831 J of work, so the heat needed is about 2080 J.',
    'The usual slip is to set Δ<i>U</i> equal to <i>Q</i>, which is only true when no work is done. Starting from the temperature change avoids that trap every time.',
    'Signs in practice: push a piston and do 500 J of work on a gas while 200 J of heat leaks out. Then <i>W</i> is −500 J and <i>Q</i> is −200 J, so Δ<i>U</i> = −200 − (−500) = +300 J, and the gas warms.'
  ], leg: [
    { s: 'Δ<i>U</i>', m: 'the change in internal energy of the gas', u: 'J', us: 'joules' },
    { s: '<i>Q</i>', m: 'the heat that flows into the gas', u: 'J', us: 'joules' },
    { s: '<i>W</i>', m: 'the work done by the gas on its surroundings', u: 'J', us: 'joules' },
    { s: '<i>p</i>', m: 'the pressure of the gas', u: 'Pa', us: 'pascals' },
    { s: '<i>V</i>', m: 'the volume of the gas', u: 'm³', us: 'cubic metres' },
    { s: '<i>nR</i>', m: 'the amount of gas in moles times the molar gas constant, 8.31 J/(mol K)', u: 'J/K', us: 'joules per kelvin' },
    { s: '<i>T</i>', m: 'the absolute temperature', u: 'K', us: 'kelvin' }
  ] },
  { ex: [
    'Squash 1.0 litre of air at 100 kPa and 300 K to half its volume. Done slowly at constant temperature, it takes 69 J of work. Done quickly, adiabatically, the pressure climbs to 264 kPa, the air reaches 396 K, and it takes 80 J.',
    'The adiabatic squeeze costs more because the pressure rises for two reasons at once, smaller volume and higher temperature, so there is more area under the steeper curve.',
    'A common slip in the adiabatic formula is the sign: (<i>p</i><sub>1</sub><i>V</i><sub>1</sub> − <i>p</i><sub>2</sub><i>V</i><sub>2</sub>)/(γ − 1) comes out negative for a compression, because the gas does negative work.'
  ], leg: [
    { s: '<i>W</i><sub>adiabatic</sub>', m: 'the work done by the gas in an adiabatic change', u: 'J', us: 'joules' },
    { s: '<i>p</i><sub>1</sub>', m: 'the starting pressure', u: 'Pa', us: 'pascals' },
    { s: '<i>V</i><sub>1</sub>', m: 'the starting volume', u: 'm³', us: 'cubic metres' },
    { s: '<i>p</i><sub>2</sub>', m: 'the final pressure', u: 'Pa', us: 'pascals' },
    { s: '<i>V</i><sub>2</sub>', m: 'the final volume', u: 'm³', us: 'cubic metres' },
    { s: 'γ', m: 'the ratio of heat capacities, <i>C</i><sub>p</sub>/<i>C</i><sub>V</sub>', u: '', us: '' }
  ] },
  { ex: [
    'Helium, with <i>f</i> = 3, has a molar heat capacity of 12.5 J/(mol K) at constant volume and γ = 5/3. Nitrogen, with <i>f</i> = 5, has 20.8 J/(mol K) and γ = 7/5.',
    'You can hear γ. The speed of sound is √(γ<i>RT</i>/<i>M</i>), which gives 343 m/s for air at 20 °C and about 1000 m/s for helium, the reason helium makes voices squeaky.',
    'Vibration is frozen out because the vibrational step for nitrogen is about 0.29 eV, while <i>kT</i> at room temperature is only 0.025 eV, so hardly any molecules have enough energy to start vibrating.'
  ], leg: [
    { s: '<i>C</i><sub>V</sub>', m: 'the molar heat capacity at constant volume', u: 'J/(mol K)', us: 'joules per mole per kelvin' },
    { s: '<i>f</i>', m: 'the number of quadratic energy terms per molecule, a pure number', u: '', us: '' },
    { s: '<i>R</i>', m: 'the molar gas constant, 8.31 J/(mol K)', u: 'J/(mol K)', us: 'joules per mole per kelvin' },
    { s: 'γ', m: 'the ratio of heat capacities, a pure number', u: '', us: '' }
  ] },
  { ex: [
    'A diesel engine squeezes air to a twentieth of its volume. Using <i>TV</i><sup>γ−1</sup> constant with γ = 1.4, air starting at 300 K reaches about 990 K, far above the temperature at which diesel fuel ignites, so no spark plug is needed.',
    'The 10 K per kilometre is <i>g</i> divided by the specific heat capacity of air: 9.81 ÷ 1005 is about 9.8 K per km. The real average is nearer 6.5 K per km, because rising moist air releases latent heat as its water condenses.',
    'Pump up a bicycle tyre quickly and the end of the pump grows warm for the same reason: the work you do goes into the air faster than heat can escape.'
  ] },
  { ex: [
    'Take a monatomic gas round a rectangle: from <i>p</i><sub>0</sub>, <i>V</i><sub>0</sub> up to 2<i>p</i><sub>0</sub> at constant volume, out to 2<i>V</i><sub>0</sub> at constant pressure, then back down and back in. The net work is the area, <i>p</i><sub>0</sub><i>V</i><sub>0</sub>.',
    'Heat flows in on the first two stages only: 1.5<i>p</i><sub>0</sub><i>V</i><sub>0</sub> while the pressure rises and 5<i>p</i><sub>0</sub><i>V</i><sub>0</sub> while it expands. So <i>Q</i><sub>in</sub> is 6.5<i>p</i><sub>0</sub><i>V</i><sub>0</sub> and the efficiency is 1/6.5, about 15%.',
    'Its corners run from <i>T</i><sub>0</sub> to 4<i>T</i><sub>0</sub>, so a Carnot engine between those temperatures would reach 75%. The gap shows how much a cycle loses by taking in heat at temperatures below the hottest.'
  ] },
  { ex: [
    'A power station with steam at 550 °C and cooling water at 30 °C has a Carnot limit of 1 − 303/823, about 63%; real stations manage around 40%. Using degrees Celsius instead would give a nonsense 95%, the classic slip.',
    'A heat pump keeping a house at 20 °C when it is 0 °C outside could in principle reach a COP of 293/20, nearly 15. Real ones reach 3 or 4, still far better than an electric heater’s 1.',
    'The COP is large when the temperature difference is small, which is why heat pumps struggle on the coldest days, exactly when they are needed most.'
  ], leg: [
    { s: 'η<sub>C</sub>', m: 'the Carnot efficiency, the largest possible', u: '', us: '' },
    { s: '<i>T</i><sub>c</sub>', m: 'the temperature of the cold reservoir', u: 'K', us: 'kelvin' },
    { s: '<i>T</i><sub>h</sub>', m: 'the temperature of the hot reservoir', u: 'K', us: 'kelvin' },
    { s: '<i>COP</i><sub>fridge</sub>', m: 'the heat removed from the cold side per joule of work', u: '', us: '' },
    { s: '<i>COP</i><sub>hp</sub>', m: 'the heat delivered to the hot side per joule of work', u: '', us: '' }
  ] },
  { ex: [
    'Let 1000 J of heat leak from a reservoir at 400 K to one at 300 K. The hot one loses 2.5 J/K, the cold one gains 3.33 J/K, so the total entropy rises by 0.83 J/K, and that is why heat never flows the other way by itself.',
    'Now let 1.0 mol of gas rush into a vacuum and double its volume. No heat flows, yet the entropy rises by <i>R</i> ln 2, about 5.8 J/K.',
    'The trap is to write Δ<i>S</i> = <i>Q</i>/<i>T</i> = 0 for that free expansion. The formula needs a reversible path, so imagine a slow isothermal expansion between the same two states and use that.'
  ], leg: [
    { s: 'Δ<i>S</i>', m: 'the change in entropy', u: 'J/K', us: 'joules per kelvin' },
    { s: '<i>Q</i>', m: 'the heat added reversibly', u: 'J', us: 'joules' },
    { s: '<i>T</i>', m: 'the absolute temperature at which it is added', u: 'K', us: 'kelvin' },
    { s: 'Δ<i>S</i><sub>total</sub>', m: 'the entropy change of everything involved', u: 'J/K', us: 'joules per kelvin' }
  ] }
] };
