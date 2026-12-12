(window.PB_DEMO = window.PB_DEMO || {})['gcse-measurement'] = [
  { after: 1, sim: 'plot', title: 'Why timing twenty swings beats timing one', spec: {
      x: [0, 30], y: [0, 25], xl: 'number of swings timed N', yl: 'error in the result (%)',
      params: [{ n: 'r', label: 'Reaction time error', min: 0.1, max: 0.5, step: 0.05, v: 0.3, unit: 's' },
               { n: 'T', label: 'Time for one swing', min: 0.5, max: 3, step: 0.1, v: 1.5, unit: 's' }],
      curves: [{ f: '100*r/(x*T)', c: 'blue', label: 'error = reaction error ÷ total time' }],
      dots: [{ x: '1', y: '100*r/T', label: '1 swing' }, { x: '20', y: '100*r/(20*T)', label: '20 swings' }],
      read: [{ label: 'Error in one period from 20 swings', f: 'r/20', unit: 's', d: 3 }],
      trace: 0, ghost: true, xn: 'N', xu: 'swings', yn: 'error', yu: '%' },
    steps: [
      { say: 'This graph shows the timing error as a percentage of the reading, against how many swings you time. One swing of this pendulum takes 1.5 seconds, and your reaction error is 0.3 seconds.', note: 'One swing: T = 1.5 s · reaction error 0.3 s' },
      { say: 'Predict first: if you time 20 swings instead of one, how much smaller will the percentage error be?', note: 'Predict: 20 swings instead of 1?' },
      { say: 'Look at the left edge. Timing a single swing, the 0.3 second error is a fifth of a 1.5 second reading: 20 percent. That is a poor measurement.', note: '1 swing: 0.3 ÷ 1.5 = 20%' },
      { say: 'Now follow the curve to 20 swings. The stopwatch reads about 30 seconds, but you still press the button only twice, so the error is still just 0.3 seconds. That is 1 percent.', note: '20 swings: 0.3 ÷ 30 = 1%' },
      { say: 'Twenty times the swings gives an error twenty times smaller. Divide by 20 and the error in one period is only 0.015 seconds, as the readout shows.', note: 'Error in T = 0.3 ÷ 20 = 0.015 s' },
      { say: 'The curve drops steeply at first and then flattens. Beyond about 20 swings, timing even more gains very little.', note: 'Big gain at first, then it levels off' },
      { do: [{ set: { 'Reaction time': 0.1 } }], say: 'A quicker experimenter, with a reaction error of only 0.1 seconds, lowers the whole curve to a third. Even so, timing many swings still beats timing one.', note: 'Smaller reaction error → whole curve ÷ 3' }
    ] },
  { after: 3, sim: 'plot', title: 'Adding two forces at right angles', spec: {
      x: [0, 10], y: [0, 20], xl: 'northward force F₂ (N)', yl: 'force (N)',
      params: [{ n: 'F1', label: 'Eastward force F1', min: 1, max: 10, step: 1, v: 6, unit: 'N' }],
      curves: [{ f: 'sqrt(F1*F1 + x*x)', c: 'blue', label: 'resultant √(F₁² + F₂²)' },
               { f: 'F1 + x', c: 'orange', dash: true, label: 'just adding: F₁ + F₂' },
               { f: 'max(F1, x)', c: 'green', dash: true, label: 'the larger force alone' }],
      dots: [{ x: '8', y: 'sqrt(F1*F1 + 64)', label: 'F₂ = 8 N' }],
      read: [{ label: 'At F₂ = 8 N: resultant', f: 'sqrt(F1*F1 + 64)', unit: 'N', d: 1 }, { label: 'angle north of east', f: 'atan(8/F1)*180/PI', unit: '°', d: 0 }],
      trace: 0, xn: 'F₂', xu: 'N', yn: 'R', yu: 'N' },
    steps: [
      { say: 'One force is fixed at 6 newtons pointing east. Along the bottom, a second force pointing north grows from zero to 10 newtons. The blue curve is the size of their resultant.', note: 'F₁ = 6 N east · F₂ north grows along the bottom' },
      { say: 'Predict: with 6 newtons east and 8 newtons north, is the resultant 14 newtons, 2 newtons, or something in between?', note: 'Predict: 6 N east + 8 N north = ?' },
      { say: 'Look at the yellow dot at 8 newtons: the resultant is 10 newtons. The two forces make the sides of a right-angled triangle, so 36 plus 64 is 100, and the square root of 100 is 10.', note: 'R = √(6² + 8²) = √100 = 10 N' },
      { say: 'The dashed orange line is what plain adding would give. The blue curve never rises above it, because forces at right angles pull partly in different directions, so neither helps the other fully.', note: 'Always less than F₁ + F₂' },
      { say: 'The dashed green line is the larger force on its own. The blue curve always stays above that: a second force at right angles always adds something.', note: 'Always more than the larger force alone' },
      { say: 'The readout also gives the direction. The angle from east has a tangent of 8 divided by 6, which makes 53 degrees north of east.', note: 'tan θ = 8 ÷ 6 → θ = 53° north of east' },
      { do: [{ set: { 'Eastward force': 8 } }], say: 'Make the eastward force 8 newtons too. With two equal forces, the resultant at the dot is 11.3 newtons, and it points exactly half way between them, at 45 degrees.', note: 'F₁ = F₂ = 8 N → R = 11.3 N at 45°' }
    ] }
];
