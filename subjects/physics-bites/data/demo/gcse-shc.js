(window.PB_DEMO = window.PB_DEMO || {})['gcse-shc'] = [
  { after: 1, sim: 'plot', title: 'Same energy, different warming', spec: {
      x: [0, 20000], y: [0, 25], xl: 'energy supplied E (J)', yl: 'temperature rise Δθ (°C)',
      params: [{ n: 'm', label: 'Mass of each block', min: 0.5, max: 2, step: 0.5, v: 1, unit: 'kg' }],
      curves: [{ f: 'x/(m*4200)', c: 'blue', label: 'water, c = 4200 J/(kg °C)' }, { f: 'x/(m*900)', c: 'orange', label: 'aluminium, c = 900 J/(kg °C)' }],
      marks: [{ x: '9000', label: '9000 J', c: 'yellow' }],
      dots: [{ x: '9000', y: '9000/(m*4200)' }, { x: '9000', y: '9000/(m*900)' }],
      read: [{ label: 'With 9000 J: water warms', f: '9000/(m*4200)', unit: '°C', d: 1 }, { label: 'aluminium', f: '9000/(m*900)', unit: '°C', d: 1 }],
      ghost: true },
    steps: [
      { say: 'Each line shows how much 1 kilogram of a material warms up as energy is put in. Blue is water, orange is aluminium.', note: '1 kg of water and 1 kg of aluminium' },
      { say: 'Predict: give each one the same 9000 joules. Which warms more?', note: 'Predict: 9000 J each: which warms more?' },
      { say: 'Aluminium, by 10 degrees: 9000 divided by 1 times 900. Water warms by only 2.1 degrees, because it needs 4200 joules for each degree in each kilogram.', note: 'Δθ = E ÷ (mc): 9000 ÷ 900 = 10 °C · 9000 ÷ 4200 = 2.1 °C' },
      { say: 'A large specific heat capacity gives a flat line: lots of energy, little warming. That is why the sea warms slowly in summer and cools slowly in winter, and why water is used to carry heat in radiators.', note: 'Large c → flat line → slow to warm and to cool' },
      { do: [{ set: { 'Mass': 2 } }], say: 'Double the mass of each, and both lines become half as steep: the same energy is shared among twice as many particles. Now the aluminium warms by 5 degrees.', note: 'm = 2 kg → half the rise: 5.0 °C and 1.1 °C' }
    ] },
  { after: 3, sim: 'heating', title: 'Flat parts on a heating curve', steps: [
      { say: 'Half a kilogram of ice starts at minus 20 degrees Celsius, with a 1000 watt heater under it. Time is sped up, so 25 minutes take about 17 seconds.', note: '0.5 kg of ice at −20 °C · heater 1000 W' },
      { say: 'Predict the shape of the graph: will the temperature rise steadily all the time the heater is on?', note: 'Predict: a steady rise?' },
      { do: [{ press: 'Start' }], wait: 6, say: 'Here it goes. Keep an eye on the thermometer reading above the beaker.', note: 'Heater on' },
      { say: 'Now look at the graph. The first flat part is at 0 degrees: the ice was melting, and its temperature did not rise, although the heater stayed on the whole time.', note: 'Flat at 0 °C: melting' },
      { say: 'During melting, all the energy goes into breaking the bonds that hold the ice together, not into making the particles move faster. So the temperature stays the same.', note: 'Energy breaks bonds, not speeding particles up' },
      { say: 'The second flat part, boiling at 100 degrees, is about seven times longer. Boiling takes 2260 kilojoules for each kilogram against 334 for melting, because it pulls the molecules completely apart.', note: 'Boiling plateau ≈ 7 × melting: 2260 vs 334 kJ/kg' },
      { say: 'The sloping parts are where the temperature rises. The ice line is about twice as steep as the water line, because ice needs only half as much energy for each degree.', note: 'Ice slope = 2 × water slope: c(ice) = ½ c(water)' },
      { do: [{ press: 'Reset' }, { set: { 'Heater power': 2000 }, secs: 0 }, { press: 'Start' }], wait: 4, say: 'Now double the heater power to 2000 watts. Every stage takes half as long, but the flat parts sit at exactly the same temperatures, 0 and 100 degrees.', note: '2000 W: half the time, same plateaus at 0 °C and 100 °C' }
    ] }
];
