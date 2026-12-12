(window.PB_DEMO = window.PB_DEMO || {})['al-dynamics'] = [
  { after: 0, sim: 'forces', title: 'F = ma, and force as rate of change of momentum', steps: [
    { do: [{ press: 'Reset' }], say: 'A 2 kilogram trolley is pushed by a steady 10 newton force, with no friction.', note: 'F = 10 N on m = 2 kg, no friction' },
    { wait: 1, say: 'Watch the speed time graph: a straight line. The speed rises by the same amount every second, so the acceleration is constant: 10 divided by 2, which is 5 metres per second squared, as the readout says.', note: 'a = F ÷ m = 10 ÷ 2 = 5.00 m/s²' },
    { say: 'Predict: if I double the mass to 4 kilograms, with the same push, what happens to the acceleration?', note: 'Predict: double the mass' },
    { do: [{ set: { 'Mass': 4 }, secs: 0 }, { press: 'Reset' }], wait: 2, say: 'It halves, to 2.5 metres per second squared, and the line is half as steep. Twice the inertia needs twice the force for the same change in velocity.', note: 'm = 4 kg: a = 2.50 m/s², half as steep' },
    { say: 'In terms of momentum, the force is the rate of change of momentum. Every second the momentum grows by 10 kilogram metres per second, whatever the mass; a heavier trolley simply turns that into less speed.', note: 'F = Δp/Δt: momentum grows by 10 kg m/s every second' },
    { do: [{ press: 'Reset' }], wait: 1, say: 'Let it go from rest once more.', note: 'Start again' },
    { do: [{ set: { 'Push force': 0 }, secs: 0.3 }], wait: 2, say: 'Now the push is taken away. The resultant force is zero, and the trolley does not slow down: it carries on at a steady speed, and the graph goes flat. That is Newton\'s first law.', note: 'F = 0: no acceleration, steady speed (first law)' }
  ] },
  { after: 2, sim: 'plot', title: 'Impulse: the area under a force–time graph', spec: {
      x: [0, 50], y: [0, 1400], xl: 'time (ms)', yl: 'force on the ball (N)',
      params: [{ n: 'c', label: 'Contact time', min: 5, max: 40, step: 5, v: 10, unit: 'ms' },
               { n: 'v', label: 'Rebound speed', min: 0, max: 4, step: 1, v: 4, unit: 'm/s' }],
      curves: [{ f: 'x <= c ? PI*0.5*(4 + v)/(2*c/1000)*sin(PI*x/c) : 0', c: 'orange', label: 'force from the wall' }],
      area: 0, ghost: true,
      read: [{ label: 'Change in momentum', f: '0.5*(4 + v)', unit: 'N s', d: 1 }, { label: 'Average force', f: '0.5*(4 + v)/(c/1000)', unit: 'N', d: 0 }, { label: 'Peak force', f: 'PI*0.5*(4 + v)/(2*c/1000)', unit: 'N', d: 0 }] },
    steps: [
      { say: 'A ball of mass 0.5 kilograms hits a wall at 4 metres per second and bounces straight back at 4 metres per second. The orange curve is the force from the wall during the 10 milliseconds of contact.', note: '0.5 kg ball: 4 m/s in, 4 m/s back out, contact 10 ms' },
      { say: 'Predict the change in momentum. Is it zero, since the speed is the same before and after?', note: 'Predict: Δp for the bounce' },
      { say: 'No. The velocity reverses, so the momentum goes from plus 2 to minus 2 kilogram metres per second: a change of 4. That is m times u plus v, not m times v minus u.', note: 'Δp = m(u + v) = 0.5 × (4 + 4) = 4.0 N s' },
      { say: 'The shaded area under the force curve is the impulse, and it equals that change in momentum. Spread over 10 milliseconds, the average force is 400 newtons, with a peak of 628.', note: 'Area = impulse = 4.0 N s; average force 400 N' },
      { do: [{ set: { 'Contact time': 40 } }], say: 'Now soften the impact so that contact lasts 40 milliseconds. The same change in momentum means the same area, so the curve is four times wider and four times lower: an average force of only 100 newtons.', note: '40 ms: same area, average force 100 N' },
      { say: 'That is how helmets, crumple zones and bent knees work. They do not reduce the change in momentum; they make it take longer, so the force is smaller.', note: 'Longer contact → smaller force for the same Δp' },
      { do: [{ set: { 'Rebound speed': 0 } }], say: 'Finally, a ball of clay that stops dead and does not bounce. Its change in momentum is only 2 newton seconds, half as much, and the average force falls to 50 newtons. Bouncing needs a bigger force than stopping.', note: 'No bounce: Δp = 2.0 N s, average force 50 N' }
    ] },
  { after: 3, sim: 'forces', title: 'Drag and terminal speed', steps: [
    { say: 'Next, air resistance is switched on, and an 8 newton push drives an 8 kilogram trolley. Here the drag grows with the square of the speed.', note: 'F = 8 N, m = 8 kg, drag ∝ v²' },
    { do: [{ set: { 'Push force': 8, 'Mass': 8 }, secs: 0 }, { choose: 'on' }, { press: 'Reset' }], wait: 1, say: 'At first the trolley is slow, the drag is tiny, and the acceleration is 8 divided by 8, which is 1 metre per second squared. Watch the red drag arrow grow as it speeds up, and the purple resultant shrink.', note: 'At first a = 8 ÷ 8 = 1 m/s²; then drag grows, resultant shrinks' },
    { say: 'The speed curve bends over and levels off, closing in on the dashed red line at 4 metres per second. There the drag would equal the push, the resultant force would be zero, and the speed would stop changing: terminal velocity.', note: 'Drag = push → resultant 0 → terminal speed 4.0 m/s' },
    { say: 'Predict: if the trolley were four times lighter, would its terminal speed be higher, lower, or the same?', note: 'Predict: m = 2 kg, same push' },
    { do: [{ set: { 'Mass': 2 }, secs: 0 }, { press: 'Reset' }], wait: 2, say: 'The same 4 metres per second, just reached much sooner. Terminal speed is where the drag balances the driving force, and the mass is not part of that balance. It only sets how quickly the trolley gets there.', note: 'Same terminal speed 4.0 m/s; lighter just gets there sooner' },
    { say: 'A falling object is different, because its driving force is its own weight. In m g equals k v squared, a heavier skydiver of the same shape has a higher terminal velocity.', note: 'Falling: mg = kv² → vₜ = √(mg/k) grows with mass' },
    { do: [{ set: { 'Push force': 18 }, secs: 0 }, { press: 'Reset' }], wait: 2, say: 'Raise the driving force to 18 newtons and the terminal speed rises to 6 metres per second. That is 2.25 times the force for only 1.5 times the speed, because the drag goes as the speed squared.', note: 'F = 18 N: vₜ = 6.0 m/s. 2.25 × the force → 1.5 × the speed' }
  ] }
];
