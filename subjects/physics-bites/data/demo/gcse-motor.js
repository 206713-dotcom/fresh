(window.PB_DEMO = window.PB_DEMO || {})['gcse-motor'] = [
  { after: 0, sim: 'motor', title: 'Fleming\'s left-hand rule in action', steps: [
    { do: [{ set: { 'Current': 3, 'Field': 0.5 } }], say: 'Here is a wire, seen end on, between the poles of a magnet. The field goes from north on the left to south on the right, and 3 amps flows out of the screen.', note: 'Field N → S (left to right) · I = 3 A out of the page ⊙' },
    { say: 'The force is straight up, 0.15 newtons. Check it with your left hand: first finger right for the field, second finger towards you for the current, and your thumb points up.', note: 'Left hand: Field → right · Current → out · thuMb → up' },
    { say: 'What will happen when the current flows the other way? Predict.', note: 'Predict: current into the page' },
    { do: [{ set: { 'Current': -3 } }], wait: 1, say: 'The wire is pushed down instead, with the same 0.15 newtons. Turning the magnet round would reverse the force too, and reversing both would send it back up.', note: 'Reverse I (or B) → the force reverses' },
    { do: [{ set: { 'Field': 1 } }], wait: 1, say: 'Double the field to 1 tesla, and the force doubles to 0.3 newtons. A stronger magnet pushes harder.', note: 'B doubled → F doubled: 0.30 N' },
    { say: 'This is what spins a motor. In a coil, the current goes one way along one side and back the other way along the opposite side, so one side is pushed up while the other is pushed down.', note: 'Opposite currents on the two sides → opposite forces → turning' }
  ] },
  { after: 1, sim: 'plot', title: 'How the turning effect changes as the coil turns', spec: {
      x: [0, 360], y: [-0.06, 0.06], xl: 'angle the coil has turned from flat (degrees)', yl: 'turning effect (N m)',
      params: [{ n: 'I', label: 'Current', min: 0.5, max: 3, step: 0.5, v: 1.5, unit: 'A' }],
      curves: [{ f: '0.016*I*cos(x*PI/180)', c: 'blue', label: 'one coil, no commutator' }],
      marks: [{ x: '90', label: 'upright', c: 'yellow' }, { x: '270', label: 'upright', c: 'yellow' }],
      trace: 0, ghost: true, xn: 'angle', xu: '°', yn: 'moment', yu: 'N m' },
    steps: [
      { say: 'A 20 turn coil carries 1.5 amps in a field of 0.4 tesla. Each side feels 0.6 newtons, one up and one down. This graph shows the turning effect as the coil goes round.', note: 'Each side: F = 0.60 N, one up and one down' },
      { say: 'At zero degrees the coil lies flat along the field. Each force acts 2 centimetres from the axle, so the turning effect is biggest: 0.6 times 0.02, twice, which is 0.024 newton metres.', note: 'Flat: 2 × 0.60 N × 0.02 m = 0.024 N m' },
      { say: 'Watch the dot reach 90 degrees, where the coil stands upright. The turning effect is zero: the forces are still there, but they pull straight through the axle, like pushing a door at its hinge.', note: 'Upright (90°): forces through the axle → no turning' },
      { say: 'What happens after 90 degrees, if the current keeps flowing the same way round the coil? Predict.', note: 'Predict: what happens past 90°?' },
      { say: 'The curve goes below zero: the forces now turn the coil backwards. Without help, the coil would swing to upright and just rock there.', note: 'Past 90°: the turning effect reverses → the coil only rocks' },
      { do: [{ set: { 'Current': 3 } }], wait: 1, say: 'Double the current and the turning effect doubles at every angle, but it still reverses after 90 degrees. The commutator, next, is the fix.', note: 'I doubled → turning effect doubled, but it still reverses' }
    ] },
  { after: 2, sim: 'plot', title: 'What the commutator does', spec: {
      x: [0, 360], y: [-0.03, 0.06], xl: 'angle the coil has turned from flat (degrees)', yl: 'turning effect (N m)',
      params: [{ n: 'c', label: 'Coils', min: 1, max: 3, step: 1, v: 1, unit: '' }],
      curves: [{ f: '0.024*cos(x*PI/180)', c: 'purple', dash: true, label: 'no commutator' },
               { f: '0.024*(c < 1.5 ? abs(cos(x*PI/180)) : c < 2.5 ? abs(cos(x*PI/180)) + abs(sin(x*PI/180)) : abs(cos(x*PI/180)) + abs(cos(x*PI/180 + PI/3)) + abs(cos(x*PI/180 + 2*PI/3)))', c: 'blue', label: 'with a split-ring commutator' }],
      marks: [{ x: '90', label: 'swap', c: 'yellow' }, { x: '270', label: 'swap', c: 'yellow' }] },
    steps: [
      { say: 'The dashed line is the coil from before, with no commutator: it pushes forwards for half a turn and backwards for the next half.', note: 'No commutator: forwards, then backwards' },
      { say: 'The blue line is the same coil with a split-ring commutator. Each time the coil passes upright, at 90 and 270 degrees, the commutator swaps its connections, so the current in each side reverses.', note: 'The commutator swaps the current at 90° and 270°' },
      { say: 'Reversing the current reverses the forces, so the backward half of the curve is flipped up. The turning effect is always forwards, and the coil keeps going round the same way.', note: 'Backward halves flipped → it always turns one way' },
      { say: 'It still drops to zero at the upright position. Nothing pushes there, so the coil\'s own momentum has to carry it through.', note: 'Still zero when upright: momentum carries it past' },
      { say: 'Predict what a second coil, set at right angles to the first, will do to the blue line.', note: 'Predict: add a second coil at 90°' },
      { do: [{ set: { 'Coils': 2 } }], wait: 1, say: 'The dips fill in. While one coil is upright and giving nothing, the other is lying flat and pushing its hardest.', note: '2 coils: one is always turning hard' },
      { do: [{ set: { 'Coils': 3 } }], wait: 1, say: 'With three coils the turning effect hardly changes as the motor spins: smooth and strong, with no dead spot. Real motors wind several coils like this on a soft iron core.', note: '3 coils: smooth, never zero' }
    ] }
];
