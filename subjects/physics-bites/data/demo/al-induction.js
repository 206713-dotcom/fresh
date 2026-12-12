(window.PB_DEMO = window.PB_DEMO || {})['al-induction'] = [
  { after: 1, sim: 'induction', title: 'It is the change in flux that counts', steps: [
      { do: [{ set: { 'Speed': 0.5 } }], say: 'A bar magnet beside a coil, which is connected to a centre-zero meter. The magnet will move at half a metre per second.', note: 'Magnet speed 0.5 m/s' },
      { do: [{ press: 'Push in' }], wait: 2, say: 'As the north pole moves into the coil, the needle kicks to one side. The peak reading is about 24 millivolts.', note: 'Flux rising → e.m.f., peak ≈ 24 mV' },
      { say: 'Now the magnet sits still inside the coil. The field through the coil is at its strongest, yet the needle is back at zero: no change in flux, no e.m.f.', note: 'Magnet still: flux large but constant → ε = 0' },
      { do: [{ press: 'Pull out' }], wait: 2, say: 'Pull it out at the same speed, and the needle kicks the other way. The flux is now falling instead of rising, so the e.m.f. reverses.', note: 'Flux falling → e.m.f. reversed' },
      { say: 'The direction follows Lenz’s law: the induced current always opposes the change. As the north pole came in, the near end of the coil became a north pole and pushed back; as it leaves, the coil pulls on it. Either way you do work, and that work becomes the electrical energy.', note: 'Lenz: the current opposes the change, so work is needed' },
      { do: [{ set: { 'Speed': 1 } }], say: 'Before I push it in twice as fast, predict the peak reading.', note: 'Predict: speed 1.0 m/s?' },
      { do: [{ press: 'Push in' }], wait: 2, say: 'About 48 millivolts: twice as big, in a pulse half as long. The same change in flux, in half the time.', note: 'Twice as fast → twice the e.m.f., for half as long' },
      { say: 'That is Faraday’s law: the e.m.f. equals the rate of change of flux linkage. Not how much field there is, but how fast it changes.', note: 'ε = −N dΦ/dt' }
    ] },
  { after: 4, sim: 'plot', title: 'A generator: the e.m.f. follows the slope of the flux', spec: {
      x: [0, 100], y: [-35, 35], xl: 'time t (ms)', yl: 'e.m.f. (V)',
      params: [{ n: 'f', label: 'Turning rate', min: 10, max: 50, step: 5, v: 25, unit: 'rev/s' }],
      curves: [{ f: '20*cos(2*PI*f*x/1000)', c: 'orange', dash: true, label: 'flux linkage NΦ × 200 (Wb)' }, { f: '0.1*2*PI*f*sin(2*PI*f*x/1000)', c: 'blue', label: 'e.m.f. ε = NBAω sin ωt' }],
      ghost: true,
      read: [{ label: 'ω', f: '2*PI*f', unit: 'rad/s', d: 0 }, { label: 'Peak e.m.f. NBAω', f: '0.1*2*PI*f', unit: 'V', d: 1 }] },
    steps: [
      { say: 'A coil of 50 turns and area 0.02 square metres turns in a 0.1 tesla field, 25 times a second. The dashed orange curve is the flux linkage through it; the blue curve is the e.m.f.', note: 'N = 50, A = 0.020 m², B = 0.10 T: NBA = 0.10 Wb' },
      { say: 'Where the dashed curve peaks, the coil faces the field and the most flux passes through it. Yet there the e.m.f. is zero: for that instant the flux is not changing.', note: 'Coil face-on: flux greatest, ε = 0' },
      { say: 'Where the dashed curve crosses zero, the coil is edge-on and no flux passes through, yet the e.m.f. is greatest, because the flux is changing fastest. The e.m.f. follows the slope of the flux, not its size.', note: 'Coil edge-on: flux zero, ε greatest' },
      { say: 'The peak is N B A omega: 0.1 times 157 radians per second, which is 15.7 volts.', note: 'ε₀ = NBAω = 0.10 × 157 = 15.7 V' },
      { say: 'Predict: if the coil turns twice as fast, what happens to the peak, and to the frequency?', note: 'Predict: 50 rev/s?' },
      { do: [{ set: { 'Turning rate': 50 } }], wait: 1, say: 'Both double: twice as many cycles, and a peak of 31.4 volts, because the same flux now changes in half the time.', note: 'ω × 2 → ε₀ × 2 = 31.4 V and f × 2' },
      { say: 'That is the 50 hertz of the mains: a simple generator turning 50 times a second makes 50 cycles of alternating voltage every second.', note: '50 rev/s → 50 Hz a.c.' }
    ] }
];
