/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Factors of polynomials. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-poly': {
      tw: { q: R`Divide $x^2 + 3x + 5$ by $x - 1$ and find the remainder. Then work out the value of $x^2 + 3x + 5$ when $x = 1$. What do you notice?`,
        h: R`Write $x^2 + 3x + 5 = (x - 1)(\ldots) + r$.`,
        a: R`9 \text{ both times}`,
        y: R`$x^2 + 3x + 5 = (x - 1)(x + 4) + 9$. Putting $x = 1$ makes the bracket zero and leaves only the remainder, 9. That is the remainder theorem.` },
      tl: { q: R`Is $x - 2$ a factor of $x^3 - 8$? How can you tell without dividing?`,
        h: R`Substitute $x = 2$.`,
        a: R`\text{Yes: } 2^3 - 8 = 0`,
        y: R`When $x = 2$ the polynomial is $8 - 8 = 0$, so dividing by $x - 2$ leaves no remainder: $x - 2$ is a factor. Indeed $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$.` },
      f: [
        { n: 'The remainder and factor theorems', f: R`\pa{p(x)} = (x - \pb{a})\,\pc{q(x)} + \pd{r} \;\Rightarrow\; p(\pb{a}) = \pd{r}`,
          p: [[R`p(x)`, R`the polynomial`], [R`a`, R`the number in the divisor $x - a$`], [R`q(x)`, R`the quotient`], [R`r`, R`the remainder`]],
          d: R`Substituting $x = a$ makes the bracket $(x - a)$ zero, which wipes out the quotient and leaves only $r$.`,
          u: R`A remainder without long division. Dividing by $ax - b$ leaves $p\left(\frac ba\right)$. If $p(a) = 0$, then $x - a$ is a factor: the factor theorem. Dividing by $x + 2$ means substituting $x = -2$.` }
      ],
      s: { q: R`$p(x) = 2x^3 + ax^2 + bx - 6$. $x - 2$ is a factor of $p(x)$, and when $p(x)$ is divided by $x + 1$ the remainder is 6. Find $a$ and $b$, and factorise $p(x)$ completely.`,
        st: [[R`p(2) = 16 + 4a + 2b - 6 = 0 \;\Rightarrow\; 2a + b = -5`, R`$x - 2$ is a factor, so $p(2) = 0$. Simplify and halve.`],
          [R`p(-1) = -2 + a - b - 6 = 6 \;\Rightarrow\; a - b = 14`, R`Dividing by $x + 1$ leaves $p(-1)$.`],
          [R`3a = 9 \;\Rightarrow\; a = 3, \quad b = -11`, R`Add the two equations to remove $b$, then substitute back.`],
          [R`p(x) = 2x^3 + 3x^2 - 11x - 6 = (x - 2)(2x^2 + 7x + 3)`, R`Divide by the known factor $x - 2$, or compare coefficients, to get the quadratic.`],
          [R`2x^2 + 7x + 3 = (2x + 1)(x + 3)`, R`Factorise the quadratic: $2 \times 3 = 6 = 6 \times 1$ and $6 + 1 = 7$.`]],
        a: R`a = 3,\ b = -11; \quad p(x) = (x - 2)(2x + 1)(x + 3)` }
    }
  });
})();
