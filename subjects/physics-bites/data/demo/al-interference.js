(window.PB_DEMO = window.PB_DEMO || {})['al-interference'] = [
  { after: 0, sim: 'plot', title: 'Superposition: adding two waves point by point', spec: {
      x: [0, 4], y: [-2.4, 2.4], xl: 'position (m)', yl: 'displacement (cm)',
      params: [{ n: 'p', label: 'Phase difference', min: 0, max: 360, step: 30, v: 0, unit: '°' }],
      curves: [{ f: 'sin(PI*x - PI/2*t)', c: 'blue', dash: true, label: 'wave 1' },
               { f: 'sin(PI*x - PI/2*t + p*PI/180)', c: 'orange', dash: true, label: 'wave 2' },
               { f: 'sin(PI*x - PI/2*t) + sin(PI*x - PI/2*t + p*PI/180)', c: 'green', label: 'sum' }],
      time: true,
      read: [{ label: 'Amplitude of the sum', f: '2*abs(cos(p*PI/360))', unit: 'cm', d: 2 }] },
    steps: [
      { say: 'Two waves, each with an amplitude of 1 centimetre, travel the same way together. They are exactly in step, so at every point the displacements add and the green sum has crests 2 centimetres high: constructive interference.', note: 'In phase: displacements add → amplitude 2.00 cm' },
      { say: 'Predict: what happens if the second wave is shifted by half a cycle, 180 degrees?', note: 'Predict: shift wave 2 by 180°' },
      { do: [{ set: { 'Phase difference': 180 }, secs: 3 }], wait: 1, say: 'Watch the green line shrink as the orange wave slides along. At 180 degrees every crest of one meets a trough of the other, and the sum is zero everywhere: destructive interference.', note: '180°: crest meets trough → sum 0.00 cm' },
      { say: 'The energy is not destroyed. In a real pattern it is moved around: wherever the waves cancel, there are other places where they reinforce, and they pass through each other unchanged.', note: 'Energy is moved around, not destroyed' },
      { do: [{ set: { 'Phase difference': 90 } }], say: 'In between, at 90 degrees, the sum has an amplitude of 1.41 centimetres, neither double nor zero. The displacements simply add, point by point, at every moment.', note: '90°: amplitude 1.41 cm' },
      { do: [{ set: { 'Phase difference': 360 } }], say: 'At 360 degrees, a whole cycle, the waves are back in step, with an amplitude of 2 again. Only the phase difference matters, not how many whole cycles apart the waves are.', note: '360°: in step again, 2.00 cm' }
    ] },
  { after: 3, sim: 'interference', title: 'What sets the fringe spacing?', steps: [
    { do: [{ set: { 'Source separation': 12 } }], wait: 1, say: 'Two sources 12 centimetres apart send out ripples with a wavelength of 2 centimetres. Bright bands spread out from them wherever crests from both arrive together.', note: 'a = 12 cm, λ = 2.0 cm' },
    { say: 'On the screen at the right, 42 centimetres away, bright and dark fringes alternate. The readout gives their spacing, lambda D over a: 2 times 42 divided by 12, which is 7 centimetres.', note: 'x = λD/a = 2.0 × 42 ÷ 12 = 7.0 cm' },
    { say: 'The middle of the screen is bright because both paths there are equal. The next bright fringe is where one path is exactly one wavelength longer than the other.', note: 'Centre: equal paths. Next bright fringe: one λ longer' },
    { say: 'Predict: if the sources move closer together, will the fringes squeeze together or spread out?', note: 'Predict: halve the separation' },
    { do: [{ set: { 'Source separation': 6 } }], wait: 2, say: 'They spread out, to 14 centimetres: half the separation, double the spacing. With the sources closer, you have to go further to the side before one path is a whole wavelength longer.', note: 'a = 6 cm: x = 14.0 cm' },
    { do: [{ set: { 'Source separation': 12, 'Wavelength': 3 } }], wait: 2, say: 'Back to 12 centimetres apart, but now with a longer wavelength, 3 centimetres. The spacing grows by the same factor, to 10.5 centimetres: a longer wave needs a bigger angle to fall a whole wavelength behind.', note: 'λ = 3.0 cm, a = 12 cm: x = 10.5 cm' },
    { say: 'This is how Young measured the wavelength of light: measure the fringe spacing, the slit separation and the distance to the screen, and the wavelength is a x over D.', note: 'λ = ax/D' }
  ] },
  { after: 4, sim: 'plot', title: 'More slits, sharper lines', spec: {
      x: [0, 2.5], y: [0, 1.1], xl: 'path difference between neighbouring slits (wavelengths)', yl: 'brightness (relative)',
      params: [{ n: 'N', label: 'Number of slits', min: 2, max: 12, step: 1, v: 2 }],
      curves: [{ f: 'abs(sin(PI*x)) < 1e-9 ? 1 : pow(sin(N*PI*x)/(N*sin(PI*x)), 2)', c: 'blue', label: 'brightness on the screen' }],
      ghost: true,
      marks: [{ x: '1', label: 'n = 1', c: 'yellow' }, { x: '2', label: 'n = 2', c: 'yellow' }],
      read: [{ label: 'Width of each bright line (zero to zero)', f: '2/N', unit: 'λ', d: 2 }] },
    steps: [
      { say: 'This is the brightness on a screen against the path difference between light from neighbouring slits, measured in wavelengths. With 2 slits, the bright fringes are broad, smooth humps.', note: 'N = 2: broad bright fringes' },
      { say: 'The bright fringes sit where the path difference is a whole number of wavelengths, 1, 2 and so on. That condition, d sine theta equals n lambda, does not depend on how many slits there are.', note: 'Bright where d sin θ = nλ, for any number of slits' },
      { say: 'Predict: with more slits, will the bright lines move, get wider, or get narrower?', note: 'Predict: more slits' },
      { do: [{ set: { 'Number of slits': 5 } }], say: 'With 5 slits the peaks stay exactly where they were, but they are narrower, with small ripples in between.', note: 'N = 5: same places, narrower peaks' },
      { do: [{ set: { 'Number of slits': 12 } }], say: 'With 12, the peaks are sharp. Move a little away from a whole wavelength and the small phase differences between neighbouring slits add up across all 12, until the waves from one half cancel those from the other. A real grating has hundreds of slits per millimetre, so its lines are razor sharp.', note: 'N = 12: sharp lines. A real grating has hundreds per mm' },
      { say: 'That is why gratings are used to measure wavelengths. Sharp, bright lines can be located very precisely, and each wavelength appears at its own angle.', note: 'Sharp lines → precise angles → precise wavelengths' }
    ] }
];
