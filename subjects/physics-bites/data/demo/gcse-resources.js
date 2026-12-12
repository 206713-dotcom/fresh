(window.PB_DEMO = window.PB_DEMO || {})['gcse-resources'] = [
  { after: 1, sim: 'plot', title: 'How much power falling water gives', spec: {
      x: [0, 200], y: [0, 400], xl: 'height the water falls h (m)', yl: 'power, ignoring losses (MW)',
      params: [{ n: 'Q', label: 'Water flow', min: 10, max: 200, step: 10, v: 100, unit: 'm³ each second' }],
      curves: [{ f: 'Q*1000*9.8*x/1e6', c: 'blue', label: 'P = (mass each second) × g × h' }],
      dots: [{ x: '100', y: 'Q*1000*9.8*100/1e6', label: '100 m' }, { x: '200', y: 'Q*1000*9.8*200/1e6', label: '200 m' }],
      read: [{ label: 'Energy from 1 m³ falling 100 m', f: '1000*9.8*100/1e6', unit: 'MJ', d: 2 }, { label: 'Power at 100 m', f: 'Q*1000*9.8*100/1e6', unit: 'MW', d: 0 }],
      trace: 0, ghost: true, xn: 'h', xu: 'm', yn: 'P', yu: 'MW' },
    steps: [
      { say: 'This graph shows the power a hydroelectric dam could deliver against how far its water falls, with 100 cubic metres of water flowing through the turbines every second.', note: '100 m³ of water every second' },
      { say: 'Each cubic metre of water has a mass of 1000 kilograms. Falling 100 metres, it gives up m g h: 1000 times 9.8 times 100, almost 1 million joules.', note: 'mgh = 1000 × 9.8 × 100 = 980 000 J ≈ 1 MJ' },
      { say: 'With 100 cubic metres falling every second, that is 98 million joules every second: 98 megawatts, at the first dot.', note: '100 × 0.98 MJ each second = 98 MW' },
      { say: 'Predict: what happens to the power if the water falls twice as far?', note: 'Predict: twice the height?' },
      { say: 'It doubles, to 196 megawatts at the second dot. The energy stored in the raised water is m g h, so it grows in proportion to the height. That is why dams are built high in mountain valleys.', note: '200 m → 196 MW: P ∝ h' },
      { do: [{ set: { 'Water flow': 50 } }], say: 'In a dry season, with only 50 cubic metres flowing each second, the whole line drops to half. The water stored behind the dam is the energy store, and it needs rain to refill it.', note: 'Half the flow → half the power' }
    ] },
  { after: 2, sim: 'plot', title: 'Solar power through one day', spec: {
      x: [0, 24], y: [0, 5000], xl: 'time of day (hours)', yl: 'electrical power (W)',
      params: [{ n: 'S', label: 'Sunlight at noon', min: 100, max: 1000, step: 100, v: 1000, unit: 'W/m²' },
               { n: 'e', label: 'Panel efficiency', min: 0.1, max: 0.25, step: 0.05, v: 0.2, unit: '' }],
      curves: [{ f: '20*S*e*max(0, sin(PI*(x-6)/12))', c: 'orange', label: '20 m² of solar panels' }],
      area: 0, marks: [{ x: '6', label: 'sunrise', c: 'yellow' }, { x: '18', label: 'sunset', c: 'yellow' }],
      read: [{ label: 'Power at noon', f: '20*S*e', unit: 'W', d: 0 }, { label: 'Energy in the day', f: '20*S*e*24/PI/1000', unit: 'kWh', d: 1 }],
      trace: 0, ghost: true, xn: 'time', xu: 'h', yn: 'P', yu: 'W' },
    steps: [
      { say: 'This graph shows the electrical power from 20 square metres of solar panels across one bright day, from midnight to midnight.', note: '20 m² of panels, one sunny day' },
      { say: 'Before sunrise and after sunset the output is zero. Solar cells turn light into electricity as it arrives; they store nothing.', note: 'No light → no electricity' },
      { say: 'At noon, sunlight delivers 1000 watts to each square metre, and the panels turn 20 percent of it into electricity: 20 times 1000 times 0.2 is 4000 watts.', note: 'Noon: 20 m² × 1000 W/m² × 0.20 = 4000 W' },
      { say: 'The shaded area under the curve is the energy for the whole day, about 31 kilowatt hours.', note: 'Area under the curve = energy ≈ 31 kWh' },
      { say: 'Predict: on a dull, cloudy day, with only 300 watts on each square metre at noon, what happens to the curve?', note: 'Predict: only 300 W/m² at noon?' },
      { do: [{ set: { 'Sunlight': 300 } }], say: 'It sinks to less than a third of its height: 1200 watts at noon, and about 9 kilowatt hours for the whole day.', note: '300 W/m² → 1200 W at noon, ≈ 9 kWh' },
      { say: 'Solar power is free to run and releases no carbon dioxide, but it follows the weather and the clock, not our demand. It needs batteries or back-up from other power stations.', note: 'Renewable and clean, but needs storage or back-up' }
    ] }
];
