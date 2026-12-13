(window.PB_DEMO = window.PB_DEMO || {})['al-ideal-gas'] = [
  { after: 0, sim: 'gas', title: 'Three gas laws in one box', steps: [
      { do: [{ set: { 'Temperature': 300, 'Volume': 2 } }], wait: 1, say: 'Sixty particles in a box at 300 kelvin and 2 litres. The gauge on the right reads about 100 kilopascals, and the white mark on it is what p V equals n R T predicts.', note: '300 K, 2.0 L: p ≈ 100 kPa' },
      { say: 'Before I squeeze the gas into half the volume at the same temperature, predict the new pressure.', note: 'Predict: halve V at constant T' },
      { do: [{ set: { 'Volume': 1 } }], wait: 4, say: 'About 200 kilopascals: doubled. The particles move exactly as fast as before, but they are packed into half the space, so every bit of wall is struck twice as often. That is Boyle’s law: p V stays constant.', note: 'Boyle: half the volume → twice the pressure' },
      { do: [{ set: { 'Volume': 2, 'Temperature': 600 } }], wait: 3, say: 'Now back to 2 litres, and heat the gas to 600 kelvin. Watch the particles speed up.', note: 'V = 2.0 L, T = 600 K' },
      { wait: 2, say: 'The pressure doubles again, to about 200, but for a different reason. Each particle now hits harder and also more often. Doubling the kelvin temperature doubles the mean of the speed squared, and that doubles the pressure.', note: 'Pressure law: p ∝ T (in kelvin)' },
      { do: [{ set: { 'Volume': 3, 'Temperature': 450 } }], wait: 4, say: 'Finally 450 kelvin in 3 litres: one and a half times the temperature in one and a half times the volume. The pressure is back to about 100 kilopascals.', note: '1.5 × T in 1.5 × V → p back to ≈ 100 kPa' },
      { say: 'That is Charles’s law: at constant pressure, volume is proportional to kelvin temperature. All three are one law, p V over T stays the same, and it only works with temperatures in kelvin.', note: 'pV/T = constant: always in kelvin' }
    ] },
  { after: 2, sim: 'plot', title: 'Same temperature, same energy, different speeds', spec: {
      x: [0, 1000], y: [0, 4000], xl: 'temperature T (K)', yl: 'r.m.s. speed (m/s)',
      params: [{ n: 'T', label: 'Temperature', min: 100, max: 1000, step: 50, v: 300, unit: 'K' }, { n: 'M', label: 'Molar mass of the middle gas', min: 2, max: 40, step: 2, v: 4, unit: 'g/mol' }],
      curves: [{ f: 'sqrt(3*8.31*x/0.002)', c: 'orange', label: 'hydrogen H₂, 2 g/mol' }, { f: 'sqrt(3*8.31*x/(M/1000))', c: 'blue', label: 'the middle gas' }, { f: 'sqrt(3*8.31*x/0.032)', c: 'green', label: 'oxygen O₂, 32 g/mol' }],
      marks: [{ x: 'T', label: 'T' }],
      dots: [{ x: 'T', y: 'sqrt(3*8.31*T/(M/1000))' }],
      read: [{ label: 'Middle gas c<sub>rms</sub>', f: 'sqrt(3*8.31*T/(M/1000))', unit: 'm/s', d: 0 }, { label: 'Mean KE per molecule', f: '1.5*1.38*T/100', unit: '× 10⁻²¹ J', d: 2 }] },
    steps: [
      { say: 'Root mean square speed against kelvin temperature. The top curve is hydrogen, the bottom one oxygen, and the middle one, for now, is helium, 4 grams per mole.', note: 'Hydrogen, helium (middle) and oxygen' },
      { say: 'At 300 kelvin, the dashed line, the readout gives helium atoms 1367 metres per second, and a mean kinetic energy of 6.21 times ten to the minus 21 joules.', note: 'Helium at 300 K: c<sub>rms</sub> = 1367 m/s, KE = 6.21 × 10⁻²¹ J' },
      { say: 'An oxygen molecule is 8 times heavier than a helium atom. If both have the same average kinetic energy, predict how much slower the oxygen must move.', note: 'Predict: 8 × the mass, same KE → speed?' },
      { do: [{ set: { 'Molar mass': 32 } }], wait: 1, say: 'Make the middle gas 32 grams per mole and it lands on the oxygen curve: 483 metres per second. That is the square root of 8, about 2.8 times slower, because kinetic energy goes as mass times speed squared.', note: '½mc² fixed: 8 × m → c ÷ √8 = 483 m/s' },
      { say: 'Now look at the energy in the readout: still 6.21. At a given temperature every gas has the same average kinetic energy per molecule, three halves k T, whatever it is made of.', note: '½m⟨c²⟩ = 3/2 kT: the same for every gas' },
      { do: [{ set: { 'Temperature': 600 } }], wait: 1, say: 'Double the temperature to 600 kelvin. The kinetic energy doubles, to 12.42, but the speed rises only to 684 metres per second: a factor of the square root of 2.', note: '2 × T → 2 × KE, but c<sub>rms</sub> × √2 = 684 m/s' },
      { say: 'So the kelvin temperature is simply proportional to the average kinetic energy of the molecules. At absolute zero, that energy would be at its minimum.', note: 'T in kelvin ∝ average kinetic energy' }
    ] }
];
