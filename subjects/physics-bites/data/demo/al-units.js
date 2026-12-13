(window.PB_DEMO = window.PB_DEMO || {})['al-units'] = [
  { after: 2, sim: 'plot', title: 'Random and systematic errors on a graph', spec: {
      x: [0, 10], y: [0, 25], xl: 'load F (N)', yl: 'extension (cm)',
      params: [{ n: 'z', label: 'Zero error', min: -3, max: 3, step: 0.5, v: 0, unit: 'cm' },
               { n: 'r', label: 'Random scatter', min: 0, max: 2, step: 0.5, v: 0, unit: 'cm' }],
      curves: [{ f: '2*x', c: 'green', dash: true, label: 'true extension' },
               { f: '2*x + z', c: 'blue', label: 'best-fit line' }],
      dots: [{ x: '2', y: '4 + z + 0.8*r', c: 'orange' }, { x: '4', y: '8 + z - 1.1*r', c: 'orange' }, { x: '6', y: '12 + z + 0.5*r', c: 'orange' },
             { x: '8', y: '16 + z - 0.9*r', c: 'orange' }, { x: '10', y: '20 + z + 0.7*r', c: 'orange' }],
      read: [{ label: 'Gradient', f: '2', unit: 'cm/N', d: 1 }, { label: 'Intercept', f: 'z', unit: 'cm', d: 1 }] },
    steps: [
      { say: 'Here are five readings of a spring\'s extension against the load, taken with a perfect ruler. They sit exactly on the true line, which passes through the origin with a gradient of 2 centimetres per newton.', note: 'Perfect readings: on the true line, gradient 2 cm/N' },
      { do: [{ set: { 'Random scatter': 1.5 } }], say: 'Now add random error, like misjudging the pointer a little differently each time. Watch the orange points: some jump above the line and some below, by different amounts.', note: 'Random error: points scatter both ways' },
      { say: 'Because random errors go both ways, they tend to cancel when you repeat and average. The best-fit line through the scattered points is still the true line.', note: 'Scatter averages out: the best-fit line is unchanged' },
      { do: [{ set: { 'Random scatter': 0 } }], say: 'Now take the scatter away, and suppose instead the ruler reads 2 centimetres too much every time: a zero error. Predict what happens to the five points.', note: 'Predict: a zero error of +2 cm' },
      { do: [{ set: { 'Zero error': 2 } }], wait: 1, say: 'Every point moves up by the same 2 centimetres. Repeating cannot fix this, because you get the same wrong reading every time. The results are precise, but not accurate.', note: 'Systematic error: every point shifts the same way' },
      { say: 'Look at the readout. The intercept is now 2 centimetres, but the gradient is still 2 centimetres per newton. A zero error moves the line without tilting it, which is why we take the spring constant from the gradient, not from a single reading.', note: 'Intercept 2.0 cm, gradient still 2.0 cm/N: use the gradient' }
    ] },
  { after: 3, sim: 'plot', title: 'Why squaring doubles the percentage uncertainty', spec: {
      x: [0, 6], y: [0, 36], xl: 'measured value b', yl: 'b²',
      params: [{ n: 'b', label: 'Measured value b', min: 1, max: 5.5, step: 0.5, v: 3 },
               { n: 'd', label: 'Uncertainty Δb', min: 0.1, max: 0.5, step: 0.1, v: 0.3 }],
      curves: [{ f: 'x*x', c: 'blue', label: 'y = b²' }],
      marks: [{ x: 'b - d', c: 'orange' }, { x: 'b + d', c: 'orange', label: 'b ± Δb' }, { y: '(b - d)*(b - d)', c: 'green' }, { y: '(b + d)*(b + d)', c: 'green', label: 'range of b²' }],
      read: [{ label: '% uncertainty in b', f: '100*d/b', unit: '%', d: 1 }, { label: '% uncertainty in b²', f: '100*((b + d)*(b + d) - (b - d)*(b - d))/2/(b*b)', unit: '%', d: 1 }] },
    steps: [
      { say: 'The blue curve is b squared. We have measured b as 3, give or take 0.3, so its uncertainty is 10 percent. The orange dashed lines mark that range.', note: 'b = 3.0 ± 0.3: a 10% uncertainty' },
      { say: 'Before reading the readout, predict: what is the percentage uncertainty in b squared?', note: 'Predict: the % uncertainty in b²' },
      { say: 'Follow the dashed lines across to the green ones. b squared runs from about 7.3 to 10.9, which is 9 give or take 1.8. That is 20 percent: double the uncertainty in b.', note: 'b² = 9.0 ± 1.8: a 20% uncertainty, double' },
      { do: [{ set: { 'Measured value b': 5 } }], say: 'Now measure a bigger value, 5, with the same 0.3. The percentage in b falls to 6, and the percentage in b squared to 12. Still exactly double.', note: 'b = 5.0 ± 0.3: 6% → 12%' },
      { say: 'Why double? Squaring means multiplying b by itself, and when quantities are multiplied their percentage uncertainties add: 6 plus 6 is 12. A cube would add three of them.', note: 'Multiplying → add the %: b × b gives 6% + 6% = 12%' },
      { do: [{ set: { 'Uncertainty': 0.1 } }], say: 'Measure more carefully, to 0.1, and 2 percent in b becomes 4 percent in b squared. So in an experiment, take most care over the quantity that gets squared, such as the diameter of a wire.', note: 'Δb = 0.1: 2% → 4%. Measure squared quantities most carefully' }
    ] },
  { after: 4, sim: 'plot', title: 'Resolving a force into two components', spec: {
      x: [0, 90], y: [0, 20], xl: 'angle θ to the horizontal (degrees)', yl: 'component (N)',
      params: [{ n: 'F', label: 'Force F', min: 5, max: 20, step: 1, v: 10, unit: 'N' },
               { n: 'a', label: 'Angle θ', min: 0, max: 90, step: 5, v: 30, unit: '°' }],
      curves: [{ f: 'F*cos(x*PI/180)', c: 'blue', label: 'Fₓ = F cos θ' }, { f: 'F*sin(x*PI/180)', c: 'orange', label: 'Fᵧ = F sin θ' }],
      ghost: true,
      marks: [{ x: 'a', c: 'yellow' }],
      dots: [{ x: 'a', y: 'F*cos(a*PI/180)', c: 'blue' }, { x: 'a', y: 'F*sin(a*PI/180)', c: 'orange' }],
      read: [{ label: 'Fₓ', f: 'F*cos(a*PI/180)', unit: 'N', d: 2 }, { label: 'Fᵧ', f: 'F*sin(a*PI/180)', unit: 'N', d: 2 }, { label: '√(Fₓ² + Fᵧ²)', f: 'F', unit: 'N', d: 1 }] },
    steps: [
      { say: 'A 10 newton force acts at 30 degrees above the horizontal. The blue curve is its horizontal component and the orange curve its vertical component, for every angle.', note: 'F = 10 N at θ = 30°' },
      { say: 'At 30 degrees the readout gives 8.66 newtons across and 5.00 up. They add up to more than 10, but they are at right angles, so they combine by Pythagoras: 75 plus 25 is 100, and its square root is exactly 10.', note: '8.66 + 5.00 ≠ 10, but √(8.66² + 5.00²) = 10.0 N' },
      { say: 'Predict: at what angle are the two components equal?', note: 'Predict: where is Fₓ = Fᵧ?' },
      { do: [{ set: { 'Angle': 45 } }], say: 'At 45 degrees the curves cross. Each component is 7.07 newtons, about 0.71 of the force, not half of it.', note: 'θ = 45°: Fₓ = Fᵧ = 7.07 N, not 5 N' },
      { do: [{ set: { 'Angle': 90 } }], say: 'At 90 degrees the force points straight up, with no horizontal part at all. As the angle grows, cos falls from 1 to 0 while sin rises from 0 to 1, so the force is shared smoothly between the two directions.', note: 'θ = 90°: all vertical, Fₓ = 0' },
      { do: [{ set: { 'Force': 20, 'Angle': 30 } }], say: 'Double the force to 20 newtons and both components double at every angle: at 30 degrees, 17.32 across and 10.00 up. Each direction can be worked out on its own and recombined at the end.', note: 'F = 20 N, θ = 30°: 17.32 N and 10.00 N, both doubled' }
    ] }
];
