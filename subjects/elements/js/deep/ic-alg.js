/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 Core · Algebra and graphs. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ic-manip': {
      tw: { q: R`Is $3x^2$ the same as $(3x)^2$? Test it with $x = 2$.`,
        h: R`In $3x^2$ only the $x$ is squared. In $(3x)^2$ the whole bracket is squared.`,
        a: R`\text{No: } 12 \text{ and } 36`,
        y: R`With $x = 2$: $3x^2 = 3 \times 4 = 12$, but $(3x)^2 = 6^2 = 36$. Powers come before multiplying, so in $3x^2$ you square $x$ first and then multiply by 3.` },
      tl: { q: R`Is $(x + 4)(x + 2)$ the same as $x^2 + 8$? Test it with $x = 1$.`,
        h: R`Work out $(1 + 4)(1 + 2)$ and $1 + 8$.`,
        a: R`\text{No: } (x + 4)(x + 2) = x^2 + 6x + 8`,
        y: R`With $x = 1$: $5 \times 3 = 15$, but $1 + 8 = 9$. Each term in the first bracket multiplies each term in the second, which gives two middle terms, $2x$ and $4x$, as well as $x^2$ and $8$.` },
      f: [
        { n: 'Expanding two brackets', f: R`(\pa{a} + \pb{b})(\pc{c} + \pd{d}) = \pa{a}\pc{c} + \pa{a}\pd{d} + \pb{b}\pc{c} + \pb{b}\pd{d}`,
          p: [[R`a`, R`the first term of the first bracket`], [R`b`, R`the second term of the first bracket, with its sign`], [R`c`, R`the first term of the second bracket`], [R`d`, R`the second term of the second bracket, with its sign`]],
          d: R`Think of a rectangle $(a + b)$ by $(c + d)$, split into four smaller rectangles. Its area is the sum of the four pieces: $ac$, $ad$, $bc$ and $bd$.`,
          u: R`Any time two brackets are multiplied. Keep each sign with its term: in $(2x + 1)(x - 4)$, $d = -4$, so the terms are $2x^2 - 8x + x - 4 = 2x^2 - 7x - 4$.` },
        { n: 'Factorising with a common factor', f: R`\pa{k}\pb{a} + \pa{k}\pc{b} = \pa{k}(\pb{a} + \pc{b})`,
          p: [[R`k`, R`the highest common factor of every term: the number and the letters`], [R`a`, R`what is left of the first term after dividing by $k$`], [R`b`, R`what is left of the second term after dividing by $k$`]],
          d: R`It is expanding a single bracket, done backwards: $k(a + b) = ka + kb$.`,
          u: R`To factorise completely, take out the highest common factor. For $12x^2 - 18xy$ it is $6x$, giving $6x(2x - 3y)$. Expand your answer to check it.` }
      ],
      s: { q: R`(a) Expand and simplify $(2x + 3)(x - 5)$. (b) Factorise completely $8x^2y - 12xy^2$.`,
        st: [[R`2x \times x = 2x^2, \quad 2x \times (-5) = -10x`, R`Multiply the first term, $2x$, by each term in the second bracket.`],
          [R`3 \times x = 3x, \quad 3 \times (-5) = -15`, R`Then the second term, $+3$, by each term in the second bracket.`],
          [R`2x^2 - 10x + 3x - 15 = 2x^2 - 7x - 15`, R`Collect the like terms in the middle: $-10x + 3x = -7x$.`],
          [R`\text{HCF of } 8x^2y \text{ and } 12xy^2 = 4xy`, R`The highest common factor of 8 and 12 is 4. Both terms contain at least one $x$ and one $y$.`],
          [R`8x^2y - 12xy^2 = 4xy(2x - 3y)`, R`Divide each term by $4xy$: $8x^2y \div 4xy = 2x$ and $12xy^2 \div 4xy = 3y$.`]],
        a: R`\text{(a) } 2x^2 - 7x - 15 \qquad \text{(b) } 4xy(2x - 3y)` }
    },

    'ic-indices': {
      tw: { q: R`Is $2^3 \times 2^4$ equal to $2^{12}$ or $2^7$? Count how many 2s are multiplied together.`,
        h: R`Write $2^3$ as $2 \times 2 \times 2$ and $2^4$ as $2 \times 2 \times 2 \times 2$.`,
        a: R`2^7`,
        y: R`There are $3 + 4 = 7$ twos multiplied together, so the answer is $2^7 = 128$. When you multiply powers of the same number, add the indices; do not multiply them.` },
      tl: { q: R`$2^3 = 8$, $2^2 = 4$, $2^1 = 2$. Keep halving. What are $2^0$ and $2^{-1}$?`,
        h: R`Each time the index goes down by 1, the value is divided by 2.`,
        a: R`2^0 = 1, \quad 2^{-1} = \tfrac12`,
        y: R`$2 \div 2 = 1$, so $2^0 = 1$, and $1 \div 2 = \frac12$, so $2^{-1} = \frac12$. Any number (except 0) to the power 0 is 1, and a negative index means one over the positive power.` },
      f: [
        { n: 'The three index laws', f: R`x^{\pa{m}} \times x^{\pb{n}} = x^{\pa{m} + \pb{n}}, \quad x^{\pa{m}} \div x^{\pb{n}} = x^{\pa{m} - \pb{n}}, \quad (x^{\pa{m}})^{\pc{k}} = x^{\pa{m}\pc{k}}`,
          p: [[R`m`, R`the first index`], [R`n`, R`the second index, for the same letter or number`], [R`k`, R`the power that the whole bracket is raised to`]],
          d: R`$x^m$ is $m$ copies of $x$ multiplied together. Multiplying adds more copies, dividing cancels copies, and raising to the power $k$ repeats all $m$ copies $k$ times.`,
          u: R`Only for powers of the same base. Deal with the numbers in front separately: $12a^5 \div 3a^{-2} = 4a^{5 - (-2)} = 4a^7$, and in $(5x^3)^2$ the 5 is squared too, giving $25x^6$.` },
        { n: 'Zero and negative indices', f: R`x^0 = 1, \qquad x^{-\pa{n}} = \dfrac{1}{x^{\pa{n}}}`,
          p: [[R`n`, R`a positive whole number`]],
          d: R`$x^n \div x^n = 1$, and by the division law it is also $x^{n - n} = x^0$. In the same way $x^0 \div x^n = x^{-n}$, which is $1 \div x^n$.`,
          u: R`To work out values such as $5^{-2} = \frac{1}{25}$, and to solve equations such as $3^x = \frac19$: since $\frac19 = 3^{-2}$, $x = -2$.` }
      ],
      s: { q: R`(a) Simplify $(3x^4)^2 \times 2x^{-3}$. (b) Find $x$ when $2^x = 32$. (c) Find $x$ when $5^x = \dfrac{1}{125}$.`,
        st: [[R`(3x^4)^2 = 3^2 \times x^{4 \times 2} = 9x^8`, R`Both the 3 and $x^4$ are squared. A power of a power multiplies the indices.`],
          [R`9x^8 \times 2x^{-3} = 18x^{8 + (-3)} = 18x^5`, R`Multiply the numbers, $9 \times 2 = 18$, and add the indices of $x$.`],
          [R`32 = 2 \times 2 \times 2 \times 2 \times 2 = 2^5`, R`Write 32 as a power of 2.`],
          [R`2^x = 2^5 \Rightarrow x = 5`, R`The bases are the same, so the indices must be equal.`],
          [R`125 = 5^3, \text{ so } \tfrac{1}{125} = 5^{-3} \Rightarrow x = -3`, R`One over a power gives a negative index.`]],
        a: R`\text{(a) } 18x^5 \qquad \text{(b) } x = 5 \qquad \text{(c) } x = -3` }
    },

    'ic-linear': {
      tw: { q: R`Solve $2(x + 3) = 14$ in two different ways: expand first, and divide first. Do you get the same answer?`,
        h: R`Expanding gives $2x + 6 = 14$. Dividing both sides by 2 gives $x + 3 = 7$.`,
        a: R`x = 4 \text{ both ways}`,
        y: R`$2x + 6 = 14$ gives $2x = 8$, so $x = 4$. $x + 3 = 7$ also gives $x = 4$. Any step is allowed as long as you do the same to both sides; some routes are just shorter.` },
      tl: { q: R`Two numbers add to 10. Their difference is 4. What are they?`,
        h: R`Call them $x$ and $y$: $x + y = 10$ and $x - y = 4$. What happens if you add the two equations?`,
        a: R`7 \text{ and } 3`,
        y: R`Adding gives $2x = 14$, so $x = 7$, and then $y = 10 - 7 = 3$. Adding the equations made $y$ disappear. That is the idea behind solving simultaneous equations by elimination.` },
      f: [
        { n: 'Elimination', f: R`\pa{a}x + \pb{b}y = c \;\text{ and }\; \pa{a}x + \pc{d}y = f \;\Rightarrow\; (\pb{b} - \pc{d})y = c - f`,
          p: [[R`a`, R`the same number of $x$ in both equations`], [R`b`, R`the number of $y$ in the first equation`], [R`d`, R`the number of $y$ in the second equation`]],
          d: R`If two equations are both true, subtracting one from the other gives another true equation. When the $x$ terms match, they cancel, leaving an equation in $y$ only.`,
          u: R`Multiply one or both equations first so that one letter has the same number in front. Same signs: subtract. Different signs: add. Then substitute back to find the other letter, and check in both equations.` },
        { n: 'Changing the subject', f: R`\pa{y} = \pb{m}x + \pc{c} \;\Rightarrow\; x = \dfrac{\pa{y} - \pc{c}}{\pb{m}}`,
          p: [[R`y`, R`the old subject`], [R`m`, R`what $x$ is multiplied by`], [R`c`, R`what is added on`]],
          d: R`Undo the operations on $x$ in reverse order. $x$ was multiplied by $m$ and then $c$ was added, so subtract $c$ first, then divide by $m$.`,
          u: R`For any formula where the new subject appears once, with no power or root: $v = u + at$ gives $t = \dfrac{v - u}{a}$, and $C = 2\pi r$ gives $r = \dfrac{C}{2\pi}$.` }
      ],
      s: { q: R`Solve the simultaneous equations $3x + 2y = 19$ and $x - 4y = -3$.`,
        st: [[R`6x + 4y = 38`, R`Multiply the first equation by 2, so both equations have $4y$.`],
          [R`6x + 4y + x - 4y = 38 + (-3)`, R`The signs of $4y$ are different, so add the equations.`],
          [R`7x = 35 \Rightarrow x = 5`, R`The $y$ terms cancel.`],
          [R`5 - 4y = -3 \Rightarrow -4y = -8 \Rightarrow y = 2`, R`Substitute $x = 5$ into the second equation.`],
          [R`3(5) + 2(2) = 19 \;\checkmark`, R`Check in the first equation.`]],
        a: R`x = 5, \ y = 2` }
    },

    'ic-ineq': {
      tw: { q: R`Is $3$ a solution of $x > 3$? Is $3.5$? Is $3$ a solution of $x \ge 3$?`,
        h: R`$>$ means strictly greater than. $\ge$ allows equal to as well.`,
        a: R`\text{No; yes; yes}`,
        y: R`$3$ is not greater than $3$, so it does not satisfy $x > 3$. $3.5$ does: an inequality includes every number in the range, not only whole numbers. $x \ge 3$ includes $3$ itself.` },
      tl: { q: R`How many integers satisfy $-2 < n \le 3$?`,
        h: R`Is $-2$ included? Is $3$ included? List them.`,
        a: R`5`,
        y: R`$-2$ is not included, because the sign is $<$, but $3$ is, because the sign is $\le$. So $n = -1, 0, 1, 2, 3$: five integers. Always check each end separately.` },
      f: [
        { n: 'Inequalities on a number line', f: R`\pa{a} < x \le \pb{b}`,
          p: [[R`a`, R`the lower end: an open circle, because $<$ does not include it`], [R`b`, R`the upper end: a filled circle, because $\le$ includes it`]],
          d: R`An open circle shows that the end value is not part of the answer. A filled circle shows that it is. The line between them covers every number in between.`,
          u: R`For a single inequality, such as $x \ge -1$, draw a filled circle at $-1$ and an arrow going right. To list the integers, start just inside each end.` }
      ],
      s: { q: R`$x$ is an integer with $x \ge -3$ and $x < 2$. (a) Write this as a single inequality. (b) Describe how to show it on a number line. (c) List the possible values of $x$.`,
        st: [[R`-3 \le x < 2`, R`$x \ge -3$ is the same as $-3 \le x$. Put the smaller number on the left.`],
          [R`\text{filled circle at } -3`, R`$-3$ is included, because of $\le$.`],
          [R`\text{open circle at } 2 \text{, joined by a line}`, R`$2$ is not included, because of $<$.`],
          [R`x = -3, -2, -1, 0, 1`, R`Start at $-3$ and stop before $2$.`]],
        a: R`-3 \le x < 2; \quad -3, -2, -1, 0, 1` }
    },

    'ic-seq': {
      tw: { q: R`The sequence $3, 7, 11, 15, \dots$ goes up by 4 each time. Is its $n$th term $n + 4$ or $4n - 1$? Test both with $n = 1$ and $n = 2$.`,
        h: R`The first term is when $n = 1$, the second when $n = 2$.`,
        a: R`4n - 1`,
        y: R`$n + 4$ gives $5, 6, \dots$: wrong. $4n - 1$ gives $3, 7, \dots$: right. Going up by 4 means $4n$, the four times table, and then you adjust it to fit the first term.` },
      tl: { q: R`Compare $2, 5, 10, 17, 26$ with the square numbers $1, 4, 9, 16, 25$. What do you notice?`,
        h: R`Subtract each square number from the term in the same position.`,
        a: R`n^2 + 1`,
        y: R`Every term is one more than a square number, so the $n$th term is $n^2 + 1$. Comparing with the square numbers or the cube numbers is the way to find the $n$th term of a simple quadratic or cubic sequence.` },
      f: [
        { n: 'The nth term of a linear sequence', f: R`\pa{d}n + (\pb{a} - \pa{d})`,
          p: [[R`d`, R`the common difference: the amount added each time`], [R`a`, R`the first term`]],
          d: R`$dn$ is a sequence with the right difference, $d, 2d, 3d, \dots$. Its first term is $d$, so add $a - d$ to make the first term $a$.`,
          u: R`For $20, 17, 14, \dots$: $d = -3$ and $a = 20$, so the $n$th term is $-3n + 23$, or $23 - 3n$. Use it to find any term, or set it equal to a number to find which term that is.` },
        { n: 'Simple quadratic and cubic sequences', f: R`\pa{k}n^2 + \pb{c} \quad \text{or} \quad \pa{k}n^3 + \pb{c}`,
          p: [[R`k`, R`how many times the square or cube numbers`], [R`c`, R`the amount added on`]],
          d: R`Line the sequence up with $1, 4, 9, 16, \dots$ or $1, 8, 27, 64, \dots$. If each term is $k$ times these, plus the same number $c$, then that is the $n$th term.`,
          u: R`$3, 12, 27, 48$ is $3n^2$. $0, 7, 26, 63$ is $n^3 - 1$. If the differences between terms are not all the same, try squares first, then cubes.` }
      ],
      s: { q: R`(a) Find the $n$th term of $5, 9, 13, 17, \dots$ (b) Which term is $81$? (c) Find the $n$th term of $4, 7, 12, 19, \dots$`,
        st: [[R`d = 4 \Rightarrow 4n`, R`The terms go up by 4.`],
          [R`5 - 4 = 1 \Rightarrow 4n + 1`, R`$4n$ gives $4$ for the first term, but it should be $5$, so add 1.`],
          [R`4n + 1 = 81 \Rightarrow 4n = 80 \Rightarrow n = 20`, R`Set the $n$th term equal to $81$ and solve.`],
          [R`4 - 1,\ 7 - 4,\ 12 - 9,\ 19 - 16 = 3, 3, 3, 3`, R`The differences $3, 5, 7$ are not equal, so subtract the square numbers $1, 4, 9, 16$: every result is 3.`],
          [R`n^2 + 3`, R`Every term is 3 more than a square number.`]],
        a: R`\text{(a) } 4n + 1 \qquad \text{(b) the } 20\text{th term} \qquad \text{(c) } n^2 + 3` }
    },

    'ic-practical': {
      tw: { q: R`A car travels $30$ km in $20$ minutes. Is its speed $1.5$ km/h or $90$ km/h?`,
        h: R`How far would it go in a whole hour, which is three lots of 20 minutes?`,
        a: R`90 \text{ km/h}`,
        y: R`In 60 minutes it would go $3 \times 30 = 90$ km. $30 \div 20 = 1.5$ is the speed in km per minute. For km/h, change the time to hours first: $20$ minutes $= \frac13$ hour, and $30 \div \frac13 = 90$.` },
      tl: { q: R`On a distance–time graph, what does a horizontal line mean?`,
        h: R`Time is moving on. Is the distance changing?`,
        a: R`\text{stopped}`,
        y: R`The distance stays the same while time passes, so the object is not moving. A steeper line means a faster speed, and a line sloping down means it is coming back.` },
      f: [
        { n: 'Speed, distance and time', f: R`\pa{\text{speed}} = \dfrac{\pb{\text{distance}}}{\pc{\text{time}}}`,
          p: [[R`\text{speed}`, R`for example in km/h or m/s`], [R`\text{distance}`, R`in km or m`], [R`\text{time}`, R`in hours or seconds, to match the speed`]],
          d: R`Speed is how far you go in one unit of time, so divide the distance by the number of units of time.`,
          u: R`Average speed is total distance divided by total time, including any stops. Change minutes to hours by dividing by 60: $45$ minutes $= 0.75$ hours.` },
        { n: 'Gradient as a rate', f: R`\text{gradient} = \dfrac{\pa{\text{change in } y}}{\pb{\text{change in } x}}`,
          p: [[R`\text{change in } y`, R`how much the quantity on the vertical axis goes up`], [R`\text{change in } x`, R`how much the quantity on the horizontal axis goes up`]],
          d: R`For a straight line, the gradient is the same everywhere. It tells you how much $y$ changes for each 1 unit of $x$.`,
          u: R`On a distance–time graph the gradient is the speed. On a volume–time graph it is the rate of flow. On a cost graph it is the cost of each unit, and the $y$-intercept is the fixed charge.` }
      ],
      s: { q: R`A cyclist rides $15$ km in $45$ minutes, stops for $15$ minutes, then rides $9$ km more in $30$ minutes. (a) Find the speed for the first part, in km/h. (b) Find the average speed for the whole journey.`,
        st: [[R`45 \text{ min} = \tfrac{45}{60} = 0.75 \text{ h}`, R`For km/h, the time must be in hours.`],
          [R`15 \div 0.75 = 20 \text{ km/h}`, R`Speed = distance ÷ time.`],
          [R`15 + 9 = 24 \text{ km}`, R`Total distance.`],
          [R`45 + 15 + 30 = 90 \text{ min} = 1.5 \text{ h}`, R`Total time, including the stop.`],
          [R`24 \div 1.5 = 16 \text{ km/h}`, R`Average speed = total distance ÷ total time.`]],
        a: R`\text{(a) } 20 \text{ km/h} \qquad \text{(b) } 16 \text{ km/h}` }
    },

    'ic-graphs': {
      tw: { q: R`For $y = x^2 - 4$, find $y$ when $x = 2$ and when $x = -2$. What do you notice?`,
        h: R`Squaring a negative number gives a positive answer.`,
        a: R`y = 0 \text{ both times}`,
        y: R`$2^2 - 4 = 0$ and $(-2)^2 - 4 = 0$. The values of $y$ for $x$ and $-x$ are always equal here, so the graph is symmetrical about the $y$-axis and crosses the $x$-axis at $-2$ and $2$.` },
      tl: { q: R`The graph of a quadratic crosses the $x$-axis at $x = 1$ and $x = 5$. Where is its line of symmetry?`,
        h: R`The line of symmetry is the same distance from both crossing points.`,
        a: R`x = 3`,
        y: R`Halfway between 1 and 5 is $\frac{1 + 5}{2} = 3$, so the line of symmetry is $x = 3$. The points where a quadratic crosses the $x$-axis are its roots, and they sit symmetrically.` },
      f: [
        { n: 'Line of symmetry from the roots', f: R`x = \dfrac{\pa{x_1} + \pb{x_2}}{2}`,
          p: [[R`x_1`, R`one root: where the graph crosses the $x$-axis`], [R`x_2`, R`the other root`]],
          d: R`A quadratic graph is symmetrical, so its two roots are the same distance either side of the line of symmetry. The line is at their mean.`,
          u: R`For $y = (x + 2)(x - 6)$ the roots are $-2$ and $6$, so the line of symmetry is $x = 2$. You can also find it from a table, where the $y$ values repeat in pairs.` },
        { n: 'Solving equations with graphs', f: R`\pa{f(x)} = \pb{g(x)} \;\Leftrightarrow\; \text{the } x\text{-coordinates where } y = \pa{f(x)} \text{ meets } y = \pb{g(x)}`,
          p: [[R`f(x)`, R`the graph that is drawn, for example $x^2 - 2x - 3$`], [R`g(x)`, R`the other side: a number gives a horizontal line, an expression in $x$ gives a line or curve`]],
          d: R`Where two graphs cross, they have the same $y$ value for the same $x$, so that $x$ makes the two expressions equal.`,
          u: R`$x^2 - 2x - 3 = 0$: read where the curve crosses the $x$-axis. $x^2 - 2x - 3 = 5$: draw $y = 5$. $\dfrac{6}{x} = 2.5$: draw $y = 2.5$ on the graph of $y = \dfrac{6}{x}$.` }
      ],
      s: { q: R`(a) Complete a table of values for $y = x^2 - 2x - 3$ for $x = -2, -1, 0, 1, 2, 3, 4$. (b) Use it to solve $x^2 - 2x - 3 = 0$. (c) Write down the line of symmetry. (d) Solve $x^2 - 2x - 3 = 5$.`,
        st: [[R`x = -2: \ 4 + 4 - 3 = 5`, R`Square the negative number carefully: $(-2)^2 = 4$, and $-2 \times (-2) = +4$.`],
          [R`y = 5, 0, -3, -4, -3, 0, 5`, R`The values for $x = -2$ to $4$. They repeat in pairs around $x = 1$.`],
          [R`y = 0 \text{ at } x = -1 \text{ and } x = 3`, R`The roots are where the graph crosses the $x$-axis.`],
          [R`x = \dfrac{-1 + 3}{2} = 1`, R`The line of symmetry is halfway between the roots.`],
          [R`y = 5 \text{ at } x = -2 \text{ and } x = 4`, R`Draw the line $y = 5$ and read the $x$-coordinates where it meets the curve.`]],
        a: R`\text{(b) } x = -1, 3 \qquad \text{(c) } x = 1 \qquad \text{(d) } x = -2, 4` }
    }
  });
})();
