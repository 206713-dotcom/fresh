/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Quadratic functions. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-quad': {
      tw: { q: R`What is the smallest value $x^2 - 6x + 10$ can take, and for which $x$?`,
        h: R`Try to write it as (something)$^2$ plus a number.`,
        a: R`1, \text{ when } x = 3`,
        y: R`$x^2 - 6x + 10 = (x - 3)^2 + 1$. A square is never negative, so the smallest value is 1, when $x - 3 = 0$.` },
      tl: { q: R`For which values of $x$ is $(x + 2)(x - 3)$ negative?`,
        h: R`A product is negative when its factors have opposite signs. Or sketch the parabola.`,
        a: R`-2 < x < 3`,
        y: R`The curve $y = (x + 2)(x - 3)$ is a ∪ shape crossing the axis at $-2$ and 3. It is below the axis between the roots: $-2 < x < 3$.` },
      f: [
        { n: 'Completed-square form', f: R`ax^2 + bx + c = \pa{a}(x + \pb{p})^2 + \pc{q}`,
          p: [[R`a`, R`the number in front of $x^2$: positive gives ∪ with a minimum, negative gives ∩ with a maximum`], [R`p`, R`the vertex is at $x = -p$`], [R`q`, R`the least (or greatest) value of the quadratic`]],
          d: R`$(x + p)^2$ is never negative and is zero at $x = -p$. So with $a > 0$ the expression is smallest, $q$, at $x = -p$; with $a < 0$ it is largest there.`,
          u: R`The vertex $(-p, q)$, the range of a quadratic, and sketching. $2x^2 - 12x + 5 = 2(x - 3)^2 - 13$ has minimum point $(3, -13)$.` },
        { n: 'A quadratic inequality', f: R`(x - \pa{\alpha})(x - \pb{\beta}) > 0 \iff x < \pa{\alpha} \text{ or } x > \pb{\beta}`,
          p: [[R`\alpha`, R`the smaller root`], [R`\beta`, R`the larger root`]],
          d: R`A ∪-shaped parabola is above the axis outside its roots and below it between them.`,
          u: R`Inequalities with a positive $x^2$ term: find the roots, sketch, read off. For $< 0$ the answer is the single interval $\alpha < x < \beta$.` }
      ],
      s: { q: R`(a) Express $2x^2 - 8x + 3$ in the form $a(x + p)^2 + q$. (b) Hence write down the coordinates of the minimum point of $y = 2x^2 - 8x + 3$. (c) Solve $2x^2 - 8x + 3 > 3$.`,
        st: [[R`2x^2 - 8x + 3 = 2(x^2 - 4x) + 3`, R`Take the 2 out of the $x$ terms only.`],
          [R`= 2\left[(x - 2)^2 - 4\right] + 3`, R`Complete the square inside: $(x - 2)^2 = x^2 - 4x + 4$, so subtract 4.`],
          [R`= 2(x - 2)^2 - 8 + 3 = 2(x - 2)^2 - 5`, R`Multiply the $-4$ by the 2 outside, then collect.`],
          [R`\text{minimum point } (2, -5)`, R`(b) The square is zero at $x = 2$, leaving $-5$.`],
          [R`2x^2 - 8x > 0 \;\Rightarrow\; 2x(x - 4) > 0`, R`(c) Subtract 3 from both sides and factorise.`],
          [R`x < 0 \text{ or } x > 4`, R`The roots are 0 and 4, and the ∪-shaped curve is above the axis outside them.`]],
        a: R`2(x - 2)^2 - 5; \quad (2, -5); \quad x < 0 \text{ or } x > 4` }
    },

    'am-disc': {
      tw: { q: R`Does the line $y = 2x - 1$ meet the curve $y = x^2$? How many times?`,
        h: R`Where they meet, $x^2 = 2x - 1$.`,
        a: R`\text{once: it touches at } (1, 1)`,
        y: R`$x^2 - 2x + 1 = 0$ is $(x - 1)^2 = 0$, a repeated root. One meeting point counted twice means the line is a tangent to the curve.` },
      tl: { q: R`Without solving it: how many real roots does $x^2 + 4x + 7 = 0$ have?`,
        h: R`Complete the square, or work out $b^2 - 4ac$.`,
        a: R`\text{none}`,
        y: R`$b^2 - 4ac = 16 - 28 = -12 < 0$. In completed-square form, $(x + 2)^2 + 3$ is always at least 3, so it is never zero.` },
      f: [
        { n: 'The discriminant', f: R`\pa{\Delta} = \pb{b}^2 - 4\pc{a}\pd{c}`,
          p: [[R`\Delta`, R`the discriminant: $> 0$ two real roots, $= 0$ one repeated root, $< 0$ no real roots`], [R`b`, R`the number in front of $x$`], [R`a`, R`the number in front of $x^2$`], [R`c`, R`the constant term`]],
          d: R`It is the part under the square root in $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. Positive gives two different values for the $\pm$, zero gives one, and a negative number has no real square root.`,
          u: R`Counting roots without solving, and finding unknown constants: "real roots" means $\Delta \ge 0$; "equal roots" or "the line is a tangent" means $\Delta = 0$; "does not meet" means $\Delta < 0$.` }
      ],
      s: { q: R`Find the values of $k$ for which the line $y = kx - 3$ is a tangent to the curve $y = x^2 + x + 1$.`,
        st: [[R`x^2 + x + 1 = kx - 3`, R`Where the line meets the curve, their $y$-values are equal.`],
          [R`x^2 + (1 - k)x + 4 = 0`, R`Collect everything on one side as a quadratic in $x$.`],
          [R`(1 - k)^2 - 4 \times 1 \times 4 = 0`, R`A tangent touches once, so this quadratic has a repeated root: $b^2 - 4ac = 0$.`],
          [R`(1 - k)^2 = 16 \;\Rightarrow\; 1 - k = \pm 4`, R`Take the square root, keeping both signs.`],
          [R`k = -3 \text{ or } k = 5`, R`Check $k = 5$: $x^2 - 4x + 4 = (x - 2)^2$, a repeated root.`]],
        a: R`k = -3 \text{ or } k = 5` }
    }
  });
})();
