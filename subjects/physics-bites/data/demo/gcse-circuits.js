(window.PB_DEMO = window.PB_DEMO || {})['gcse-circuits'] = [
  { after: 0, sim: 'plot', title: 'A resistor and a lamp: current against voltage', spec: {
      x: [0, 12], y: [0, 1.2], xl: 'voltage V (V)', yl: 'current I (A)',
      params: [{ n: 'R', label: 'Resistance', min: 5, max: 30, step: 5, v: 10, unit: 'Ω' }],
      curves: [{ f: 'x/R', c: 'blue', label: 'resistor' }, { f: '0.155*pow(x,0.369)', c: 'orange', label: 'filament lamp' }],
      trace: 0, ghost: true, xn: 'V', xu: 'V', yn: 'I', yu: 'A',
      dots: [{ x: '2', y: '0.155*pow(2,0.369)', label: '2 V, 0.2 A', c: 'orange' }, { x: '6', y: '0.155*pow(6,0.369)', label: '6 V, 0.3 A', c: 'orange' }] },
    steps: [
      { say: 'This graph shows current against voltage for a 10 ohm resistor, in blue, and a filament lamp, in orange.', note: 'Current against voltage: a 10 Ω resistor and a lamp' },
      { say: 'The resistor gives a straight line through zero. Watch the yellow dot: at 6 volts it carries 0.6 amps, at 12 volts 1.2 amps. Double the voltage, double the current, so voltage divided by current is always 10 ohms.', note: 'Straight line through 0: V ÷ I = 10 Ω everywhere' },
      { say: 'If I swap in a 20 ohm resistor, will the line get steeper or flatter? Predict.', note: 'Predict: R = 20 Ω' },
      { do: [{ set: { 'Resistance': 20 } }], wait: 1, say: 'Flatter. Each volt now pushes only half as much current through, so at 12 volts it carries just 0.6 amps. On this graph, a flatter line means a bigger resistance.', note: 'R = 20 Ω: half the current at every voltage' },
      { say: 'The lamp is different: its curve bends over. At 2 volts it carries 0.2 amps, which is 10 ohms. At 6 volts it carries only 0.3 amps, which is 20 ohms.', note: 'Lamp: 2 V ÷ 0.2 A = 10 Ω · 6 V ÷ 0.3 A = 20 Ω' },
      { say: 'Why? A bigger current makes the filament hotter. Its metal ions vibrate harder and get in the way of the electrons more, so its resistance rises and the curve keeps flattening.', note: 'Hotter filament → more resistance → the curve flattens' }
    ] },
  { after: 1, sim: 'circuit', title: 'Series: one path, shared voltage', steps: [
    { do: [{ choose: 's' }, { set: { 'Battery': 12, 'R₁': 10, 'R₂': 20 } }], say: 'Two resistors in series on a 12 volt battery: 10 ohms and 20 ohms.', note: '12 V, 10 Ω and 20 Ω in series' },
    { say: 'There is only one path, so the same 0.4 amps flows through both. The total resistance is 30 ohms, simply 10 plus 20, because the charge has to get through one and then the other.', note: 'R = 10 + 20 = 30 Ω · I = 12 ÷ 30 = 0.400 A' },
    { say: 'The p.d.s are 4 volts and 8 volts. Twice the resistance takes twice the share of the voltage, and together they add back up to 12.', note: '4.00 V + 8.00 V = 12 V' },
    { say: 'What will happen to the current through the 10 ohm resistor if I make the other one smaller? Predict.', note: 'Predict: R₂ falls to 5 Ω' },
    { do: [{ set: { 'R₂': 5 } }], wait: 1, say: 'The current rises to 0.8 amps, through both, because the total is now only 15 ohms. And the 10 ohm resistor now has the bigger share: 8 volts, against 4 volts for the 5 ohm one.', note: 'R = 15 Ω → 0.800 A · now 8.00 V and 4.00 V' },
    { say: 'Change any one resistor in series and the current through all of them changes, because they share a single path.', note: 'One path: change one resistor, change the current everywhere' }
  ] },
  { after: 2, sim: 'circuit', title: 'Parallel: why the total gets smaller', steps: [
    { do: [{ choose: 'p' }, { set: { 'Battery': 6, 'R₁': 6, 'R₂': 3 } }], say: 'A 6 ohm and a 3 ohm resistor in parallel on a 6 volt battery.', note: '6 V across 6 Ω and 3 Ω in parallel' },
    { say: 'Each branch is joined across the battery, so each gets the full 6 volts. The 6 ohm branch carries 1 amp and the 3 ohm branch 2 amps: more current takes the easier path.', note: '6.00 V each · 1.00 A and 2.00 A' },
    { say: 'The ammeter in the main line reads 3 amps, the two branch currents added together. So the pair acts like 6 volts divided by 3 amps: 2 ohms, less than either resistor on its own.', note: 'I = 1 + 2 = 3.00 A → R = 6 ÷ 3 = 2.00 Ω' },
    { say: 'If I raise the 3 ohm resistor to 20 ohms, can the total become bigger than 6 ohms? Predict.', note: 'Predict: R₂ = 20 Ω. Can the total pass 6 Ω?' },
    { do: [{ set: { 'R₂': 20 } }], wait: 1, say: 'No. The total rises to 4.62 ohms but stays below 6, because the 6 ohm branch still carries its 1 amp, and the second branch can only add a little more.', note: 'Total 4.62 Ω: still less than the smallest branch' },
    { say: 'Every extra branch is another route for the charge, so it can only add current, never take any away. That is why the total resistance of a parallel group is always the smallest.', note: 'More routes → more current → less total resistance' }
  ] }
];
