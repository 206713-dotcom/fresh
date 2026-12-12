(window.PB_DEMO = window.PB_DEMO || {})['al-ac'] = [
  { after: 1, sim: 'plot', title: 'Where root-mean-square comes from', spec: {
      x: [0, 40], y: [-2.5, 4.5], xl: 'time t (ms)', yl: 'current (A) and current squared (A²)',
      params: [{ n: 'I0', label: 'Peak current I₀', min: 0.5, max: 2, step: 0.1, v: 2, unit: 'A' }],
      curves: [{ f: 'I0*sin(2*PI*x/20)', c: 'blue', label: 'current I' }, { f: 'pow(I0*sin(2*PI*x/20), 2)', c: 'orange', label: 'I²' }, { f: 'I0*I0/2', c: 'green', dash: true, label: 'mean of I²' }, { f: 'I0/sqrt(2)', c: 'red', dash: true, label: 'r.m.s. current' }],
      area: 1,
      read: [{ label: 'Mean of I²', f: 'I0*I0/2', unit: 'A²', d: 2 }, { label: 'I<sub>rms</sub> = I₀/√2', f: 'I0/sqrt(2)', unit: 'A', d: 2 }] },
    steps: [
      { say: 'Blue is an alternating current with a peak of 2 amps, at 50 hertz: one full cycle every 20 milliseconds.', note: 'I = I₀ sin ωt, I₀ = 2 A, T = 20 ms' },
      { say: 'Its average over a cycle is zero: the positive half cancels the negative half. Yet a heater on this current certainly gets hot, because the heating depends on current squared.', note: 'Mean of I = 0, but P = I²R' },
      { say: 'Orange is the current squared. Squaring makes every part positive, and it swings between 0 and 4 twice in each cycle of the current.', note: 'I² is never negative; it peaks at I₀² = 4' },
      { say: 'Its mean is the green line, 2 amps squared: exactly half the peak. The humps above the green line would exactly fill the dips below it.', note: 'Mean of I² = ½I₀² = 2 A²' },
      { say: 'The steady current that heats the same resistor at the same rate must have a square of 2, so it is the square root of 2, 1.41 amps: the red line. That is the r.m.s. current, the peak divided by root 2.', note: 'I<sub>rms</sub> = √(mean of I²) = I₀/√2 = 1.41 A' },
      { say: 'Before I halve the peak to 1 amp, predict what happens to the r.m.s. current, and to the heating.', note: 'Predict: I₀ = 1 A?' },
      { do: [{ set: { 'Peak current': 1 } }], wait: 1, say: 'The r.m.s. current halves, to 0.71 amps, but the mean of I squared, and so the heating, falls to a quarter: 0.50.', note: 'I<sub>rms</sub> = 0.71 A; mean of I² = 0.50 A²: power ÷ 4' },
      { say: 'Mains voltage is quoted the same way. 230 volts is the r.m.s. value; the voltage really peaks at about 325 volts, first one way, then the other.', note: '230 V r.m.s. → peak 230 × √2 ≈ 325 V' }
    ] },
  { after: 4, sim: 'plot', title: 'Smoothing with a capacitor', spec: {
      x: [0, 40], y: [0, 20], xl: 'time t (ms)', yl: 'voltage across the load (V)',
      params: [{ n: 'n', label: 'Pulses per cycle (1 half-wave, 2 full-wave)', min: 1, max: 2, step: 1, v: 2 }, { n: 'C', label: 'Capacitance C, with R = 1 kΩ', min: 10, max: 200, step: 10, v: 10, unit: 'μF' }],
      curves: [{ f: 'n == 2 ? 15.6*abs(sin(PI*x/10)) : 15.6*max(0, sin(PI*x/10))', c: 'orange', dash: true, label: 'rectified, no capacitor' }, { f: 'max(n == 2 ? 15.6*abs(sin(PI*x/10)) : 15.6*max(0, sin(PI*x/10)), 15.6*exp(-((x - 5) - (20/n)*floor((x - 5)/(20/n)))/C))', c: 'blue', label: 'with the capacitor' }],
      ghost: true,
      read: [{ label: 'Time constant RC', f: 'C', unit: 'ms', d: 0 }, { label: 'Gap between pulses', f: '20/n', unit: 'ms', d: 0 }] },
    steps: [
      { say: 'The dashed line is the output of a bridge rectifier: both halves of each cycle turned the same way, 100 pulses a second, peaking at 15.6 volts. The load is 1 kilohm.', note: 'Full-wave: 100 pulses per second, peak 15.6 V, R = 1 kΩ' },
      { say: 'Blue is the voltage with a 10 microfarad capacitor across the load. On each pulse the capacitor charges to the peak. As the pulse falls away, the diodes switch off and the capacitor alone keeps the current flowing.', note: 'Capacitor charges at each peak, then feeds the load' },
      { say: 'It sags a long way between pulses, because R C is only 10 milliseconds, the same as the gap between pulses.', note: 'RC = 10 ms = the gap: a big ripple' },
      { say: 'Predict: what will a capacitor 10 times bigger do?', note: 'Predict: C = 100 μF?' },
      { do: [{ set: { 'Capacitance': 100 } }], wait: 1, say: 'The sag shrinks to a small ripple. R C is now 100 milliseconds, ten times the gap, so the capacitor loses less than a tenth of its voltage before the next pulse tops it up.', note: 'RC = 100 ms ≫ 10 ms gap: small ripple' },
      { do: [{ set: { 'Pulses per cycle': 1 } }], wait: 1, say: 'Switch to a single diode, half-wave. Now the gap between pulses is 20 milliseconds, so the capacitor drains for twice as long and the ripple roughly doubles.', note: 'Half-wave: 20 ms gaps → about twice the ripple' },
      { say: 'So a smooth supply needs R C much longer than the gap between pulses: a bigger capacitor, a bigger load resistance, or a full-wave rectifier.', note: 'Smooth output: RC ≫ time between pulses' }
    ] }
];
