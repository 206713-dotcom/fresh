// Olympiad: magnetic forces and induction
const I = (s) => '<i>' + s + '</i>';
const M = (s) => '<span class="m">' + s + '</span>';
const FR = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
const UP = (s) => '<span class="up">' + s + '</span>';
const Q2 = '<span class="q2"></span>';
const mu = 'μ<sub>0</sub>';

module.exports = {
  index: { s: 'E', t: 'Magnetic forces and induction', d: 'The Lorentz force and circular, helical and crossed-field motion, fields from currents by Ampère’s law, Faraday’s and Lenz’s laws, rods sliding on rails, eddy currents, and inductors.' },
  data: {
    ideas: [
      {
        h: 'The Lorentz force bends paths into circles',
        p: [
          'A charge q moving with velocity v through a magnetic field B feels a force qvB sin θ, at right angles to both the velocity and the field. Because the force is always at right angles to the motion, it never does work: it changes the direction of the velocity but never the speed.',
          'A charge moving at right angles to a uniform field therefore goes round a circle. The magnetic force provides the centripetal force, qvB = mv²/r, so r = mv/qB. The time for one lap is 2πr/v = 2πm/qB, which does not depend on the speed at all. Faster particles go round bigger circles in exactly the same time. The cyclotron frequency is f = qB/2πm.'
        ],
        f: I('F') + ' = ' + I('qvB') + ' ' + UP('sin') + ' θ' + Q2 + I('r') + ' = ' + FR(I('mv'), I('qB')) + Q2 + I('f') + ' = ' + FR(I('qB'), '2π' + I('m')),
        x: {
          q: 'A proton moves at 2.00 × 10⁶ m/s at right angles to a uniform field of 0.500 T. Find the radius of its path and its frequency of rotation.',
          s: [
            'r = mv/qB = 1.67 × 10⁻²⁷ × 2.00 × 10⁶ ÷ (1.60 × 10⁻¹⁹ × 0.500) = 0.0418 m.',
            'f = qB/2πm = 1.60 × 10⁻¹⁹ × 0.500 ÷ (2π × 1.67 × 10⁻²⁷) = 7.62 × 10⁶ Hz.',
            'Doubling the speed would double the radius but leave the frequency at 7.62 MHz.'
          ],
          a: '4.18 cm; 7.62 MHz'
        }
      },
      {
        h: 'Helices and crossed fields',
        p: [
          'If the velocity is at an angle to the field, split it into a part along B and a part across B. The part along B feels no force and stays constant. The part across B goes round a circle. Together they give a helix, like a spring, with radius mv sin θ/qB and pitch v cos θ times the period 2πm/qB.',
          'If an electric field E is added at right angles to B, a charge moving at the right speed feels an electric force qE and a magnetic force qvB in opposite directions. They cancel when v = E/B, whatever the charge or mass. Only particles with that speed go straight through, so this arrangement is called a velocity selector.'
        ],
        f: I('v') + ' = ' + FR(I('E'), I('B')) + Q2 + UP('pitch') + ' = ' + I('v') + ' ' + UP('cos') + ' θ × ' + FR('2π' + I('m'), I('qB')),
        x: {
          q: 'In a velocity selector the electric field is 2.00 × 10⁴ V/m and the magnetic field is 0.0100 T. Which speed passes straight through? What happens to a particle that is slightly faster?',
          s: [
            'Straight-through motion needs qE = qvB, so v = E/B = 2.00 × 10⁴ ÷ 0.0100 = 2.00 × 10⁶ m/s.',
            'For a faster particle the magnetic force qvB grows, but the electric force qE does not.',
            'So the magnetic force wins and the faster particle is deflected in the direction of the magnetic force, out of the beam.'
          ],
          a: '2.00 × 10⁶ m/s; faster particles are bent by the magnetic force'
        }
      },
      {
        h: 'Fields from currents: Ampère’s law',
        p: [
          'Ampère’s law is the magnetic partner of Gauss’s law: the sum of B along any closed loop equals μ₀ times the current threading the loop. For a long straight wire, take a circle of radius r around it. B is the same all round the circle, so B × 2πr = μ₀I and B = μ₀I/2πr.',
          'For a long solenoid with n turns per metre, take a rectangle with one side inside and one outside. The field outside is nearly zero, so B × l = μ₀nlI and B = μ₀nI, uniform throughout the inside. At the centre of a single circular loop of radius R, adding up the contributions of every bit of wire gives B = μ₀I/2R.'
        ],
        f: I('B') + '<sub>' + UP('wire') + '</sub> = ' + FR(mu + I('I'), '2π' + I('r')) + Q2 + I('B') + '<sub>' + UP('solenoid') + '</sub> = ' + mu + I('nI') + Q2 + I('B') + '<sub>' + UP('loop') + '</sub> = ' + FR(mu + I('I'), '2' + I('R')),
        x: {
          q: 'A solenoid 0.500 m long has 1000 turns and carries 2.00 A. A single loop of radius 5.00 cm carries 10.0 A. Find the field inside the solenoid and at the centre of the loop.',
          s: [
            'The solenoid has n = 1000 ÷ 0.500 = 2000 turns per metre, so B = μ₀nI = 4π × 10⁻⁷ × 2000 × 2.00 = 5.03 × 10⁻³ T.',
            'At the centre of the loop B = μ₀I/2R = 4π × 10⁻⁷ × 10.0 ÷ (2 × 0.0500) = 1.26 × 10⁻⁴ T.',
            'A long straight wire carrying 10.0 A would give only 4.00 × 10⁻⁵ T at 5.00 cm, a factor of π less than the loop.'
          ],
          a: '5.03 mT; 0.126 mT'
        }
      },
      {
        h: 'Forces on currents and between wires',
        p: [
          'A current is moving charge, so a wire of length l carrying current I across a field B feels a force BIl sin θ. Two parallel wires each sit in the field of the other. The field of wire 1 at wire 2 is μ₀I₁/2πd, so each metre of wire 2 feels a force μ₀I₁I₂/2πd.',
          'Use the right-hand rules to find the direction. Currents in the same direction attract and currents in opposite directions repel. This force was used to define the ampere until 2019: two wires one metre apart, each carrying one ampere, attract with 2 × 10⁻⁷ newtons on each metre.'
        ],
        f: FR(I('F'), I('l')) + ' = ' + FR(mu + I('I') + '<sub>1</sub>' + I('I') + '<sub>2</sub>', '2π' + I('d')),
        x: {
          q: 'Two long parallel wires 5.00 cm apart carry 10.0 A and 20.0 A in the same direction. Find the force on each metre of either wire.',
          s: [
            'The field of the 10.0 A wire at the other is μ₀I/2πd = 4π × 10⁻⁷ × 10.0 ÷ (2π × 0.0500) = 4.00 × 10⁻⁵ T.',
            'The force on each metre of the 20.0 A wire is BIl = 4.00 × 10⁻⁵ × 20.0 × 1.00 = 8.00 × 10⁻⁴ N.',
            'By Newton’s third law the 10.0 A wire feels the same force. The currents are in the same direction, so the wires attract.'
          ],
          a: '8.00 × 10⁻⁴ N per metre, attractive'
        }
      },
      {
        h: 'Induction, Lenz and the sliding rod',
        p: [
          'Faraday’s law says that the EMF round a circuit equals the rate of change of the magnetic flux through it. Lenz’s law gives the direction: the induced current flows so as to oppose the change that caused it. Lenz’s law is energy conservation, because if the induced current helped the change, you would get energy from nothing.',
          'A rod of length l sliding at speed v across a field B sweeps out area lv every second, so the EMF is Blv. With a resistance R in the circuit, the current is Blv/R and the field pushes back on the rod with a force B²l²v/R. This braking force grows with speed, so a rod falling under gravity speeds up until the braking force equals its weight. Its terminal speed on vertical rails is v = mgR/B²l².'
        ],
        f: 'ℰ = −' + FR(I('d') + 'Φ', I('dt')) + Q2 + 'ℰ = ' + I('Blv') + Q2 + I('v') + '<sub>' + UP('t') + '</sub> = ' + FR(I('mgR'), I('B') + '<sup>2</sup>' + I('l') + '<sup>2</sup>'),
        x: {
          q: 'A rod of mass 0.0200 kg and length 0.250 m slides without friction down a pair of vertical rails joined at the top by a 1.50 Ω resistor. A horizontal field of 0.800 T is at right angles to the plane of the rails. Find the terminal speed, and the time constant with which it is approached.',
          s: [
            'At terminal speed the magnetic force B²l²v/R balances the weight mg.',
            'v = mgR/B²l² = 0.0200 × 9.81 × 1.50 ÷ (0.800² × 0.250²) = 7.36 m/s.',
            'Newton’s second law, m dv/dt = mg − B²l²v/R, gives v = v_t(1 − e^(−t/τ)) with τ = mR/B²l² = v_t/g = 0.750 s.'
          ],
          a: '7.36 m/s; 0.750 s'
        }
      },
      {
        h: 'Self-inductance and LR circuits',
        p: [
          'A coil’s own changing current changes the flux through it, which induces an EMF that opposes the change. The self-inductance L is defined by this back EMF, −L dI/dt. In an LR circuit connected to a battery, the current cannot jump: it rises as I = (E/R)(1 − e^(−t/τ)) with time constant τ = L/R.',
          'Building up the current takes work against the back EMF, and that energy is stored in the magnetic field: ½LI². When the circuit is broken suddenly, the current tries to collapse very quickly, the back EMF becomes huge, and the stored energy appears as a spark. Inside a solenoid the energy per unit volume is B²/2μ₀.'
        ],
        f: 'ℰ = −' + I('L') + FR(I('dI'), I('dt')) + Q2 + 'τ = ' + FR(I('L'), I('R')) + Q2 + I('U') + ' = ' + FR('1', '2') + I('LI') + '<sup>2</sup>' + Q2 + I('u') + ' = ' + FR(I('B') + '<sup>2</sup>', '2' + mu),
        x: {
          q: 'A coil of inductance 0.500 H and resistance 10.0 Ω is connected to a 12.0 V battery. Find the time constant, the current after 0.0500 s, and the final stored energy.',
          s: [
            'τ = L/R = 0.500 ÷ 10.0 = 0.0500 s, and the final current is E/R = 1.20 A.',
            'After one time constant I = 1.20 × (1 − e⁻¹) = 0.759 A.',
            'Finally U = ½LI² = ½ × 0.500 × 1.20² = 0.360 J.'
          ],
          a: '0.0500 s; 0.759 A; 0.360 J'
        }
      }
    ],
    qs: [
      {
        q: 'An electron moves in a circle in a uniform magnetic field. Its speed is doubled. What happens to the radius and the period of its motion?',
        o: ['The radius doubles and the period stays the same.', 'Both double.', 'The radius doubles and the period halves.', 'The radius stays the same and the period halves.'],
        a: 0,
        w: ['', 'The extra distance is covered at double the speed, so the period does not change.', 'The circumference doubles as well as the speed, so the period cannot halve.', 'The radius r = mv/qB is proportional to the speed.'],
        e: 'r = mv/qB doubles with v. The period 2πm/qB does not involve v at all, because a faster particle goes round a proportionally larger circle.'
      },
      {
        q: 'A strong magnet is dropped down a vertical copper pipe. What happens?',
        o: ['It falls freely, because copper is not magnetic.', 'It slows down and soon falls at a steady low speed.', 'It sticks to the pipe.', 'It speeds up faster than in free fall.'],
        a: 1,
        w: ['Copper is not attracted to magnets, but it is a good conductor, and induced currents matter here.', '', 'Copper is not ferromagnetic, so nothing holds the magnet in place when it stops.', 'Lenz’s law says the induced currents oppose the motion, so they cannot speed it up.'],
        e: 'The moving magnet changes the flux through rings of the pipe, inducing eddy currents. By Lenz’s law these oppose the motion, with a force that grows with speed, so the magnet reaches a low terminal speed.'
      },
      {
        q: 'Two long parallel wires carry currents in opposite directions. What is the force between them?',
        o: ['They attract.', 'They repel.', 'There is no force, because the fields cancel.', 'They twist to become perpendicular.'],
        a: 1,
        w: ['Currents in the same direction attract; these are opposite.', '', 'Each wire sits in the field of the other, which does not cancel at the wire.', 'Straight parallel wires feel forces along the line joining them, not a twist.'],
        e: 'The field of one wire at the other, combined with the right-hand rule for the force on a current, gives a force pushing the wires apart when the currents are opposite.'
      },
      {
        q: 'A rod falls at its terminal speed down vertical rails in a magnetic field, with a resistor joining the rails. The resistor is replaced by one of twice the resistance. What happens to the terminal speed?',
        o: ['It halves.', 'It doubles.', 'It stays the same.', 'It increases by a factor of 4.'],
        a: 1,
        w: ['A larger resistance means a smaller current and weaker braking, so the rod goes faster, not slower.', '', 'The braking force depends on the current, which depends on the resistance.', 'The terminal speed is proportional to R, not to R².'],
        e: 'v_t = mgR/B²l². A larger resistance lets less current flow at a given speed, so the rod must go faster before the braking force matches its weight.'
      }
    ]
  },
  lesson: {
    big: 'Magnetism links moving charges to forces and changing fields to currents. Olympiad problems on it are full of surprises: particles that circle in a time independent of their speed, rods that settle to a terminal speed, and capacitors that make a falling rod accelerate uniformly. Each surprise comes straight out of the Lorentz force and Faraday’s law.',
    sec: [
      {
        h: 'The Lorentz force',
        p: [
          'The total force on a charge is F = q(E + v × B). The magnetic part is at right angles to the velocity, so it does no work and cannot change the kinetic energy. Any energy a charged particle gains in a magnetic device must come from an electric field.',
          'In a uniform field, motion across the field is a circle of radius mv/qB. The angular frequency qB/m depends only on the charge to mass ratio and the field. This is the principle of the cyclotron, where a fixed-frequency alternating voltage accelerates particles every half-turn, and of the mass spectrometer, where ions of the same speed but different masses land at different places.'
        ],
        eq: I('F') + ' = ' + I('q') + '(' + I('E') + ' + ' + I('v') + ' × ' + I('B') + ')' + Q2 + 'ω = ' + FR(I('qB'), I('m'))
      },
      {
        h: 'Helices, crossed fields and drifts',
        p: [
          'Motion along the field is unaffected, so a particle with a velocity component along B spirals in a helix. This is why charged particles from the Sun spiral along Earth’s field lines and reach the atmosphere near the poles, where they cause the aurora.',
          'With E and B at right angles, a particle moving at v = E/B feels no net force. A particle that starts from rest does not simply go along E: it loops in a cycloid while drifting sideways at the steady speed E/B, at right angles to both fields. In the frame moving at E/B the electric field disappears, and the particle just circles.'
        ],
        eq: I('v') + '<sub>' + UP('drift') + '</sub> = ' + FR(I('E'), I('B'))
      },
      {
        h: 'Fields from currents',
        p: [
          'The Biot–Savart law gives the field of each small piece of current, falling as one over distance squared. Ampère’s law is a shortcut, the magnetic version of Gauss’s law, and it works when symmetry fixes the field. Inside a long solenoid B = μ₀nI, uniform and along the axis. Outside a long straight wire B = μ₀I/2πr, in circles around it.',
          'At the centre of a circular loop every piece of wire is at the same distance R and at right angles to the line to the centre, so the contributions add to μ₀I/2R. Inside a thick wire carrying a uniform current, a circle of radius r encloses only the fraction r²/a² of the current, so the field rises linearly inside and falls as 1/r outside.'
        ],
        eq: '∮' + I('B') + '·' + I('dl') + ' = ' + mu + I('I') + '<sub>' + UP('enc') + '</sub>'
      },
      {
        h: 'Faraday’s law, Lenz’s law and motional EMF',
        p: [
          'The EMF induced round a loop equals the rate of change of flux through it, with N turns giving N times as much. Flux can change because B changes, because the area changes, or because the loop turns. For a rod moving across a field, the EMF Blv can also be seen directly: the magnetic force on each free charge in the rod, qvB, pushes it along the rod, and the work done per unit charge over the length l is Blv.',
          'A rod of length l spinning about one end at angular speed ω sweeps out area at a rate ½l²ω, so the EMF between its ends is ½Bωl². A disc spinning in an axial field works the same way between its centre and its rim. This is Faraday’s homopolar generator.'
        ],
        eq: 'ℰ = ' + I('Blv') + Q2 + 'ℰ<sub>' + UP('rotating rod') + '</sub> = ' + FR('1', '2') + I('B') + 'ω' + I('l') + '<sup>2</sup>',
        box: '<b>The trick.</b> Always check Lenz’s law with energy. The induced current must take energy out of whatever is causing the change, otherwise you could build a perpetual motion machine.'
      },
      {
        h: 'Rods on rails, terminal speed and eddy currents',
        p: [
          'A rod on rails joined by a resistor feels a braking force B²l²v/R, proportional to its speed, like a body falling through a viscous fluid. Under a steady driving force it approaches a terminal speed exponentially. At the terminal speed the work done by gravity each second equals the heat produced in the resistor each second.',
          'If the rails are inclined at θ with B at right angles to the plane of the rails, replace g by g sin θ. If instead B is vertical, the EMF uses only the part of the velocity across B, which is v cos θ, and the horizontal magnetic force has a component BIl cos θ along the slope. Then v_t = mgR sin θ/(B²l² cos² θ). Eddy currents are the same effect in a solid piece of metal: they brake trains, damp balances and heat pans on induction hobs.'
        ],
        eq: I('m') + FR(I('dv'), I('dt')) + ' = ' + I('mg') + ' ' + UP('sin') + ' θ − ' + FR(I('B') + '<sup>2</sup>' + I('l') + '<sup>2</sup>' + I('v'), I('R'))
      },
      {
        h: 'Inductance and stored magnetic energy',
        p: [
          'The self-inductance of a long solenoid of N turns, length l and cross-section A is L = μ₀N²A/l. Its back EMF opposes any change in current, so in an LR circuit the current grows and decays exponentially with time constant L/R, just as charge does in an RC circuit with time constant RC.',
          'The energy stored, ½LI², sits in the magnetic field. For a solenoid it equals B²/2μ₀ times the volume inside. This mirrors the electric energy density ½ε₀E², and it explains why breaking a circuit with a large inductance produces a spark: the energy has to go somewhere, and quickly.'
        ],
        eq: I('L') + ' = ' + FR(mu + I('N') + '<sup>2</sup>' + I('A'), I('l')) + Q2 + I('I') + ' = ' + FR(I('E'), I('R')) + '(1 − ' + I('e') + '<sup>−' + I('Rt') + '/' + I('L') + '</sup>)',
        warn: '<b>Careful.</b> An inductor resists changes in current, not current itself. Just after a switch closes, an inductor acts like a break in the circuit. A long time later, an ideal inductor acts like a plain wire.'
      }
    ],
    derive: [
      { say: 'A rod of mass m and length l falls between vertical rails that are joined by a resistor R. A horizontal field B is at right angles to the plane of the rails. At speed v, the rod sweeps out area lv each second, so the EMF is B l v.', eq: 'ℰ = ' + FR(I('d') + 'Φ', I('dt')) + ' = ' + I('Blv') },
      { say: 'The current in the circuit is the EMF divided by the resistance.', eq: I('I') + ' = ' + FR(I('Blv'), I('R')) },
      { say: 'The field pushes on the current in the rod with a force B I l. By Lenz’s law it acts upwards, opposing the fall.', eq: I('F') + ' = ' + I('BIl') + ' = ' + FR(I('B') + '<sup>2</sup>' + I('l') + '<sup>2</sup>' + I('v'), I('R')) },
      { say: 'Newton’s second law for the rod gives an equation like that of a body falling through a viscous fluid.', eq: I('m') + FR(I('dv'), I('dt')) + ' = ' + I('mg') + ' − ' + FR(I('B') + '<sup>2</sup>' + I('l') + '<sup>2</sup>', I('R')) + I('v') },
      { say: 'The acceleration is zero at the terminal speed. Solving the equation shows the speed approaches this value exponentially, with time constant m R over B squared l squared.', eq: I('v') + '<sub>' + UP('t') + '</sub> = ' + FR(I('mgR'), I('B') + '<sup>2</sup>' + I('l') + '<sup>2</sup>') + ',' + Q2 + I('v') + ' = ' + I('v') + '<sub>' + UP('t') + '</sub>(1 − ' + I('e') + '<sup>−' + I('t') + '/τ</sup>),' + Q2 + 'τ = ' + FR(I('mR'), I('B') + '<sup>2</sup>' + I('l') + '<sup>2</sup>') },
      { say: 'Check with energy. At terminal speed, the power from gravity, m g v, equals the heat produced in the resistor, I squared R. Substituting the current confirms it.', eq: I('mgv') + '<sub>' + UP('t') + '</sub> = ' + FR(I('B') + '<sup>2</sup>' + I('l') + '<sup>2</sup>' + I('v') + '<sub>' + UP('t') + '</sub><sup>2</sup>', I('R')) + ' = ' + I('I') + '<sup>2</sup>' + I('R'), why: 'Every joule gravity supplies at terminal speed becomes heat in the circuit.' }
    ],
    keys: [
      'The magnetic force ' + M(I('qvB') + ' ' + UP('sin') + ' θ') + ' does no work. Circles have ' + M(I('r') + ' = ' + I('mv') + '/' + I('qB')) + ' and a period ' + M('2π' + I('m') + '/' + I('qB')) + ' that does not depend on speed.',
      'Velocity along B is unaffected, giving helices. Crossed fields select ' + M(I('v') + ' = ' + I('E') + '/' + I('B')) + '.',
      'Long wire ' + M(mu + I('I') + '/2π' + I('r')) + ', solenoid ' + M(mu + I('nI')) + ', loop centre ' + M(mu + I('I') + '/2' + I('R')) + '. Parallel wires: ' + M(mu + I('I') + '<sub>1</sub>' + I('I') + '<sub>2</sub>/2π' + I('d')) + ' per metre, attracting for currents in the same direction.',
      'EMF equals the rate of change of flux. Lenz’s law, which is energy conservation, gives its direction. A moving rod gives ' + M(I('Blv')) + ' and a rotating rod ' + M('½' + I('B') + 'ω' + I('l') + '<sup>2</sup>') + '.',
      'A rod on rails with a resistor reaches ' + M(I('v') + '<sub>' + UP('t') + '</sub> = ' + I('mgR') + '/' + I('B') + '<sup>2</sup>' + I('l') + '<sup>2</sup>') + ', where gravity’s power equals the heat produced.',
      'Inductors oppose changes in current: τ = L/R, stored energy ' + M('½' + I('LI') + '<sup>2</sup>') + ', energy density ' + M(I('B') + '<sup>2</sup>/2' + mu) + '.'
    ],
    worked: [
      {
        q: 'Singly charged ions of neon-20 and neon-22 are accelerated from rest through 2000 V and then enter a uniform field of 0.200 T at right angles. They travel round a semicircle and hit a detector. How far apart do the two isotopes land? Take the atomic mass unit as 1.66 × 10⁻²⁷ kg.',
        steps: [
          'Each ion gains kinetic energy qV, so ½mv² = qV and v = √(2qV/m).',
          'The radius is r = mv/qB = √(2mV/q)/B, which grows as the square root of the mass.',
          'For neon-20: r = √(2 × 20 × 1.66 × 10⁻²⁷ × 2000 ÷ 1.60 × 10⁻¹⁹) ÷ 0.200 = 0.1440 m.',
          'For neon-22: r = √(2 × 22 × 1.66 × 10⁻²⁷ × 2000 ÷ 1.60 × 10⁻¹⁹) ÷ 0.200 = 0.1511 m.',
          'They land a diameter away from the entrance, so the separation is 2 × (0.1511 − 0.1440) = 0.0141 m.'
        ],
        ans: '1.41 cm apart'
      },
      {
        q: 'Two smooth parallel rails 0.400 m apart are inclined at 30.0° to the horizontal and joined at the bottom by a 0.800 Ω resistor. A uniform vertical field of 0.500 T fills the region. A rod of mass 0.0500 kg slides down the rails. Find its terminal speed and check the energy balance.',
        steps: [
          'The flux through the circuit changes only because of the part of the velocity at right angles to B. For a vertical field that is the horizontal part, v cos θ, so the EMF is Blv cos θ and I = Blv cos θ/R.',
          'The magnetic force BIl on the rod is horizontal. Its component along the slope, opposing the motion, is BIl cos θ = B²l²v cos² θ/R.',
          'At terminal speed this equals mg sin θ, so v = mgR sin θ/(B²l² cos² θ) = 0.0500 × 9.81 × 0.800 × 0.500 ÷ (0.500² × 0.400² × 0.750) = 6.54 m/s.',
          'The current is then 0.500 × 0.400 × 6.54 × 0.866 ÷ 0.800 = 1.42 A, and the heat produced is I²R = 1.60 W.',
          'The power from gravity is mg sin θ × v = 0.0500 × 9.81 × 0.500 × 6.54 = 1.60 W, which agrees.'
        ],
        ans: '6.54 m/s; 1.60 W from gravity, 1.60 W as heat'
      },
      {
        q: 'A coil of inductance 2.00 H carries a steady current of 3.00 A. The supply is suddenly disconnected, and the current continues through a 100 Ω resistor connected across the coil. Find the energy stored at the start, the voltage across the coil just after disconnection, and the time constant of the decay.',
        steps: [
          'The stored energy is ½LI² = ½ × 2.00 × 3.00² = 9.00 J.',
          'The current in an inductor cannot change instantly, so 3.00 A now flows through the 100 Ω resistor, and the voltage across it, and across the coil, is 3.00 × 100 = 300 V.',
          'The current decays with τ = L/R = 2.00 ÷ 100 = 0.0200 s, and all 9.00 J end up as heat in the resistor.',
          'Without the resistor the resistance would be that of an air gap, the voltage would be enormous, and the energy would go into a spark.'
        ],
        ans: '9.00 J; 300 V; 0.0200 s'
      }
    ],
    mistakes: [
      ['Thinking a magnetic field can speed up a charged particle.', 'The magnetic force is always at right angles to the velocity, so it does no work. Only an electric field changes the speed.'],
      ['Thinking that a faster particle takes longer to go round in a magnetic field.', 'The period 2πm/qB does not depend on speed, at least until the speed approaches that of light.'],
      ['Saying the induced current opposes the magnetic field.', 'It opposes the change in flux. If the flux is falling, the induced current tries to keep it up, in the same direction as the field.'],
      ['Using Blv on an inclined set-up without asking which part of the velocity crosses B.', 'Only the part of the velocity at right angles to B, in the plane at right angles to the rod, counts. With a vertical field on a slope that brings in cos θ.'],
      ['Expecting a stronger field to give a higher terminal speed.', 'The braking force goes as B², so the terminal speed mgR/B²l² falls as the field grows.']
    ],
    exam: [
      {
        q: 'A rod of mass m = 0.0100 kg and length l = 0.500 m can slide without friction down two vertical rails. The rails are joined at the top by a capacitor of capacitance C = 0.500 F instead of a resistor. A horizontal field B = 1.00 T is at right angles to the plane of the rails. The rod starts from rest. Ignore all resistance. (a) Write the charge on the capacitor when the rod has speed v. (b) Show that the rod falls with a constant acceleration, and find it. (c) Find the current. (d) Show that energy is conserved.',
        m: 10,
        sol: [
          '(a) With no resistance, the capacitor voltage always equals the EMF Blv, so its charge is Q = CBlv.',
          '(b) The current is I = dQ/dt = CBl dv/dt = CBla. The magnetic force on the rod is BIl = CB²l²a, upwards.',
          'Newton’s second law gives ma = mg − CB²l²a, so a = mg/(m + CB²l²). This is constant: the capacitor behaves like extra mass CB²l².',
          'a = 0.0100 × 9.81 ÷ (0.0100 + 0.500 × 1.00² × 0.500²) = 0.0981 ÷ 0.135 = 0.727 m/s².',
          '(c) I = CBla = 0.500 × 1.00 × 0.500 × 0.727 = 0.182 A, steady while the rod falls.',
          '(d) After falling a height h, v² = 2ah. The kinetic energy plus the capacitor’s energy is ½mv² + ½C(Blv)² = ½(m + CB²l²)v² = (m + CB²l²)ah = mgh. All the lost potential energy is stored, none is wasted.'
        ]
      },
      {
        q: 'A cyclotron accelerates protons. Its field is 1.20 T and its dees have a radius of 0.400 m. The voltage across the gap between the dees has a peak value of 20.0 kV. (a) Find the frequency of the alternating voltage. (b) Find the greatest speed and kinetic energy of the protons, in MeV. (c) Estimate how many turns a proton makes and how long it spends in the machine. (d) Explain why a cyclotron cannot accelerate protons to much higher energies.',
        m: 9,
        sol: [
          '(a) The voltage must reverse every half-turn, so its frequency is the cyclotron frequency f = eB/2πm = 1.60 × 10⁻¹⁹ × 1.20 ÷ (2π × 1.67 × 10⁻²⁷) = 1.83 × 10⁷ Hz.',
          '(b) At the edge r = mv/eB, so v = eBR/m = 1.60 × 10⁻¹⁹ × 1.20 × 0.400 ÷ 1.67 × 10⁻²⁷ = 4.60 × 10⁷ m/s.',
          'K = ½mv² = ½ × 1.67 × 10⁻²⁷ × (4.60 × 10⁷)² = 1.77 × 10⁻¹² J, which is 11.0 MeV.',
          '(c) Each turn crosses the gap twice, gaining at most 2 × 20.0 keV = 40.0 keV. So about 11.0 MeV ÷ 40.0 keV = 276 turns.',
          'Each turn takes 1/f = 5.47 × 10⁻⁸ s, so the proton spends about 276 × 5.47 × 10⁻⁸ = 1.51 × 10⁻⁵ s in the machine.',
          '(d) The speed is already 0.15 times the speed of light. As protons approach light speed their effective mass rises, so their rotation frequency falls and they drift out of step with the fixed-frequency voltage. Higher energies need a synchrocyclotron or synchrotron, which change the frequency or the field.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'A proton moves parallel to a uniform magnetic field. What is the magnetic force on it?', o: ['Zero', 'qvB, at right angles to the field', 'qvB, along the field', 'It depends on the sign of the charge only.'], k: 0, w: 'F = qvB sin θ with θ = 0, so there is no force. The proton carries on in a straight line.' },
    { t: 'mc', d: 2, q: 'Electrons circle in a uniform magnetic field. Which change would alter the time they take to go round once?', o: ['Doubling their speed', 'Doubling the field', 'Starting them at a different point', 'Halving their speed'], k: 1, w: 'The period 2πm/eB depends on the field and the charge to mass ratio, not on the speed or the starting point.' },
    { t: 'mc', d: 2, q: 'The same current flows in a circular loop of radius R and in a long straight wire. What is the ratio of the field at the centre of the loop to the field at a distance R from the wire?', o: ['1', '2', 'π', '1/π'], k: 2, w: 'Loop: μ₀I/2R. Wire: μ₀I/2πR. The ratio is π.' },
    { t: 'mc', d: 3, q: 'A bar magnet is dropped, pointing vertically, through the middle of a fixed horizontal copper ring. Ignoring air resistance, how does the magnet’s acceleration compare with g?', o: ['Less than g while approaching the ring and greater than g while leaving it', 'Less than g both while approaching the ring and while leaving it', 'Equal to g throughout, because copper is not magnetic', 'Greater than g both while approaching the ring and while leaving it'], k: 1, w: 'By Lenz’s law the induced current always opposes the relative motion. As the magnet approaches, the ring repels it upwards. As it leaves, the ring attracts it back upwards. Both forces slow its fall.' },
    { t: 'sq', d: 1, q: 'Singly charged ions pass through a velocity selector in which the electric field is 3.00 × 10⁴ V/m and the magnetic field is 0.0600 T. Take e = 1.60 × 10⁻¹⁹ C and the atomic mass unit as 1.66 × 10⁻²⁷ kg.', p: [
      { q: 'Calculate the speed of the ions that pass straight through.', m: 1, ms: ['A1 v = E/B = 3.00 × 10⁴ ÷ 0.0600 = 5.00 × 10⁵ m/s'], n: [5.0e5], u: 'm/s' },
      { q: 'These ions, of mass 20.0 u, then enter a region with only a magnetic field of 0.300 T, at right angles to their motion. Calculate the radius of their path.', m: 2, ms: ['M1 r = mv/qB', 'A1 r = 20.0 × 1.66 × 10⁻²⁷ × 5.00 × 10⁵ ÷ (1.60 × 10⁻¹⁹ × 0.300) = 0.346 m'], n: [0.34583], u: 'm' },
      { q: 'Explain why only ions of one speed pass straight through the selector, whatever their mass or charge.', m: 2, ms: ['B1 the electric force qE does not depend on speed, while the magnetic force qvB is proportional to speed', 'B1 the forces cancel only when qE = qvB, so v = E/B, and q cancels'] }
    ] },
    { t: 'sq', d: 2, q: 'A proton enters a uniform magnetic field of 0.200 T at a speed of 3.00 × 10⁶ m/s, moving at 60.0° to the field lines. Take m_p = 1.67 × 10⁻²⁷ kg and e = 1.60 × 10⁻¹⁹ C.', p: [
      { q: 'Calculate the radius of the helix.', m: 2, ms: ['M1 only the part of the velocity across the field, v sin 60.0°, makes the circle', 'A1 r = mv sin θ/eB = 0.136 m'], n: [0.13559], u: 'm' },
      { q: 'Calculate the pitch of the helix, the distance it moves along the field in one turn.', m: 2, ms: ['M1 period T = 2πm/eB = 3.28 × 10⁻⁷ s', 'A1 pitch = v cos θ × T = 0.492 m'], n: [0.49186], u: 'm' }
    ] },
    { t: 'sq', d: 2, q: 'Two long parallel wires are 8.00 cm apart. One carries 15.0 A and the other 25.0 A, in the same direction. Take μ₀ = 4π × 10⁻⁷ T m A⁻¹.', p: [
      { q: 'Calculate the force on each metre of either wire.', m: 2, ms: ['M1 F/l = μ₀I₁I₂/2πd', 'A1 F/l = 4π × 10⁻⁷ × 15.0 × 25.0 ÷ (2π × 0.0800) = 9.4 × 10⁻⁴ N on each metre'], n: [9.375e-4], u: 'N' },
      { q: 'Calculate the magnetic field halfway between the wires.', m: 2, ms: ['M1 the two fields point in opposite directions midway, so subtract them', 'A1 B = μ₀(25.0 − 15.0)/(2π × 0.0400) = 5.00 × 10⁻⁵ T'], n: [5.0e-5], u: 'T' },
      { q: 'State whether the wires attract or repel, and explain how you know.', m: 2, ms: ['B1 they attract', 'B1 the field of one wire at the other, with the force BIl from the left-hand rule, points towards the first wire, because the currents are in the same direction'] }
    ] },
    { t: 'sq', d: 2, q: 'A solenoid 0.400 m long has 800 turns. Its current is increased steadily from zero to 3.00 A in 0.0500 s. A small coil of 50 turns and area 2.00 × 10⁻⁴ m² sits inside it, with its axis along the solenoid’s. Take μ₀ = 4π × 10⁻⁷ T m A⁻¹.', p: [
      { q: 'Calculate the final field inside the solenoid.', m: 1, ms: ['A1 B = μ₀nI = 4π × 10⁻⁷ × 2000 × 3.00 = 7.54 × 10⁻³ T'], n: [7.5398e-3], u: 'T' },
      { q: 'Calculate the EMF induced in the small coil while the current rises.', m: 2, ms: ['M1 ℰ = NA dB/dt', 'A1 ℰ = 50 × 2.00 × 10⁻⁴ × 7.54 × 10⁻³ ÷ 0.0500 = 1.51 × 10⁻³ V'], n: [1.508e-3], u: 'V' }
    ] },
    { t: 'sq', d: 3, q: 'A rod of mass 0.100 kg and length 0.500 m slides without friction down two parallel rails inclined at 20.0° to the horizontal. The rails are joined at the bottom by a 2.00 Ω resistor. A field of 0.600 T acts at right angles to the plane of the rails.', p: [
      { q: 'Calculate the terminal speed of the rod.', m: 3, ms: ['M1 braking force B²l²v/R', 'M1 balance with mg sin θ', 'A1 v = mgR sin θ/(B²l²) = 7.46 m/s'], n: [7.456], u: 'm/s' },
      { q: 'Calculate the current in the resistor at the terminal speed.', m: 1, ms: ['A1 I = Blv/R = 0.600 × 0.500 × 7.46 ÷ 2.00 = 1.12 A'], n: [1.1184], u: 'A' },
      { q: 'Describe the energy changes once the rod is moving at its terminal speed.', m: 2, ms: ['B1 the rod loses gravitational potential energy at a steady rate while its kinetic energy stays constant', 'B1 all of that energy becomes heat in the resistor (2.50 W), carried by the induced current'] }
    ] },
    { t: 'sq', d: 3, q: 'A coil of inductance 0.800 H and resistance 4.00 Ω is connected to a 12.0 V battery of negligible internal resistance at time t = 0.', p: [
      { q: 'Calculate the rate at which the current rises at t = 0.', m: 1, ms: ['A1 at t = 0 the current is zero, so all the EMF is across L: dI/dt = 12.0 ÷ 0.800 = 15.0 A/s'], n: [15.0], u: 'A/s' },
      { q: 'Calculate the current at t = 0.100 s.', m: 2, ms: ['M1 τ = L/R = 0.200 s and I = (E/R)(1 − e^(−t/τ))', 'A1 I = 3.00 × (1 − e^(−0.5)) = 1.18 A'], n: [1.1804], u: 'A' },
      { q: 'Calculate the energy stored in the coil when the current is steady.', m: 1, ms: ['A1 U = ½LI² = ½ × 0.800 × 3.00² = 3.60 J'], n: [3.6], u: 'J' }
    ] },
    { t: 'sq', d: 3, q: 'A copper rod 0.300 m long rotates at 50.0 revolutions per second about an axis through one end. The axis is parallel to a uniform field of 0.400 T, so the rod sweeps out a plane at right angles to the field.', p: [
      { q: 'Calculate the EMF between the ends of the rod.', m: 2, ms: ['M1 ℰ = ½Bωl² with ω = 2π × 50.0 = 314 rad/s', 'A1 ℰ = ½ × 0.400 × 314 × 0.300² = 5.65 V'], n: [5.6549], u: 'V' },
      { q: 'Explain, using the area swept out by the rod, where the factor of ½ comes from.', m: 2, ms: ['B1 in one revolution the rod sweeps a circle of area πl², so it sweeps area at a rate ½l²ω', 'B1 the EMF is B times the rate of sweeping area, ½Bωl²; equivalently the average speed along the rod is half the speed of the tip'] }
    ] }
  ]
};
