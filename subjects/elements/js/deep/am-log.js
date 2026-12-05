/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Logarithmic and exponential functions. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-logs': {
      tw: { q: R`$2^{10} = 1024$. Without a calculator, roughly what power of 2 is 2000?`,
        h: R`2000 is about twice 1024.`,
        a: R`\text{about } 11`,
        y: R`$2^{11} = 2048$, so 2000 is just under $2^{11}$: $\log_2 2000 \approx 10.97$. A logarithm answers the question "what power?".` },
      tl: { q: R`Given $\lg 2 \approx 0.301$, find $\lg 8$ and $\lg 20$.`,
        h: R`$8 = 2^3$ and $20 = 2 \times 10$.`,
        a: R`\lg 8 \approx 0.903, \quad \lg 20 \approx 1.301`,
        y: R`$\lg 8 = \lg 2^3 = 3\lg 2 \approx 0.903$, and $\lg 20 = \lg 2 + \lg 10 \approx 0.301 + 1 = 1.301$. Logarithms turn powers into multiplying and multiplying into adding.` },
      f: [
        { n: 'What a logarithm is', f: R`\log_{\pa{a}} \pb{b} = \pc{c} \iff \pa{a}^{\pc{c}} = \pb{b}`,
          p: [[R`a`, R`the base`], [R`b`, R`the number`], [R`c`, R`the logarithm: the power of $a$ that gives $b$`]],
          d: R`This is the definition: $\log_a b$ is the power you raise $a$ to in order to get $b$.`,
          u: R`Switching between log form and power form. $\log_a 1 = 0$ and $\log_a a = 1$.` },
        { n: 'The laws of logarithms', f: R`\log_a(\pa{x}\pb{y}) = \log_a \pa{x} + \log_a \pb{y}, \qquad \log_a \pa{x}^{\pc{k}} = \pc{k}\log_a \pa{x}`,
          p: [[R`x`, R`a positive number`], [R`y`, R`another positive number`], [R`k`, R`a power`]],
          d: R`If $x = a^m$ and $y = a^n$, then $xy = a^{m + n}$: multiplying numbers adds their powers. In the same way $x^k = a^{mk}$.`,
          u: R`Combining or splitting logarithms. Dividing: $\log_a \frac xy = \log_a x - \log_a y$. There is no law for $\log(x + y)$.` },
        { n: 'Change of base', f: R`\log_{\pa{a}} \pb{b} = \dfrac{\log_{\pc{c}} \pb{b}}{\log_{\pc{c}} \pa{a}}`,
          p: [[R`a`, R`the base you have`], [R`b`, R`the number`], [R`c`, R`the base you would like, often 10 or $e$`]],
          d: R`Let $x = \log_a b$, so $a^x = b$. Taking $\log_c$ of both sides gives $x\log_c a = \log_c b$.`,
          u: R`Evaluating logs on a calculator, and equations with different bases: $\log_4 x = \frac{\log_2 x}{\log_2 4} = \frac{\log_2 x}{2}$.` }
      ],
      s: { q: R`Solve $\log_2 x + \log_2(x - 2) = 3$.`,
        st: [[R`\log_2[x(x - 2)] = 3`, R`Adding logarithms with the same base means multiplying inside.`],
          [R`x(x - 2) = 2^3 = 8`, R`Change to power form: $\log_2 N = 3$ means $N = 2^3$.`],
          [R`x^2 - 2x - 8 = 0 \;\Rightarrow\; (x - 4)(x + 2) = 0`, R`Expand, rearrange and factorise.`],
          [R`x = 4 \quad (x = -2 \text{ rejected})`, R`$\log_2 x$ needs $x > 0$ and $\log_2(x - 2)$ needs $x > 2$, so $-2$ is not allowed.`],
          [R`\log_2 4 + \log_2 2 = 2 + 1 = 3`, R`Check in the original equation.`]],
        a: R`x = 4` }
    },

    'am-expgraph': {
      tw: { q: R`The graph of $y = e^x$ passes through $(0, 1)$. Where does its reflection in the line $y = x$ cross the $x$-axis?`,
        h: R`Reflecting in $y = x$ swaps the coordinates.`,
        a: R`(1, 0)`,
        y: R`Swapping $(0, 1)$ gives $(1, 0)$. The reflection is $y = \ln x$, the inverse of $e^x$, so $\ln 1 = 0$.` },
      tl: { q: R`Solve $e^{2x} = 9$ without trial and error.`,
        h: R`Take the natural logarithm of both sides.`,
        a: R`x = \tfrac12\ln 9 = \ln 3`,
        y: R`$\ln e^{2x} = 2x$, so $2x = \ln 9$ and $x = \frac12\ln 9 = \ln 9^{\frac12} = \ln 3 \approx 1.10$.` },
      f: [
        { n: 'e and ln undo each other', f: R`\pa{e}^{\ln \pb{x}} = \pb{x}, \qquad \ln \pa{e}^{\pc{x}} = \pc{x}`,
          p: [[R`e`, R`the base of natural logarithms, $e \approx 2.718$`], [R`x`, R`a positive number: $\ln$ is only defined for $x > 0$`], [R`x`, R`any power`]],
          d: R`$\ln x$ means $\log_e x$: the power of $e$ that gives $x$. Raising $e$ to that power gives $x$ back, and the logarithm of $e^x$ is the power $x$.`,
          u: R`Solving equations: take $\ln$ to free a power, or raise $e$ to both sides to free a logarithm: $\ln(x + 1) = 3$ gives $x = e^3 - 1$.` },
        { n: 'A transformed exponential', f: R`y = \pa{A}e^{\pb{k}x} + \pc{c}`,
          p: [[R`A`, R`stretches the curve; the $y$-intercept is $A + c$`], [R`k`, R`positive for growth, negative for decay`], [R`c`, R`the horizontal asymptote $y = c$`]],
          d: R`$e^{kx}$ gets closer and closer to 0 in one direction, so $y$ approaches $c$. At $x = 0$, $e^0 = 1$, so $y = A + c$.`,
          u: R`Sketching exponential graphs, and growth and decay models.` }
      ],
      s: { q: R`Solve (a) $3e^{2x} - 5 = 7$, (b) $\ln(3x - 1) - \ln x = \ln 2$.`,
        st: [[R`3e^{2x} = 12 \;\Rightarrow\; e^{2x} = 4`, R`Get the exponential on its own first.`],
          [R`2x = \ln 4 \;\Rightarrow\; x = \tfrac12\ln 4 = \ln 2`, R`Take $\ln$ of both sides; $\frac12\ln 4 = \ln 4^{\frac12}$.`],
          [R`x = \ln 2 \approx 0.693`, R`Exact, or to 3 significant figures.`],
          [R`\ln\dfrac{3x - 1}{x} = \ln 2`, R`(b) Subtracting logarithms means dividing inside.`],
          [R`\dfrac{3x - 1}{x} = 2 \;\Rightarrow\; 3x - 1 = 2x \;\Rightarrow\; x = 1`, R`Equal logarithms have equal insides; multiply by $x$.`],
          [R`3(1) - 1 = 2 > 0 \text{ and } 1 > 0`, R`Check that both logarithms exist at $x = 1$.`]],
        a: R`\text{(a) } x = \ln 2 \approx 0.693 \qquad \text{(b) } x = 1` }
    }
  });
})();
