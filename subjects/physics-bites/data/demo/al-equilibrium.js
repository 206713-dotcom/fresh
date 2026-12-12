(window.PB_DEMO = window.PB_DEMO || {})['al-equilibrium'] = [
  { after: 0, sim: 'plot', title: 'A couple has the same torque about every point', spec: {
      x: [-1, 2], y: [-8, 12], xl: 'position of the point we take moments about (m)', yl: 'anticlockwise moment (N m)',
      params: [{ n: 'F', label: 'Each force', min: 1, max: 10, step: 1, v: 5, unit: 'N' },
               { n: 'd', label: 'Distance between the forces', min: 0.2, max: 1.5, step: 0.1, v: 1, unit: 'm' },
               { n: 'p', label: 'Chosen point', min: -1, max: 2, step: 0.25, v: 0.5, unit: 'm' }],
      curves: [{ f: 'F*(d - x)', c: 'blue', label: 'upward force (at x = d)' }, { f: 'F*x', c: 'orange', label: 'downward force (at x = 0)' }, { f: 'F*d', c: 'green', label: 'total' }],
      ghost: true,
      marks: [{ x: 'p' }],
      dots: [{ x: 'p', y: 'F*(d - p)', c: 'blue' }, { x: 'p', y: 'F*p', c: 'orange' }, { x: 'p', y: 'F*d', c: 'green' }],
      read: [{ label: 'Upward force', f: 'F*(d - p)', unit: 'N m', d: 2 }, { label: 'Downward force', f: 'F*p', unit: 'N m', d: 2 }, { label: 'Total', f: 'F*d', unit: 'N m', d: 2 }] },
    steps: [
      { say: 'A couple: two equal 5 newton forces in opposite directions, 1 metre apart, with the downward one at zero and the upward one on the right. They add to zero, so they cannot move the object along, but they do turn it.', note: 'Couple: 5 N down at x = 0, 5 N up at x = 1.0 m' },
      { say: 'Take moments about the point halfway between them. Each force is 0.5 metres away and both turn the same way, anticlockwise: 2.5 plus 2.5 is 5 newton metres.', note: 'About the midpoint: 2.50 + 2.50 = 5.00 N m' },
      { say: 'Predict: if we take moments about a different point, will the total change?', note: 'Predict: move the point' },
      { do: [{ set: { 'Chosen point': 0 } }], say: 'About the point where the downward force acts, that force has no moment at all, and the upward force, 1 metre away, gives all 5 newton metres.', note: 'About x = 0: 0 + 5.00 = 5.00 N m' },
      { do: [{ set: { 'Chosen point': 2 }, secs: 2 }], wait: 1, say: 'Now a point outside the pair, 1 metre beyond the upward force. The forces now turn opposite ways: 10 newton metres one way and 5 the other. The total is still 5, and the green line is flat.', note: 'About x = 2 m: 10.00 − 5.00 = 5.00 N m, the same' },
      { say: 'So the torque of a couple does not depend on the point: it is always one of the forces times the perpendicular distance between them.', note: 'Torque of a couple = F × d, about any point' },
      { do: [{ set: { 'Distance between': 0.5 } }], say: 'Bring the forces closer, half a metre apart, and the torque halves to 2.5 newton metres. That is why a wide steering wheel is easier to turn: the same pull from each hand makes a bigger couple.', note: 'd = 0.5 m: torque 2.50 N m. A wider grip → more torque' }
    ] },
  { after: 1, sim: 'moments', title: 'Both conditions for equilibrium', steps: [
    { say: 'A light beam rests on a pivot. A 6 newton weight sits 0.4 metres to the left of the pivot, and a 3 newton weight 0.6 metres to the right.', note: '6 N at 0.40 m (left), 3 N at 0.60 m (right)' },
    { say: 'It turns, but not simply because the left weight is heavier. The moments are 6 times 0.4, which is 2.4 newton metres anticlockwise, against 3 times 0.6, which is 1.8 clockwise. The bigger moment wins.', note: '2.40 N m anticlockwise > 1.80 N m clockwise' },
    { say: 'Predict: what weight on the right would balance it?', note: 'Predict: the weight that balances' },
    { do: [{ set: { 'Right weight': 4 } }], wait: 1, say: '4 newtons: 4 times 0.6 is 2.4, equal to the moment on the left, and the beam levels out.', note: '4 N × 0.60 m = 2.40 N m: balanced' },
    { say: 'Equal moments are only half of equilibrium. There must also be no resultant force, so the pivot pushes up with 10 newtons, the total of the two weights.', note: 'Pivot pushes up with 6 + 4 = 10 N: no resultant force' },
    { do: [{ set: { 'Left weight': 9, 'Right weight': 6 } }], wait: 1, say: 'Make the weights one and a half times bigger, 9 and 6 newtons. It still balances, because both moments grow by the same factor, to 3.6 newton metres, but now the pivot must take 15 newtons.', note: '9 × 0.40 = 6 × 0.60 = 3.60 N m; pivot force 15 N' },
    { say: 'Taking moments about the pivot was a good choice: the pivot force has no moment about its own point, so it dropped out. Always take moments about the point where an unknown force acts.', note: 'Take moments about an unknown force: it drops out' }
  ] },
  { after: 4, sim: 'plot', title: 'Why a loaded string can never be straight', spec: {
      x: [0, 45], y: [0, 300], xl: 'angle of each half below the horizontal θ (degrees)', yl: 'tension in the string T (N)',
      params: [{ n: 'W', label: 'Hanging weight', min: 10, max: 50, step: 10, v: 20, unit: 'N' },
               { n: 'th', label: 'Angle θ', min: 1, max: 45, step: 1, v: 30, unit: '°' }],
      curves: [{ f: 'W/(2*sin(x*PI/180))', c: 'blue', label: 'T = W / (2 sin θ)' }],
      ghost: true,
      marks: [{ x: 'th' }, { y: 'W', label: 'the weight W', c: 'green' }],
      dots: [{ x: 'th', y: 'W/(2*sin(th*PI/180))' }],
      read: [{ label: 'Tension T', f: 'W/(2*sin(th*PI/180))', unit: 'N', d: 1 }, { label: 'T ÷ W', f: '1/(2*sin(th*PI/180))', d: 2 }] },
    steps: [
      { say: 'A 20 newton weight hangs from the middle of a string. With each half at 30 degrees below the horizontal, the tension in the string is 20 newtons, the same as the weight.', note: 'W = 20 N, θ = 30°: T = 20.0 N' },
      { say: 'Why? Only the vertical parts of the two tensions hold the weight up. Each half gives T sine theta, so 2 T sine theta must equal W, and sine 30 degrees is a half.', note: 'Vertical: 2T sin θ = W' },
      { say: 'Predict: what happens to the tension as the string is pulled tighter, closer to straight?', note: 'Predict: flatten the string' },
      { do: [{ set: { 'Angle': 10 } }], say: 'At 10 degrees the tension is 57.6 newtons, almost three times the weight.', note: 'θ = 10°: T = 57.6 N' },
      { do: [{ set: { 'Angle': 2 }, secs: 2 }], wait: 1, say: 'At 2 degrees it is 286.5 newtons. The string is so nearly horizontal that its vertical part is tiny, and only a huge tension gives enough upward pull.', note: 'θ = 2°: T = 286.5 N. Tiny vertical part → huge tension' },
      { say: 'As the angle goes to zero, the tension grows without limit. That is why a loaded washing line always sags: no string can be pulled perfectly straight with a weight hanging on it.', note: 'θ → 0: T → ∞, so a loaded line always sags' },
      { do: [{ set: { 'Hanging weight': 40, 'Angle': 10 } }], say: 'Double the weight and the tension doubles at every angle: 115.2 newtons at 10 degrees. The shape of the curve does not change.', note: 'W = 40 N: T doubles (115.2 N at 10°)' }
    ] }
];
