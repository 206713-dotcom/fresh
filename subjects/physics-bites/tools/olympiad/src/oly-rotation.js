module.exports = {
  index: { s: 'M', t: 'Rigid-body rotation and rolling', d: 'Moments of inertia, torque and angular momentum, and how they explain rolling races, spinning skaters, balls that start to roll and the sweet spot of a bat.' },
  data: {
    ideas: [
      {
        h: 'Moment of inertia: mass and where it is',
        p: [
          'For a body turning about a fixed axis with angular velocity ω, every particle moves in a circle at speed ω<i>r</i>. Adding up ½<i>m</i>(ω<i>r</i>)² over all the particles gives a kinetic energy ½<i>I</i>ω², where <i>I</i> = Σ<i>m</i><i>r</i>² is the <b>moment of inertia</b>. It plays the part that mass plays in straight-line motion.',
          'Mass far from the axis counts much more than mass close to it, because of the <i>r</i>². A ring, with all its mass at the rim, has <i>I</i> = <i>MR</i>². A uniform disc of the same mass and radius has only half that, because much of its mass is near the centre. A solid sphere has 2/5 <i>MR</i>², and a thin hollow sphere 2/3 <i>MR</i>².',
          'For a thin uniform rod of length <i>L</i>, the moment of inertia is <i>ML</i>²/12 about its centre and <i>ML</i>²/3 about one end. It is a good habit to write every result as <i>I</i> = <i>kMR</i>² and remember the number <i>k</i>: it controls everything about rolling.'
        ],
        f: '<i>I</i> = Σ<i>m</i><i>r</i><sup>2</sup>:<span class="q1"></span> ring <i>MR</i><sup>2</sup>,<span class="q1"></span> disc ½<i>MR</i><sup>2</sup>,<span class="q1"></span> sphere <span class="fr"><span>2</span><span>5</span></span><i>MR</i><sup>2</sup>,<span class="q1"></span> rod <span class="fr"><span><i>ML</i><sup>2</sup></span><span>12</span></span>',
        x: {
          q: 'Show by integration that a thin uniform rod of mass <i>M</i> and length <i>L</i> has <i>I</i> = <i>ML</i>²/12 about its centre, and evaluate it for a 0.60 kg rod 1.2 m long.',
          s: [
            'Cut the rod into small pieces of length d<i>x</i> at distance <i>x</i> from the centre. Each has mass (<i>M</i>/<i>L</i>) d<i>x</i>.',
            '<i>I</i> = ∫ <i>x</i>² (<i>M</i>/<i>L</i>) d<i>x</i> from −<i>L</i>/2 to <i>L</i>/2 = (<i>M</i>/<i>L</i>) × [<i>x</i>³/3] = (<i>M</i>/<i>L</i>) × 2 × (<i>L</i>/2)³/3 = <i>ML</i>²/12.',
            'For the rod: 0.60 × 1.2² ÷ 12 = 0.072 kg m².'
          ],
          a: '<i>I</i> = <i>ML</i>²/12 = 0.072 kg m².'
        }
      },
      {
        h: 'The parallel and perpendicular axis theorems',
        p: [
          'You rarely need to integrate. The <b>parallel axis theorem</b> says that the moment of inertia about any axis is the moment of inertia about a parallel axis through the centre of mass, plus <i>Md</i>², where <i>d</i> is the distance between the axes. So the centre-of-mass axis always gives the smallest value. For a rod about one end, <i>ML</i>²/12 + <i>M</i>(<i>L</i>/2)² = <i>ML</i>²/3.',
          'The <b>perpendicular axis theorem</b> works only for flat objects, laminas. If <i>x</i> and <i>y</i> lie in the plane and <i>z</i> is perpendicular to it, then <i>I</i><sub><i>z</i></sub> = <i>I</i><sub><i>x</i></sub> + <i>I</i><sub><i>y</i></sub>, because <i>x</i>² + <i>y</i>² = <i>r</i>². For a disc, symmetry makes the moments about any two diameters equal, so each is half of ½<i>MR</i>², which is ¼<i>MR</i>².'
        ],
        f: '<i>I</i> = <i>I</i><sub>cm</sub> + <i>Md</i><sup>2</sup>,<span class="q2"></span> lamina: <i>I</i><sub><i>z</i></sub> = <i>I</i><sub><i>x</i></sub> + <i>I</i><sub><i>y</i></sub>',
        x: {
          q: 'A uniform disc has mass 2.0 kg and radius 0.30 m. Find its moment of inertia about a diameter, about a line in its plane that touches the rim, and about an axis perpendicular to the disc through a point on the rim.',
          s: [
            'About its central perpendicular axis, <i>I</i> = ½ × 2.0 × 0.30² = 0.090 kg m². By the perpendicular axis theorem each diameter has half of this: 0.045 kg m².',
            'A tangent in the plane is parallel to a diameter at distance <i>R</i>: 0.045 + 2.0 × 0.30² = 0.225 kg m².',
            'The perpendicular axis through the rim is parallel to the central axis at distance <i>R</i>: 0.090 + 0.18 = 0.270 kg m².'
          ],
          a: '0.045 kg m², 0.225 kg m² and 0.270 kg m².'
        }
      },
      {
        h: 'Torque makes angular acceleration',
        p: [
          'A force <b>F</b> applied at position <b>r</b> from an axis has a turning effect, the <b>torque</b> τ = <i>rF</i> sin θ, where θ is the angle between <b>r</b> and <b>F</b>. Only the part of the force at right angles to <b>r</b> turns the body.',
          'For a rigid body turning about a fixed axis, the rotational version of Newton’s second law is τ = <i>I</i>α, where α is the angular acceleration. It also holds about the centre of mass, even when the centre of mass is accelerating. About any other moving point, take care: it can give wrong answers.',
          'In a problem with strings over a heavy pulley, the tensions on the two sides are no longer equal: their difference times the radius is the torque that spins the pulley up. The pulley adds an effective mass <i>I</i>/<i>r</i>² to the moving system.'
        ],
        f: 'τ = <i>rF</i> <span class="up">sin</span> θ = <i>I</i>α,<span class="q2"></span> <i>a</i> = α<i>r</i> for a string that does not slip',
        x: {
          q: 'A light string is wound round a uniform disc-shaped pulley of mass 4.0 kg and radius 0.20 m, free to turn on a fixed horizontal axle. A 1.0 kg mass hangs from the string. Find its acceleration and the tension in the string.',
          s: [
            'For the hanging mass: <i>mg</i> − <i>T</i> = <i>ma</i>. For the pulley: <i>Tr</i> = <i>I</i>α = ½<i>Mr</i>² × <i>a</i>/<i>r</i>, so <i>T</i> = ½<i>Ma</i>.',
            'Adding: <i>mg</i> = (<i>m</i> + ½<i>M</i>)<i>a</i>, so <i>a</i> = 1.0 × 9.81 ÷ (1.0 + 2.0) = 3.27 m/s².',
            '<i>T</i> = ½ × 4.0 × 3.27 = 6.54 N, less than the weight of 9.81 N.'
          ],
          a: '3.27 m/s²; 6.54 N.'
        }
      },
      {
        h: 'Angular momentum and its conservation',
        p: [
          'Angular momentum about an axis is <i>L</i> = <i>I</i>ω for a rigid body, and <i>mvr</i><sub>⊥</sub> for a particle, where <i>r</i><sub>⊥</sub> is the perpendicular distance from the axis to its line of motion. The net external torque equals the rate of change of angular momentum, so with no external torque, angular momentum is conserved.',
          'A spinning skater who pulls in her arms reduces <i>I</i>, so ω rises. Her kinetic energy, <i>L</i>²/2<i>I</i>, goes up: her arm muscles do work pulling the arms inwards against their tendency to fly out.',
          'When a ball hits a rod that is pivoted, linear momentum is not conserved, because the pivot can push. But the pivot’s force passes through the axis and has no torque about it, so angular momentum about the pivot is conserved. Choosing the right point to take angular momentum about is often the whole trick.'
        ],
        f: '<i>L</i> = <i>I</i>ω,<span class="q2"></span> τ = <span class="fr"><span>d<i>L</i></span><span>d<i>t</i></span></span>,<span class="q2"></span> <i>E</i><sub>k</sub> = ½<i>I</i>ω<sup>2</sup> = <span class="fr"><span><i>L</i><sup>2</sup></span><span>2<i>I</i></span></span>',
        x: {
          q: 'A skater spins at 2.0 rad/s with her arms out, when her moment of inertia is 3.6 kg m². She pulls her arms in, reducing it to 1.2 kg m². Find her new angular velocity and the change in her kinetic energy.',
          s: [
            'Angular momentum is conserved: 3.6 × 2.0 = 1.2ω, so ω = 6.0 rad/s.',
            'Before: ½ × 3.6 × 2.0² = 7.2 J. After: ½ × 1.2 × 6.0² = 21.6 J.',
            'Her kinetic energy rises by 14.4 J, supplied by the work her muscles do pulling her arms in.'
          ],
          a: '6.0 rad/s; the kinetic energy triples, from 7.2 J to 21.6 J.'
        }
      },
      {
        h: 'Rolling without slipping',
        p: [
          'A wheel of radius <i>r</i> rolls without slipping when the point touching the ground is momentarily at rest. Then the speed of the centre is <i>v</i> = ω<i>r</i>, and the top of the wheel moves at 2<i>v</i>.',
          'The kinetic energy has two parts, ½<i>mv</i>² for the motion of the centre of mass and ½<i>I</i>ω² for the spin. With <i>I</i> = <i>kmr</i>², the total is ½<i>mv</i>²(1 + <i>k</i>). Rolling down a slope, the lost potential energy must be shared, so a body with a large <i>k</i> moves more slowly. The acceleration down a slope is <i>g</i> sin θ/(1 + <i>k</i>), whatever the mass or radius.',
          'So in a race down a slope, a solid sphere (<i>k</i> = 0.4) beats a solid cylinder (0.5), which beats a hollow sphere (0.67), which beats a hoop (1). Static friction is what makes the body spin, but it does no work, because the contact point does not move. The friction needed is <i>mg</i> sin θ × <i>k</i>/(1 + <i>k</i>), so rolling needs μ ≥ tan θ × <i>k</i>/(1 + <i>k</i>).'
        ],
        f: '<i>v</i> = ω<i>r</i>,<span class="q2"></span> <i>E</i><sub>k</sub> = ½<i>mv</i><sup>2</sup>(1 + <i>k</i>),<span class="q2"></span> <i>a</i> = <span class="fr"><span><i>g</i> <span class="up">sin</span> θ</span><span>1 + <i>k</i></span></span>',
        x: {
          q: 'A solid ball rolls without slipping from rest down a 30° slope, dropping a height of 2.0 m. Find its acceleration, its speed at the bottom and the least coefficient of friction needed.',
          s: [
            'For a solid sphere <i>k</i> = 2/5, so <i>a</i> = 9.81 × sin 30° ÷ 1.4 = 3.50 m/s².',
            'Energy: <i>mgh</i> = ½<i>mv</i>² × 1.4, so <i>v</i> = √(2 × 9.81 × 2.0 ÷ 1.4) = 5.29 m/s, slower than the 6.26 m/s of a sliding block.',
            'μ ≥ tan 30° × (2/5) ÷ (7/5) = 0.577 × 2/7 = 0.165.'
          ],
          a: '3.50 m/s²; 5.29 m/s; μ at least 0.165.'
        }
      },
      {
        h: 'From sliding to rolling, and the sweet spot',
        p: [
          'A bowling ball is usually launched sliding, without spin. Kinetic friction slows the centre and spins the ball up until the contact point stops slipping. Friction acts at the contact point, so about any point on the ground its torque is zero, and so is the torque of gravity and the normal force together. So angular momentum about a point on the ground is conserved, and that gives the final speed in one line: <i>mv</i><sub>0</sub><i>r</i> = <i>mvr</i> + <i>I</i><i>v</i>/<i>r</i>, so <i>v</i> = <i>v</i><sub>0</sub>/(1 + <i>k</i>). For a solid ball that is 5/7 of the launch speed.',
          'A bat or a rod held at one end and struck has a <b>centre of percussion</b>, the sweet spot. Strike it there and the hand feels no sudden jolt, because the push of the blow speeds up the centre of mass at exactly the rate needed for the handle to turn without moving. For a uniform rod pivoted at one end, the sweet spot is two thirds of the way along. In general it is at a distance <i>I</i><sub>pivot</sub>/(<i>Mh</i>) from the pivot, where <i>h</i> is the distance from pivot to centre of mass.'
        ],
        f: '<i>v</i><sub>final</sub> = <span class="fr"><span><i>v</i><sub>0</sub></span><span>1 + <i>k</i></span></span>,<span class="q2"></span> sweet spot: <i>b</i> = <span class="fr"><span><i>I</i><sub>pivot</sub></span><span><i>Mh</i></span></span> = <span class="fr"><span>2</span><span>3</span></span><i>L</i> for a rod',
        x: {
          q: 'A bowling ball is launched at 7.0 m/s with no spin. The coefficient of kinetic friction with the lane is 0.10. Find its speed when it starts to roll, how long it slides, and how far.',
          s: [
            'Angular momentum about a point on the lane is conserved, so <i>v</i> = 7.0 ÷ (1 + 2/5) = 5.0 m/s.',
            'While sliding, friction decelerates the centre at μ<i>g</i> = 0.981 m/s², so the time is (7.0 − 5.0) ÷ 0.981 = 2.04 s.',
            'The distance is (7.0² − 5.0²) ÷ (2 × 0.981) = 12.2 m. Two sevenths of the kinetic energy is lost to friction on the way.'
          ],
          a: '5.0 m/s, after 2.04 s and 12.2 m.'
        }
      }
    ],
    qs: [
      {
        q: 'A solid sphere, a solid cylinder, a hollow sphere and a hoop are released together and roll without slipping down the same slope. Which reaches the bottom first?',
        o: ['The hoop', 'The hollow sphere', 'The solid cylinder', 'The solid sphere'],
        a: 3,
        w: ['The hoop has the largest I/mr², so it is the slowest.', 'A hollow sphere has I/mr² = 2/3, more than the solid shapes.', 'A solid cylinder has I/mr² = 1/2, more than the solid sphere’s 2/5.', ''],
        e: 'The acceleration is g sin θ/(1 + k) with k = I/mr². The solid sphere has the smallest k, 2/5, so the least of its energy goes into spinning.'
      },
      {
        q: 'A skater spinning on smooth ice pulls her arms in. What happens to her angular momentum and her kinetic energy?',
        o: ['Both stay the same', 'Angular momentum stays the same; kinetic energy increases', 'Angular momentum increases; kinetic energy stays the same', 'Both increase'],
        a: 1,
        w: ['Her kinetic energy L²/2I rises as I falls.', '', 'With no external torque her angular momentum cannot change.', 'Her angular momentum is fixed because there is no external torque.'],
        e: 'No external torque, so L = Iω is conserved. Kinetic energy L²/2I increases as I decreases; her muscles supply the extra energy.'
      },
      {
        q: 'What is the moment of inertia of a thin uniform rod of mass <i>M</i> and length <i>L</i> about an axis through one end, perpendicular to the rod?',
        o: ['<i>ML</i>²/12', '<i>ML</i>²/3', '<i>ML</i>²/4', '<i>ML</i>²'],
        a: 1,
        w: ['That is about the centre, which gives the smallest value.', '', 'That would be a point mass M at the centre, ignoring the spread of the rod.', 'That would put all the mass at the far end.'],
        e: 'By the parallel axis theorem, ML²/12 + M(L/2)² = ML²/12 + ML²/4 = ML²/3.'
      },
      {
        q: 'A uniform rod of length <i>L</i> hangs from a pivot at its top end. Where should it be struck so that the pivot feels no sideways impulse?',
        o: ['At <i>L</i>/2 from the pivot', 'At <i>L</i> from the pivot', 'At 2<i>L</i>/3 from the pivot', 'At <i>L</i>/3 from the pivot'],
        a: 2,
        w: ['Struck at its centre, a free rod would slide sideways without turning, so the pivot must push the top along to make it turn.', 'Struck at the end, a free rod would spin so much that its top moved backwards, so the pivot must hold the top back.', '', 'Struck there, the rod does not turn enough, and the pivot must push the top along.'],
        e: 'The sweet spot is at I/(Mh) = (ML²/3) ÷ (ML/2) = 2L/3. Striking there makes the rod turn about the pivot with no help from it.'
      }
    ]
  },
  lesson: {
    big: 'Spinning things obey the same laws as things moving in straight lines, once you translate mass into moment of inertia, force into torque and momentum into angular momentum. That translation explains why a solid ball beats a hoop down a slope, why a skater spins faster with her arms in, and why a bat has a sweet spot. Rotation problems are a favourite in olympiad papers because choosing the right axis turns a hard problem into an easy one.',
    sec: [
      {
        h: 'Moment of inertia',
        p: [
          'The moment of inertia <i>I</i> = Σ<i>mr</i>² measures how hard it is to change a body’s rotation about a given axis. It depends on the axis as well as on the body: a rod is four times as hard to spin about its end as about its centre.',
          'For continuous bodies, replace the sum by an integral. For a ring every bit of mass is at distance <i>R</i>, so <i>I</i> = <i>MR</i>². A disc is a set of rings: <i>I</i> = ∫<i>r</i>² × (2<i>M</i><i>r</i>/<i>R</i>²) d<i>r</i> = ½<i>MR</i>². A solid sphere is a stack of discs, which gives 2/5 <i>MR</i>².'
        ],
        eq: 'hoop <i>MR</i><sup>2</sup>,<span class="q1"></span> disc or cylinder ½<i>MR</i><sup>2</sup>,<span class="q1"></span> solid sphere <span class="fr"><span>2</span><span>5</span></span><i>MR</i><sup>2</sup>,<span class="q1"></span> hollow sphere <span class="fr"><span>2</span><span>3</span></span><i>MR</i><sup>2</sup>,<span class="q1"></span> rod <span class="fr"><span>1</span><span>12</span></span><i>ML</i><sup>2</sup> or <span class="fr"><span>1</span><span>3</span></span><i>ML</i><sup>2</sup>'
      },
      {
        h: 'Parallel and perpendicular axes',
        p: [
          'Parallel axis theorem: <i>I</i> = <i>I</i><sub>cm</sub> + <i>Md</i>². It works only when you start from the axis through the centre of mass. To move between two axes that are not through the centre of mass, go through the centre-of-mass axis: subtract one <i>Md</i>² and add the other.',
          'Perpendicular axis theorem, for flat bodies only: <i>I</i><sub><i>z</i></sub> = <i>I</i><sub><i>x</i></sub> + <i>I</i><sub><i>y</i></sub>. A thin square plate of side <i>a</i> has <i>I</i> = <i>Ma</i>²/12 about a line through its centre parallel to a side, so about the axis through its centre perpendicular to the plate it has <i>Ma</i>²/6.'
        ],
        eq: '<i>I</i> = <i>I</i><sub>cm</sub> + <i>Md</i><sup>2</sup>,<span class="q2"></span> <i>I</i><sub><i>z</i></sub> = <i>I</i><sub><i>x</i></sub> + <i>I</i><sub><i>y</i></sub>',
        warn: 'The perpendicular axis theorem is false for a thick body. A solid sphere has the same <i>I</i> about all three axes, 2/5 <i>MR</i>², and the sum of two of them is not the third.'
      },
      {
        h: 'Torque and angular acceleration',
        p: [
          'Torque is the turning effect of a force: τ = <i>rF</i> sin θ, or force times the perpendicular distance from the axis to its line of action. The rotational form of Newton’s second law, τ = <i>I</i>α, is valid about a fixed axis, or about the centre of mass even when it accelerates.',
          'For rigid-body problems, write one equation for the linear motion of the centre of mass and one for the rotation about it, then link them with a constraint such as <i>a</i> = α<i>r</i> for rolling or for a string that does not slip.'
        ],
        eq: '<i>F</i><sub>ext</sub> = <i>Ma</i><sub>cm</sub>,<span class="q2"></span> τ<sub>cm</sub> = <i>I</i><sub>cm</sub>α'
      },
      {
        h: 'Angular momentum',
        p: [
          'The angular momentum of a particle about a point is <b>r</b> × <i>m</i><b>v</b>, of size <i>mvr</i><sub>⊥</sub>. Even a particle moving in a straight line has angular momentum about a point that is not on its line. For a rigid body turning about a fixed axis it is <i>I</i>ω.',
          'External torque changes angular momentum. When the only external forces pass through a point, take angular momentum about that point and it is conserved. This is why a ball striking a pivoted rod conserves angular momentum about the pivot but not linear momentum, and why a sliding ball conserves angular momentum about a point on the ground.',
          'In a collision where a body sticks to a rotating object, angular momentum is conserved but kinetic energy is not; the loss works just like a perfectly inelastic collision in a line.'
        ],
        eq: '<i>L</i> = <i>I</i>ω = <i>m</i><i>v</i><i>r</i><sub>⊥</sub>,<span class="q2"></span> τ<sub>ext</sub> = 0 ⇒ <i>L</i> = constant'
      },
      {
        h: 'Rolling and rotational kinetic energy',
        p: [
          'Rolling without slipping links the speed of the centre and the spin: <i>v</i> = ω<i>r</i>. The kinetic energy is ½<i>mv</i>² + ½<i>I</i>ω² = ½<i>mv</i>²(1 + <i>k</i>), with <i>k</i> = <i>I</i>/<i>mr</i>².',
          'Rolling can also be seen as pure rotation about the contact point, which is instantaneously at rest. The moment of inertia about that point is <i>I</i> + <i>mr</i>² = <i>mr</i>²(1 + <i>k</i>), and taking torques about it gives the rolling acceleration in one line.',
          'Static friction keeps a body rolling but does no work, so mechanical energy is conserved. If the friction needed is more than μ<i>N</i>, the body slips as well as rolls, and energy is then lost.'
        ],
        eq: '<i>E</i><sub>k</sub> = ½<i>mv</i><sup>2</sup> + ½<i>I</i>ω<sup>2</sup>,<span class="q2"></span> <i>v</i><sub>bottom</sub> = √<span class="sq"><span class="fr"><span>2<i>gh</i></span><span>1 + <i>k</i></span></span></span>',
        box: '<b>Loop the loop.</b> A small solid ball rolling round a vertical loop of radius <i>R</i> needs a starting height of 2.7<i>R</i>, not the 2.5<i>R</i> of a sliding bead, because part of its energy is tied up in spin.'
      },
      {
        h: 'Sliding into rolling',
        p: [
          'A ball that is launched sliding, or with the wrong spin, rubs on the ground until its contact point stops slipping. While it slides, kinetic friction μ<i>mg</i> both slows the centre and changes the spin.',
          'The quick method is to take angular momentum about a fixed point on the ground. Friction and the normal force act at the ground, and the normal force balances the weight, so there is no net torque about that point. With backspin, the spin term counts against the forward motion, and if the backspin is strong enough the ball ends up rolling backwards: a hoop thrown forwards with backspin can come back to you.'
        ],
        eq: '<i>mv</i><sub>0</sub><i>r</i> − <i>I</i>ω<sub>0</sub> = <i>mvr</i> + <i>I</i><span class="fr"><span><i>v</i></span><span><i>r</i></span></span>,<span class="q2"></span> <i>v</i> = <span class="fr"><span><i>v</i><sub>0</sub> − <i>k</i><i>r</i>ω<sub>0</sub></span><span>1 + <i>k</i></span></span>'
      },
      {
        h: 'The centre of percussion',
        p: [
          'Strike a free rod with an impulse <i>J</i> at a distance <i>b</i> from its centre of mass. The centre of mass moves off at <i>J</i>/<i>M</i>, and the rod spins at ω = <i>Jb</i>/<i>I</i><sub>cm</sub>. On the far side of the centre of mass, at distance <i>h</i>, the spin moves the rod backwards at ω<i>h</i>. Where the two cancel, that point stays still for an instant: <i>h</i> = <i>I</i><sub>cm</sub>/(<i>Mb</i>), or <i>b</i> = <i>I</i><sub>cm</sub>/(<i>Mh</i>).',
          'So if you hold a bat at that point, a ball hitting it at distance <i>b</i> sends no jolt into your hands. For a uniform rod held at one end, the sweet spot is two thirds of the way down. Engineers use the same idea to design hammers, swords and the striker of a bell.'
        ],
        eq: 'pivot to sweet spot: <i>h</i> + <i>b</i> = <i>h</i> + <span class="fr"><span><i>I</i><sub>cm</sub></span><span><i>Mh</i></span></span> = <span class="fr"><span><i>I</i><sub>pivot</sub></span><span><i>Mh</i></span></span>'
      }
    ],
    derive: [
      { say: 'A round body of mass <i>m</i>, radius <i>r</i> and moment of inertia <i>I</i> = <i>kmr</i>² rolls without slipping down a slope of angle θ. Along the slope, gravity pulls it down and static friction <i>f</i> acts up the slope.', eq: '<i>mg</i> <span class="up">sin</span> θ − <i>f</i> = <i>ma</i>' },
      { say: 'Friction is the only force with a torque about the centre of mass, because gravity acts at the centre and the normal force points through it.', eq: '<i>fr</i> = <i>I</i>α = <i>kmr</i><sup>2</sup> α' },
      { say: 'Rolling without slipping links the two accelerations.', eq: '<i>a</i> = α<i>r</i><span class="q1"></span>⇒<span class="q1"></span> <i>f</i> = <i>kma</i>', why: 'The contact point stays at rest, so the centre moves forwards by exactly the arc length the rim turns through.' },
      { say: 'Substitute the friction into the first equation and solve for the acceleration.', eq: '<i>mg</i> <span class="up">sin</span> θ = <i>ma</i>(1 + <i>k</i>)<span class="q1"></span>⇒<span class="q1"></span> <i>a</i> = <span class="fr"><span><i>g</i> <span class="up">sin</span> θ</span><span>1 + <i>k</i></span></span>', why: 'Mass and radius both cancel: only the shape, through <i>k</i>, decides who wins the race.' },
      { say: 'The friction needed is therefore a fixed fraction of the weight’s component along the slope.', eq: '<i>f</i> = <span class="fr"><span><i>k</i></span><span>1 + <i>k</i></span></span> <i>mg</i> <span class="up">sin</span> θ' },
      { say: 'Static friction can be at most μ<i>mg</i> cos θ, so the body rolls without slipping only if the slope is gentle enough.', eq: 'μ ≥ <span class="fr"><span><i>k</i></span><span>1 + <i>k</i></span></span> <span class="up">tan</span> θ', why: 'A hoop, with <i>k</i> = 1, needs μ of at least ½ tan θ, half as much again as the ⅓ tan θ that a solid cylinder needs on the same slope.' }
    ],
    keys: [
      '<span class="m"><i>I</i> = Σ<i>mr</i><sup>2</sup></span>: hoop <i>MR</i>², disc ½<i>MR</i>², solid sphere 2/5 <i>MR</i>², rod <i>ML</i>²/12 about its centre. Use <span class="m"><i>I</i> = <i>I</i><sub>cm</sub> + <i>Md</i><sup>2</sup></span> and, for flat bodies, <span class="m"><i>I</i><sub><i>z</i></sub> = <i>I</i><sub><i>x</i></sub> + <i>I</i><sub><i>y</i></sub></span>.',
      'Torque <span class="m">τ = <i>I</i>α</span> about a fixed axis or the centre of mass; angular momentum <span class="m"><i>L</i> = <i>I</i>ω</span> is conserved when there is no external torque about the chosen point.',
      'Rolling: <span class="m"><i>v</i> = ω<i>r</i></span>, kinetic energy <span class="m">½<i>mv</i><sup>2</sup>(1 + <i>k</i>)</span>, acceleration down a slope <span class="m"><i>g</i> <span class="up">sin</span> θ/(1 + <i>k</i>)</span>. Static friction does no work.',
      'A ball launched sliding ends up rolling at <span class="m"><i>v</i><sub>0</sub>/(1 + <i>k</i>)</span>, 5/7 of its launch speed for a solid sphere, by conserving angular momentum about a point on the ground.',
      'The sweet spot of a body pivoted at distance <i>h</i> from its centre of mass is at <span class="m"><i>I</i><sub>pivot</sub>/<i>Mh</i></span> from the pivot, 2<i>L</i>/3 for a uniform rod.'
    ],
    worked: [
      {
        q: 'A uniform rod of mass 1.2 kg and length 0.90 m hangs at rest from a pivot at its top end. A 0.10 kg lump of putty moving horizontally at 8.0 m/s hits the bottom end and sticks. Find the angular velocity just after the impact, the kinetic energy lost, and the greatest angle the rod swings to.',
        steps: [
          'The pivot can push on the rod during the impact, so linear momentum is not conserved. Its force passes through the pivot, so angular momentum about the pivot is.',
          'Before: <i>mvL</i> = 0.10 × 8.0 × 0.90 = 0.72 kg m²/s. After: <i>I</i> = <i>ML</i>²/3 + <i>mL</i>² = 0.324 + 0.081 = 0.405 kg m², so ω = 0.72 ÷ 0.405 = 1.78 rad/s.',
          'The kinetic energy falls from ½ × 0.10 × 8.0² = 3.2 J to ½ × 0.405 × 1.78² = 0.64 J, so 2.56 J is lost.',
          'As it swings up, the rod’s centre rises by (<i>L</i>/2)(1 − cos θ) and the putty by <i>L</i>(1 − cos θ). So 0.64 = (1.2 × 9.81 × 0.45 + 0.10 × 9.81 × 0.90)(1 − cos θ) = 6.18(1 − cos θ).',
          '1 − cos θ = 0.1036, so θ = 26.3°.'
        ],
        ans: '1.78 rad/s; 2.56 J lost; it swings up to 26.3°.'
      },
      {
        q: 'A yo-yo is a uniform disc of mass 0.20 kg and radius 3.0 cm, with its string wound round a thin axle of radius 1.0 cm. The top of the string is held still and the yo-yo falls. Find its acceleration and the tension in the string.',
        steps: [
          'The yo-yo rolls down the string, so <i>a</i> = α<i>r</i> with <i>r</i> = 0.010 m, the axle radius.',
          'Linear: <i>mg</i> − <i>T</i> = <i>ma</i>. Rotation about the centre: <i>Tr</i> = <i>I</i>α = <i>I</i><i>a</i>/<i>r</i>, so <i>T</i> = <i>Ia</i>/<i>r</i>².',
          '<i>I</i> = ½ × 0.20 × 0.030² = 9.0 × 10⁻⁵ kg m², so <i>I</i>/<i>mr</i>² = 9.0 × 10⁻⁵ ÷ (0.20 × 1.0 × 10⁻⁴) = 4.5.',
          'Adding the equations: <i>a</i> = <i>g</i>/(1 + 4.5) = 9.81 ÷ 5.5 = 1.78 m/s².',
          '<i>T</i> = <i>m</i>(<i>g</i> − <i>a</i>) = 0.20 × (9.81 − 1.78) = 1.61 N, most of its weight of 1.96 N.'
        ],
        ans: '1.78 m/s²; 1.61 N. The thin axle makes <i>k</i> large, so the yo-yo falls slowly.'
      },
      {
        q: 'A small solid ball rolls without slipping down a track and round a vertical loop of radius 0.40 m. Treating the ball’s radius as negligible, from what least height above the bottom of the loop must it start?',
        steps: [
          'At the top of the loop the track can only push down, so gravity must at least supply the centripetal force: <i>mv</i>²/<i>R</i> ≥ <i>mg</i>, so <i>v</i>² ≥ <i>gR</i>.',
          'Energy from the start to the top: <i>mgh</i> = <i>mg</i> × 2<i>R</i> + ½<i>mv</i>²(1 + 2/5).',
          'With <i>v</i>² = <i>gR</i>: <i>h</i> = 2<i>R</i> + 0.7<i>R</i> = 2.7<i>R</i> = 2.7 × 0.40 = 1.08 m.'
        ],
        ans: '1.08 m, compared with 1.00 m for a bead sliding without friction.'
      }
    ],
    mistakes: [
      ['Using <i>I</i> = <i>MR</i>² for every round object.', 'Only a thin hoop has <i>MR</i>². A disc has ½<i>MR</i>² and a solid sphere 2/5 <i>MR</i>²; the difference decides rolling races.'],
      ['Applying the parallel axis theorem between two axes, neither of which passes through the centre of mass.', '<i>I</i> = <i>I</i><sub>cm</sub> + <i>Md</i>² needs <i>I</i><sub>cm</sub>. Go back to the centre-of-mass axis first.'],
      ['Saying friction does work on a body that rolls without slipping.', 'The contact point is momentarily at rest, so static friction does no work. Energy is lost only if the body slips.'],
      ['Conserving linear momentum when a ball hits a pivoted rod.', 'The pivot exerts an impulse. Conserve angular momentum about the pivot instead.'],
      ['Assuming the skater’s kinetic energy is conserved as she pulls her arms in.', 'Angular momentum is conserved; kinetic energy <i>L</i>²/2<i>I</i> increases, and her muscles supply the difference.']
    ],
    exam: [
      {
        q: 'A thin hoop of mass 0.50 kg and radius 0.25 m is thrown along a level floor. It leaves the hand with its centre moving forwards at 3.0 m/s, spinning backwards at 15 rad/s. The coefficient of kinetic friction is 0.20. (a) Explain why angular momentum about a point on the floor is conserved while the hoop slides. (b) Find the velocity of the hoop once it rolls without slipping. (c) Find how long it slides. (d) Find the kinetic energy lost.',
        m: 11,
        sol: [
          '(a) The forces are gravity, the normal force and friction. Gravity and the normal force are equal and opposite and act along the same vertical line, so their torques cancel. Friction acts along the floor, so it has no torque about any point on the floor. With no net torque, angular momentum about that point is constant.',
          '(b) Take forwards and forward spin as positive. Initially <i>L</i> = <i>mv</i><sub>0</sub><i>R</i> − <i>I</i>ω<sub>0</sub> = 0.50 × 3.0 × 0.25 − 0.50 × 0.25² × 15 = 0.375 − 0.469 = −0.094 kg m²/s.',
          'Once it rolls, <i>L</i> = <i>mvR</i> + <i>I</i>(<i>v</i>/<i>R</i>) = 2<i>mRv</i> = 0.25<i>v</i>. So <i>v</i> = −0.094 ÷ 0.25 = −0.375 m/s: the hoop ends up rolling back towards the thrower.',
          '(c) While it slides, friction μ<i>mg</i> acts backwards, so the centre decelerates at μ<i>g</i> = 1.96 m/s² throughout. The velocity changes from +3.0 to −0.375 m/s, a change of 3.375 m/s, which takes 3.375 ÷ 1.96 = 1.72 s.',
          'Check with the spin: the same friction reduces the backspin at μ<i>g</i>/<i>R</i> = 7.85 rad/s², and after 1.72 s the spin is −15 + 13.5 = −1.5 rad/s, matching <i>v</i>/<i>R</i> = −0.375 ÷ 0.25 = −1.5 rad/s.',
          '(d) Initially <i>E</i> = ½ × 0.50 × 3.0² + ½ × 0.03125 × 15² = 2.25 + 3.52 = 5.77 J. Finally <i>E</i> = <i>mv</i>² = 0.50 × 0.375² = 0.070 J. The loss is 5.70 J, almost all the energy.'
        ]
      },
      {
        q: 'A uniform rod of mass 0.80 kg and length 1.00 m lies at rest on smooth ice. A 0.20 kg lump of putty slides at 6.0 m/s at right angles to the rod, hits one end and sticks. (a) Find where the new centre of mass is and how fast it moves. (b) Find the angular velocity of the rod after the impact. (c) Find the fraction of the kinetic energy lost.',
        m: 10,
        sol: [
          '(a) The new centre of mass is 0.20 × 0.50 ÷ 1.00 = 0.10 m from the rod’s centre, towards the struck end. No external horizontal force acts, so its speed is 0.20 × 6.0 ÷ 1.00 = 1.2 m/s.',
          '(b) Take angular momentum about the new centre of mass. Before the impact, only the putty moves, along a line 0.50 − 0.10 = 0.40 m from that point, so <i>L</i> = 0.20 × 6.0 × 0.40 = 0.48 kg m²/s.',
          'The moment of inertia about the new centre of mass: rod, <i>ML</i>²/12 + <i>M</i>(0.10)² = 0.0667 + 0.0080 = 0.0747 kg m²; putty, 0.20 × 0.40² = 0.032 kg m². The total is 0.1067 kg m².',
          'ω = 0.48 ÷ 0.1067 = 4.5 rad/s.',
          '(c) Before: ½ × 0.20 × 6.0² = 3.6 J. After: ½ × 1.00 × 1.2² + ½ × 0.1067 × 4.5² = 0.72 + 1.08 = 1.80 J.',
          'Half the kinetic energy, 1.80 J, is lost in the sticking. The spin keeps 1.08 J, which is why a free rod soaks up less of the blow than a pivoted one would.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'What is the moment of inertia of a thin hoop of mass <i>M</i> and radius <i>R</i> about its central axis, perpendicular to its plane?', o: ['½<i>MR</i>²', '<i>MR</i>²', '2/5 <i>MR</i>²', '2<i>MR</i>²'], k: 1, w: 'Every bit of the hoop is at distance R from the axis, so I = ΣmR² = MR².' },
    { t: 'mc', d: 2, q: 'A solid cylinder and a thin-walled hollow cylinder of the same mass and radius roll from rest down the same slope. Which reaches the bottom first?', o: ['The solid cylinder', 'The hollow cylinder', 'They arrive together', 'It depends on their mass'], k: 0, w: 'a = g sin θ/(1 + k). The solid cylinder has k = ½ and the hollow one k = 1, so the solid one accelerates faster. Mass and radius cancel.' },
    { t: 'mc', d: 2, q: 'A spinning skater pulls her arms in so that her angular velocity triples. By what factor does her kinetic energy change?', o: ['It stays the same', 'It triples', 'It increases nine times', 'It falls to a third'], k: 1, w: 'L = Iω is fixed, so I falls to a third. Kinetic energy ½Iω² = ½Lω, which triples.' },
    { t: 'mc', d: 3, q: 'A solid cylinder is set sliding along a rough floor at speed <i>v</i><sub>0</sub> with no spin. What is its speed once it rolls without slipping?', o: ['<i>v</i><sub>0</sub>/2', '5<i>v</i><sub>0</sub>/7', '2<i>v</i><sub>0</sub>/3', '<i>v</i><sub>0</sub>'], k: 2, w: 'Angular momentum about a point on the floor is conserved: mv₀r = mvr(1 + k) with k = ½, so v = 2v₀/3. (5/7 is the answer for a solid sphere.)' },
    {
      t: 'sq', d: 1,
      q: 'A thin uniform rod has mass 0.50 kg and length 0.60 m.',
      p: [
        { q: 'Find its moment of inertia about an axis through one end, perpendicular to the rod.', m: 1, ms: ['A1 I = ML²/3 = 0.50 × 0.36 ÷ 3 = 0.060 kg m²'], n: [0.06], u: 'kg m²' },
        { q: 'Find its moment of inertia about a parallel axis 0.10 m from one end.', m: 2, ms: ['M1 I = ML²/12 + Md² with d = 0.30 − 0.10 = 0.20 m', 'A1 I = 0.015 + 0.020 = 0.035 kg m²'], n: [0.035], u: 'kg m²' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'Masses of 3.0 kg and 1.0 kg hang on either side of a string over a pulley. The pulley is a uniform disc of mass 2.0 kg and radius 0.10 m, and the string does not slip on it.',
      p: [
        { q: 'Find the acceleration of the masses.', m: 3, ms: ['M1 (3.0 − 1.0)g = (3.0 + 1.0 + I/r²)a', 'C1 I/r² = ½M = 1.0 kg', 'A1 a = 3.92 m/s²'], n: [3.924], u: 'm/s²' },
        { q: 'Find the tension in the string on the side of the 3.0 kg mass.', m: 1, ms: ['A1 T = 3.0 × (9.81 − 3.92) = 17.7 N'], n: [17.658], u: 'N' },
        { q: 'Explain why the tensions on the two sides of the pulley are different.', m: 2, ms: ['B1 the pulley has mass, so a net torque is needed to give it angular acceleration', 'B1 that torque comes from the difference between the two tensions times the radius'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A solid cylinder rolls without slipping from rest, 3.0 m down a slope inclined at 25° to the horizontal.',
      p: [
        { q: 'Find its speed at the bottom.', m: 3, ms: ['M1 a = g sin θ/(1 + ½)', 'C1 a = 2.76 m/s²', 'A1 v = √(2 × 2.76 × 3.0) = 4.07 m/s'], n: [4.0723], u: 'm/s' },
        { q: 'Find the least coefficient of static friction needed for it to roll without slipping.', m: 2, ms: ['M1 μ ≥ tan θ × k/(1 + k) with k = ½', 'A1 μ = 0.155'], n: [0.15544], u: '' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A turntable with moment of inertia 0.15 kg m² spins freely at 3.0 rad/s. A 0.40 kg lump of clay is dropped onto it and sticks 0.20 m from the axis.',
      p: [
        { q: 'Find the new angular velocity.', m: 2, ms: ['M1 0.15 × 3.0 = (0.15 + 0.40 × 0.20²)ω', 'A1 ω = 2.71 rad/s'], n: [2.7108], u: 'rad/s' },
        { q: 'Find the kinetic energy lost.', m: 2, ms: ['M1 0.675 J before and ½ × 0.166 × 2.71² = 0.610 J after', 'A1 0.065 J'], n: [0.06506], u: 'J' },
        { q: 'Explain why kinetic energy is not conserved even though angular momentum is.', m: 2, ms: ['B1 the clay slides on the turntable before it moves with it, and friction between them dissipates energy as heat', 'B1 friction between them is internal, so it exerts no external torque and angular momentum is still conserved'] }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A uniform rod of mass 2.0 kg and length 1.2 m hangs at rest from a pivot at its top. A 20 g bullet moving horizontally at 250 m/s embeds itself in the rod 0.80 m below the pivot.',
      p: [
        { q: 'Find the angular velocity of the rod just after the impact.', m: 3, ms: ['M1 angular momentum about the pivot: 0.020 × 250 × 0.80 = Iω', 'C1 I = 2.0 × 1.2² ÷ 3 + 0.020 × 0.80² = 0.973 kg m²', 'A1 ω = 4.11 rad/s'], n: [4.1118], u: 'rad/s' },
        { q: 'Find the greatest angle the rod swings to from the vertical.', m: 3, ms: ['M1 ½Iω² = 8.22 J', 'M1 8.22 = (2.0 × 9.81 × 0.60 + 0.020 × 9.81 × 0.80)(1 − cos θ)', 'A1 θ = 71.9°'], n: [71.904], u: '°' },
        { q: 'The bullet strikes two thirds of the way down the rod. Explain why the pivot exerts almost no sideways impulse on the rod during the impact.', m: 2, ms: ['B1 that point is the centre of percussion, or sweet spot, of a rod pivoted at its end', 'B1 the impulse gives the centre of mass exactly the speed it needs to turn about the pivot, so the pivot does not need to push'] }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A uniform rod of length 0.90 m is pivoted at one end and hangs vertically.',
      p: [
        { q: 'Find the distance from the pivot of its centre of percussion.', m: 2, ms: ['M1 b = I_pivot/(Mh) = (ML²/3) ÷ (ML/2)', 'A1 b = 2L/3 = 0.60 m'], n: [0.6], u: 'm' },
        { q: 'The free end is struck with a horizontal impulse of 2.0 N s. Find the size of the impulse the pivot exerts.', m: 3, ms: ['M1 about the pivot: JL = (ML²/3)ω, so Mω L/2 = 3J/2', 'M1 linear: J + J_pivot = M v_cm = 3J/2', 'A1 J_pivot = J/2 = 1.0 N s'], n: [1.0], u: 'N s' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A bowling ball, a uniform solid sphere, is launched along a lane at 8.0 m/s with no spin. The coefficient of kinetic friction is 0.12.',
      p: [
        { q: 'Find its speed when it starts to roll without slipping.', m: 2, ms: ['M1 angular momentum about a point on the lane: mv₀r = mvr(1 + 2/5)', 'A1 v = 5v₀/7 = 5.71 m/s'], n: [5.7143], u: 'm/s' },
        { q: 'Find how far it slides before it rolls.', m: 2, ms: ['M1 deceleration μg = 1.18 m/s² and s = (v₀² − v²)/(2μg)', 'A1 s = 13.3 m'], n: [13.314], u: 'm' },
        { q: 'Explain why angular momentum about a point on the lane is conserved while the ball slides.', m: 2, ms: ['B1 friction acts along the lane, so it has no torque about a point on the lane', 'B1 gravity and the normal force are equal and opposite along the same line, so their torques cancel'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A thin uniform disc has mass 0.50 kg and radius 0.12 m.',
      p: [
        { q: 'State the perpendicular axis theorem and the condition for using it.', m: 2, ms: ['B1 for a flat body, the moment of inertia about an axis perpendicular to it equals the sum of the moments about two perpendicular axes in its plane through the same point', 'B1 it applies only to thin flat bodies, laminas'] },
        { q: 'Find the moment of inertia of the disc about a diameter.', m: 1, ms: ['A1 I = ¼MR² = 1.8 × 10⁻³ kg m²'], n: [0.0018], u: 'kg m²' },
        { q: 'Find its moment of inertia about a line in its plane that touches its rim.', m: 1, ms: ['A1 I = ¼MR² + MR² = 9.0 × 10⁻³ kg m²'], n: [0.009], u: 'kg m²' }
      ]
    }
  ]
};
