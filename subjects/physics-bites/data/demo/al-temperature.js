(window.PB_DEMO = window.PB_DEMO || {})['al-temperature'] = [
  { after: 2, sim: 'plot', title: 'Same energy, different temperature rises', spec: {
      x: [0, 50], y: [20, 100], xl: 'energy supplied E (kJ)', yl: 'temperature θ (°C)',
      params: [{ n: 'm', label: 'Mass of each block', min: 0.5, max: 2, step: 0.5, v: 1, unit: 'kg' }],
      curves: [{ f: '20 + 1000*x/(m*4200)', c: 'blue', label: 'water, c = 4200' }, { f: '20 + 1000*x/(m*900)', c: 'green', label: 'aluminium, c = 900' }, { f: '20 + 1000*x/(m*385)', c: 'orange', label: 'copper, c = 385' }],
      ghost: true,
      read: [{ label: '10 kJ warms the water by', f: '10000/(m*4200)', unit: 'K', d: 1 }, { label: 'the copper by', f: '10000/(m*385)', unit: 'K', d: 1 }] },
    steps: [
      { say: 'Three blocks of 1 kilogram each, water, aluminium and copper, all starting at 20 degrees. Along the bottom is the energy we put in, in kilojoules.', note: '1 kg each of water, aluminium and copper, from 20 °C' },
      { say: 'Each line is straight: every extra kilojoule gives the same rise in temperature, as long as nothing melts or boils.', note: 'Straight lines: Δθ = E ÷ mc' },
      { say: 'Copper’s line is by far the steepest. Its specific heat capacity, 385, is about eleven times smaller than water’s, so each joule raises its temperature about eleven times as much.', note: 'Smaller c → steeper line' },
      { say: 'Read across at 10 kilojoules: the water has warmed by only 2.4 degrees, the copper by 26.', note: '10 kJ: water +2.4 K, copper +26.0 K' },
      { say: 'Before I double the mass of every block, predict what happens to the steepness of the lines.', note: 'Predict: double the mass?' },
      { do: [{ set: { 'Mass': 2 } }], wait: 1, say: 'Every line is half as steep. Twice the mass means twice as many particles sharing each joule, so the temperature rises half as much: 1.2 degrees for the water now.', note: 'Twice the mass → half the slope: water +1.2 K' },
      { say: 'So the slope of a heating graph is one over m c. A huge mass of water, like the sea, barely warms in a summer, which is why coasts have mild climates.', note: 'Slope = 1 ÷ mc: the sea warms slowly' }
    ] },
  { after: 3, sim: 'heating', title: 'Why the temperature stops while ice melts', steps: [
      { do: [{ set: { 'Heater power': 1000 } }], say: 'Here is half a kilogram of ice at minus 20 degrees on a 1000 watt heater. The graph will plot its temperature against time.', note: '0.50 kg of ice at −20 °C, heater 1000 W' },
      { say: 'Predict: once the ice reaches zero degrees and starts to melt, what will the temperature do while the heater stays on?', note: 'Predict: what happens at 0 °C?' },
      { do: [{ press: 'Start' }], wait: 1, say: 'Start the heater.', note: 'Heater on' },
      { say: 'Look at the start of the graph. The temperature climbs to zero, then goes flat while the ice melts, then climbs again once it is all water.', note: 'Flat at 0 °C while the ice melts' },
      { say: 'Where does the energy go on the flat part? The heater still gives 1000 joules every second, but they go into breaking the bonds between molecules. Their potential energy rises, not their speed, so the temperature cannot.', note: 'Energy breaks bonds: potential energy rises, not kinetic' },
      { say: 'The ice also warmed twice as steeply as the water does, because ice’s specific heat capacity, 2100, is half of water’s.', note: 'c of ice = 2100, half of water’s → twice as steep' },
      { wait: 2, say: 'Now the long flat part at 100 degrees: boiling. It lasts about seven times as long as melting, because pulling molecules completely apart takes 2.26 megajoules per kilogram, against only 0.334 to melt them.', note: 'Boiling plateau ≈ 7 × melting: L<sub>v</sub> = 2.26 MJ/kg, L<sub>f</sub> = 0.334 MJ/kg' },
      { say: 'When the last water has gone, the readout shows 1528 kilojoules supplied, and 1130 of them, three quarters, went into boiling: half a kilogram times 2.26 megajoules per kilogram.', note: 'Total 1528 kJ; boiling alone: mL = 0.5 × 2260 = 1130 kJ' }
    ] },
  { after: 4, sim: 'heating', title: 'What the heater power changes, and what it does not', steps: [
      { do: [{ set: { 'Heater power': 2000 } }], say: 'The same half kilogram of ice, but now the heater gives 2000 watts.', note: '0.50 kg of ice, heater 2000 W' },
      { do: [{ press: 'Start' }], wait: 4, say: 'Start. Watch where the flat parts come.', note: 'Heater on' },
      { wait: 3, say: 'Still at zero and at 100 degrees. Those temperatures belong to the water, not to the heater. The whole run takes 1528 kilojoules divided by 2000 joules per second: 764 seconds, under 13 minutes.', note: 'Plateaus at 0 °C and 100 °C; t = 1528 kJ ÷ 2000 W = 764 s' },
      { do: [{ press: 'Reset' }, { set: { 'Heater power': 1000 } }], say: 'Now halve the power to 1000 watts. Before it starts, predict how the new graph will differ.', note: 'Predict: 1000 W instead of 2000 W?' },
      { do: [{ press: 'Start' }], wait: 6, say: 'The grey line is the last run. Every sloping part is now half as steep and every flat part twice as long.', note: 'Half the power: half the slopes, twice the plateaus' },
      { wait: 3, say: 'The energy needed for each stage has not changed; it simply arrives half as fast. The slope of a rising part is the power over m c, and the length of a flat part is m L over the power.', note: 'Slope = P ÷ mc; plateau length = mL ÷ P' },
      { say: 'So one heating curve, with a known power, measures both the specific heat capacity and the specific latent heat of what is in the beaker.', note: 'A heating curve measures both c and L' }
    ] }
];
