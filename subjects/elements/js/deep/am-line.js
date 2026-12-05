/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Straight-line graphs. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-coord': {
      tw: { q: R`Is the triangle with vertices $(0, 0)$, $(4, 2)$ and $(1, 3)$ right-angled? How could you tell from the coordinates?`,
        h: R`Work out the gradients of the three sides. Do any two multiply to $-1$?`,
        a: R`\text{Yes, at } (1, 3)`,
        y: R`The sides from $(1, 3)$ have gradients 3 and $-\frac13$, and $3 \times \left(-\frac13\right) = -1$, so they are perpendicular. Lengths agree: $\sqrt{10}^2 + \sqrt{10}^2 = \sqrt{20}^2$.` },
      tl: { q: R`Where does the line $y = 3x - 6$ cross the $x$-axis and the $y$-axis?`,
        h: R`On the $x$-axis $y = 0$; on the $y$-axis $x = 0$.`,
        a: R`(2, 0) \text{ and } (0, -6)`,
        y: R`$0 = 3x - 6$ gives $x = 2$, and $x = 0$ gives $y = -6$. Intercepts let you sketch a line and find the area of the triangle it makes with the axes.` },
      f: [
        { n: 'The area of a polygon from its vertices', f: R`\text{Area} = \tfrac12\left|\pa{(x_1y_2 + x_2y_3 + x_3y_1)} - \pb{(x_2y_1 + x_3y_2 + x_1y_3)}\right|`,
          p: [[R`x_1y_2 + x_2y_3 + x_3y_1`, R`each $x$ times the next point's $y$`], [R`x_2y_1 + x_3y_2 + x_1y_3`, R`each $y$ times the next point's $x$`]],
          d: R`List the vertices in order round the shape and repeat the first one at the end. Each cross product is twice the area of a triangle with the origin, signed by its direction, so the parts outside the shape cancel.`,
          u: R`The area of any triangle or polygon from its coordinates, taken in order round it in either direction. The modulus removes the minus sign that going clockwise gives.` },
        { n: 'The perpendicular bisector', f: R`y - \pa{\bar y} = -\dfrac{1}{\pb{m_{AB}}}\,(x - \pa{\bar x})`,
          p: [[R`(\bar x, \bar y)`, R`the midpoint of $AB$`], [R`m_{AB}`, R`the gradient of $AB$`]],
          d: R`Every point on the perpendicular bisector is the same distance from $A$ and from $B$. It passes through the midpoint at right angles to $AB$.`,
          u: R`Perpendicular bisectors, the centre of a circle through three points, and points equidistant from two others.` }
      ],
      s: { q: R`The points $A(1, 2)$, $B(7, 4)$ and $C(3, 8)$ are given. (a) Find the equation of the perpendicular bisector of $AB$. (b) Find the area of triangle $ABC$.`,
        st: [[R`M = \left(\dfrac{1 + 7}{2}, \dfrac{2 + 4}{2}\right) = (4, 3)`, R`The perpendicular bisector passes through the midpoint.`],
          [R`m_{AB} = \dfrac{4 - 2}{7 - 1} = \dfrac13 \;\Rightarrow\; m = -3`, R`Perpendicular: turn $\frac13$ upside down and change the sign.`],
          [R`y - 3 = -3(x - 4) \;\Rightarrow\; y = -3x + 15`, R`The line through $(4, 3)$ with gradient $-3$.`],
          [R`x_1y_2 + x_2y_3 + x_3y_1 = 1(4) + 7(8) + 3(2) = 66`, R`(b) Take the vertices in order, $A$, $B$, $C$, and multiply each $x$ by the next $y$.`],
          [R`x_2y_1 + x_3y_2 + x_1y_3 = 7(2) + 3(4) + 1(8) = 34`, R`Then each $y$ by the next $x$.`],
          [R`\text{Area} = \tfrac12\left|66 - 34\right| = 16`, R`Half the difference.`]],
        a: R`\text{(a) } y = -3x + 15 \qquad \text{(b) } 16 \text{ square units}` }
    },

    'am-linearise': {
      tw: { q: R`Some data seem to follow a curve $y = ax^n$. How could you make them lie on a straight line instead, so that you can read off $a$ and $n$?`,
        h: R`What turns powers into multiplying, and multiplying into adding?`,
        a: R`\text{Take logs: } \lg y = n\lg x + \lg a`,
        y: R`Taking logarithms gives $\lg y = n\lg x + \lg a$, which is $Y = mX + c$ with $X = \lg x$ and $Y = \lg y$. Plot $\lg y$ against $\lg x$: the gradient is $n$ and the intercept is $\lg a$.` },
      tl: { q: R`A straight-line graph of $\lg y$ against $x$ has intercept 0.3. What is $A$ in $y = A \times b^x$?`,
        h: R`The intercept is $\lg A$, not $A$.`,
        a: R`A = 10^{0.3} \approx 2.00`,
        y: R`$\lg y = x\lg b + \lg A$, so the intercept is $\lg A = 0.3$, giving $A = 10^{0.3} \approx 2.00$.` },
      f: [
        { n: 'A power law as a straight line', f: R`\pa{\lg y} = \pb{n}\,\pc{\lg x} + \pd{\lg a}`,
          p: [[R`\lg y`, R`$Y$: what you plot upwards`], [R`n`, R`the gradient`], [R`\lg x`, R`$X$: what you plot across`], [R`\lg a`, R`the intercept; undo it with $a = 10^{\text{intercept}}$`]],
          d: R`Take $\lg$ of both sides of $y = ax^n$: $\lg y = \lg a + \lg x^n = \lg a + n\lg x$.`,
          u: R`Relationships $y = ax^n$: plot $\lg y$ against $\lg x$.` },
        { n: 'An exponential law as a straight line', f: R`\pa{\lg y} = \pb{(\lg b)}\,\pc{x} + \pd{\lg A}`,
          p: [[R`\lg y`, R`$Y$: what you plot upwards`], [R`\lg b`, R`the gradient; $b = 10^{\text{gradient}}$`], [R`x`, R`$X$: plotted as it is`], [R`\lg A`, R`the intercept; $A = 10^{\text{intercept}}$`]],
          d: R`Take $\lg$ of both sides of $y = Ab^x$: $\lg y = \lg A + \lg b^x = \lg A + x\lg b$.`,
          u: R`Relationships $y = Ab^x$: plot $\lg y$ against $x$. With $y = Ae^{kx}$, use $\ln$: $\ln y = kx + \ln A$.` }
      ],
      s: { q: R`Variables $x$ and $y$ are related by $y = ax^n$. The graph of $\lg y$ against $\lg x$ is a straight line through $(0.2, 1.1)$ and $(0.8, 2.9)$. Find $a$ and $n$.`,
        st: [[R`\lg y = n\lg x + \lg a`, R`Take logs: this is $Y = mX + c$ with $X = \lg x$ and $Y = \lg y$.`],
          [R`n = \dfrac{2.9 - 1.1}{0.8 - 0.2} = \dfrac{1.8}{0.6} = 3`, R`The gradient of the line is $n$.`],
          [R`1.1 = 3(0.2) + \lg a \;\Rightarrow\; \lg a = 0.5`, R`Substitute one point to find the intercept.`],
          [R`a = 10^{0.5} = 3.16\ldots`, R`Undo the logarithm: the intercept is $\lg a$, not $a$.`]],
        a: R`a \approx 3.16, \quad n = 3` }
    }
  });
})();
