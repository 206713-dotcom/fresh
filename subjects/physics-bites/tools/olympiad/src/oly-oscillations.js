/* Olympiad: small oscillations (original questions). */
const M = (s) => '<span class="m">' + s + '</span>';
const FR = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
const SQ = (s) => '√<span class="sq">' + s + '</span>';
const UP = (s) => '<span class="up">' + s + '</span>';
const Q2 = '<span class="q2"></span>';

module.exports = {
  index: { s: 'M', t: 'Small oscillations', d: 'Any stable equilibrium oscillates: find ω from the potential energy, then pendulums, bowls, floats, U-tubes, coupled modes and damping.' },
  data: {
    ideas: [
      {
        h: 'Every stable equilibrium is a hidden spring',
        p: [
          'Near the bottom of any smooth potential energy well, the curve looks like a parabola. Expand U(x) about the equilibrium point x₀ with Taylor’s theorem: the first derivative is zero there, because the force is zero, so the first term that matters is ½U″(x₀)(x − x₀)².',
          'That is exactly the energy of a spring of stiffness k = U″(x₀). So a particle of mass m oscillates about any stable equilibrium with ω² = U″(x₀)/m, whatever the real force is. The equilibrium is stable when U″(x₀) is positive, so the well curves upwards.',
          'The recipe is always the same: find x₀ from U′(x₀) = 0, find the curvature U″(x₀), and divide by the mass.'
        ],
        f: '<i>U</i>(<i>x</i>) ≈ <i>U</i>(<i>x</i><sub>0</sub>) + ' + FR('1', '2') + '<i>U</i>″(<i>x</i><sub>0</sub>)(<i>x</i> − <i>x</i><sub>0</sub>)<sup>2</sup>,' + Q2 + 'ω<sup>2</sup> = ' + FR('<i>U</i>″(<i>x</i><sub>0</sub>)', '<i>m</i>'),
        x: {
          q: 'A 0.20 kg particle moves along a line in the potential U(x) = a/x² − b/x, with a = 2.0 J m² and b = 4.0 J m. Find the equilibrium position and the period of small oscillations about it.',
          s: [
            'The force is zero where U′(x) = −2a/x³ + b/x² = 0, which gives x₀ = 2a/b = 1.0 m.',
            'The curvature is U″(x) = 6a/x⁴ − 2b/x³. At x₀ = 1.0 m this is 12 − 8 = 4.0 J/m², which is positive, so the equilibrium is stable.',
            'So ω² = U″/m = 4.0 ÷ 0.20 = 20 s⁻², and ω = 4.47 rad/s.',
            'The period is T = 2π/ω = 1.40 s.'
          ],
          a: 'x₀ = 1.0 m; T = 1.40 s'
        }
      },
      {
        h: 'The energy method: effective mass and effective stiffness',
        p: [
          'When a system has several moving parts linked together, describe it with one coordinate x and write its total energy. If the energy takes the form ½M ẋ² + ½K x², the system moves exactly like a mass M on a spring of stiffness K, so ω² = K/M.',
          'Everything that moves adds to M. A pulley of moment of inertia I turning with the string adds I/r², because its kinetic energy ½Iω² is ½(I/r²)ẋ². Everything that stores energy adds to K. This saves you from drawing force diagrams for each part.'
        ],
        f: '<i>E</i> = ' + FR('1', '2') + '<i>M</i><sub>eff</sub><i>ẋ</i><sup>2</sup> + ' + FR('1', '2') + '<i>K</i><sub>eff</sub><i>x</i><sup>2</sup>' + Q2 + '⇒' + Q2 + 'ω<sup>2</sup> = ' + FR('<i>K</i><sub>eff</sub>', '<i>M</i><sub>eff</sub>'),
        x: {
          q: 'A 0.50 kg mass hangs from a light string that passes over a pulley, a uniform disc of mass 0.40 kg, and is then tied to a vertical spring of stiffness 80 N/m fixed to the floor. The string does not slip. Find the period of small vertical oscillations.',
          s: [
            'If the mass moves at speed ẋ, the pulley turns at ẋ/r, and its kinetic energy is ½ × ½Mr² × (ẋ/r)² = ½ × (M/2) × ẋ².',
            'So the effective mass is m + M/2 = 0.50 + 0.20 = 0.70 kg. Gravity only shifts the equilibrium point, so the effective stiffness is just k = 80 N/m.',
            'ω = √(80 ÷ 0.70) = 10.7 rad/s, so T = 2π/ω = 0.588 s.'
          ],
          a: 'T = 0.588 s'
        }
      },
      {
        h: 'Physical pendulums and rolling in a bowl',
        p: [
          'A rigid body swinging about a pivot a distance d from its centre of mass feels a torque −mgd sin θ, and its moment of inertia about the pivot is I. For small angles this gives ω² = mgd/I. It swings like a simple pendulum of length I/(md), the equivalent length.',
          'A ball rolling without slipping in a bowl is the same idea in disguise. Its centre moves on a circle of radius R − r, but it also spins, so its kinetic energy is larger than for sliding by the factor 1 + I/(mr²). For a solid sphere that factor is 7/5, so the period is longer by √(7/5).'
        ],
        f: '<i>T</i> = 2π' + SQ(FR('<i>I</i>', '<i>m</i><i>g</i><i>d</i>')) + ',' + Q2 + '<i>T</i><sub>ball</sub> = 2π' + SQ(FR('7(<i>R</i> − <i>r</i>)', '5<i>g</i>')),
        x: {
          q: 'A uniform rod 1.20 m long swings about a pivot at one end. Find its period of small oscillations, and the shortest period it could have if the pivot were moved along the rod.',
          s: [
            'About its end, I = mL²/3, and the centre of mass is d = L/2 from the pivot.',
            'So I/(md) = 2L/3 = 0.80 m, and T = 2π√(0.80 ÷ 9.81) = 1.79 s.',
            'With the pivot a distance d from the centre, I/(md) = L²/(12d) + d. This is smallest when d = L/√12 = 0.346 m, where it equals 2d = 0.693 m.',
            'The shortest period is T = 2π√(0.693 ÷ 9.81) = 1.67 s.'
          ],
          a: '1.79 s; the shortest possible is 1.67 s'
        }
      },
      {
        h: 'Springs, floats and U-tubes',
        p: [
          'Springs in parallel share the displacement, so their stiffnesses add. Springs in series share the force, so their compliances, the values of 1/k, add. Two equal springs in series are half as stiff as one.',
          'A body floating upright with a uniform cross-section A bobs because pushing it down a distance y displaces extra fluid and adds a buoyant force ρgAy. That is a spring of stiffness ρgA. Since it floats, m = ρAh, where h is the depth below the surface, so ω² = g/h.',
          'Liquid in a U-tube, with total column length L, is the same story. Raise one side by y and the other falls by y, so a column of height 2y is unbalanced. The restoring force is 2ρgAy acting on mass ρAL, so ω² = 2g/L, whatever the liquid.'
        ],
        f: FR('1', '<i>k</i><sub>series</sub>') + ' = ' + FR('1', '<i>k</i><sub>1</sub>') + ' + ' + FR('1', '<i>k</i><sub>2</sub>') + ',' + Q2 + 'ω<sup>2</sup><sub>float</sub> = ' + FR('<i>g</i>', '<i>h</i>') + ',' + Q2 + 'ω<sup>2</sup><sub>U-tube</sub> = ' + FR('2<i>g</i>', '<i>L</i>'),
        x: {
          q: 'Water fills 0.60 m of a narrow U-tube, measured along the tube. Find the period of small oscillations. Then find the period of a wooden cylinder floating upright with 12 cm of its length under water.',
          s: [
            'For the U-tube, T = 2π√(L/2g) = 2π√(0.60 ÷ 19.62) = 1.10 s.',
            'For the float, T = 2π√(h/g) = 2π√(0.12 ÷ 9.81) = 0.695 s.',
            'Neither answer depends on the density of the liquid or the size of the tube.'
          ],
          a: '1.10 s and 0.695 s'
        }
      },
      {
        h: 'Coupled oscillators: normal modes and beats',
        p: [
          'Join two identical pendulums with a weak spring. There are two special patterns, called normal modes, in which both move with the same frequency for ever. In the first, they swing in step, the spring never stretches, and ω₁² = g/L. In the second, they swing in opposite directions, each end of the spring moves, the spring stretches by twice each displacement, and ω₂² = g/L + 2k/m.',
          'Any other motion is a sum of the two modes. Start one pendulum and hold the other still: the two modes begin in step but drift apart in phase, so the motion moves completely to the second pendulum and then back. The energy swaps over in a time π/(ω₂ − ω₁). These are beats between the modes.'
        ],
        f: 'ω<sub>1</sub><sup>2</sup> = ' + FR('<i>g</i>', '<i>L</i>') + ',' + Q2 + 'ω<sub>2</sub><sup>2</sup> = ' + FR('<i>g</i>', '<i>L</i>') + ' + ' + FR('2<i>k</i>', '<i>m</i>') + ',' + Q2 + '<i>t</i><sub>swap</sub> = ' + FR('π', 'ω<sub>2</sub> − ω<sub>1</sub>'),
        x: {
          q: 'Two pendulums, each 1.00 m long with a 0.50 kg bob, are joined by a spring of stiffness 0.20 N/m. One is pulled aside and released while the other is held still and released at the same moment. How long until the first pendulum is momentarily almost still?',
          s: [
            'ω₁ = √(9.81 ÷ 1.00) = 3.132 rad/s.',
            'ω₂ = √(9.81 + 2 × 0.20 ÷ 0.50) = √10.61 = 3.257 rad/s.',
            'The difference is 0.125 rad/s, so all the motion has moved across after π ÷ 0.125 = 25.1 s.'
          ],
          a: 'About 25.1 s'
        }
      },
      {
        h: 'Damping and the quality factor',
        p: [
          'A drag force −bv makes the amplitude die away as e^(−bt/2m) and the energy as e^(−bt/m), twice as fast. The energy time constant is τ = m/b.',
          'The quality factor Q = ω₀τ measures how many radians of oscillation happen while the energy falls by a factor of e. Equivalently, Q is 2π times the energy stored divided by the energy lost in one cycle. A high Q means a long ring and a sharp resonance peak, whose width is about ω₀/Q.',
          'For light damping the frequency hardly changes, and the amplitude falls by a factor e^(−π/Q) every cycle.'
        ],
        f: '<i>Q</i> = ω<sub>0</sub>τ = ' + FR('<i>m</i>ω<sub>0</sub>', '<i>b</i>') + ' = 2π' + FR('<i>E</i><sub>stored</sub>', '<i>E</i><sub>lost per cycle</sub>'),
        x: {
          q: 'A tuning fork rings at 440 Hz, and the amplitude of its sound halves in 8.0 s. Estimate its quality factor.',
          s: [
            'The amplitude goes as e^(−t/2τ), so halving takes t = 2τ ln 2. That gives τ = 8.0 ÷ (2 × 0.693) = 5.77 s.',
            'ω₀ = 2π × 440 = 2760 rad/s.',
            'Q = ω₀τ = 2760 × 5.77 = 1.60 × 10⁴.'
          ],
          a: 'Q ≈ 1.60 × 10⁴'
        }
      }
    ],
    qs: [
      {
        q: 'A particle sits at the minimum of the potential U(x) = cx⁴, where c is positive. What can you say about its small oscillations?',
        o: ['They are simple harmonic with ω² = 12c/m', 'They are not simple harmonic: U″ is zero at the minimum, so the period depends on the amplitude', 'There are none, because the equilibrium is unstable', 'They are simple harmonic with ω² = 4c/m'],
        a: 1,
        w: ['12cx² is U″ at x, not at the minimum, where it is zero.', '', 'The point is a minimum, so a displaced particle is pushed back: it is stable.', 'This is not the curvature at the minimum, which is zero.'],
        e: 'The recipe ω² = U″(x₀)/m needs a non-zero curvature. Here U″(0) = 0, so the well is flatter than any parabola. The particle still oscillates, but the period grows as the amplitude shrinks.'
      },
      {
        q: 'A mass hangs from two identical springs joined end to end. Compared with the same mass on one of the springs, its period is',
        o: ['half as long', '√2 times longer', 'twice as long', '1/√2 times as long'],
        a: 1,
        w: ['That would need the stiffness to be four times larger.', '', 'That would need the stiffness to be four times smaller.', 'That is the result for two springs side by side, in parallel.'],
        e: 'In series, each spring carries the full force and stretches as much as one spring alone would, so the total stretch doubles and the stiffness halves. T ∝ 1/√k, so T rises by √2.'
      },
      {
        q: 'A thin ring of radius R hangs on a nail and swings in its own plane. Its period of small oscillations is the same as that of a simple pendulum of length',
        o: ['R', '2R', '3R/2', 'R/2'],
        a: 1,
        w: ['That ignores the ring’s own moment of inertia about its centre.', '', '3R/2 belongs to a uniform disc pivoted at its edge.', 'The equivalent length is never shorter than the distance to the centre of mass.'],
        e: 'About the nail, I = mR² + mR² = 2mR² by the parallel axis theorem, and d = R. The equivalent length I/(md) is 2R, the ring’s diameter.'
      },
      {
        q: 'Two identical pendulums are joined by a spring. In the mode where they swing exactly in step, the frequency',
        o: ['is larger than for a single pendulum, because the spring adds stiffness', 'is smaller than for a single pendulum', 'equals that of a single pendulum, because the spring never changes length', 'depends on the amplitude'],
        a: 2,
        w: ['The spring adds stiffness only when it stretches, which happens in the other mode.', 'Nothing in the in-phase mode slows the pendulums down.', '', 'For small swings, both mode frequencies are independent of amplitude.'],
        e: 'In the in-phase mode both ends of the spring move together, so it stays at its natural length and exerts no force. Each pendulum swings as if alone, with ω² = g/L.'
      }
    ]
  },
  lesson: {
    big: 'Almost everything that sits still can also wobble. Molecules, bridges, floating ships and planets in their orbits all oscillate about their equilibria, and one idea, the curvature of the potential energy, gives the frequency of all of them. Olympiad problems love this because the answer comes quickly once you see the hidden spring.',
    sec: [
      {
        h: 'The potential well and its curvature',
        p: [
          'If a system can be described by one coordinate x and its potential energy U(x), equilibrium is where U′(x) = 0. Near that point, Taylor’s theorem says the energy rises as ½U″(x₀)(x − x₀)², so the restoring force is −U″(x₀)(x − x₀). That is Hooke’s law with k = U″(x₀).',
          'So the small-oscillation frequency is ω² = U″(x₀)/m. Stable equilibria have U″ positive; unstable ones have U″ negative, and the motion then grows exponentially instead of oscillating. If U″ is zero, as for U = cx⁴, the motion is not simple harmonic at all.'
        ],
        eq: 'ω<sup>2</sup> = ' + FR('<i>U</i>″(<i>x</i><sub>0</sub>)', '<i>m</i>'),
        box: 'For a coordinate that is an angle, replace the mass by the moment of inertia: ω² = U″(θ₀)/I.'
      },
      {
        h: 'The energy method',
        p: [
          'For a system with several connected moving parts, write the total kinetic energy in terms of one velocity, ẋ, and the total potential energy in terms of one displacement, x. If you get ½Mẋ² + ½Kx² after dropping constants and higher powers, then ω² = K/M immediately.',
          'This is the fastest route for pulleys, rolling bodies and levers. For example, a spring of mass m_s carrying a mass m has an effective mass m + m_s/3, because the coils near the fixed end hardly move.'
        ],
        box: 'A constant force, such as gravity on a mass on a vertical spring, only moves the equilibrium point. It never changes the frequency.'
      },
      {
        h: 'Physical pendulums and rolling',
        p: [
          'A rigid body pivoted a distance d from its centre of mass has U = mgd(1 − cos θ), so U″(0) = mgd, and the kinetic energy is ½Iθ̇² about the pivot. Then ω² = mgd/I. Use the parallel axis theorem, I = I_cm + md², to get I.',
          'For a ball of radius r rolling without slipping inside a bowl of radius R, the centre moves on a circle of radius R − r. Rolling links the spin to the speed of the centre, so the kinetic energy is ½m(1 + I_cm/mr²)v². For a solid sphere this is 7/5 of the sliding value, so ω² = 5g/(7(R − r)).'
        ],
        eq: 'ω<sup>2</sup> = ' + FR('<i>m</i><i>g</i><i>d</i>', '<i>I</i><sub>cm</sub> + <i>m</i><i>d</i><sup>2</sup>')
      },
      {
        h: 'Fluids that oscillate',
        p: [
          'A floating body of uniform cross-section A pushed down by y feels an extra buoyant force ρgAy upwards, so its stiffness is ρgA. Using the floating condition m = ρAh gives ω² = g/h, where h is how deep it sits.',
          'Liquid in a U-tube of total column length L displaced by y on one side has a height difference 2y between the two surfaces. The unbalanced weight 2ρgAy accelerates the whole column of mass ρAL, so ω² = 2g/L. Density and cross-section cancel.'
        ],
        warn: 'These are first estimates. A real floating body drags some water with it, which adds mass and lengthens the period, and the moving water makes waves that carry energy away.'
      },
      {
        h: 'Coupled oscillators and normal modes',
        p: [
          'Two identical oscillators joined by a coupling spring have two normal modes. In each mode every part moves at the same frequency. The symmetric mode leaves the coupling spring unstretched. The antisymmetric mode stretches it by twice each displacement, so each mass feels an extra force 2kx and ω₂² = ω₁² + 2k/m.',
          'Exciting one oscillator alone excites both modes equally. Their sum, cos ω₁t + cos ω₂t, equals 2 cos(½Δω t) cos(ω̄t): a fast oscillation inside a slow envelope. The energy flows completely to the other oscillator in a time π/Δω, and back again.'
        ],
        eq: '<i>x</i><sub>A</sub> = <i>A</i>' + UP('cos') + FR('Δω<i>t</i>', '2') + UP('cos') + 'ω̄<i>t</i>,' + Q2 + '<i>x</i><sub>B</sub> = <i>A</i>' + UP('sin') + FR('Δω<i>t</i>', '2') + UP('sin') + 'ω̄<i>t</i>'
      },
      {
        h: 'Damping and the quality factor',
        p: [
          'With a drag force −bv, the equation of motion is mẍ + bẋ + kx = 0. For light damping the solution is a cosine inside a decaying envelope e^(−bt/2m), and the energy, which goes as amplitude squared, decays as e^(−bt/m).',
          'The quality factor is Q = mω₀/b. It tells you three things at once: the energy falls by a factor e in Q/2π cycles; Q is 2π times the energy stored over the energy lost per cycle; and when driven, the resonance peak has a width of about ω₀/Q. Car suspensions have a Q near ½, guitar strings a few thousand, quartz crystals about a million.'
        ],
        eq: '<i>x</i> = <i>A</i><i>e</i><sup>−<i>b</i><i>t</i>/2<i>m</i></sup>' + UP('cos') + 'ω<i>t</i>,' + Q2 + '<i>Q</i> = ' + FR('<i>m</i>ω<sub>0</sub>', '<i>b</i>')
      }
    ],
    derive: [
      { say: 'A solid ball of mass m and radius r rolls without slipping inside a bowl of radius R. Describe its position by the angle θ of its centre from the lowest point.', eq: '<i>s</i> = (<i>R</i> − <i>r</i>)θ', why: 'The centre moves on a circle of radius R − r.' },
      { say: 'The potential energy is set by the height of the centre, which is (R − r)(1 − cos θ) above its lowest point.', eq: '<i>U</i> = <i>m</i><i>g</i>(<i>R</i> − <i>r</i>)(1 − ' + UP('cos') + 'θ) ≈ ' + FR('1', '2') + '<i>m</i><i>g</i>(<i>R</i> − <i>r</i>)θ<sup>2</sup>', why: 'For small angles, 1 − cos θ ≈ θ²/2.' },
      { say: 'The centre moves at speed v = (R − r)θ̇, and rolling without slipping means the ball spins at v/r.', eq: '<i>v</i> = (<i>R</i> − <i>r</i>)θ̇,' + Q2 + 'ω<sub>spin</sub> = ' + FR('<i>v</i>', '<i>r</i>') },
      { say: 'The kinetic energy is the translational part plus the spin part, with I = 2mr²/5 for a solid sphere.', eq: '<i>K</i> = ' + FR('1', '2') + '<i>m</i><i>v</i><sup>2</sup> + ' + FR('1', '2') + '·' + FR('2', '5') + '<i>m</i><i>r</i><sup>2</sup>·' + FR('<i>v</i><sup>2</sup>', '<i>r</i><sup>2</sup>') + ' = ' + FR('1', '2') + '·' + FR('7', '5') + '<i>m</i>(<i>R</i> − <i>r</i>)<sup>2</sup>θ̇<sup>2</sup>', why: 'The radius of the ball cancels from the spin energy.' },
      { say: 'Compare with ½Mθ̇² + ½Kθ²: the effective inertia is (7/5)m(R − r)² and the effective stiffness is mg(R − r).', eq: 'ω<sup>2</sup> = ' + FR('<i>m</i><i>g</i>(<i>R</i> − <i>r</i>)', FR('7', '5') + '<i>m</i>(<i>R</i> − <i>r</i>)<sup>2</sup>') + ' = ' + FR('5<i>g</i>', '7(<i>R</i> − <i>r</i>)') },
      { say: 'So the period is longer than for a sliding bead by a factor of the square root of seven fifths, about 1.18.', eq: '<i>T</i> = 2π' + SQ(FR('7(<i>R</i> − <i>r</i>)', '5<i>g</i>')), why: 'Part of the energy is locked in the spin, so the ball moves more slowly for the same height.' }
    ],
    keys: [
      'Near a stable equilibrium every system is a spring of stiffness ' + M('<i>U</i>″(<i>x</i><sub>0</sub>)') + ', so ' + M('ω<sup>2</sup> = <i>U</i>″(<i>x</i><sub>0</sub>)/<i>m</i>') + '.',
      'Energy method: write ' + M('<i>E</i> = ½<i>M</i><i>ẋ</i><sup>2</sup> + ½<i>K</i><i>x</i><sup>2</sup>') + ' and read off ' + M('ω<sup>2</sup> = <i>K</i>/<i>M</i>') + '. Pulleys add ' + M('<i>I</i>/<i>r</i><sup>2</sup>') + ' to the mass.',
      'Physical pendulum: ' + M('<i>T</i> = 2π' + SQ('<i>I</i>/<i>m</i><i>g</i><i>d</i>')) + '. Solid ball rolling in a bowl: ' + M('ω<sup>2</sup> = 5<i>g</i>/7(<i>R</i> − <i>r</i>)') + '.',
      'Parallel springs add stiffness; series springs add 1/k. A float has ' + M('ω<sup>2</sup> = <i>g</i>/<i>h</i>') + '; a U-tube has ' + M('ω<sup>2</sup> = 2<i>g</i>/<i>L</i>') + '.',
      'Coupled identical oscillators have an in-step mode at the single frequency and an opposite mode at ' + M('ω<sub>2</sub><sup>2</sup> = ω<sub>1</sub><sup>2</sup> + 2<i>k</i>/<i>m</i>') + '; energy swaps in ' + M('π/Δω') + '.',
      'Damping: amplitude decays as ' + M('<i>e</i><sup>−<i>b</i><i>t</i>/2<i>m</i></sup>') + ', energy twice as fast, and ' + M('<i>Q</i> = <i>m</i>ω<sub>0</sub>/<i>b</i>') + '.'
    ],
    worked: [
      {
        q: 'A 0.10 kg bead slides on a smooth horizontal straight wire. It is tied to a spring of stiffness 50 N/m and natural length 0.20 m, whose other end is fixed 0.30 m from the wire. Find the period of small oscillations of the bead along the wire.',
        steps: [
          'Let x be the distance of the bead along the wire from the point nearest the fixed end. The spring length is √(d² + x²) with d = 0.30 m.',
          'The potential energy is U = ½k(√(d² + x²) − l₀)². Expand for small x: √(d² + x²) ≈ d + x²/2d, so U ≈ ½k(d − l₀)² + ½k(d − l₀)x²/d, dropping the x⁴ term.',
          'So the effective stiffness is K = k(1 − l₀/d) = 50 × (1 − 0.20/0.30) = 16.7 N/m. It is the tension in the spring divided by d.',
          'ω² = K/m = 16.7 ÷ 0.10 = 167 s⁻², so ω = 12.9 rad/s and T = 2π/ω = 0.487 s.'
        ],
        ans: 'T = 0.487 s. If the spring were not stretched at all (l₀ = d), there would be no restoring force to first order.'
      },
      {
        q: 'A uniform disc of radius 0.20 m hangs from a nail through a small hole at its edge and swings in its own plane. Find the period. Where should the hole be drilled to make the period as short as possible, and what is that period?',
        steps: [
          'About the edge, I = ½mR² + mR² = 1.5mR², and d = R, so the equivalent length is I/(md) = 1.5R = 0.30 m.',
          'T = 2π√(0.30 ÷ 9.81) = 1.10 s.',
          'With the hole a distance d from the centre, the equivalent length is R²/(2d) + d. Differentiating, this is smallest when d² = R²/2, so d = R/√2 = 0.141 m.',
          'There the equivalent length is √2 R = 0.283 m, so T = 2π√(0.283 ÷ 9.81) = 1.07 s.'
        ],
        ans: '1.10 s; a hole 0.141 m from the centre gives the shortest period, 1.07 s.'
      },
      {
        q: 'A pendulum’s amplitude falls from 10.0° to 5.0° in 140 complete oscillations. Find its quality factor and the fraction of its energy lost in each cycle.',
        steps: [
          'For light damping the amplitude falls by a factor e^(−π/Q) each cycle, so after N cycles it has fallen by e^(−Nπ/Q).',
          'Halving in 140 cycles means 140π/Q = ln 2, so Q = 140π ÷ 0.693 = 635.',
          'The fraction of energy lost per cycle is 2π/Q = 2π ÷ 635 = 0.0099, just under 1%.'
        ],
        ans: 'Q ≈ 635; about 0.99% of the energy is lost per cycle.'
      }
    ],
    mistakes: [
      ['Using U″ at the wrong point, or using U′ instead of U″.', 'First solve U′(x₀) = 0 for the equilibrium, then evaluate the second derivative there.'],
      ['Including gravity in the stiffness of a vertical spring.', 'A constant force only shifts the equilibrium point. The stiffness, and so the frequency, are unchanged.'],
      ['Forgetting the rotational kinetic energy of a pulley or a rolling ball.', 'Every moving part adds to the effective mass: a pulley adds I/r², and rolling multiplies the mass by 1 + I/(mr²).'],
      ['Saying the coupling spring stretches by x in the opposite mode.', 'Both ends move, in opposite directions, so it stretches by 2x and each mass feels 2kx.'],
      ['Using the amplitude decay rate as the energy decay rate.', 'Energy goes as amplitude squared, so it decays twice as fast: e^(−bt/m) against e^(−bt/2m).']
    ],
    exam: [
      {
        q: 'Two identical trolleys, each of mass 0.40 kg, sit on a level air track. Each is joined to the nearer end wall by a spring of stiffness 20 N/m, and they are joined to each other by a spring of stiffness 5.0 N/m. All springs are at their natural lengths at equilibrium. (a) Find the frequencies of the two normal modes. (b) Trolley A is pulled 4.0 cm towards its wall and released at the same moment as B, which starts at rest at equilibrium. Write the displacement of each trolley as a function of time. (c) Find the time at which trolley A first comes almost to rest. (d) Describe what happens to the energy.',
        m: 10,
        sol: [
          '(a) In the in-step mode the middle spring keeps its length, so ω₁ = √(k/m) = √(20 ÷ 0.40) = 7.07 rad/s, which is 1.13 Hz.',
          'In the opposite mode the middle spring stretches by 2x, so ω₂ = √((k + 2k′)/m) = √(30 ÷ 0.40) = 8.66 rad/s, which is 1.38 Hz.',
          '(b) The starting state, A at 4.0 cm and B at 0, is the sum of the two modes with amplitude 2.0 cm each, both starting from rest.',
          'So x_A = 2.0 cos ω₁t + 2.0 cos ω₂t and x_B = 2.0 cos ω₁t − 2.0 cos ω₂t, in centimetres, taking displacements in the same direction as positive.',
          'Using the sum-to-product rule, x_A = 4.0 cos(½Δω t) cos(ω̄t) and x_B = 4.0 sin(½Δω t) sin(ω̄t), with Δω = 1.59 rad/s and ω̄ = 7.87 rad/s.',
          '(c) A’s envelope 4.0 cos(½Δω t) first reaches zero when ½Δω t = π/2, so t = π/Δω = π ÷ 1.589 = 1.98 s.',
          '(d) The energy flows through the middle spring from A to B. At 1.98 s nearly all of it is in B, and then it flows back. The pattern repeats every 3.95 s.',
          'Because the coupling is not very weak here, the fast oscillation only does about two and a half cycles in each swap.'
        ]
      },
      {
        q: 'A test tube of mass 30 g, loaded with sand, floats upright in water of density 1000 kg/m³. Its outside cross-sectional area is 2.0 cm². (a) How deep does it float? (b) It is pushed down slightly and released. Find the period of its bobbing. (c) Find the depth and period in sea water of density 1030 kg/m³. (d) State two effects that make the measured period differ from your answer.',
        m: 8,
        sol: [
          '(a) Floating means the weight equals the buoyant force: m = ρAh, so h = 0.030 ÷ (1000 × 2.0 × 10⁻⁴) = 0.150 m.',
          '(b) Pushing it down by y adds a force ρgAy, so the stiffness is ρgA = 1.96 N/m. T = 2π√(m/ρgA) = 2π√(h/g) = 2π√(0.150 ÷ 9.81) = 0.777 s.',
          '(c) In sea water h = 0.030 ÷ (1030 × 2.0 × 10⁻⁴) = 0.146 m, and T = 2π√(0.146 ÷ 9.81) = 0.766 s.',
          'The tube floats higher in the denser water, so it is stiffer for the same mass and bobs slightly faster.',
          '(d) Water around the tube moves with it, adding to the moving mass and making the period longer.',
          'Viscous drag and the waves it makes remove energy, so the motion is damped. For light damping this changes the period only very slightly, but the amplitude dies away.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'A particle of mass m sits at a stable equilibrium x₀ of a potential U(x). The angular frequency of its small oscillations is', o: ['√(U(x₀)/m)', '√(U′(x₀)/m)', '√(U″(x₀)/m)', '√(m/U″(x₀))'], k: 2, w: 'Near x₀ the energy is ½U″(x₀)(x − x₀)², a spring of stiffness U″(x₀). U′(x₀) is zero at any equilibrium.' },
    { t: 'mc', d: 1, q: 'A mass m hangs from two identical springs of stiffness k connected one below the other. What is the period of its vertical oscillations?', o: ['2π√(m/2k)', '2π√(m/k)', '2π√(2m/k)', '4π√(m/k)'], k: 2, w: 'In series the stiffnesses combine as 1/k_eff = 1/k + 1/k, so k_eff = k/2 and T = 2π√(2m/k).' },
    { t: 'mc', d: 2, q: 'A uniform rod of length L swings about a horizontal axis through one end. Its period equals that of a simple pendulum of length', o: ['L/2', '2L/3', 'L', '3L/2'], k: 1, w: 'I = mL²/3 about the end and d = L/2, so the equivalent length is I/(md) = 2L/3.' },
    { t: 'mc', d: 3, q: 'An oscillator of natural frequency 50 Hz has a quality factor of 200. How long does its stored energy take to fall to 1/e of its starting value?', o: ['0.32 s', '0.64 s', '1.3 s', '4.0 s'], k: 1, w: 'The energy time constant is τ = Q/ω₀ = 200 ÷ (2π × 50) = 0.64 s. The amplitude falls to 1/e in twice this time.' },
    { t: 'sq', d: 1, q: 'Mercury fills a total length of 0.40 m of a narrow glass U-tube. The mercury is disturbed and oscillates.', p: [
      { q: 'Calculate the period of small oscillations.', m: 2, ms: ['M1 ω² = 2g/L, or T = 2π√(L/2g)', 'A1 T = 0.897 s'], n: [0.8971], u: 's' },
      { q: 'Explain why the period would be the same if the mercury were replaced by water filling the same length of tube.', m: 2, ms: ['B1 the restoring force is the weight of the unbalanced column, which is proportional to the density', 'B1 the mass being moved is also proportional to the density, so the density cancels'] }
    ] },
    { t: 'sq', d: 2, q: 'In an optical trap, an atom of mass 1.44 × 10⁻²⁵ kg moves along x in the potential U(x) = −U₀ exp(−2x²/w²), where U₀ = 1.38 × 10⁻²⁶ J and w = 50 μm.', p: [
      { q: 'Show that the effective spring constant at the centre is 4U₀/w², and calculate it.', m: 2, ms: ['M1 expanding, U ≈ −U₀ + 2U₀x²/w², so k = U″(0) = 4U₀/w²', 'A1 k = 2.21 × 10⁻¹⁷ N/m'], n: [2.208e-17], u: 'N/m' },
      { q: 'Calculate the frequency of small oscillations of the atom.', m: 2, ms: ['M1 ω = √(k/m) = 1.24 × 10⁴ rad/s', 'A1 f = ω/2π = 1.97 × 10³ Hz'], n: [1970.8], u: 'Hz' },
      { q: 'Atoms that are hotter oscillate with larger amplitudes. Explain whether their frequency is higher or lower.', m: 2, ms: ['B1 further from the centre the potential well flattens, so the curvature is smaller than at the centre', 'B1 the restoring force grows less than in proportion to x, so the frequency is lower'] }
    ] },
    { t: 'sq', d: 2, q: 'A uniform metre rule swings in a vertical plane about a horizontal pin through its 10 cm mark.', p: [
      { q: 'Calculate the length of the simple pendulum that has the same period.', m: 3, ms: ['C1 d = 0.40 m from the centre of mass', 'M1 I = mL²/12 + md², equivalent length I/(md)', 'A1 0.608 m'], n: [0.60833], u: 'm' },
      { q: 'Calculate the period of small oscillations.', m: 1, ms: ['A1 T = 2π√(0.608/9.81) = 1.56 s'], n: [1.5646], u: 's' },
      { q: 'Find the distance from the centre of the rule at which the pin gives the shortest period.', m: 2, ms: ['M1 minimise L²/(12d) + d, giving d² = L²/12', 'A1 d = 0.289 m'], n: [0.28868], u: 'm' }
    ] },
    { t: 'sq', d: 2, q: 'A solid marble of radius 1.0 cm rolls without slipping near the bottom of a spherical bowl of radius 30 cm.', p: [
      { q: 'Calculate the period of its small oscillations.', m: 3, ms: ['C1 the centre moves on a circle of radius R − r = 0.29 m', 'M1 ω² = 5g/7(R − r)', 'A1 T = 1.28 s'], n: [1.2782], u: 's' },
      { q: 'The marble is replaced by a thin hollow ball of the same radius, with I = 2mr²/3. Calculate its period.', m: 2, ms: ['M1 kinetic energy factor 1 + 2/3 = 5/3, so ω² = 3g/5(R − r)', 'A1 T = 1.39 s'], n: [1.3947], u: 's' },
      { q: 'Explain why a rolling ball oscillates more slowly than a bead sliding without friction on the same path.', m: 2, ms: ['B1 part of the kinetic energy of the rolling ball is in its rotation', 'B1 so for the same drop in height its centre moves more slowly, which acts like a larger effective mass'] }
    ] },
    { t: 'sq', d: 3, q: 'A 0.25 kg mass on a spring of stiffness 100 N/m moves through a fluid that exerts a drag force −bv with b = 0.050 kg/s.', p: [
      { q: 'Calculate the quality factor of the oscillator.', m: 2, ms: ['M1 ω₀ = √(k/m) = 20 rad/s', 'A1 Q = mω₀/b = 100'], n: [100], u: '' },
      { q: 'Calculate the time for the amplitude to fall to half its starting value.', m: 2, ms: ['M1 amplitude ∝ e^(−bt/2m), so t = 2m ln 2/b', 'A1 t = 6.93 s'], n: [6.9315], u: 's' },
      { q: 'How many complete oscillations does it make in that time?', m: 1, ms: ['A1 N = t ω₀/2π = 22'], n: [22.064], u: '' }
    ] },
    { t: 'sq', d: 3, q: 'Two pendulums, each of length 0.80 m with a bob of mass 0.20 kg, hang side by side and are joined by a light spring of stiffness 0.10 N/m. One bob is displaced and released; the other is released from rest at equilibrium at the same moment.', p: [
      { q: 'Calculate the angular frequencies of the two normal modes.', m: 2, ms: ['B1 in-step mode ω₁ = √(g/L) = 3.50 rad/s', 'B1 opposite mode ω₂ = √(g/L + 2k/m) = 3.64 rad/s'], n: [3.5018, 3.6418], u: 'rad/s' },
      { q: 'Calculate the time after release at which the second pendulum has its largest amplitude.', m: 2, ms: ['M1 t = π/(ω₂ − ω₁)', 'A1 t = 22.4 s'], n: [22.442], u: 's' },
      { q: 'Explain why the frequency of the in-step mode does not depend on the stiffness of the spring.', m: 2, ms: ['B1 in that mode both bobs have the same displacement at all times', 'B1 so the spring never changes length and exerts no force'] }
    ] },
    { t: 'sq', d: 3, q: 'The potential energy of two argon atoms a distance r apart is modelled as U(r) = ε[(r₀/r)¹² − 2(r₀/r)⁶], with ε = 1.65 × 10⁻²¹ J and r₀ = 3.82 × 10⁻¹⁰ m. The mass of an argon atom is 6.63 × 10⁻²⁶ kg.', p: [
      { q: 'Show that the effective spring constant for changes in r near r₀ is 72ε/r₀², and calculate it.', m: 3, ms: ['M1 U′(r₀) = 0, so r₀ is the equilibrium separation', 'M1 U″(r₀) = ε(156 − 84)/r₀² = 72ε/r₀²', 'A1 k = 0.814 N/m'], n: [0.81412], u: 'N/m' },
      { q: 'Both atoms move. Using the reduced mass, calculate the frequency of vibration of the molecule.', m: 3, ms: ['C1 reduced mass μ = m/2 = 3.32 × 10⁻²⁶ kg', 'M1 ω = √(k/μ) = 4.96 × 10¹² rad/s', 'A1 f = 7.89 × 10¹¹ Hz'], n: [7.8872e11], u: 'Hz' }
    ] }
  ]
};
