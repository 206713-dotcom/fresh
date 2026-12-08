module.exports = {
  index: { s: 'M', t: 'Relative motion and reference frames', d: 'Choosing the frame that makes a problem easy: relative velocity, Galilean transformations, pseudo-forces in accelerating and rotating frames, and constraints between moving parts.' },
  data: {
    ideas: [
      {
        h: 'Relative velocity: subtract the observer’s velocity',
        p: [
          'Velocity always means velocity relative to something. If A moves with velocity <b>v</b><sub>A</sub> and B with <b>v</b><sub>B</sub>, both measured from the ground, then the velocity of A as seen by B is <b>v</b><sub>A</sub> − <b>v</b><sub>B</sub>. In words: to see the world from B, give everything an extra velocity equal and opposite to B’s.',
          'This is vector subtraction, so draw it. Put the two velocity arrows tail to tail; the relative velocity is the arrow from the tip of <b>v</b><sub>B</sub> to the tip of <b>v</b><sub>A</sub>. Its size and direction come from Pythagoras and trigonometry, or from components.',
          'Rain is the classic case. Rain that falls straight down seems to slant towards you when you run or drive, because in your frame the ground and the rain both have an extra horizontal velocity pointing backwards.'
        ],
        f: '<b>v</b><sub>A rel B</sub> = <b>v</b><sub>A</sub> − <b>v</b><sub>B</sub>',
        x: {
          q: 'Rain falls vertically at 8.0 m/s. A car drives through it at 15 m/s. At what angle to the vertical do the raindrops hit the side window, and how fast are they moving relative to the car?',
          s: [
            'Relative to the car, each drop has a downward velocity of 8.0 m/s and a backward velocity of 15 m/s.',
            'The angle to the vertical is tan⁻¹(15 ÷ 8.0) = 61.9°.',
            'The relative speed is √(15² + 8.0²) = √289 = 17 m/s.'
          ],
          a: '61.9° to the vertical, slanting backwards, at 17 m/s.'
        }
      },
      {
        h: 'Crossing a river: two different “best” headings',
        p: [
          'A boat moves at speed <i>v</i> relative to the water, and the water flows at speed <i>u</i> relative to the bank. The boat’s velocity relative to the bank is the vector sum of the two.',
          'To cross in the <b>shortest time</b>, point the boat straight across. Only the component of the boat’s velocity across the river gets it to the other side, and that component is largest when all of <i>v</i> points across. The current then carries the boat downstream, but it does not slow the crossing. The time is <i>d</i>/<i>v</i>.',
          'To land <b>directly opposite</b>, head upstream at an angle θ to the straight-across line so that the upstream part of the velocity cancels the current: <i>v</i> sin θ = <i>u</i>. This needs <i>v</i> > <i>u</i>, and it takes longer, because only <i>v</i> cos θ carries the boat across.',
          'If the current is faster than the boat, it cannot land opposite. The least drift then comes from heading so that the boat’s own velocity is at right angles to its resultant velocity relative to the bank, which gives sin θ = <i>v</i>/<i>u</i>.'
        ],
        f: '<i>t</i><sub>min</sub> = <span class="fr"><span><i>d</i></span><span><i>v</i></span></span>,<span class="q2"></span> straight across: <span class="up">sin</span> θ = <span class="fr"><span><i>u</i></span><span><i>v</i></span></span>, <i>t</i> = <span class="fr"><span><i>d</i></span><span><i>v</i> <span class="up">cos</span> θ</span></span>',
        x: {
          q: 'A river 120 m wide flows at 1.5 m/s. A boat moves at 2.5 m/s relative to the water. Find the shortest crossing time and how far downstream the boat lands, then the heading and time needed to land directly opposite.',
          s: [
            'Shortest time: point straight across, so <i>t</i> = 120 ÷ 2.5 = 48 s. The current carries it 1.5 × 48 = 72 m downstream.',
            'Directly opposite: sin θ = 1.5 ÷ 2.5 = 0.60, so θ = 36.9° upstream of the straight-across line.',
            'The speed across is 2.5 × cos 36.9° = 2.0 m/s, so the time is 120 ÷ 2.0 = 60 s.'
          ],
          a: '48 s, landing 72 m downstream; or head 36.9° upstream and take 60 s.'
        }
      },
      {
        h: 'Closest approach: sit on one of the ships',
        p: [
          'When two ships, planes or particles move at steady velocities, the question “how close do they come?” is hard in the ground frame, because both are moving. In the frame of one of them it is easy: that one is at rest, and the other moves in a straight line with the relative velocity.',
          'The closest distance is then the perpendicular distance from the resting ship to that straight line. If the starting separation is <b>r</b> and the relative velocity is <b>v</b>, the closest distance is |<b>r</b> × <b>v</b>|/|<b>v</b>| and it happens at time −(<b>r</b> · <b>v</b>)/|<b>v</b>|². In components, the cross product is <i>r</i><sub>x</sub><i>v</i><sub>y</sub> − <i>r</i><sub>y</sub><i>v</i><sub>x</sub>.',
          'The same trick, standing on one object, solves pursuit and interception problems too: to intercept, the relative velocity must point straight at the target.'
        ],
        f: '<i>d</i><sub>min</sub> = <span class="fr"><span>|<i>r</i><sub>x</sub><i>v</i><sub>y</sub> − <i>r</i><sub>y</sub><i>v</i><sub>x</sub>|</span><span>|<b>v</b>|</span></span>,<span class="q2"></span> <i>t</i>* = −<span class="fr"><span><b>r</b> · <b>v</b></span><span>|<b>v</b>|<sup>2</sup></span></span>',
        x: {
          q: 'Ship A sails east at 10 m/s. At noon, ship B is 5.0 km due north of A and sails south at 8.0 m/s. How close do they come, and when?',
          s: [
            'Work in A’s frame, with east as <i>x</i> and north as <i>y</i>. B starts at <b>r</b> = (0, 5000) m and its relative velocity is (0, −8) − (10, 0) = (−10, −8) m/s, of size √164 = 12.8 m/s.',
            'Closest distance: |0 × (−8) − 5000 × (−10)| ÷ 12.8 = 50 000 ÷ 12.8 = 3.90 × 10³ m.',
            'Time: −(0 × (−10) + 5000 × (−8)) ÷ 164 = 40 000 ÷ 164 = 244 s after noon.'
          ],
          a: 'They come within 3.90 km, about 244 s after noon.'
        }
      },
      {
        h: 'Inertial frames, and pseudo-forces in accelerating ones',
        p: [
          'An inertial frame is one in which Newton’s first law holds: a body with no force on it keeps a steady velocity. Any frame moving at a steady velocity relative to an inertial frame is also inertial. Positions change by the Galilean transformation <i>x</i>′ = <i>x</i> − <i>Vt</i>, velocities by subtracting <i>V</i>, but accelerations do not change at all. So <i>F</i> = <i>ma</i> holds in every inertial frame.',
          'In a frame that accelerates with acceleration <b>A</b>, every object seems to have an extra acceleration −<b>A</b>. You can still use <i>F</i> = <i>ma</i> in that frame if you add a <b>pseudo-force</b> −<i>m</i><b>A</b> to every object. It acts like an extra gravitational field pointing backwards, so the effective gravity is <b>g</b><sub>eff</sub> = <b>g</b> − <b>A</b>.',
          'In a lift accelerating upwards at <i>a</i>, you feel heavier: your apparent weight is <i>m</i>(<i>g</i> + <i>a</i>). In a car accelerating forwards, a hanging pendulum leans backwards until its string lines up with <b>g</b><sub>eff</sub>, at an angle tan θ = <i>a</i>/<i>g</i>, and it swings with the period of a pendulum in a field √(<i>g</i>² + <i>a</i>²).'
        ],
        f: '<b>g</b><sub>eff</sub> = <b>g</b> − <b>A</b>,<span class="q2"></span> <span class="up">tan</span> θ = <span class="fr"><span><i>a</i></span><span><i>g</i></span></span>,<span class="q2"></span> <i>T</i> = 2π√<span class="sq"><span class="fr"><span><i>l</i></span><span><i>g</i><sub>eff</sub></span></span></span>',
        x: {
          q: 'A pendulum 1.0 m long hangs from the roof of a car that accelerates steadily at 3.0 m/s². At what angle to the vertical does it hang, and what is its period for small swings?',
          s: [
            'In the car’s frame there is a backward pseudo-force <i>ma</i>, so the string hangs back at tan⁻¹(3.0 ÷ 9.81) = 17.0° to the vertical.',
            'The effective field is √(9.81² + 3.0²) = 10.26 m/s².',
            '<i>T</i> = 2π√(1.0 ÷ 10.26) = 1.96 s, slightly shorter than the 2.01 s it has when the car moves steadily.'
          ],
          a: '17.0° backwards from the vertical; 1.96 s.'
        }
      },
      {
        h: 'Rotating frames: centrifugal and Coriolis forces',
        p: [
          'A frame rotating at steady angular velocity ω is not inertial, because every point in it is accelerating towards the axis. To use <i>F</i> = <i>ma</i> in it you need two pseudo-forces.',
          'The <b>centrifugal force</b>, <i>m</i>ω²<i>r</i>, points directly away from the axis. It acts on everything, moving or not. On a spinning space station it is the artificial gravity; on the Earth it makes effective gravity at the equator 0.034 m/s² weaker than it would otherwise be, and it has bulged the Earth outwards at the equator.',
          'The <b>Coriolis force</b>, −2<i>m</i><b>ω</b> × <b>v</b>, acts only on objects moving relative to the rotating frame, at right angles to their velocity. In the northern hemisphere it pushes moving things to the right; in the southern hemisphere to the left. It turns winds round low-pressure regions into cyclones and makes a Foucault pendulum’s swing slowly rotate. Its horizontal part has size 2<i>m</i>Ω<i>v</i> sin λ at latitude λ, where Ω is the Earth’s angular velocity.',
          'Never use these forces in an inertial frame. In the ground frame, a car going round a bend needs a real inward force; nothing pushes it outwards.'
        ],
        f: '<i>F</i><sub>cf</sub> = <i>m</i>ω<sup>2</sup><i>r</i>,<span class="q2"></span> <b>F</b><sub>Cor</sub> = −2<i>m</i> <b>ω</b> × <b>v</b>,<span class="q2"></span> horizontal part on Earth: 2<i>m</i>Ω<i>v</i> <span class="up">sin</span> λ',
        x: {
          q: 'A car drives north at 30 m/s at latitude 52° N. Find the horizontal Coriolis acceleration it would have if nothing held it in its lane. The Earth turns once every 86 164 s.',
          s: [
            'Ω = 2π ÷ 86 164 = 7.29 × 10⁻⁵ rad/s.',
            '<i>a</i> = 2Ω<i>v</i> sin λ = 2 × 7.29 × 10⁻⁵ × 30 × sin 52°.',
            '<i>a</i> = 3.45 × 10⁻³ m/s², towards the east, which is to the driver’s right.'
          ],
          a: '3.45 × 10⁻³ m/s² to the right: tiny for a car, but it adds up for winds that blow for days.'
        }
      },
      {
        h: 'Constraints: strings and wedges tie motions together',
        p: [
          'In many problems the bodies cannot move independently. An inextensible string has a fixed length, so the positions of the things it joins are linked, and differentiating twice links their accelerations. Write the string length in terms of the positions, set it constant, and differentiate.',
          'With a movable pulley, one string passes down round the pulley and back up, so the pulley moves only half as far as the free end of the string. Its acceleration is half that of the free end, and the string pulls up on the pulley with twice its tension.',
          'A block sliding on a wedge that can itself slide on a frictionless table is subtler. The block’s acceleration relative to the wedge must be along the slope, but the wedge moves too. Treat the block’s acceleration as the wedge’s acceleration plus a relative acceleration along the slope, and apply Newton’s second law to each body.'
        ],
        f: 'movable pulley: <i>a</i><sub>pulley</sub> = ½<i>a</i><sub>end</sub>,<span class="q2"></span> wedge: <i>A</i> = <span class="fr"><span><i>m</i><i>g</i> <span class="up">sin</span>θ <span class="up">cos</span>θ</span><span><i>M</i> + <i>m</i> <span class="up">sin</span><sup>2</sup>θ</span></span>',
        x: {
          q: 'A string is tied to the ceiling, passes down under a movable pulley carrying a 4.0 kg mass, up over a fixed pulley, and down to a hanging 3.0 kg mass. The pulleys and string are light. Find the accelerations of both masses.',
          s: [
            'If the 3.0 kg mass moves down by <i>y</i>, the 4.0 kg mass rises by <i>y</i>/2, so <i>a</i><sub>2</sub> = <i>a</i><sub>1</sub>/2. Take the 3.0 kg mass down and the 4.0 kg mass up as positive.',
            'For the 3.0 kg mass: 3.0 × 9.81 − <i>T</i> = 3.0<i>a</i><sub>1</sub>. For the 4.0 kg mass: 2<i>T</i> − 4.0 × 9.81 = 4.0 × <i>a</i><sub>1</sub>/2.',
            'Doubling the first and adding the second: 2 × 3.0 × 9.81 − 4.0 × 9.81 = (6.0 + 2.0)<i>a</i><sub>1</sub>, so <i>a</i><sub>1</sub> = 19.62 ÷ 8.0 = 2.45 m/s².',
            'The 4.0 kg mass rises at 1.23 m/s², and the tension is 3.0 × (9.81 − 2.45) = 22.1 N.'
          ],
          a: 'The 3.0 kg mass falls at 2.45 m/s²; the 4.0 kg mass rises at 1.23 m/s².'
        }
      }
    ],
    qs: [
      {
        q: 'Rain falls vertically. A cyclist rides through it, then speeds up. What happens to the angle the rain makes with the vertical, as seen by the cyclist?',
        o: ['It increases, slanting more towards the cyclist', 'It decreases', 'It stays the same', 'The rain now seems to fall vertically'],
        a: 0,
        w: ['', 'A larger backward component of relative velocity makes the slant bigger, not smaller.', 'The relative velocity depends on the cyclist’s speed, so the angle must change.', 'Rain only seems vertical to someone who is not moving horizontally.'],
        e: 'In the cyclist’s frame the rain has a backward horizontal velocity equal to the cyclist’s speed. tan θ = (cyclist’s speed)/(rain’s speed), so riding faster makes the rain slant more.'
      },
      {
        q: 'A 60 kg person stands on scales in a lift that accelerates downwards at 4.0 m/s². What do the scales read? (g = 9.81 m/s²)',
        o: ['829 N', '589 N', '349 N', '0 N'],
        a: 2,
        w: ['That would be the reading for an upward acceleration of 4.0 m/s².', 'That is the true weight, read only when the lift is not accelerating.', '', 'The scales read zero only in free fall, when the lift accelerates at g.'],
        e: 'In the lift’s frame the effective gravity is g − a = 9.81 − 4.0 = 5.81 m/s², so the reading is 60 × 5.81 = 349 N, well below the true weight of 589 N.'
      },
      {
        q: 'A ball sits at rest on the floor of a merry-go-round that turns steadily. In the merry-go-round’s frame, which pseudo-forces act on the ball?',
        o: ['The Coriolis force only', 'Both the centrifugal and the Coriolis force', 'Neither', 'The centrifugal force only'],
        a: 3,
        w: ['The Coriolis force needs a velocity relative to the rotating frame, and the ball has none.', 'The Coriolis force is zero for an object at rest in the rotating frame.', 'The frame is rotating, so at least one pseudo-force is needed.', ''],
        e: 'The centrifugal force mω²r acts on everything in a rotating frame. The Coriolis force −2m<b>ω</b> × <b>v</b> needs a relative velocity, so it is zero here. Friction from the floor balances the centrifugal force.'
      },
      {
        q: 'A load hangs from a movable pulley. The free end of the string over a fixed pulley is pulled down at 0.60 m/s. How fast does the load rise?',
        o: ['0.60 m/s', '1.2 m/s', '0.30 m/s', '0.15 m/s'],
        a: 2,
        w: ['The string runs on both sides of the movable pulley, so the load does not move as fast as the free end.', 'That would be true if the pulley doubled the speed; in fact it halves it.', '', 'That would need the string to pass four times round the pulley system.'],
        e: 'Two lengths of string support the movable pulley. Pulling the free end down by <i>y</i> shortens each of them by <i>y</i>/2, so the load rises at half the speed: 0.30 m/s.'
      }
    ]
  },
  lesson: {
    big: 'Many hard mechanics problems become easy as soon as you stand in the right place. Sitting on one ship, floating with a river or riding in an accelerating car can turn a messy calculation into a single line. This lesson shows how to change frames safely, which pseudo-forces appear when the frame accelerates or rotates, and how constraints tie the motions of connected bodies together.',
    sec: [
      {
        h: 'Relative velocity',
        p: [
          'The velocity of A relative to B is <b>v</b><sub>A</sub> − <b>v</b><sub>B</sub>. Every velocity is relative to some frame, and changing frame means subtracting the velocity of the new frame from everything.',
          'Draw a vector triangle for every relative-velocity problem. Most mistakes come from adding where you should subtract, or from mixing up which velocity is relative to which frame. Label each arrow with a clear name such as “boat relative to water” or “water relative to bank”, and the subscripts will chain together: <b>v</b><sub>boat, bank</sub> = <b>v</b><sub>boat, water</sub> + <b>v</b><sub>water, bank</sub>.',
          'For a river, the frame of the water is often the easiest. In it the boat simply moves in a straight line at its own speed, and the bank slides past.'
        ],
        eq: '<b>v</b><sub>A,C</sub> = <b>v</b><sub>A,B</sub> + <b>v</b><sub>B,C</sub>'
      },
      {
        h: 'Galilean relativity',
        p: [
          'If frame S′ moves at a steady velocity <i>V</i> along <i>x</i> relative to S, then <i>x</i>′ = <i>x</i> − <i>Vt</i>, <i>t</i>′ = <i>t</i>, and every velocity drops by <i>V</i>. Accelerations are the same in both frames, and so are forces and masses, so Newton’s laws hold in both. No experiment done inside a smoothly moving train can tell you its speed.',
          'Momentum and kinetic energy do depend on the frame, but conservation laws hold in every inertial frame. That is often the key to a problem. Consider a ball hitting a heavy wall that moves towards it. In the wall’s frame the ball bounces off a stationary wall and simply reverses its velocity. Changing back to the ground frame, a ball that arrived at speed <i>u</i> leaves at <i>u</i> + 2<i>V</i>. This is how a tennis racket, a cricket bat or a planet in a gravitational slingshot speeds things up.'
        ],
        eq: '<i>x</i>′ = <i>x</i> − <i>V</i><i>t</i>,<span class="q2"></span> <i>v</i>′ = <i>v</i> − <i>V</i>,<span class="q2"></span> <i>a</i>′ = <i>a</i>',
        box: '<b>Slingshot.</b> A spacecraft swinging round the far side of Jupiter, which moves at 13 km/s, can gain up to twice that speed in the Sun’s frame, while in Jupiter’s frame its speed is unchanged.'
      },
      {
        h: 'Linearly accelerating frames',
        p: [
          'In a frame with acceleration <b>A</b>, add a pseudo-force −<i>m</i><b>A</b> to every body. Because it is proportional to mass, exactly like gravity, it is equivalent to changing the gravitational field to <b>g</b> − <b>A</b>. Einstein turned this into his equivalence principle: no local experiment can tell a uniform gravitational field from an accelerating frame.',
          'Everything that depends on <i>g</i> now uses <i>g</i><sub>eff</sub>. Water in an accelerating tank has its surface at right angles to <b>g</b><sub>eff</sub>, so it tilts. A plumb line hangs along <b>g</b><sub>eff</sub>. Buoyancy acts against <b>g</b><sub>eff</sub>, so a helium balloon in an accelerating car moves forwards, the opposite way to everything else.'
        ],
        eq: '<b>F</b><sub>pseudo</sub> = −<i>m</i><b>A</b>,<span class="q2"></span> <i>g</i><sub>eff</sub> = √<span class="sq"><i>g</i><sup>2</sup> + <i>A</i><sup>2</sup></span> for a horizontal <b>A</b>',
        warn: 'The pseudo-force points opposite to the frame’s acceleration. A car accelerating forwards gives a backward pseudo-force; a car braking gives a forward one.'
      },
      {
        h: 'Rotating frames',
        p: [
          'In a frame rotating with angular velocity <b>ω</b>, Newton’s second law needs two extra terms. The centrifugal force <i>m</i>ω²<i>r</i> points away from the axis; the Coriolis force −2<i>m</i><b>ω</b> × <b>v</b> acts at right angles to the velocity relative to the frame and does no work.',
          'On a rotating space station of radius <i>R</i>, the artificial gravity is ω²<i>R</i>. Walk in the direction of rotation and you move faster round the axis in the inertial frame, so you need a bigger inward force from the floor: you feel heavier. In the rotating frame this shows up as an extra outward Coriolis force 2<i>m</i>ω<i>v</i>.',
          'On the Earth, Ω = 7.29 × 10⁻⁵ rad/s. Coriolis effects are tiny for a thrown ball but decisive for winds, ocean currents and long-range artillery, which act over large distances and long times.'
        ],
        eq: '<i>m</i><b>a</b>′ = <b>F</b> − 2<i>m</i> <b>ω</b> × <b>v</b>′ − <i>m</i> <b>ω</b> × (<b>ω</b> × <b>r</b>)'
      },
      {
        h: 'Constraints',
        p: [
          'A constraint is a condition that ties coordinates together: a string of fixed length, a rod of fixed length, a block that must stay on a surface. Each constraint gives an equation between positions, and differentiating it twice gives an equation between accelerations. Count unknowns and equations: each body gives its Newton’s-law equations, and each constraint supplies the extra equation you need.',
          'For a wedge of mass <i>M</i> on a frictionless table with a block of mass <i>m</i> sliding down its frictionless slope of angle θ, momentum along the table is conserved, so the wedge slides backwards as the block slides down. The normal force between them is less than <i>mg</i> cos θ, because the wedge moves away from the block.'
        ],
        eq: '<i>A</i> = <span class="fr"><span><i>m</i><i>g</i> <span class="up">sin</span>θ <span class="up">cos</span>θ</span><span><i>M</i> + <i>m</i> <span class="up">sin</span><sup>2</sup>θ</span></span>,<span class="q2"></span> <i>a</i><sub>rel</sub> = <span class="fr"><span>(<i>M</i> + <i>m</i>)<i>g</i> <span class="up">sin</span>θ</span><span><i>M</i> + <i>m</i> <span class="up">sin</span><sup>2</sup>θ</span></span>,<span class="q2"></span> <i>N</i> = <span class="fr"><span><i>M</i><i>m</i><i>g</i> <span class="up">cos</span>θ</span><span><i>M</i> + <i>m</i> <span class="up">sin</span><sup>2</sup>θ</span></span>',
        box: '<b>Check the limits.</b> If <i>M</i> is huge, <i>A</i> goes to zero and <i>a</i><sub>rel</sub> to <i>g</i> sin θ, the result for a fixed slope. If θ is 90°, <i>A</i> is zero and the block falls freely. Always test an answer this way.'
      },
      {
        h: 'Choosing the best frame',
        p: [
          'Before you start, ask which frame makes the most things stand still. For two moving ships, sit on one. For a boat on a river, float with the water. For a collision, use the frame of the centre of mass. For a pendulum in an accelerating vehicle, ride with the vehicle and replace <i>g</i> by <i>g</i><sub>eff</sub>.',
          'Then solve in that frame, and change back at the end. The physics does not depend on the frame you choose; only the amount of algebra does.'
        ]
      }
    ],
    derive: [
      { say: 'Take a frame rotating with steady angular velocity <b>ω</b>. A vector fixed in the rotating frame, seen from the inertial frame, simply turns, and its rate of change is <b>ω</b> × itself. So for any vector, the rate of change seen in the inertial frame is the rate seen in the rotating frame plus <b>ω</b> crossed with the vector.', eq: '<span class="fr"><span>d<b>Q</b></span><span>d<i>t</i></span></span>|<sub>in</sub> = <span class="fr"><span>d<b>Q</b></span><span>d<i>t</i></span></span>|<sub>rot</sub> + <b>ω</b> × <b>Q</b>' },
      { say: 'Apply this to the position vector to relate the velocities in the two frames.', eq: '<b>v</b> = <b>v</b>′ + <b>ω</b> × <b>r</b>', why: 'A point at rest in the rotating frame still moves in the inertial frame, at speed ω<i>r</i> round the axis.' },
      { say: 'Apply the rule again, this time to the inertial velocity, and expand.', eq: '<b>a</b> = (<b>a</b>′ + <b>ω</b> × <b>v</b>′) + <b>ω</b> × (<b>v</b>′ + <b>ω</b> × <b>r</b>)' },
      { say: 'Collect the terms. The two cross products with <b>v</b>′ are equal, so they combine into one term with a factor of 2.', eq: '<b>a</b> = <b>a</b>′ + 2<b>ω</b> × <b>v</b>′ + <b>ω</b> × (<b>ω</b> × <b>r</b>)' },
      { say: 'Newton’s second law holds in the inertial frame, so <i>m</i><b>a</b> = <b>F</b>. Rearrange to get the acceleration seen in the rotating frame.', eq: '<i>m</i><b>a</b>′ = <b>F</b> − 2<i>m</i> <b>ω</b> × <b>v</b>′ − <i>m</i> <b>ω</b> × (<b>ω</b> × <b>r</b>)', why: 'The two extra terms are the Coriolis force and the centrifugal force. They are not caused by any body; they come from describing motion in a turning frame.' },
      { say: 'For a point at distance <i>r</i> from the axis, the last term has size <i>m</i>ω²<i>r</i> and points straight away from the axis: the centrifugal force. The Coriolis force is perpendicular to <b>v</b>′, so it never does work.', eq: '|<i>m</i> <b>ω</b> × (<b>ω</b> × <b>r</b>)| = <i>m</i>ω<sup>2</sup><i>r</i><sub>⊥</sub>' }
    ],
    keys: [
      'The velocity of A relative to B is <span class="m"><b>v</b><sub>A</sub> − <b>v</b><sub>B</sub></span>; draw the vector triangle every time.',
      'Shortest river crossing: point straight across. Landing opposite: head upstream with <span class="m"><span class="up">sin</span> θ = <i>u</i>/<i>v</i></span>. Closest approach: sit on one body and find the perpendicular distance to the other’s straight path.',
      'Accelerations, forces and Newton’s laws are the same in every inertial frame; velocities, momenta and kinetic energies are not.',
      'In a frame accelerating at <b>A</b>, add <span class="m">−<i>m</i><b>A</b></span> to every body, or use <span class="m"><b>g</b><sub>eff</sub> = <b>g</b> − <b>A</b></span>. In a rotating frame add the centrifugal force <span class="m"><i>m</i>ω<sup>2</sup><i>r</i></span> and the Coriolis force <span class="m">−2<i>m</i><b>ω</b> × <b>v</b></span>.',
      'Constraints such as fixed string lengths give equations between accelerations: a movable pulley moves at half the speed of the free end of its string.'
    ],
    worked: [
      {
        q: 'A swimmer who can swim at 1.5 m/s relative to the water wants to cross a river 80 m wide that flows at 3.0 m/s. She cannot reach the point opposite. In which direction should she swim to be carried downstream as little as possible, how far downstream does she land, and how long does it take?',
        steps: [
          'Her velocity relative to the bank is the current (3.0 m/s downstream) plus her own 1.5 m/s in a direction she chooses. The tip of the resultant can lie anywhere on a circle of radius 1.5 m/s centred on the tip of the current arrow.',
          'The least drift means the resultant should point as nearly across the river as possible, so it must be a tangent to that circle. A tangent is at right angles to the radius, so her own velocity is perpendicular to her resultant velocity.',
          'In that right-angled triangle the hypotenuse is the current, so her heading is upstream of the straight-across line by an angle α with sin α = 1.5 ÷ 3.0 = 0.50, so α = 30°.',
          'Her speed across the river is 1.5 cos 30° = 1.30 m/s, so the time is 80 ÷ 1.30 = 61.6 s.',
          'Her speed downstream is 3.0 − 1.5 sin 30° = 2.25 m/s, so the drift is 2.25 × 61.6 = 139 m. The same answer comes from 80 × √(3.0² − 1.5²) ÷ 1.5 = 139 m.'
        ],
        ans: 'Swim at 30° upstream of straight across; she lands 139 m downstream after 61.6 s.'
      },
      {
        q: 'A lorry carries an open tank of water 3.0 m long. It accelerates steadily at 2.5 m/s². What angle does the water surface make with the horizontal, and how much higher is the water at the back of the tank than at the front?',
        steps: [
          'In the lorry’s frame there is a backward pseudo-force <i>ma</i> on every bit of water, so the effective field has a horizontal part 2.5 m/s² pointing backwards and a vertical part 9.81 m/s² downwards.',
          'A liquid surface at rest is always at right angles to the effective field. The field is tilted backwards from the vertical by tan⁻¹(2.5 ÷ 9.81), so the surface is tilted by the same angle from the horizontal: 14.3°, higher at the back.',
          'The difference in height across 3.0 m is 3.0 × tan 14.3° = 3.0 × 2.5 ÷ 9.81 = 0.765 m.'
        ],
        ans: '14.3° to the horizontal; the water at the back is 0.765 m higher.'
      },
      {
        q: 'A 1.5 kg block slides down the frictionless 35° face of a 4.5 kg wedge, which rests on a frictionless horizontal table. Find the acceleration of the wedge, the acceleration of the block relative to the wedge, and the normal force between them.',
        steps: [
          'Let the wedge accelerate backwards at <i>A</i>, and the block move down the slope relative to the wedge at <i>a</i><sub>r</sub>. The block’s acceleration on the ground is the sum of the two.',
          'Wedge, horizontally: the only horizontal force is the normal force’s component, <i>N</i> sin θ = <i>MA</i>. In the wedge’s frame the block feels a pseudo-force <i>mA</i> pointing the opposite way to the wedge’s acceleration. Perpendicular to the slope the block does not accelerate in that frame, so <i>N</i> + <i>mA</i> sin θ = <i>mg</i> cos θ.',
          'Substitute <i>N</i> = <i>MA</i>/sin θ: <i>A</i>(<i>M</i> + <i>m</i> sin²θ) = <i>mg</i> sin θ cos θ, so <i>A</i> = 1.5 × 9.81 × sin 35° × cos 35° ÷ (4.5 + 1.5 sin²35°) = 1.38 m/s².',
          'Along the slope, in the wedge’s frame: <i>m</i><i>a</i><sub>r</sub> = <i>mg</i> sin θ + <i>mA</i> cos θ, so <i>a</i><sub>r</sub> = 9.81 sin 35° + 1.38 cos 35° = 6.76 m/s².',
          '<i>N</i> = <i>MA</i>/sin θ = 4.5 × 1.38 ÷ sin 35° = 10.9 N, less than <i>mg</i> cos θ = 12.1 N, because the wedge moves away from the block.'
        ],
        ans: 'The wedge: 1.38 m/s²; the block relative to the wedge: 6.76 m/s²; the normal force: 10.9 N.'
      }
    ],
    mistakes: [
      ['Adding velocities when you should subtract them, or mixing up “relative to” and “of”.', 'Write every velocity with two labels, such as boat relative to water, and chain them: v(A, C) = v(A, B) + v(B, C).'],
      ['Thinking the current slows down a crossing in which the boat points straight across.', 'The current is at right angles to the crossing and has no component across the river, so the crossing time is d/v whatever the current.'],
      ['Putting the pseudo-force in the same direction as the frame’s acceleration.', 'The pseudo-force is −mA: opposite to the acceleration of the frame. In a car speeding up, loose objects slide backwards.'],
      ['Using a centrifugal force in the ground frame, or forgetting the Coriolis force for a body moving in a rotating frame.', 'Pseudo-forces belong only in non-inertial frames. In a rotating frame, any body with a relative velocity also needs the Coriolis force.'],
      ['Treating a wedge on a smooth table as fixed, or taking the normal force on the block as mg cos θ.', 'If the table is frictionless the wedge recoils. Write Newton’s laws for both bodies, with the constraint that the block moves along the slope relative to the wedge.']
    ],
    exam: [
      {
        q: 'At noon a patrol boat P is at the origin, sailing due north at 6.0 m/s. A cargo ship Q is 6.0 km east and 2.0 km north of P, sailing due west at 8.0 m/s. (a) Find the velocity of Q relative to P. (b) Find the closest distance between the ships and the time at which it occurs. (c) P’s radar can see ships within 3.0 km. For how long is Q visible on the radar?',
        m: 9,
        sol: [
          '(a) Take east as <i>x</i> and north as <i>y</i>. <b>v</b><sub>Q</sub> − <b>v</b><sub>P</sub> = (−8.0, 0) − (0, 6.0) = (−8.0, −6.0) m/s, which has size 10 m/s, directed 36.9° south of west.',
          '(b) In P’s frame, Q starts at <b>r</b> = (6000, 2000) m and moves in a straight line with velocity <b>v</b> = (−8.0, −6.0) m/s.',
          'The time of closest approach is <i>t</i>* = −(<b>r</b> · <b>v</b>)/|<b>v</b>|² = −(6000 × (−8.0) + 2000 × (−6.0)) ÷ 100 = 60 000 ÷ 100 = 600 s, which is 12:10.',
          'The closest distance is |<i>r</i><sub>x</sub><i>v</i><sub>y</sub> − <i>r</i><sub>y</sub><i>v</i><sub>x</sub>|/|<b>v</b>| = |6000 × (−6.0) − 2000 × (−8.0)| ÷ 10 = 20 000 ÷ 10 = 2.0 × 10³ m.',
          '(c) In P’s frame Q moves along a straight line that passes 2000 m from P. It is within 3000 m while it is on a chord of the 3000 m circle, of half-length √(3000² − 2000²) = 2236 m.',
          'The chord is 4472 m long and Q crosses it at 10 m/s, so it is visible for 447 s, from 376 s to 824 s after noon.'
        ]
      },
      {
        q: 'A smooth straight rod lies horizontally and turns about a vertical axis through one end at a steady 2.0 rad/s. A 50 g bead, free to slide along the rod, is held at rest relative to the rod 0.10 m from the axis and then released. The rod is 0.50 m long. (a) In the rod’s frame, write the equation of motion of the bead along the rod and show that <i>r</i> = 0.10 cosh(2.0<i>t</i>) satisfies it. (b) Find when the bead leaves the end of the rod, and its speed along the rod at that moment. (c) Find the horizontal force the rod exerts on the bead just before it leaves, and explain its origin in both frames.',
        m: 10,
        sol: [
          '(a) In the rotating frame, the only force along the rod is the centrifugal force <i>m</i>ω²<i>r</i>, because the rod is smooth and its push is at right angles to it. So <i>r</i>̈ = ω²<i>r</i>.',
          'The function cosh <i>x</i> = (e<sup><i>x</i></sup> + e<sup>−<i>x</i></sup>)/2 has second derivative equal to itself, so <i>r</i> = <i>r</i><sub>0</sub> cosh ω<i>t</i> gives <i>r</i>̈ = ω²<i>r</i>. It also starts at <i>r</i><sub>0</sub> with zero speed along the rod, as required.',
          '(b) The bead leaves when cosh(2.0<i>t</i>) = 0.50 ÷ 0.10 = 5. Since cosh<sup>−1</sup> 5 = ln(5 + √24) = 2.29, the time is <i>t</i> = 2.29 ÷ 2.0 = 1.15 s.',
          'The speed along the rod is <i>r</i>̇ = <i>r</i><sub>0</sub>ω sinh ω<i>t</i>, and sinh = √(cosh² − 1) = √24 = 4.90, so <i>r</i>̇ = 0.10 × 2.0 × 4.90 = 0.980 m/s.',
          '(c) In the rotating frame the bead does not move sideways, so the rod must cancel the Coriolis force, of size 2<i>m</i>ω<i>r</i>̇ = 2 × 0.050 × 2.0 × 0.980 = 0.196 N.',
          'In the inertial frame, the bead moves outwards while the rod drags it round, so its speed round the axis, ω<i>r</i>, keeps growing. The rod’s sideways push supplies the force needed to increase that speed; it is the same 0.196 N, seen without pseudo-forces.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'A 50 kg student stands on bathroom scales in a lift that accelerates upwards at 2.0 m/s². What do the scales read? (g = 9.81 m/s²)', o: ['391 N', '491 N', '591 N', '100 N'], k: 2, w: 'The floor must provide mg plus the force for the upward acceleration: 50 × (9.81 + 2.0) = 591 N.' },
    { t: 'mc', d: 2, q: 'Rain falls vertically at 6.0 m/s. A car drives horizontally at 8.0 m/s. How fast does the rain move relative to the car?', o: ['2.0 m/s', '6.0 m/s', '14 m/s', '10 m/s'], k: 3, w: 'Relative to the car, the rain has 6.0 m/s downwards and 8.0 m/s backwards, so its speed is √(6.0² + 8.0²) = 10 m/s.' },
    { t: 'mc', d: 2, q: 'A long-range shell is fired due north in the northern hemisphere. Ignoring air resistance, which way does the Coriolis effect deflect it?', o: ['To the east', 'To the west', 'Upwards only', 'It is not deflected'], k: 0, w: 'In the northern hemisphere moving bodies are deflected to the right of their motion. Heading north, the right is east. In the inertial frame, the shell keeps the larger eastward speed of the ground it left, which is further from the axis.' },
    { t: 'mc', d: 3, q: 'A helium balloon floats on a string tied to the floor of a closed car. The car accelerates forwards. What does the balloon do?', o: ['It leans backwards', 'It stays vertical', 'It leans forwards', 'It sinks to the floor'], k: 2, w: 'In the car’s frame the effective gravity points down and backwards. The air is pushed backwards and becomes denser at the back, and buoyancy acts against g<sub>eff</sub>, so the balloon leans forwards, the opposite way to a pendulum.' },
    {
      t: 'sq', d: 1,
      q: 'A river 60 m wide flows at 2.0 m/s. A boat can move at 4.0 m/s relative to the water.',
      p: [
        { q: 'Find the shortest possible crossing time.', m: 1, ms: ['A1 t = 60 ÷ 4.0 = 15 s, pointing straight across'], n: [15], u: 's' },
        { q: 'Find the angle, measured from the straight-across direction, at which the boat must head upstream to land directly opposite its start.', m: 2, ms: ['M1 sin θ = 2.0 ÷ 4.0', 'A1 θ = 30°'], n: [30], u: '°' },
        { q: 'Find the crossing time when it heads this way.', m: 2, ms: ['M1 speed across = 4.0 cos 30° = 3.46 m/s', 'A1 t = 17.3 s'], n: [17.321], u: 's' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'An aircraft flies at 250 m/s relative to the air. The pilot wants to travel due north to a city 900 km away, but a wind blows from west to east at 40 m/s.',
      p: [
        { q: 'Find the angle west of north at which the aircraft must head.', m: 2, ms: ['M1 sin θ = 40 ÷ 250', 'A1 θ = 9.2°'], n: [9.2069], u: '°' },
        { q: 'Find its speed relative to the ground.', m: 2, ms: ['M1 v = √(250² − 40²)', 'A1 v = 247 m/s'], n: [246.78], u: 'm/s' },
        { q: 'Find the time for the journey.', m: 1, ms: ['A1 t = 900 000 ÷ 246.8 = 3.65 × 10³ s'], n: [3647], u: 's' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A simple pendulum 0.80 m long hangs from the roof of a van that accelerates forwards at a steady 4.0 m/s².',
      p: [
        { q: 'Find the angle the string makes with the vertical when the bob is at rest relative to the van.', m: 2, ms: ['M1 tan θ = a/g = 4.0 ÷ 9.81', 'A1 θ = 22.2°'], n: [22.183], u: '°' },
        { q: 'Find the period of small oscillations about this position.', m: 2, ms: ['M1 g_eff = √(9.81² + 4.0²) = 10.6 m/s²', 'A1 T = 2π√(0.80 ÷ 10.6) = 1.73 s'], n: [1.7266], u: 's' },
        { q: 'Explain, in the frame of the road, why the string hangs at an angle.', m: 2, ms: ['B1 the bob accelerates forwards with the van, so it needs a forward resultant force', 'B1 only the tension can provide it, so the string tilts and the horizontal component of tension gives ma while the vertical component balances mg'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'Two cars approach a crossroads on perpendicular roads. At one moment car A is 500 m west of the crossroads driving east at 20 m/s, and car B is 300 m south of it driving north at 15 m/s.',
      p: [
        { q: 'Find the time until the cars are closest together.', m: 3, ms: ['C1 relative position of B from A is (500, −300) m and relative velocity (−20, 15) m/s', 'M1 t = −(r · v)/|v|² = 14 500 ÷ 625', 'A1 t = 23.2 s'], n: [23.2], u: 's' },
        { q: 'Find the closest distance between them.', m: 2, ms: ['M1 d = |r_x v_y − r_y v_x| ÷ |v| = |500 × 15 − (−300)(−20)| ÷ 25', 'A1 d = 60 m'], n: [60], u: 'm' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A 4.0 × 10⁵ kg train travels due north at 50 m/s at latitude 55° N. The Earth turns at 7.29 × 10⁻⁵ rad/s.',
      p: [
        { q: 'Calculate the horizontal sideways force the rails must exert on the train because of the Earth’s rotation.', m: 2, ms: ['M1 F = 2mΩv sin λ = 2 × 4.0 × 10⁵ × 7.29 × 10⁻⁵ × 50 × sin 55°', 'A1 F = 2.39 × 10³ N'], n: [2389], u: 'N' },
        { q: 'State which rail takes this extra sideways load, and explain why.', m: 2, ms: ['B1 the east rail, on the right of the train', 'B1 in the northern hemisphere the Coriolis force pushes moving bodies to the right, so the right-hand rail must push back to the west'] }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A 1.0 kg block slides down the frictionless face of a 3.0 kg wedge, inclined at 40°, which rests on a frictionless horizontal table.',
      p: [
        { q: 'Find the acceleration of the wedge.', m: 3, ms: ['M1 N sin θ = MA for the wedge', 'M1 N + mA sin θ = mg cos θ for the block, in the wedge’s frame', 'A1 A = mg sin θ cos θ/(M + m sin²θ) = 1.42 m/s²'], n: [1.4152], u: 'm/s²' },
        { q: 'Find the normal force between the block and the wedge.', m: 2, ms: ['M1 N = MA/sin θ', 'A1 N = 6.61 N'], n: [6.6052], u: 'N' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A string tied to the ceiling passes down under a light movable pulley that carries a 5.0 kg mass, then up over a fixed pulley and down to a hanging 2.0 kg mass. The string and pulleys are light and frictionless.',
      p: [
        { q: 'Explain why the acceleration of the 5.0 kg mass is half that of the 2.0 kg mass.', m: 2, ms: ['B1 the string has a fixed length and two of its sections support the movable pulley', 'B1 if the free end moves by y, each of those sections changes by y/2, so the pulley moves half as far, and differentiating twice gives half the acceleration'] },
        { q: 'Find the acceleration of the 2.0 kg mass.', m: 3, ms: ['M1 2.0g − T = 2.0a and 2T − 5.0g = 5.0(a/2), with a downwards for the 2.0 kg mass', 'M1 a = g(4.0 − 5.0)/(4.0 + 2.5)', 'A1 a = 1.51 m/s², upwards'], n: [1.5092], u: 'm/s²' },
        { q: 'Find the tension in the string.', m: 1, ms: ['A1 T = 2.0 × (9.81 + 1.51) = 22.6 N'], n: [22.638], u: 'N' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A space station is a ring of radius 120 m that spins to give artificial gravity of 9.81 m/s² at the rim.',
      p: [
        { q: 'Find the angular velocity of the station.', m: 1, ms: ['A1 ω = √(9.81 ÷ 120) = 0.286 rad/s'], n: [0.28592], u: 'rad/s' },
        { q: 'A 70 kg astronaut runs along the rim at 5.0 m/s relative to the floor, in the direction of rotation. Find the force the floor exerts on the astronaut.', m: 3, ms: ['M1 speed in the inertial frame = ωR + v = 34.3 + 5.0 = 39.3 m/s', 'M1 F = m(ωR + v)²/R', 'A1 F = 901 N'], n: [901.43], u: 'N' },
        { q: 'Explain, using the Coriolis force, why the astronaut feels lighter when running the other way.', m: 2, ms: ['B1 the Coriolis force −2mω × v reverses when the velocity relative to the station reverses', 'B1 running against the rotation it points towards the axis, reducing the apparent weight, because the astronaut now goes round more slowly in the inertial frame'] }
      ]
    }
  ]
};
