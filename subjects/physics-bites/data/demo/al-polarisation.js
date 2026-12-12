(window.PB_DEMO = window.PB_DEMO || {})['al-polarisation'] = [
  { after: 1, sim: 'plot', title: 'Why one polariser halves unpolarised light', spec: {
      x: [0, 360], y: [0, 1.2], xl: 'direction of the oscillation, measured from the filter\'s axis (degrees)', yl: 'fraction of the intensity passed',
      params: [{ n: 'a', label: 'Oscillation direction', min: 0, max: 360, step: 15, v: 0, unit: '°' }],
      curves: [{ f: 'pow(cos(x*PI/180), 2)', c: 'blue', label: 'fraction passed = cos²θ' }],
      area: 0,
      marks: [{ y: '0.5', label: 'average = ½', c: 'green' }, { x: 'a' }],
      dots: [{ x: 'a', y: 'pow(cos(a*PI/180), 2)' }],
      read: [{ label: 'Passed at this direction', f: 'pow(cos(a*PI/180), 2)', d: 2 }] },
    steps: [
      { say: 'Light from a lamp is unpolarised: the direction in which its electric field oscillates keeps changing at random, millions of times a second.', note: 'Unpolarised: the oscillation direction changes at random' },
      { say: 'A polarising filter lets through only the part of the oscillation along its axis. When the field happens to point along the axis, all of it passes.', note: 'Along the axis (0°): all of it passes' },
      { do: [{ set: { 'Oscillation direction': 90 } }], say: 'At right angles to the axis, none of it passes. In between, the amplitude passed goes as cos theta, and the intensity, which goes as amplitude squared, as cos squared theta.', note: 'At 90°: nothing passes. In general: cos²θ' },
      { do: [{ set: { 'Oscillation direction': 45 } }], say: 'At 45 degrees, exactly half the intensity passes.', note: '45°: cos²45° = 0.50' },
      { say: 'Predict: averaged over all the random directions, what fraction of the light gets through?', note: 'Predict: the average over all directions' },
      { say: 'One half. The curve spends as much of its time above the dashed line at 0.5 as below it, and the bumps above exactly fill the dips below. So one ideal polariser halves the intensity of unpolarised light, whichever way it is turned.', note: 'Average of cos²θ = ½: one polariser halves unpolarised light' }
    ] },
  { after: 2, sim: 'plot', title: 'Malus\'s law: amplitude cos θ, intensity cos²θ', spec: {
      x: [0, 180], y: [0, 1.2], xl: 'angle between the light\'s plane and the analyser θ (degrees)', yl: 'fraction of A₀ or I₀',
      params: [{ n: 'th', label: 'Analyser angle', min: 0, max: 180, step: 15, v: 0, unit: '°' }],
      curves: [{ f: 'abs(cos(x*PI/180))', c: 'orange', dash: true, label: 'amplitude A/A₀ = |cos θ|' }, { f: 'pow(cos(x*PI/180), 2)', c: 'blue', label: 'intensity I/I₀ = cos²θ' }],
      marks: [{ x: 'th' }],
      dots: [{ x: 'th', y: 'abs(cos(th*PI/180))', c: 'orange' }, { x: 'th', y: 'pow(cos(th*PI/180), 2)', c: 'blue' }],
      read: [{ label: 'A/A₀', f: 'abs(cos(th*PI/180))', d: 2 }, { label: 'I/I₀', f: 'pow(cos(th*PI/180), 2)', d: 2 }] },
    steps: [
      { say: 'Plane polarised light now meets a second filter, the analyser, turned through an angle theta. The orange dashed line is the amplitude that gets through: the component along the analyser\'s axis, A nought cos theta.', note: 'Amplitude through: A₀ cos θ' },
      { do: [{ set: { 'Analyser angle': 30 } }], say: 'At 30 degrees the amplitude is 0.87 of the original. Predict the intensity.', note: 'θ = 30°: A = 0.87 A₀. Predict I' },
      { say: 'Only 0.75. Intensity goes as amplitude squared, and 0.87 squared is 0.75. That is Malus\'s law: I equals I nought cos squared theta.', note: 'I = I₀ cos²θ: 0.87² = 0.75' },
      { do: [{ set: { 'Analyser angle': 60 } }], say: 'At 60 degrees the amplitude is a half, but the intensity is only a quarter. The blue curve always lies below the orange one.', note: 'θ = 60°: A = 0.50 A₀, I = 0.25 I₀' },
      { do: [{ set: { 'Analyser angle': 90 } }], say: 'At 90 degrees the polarisers are crossed, and nothing gets through at all.', note: 'θ = 90°: crossed, I = 0' },
      { do: [{ set: { 'Analyser angle': 180 } }], say: 'Turn on to 180 degrees and everything gets through again. A filter\'s axis is a line, not an arrow, so half a turn brings it back to where it started: there are two dark positions in every full turn.', note: 'θ = 180°: I = I₀ again. Two dark positions per turn' }
    ] },
  { after: 4, sim: 'plot', title: 'Three polarisers: adding a filter lets light through', spec: {
      x: [0, 90], y: [0, 0.6], xl: 'angle of the middle filter from the first φ (degrees)', yl: 'intensity, as a fraction of the unpolarised I₀',
      params: [{ n: 'p', label: 'Middle filter angle', min: 0, max: 90, step: 5, v: 0, unit: '°' }],
      curves: [{ f: '0.5', c: 'purple', dash: true, label: 'after the first filter' }, { f: '0.5*pow(cos(x*PI/180), 2)', c: 'orange', label: 'after the middle filter' }, { f: '0.5*pow(cos(x*PI/180), 2)*pow(sin(x*PI/180), 2)', c: 'blue', label: 'out of the last filter (at 90°)' }],
      marks: [{ x: 'p' }],
      dots: [{ x: 'p', y: '0.5*pow(cos(p*PI/180), 2)', c: 'orange' }, { x: 'p', y: '0.5*pow(cos(p*PI/180), 2)*pow(sin(p*PI/180), 2)', c: 'blue' }],
      read: [{ label: 'After the middle', f: '0.5*pow(cos(p*PI/180), 2)', d: 3 }, { label: 'Out of the last', f: '0.5*pow(cos(p*PI/180), 2)*pow(sin(p*PI/180), 2)', d: 3 }] },
    steps: [
      { say: 'Two polarisers are crossed at 90 degrees. The first halves the unpolarised light; the second blocks all of what is left.', note: 'Crossed pair: ½, then 0' },
      { say: 'Now slide a third filter in between them. With its axis at 0 degrees, lined up with the first, it changes nothing: the blue line, the light coming out of the end, is still zero.', note: 'Middle filter at 0°: still nothing gets through' },
      { say: 'Predict: if the middle filter is turned to 45 degrees, can adding a filter possibly let more light through?', note: 'Predict: middle filter at 45°' },
      { do: [{ set: { 'Middle filter angle': 45 } }], wait: 1, say: 'Yes: one eighth of the original intensity, 0.125. Adding a filter has let light through where before there was none.', note: 'φ = 45°: 0.125 = ⅛ of I₀ gets through' },
      { say: 'Each filter passes cos squared of the angle between its axis and the light arriving at it. A half, times cos squared of 45 degrees, which is a half, times cos squared of the remaining 45 degrees, another half: one eighth.', note: '½ × cos²45° × cos²45° = ½ × ½ × ½ = ⅛' },
      { say: 'The middle filter does not add any light. It turns the plane of polarisation to 45 degrees, so the light is no longer at right angles to the last filter, and part of it can pass.', note: 'The middle filter turns the plane of polarisation' },
      { do: [{ set: { 'Middle filter angle': 90 } }], say: 'Turned to 90 degrees, crossed with the first filter, the middle one blocks everything itself. The best angle is halfway, at 45 degrees.', note: 'φ = 90°: zero again; 45° lets most through' }
    ] }
];
