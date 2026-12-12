(window.PB_DEMO = window.PB_DEMO || {})['gcse-sound'] = [
  { after: 0, sim: 'waves', title: 'A sound wave, slowed right down', steps: [
      { do: [{ choose: 'l' }, { set: { 'Frequency': 1 } }], wait: 1, say: 'Here is a sound wave, slowed right down so we can watch it. Each line is a layer of air, pushed by a loudspeaker on the left.', note: 'Sound: a longitudinal wave (slowed down)' },
      { say: 'Where the layers bunch up is a compression, C, where the pressure is a little higher. Where they spread apart is a rarefaction, R, where it is a little lower.', note: 'C = compression (high pressure) · R = rarefaction (low)' },
      { wait: 2, say: 'Watch the highlighted layer. It moves back and forth around the same place, along the direction of travel; it never travels with the wave. So no wind blows out of a loudspeaker.', note: 'Each layer oscillates along the direction of travel' },
      { say: 'The pattern moves on because each layer pushes the next. Take the air away, as in a vacuum, and there is nothing to pass the push on, so sound cannot travel.', note: 'No particles → no sound (it needs a medium)' },
      { say: 'Predict: if the loudspeaker vibrates twice as fast, what happens to the spacing of the compressions?', note: 'Predict: twice the frequency?' },
      { do: [{ set: { 'Frequency': 2 } }], wait: 2, say: 'They come twice as close together: the wavelength halves, from 2 metres to 1, because the speed of the wave stays the same. A higher note has shorter waves.', note: 'f doubled → λ halved: 2.0 m → 1.0 m' }
    ] },
  { after: 2, sim: 'plot', title: 'Pitch and loudness on an oscilloscope', spec: {
      x: [0, 10], y: [-1.2, 1.2], xl: 'time (ms)', yl: 'pressure change (relative)',
      params: [{ n: 'f', label: 'Frequency', min: 100, max: 1000, step: 50, v: 250, unit: 'Hz' },
               { n: 'A', label: 'Amplitude', min: 0.2, max: 1, step: 0.1, v: 0.5, unit: '' }],
      curves: [{ f: 'A*sin(2*PI*f*x/1000)', c: 'blue', label: 'microphone signal' }],
      read: [{ label: 'Waves across the screen', f: 'f*10/1000', unit: '', d: 1 }, { label: 'period', f: '1000/f', unit: 'ms', d: 1 }],
      ghost: true },
    steps: [
      { say: 'This is what a microphone and an oscilloscope show for a note of 250 hertz: the air pressure rising and falling over 10 milliseconds.', note: 'f = 250 Hz, shown over 10 ms' },
      { say: 'Count the waves across the screen: two and a half. 250 vibrations every second means 2.5 in every hundredth of a second, and each one takes 4 milliseconds.', note: '250 × 0.010 s = 2.5 waves · T = 1 ÷ 250 = 4 ms' },
      { say: 'Predict: what will the trace look like for a note an octave higher, at 500 hertz?', note: 'Predict: 500 Hz?' },
      { do: [{ set: { 'Frequency': 500 } }], say: 'Twice as many waves squeezed across the same screen: 5 of them, each 2 milliseconds long. A higher frequency is a higher pitch.', note: '500 Hz: 5 waves, T = 2 ms → higher pitch' },
      { do: [{ set: { 'Amplitude': 1 } }], say: 'Now make it louder. The waves get taller, but there are still 5 across the screen. Amplitude is loudness, frequency is pitch, and the two are separate.', note: 'Bigger amplitude → louder, same pitch' },
      { do: [{ set: { 'Frequency': 100 } }], say: 'A low note of 100 hertz spreads out to just one wave across the screen, 10 milliseconds long. Our ears hear from about 20 hertz up to about 20 000 hertz.', note: '100 Hz: 1 wave, T = 10 ms · hearing ≈ 20 Hz to 20 kHz' }
    ] },
  { after: 3, sim: 'plot', title: 'Echoes: there and back again', spec: {
      x: [0, 2], y: [0, 800], xl: 'echo time t (s)', yl: 'distance (m)',
      params: [{ n: 'v', label: 'Speed of sound', min: 300, max: 1500, step: 10, v: 340, unit: 'm/s' }],
      curves: [{ f: 'v*x/2', c: 'blue', label: 'distance to the reflector = vt ÷ 2' }, { f: 'v*x', c: 'red', dash: true, label: 'forgetting to halve' }],
      dots: [{ x: '0.5', y: 'v*0.5/2', label: 'echo after 0.5 s' }],
      read: [{ label: 'Echo after 0.5 s: sound travels', f: 'v*0.5', unit: 'm', d: 0 }, { label: 'distance to the reflector', f: 'v*0.5/2', unit: 'm', d: 0 }],
      trace: 0, ghost: true, xn: 't', xu: 's', yn: 'distance', yu: 'm' },
    steps: [
      { say: 'You clap in front of a cliff and time the echo. The blue line gives the distance to the cliff for each echo time, with sound travelling at 340 metres per second.', note: 'Speed of sound in air: 340 m/s' },
      { say: 'Suppose the echo comes back after 0.5 seconds. In that time the sound travels 340 times 0.5, which is 170 metres.', note: 'Sound travels 340 × 0.5 = 170 m' },
      { say: 'Predict: so how far away is the cliff?', note: 'Predict: how far is the cliff?' },
      { say: '85 metres. The 170 metres is the journey there and back, so the cliff is half of it away. That is the yellow dot.', note: 'd = vt ÷ 2 = 170 ÷ 2 = 85 m' },
      { say: 'The red dashed line is what you get if you forget to halve: every answer twice too far. It is the most common mistake with echoes.', note: 'Red: forgetting to halve → twice too far' },
      { do: [{ set: { 'Speed of sound': 1500 } }], say: 'Under water, sound travels at about 1500 metres per second. A ship’s echo sounder that hears its echo after 0.5 seconds finds the sea floor 375 metres down.', note: 'Water: d = 1500 × 0.5 ÷ 2 = 375 m' }
    ] }
];
