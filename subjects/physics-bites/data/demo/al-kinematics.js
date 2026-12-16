(window.PB_DEMO = window.PB_DEMO || {})['al-kinematics'] = [
  { after: 1, sim: 'motion', title: 'Gradient of a tangent, area under a line', steps: [
    { do: [{ set: { 'Starting speed': 0, 'Acceleration': 3 } }], say: 'The car starts from rest, with an acceleration of 3 metres per second squared.', note: 'u = 0, a = 3 m/s²' },
    { do: [{ press: 'Go' }], wait: 4, say: 'Watch the distance time graph on the left curve upwards. The green dashed line touching it is the tangent, and its slope is the velocity at that instant.', note: 'The green tangent\'s slope = the velocity now' },
    { say: 'After 8 seconds the car has gone 96 metres. Dividing 96 by 8 gives 12 metres per second, but that is only the average velocity over the whole trip.', note: '96 m ÷ 8 s = 12 m/s: only the average' },
    { say: 'The readout says the velocity at 8 seconds is 24 metres per second, twice the average. On a curve, the velocity at an instant is the gradient of the tangent, not one reading divided by another.', note: 'Tangent gradient at 8 s = 24 m/s, twice the average' },
    { say: 'On the velocity time graph, the gradient is the acceleration: 24 metres per second gained in 8 seconds is 3 metres per second squared. The shaded area is a triangle, half of 8 times 24, which is 96 metres: the displacement again.', note: 'v–t: gradient 24 ÷ 8 = 3 m/s², area ½ × 8 × 24 = 96 m' },
    { do: [{ press: 'Reset' }, { set: { 'Starting speed': 20, 'Acceleration': -2.5 } }], say: 'Now start at 20 metres per second and brake at 2.5 metres per second squared.', note: 'u = 20 m/s, a = −2.5 m/s²' },
    { do: [{ press: 'Go' }], wait: 4, say: 'This time the distance graph bends the other way, and the tangent gets flatter and flatter. At 8 seconds it is horizontal: zero gradient, zero velocity, after 80 metres.', note: 'Tangent flattens to zero gradient: stopped at 8 s, after 80 m' }
  ] },
  { after: 2, sim: 'plot', title: 'SUVAT from the area under one straight line', spec: {
      x: [0, 10], y: [0, 30], xl: 'time t (s)', yl: 'velocity v (m/s)',
      params: [{ n: 'u', label: 'Starting velocity u', min: 0, max: 10, step: 1, v: 4, unit: 'm/s' },
               { n: 'a', label: 'Acceleration a', min: 0, max: 2, step: 0.5, v: 2, unit: 'm/s²' },
               { n: 'T', label: 'Time t', min: 1, max: 10, step: 1, v: 6, unit: 's' }],
      curves: [{ f: 'x <= T ? u + a*x : 0', c: 'blue', label: 'v = u + at' }, { f: 'u', c: 'orange', dash: true, label: 'v = u' }],
      area: 0, ghost: true,
      read: [{ label: 'v', f: 'u + a*T', unit: 'm/s', d: 1 }, { label: 'ut', f: 'u*T', unit: 'm', d: 1 }, { label: '½at²', f: '0.5*a*T*T', unit: 'm', d: 1 }, { label: 's = ½(u + v)t', f: '0.5*(2*u + a*T)*T', unit: 'm', d: 1 }] },
    steps: [
      { say: 'Here is a velocity time graph for constant acceleration: a straight line starting at 4 metres per second and rising by 2 metres per second every second, for 6 seconds.', note: 'u = 4 m/s, a = 2 m/s², t = 6 s' },
      { say: 'Its gradient is the acceleration, so after t seconds the velocity has risen by a times t. After 6 seconds that is 4 plus 12, which is 16 metres per second. That is v equals u plus a t.', note: 'Gradient → v = u + at = 4 + 2 × 6 = 16 m/s' },
      { say: 'The displacement is the shaded area. The orange dashed line at 4 metres per second cuts it into a rectangle and a triangle. Predict their areas before I read them out.', note: 'Predict: the rectangle and the triangle' },
      { say: 'The rectangle is u times t: 4 times 6 is 24 metres. The triangle on top is half of 6 times 12, which is 36 metres, and that is one half a t squared.', note: 'Rectangle ut = 24 m, triangle ½at² = 36 m' },
      { say: 'Together, 60 metres. Or treat the whole shape as a trapezium: the average of 4 and 16 is 10, times 6 seconds, is 60 metres again. Two SUVAT equations are just two ways of finding one area.', note: 'ut + ½at² = ½(u + v)t = 60 m' },
      { do: [{ set: { 'Time': 10 } }], say: 'Run it on to 10 seconds. The rectangle grows in proportion to the time, to 40 metres, but the triangle grows with time squared, to 100 metres.', note: 't = 10 s: ut = 40 m, but ½at² = 100 m' },
      { do: [{ set: { 'Acceleration': 0 } }], say: 'With no acceleration the line is flat, the triangle vanishes, and only u t is left: steady speed.', note: 'a = 0: only ut = 40 m is left' }
    ] },
  { after: 3, sim: 'plot', title: 'Measuring g with two light gates', spec: {
      x: [0, 2], y: [0, 40], xl: 'height fallen h (m)', yl: 'v² (m²/s²)',
      params: [{ n: 'h', label: 'First gate below release', min: 0.1, max: 1, step: 0.1, v: 0.2, unit: 'm' },
               { n: 'g2', label: 'Gap between gates', min: 0.2, max: 1, step: 0.1, v: 0.5, unit: 'm' }],
      curves: [{ f: '2*9.81*x', c: 'blue', label: 'v² = 2gh' }],
      dots: [{ x: 'h', y: '2*9.81*h', label: 'gate 1', c: 'orange' }, { x: 'h + g2', y: '2*9.81*(h + g2)', label: 'gate 2', c: 'green' }],
      read: [{ label: 'v₁', f: 'sqrt(2*9.81*h)', unit: 'm/s', d: 2 }, { label: 'v₂', f: 'sqrt(2*9.81*(h + g2))', unit: 'm/s', d: 2 }, { label: '(v₂² − v₁²) ÷ 2Δh', f: '9.81', unit: 'm/s²', d: 2 }] },
    steps: [
      { say: 'A ball is dropped from rest. Plotting its speed squared against the height it has fallen gives a straight line, because v squared equals 2 g h.', note: 'From rest: v² = 2gh, a straight line' },
      { say: 'Two light gates measure its speed at two heights. The first is 0.2 metres below the release point, the second a further 0.5 metres down.', note: 'Gate 1 at 0.2 m, gate 2 another 0.5 m down' },
      { say: 'The speeds are 1.98 and 3.71 metres per second. The difference of their squares, divided by twice the gap, gives 9.81 metres per second squared.', note: 'g = (v₂² − v₁²) ÷ 2Δh = 9.81 m/s²' },
      { say: 'Predict: if both gates move further down, keeping the same gap, will the answer change?', note: 'Predict: move both gates down, same gap' },
      { do: [{ set: { 'First gate': 0.8 } }], say: 'Both speeds go up, to 3.96 and 5.05 metres per second, but the answer is still 9.81. The line has the same gradient everywhere, so only the gap matters, not where the ball was let go.', note: 'Speeds change, g = 9.81 m/s² does not' },
      { say: 'That is the advantage of two gates. With a single timer you need the exact moment of release, and a reaction time of a tenth of a second ruins a fall that only lasts half a second. With two gates, the release moment never enters.', note: 'No need to know the moment of release' }
    ] }
];
