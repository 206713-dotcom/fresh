module.exports = {
  index: { s: 'M', t: 'Momentum, the centre-of-mass frame and variable mass', d: 'Solving collisions the olympiad way, in the frame of the centre of mass, and handling systems that gain or lose mass, from rockets to conveyor belts.' },
  data: {
    ideas: [
      {
        h: 'The centre of mass moves as if all the mass were there',
        p: [
          'The centre of mass of a system is the mass-weighted average position of its parts. For two bodies on a line it lies between them, closer to the heavier one, so that <i>m</i><sub>1</sub><i>d</i><sub>1</sub> = <i>m</i><sub>2</sub><i>d</i><sub>2</sub>.',
          'Add Newton’s second law for every part of the system. The internal forces come in equal and opposite pairs, so they cancel, and what is left is the total external force equals the total mass times the acceleration of the centre of mass. The centre of mass moves like a single particle carrying all the mass, pushed only by the external forces.',
          'So if there is no external force, the centre of mass keeps a steady velocity, however violently the parts push on each other. A shell that explodes in flight scatters its fragments, but their centre of mass carries on along the same parabola.'
        ],
        f: '<b>R</b><sub>cm</sub> = <span class="fr"><span>Σ<i>m</i><sub><i>i</i></sub><b>r</b><sub><i>i</i></sub></span><span><i>M</i></span></span>,<span class="q2"></span> <i>M</i><b>a</b><sub>cm</sub> = <b>F</b><sub>ext</sub>',
        x: {
          q: 'A 70 kg man stands at one end of a 210 kg boat at rest on still water. He walks 4.0 m to the other end. How far does the boat move? Ignore water resistance.',
          s: [
            'There is no horizontal external force, and everything starts at rest, so the centre of mass of man plus boat cannot move.',
            'If the boat moves back by <i>x</i>, the man moves forward by 4.0 − <i>x</i> relative to the water. The mass-weighted displacements must cancel: 70(4.0 − <i>x</i>) = 210<i>x</i>.',
            '280 − 70<i>x</i> = 210<i>x</i>, so <i>x</i> = 280 ÷ 280 = 1.0 m.'
          ],
          a: 'The boat moves 1.0 m backwards; the man moves 3.0 m forwards relative to the water.'
        }
      },
      {
        h: 'The centre-of-mass frame',
        p: [
          'The centre-of-mass frame, or CM frame, is the frame that moves with the centre of mass, at velocity <i>V</i> = (<i>m</i><sub>1</sub><i>u</i><sub>1</sub> + <i>m</i><sub>2</sub><i>u</i><sub>2</sub>)/(<i>m</i><sub>1</sub> + <i>m</i><sub>2</sub>). In it the total momentum is zero, so the two bodies always move in opposite directions with momenta of equal size.',
          'The kinetic energy in any frame splits neatly into two parts: the energy of the whole mass moving with the centre of mass, ½<i>MV</i>², plus the kinetic energy measured in the CM frame. This is König’s theorem.',
          'In a collision with no external forces, the centre of mass keeps moving at <i>V</i>, so the first part can never change. Only the kinetic energy in the CM frame can be turned into heat, sound or deformation. A perfectly inelastic collision, where the bodies stick together, loses all of it and no more.'
        ],
        f: '<i>V</i> = <span class="fr"><span><i>m</i><sub>1</sub><i>u</i><sub>1</sub> + <i>m</i><sub>2</sub><i>u</i><sub>2</sub></span><span><i>m</i><sub>1</sub> + <i>m</i><sub>2</sub></span></span>,<span class="q2"></span> <i>E</i><sub>k</sub> = ½<i>MV</i><sup>2</sup> + <i>E</i><sub>k, CM</sub>',
        x: {
          q: 'A 2.0 kg trolley moving at 6.0 m/s hits a 4.0 kg trolley at rest. What is the most kinetic energy the collision could possibly dissipate?',
          s: [
            '<i>V</i> = 2.0 × 6.0 ÷ 6.0 = 2.0 m/s.',
            'The total kinetic energy is ½ × 2.0 × 6.0² = 36 J. The part tied to the centre of mass is ½ × 6.0 × 2.0² = 12 J, and it must survive.',
            'The most that can be lost is 36 − 12 = 24 J, which happens if the trolleys stick together.'
          ],
          a: '24 J, two thirds of the original kinetic energy.'
        }
      },
      {
        h: 'Elastic collisions are trivial in the CM frame',
        p: [
          'In the CM frame the two momenta are equal and opposite before the collision, and they must still be equal and opposite afterwards. In an elastic collision the kinetic energy is also unchanged. The only way to satisfy both is for each body to leave with the same speed it arrived with in that frame. In one dimension, each velocity simply reverses.',
          'That gives a three-step recipe. Find <i>V</i>. Subtract it to get each velocity in the CM frame and reverse them. Add <i>V</i> back. The result is a neat formula: each final velocity is 2<i>V</i> minus the initial velocity.',
          'Two limits are worth remembering. Equal masses swap velocities, which is why a Newton’s cradle works. A light ball hitting a very heavy one at rest bounces back with its speed unchanged, while a heavy ball hitting a light one at rest sends it off at twice the heavy ball’s speed.'
        ],
        f: '<i>v</i><sub>1</sub> = 2<i>V</i> − <i>u</i><sub>1</sub>,<span class="q2"></span> <i>v</i><sub>2</sub> = 2<i>V</i> − <i>u</i><sub>2</sub>',
        x: {
          q: 'The 2.0 kg trolley at 6.0 m/s now collides elastically with the 4.0 kg trolley at rest. Find both final velocities.',
          s: [
            '<i>V</i> = 2.0 m/s, as before. In the CM frame the trolleys move at 6.0 − 2.0 = 4.0 m/s and 0 − 2.0 = −2.0 m/s.',
            'The elastic collision reverses these to −4.0 m/s and +2.0 m/s.',
            'Adding <i>V</i> back gives −2.0 m/s and 4.0 m/s. Check: the kinetic energy is ½ × 2.0 × 2.0² + ½ × 4.0 × 4.0² = 4 + 32 = 36 J, as before.'
          ],
          a: 'The 2.0 kg trolley rebounds at 2.0 m/s; the 4.0 kg trolley moves off at 4.0 m/s.'
        }
      },
      {
        h: 'Reduced mass and the coefficient of restitution',
        p: [
          'The kinetic energy in the CM frame can be written in terms of the relative velocity alone: it is ½μ<i>u</i><sub>rel</sub>², where μ = <i>m</i><sub>1</sub><i>m</i><sub>2</sub>/(<i>m</i><sub>1</sub> + <i>m</i><sub>2</sub>) is the <b>reduced mass</b>. The reduced mass is smaller than either mass, and close to the lighter one when the other is much heavier.',
          'Real collisions are partly elastic. The <b>coefficient of restitution</b> <i>e</i> is the speed at which the bodies separate divided by the speed at which they approach. In the CM frame each velocity reverses and shrinks by the factor <i>e</i>. A value of 1 is elastic and 0 means they stick.',
          'Since the relative speed drops by a factor <i>e</i>, the CM kinetic energy drops by <i>e</i>², and the energy lost is ½μ<i>u</i><sub>rel</sub>²(1 − <i>e</i>²).'
        ],
        f: 'μ = <span class="fr"><span><i>m</i><sub>1</sub><i>m</i><sub>2</sub></span><span><i>m</i><sub>1</sub> + <i>m</i><sub>2</sub></span></span>,<span class="q2"></span> <i>e</i> = <span class="fr"><span><i>v</i><sub>2</sub> − <i>v</i><sub>1</sub></span><span><i>u</i><sub>1</sub> − <i>u</i><sub>2</sub></span></span>,<span class="q2"></span> Δ<i>E</i> = ½μ<i>u</i><sub>rel</sub><sup>2</sup>(1 − <i>e</i><sup>2</sup>)',
        x: {
          q: 'A 3.0 kg ball and a 1.0 kg ball approach each other with a relative speed of 8.0 m/s. The coefficient of restitution is 0.50. How much kinetic energy is lost?',
          s: [
            'μ = 3.0 × 1.0 ÷ 4.0 = 0.75 kg.',
            'The kinetic energy in the CM frame is ½ × 0.75 × 8.0² = 24 J.',
            'The fraction lost is 1 − 0.50² = 0.75, so 24 × 0.75 = 18 J is lost, whatever the separate velocities of the balls.'
          ],
          a: '18 J.'
        }
      },
      {
        h: 'Collisions in two dimensions',
        p: [
          'In two dimensions, momentum is conserved separately along <i>x</i> and along <i>y</i>. For an elastic collision between equal masses with one at rest, there is a beautiful result: they always move off at right angles. Momentum conservation says <b>u</b> = <b>v</b><sub>1</sub> + <b>v</b><sub>2</sub>, a triangle of vectors. Energy conservation says <i>u</i>² = <i>v</i><sub>1</sub>² + <i>v</i><sub>2</sub>², which is Pythagoras. A triangle that obeys Pythagoras has a right angle, so <b>v</b><sub>1</sub> and <b>v</b><sub>2</sub> are perpendicular. Snooker players use this every day.',
          'The CM frame shows what is possible for any masses. There, each body leaves at its arrival speed but in any direction, so in the lab its velocity is <b>V</b> plus a vector of fixed length that can point anywhere: its tip lies on a circle. If a heavy body of mass <i>m</i><sub>1</sub> hits a lighter one at rest, that circle is smaller than <i>V</i>, so the heavy body cannot be deflected by more than an angle with sin θ<sub>max</sub> = <i>m</i><sub>2</sub>/<i>m</i><sub>1</sub>. This is how Rutherford’s team knew that a large-angle bounce of an alpha particle needed a heavy nucleus.'
        ],
        f: 'equal masses, elastic: <b>v</b><sub>1</sub> ⊥ <b>v</b><sub>2</sub>,<span class="q2"></span> <span class="up">sin</span> θ<sub>max</sub> = <span class="fr"><span><i>m</i><sub>2</sub></span><span><i>m</i><sub>1</sub></span></span> (<i>m</i><sub>1</sub> > <i>m</i><sub>2</sub>)',
        x: {
          q: 'A snooker ball moving at 2.0 m/s strikes an identical ball at rest, elastically, and is deflected by 30° from its original direction. Find both final speeds.',
          s: [
            'The final velocities are at right angles and form a right-angled triangle with the initial velocity as hypotenuse.',
            'The cue ball keeps 2.0 × cos 30° = 1.73 m/s.',
            'The struck ball moves at 2.0 × sin 30° = 1.0 m/s, at 60° to the original direction on the other side.'
          ],
          a: '1.73 m/s and 1.0 m/s, at right angles.'
        }
      },
      {
        h: 'Variable mass: rockets, conveyor belts and raindrops',
        p: [
          'When a system gains or loses mass, apply momentum conservation to a short time d<i>t</i>, keeping track of every piece of mass. For a rocket of mass <i>m</i> that throws out exhaust at speed <i>u</i> relative to itself, the result is the rocket equation: the gain in speed depends only on the exhaust speed and on the ratio of starting to final mass.',
          'The logarithm is cruel. To reach a speed twice the exhaust speed needs a mass ratio of e², about 7.4, and three times needs about 20. That is why rockets are mostly fuel and are built in stages.',
          'When sand falls vertically onto a conveyor belt moving at <i>v</i>, at a rate of <i>k</i> kilograms per second, the belt must give it momentum <i>kv</i> every second, so the belt needs a force <i>kv</i> and a power <i>kv</i>². But the sand gains kinetic energy at only ½<i>kv</i>². The other half is always turned into heat by friction while the sand slides before it catches up with the belt, whatever the belt is made of.',
          'A raindrop falling through a cloud sweeps up droplets as it falls. The new mass arrives at rest and must be speeded up, so the drop accelerates at less than <i>g</i>. A careful model, with the drop growing in proportion to the area it sweeps, gives a steady acceleration of <i>g</i>/7.'
        ],
        f: 'Δ<i>v</i> = <i>u</i> <span class="up">ln</span><span class="fr"><span><i>m</i><sub>0</sub></span><span><i>m</i><sub>1</sub></span></span>,<span class="q2"></span> conveyor: <i>F</i> = <i>kv</i>, <i>P</i> = <i>kv</i><sup>2</sup> = 2 × <span class="fr"><span>d<i>E</i><sub>k</sub></span><span>d<i>t</i></span></span>',
        x: {
          q: 'A rocket in deep space has an exhaust speed of 3000 m/s. Three quarters of its starting mass is fuel. What speed does it gain by burning all the fuel?',
          s: [
            'The mass ratio is <i>m</i><sub>0</sub>/<i>m</i><sub>1</sub> = 1 ÷ 0.25 = 4.',
            'Δ<i>v</i> = 3000 × ln 4 = 3000 × 1.386.',
            'Δ<i>v</i> = 4.16 × 10³ m/s.'
          ],
          a: '4.16 km/s, which is still only about half of orbital speed.'
        }
      }
    ],
    qs: [
      {
        q: 'Two bodies collide with no external forces acting. In the centre-of-mass frame, what is the total momentum before and after the collision?',
        o: ['Zero before and zero after', 'The same non-zero value before and after', 'Zero before, but not after an inelastic collision', 'It depends on the coefficient of restitution'],
        a: 0,
        w: ['', 'The CM frame is defined as the frame in which the total momentum is zero.', 'Momentum is conserved in every collision, elastic or not.', 'The coefficient of restitution affects the kinetic energy, not the total momentum.'],
        e: 'The CM frame moves at V = Σmu/M, so the total momentum in it is zero. With no external force V is constant, so it stays zero after the collision.'
      },
      {
        q: 'A trolley collides with an identical trolley at rest and they stick together. What fraction of the kinetic energy is lost?',
        o: ['A quarter', 'Half', 'Three quarters', 'All of it'],
        a: 1,
        w: ['The joined trolleys move at half the speed with twice the mass, which keeps only half the energy.', '', 'That would need the combined speed to be lower than momentum conservation allows.', 'The centre of mass is still moving, so its share of kinetic energy, ½MV², cannot be lost.'],
        e: 'The combined speed is u/2, so the final energy is ½(2m)(u/2)² = ¼mu², half the original ½mu². In general, when a body hits another at rest and sticks, the fraction lost is m₂/(m₁ + m₂), which is ½ for equal masses.'
      },
      {
        q: 'Sand drops vertically onto a conveyor belt that moves at a steady speed. How does the power the motor must supply compare with the rate at which the sand gains kinetic energy?',
        o: ['They are equal', 'The power is half the rate', 'The power is twice the rate', 'The power is four times the rate'],
        a: 2,
        w: ['That would mean no energy is lost while the sand slides, but friction always dissipates some.', 'The motor must supply at least the kinetic energy the sand gains.', '', 'The force is kv and the power kv², which is twice ½kv², not four times.'],
        e: 'The force is the rate of change of momentum, kv, so the power is kv². The sand gains kinetic energy at ½kv², so exactly half the power is dissipated as heat while the sand slips on the belt.'
      },
      {
        q: 'A heavy ball moving at speed <i>u</i> hits a light ball at rest head-on and elastically. Roughly how fast does the light ball move off?',
        o: ['<i>u</i>/2', '<i>u</i>', '4<i>u</i>', '2<i>u</i>'],
        a: 3,
        w: ['The light ball must move faster than the heavy one after the collision, not slower.', 'Equal speeds would only happen for equal masses.', 'That would give the light ball more energy than the heavy ball had.', ''],
        e: 'The CM moves at almost u. In the CM frame the light ball approaches at u and bounces back at u, so in the lab it leaves at 2V − 0 ≈ 2u.'
      }
    ]
  },
  lesson: {
    big: 'Momentum conservation is one of the deepest laws in physics, and the frame of the centre of mass is the place where it is simplest. Olympiad collision problems that look like pages of algebra in the lab frame often take three lines in the CM frame. The same careful bookkeeping of momentum handles systems whose mass changes, from rockets to conveyor belts.',
    sec: [
      {
        h: 'The centre of mass and its motion',
        p: [
          'The centre of mass of a system is <b>R</b> = Σ<i>m</i><b>r</b>/<i>M</i>. Its velocity is the total momentum divided by the total mass, and its acceleration is set by the external forces alone, because internal forces cancel in pairs by Newton’s third law.',
          'This gives a quick way into many problems. With no external force along a direction, the centre of mass does not accelerate along it. If everything starts at rest, the centre of mass does not move at all, so a person walking on a floating boat, a cat jumping off a skateboard or an astronaut pushing off a space station must all send something the other way.'
        ],
        eq: '<i>M</i><b>V</b> = Σ<i>m</i><sub><i>i</i></sub><b>v</b><sub><i>i</i></sub> = <b>p</b><sub>total</sub>,<span class="q2"></span> <i>M</i> <span class="fr"><span>d<b>V</b></span><span>d<i>t</i></span></span> = <b>F</b><sub>ext</sub>'
      },
      {
        h: 'The CM frame and the split of kinetic energy',
        p: [
          'Measure every velocity relative to the centre of mass: <b>v</b> = <b>V</b> + <b>v</b>*. Then the kinetic energy is ½<i>MV</i>² + Σ½<i>m</i><i>v</i>*², because the cross term is <b>V</b> · Σ<i>m</i><b>v</b>*, and the total momentum in the CM frame is zero.',
          'For two bodies, the CM-frame energy is ½μ<i>v</i><sub>rel</sub>², where μ is the reduced mass. This is the energy available in a collision: the energy that can be dissipated, or that can be used to make new particles in an accelerator. It is why physicists collide two beams head-on, where the lab frame is the CM frame, instead of firing one beam at a fixed target, where most of the energy is locked up in the motion of the centre of mass.'
        ],
        eq: '<i>E</i><sub>k</sub> = ½<i>MV</i><sup>2</sup> + ½μ<i>v</i><sub>rel</sub><sup>2</sup>,<span class="q2"></span> μ = <span class="fr"><span><i>m</i><sub>1</sub><i>m</i><sub>2</sub></span><span><i>m</i><sub>1</sub> + <i>m</i><sub>2</sub></span></span>'
      },
      {
        h: 'Collisions in one dimension',
        p: [
          'In the CM frame a collision in one dimension does one thing: it reverses the velocities and multiplies them by the coefficient of restitution <i>e</i>. Every one-dimensional collision follows from that rule. Change to the CM frame by subtracting <i>V</i>, reverse and scale by <i>e</i>, then add <i>V</i> back.',
          'This gives <i>v</i> = (1 + <i>e</i>)<i>V</i> − <i>e</i><i>u</i> for each body. For <i>e</i> = 1 it becomes 2<i>V</i> − <i>u</i>, and for <i>e</i> = 0 both bodies end at <i>V</i>.',
          'The coefficient of restitution of a ball bouncing on the floor can be measured from heights: the rebound speed is <i>e</i> times the impact speed, so the rebound height is <i>e</i>² times the drop height.'
        ],
        eq: '<i>v</i> = (1 + <i>e</i>)<i>V</i> − <i>e</i><i>u</i>,<span class="q2"></span> <i>h</i><sub>rebound</sub> = <i>e</i><sup>2</sup><i>h</i>'
      },
      {
        h: 'Collisions in two dimensions',
        p: [
          'In two dimensions, resolve momentum along two perpendicular directions. With an elastic collision you also have energy, giving three equations; with four unknown velocity components, one more fact is always needed, such as one final direction.',
          'In the CM frame an elastic collision only turns the velocities: each keeps its speed, and the two stay equal and opposite. All the possible outcomes in the lab lie on a circle of radius <i>v</i>* centred on the tip of <b>V</b>. Drawing that circle answers questions about maximum deflection, and shows why equal masses with one at rest separate at 90°.'
        ],
        box: '<b>Sanity check.</b> In every collision, the kinetic energy after must not be more than before, unless something such as an explosion or a spring releases stored energy. If your answer gains energy, look for a sign error.'
      },
      {
        h: 'Rockets',
        p: [
          'A rocket throws mass backwards at speed <i>u</i> relative to itself. Momentum conservation over a short time gives <i>m</i> d<i>v</i> = −<i>u</i> d<i>m</i>, which integrates to the rocket equation. The thrust is <i>u</i> times the rate at which mass is ejected.',
          'Launched vertically in a uniform gravitational field, the rocket also loses <i>g</i> every second, so after burning for a time <i>t</i> its speed is <i>u</i> ln(<i>m</i><sub>0</sub>/<i>m</i>) − <i>gt</i>. Burning fast wastes less to gravity, but the thrust must at least exceed the weight at lift-off.',
          'Staging helps because an empty tank is dead weight. Dropping it lets each later stage start with a better mass ratio.'
        ],
        eq: 'thrust = <i>u</i> <span class="fr"><span>d<i>m</i></span><span>d<i>t</i></span></span>,<span class="q2"></span> <i>v</i> = <i>u</i> <span class="up">ln</span><span class="fr"><span><i>m</i><sub>0</sub></span><span><i>m</i></span></span> − <i>g</i><i>t</i>'
      },
      {
        h: 'Gaining mass: conveyors, chains and raindrops',
        p: [
          'When mass at rest is picked up by something moving at <i>v</i>, the force needed is <i>v</i> d<i>m</i>/d<i>t</i>, even if <i>v</i> stays constant. Using <i>F</i> = <i>ma</i> here gives zero, which is wrong: Newton’s law in the form <i>F</i> = d<i>p</i>/d<i>t</i> is the safe one, applied to a system whose mass you define carefully.',
          'Picking up mass is always an inelastic collision. For a conveyor belt the loss is exactly half the work done, because each grain is accelerated from 0 to <i>v</i> by friction from a surface moving at <i>v</i>: the belt moves twice as far as the grain while the friction acts.'
        ],
        warn: 'Do not write <i>F</i> = <i>m</i> d<i>v</i>/d<i>t</i> + <i>v</i> d<i>m</i>/d<i>t</i> without thinking. It is only right when the added mass arrives at rest. In general use the velocity of the incoming mass relative to the body.'
      }
    ],
    derive: [
      { say: 'At time <i>t</i> a rocket of mass <i>m</i> moves at <i>v</i> in deep space. Over a short time d<i>t</i> it ejects a small mass δ<i>m</i> of exhaust backwards at speed <i>u</i> relative to itself.', eq: '<i>p</i><sub>before</sub> = <i>m</i><i>v</i>' },
      { say: 'Afterwards the rocket has mass <i>m</i> − δ<i>m</i> and speed <i>v</i> + δ<i>v</i>, and the exhaust moves at <i>v</i> − <i>u</i> in the ground frame.', eq: '<i>p</i><sub>after</sub> = (<i>m</i> − δ<i>m</i>)(<i>v</i> + δ<i>v</i>) + δ<i>m</i>(<i>v</i> − <i>u</i>)' },
      { say: 'No external force acts, so the two momenta are equal. Expand and drop the product of two small quantities, δ<i>m</i> δ<i>v</i>.', eq: '<i>m</i> δ<i>v</i> = <i>u</i> δ<i>m</i>', why: 'Everything else cancels: the rocket and the exhaust both started with velocity <i>v</i>.' },
      { say: 'The rocket’s mass falls by δ<i>m</i>, so write d<i>m</i> = −δ<i>m</i> and separate the variables.', eq: 'd<i>v</i> = −<i>u</i> <span class="fr"><span>d<i>m</i></span><span><i>m</i></span></span>' },
      { say: 'Integrate from the starting mass <i>m</i><sub>0</sub> to the final mass <i>m</i><sub>1</sub>.', eq: 'Δ<i>v</i> = −<i>u</i> [<span class="up">ln</span> <i>m</i>]<sub><i>m</i><sub>0</sub></sub><sup><i>m</i><sub>1</sub></sup> = <i>u</i> <span class="up">ln</span><span class="fr"><span><i>m</i><sub>0</sub></span><span><i>m</i><sub>1</sub></span></span>', why: 'The answer does not depend on how fast the fuel is burnt, only on the exhaust speed and the mass ratio.' },
      { say: 'Dividing <i>m</i> δ<i>v</i> = <i>u</i> δ<i>m</i> by d<i>t</i> also gives the thrust, the force the exhaust exerts on the rocket.', eq: '<i>m</i> <span class="fr"><span>d<i>v</i></span><span>d<i>t</i></span></span> = <i>u</i> <span class="fr"><span>δ<i>m</i></span><span>d<i>t</i></span></span> = thrust' }
    ],
    keys: [
      'The centre of mass moves as if all the mass were there and all external forces acted on it: <span class="m"><i>M</i><b>a</b><sub>cm</sub> = <b>F</b><sub>ext</sub></span>.',
      'Kinetic energy is <span class="m">½<i>MV</i><sup>2</sup> + ½μ<i>v</i><sub>rel</sub><sup>2</sup></span>. Only the second part, the energy in the CM frame, can be lost in a collision.',
      'In the CM frame a one-dimensional collision reverses the velocities and multiplies them by <i>e</i>. An elastic collision gives <span class="m"><i>v</i> = 2<i>V</i> − <i>u</i></span>, and the energy lost is <span class="m">½μ<i>u</i><sub>rel</sub><sup>2</sup>(1 − <i>e</i><sup>2</sup>)</span>.',
      'Equal masses, elastic, one at rest: they separate at 90°. A heavy body hitting a lighter one at rest is deflected at most by <span class="m"><span class="up">sin</span> θ = <i>m</i><sub>2</sub>/<i>m</i><sub>1</sub></span>.',
      'Rocket: <span class="m">Δ<i>v</i> = <i>u</i> <span class="up">ln</span>(<i>m</i><sub>0</sub>/<i>m</i><sub>1</sub>)</span>. A conveyor picking up mass at rate <i>k</i> needs force <i>kv</i> and power <i>kv</i>², twice the rate of gain of kinetic energy.'
    ],
    worked: [
      {
        q: 'An alpha particle (mass 4 u) collides elastically with a proton (mass 1 u) at rest. What is the largest angle through which the alpha particle can be deflected?',
        steps: [
          'Let the alpha particle arrive at speed <i>u</i>. The centre of mass moves at <i>V</i> = 4<i>u</i>/5.',
          'In the CM frame the alpha particle moves at <i>u</i> − <i>V</i> = <i>u</i>/5, and an elastic collision keeps this speed but can turn it to any direction.',
          'So in the lab the alpha particle’s final velocity is <b>V</b> plus a vector of length <i>u</i>/5. Its tip lies on a circle of radius <i>u</i>/5 centred a distance 4<i>u</i>/5 from the origin.',
          'The greatest angle is when the velocity is a tangent to that circle: sin θ = (<i>u</i>/5) ÷ (4<i>u</i>/5) = 1/4, so θ = 14.5°. This is <i>m</i><sub>2</sub>/<i>m</i><sub>1</sub>, as the general rule says.'
        ],
        ans: '14.5°. A heavier particle can never be turned back by a lighter one.'
      },
      {
        q: 'A ball is dropped from 1.80 m onto a hard floor. The coefficient of restitution is 0.70. Find the height of the first bounce, the total distance travelled before it comes to rest, and the total time.',
        steps: [
          'Each bounce multiplies the speed by <i>e</i> and the height by <i>e</i>², so the first rebound reaches 0.49 × 1.80 = 0.882 m.',
          'The distance is the drop plus twice each rebound height: <i>h</i>(1 + 2<i>e</i>² + 2<i>e</i>⁴ + …) = <i>h</i>(1 + <i>e</i>²)/(1 − <i>e</i>²) = 1.80 × 1.49 ÷ 0.51 = 5.26 m.',
          'The first fall takes <i>t</i><sub>0</sub> = √(2<i>h</i>/<i>g</i>) = √(3.60 ÷ 9.81) = 0.606 s. Each later bounce, up and down, takes 2<i>t</i><sub>0</sub> times a power of <i>e</i>, because flight time is proportional to launch speed.',
          'Total time = <i>t</i><sub>0</sub>(1 + 2<i>e</i> + 2<i>e</i>² + …) = <i>t</i><sub>0</sub>(1 + <i>e</i>)/(1 − <i>e</i>) = 0.606 × 1.70 ÷ 0.30 = 3.43 s.'
        ],
        ans: '0.882 m; 5.26 m; 3.43 s. The ball makes infinitely many bounces in a finite time.'
      },
      {
        q: 'Gravel falls vertically onto a conveyor belt at 30 kg/s. The belt moves at a steady 1.5 m/s. Find the force the motor must apply, the power it supplies, and the rate at which heat is produced.',
        steps: [
          'Every second the belt gives 30 kg of gravel a horizontal momentum of 30 × 1.5 = 45 kg m/s, so the force is 45 N.',
          'The power is force times the belt speed: 45 × 1.5 = 67.5 W.',
          'The gravel gains kinetic energy at ½ × 30 × 1.5² = 33.75 W.',
          'The rest, 67.5 − 33.75 = 33.75 W, becomes heat as each piece of gravel slides on the belt before it reaches the belt’s speed.'
        ],
        ans: '45 N; 67.5 W; 33.8 W of heat, exactly half the power.'
      }
    ],
    mistakes: [
      ['Conserving kinetic energy in a collision that is not stated to be elastic.', 'Momentum is always conserved when there is no external force; kinetic energy only in an elastic collision. Use e, or the fact that the bodies stick.'],
      ['Defining the coefficient of restitution with speeds of the separate bodies, or with the wrong signs.', 'e is the relative speed of separation divided by the relative speed of approach, both measured along the line of impact.'],
      ['Reversing the velocities in the lab frame for an elastic collision.', 'Velocities reverse only in the CM frame. Subtract V first, reverse, then add V back.'],
      ['Using F = ma for a rocket or a conveyor belt, or writing Δv = u Δm/m for a large mass change.', 'Use momentum over a short time and integrate: the logarithm comes from the mass changing all the time.'],
      ['Assuming the conveyor motor’s power all goes into kinetic energy.', 'Exactly half is dissipated while the material slides up to the belt’s speed.']
    ],
    exam: [
      {
        q: 'A 1.0 kg ball moving at 9.0 m/s strikes a 2.0 kg ball at rest, head-on. The coefficient of restitution is 0.50. (a) Find the velocity of the centre of mass. (b) Find the velocities of both balls in the CM frame before and after the collision. (c) Find their velocities in the lab after the collision. (d) Find the kinetic energy lost, and check it with the reduced mass.',
        m: 10,
        sol: [
          '(a) <i>V</i> = 1.0 × 9.0 ÷ 3.0 = 3.0 m/s.',
          '(b) Before: the 1.0 kg ball moves at 9.0 − 3.0 = 6.0 m/s and the 2.0 kg ball at 0 − 3.0 = −3.0 m/s. Their momenta, +6.0 and −6.0 kg m/s, add to zero, as they must.',
          'After: each velocity reverses and is multiplied by <i>e</i> = 0.50, giving −3.0 m/s and +1.5 m/s.',
          '(c) Adding <i>V</i> back: the 1.0 kg ball stops dead, at 0 m/s, and the 2.0 kg ball moves at 4.5 m/s. Momentum check: 2.0 × 4.5 = 9.0 kg m/s, as before.',
          '(d) Before: ½ × 1.0 × 9.0² = 40.5 J. After: ½ × 2.0 × 4.5² = 20.25 J. So 20.25 J is lost, half the original energy.',
          'With μ = 1.0 × 2.0 ÷ 3.0 = 0.667 kg, the loss is ½μ<i>u</i><sub>rel</sub>²(1 − <i>e</i>²) = ½ × 0.667 × 81 × 0.75 = 20.25 J, which agrees.'
        ]
      },
      {
        q: 'A single-stage rocket has a starting mass of 5.0 × 10⁵ kg, of which 4.0 × 10⁵ kg is fuel. It burns fuel at 2000 kg/s, with exhaust speed 2800 m/s relative to the rocket. (a) Find the speed it gains in deep space by burning all its fuel. (b) Find its thrust and its accelerations at the start and the end of the burn in deep space. (c) It is now launched vertically from the Earth’s surface. Ignoring air resistance and taking <i>g</i> as constant, find its speed when the fuel runs out. (d) Explain why the answer to (c) is smaller, and why burning faster would help.',
        m: 10,
        sol: [
          '(a) The mass ratio is 5.0 × 10⁵ ÷ 1.0 × 10⁵ = 5.0, so Δ<i>v</i> = 2800 × ln 5 = 2800 × 1.609 = 4.51 × 10³ m/s.',
          '(b) Thrust = <i>u</i> d<i>m</i>/d<i>t</i> = 2800 × 2000 = 5.6 × 10⁶ N.',
          'At the start the acceleration is 5.6 × 10⁶ ÷ 5.0 × 10⁵ = 11.2 m/s². At the end it is 5.6 × 10⁶ ÷ 1.0 × 10⁵ = 56 m/s², five times larger, because the same thrust pushes a lighter rocket.',
          '(c) The burn lasts 4.0 × 10⁵ ÷ 2000 = 200 s. Gravity removes <i>g</i> every second, so <i>v</i> = 4506 − 9.81 × 200 = 4506 − 1962 = 2.54 × 10³ m/s.',
          '(d) While the engines fire, gravity steals speed at 9.81 m/s every second; this is called gravity loss. At lift-off the net acceleration is only 11.2 − 9.81 = 1.39 m/s², so for many seconds most of the thrust just holds the rocket up.',
          'Burning the same fuel faster gives the same <i>u</i> ln(<i>m</i><sub>0</sub>/<i>m</i><sub>1</sub>) in a shorter time, so less is lost to gravity, but it needs more powerful engines and larger forces on the structure.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'A 2.0 kg mass sits at <i>x</i> = 0 and a 3.0 kg mass at <i>x</i> = 5.0 m. Where is their centre of mass?', o: ['<i>x</i> = 2.0 m', '<i>x</i> = 2.5 m', '<i>x</i> = 3.0 m', '<i>x</i> = 3.5 m'], k: 2, w: 'X = (2.0 × 0 + 3.0 × 5.0) ÷ 5.0 = 3.0 m, closer to the heavier mass.' },
    { t: 'mc', d: 2, q: 'Two identical balls collide head-on and elastically. One was at rest. What happens?', o: ['They move off together at half the speed', 'The moving ball stops and the other moves off at its speed', 'Both move off at the same speed in opposite directions', 'The moving ball bounces back at its original speed'], k: 1, w: 'V = u/2. In the CM frame the balls move at ±u/2 and reverse, so in the lab their velocities become 0 and u: equal masses swap velocities.' },
    { t: 'mc', d: 2, q: 'A 2.0 kg trolley moving at 3.0 m/s hits a 1.0 kg trolley at rest, and they couple together. What fraction of the kinetic energy is lost?', o: ['1/3', '1/2', '2/3', '1/4'], k: 0, w: 'The fraction lost when a body hits another at rest and sticks is m₂/(m₁ + m₂) = 1.0 ÷ 3.0. Check: final speed 2.0 m/s, so the energy falls from 9.0 J to 6.0 J.' },
    { t: 'mc', d: 3, q: 'Ignoring gravity, what fraction of a rocket’s starting mass must be fuel for it to reach a final speed equal to twice its exhaust speed?', o: ['50%', '75%', '86%', '93%'], k: 2, w: 'm₀/m₁ = e² = 7.39, so the fuel fraction is 1 − 1/7.39 = 0.865, about 86%.' },
    {
      t: 'sq', d: 1,
      q: 'A 60 kg student stands at one end of a 240 kg raft floating at rest. She walks 5.0 m along the raft to the other end. Ignore water resistance.',
      p: [
        { q: 'How far does the raft move?', m: 2, ms: ['M1 the centre of mass does not move: 60(5.0 − x) = 240x', 'A1 x = 1.0 m'], n: [1.0], u: 'm' },
        { q: 'How far does the student move relative to the water?', m: 1, ms: ['A1 5.0 − 1.0 = 4.0 m'], n: [4.0], u: 'm' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A 3.0 kg ball moving at 5.0 m/s to the right collides head-on and elastically with a 1.0 kg ball moving at 3.0 m/s to the left. Take right as positive.',
      p: [
        { q: 'Find the velocity of the centre of mass.', m: 1, ms: ['A1 V = (3.0 × 5.0 − 1.0 × 3.0) ÷ 4.0 = 3.0 m/s'], n: [3.0], u: 'm/s' },
        { q: 'Find the final velocity of the 3.0 kg ball.', m: 2, ms: ['M1 v = 2V − u = 6.0 − 5.0', 'A1 v = 1.0 m/s to the right'], n: [1.0], u: 'm/s' },
        { q: 'Find the final velocity of the 1.0 kg ball.', m: 1, ms: ['A1 v = 6.0 − (−3.0) = 9.0 m/s to the right'], n: [9.0], u: 'm/s' },
        { q: 'Explain why, in the centre-of-mass frame, an elastic collision in one dimension simply reverses each velocity.', m: 2, ms: ['B1 in the CM frame the total momentum is zero before and after, so the two momenta are always equal and opposite', 'B1 with kinetic energy also unchanged, each body must keep its speed, so the only new possibility is for each velocity to reverse'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A 0.40 kg puck moving at 6.0 m/s hits a 0.60 kg puck at rest, head-on. Afterwards the 0.40 kg puck moves at 0.60 m/s in its original direction.',
      p: [
        { q: 'Find the velocity of the 0.60 kg puck.', m: 2, ms: ['M1 0.40 × 6.0 = 0.40 × 0.60 + 0.60v', 'A1 v = 3.6 m/s'], n: [3.6], u: 'm/s' },
        { q: 'Find the coefficient of restitution.', m: 1, ms: ['A1 e = (3.6 − 0.60) ÷ 6.0 = 0.50'], n: [0.5], u: '' },
        { q: 'Find the kinetic energy lost.', m: 2, ms: ['M1 7.20 J before, 0.072 + 3.888 = 3.96 J after, or ½μu²(1 − e²) with μ = 0.24 kg', 'A1 3.24 J'], n: [3.24], u: 'J' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'An air-hockey puck moving at 3.0 m/s strikes an identical puck at rest. The collision is elastic and the first puck moves off at 25° to its original direction.',
      p: [
        { q: 'Explain why the two pucks move off at right angles to each other.', m: 2, ms: ['B1 momentum conservation with equal masses makes the initial velocity the vector sum of the two final velocities', 'B1 kinetic energy conservation makes u² = v₁² + v₂², which is Pythagoras, so the angle between them is 90°'] },
        { q: 'Find the speed of the first puck after the collision.', m: 1, ms: ['A1 v₁ = 3.0 cos 25° = 2.72 m/s'], n: [2.7189], u: 'm/s' },
        { q: 'Find the speed of the second puck.', m: 1, ms: ['A1 v₂ = 3.0 sin 25° = 1.27 m/s'], n: [1.2679], u: 'm/s' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A rocket engine has an exhaust speed of 2500 m/s. Ignore gravity and air resistance.',
      p: [
        { q: 'Find the ratio of starting mass to final mass needed to gain 9000 m/s with a single stage.', m: 2, ms: ['M1 m₀/m₁ = exp(9000 ÷ 2500) = e^3.6', 'A1 ratio = 36.6'], n: [36.598], u: '' },
        { q: 'Find the percentage of the starting mass that must be fuel.', m: 1, ms: ['A1 1 − 1/36.6 = 97.3%'], n: [97.268], u: '%' },
        { q: 'Explain why rockets are built in stages.', m: 2, ms: ['B1 once its fuel is used, a stage’s empty tank and engines are dead weight that would still have to be accelerated', 'B1 dropping them gives each later stage a much larger mass ratio, so the total speed gained is greater for the same fuel'] }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'Gravel falls vertically onto a horizontal conveyor belt at 12 kg/s. The belt moves at a steady 2.5 m/s.',
      p: [
        { q: 'Find the horizontal force the belt must exert on the gravel.', m: 1, ms: ['A1 F = kv = 12 × 2.5 = 30 N'], n: [30], u: 'N' },
        { q: 'Find the power the motor must supply.', m: 1, ms: ['A1 P = Fv = 75 W'], n: [75], u: 'W' },
        { q: 'Find the rate at which heat is produced.', m: 1, ms: ['A1 75 − ½ × 12 × 2.5² = 37.5 W'], n: [37.5], u: 'W' },
        { q: 'Explain where this heat comes from, and why it is always half of the power.', m: 2, ms: ['B1 each piece of gravel slides on the belt and kinetic friction does work while it speeds up to the belt speed', 'B1 while the gravel’s average speed is v/2 the belt moves at v, so the belt moves twice as far as the gravel and does twice the work the gravel gains as kinetic energy'] }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A ball is dropped from a height of 2.0 m onto a hard floor. The coefficient of restitution is 0.80.',
      p: [
        { q: 'Find the total distance the ball travels before coming to rest.', m: 2, ms: ['M1 d = h(1 + e²)/(1 − e²)', 'A1 d = 2.0 × 1.64 ÷ 0.36 = 9.11 m'], n: [9.1111], u: 'm' },
        { q: 'Find the total time before it comes to rest.', m: 3, ms: ['C1 t₀ = √(2h/g) = 0.639 s', 'M1 t = t₀(1 + e)/(1 − e)', 'A1 t = 5.75 s'], n: [5.747], u: 's' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A 6.0 kg ball moving at 4.0 m/s collides elastically with a 2.0 kg ball at rest. The collision need not be head-on.',
      p: [
        { q: 'Find the speed of the centre of mass.', m: 1, ms: ['A1 V = 6.0 × 4.0 ÷ 8.0 = 3.0 m/s'], n: [3.0], u: 'm/s' },
        { q: 'Find the speed of the 6.0 kg ball in the centre-of-mass frame.', m: 1, ms: ['A1 4.0 − 3.0 = 1.0 m/s'], n: [1.0], u: 'm/s' },
        { q: 'Find the largest possible angle through which the 6.0 kg ball can be deflected.', m: 2, ms: ['M1 its lab velocity is V plus a vector of length 1.0 m/s in any direction, so sin θ_max = 1.0 ÷ 3.0', 'A1 θ_max = 19.5°'], n: [19.471], u: '°' }
      ]
    }
  ]
};
