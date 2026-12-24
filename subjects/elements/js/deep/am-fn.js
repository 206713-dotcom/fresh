/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Functions. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-func': {
      tw: { q: R`A function takes a number, squares it and adds 3. Can it ever give out 2? What is the smallest number it can give out?`,
        h: R`What is the smallest a square can be?`,
        a: R`\text{No; the smallest output is } 3`,
        y: R`$x^2 \ge 0$ for every real $x$, so $x^2 + 3 \ge 3$. The set of all possible outputs, $f(x) \ge 3$, is the range of the function.` },
      tl: { q: R`$f(x) = x^2$ for all real $x$. If $f(x) = 9$, what was $x$? Why does this mean $f$ has no inverse?`,
        h: R`How many inputs give the output 9?`,
        a: R`x = 3 \text{ or } x = -3`,
        y: R`Two inputs give 9, so from the output alone you cannot tell which input it came from. Only a one-one function has an inverse; restricting the domain to $x \ge 0$ would make this $f$ one-one.` },
      f: [
        { n: 'An inverse function', f: R`\pa{y} = f(\pb{x}) \iff \pb{x} = f^{-1}(\pa{y})`,
          p: [[R`y`, R`the output of $f$`], [R`x`, R`the input that produced it`]],
          d: R`The inverse takes each output back to the input it came from. So make $x$ the subject of $y = f(x)$, then rename the letters so that the inverse's input is called $x$ again.`,
          u: R`One-one functions only. The domain of $f^{-1}$ is the range of $f$, and the graph of $y = f^{-1}(x)$ is the reflection of $y = f(x)$ in the line $y = x$.` },
        { n: 'A composite function', f: R`\pa{f}\pb{g}(x) = \pa{f}\big(\pb{g(x)}\big)`,
          p: [[R`f`, R`acts second, on the outside`], [R`g(x)`, R`acts first, on the inside`]],
          d: R`Read from the inside out: $g$ acts on $x$, then $f$ acts on whatever $g$ gave. For this to work, the range of $g$ must lie inside the domain of $f$.`,
          u: R`Combining functions. $fg$ and $gf$ are usually different, and $f^2(x)$ means $ff(x)$.` }
      ],
      s: { q: R`$f(x) = \dfrac{3x - 1}{2}$ for $x \in \mathbb{R}$, and $g(x) = x^2 + 1$ for $x \ge 0$. (a) Find $f^{-1}(x)$. (b) State the range of $g$. (c) Solve $fg(x) = 7$.`,
        st: [[R`y = \dfrac{3x - 1}{2} \;\Rightarrow\; 2y = 3x - 1 \;\Rightarrow\; x = \dfrac{2y + 1}{3}`, R`Write $y = f(x)$ and make $x$ the subject.`],
          [R`f^{-1}(x) = \dfrac{2x + 1}{3}`, R`Rename: the inverse's input is called $x$.`],
          [R`x \ge 0 \;\Rightarrow\; x^2 \ge 0 \;\Rightarrow\; g(x) \ge 1`, R`(b) On this domain the smallest value of $x^2$ is 0, at $x = 0$.`],
          [R`fg(x) = \dfrac{3(x^2 + 1) - 1}{2} = \dfrac{3x^2 + 2}{2}`, R`(c) $g$ acts first, so put $x^2 + 1$ into $f$.`],
          [R`\dfrac{3x^2 + 2}{2} = 7 \;\Rightarrow\; 3x^2 = 12 \;\Rightarrow\; x^2 = 4`, R`Multiply by 2, subtract 2, divide by 3.`],
          [R`x = 2`, R`$x = -2$ is not in the domain of $g$, which is $x \ge 0$.`]],
        a: R`\text{(a) } f^{-1}(x) = \dfrac{2x + 1}{3} \quad \text{(b) } g(x) \ge 1 \quad \text{(c) } x = 2` }
    }
  });
})();
