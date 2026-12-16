(window.PB_DEMO = window.PB_DEMO || {})['gcse-em-spectrum'] = [
  { after: 0, sim: 'plot', title: 'Same speed: shorter waves, higher frequency', spec: {
      x: [0, 10], y: [0, 700], xl: 'wavelength λ (m)', yl: 'frequency f (MHz)',
      params: [{ n: 'L', label: 'Wavelength', min: 0.5, max: 10, step: 0.5, v: 3, unit: 'm' }],
      curves: [{ f: '300/x', c: 'purple', label: 'f = c ÷ λ, with c = 3.0 × 10⁸ m/s' }],
      dots: [{ x: 'L', y: '300/L', label: 'this wave' }],
      read: [{ label: 'Frequency', f: '300/L', unit: 'MHz', d: 0 }, { label: 'Speed f × λ', f: '(300/L)*L', unit: 'million m/s', d: 0 }],
      trace: 0, xn: 'λ', xu: 'm', yn: 'f', yu: 'MHz' },
    steps: [
      { say: 'Every electromagnetic wave travels through a vacuum at the same speed, 300 million metres per second. This curve shows the frequency a radio wave must have for each wavelength.', note: 'All EM waves: c = 3.0 × 10⁸ m/s in a vacuum' },
      { say: 'An FM radio station sends waves 3 metres long. 300 million divided by 3 gives a frequency of 100 million hertz: 100 megahertz, at the dot.', note: 'λ = 3 m → f = 3.0 × 10⁸ ÷ 3 = 100 MHz' },
      { say: 'Predict: what frequency does a wave 1 metre long need, to keep the same speed?', note: 'Predict: λ = 1 m?' },
      { do: [{ set: { 'Wavelength': 1 } }], say: '300 megahertz. The waves are three times shorter, so three times as many must pass each second to cover the same distance.', note: 'λ = 1 m → f = 300 MHz' },
      { do: [{ set: { 'Wavelength': 0.5 } }], say: 'Halve the wavelength again and the frequency doubles, to 600 megahertz. The speed in the readout never changes.', note: 'λ = 0.5 m → f = 600 MHz · f × λ always the same' },
      { say: 'Carry on past microwaves and infrared to visible light, only about half a millionth of a metre long, and the frequency climbs to hundreds of millions of millions of hertz.', note: 'Visible light: λ ≈ 5 × 10⁻⁷ m → f ≈ 6 × 10¹⁴ Hz' },
      { say: 'Higher frequency means each photon carries more energy. That is why ultraviolet, X-rays and gamma rays can damage cells, while radio waves cannot.', note: 'Higher f → more energy per photon → ionising' }
    ] },
  { after: 2, sim: 'plot', title: 'Light slows down and its waves get shorter', spec: {
      x: [0, 4], y: [-1.6, 1.6], xl: 'distance (μm)', yl: 'electric field (relative)',
      params: [{ n: 'n', label: 'Refractive index of the block', min: 1, max: 2.5, step: 0.01, v: 1, unit: '' }],
      curves: [{ f: 'x < 2 ? sin(2*PI*x/0.53 - 2*t) : sin(2*PI*(2/0.53 + n*(x - 2)/0.53) - 2*t)', c: 'green', label: 'green light, 530 nm in air' }],
      marks: [{ x: '2', label: 'edge of the block', c: 'yellow' }],
      read: [{ label: 'Speed in the block', f: '300/n', unit: 'million m/s', d: 0 }, { label: 'wavelength in the block', f: '530/n', unit: 'nm', d: 0 }],
      time: true, ghost: true },
    steps: [
      { say: 'This is green light, with a wavelength of 530 nanometres, travelling to the right. The dashed line marks the edge of a block, which for now has a refractive index of 1, the same as air.', note: 'Green light, λ = 530 nm · block with n = 1.00' },
      { say: 'Watch the crests move. Each crest that reaches the edge carries straight on, at the same speed and the same spacing.', note: 'n = 1: nothing changes at the edge' },
      { say: 'Predict: if the block is glass, with a refractive index of 1.5, what will happen to the crests inside it?', note: 'Predict: glass, n = 1.5?' },
      { do: [{ set: { 'Refractive index': 1.5 } }], wait: 3, say: 'They crowd together. Light slows to 300 million divided by 1.5, which is 200 million metres per second, so each crest covers less distance before the next one arrives.', note: 'n = 1.5: v = 3.0 × 10⁸ ÷ 1.5 = 2.0 × 10⁸ m/s' },
      { say: 'The wavelength inside is 530 divided by 1.5, about 353 nanometres. But the frequency has not changed: one crest leaves the edge for every crest that arrives. The colour is set by the frequency, so the light is still green.', note: 'λ = 530 ÷ 1.5 ≈ 353 nm · same frequency, still green' },
      { do: [{ set: { 'Refractive index': 2.42 } }], wait: 2, say: 'In diamond, with a refractive index of 2.42, light slows even more, to 124 million metres per second, and the waves are squeezed to 219 nanometres.', note: 'Diamond: v ≈ 1.24 × 10⁸ m/s · λ ≈ 219 nm' }
    ] },
  { after: 4, sim: 'refraction', title: 'Critical angles in water, glass and diamond', steps: [
      { do: [{ choose: 'out' }, { choose: 'glass' }, { set: { 'Angle of incidence': 30 } }], say: 'Light goes from glass out into air at 30 degrees. It speeds up as it leaves, so it bends away from the normal, to 48.6 degrees.', note: 'Glass → air · i = 30° → r = 48.6°' },
      { say: 'Predict: at what angle inside the glass will the escaping ray just skim along the surface?', note: 'Predict: when does the ray skim the surface?' },
      { do: [{ set: { 'Angle of incidence': 41 }, secs: 2.5 }], say: 'As the angle grows, the escaping ray swings towards the surface, and the reflected ray inside grows brighter.', note: 'i = 41° → r = 79.8°: nearly along the surface' },
      { do: [{ set: { 'Angle of incidence': 42 } }], say: 'Just past 41.8 degrees, the critical angle for glass, no light escapes: total internal reflection. The sine of the critical angle is 1 divided by 1.5, which is 0.67.', note: 'sin c = 1 ÷ 1.5 = 0.67 → c = 41.8° · i = 42°: TIR' },
      { do: [{ choose: 'water' }], say: 'Swap the glass for water, with a refractive index of 1.33. Its critical angle is larger, 48.8 degrees, so at the same 42 degrees the light escapes, at 62.9 degrees.', note: 'Water: c = 48.8° → at i = 42° it escapes, r = 62.9°' },
      { do: [{ choose: 'diamond' }], say: 'Diamond, with 2.42, has a critical angle of only 24.4 degrees. At 42 degrees light is trapped inside, and it bounces around many times before escaping, which is why diamonds sparkle.', note: 'Diamond: c = 24.4° → trapped: it sparkles' },
      { say: 'The bigger the refractive index, the smaller the critical angle, and the more easily light is trapped. That is how optical fibres carry signals for kilometres.', note: 'Larger n → smaller critical angle' }
    ] }
];
