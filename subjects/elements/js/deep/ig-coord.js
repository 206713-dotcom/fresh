/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 · Coordinate geometry. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ig-lines': {
      tw: { q: R`How far is it in a straight line from $(1, 2)$ to $(4, 6)$?`,
        h: R`Draw the right-angled triangle between them: how far across, and how far up?`,
        a: R`5`,
        y: R`The triangle's shorter sides are $4 - 1 = 3$ across and $6 - 2 = 4$ up. By Pythagoras the straight line is $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$.` },
      tl: { q: R`Which point is exactly halfway between $(2, 8)$ and $(6, 2)$?`,
        h: R`Find the number halfway between 2 and 6, then the number halfway between 8 and 2.`,
        a: R`(4, 5)`,
        y: R`Halfway between two numbers is their mean: $\frac{2 + 6}{2} = 4$ and $\frac{8 + 2}{2} = 5$. The midpoint takes the mean of each coordinate.` },
      f: [
        { n: 'Gradient', f: R`\pa{m} = \dfrac{\pb{y_2 - y_1}}{\pc{x_2 - x_1}}`,
          p: [[R`m`, R`the gradient: how far the line rises for each 1 across`], [R`y_2 - y_1`, R`the rise; negative if the line falls`], [R`x_2 - x_1`, R`the run`]],
          d: R`A straight line rises by the same amount for every step across, so rise ÷ run gives the same number wherever you measure it.`,
          u: R`Any two points on a line. Subtract in the same order on the top and the bottom.` },
        { n: 'Length of a line segment', f: R`\pa{d} = \sqrt{\pb{(x_2 - x_1)}^2 + \pc{(y_2 - y_1)}^2}`,
          p: [[R`d`, R`the length of the segment`], [R`x_2 - x_1`, R`the horizontal side of the triangle`], [R`y_2 - y_1`, R`the vertical side of the triangle`]],
          d: R`The two differences are the shorter sides of a right-angled triangle whose hypotenuse is the segment, so Pythagoras gives its length.`,
          u: R`The distance between two points. The signs of the differences do not matter, because they are squared.` },
        { n: 'Midpoint', f: R`\pa{M} = \left(\dfrac{\pb{x_1 + x_2}}{2}, \ \dfrac{\pc{y_1 + y_2}}{2}\right)`,
          p: [[R`M`, R`the midpoint of the segment`], [R`x_1 + x_2`, R`halved, it is the mean of the $x$-coordinates`], [R`y_1 + y_2`, R`halved, it is the mean of the $y$-coordinates`]],
          d: R`Halfway along means halfway across and halfway up, and halfway between two numbers is their mean.`,
          u: R`Midpoints, the centre of a circle from the ends of a diameter, and perpendicular bisectors.` }
      ],
      s: { q: R`$A$ is the point $(-2, 5)$ and $B$ is $(4, -3)$. Find (a) the gradient of $AB$, (b) the length of $AB$, (c) the coordinates of the midpoint of $AB$.`,
        st: [[R`m = \dfrac{-3 - 5}{4 - (-2)} = \dfrac{-8}{6} = -\dfrac43`, R`Rise over run, taking $A$ from $B$ on the top and on the bottom.`],
          [R`x_2 - x_1 = 6, \quad y_2 - y_1 = -8`, R`The steps across and up from $A$ to $B$.`],
          [R`AB = \sqrt{6^2 + (-8)^2} = \sqrt{100} = 10`, R`Pythagoras; squaring removes the minus sign.`],
          [R`M = \left(\dfrac{-2 + 4}{2}, \dfrac{5 + (-3)}{2}\right) = (1, 1)`, R`The mean of the $x$-coordinates and the mean of the $y$-coordinates.`]],
        a: R`\text{(a) } -\tfrac43 \quad \text{(b) } 10 \quad \text{(c) } (1, 1)` }
    },

    'ig-lineq': {
      tw: { q: R`A line has gradient 2 and passes through $(0, 3)$. What is $y$ on the line when $x = 5$?`,
        h: R`Start at 3 and go up 2 for every step across.`,
        a: R`y = 13`,
        y: R`From $x = 0$ to $x = 5$ is 5 steps, each rising 2: $3 + 5 \times 2 = 13$. That is the equation $y = 2x + 3$ at work.` },
      tl: { q: R`A line has gradient 2. What is the gradient of a line perpendicular to it? Try sketching both.`,
        h: R`Turn "across 1, up 2" through a right angle.`,
        a: R`-\tfrac12`,
        y: R`Turning "across 1, up 2" through $90^\circ$ gives "across 2, down 1": a gradient of $-\frac12$. Perpendicular gradients multiply to $-1$: $2 \times \left(-\frac12\right) = -1$.` },
      f: [
        { n: 'The equation of a straight line', f: R`y = \pa{m}x + \pb{c}`,
          p: [[R`m`, R`the gradient`], [R`c`, R`the $y$-intercept: where the line crosses the $y$-axis`]],
          d: R`At $x = 0$ the equation gives $y = c$, and each step of 1 to the right adds $m$.`,
          u: R`Reading the gradient and intercept of a line. Rearrange first if needed: $3x + 2y = 6$ becomes $y = -\frac32x + 3$.` },
        { n: 'A line through a point', f: R`y - \pa{y_1} = \pb{m}(x - \pa{x_1})`,
          p: [[R`(x_1, y_1)`, R`a point you know is on the line`], [R`m`, R`the gradient`]],
          d: R`Any other point $(x, y)$ on the line makes the gradient $m$ with $(x_1, y_1)$: $\frac{y - y_1}{x - x_1} = m$. Multiply both sides by $x - x_1$.`,
          u: R`The equation of a line from a point and a gradient, or from two points: find $m$ first.` },
        { n: 'Perpendicular gradients', f: R`\pa{m_1} \times \pb{m_2} = -1 \;\iff\; \pb{m_2} = -\dfrac{1}{\pa{m_1}}`,
          p: [[R`m_1`, R`the gradient you have`], [R`m_2`, R`the perpendicular gradient: turn $m_1$ upside down and change its sign`]],
          d: R`Turning a line through $90^\circ$ changes "across $a$, up $b$" into "across $b$, down $a$", so the gradient $\frac ba$ becomes $-\frac ab$.`,
          u: R`Perpendicular lines and perpendicular bisectors. Parallel lines have equal gradients.` }
      ],
      s: { q: R`$A$ is $(1, 2)$ and $B$ is $(5, 10)$. Find the equation of the perpendicular bisector of $AB$ in the form $y = mx + c$.`,
        st: [[R`M = \left(\dfrac{1 + 5}{2}, \dfrac{2 + 10}{2}\right) = (3, 6)`, R`The perpendicular bisector passes through the midpoint of $AB$.`],
          [R`m_{AB} = \dfrac{10 - 2}{5 - 1} = 2`, R`The gradient of $AB$.`],
          [R`m = -\dfrac12`, R`The perpendicular gradient: turn 2 upside down and change the sign.`],
          [R`y - 6 = -\tfrac12(x - 3)`, R`A line through $(3, 6)$ with gradient $-\frac12$.`],
          [R`y = -\tfrac12x + \tfrac32 + 6 = -\tfrac12x + 7.5`, R`Expand, then add 6 to both sides. Check: at $x = 3$, $y = -1.5 + 7.5 = 6$.`]],
        a: R`y = -\tfrac12x + 7.5` }
    }
  });
})();
