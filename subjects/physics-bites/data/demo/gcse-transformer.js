(window.PB_DEMO = window.PB_DEMO || {})['gcse-transformer'] = [
  { after: 0, sim: 'plot', title: 'Why a transformer needs a.c.', spec: {
      x: [0, 0.1], y: [-2, 2], xl: 'time (s)', yl: 'primary current (A) · secondary e.m.f. (V)',
      params: [{ n: 'f', label: 'Supply frequency', min: 0, max: 50, step: 5, v: 50, unit: 'Hz' }],
      curves: [{ f: 'cos(2*PI*f*x)', c: 'blue', label: 'current in the primary' }, { f: '0.03*f*sin(2*PI*f*x)', c: 'orange', label: 'e.m.f. in the secondary' }],
      read: [{ label: 'Peak secondary e.m.f.', f: '0.03*f', unit: 'V', d: 2 }] },
    steps: [
      { say: 'The blue wave is the alternating current in the primary coil, at 50 hertz. The orange wave is the e.m.f. it induces in the secondary coil.', note: 'Blue: primary current at 50 Hz · orange: secondary e.m.f.' },
      { say: 'Look where the orange wave peaks: exactly where the blue current crosses zero. That is where the current, and so the magnetic field in the iron core, is changing fastest.', note: 'The e.m.f. peaks where the current changes fastest' },
      { say: 'Where the blue current is at a peak, for an instant it is not changing at all, so the orange e.m.f. is zero there.', note: 'At a current peak nothing is changing → e.m.f. = 0' },
      { say: 'Keeping the same size of current, I will slow the supply right down to a steady direct current. Predict what happens to the secondary.', note: 'Predict: slow the supply down to d.c.' },
      { do: [{ set: { 'Supply frequency': 0 }, secs: 3 }], wait: 2, say: 'As the changes get slower the orange wave shrinks, and at zero hertz the current is steady. The field in the iron stops changing, and the secondary e.m.f. is a flat zero.', note: 'd.c.: a steady field → no e.m.f. in the secondary' },
      { say: 'So a transformer on a battery gives nothing, apart from a brief flick at the moment you connect or disconnect it, when the current does change.', note: 'Only a flick when d.c. is switched on or off' }
    ] },
  { after: 1, sim: 'plot', title: 'The turns ratio', spec: {
      x: [0, 4000], y: [0, 500], xl: 'turns on the secondary coil', yl: 'secondary voltage (V)',
      params: [{ n: 'Np', label: 'Primary turns', min: 500, max: 4000, step: 100, v: 2000, unit: 'turns' }],
      curves: [{ f: '230*x/Np', c: 'blue', label: 'Vs = 230 V × Ns ÷ Np' }],
      marks: [{ y: '230', label: '230 V in', c: 'green' }, { x: 'Np', label: 'Ns = Np', c: 'yellow' }],
      dots: [{ x: '100', y: '230*100/Np', label: '100 turns' }],
      trace: 0, ghost: true, xn: 'Ns', xu: 'turns', yn: 'Vs', yu: 'V' },
    steps: [
      { say: 'The primary coil has 2000 turns, on 230 volt mains. The graph shows the secondary voltage for any number of secondary turns.', note: 'Primary: 2000 turns on 230 V' },
      { say: 'Where the secondary also has 2000 turns, the yellow line, it gives the same 230 volts. Every turn of either coil has the same changing field through it, so every turn gets the same e.m.f.', note: 'Ns = Np → Vs = Vp: the same e.m.f. in every turn' },
      { say: 'With only 100 turns, twenty times fewer, the voltage is twenty times smaller: 11.5 volts. That is a step-down transformer.', note: '100 turns: 230 × 100 ÷ 2000 = 11.5 V (step-down)' },
      { say: 'Beyond 2000 turns the line climbs above 230 volts: a step-up transformer. 4000 turns gives 460 volts.', note: '4000 turns → 460 V (step-up)' },
      { say: 'If I halve the primary to 1000 turns, what happens to the 100 turn secondary? Predict.', note: 'Predict: Np = 1000' },
      { do: [{ set: { 'Primary turns': 1000 } }], wait: 1, say: 'The line is twice as steep, and 100 turns now give 23 volts. It is the ratio of the turns that matters, not the numbers on their own.', note: 'Np = 1000: 100 turns → 23 V. The ratio is what counts' }
    ] },
  { after: 3, sim: 'plot', title: 'Why the grid uses high voltage', spec: {
      x: [0, 440], y: [0, 10], xl: 'voltage the power is sent at (kV)', yl: 'power wasted heating the cables (MW)',
      curves: [{ f: '2*pow(50000/x,2)/1e6', c: 'red', label: '50 MW sent through 2 Ω of cable' }],
      dots: [{ x: '25', y: '8', label: '25 kV: 2000 A' }, { x: '400', y: '2*pow(125,2)/1e6', label: '400 kV: 125 A' }],
      trace: 0, xn: 'V', xu: 'kV', yn: 'loss', yu: 'MW' },
    steps: [
      { say: 'A power station sends 50 megawatts through cables with a total resistance of 2 ohms. The graph shows how much is lost heating the cables, for each voltage it could be sent at.', note: '50 MW through 2 Ω of cable' },
      { say: 'At 25 kilovolts the current must be 50 megawatts divided by 25 kilovolts: 2000 amps. The cables waste 8 megawatts, about a sixth of everything sent.', note: '25 kV: I = 2000 A → I²R = 8 MW lost' },
      { say: 'Step the voltage up 16 times, to 400 kilovolts. How much less heat do you expect? Predict.', note: 'Predict: 400 kV, 16 times the voltage' },
      { say: 'The current falls 16 times, to 125 amps. The heat depends on the current squared, so it falls 16 times 16, which is 256 times, to just 31 kilowatts. Watch the yellow dot slide down the curve.', note: '400 kV: 125 A → about 31 kW, 256 times less' },
      { say: 'The curve drops steeply at first and then flattens, so stepping up to hundreds of kilovolts saves almost all the waste. Near homes it is stepped back down to 230 volts, which is far safer.', note: 'Step up to send, step down to use' }
    ] }
];
