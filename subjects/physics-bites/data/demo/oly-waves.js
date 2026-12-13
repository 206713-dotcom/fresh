(function () {
  // deep water and beyond: ω = ω₀ (k/k₀)ⁿ with k₀ = π /m (2 m waves) and ω₀ = √(g k₀); two waves at 0.95 k₀ and 1.05 k₀
  const W0 = 'sqrt(9.81*PI)';
  const w1 = `${W0}*pow(0.95, n)`, w2 = `${W0}*pow(1.05, n)`;
  const ENV = `2*cos(0.05*PI*x - (${w2} - ${w1})/2*t)`;
  (window.PB_DEMO = window.PB_DEMO || {})['oly-waves'] = [
    { after: 1, sim: 'plot', title: 'A standing wave is two travelling waves', spec: {
        x: [0, 1], y: [-2.4, 2.4], xl: 'position along a 1 m string (m)', yl: 'displacement (relative)',
        params: [{ n: 'n', label: 'Harmonic n', min: 1, max: 5, step: 1, v: 1 }],
        curves: [{ f: 'sin(n*PI*(x - 0.5*t))', c: 'blue', dash: true, label: 'wave to the right' },
                 { f: 'sin(n*PI*(x + 0.5*t))', c: 'orange', dash: true, label: 'wave to the left' },
                 { f: 'sin(n*PI*(x - 0.5*t)) + sin(n*PI*(x + 0.5*t))', c: 'green', label: 'their sum: the string' }],
        read: [{ label: 'Wavelength 2L/n', f: '2/n', unit: 'm', d: 2 }, { label: 'Frequency nv/2L (v = 240 m/s)', f: '120*n', unit: 'Hz', d: 0 }],
        time: true },
      steps: [
        { say: 'Two equal waves on a string 1 metre long: the blue one travels to the right, the orange one to the left. The green line is their sum, which is what the string actually does. Everything is slowed right down.', note: 'Blue → , orange ← , green = blue + orange' },
        { say: 'Watch the green line. It does not travel at all. Some points never move, the nodes, and in between the string just swings up and down in step.', note: 'The sum does not travel: nodes stay put' },
        { say: 'Why? At a node the two waves always arrive exactly opposite, a crest of one with a trough of the other, so they cancel at every moment. Half a wavelength further on they cancel again, so nodes are half a wavelength apart.', note: 'At a node: crest + trough, always. Nodes λ/2 apart' },
        { say: 'Both ends are fixed, so both must be nodes. Here exactly half a wavelength fits: the fundamental, at 120 hertz for a wave speed of 240 metres per second. Predict the next pattern that fits.', note: 'L = λ/2: f₁ = v/2L = 120 Hz. Predict the next one' },
        { do: [{ set: { 'Harmonic': 2 } }], wait: 2, say: 'Two loops: a whole wavelength fits, with a node in the middle where the string never moves. The wavelength halves, so the frequency doubles to 240 hertz.', note: 'n = 2: λ = 1 m, f = 240 Hz' },
        { do: [{ set: { 'Harmonic': 3 } }], wait: 2, say: 'Three half wavelengths, 360 hertz. Only whole numbers of half wavelengths fit, which is why a string sounds a ladder of harmonics, whole multiples of the fundamental.', note: 'n = 3: f = 360 Hz. L = nλ/2 → f = nv/2L' },
        { say: 'And the energy? The two waves carry equal energy in opposite directions, so none flows along the string. It sloshes back and forth between motion, greatest when the string is flat, and stretching, greatest near the nodes when the string is most bent.', note: 'No net energy flow: KE ⇄ PE within each loop' }
      ] },
    { after: 2, sim: 'plot', title: 'Beats: two close notes added', spec: {
        x: [0, 2], y: [-2.4, 2.4], xl: 'time (s)', yl: 'displacement (relative)',
        params: [{ n: 'f', label: 'Second note f₂', min: 8, max: 12, step: 0.5, v: 12, unit: 'Hz' }],
        curves: [{ f: 'sin(2*PI*10*x) + sin(2*PI*f*x)', c: 'blue', label: '10 Hz + f₂' },
                 { f: '2*cos(PI*(f - 10)*x)', c: 'orange', dash: true, label: 'envelope' },
                 { f: '-2*cos(PI*(f - 10)*x)', c: 'orange', dash: true }],
        read: [{ label: 'Beats per second |f₁ − f₂|', f: 'abs(f - 10)', unit: 'Hz', d: 1 }] },
      steps: [
        { say: 'Two notes of equal loudness, 10 hertz and 12 hertz, added together over 2 seconds. Real notes are hundreds of hertz, but the maths is the same and here you can see each wiggle.', note: 'f₁ = 10 Hz, f₂ = 12 Hz, added' },
        { say: 'Where they are in step, crest on crest, the sum doubles. The 12 hertz note gains one whole cycle on the other every half second, so it falls out of step, cancels, and comes back into step half a second later.', note: 'One cycle gained every ½ s → in step every ½ s' },
        { say: 'The dashed envelope is a cosine at half the difference, 1 hertz. But the ear hears loudness, and that peaks twice in each envelope cycle, at its top and at its bottom. So we hear 2 beats a second, the difference of the frequencies.', note: 'Envelope at (f₂ − f₁)/2 = 1 Hz, but 2 beats per second' },
        { say: 'Now I will tune the second note down towards 10 hertz. Predict what happens to the beats.', note: 'Predict: f₂ → 11 Hz' },
        { do: [{ set: { 'Second note': 11 }, secs: 2 }], say: 'They slow to 1 beat per second: the loud moments are now a whole second apart.', note: 'f₂ = 11 Hz: 1 beat per second' },
        { do: [{ set: { 'Second note': 10.5 }, secs: 1.5 }], say: 'Half a hertz apart, one beat every 2 seconds. When the beats vanish completely the notes are in tune, which is exactly how musicians tune by ear.', note: 'f₂ = 10.5 Hz: one beat every 2 s' },
        { do: [{ set: { 'Second note': 9.5 }, secs: 2 }], say: 'Go past, to 9.5 hertz, and the beats come back at exactly the same rate. Beats alone cannot say which note is higher; nudge one note and listen whether the beats speed up or slow down.', note: 'f₂ = 9.5 Hz: same 0.5 beats per second. Which is higher?' }
      ] },
    { after: 5, sim: 'plot', title: 'Crests run through a wave group', spec: {
        x: [0, 40], y: [-2.6, 2.6], xl: 'distance (m)', yl: 'surface height (relative)',
        params: [{ n: 'n', label: 'Power n in ω ∝ kⁿ', min: 0.5, max: 1.5, step: 0.5, v: 0.5 }],
        curves: [{ f: `cos(0.95*PI*x - ${w1}*t) + cos(1.05*PI*x - ${w2}*t)`, c: 'blue', label: 'two waves near 2 m' },
                 { f: ENV, c: 'orange', dash: true, label: 'envelope (the group)' },
                 { f: `-${ENV}`, c: 'orange', dash: true }],
        read: [{ label: 'Crests (phase speed)', f: `(${w1} + ${w2})/(2*PI)`, unit: 'm/s', d: 2 },
               { label: 'Group speed', f: `(${w2} - ${w1})/(0.1*PI)`, unit: 'm/s', d: 2 }],
        time: true },
      steps: [
        { say: 'Two deep water waves with wavelengths close to 2 metres, added together. They form groups: a carrier wave inside a moving envelope, the dashed lines.', note: 'Two waves, λ ≈ 2 m: a carrier inside an envelope' },
        { say: 'Follow one crest. It appears at the back of a group, grows as it moves through the middle, and dies away at the front, while new crests keep being born behind it.', note: 'Crests are born at the back, die at the front' },
        { say: 'The crests move at the phase speed, 1.77 metres per second, but the envelope, which carries the energy, moves at the group speed, 0.88, half as fast. For deep water omega squared equals g k, and the slope d omega by d k is half of omega over k.', note: 'v<sub>p</sub> = 1.77 m/s, v<sub>g</sub> = 0.88 m/s: ω² = gk → v<sub>g</sub> = ½v<sub>p</sub>' },
        { say: 'Why slower? The group sits where the two waves are in step. In deep water the longer wave is the faster one, so the two keep sliding past each other, and the place where they agree slips backwards through the crests.', note: 'Longer waves are faster → the in-step point lags' },
        { say: 'If every wavelength travelled at the same speed, as light does in a vacuum, what would the group do? Predict.', note: 'Predict: no dispersion, ω ∝ k' },
        { do: [{ set: { 'Power n': 1 } }], wait: 4, say: 'Crests and envelope now move together, both at 1.77 metres per second, and the group keeps its shape. Group and phase speeds differ only when the speed depends on the wavelength.', note: 'ω ∝ k: v<sub>g</sub> = v<sub>p</sub> = 1.77 m/s, no dispersion' },
        { do: [{ set: { 'Power n': 1.5 } }], wait: 4, say: 'Tiny ripples ruled by surface tension have omega going as k to the power one and a half. Now the group outruns its crests, at 2.65 metres per second: crests appear at the front and vanish at the back.', note: 'Ripples, ω ∝ k<sup>1.5</sup>: v<sub>g</sub> = 2.65 m/s > v<sub>p</sub>' }
      ] }
  ];
})();
