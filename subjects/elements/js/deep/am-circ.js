/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Coordinate geometry of the circle. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-circle': {
      tw: { q: R`A point $(x, y)$ is exactly 5 units from the origin. What equation must $x$ and $y$ satisfy?`,
        h: R`Use Pythagoras with the distances across and up.`,
        a: R`x^2 + y^2 = 25`,
        y: R`The distance from $(0, 0)$ is $\sqrt{x^2 + y^2}$. Setting it equal to 5 and squaring gives $x^2 + y^2 = 25$, which every point on the circle of radius 5 satisfies.` },
      tl: { q: R`What are the centre and the radius of $(x - 2)^2 + (y + 1)^2 = 9$?`,
        h: R`Compare with $(x - a)^2 + (y - b)^2 = r^2$.`,
        a: R`\text{centre } (2, -1), \ r = 3`,
        y: R`$y + 1 = y - (-1)$, so $b = -1$; and $r^2 = 9$ gives $r = 3$, not 9.` },
      f: [
        { n: 'The equation of a circle', f: R`(x - \pa{a})^2 + (y - \pb{b})^2 = \pc{r}^2`,
          p: [[R`a`, R`the $x$-coordinate of the centre`], [R`b`, R`the $y$-coordinate of the centre`], [R`r`, R`the radius`]],
          d: R`A point $(x, y)$ is on the circle when its distance from the centre $(a, b)$ is $r$. By Pythagoras, $\sqrt{(x - a)^2 + (y - b)^2} = r$; square both sides.`,
          u: R`Writing the equation of a circle and reading off its centre and radius. The signs flip: $(x + 3)^2$ means $a = -3$.` },
        { n: 'The expanded form', f: R`x^2 + y^2 + 2\pa{g}x + 2\pb{f}y + \pc{c} = 0: \quad \text{centre } (-\pa{g}, -\pb{f}), \quad r = \sqrt{\pa{g}^2 + \pb{f}^2 - \pc{c}}`,
          p: [[R`g`, R`half the number in front of $x$`], [R`f`, R`half the number in front of $y$`], [R`c`, R`the constant term`]],
          d: R`Completing the square in $x$ and in $y$: $(x + g)^2 + (y + f)^2 = g^2 + f^2 - c$.`,
          u: R`Finding the centre and the radius when the equation has been multiplied out.` }
      ],
      s: { q: R`A circle has equation $x^2 + y^2 - 6x + 4y - 12 = 0$. (a) Find its centre and radius. (b) Find the equation of the tangent to the circle at the point $(7, 1)$.`,
        st: [[R`(x - 3)^2 - 9 + (y + 2)^2 - 4 - 12 = 0`, R`Complete the square in $x$ and in $y$ separately.`],
          [R`(x - 3)^2 + (y + 2)^2 = 25`, R`Move the numbers across: $9 + 4 + 12 = 25$.`],
          [R`\text{centre } (3, -2), \quad r = 5`, R`Read them off; the radius is $\sqrt{25}$.`],
          [R`m_{\text{radius}} = \dfrac{1 - (-2)}{7 - 3} = \dfrac34`, R`(b) The tangent is perpendicular to the radius at $(7, 1)$.`],
          [R`m_{\text{tangent}} = -\dfrac43`, R`The perpendicular gradient.`],
          [R`y - 1 = -\tfrac43(x - 7) \;\Rightarrow\; 4x + 3y = 31`, R`Multiply by 3 and rearrange. Check: $28 + 3 = 31$.`]],
        a: R`\text{centre } (3, -2), \ r = 5; \quad 4x + 3y = 31` }
    }
  });
})();
