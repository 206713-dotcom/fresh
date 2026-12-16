(window.PB_DEMO = window.PB_DEMO || {})['al-damping'] = [
  { after: 0, sim: 'plot', title: 'Light, critical and heavy damping', spec: {
      x: [0, 4], y: [-1, 1], xl: 'time t (s)', yl: 'displacement ÷ starting pull',
      params: [{ n: 'z', label: 'Damping (1 = critical)', min: 0.05, max: 3, step: 0.05, v: 0.1 }],
      curves: [
        { f: 'exp(-2*PI*x)*(1 + 2*PI*x)', c: 'green', dash: true, label: 'critical damping' },
        { f: 'z < 1 ? exp(-z*2*PI*x)*(cos(2*PI*sqrt(1 - z*z)*x) + z/sqrt(1 - z*z)*sin(2*PI*sqrt(1 - z*z)*x)) : (z == 1 ? exp(-2*PI*x)*(1 + 2*PI*x) : exp(-z*2*PI*x)*(cosh(2*PI*sqrt(z*z - 1)*x) + z/sqrt(z*z - 1)*sinh(2*PI*sqrt(z*z - 1)*x)))', c: 'blue', label: 'this oscillator' }],
      trace: 1, xn: 't', xu: 's', yn: 'x', read: [{ label: 'Undamped period', f: '1', unit: 's', d: 2 }] },
    steps: [
      { say: 'A mass is pulled aside and let go at time zero. Its natural period is 1 second. The blue curve is its motion with light damping.', note: 'Natural period 1 s, light damping' },
      { say: 'It still swings about once a second, but every swing is smaller than the one before: the resistive force takes a share of the energy each cycle and turns it into heat.', note: 'Light: same rhythm, shrinking amplitude' },
      { say: 'The dashed green curve is critical damping: back to the middle in the shortest possible time, without ever crossing it.', note: 'Critical: fastest return with no overshoot' },
      { say: 'Before I turn the damping up far past critical, predict: will the mass get back to the middle sooner, or later?', note: 'Predict: heavy damping, sooner or later?' },
      { do: [{ set: { 'Damping': 3 } }], wait: 1, say: 'Later. Heavy damping stops the overshoot, but now the mass creeps back, like a door closer full of thick oil.', note: 'Heavy: no overshoot, but a slow creep back' },
      { say: 'Why slower? The damping force grows with speed, so it never lets the mass build up much speed on the way back: as soon as the spring starts to move it, the drag grows and holds it back.', note: 'Drag ∝ speed holds the mass back' },
      { do: [{ set: { 'Damping': 1 } }], wait: 1, say: 'At exactly critical damping the blue curve lies on the green one. This is what car suspension aims for: one smooth return after a bump, with no bouncing and no slow sag.', note: 'Critical: car suspension, meter needles, door closers' }
    ] },
  { after: 2, sim: 'plot', title: 'Resonance, and what damping does to it', spec: {
      x: [0, 4], y: [0, 11], xl: 'driving frequency f (Hz)', yl: 'amplitude ÷ amplitude at very low f',
      params: [{ n: 'z', label: 'Damping (1 = critical)', min: 0.05, max: 0.5, step: 0.05, v: 0.1 }],
      curves: [{ f: '1/sqrt(pow(1 - pow(x/1.59, 2), 2) + pow(2*z*x/1.59, 2))', c: 'blue', label: 'amplitude of the mass' }],
      ghost: true, marks: [{ x: '1.59', label: 'natural frequency 1.59 Hz' }],
      read: [{ label: 'Peak height', f: '1/(2*z*sqrt(1 - z*z))', d: 1 }, { label: 'at', f: '1.59*sqrt(1 - 2*z*z)', unit: 'Hz', d: 2 }] },
    steps: [
      { say: 'A 0.4 kilogram mass on a 40 newton per metre spring is shaken at the frequency along the bottom. Up the side is how far it swings. Its natural frequency, the dashed line, is 1.59 hertz.', note: 'm = 0.4 kg, k = 40 N/m: f₀ = 1.59 Hz' },
      { say: 'Driven very slowly, at the left, the mass just follows the driving force, with an amplitude of 1 on this scale: what a steady push of the same size would give.', note: 'Low f: it simply follows the driver' },
      { say: 'Near 1.59 hertz it towers to 5 times that. Each push arrives just as the mass starts moving the same way, so every push feeds in energy, until the losses each cycle match what goes in.', note: 'f = f₀: pushes in step with the velocity, amplitude ≈ 5' },
      { say: 'Far above, at the right, the mass cannot keep up. It barely moves, and swings the opposite way to the driver.', note: 'High f: the mass hardly moves' },
      { say: 'Predict: if I halve the damping, what happens to the peak?', note: 'Predict: half the damping?' },
      { do: [{ set: { 'Damping': 0.05 } }], wait: 1, say: 'It doubles in height, to 10, and becomes narrower. With less friction, energy keeps building up for longer before the losses catch up with what the driver feeds in.', note: 'Less damping: taller, sharper peak (10.0)' },
      { do: [{ set: { 'Damping': 0.3 } }], wait: 1, say: 'Triple the original damping instead, and the peak sinks to 1.7, spreads out, and slides down to 1.44 hertz. That is how dampers tame a swaying bridge or a shaking building.', note: 'More damping: lower, broader peak, at a lower f (1.44 Hz)' }
    ] },
  { after: 4, sim: 'plot', title: 'The amplitude falls by the same fraction each cycle', spec: {
      x: [0, 10], y: [-1, 1], xl: 'time t (s)', yl: 'displacement ÷ starting amplitude',
      params: [{ n: 'tau', label: 'Time constant τ', min: 1, max: 8, step: 0.5, v: 4, unit: 's' }],
      curves: [{ f: 'exp(-x/tau)*cos(2*PI*x)', c: 'blue', label: 'displacement' }, { f: 'exp(-x/tau)', c: 'orange', dash: true, label: 'envelope A₀e^(−t/τ)' }, { f: '-exp(-x/tau)', c: 'orange', dash: true }, { f: 'exp(-2*x/tau)', c: 'purple', label: 'energy ÷ starting energy' }],
      dots: [{ x: 'tau', y: 'exp(-1)', label: '37%' }],
      read: [{ label: 'Each peak ÷ the one before', f: 'exp(-1/tau)', d: 2 }, { label: 'Energy left after τ', f: '100*exp(-2)', unit: '%', d: 1 }] },
    steps: [
      { say: 'A lightly damped oscillation with a period of 1 second. The dashed orange lines trace the tops and bottoms of the swings: the envelope.', note: 'T = 1 s; dashed: the envelope' },
      { say: 'Each peak is the same fraction of the one before, here 0.78 of it, cycle after cycle. Falling by equal fractions in equal times is exactly what exponential decay means.', note: 'Each peak = 0.78 × the last: a constant ratio' },
      { say: 'After one time constant, 4 seconds, the envelope is down to 37 percent of where it started: the yellow dot.', note: 'After τ = 4 s: A = A₀/e ≈ 37%' },
      { say: 'The purple curve is the energy. It falls twice as fast, because energy goes as amplitude squared: after 4 seconds only 13.5 percent is left.', note: 'E ∝ A²: after τ only 13.5% of the energy' },
      { say: 'Predict: what happens if the damping force is twice as strong?', note: 'Predict: twice the damping?' },
      { do: [{ set: { 'Time constant': 2 } }], wait: 1, say: 'The time constant halves to 2 seconds, and each peak is now only 0.61 of the one before. But the swings still come once a second: light damping barely changes the period.', note: 'τ = 2 s: ratio 0.61 per cycle, period still 1 s' }
    ] }
];
