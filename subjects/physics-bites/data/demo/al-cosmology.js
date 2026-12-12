(window.PB_DEMO = window.PB_DEMO || {})['al-cosmology'] = [
  { after: 1, sim: 'plot', title: 'Hubble’s law, and the age it implies', spec: {
      x: [0, 200], y: [0, 16000], xl: 'distance d (Mpc)', yl: 'recession speed v (km/s)',
      params: [{ n: 'H', label: 'Hubble constant H₀', min: 50, max: 90, step: 1, v: 50, unit: 'km/s per Mpc' }],
      curves: [{ f: 'H*x', c: 'blue', label: 'v = H₀d' }],
      dots: [{ x: '20', y: '1600', c: 'orange' }, { x: '45', y: '3000', c: 'orange' }, { x: '70', y: '5100', c: 'orange' }, { x: '100', y: '7300', c: 'orange' }, { x: '130', y: '8900', c: 'orange' }, { x: '160', y: '11500', c: 'orange' }, { x: '190', y: '13000', c: 'orange' }],
      read: [{ label: 'Speed at 100 Mpc', f: '100*H', unit: 'km/s', d: 0 }, { label: 'Age 1/H₀', f: '977.8/H', unit: 'billion years', d: 1 }] },
    steps: [
      { say: 'Each orange dot is a galaxy: its distance, measured with a standard candle, along the bottom, and its speed away from us, measured from its redshift, up the side.', note: 'Distance from standard candles, speed from redshift' },
      { say: 'They lie close to a straight line through the origin: a galaxy twice as far away recedes twice as fast. That is Hubble’s law.', note: 'v ∝ d: Hubble’s law' },
      { say: 'The blue line has a Hubble constant of 50 kilometres per second per megaparsec. It is too shallow: the galaxies sit above it.', note: 'H₀ = 50: too shallow' },
      { do: [{ set: { 'Hubble constant': 70 } }], wait: 1, say: 'At 70 the line runs through the middle of them. A galaxy 100 megaparsecs away recedes at 7000 kilometres per second.', note: 'H₀ = 70 km s⁻¹ Mpc⁻¹: at 100 Mpc, v = 7000 km/s' },
      { say: 'Now run the film backwards. A galaxy at distance d moving at speed v left our neighbourhood a time d over v ago, and d over v is 1 over H nought, the same for every galaxy.', note: 't = d/v = 1/H₀, the same for every galaxy' },
      { say: 'With 70, the readout gives 14.0 billion years, close to the measured age of 13.8. With the shallow line we started with, it would have been 19.6.', note: '1/H₀ = 14.0 billion years (19.6 for H₀ = 50)' },
      { do: [{ set: { 'Hubble constant': 73 } }], wait: 1, say: 'Today’s best measurements disagree a little: nearby standard candles give about 73, the microwave background about 67. At 73 the age would be 13.4 billion years. This is the Hubble tension.', note: 'H₀ = 73 → 13.4 billion years; the CMB gives ≈ 67' }
    ] },
  { after: 2, sim: 'plot', title: 'Every raisin sees the others rush away', spec: {
      x: [0, 6], y: [-6, 6], xl: 'position in the loaf (cm)', yl: 'speed relative to the observer (cm per hour)',
      params: [{ n: 'p', label: 'Observer on the raisin at', min: 0, max: 6, step: 1, v: 0, unit: 'cm' }],
      curves: [{ f: 'x - p', c: 'blue', label: 'speed = distance × 1 per hour' }],
      dots: [{ x: '0', y: '0 - p', c: 'orange' }, { x: '1', y: '1 - p', c: 'orange' }, { x: '2', y: '2 - p', c: 'orange' }, { x: '3', y: '3 - p', c: 'orange' }, { x: '4', y: '4 - p', c: 'orange' }, { x: '5', y: '5 - p', c: 'orange' }, { x: '6', y: '6 - p', c: 'orange' }, { x: 'p', y: '0', label: 'observer', c: 'green' }] },
    steps: [
      { say: 'Raisins in a loaf that doubles in size in one hour, starting 1 centimetre apart in a line. We sit on the raisin at zero.', note: 'A loaf doubling in size each hour; raisins 1 cm apart' },
      { say: 'In that hour every gap doubles, so the raisin 1 centimetre away moves 1 centimetre and the raisin 3 centimetres away moves 3. Speed is proportional to distance: Hubble’s law, with no explosion and no centre.', note: 'Every gap doubles → speed ∝ distance' },
      { say: 'Predict what a raisin in the middle of the line, at 3 centimetres, would see.', note: 'Predict: the view from the raisin at 3 cm?' },
      { do: [{ set: { 'Observer': 3 } }], wait: 1, say: 'Exactly the same law. The line now passes through its own raisin: neighbours on both sides move away, those on the left shown with negative speeds, and the further they are, the faster they go.', note: 'Same law, seen from another raisin' },
      { do: [{ set: { 'Observer': 6 } }], wait: 1, say: 'Even from the raisin at the end, every other raisin recedes at a speed proportional to its distance.', note: 'From the end raisin too: v ∝ d' },
      { say: 'So Hubble’s law does not put us at the centre of anything. Uniformly expanding space looks the same from every galaxy, and every observer sees themselves in the middle.', note: 'Uniform expansion: no special centre' }
    ] }
];
