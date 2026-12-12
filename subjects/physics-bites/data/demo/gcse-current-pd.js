(window.PB_DEMO = window.PB_DEMO || {})['gcse-current-pd'] = [
  { after: 1, sim: 'circuit', title: 'Is current used up?', steps: [
    { do: [{ choose: 's' }, { set: { 'Battery': 6, 'R₁': 10, 'R₂': 20 } }], say: 'A 6 volt battery drives current round two resistors in series, 10 ohms and 20 ohms. The blue dots are the moving charge.', note: '6 V battery, 10 Ω and 20 Ω in series' },
    { say: 'The ammeter in the main line reads 0.2 amps. That means 0.2 coulombs of charge pass it every second.', note: 'Ammeter: 0.200 A = 0.2 C every second' },
    { say: 'Would an ammeter placed after the 20 ohm resistor read less, because the resistors used some current up? Predict before you watch the dots.', note: 'Predict: is the current smaller after the resistors?' },
    { wait: 2, say: 'Watch the dots: they move at the same speed all the way round, through both resistors and back into the battery. Charge is not used up, so the current is 0.2 amps everywhere in the loop.', note: 'Same current everywhere in a series loop' },
    { do: [{ set: { 'Battery': 12 } }], wait: 2, say: 'Double the battery to 12 volts. The dots speed up and the ammeter reads 0.4 amps: twice the push drives twice as much charge round each second.', note: '12 V → 0.400 A: twice the current' },
    { say: 'In 5 minutes, which is 300 seconds, a current of 0.4 amps carries 0.4 times 300, which is 120 coulombs, past every point in the circuit.', note: 'Q = It = 0.4 × 300 = 120 C' }
  ] },
  { after: 2, sim: 'plot', title: 'Direct and alternating current', spec: {
      x: [0, 60], y: [-3, 3], xl: 'time (ms)', yl: 'current (A)',
      params: [{ n: 'f', label: 'Frequency', min: 10, max: 100, step: 5, v: 50, unit: 'Hz' }],
      curves: [{ f: '1.5', c: 'orange', label: 'd.c. from a cell' }, { f: '2*sin(2*PI*f*x/1000)', c: 'blue', label: 'a.c.' }],
      ghost: true, read: [{ label: 'One cycle', f: '1000/f', unit: 'ms', d: 0 }, { label: 'Reverses', f: '2*f', unit: 'times a second', d: 0 }] },
    steps: [
      { say: 'Here are two currents drawn against time, over 60 thousandths of a second.', note: 'Current against time, over 60 ms' },
      { say: 'The orange line is direct current from a cell: flat at 1.5 amps and always above zero, so the charge always flows the same way round.', note: 'd.c.: one direction only' },
      { say: 'The blue wave is alternating current at 50 hertz, like the mains. Above the line the charge flows one way; below the line it flows back the other way.', note: 'a.c.: above zero one way, below zero the other way' },
      { say: 'Count the cycles: three in 60 milliseconds, so each takes 20 milliseconds, one fiftieth of a second. The current passes through zero twice in every cycle, so it reverses 100 times a second.', note: '50 Hz: one cycle = 20 ms · reverses 100 times a second' },
      { say: 'What will the wave look like at 25 hertz? Predict before I change it.', note: 'Predict: halve the frequency' },
      { do: [{ set: { 'Frequency': 25 } }], wait: 1, say: 'The cycles stretch out to 40 milliseconds each, so only one and a half fit on the graph. The direct current line does not change at all.', note: '25 Hz: one cycle = 40 ms' }
    ] },
  { after: 3, sim: 'circuit', title: 'Where the energy goes: p.d.s add up', steps: [
    { do: [{ choose: 's' }, { set: { 'Battery': 6, 'R₁': 10, 'R₂': 20 } }], say: 'Back to the series circuit: a 6 volt battery with resistors of 10 ohms and 20 ohms.', note: '6 V, 10 Ω and 20 Ω in series' },
    { say: 'The green numbers are the p.d.s: 2 volts across the 10 ohm resistor and 4 volts across the 20 ohm one. Each coulomb leaves the battery with 6 joules, hands 2 joules to the first resistor and 4 joules to the second.', note: '2.00 V + 4.00 V = 6 V: every joule given is handed over' },
    { say: 'If I make the two resistors equal, how will the 6 volts be shared? Predict.', note: 'Predict: R₂ = 10 Ω' },
    { do: [{ set: { 'R₂': 10 } }], wait: 1, say: 'Equally: 3 volts each. The bigger resistor always takes the bigger share, because the same current has to be pushed through more resistance.', note: 'Equal resistors: 3.00 V each' },
    { do: [{ choose: 'p' }], wait: 2, say: 'Now connect them in parallel. Each branch is joined straight across the battery, so each gets the full 6 volts. A coulomb goes through only one branch, so it hands all 6 joules to that one.', note: 'Parallel: each branch gets the full 6 V' }
  ] }
];
