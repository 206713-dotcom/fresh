(window.PB_EX = window.PB_EX || {})['oly-oscillations'] = { sec: [
  { ex: [
    'A small bead sliding in a smooth bowl whose cross-section is close to <i>y</i> = <i>x</i>²/2<i>R</i> has <i>U</i> = <i>mgx</i>²/2<i>R</i>, so <i>U</i>″ = <i>mg</i>/<i>R</i> and ω² = <i>g</i>/<i>R</i>. For a bowl with <i>R</i> = 0.20 m, ω is 7.0 rad/s and the bead rocks back and forth every 0.90 s.',
    'A pencil balanced on its point is the opposite case: <i>U</i>″ is negative, so any tiny tilt grows exponentially and it falls in about a second however carefully you balance it.',
    'For a well shaped like <i>x</i>⁴, a bigger swing has steeper walls, so the period changes with amplitude, which a simple harmonic oscillator never does.'
  ], leg: [
    { s: 'ω', m: 'the angular frequency of small oscillations', u: 'rad/s', us: 'radians per second' },
    { s: '<i>U</i>″', m: 'the second derivative of the potential energy, the curvature of the well', u: 'J/m²', us: 'joules per square metre' },
    { s: '<i>x</i><sub>0</sub>', m: 'the position of the equilibrium', u: 'm', us: 'metres' },
    { s: '<i>m</i>', m: 'the mass of the oscillating body', u: 'kg', us: 'kilograms' }
  ] },
  { ex: [
    'Why a third of the spring’s mass? A coil a fraction <i>s</i> of the way from the fixed end moves at <i>s</i> times the speed of the load, so adding up ½ d<i>m</i> (<i>s</i><i>v</i>)² along the spring gives ½(<i>m</i><sub>s</sub>/3)<i>v</i>².',
    'For a 0.20 kg mass on a 50 N/m spring that itself has a mass of 0.060 kg, the period is 0.417 s instead of 0.397 s. That 5% is easily seen in a school experiment and is often blamed on bad timing.',
    'The same bookkeeping handles a pulley: a pulley turning with the string adds <i>I</i>/<i>r</i>² to the effective mass, because its kinetic energy is ½<i>I</i>ω² with ω equal to the string speed divided by <i>r</i>.'
  ] },
  { ex: [
    'A metre rule swinging from one end has <i>d</i> = 0.50 m and <i>I</i><sub>cm</sub> = <i>m</i> × 1.0² ÷ 12, so ω² = 1.5<i>g</i> and the period is 1.64 s, the same as a simple pendulum two thirds of a metre long.',
    'Move the pivot inwards and the period first falls, to a minimum of 1.52 s when the pivot is 0.29 m from the centre, then rises again and becomes infinite at the centre, where gravity gives no torque at all.',
    'For a solid ball of radius 2.0 cm rolling in a bowl of radius 50 cm, the period is 1.64 s; a bead sliding without friction on the same path would take only 1.39 s, because none of its energy goes into spin.'
  ], leg: [
    { s: 'ω', m: 'the angular frequency of small swings', u: 'rad/s', us: 'radians per second' },
    { s: '<i>m</i>', m: 'the mass of the body', u: 'kg', us: 'kilograms' },
    { s: '<i>g</i>', m: 'the gravitational field strength', u: 'm/s²', us: 'metres per second squared' },
    { s: '<i>d</i>', m: 'the distance from the pivot to the centre of mass', u: 'm', us: 'metres' },
    { s: '<i>I</i><sub>cm</sub>', m: 'the moment of inertia about the centre of mass', u: 'kg m²', us: 'kilogram metres squared' }
  ] },
  { ex: [
    'A block of wood floating 10 cm deep bobs with ω² = <i>g</i>/<i>h</i>, a period of 0.63 s, and a block of a different wood floating at the same depth bobs at the same rate. The density only decides how deep it sits, not how fast it bobs once you know that depth.',
    'Water in a U-tube with a total column length of 50 cm sloshes with a period of about 1.0 s. It moves exactly like a simple pendulum of length <i>L</i>/2, which is a good way to remember the result.',
    'The step students miss in the U-tube is the factor of 2: raising one side by <i>y</i> lowers the other by <i>y</i>, so the unbalanced column is 2<i>y</i> tall, not <i>y</i>.'
  ] },
  { ex: [
    'Join two 1.0 m pendulums with a spring that gives 2<i>k</i>/<i>m</i> = 0.20 s⁻². The in-step mode has ω₁ = 3.132 rad/s and the opposite mode 3.164 rad/s, a difference of only 0.032 rad/s.',
    'Start one pendulum alone and the energy passes completely to the other in π/Δω, about 99 s, which is roughly fifty swings. Then it comes back, again and again.',
    'The weaker the spring, the smaller Δω and the slower the hand-over, but the transfer is still complete. That is the surprise: even a very weak coupling moves all the energy across, given time.'
  ], leg: [
    { s: '<i>x</i><sub>A</sub>', m: 'the displacement of the oscillator that was started', u: 'm', us: 'metres' },
    { s: '<i>A</i>', m: 'the starting amplitude', u: 'm', us: 'metres' },
    { s: 'Δω', m: 'the difference between the two normal-mode angular frequencies', u: 'rad/s', us: 'radians per second' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' },
    { s: 'ω̄', m: 'the average of the two normal-mode angular frequencies', u: 'rad/s', us: 'radians per second' },
    { s: '<i>x</i><sub>B</sub>', m: 'the displacement of the oscillator that started at rest', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'A guitar string at 110 Hz with a Q of 2000 keeps ringing for about 318 cycles before its energy falls by a factor of e, which takes about 2.9 s. You hear exactly that slow fade.',
    'Its resonance is only about 110 ÷ 2000, which is 0.055 Hz, wide, so it answers to one precise note and ignores its neighbours.',
    'A car suspension, with Q near one half, is the opposite: after a bump it settles without even one full bounce, which is what passengers want.'
  ], leg: [
    { s: '<i>x</i>', m: 'the displacement', u: 'm', us: 'metres' },
    { s: '<i>A</i>', m: 'the starting amplitude', u: 'm', us: 'metres' },
    { s: '<i>b</i>', m: 'the drag coefficient, force per unit speed', u: 'kg/s', us: 'kilograms per second' },
    { s: '<i>t</i>', m: 'the time', u: 's', us: 'seconds' },
    { s: '<i>m</i>', m: 'the mass', u: 'kg', us: 'kilograms' },
    { s: 'ω, ω<sub>0</sub>', m: 'the angular frequency with damping and without it, almost equal when damping is light', u: 'rad/s', us: 'radians per second' },
    { s: '<i>Q</i>', m: 'the quality factor, a pure number', u: '', us: '' }
  ] }
] };
