/* Elements — Think first, Formulas taken apart and Solved in full: A Level Mathematics · Mechanics Year 2. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ma-moments': {
      tw: { q: R`A see-saw balances at its centre. A child of mass 30 kg sits 2 m from the centre. Where should a 40 kg child sit on the other side to balance it?`,
        h: R`Balance means equal turning effects: weight times distance.`,
        a: R`1.5\ \text{m from the centre}`,
        y: R`$30 \times 2 = 40 \times d$ gives $d = 1.5$ m. The moments about the pivot balance, so the heavier child sits nearer.` },
      tl: { q: R`Why is it easier to open a door by pushing at the handle than near the hinges?`,
        h: R`Moment = force × perpendicular distance.`,
        a: R`\text{A larger distance gives a larger moment for the same force}`,
        y: R`The turning effect is the force times its distance from the hinge. Pushing far from the hinge, a much smaller force gives the same moment.` },
      f: [
        { n: 'The moment of a force', f: R`\pa{M} = \pb{F} \times \pc{d}`,
          p: [[R`M`, R`the turning effect about a point`], [R`F`, R`the force`], [R`d`, R`the perpendicular distance from the point to the force's line of action`]],
          d: R`The turning effect grows with both the size of the force and how far its line passes from the point. Only the perpendicular distance counts, so a force through the point has no moment about it.`,
          u: R`Rods, beams and see-saws, clockwise against anticlockwise.` },
        { n: 'Equilibrium of a rigid body', f: R`\pa{\text{resultant force}} = 0, \qquad \pb{\text{resultant moment about any point}} = 0`,
          p: [[R`\text{resultant force}`, R`all the forces together: no acceleration`], [R`\text{resultant moment}`, R`all the turning effects together: no rotation`]],
          d: R`A body at rest neither moves nor turns, so both must vanish. Taking moments about any point gives a valid equation.`,
          u: R`Beams on supports and ladders. Take moments about a point where an unknown force acts, to remove it from the equation.` }
      ],
      s: { q: R`A uniform beam $AB$ of length 6 m and mass 20 kg rests horizontally on supports at $C$ and $D$, where $AC = 1$ m and $DB = 1.5$ m. A man of mass 80 kg stands on the beam 2 m from $B$. Take $g = 10\ \text{m s}^{-2}$. Find the reactions at $C$ and $D$.`,
        st: [[R`\text{beam: } 200\ \text{N at } 3\ \text{m}; \ \ \text{man: } 800\ \text{N at } 4\ \text{m from } A`, R`A uniform beam's weight acts at its middle; the man is 2 m from $B$, which is 4 m from $A$.`],
          [R`\text{moments about } C: \ 3.5\,R_D = 200 \times 2 + 800 \times 3`, R`Moments about $C$ remove $R_C$. $D$ is $4.5 - 1 = 3.5$ m from $C$.`],
          [R`3.5\,R_D = 2800 \;\Rightarrow\; R_D = 800\ \text{N}`, R`Solve.`],
          [R`R_C + R_D = 200 + 800 \;\Rightarrow\; R_C = 200\ \text{N}`, R`Resolve vertically: the supports hold up the total weight.`],
          [R`\text{about } D: \ 3.5 \times 200 = 200 \times 1.5 + 800 \times 0.5 = 700`, R`Check with moments about $D$.`]],
        a: R`R_C = 200\ \text{N}, \quad R_D = 800\ \text{N}` }
    },

    'ma-friction': {
      tw: { q: R`A box rests on a rough slope. As the slope is made steeper, why does the box eventually slide?`,
        h: R`Compare the force pulling it down the slope with the most that friction can give.`,
        a: R`\text{The pull down the slope overtakes the greatest friction}`,
        y: R`The pull down the slope, $mg\sin\alpha$, grows as the slope steepens, while the greatest friction, $\mu R = \mu mg\cos\alpha$, shrinks. The box slides once $\tan\alpha > \mu$.` },
      tl: { q: R`A 2 kg block is on a horizontal floor with $\mu = 0.3$. You push it horizontally with 4 N. Does it move? (Take $g = 10\ \text{m s}^{-2}$.)`,
        h: R`The greatest friction is $\mu R$.`,
        a: R`\text{No: friction can supply up to } 6\ \text{N}`,
        y: R`$R = 20$ N, so friction can be as large as $0.3 \times 20 = 6$ N. A 4 N push is met by 4 N of friction: friction is only as large as it needs to be, up to $\mu R$.` },
      f: [
        { n: 'The law of friction', f: R`\pa{F} \le \pb{\mu}\,\pc{R}`,
          p: [[R`F`, R`the friction force`], [R`\mu`, R`the coefficient of friction between the surfaces`], [R`R`, R`the normal reaction`]],
          d: R`Friction matches whatever is needed to prevent slipping, up to a limit proportional to how hard the surfaces press together. At that limit, or when sliding, $F = \mu R$.`,
          u: R`Rough surfaces: limiting equilibrium and motion. Find $R$ by resolving first; it is not always $mg$.` },
        { n: 'Weight on a slope', f: R`\pa{mg}\sin\pb{\alpha} \text{ down the slope}, \qquad \pa{mg}\cos\pb{\alpha} \text{ into the slope}`,
          p: [[R`mg`, R`the weight`], [R`\alpha`, R`the angle of the slope`]],
          d: R`Resolve the vertical weight along and perpendicular to the slope; the angle between the weight and the perpendicular to the slope equals the slope's angle.`,
          u: R`Inclined planes: resolve parallel and perpendicular to the slope.` }
      ],
      s: { q: R`A particle of mass 5 kg is pulled up a rough plane inclined at $30^\circ$ to the horizontal by a force of 40 N acting up the line of greatest slope. The coefficient of friction is 0.2. Take $g = 10\ \text{m s}^{-2}$. Find the acceleration of the particle.`,
        st: [[R`R = 5g\cos 30^\circ = 50\cos 30^\circ = 43.30\ \text{N}`, R`Resolve perpendicular to the plane: there is no acceleration that way, and the 40 N force acts along the slope.`],
          [R`F = \mu R = 0.2 \times 43.30 = 8.660\ \text{N}`, R`The particle is moving, so friction is limiting; it acts down the slope, against the motion.`],
          [R`40 - 50\sin 30^\circ - 8.660 = 5a`, R`Resolve up the slope: the pull, minus the weight's component, minus friction, equals $ma$.`],
          [R`40 - 25 - 8.660 = 6.340 = 5a`, R`$\sin 30^\circ = 0.5$.`],
          [R`a = 1.268\ \text{m s}^{-2}`, R`Divide by the mass.`]],
        a: R`1.27\ \text{m s}^{-2}` }
    },

    'ma-projectiles': {
      tw: { q: R`One ball rolls off a table at 3 m/s; at the same moment another is dropped from the same height. Which reaches the floor first?`,
        h: R`Does the horizontal speed change how fast a ball falls?`,
        a: R`\text{They land together}`,
        y: R`Vertically both start at rest and fall with the same acceleration $g$, so they take the same time. Horizontal and vertical motion are independent.` },
      tl: { q: R`A ball is kicked at 20 m/s at $30^\circ$ above the horizontal. What are the horizontal and vertical parts of its velocity at the start?`,
        h: R`Resolve: the side next to the angle uses cos, the opposite side uses sin.`,
        a: R`10\sqrt3 \approx 17.3\ \text{m/s}, \ 10\ \text{m/s}`,
        y: R`Horizontal: $20\cos 30^\circ = 10\sqrt3 \approx 17.3$ m/s. Vertical: $20\sin 30^\circ = 10$ m/s. The horizontal part stays the same; the vertical part changes under gravity.` },
      f: [
        { n: 'Position of a projectile', f: R`x = (\pa{u}\cos\pb{\alpha})\,\pc{t}, \qquad y = (\pa{u}\sin\pb{\alpha})\,\pc{t} - \tfrac12g\pc{t}^2`,
          p: [[R`u`, R`the launch speed`], [R`\alpha`, R`the angle of projection above the horizontal`], [R`t`, R`the time since launch`]],
          d: R`With no air resistance nothing acts horizontally, so the horizontal velocity stays $u\cos\alpha$. Vertically there is a constant acceleration $g$ downwards, starting from $u\sin\alpha$.`,
          u: R`Every projectile question. Time links the two directions: find it from the vertical motion first.` },
        { n: 'The range on level ground', f: R`\pa{R} = \dfrac{\pb{u}^2\sin 2\pc{\alpha}}{g}`,
          p: [[R`R`, R`the horizontal distance travelled`], [R`u`, R`the launch speed`], [R`\alpha`, R`the angle of projection`]],
          d: R`The projectile is back at ground level when $y = 0$, at $t = \frac{2u\sin\alpha}{g}$. Multiply by the horizontal speed: $u\cos\alpha \times \frac{2u\sin\alpha}{g} = \frac{u^2\sin 2\alpha}{g}$.`,
          u: R`Level ground only. The greatest range is at $\alpha = 45^\circ$.` }
      ],
      s: { q: R`A ball is projected from a point on horizontal ground with speed $25\ \text{m s}^{-1}$ at an angle $\alpha$ above the horizontal, where $\tan\alpha = \frac34$. Take $g = 10\ \text{m s}^{-2}$. Find (a) the greatest height, (b) the time of flight, (c) the horizontal range.`,
        st: [[R`\tan\alpha = \tfrac34 \;\Rightarrow\; \sin\alpha = \tfrac35, \ \cos\alpha = \tfrac45`, R`A 3-4-5 right-angled triangle.`],
          [R`u_x = 25 \times \tfrac45 = 20, \qquad u_y = 25 \times \tfrac35 = 15`, R`Resolve the launch velocity.`],
          [R`0 = 15^2 - 2 \times 10 \times h \;\Rightarrow\; h = 11.25\ \text{m}`, R`(a) At the top the vertical velocity is 0: $v^2 = u^2 + 2as$ vertically.`],
          [R`0 = 15t - 5t^2 \;\Rightarrow\; t = 3\ \text{s}`, R`(b) Back at ground level the vertical displacement is 0; $t = 0$ is the launch.`],
          [R`20 \times 3 = 60\ \text{m}`, R`(c) The horizontal speed is constant.`]],
        a: R`\text{(a) } 11.25\ \text{m} \quad \text{(b) } 3\ \text{s} \quad \text{(c) } 60\ \text{m}` }
    },

    'ma-appforces': {
      tw: { q: R`A ladder leans against a smooth wall with its foot on rough ground. Which way does friction at the foot act?`,
        h: R`Which way would the foot slide if the ground were icy?`,
        a: R`\text{towards the wall}`,
        y: R`On ice, the foot would slide away from the wall as the top slid down. Friction opposes that tendency, so it acts towards the wall.` },
      tl: { q: R`A 10 N weight hangs from two strings, each at $30^\circ$ to the vertical. Is the tension in each string more or less than 5 N?`,
        h: R`Resolve vertically: $2T\cos 30^\circ = 10$.`,
        a: R`\text{more: about } 5.77\ \text{N}`,
        y: R`$2T\cos 30^\circ = 10$ gives $T = \frac{5}{\cos 30^\circ} \approx 5.77$ N. The strings pull partly sideways, against each other, so each must pull harder than half the weight.` },
      f: [
        { n: 'A particle in equilibrium', f: R`\sum \pa{F_x} = 0, \qquad \sum \pb{F_y} = 0`,
          p: [[R`F_x`, R`the components of the forces in one direction`], [R`F_y`, R`the components in the perpendicular direction`]],
          d: R`A particle in equilibrium has no acceleration in any direction, so the forces balance in each of two perpendicular directions.`,
          u: R`Particles held by strings, rods or friction. Choose directions that make the awkward forces simple.` },
        { n: 'Limiting equilibrium', f: R`\pa{F} = \pb{\mu}\pc{R}`,
          p: [[R`F`, R`friction at its greatest`], [R`\mu`, R`the coefficient of friction`], [R`R`, R`the normal reaction`]],
          d: R`"About to slip" means friction has reached its maximum. It acts against the way the body would move.`,
          u: R`Ladders, and bodies on the point of moving up or down a slope.` }
      ],
      s: { q: R`A uniform ladder of length 4 m and mass 15 kg rests against a smooth vertical wall with its foot on rough horizontal ground. It makes an angle of $60^\circ$ with the ground and is on the point of slipping. Take $g = 10\ \text{m s}^{-2}$. Find the coefficient of friction between the ladder and the ground.`,
        st: [[R`R = 15g = 150\ \text{N}`, R`Resolve vertically: the wall is smooth, so only the ground pushes up.`],
          [R`F = S`, R`Resolve horizontally: friction at the foot balances the wall's push $S$.`],
          [R`S \times 4\sin 60^\circ = 150 \times 2\cos 60^\circ`, R`Take moments about the foot, which removes $R$ and $F$. The wall's force acts at height $4\sin 60^\circ$; the weight acts at the midpoint, $2\cos 60^\circ$ from the foot horizontally.`],
          [R`S = \dfrac{150}{4\sin 60^\circ} = 43.30\ \text{N}`, R`$2\cos 60^\circ = 1$.`],
          [R`\mu = \dfrac FR = \dfrac{43.30}{150} = 0.289`, R`On the point of slipping, friction is limiting: $F = \mu R$. Exactly, $\mu = \frac{\sqrt3}{6}$.`]],
        a: R`\mu = \tfrac{\sqrt3}{6} \approx 0.289` }
    },

    'ma-furtherkin': {
      tw: { q: R`A particle's position is $\mathbf r = t^2\mathbf i + 3t\mathbf j$. How would you find its velocity at time $t$?`,
        h: R`Velocity is the rate of change of position.`,
        a: R`\mathbf v = 2t\,\mathbf i + 3\,\mathbf j`,
        y: R`Differentiate each component: $\frac{d}{dt}(t^2) = 2t$ and $\frac{d}{dt}(3t) = 3$. Vectors are differentiated and integrated one component at a time.` },
      tl: { q: R`A particle has velocity $(3\mathbf i + 4\mathbf j)$ m/s. How fast is it moving, and in which direction?`,
        h: R`Speed is the magnitude of the velocity.`,
        a: R`5\ \text{m/s, at } 53.1^\circ \text{ to } \mathbf i`,
        y: R`Speed $= \sqrt{3^2 + 4^2} = 5$ m/s, in the direction of the velocity: $\tan^{-1}\frac43 = 53.1^\circ$ above the $\mathbf i$ direction.` },
      f: [
        { n: 'Calculus with vectors', f: R`\pb{\mathbf v} = \dfrac{d\pa{\mathbf r}}{dt}, \qquad \pc{\mathbf a} = \dfrac{d\pb{\mathbf v}}{dt}`,
          p: [[R`\mathbf r`, R`the position vector`], [R`\mathbf v`, R`the velocity`], [R`\mathbf a`, R`the acceleration`]],
          d: R`Each component of position changes independently, so its rate of change is the matching component of velocity, and likewise for acceleration.`,
          u: R`Motion in two dimensions with variable acceleration. When integrating, the constant is a vector.` },
        { n: 'Constant acceleration in vector form', f: R`\pa{\mathbf r} = \pb{\mathbf r_0} + \pc{\mathbf u}\,t + \tfrac12\pd{\mathbf a}\,t^2`,
          p: [[R`\mathbf r`, R`the position at time $t$`], [R`\mathbf r_0`, R`the starting position`], [R`\mathbf u`, R`the initial velocity`], [R`\mathbf a`, R`the constant acceleration`]],
          d: R`It is $s = ut + \frac12at^2$ applied to every component at once.`,
          u: R`Projectiles and other motion in a plane with constant acceleration.` }
      ],
      s: { q: R`A particle $P$ moves in a plane. At time $t$ seconds its velocity is $\mathbf v = \big(6t\,\mathbf i + (4 - 2t)\,\mathbf j\big)\ \text{m s}^{-1}$. When $t = 0$, $P$ is at the point with position vector $(2\mathbf i + \mathbf j)$ m. Find (a) the acceleration of $P$, (b) the position vector of $P$ at time $t$, (c) the time when $P$ is moving parallel to $\mathbf i$, and its speed then.`,
        st: [[R`\mathbf a = \dfrac{d\mathbf v}{dt} = 6\,\mathbf i - 2\,\mathbf j`, R`Differentiate each component; here the acceleration is constant.`],
          [R`\mathbf r = \int \mathbf v\,dt = 3t^2\,\mathbf i + (4t - t^2)\,\mathbf j + \mathbf c`, R`Integrate each component; the constant is a vector.`],
          [R`t = 0: \ \mathbf c = 2\mathbf i + \mathbf j`, R`Use the starting position.`],
          [R`\mathbf r = (3t^2 + 2)\,\mathbf i + (4t - t^2 + 1)\,\mathbf j`, R`The position vector at time $t$.`],
          [R`4 - 2t = 0 \;\Rightarrow\; t = 2`, R`(c) Moving parallel to $\mathbf i$ means the $\mathbf j$ component of the velocity is zero.`],
          [R`\mathbf v = 12\,\mathbf i \;\Rightarrow\; \text{speed } 12\ \text{m s}^{-1}`, R`Substitute $t = 2$.`]],
        a: R`\text{(a) } 6\mathbf i - 2\mathbf j \quad \text{(b) } (3t^2 + 2)\mathbf i + (4t - t^2 + 1)\mathbf j \quad \text{(c) } t = 2, \ 12\ \text{m s}^{-1}` }
    }
  });
})();
