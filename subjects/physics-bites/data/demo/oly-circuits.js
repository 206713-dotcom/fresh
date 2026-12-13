(function () {
  // the voltage passed on by each section of an endless ladder: q = 1 − a/R∞, with R∞ = a/2 + √(a²/4 + ab)
  const Q = '(1 - a/(a/2 + sqrt(a*a/4 + a*b)))';
  const dots = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ x: String(n), y: `10*pow(${Q},${n})`, c: 'yellow' }));
  (window.PB_DEMO = window.PB_DEMO || {})['oly-circuits'] = [
    { after: 2, sim: 'plot', title: 'How the voltage dies away along an endless ladder', spec: {
        x: [0, 10], y: [0, 10.5], xl: 'section number n', yl: 'voltage at the junction (V)',
        params: [{ n: 'a', label: 'Side resistance a', min: 1, max: 10, step: 1, v: 1, unit: 'Ω' },
                 { n: 'b', label: 'Rung resistance b', min: 1, max: 100, step: 1, v: 1, unit: 'Ω' }],
        curves: [{ f: `10*pow(${Q}, x)`, c: 'blue', dash: true, label: 'V = 10 qⁿ' }],
        dots,
        read: [{ label: 'R∞', f: 'a/2 + sqrt(a*a/4 + a*b)', unit: 'Ω', d: 3 }, { label: 'Kept per section q', f: Q, d: 3 }],
        ghost: true },
      steps: [
        { say: 'An endless ladder: 1 ohm along the side of each section and 1 ohm in each rung down to the return wire, fed with 10 volts. The dots are the voltages at the junctions, one per section.', note: 'a = 1 Ω along, b = 1 Ω down, 10 V in' },
        { say: 'Its resistance cannot change if one more section is added at the front, so R infinity equals 1 ohm plus 1 ohm in parallel with R infinity. Solve it and you get the golden ratio, 1.618 ohms.', note: 'R∞ = a + (b ∥ R∞) → R∞ = 1.618 Ω, the golden ratio' },
        { say: 'The same self-similarity means every section passes on the same fraction of its voltage, 0.382, so the dots fall geometrically: 10, then 3.8, then 1.5, and so on.', note: 'Each section keeps q = 0.382: 10, 3.8, 1.5 V…' },
        { say: 'Now I will make each rung, the leak to the return wire, 100 ohms instead of 1. Predict: will the voltage reach further down the ladder, or not as far?', note: 'Predict: b = 100 Ω. Further or shorter?' },
        { do: [{ set: { 'Rung resistance': 100 }, secs: 2 }], wait: 1, say: 'Much further. Little current now leaks down each rung, so each section keeps 0.905 of its voltage, and the signal fades over about 10 sections.', note: 'q = 0.905: fades by e every ≈ 10 sections' },
        { say: 'That distance is the square root of the rung resistance over the side resistance, the square root of 100. A long cable, or a nerve fibre, is exactly this ladder, and its leak and its series resistance set how far a signal gets.', note: 'Decay length ≈ √(b/a) = 10 sections: cables, nerves' },
        { say: 'The input resistance is now 10.51 ohms, close to the square root of 1 times 100. For a very leaky or very long line it tends to the geometric mean of the two resistances.', note: 'R∞ = 10.51 Ω ≈ √(ab) when b ≫ a' }
      ] },
    { after: 3, sim: 'plot', title: 'Maximum power when the load matches the source', spec: {
        x: [0, 40], y: [0, 20], xl: 'load resistance R (Ω)', yl: 'power (W)',
        params: [{ n: 'r', label: 'Internal resistance r', min: 2, max: 10, step: 0.5, v: 4, unit: 'Ω' }],
        curves: [{ f: '144*x/((x + r)*(x + r))', c: 'blue', label: 'power to the load' },
                 { f: '144*r/((x + r)*(x + r))', c: 'orange', dash: true, label: 'power wasted inside the battery' }],
        marks: [{ x: 'r', c: 'yellow' }],
        read: [{ label: 'Largest load power E²/4r', f: '144/(4*r)', unit: 'W', d: 2 }],
        trace: 0, xn: 'R', xu: 'Ω', yn: 'P', yu: 'W', ghost: true },
      steps: [
        { say: 'A 12 volt battery with 4 ohms inside it drives a load R. The blue line is the power the load receives, the orange line the power wasted inside the battery.', note: 'E = 12 V, r = 4 Ω: power into the load against R' },
        { say: 'At R close to zero the current is largest, but there is almost no voltage across the load, so it gets almost nothing and the battery heats itself.', note: 'R → 0: big current, no p.d. across the load' },
        { say: 'At very large R the voltage across the load is almost the full 12 volts, but hardly any current flows, so again it gets almost nothing. There must be a peak in between.', note: 'R → ∞: full p.d., no current' },
        { say: 'The peak is at R equal to r, 4 ohms, where the load gets 9 watts. The power is current squared times R. Raising R raises the R but lowers the current squared, and the two effects balance exactly when the load matches the source.', note: 'Peak at R = r = 4 Ω: P = E²/4r = 9 W' },
        { say: 'Notice that the orange line crosses the blue one right at the peak. The battery wastes exactly as much as it delivers, so maximum power comes with only 50 percent efficiency.', note: 'At R = r: wasted = delivered, efficiency 50 %' },
        { say: 'Predict: if the internal resistance doubles to 8 ohms, where is the new peak, and how high?', note: 'Predict: r = 8 Ω' },
        { do: [{ set: { 'Internal resistance': 8 }, secs: 2 }], say: 'The peak moves to 8 ohms and halves, to 4.5 watts: E squared over 4 r. An amplifier is matched to its loudspeaker to get this peak, while the grid uses loads far larger than its source resistance, because it cares about efficiency.', note: 'Peak at 8 Ω, 4.5 W. Matching for power, R ≫ r for efficiency' }
      ] },
    { after: 5, sim: 'capacitor', title: 'Why charging and discharging are exponential', steps: [
      { do: [{ set: { 'Resistance R': 5, 'Capacitance C': 200 } }], say: 'A 200 microfarad capacitor and a 5 kilohm resistor: the time constant R C is exactly 1 second. The capacitor starts charged to 6 volts.', note: 'RC = 5 kΩ × 200 μF = 1.00 s, starting at 6 V' },
      { do: [{ press: 'Discharge' }], wait: 2, say: 'Let it discharge. The voltage falls fastest at the start, when the current, V over R, is largest.', note: 'Fastest at the start: I = V/R is largest' },
      { say: 'As the charge drains, the voltage falls, so the current falls, so the draining slows. A rate of loss proportional to what is left is exactly what makes an exponential. After 1 second, at the green line, 37 percent remains.', note: 'dQ/dt ∝ Q → exponential; 37 % left after RC' },
      { do: [{ press: 'Charge' }], wait: 3, say: 'Now charge it from the 6 volt cell. The current is the gap between the cell and the capacitor, divided by R, so this time it is the gap that shrinks exponentially.', note: 'Charging: I = (E − V)/R, the gap decays' },
      { say: 'After 1 second it has closed 63 percent of the gap, to about 3.8 volts. Each further second closes 63 percent of whatever gap remains, so after 5 seconds it is within 1 percent of 6 volts.', note: '63 % after RC (≈ 3.8 V); within 1 % after 5RC' },
      { do: [{ set: { 'Resistance R': 10 } }], say: 'I have doubled the resistance. Predict: the starting current halves, so how long will the discharge take now?', note: 'Predict: R = 10 kΩ' },
      { do: [{ press: 'Discharge' }], wait: 6, say: 'The curve has exactly the same shape, stretched to twice the time: the time constant is now 2 seconds. Half the current needs twice as long to move the same charge.', note: 'τ = RC = 2.00 s: same shape, twice as slow' }
    ] }
  ];
})();
