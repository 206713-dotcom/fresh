(window.PB_DEMO = window.PB_DEMO || {})['gcse-moments'] = [
  { after: 0, sim: 'plot', title: 'Why door handles are far from the hinges', spec: {
      x: [0, 1], y: [0, 200], xl: 'distance from the hinge d (m)', yl: 'force needed F (N)',
      params: [{ n: 'M', label: 'Moment needed', min: 4, max: 20, step: 1, v: 16, unit: 'N m' }],
      curves: [{ f: 'M/x', c: 'blue', label: 'F = moment ÷ d' }],
      marks: [{ x: '0.8', label: 'handle', c: 'green' }],
      dots: [{ x: '0.8', y: 'M/0.8' }, { x: '0.1', y: 'M/0.1', label: 'near the hinge' }],
      read: [{ label: 'Force at the handle (0.8 m)', f: 'M/0.8', unit: 'N', d: 0 }, { label: 'at 0.1 m', f: 'M/0.1', unit: 'N', d: 0 }],
      trace: 0, ghost: true, xn: 'd', xu: 'm', yn: 'F', yu: 'N' },
    steps: [
      { say: 'To swing this door open you need a turning effect, a moment, of 16 newton metres. The curve shows the force you need against how far from the hinge you push.', note: 'Moment needed: 16 N m' },
      { say: 'At the handle, 0.8 metres from the hinge, you need only 20 newtons, because 20 times 0.8 is 16.', note: 'At the handle: 20 N × 0.8 m = 16 N m' },
      { say: 'Predict: what force would you need if you pushed only 0.1 metres from the hinge?', note: 'Predict: push at 0.1 m?' },
      { say: '160 newtons, eight times as much, because the distance is eight times smaller. Look how steeply the curve climbs as you get close to the hinge.', note: 'At 0.1 m: 160 N × 0.1 m = 16 N m' },
      { say: 'The moment is force times distance, so a long distance lets a small force do the same turning. That is also why a long spanner loosens a tight nut.', note: 'Bigger d → smaller F for the same moment' },
      { do: [{ set: { 'Moment': 8 } }], say: 'A lighter door that needs only 8 newton metres halves the force at every distance: 10 newtons at the handle.', note: 'Moment 8 N m → 8 ÷ 0.8 = 10 N at the handle' }
    ] },
  { after: 1, sim: 'moments', title: 'Balancing a see-saw', steps: [
      { say: 'The left weight is 6 newtons, 0.4 metres from the pivot. The right weight is 3 newtons, 0.6 metres from the pivot.', note: 'Left 6 N at 0.4 m · right 3 N at 0.6 m' },
      { say: 'The left weight turns the beam anticlockwise with 6 times 0.4, which is 2.4 newton metres. The right one turns it clockwise with 3 times 0.6, only 1.8. So the beam tips down on the left.', note: '2.4 N m anticlockwise > 1.8 N m clockwise' },
      { say: 'Predict: what should the right weight be to balance the beam? Remember, it sits further out.', note: 'Predict: what right weight balances?' },
      { do: [{ set: { 'Right weight': 4 } }], wait: 1, say: '4 newtons. 4 times 0.6 is 2.4 newton metres, the same as the left, so the beam levels out.', note: '4 N × 0.6 m = 2.4 N m = 6 N × 0.4 m' },
      { say: 'The lighter weight balances the heavier one because it is further from the pivot: a smaller force at a bigger distance gives the same turning effect. The pivot pushes up with 10 newtons, so the forces balance too.', note: 'Pivot pushes up 6 + 4 = 10 N' },
      { do: [{ set: { 'Right weight': 6 } }], wait: 1, say: 'Make the right weight 6 newtons, and its clockwise moment, 3.6 newton metres, wins. The beam tips the other way.', note: '6 N × 0.6 m = 3.6 N m clockwise wins' },
      { do: [{ set: { 'Left weight': 9 } }], wait: 1, say: 'Now raise the left weight to 9 newtons: 9 times 0.4 is also 3.6. Balanced again. Whatever you change, balance means the two moments are equal.', note: '9 × 0.4 = 6 × 0.6 = 3.6 N m: balanced' }
    ] },
  { after: 4, sim: 'plot', title: 'When does a box topple?', spec: {
      x: [0, 1], y: [0, 90], xl: 'height of the centre of gravity h (m)', yl: 'tilt before it topples (°)',
      params: [{ n: 'w', label: 'Width of the base', min: 0.2, max: 1, step: 0.1, v: 0.4, unit: 'm' }],
      curves: [{ f: 'atan((w/2)/x)*180/PI', c: 'blue', label: 'tipping angle' }],
      marks: [{ x: '0.3', label: 'h = 0.3 m', c: 'yellow' }],
      dots: [{ x: '0.3', y: 'atan((w/2)/0.3)*180/PI' }],
      read: [{ label: 'Tipping angle with h = 0.3 m', f: 'atan((w/2)/0.3)*180/PI', unit: '°', d: 0 }],
      trace: 0, ghost: true, xn: 'h', xu: 'm', yn: 'angle', yu: '°' },
    steps: [
      { say: 'This graph shows how far a box can be tilted before it falls over, against how high its centre of gravity is. The box is 0.4 metres wide.', note: 'Base 0.4 m wide · tilt it until it falls' },
      { say: 'It topples once the vertical line through its centre of gravity passes outside the bottom corner. Then the weight’s moment turns it further over instead of back.', note: 'Weight’s line outside the base → it topples' },
      { say: 'With the centre of gravity 0.3 metres up, that happens at a tilt of 34 degrees.', note: 'h = 0.3 m → it can tilt 34°' },
      { say: 'Follow the curve to the right: the higher the centre of gravity, the less tilt it takes for the weight’s line to pass the corner.', note: 'Higher centre of gravity → topples sooner' },
      { say: 'Predict: what happens to the whole curve if the base is made wider?', note: 'Predict: a wider base?' },
      { do: [{ set: { 'Width': 0.8 } }], say: 'It rises. With a 0.8 metre base, the same height can tilt to 53 degrees, because the corner is further out.', note: 'Base 0.8 m → it can tilt 53°' },
      { say: 'A low centre of gravity and a wide base: that is why racing cars are low and wide, and why a Bunsen burner has a heavy, broad base.', note: 'Stable: low centre of gravity, wide base' }
    ] }
];
