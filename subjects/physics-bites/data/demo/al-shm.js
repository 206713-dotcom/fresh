(window.PB_DEMO = window.PB_DEMO || {})['al-shm'] = [
  { after: 1, sim: 'plot', title: 'Displacement, velocity and acceleration in step', spec: {
      x: [0, 4], y: [-1.3, 1.3], xl: 'time t (s)', yl: 'each as a fraction of its own peak',
      params: [{ n: 'T', label: 'Period T', min: 1, max: 4, step: 0.5, v: 2, unit: 's' }],
      curves: [{ f: 'cos(2*PI*x/T)', c: 'blue', label: 'displacement x ÷ A' }, { f: '-sin(2*PI*x/T)', c: 'orange', label: 'velocity v ÷ Aω' }, { f: '-cos(2*PI*x/T)', c: 'green', label: 'acceleration a ÷ Aω²' }],
      trace: 0, xn: 't', xu: 's', yn: 'x/A',
      read: [{ label: 'ω = 2π/T', f: '2*PI/T', unit: 'rad/s', d: 2 }] },
    steps: [
      { say: 'Three graphs against time for a mass released from the edge of its swing at time zero, with a period of 2 seconds. Each is drawn as a fraction of its own peak, so they fit on one set of axes.', note: 'Released from x = A at t = 0, T = 2 s' },
      { say: 'Blue is the displacement. It starts at the top, A, and follows a cosine: the shadow of a point going steadily round a circle.', note: 'x = A cos ωt' },
      { say: 'Orange is the velocity. At release it is zero, and it reaches its largest size a quarter of a period later, at 0.5 seconds, negative because the mass is rushing back through the middle. The velocity curve runs a quarter of a cycle ahead of the displacement.', note: 'v is zero at the edges, greatest at the centre: ¼ cycle ahead' },
      { say: 'Green is the acceleration: the blue curve turned upside down. Wherever the displacement is positive the acceleration is negative, pulling back towards the middle. That is a equals minus omega squared x, drawn.', note: 'a = −ω²x: always opposite to x' },
      { say: 'Look at 1 second, the far edge. The speed is zero, but the acceleration is at its peak, because the displacement, and so the restoring force, is greatest. At 0.5 seconds it is the other way round.', note: 'Edges: v = 0, |a| greatest. Centre: v greatest, a = 0' },
      { say: 'Before I halve the period to 1 second, predict what happens to the peak acceleration of the real mass, for the same amplitude.', note: 'Predict: T halved → peak a?' },
      { do: [{ set: { 'Period': 1 } }], wait: 1, say: 'Twice as many cycles fit in, and omega doubles to 6.28 radians per second. The peak speed, A omega, doubles too, but the peak acceleration, A omega squared, goes up four times.', note: 'ω = 6.28 rad/s: v<sub>max</sub> = Aω × 2, a<sub>max</sub> = Aω² × 4' }
    ] },
  { after: 2, sim: 'spring', title: 'What sets the period of a mass on a spring', steps: [
      { do: [{ set: { 'Damping': 0, 'Mass': 0.5, 'Spring constant': 20 } }], say: 'A half kilogram mass on a spring of stiffness 20 newtons per metre, with no damping.', note: 'm = 0.5 kg, k = 20 N/m, no damping' },
      { do: [{ press: 'Pull' }], wait: 3, say: 'Pull it down and let go. The green bar on the graph is one period, 0.99 seconds, and the trace repeats exactly that often.', note: 'T = 2π√(0.5/20) = 0.99 s' },
      { say: 'Before I make the mass 4 times bigger, predict the new period.', note: 'Predict: 4 × the mass?' },
      { do: [{ set: { 'Mass': 2 } }, { press: 'Pull' }], wait: 3, say: 'It is 1.99 seconds: only twice as long. With the same spring, a mass 4 times heavier gets a quarter of the acceleration at each point, so omega halves and the period doubles.', note: 'm × 4 → ω ÷ 2 → T × 2 = 1.99 s' },
      { do: [{ set: { 'Spring constant': 80 } }, { press: 'Pull' }], wait: 3, say: 'Now make the spring 4 times stiffer, 80 newtons per metre. The period is back to 0.99 seconds: only the ratio of m to k matters.', note: 'k × 4 as well: m/k unchanged, T = 0.99 s' },
      { say: 'Gravity is missing from the formula too. The readout shows the spring stretched 24.5 centimetres at rest; gravity only moves the middle of the motion down, it does not change how fast the mass swings about it.', note: 'Gravity shifts the rest position, not the period' },
      { say: 'And so is the amplitude. A bigger pull means further to travel, but also a bigger restoring force and a higher speed, and the two cancel exactly.', note: 'T does not depend on the amplitude' }
    ] },
  { after: 3, sim: 'plot', title: 'Kinetic and potential energy share a fixed total', spec: {
      x: [-10, 10], y: [0, 0.5], xl: 'displacement x (cm)', yl: 'energy (J)',
      params: [{ n: 'A', label: 'Amplitude A', min: 4, max: 10, step: 1, v: 10, unit: 'cm' }],
      curves: [{ f: '0.5*80*A*A/10000', c: 'green', label: 'total ½kA²' }, { f: '0.5*80*x*x/10000', c: 'orange', label: 'potential ½kx²' }, { f: 'max(0, 0.5*80*(A*A - x*x)/10000)', c: 'blue', label: 'kinetic ½k(A² − x²)' }],
      trace: 2, xn: 'x', xu: 'cm', yn: 'KE', yu: 'J',
      dots: [{ x: 'A/sqrt(2)', y: '0.25*80*A*A/10000', label: 'KE = PE', c: 'purple' }],
      read: [{ label: 'Total energy', f: '0.5*80*A*A/10000', unit: 'J', d: 2 }, { label: 'Top speed', f: '(A/100)*sqrt(80/0.2)', unit: 'm/s', d: 2 }] },
    steps: [
      { say: 'Energy against displacement for a 0.2 kilogram mass on an 80 newton per metre spring, swinging 10 centimetres either side of the middle.', note: 'm = 0.2 kg, k = 80 N/m, A = 10 cm' },
      { say: 'The flat green line is the total, 0.40 joules. It never changes: the mass just trades one kind of energy for the other.', note: 'Total ½kA² = 0.40 J, constant' },
      { say: 'Orange is the spring’s potential energy, half k x squared, a parabola. Blue is the kinetic energy, whatever is left: zero at the edges, where the mass stops, and greatest in the middle, where it moves at 2.00 metres per second.', note: 'KE = total − PE; v<sub>max</sub> = ωA = 2.00 m/s' },
      { say: 'The purple dot is where the two are equal. It is not halfway out, at 5 centimetres, but at 7.1, because the potential energy grows with the square of the displacement.', note: 'KE = PE at x = A/√2 = 7.1 cm, not A/2' },
      { say: 'Before I halve the amplitude to 5 centimetres, predict what happens to the total energy.', note: 'Predict: A halved → total energy?' },
      { do: [{ set: { 'Amplitude': 5 } }], wait: 1, say: 'It falls to a quarter, 0.10 joules, because energy goes as amplitude squared. The top speed halves, to 1.00 metres per second.', note: 'A ÷ 2 → E ÷ 4 = 0.10 J; v<sub>max</sub> = 1.00 m/s' },
      { say: 'And the period does not change at all: the mass has half as far to go, at half the speed.', note: 'Half the distance at half the speed: same T' }
    ] }
];
