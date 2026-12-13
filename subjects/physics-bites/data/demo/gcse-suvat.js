(window.PB_DEMO = window.PB_DEMO || {})['gcse-suvat'] = [
  { after: 1, sim: 'motion', title: 'Watch a velocity–time graph being drawn', steps: [
    { do: [{ set: { 'Starting speed': 0, 'Acceleration': 2 } }], say: 'Let us start the car from rest, with an acceleration of two metres per second squared.', note: 'Start from rest: u = 0, a = 2 m/s²' },
    { say: 'Before it moves, predict: what shape will the velocity–time graph be?', note: 'Predict the shape of the v–t graph' },
    { do: [{ press: 'Go' }], wait: 3, say: 'Here it goes. Every second the velocity goes up by the same two metres per second, so the graph is a straight line.', note: 'Same rise every second → a straight line' },
    { say: 'Now look at the distance–time graph. It curves upwards, because each second the car covers more ground than the second before.', note: 'Distance–time curves upwards' },
    { say: 'The shaded area under the velocity line is a triangle. Half of eight seconds times sixteen metres per second is sixty-four metres, and that is exactly the distance the car has gone.', note: 'Area under v–t = ½ × 8 × 16 = 64 m' },
    { do: [{ press: 'Reset' }, { set: { 'Starting speed': 16, 'Acceleration': -2 } }], say: 'Now the opposite. Start at sixteen metres per second and brake at two metres per second squared.', note: 'u = 16 m/s, a = −2 m/s²' },
    { do: [{ press: 'Go' }], wait: 3, say: 'The line slopes down, and it stops at zero after eight seconds: sixteen divided by two. A negative acceleration here means slowing down.', note: 'Slopes down to zero at 16 ÷ 2 = 8 s' }
  ] },
  { after: 2, sim: 'plot', title: 'Why v² = u² + 2as', spec: {
      x: [0, 100], y: [0, 30], xl: 'distance s (m)', yl: 'speed v (m/s)',
      params: [{ n: 'u', label: 'Starting speed u', min: 0, max: 20, step: 1, v: 0, unit: 'm/s' }, { n: 'a', label: 'Acceleration a', min: 0.5, max: 4, step: 0.5, v: 2, unit: 'm/s²' }],
      curves: [{ f: 'sqrt(u*u + 2*a*x)', c: 'blue', label: 'v = √(u² + 2as)' }], trace: 0, ghost: true, xn: 's', xu: 'm', yn: 'v', yu: 'm/s' },
    steps: [
      { say: 'This graph shows speed against distance, not against time.', note: 'Speed against distance' },
      { say: 'It rises steeply at first and then flattens. The car gains speed at a steady rate per second, but at higher speeds each second covers more metres, so the gain per metre gets smaller.', note: 'Steep at first, then flatter' },
      { do: [{ set: { 'Acceleration': 4 } }], say: 'Double the acceleration, and the whole curve lifts: at every distance the speed squared is bigger by two a s.', note: 'Bigger a → higher curve' },
      { do: [{ set: { 'Starting speed': 15 } }], say: 'Give it a starting speed and the curve begins at u instead of zero.', note: 'The curve starts at u' }
    ] }
];
