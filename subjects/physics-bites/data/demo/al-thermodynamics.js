(window.PB_DEMO = window.PB_DEMO || {})['al-thermodynamics'] = [
  { after: 1, sim: 'plot', title: 'Work done by a gas is the area under p–V', spec: {
      x: [0, 4], y: [0, 250], xl: 'volume V (litres)', yl: 'pressure p (kPa)',
      params: [{ n: 'P', label: 'Pressure p', min: 50, max: 200, step: 50, v: 100, unit: 'kPa' }, { n: 'V', label: 'Final volume', min: 1.5, max: 4, step: 0.5, v: 2, unit: 'L' }],
      curves: [{ f: '(x >= 1 && x <= V) ? P : 0', c: 'blue', label: 'expansion at constant p' }, { f: '200/x', c: 'orange', dash: true, label: 'p falling as 1/V (constant T)' }],
      area: 0,
      read: [{ label: 'Work pΔV', f: 'P*(V - 1)', unit: 'J', d: 0 }, { label: 'Area under the dashed curve', f: '200*log(V)', unit: 'J', d: 0 }] },
    steps: [
      { say: 'A gas in a cylinder starts at 1 litre and expands to 2 litres, pushing a piston out against a steady 100 kilopascals.', note: 'From 1 L to 2 L at a constant 100 kPa' },
      { say: 'The work it does is force times distance. The force is pressure times the piston’s area, and that area times the distance moved is the change in volume. So the work is p times delta V: the shaded rectangle.', note: 'W = Fs = (pA)s = pΔV: the shaded area' },
      { say: 'A kilopascal times a litre is exactly one joule, so 100 kilopascals times 1 litre is 100 joules, as the readout says.', note: '1 kPa × 1 L = 10³ Pa × 10⁻³ m³ = 1 J' },
      { say: 'Predict: if the gas expands to 4 litres at twice the pressure, how much work does it do?', note: 'Predict: 200 kPa, from 1 L to 4 L' },
      { do: [{ set: { 'Pressure': 200, 'Final volume': 4 } }], wait: 1, say: 'Twice the height and three times the width: 600 joules.', note: 'W = 200 kPa × 3 L = 600 J' },
      { say: 'Now the dashed orange curve. Here the gas starts at the same 200 kilopascals, but its pressure falls as it expands at constant temperature. The work is still the area underneath it: only 277 joules, much less than the rectangle above it.', note: 'Pressure falling: W = area under the curve = 277 J' },
      { say: 'Run the same path backwards, compressing the gas, and the same area is work done on the gas instead. The direction along the graph gives the sign.', note: 'Compression: the same area is work done on the gas' }
    ] },
  { after: 3, sim: 'plot', title: 'Squeeze a gas with no heat flow and it heats up', spec: {
      x: [0.5, 3], y: [0, 400], xl: 'volume V (litres)', yl: 'pressure p (kPa)',
      params: [{ n: 'V', label: 'Volume', min: 0.8, max: 3, step: 0.1, v: 2, unit: 'L' }],
      curves: [{ f: '200/x', c: 'blue', label: 'constant temperature (heat flows out)' }, { f: '100*pow(2/x, 5/3)', c: 'orange', label: 'no heat flow (adiabatic)' }],
      marks: [{ x: 'V' }],
      dots: [{ x: 'V', y: '100*pow(2/V, 5/3)', c: 'orange' }, { x: 'V', y: '200/V', c: 'blue' }],
      read: [{ label: 'p, constant T', f: '200/V', unit: 'kPa', d: 0 }, { label: 'p, no heat flow', f: '100*pow(2/V, 5/3)', unit: 'kPa', d: 0 }, { label: 'T, no heat flow', f: '300*pow(2/V, 2/3)', unit: 'K', d: 0 }] },
    steps: [
      { say: 'Both curves start from the same point: 2 litres of helium at 100 kilopascals and 300 kelvin. Blue is a slow squeeze at constant temperature; orange is a fast squeeze with no heat flow at all.', note: 'Start: 2.0 L, 100 kPa, 300 K (helium)' },
      { say: 'Before I squeeze the gas to 1 litre, predict which curve ends at the higher pressure.', note: 'Predict: which pressure is higher at 1 L?' },
      { do: [{ set: { 'Volume': 1 } }], wait: 1, say: 'The orange one. At constant temperature the pressure just doubles, to 200 kilopascals; with no heat flow it reaches 317.', note: 'At 1 L: 200 kPa (constant T) but 317 kPa (q = 0)' },
      { say: 'The first law explains why. Pushing the piston in does work on the gas, so W is positive. With q equal to zero, all of that work becomes internal energy, and the temperature climbs to 476 kelvin.', note: 'ΔU = q + W with q = 0: ΔU = W > 0, so T rises to 476 K' },
      { say: 'On the blue curve work is done too, but an equal amount of heat flows out, so delta U is zero and the temperature stays at 300 kelvin.', note: 'Constant T: q = −W, ΔU = 0' },
      { do: [{ set: { 'Volume': 3 } }], wait: 1, say: 'Now let the gas expand to 3 litres instead. It does work on its surroundings, so W is negative, and with no heat coming in it cools to 229 kelvin. That is why a spray can gets cold.', note: 'Expansion with q = 0: W < 0, so T falls to 229 K' },
      { say: 'And it is how a diesel engine lights its fuel without a spark: it squeezes the air so fast that the air gets hot enough on its own.', note: 'Fast compression heats the air in a diesel engine' }
    ] }
];
