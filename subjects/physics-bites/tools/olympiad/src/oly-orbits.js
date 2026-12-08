/* Olympiad: orbits and the effective potential (original questions). */
const M = (s) => '<span class="m">' + s + '</span>';
const FR = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
const SQ = (s) => '√<span class="sq">' + s + '</span>';
const Q2 = '<span class="q2"></span>';
const DATA = 'Use G = 6.67 × 10⁻¹¹ N m² kg⁻², the mass of the Earth 5.97 × 10²⁴ kg, its radius 6.37 × 10⁶ m, the mass of the Sun 1.99 × 10³⁰ kg and 1 AU = 1.50 × 10¹¹ m.';

module.exports = {
  index: { s: 'M', t: 'Orbits and the effective potential', d: 'Kepler’s laws from Newton, vis-viva, the effective potential, escape, Hohmann transfers and binary stars.' },
  data: {
    ideas: [
      {
        h: 'Kepler’s third law comes straight from Newton',
        p: [
          'For a circular orbit of radius r about a mass M, gravity provides the centripetal force: GMm/r² = mv²/r. With v = 2πr/T this gives T² = 4π²r³/GM. The orbiting mass cancels, so every satellite at the same radius has the same period.',
          'The same law holds for ellipses if r is replaced by the semi-major axis a, half the longest diameter. Measuring the period and size of any orbit therefore weighs the central body.'
        ],
        f: '<i>T</i><sup>2</sup> = ' + FR('4π<sup>2</sup><i>a</i><sup>3</sup>', '<i>G</i><i>M</i>') + ',' + Q2 + '<i>v</i><sub>circ</sub> = ' + SQ(FR('<i>G</i><i>M</i>', '<i>r</i>')),
        x: {
          q: 'A small moon orbits a planet with semi-major axis 1.80 × 10⁹ m and period 16.7 days. Find the mass of the planet, using G = 6.67 × 10⁻¹¹ N m² kg⁻².',
          s: [
            'Convert the period to seconds: T = 16.7 × 86 400 = 1.443 × 10⁶ s.',
            'Rearrange Kepler’s third law: M = 4π²a³/(GT²).',
            'M = 4π² × (1.80 × 10⁹)³ ÷ (6.67 × 10⁻¹¹ × (1.443 × 10⁶)²) = 1.66 × 10²⁷ kg.'
          ],
          a: '1.66 × 10²⁷ kg'
        }
      },
      {
        h: 'Two things never change: angular momentum and energy',
        p: [
          'Gravity always points at the central body, so it exerts no torque about it, and the angular momentum L = mrv⊥ stays constant. This is Kepler’s second law: the line to the planet sweeps out equal areas in equal times, because the rate of sweeping is L/2m.',
          'Gravity is also conservative, so ½mv² − GMm/r stays constant. At the nearest point, the periapsis, and the furthest point, the apoapsis, the velocity is at right angles to the radius. Writing both laws at those two points gives two equations, which is enough to find both speeds.'
        ],
        f: '<i>r</i><sub>p</sub><i>v</i><sub>p</sub> = <i>r</i><sub>a</sub><i>v</i><sub>a</sub>,' + Q2 + '<i>v</i><sub>p</sub><sup>2</sup> = ' + FR('2<i>G</i><i>M</i><i>r</i><sub>a</sub>', '<i>r</i><sub>p</sub>(<i>r</i><sub>p</sub> + <i>r</i><sub>a</sub>)'),
        x: {
          q: 'A satellite’s orbit takes it from 7.00 × 10⁶ m to 4.20 × 10⁷ m from the centre of the Earth. Find its speed at both ends of the orbit. Take GM for the Earth as 3.98 × 10¹⁴ m³ s⁻².',
          s: [
            'Using the formula for the periapsis speed, v_p² = 2 × 3.98 × 10¹⁴ × 4.20 × 10⁷ ÷ (7.00 × 10⁶ × 4.90 × 10⁷).',
            'So v_p = 9.87 km/s.',
            'Angular momentum then gives v_a = v_p × r_p/r_a = 9.87 ÷ 6 = 1.65 km/s.'
          ],
          a: '9.87 km/s nearest the Earth; 1.65 km/s furthest away'
        }
      },
      {
        h: 'Vis-viva: the speed anywhere on an ellipse',
        p: [
          'Combining the two conservation laws shows that the total energy of an orbit depends only on its semi-major axis: E = −GMm/2a. For a circle this is half the potential energy, and equal to minus the kinetic energy.',
          'Equating ½mv² − GMm/r to −GMm/2a gives the vis-viva equation for the speed at any distance r. It is the fastest tool in orbital mechanics, because you never need to know the shape of the orbit, only its size.'
        ],
        f: '<i>v</i><sup>2</sup> = <i>G</i><i>M</i>' + '(' + FR('2', '<i>r</i>') + ' − ' + FR('1', '<i>a</i>') + '),' + Q2 + '<i>E</i> = −' + FR('<i>G</i><i>M</i><i>m</i>', '2<i>a</i>'),
        x: {
          q: 'For the satellite above, find its speed when it is 2.00 × 10⁷ m from the centre of the Earth, and its period.',
          s: [
            'The semi-major axis is a = (7.00 × 10⁶ + 4.20 × 10⁷) ÷ 2 = 2.45 × 10⁷ m.',
            'v² = 3.98 × 10¹⁴ × (2 ÷ 2.00 × 10⁷ − 1 ÷ 2.45 × 10⁷) = 2.36 × 10⁷ m²/s², so v = 4.85 km/s.',
            'T = 2π√(a³/GM) = 3.82 × 10⁴ s, about 10.6 hours.'
          ],
          a: '4.85 km/s; 10.6 hours'
        }
      },
      {
        h: 'The effective potential, turning points and escape',
        p: [
          'Split the kinetic energy into a radial part ½mṙ² and a sideways part. Because L is fixed, the sideways part is L²/2mr², which depends only on r. Adding it to the gravitational potential energy gives an effective potential for a one-dimensional problem in r.',
          'The radial motion can only happen where E is above U_eff. Where they are equal, ṙ = 0 and the body turns round: these are the periapsis and apoapsis. The minimum of U_eff is a circular orbit. If E is negative the orbit is bound, an ellipse. If E is zero or positive it escapes, on a parabola or hyperbola. So the escape speed at distance r is √(2GM/r), which is √2 times the circular orbit speed there.'
        ],
        f: '<i>U</i><sub>eff</sub>(<i>r</i>) = ' + FR('<i>L</i><sup>2</sup>', '2<i>m</i><i>r</i><sup>2</sup>') + ' − ' + FR('<i>G</i><i>M</i><i>m</i>', '<i>r</i>') + ',' + Q2 + '<i>v</i><sub>esc</sub> = ' + SQ(FR('2<i>G</i><i>M</i>', '<i>r</i>')),
        x: {
          q: 'The Earth orbits the Sun at 1.00 AU. How much extra speed must a probe launched from the Earth’s orbit gain, relative to the Earth, to escape from the Sun, if it is launched in the direction of the Earth’s motion? Ignore the Earth’s own gravity.',
          s: [
            'The Earth’s orbital speed is √(GM/r) = √(1.327 × 10²⁰ ÷ 1.50 × 10¹¹) = 29.7 km/s.',
            'The escape speed from the Sun at that distance is √2 times larger, 42.1 km/s.',
            'Launching along the Earth’s motion uses the Earth’s speed for free, so the probe needs only 42.1 − 29.7 = 12.3 km/s more.'
          ],
          a: 'About 12.3 km/s'
        }
      },
      {
        h: 'Hohmann transfers: the cheapest way between circular orbits',
        p: [
          'To move from a circular orbit of radius r₁ to one of radius r₂, fire the engine forwards to enter an ellipse that just touches both circles. Its periapsis is r₁ and its apoapsis is r₂, so its semi-major axis is (r₁ + r₂)/2. Coast half an orbit, then fire again at r₂ to match the circular speed there.',
          'Each speed change Δv is the difference between a vis-viva speed on the ellipse and a circular speed. The journey time is half the period of the transfer ellipse, from Kepler’s third law. For journeys to inner planets, both burns slow the craft down.'
        ],
        f: 'Δ<i>v</i><sub>1</sub> = ' + SQ(FR('<i>G</i><i>M</i>', '<i>r</i><sub>1</sub>')) + '(' + SQ(FR('2<i>r</i><sub>2</sub>', '<i>r</i><sub>1</sub> + <i>r</i><sub>2</sub>')) + ' − 1),' + Q2 + '<i>t</i> = π' + SQ(FR('<i>a</i><sub>t</sub><sup>3</sup>', '<i>G</i><i>M</i>')),
        x: {
          q: 'A probe travels from the Earth’s orbit (1.00 AU) to Mars’s orbit (1.52 AU) on a Hohmann transfer. Find the two speed changes and the journey time. Take GM for the Sun as 1.327 × 10²⁰ m³ s⁻² and treat both orbits as circles.',
          s: [
            'The circular speeds are 29.7 km/s at 1.00 AU and 24.1 km/s at 1.52 AU.',
            'The transfer ellipse has a = 1.26 AU = 1.89 × 10¹¹ m. Vis-viva gives 32.7 km/s at 1.00 AU and 21.5 km/s at 1.52 AU.',
            'So Δv₁ = 32.7 − 29.7 = 2.93 km/s, and Δv₂ = 24.1 − 21.5 = 2.63 km/s.',
            'The journey is half an orbit: t = π√(a³/GM) = 2.24 × 10⁷ s, which is 259 days.'
          ],
          a: '2.93 km/s, then 2.63 km/s; 259 days'
        }
      },
      {
        h: 'Two bodies: reduced mass and binary stars',
        p: [
          'Gravity pulls both bodies, so both move. Each orbits their common centre of mass, on similar ellipses whose sizes are in the inverse ratio of the masses. Their separation follows the same orbit as a single body of reduced mass μ = m₁m₂/(m₁ + m₂) moving about a fixed mass m₁ + m₂.',
          'The result is that Kepler’s third law uses the total mass, with a the semi-major axis of the separation. In units of AU, years and solar masses it becomes simply T² = a³/(m₁ + m₂). That is how astronomers weigh stars.'
        ],
        f: '<i>T</i><sup>2</sup> = ' + FR('4π<sup>2</sup><i>a</i><sup>3</sup>', '<i>G</i>(<i>m</i><sub>1</sub> + <i>m</i><sub>2</sub>)') + ',' + Q2 + 'μ = ' + FR('<i>m</i><sub>1</sub><i>m</i><sub>2</sub>', '<i>m</i><sub>1</sub> + <i>m</i><sub>2</sub>'),
        x: {
          q: 'Two stars orbit each other with a separation of 2.0 AU and a period of 1.5 years. What is their total mass in solar masses?',
          s: [
            'In AU, years and solar masses, T² = a³/M.',
            'M = a³/T² = 2.0³ ÷ 1.5² = 8.0 ÷ 2.25.',
            'M = 3.56 solar masses.'
          ],
          a: '3.56 solar masses'
        }
      }
    ],
    qs: [
      {
        q: 'A comet’s nearest distance from the Sun is 0.50 AU and its furthest is 5.0 AU. What is the ratio of its speed at the nearest point to its speed at the furthest point?',
        o: ['√10', '10', '100', '1/10'],
        a: 1,
        w: ['A square root would come from energy alone; angular momentum gives a direct ratio.', '', 'Speed is inversely proportional to distance at these two points, not to distance squared.', 'This is upside down: the comet is fastest when it is closest.'],
        e: 'At both ends the velocity is at right angles to the radius, so constant angular momentum gives r_p v_p = r_a v_a. The ratio is 5.0/0.50 = 10.'
      },
      {
        q: 'A satellite in a circular orbit has kinetic energy K. What is its total energy?',
        o: ['K', '−K', '−2K', 'zero'],
        a: 1,
        w: ['The potential energy is negative and twice as large as K.', '', '−2K is the potential energy alone.', 'Zero total energy belongs to a body that only just escapes.'],
        e: 'For a circle, ½mv² = GMm/2r, and the potential energy is −GMm/r = −2K. Adding them gives E = −K.'
      },
      {
        q: 'A satellite in a circular orbit fires its engine forwards briefly, increasing its speed. What is its new orbit?',
        o: ['A larger circle', 'An ellipse with the firing point as its furthest point', 'An ellipse with the firing point as its nearest point, and a longer period', 'A smaller circle with a shorter period'],
        a: 2,
        w: ['A second burn would be needed at the far side to make a larger circle.', 'Speeding up makes the satellite too fast for a circle at that point, so it swings outwards from there.', '', 'Adding energy cannot shrink the orbit.'],
        e: 'After the burn the satellite is faster than circular speed, so it climbs away from the firing point, which becomes the periapsis. The energy is higher, so a is larger, and Kepler’s third law gives a longer period.'
      },
      {
        q: 'The period of a binary star system with a fixed separation depends on',
        o: ['only the heavier star’s mass', 'the reduced mass of the pair', 'the total mass of the two stars', 'neither mass'],
        a: 2,
        w: ['The lighter star pulls too, and the heavier star moves in response.', 'The reduced mass cancels: it appears on both sides of the equation of motion.', '', 'Gravity, and so the period, depend on the masses.'],
        e: 'For the separation vector, μa = Gm₁m₂/r², so the acceleration is G(m₁ + m₂)/r². Kepler’s third law therefore contains the total mass.'
      }
    ]
  },
  lesson: {
    big: 'Orbits are where Newton’s mechanics first proved itself, and they still run every space mission. Two conservation laws and one clever trick, the effective potential, turn a hard two-dimensional problem into a one-dimensional one. Olympiad problems use them to find speeds, transfer costs and the masses of stars.',
    sec: [
      {
        h: 'Circular orbits and Kepler’s third law',
        p: [
          'Setting gravity equal to the centripetal force gives v = √(GM/r) and T² = 4π²r³/GM. The orbiting body’s mass cancels, so astronauts float in a space station: they and the station share the same orbit.',
          'A geostationary orbit has a period of one sidereal day, 86 164 s, the time for the Earth to turn once relative to the stars. That fixes its radius at 4.22 × 10⁷ m from the Earth’s centre, about 35 800 km above the equator.'
        ],
        eq: '<i>r</i><sub>geo</sub> = ' + '(' + FR('<i>G</i><i>M</i><i>T</i><sup>2</sup>', '4π<sup>2</sup>') + ')<sup>1/3</sup>'
      },
      {
        h: 'Kepler’s laws and conservation of angular momentum',
        p: [
          'Kepler found three rules: planets move on ellipses with the Sun at one focus; the line from the Sun sweeps out equal areas in equal times; and T² is proportional to a³. The second law is conservation of angular momentum, because the area swept in a time dt is ½r²θ̇ dt and r²θ̇ = L/m is constant.',
          'The first law, the ellipse, needs a full solution of Newton’s equations, but the effective potential below shows why the orbit stays between two fixed distances.'
        ],
        eq: FR('d<i>A</i>', 'd<i>t</i>') + ' = ' + FR('<i>L</i>', '2<i>m</i>') + ' = constant'
      },
      {
        h: 'Energy and the vis-viva equation',
        p: [
          'The total energy of a bound orbit is E = −GMm/2a. It depends only on the semi-major axis, not on how stretched the ellipse is. A satellite that loses energy to air drag therefore drops to a smaller orbit, and there it moves faster: its kinetic energy goes up by as much as its total energy goes down.',
          'The vis-viva equation, v² = GM(2/r − 1/a), gives the speed anywhere on the orbit from the distance alone.'
        ],
        eq: '<i>v</i><sup>2</sup> = <i>G</i><i>M</i>(' + FR('2', '<i>r</i>') + ' − ' + FR('1', '<i>a</i>') + ')',
        box: 'For a circle a = r and vis-viva gives v² = GM/r. At escape, a is infinite and it gives v² = 2GM/r.'
      },
      {
        h: 'The effective potential',
        p: [
          'Write the energy using r and the angle θ: E = ½mṙ² + ½mr²θ̇² − GMm/r. Replace θ̇ by L/mr², which is allowed because L is constant. The energy becomes ½mṙ² + U_eff(r), with U_eff = L²/2mr² − GMm/r.',
          'The first term is a centrifugal barrier: it rises steeply at small r and stops the body falling in. Sketch U_eff and draw a horizontal line at E. Where the line is above the curve the body can be; where they cross it turns round. A line at the minimum gives a circle; a line below zero gives an ellipse between two turning points; a line at or above zero gives an open orbit.'
        ],
        eq: '<i>E</i> = ' + FR('1', '2') + '<i>m</i><i>ṙ</i><sup>2</sup> + ' + FR('<i>L</i><sup>2</sup>', '2<i>m</i><i>r</i><sup>2</sup>') + ' − ' + FR('<i>G</i><i>M</i><i>m</i>', '<i>r</i>'),
        box: 'At a turning point ṙ = 0, so E = L²/2mr² − GMm/r. Multiplying by r² gives a quadratic in r whose two roots are the nearest and furthest distances.'
      },
      {
        h: 'Hohmann transfer orbits',
        p: [
          'The transfer ellipse touches the inner circle at its periapsis and the outer circle at its apoapsis. Two short burns, one at each end, change the speed by Δv₁ and Δv₂, and the craft coasts for half the transfer period in between.',
          'For a trip outwards, the craft speeds up at r₁ and speeds up again at r₂. For a trip inwards, both burns slow it down. Launch windows exist because the target planet must arrive at the meeting point at the same time as the craft.'
        ],
        warn: 'The Δv values here are measured relative to the circular orbits around the Sun. A real launch from the Earth must also climb out of the Earth’s own gravity well first.'
      },
      {
        h: 'Two bodies and the reduced mass',
        p: [
          'Two bodies under their mutual gravity both orbit their centre of mass. Distances from it are in the ratio r₁/r₂ = m₂/m₁, and so are their speeds. The separation r = r₁ + r₂ obeys μr̈ = −Gm₁m₂/r², which is the one-body problem with central mass m₁ + m₂.',
          'So the period depends on the total mass. The Earth and Moon orbit a point 4670 km from the Earth’s centre, still inside the Earth, and the Earth wobbles around it once a month.'
        ],
        eq: '<i>m</i><sub>1</sub><i>r</i><sub>1</sub> = <i>m</i><sub>2</sub><i>r</i><sub>2</sub>,' + Q2 + '<i>T</i><sup>2</sup> = ' + FR('4π<sup>2</sup><i>a</i><sup>3</sup>', '<i>G</i>(<i>m</i><sub>1</sub> + <i>m</i><sub>2</sub>)')
      }
    ],
    derive: [
      { say: 'At the nearest and furthest points of an ellipse, the velocity is at right angles to the radius, so angular momentum conservation is simple.', eq: '<i>r</i><sub>p</sub><i>v</i><sub>p</sub> = <i>r</i><sub>a</sub><i>v</i><sub>a</sub>' },
      { say: 'Energy is conserved between the same two points. Divide through by the mass m.', eq: FR('1', '2') + '<i>v</i><sub>p</sub><sup>2</sup> − ' + FR('<i>G</i><i>M</i>', '<i>r</i><sub>p</sub>') + ' = ' + FR('1', '2') + '<i>v</i><sub>a</sub><sup>2</sup> − ' + FR('<i>G</i><i>M</i>', '<i>r</i><sub>a</sub>') },
      { say: 'Substitute v_a = v_p r_p/r_a and solve for the periapsis speed.', eq: '<i>v</i><sub>p</sub><sup>2</sup> = ' + FR('2<i>G</i><i>M</i><i>r</i><sub>a</sub>', '<i>r</i><sub>p</sub>(<i>r</i><sub>p</sub> + <i>r</i><sub>a</sub>)'), why: 'The factor (1 − r_p²/r_a²) on the left and 2GM(1/r_p − 1/r_a) on the right share the factor (r_a − r_p).' },
      { say: 'Put this back into the energy per unit mass at the periapsis. Using r_p + r_a = 2a, it simplifies beautifully.', eq: FR('<i>E</i>', '<i>m</i>') + ' = ' + FR('<i>G</i><i>M</i><i>r</i><sub>a</sub>', '<i>r</i><sub>p</sub>(<i>r</i><sub>p</sub> + <i>r</i><sub>a</sub>)') + ' − ' + FR('<i>G</i><i>M</i>', '<i>r</i><sub>p</sub>') + ' = −' + FR('<i>G</i><i>M</i>', '<i>r</i><sub>p</sub> + <i>r</i><sub>a</sub>') + ' = −' + FR('<i>G</i><i>M</i>', '2<i>a</i>') },
      { say: 'The energy is the same everywhere on the orbit, so at any distance r the speed satisfies one equation: the vis-viva equation.', eq: FR('1', '2') + '<i>v</i><sup>2</sup> − ' + FR('<i>G</i><i>M</i>', '<i>r</i>') + ' = −' + FR('<i>G</i><i>M</i>', '2<i>a</i>') + Q2 + '⇒' + Q2 + '<i>v</i><sup>2</sup> = <i>G</i><i>M</i>(' + FR('2', '<i>r</i>') + ' − ' + FR('1', '<i>a</i>') + ')', why: 'Only the size of the orbit matters for the energy; its shape only decides where the speed changes.' }
    ],
    keys: [
      'Kepler’s third law: ' + M('<i>T</i><sup>2</sup> = 4π<sup>2</sup><i>a</i><sup>3</sup>/<i>G</i><i>M</i>') + ', with a the semi-major axis; for two bodies use the total mass.',
      'Angular momentum gives ' + M('<i>r</i><sub>p</sub><i>v</i><sub>p</sub> = <i>r</i><sub>a</sub><i>v</i><sub>a</sub>') + ' and the equal-areas law.',
      'Energy depends only on size: ' + M('<i>E</i> = −<i>G</i><i>M</i><i>m</i>/2<i>a</i>') + ', and vis-viva gives ' + M('<i>v</i><sup>2</sup> = <i>G</i><i>M</i>(2/<i>r</i> − 1/<i>a</i>)') + '.',
      'The effective potential ' + M('<i>L</i><sup>2</sup>/2<i>m</i><i>r</i><sup>2</sup> − <i>G</i><i>M</i><i>m</i>/<i>r</i>') + ' gives the turning points; E below zero is bound, at or above zero escapes.',
      'Escape speed is ' + M(SQ('2<i>G</i><i>M</i>/<i>r</i>')) + ', √2 times the circular speed at the same radius.',
      'A Hohmann transfer uses an ellipse touching both circles; it takes half the transfer period and two burns.'
    ],
    worked: [
      {
        q: 'Mars has a mass of 6.42 × 10²³ kg and a radius of 3.39 × 10⁶ m, and turns once every 24.6 hours. Find the radius of an orbit that stays above one point on its equator. Its moon Phobos orbits at 9.38 × 10⁶ m from the centre. What is Phobos’s period, and how does it move across the Martian sky?',
        steps: [
          'The period must be 24.6 × 3600 = 8.86 × 10⁴ s.',
          'r = (GMT²/4π²)^(1/3) = (6.67 × 10⁻¹¹ × 6.42 × 10²³ × (8.86 × 10⁴)² ÷ 4π²)^(1/3) = 2.04 × 10⁷ m, about 17 000 km above the surface.',
          'For Phobos, T = 2π√(r³/GM) = 2π√((9.38 × 10⁶)³ ÷ (4.28 × 10¹³)) = 2.76 × 10⁴ s, which is 7.66 hours.',
          'Phobos goes round faster than Mars turns, so it overtakes the surface. Seen from Mars it rises in the west and sets in the east, the opposite of the Sun.'
        ],
        ans: '2.04 × 10⁷ m; Phobos takes 7.66 hours and crosses the sky from west to east.'
      },
      {
        q: 'A probe is 1.00 × 10⁷ m from the Earth’s centre, moving at 8.00 km/s in a direction 30° above the local horizontal. Find its nearest and furthest distances from the Earth’s centre. Take GM = 3.98 × 10¹⁴ m³ s⁻².',
        steps: [
          'Only the horizontal part of the velocity carries angular momentum: L/m = r v cos 30° = 1.00 × 10⁷ × 8000 × 0.866 = 6.93 × 10¹⁰ m²/s.',
          'Energy per unit mass: E/m = ½v² − GM/r = 3.20 × 10⁷ − 3.98 × 10⁷ = −7.80 × 10⁶ J/kg. It is negative, so the orbit is bound.',
          'At a turning point, E/m = (L/m)²/2r² − GM/r. Multiplying by r² gives (E/m)r² + GMr − (L/m)²/2 = 0.',
          'Solving the quadratic gives r = 6.99 × 10⁶ m and r = 4.40 × 10⁷ m.',
          'Check: the two roots add to −GM/(E/m) = 2a = 5.10 × 10⁷ m, as they must.'
        ],
        ans: 'Nearest 6.99 × 10⁶ m (about 620 km above the surface); furthest 4.40 × 10⁷ m.'
      },
      {
        q: 'Two stars, of 2.0 and 1.0 solar masses, orbit each other in circles with a period of 50 years. Find their separation and the radius of each star’s orbit, in AU.',
        steps: [
          'In AU, years and solar masses, a³ = MT² = 3.0 × 50² = 7500, so a = 19.6 AU.',
          'Both stars circle the centre of mass, with radii in the inverse ratio of their masses.',
          'The heavier star’s orbit has radius a × 1.0/3.0 = 6.5 AU, and the lighter star’s has radius a × 2.0/3.0 = 13.0 AU.'
        ],
        ans: 'Separation 19.6 AU; radii 6.5 AU and 13.0 AU.'
      }
    ],
    mistakes: [
      ['Using r from the planet’s surface in GM/r.', 'Distances in Newton’s law are measured from the centre of the planet: add the radius to the altitude.'],
      ['Using the whole speed in L = mrv when the velocity is not at right angles to the radius.', 'Only the sideways component counts: L = mrv sin φ, where φ is the angle between r and v.'],
      ['Using the semi-major axis as the furthest distance.', 'a is half the sum of the nearest and furthest distances, (r_p + r_a)/2.'],
      ['Ignoring the second star in a binary and using one mass in Kepler’s third law.', 'Both stars move; the law uses the total mass and the full separation.'],
      ['Thinking that a satellite slowed by drag moves more slowly.', 'It loses energy and drops to a lower orbit, where it actually moves faster.']
    ],
    exam: [
      {
        q: 'A satellite is in a circular orbit of radius 6.70 × 10⁶ m around the Earth. It is to be moved to a geostationary orbit of radius 4.22 × 10⁷ m by a Hohmann transfer. Take GM for the Earth as 3.98 × 10¹⁴ m³ s⁻². (a) Find its speed in the starting orbit. (b) Find the speed change needed to enter the transfer ellipse. (c) Find the time spent on the transfer. (d) Find the speed change needed at the far end. (e) Compare the total with the speed change needed to escape from the Earth directly from the starting orbit, and comment.',
        m: 12,
        sol: [
          '(a) v₁ = √(GM/r₁) = √(3.98 × 10¹⁴ ÷ 6.70 × 10⁶) = 7.71 km/s.',
          '(b) The transfer ellipse has a = (6.70 × 10⁶ + 4.22 × 10⁷)/2 = 2.445 × 10⁷ m.',
          'Vis-viva at r₁: v = √(GM(2/r₁ − 1/a)) = 10.13 km/s. So Δv₁ = 10.13 − 7.71 = 2.42 km/s, fired forwards.',
          '(c) The time is half the period of the ellipse: t = π√(a³/GM) = π√((2.445 × 10⁷)³ ÷ 3.98 × 10¹⁴) = 1.90 × 10⁴ s, which is 5.29 hours.',
          '(d) At r₂ the speed on the ellipse is v₁r₁/r₂ by angular momentum, or by vis-viva, 1.61 km/s. The circular speed there is √(GM/r₂) = 3.07 km/s.',
          'So Δv₂ = 3.07 − 1.61 = 1.46 km/s, again fired forwards.',
          '(e) The total is 2.42 + 1.46 = 3.88 km/s. Escaping directly needs (√2 − 1) × 7.71 = 3.19 km/s.',
          'So reaching geostationary orbit costs more than leaving the Earth altogether. The extra burn at the top is needed to stop the satellite falling back to the low point of the ellipse.'
        ]
      },
      {
        q: 'A satellite of mass m is in a circular orbit of radius r₀ around a planet of mass M. (a) Write down its effective potential U_eff(r) for angular momentum L, and show that the circular orbit sits at its minimum, with r₀ = L²/(GMm²). (b) By finding U_eff″(r₀), show that if the satellite is nudged, its distance from the planet oscillates about r₀ with the same angular frequency as the orbit itself. (c) Explain why this means the slightly disturbed orbit is a closed curve. (d) For r₀ = 7.00 × 10⁶ m around the Earth (GM = 3.98 × 10¹⁴ m³ s⁻²), the satellite is given a small outward radial kick of 100 m/s. Estimate how far above and below r₀ it now swings.',
        m: 10,
        sol: [
          '(a) U_eff = L²/2mr² − GMm/r. Its derivative is −L²/mr³ + GMm/r², which is zero when r = L²/(GMm²) = r₀.',
          'At this r the satellite feels no net radial force in the effective picture, so ṙ stays zero: the orbit is a circle.',
          '(b) U_eff″ = 3L²/mr⁴ − 2GMm/r³. Using L² = GMm²r₀, at r₀ this is 3GMm/r₀³ − 2GMm/r₀³ = GMm/r₀³.',
          'So the radial oscillation has ω_r² = U_eff″/m = GM/r₀³, which is exactly the square of the orbital angular speed Ω.',
          '(c) The distance goes through one full in-and-out cycle in exactly one orbit, so after each lap the satellite returns to the same point. The orbit closes: it is a slightly stretched ellipse.',
          '(d) Ω = √(GM/r₀³) = 1.08 × 10⁻³ rad/s. The radial motion is simple harmonic with maximum speed 100 m/s.',
          'So the amplitude is Δr = v/ω = 100 ÷ 1.08 × 10⁻³ = 9.3 × 10⁴ m. The satellite now swings about 93 km above and below its old orbit.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'A planet orbits a star of one solar mass with a semi-major axis of 4.0 AU. What is its period?', o: ['4.0 years', '8.0 years', '16 years', '64 years'], k: 1, w: 'In AU and years around a solar-mass star, T² = a³, so T = 4.0^(3/2) = 8.0 years.' },
    { t: 'mc', d: 1, q: 'At a given distance from a planet, the escape speed is how many times the speed of a circular orbit?', o: ['2', '√2', '1/√2', '4'], k: 1, w: 'v_esc = √(2GM/r) and v_circ = √(GM/r), so the ratio is √2.' },
    { t: 'mc', d: 2, q: 'What is the total energy of a satellite of mass m in a circular orbit of radius r around a planet of mass M?', o: ['−GMm/r', '+GMm/2r', '−GMm/2r', '−2GMm/r'], k: 2, w: 'Kinetic energy GMm/2r plus potential energy −GMm/r gives −GMm/2r, which is −GMm/2a for any orbit.' },
    { t: 'mc', d: 3, q: 'Air drag slowly lowers a satellite’s circular orbit. As this happens, its speed', o: ['decreases, because drag opposes the motion', 'increases, because it falls to a lower orbit', 'stays the same', 'decreases at first and then increases'], k: 1, w: 'E = −K for a circle, so when drag removes energy, K goes up. Gravity does more work on the satellite as it spirals inwards than drag takes away.' },
    { t: 'sq', d: 1, q: 'A gas giant planet has a mass of 1.90 × 10²⁷ kg and turns once every 9.93 hours. Use G = 6.67 × 10⁻¹¹ N m² kg⁻².', p: [
      { q: 'Calculate the radius of the orbit in which a satellite stays above one point on the equator.', m: 2, ms: ['M1 r³ = GMT²/4π², with T = 3.57 × 10⁴ s', 'A1 r = 1.60 × 10⁸ m'], n: [1.6008e8], u: 'm' },
      { q: 'Calculate the speed of the satellite.', m: 1, ms: ['A1 v = 2πr/T = 2.81 × 10⁴ m/s'], n: [28136], u: 'm/s' }
    ] },
    { t: 'sq', d: 2, q: 'A comet comes within 0.60 AU of the Sun and travels out to 35 AU. ' + DATA, p: [
      { q: 'Calculate the semi-major axis of its orbit, in AU.', m: 1, ms: ['A1 a = (0.60 + 35)/2 = 17.8 AU'], n: [17.8], u: '' },
      { q: 'Calculate its period in years.', m: 1, ms: ['A1 T = a^(3/2) = 75.1 years'], n: [75.098], u: 'years' },
      { q: 'Calculate its speed at its nearest point to the Sun.', m: 2, ms: ['M1 vis-viva v² = GM(2/r − 1/a) with r = 9.0 × 10¹⁰ m', 'A1 v = 5.39 × 10⁴ m/s'], n: [53851], u: 'm/s' },
      { q: 'Calculate its speed at its furthest point from the Sun.', m: 1, ms: ['A1 v = v_p r_p/r_a = 923 m/s'], n: [923.16], u: 'm/s' }
    ] },
    { t: 'sq', d: 2, q: 'The Moon has a mass of 7.35 × 10²² kg and a radius of 1.74 × 10⁶ m. It has no atmosphere. Use G = 6.67 × 10⁻¹¹ N m² kg⁻².', p: [
      { q: 'Calculate the escape speed from the Moon’s surface.', m: 2, ms: ['M1 ½mv² = GMm/R', 'A1 v = 2.37 × 10³ m/s'], n: [2373.8], u: 'm/s' },
      { q: 'A projectile is fired from the surface at exactly this speed, but at 45° to the vertical. Explain whether it still escapes.', m: 2, ms: ['B1 yes: escape depends only on the energy, which is a scalar and does not depend on direction', 'B1 its total energy is zero, so it never comes back, as long as its path does not hit the surface'] }
    ] },
    { t: 'sq', d: 2, q: 'Two stars in a binary system move in circles about their centre of mass. Their separation is 1.20 × 10¹¹ m and the period is 0.800 years (1 year = 3.16 × 10⁷ s). Spectra show that star A moves twice as fast as star B. Use G = 6.67 × 10⁻¹¹ N m² kg⁻².', p: [
      { q: 'Calculate the total mass of the two stars.', m: 2, ms: ['M1 M = 4π²a³/(GT²) with T = 2.53 × 10⁷ s', 'A1 M = 1.60 × 10³⁰ kg'], n: [1.6004e30], u: 'kg' },
      { q: 'Calculate the mass of star B.', m: 2, ms: ['C1 speeds and orbit radii are in the inverse ratio of the masses, so m_B = 2m_A', 'A1 m_B = 2M/3 = 1.07 × 10³⁰ kg'], n: [1.0669e30], u: 'kg' },
      { q: 'Calculate the speed of star B.', m: 1, ms: ['A1 v_B = (1/3) × 2πa/T = 9.94 × 10³ m/s'], n: [9941.7], u: 'm/s' }
    ] },
    { t: 'sq', d: 3, q: 'A probe travels from the Earth’s orbit (1.00 AU) to Venus’s orbit (0.723 AU) on a Hohmann transfer around the Sun. Treat both orbits as circles. ' + DATA, p: [
      { q: 'Calculate the speed change needed at the Earth’s orbit.', m: 3, ms: ['C1 circular speed at 1.00 AU is 29.7 km/s', 'M1 transfer ellipse a = 0.862 AU; vis-viva speed at 1.00 AU is 27.3 km/s', 'A1 Δv = 2.50 km/s'], n: [2495.9], u: 'm/s' },
      { q: 'Calculate the time the journey takes, in days.', m: 2, ms: ['M1 t = π√(a³/GM)', 'A1 t = 147 days'], n: [146.61], u: 'days' },
      { q: 'Explain why the probe must fire its engine backwards, against its orbital motion, to reach Venus.', m: 2, ms: ['B1 it must lose energy to fall into a smaller orbit, because E = −GMm/2a', 'B1 slowing below the circular speed makes the launch point the furthest point of the new ellipse'] }
    ] },
    { t: 'sq', d: 3, q: 'A meteoroid approaches the Earth from far away at 3.00 km/s, on a path that would miss the Earth’s centre by a distance b if there were no gravity. ' + DATA, p: [
      { q: 'Using conservation of energy and angular momentum, find the largest b for which the meteoroid hits the Earth.', m: 3, ms: ['M1 angular momentum: b v∞ = R v at grazing', 'M1 energy: v² = v∞² + 2GM/R', 'A1 b = R√(1 + 2GM/Rv∞²) = 2.46 × 10⁷ m'], n: [2.4581e7], u: 'm' },
      { q: 'By what factor does gravity increase the Earth’s cross-section for collisions?', m: 1, ms: ['A1 (b/R)² = 14.9'], n: [14.891], u: '' },
      { q: 'Explain why slow meteoroids are focused onto the Earth more strongly than fast ones.', m: 2, ms: ['B1 a slow meteoroid spends longer near the Earth, so gravity bends its path more', 'B1 2GM/R is large compared with v∞², so the factor 1 + 2GM/Rv∞² is large'] }
    ] },
    { t: 'sq', d: 3, q: 'The Moon (mass 7.35 × 10²² kg) and the Earth orbit each other with a separation of 3.84 × 10⁸ m. ' + DATA, p: [
      { q: 'Calculate the distance of their centre of mass from the centre of the Earth.', m: 2, ms: ['M1 d = a m_Moon/(M_Earth + m_Moon)', 'A1 d = 4.67 × 10⁶ m'], n: [4.6701e6], u: 'm' },
      { q: 'Calculate the orbital period in days, using the total mass.', m: 2, ms: ['M1 T = 2π√(a³/G(M + m))', 'A1 T = 27.3 days'], n: [27.256], u: 'days' },
      { q: 'Explain why the Earth’s centre moves in a small circle once a month.', m: 1, ms: ['B1 the Earth and Moon both orbit their common centre of mass, which lies 4670 km from the Earth’s centre'] }
    ] }
  ]
};
