(window.PB_DEMO = window.PB_DEMO || {})['al-potential-divider'] = [
  { after: 0, sim: 'circuit', title: 'Sharing the voltage in proportion', steps: [
    { say: 'Two resistors in series across 6 volts: 10 ohms on top and 20 ohms at the side. The same current flows through both, so the voltage is shared in the ratio of their resistances.', note: '6 V across R₁ = 10 Ω and R₂ = 20 Ω' },
    { say: 'The 20 ohm resistor has twice the resistance, so it takes twice the share: 4 volts, while the 10 ohm resistor takes 2. Take the output across the 20 ohm resistor, and it is 4 volts.', note: 'V_out = 6 × 20/30 = 4.00 V; V₁ = 2.00 V' },
    { say: 'Predict: what will the output be if the top resistor is also 20 ohms?', note: 'Predict: R₁ = 20 Ω' },
    { do: [{ set: { 'R₁': 20 } }], wait: 1, say: 'An even split: 3 volts each. Equal resistances take equal shares.', note: 'R₁ = R₂: 3.00 V each' },
    { do: [{ set: { 'R₁': 5 } }], wait: 1, say: 'Make the top resistor 5 ohms, and the output rises to 4.8 volts: 20 out of 25 ohms is 80 percent of the supply.', note: 'R₁ = 5 Ω: V_out = 6 × 20/25 = 4.80 V' },
    { say: 'Only the ratio matters. Resistors of 1000 and 4000 ohms would give the same 4.8 volts; they would just draw a much smaller current from the supply.', note: 'Only the ratio R₁ : R₂ matters' },
    { do: [{ set: { 'Battery': 12 } }], wait: 1, say: 'Doubling the supply doubles the output, to 9.6 volts: the output is always the same fraction of the input.', note: 'V_in = 12 V: V_out = 9.60 V' }
  ] },
  { after: 1, sim: 'plot', title: 'A thermistor in a potential divider', spec: {
      x: [0, 100], y: [0, 6], xl: 'temperature (°C)', yl: 'output voltage (V)',
      params: [{ n: 'R', label: 'Fixed resistor', min: 1, max: 20, step: 1, v: 10, unit: 'kΩ' },
               { n: 'T', label: 'Temperature', min: 0, max: 100, step: 5, v: 25, unit: '°C' }],
      curves: [{ f: '6*R/(R + 10*exp(3900*(1/(x + 273) - 1/298)))', c: 'blue', label: 'across the fixed resistor' },
               { f: '6 - 6*R/(R + 10*exp(3900*(1/(x + 273) - 1/298)))', c: 'orange', dash: true, label: 'across the thermistor' }],
      ghost: true,
      marks: [{ x: 'T' }],
      dots: [{ x: 'T', y: '6*R/(R + 10*exp(3900*(1/(T + 273) - 1/298)))' }],
      read: [{ label: 'Thermistor', f: '10*exp(3900*(1/(T + 273) - 1/298))', unit: 'kΩ', d: 1 }, { label: 'V_out (fixed resistor)', f: '6*R/(R + 10*exp(3900*(1/(T + 273) - 1/298)))', unit: 'V', d: 2 }] },
    steps: [
      { say: 'An NTC thermistor and a 10 kilo-ohm fixed resistor make a potential divider across 6 volts. The blue line is the output across the fixed resistor, against temperature.', note: 'Thermistor (10 kΩ at 25 °C) + 10 kΩ fixed, across 6 V' },
      { say: 'At 25 degrees the thermistor is also 10 kilo-ohms, so the output is half the supply, 3 volts.', note: '25 °C: equal resistances → V_out = 3.00 V' },
      { say: 'Predict: as it warms up, will the output across the fixed resistor rise or fall?', note: 'Predict: warm it up' },
      { do: [{ set: { 'Temperature': 50 } }], say: 'It rises, to 4.4 volts. Warming frees charge carriers in the thermistor, so its resistance falls to 3.6 kilo-ohms. Its share of the 6 volts shrinks, and the fixed resistor\'s share grows.', note: '50 °C: thermistor 3.6 kΩ → V_out = 4.40 V' },
      { say: 'The orange dashed line, across the thermistor, does the opposite. Choose where to take the output depending on whether you want a voltage that rises or falls as it gets warmer.', note: 'Across the thermistor: falls as it warms' },
      { do: [{ set: { 'Fixed resistor': 1 } }], say: 'The fixed resistor also decides where the sensor is most sensitive. With 1 kilo-ohm, the blue line is flat when cold and steepest at around 80 degrees, where the thermistor\'s resistance has fallen close to 1 kilo-ohm. The output changes fastest when the two resistances are similar.', note: 'R = 1 kΩ: most sensitive near 80 °C, where R_th is close to 1 kΩ' }
    ] },
  { after: 2, sim: 'plot', title: 'Loading a potential divider', spec: {
      x: [0, 100], y: [0, 3.5], xl: 'load resistance (kΩ)', yl: 'output voltage (V)',
      params: [{ n: 'RL', label: 'Load', min: 1, max: 100, step: 1, v: 100, unit: 'kΩ' }],
      curves: [{ f: '6*(10*x/(10 + x))/(10 + 10*x/(10 + x))', c: 'blue', label: 'V_out with the load connected' }],
      marks: [{ y: '3', label: 'with no load: 3.00 V', c: 'green' }, { x: 'RL' }],
      dots: [{ x: 'RL', y: '6*(10*RL/(10 + RL))/(10 + 10*RL/(10 + RL))' }],
      read: [{ label: 'Load and R₂ in parallel', f: '10*RL/(10 + RL)', unit: 'kΩ', d: 2 }, { label: 'V_out', f: '6*(10*RL/(10 + RL))/(10 + 10*RL/(10 + RL))', unit: 'V', d: 2 }] },
    steps: [
      { say: 'A divider of two 10 kilo-ohm resistors across 6 volts gives 3 volts with nothing connected. Now a load is connected across the lower resistor, where the output is taken.', note: 'R₁ = R₂ = 10 kΩ across 6 V: 3.00 V with no load' },
      { say: 'With a 100 kilo-ohm load, the output drops a little, to 2.86 volts. The load is in parallel with the lower resistor, and together they have only 9.09 kilo-ohms.', note: 'Load 100 kΩ: in parallel → 9.09 kΩ, V_out = 2.86 V' },
      { say: 'Predict: what will the output be with a 10 kilo-ohm load, equal to the resistor?', note: 'Predict: a 10 kΩ load' },
      { do: [{ set: { 'Load': 10 }, secs: 2 }], wait: 1, say: 'Only 2 volts. The lower pair is now 5 kilo-ohms against 10 on top, so it takes just one third of the supply.', note: 'Load 10 kΩ: 5 kΩ against 10 kΩ → V_out = 2.00 V' },
      { do: [{ set: { 'Load': 1 } }], say: 'With a 1 kilo-ohm load the output collapses to half a volt.', note: 'Load 1 kΩ: V_out = 0.50 V' },
      { say: 'So the divider equation works only when the load is much bigger than the lower resistor. That is why a voltmeter must have a very high resistance: otherwise it changes the very voltage it is measuring.', note: 'Load ≫ R₂, or V_out drops. Voltmeters need a huge R' }
    ] }
];
