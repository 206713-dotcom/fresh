(window.PB_DEMO = window.PB_DEMO || {})['al-doppler'] = [
  { after: 1, sim: 'doppler', title: 'Why a moving source changes the pitch', steps: [
    { do: [{ set: { 'Source speed': 0 } }], wait: 3, say: 'With the source standing still, its wavefronts are circles centred on it, evenly spaced in every direction. Both listeners hear 440 hertz.', note: 'Source at rest: even circles, 440 Hz on both sides' },
    { do: [{ set: { 'Source speed': 0.5 } }], wait: 2, say: 'Now the source moves right at half the wave speed, 170 metres per second. Each circle is centred where the source was when it sent that wave out, so the circles bunch up in front and spread out behind.', note: 'vₛ = 0.5 × wave speed = 170 m/s: fronts bunch up in front' },
    { say: 'The waves still travel at 340 metres per second. Shorter gaps arriving at the same speed means more crests every second, so the listener in front hears a higher frequency: 880 hertz.', note: 'Shorter λ, same speed → higher f: 880 Hz in front' },
    { say: 'Behind, the gaps are longer, and the frequency drops to 293 hertz. The source is still playing 440; only the spacing of the waves in the air has changed.', note: 'Behind: longer λ → 293 Hz' },
    { say: 'In front, each wave is sent out 170 metres per second closer than the last, so the wavelength is 340 minus 170, divided by 440: 0.39 metres instead of 0.77. The wave speed divided by that gives the 880 hertz.', note: 'λ in front = (v − vₛ)/fₛ = 170 ÷ 440 = 0.39 m' },
    { do: [{ set: { 'Source speed': 0.25 } }], wait: 1, say: 'At a quarter of the wave speed, 85 metres per second, the formula gives 440 times 340 over 255, which is 587 hertz in front, and 352 behind. The rise, 147 hertz, is bigger than the fall, 88: the shift is not symmetric.', note: 'vₛ = 85 m/s: 587 Hz in front, 352 Hz behind' }
  ] },
  { after: 2, sim: 'plot', title: 'The pitch of a passing siren', spec: {
      x: [-10, 10], y: [380, 500], xl: 'time from the moment it passes (s)', yl: 'frequency heard (Hz)',
      params: [{ n: 'vs', label: 'Siren speed', min: 10, max: 40, step: 5, v: 30, unit: 'm/s' },
               { n: 'd', label: 'Closest distance', min: 5, max: 200, step: 5, v: 20, unit: 'm' }],
      curves: [{ f: '440*340/(340 + vs*vs*x/sqrt(vs*vs*x*x + d*d))', c: 'blue', label: 'pitch heard' }],
      ghost: true, trace: 0, xn: 't', xu: 's', yn: 'f', yu: 'Hz',
      marks: [{ y: '440', label: 'siren plays 440 Hz', c: 'green' }],
      read: [{ label: 'Approaching', f: '440*340/(340 - vs)', unit: 'Hz', d: 0 }, { label: 'Leaving', f: '440*340/(340 + vs)', unit: 'Hz', d: 0 }] },
    steps: [
      { say: 'An ambulance siren plays 440 hertz as it drives past at 30 metres per second, 20 metres from you. The graph shows the pitch you hear, with time zero at the moment it passes.', note: 'Siren 440 Hz, 30 m/s, passing 20 m away' },
      { say: 'Long before, it is heading almost straight at you, and you hear a steady 483 hertz. Long after, it is heading straight away, and you hear a steady 404.', note: 'Long before: 483 Hz. Long after: 404 Hz' },
      { say: 'In between, only the part of its velocity along the line towards you counts. That part falls from 30 to zero as it passes, then grows to 30 away from you, so the pitch slides down.', note: 'Only the component of velocity towards you matters' },
      { say: 'Predict: if you stood right at the edge of the road, how would the drop in pitch sound?', note: 'Predict: stand much closer to the road' },
      { do: [{ set: { 'Closest distance': 5 } }], say: 'Much more sudden. Close to the road, the direction to the ambulance swings round in a fraction of a second, so the pitch drops almost instantly.', note: 'd = 5 m: the drop is almost instant' },
      { do: [{ set: { 'Closest distance': 200 } }], say: 'From far away, the direction changes slowly, and so does the pitch. But the steady pitches long before and long after do not depend on the distance at all, only on the speed.', note: 'd = 200 m: a slow slide. The end values do not depend on d' },
      { do: [{ set: { 'Closest distance': 20, 'Siren speed': 40 } }], say: 'A faster ambulance, at 40 metres per second, gives a bigger change: from 499 hertz down to 394.', note: 'vₛ = 40 m/s: 499 Hz → 394 Hz' }
    ] },
  { after: 4, sim: 'doppler', title: 'Catching up with your own waves', steps: [
    { do: [{ set: { 'Source speed': 0.9 } }], wait: 2, say: 'Now the source moves at 0.9 times the wave speed. In front, the wavefronts are packed very close together, and the listener there hears 4400 hertz.', note: 'vₛ = 0.9v: fronts crowd together, 4400 Hz in front' },
    { say: 'Predict: what happens when the source moves exactly as fast as its own waves?', note: 'Predict: vₛ = v' },
    { do: [{ set: { 'Source speed': 1 } }], wait: 2, say: 'Every wavefront it sends forward never gets ahead of it. They all pile up in one wall of squashed air at the front of the source: a shock wave. The formula would give an infinite frequency.', note: 'vₛ = v: the fronts pile up into a shock wave' },
    { do: [{ set: { 'Source speed': 1.2 } }], wait: 3, say: 'Faster than the waves, at 408 metres per second, the source outruns its own sound. The circles are left behind inside a cone, shown by the red lines.', note: 'vₛ = 1.2v = 408 m/s: a cone of overlapping fronts' },
    { say: 'The listener in front hears nothing until the edge of the cone sweeps over, and then all that sound arrives at once: a sonic boom. The sine of the cone\'s half angle is the wave speed over the source speed, 1 over 1.2, so the half angle is about 56 degrees.', note: 'sin(half-angle) = v/vₛ = 1/1.2 → about 56°' },
    { say: 'Behind the source, the listener still hears a lowered pitch: 440 divided by 2.2, which is 200 hertz.', note: 'Behind: 440 ÷ 2.2 = 200 Hz' }
  ] }
];
