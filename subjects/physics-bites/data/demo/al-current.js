(window.PB_DEMO = window.PB_DEMO || {})['al-current'] = [
  { after: 0, sim: 'circuit', title: 'Current is charge per second', steps: [
    { say: 'In this series circuit, a 6 volt battery drives charge through resistors of 10 and 20 ohms. The ammeter reads 0.2 amps.', note: '6 V across 10 Ω + 20 Ω: I = 0.200 A' },
    { say: 'Current is the rate of flow of charge, so 0.2 amps means that 0.2 coulombs pass every point in the circuit each second.', note: 'I = ΔQ/Δt: 0.200 C passes each point every second' },
    { say: 'Each electron carries 1.6 times ten to the minus 19 coulombs, so that is 1.25 times ten to the 18 electrons passing every point, every second.', note: '0.200 ÷ (1.60 × 10⁻¹⁹) = 1.25 × 10¹⁸ electrons per second' },
    { wait: 1, say: 'Watch the dots: they move at the same rate all the way round. The resistors do not use up charge. The same current flows through both, and back into the battery.', note: 'Same current everywhere in a series loop: charge is not used up' },
    { say: 'Predict: if the battery voltage is doubled, what happens to the flow of charge?', note: 'Predict: double the voltage' },
    { do: [{ set: { 'Battery': 12 } }], wait: 1, say: 'The current doubles to 0.4 amps, and the dots move twice as fast. Real electrons are far slower than the dots, though: they drift at a fraction of a millimetre per second.', note: '12 V: I = 0.400 A, twice the charge per second' }
  ] },
  { after: 2, sim: 'plot', title: 'How slowly do electrons drift?', spec: {
      x: [0.2, 3], y: [0, 1.5], xl: 'cross-sectional area of the wire A (mm²)', yl: 'drift speed v (mm/s)',
      params: [{ n: 'I', label: 'Current', min: 1, max: 10, step: 1, v: 3, unit: 'A' },
               { n: 'A', label: 'Wire area', min: 0.2, max: 3, step: 0.1, v: 1, unit: 'mm²' }],
      curves: [{ f: 'I/(8.5e28*x*1e-6*1.6e-19)*1000', c: 'blue', label: 'v = I / nAq (copper)' }],
      marks: [{ x: 'A' }],
      dots: [{ x: 'A', y: 'I/(8.5e28*A*1e-6*1.6e-19)*1000' }],
      read: [{ label: 'Drift speed', f: 'I/(8.5e28*A*1e-6*1.6e-19)*1000', unit: 'mm/s', d: 2 }, { label: 'Time to drift 1 m', f: '1000/(I/(8.5e28*A*1e-6*1.6e-19)*1000)/3600', unit: 'hours', d: 1 }] },
    steps: [
      { say: 'This is the drift speed of the free electrons in a copper wire carrying 3 amps, against the wire\'s cross-sectional area. Copper has 8.5 times ten to the 28 free electrons in every cubic metre.', note: 'Copper: n = 8.5 × 10²⁸ m⁻³, I = 3 A' },
      { say: 'In a wire of 1 square millimetre, the electrons drift at just 0.22 millimetres per second. To move one metre along the wire would take them 1.3 hours.', note: 'A = 1 mm²: v = 0.22 mm/s, 1.3 hours per metre' },
      { say: 'Why so slow? There are so many free electrons that a tiny drift of all of them together already carries 3 coulombs past every point each second.', note: 'Huge n → tiny v for the same current' },
      { say: 'Predict: where the wire is thinner, will the electrons drift faster or slower?', note: 'Predict: a thinner wire' },
      { do: [{ set: { 'Wire area': 0.5 } }], say: 'Faster: 0.44 millimetres per second in half the area. The same charge must pass every second through a smaller cross-section, so each electron has to move faster. From I equals A n v q, v goes as one over A.', note: 'A = 0.5 mm²: v = 0.44 mm/s (v ∝ 1/A)' },
      { say: 'So why does a lamp light the moment you switch on? The wire is already full of free electrons, and the electric field that pushes them spreads round the circuit at nearly the speed of light, starting them all moving at once.', note: 'The field spreads at nearly c, so every electron starts at once' }
    ] },
  { after: 3, sim: 'circuit', title: 'Potential difference as energy per coulomb', steps: [
    { say: 'Back to 6 volts across 10 and 20 ohms in series. The current is 0.2 amps, and the green numbers show the potential differences: 2 volts across the 10 ohm resistor and 4 volts across the 20 ohm one.', note: 'V₁ = 2.00 V, V₂ = 4.00 V, I = 0.200 A' },
    { say: 'A potential difference is energy transferred per coulomb. Every coulomb that passes gives 2 joules to the first resistor and 4 joules to the second: 6 joules in all, exactly what the battery gave it.', note: 'Each coulomb: 2 J + 4 J = 6 J, from the battery\'s 6 V' },
    { say: 'Power is joules per coulomb times coulombs per second. For the whole circuit, 6 times 0.2 is 1.2 watts, as the readout shows.', note: 'P = VI = 6 × 0.200 = 1.20 W' },
    { say: 'Predict: if the battery is doubled to 12 volts, will the power double?', note: 'Predict: double the voltage' },
    { do: [{ set: { 'Battery': 12 } }], wait: 1, say: 'It goes up four times, to 4.8 watts. Twice the voltage drives twice the current, and each coulomb also carries twice the energy. That is why P equals V squared over R.', note: '12 V: I = 0.400 A, P = 4.80 W = V²/R' },
    { say: 'Check it with I squared R: 0.4 squared is 0.16, times the 30 ohms in total, is 4.8 watts again.', note: 'I²R = 0.16 × 30 = 4.80 W' }
  ] }
];
