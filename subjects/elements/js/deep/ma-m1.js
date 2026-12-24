/* Elements — Think first, Formulas taken apart and Solved in full: A Level Mathematics · Mechanics Year 1. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ma-model': {
      tw: { q: R`A football is kicked. Why might a mechanics question model it as a "particle"? What does that leave out?`,
        h: R`What would spin and air resistance depend on?`,
        a: R`\text{its size, its spin and air resistance}`,
        y: R`A particle has all its mass at one point, so the ball's size, its rotation and the air resistance on it are ignored. The model is simpler, and its predictions are less accurate.` },
      tl: { q: R`A bag of sugar has a mass of 1 kg. What is its weight in newtons? (Take $g = 9.8\ \text{m s}^{-2}$.)`,
        h: R`Weight = mass × $g$.`,
        a: R`9.8\ \text{N}`,
        y: R`Weight is the force of gravity on the mass: $W = mg = 1 \times 9.8 = 9.8$ N. Mass is measured in kilograms; weight, a force, in newtons.` },
      f: [
        { n: 'Weight', f: R`\pa{W} = \pb{m}\pc{g}`,
          p: [[R`W`, R`the weight: a force, in newtons`], [R`m`, R`the mass, in kilograms`], [R`g`, R`the acceleration due to gravity`]],
          d: R`Newton's second law, $F = ma$, for a falling body: the only force is its weight, and its acceleration is $g$.`,
          u: R`Every body near the Earth's surface. Edexcel uses $g = 9.8\ \text{m s}^{-2}$; Cambridge papers use $g = 10\ \text{m s}^{-2}$.` },
        { n: 'The newton', f: R`1\ \text{N} = 1\ \pa{\text{kg}} \times 1\ \pb{\text{m s}^{-2}}`,
          p: [[R`\text{kg}`, R`the unit of mass`], [R`\text{m s}^{-2}`, R`the unit of acceleration`]],
          d: R`From $F = ma$: one newton is the force that gives a mass of 1 kg an acceleration of $1\ \text{m s}^{-2}$.`,
          u: R`Checking that the units in an answer make sense.` }
      ],
      s: { q: R`Two forces, $\mathbf F_1 = (5\mathbf i + 3\mathbf j)$ N and $\mathbf F_2 = (-2\mathbf i + \mathbf j)$ N, act on a particle of mass 0.5 kg. Find (a) the resultant force, (b) its magnitude and the angle it makes with $\mathbf i$, (c) the magnitude of the particle's acceleration.`,
        st: [[R`\mathbf R = (5 - 2)\mathbf i + (3 + 1)\mathbf j = 3\mathbf i + 4\mathbf j`, R`Forces are vectors: add the $\mathbf i$ parts and the $\mathbf j$ parts.`],
          [R`|\mathbf R| = \sqrt{3^2 + 4^2} = 5\ \text{N}`, R`The magnitude.`],
          [R`\theta = \tan^{-1}\tfrac43 = 53.1^\circ`, R`Both parts are positive, so the angle is measured above $\mathbf i$ in the first quadrant.`],
          [R`a = \dfrac{|\mathbf R|}{m} = \dfrac{5}{0.5} = 10\ \text{m s}^{-2}`, R`Newton's second law, in the direction of the resultant.`]],
        a: R`3\mathbf i + 4\mathbf j; \ 5\ \text{N at } 53.1^\circ \text{ to } \mathbf i; \ 10\ \text{m s}^{-2}` }
    },

    'ma-kinematics': {
      tw: { q: R`A car speeds up steadily from 10 m/s to 30 m/s in 8 seconds. How far does it go in that time?`,
        h: R`What is its average speed?`,
        a: R`160\ \text{m}`,
        y: R`The speed rises steadily, so the average speed is $\frac{10 + 30}{2} = 20$ m/s, and $20 \times 8 = 160$ m. That is the formula $s = \frac{(u + v)t}{2}$.` },
      tl: { q: R`A stone is thrown straight up at 20 m/s. At the very top, what are its velocity and its acceleration? (Take up as positive and $g = 10\ \text{m s}^{-2}$.)`,
        h: R`Gravity does not switch off at the top.`,
        a: R`v = 0, \quad a = -10\ \text{m s}^{-2}`,
        y: R`At the top the stone stops for an instant, so $v = 0$; but gravity still pulls it down, so $a = -10\ \text{m s}^{-2}$ all the way through. That is why it comes back down.` },
      f: [
        { n: 'Velocity after a time', f: R`\pa{v} = \pb{u} + \pc{a}\pd{t}`,
          p: [[R`v`, R`the final velocity`], [R`u`, R`the initial velocity`], [R`a`, R`the constant acceleration`], [R`t`, R`the time`]],
          d: R`Constant acceleration means the velocity changes by $a$ every second, so after $t$ seconds it has changed by $at$.`,
          u: R`Constant acceleration only. List $s$, $u$, $v$, $a$ and $t$: any three give the other two.` },
        { n: 'Displacement after a time', f: R`\pa{s} = \pb{u}\pd{t} + \tfrac12\pc{a}\pd{t}^2`,
          p: [[R`s`, R`the displacement`], [R`u`, R`the initial velocity`], [R`a`, R`the acceleration`], [R`t`, R`the time`]],
          d: R`The displacement is the area under the velocity–time graph: a rectangle $ut$ plus a triangle $\frac12 \times t \times at$.`,
          u: R`When the final velocity is not known or not needed.` },
        { n: 'Velocity and displacement without time', f: R`\pa{v}^2 = \pb{u}^2 + 2\pc{a}\pd{s}`,
          p: [[R`v`, R`the final velocity`], [R`u`, R`the initial velocity`], [R`a`, R`the acceleration`], [R`s`, R`the displacement`]],
          d: R`Take $t = \frac{v - u}{a}$ from $v = u + at$ and put it into $s = \frac{(u + v)t}{2}$: $s = \frac{(v + u)(v - u)}{2a} = \frac{v^2 - u^2}{2a}$.`,
          u: R`When the time is not involved, for example the greatest height of a projectile thrown upwards.` }
      ],
      s: { q: R`A ball is thrown vertically upwards at $15\ \text{m s}^{-1}$ from a point 20 m above the ground. Take $g = 10\ \text{m s}^{-2}$. Find (a) the greatest height of the ball above the ground, (b) the time it takes to reach the ground.`,
        st: [[R`u = 15, \quad v = 0, \quad a = -10`, R`(a) Take up as positive. At the top the velocity is 0, and gravity gives $a = -10$.`],
          [R`0 = 15^2 + 2(-10)s \;\Rightarrow\; s = 11.25`, R`$v^2 = u^2 + 2as$, because the time is not needed.`],
          [R`20 + 11.25 = 31.25\ \text{m}`, R`Add the height of the starting point.`],
          [R`s = -20: \quad -20 = 15t - 5t^2`, R`(b) The ground is 20 m below the start; use $s = ut + \frac12at^2$.`],
          [R`5t^2 - 15t - 20 = 0 \;\Rightarrow\; (t - 4)(t + 1) = 0`, R`Rearrange and divide by 5.`],
          [R`t = 4\ \text{s}`, R`$t = -1$ would be before the ball was thrown, so reject it.`]],
        a: R`\text{(a) } 31.25\ \text{m} \qquad \text{(b) } 4\ \text{s}` }
    },

    'ma-forces': {
      tw: { q: R`You stand on scales in a lift that starts to accelerate upwards. Do the scales read more than your weight, less, or the same?`,
        h: R`To accelerate you upwards, the floor must push harder than gravity pulls.`,
        a: R`\text{more}`,
        y: R`Newton's second law upwards: $R - mg = ma$, so $R = m(g + a) > mg$. The scales measure $R$, so they read more while the lift speeds up on its way up.` },
      tl: { q: R`Masses of 3 kg and 2 kg hang on either side of a smooth pulley on a light string. Which way do they move? Is the tension more or less than 20 N? (Take $g = 10\ \text{m s}^{-2}$.)`,
        h: R`The string has to hold the 2 kg mass up and also make it accelerate upwards.`,
        a: R`\text{the 3 kg falls}; \ T > 20\ \text{N}`,
        y: R`The heavier side falls. For the 2 kg rising, $T - 20 = 2a$ with $a > 0$, so $T > 20$; for the 3 kg falling, $30 - T = 3a$. Solving: $a = 2\ \text{m s}^{-2}$ and $T = 24$ N.` },
      f: [
        { n: "Newton's second law", f: R`\pa{F} = \pb{m}\pc{a}`,
          p: [[R`F`, R`the resultant force: all the forces added, with their directions`], [R`m`, R`the mass`], [R`a`, R`the acceleration, in the direction of $F$`]],
          d: R`This is Newton's second law. When the resultant force is zero, the body stays at rest or keeps a constant velocity: the first law.`,
          u: R`Every dynamics problem: draw all the forces, resolve along the direction of motion, and write resultant force $= ma$.` },
        { n: 'Two particles on a pulley', f: R`\pa{T} - \pb{m_2}g = \pb{m_2}a, \qquad \pc{m_1}g - \pa{T} = \pc{m_1}a`,
          p: [[R`T`, R`the tension, the same on both sides of a smooth pulley`], [R`m_2`, R`the lighter particle, which rises`], [R`m_1`, R`the heavier particle, which falls`]],
          d: R`A light string over a smooth pulley has the same tension all along it, and an inextensible string makes both particles move with the same size of acceleration.`,
          u: R`Connected particles: one equation for each particle, then add them to eliminate the tension.` }
      ],
      s: { q: R`Particles $A$ (4 kg) and $B$ (6 kg) are joined by a light inextensible string over a smooth pulley at the edge of a table. $A$ is on the smooth horizontal table and $B$ hangs freely. The system is released from rest. Take $g = 10\ \text{m s}^{-2}$. Find (a) the acceleration, (b) the tension, (c) the speed of $B$ after it has fallen 0.5 m.`,
        st: [[R`A: \ T = 4a`, R`The only horizontal force on $A$ is the tension, because the table is smooth.`],
          [R`B: \ 6g - T = 6a \;\Rightarrow\; 60 - T = 6a`, R`$B$ accelerates downwards: its weight minus the tension.`],
          [R`60 = 10a \;\Rightarrow\; a = 6\ \text{m s}^{-2}`, R`Add the two equations: the tension cancels.`],
          [R`T = 4 \times 6 = 24\ \text{N}`, R`Substitute back.`],
          [R`v^2 = 0^2 + 2 \times 6 \times 0.5 = 6`, R`(c) Constant acceleration from rest: $v^2 = u^2 + 2as$.`],
          [R`v = \sqrt6 = 2.45\ \text{m s}^{-1}`, R`To 3 significant figures.`]],
        a: R`\text{(a) } 6\ \text{m s}^{-2} \quad \text{(b) } 24\ \text{N} \quad \text{(c) } 2.45\ \text{m s}^{-1}` }
    },

    'ma-varacc': {
      tw: { q: R`A particle's velocity is $v = 3t^2$. Could you use $v = u + at$ to find its velocity at $t = 2$?`,
        h: R`Is its acceleration constant?`,
        a: R`\text{No: the acceleration is not constant}`,
        y: R`$a = \frac{dv}{dt} = 6t$ changes with time, so the constant-acceleration formulae do not apply. With $a = 0$ at $t = 0$ they would wrongly give $v = 0$; really $v(2) = 12$.` },
      tl: { q: R`If $v = 6t - t^2$, when is the velocity greatest, and what is it?`,
        h: R`The greatest velocity is where the acceleration is zero.`,
        a: R`t = 3, \ v = 9`,
        y: R`$a = \frac{dv}{dt} = 6 - 2t = 0$ at $t = 3$, giving $v = 18 - 9 = 9$. The velocity is greatest where its rate of change, the acceleration, is zero and turns from positive to negative.` },
      f: [
        { n: 'Calculus in kinematics', f: R`\pb{v} = \dfrac{d\pa{s}}{dt}, \quad \pc{a} = \dfrac{d\pb{v}}{dt}; \qquad \pb{v} = \int \pc{a}\,dt, \quad \pa{s} = \int \pb{v}\,dt`,
          p: [[R`s`, R`the displacement`], [R`v`, R`the velocity`], [R`a`, R`the acceleration`]],
          d: R`Velocity is the rate of change of displacement and acceleration the rate of change of velocity. Integrating reverses this; the constants come from the starting conditions.`,
          u: R`Any motion where the acceleration varies with time.` },
        { n: 'Where the constant-acceleration formulae come from', f: R`\pa{a} \text{ constant}: \quad v = \int \pa{a}\,dt = \pa{a}t + \pb{u}`,
          p: [[R`a`, R`a constant acceleration`], [R`u`, R`the constant of integration: the velocity when $t = 0$`]],
          d: R`Integrate the constant acceleration; at $t = 0$, $v = u$. Integrating again, with $s = 0$ at $t = 0$, gives $s = ut + \frac12at^2$.`,
          u: R`It shows why the suvat formulae work only when $a$ is constant.` }
      ],
      s: { q: R`A particle moves in a straight line with acceleration $a = (6 - 2t)\ \text{m s}^{-2}$ at time $t$ seconds. When $t = 0$ it is at rest at the origin $O$. Find (a) its velocity at time $t$, (b) its maximum velocity, (c) its displacement from $O$ when it next comes to rest.`,
        st: [[R`v = \int (6 - 2t)\,dt = 6t - t^2 + c`, R`Integrate the acceleration.`],
          [R`t = 0, \ v = 0 \;\Rightarrow\; c = 0, \quad v = 6t - t^2`, R`It starts at rest.`],
          [R`a = 0 \;\Rightarrow\; t = 3, \quad v = 18 - 9 = 9\ \text{m s}^{-1}`, R`(b) The velocity is greatest when the acceleration, its derivative, is zero; $a$ changes from positive to negative there.`],
          [R`v = t(6 - t) = 0 \;\Rightarrow\; t = 6`, R`(c) It next comes to rest at $t = 6$.`],
          [R`s = \int (6t - t^2)\,dt = 3t^2 - \tfrac{t^3}{3}`, R`Integrate again; it starts at $O$, so the constant is 0.`],
          [R`s(6) = 108 - 72 = 36\ \text{m}`, R`Substitute $t = 6$.`]],
        a: R`\text{(a) } v = 6t - t^2 \quad \text{(b) } 9\ \text{m s}^{-1} \quad \text{(c) } 36\ \text{m}` }
    }
  });
})();
