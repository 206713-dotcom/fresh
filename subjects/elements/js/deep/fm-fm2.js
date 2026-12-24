/* Elements — Think first, Formulas taken apart and Solved in full: Further Mathematics · Further Mechanics 2. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'fm2-circular': {
      tw: { q: R`A car drives round a roundabout at a steady 20 km/h. Is it accelerating?`,
        h: R`Velocity has a direction as well as a size.`,
        a: R`\text{Yes, towards the centre}`,
        y: R`The speed is steady but the direction keeps changing, so the velocity changes: the car accelerates towards the centre, at $\frac{v^2}{r}$. Friction from the road provides the force for it.` },
      tl: { q: R`A stone on a string is whirled in a vertical circle. Where is the string most likely to go slack: at the top or at the bottom?`,
        h: R`At the top, the weight already pulls towards the centre, and the stone is at its slowest.`,
        a: R`\text{at the top}`,
        y: R`At the top, $T + mg = \frac{mv^2}{r}$, so $T = \frac{mv^2}{r} - mg$, which can fall to zero when $v$ is small. At the bottom the tension must hold up the weight as well, so it is largest there.` },
      f: [
        { n: 'Acceleration towards the centre', f: R`a = \dfrac{\pa{v}^2}{\pb{r}} = \pb{r}\,\pc{\omega}^2`,
          p: [[R`v`, R`the speed`], [R`r`, R`the radius`], [R`\omega`, R`the angular speed, in rad s$^{-1}$, with $v = r\omega$`]],
          d: R`In a short time the velocity turns through a small angle $\omega\,\delta t$, so it changes by about $v\omega\,\delta t$ towards the centre; dividing by $\delta t$ gives $v\omega = r\omega^2 = \frac{v^2}{r}$.`,
          u: R`Every circular motion. The resultant of the real forces towards the centre equals $\frac{mv^2}{r}$; it is not an extra force.` },
        { n: 'Vertical circles', f: R`\pa{\tfrac12mu^2} = \tfrac12mv^2 + mg\pb{h}, \qquad \pc{F_{\text{in}}} = \dfrac{mv^2}{r}`,
          p: [[R`\tfrac12mu^2`, R`the kinetic energy at the lowest point`], [R`h`, R`the height above the lowest point`], [R`F_{\text{in}}`, R`the resultant force towards the centre at that point`]],
          d: R`The speed changes as the particle climbs, so use energy for the speed, then Newton's second law towards the centre for the forces.`,
          u: R`A particle on a string or inside a smooth surface. A string goes slack when its tension falls to zero.` }
      ],
      s: { q: R`A particle of mass 0.4 kg is attached to a light inextensible string of length 0.5 m whose other end is fixed at $O$. It is projected from its lowest point with speed $u$ and moves in a complete vertical circle. Take $g = 10\ \text{m s}^{-2}$. (a) Find the least possible value of $u$. (b) With this value of $u$, find the tension when the string is horizontal.`,
        st: [[R`\tfrac12mu^2 = \tfrac12mv^2 + mg(1) \;\Rightarrow\; v^2 = u^2 - 20`, R`(a) Energy from the bottom to the top, which is $2 \times 0.5 = 1$ m higher.`],
          [R`T + 0.4 \times 10 = \dfrac{0.4v^2}{0.5}`, R`At the top, both the tension and the weight point to the centre.`],
          [R`T = 0.8v^2 - 4 \ge 0 \;\Rightarrow\; v^2 \ge 5`, R`The string must stay taut, so $T \ge 0$.`],
          [R`u^2 - 20 \ge 5 \;\Rightarrow\; u \ge 5`, R`So the least value of $u$ is 5 m s$^{-1}$.`],
          [R`v^2 = 25 - 2 \times 10 \times 0.5 = 15`, R`(b) Horizontal string: the particle is 0.5 m above the bottom.`],
          [R`T = \dfrac{0.4 \times 15}{0.5} = 12`, R`There the weight is along the path, not towards $O$, so the tension alone gives the acceleration towards the centre.`]],
        a: R`u = 5 \text{ m s}^{-1}; \quad T = 12 \text{ N}` }
    },

    'fm2-com1': {
      tw: { q: R`A 3 kg particle is at $x = 0$ and a 1 kg particle is at $x = 4$. Where is their centre of mass?`,
        h: R`It is nearer the heavier particle.`,
        a: R`x = 1`,
        y: R`$\bar x = \frac{3 \times 0 + 1 \times 4}{3 + 1} = 1$: a quarter of the way along, because the heavy particle has three quarters of the mass. Each mass pulls the balance point towards itself.` },
      tl: { q: R`A square hole is cut from one corner of a uniform square sheet. Does the centre of mass move towards the hole or away from it?`,
        h: R`Mass has been taken away from that corner.`,
        a: R`\text{away from the hole}`,
        y: R`Removing mass from one side shifts the balance point to the other side. In calculations, treat the hole as a negative mass: whole sheet = hole + what remains.` },
      f: [
        { n: 'Centre of mass of a system', f: R`\bar x = \dfrac{\sum \pa{m}\,\pb{x}}{\sum \pa{m}}`,
          p: [[R`m`, R`each mass`], [R`x`, R`the position of each mass, or of the centre of mass of each part`]],
          d: R`The total moment of the parts about any axis equals the moment of the whole mass placed at the centre of mass: $\left(\sum m\right)\bar x = \sum mx$.`,
          u: R`Particles, and composite laminas with each part treated as a particle at its own centre of mass. Use $\bar y$ the same way.` },
        { n: 'A semicircular lamina', f: R`\bar x = \dfrac{4\pa{r}}{3\pi} \text{ from the centre}`,
          p: [[R`r`, R`the radius`]],
          d: R`Found by integration; at about $0.42r$, it is closer to the straight edge than to the arc, because more of the area is near the diameter.`,
          u: R`Laminas made from semicircles. For an arc of half-angle $\alpha$ the result is $\frac{r\sin\alpha}{\alpha}$.` }
      ],
      s: { q: R`A uniform square lamina $OABC$ has side 6 cm, with $O$ at the origin, $A(6, 0)$, $B(6, 6)$ and $C(0, 6)$. The square of side 3 cm at the corner $B$ is removed. (a) Find the centre of mass of the remaining lamina. (b) The lamina is freely suspended from $A$. Find the angle that $AO$ makes with the vertical.`,
        st: [[R`\text{whole: } 36 \text{ at } (3, 3); \quad \text{removed: } 9 \text{ at } (4.5, 4.5); \quad \text{remaining: } 27`, R`Areas are proportional to masses, and each centre of mass is at the middle of its square.`],
          [R`36 \times 3 = 9 \times 4.5 + 27\bar x \;\Rightarrow\; \bar x = 2.5`, R`Moments about the $y$-axis: the whole equals the removed part plus the remaining part.`],
          [R`\bar y = 2.5`, R`The shape is symmetrical about the line $y = x$.`],
          [R`\text{suspended from } A: \ AG \text{ is vertical}`, R`(b) A freely suspended lamina hangs with its centre of mass $G$ directly below the point of suspension.`],
          [R`G - A = (2.5 - 6, \ 2.5 - 0) = (-3.5, \ 2.5)`, R`From $A$, $G$ is 3.5 cm along $AO$ and 2.5 cm across.`],
          [R`\tan\theta = \dfrac{2.5}{3.5} \;\Rightarrow\; \theta = 35.5^\circ`, R`The angle between $AO$ and $AG$, which is vertical.`]],
        a: R`(2.5, \ 2.5); \quad 35.5^\circ` }
    },

    'fm2-com2': {
      tw: { q: R`A solid cone and a solid cylinder have the same base and the same height. Whose centre of mass is closer to the base?`,
        h: R`Where is most of the cone's volume?`,
        a: R`\text{the cone}`,
        y: R`The cone's volume is concentrated near its base, so its centre of mass is a quarter of the way up, against half way for the cylinder.` },
      tl: { q: R`A block stands on a rough slope that is slowly made steeper. Is a tall, thin block more likely to slide first or to topple first?`,
        h: R`It topples when its centre of mass passes beyond its lower edge.`,
        a: R`\text{topple}`,
        y: R`A tall, thin block has its centre of mass high above a narrow base, so a small tilt carries it beyond the edge. Compare the angle for toppling with the angle for sliding: whichever is smaller happens first.` },
      f: [
        { n: 'Lamina under a curve', f: R`\bar x = \dfrac{\int \pa{x}\,\pb{y}\,dx}{\int \pb{y}\,dx}, \qquad \bar y = \dfrac{\int \tfrac12\pb{y}^2\,dx}{\int \pb{y}\,dx}`,
          p: [[R`x`, R`the distance of a thin vertical strip from the $y$-axis`], [R`y`, R`the height of the strip, so its area is $y\,dx$`]],
          d: R`Cut the region into strips of width $dx$; each acts as a particle of area $y\,dx$ at $\left(x, \frac y2\right)$. Add their moments with integrals.`,
          u: R`Uniform laminas bounded by curves.` },
        { n: 'Solid of revolution', f: R`\bar x = \dfrac{\int \pi\,\pa{x}\,\pb{y}^2\,dx}{\int \pi\,\pb{y}^2\,dx}`,
          p: [[R`x`, R`the position of a thin disc`], [R`y`, R`the radius of the disc, so its volume is $\pi y^2\,dx$`]],
          d: R`Cut the solid into discs, each acting as a particle on the axis.`,
          u: R`Uniform solids made by rotating a region about the $x$-axis. Standard results: a solid hemisphere, $\frac38r$ from the flat face; a solid cone, $\frac14h$ from the base.` }
      ],
      s: { q: R`The region $R$ is bounded by the curve $y = x^2$, the $x$-axis and the line $x = 2$. (a) Find the coordinates of the centre of mass of a uniform lamina in the shape of $R$. (b) $R$ is rotated through $2\pi$ about the $x$-axis to form a uniform solid. Find the distance of its centre of mass from $O$.`,
        st: [[R`\int_0^2 x^2\,dx = \dfrac83`, R`(a) The area.`],
          [R`\int_0^2 x \cdot x^2\,dx = \left[\tfrac{x^4}{4}\right]_0^2 = 4 \;\Rightarrow\; \bar x = \dfrac{4}{8/3} = 1.5`, R`Moments of the strips about the $y$-axis.`],
          [R`\int_0^2 \tfrac12(x^2)^2\,dx = \tfrac12 \times \tfrac{32}{5} = \tfrac{16}{5} \;\Rightarrow\; \bar y = \dfrac{16/5}{8/3} = 1.2`, R`Each strip's centre is at half its height.`],
          [R`\int_0^2 \pi(x^2)^2\,dx = \dfrac{32\pi}{5}`, R`(b) The volume.`],
          [R`\int_0^2 \pi x(x^2)^2\,dx = \pi\left[\tfrac{x^6}{6}\right]_0^2 = \dfrac{32\pi}{3}`, R`Moments of the discs about $O$.`],
          [R`\bar x = \dfrac{32\pi/3}{32\pi/5} = \dfrac53`, R`The centre of mass lies on the axis, by symmetry.`]],
        a: R`(1.5, \ 1.2); \quad \tfrac53 \approx 1.67` }
    },

    'fm2-kin': {
      tw: { q: R`A particle's acceleration is given in terms of its position $x$, not time. Why can't you simply integrate the acceleration with respect to $t$?`,
        h: R`To integrate with respect to $t$, you would need $x$ as a function of $t$.`,
        a: R`\text{You don't know } x \text{ in terms of } t \text{ yet}`,
        y: R`Use $a = v\frac{dv}{dx}$ instead: it turns the problem into one about $v$ and $x$ only, which you can integrate directly.` },
      tl: { q: R`A particle has acceleration $a = 2x$, and $v = 0$ when $x = 0$. What is $v^2$ in terms of $x$?`,
        h: R`$a = v\frac{dv}{dx} = \frac{d}{dx}\left(\frac12v^2\right)$.`,
        a: R`v^2 = 2x^2`,
        y: R`$\frac{d}{dx}\left(\frac12v^2\right) = 2x$, so $\frac12v^2 = x^2 + c$, and $c = 0$ from the starting values. So $v^2 = 2x^2$.` },
      f: [
        { n: 'Acceleration in terms of displacement', f: R`a = \pa{v}\,\dfrac{d\pa{v}}{d\pb{x}} = \dfrac{d}{d\pb{x}}\left(\tfrac12\pa{v}^2\right)`,
          p: [[R`v`, R`the velocity`], [R`x`, R`the displacement`]],
          d: R`By the chain rule, $\frac{dv}{dt} = \frac{dv}{dx}\frac{dx}{dt} = v\frac{dv}{dx}$.`,
          u: R`When $a$ depends on $x$, or on $v$ and the question asks about distances.` },
        { n: 'Acceleration depending on velocity', f: R`\dfrac{d\pa{v}}{d\pb{t}} = f(\pa{v}) \;\Rightarrow\; \int \dfrac{d\pa{v}}{f(\pa{v})} = \int d\pb{t}`,
          p: [[R`v`, R`the velocity`], [R`t`, R`the time`]],
          d: R`Separate the variables, integrate both sides, then use the starting values for the constant.`,
          u: R`Resistances that depend on speed, when the question asks about time. Use $v\frac{dv}{dx} = f(v)$ when it asks about distance.` }
      ],
      s: { q: R`A particle starts from rest at $O$ and moves along a straight line. At time $t$ seconds its velocity is $v$ m s$^{-1}$ and its acceleration is $(6 - 2v)$ m s$^{-2}$. (a) Find $v$ in terms of $t$. (b) State the speed that the particle approaches. (c) Find the distance travelled in the first second.`,
        st: [[R`\dfrac{dv}{dt} = 6 - 2v`, R`The acceleration depends on $v$ and the question asks about $t$, so use $\frac{dv}{dt}$.`],
          [R`\int \dfrac{dv}{6 - 2v} = \int dt \;\Rightarrow\; -\tfrac12\ln(6 - 2v) = t + c`, R`Separate the variables and integrate.`],
          [R`t = 0, \ v = 0 \;\Rightarrow\; c = -\tfrac12\ln6`, R`It starts from rest.`],
          [R`\ln\dfrac{6 - 2v}{6} = -2t \;\Rightarrow\; v = 3\left(1 - e^{-2t}\right)`, R`(a) Rearrange.`],
          [R`e^{-2t} \to 0 \;\Rightarrow\; v \to 3`, R`(b) The speed approaches 3 m s$^{-1}$, where the acceleration $6 - 2v$ becomes zero.`],
          [R`x = \int_0^1 3\left(1 - e^{-2t}\right)dt = 3\left[t + \tfrac12e^{-2t}\right]_0^1 = 1.5 + 1.5e^{-2}`, R`(c) Integrate the velocity; $v \ge 0$ throughout, so this is the distance.`],
          [R`= 1.70`, R`In metres.`]],
        a: R`v = 3\left(1 - e^{-2t}\right); \quad 3 \text{ m s}^{-1}; \quad 1.70 \text{ m}` }
    },

    'fm2-dyn': {
      tw: { q: R`A mass on a spring bounces up and down. Where is it moving fastest: at the top, in the middle, or at the bottom?`,
        h: R`At the top and the bottom it turns round.`,
        a: R`\text{in the middle}`,
        y: R`It stops for an instant at each end and is fastest as it passes through the equilibrium position, where the resultant force is zero. That is simple harmonic motion.` },
      tl: { q: R`A particle moves with simple harmonic motion with $\omega = 2$ rad/s and amplitude 0.5 m. What is the period, and what is the greatest speed?`,
        h: R`Period $\frac{2\pi}{\omega}$; greatest speed $a\omega$.`,
        a: R`\pi \approx 3.14 \text{ s}; \ 1 \text{ m s}^{-1}`,
        y: R`The period is $\frac{2\pi}{2} = \pi$ s, and the greatest speed is $0.5 \times 2 = 1$ m/s. The period does not depend on the amplitude.` },
      f: [
        { n: 'Simple harmonic motion', f: R`\ddot{\pa{x}} = -\pb{\omega}^2\,\pa{x}`,
          p: [[R`x`, R`the displacement from the centre of oscillation`], [R`\omega`, R`a constant; the period is $\frac{2\pi}{\omega}$`]],
          d: R`The acceleration is always towards the centre and proportional to the distance from it. The solution is $x = a\sin(\omega t + \alpha)$.`,
          u: R`Particles on springs and elastic strings, pendulums through small angles, and any motion that obeys this equation.` },
        { n: 'Speed in simple harmonic motion', f: R`v^2 = \pb{\omega}^2\left(\pa{a}^2 - \pc{x}^2\right)`,
          p: [[R`a`, R`the amplitude`], [R`\omega`, R`the constant from $\ddot x = -\omega^2x$`], [R`x`, R`the displacement from the centre`]],
          d: [[R`v\dfrac{dv}{dx} = -\omega^2x`, R`Write the acceleration as $v\frac{dv}{dx}$.`],
            [R`\tfrac12v^2 = -\tfrac12\omega^2x^2 + c`, R`Integrate with respect to $x$.`],
            [R`v = 0 \text{ at } x = a \;\Rightarrow\; v^2 = \omega^2(a^2 - x^2)`, R`At the ends of the motion it is momentarily at rest.`]],
          u: R`Speeds at a given position. The greatest speed, $a\omega$, is at the centre.` }
      ],
      s: { q: R`A particle $P$ moves with simple harmonic motion about a point $O$, with amplitude 0.5 m and period $\pi$ seconds. Find (a) the greatest speed of $P$, (b) the speed of $P$ when it is 0.3 m from $O$, (c) the time $P$ takes to move directly from $O$ to a point 0.25 m from $O$.`,
        st: [[R`\dfrac{2\pi}{\omega} = \pi \;\Rightarrow\; \omega = 2`, R`From the period.`],
          [R`v_{\max} = a\omega = 0.5 \times 2 = 1`, R`(a) The greatest speed is at the centre.`],
          [R`v^2 = 2^2(0.5^2 - 0.3^2) = 0.64 \;\Rightarrow\; v = 0.8`, R`(b) $v^2 = \omega^2(a^2 - x^2)$ with $x = 0.3$.`],
          [R`x = 0.5\sin2t`, R`(c) Measure the time from the moment $P$ passes through $O$, so $x = 0$ when $t = 0$.`],
          [R`0.5\sin2t = 0.25 \;\Rightarrow\; \sin2t = \tfrac12 \;\Rightarrow\; 2t = \tfrac\pi6`, R`Take the first time it reaches 0.25 m.`],
          [R`t = \dfrac{\pi}{12} \approx 0.262`, R`In seconds.`]],
        a: R`1 \text{ m s}^{-1}; \quad 0.8 \text{ m s}^{-1}; \quad \tfrac{\pi}{12} \approx 0.262 \text{ s}` }
    }
  });
})();
