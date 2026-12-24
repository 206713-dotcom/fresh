/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Simultaneous equations. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-simul': {
      tw: { q: R`A straight line and a circle: how many points can they have in common? Sketch the possibilities.`,
        h: R`Slide a ruler across a coin.`,
        a: R`0, \ 1 \text{ or } 2`,
        y: R`A line can miss a circle, touch it once (a tangent), or cut it twice. Solving their equations together gives a quadratic, which has 0, 1 or 2 solutions to match.` },
      tl: { q: R`Solve $y = 2x$ and $x^2 + y^2 = 20$ together.`,
        h: R`Replace $y$ by $2x$ in the second equation.`,
        a: R`(2, 4) \text{ and } (-2, -4)`,
        y: R`$x^2 + 4x^2 = 20$, so $x^2 = 4$ and $x = \pm 2$. Each $x$ has its own $y = 2x$: the points are $(2, 4)$ and $(-2, -4)$.` },
      f: [
        { n: 'Substitution', f: R`y = \pa{mx + c} \;\text{ and }\; x^2 + y^2 = \pb{r^2} \;\Rightarrow\; x^2 + (\pa{mx + c})^2 = \pb{r^2}`,
          p: [[R`mx + c`, R`the linear equation, written as $y = \ldots$`], [R`r^2`, R`the non-linear equation the line meets`]],
          d: R`At a meeting point the same $x$ and $y$ satisfy both equations, so you may replace $y$ in one equation by what the other says it equals.`,
          u: R`One linear and one non-linear equation: make $x$ or $y$ the subject of the linear one, substitute, and solve the quadratic. The number of real roots is the number of meeting points.` }
      ],
      s: { q: R`The line $x + y = 7$ meets the curve $xy = 10$ at the points $A$ and $B$. Find the coordinates of $A$ and $B$, and the length of $AB$.`,
        st: [[R`y = 7 - x`, R`Make $y$ the subject of the linear equation.`],
          [R`x(7 - x) = 10`, R`Substitute into $xy = 10$.`],
          [R`x^2 - 7x + 10 = 0`, R`Expand and rearrange so that one side is zero.`],
          [R`(x - 2)(x - 5) = 0 \;\Rightarrow\; x = 2 \text{ or } x = 5`, R`Factorise.`],
          [R`A(2, 5), \quad B(5, 2)`, R`Find each $y$ from $y = 7 - x$ and keep the pairs together.`],
          [R`AB = \sqrt{(5 - 2)^2 + (2 - 5)^2} = \sqrt{18} = 3\sqrt2`, R`The distance formula.`]],
        a: R`(2, 5) \text{ and } (5, 2); \quad AB = 3\sqrt2` }
    }
  });
})();
