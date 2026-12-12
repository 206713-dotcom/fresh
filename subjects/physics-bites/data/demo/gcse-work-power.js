(window.PB_DEMO = window.PB_DEMO || {})['gcse-work-power'] = [
  { after: 1, sim: 'ramp', title: 'Work done lifting is stored, then returned', steps: [
      { do: [{ set: { 'Release height': 1 } }], say: 'The ball has a mass of 1 kilogram, so its weight is 9.8 newtons. Lifting it 1 metre at a steady speed takes a 9.8 newton force through 1 metre: 9.8 joules of work, now in the blue bar.', note: 'W = F × d = 9.8 N × 1 m = 9.8 J' },
      { do: [{ set: { 'Release height': 2 } }], say: 'Lift it to 2 metres and the work doubles, to 19.6 joules. The force is still its weight, but it moves twice as far.', note: '9.8 N × 2 m = 19.6 J' },
      { do: [{ set: { 'Release height': 4 } }], say: 'At 4 metres, 39.2 joules. All of that work is stored as gravitational potential energy.', note: '9.8 N × 4 m = 39.2 J = mgh' },
      { say: 'Predict: when the ball rolls back down, where does the 39.2 joules go?', note: 'Predict: where does the 39.2 J go?' },
      { do: [{ press: 'Release' }], wait: 2, say: 'Into the kinetic store. Now gravity does the work, pulling the ball down, and at the bottom the orange bar holds all 39.2 joules.', note: 'Gravity does work: Ep → Ek' },
      { do: [{ choose: 'on' }, { press: 'Release' }], wait: 2, say: 'Switch friction on. Friction pushes against the motion, so it does work too, and that work warms the ball and the track: the purple thermal bar.', note: 'Work against friction → thermal store' },
      { say: 'Whenever a force moves something, the work it does is energy moved from one store to another. Nothing is used up.', note: 'Work done = energy transferred' }
    ] },
  { after: 2, sim: 'plot', title: 'Same work, different power', spec: {
      x: [0, 12], y: [0, 3500], xl: 'time t (s)', yl: 'energy transferred E (J)',
      params: [{ n: 'm', label: 'Mass of each student', min: 30, max: 80, step: 5, v: 50, unit: 'kg' }],
      curves: [{ f: 'min(m*9.8*4*x/10, m*9.8*4)', c: 'blue', label: 'walks up in 10 s' }, { f: 'min(m*9.8*4*x/4, m*9.8*4)', c: 'orange', label: 'runs up in 4 s' }],
      read: [{ label: 'Work done', f: 'm*9.8*4', unit: 'J', d: 0 }, { label: 'Power walking', f: 'm*9.8*4/10', unit: 'W', d: 0 }, { label: 'running', f: 'm*9.8*4/4', unit: 'W', d: 0 }],
      ghost: true },
    steps: [
      { say: 'Two 50 kilogram students climb the same 4 metre staircase. Each line shows how much energy one of them has transferred, against time.', note: 'm = 50 kg each · height 4 m' },
      { say: 'Both lines end at the same height, 1960 joules: 50 times 9.8 times 4. They do exactly the same work.', note: 'W = mgh = 50 × 9.8 × 4 = 1960 J' },
      { say: 'Predict: which student has the greater power?', note: 'Predict: who has more power?' },
      { say: 'The runner. Her line is steeper: she transfers 1960 joules in 4 seconds, 490 joules every second, so 490 watts. The walker takes 10 seconds: only 196 watts.', note: 'P = W ÷ t: 1960 ÷ 4 = 490 W · 1960 ÷ 10 = 196 W' },
      { say: 'So power is the slope of an energy against time graph: the joules transferred in each second.', note: 'Power = slope of E–t graph' },
      { do: [{ set: { 'Mass': 80 } }], say: 'Two 80 kilogram students do more work on the same stairs, 3136 joules, so in the same times their powers are higher: 314 and 784 watts.', note: 'm = 80 kg: 3136 J → 314 W and 784 W' }
    ] }
];
