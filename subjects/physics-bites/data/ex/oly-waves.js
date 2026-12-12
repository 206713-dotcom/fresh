(window.PB_EX = window.PB_EX || {})['oly-waves'] = { sec: [
  { ex: [
    'A string with 5.0 g of mass per metre under 70 N of tension carries waves at √(70 ÷ 0.0050), about 118 m/s. On a guitar 0.65 m long its lowest note is then 118 ÷ 1.3, about 91 Hz.',
    'The common slip is to put μ in grams per metre, which makes the speed about 32 times too small. Another is to confuse the tension <i>T</i> with a period, since both use the same letter.',
    'The equation says the speed does not depend on the shape or size of the pulse, so a flick sent down a long rope keeps its shape as it goes, as long as its slopes stay small.'
  ], leg: [
    { s: '<i>y</i>', m: 'the sideways displacement of the string', u: 'm', us: 'metres' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' },
    { s: '<i>v</i>', m: 'the wave speed', u: 'm/s', us: 'metres per second' },
    { s: '<i>x</i>', m: 'the position along the string', u: 'm', us: 'metres' },
    { s: '<i>T</i>', m: 'the tension in the string', u: 'N', us: 'newtons' },
    { s: 'μ', m: 'the mass per unit length of the string', u: 'kg/m', us: 'kilograms per metre' }
  ] },
  { ex: [
    'With a 512 Hz tuning fork over a resonance tube, the first resonance comes at 15.8 cm and the next at 49.5 cm. Their difference, 33.7 cm, is half a wavelength, so λ is 0.674 m and the speed of sound is about 345 m/s, with no end correction needed.',
    'Back-calculating, a quarter wavelength is 16.85 cm, so the end correction is about 1.05 cm, which fits a tube of radius about 1.75 cm.',
    'A pipe 30 cm long closed at one end sounds at 286 Hz, 858 Hz and so on, only odd multiples. Open both ends and it sounds at 572 Hz, 1143 Hz and every multiple, an octave higher and richer in tone.'
  ], leg: [
    { s: '<i>L</i>', m: 'the length of the string or pipe', u: 'm', us: 'metres' },
    { s: '<i>n</i>', m: 'the number of the harmonic, a whole number', u: '', us: '' },
    { s: 'λ', m: 'the wavelength', u: 'm', us: 'metres' },
    { s: '<i>r</i>', m: 'the radius of the pipe', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'A guitarist tunes a string against a 440 Hz fork and hears 2 beats a second, so the string is at 438 Hz or 442 Hz. Tighten it slightly: if the beats speed up to 3 a second, it was already sharp at 442 Hz and must be loosened instead.',
    'The trap is to read the beat frequency off the envelope, which has frequency (<i>f</i><sub>1</sub> − <i>f</i><sub>2</sub>)/2. The ear hears loudness, and the envelope is loud at both its peak and its trough, so you hear two beats per envelope cycle.',
    'Once the difference is more than about 15 Hz, the ear stops hearing separate beats and hears a rough, harsh sound instead.'
  ], leg: [
    { s: '<i>f</i><sub>1</sub>', m: 'the frequency of the first wave', u: 'Hz', us: 'hertz' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' },
    { s: '<i>f</i><sub>2</sub>', m: 'the frequency of the second wave', u: 'Hz', us: 'hertz' }
  ] },
  { ex: [
    'An ambulance with a 700 Hz siren drives at 30 m/s. Coming towards you it sounds at 767 Hz; going away, at 644 Hz, a drop of about 120 Hz as it passes. If instead you drove at 30 m/s towards a parked siren, you would hear 761 Hz, not 767 Hz.',
    'That small difference shows the air is a special frame for sound. A bat calling at 50 kHz while closing on a moth at 5 m/s hears an echo shifted up by about 1.46 kHz, using the double shift of 2<i>u</i>/<i>v</i>.',
    'For the signs, think first about whether the pitch should go up or down, then choose the signs that make it do that, rather than trusting a memorised rule.'
  ], leg: [
    { s: '<i>f</i>′', m: 'the frequency heard', u: 'Hz', us: 'hertz' },
    { s: '<i>f</i>', m: 'the frequency emitted', u: 'Hz', us: 'hertz' },
    { s: '<i>v</i>', m: 'the speed of sound in the air', u: 'm/s', us: 'metres per second' },
    { s: '<i>u</i><sub>o</sub>', m: 'the speed of the observer through the air', u: 'm/s', us: 'metres per second' },
    { s: '<i>u</i><sub>s</sub>', m: 'the speed of the source through the air', u: 'm/s', us: 'metres per second' },
    { s: 'Δ<i>f</i><sub>echo</sub>', m: 'the shift in frequency of an echo', u: 'Hz', us: 'hertz' },
    { s: '<i>u</i>', m: 'the speed of the reflector towards the source', u: 'm/s', us: 'metres per second' }
  ] },
  { ex: [
    'A sound of 100 dB at 10 m from a stage has an intensity of 0.01 W/m², so the speakers send out about 12.6 W of sound in all directions. At 100 m the level is 20 dB lower, 80 dB.',
    'Two machines each making 85 dB together make about 88 dB, not 170 dB. Ten of them make 95 dB.',
    'The slip in the distance form is the factor: intensity goes as one over distance squared, so it is 20 times the log of the distance ratio, not 10, and doubling your distance takes off 6 dB.'
  ], leg: [
    { s: '<i>L</i><sub>2</sub>', m: 'the sound level at the second place', u: 'dB', us: 'decibels' },
    { s: '<i>L</i><sub>1</sub>', m: 'the sound level at the first place', u: 'dB', us: 'decibels' },
    { s: '<i>I</i><sub>2</sub>', m: 'the intensity at the second place', u: 'W/m²', us: 'watts per square metre' },
    { s: '<i>I</i><sub>1</sub>', m: 'the intensity at the first place', u: 'W/m²', us: 'watts per square metre' },
    { s: '<i>r</i><sub>1</sub>', m: 'the distance of the first place from the source', u: 'm', us: 'metres' },
    { s: '<i>r</i><sub>2</sub>', m: 'the distance of the second place from the source', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'Ocean swell with a period of 15 s has a wavelength of about 350 m. Its crests move at 23.4 m/s, but the energy, and so the swell itself, arrives at only 11.7 m/s.',
    'If 15 s swell reaches a beach and 10 s swell, moving at 7.8 m/s, arrives a day later, the storm was about 2000 km away. Surfers and forecasters use exactly this.',
    'The slip is to time the arrival with the phase velocity. Crests run through the group and vanish at its front, so it is the group, at half the speed, that brings the waves to the shore.'
  ], leg: [
    { s: '<i>v</i><sub>p</sub>', m: 'the phase velocity, the speed of the crests', u: 'm/s', us: 'metres per second' },
    { s: '<i>g</i>', m: 'the gravitational field strength', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>T</i>', m: 'the period of the waves', u: 's', us: 'seconds' },
    { s: '<i>v</i><sub>g</sub>', m: 'the group velocity, the speed of the energy', u: 'm/s', us: 'metres per second' },
    { s: 'λ', m: 'the wavelength', u: 'm', us: 'metres' }
  ] }
] };
