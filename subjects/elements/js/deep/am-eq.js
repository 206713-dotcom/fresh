/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Equations, inequalities and graphs. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-modulus': {
      tw: { q: R`Which numbers are exactly 5 away from 1 on the number line? How would you write that with a modulus?`,
        h: R`Count 5 to the right of 1, and 5 to the left.`,
        a: R`6 \text{ and } -4: \ |x - 1| = 5`,
        y: R`$|x - 1|$ is the distance between $x$ and 1. Going 5 each way from 1 gives 6 and $-4$, so $|x - 1| = 5$ has two solutions.` },
      tl: { q: R`Sketch $y = x - 2$. Now flip every part below the $x$-axis up above it. What shape is $y = |x - 2|$?`,
        h: R`Where does $y = x - 2$ cross the $x$-axis?`,
        a: R`\text{a V shape with its point at } (2, 0)`,
        y: R`To the left of $x = 2$ the line is below the axis, so it is reflected upwards; to the right it stays. The result is a V with its vertex at $(2, 0)$.` },
      f: [
        { n: 'A modulus equation', f: R`|\pa{f(x)}| = \pb{k} \iff \pa{f(x)} = \pb{k} \text{ or } \pa{f(x)} = -\pb{k}`,
          p: [[R`f(x)`, R`what is inside the modulus`], [R`k`, R`a positive number`]],
          d: R`The modulus measures size without sign, so the inside can be $k$ or $-k$.`,
          u: R`$|f(x)| = k$ with $k > 0$. For $|f(x)| = |g(x)|$, square both sides, or solve $f = g$ and $f = -g$. Check each answer in the original equation.` },
        { n: 'A modulus inequality', f: R`|x - \pa{a}| < \pb{b} \iff \pa{a} - \pb{b} < x < \pa{a} + \pb{b}`,
          p: [[R`a`, R`the centre`], [R`b`, R`the greatest distance allowed from $a$`]],
          d: R`$|x - a|$ is the distance from $x$ to $a$. Being less than $b$ away means lying within $b$ on either side of $a$.`,
          u: R`$|x - a| < b$ is one interval. $|x - a| > b$ is the outside: $x < a - b$ or $x > a + b$.` }
      ],
      s: { q: R`Solve $|2x - 3| = |x + 3|$.`,
        st: [[R`(2x - 3)^2 = (x + 3)^2`, R`Both sides are never negative, so squaring keeps them equal and removes the modulus signs.`],
          [R`4x^2 - 12x + 9 = x^2 + 6x + 9`, R`Expand both sides.`],
          [R`3x^2 - 18x = 0 \;\Rightarrow\; 3x(x - 6) = 0`, R`Collect on one side and factorise; dividing by $x$ would lose a solution.`],
          [R`x = 0 \text{ or } x = 6`, R`Either factor can be zero.`],
          [R`x = 0: \ |-3| = |3|; \qquad x = 6: \ |9| = |9|`, R`Check both in the original equation: they work.`]],
        a: R`x = 0 \text{ or } x = 6` }
    }
  });
})();
