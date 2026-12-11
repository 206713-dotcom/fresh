/* Elements — Think first, Formulas taken apart and Solved in full: Further Mathematics · Further Mechanics 1. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'fm1-momentum': {
      tw: { q: R`A 0.5 kg ball hits a wall at 6 m/s and bounces straight back at 4 m/s. Is the change in its momentum 1 or 5 kg m/s?`,
        h: R`Velocity has a direction. Take towards the wall as positive.`,
        a: R`5 \text{ kg m s}^{-1}`,
        y: R`The velocity goes from $+6$ to $-4$, a change of $-10$, so the momentum changes by $0.5 \times (-10) = -5$: size 5, away from the wall. Treating the speeds as $6 - 4$ forgets that the ball reversed.` },
      tl: { q: R`A 2 kg trolley moving at 3 m/s hits a 1 kg trolley at rest, and they stick together. How fast do they move off?`,
        h: R`The total momentum before equals the total momentum after.`,
        a: R`2 \text{ m s}^{-1}`,
        y: R`Before: $2 \times 3 = 6$. After: $3v = 6$, so $v = 2$ m/s. Momentum is conserved in every collision, even when kinetic energy is lost.` },
      f: [
        { n: 'The impulse–momentum principle', f: R`\mathbf I = \pa{m}\pc{\mathbf v} - \pa{m}\pb{\mathbf u}`,
          p: [[R`m`, R`the mass`], [R`\mathbf u`, R`the velocity before`], [R`\mathbf v`, R`the velocity after`]],
          d: [[R`\mathbf F = m\mathbf a = m\,\dfrac{\mathbf v - \mathbf u}{t}`, R`Newton's second law, for a constant force acting for a time $t$.`],
            [R`\mathbf Ft = m\mathbf v - m\mathbf u`, R`Multiply both sides by $t$: the impulse $\mathbf Ft$ is the change in momentum.`]],
          u: R`Any blow, kick or collision; impulse is measured in N s. In two dimensions, use vectors.` },
        { n: 'Conservation of momentum', f: R`\pa{m_1}\pb{u_1} + \pa{m_2}\pb{u_2} = \pa{m_1}\pc{v_1} + \pa{m_2}\pc{v_2}`,
          p: [[R`m_1, m_2`, R`the two masses`], [R`u_1, u_2`, R`their velocities before`], [R`v_1, v_2`, R`their velocities after`]],
          d: R`In a collision the two bodies give each other equal and opposite impulses (Newton's third law), so whatever momentum one gains, the other loses.`,
          u: R`Collisions and explosions with no outside impulse. Keep one positive direction; velocities the other way are negative.` }
      ],
      s: { q: R`A particle of mass 0.5 kg is moving with velocity $(5\mathbf i + 2\mathbf j)$ m s$^{-1}$ when it receives an impulse of $(-4\mathbf i + \mathbf j)$ N s. Find (a) its velocity immediately afterwards, (b) its new speed, (c) the kinetic energy it loses.`,
        st: [[R`\mathbf I = m\mathbf v - m\mathbf u \;\Rightarrow\; \mathbf v = \mathbf u + \dfrac{\mathbf I}{m}`, R`Impulse is the change in momentum, so dividing by the mass gives the change in velocity.`],
          [R`\dfrac{\mathbf I}{m} = \dfrac{-4\mathbf i + \mathbf j}{0.5} = -8\mathbf i + 2\mathbf j`, R`The change in velocity.`],
          [R`\mathbf v = (5\mathbf i + 2\mathbf j) + (-8\mathbf i + 2\mathbf j) = -3\mathbf i + 4\mathbf j`, R`(a) Add it to the old velocity.`],
          [R`|\mathbf v| = \sqrt{3^2 + 4^2} = 5`, R`(b) The speed is the magnitude of the velocity.`],
          [R`\text{KE before} = \tfrac12(0.5)(5^2 + 2^2) = 7.25, \qquad \text{KE after} = \tfrac12(0.5)(5^2) = 6.25`, R`(c) Kinetic energy uses the speed squared.`],
          [R`\text{loss} = 7.25 - 6.25 = 1`, R`The kinetic energy lost, in joules.`]],
        a: R`-3\mathbf i + 4\mathbf j \text{ m s}^{-1}; \quad 5 \text{ m s}^{-1}; \quad 1 \text{ J}` }
    },

    'fm1-work': {
      tw: { q: R`You carry a heavy bag across a level room at a constant height. Does gravity do any work on the bag?`,
        h: R`Work needs movement in the direction of the force.`,
        a: R`\text{No}`,
        y: R`The weight acts vertically and the bag moves horizontally, so gravity does no work: work is force times the distance moved in the direction of the force.` },
      tl: { q: R`A car's engine works at 30 kW and the car moves at a steady 20 m/s on a level road. What is the resistance to motion?`,
        h: R`Power = force × velocity, and at a steady speed the forces balance.`,
        a: R`1500 \text{ N}`,
        y: R`The driving force is $\frac{P}{v} = \frac{30\,000}{20} = 1500$ N. At a steady speed there is no acceleration, so the resistance is also 1500 N.` },
      f: [
        { n: 'Work done by a constant force', f: R`W = \pa{F}\,\pb{d}\cos\pc{\theta}`,
          p: [[R`F`, R`the force`], [R`d`, R`the distance moved`], [R`\theta`, R`the angle between the force and the direction of motion`]],
          d: R`Only the component of the force along the motion, $F\cos\theta$, does work. A force at right angles to the motion does none.`,
          u: R`Work done by pulls, pushes, friction and gravity. Work against friction is $\mu R \times d$, with $R$ found by resolving.` },
        { n: 'The work–energy principle', f: R`\pa{W_{\text{other}}} = \pb{\Delta\left(\tfrac12mv^2 + mgh\right)}`,
          p: [[R`W_{\text{other}}`, R`the work done by forces other than gravity: driving forces count as positive, resistances as negative`], [R`\Delta\left(\tfrac12mv^2 + mgh\right)`, R`the change in kinetic plus potential energy`]],
          d: R`Gravity's work is already counted as the change in $mgh$, so only the other forces change the total mechanical energy.`,
          u: R`Speeds after a distance, without finding the acceleration first.` },
        { n: 'Power', f: R`P = \pa{F}\,\pb{v}`,
          p: [[R`F`, R`the driving force`], [R`v`, R`the speed`]],
          d: R`Power is the rate of doing work: $\frac{dW}{dt} = F\frac{dx}{dt} = Fv$.`,
          u: R`Engines and motors. At maximum speed the acceleration is zero, so the driving force equals the total resistance.` }
      ],
      s: { q: R`A car of mass 1200 kg has an engine working at a constant 24 kW, and the resistance to motion is a constant 800 N. Take $g = 10\ \text{m s}^{-2}$. Find (a) its maximum speed on a level road, (b) its acceleration on a level road when its speed is 12 m s$^{-1}$, (c) its maximum speed up a slope inclined at $\alpha$ to the horizontal, where $\sin\alpha = \frac1{20}$.`,
        st: [[R`F = 800 \text{ at maximum speed}`, R`(a) At maximum speed the acceleration is zero, so the driving force equals the resistance.`],
          [R`v = \dfrac{P}{F} = \dfrac{24\,000}{800} = 30`, R`From $P = Fv$.`],
          [R`F = \dfrac{24\,000}{12} = 2000`, R`(b) The driving force at 12 m s$^{-1}$.`],
          [R`2000 - 800 = 1200a \;\Rightarrow\; a = 1`, R`Newton's second law along the road.`],
          [R`F = 800 + 1200 \times 10 \times \tfrac1{20} = 1400`, R`(c) Up the slope the engine must also balance the component of the weight down the slope.`],
          [R`v = \dfrac{24\,000}{1400} = 17.1`, R`Maximum speed when the driving force equals the total resistance.`]],
        a: R`\text{(a) } 30 \text{ m s}^{-1} \quad \text{(b) } 1 \text{ m s}^{-2} \quad \text{(c) } 17.1 \text{ m s}^{-1}` }
    },

    'fm1-elastic': {
      tw: { q: R`Two springs are made of the same material, but one has twice the natural length of the other. You pull each with the same force. Which stretches more?`,
        h: R`Each part of a spring stretches by the same amount under the same tension.`,
        a: R`\text{the longer one, by twice as much}`,
        y: R`Every unit of length stretches equally, so twice the length gives twice the extension. That is why Hooke's law is $T = \frac{\lambda x}{l}$: the natural length $l$ is on the bottom.` },
      tl: { q: R`A string of natural length 0.4 m and modulus of elasticity 20 N is stretched by 0.1 m. What is the tension?`,
        h: R`$T = \frac{\lambda x}{l}$.`,
        a: R`5 \text{ N}`,
        y: R`$T = \frac{20 \times 0.1}{0.4} = 5$ N. The energy stored is $\frac{\lambda x^2}{2l} = 0.25$ J, the area under the tension–extension graph, $\frac12 \times 5 \times 0.1$.` },
      f: [
        { n: "Hooke's law", f: R`T = \dfrac{\pa{\lambda}\,\pb{x}}{\pc{l}}`,
          p: [[R`\lambda`, R`the modulus of elasticity, in newtons`], [R`x`, R`the extension: stretched length minus natural length`], [R`l`, R`the natural length`]],
          d: R`The tension is proportional to the extension per unit of natural length; $\lambda$ is the tension that would double the length.`,
          u: R`Strings and springs. A spring can also be compressed, giving a thrust; a string can only be stretched.` },
        { n: 'Elastic potential energy', f: R`\text{EPE} = \dfrac{\pa{\lambda}\,\pb{x}^2}{2\pc{l}}`,
          p: [[R`\lambda`, R`the modulus of elasticity`], [R`x`, R`the extension`], [R`l`, R`the natural length`]],
          d: [[R`W = \int_0^x \dfrac{\lambda s}{l}\,ds`, R`The work done stretching it, with the tension changing as the extension $s$ grows.`],
            [R`= \dfrac{\lambda x^2}{2l}`, R`Integrate: the area under the straight-line tension graph.`]],
          u: R`Energy equations whenever an elastic string or spring stretches or relaxes.` }
      ],
      s: { q: R`A particle of mass 0.5 kg hangs in equilibrium from a light elastic string of natural length 0.8 m and modulus 20 N, whose other end is fixed. Take $g = 10\ \text{m s}^{-2}$. (a) Find the extension. (b) The particle is pulled down a further 0.2 m and released from rest. Find its speed as it passes through the equilibrium position.`,
        st: [[R`\dfrac{20x}{0.8} = 0.5 \times 10 \;\Rightarrow\; x = 0.2`, R`(a) In equilibrium the tension balances the weight.`],
          [R`\text{EPE at release} = \dfrac{20 \times 0.4^2}{2 \times 0.8} = 2`, R`(b) The extension at release is $0.2 + 0.2 = 0.4$ m.`],
          [R`\text{EPE at equilibrium} = \dfrac{20 \times 0.2^2}{2 \times 0.8} = 0.5`, R`The extension there is 0.2 m.`],
          [R`\text{gain in GPE} = 0.5 \times 10 \times 0.2 = 1`, R`The particle rises 0.2 m.`],
          [R`\tfrac12(0.5)v^2 = 2 - 0.5 - 1 = 0.5`, R`Energy is conserved: the elastic energy released becomes potential and kinetic energy.`],
          [R`v^2 = 2 \;\Rightarrow\; v = 1.41`, R`Solve.`]],
        a: R`0.2 \text{ m}; \quad \sqrt2 \approx 1.41 \text{ m s}^{-1}` }
    },

    'fm1-coll1': {
      tw: { q: R`A ball hits the floor at 10 m/s and leaves it at 6 m/s. What fraction of its speed does it keep? Would a bouncier ball keep more or less?`,
        h: R`Divide the speed after by the speed before.`,
        a: R`0.6; \ \text{more}`,
        y: R`The ball keeps $\frac{6}{10} = 0.6$ of its speed. That ratio is the coefficient of restitution $e$: 1 for a perfectly elastic bounce, 0 for no bounce at all.` },
      tl: { q: R`A ball moving at 4 m/s hits an identical ball at rest, head on, and the collision is perfectly elastic ($e = 1$). What happens to each ball?`,
        h: R`Momentum is conserved, and the speed of separation equals the speed of approach.`,
        a: R`\text{the first stops; the second moves at } 4 \text{ m s}^{-1}`,
        y: R`$v_1 + v_2 = 4$ (momentum) and $v_2 - v_1 = 4$ (restitution) give $v_1 = 0$ and $v_2 = 4$: the two balls swap velocities, as in Newton's cradle.` },
      f: [
        { n: "Newton's law of restitution", f: R`\pa{v_2 - v_1} = \pc{e}\,(\pb{u_1 - u_2})`,
          p: [[R`v_2 - v_1`, R`the speed of separation`], [R`u_1 - u_2`, R`the speed of approach`], [R`e`, R`the coefficient of restitution, from 0 to 1`]],
          d: R`An experimental law: the bodies move apart at a fixed fraction of the speed at which they came together, depending on what they are made of.`,
          u: R`Direct impacts, together with conservation of momentum. Against a fixed wall, the rebound speed is $e$ times the approach speed.` },
        { n: 'Loss of kinetic energy', f: R`\text{loss} = \pa{\sum \tfrac12mu^2} - \pb{\sum \tfrac12mv^2}`,
          p: [[R`\sum \tfrac12mu^2`, R`the total kinetic energy before`], [R`\sum \tfrac12mv^2`, R`the total kinetic energy after`]],
          d: R`Momentum is always conserved, but kinetic energy is conserved only when $e = 1$; the rest becomes heat and sound.`,
          u: R`Any collision with $e < 1$.` }
      ],
      s: { q: R`Sphere A, of mass 2 kg, moving at 5 m s$^{-1}$, collides directly with sphere B, of mass 3 kg, moving at 1 m s$^{-1}$ in the opposite direction. The coefficient of restitution is 0.5. Find the velocities of A and B after the collision, and the loss in kinetic energy.`,
        st: [[R`2(5) + 3(-1) = 2v_A + 3v_B \;\Rightarrow\; 2v_A + 3v_B = 7`, R`Conservation of momentum, with A's direction positive; B's velocity is negative.`],
          [R`v_B - v_A = 0.5\,(5 - (-1)) = 3`, R`Restitution: the speed of separation is $e$ times the speed of approach.`],
          [R`2v_A + 3(v_A + 3) = 7 \;\Rightarrow\; v_A = -0.4, \ v_B = 2.6`, R`Substitute $v_B = v_A + 3$. A's velocity is negative, so A bounces back.`],
          [R`\text{KE before} = \tfrac12(2)(5^2) + \tfrac12(3)(1^2) = 26.5`, R`Kinetic energy uses speeds, so the signs do not matter.`],
          [R`\text{KE after} = \tfrac12(2)(0.4^2) + \tfrac12(3)(2.6^2) = 10.3`, R`After the collision.`],
          [R`\text{loss} = 26.5 - 10.3 = 16.2`, R`In joules.`]],
        a: R`A: 0.4 \text{ m s}^{-1} \text{ back}; \ B: 2.6 \text{ m s}^{-1}; \ \text{loss } 16.2 \text{ J}` }
    },

    'fm1-coll2': {
      tw: { q: R`A snooker ball hits a smooth cushion at an angle. Which part of its velocity can the cushion change: the part along the cushion, or the part into it?`,
        h: R`A smooth surface can only push straight out from itself.`,
        a: R`\text{only the part into the cushion}`,
        y: R`A smooth cushion pushes only at right angles to itself, so the component along it is unchanged and the component into it is reversed and multiplied by $e$.` },
      tl: { q: R`A ball hits a smooth wall with velocity components 3 m/s along the wall and 4 m/s into it, and $e = 0.5$. What are the components afterwards?`,
        h: R`Treat the two components separately.`,
        a: R`3 \text{ along}; \ 2 \text{ away from the wall}`,
        y: R`Along the wall: still 3. Perpendicular: $0.5 \times 4 = 2$, now away from the wall. The new speed is $\sqrt{3^2 + 2^2} \approx 3.61$ m/s, and the path is closer to the wall than before.` },
      f: [
        { n: 'Impact with a smooth wall', f: R`\pa{v_\parallel} = \pa{u_\parallel}, \qquad \pb{v_\perp} = \pc{e}\,\pb{u_\perp}`,
          p: [[R`v_\parallel, \ u_\parallel`, R`the components along the wall, after and before: unchanged`], [R`v_\perp, \ u_\perp`, R`the components at right angles to the wall, after and before`], [R`e`, R`the coefficient of restitution`]],
          d: R`The wall's impulse is at right angles to it, so it changes only that component, which obeys Newton's law of restitution.`,
          u: R`Balls hitting smooth walls, cushions or floors at an angle.` },
        { n: 'Oblique impact of two smooth spheres', f: R`\text{along } \pa{AB}\!: \ \text{momentum, restitution}; \qquad \pb{\perp AB}\!: \ \text{unchanged}`,
          p: [[R`AB`, R`the line of centres at the moment of impact: use momentum and restitution along it`], [R`\perp AB`, R`the direction at right angles to it: each sphere keeps its velocity component`]],
          d: R`For smooth spheres the impulse acts along the line of centres, so the collision is a one-dimensional collision along that line.`,
          u: R`Spheres hitting each other at an angle.` }
      ],
      s: { q: R`A smooth sphere of mass 0.4 kg, moving at 10 m s$^{-1}$, strikes a smooth fixed wall; just before impact its direction makes an angle of $60^\circ$ with the wall. The coefficient of restitution is 0.5. Find (a) the speed of the sphere after impact, (b) the angle its new direction makes with the wall, (c) the magnitude of the impulse on the sphere.`,
        st: [[R`u_\parallel = 10\cos60^\circ = 5, \qquad u_\perp = 10\sin60^\circ = 5\sqrt3`, R`Resolve along the wall and at right angles to it.`],
          [R`v_\parallel = 5, \qquad v_\perp = 0.5 \times 5\sqrt3 = 2.5\sqrt3`, R`The parallel part is unchanged; the perpendicular part is reversed and multiplied by $e$.`],
          [R`v = \sqrt{5^2 + (2.5\sqrt3)^2} = \sqrt{43.75} = 6.61`, R`(a) Combine the components.`],
          [R`\tan\theta = \dfrac{2.5\sqrt3}{5} = \dfrac{\sqrt3}{2} \;\Rightarrow\; \theta = 40.9^\circ`, R`(b) The angle with the wall.`],
          [R`I = 0.4\,(2.5\sqrt3 + 5\sqrt3) = 3\sqrt3 = 5.20`, R`(c) The change in momentum at right angles to the wall; the two components are in opposite directions, so they add.`]],
        a: R`\text{(a) } 6.61 \text{ m s}^{-1} \quad \text{(b) } 40.9^\circ \quad \text{(c) } 3\sqrt3 \approx 5.20 \text{ N s}` }
    }
  });
})();
