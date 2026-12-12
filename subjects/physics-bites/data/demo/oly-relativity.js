(window.PB_DEMO = window.PB_DEMO || {})['oly-relativity'] = [
  { after: 0, sim: 'plot', title: 'How the Lorentz factor grows with speed', spec: {
      x: [0, 1], y: [0, 12], xl: 'speed as a fraction of light, β = v/c', yl: 'Lorentz factor γ',
      params: [{ n: 'b', label: 'Speed v/c', min: 0, max: 0.995, step: 0.005, v: 0 }],
      curves: [{ f: '1/sqrt(1 - x*x)', c: 'blue', label: 'γ = 1/√(1 − β²)' },
               { f: '1 + x*x/2', c: 'orange', dash: true, label: '1 + ½β²' }],
      dots: [{ x: 'b', y: '1/sqrt(1 - b*b)', label: 'γ', c: 'yellow' }],
      marks: [{ y: '1', c: 'teal' }],
      read: [{ label: 'γ', f: '1/sqrt(1 - b*b)', d: 3 }, { label: 'Moving clock rate 1/γ', f: 'sqrt(1 - b*b)', d: 3 }] },
    steps: [
      { say: 'The Lorentz factor gamma against speed, as a fraction of the speed of light. Gamma is how many seconds pass on your clock while a clock moving past you ticks off one.', note: 'γ: your seconds per tick of the moving clock' },
      { do: [{ set: { 'Speed': 0.3 }, secs: 2 }], say: 'At 30 percent of light speed, far faster than any spacecraft, gamma is only 1.048. The curve starts flat: the light in a moving clock goes slightly diagonally, and that extra length grows only as speed squared.', note: 'β = 0.3: γ = 1.048. Flat start, γ − 1 ∝ β²' },
      { say: 'The orange dashed line is 1 plus a half beta squared, the first term of the expansion. Up to about a third of the speed of light the two barely differ, which is why nobody noticed time dilation before.', note: 'γ ≈ 1 + ½β² at low speed' },
      { do: [{ set: { 'Speed': 0.6 }, secs: 2 }], say: 'At 0.6, gamma is exactly 1.25. In the light clock the light moves 0.6 sideways for every 0.8 across, along a diagonal of 1, so each tick takes 1 over 0.8, which is 1.25 times as long.', note: 'β = 0.6: a 0.6, 0.8, 1 triangle → γ = 1/0.8 = 1.25' },
      { say: 'Muons from cosmic rays travel at 0.995 of the speed of light. Predict their gamma.', note: 'Predict: γ at β = 0.995' },
      { do: [{ set: { 'Speed': 0.995 }, secs: 3 }], say: 'Just over 10. Near the speed of light the curve shoots upwards, because the part of the light\'s motion left for crossing the clock, the square root of 1 minus beta squared, goes to zero.', note: 'β = 0.995: γ = 10.01, √(1 − β²) → 0' },
      { say: 'So a muon that lives 2.2 microseconds at rest lasts about 22 microseconds as we see it, and travels about 6.6 kilometres instead of 660 metres, enough to reach the ground.', note: '2.2 μs × 10 = 22 μs: 6.6 km instead of 660 m' }
    ] },
  { after: 3, sim: 'plot', title: 'Energy grows without limit, speed does not', spec: {
      x: [0, 3], y: [0, 1.6], xl: 'kinetic energy of an electron K (MeV)', yl: 'speed v/c',
      params: [{ n: 'K', label: 'Kinetic energy K', min: 0.05, max: 3, step: 0.05, v: 0.05, unit: 'MeV' }],
      curves: [{ f: 'sqrt(x*x + 2*x*0.511)/(x + 0.511)', c: 'blue', label: 'relativity: β = pc/E' },
               { f: 'sqrt(2*x/0.511)', c: 'orange', dash: true, label: 'Newton: K = ½mv²' }],
      marks: [{ y: '1', label: 'speed of light', c: 'red' }],
      dots: [{ x: 'K', y: 'sqrt(K*K + 2*K*0.511)/(K + 0.511)', label: 'electron', c: 'yellow' }],
      read: [{ label: 'E = K + mc²', f: 'K + 0.511', unit: 'MeV', d: 3 }, { label: 'pc', f: 'sqrt(K*K + 2*K*0.511)', unit: 'MeV', d: 3 },
             { label: 'v/c = pc/E', f: 'sqrt(K*K + 2*K*0.511)/(K + 0.511)', d: 3 }] },
    steps: [
      { say: 'The speed of an electron against its kinetic energy in mega electronvolts. The orange dashed line is Newton\'s half m v squared, the blue line is relativity. Its rest energy is 0.511 MeV.', note: 'Electron, mc² = 0.511 MeV: speed against K' },
      { say: 'At 50 kilo electronvolts the two nearly agree, and relativity gives 0.413 of the speed of light, already a little below Newton\'s answer.', note: 'K = 0.05 MeV: v = 0.413c' },
      { say: 'Newton\'s line reaches the speed of light at a quarter of an MeV, half the rest energy. Predict what relativity gives there.', note: 'Predict: v at K = 0.25 MeV' },
      { do: [{ set: { 'Kinetic energy': 0.25 }, secs: 2 }], say: 'Only 0.741. As the electron speeds up, each extra joule buys less and less speed, because more of it goes into momentum, which grows without limit as gamma does.', note: 'K = 0.25 MeV: v = 0.741c, not c' },
      { do: [{ set: { 'Kinetic energy': 1 }, secs: 2 }], say: 'At 1 MeV, about twice its rest energy, it moves at 0.941 of c.', note: 'K = 1 MeV: v = 0.941c' },
      { do: [{ set: { 'Kinetic energy': 3 }, secs: 2 }], say: 'Triple the energy and the speed only creeps up to 0.989. Energy and momentum can grow for ever, but the speed cannot pass c.', note: 'K = 3 MeV: v = 0.989c' },
      { say: 'We found these speeds without ever working out gamma. E is 3.511 MeV, pc from E squared minus m c squared squared is 3.474 MeV, and beta is pc over E, 0.989.', note: 'pc = √(E² − (mc²)²) = 3.474 MeV, β = pc/E = 0.989' }
    ] },
  { after: 5, sim: 'plot', title: 'The Doppler effect for light', spec: {
      x: [0, 0.9], y: [0, 1.1], xl: 'speed of the source moving away, β = v/c', yl: 'received frequency f/f₀',
      params: [{ n: 'b', label: 'Speed away v/c', min: 0, max: 0.9, step: 0.05, v: 0.1 }],
      curves: [{ f: 'sqrt((1 - x)/(1 + x))', c: 'blue', label: 'light: √((1 − β)/(1 + β))' },
               { f: '1/(1 + x)', c: 'orange', dash: true, label: 'sound, moving source: 1/(1 + β)' },
               { f: '1 - x', c: 'green', dash: true, label: 'sound, moving observer: 1 − β' }],
      dots: [{ x: 'b', y: 'sqrt((1 - b)/(1 + b))', c: 'yellow' }],
      read: [{ label: 'Light f/f₀', f: 'sqrt((1 - b)/(1 + b))', d: 3 }, { label: 'λ/λ₀', f: 'sqrt((1 + b)/(1 - b))', d: 3 },
             { label: 'Sound formulas', f: '1/(1 + b)', d: 3 }, { label: 'and', f: '1 - b', d: 3 }] },
    steps: [
      { say: 'The received frequency from a source moving away, against its speed. The two dashed lines are the sound formulas: orange for a moving source in still air, green for a moving observer. For sound they differ, because the air picks out one frame.', note: 'Sound: moving source ≠ moving observer (the air decides)' },
      { say: 'Light has no air, so only the relative speed can matter. The blue line, the relativistic answer, runs between the two: it is exactly their geometric mean, the square root of their product.', note: 'Light: √((1 − β)/(1 + β)) = √[(1 − β) · 1/(1 + β)]' },
      { say: 'Why between them? Work it as a moving source, and its slow clock lowers the frequency below the orange line. Work it as a moving observer, and his slow clock counts the crests faster, above the green line. Both corrections land on the same blue line.', note: 'Time dilation pulls both sound answers onto one line' },
      { say: 'At a tenth of the speed of light the three are within 1 percent: 0.905, 0.909 and 0.900. For slow sources the shift is simply beta, as for sound.', note: 'β = 0.1: 0.905 vs 0.909 and 0.900, shift ≈ β' },
      { say: 'A quasar recedes at 0.6 of the speed of light. Predict the factor on its frequency.', note: 'Predict: f/f₀ at β = 0.6' },
      { do: [{ set: { 'Speed away': 0.6 }, secs: 2.5 }], say: 'Exactly one half: 0.4 over 1.6 is a quarter, and its square root is a half. Every wavelength arrives doubled, so hydrogen\'s ultraviolet line at 122 nanometres is seen at 243.', note: 'β = 0.6: f/f₀ = √(0.4/1.6) = 0.500, λ × 2' },
      { say: 'The sound formulas would give 0.625 and 0.4, both wrong for light. The gap keeps growing: at the right edge of the graph the moving source formula is more than twice the true value.', note: 'Sound would give 0.625 or 0.400: both wrong for light' }
    ] }
];
