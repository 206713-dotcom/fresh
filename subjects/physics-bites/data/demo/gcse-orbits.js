(window.PB_DEMO = window.PB_DEMO || {})['gcse-orbits'] = [
  { after: 0, sim: 'plot', title: 'Hydrogen\'s fingerprint, shifted', spec: {
      x: [450, 700], y: [0, 1.1], xl: 'wavelength (nm)', yl: 'brightness of the starlight',
      params: [{ n: 'z', label: 'Red-shift z', min: -0.01, max: 0.05, step: 0.001, v: 0, unit: '' }],
      curves: [{ f: '1 - 0.85*exp(-pow((x - 486.1*(1+z))/3, 2)) - 0.85*exp(-pow((x - 656.3*(1+z))/3, 2))', c: 'blue', label: 'starlight with hydrogen lines' }],
      ghost: true, read: [{ label: 'Red line at', f: '656.3*(1+z)', unit: 'nm', d: 1 }, { label: 'blue-green line at', f: '486.1*(1+z)', unit: 'nm', d: 1 }] },
    steps: [
      { say: 'This is starlight spread into a spectrum, with two dark lines where hydrogen absorbs: a blue-green one at 486 nanometres and a red one at 656 nanometres.', note: 'Hydrogen absorption lines at 486.1 nm and 656.3 nm' },
      { say: 'These positions are hydrogen\'s fingerprint. Every hydrogen atom, in a laboratory or in a star, absorbs at exactly these wavelengths.', note: 'The same lines for hydrogen everywhere' },
      { say: 'Now the light comes from a galaxy moving away from us. Predict which way the lines will move.', note: 'Predict: a galaxy moving away' },
      { do: [{ set: { 'Red-shift': 0.02 } }], wait: 1, say: 'Both lines slide to longer wavelengths, towards the red end: the red line from 656.3 to 669.4 nanometres. The pattern keeps its shape, so we can still tell that it is hydrogen.', note: 'z = 0.020: 656.3 → 669.4 nm · same pattern, so still hydrogen' },
      { say: 'Every wavelength has been stretched by the same 2 percent, so the longer wavelength moves further: the red line by 13 nanometres, the blue-green one by about 10.', note: 'Every wavelength × 1.02: shifts of 13.1 nm and 9.7 nm' },
      { do: [{ set: { 'Red-shift': -0.001 } }], wait: 1, say: 'For the Andromeda galaxy, which is coming towards us, the lines move very slightly the other way, to shorter wavelengths: a blue-shift. The red line sits at 655.6 nanometres.', note: 'Andromeda, z = −0.001: blue-shifted to 655.6 nm' }
    ] },
  { after: 1, sim: 'doppler', title: 'Why a source moving away is red-shifted', steps: [
    { do: [{ set: { 'Source speed': 0 } }], wait: 1, say: 'A source of waves sits still, sending out circles at 440 hertz. The listeners on both sides hear 440 hertz.', note: 'Still source: 440 Hz on both sides' },
    { say: 'Now the source starts moving to the right. Predict: where will the wave crests bunch up?', note: 'Predict: the source moves right' },
    { do: [{ set: { 'Source speed': 0.5 } }], wait: 3, say: 'In front, the crests are squashed together, because the source chases its own waves: the listener ahead hears 880 hertz. Behind, they are spread out, and the listener there hears only 293 hertz.', note: 'In front: bunched, 880 Hz · behind: stretched, 293 Hz' },
    { say: 'A galaxy moving away from us is like this source seen from behind. Its waves reach us stretched to longer wavelengths, and for light, longer means redder: a red-shift.', note: 'Moving away → longer wavelength → red-shift' },
    { do: [{ set: { 'Source speed': 0.05 } }], wait: 3, say: 'At a twentieth of the wave speed the effect is small: 419 hertz behind instead of 440. The wavelength is stretched by 5 percent, which is the source\'s speed divided by the wave speed. That is why z is v over c for slow galaxies.', note: 'v = 0.05 × wave speed → wavelength 5% longer: z ≈ v ÷ c' },
    { say: 'So a red-shift of 0.02 means the galaxy moves away at 2 percent of the speed of light: 6000 kilometres per second.', note: 'z = 0.020 → v = 0.020 × 300 000 = 6000 km/s' }
  ] },
  { after: 3, sim: 'plot', title: 'Hubble\'s law and the age of the Universe', spec: {
      x: [0, 500], y: [0, 40000], xl: 'distance to the galaxy (Mpc)', yl: 'speed moving away (km/s)',
      params: [{ n: 'H', label: 'Hubble constant', min: 50, max: 80, step: 1, v: 70, unit: 'km/s per Mpc' }],
      curves: [{ f: 'H*x', c: 'blue', label: 'v = H₀d' }],
      dots: [{ x: '100', y: 'H*100', label: '100 Mpc' }, { x: '200', y: 'H*200', label: '200 Mpc' }],
      ghost: true, read: [{ label: 'Distance ÷ speed, the same for every galaxy', f: '977.8/H', unit: 'billion years', d: 1 }] },
    steps: [
      { say: 'Every galaxy sits on this line. Its speed away from us is 70 kilometres per second for every megaparsec of distance.', note: 'v = H₀d, with H₀ = 70 km/s per Mpc' },
      { say: 'A galaxy 100 megaparsecs away recedes at 7000 kilometres per second. One twice as far, at 200, moves twice as fast: 14 thousand.', note: '100 Mpc → 7000 km/s · 200 Mpc → 14 000 km/s' },
      { say: 'Now run the film backwards. The far galaxy has twice as far to come back, but it moves twice as fast, so both take the same time to return to where they started.', note: 'Twice as far, twice as fast → the same time' },
      { say: 'That time is distance divided by speed, which is 1 divided by the Hubble constant. Turned into years, the readout shows 14 billion years: the age of the Universe.', note: 't = d ÷ v = 1 ÷ H₀ ≈ 14.0 billion years' },
      { say: 'If the Hubble constant were smaller, say 50, would the Universe be older or younger? Predict.', note: 'Predict: H₀ = 50' },
      { do: [{ set: { 'Hubble constant': 50 } }], wait: 1, say: 'Older: 19.6 billion years. Galaxies moving apart more slowly would have needed longer to get this far. So measuring the Hubble constant is measuring the age of the Universe.', note: 'H₀ = 50 → 19.6 billion years: slower expansion, older' }
    ] }
];
