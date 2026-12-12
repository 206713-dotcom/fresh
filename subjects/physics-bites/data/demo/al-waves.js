(window.PB_DEMO = window.PB_DEMO || {})['al-waves'] = [
  { after: 0, sim: 'plot', title: 'Phase difference between two points on a wave', spec: {
      x: [0, 3], y: [-1.5, 1.5], xl: 'time t (s)', yl: 'displacement (cm)',
      params: [{ n: 'd', label: 'Distance from P to Q', min: 0, max: 2, step: 0.25, v: 0.5, unit: 'm' }],
      curves: [{ f: 'sin(2*PI*x)', c: 'blue', label: 'point P' }, { f: 'sin(2*PI*x - PI*d)', c: 'orange', label: 'point Q, further along' }],
      read: [{ label: 'Phase difference', f: '180*d', unit: '°', d: 0 }, { label: 'Fraction of a cycle', f: 'd/2', d: 3 }] },
    steps: [
      { say: 'A wave of wavelength 2 metres and frequency 1 hertz passes two points, P and Q. The graph shows how each point moves up and down as time goes on.', note: 'λ = 2 m, f = 1 Hz: P and Q against time' },
      { say: 'Q is 0.5 metres further along, a quarter of a wavelength. Each crest reaches it a quarter of a period later, so its curve is shifted right by a quarter of a cycle: Q is 90 degrees behind P.', note: 'Δx = 0.5 m = λ/4 → Q lags by 90°' },
      { say: 'Predict: how far apart must the two points be to move exactly opposite to each other?', note: 'Predict: when are P and Q in antiphase?' },
      { do: [{ set: { 'Distance': 1 } }], say: 'Half a wavelength, 1 metre: 180 degrees. When P is at a crest, Q is at a trough. They are in antiphase.', note: 'Δx = 1 m = λ/2: 180°, antiphase' },
      { do: [{ set: { 'Distance': 2 } }], say: 'At a whole wavelength, 2 metres, the two curves lie on top of each other: 360 degrees behind is the same as being in phase. That is really what a wavelength is: the distance to the next point moving in step.', note: 'Δx = 2 m = λ: 360°, in phase again' },
      { do: [{ set: { 'Distance': 1.5 } }], say: 'So the phase difference is the separation as a fraction of a wavelength, times 360 degrees. At 1.5 metres, three quarters of a wavelength, it is 270 degrees.', note: 'Δφ = (Δx/λ) × 360°: 1.5 m → 270°' }
    ] },
  { after: 1, sim: 'waves', title: 'v = fλ: what sets the speed?', steps: [
    { say: 'These beads are on a rope carrying a transverse wave at 1 hertz. The bracket shows one wavelength: 2 metres.', note: 'f = 1.0 Hz, λ = 2.00 m' },
    { wait: 2, say: 'Watch the big blue bead. It goes up and down once every second, and in that one second the wave moves on by exactly one wavelength. So the wave travels 2 metres every second.', note: 'One period → the wave moves one wavelength: v = fλ = 2.0 m/s' },
    { say: 'Predict: if the end of the rope is shaken twice as fast, will the wave travel faster?', note: 'Predict: double the frequency' },
    { do: [{ set: { 'Frequency': 2 } }], wait: 2, say: 'No. The wavelength halves to 1 metre and the speed stays at 2 metres per second. The speed is set by the rope, by its tension and its mass per metre, not by how fast you shake it.', note: 'f = 2.0 Hz: λ = 1.00 m, v still 2.0 m/s' },
    { do: [{ set: { 'Frequency': 0.5 } }], wait: 1, say: 'At 0.5 hertz the wavelength stretches to 4 metres, the whole width of the picture. Frequency times wavelength is 2 every time.', note: 'f = 0.5 Hz: λ = 4.00 m. f × λ = 2.0 m/s every time' },
    { do: [{ set: { 'Amplitude': 0.5 } }], wait: 1, say: 'Making the wave bigger changes neither its wavelength nor its speed. It only makes the wave carry more energy.', note: 'Bigger amplitude: same λ and v, more energy' }
  ] },
  { after: 4, sim: 'plot', title: 'The inverse square law for intensity', spec: {
      x: [0.5, 5], y: [0, 3.5], xl: 'distance from the source r (m)', yl: 'intensity I (W/m²)',
      params: [{ n: 'P', label: 'Source power', min: 5, max: 20, step: 5, v: 10, unit: 'W' },
               { n: 'r', label: 'Distance r', min: 0.5, max: 5, step: 0.5, v: 1, unit: 'm' }],
      curves: [{ f: 'P/(4*PI*x*x)', c: 'blue', label: 'I = P / 4πr²' }],
      ghost: true,
      marks: [{ x: 'r' }],
      dots: [{ x: 'r', y: 'P/(4*PI*r*r)' }],
      read: [{ label: 'Sphere area 4πr²', f: '4*PI*r*r', unit: 'm²', d: 1 }, { label: 'Intensity', f: 'P/(4*PI*r*r)', unit: 'W/m²', d: 3 }] },
    steps: [
      { say: 'A small source sends out 10 watts equally in all directions. At 1 metre, that power is spread over a sphere of area 12.6 square metres, so the intensity is 0.796 watts per square metre.', note: 'P = 10 W, r = 1 m: I = 10 ÷ 12.6 m² = 0.796 W/m²' },
      { say: 'Predict: at twice the distance, what fraction of that intensity is left?', note: 'Predict: double the distance' },
      { do: [{ set: { 'Distance': 2 } }], say: 'A quarter, 0.199. The same 10 watts now covers a sphere of twice the radius, and that has four times the area, 50.3 square metres.', note: 'r = 2 m: area 50.3 m², I = 0.199 W/m², a quarter' },
      { do: [{ set: { 'Distance': 4 } }], say: 'At 4 metres it is a sixteenth, 0.050. This is the inverse square law, and it comes purely from geometry: none of the energy has been absorbed.', note: 'r = 4 m: I = 0.050 W/m², one sixteenth' },
      { say: 'Intensity is proportional to amplitude squared, so the amplitude falls only as one over r. At 4 metres the amplitude is a quarter of its value at 1 metre.', note: 'I ∝ A² → A ∝ 1/r: at 4 m the amplitude is ¼' },
      { do: [{ set: { 'Source power': 20 } }], say: 'Double the power and the intensity doubles at every distance, to 0.099 at 4 metres, but the shape of the curve stays exactly the same.', note: 'P = 20 W: I doubles everywhere (0.099 W/m² at 4 m)' }
    ] }
];
