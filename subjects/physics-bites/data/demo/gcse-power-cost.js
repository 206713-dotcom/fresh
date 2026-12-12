(window.PB_DEMO = window.PB_DEMO || {})['gcse-power-cost'] = [
  { after: 0, sim: 'circuit', title: 'Power: joules per coulomb times coulombs per second', steps: [
    { do: [{ choose: 's' }, { set: { 'Battery': 6, 'R₁': 10, 'R₂': 20 } }], say: 'Two resistors in series on a 6 volt battery. Keep an eye on the power in the readout.', note: '6 V, 10 Ω and 20 Ω in series' },
    { say: 'The current is 0.2 amps. Each coulomb hands over 6 joules, and 0.2 coulombs go round every second, so 6 times 0.2 is 1.2 joules every second: 1.2 watts.', note: 'P = IV = 0.200 × 6 = 1.20 W' },
    { say: 'If I double the battery to 12 volts, will the power double? Predict.', note: 'Predict: V doubled. What happens to P?' },
    { do: [{ set: { 'Battery': 12 } }], wait: 1, say: 'It goes up four times, to 4.8 watts. Doubling the voltage gives each coulomb twice the energy, and it also doubles the current, so twice as many coulombs pass each second.', note: '12 V: I = 0.400 A, P = 4.80 W: four times as much' },
    { do: [{ set: { 'R₁': 1, 'R₂': 5 } }], wait: 1, say: 'Now cut the total resistance to 6 ohms. The current rises to 2 amps, and the power to 12 times 2, which is 24 watts.', note: 'R = 6 Ω: I = 2.00 A, P = 24.0 W' },
    { say: 'So on a fixed voltage, a smaller resistance means more power. A kettle element has far less resistance than a lamp filament, so it draws more current and heats much faster.', note: 'Same V: lower R → more current → more power' }
  ] },
  { after: 2, sim: 'plot', title: 'Kilowatt-hours and the cost', spec: {
      x: [0, 5], y: [0, 16], xl: 'time switched on (hours)', yl: 'energy used (kWh)',
      params: [{ n: 'P', label: 'Power', min: 0.5, max: 3, step: 0.5, v: 3, unit: 'kW' }, { n: 'p', label: 'Price', min: 10, max: 40, step: 1, v: 28, unit: 'p per kWh' }],
      curves: [{ f: 'P*x', c: 'blue', label: 'energy = power × time' }], trace: 0, ghost: true, xn: 't', xu: 'h', yn: 'E', yu: 'kWh',
      dots: [{ x: '2', y: 'P*2', label: 'after 2 hours' }], read: [{ label: 'Cost of 2 hours', f: 'P*2*p', unit: 'p', d: 0 }] },
    steps: [
      { say: 'A 3 kilowatt immersion heater is switched on. The graph shows the energy it has used, in kilowatt hours, as the hours go by.', note: '3 kW heater: energy used against time' },
      { say: 'Every hour it uses 3 kilowatt hours, so the line climbs 3 units for each hour. The slope of the line is the power.', note: 'Slope = power: 3 kWh every hour' },
      { say: 'After 2 hours it has used 3 times 2, which is 6 kilowatt hours. At 28 pence for each one, the readout gives the cost: 168 pence, or 1 pound 68.', note: '2 h: 3 × 2 = 6 kWh · 6 × 28p = 168p' },
      { say: 'Swap it for a half kilowatt heater. How long would that need to run to use the same 6 kilowatt hours? Predict.', note: 'Predict: P = 0.5 kW' },
      { do: [{ set: { 'Power': 0.5 } }], wait: 1, say: 'The line is six times flatter. In 2 hours it uses just 1 kilowatt hour, costing 28 pence. To use 6 kilowatt hours it would have to run for 12 hours.', note: '0.5 kW: 1 kWh in 2 h · 6 kWh would take 12 h' },
      { say: 'One kilowatt hour is 1000 joules every second for 3600 seconds: 3.6 million joules. Joules are far too small for a bill, which is why it uses kilowatt hours.', note: '1 kWh = 1000 W × 3600 s = 3.6 million J' }
    ] },
  { after: 3, sim: 'plot', title: 'Why the heat in a cable goes as I²', spec: {
      x: [0, 100], y: [0, 60], xl: 'current in the cable (A)', yl: 'power wasted as heat (kW)',
      params: [{ n: 'R', label: 'Cable resistance', min: 1, max: 5, step: 0.5, v: 5, unit: 'Ω' }],
      curves: [{ f: 'R*x*x/1000', c: 'red', label: 'P = I²R' }], trace: 0, ghost: true, xn: 'I', xu: 'A', yn: 'P', yu: 'kW',
      dots: [{ x: '10', y: 'R*100/1000', label: '10 A' }, { x: '50', y: 'R*2500/1000', label: '50 A' }, { x: '100', y: 'R*10', label: '100 A' }] },
    steps: [
      { say: 'A power line with a resistance of 5 ohms. The graph shows how much power it wastes as heat for each current it carries.', note: 'A 5 Ω power line: heat wasted against current' },
      { say: 'It is not a straight line. At 50 amps the cable wastes 12.5 kilowatts, but at 100 amps, 50 kilowatts. Double the current, four times the heat.', note: '50 A → 12.5 kW · 100 A → 50 kW: I × 2, P × 4' },
      { say: 'Why squared? Twice the current means twice as many coulombs each second. And to push twice the current through the cable needs twice the p.d., so each coulomb also loses twice the energy.', note: '2 × the coulombs per second × 2 × the joules each = 4 ×' },
      { say: 'Send the same power at ten times the voltage and the current falls ten times, to 10 amps. The heat falls to half a kilowatt: a hundred times less.', note: '10 A → 0.5 kW: 100 times less heat' },
      { say: 'What would a thicker cable, with a fifth of the resistance, do? Predict.', note: 'Predict: R = 1 Ω' },
      { do: [{ set: { 'Cable resistance': 1 } }], wait: 1, say: 'It wastes a fifth as much heat at every current. Useful, but cutting the current helped far more, because the current is squared.', note: 'R ÷ 5 → heat ÷ 5 · but I ÷ 10 → heat ÷ 100' }
    ] }
];
