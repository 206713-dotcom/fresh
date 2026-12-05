/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Series. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-binom': {
      tw: { q: R`Expand $(a + b)^2$ and $(a + b)^3$. Look at the numbers in front of the terms. Where have you seen $1, 2, 1$ and $1, 3, 3, 1$ before?`,
        h: R`Write the rows one under the other.`,
        a: R`\text{Pascal's triangle}`,
        y: R`$(a + b)^2 = a^2 + 2ab + b^2$ and $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$. The coefficients are rows of Pascal's triangle, which are the numbers $^nC_r$.` },
      tl: { q: R`In $(1 + x)^5$, what is the coefficient of $x^2$? Count the ways of taking $x$ from 2 of the 5 brackets.`,
        h: R`Choose which 2 of the 5 brackets give an $x$.`,
        a: R`{}^5C_2 = 10`,
        y: R`Multiplying out $(1 + x)(1 + x)(1 + x)(1 + x)(1 + x)$, each $x^2$ comes from choosing $x$ in 2 brackets and 1 in the other 3. There are $^5C_2 = 10$ ways to choose.` },
      f: [
        { n: 'The general term', f: R`\text{term} = {}^{\pa{n}}C_{\pb{r}}\;\pc{a}^{\pa{n} - \pb{r}}\,\pd{b}^{\pb{r}}`,
          p: [[R`n`, R`the power of the bracket`], [R`r`, R`how many times $b$ is chosen`], [R`a`, R`the first term in the bracket`], [R`b`, R`the second term, with its sign and any $x$`]],
          d: R`Each term of $(a + b)^n$ comes from choosing $b$ in $r$ of the $n$ brackets and $a$ in the others. There are $^nC_r$ ways to choose which brackets.`,
          u: R`A particular term or coefficient without expanding everything. Raise the whole term to the power: $(-3x)^2 = 9x^2$.` }
      ],
      s: { q: R`(a) Find the first three terms in the expansion of $(2 - x)^6$, in ascending powers of $x$. (b) Hence find the coefficient of $x^2$ in the expansion of $(1 + 3x)(2 - x)^6$.`,
        st: [[R`2^6 = 64`, R`The first term is $a^n$ with $a = 2$.`],
          [R`{}^6C_1\,2^5(-x) = 6 \times 32 \times (-x) = -192x`, R`The term with $r = 1$; the minus sign stays with $x$.`],
          [R`{}^6C_2\,2^4(-x)^2 = 15 \times 16 \times x^2 = 240x^2`, R`The term with $r = 2$; $(-x)^2 = x^2$.`],
          [R`(1 + 3x)(64 - 192x + 240x^2 + \cdots)`, R`(b) Only the terms that can make $x^2$ matter.`],
          [R`1 \times 240x^2 + 3x \times (-192x) = (240 - 576)x^2`, R`$x^2$ comes from $1 \times 240x^2$ and from $3x \times (-192x)$.`]],
        a: R`64 - 192x + 240x^2; \quad -336` }
    },

    'am-apgp': {
      tw: { q: R`Add $1 + 2 + 3 + \cdots + 100$ quickly. Try pairing the first number with the last.`,
        h: R`$1 + 100$, $2 + 99$, …: how many pairs, and what does each add to?`,
        a: R`5050`,
        y: R`There are 50 pairs, each adding to 101: $50 \times 101 = 5050$. That pairing is the formula $S_n = \frac n2(a + l)$.` },
      tl: { q: R`$1 + \frac12 + \frac14 + \frac18 + \cdots$ goes on for ever. Does the total grow without limit?`,
        h: R`Each new term fills half of the gap that is left up to 2.`,
        a: R`\text{No: it gets closer and closer to } 2`,
        y: R`After each term the gap to 2 halves: 1, then $\frac12$, then $\frac14$, and so on. The sum to infinity is $\frac{a}{1 - r} = \frac{1}{1 - \frac12} = 2$.` },
      f: [
        { n: 'The sum of an arithmetic progression', f: R`S_n = \dfrac{\pa{n}}{2}\left[2\pb{a} + (\pa{n} - 1)\pc{d}\right]`,
          p: [[R`n`, R`the number of terms`], [R`a`, R`the first term`], [R`d`, R`the common difference`]],
          d: R`Write the sum forwards and backwards and add them: each of the $n$ pairs adds to $a + l$, the first plus the last term, so $2S_n = n(a + l)$. With $l = a + (n - 1)d$ this is the formula.`,
          u: R`Sums of arithmetic progressions. $S_n = \frac n2(a + l)$ when you know the last term.` },
        { n: 'The sum of a geometric progression', f: R`S_n = \dfrac{\pa{a}(1 - \pb{r}^{\pc{n}})}{1 - \pb{r}}, \qquad S_\infty = \dfrac{\pa{a}}{1 - \pb{r}}`,
          p: [[R`a`, R`the first term`], [R`r`, R`the common ratio`], [R`n`, R`the number of terms`]],
          d: R`Multiply $S_n = a + ar + \cdots + ar^{n - 1}$ by $r$ and subtract: everything cancels except $S_n - rS_n = a - ar^n$. When $|r| < 1$, $r^n$ shrinks to 0, leaving $\frac{a}{1 - r}$.`,
          u: R`Geometric progressions. The sum to infinity exists only when $-1 < r < 1$.` }
      ],
      s: { q: R`The 3rd term of a geometric progression is 18 and the 6th term is $\frac{16}{3}$. Find (a) the common ratio, (b) the first term, (c) the sum to infinity.`,
        st: [[R`ar^2 = 18, \qquad ar^5 = \tfrac{16}{3}`, R`Write each term as $ar^{n - 1}$.`],
          [R`r^3 = \dfrac{16/3}{18} = \dfrac{16}{54} = \dfrac{8}{27}`, R`Divide the second equation by the first: $a$ cancels.`],
          [R`r = \tfrac23`, R`Take the cube root.`],
          [R`a = \dfrac{18}{(2/3)^2} = \dfrac{18}{4/9} = 40.5`, R`Substitute back into $ar^2 = 18$.`],
          [R`S_\infty = \dfrac{40.5}{1 - \frac23} = 121.5`, R`The sum to infinity exists because $|r| < 1$.`]],
        a: R`r = \tfrac23, \quad a = 40.5, \quad S_\infty = 121.5` }
    }
  });
})();
