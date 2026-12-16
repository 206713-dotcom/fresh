(window.PB_DEMO = window.PB_DEMO || {})['oly-kinetic'] = [
  { after: 0, sim: 'gas', title: 'Why pressure goes as speed squared', steps: [
    { do: [{ set: { 'Temperature': 300, 'Volume': 2 } }], wait: 2, say: 'Sixty molecules in a box at 300 kelvin, filling 2 litres. The gauge reads about 100 kilopascals, and the black line on it is what p V equals N k T predicts.', note: '300 K, 2 L: about 100 kPa' },
    { say: 'I am going to double the temperature. The pressure will double, but the molecules will not hit the walls twice as often. Watch the count of wall hits at the top, and see how much it really rises.', note: 'Predict: how much does the hit count rise?' },
    { do: [{ set: { 'Temperature': 600 }, secs: 2 }], wait: 4, say: 'Doubling the temperature doubles the mean square speed, so each speed grows by the square root of 2, about 1.4. The hit count rises by about 1.4 times, not 2.', note: 'T × 2 → speeds × √2 ≈ 1.4 → hits × 1.4' },
    { say: 'The other factor of 1.4 is in each hit. A faster molecule reverses a bigger momentum, 2 m v. More hits, each harder: 1.4 times 1.4 is 2, and the gauge climbs to about 200.', note: 'Each hit × 1.4 too: 1.4 × 1.4 = 2 → about 200 kPa' },
    { say: 'That is why the formula has speed squared in it. One factor of speed is how often a molecule comes back to the wall, the other is how hard it hits.', note: 'p ∝ (how often) × (how hard) ∝ v × v' },
    { do: [{ set: { 'Temperature': 300, 'Volume': 1 }, secs: 2 }], wait: 4, say: 'Now back to 300 kelvin, but squashed to 1 litre. The speeds are the same, so each hit is the same, but the molecules cross the shorter box in half the time and hit the piston twice as often.', note: '300 K, 1 L: same hits, twice as often' },
    { say: 'The pressure is back at about 200 kilopascals, this time from the rate of hits alone. Temperature acts through both factors, volume through only one.', note: 'Halving V doubles p through frequency alone' }
  ] },
  { after: 1, sim: 'plot', title: 'The Maxwell distribution of speeds', spec: {
      x: [0, 3000], y: [0, 0.25], xl: 'speed v (m/s)', yl: 'fraction of molecules per 100 m/s',
      params: [{ n: 'T', label: 'Temperature T', min: 100, max: 1500, step: 50, v: 300, unit: 'K' },
               { n: 'M', label: 'Molar mass M', min: 2, max: 44, step: 1, v: 28, unit: 'g/mol' }],
      curves: [{ f: '100*4*PI*pow(M/1000/(2*PI*8.314*T),1.5)*x*x*exp(-M/1000*x*x/(2*8.314*T))', c: 'blue', label: 'Maxwell distribution' }],
      marks: [{ x: 'sqrt(2*8.314*T/(M/1000))', c: 'yellow' }, { x: 'sqrt(8*8.314*T/(PI*M/1000))', c: 'green' }, { x: 'sqrt(3*8.314*T/(M/1000))', c: 'red' }],
      read: [{ label: 'Most likely (yellow)', f: 'sqrt(2*8.314*T/(M/1000))', unit: 'm/s', d: 0 },
             { label: 'mean (green)', f: 'sqrt(8*8.314*T/(PI*M/1000))', unit: 'm/s', d: 0 },
             { label: 'rms (red)', f: 'sqrt(3*8.314*T/(M/1000))', unit: 'm/s', d: 0 }],
      ghost: true },
    steps: [
      { say: 'These are the speeds of nitrogen molecules at 300 kelvin. The three dashed lines are the most likely speed, the mean speed and the root mean square speed: 422, 476 and 517 metres per second.', note: 'N₂ at 300 K: 422, 476, 517 m/s' },
      { say: 'Why does the curve start at zero? Each velocity component on its own is most likely to be near zero, but a speed needs all three components small at once. The number of ways to have speed v grows like the area of a sphere of radius v, so like v squared.', note: 'Rising edge: ways to have speed v ∝ 4πv²' },
      { say: 'The long tail on the right is the Boltzmann factor, e to the minus kinetic energy over k T. It falls fast but never reaches zero, and those rare fast molecules are the ones that drive chemical reactions and escape from planets.', note: 'Falling tail: Boltzmann factor e<sup>−mv²/2kT</sup>' },
      { say: 'Before I quadruple the temperature to 1200 kelvin, predict where the peak will move.', note: 'Predict: T × 4, where is the peak?' },
      { do: [{ set: { 'Temperature': 1200 }, secs: 2 }], say: 'The peak moves to 844 metres per second, exactly twice as fast, and the curve flattens because its area must stay 1. Speeds go as the square root of temperature.', note: 'Peak 422 → 844 m/s: v ∝ √T, area stays 1' },
      { do: [{ set: { 'Temperature': 300, 'Molar mass': 2 }, secs: 2 }], say: 'Now hydrogen at 300 kelvin, 14 times lighter than nitrogen. It has the same mean kinetic energy, so its speeds are the square root of 14, about 3.7, times higher: the peak is at 1579 metres per second.', note: 'H₂: same ½mv², m ÷ 14 → v × √14 ≈ 3.7' },
      { say: 'Its tail reaches much further towards escape speed. Over billions of years that tail is how the Earth has lost almost all its hydrogen while keeping its nitrogen.', note: 'Light gases leak away through the tail' }
    ] },
  { after: 4, sim: 'plot', title: 'A thin layer of foam holds the temperature drop', spec: {
      x: [0, 0.15], y: [0, 22], xl: 'distance through the wall (m)', yl: 'temperature (°C)',
      params: [{ n: 'F', label: 'Foam thickness', min: 0, max: 0.05, step: 0.005, v: 0, unit: 'm' }],
      curves: [{ f: 'x < 0.1 ? 20 - 20/(0.1/0.7 + F/0.03)*x/0.7 : x < 0.1 + F ? 20 - 20/(0.1/0.7 + F/0.03)*(0.1/0.7 + (x - 0.1)/0.03) : 0', c: 'orange', label: 'temperature in the wall' }],
      marks: [{ x: '0.1', label: 'brick | foam', c: 'yellow' }],
      read: [{ label: 'Heat flow', f: '20/(0.1/0.7 + F/0.03)', unit: 'W/m²', d: 1 },
             { label: 'Drop across brick', f: '20/(0.1/0.7 + F/0.03)*0.1/0.7', unit: '°C', d: 1 },
             { label: 'Drop across foam', f: '20/(0.1/0.7 + F/0.03)*F/0.03', unit: '°C', d: 1 }],
      ghost: true },
    steps: [
      { say: 'A brick wall 10 centimetres thick, with 20 degrees inside and 0 outside. With no insulation the temperature falls in a straight line, and 140 watts flow through every square metre.', note: 'Brick only: straight line, 140 W/m²' },
      { say: 'Why a straight line? In the steady state no heat piles up anywhere, so the same power crosses every slice of the wall, and Fourier\'s law then needs the same temperature gradient everywhere.', note: 'Same P through every slice → same gradient' },
      { say: 'Now I will add just 2 centimetres of foam on the outside, a fifth of the brick\'s thickness. Predict: where will most of the 20 degrees be lost?', note: 'Predict: add 2 cm of foam. Where is the drop?' },
      { do: [{ set: { 'Foam thickness': 0.02 }, secs: 2 }], wait: 1, say: 'Almost all of it is in the foam. The brick now drops only 3.5 degrees and the thin foam drops 16.5. Foam conducts about 23 times worse than brick, so 2 centimetres of it have nearly 5 times the brick\'s thermal resistance.', note: 'Brick 3.5 °C, foam 16.5 °C: R<sub>foam</sub> ≈ 4.7 R<sub>brick</sub>' },
      { say: 'Look at the slopes. The same heat flow, now 24.7 watts per square metre, must squeeze through the poor conductor, so the temperature has to fall steeply there.', note: 'Same P everywhere: steep where k is small' },
      { say: 'This is a circuit. Thermal resistances in series add, the heat flow is the total temperature difference divided by the total resistance, and each layer takes a share of the drop in proportion to its resistance.', note: 'P = ΔT ÷ (R₁ + R₂), drops in ratio R₁ : R₂' },
      { do: [{ set: { 'Foam thickness': 0.05 }, secs: 2 }], say: 'With 5 centimetres of foam the flow only falls to 11.1 watts. Each extra centimetre helps less, because the total resistance is already large.', note: '5 cm of foam: 11.1 W/m², diminishing returns' }
    ] }
];
