/* Elements — Think first, Formulas taken apart and Solved in full: A Level Mathematics · Statistics Year 2. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ma-corr': {
      tw: { q: R`Some points lie exactly on the circle $x^2 + y^2 = 25$. Would their correlation coefficient $r$ be close to 1, to $-1$, or to 0?`,
        h: R`Is there a straight-line trend?`,
        a: R`\text{close to } 0`,
        y: R`The relationship is perfect, but it is not a straight line: for every point rising to the right there is one falling. $r$ measures only linear correlation, so it comes out near 0.` },
      tl: { q: R`Data seem to fit $y = ab^x$. What would you plot to get a straight line, and what would its gradient tell you?`,
        h: R`Take logs of both sides.`,
        a: R`\log y \text{ against } x; \ \text{the gradient is } \log b`,
        y: R`$\log y = \log a + x\log b$ is a straight line with gradient $\log b$ and intercept $\log a$. Then $b = 10^{\text{gradient}}$ and $a = 10^{\text{intercept}}$.` },
      f: [
        { n: 'Testing for correlation', f: R`H_0: \pa{\rho} = 0, \quad H_1: \pa{\rho} > 0; \qquad \text{reject } H_0 \text{ if } \pb{r} > \pc{\text{critical value}}`,
          p: [[R`\rho`, R`the correlation coefficient of the whole population`], [R`r`, R`the product moment correlation coefficient of the sample`], [R`\text{critical value}`, R`from tables, for the sample size and significance level`]],
          d: R`Even with no correlation in the population, a small sample can show some by chance. The critical value is how large $r$ must be before chance alone becomes an unlikely explanation.`,
          u: R`Testing for positive, negative ($\rho < 0$) or any ($\rho \ne 0$, two-tailed) correlation. Conclude in context.` },
        { n: 'An exponential model as a line', f: R`\log\pa{y} = \log\pb{a} + x\log\pc{b}`,
          p: [[R`y`, R`the variable that grows exponentially`], [R`a`, R`the value when $x = 0$; the intercept is $\log a$`], [R`b`, R`the growth factor; the gradient is $\log b$`]],
          d: R`Take logarithms of $y = ab^x$ and use the laws of logarithms.`,
          u: R`Regression for exponential data: find the line of $\log y$ on $x$, then undo the logarithms.` }
      ],
      s: { q: R`(a) For 10 pairs of data the product moment correlation coefficient is $r = 0.62$. Test, at the 5% significance level, whether there is evidence of positive correlation in the population. (The one-tailed 5% critical value for $n = 10$ is 0.5494.) (b) The data are modelled by $y = ab^x$, and the regression line of $\log y$ on $x$ is $\log y = 0.3 + 0.12x$. Find $a$ and $b$.`,
        st: [[R`H_0: \rho = 0, \qquad H_1: \rho > 0`, R`$\rho$ is the population correlation coefficient; the test is one-tailed because it asks about positive correlation.`],
          [R`0.62 > 0.5494`, R`Compare the sample's $r$ with the critical value.`],
          [R`\text{reject } H_0`, R`There is sufficient evidence at the 5% level of positive correlation in the population.`],
          [R`\log a = 0.3, \qquad \log b = 0.12`, R`(b) Compare $\log y = \log a + x\log b$ with the regression line.`],
          [R`a = 10^{0.3} = 2.00, \qquad b = 10^{0.12} = 1.32`, R`Undo the logarithms.`]],
        a: R`\text{(a) reject } H_0 \qquad \text{(b) } a \approx 2.00, \ b \approx 1.32` }
    },

    'ma-condprob': {
      tw: { q: R`A test for a disease is 99% accurate, and 1 person in 1000 has the disease. You test positive. Is it 99% likely that you have it?`,
        h: R`Imagine 100 000 people. How many have the disease and test positive? How many healthy people test positive?`,
        a: R`\text{No: about } 9\%`,
        y: R`Of 100 000 people, 100 have the disease and about 99 of them test positive. Of the 99 900 healthy people, 1%, about 999, wrongly test positive. So only $\frac{99}{99 + 999} \approx 9\%$ of positive results are from people with the disease. $P(\text{ill} \mid +)$ is very different from $P(+ \mid \text{ill})$.` },
      tl: { q: R`$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cap B) = 0.2$. What is $P(A \mid B)$?`,
        h: R`Restrict to $B$: what fraction of $B$ is also in $A$?`,
        a: R`0.5`,
        y: R`$P(A \mid B) = \frac{0.2}{0.4} = 0.5$, which equals $P(A)$: knowing $B$ does not change the chance of $A$, so here $A$ and $B$ are independent.` },
      f: [
        { n: 'Conditional probability', f: R`P(\pa{A} \mid \pb{B}) = \dfrac{P(\pc{A \cap B})}{P(\pb{B})}`,
          p: [[R`A`, R`the event you want`], [R`B`, R`the event you know has happened`], [R`A \cap B`, R`both`]],
          d: R`Once $B$ is known to have happened, everything outside $B$ is impossible and $B$ becomes the whole space. The probability of $A$ is the share of $B$ that is also in $A$.`,
          u: R`Any "given that" question, from probabilities, Venn diagrams or tables. For independent events, $P(A \mid B) = P(A)$.` },
        { n: 'Multiplying along a branch', f: R`P(\pa{A} \cap \pb{B}) = P(\pa{A})\;P(\pb{B} \mid \pa{A})`,
          p: [[R`A`, R`the first stage`], [R`B`, R`the second stage, which may depend on the first`]],
          d: R`Rearrange the definition of $P(B \mid A)$. On a tree diagram the second branches are conditional probabilities, and multiplying along a path gives this.`,
          u: R`Tree diagrams, and reversing a condition: $P(A \mid B) = \frac{P(A)P(B \mid A)}{P(B)}$.` }
      ],
      s: { q: R`In a factory, machine $X$ makes 60% of the bolts and machine $Y$ makes the rest. 3% of $X$'s bolts and 5% of $Y$'s bolts are faulty. A bolt is chosen at random. (a) Find the probability that it is faulty. (b) Given that it is faulty, find the probability that it was made by $X$.`,
        st: [[R`P(X \cap F) = 0.6 \times 0.03 = 0.018`, R`Multiply along the branch: made by $X$, then faulty given $X$.`],
          [R`P(Y \cap F) = 0.4 \times 0.05 = 0.020`, R`The other route to a faulty bolt.`],
          [R`P(F) = 0.018 + 0.020 = 0.038`, R`Add the two routes.`],
          [R`P(X \mid F) = \dfrac{P(X \cap F)}{P(F)} = \dfrac{0.018}{0.038}`, R`(b) Restrict to the faulty bolts.`],
          [R`= \dfrac{9}{19} = 0.474`, R`$X$ makes more bolts, but a smaller share of them are faulty.`]],
        a: R`\text{(a) } 0.038 \qquad \text{(b) } \tfrac{9}{19} \approx 0.474` }
    },

    'ma-normal': {
      tw: { q: R`Adult heights are roughly normal with mean 170 cm and standard deviation 10 cm. About what fraction of adults are taller than 190 cm?`,
        h: R`190 is two standard deviations above the mean, and about 95% lie within two standard deviations.`,
        a: R`\text{about } 2.5\%`,
        y: R`About 95% lie between 150 and 190 cm, leaving 5% outside, split equally between the two tails: about 2.5% are taller than 190 cm (more exactly 2.28%).` },
      tl: { q: R`If $X \sim N(50, 16)$, what is the standard deviation, and how many standard deviations above the mean is $x = 58$?`,
        h: R`The second number is the variance.`,
        a: R`\sigma = 4; \ z = 2`,
        y: R`$\sigma^2 = 16$, so $\sigma = 4$, and $z = \frac{58 - 50}{4} = 2$: two standard deviations above the mean.` },
      f: [
        { n: 'Standardising', f: R`\pa{Z} = \dfrac{\pb{X} - \pc{\mu}}{\pd{\sigma}}`,
          p: [[R`Z`, R`the standard normal variable, $Z \sim N(0, 1)$`], [R`X`, R`the value on the original scale`], [R`\mu`, R`the mean`], [R`\sigma`, R`the standard deviation, not the variance`]],
          d: R`Subtracting $\mu$ centres the distribution at 0, and dividing by $\sigma$ makes its spread 1. Every normal distribution becomes the same standard one.`,
          u: R`Probabilities from tables or a calculator, and finding $\mu$ or $\sigma$ from given probabilities.` },
        { n: 'The mean of a sample', f: R`\bar X \sim N\left(\pa{\mu}, \ \dfrac{\pb{\sigma}^2}{\pc{n}}\right)`,
          p: [[R`\mu`, R`the population mean`], [R`\sigma`, R`the population standard deviation`], [R`n`, R`the sample size`]],
          d: R`Averaging $n$ independent values keeps the mean but divides the variance by $n$: random highs and lows partly cancel.`,
          u: R`Hypothesis tests for the mean of a normal population.` }
      ],
      s: { q: R`The masses of apples are normally distributed with mean $\mu$ g and standard deviation $\sigma$ g. 10% of the apples weigh more than 180 g, and 20% weigh less than 140 g. Find $\mu$ and $\sigma$.`,
        st: [[R`P(X > 180) = 0.1 \;\Rightarrow\; \dfrac{180 - \mu}{\sigma} = 1.2816`, R`The $z$-value with 10% above it, from the inverse normal.`],
          [R`P(X < 140) = 0.2 \;\Rightarrow\; \dfrac{140 - \mu}{\sigma} = -0.8416`, R`20% below the value means a negative $z$-value.`],
          [R`180 - \mu = 1.2816\sigma, \qquad 140 - \mu = -0.8416\sigma`, R`Multiply up.`],
          [R`40 = 2.1232\sigma \;\Rightarrow\; \sigma = 18.84\ldots`, R`Subtract to eliminate $\mu$.`],
          [R`\mu = 180 - 1.2816 \times 18.84\ldots = 155.9\ldots`, R`Substitute back.`]],
        a: R`\mu \approx 156, \quad \sigma \approx 18.8` }
    }
  });
})();
