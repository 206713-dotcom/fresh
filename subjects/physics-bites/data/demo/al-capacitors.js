(window.PB_DEMO = window.PB_DEMO || {})['al-capacitors'] = [
  { after: 1, sim: 'plot', title: 'Why the energy stored is ½QV', spec: {
      x: [0, 15], y: [0, 15], xl: 'charge stored Q (mC)', yl: 'voltage V (V)',
      params: [{ n: 'U', label: 'Charged to', min: 2, max: 12, step: 1, v: 6, unit: 'V' }],
      curves: [{ f: 'x', c: 'orange', dash: true, label: 'V = Q/C for 1000 μF' }, { f: '(x <= U) ? x : 0', c: 'blue', label: 'charging up to V' }],
      area: 1,
      read: [{ label: 'Charge Q', f: 'U', unit: 'mC', d: 0 }, { label: 'Energy stored ½QV', f: '0.5*U*U/1000', unit: 'J', d: 3 }, { label: 'Energy from the supply QV', f: 'U*U/1000', unit: 'J', d: 3 }] },
    steps: [
      { say: 'Charging a 1000 microfarad capacitor. Along the bottom is the charge stored, in millicoulombs; up the side, the voltage across it. It is a straight line, because Q equals C V.', note: 'C = 1000 μF: V = Q/C, a straight line' },
      { say: 'Here it is charged to 6 volts, holding 6 millicoulombs.', note: 'V = 6 V, Q = 6 mC' },
      { say: 'Each extra bit of charge has to be pushed on against the voltage already there, so the work for that bit is the voltage times the bit of charge: a thin strip under the line. Add up all the strips and the energy is the shaded triangle.', note: 'Each bit of charge: work = V × ΔQ. Total = the area' },
      { say: 'Half of 6 millicoulombs times 6 volts is 0.018 joules, as the readout says.', note: 'W = ½QV = ½ × 0.006 × 6 = 0.018 J' },
      { say: 'Predict: if I charge it to twice the voltage, how much more energy will it hold?', note: 'Predict: 12 V?' },
      { do: [{ set: { 'Charged to': 12 } }], wait: 1, say: 'Four times as much, 0.072 joules. Twice the charge is pushed on against twice the voltage, so the triangle doubles in both directions.', note: 'V × 2 → Q × 2 → W × 4 = 0.072 J' },
      { say: 'But the supply gave out Q times V, 0.144 joules. The other half was turned into heat in the wires while the capacitor was charging, whatever their resistance.', note: 'Supply gives QV = 0.144 J; half is lost as heat' }
    ] },
  { after: 2, sim: 'capacitor', title: 'Watch a capacitor discharge', steps: [
      { do: [{ set: { 'Resistance': 5, 'Capacitance': 470 } }], say: 'A 470 microfarad capacitor, charged to 6 volts, about to discharge through a 5 kilohm resistor.', note: 'C = 470 μF at 6 V, R = 5 kΩ' },
      { say: 'Predict: will the voltage fall at a steady rate?', note: 'Predict: a straight line down?' },
      { do: [{ press: 'Discharge' }], wait: 2, say: 'No. Watch the current arrow: it starts at 1.2 milliamps and shrinks as the voltage falls. The curve is steep at first, then flatter and flatter.', note: 'I starts at 6 V ÷ 5 kΩ = 1.2 mA; the curve flattens' },
      { say: 'The reason is the current. At the start the full 6 volts drives charge through the resistor quickly. As the charge drains away the voltage falls, so the current, which is the rate of losing charge, falls with it.', note: 'I = V/R: less charge → less V → slower loss' },
      { say: 'A rate of loss proportional to what is left gives an exponential. The green dashed line is one time constant, R times C: 5000 ohms times 470 microfarads is 2.35 seconds.', note: 'τ = RC = 5000 × 470 × 10⁻⁶ = 2.35 s' },
      { say: 'At that line the voltage has fallen to 37 percent of 6 volts, about 2.2 volts. In each further 2.35 seconds it falls to 37 percent of whatever is left.', note: 'After τ: V = 6 × e⁻¹ ≈ 2.2 V (37%)' },
      { do: [{ set: { 'Resistance': 10 } }], say: 'Double the resistance and the readout shows the time constant doubling, to 4.70 seconds: the current is half as big, so the charge takes twice as long to drain.', note: 'R × 2 → τ = 4.70 s' }
    ] },
  { after: 3, sim: 'capacitor', title: 'Charging: the voltage rises, the current falls', steps: [
      { do: [{ set: { 'Resistance': 1, 'Capacitance': 100 } }], say: 'This capacitor starts full, so first we empty it through a small resistor and capacitor, a time constant of only 0.1 seconds.', note: 'First empty it: R = 1 kΩ, C = 100 μF, τ = 0.1 s' },
      { do: [{ press: 'Discharge' }], wait: 4, say: 'Gone, slowed down ten times so you can see it.', note: 'Emptied' },
      { do: [{ set: { 'Resistance': 5, 'Capacitance': 470 } }], say: 'Now back to 5 kilohms and 470 microfarads, and this time the switch connects the 6 volt cell.', note: 'R = 5 kΩ, C = 470 μF, cell 6 V' },
      { do: [{ press: 'Charge' }], wait: 3, say: 'The voltage rises fast at first, then more and more slowly, levelling off at 6 volts. Watch the current on the arrow at the same time: it is falling.', note: 'V<sub>C</sub> rises and levels off at 6 V; I falls' },
      { say: 'The current is the cell’s 6 volts minus the capacitor’s voltage, divided by R. The fuller the capacitor, the less voltage is left to push charge through the resistor, so the charging slows down.', note: 'I = (6 − V<sub>C</sub>)/R: the gap shrinks, so I shrinks' },
      { say: 'At one time constant, the green line, it has reached 63 percent of 6 volts, about 3.8 volts. The gap still to fill has fallen to 37 percent: the same exponential, upside down.', note: 'After τ: V<sub>C</sub> = 6(1 − e⁻¹) ≈ 3.8 V (63%)' },
      { say: 'So while the capacitor charges, the current decays exponentially, from 1.2 milliamps towards zero, even as the charge grows. Charging ends not because the cell gives up, but because the capacitor’s voltage cancels it.', note: 'I = I₀e<sup>−t/RC</sup> falls while Q rises; it stops when V<sub>C</sub> = 6 V' }
    ] }
];
