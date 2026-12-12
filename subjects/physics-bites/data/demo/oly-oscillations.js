(window.PB_DEMO = window.PB_DEMO || {})['oly-oscillations'] = [
  { after: 0, sim: 'plot', title: 'A real well is only a parabola at the bottom', spec: {
      x: [-0.6, 2.4], y: [0, 6], xl: 'stretch of the bond from equilibrium, x (Å)', yl: 'potential energy U (eV)',
      params: [{ n: 'En', label: 'Vibration energy E', min: 0.1, max: 4, step: 0.1, v: 0.5, unit: 'eV' },
               { n: 'a', label: 'Well steepness a', min: 1, max: 3, step: 0.1, v: 2, unit: 'Å⁻¹' }],
      curves: [
        { f: '4.5*pow(1-exp(-a*x),2)', c: 'blue', label: 'Morse well, 4.5 eV deep' },
        { f: '4.5*a*a*x*x', c: 'orange', dash: true, label: 'parabola ½kx², k = U″(0)' },
        { f: 'En', c: 'green', label: 'energy E' }],
      dots: [
        { x: '-log(1+sqrt(En/4.5))/a', y: 'En', c: 'yellow' },
        { x: '-log(1-sqrt(En/4.5))/a', y: 'En', c: 'yellow' },
        { x: '(-log(1+sqrt(En/4.5))-log(1-sqrt(En/4.5)))/(2*a)', y: 'En', label: 'centre', c: 'red' }],
      read: [{ label: 'k = U″(0)', f: '9*a*a', unit: 'eV/Å²', d: 1 }, { label: 'Centre of the motion', f: '(-log(1+sqrt(En/4.5))-log(1-sqrt(En/4.5)))/(2*a)', unit: 'Å', d: 2 }] },
    steps: [
      { say: 'This is the potential energy of the two atoms in a molecule, against how far the bond is stretched from its equilibrium length: a Morse well, 4.5 electronvolts deep, close to a hydrogen molecule. The dashed parabola has the same curvature at the bottom.', note: 'Morse well, D = 4.5 eV; parabola with k = U″(0)' },
      { say: 'Give the molecule 0.5 electronvolts, the green line. It vibrates between the yellow dots, where the line meets the well. Down here the well and the parabola nearly agree, so the motion is nearly simple harmonic, with stiffness equal to the curvature, 36 electronvolts per square angstrom.', note: 'E = 0.5 eV: nearly SHM, k = 36 eV/Å², ω² = k/m' },
      { say: 'Predict: if I give it much more energy, will the vibration stay centred on the equilibrium length?', note: 'Predict: bigger E → still centred on x = 0?' },
      { do: [{ set: { 'Vibration energy': 3 } }], say: 'No. The inner wall is steep, because atoms pushed together repel strongly, but the outer wall is soft. The molecule swings out further than it swings in, and the red centre of the motion moves out, from 0.03 to 0.27 angstroms.', note: 'E = 3 eV: centre of motion moves from 0.03 to 0.27 Å' },
      { say: 'That lopsided well is why solids expand when they are heated. In a perfect parabola the centre would never move, and nothing would expand. The soft side also weakens the restoring force on average, so big vibrations are slower: the period depends on amplitude.', note: 'Asymmetry → thermal expansion, and T grows with amplitude' },
      { do: [{ set: { 'Well steepness': 1.5 } }], say: 'A wider, gentler well has less curvature. The stiffness goes as a squared, so it falls to about 20, and the frequency, the square root of stiffness over mass, falls by a quarter.', note: 'a = 1.5: k = 9a² ≈ 20 eV/Å², ω ∝ a falls by ¼' },
      { say: 'If the energy reached the full depth, 4.5 electronvolts, the outer dot would run off to infinity and the molecule would break apart. But near the bottom every smooth well looks like a parabola, which is why simple harmonic motion is everywhere.', note: 'E → 4.5 eV: dissociation. Near the bottom, every well ≈ parabola' }
    ] },
  { after: 4, sim: 'plot', title: 'Two coupled pendulums trade their energy', spec: {
      x: [0, 20], y: [-3, 3], xl: 'time (s)', yl: 'swing (A shifted up, B shifted down)',
      params: [{ n: 'c', label: 'Coupling k_c ÷ k', min: 0.02, max: 0.4, step: 0.01, v: 0.1 }],
      curves: [
        { f: '1.5 + cos(PI*(sqrt(1+2*c)-1)*x)*cos(PI*(1+sqrt(1+2*c))*x)', c: 'blue', label: 'pendulum A' },
        { f: '-1.5 + sin(PI*(sqrt(1+2*c)-1)*x)*sin(PI*(1+sqrt(1+2*c))*x)', c: 'orange', label: 'pendulum B' },
        { f: '1.5 + abs(cos(PI*(sqrt(1+2*c)-1)*x))', c: 'purple', dash: true },
        { f: '-1.5 + abs(sin(PI*(sqrt(1+2*c)-1)*x))', c: 'purple', dash: true }],
      read: [{ label: 'Modes: together 1.000 Hz, opposite', f: 'sqrt(1+2*c)', unit: 'Hz', d: 3 }, { label: 'All the energy in B after', f: '1/(2*(sqrt(1+2*c)-1))', unit: 's', d: 1 }] },
    steps: [
      { say: 'Two identical pendulums each swing once a second on their own. A weak spring joins them, a tenth as stiff as each one’s own restoring force. A is pulled aside and let go, with B at rest. Blue is A, shifted up; orange is B, shifted down.', note: 'f₀ = 1 Hz each, k_c = 0.1 k. Start: A displaced, B at rest' },
      { say: 'Watch the blue swing die away while the orange grows, until all the energy is in B, after 5.2 seconds. Then it flows back again.', note: 'A → B in 5.2 s, then back' },
      { say: 'Why? A alone is not a normal mode. It is the sum of two: both swinging together, which leaves the spring slack, at exactly 1 hertz, and swinging opposite, which stretches it, at 1.095 hertz.', note: 'A alone = ½(together mode, 1 Hz) + ½(opposite mode, 1.095 Hz)' },
      { say: 'The two modes slowly drift out of step. Once one has gained half a cycle on the other, they cancel at A and add up at B. That takes pi divided by the difference in their angular frequencies.', note: 'Half a cycle of slip: t = π/Δω' },
      { say: 'Predict: with a weaker spring, will the energy cross faster or slower? And will all of it still get there?', note: 'Predict: weaker coupling → ?' },
      { do: [{ set: { 'Coupling': 0.03 } }], say: 'Slower, 16.9 seconds, but all of it still arrives. The modes are closer in frequency, so they take longer to slip apart. For identical pendulums even a tiny coupling moves every bit of the energy across.', note: 'k_c = 0.03 k: transfer in 16.9 s, and still complete' },
      { do: [{ set: { 'Coupling': 0.3 } }], say: 'A stiff spring swaps the energy in under 2 seconds. It is the same beat you hear between two nearly equal notes.', note: 'k_c = 0.3 k: transfer in 1.9 s' }
    ] },
  { after: 5, sim: 'plot', title: 'Resonance: one Q sets the height and width', spec: {
      x: [0, 2], y: [0, 22], xl: 'driving frequency ÷ natural frequency, ω/ω₀', yl: 'amplitude ÷ static stretch F₀/k',
      params: [{ n: 'Q', label: 'Quality factor Q', min: 1, max: 20, step: 0.5, v: 5 }],
      curves: [{ f: '1/sqrt(pow(1-x*x,2) + pow(x/Q,2))', c: 'blue', label: 'amplitude of the driven oscillator' }],
      ghost: true,
      dots: [
        { x: '1-1/(2*Q)', y: '1/sqrt(pow(1-pow(1-1/(2*Q),2),2) + pow((1-1/(2*Q))/Q,2))', c: 'yellow' },
        { x: '1+1/(2*Q)', y: '1/sqrt(pow(1-pow(1+1/(2*Q),2),2) + pow((1+1/(2*Q))/Q,2))', label: 'width ≈ ω₀/Q', c: 'yellow' }],
      read: [{ label: 'Peak', f: 'Q/sqrt(1-1/(4*Q*Q))', d: 1 }, { label: 'Width', f: '1/Q', unit: '× ω₀', d: 2 }] },
    steps: [
      { say: 'A mass on a spring is pushed by a force that swings back and forth. The graph shows how big the oscillation gets, compared with the stretch the same force would give if it were steady, against the driving frequency. Here Q is 5.', note: 'Driven oscillator, Q = 5' },
      { say: 'Driven slowly, on the left, the amplitude is 1: the spring simply follows the force. Driven very fast, on the right, the mass cannot keep up and hardly moves.', note: 'ω ≪ ω₀: amplitude 1. ω ≫ ω₀: amplitude → 0' },
      { say: 'At resonance the amplitude is Q times the static stretch, 5. There the force keeps in step with the velocity, so it does work every cycle, and the motion grows until the energy lost per cycle, 2 pi over Q of what is stored, matches the work put in.', note: 'Peak ≈ Q: work in per cycle = 2πE/Q lost per cycle' },
      { say: 'Predict: if I make Q four times bigger, what happens to the height of the peak, and to its width?', note: 'Predict: Q × 4 → height? width?' },
      { do: [{ set: { 'Quality factor': 20 } }], say: 'The peak is four times taller, 20, and four times narrower: the yellow dots, where the energy is about half its peak value, are now only 0.05 of the natural frequency apart.', note: 'Q = 20: peak 20, width ω₀/Q = 0.05 ω₀' },
      { do: [{ set: { 'Quality factor': 1 } }], say: 'With Q of 1 there is hardly a peak at all. Car suspensions are damped to a Q near a half for exactly this reason: no wild bouncing on a bumpy road.', note: 'Q = 1: almost no peak (car suspension Q ≈ ½)' },
      { say: 'The same number sets how long a free oscillation rings: the energy falls by a factor e in Q over 2 pi cycles. A quartz crystal with Q of a million rings for about 160 thousand cycles, and its sharp resonance keeps a watch on time.', note: 'Free decay: energy ÷ e in Q/2π cycles. Sharp peak ⇔ long ringing' }
    ] }
];
