/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 Core · Coordinate geometry. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ic-lines': {
      tw: { q: R`A line on a grid goes through the points $(0, 1)$ and $(1, 3)$. Where will it be when $x = 2$?`,
        h: R`Each step of 1 across, how far does the line go up?`,
        a: R`(2, 5)`,
        y: R`From $x = 0$ to $x = 1$ the line goes up 2. A straight line keeps the same steepness, so one more step across takes it up another 2, to $y = 5$.` },
      tl: { q: R`One line goes up 6 squares for every 3 squares across. Another goes up 4 squares for every 1 square across. Which is steeper?`,
        h: R`Work out how far each line goes up for 1 square across.`,
        a: R`\text{the second}`,
        y: R`The first goes up $6 \div 3 = 2$ for each square across; the second goes up 4. The gradient, rise $\div$ run, measures steepness: 4 is steeper than 2.` },
      f: [
        { n: 'Gradient from a grid', f: R`\pa{\text{gradient}} = \dfrac{\pb{\text{rise}}}{\pc{\text{run}}}`,
          p: [[R`\text{gradient}`, R`how far the line goes up for each 1 unit across`], [R`\text{rise}`, R`the units counted up between two points on the line; negative if the line goes down`], [R`\text{run}`, R`the units counted across, from left to right`]],
          d: R`A straight line rises by the same amount for every step across, so rise ÷ run gives the same number whichever two points you choose.`,
          u: R`Any straight line drawn on a grid. Choose two points where the line crosses grid corners, as far apart as you can, and count units on each axis's scale, not squares.` },
        { n: 'A point on a line', f: R`\pa{y} = \pb{m}\pc{x} + \pd{c}`,
          p: [[R`y`, R`the height of the point on the line`], [R`m`, R`the number in front of $x$`], [R`x`, R`the value you choose or are given`], [R`c`, R`the number on its own`]],
          d: R`An equation of a line is a rule that turns each $x$ into its $y$. Every point that fits the rule lies on the line.`,
          u: R`Tables of values: put each $x$ into the rule to get its $y$, then plot the points and join them with a ruler.` }
      ],
      s: [
        { q: R`Complete the table of values for $y = 2x - 3$ for $x = -1, 0, 1, 2, 3$, and say where the line crosses the $y$-axis.`,
          st: [[R`x = -1: \ y = 2 \times (-1) - 3 = -5`, R`Multiply first, then subtract.`],
            [R`x = 0: \ y = -3, \quad x = 1: \ y = -1`, R`At $x = 0$ the $2x$ part is nothing, so $y$ is just $-3$.`],
            [R`x = 2: \ y = 1, \quad x = 3: \ y = 3`, R`Each step of 1 in $x$ adds 2 to $y$: a quick check that the table is right.`],
            [R`(0, -3)`, R`The line crosses the $y$-axis where $x = 0$.`]],
          a: R`-5,\ -3,\ -1,\ 1,\ 3; \quad (0, -3)` },
        { q: R`A straight line on a grid passes through the grid points $(-1, 4)$ and $(3, -2)$. Find its gradient.`,
          st: [[R`\text{run} = 3 - (-1) = 4`, R`Count the units across, from left to right.`],
            [R`\text{rise} = -6`, R`From $y = 4$ down to $y = -2$ is 6 units down, so the rise is negative.`],
            [R`\text{gradient} = \dfrac{-6}{4} = -\dfrac32`, R`Rise over run, simplified. The line goes down from left to right, so the gradient is negative.`]],
          a: R`-\tfrac32` }
      ]
    },

    'ic-lineq': {
      tw: { q: R`The line $y = 3x + 2$. What is $y$ when $x = 0$? How much does $y$ go up when $x$ goes up by 1?`,
        h: R`Try $x = 0$, $x = 1$ and $x = 2$.`,
        a: R`2; \ 3`,
        y: R`At $x = 0$, $y = 2$: the line crosses the $y$-axis at 2. Then $y$ goes $2, 5, 8$, up 3 each time. The two numbers in $y = 3x + 2$ are the intercept and the gradient.` },
      tl: { q: R`Two lines are parallel. One has gradient 4. What is the gradient of the other?`,
        h: R`Parallel lines never meet. What would happen if one were steeper?`,
        a: R`4`,
        y: R`If one line were steeper it would catch up with the other and cross it. Lines that never meet must be equally steep: parallel lines have equal gradients.` },
      f: [
        { n: 'The equation of a straight line', f: R`y = \pa{m}x + \pb{c}`,
          p: [[R`m`, R`the gradient: the number multiplying $x$, with its sign`], [R`c`, R`the $y$-intercept: where the line crosses the $y$-axis, at $(0, c)$`]],
          d: R`At $x = 0$ the equation gives $y = c$, and each step of 1 to the right adds $m$ to $y$.`,
          u: R`Reading the gradient and intercept from an equation, and writing the equation of a line from its graph. In $y = 5 - 2x$, $m = -2$ and $c = 5$.` },
        { n: 'Vertical and horizontal lines', f: R`x = \pa{a} \qquad y = \pb{b}`,
          p: [[R`a`, R`the $x$-coordinate shared by every point on a vertical line`], [R`b`, R`the $y$-coordinate shared by every point on a horizontal line`]],
          d: R`Every point on a vertical line is the same distance across, so only $x$ is fixed; on a horizontal line only $y$ is fixed.`,
          u: R`Lines parallel to the axes. $x = 3$ is parallel to the $y$-axis; $y = 3$ is parallel to the $x$-axis.` },
        { n: 'A parallel line through a point', f: R`\pb{y_1} = \pa{m}\pc{x_1} + c`,
          p: [[R`m`, R`the gradient of the given line, kept the same`], [R`y_1`, R`the $y$-coordinate of the point`], [R`x_1`, R`the $x$-coordinate of the point`]],
          d: R`A parallel line has the same gradient $m$, so its equation is $y = mx + c$. The point lies on it, so its coordinates fit the equation; solve for $c$.`,
          u: R`Finding the equation of the line parallel to a given line through a given point.` }
      ],
      s: { q: R`Find the equation of the line that is parallel to $y = 4x - 1$ and passes through the point $(1, -3)$.`,
        st: [[R`m = 4`, R`Parallel lines have the same gradient, so the new line is $y = 4x + c$.`],
          [R`-3 = 4 \times 1 + c`, R`The point $(1, -3)$ is on the line: put $x = 1$ and $y = -3$ into $y = 4x + c$.`],
          [R`c = -3 - 4 = -7`, R`Subtract 4 from both sides.`],
          [R`y = 4x - 7`, R`Check: at $x = 1$, $4 - 7 = -3$. Correct.`]],
        a: R`y = 4x - 7` }
    }
  });
})();
