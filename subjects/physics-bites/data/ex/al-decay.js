(window.PB_EX = window.PB_EX || {})['al-decay'] = { sec: [
  { ex: [
    'Think of 600 dice thrown together, removing every six after each throw: about 100 go on the first throw, but nobody can say beforehand which ones.',
    'Heating a sample of uranium to 1000 °C or dissolving it in acid makes no difference to its rate of decay, because the nucleus is untouched by what happens to the electrons around it.',
    'A source giving 50 counts per 10 s on average might show 46, 55, 49 and 53 in four successive readings: those irregular wobbles are the randomness showing.'
  ] },
  { ex: [
    'Iodine-131 has a half-life of 8.02 days, so λ is about 1.0 × 10⁻⁶ s⁻¹, and 1.0 μg of it, about 4.6 × 10¹⁵ nuclei, has an activity of about 4.6 × 10⁹ Bq.',
    'The units must match: if λ is per second, the activity comes out in decays per second, so convert a half-life in days into seconds first.',
    'The minus sign is there because N is falling: dN/dt is negative, so the activity, a positive number, is minus dN/dt.'
  ], leg: [
    { s: '<i>A</i>', m: 'the activity', u: 'Bq', us: 'becquerels' },
    { s: '<i>N</i>', m: 'the number of undecayed nuclei', u: '', us: '' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' },
    { s: 'λ', m: 'the decay constant', u: 's⁻¹', us: 'per second' }
  ] },
  { ex: [
    'A Geiger counter reads 240 counts per minute with a background of 30, so the source’s corrected count rate is 210 per minute.',
    'If λ is 0.10 per minute, after 10 minutes the corrected rate is 210 × e⁻¹, about 77, so the counter shows about 107 once the background is added back.',
    'Applying the exponential to the raw reading of 240, background included, is the commonest mistake: background does not decay.'
  ], leg: [
    { s: '<i>x</i>', m: 'the number of nuclei, activity or corrected count rate at time t', u: '', us: '' },
    { s: '<i>x</i><sub>0</sub>', m: 'the same quantity at the start', u: '', us: '' },
    { s: 'λ', m: 'the decay constant', u: 's⁻¹', us: 'per second' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' }
  ] },
  { ex: [
    'After 30 days, iodine-131 with its 8.02-day half-life is down to 0.5 to the power 30 ÷ 8.02, about 7.5% of its starting activity.',
    'After two half-lives a quarter is left, not none: the sample never completely disappears, it just halves again each time.',
    'The half-life and λ must be in the same time unit: a half-life of 8.02 days gives λ = 0.0864 per day, or 1.0 × 10⁻⁶ per second.'
  ], leg: [
    { s: '<i>t</i><sub>1/2</sub>', m: 'the half-life', u: 's', us: 'seconds' },
    { s: 'λ', m: 'the decay constant', u: 's⁻¹', us: 'per second' }
  ] },
  { ex: [
    'Smoke detectors use americium-241, an alpha emitter with a half-life of 432 years, so its activity hardly changes over the detector’s life; its alpha particles ionise the air in a small gap, and smoke drifting in reduces the current and sets off the alarm.',
    'Paper mills check thickness with a beta source: thicker paper absorbs more beta particles, while alpha would be stopped completely and gamma would pass through almost unchanged.',
    'Medical tracers such as technetium-99m emit gamma rays that escape the body, with a half-life of 6 hours, long enough for a scan but short enough to fade quickly afterwards.'
  ] }
] };
