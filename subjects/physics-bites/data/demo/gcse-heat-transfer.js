(window.PB_DEMO = window.PB_DEMO || {})['gcse-heat-transfer'] = [
  { after: 2, sim: 'plot', title: 'Hotter emits more; matt black beats shiny', spec: {
      x: [0, 100], y: [0, 1100], xl: 'surface temperature (°C)', yl: 'infrared emitted (W/m²)',
      params: [{ n: 'c', label: 'Temperature of the cube', min: 20, max: 100, step: 5, v: 80, unit: '°C' }],
      curves: [{ f: '0.95*5.67e-8*pow(x+273, 4)', c: 'blue', label: 'matt black surface' }, { f: '0.05*5.67e-8*pow(x+273, 4)', c: 'orange', label: 'shiny silver surface' }],
      marks: [{ x: 'c', label: 'the cube', c: 'yellow' }],
      dots: [{ x: 'c', y: '0.95*5.67e-8*pow(c+273, 4)' }, { x: 'c', y: '0.05*5.67e-8*pow(c+273, 4)' }],
      read: [{ label: 'Matt black face', f: '0.95*5.67e-8*pow(c+273, 4)', unit: 'W/m²', d: 0 }, { label: 'shiny face', f: '0.05*5.67e-8*pow(c+273, 4)', unit: 'W/m²', d: 0 }] },
    steps: [
      { say: 'Every object gives out infrared, even a cold one. The blue curve shows how much each square metre of a matt black surface emits, against its temperature.', note: 'All objects emit infrared' },
      { say: 'Hotter objects emit more. From 20 degrees to 100 degrees, the emission more than doubles, and it keeps rising faster and faster.', note: 'Hotter → more infrared emitted' },
      { say: 'The orange curve is a shiny silver surface at the same temperatures. It emits only a small fraction as much: a shiny surface is a poor emitter, just as it is a poor absorber.', note: 'Shiny: poor emitter and poor absorber' },
      { say: 'Predict: a Leslie cube full of water at 80 degrees has one matt black face and one shiny face. Which face will the infrared detector pick up most from?', note: 'Predict: Leslie cube at 80 °C, black or shiny face?' },
      { say: 'The matt black face. Same water, same temperature, but the black face emits about 836 watts from each square metre, while the shiny face emits only about 44.', note: '80 °C: black ≈ 836 W/m² · shiny ≈ 44 W/m²' },
      { do: [{ set: { 'Temperature of the cube': 40 } }], say: 'As the water cools to 40 degrees, both faces emit less, about 517 and 27, but the matt black face still emits far more. That is why cooling fins are often painted black.', note: '40 °C: black ≈ 517 W/m² · shiny ≈ 27 W/m²' }
    ] },
  { after: 3, sim: 'plot', title: 'Why a hot drink cools quickly, then slowly', spec: {
      x: [0, 60], y: [0, 90], xl: 'time t (minutes)', yl: 'temperature (°C)',
      params: [{ n: 'k', label: 'Insulation (cooling time)', min: 5, max: 40, step: 1, v: 15, unit: 'min' },
               { n: 'R', label: 'Room temperature', min: 0, max: 30, step: 1, v: 20, unit: '°C' }],
      curves: [{ f: 'R + (80 - R)*exp(-x/k)', c: 'orange', label: 'the tea' }],
      marks: [{ y: 'R', label: 'room temperature', c: 'teal' }],
      dots: [{ x: '10', y: 'R + (80 - R)*exp(-10/k)', label: '10 min' }, { x: '20', y: 'R + (80 - R)*exp(-20/k)', label: '20 min' }],
      read: [{ label: 'After 10 min', f: 'R + (80 - R)*exp(-10/k)', unit: '°C', d: 0 }, { label: 'after 20 min', f: 'R + (80 - R)*exp(-20/k)', unit: '°C', d: 0 }],
      trace: 0, ghost: true, xn: 't', xu: 'min', yn: 'θ', yu: '°C' },
    steps: [
      { say: 'A mug of tea at 80 degrees sits in a room at 20 degrees. The curve shows its temperature over an hour.', note: 'Tea at 80 °C in a room at 20 °C' },
      { say: 'At first it cools quickly. It emits far more infrared than it absorbs from the cooler room, and it also loses heat to the air by conduction and convection.', note: 'Hot: loses energy much faster than it gains it' },
      { say: 'Read the readout. After 10 minutes it is at about 51 degrees, a drop of 29. In the next 10 minutes it falls only to about 36, a drop of 15.', note: '0–10 min: −29 °C · 10–20 min: −15 °C' },
      { say: 'Why does it slow down? The closer the tea gets to room temperature, the smaller the gap between the energy it gives out and the energy it takes in.', note: 'Smaller temperature difference → slower cooling' },
      { say: 'It levels off at 20 degrees, where it absorbs energy exactly as fast as it emits it. Its temperature then stays constant: a balance.', note: 'Room temperature: absorbs = emits → constant' },
      { say: 'Predict: what will the curve look like if the mug is well insulated?', note: 'Predict: an insulated mug?' },
      { do: [{ set: { 'Insulation': 40 } }], say: 'It cools far more slowly: after 10 minutes it is still about 67 degrees. It still ends at room temperature, only later.', note: 'Insulated: still ≈ 67 °C after 10 min' },
      { do: [{ set: { 'Room temperature': 5 } }], say: 'Take it outside on a cold day, at 5 degrees, and it cools faster, because the gap is bigger, and it settles at the new, colder balance.', note: 'Colder room → bigger gap → faster cooling, lower end' }
    ] }
];
