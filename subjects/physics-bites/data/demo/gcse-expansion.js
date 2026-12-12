(window.PB_DEMO = window.PB_DEMO || {})['gcse-expansion'] = [
  { after: 0, sim: 'plot', title: 'How much does a steel bridge grow?', spec: {
      x: [0, 40], y: [0, 80], xl: 'temperature rise Δθ (°C)', yl: 'increase in length (cm)',
      params: [{ n: 'L', label: 'Length of the bridge', min: 100, max: 1000, step: 100, v: 1000, unit: 'm' }],
      curves: [{ f: '0.0012*L*x', c: 'blue', label: 'steel' }, { f: '0.0018*L*x', c: 'orange', dash: true, label: 'brass' }],
      marks: [{ x: '30', label: 'a hot afternoon: +30 °C', c: 'yellow' }],
      dots: [{ x: '30', y: '0.0012*L*30' }],
      read: [{ label: 'Steel bridge grows, for +30 °C', f: '0.0012*L*30', unit: 'cm', d: 1 }],
      trace: 0, ghost: true, xn: 'Δθ', xu: '°C', yn: 'growth', yu: 'cm' },
    steps: [
      { say: 'The blue line shows how much a steel bridge 1 kilometre long grows as it warms up.', note: 'Steel bridge, 1000 m long' },
      { say: 'On a summer afternoon it might warm by 30 degrees. Read the line there: it grows by 36 centimetres.', note: '+30 °C → 36 cm longer' },
      { say: 'That is less than 4 hundredths of one percent of its length. But if the ends were fixed, the steel would push on them with an enormous force and buckle. So bridges sit on rollers, with expansion joints.', note: 'Tiny fraction, huge force if stopped → gaps and rollers' },
      { say: 'The line is straight: each extra degree adds the same growth, because each degree makes the particles vibrate a little more and sit a little further apart.', note: 'Same growth for each degree' },
      { say: 'Predict: how much would a bridge only 100 metres long grow, for the same 30 degrees?', note: 'Predict: a 100 m bridge?' },
      { do: [{ set: { 'Length': 100 } }], say: 'Ten times less: 3.6 centimetres. Every metre of steel grows by the same tiny amount, so a longer bridge grows more in total.', note: '100 m → 3.6 cm: growth ∝ length' },
      { say: 'The dashed orange line is the same bridge made of brass. Brass expands about one and a half times as much as steel, which is why a brass and steel strip bends when it is heated.', note: 'Brass ≈ 1.5 × steel → bimetallic strips bend' }
    ] },
  { after: 4, sim: 'plot', title: 'Water is densest at 4 °C', spec: {
      x: [0, 10], y: [999.6, 1000], xl: 'temperature θ (°C)', yl: 'density of water (kg/m³)',
      params: [{ n: 'T', label: 'Water temperature', min: 0, max: 10, step: 0.5, v: 10, unit: '°C' }],
      curves: [{ f: '999.97 - 0.0081*(x-4)*(x-4)', c: 'blue', label: 'water' }],
      marks: [{ x: '4', label: '4 °C', c: 'green' }],
      dots: [{ x: 'T', y: '999.97 - 0.0081*(T-4)*(T-4)', label: 'this water' }],
      read: [{ label: 'Density', f: '999.97 - 0.0081*(T-4)*(T-4)', unit: 'kg/m³', d: 2 }] },
    steps: [
      { say: 'This curve shows the density of water between 0 and 10 degrees Celsius. Look at the scale: the changes are tiny, less than half a kilogram in every cubic metre, but they matter.', note: 'Density of water, 0 to 10 °C (note the scale)' },
      { do: [{ set: { 'Water temperature': 4 }, secs: 2.5 }], say: 'Cool the water from 10 degrees to 4. Like most liquids, it gets denser as it cools: the dot climbs.', note: '10 °C → 4 °C: denser as it cools' },
      { do: [{ set: { 'Water temperature': 0 }, secs: 2.5 }], say: 'Now keep cooling, from 4 degrees down to 0. Strangely, the dot falls: below 4 degrees water gets less dense as it cools. So water is densest at 4 degrees.', note: '4 °C → 0 °C: less dense! Densest at 4 °C' },
      { say: 'Predict: in a pond in winter, where will the 4 degree water end up?', note: 'Predict: where does 4 °C water go?' },
      { say: 'At the bottom, because it is the densest. The colder water, near 0 degrees, is less dense, so it stays on top, and that is where the ice forms.', note: 'Densest 4 °C water sinks; coldest water stays on top' },
      { say: 'Ice is less dense again, so it floats and covers the pond like a lid. It insulates the 4 degree water below, and the fish survive the winter.', note: 'Ice floats and insulates: ponds freeze from the top' }
    ] }
];
