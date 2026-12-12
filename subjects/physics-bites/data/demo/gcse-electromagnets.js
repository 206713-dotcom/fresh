(window.PB_DEMO = window.PB_DEMO || {})['gcse-electromagnets'] = [
  { after: 0, sim: 'plot', title: 'The field around a wire fades with distance', spec: {
      x: [0, 10], y: [0, 250], xl: 'distance from the wire (cm)', yl: 'magnetic field (μT)',
      params: [{ n: 'I', label: 'Current', min: 1, max: 20, step: 1, v: 10, unit: 'A' }],
      curves: [{ f: '20*I/x', c: 'blue', label: 'field of the wire' }],
      marks: [{ y: '50', label: 'Earth\'s field', c: 'green' }],
      trace: 0, ghost: true, xn: 'r', xu: 'cm', yn: 'B', yu: 'μT' },
    steps: [
      { say: 'This graph shows how strong the magnetic field is at different distances from a long straight wire carrying 10 amps.', note: 'Field strength against distance, 10 A in the wire' },
      { say: 'Close to the wire the field is strong; further out it fades. Halve the distance and the field doubles: at 4 centimetres it is 50 microtesla, at 2 centimetres it is 100.', note: '4 cm: 50 μT · 2 cm: 100 μT' },
      { say: '50 microtesla is about as strong as the Earth\'s field, the green line. That is why a compass a few centimetres from the wire swings round to follow the circles, while one far away still points north.', note: 'Closer than about 4 cm, the wire beats the Earth\'s field' },
      { say: 'What will doubling the current do to this curve? Predict.', note: 'Predict: I = 20 A' },
      { do: [{ set: { 'Current': 20 } }], wait: 1, say: 'The field doubles at every distance. Now the wire matches the Earth\'s field as far out as 8 centimetres.', note: '20 A: field doubled everywhere · 50 μT at 8 cm' },
      { say: 'Reversing the current would reverse the direction of the circles, but their strength, which is what this graph shows, would stay the same.', note: 'Reverse I: same strength, opposite direction' }
    ] },
  { after: 2, sim: 'plot', title: 'What an iron core does', spec: {
      x: [0, 5], y: [0, 2.5], xl: 'current in the coil (A)', yl: 'magnetic field inside (T)',
      params: [{ n: 'N', label: 'Turns', min: 100, max: 400, step: 50, v: 200, unit: 'turns' }],
      curves: [{ f: '2*tanh(0.549*N/200*x)', c: 'orange', label: 'with a soft iron core' }, { f: '4*PI*1e-7*N/0.1*x', c: 'blue', label: 'air core' }],
      ghost: true, read: [{ label: 'Air core at 1 A', f: '4*PI*1e-4*N/0.1', unit: 'mT', d: 2 }, { label: 'Iron core at 1 A', f: '2*tanh(0.549*N/200)', unit: 'T', d: 2 }] },
    steps: [
      { say: 'A coil of 200 turns, 10 centimetres long. The blue line is the field inside it with nothing in the middle.', note: '200 turns on a 10 cm tube, air core' },
      { say: 'The blue line hardly leaves the axis: at 1 amp the field is only 2.5 millitesla. More current gives more field, but on this scale it stays tiny.', note: 'Air core at 1 A: 2.51 mT' },
      { say: 'The orange curve is the same coil with a soft iron rod slid inside. It shoots up: at 1 amp, 1 tesla, about 400 times stronger. The coil\'s field magnetises the iron, and the iron\'s own field adds to it.', note: 'Iron core at 1 A: 1.00 T, about 400 times stronger' },
      { say: 'What will twice as many turns do? Predict.', note: 'Predict: 400 turns' },
      { do: [{ set: { 'Turns': 400 } }], wait: 1, say: 'Both rise. The air core field doubles to 5 millitesla at 1 amp, because each turn adds its own field, and the iron core curve climbs faster too, to 1.6 tesla.', note: '400 turns at 1 A: air 5.03 mT, iron 1.60 T' },
      { say: 'But the orange curve levels off near 2 tesla. Once the iron is fully magnetised, extra current helps only as much as it would with no iron at all.', note: 'The iron saturates near 2 T' },
      { say: 'Soft iron also loses its magnetism as soon as the current stops. That is why a scrapyard crane can drop its load, and why steel, which stays magnetised, is no good.', note: 'Soft iron: switch off, the magnetism goes' }
    ] }
];
