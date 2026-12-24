/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Trigonometry. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-trigfn': {
      tw: { q: R`The graph of $y = \sin x$ repeats every $360^\circ$. How often does $y = \sin 2x$ repeat?`,
        h: R`When $x$ goes from $0^\circ$ to $180^\circ$, how far does $2x$ go?`,
        a: R`\text{every } 180^\circ`,
        y: R`$2x$ runs through a full $360^\circ$ while $x$ runs through only $180^\circ$, so a whole wave fits into $180^\circ$: the graph is squashed sideways. The period of $\sin bx$ is $\frac{360^\circ}{b}$.` },
      tl: { q: R`$\sin x$ is positive between $0^\circ$ and $180^\circ$. In which quadrant are $\sin x$ and $\cos x$ both negative?`,
        h: R`Picture the point at angle $x$ on a circle of radius 1: $\cos x$ is its $x$-coordinate and $\sin x$ its $y$-coordinate.`,
        a: R`\text{the third: } 180^\circ < x < 270^\circ`,
        y: R`Both coordinates are negative in the third quadrant. There only $\tan x = \frac{\sin x}{\cos x}$ is positive.` },
      f: [
        { n: 'A sine wave', f: R`y = \pa{a}\sin(\pb{b}x) + \pc{c}`,
          p: [[R`a`, R`the amplitude $|a|$: how far the wave rises above its middle line`], [R`b`, R`the number of waves in $360^\circ$; the period is $\frac{360^\circ}{b}$`], [R`c`, R`the middle line $y = c$`]],
          d: R`$\sin$ swings between $-1$ and 1. Multiplying by $a$ stretches that to $\pm a$, adding $c$ lifts the middle to $c$, and $bx$ runs through a cycle $b$ times as fast.`,
          u: R`Sketching and reading graphs: the greatest value is $c + |a|$ and the least $c - |a|$. The same works for $\cos$; $\tan bx$ has period $\frac{180^\circ}{b}$.` },
        { n: 'The reciprocal functions', f: R`\sec x = \dfrac{1}{\pa{\cos x}}, \qquad \operatorname{cosec} x = \dfrac{1}{\pb{\sin x}}, \qquad \cot x = \dfrac{1}{\pc{\tan x}}`,
          p: [[R`\cos x`, R`under $\sec$`], [R`\sin x`, R`under $\operatorname{cosec}$`], [R`\tan x`, R`under $\cot$`]],
          d: R`They are defined as reciprocals, so each is undefined where the function underneath is zero; those places are the asymptotes of their graphs.`,
          u: R`Identities and equations with $\sec$, $\operatorname{cosec}$ and $\cot$: change them into $\cos$, $\sin$ and $\tan$.` }
      ],
      s: { q: R`$f(x) = 3\cos 2x - 1$ for $0^\circ \le x \le 360^\circ$. (a) State the amplitude and period of $f$. (b) Find the greatest and least values of $f(x)$, and the values of $x$ where the greatest value occurs. (c) How many times does the graph of $y = f(x)$ cross the $x$-axis?`,
        st: [[R`\text{amplitude} = 3, \qquad \text{period} = \dfrac{360^\circ}{2} = 180^\circ`, R`The number in front of $\cos$ is the amplitude; $b = 2$ halves the period.`],
          [R`\text{greatest} = -1 + 3 = 2, \qquad \text{least} = -1 - 3 = -4`, R`The wave swings 3 either side of its middle line $y = -1$.`],
          [R`\cos 2x = 1 \;\Rightarrow\; 2x = 0^\circ, 360^\circ, 720^\circ`, R`The greatest value is where $\cos 2x = 1$. For $0^\circ \le x \le 360^\circ$, $2x$ runs from $0^\circ$ to $720^\circ$.`],
          [R`x = 0^\circ, \ 180^\circ, \ 360^\circ`, R`Halve each angle.`],
          [R`f(x) = 0 \iff \cos 2x = \tfrac13: \ 4 \text{ solutions for } 0^\circ \le 2x \le 720^\circ`, R`(c) Two solutions in each of the two cycles.`]],
        a: R`3, \ 180^\circ; \ \text{greatest } 2 \text{ at } x = 0^\circ, 180^\circ, 360^\circ; \ \text{least } -4; \ 4 \text{ times}` }
    },

    'am-trigeq': {
      tw: { q: R`For any angle $x$, what is $\sin^2 x + \cos^2 x$? Try $x = 30^\circ$ and $x = 60^\circ$.`,
        h: R`$\sin 30^\circ = \frac12$ and $\cos 30^\circ = \frac{\sqrt3}{2}$.`,
        a: R`1`,
        y: R`$\frac14 + \frac34 = 1$, and the same at $60^\circ$. In a right-angled triangle with hypotenuse 1, the other sides are $\sin x$ and $\cos x$, so Pythagoras gives $\sin^2 x + \cos^2 x = 1$ for every angle.` },
      tl: { q: R`Why is it wrong to divide both sides of $\sin x\cos x = \sin x$ by $\sin x$?`,
        h: R`What if $\sin x = 0$?`,
        a: R`\text{It loses the solutions where } \sin x = 0`,
        y: R`Dividing assumes $\sin x \ne 0$, which throws away $x = 0^\circ, 180^\circ, 360^\circ$. Factorise instead: $\sin x(\cos x - 1) = 0$, so $\sin x = 0$ or $\cos x = 1$.` },
      f: [
        { n: 'The Pythagorean identity', f: R`\pa{\sin^2 x} + \pb{\cos^2 x} = 1`,
          p: [[R`\sin^2 x`, R`$(\sin x)^2$: the opposite side over the hypotenuse, squared`], [R`\cos^2 x`, R`$(\cos x)^2$: the adjacent side over the hypotenuse, squared`]],
          d: R`In a right-angled triangle with hypotenuse 1, the other sides are $\sin x$ and $\cos x$, and Pythagoras gives the identity. Dividing it by $\cos^2 x$ gives $\tan^2 x + 1 = \sec^2 x$; dividing by $\sin^2 x$ gives $1 + \cot^2 x = \operatorname{cosec}^2 x$.`,
          u: R`Turning an equation into one function, such as $\sin^2 x = 1 - \cos^2 x$, and proving identities.` },
        { n: 'Tangent from sine and cosine', f: R`\tan x = \dfrac{\pa{\sin x}}{\pb{\cos x}}`,
          p: [[R`\sin x`, R`opposite over hypotenuse`], [R`\cos x`, R`adjacent over hypotenuse`]],
          d: R`$\frac{\text{opp}/\text{hyp}}{\text{adj}/\text{hyp}} = \frac{\text{opp}}{\text{adj}}$, which is $\tan x$.`,
          u: R`Equations such as $\sin x = 2\cos x$: divide by $\cos x$, which cannot be zero there, to get $\tan x = 2$.` }
      ],
      s: { q: R`Solve $2\sin^2 x + 3\cos x = 3$ for $0^\circ \le x \le 360^\circ$.`,
        st: [[R`2(1 - \cos^2 x) + 3\cos x = 3`, R`Replace $\sin^2 x$ by $1 - \cos^2 x$ so that only cosines are left.`],
          [R`2\cos^2 x - 3\cos x + 1 = 0`, R`Expand and rearrange: a quadratic in $\cos x$.`],
          [R`(2\cos x - 1)(\cos x - 1) = 0`, R`Factorise as if $\cos x$ were a single letter.`],
          [R`\cos x = \tfrac12 \;\Rightarrow\; x = 60^\circ, \ 300^\circ`, R`$\cos^{-1}\frac12 = 60^\circ$, and the second solution is $360^\circ - 60^\circ$.`],
          [R`\cos x = 1 \;\Rightarrow\; x = 0^\circ, \ 360^\circ`, R`Both ends of the range count.`]],
        a: R`x = 0^\circ, \ 60^\circ, \ 300^\circ, \ 360^\circ` }
    }
  });
})();
