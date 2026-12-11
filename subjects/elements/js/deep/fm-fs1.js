/* Elements — Think first, Formulas taken apart and Solved in full: Further Mathematics · Further Statistics 1. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'fs1-drv': {
      tw: { q: R`A game: roll a dice and win the number shown, in points. Over many games, what is the average win per game?`,
        h: R`Each number comes up $\frac16$ of the time.`,
        a: R`3.5`,
        y: R`$\frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3.5$. That is the expected value $E(X) = \sum xP(X = x)$: a long-run average, even though no single game wins 3.5.` },
      tl: { q: R`If $E(X) = 4$ and $\text{Var}(X) = 2$, what are $E(3X + 1)$ and $\text{Var}(3X + 1)$?`,
        h: R`Adding 1 shifts every value; multiplying by 3 stretches the spread.`,
        a: R`13 \text{ and } 18`,
        y: R`$E(3X + 1) = 3 \times 4 + 1 = 13$. Adding 1 does not change the spread, and stretching by 3 multiplies the variance by $3^2$: $9 \times 2 = 18$.` },
      f: [
        { n: 'Expectation', f: R`E(X) = \sum \pa{x}\,\pb{P(X = x)}`,
          p: [[R`x`, R`each possible value`], [R`P(X = x)`, R`how likely that value is`]],
          d: R`A weighted average: each value counts in proportion to how often it happens in the long run.`,
          u: R`The mean of any discrete distribution. For a function, $E(g(X)) = \sum g(x)P(X = x)$.` },
        { n: 'Variance', f: R`\text{Var}(X) = \pa{E(X^2)} - \pb{[E(X)]^2}`,
          p: [[R`E(X^2)`, R`the mean of the squares`], [R`[E(X)]^2`, R`the square of the mean`]],
          d: R`The variance is the mean of $(X - \mu)^2$. Expanding: $E(X^2) - 2\mu E(X) + \mu^2 = E(X^2) - \mu^2$.`,
          u: R`The spread of a discrete distribution; the standard deviation is its square root.` },
        { n: 'A linear change of variable', f: R`E(\pa{a}X + \pb{b}) = \pa{a}E(X) + \pb{b}, \qquad \text{Var}(\pa{a}X + \pb{b}) = \pa{a}^2\,\text{Var}(X)`,
          p: [[R`a`, R`a scale factor`], [R`b`, R`a shift`]],
          d: R`Adding $b$ moves every value but not the gaps between them. Multiplying by $a$ multiplies every distance from the mean by $a$, so the squared distances by $a^2$.`,
          u: R`Changing units, and scores or costs that depend linearly on $X$.` }
      ],
      s: { q: R`The random variable $X$ has $P(X = 1) = 0.2$, $P(X = 2) = 0.5$ and $P(X = 3) = k$. (a) Find $k$. (b) Find $E(X)$ and $\text{Var}(X)$. (c) Find $\text{Var}(5 - 2X)$.`,
        st: [[R`0.2 + 0.5 + k = 1 \;\Rightarrow\; k = 0.3`, R`The probabilities add to 1.`],
          [R`E(X) = 1(0.2) + 2(0.5) + 3(0.3) = 2.1`, R`Weight each value by its probability.`],
          [R`E(X^2) = 1(0.2) + 4(0.5) + 9(0.3) = 4.9`, R`The same with the squares of the values.`],
          [R`\text{Var}(X) = 4.9 - 2.1^2 = 0.49`, R`$E(X^2) - [E(X)]^2$.`],
          [R`\text{Var}(5 - 2X) = (-2)^2 \times 0.49 = 1.96`, R`The 5 has no effect on the spread, and the factor $-2$ is squared.`]],
        a: R`k = 0.3; \quad E(X) = 2.1, \ \text{Var}(X) = 0.49; \quad 1.96` }
    },

    'fs1-poisson': {
      tw: { q: R`A shop gets an average of 3 customers every 10 minutes, at random. On average, how many arrive in an hour? Is exactly that number guaranteed?`,
        h: R`Scale the rate to the hour.`,
        a: R`18; \ \text{no}`,
        y: R`The rate scales with time: six lots of 10 minutes gives an average of 18. Random arrivals vary around that, following the Poisson distribution $\text{Po}(18)$.` },
      tl: { q: R`For $X \sim \text{Po}(2)$, what is $P(X = 0)$?`,
        h: R`Use $\frac{e^{-\lambda}\lambda^x}{x!}$ with $x = 0$.`,
        a: R`e^{-2} \approx 0.135`,
        y: R`$\frac{e^{-2}2^0}{0!} = e^{-2} \approx 0.135$: about a 13.5% chance of no events at all.` },
      f: [
        { n: 'The Poisson distribution', f: R`P(X = \pa{x}) = \dfrac{e^{-\pb{\lambda}}\,\pb{\lambda}^{\pa{x}}}{\pa{x}!}`,
          p: [[R`x`, R`the number of events`], [R`\lambda`, R`the mean number of events in the interval`]],
          d: R`It is the limit of $B(n, p)$ with $np = \lambda$ fixed as $n \to \infty$: very many tiny chances in a fixed interval.`,
          u: R`Events that happen singly, independently and at a constant average rate. The mean and the variance are both $\lambda$, and independent Poisson variables add: $\text{Po}(\lambda) + \text{Po}(\mu) = \text{Po}(\lambda + \mu)$.` },
        { n: 'Approximating the binomial', f: R`B(\pa{n}, \pb{p}) \approx \text{Po}(\pa{n}\pb{p})`,
          p: [[R`n`, R`a large number of trials`], [R`p`, R`a small probability of success`]],
          d: R`With many trials and a small $p$, the binomial behaves like a stream of rare events with mean $np$.`,
          u: R`Large $n$ (say over 50) with small $np$ (say under 5).` }
      ],
      s: { q: R`Calls arrive at a helpline at random at an average rate of 4 per hour. Find the probability that (a) exactly 2 calls arrive in an hour, (b) at least 3 calls arrive in 30 minutes, (c) more than 10 calls arrive in 2 hours.`,
        st: [[R`X \sim \text{Po}(4): \quad P(X = 2) = \dfrac{e^{-4}4^2}{2!} = 0.1465\ldots`, R`(a) One hour, so $\lambda = 4$.`],
          [R`Y \sim \text{Po}(2) \text{ for 30 minutes}`, R`(b) Half the time, so half the mean.`],
          [R`P(Y \ge 3) = 1 - e^{-2}\left(1 + 2 + \tfrac{2^2}{2!}\right) = 1 - 5e^{-2}`, R`"At least 3" is everything except 0, 1 and 2.`],
          [R`= 0.3233\ldots`, R`Evaluate.`],
          [R`W \sim \text{Po}(8): \quad P(W > 10) = 1 - P(W \le 10) = 1 - 0.8158\ldots`, R`(c) Two hours, so $\lambda = 8$; use the cumulative Poisson.`]],
        a: R`\text{(a) } 0.147 \quad \text{(b) } 0.323 \quad \text{(c) } 0.184` }
    },

    'fs1-geom': {
      tw: { q: R`You roll a dice until you get a six. On average, how many rolls does it take?`,
        h: R`Each roll succeeds with probability $\frac16$.`,
        a: R`6`,
        y: R`When each trial succeeds with probability $p$, the average wait for the first success is $\frac1p$: here 6 rolls. That is the mean of the geometric distribution.` },
      tl: { q: R`What is the probability that the first six takes more than 3 rolls?`,
        h: R`That means none of the first 3 rolls is a six.`,
        a: R`\left(\tfrac56\right)^3 \approx 0.579`,
        y: R`More than 3 rolls means 3 failures in a row: $\left(\frac56\right)^3 \approx 0.579$. In general $P(X > x) = (1 - p)^x$.` },
      f: [
        { n: 'The geometric distribution', f: R`P(X = \pa{x}) = (1 - \pb{p})^{\pa{x} - 1}\,\pb{p}, \qquad E(X) = \dfrac{1}{\pb{p}}`,
          p: [[R`x`, R`the trial on which the first success happens`], [R`p`, R`the probability of success in each trial`]],
          d: R`The first $x - 1$ trials must fail and the $x$th must succeed, all independently.`,
          u: R`Waiting for a first success. $P(X > x) = (1 - p)^x$, and $\text{Var}(X) = \frac{1 - p}{p^2}$.` },
        { n: 'The negative binomial distribution', f: R`P(X = \pa{x}) = \binom{\pa{x} - 1}{\pb{r} - 1}\,\pc{p}^{\pb{r}}(1 - \pc{p})^{\pa{x} - \pb{r}}`,
          p: [[R`x`, R`the trial on which the $r$th success happens`], [R`r`, R`the number of successes wanted`], [R`p`, R`the probability of success in each trial`]],
          d: R`The $x$th trial must be the $r$th success; the other $r - 1$ successes go among the first $x - 1$ trials, in $\binom{x - 1}{r - 1}$ ways.`,
          u: R`Waiting for the $r$th success; the mean is $\frac rp$.` }
      ],
      s: { q: R`A basketball player scores from a free throw with probability 0.7, independently each time. Find the probability that (a) her first miss is on her 4th throw, (b) her 3rd score is on her 5th throw, (c) she needs more than 2 throws to score for the first time.`,
        st: [[R`P(\text{first miss on the 4th}) = 0.7^3 \times 0.3 = 0.1029`, R`(a) Three scores, then a miss: geometric, with a miss as the "success", $p = 0.3$.`],
          [R`\binom{5 - 1}{3 - 1} = \binom42 = 6`, R`(b) The 5th throw must be the 3rd score; the other 2 scores are among the first 4 throws.`],
          [R`P = 6 \times 0.7^3 \times 0.3^2 = 0.1852\ldots`, R`Three scores and two misses, in any of those 6 orders.`],
          [R`P(\text{more than 2 throws}) = 0.3^2 = 0.09`, R`(c) Both of the first 2 throws are misses.`]],
        a: R`\text{(a) } 0.103 \quad \text{(b) } 0.185 \quad \text{(c) } 0.09` }
    },

    'fs1-hyp': {
      tw: { q: R`A road usually has 3 accidents a month. After speed cameras are installed there is 1 accident in a month. Is that strong evidence that the cameras worked?`,
        h: R`How likely is 1 or fewer if the rate is still 3?`,
        a: R`\text{No: } P(X \le 1) \approx 0.20`,
        y: R`For $\text{Po}(3)$, $P(X \le 1) = e^{-3}(1 + 3) \approx 0.199$. A result that happens about one month in five by chance is weak evidence; a 5% test would not reject $H_0$.` },
      tl: { q: R`Why can't a test based on a Poisson count usually have a significance level of exactly 5%?`,
        h: R`The counts are whole numbers.`,
        a: R`\text{The tail probabilities jump in steps}`,
        y: R`The tail probability jumps each time another whole number is added, so usually no critical region has probability exactly 0.05. Take the largest region with probability at most 5%; its probability is the actual significance level.` },
      f: [
        { n: 'A test for a Poisson mean', f: R`\text{reject } H_0 \text{ if } P(X \ge \pa{x} \text{ when } \lambda = \pb{\lambda_0}) \le \pc{\alpha}`,
          p: [[R`x`, R`the observed count`], [R`\lambda_0`, R`the mean under the null hypothesis`], [R`\alpha`, R`the significance level`]],
          d: R`Assume $H_0$. If a count this large or larger would happen less than $\alpha$ of the time, the evidence goes against $H_0$.`,
          u: R`Testing whether a rate has increased; for a decrease use $P(X \le x)$.` },
        { n: 'The actual significance level', f: R`P(X \in \pa{C} \text{ when } \pb{H_0} \text{ is true})`,
          p: [[R`C`, R`the critical region`], [R`H_0`, R`the null hypothesis`]],
          d: R`It is the real chance of rejecting $H_0$ when it is true. With discrete counts it is at most the nominal level, and usually below it.`,
          u: R`Stating the true size of a test with a discrete distribution.` }
      ],
      s: { q: R`Emails arrive at an average rate of 8 per hour. After a website change, a manager counts 15 emails in one hour. Test, at the 5% significance level, whether the rate has increased. State the critical region and its actual significance level.`,
        st: [[R`H_0: \lambda = 8, \qquad H_1: \lambda > 8`, R`One-tailed, because the question is about an increase.`],
          [R`X \sim \text{Po}(8) \text{ under } H_0`, R`$X$ is the number of emails in an hour.`],
          [R`P(X \ge 15) = 1 - P(X \le 14) = 0.0172\ldots < 0.05`, R`The observed value or anything more extreme.`],
          [R`P(X \ge 13) = 0.0638\ldots, \qquad P(X \ge 14) = 0.0342\ldots`, R`For the critical region, find where the upper tail first drops below 0.05.`],
          [R`\text{critical region } X \ge 14; \ \text{actual significance level } 3.42\%`, R`15 lies in the critical region, which agrees.`],
          [R`\text{reject } H_0`, R`There is evidence at the 5% level that the rate of emails has increased.`]],
        a: R`X \ge 14 \ (3.42\%); \quad \text{reject } H_0` }
    },

    'fs1-clt': {
      tw: { q: R`One dice roll is equally likely to be any of 1 to 6: a flat distribution. What shape would the average of 50 rolls have, if you repeated that many times?`,
        h: R`Averages of many rolls cluster around 3.5.`,
        a: R`\text{approximately normal, centred on } 3.5`,
        y: R`Averages of many independent values pile up around the true mean in a bell shape, whatever the original distribution looks like. That is the central limit theorem.` },
      tl: { q: R`One value has standard deviation 10. What is the standard deviation of the mean of 25 independent values?`,
        h: R`$\text{Var}(\bar X) = \frac{\sigma^2}{n}$.`,
        a: R`2`,
        y: R`$\text{Var}(\bar X) = \frac{100}{25} = 4$, so the standard deviation is 2, which is $\frac{\sigma}{\sqrt n}$. Averages are far less spread out than single values.` },
      f: [
        { n: 'The central limit theorem', f: R`\bar X \approx N\left(\pa{\mu}, \ \dfrac{\pb{\sigma}^2}{\pc{n}}\right)`,
          p: [[R`\mu`, R`the mean of the population`], [R`\sigma`, R`the standard deviation of the population`], [R`n`, R`the sample size, which must be large`]],
          d: R`For any distribution, $\bar X$ has mean $\mu$ and variance $\frac{\sigma^2}{n}$. The theorem adds that for large $n$ its shape is close to normal.`,
          u: R`Means of large samples (say $n \ge 30$) from any distribution, such as a Poisson mean: $\bar X \approx N\left(\lambda, \frac\lambda n\right)$.` }
      ],
      s: { q: R`The number of faults per metre of a cable has a Poisson distribution with mean 2.5. A random sample of 40 one-metre lengths is taken. Find, approximately, the probability that the mean number of faults per metre in the sample is more than 2.8.`,
        st: [[R`\mu = 2.5, \qquad \sigma^2 = 2.5`, R`For a Poisson distribution the mean and the variance are both $\lambda$.`],
          [R`\bar X \approx N\left(2.5, \ \tfrac{2.5}{40}\right) = N(2.5, \ 0.0625)`, R`The central limit theorem, since $n = 40$ is large.`],
          [R`\sigma_{\bar X} = \sqrt{0.0625} = 0.25`, R`The standard deviation of the sample mean.`],
          [R`P(\bar X > 2.8) = P\left(Z > \tfrac{2.8 - 2.5}{0.25}\right) = P(Z > 1.2)`, R`Standardise.`],
          [R`= 1 - 0.8849 = 0.1151`, R`From the normal distribution.`]],
        a: R`\approx 0.115` }
    },

    'fs1-chi': {
      tw: { q: R`A dice is rolled 60 times and shows six 20 times. How many sixes would a fair dice give, on average? How could you measure how far all the results are from "fair"?`,
        h: R`Compare what you observed with what you expected, face by face.`,
        a: R`10; \ \text{compare } O \text{ with } E \text{ for every face}`,
        y: R`A fair dice gives about 10 of each face in 60 rolls. The chi-squared statistic $\sum\frac{(O - E)^2}{E}$ adds up the squared gaps, each scaled by what was expected; a large total suggests the model is wrong.` },
      tl: { q: R`How many degrees of freedom does a $3 \times 4$ contingency table have?`,
        h: R`$(r - 1)(c - 1)$.`,
        a: R`6`,
        y: R`$(3 - 1)(4 - 1) = 6$: once the row and column totals are fixed, only 6 cells can be chosen freely; the rest are then determined.` },
      f: [
        { n: 'The chi-squared statistic', f: R`X^2 = \sum \dfrac{(\pa{O} - \pb{E})^2}{\pb{E}}`,
          p: [[R`O`, R`an observed frequency`], [R`E`, R`the frequency expected under the null hypothesis`]],
          d: R`Squaring stops positive and negative gaps cancelling; dividing by $E$ judges each gap against the size of its cell.`,
          u: R`Goodness-of-fit tests and contingency tables. Combine classes so that every expected frequency is at least 5.` },
        { n: 'Degrees of freedom', f: R`\nu = \pa{\text{number of classes}} - 1 - \pb{\text{number of parameters estimated}}`,
          p: [[R`\text{number of classes}`, R`after combining any small classes`], [R`\text{number of parameters estimated}`, R`each one estimated from the data costs a degree of freedom`]],
          d: R`The total is fixed, which removes one degree of freedom, and every parameter estimated from the data removes another.`,
          u: R`Goodness of fit. For an $r \times c$ table, $\nu = (r - 1)(c - 1)$.` },
        { n: 'Expected frequencies in a table', f: R`E = \dfrac{\pa{\text{row total}} \times \pb{\text{column total}}}{\pc{\text{grand total}}}`,
          p: [[R`\text{row total}`, R`the total of the cell's row`], [R`\text{column total}`, R`the total of the cell's column`], [R`\text{grand total}`, R`the total of everything`]],
          d: R`If the two factors are independent, every row splits in the same proportions as the column totals.`,
          u: R`Tests of independence in contingency tables.` }
      ],
      s: { q: R`200 people were asked their preferred drink. Men: tea 30, coffee 50, juice 20. Women: tea 50, coffee 30, juice 20. Test, at the 5% level, whether drink preference is independent of gender. (The 5% critical value of $\chi^2_2$ is 5.991.)`,
        st: [[R`H_0: \text{drink and gender are independent}`, R`$H_1$: they are not independent.`],
          [R`E = \dfrac{100 \times 80}{200} = 40 \ \ (\text{tea, coffee}), \qquad \dfrac{100 \times 40}{200} = 20 \ \ (\text{juice})`, R`Row total times column total over the grand total; here the same for men and for women.`],
          [R`X^2 = \dfrac{(-10)^2}{40} + \dfrac{10^2}{40} + 0 + \dfrac{10^2}{40} + \dfrac{(-10)^2}{40} + 0 = 10`, R`$\sum\frac{(O - E)^2}{E}$ over all six cells.`],
          [R`\nu = (2 - 1)(3 - 1) = 2`, R`The degrees of freedom for a $2 \times 3$ table.`],
          [R`10 > 5.991 \;\Rightarrow\; \text{reject } H_0`, R`There is evidence at the 5% level that drink preference depends on gender.`]],
        a: R`X^2 = 10 > 5.991: \ \text{reject independence}` }
    },

    'fs1-pgf': {
      tw: { q: R`For one fair coin toss, let $X$ be the number of heads, 0 or 1. Look at $\frac12 + \frac12t$. What is it when $t = 1$? What is its derivative at $t = 1$?`,
        h: R`Compare the derivative with $E(X)$.`,
        a: R`1, \text{ and } \tfrac12 = E(X)`,
        y: R`At $t = 1$ the probabilities add to 1, and the derivative, $\frac12$, is the mean. A probability generating function packs a whole distribution into one function.` },
      tl: { q: R`$X$ and $Y$ are independent, with generating functions $G_X(t)$ and $G_Y(t)$. What is the generating function of $X + Y$?`,
        h: R`$t^{X + Y} = t^X \times t^Y$.`,
        a: R`G_X(t)\,G_Y(t)`,
        y: R`$E(t^{X + Y}) = E(t^X)E(t^Y)$ because $X$ and $Y$ are independent, so the generating functions multiply. That is how sums of independent variables are handled.` },
      f: [
        { n: 'The probability generating function', f: R`G_X(\pa{t}) = E\left(\pa{t}^X\right) = \sum \pb{P(X = x)}\,\pa{t}^x`,
          p: [[R`t`, R`a dummy variable`], [R`P(X = x)`, R`the probability, in front of its own power of $t$`]],
          d: R`Each probability sits in front of its own power of $t$, so the function stores the whole distribution; $G(1) = 1$.`,
          u: R`Finding means and variances, and handling sums of independent variables.` },
        { n: 'Mean and variance from G', f: R`E(X) = \pa{G'(1)}, \qquad \text{Var}(X) = \pb{G''(1)} + \pa{G'(1)} - \pa{G'(1)}^2`,
          p: [[R`G'(1)`, R`the first derivative at $t = 1$`], [R`G''(1)`, R`the second derivative at $t = 1$`]],
          d: R`$G'(1) = \sum xP(X = x) = E(X)$, and $G''(1) = \sum x(x - 1)P(X = x) = E(X^2) - E(X)$.`,
          u: R`Means and variances straight from a generating function.` }
      ],
      s: { q: R`The random variable $X$ has probability generating function $G(t) = \tfrac18(1 + t)^3$. (a) Identify the distribution of $X$. (b) Use $G(t)$ to find $E(X)$ and $\text{Var}(X)$.`,
        st: [[R`\tfrac18(1 + t)^3 = \left(\tfrac12 + \tfrac12t\right)^3`, R`Take $\frac18 = \left(\frac12\right)^3$ inside the bracket.`],
          [R`(1 - p + pt)^n \text{ with } n = 3, \ p = \tfrac12`, R`(a) This is the generating function of $B\left(3, \frac12\right)$.`],
          [R`G'(t) = \tfrac38(1 + t)^2 \;\Rightarrow\; G'(1) = \tfrac38 \times 4 = 1.5`, R`(b) $E(X) = G'(1)$.`],
          [R`G''(t) = \tfrac68(1 + t) \;\Rightarrow\; G''(1) = 1.5`, R`Differentiate again.`],
          [R`\text{Var}(X) = 1.5 + 1.5 - 1.5^2 = 0.75`, R`$G''(1) + G'(1) - [G'(1)]^2$. Check: $np(1 - p) = 0.75$.`]],
        a: R`B\left(3, \tfrac12\right); \quad E(X) = 1.5, \ \text{Var}(X) = 0.75` }
    },

    'fs1-quality': {
      tw: { q: R`A court can make two kinds of mistake: convicting an innocent person, or freeing a guilty one. If $H_0$ is "innocent", which mistake is "rejecting $H_0$ when it is true"?`,
        h: R`$H_0$ is innocence.`,
        a: R`\text{convicting an innocent person}`,
        y: R`Rejecting a true $H_0$ is a Type I error: convicting the innocent. Freeing the guilty, accepting a false $H_0$, is a Type II error. Making one less likely usually makes the other more likely.` },
      tl: { q: R`A test rejects $H_0$ when $X \ge 8$, where $X \sim B(10, 0.5)$ under $H_0$. What is the probability of a Type I error?`,
        h: R`It is the probability of landing in the critical region when $H_0$ is true.`,
        a: R`P(X \ge 8) \approx 0.0547`,
        y: R`$P(X \ge 8) = \frac{45 + 10 + 1}{1024} = \frac{56}{1024} \approx 0.0547$. The probability of a Type I error is the size of the test.` },
      f: [
        { n: 'A Type I error', f: R`P(\text{Type I error}) = P(\text{reject } H_0 \text{ when } \pa{H_0 \text{ is true}}) = \text{size of the test}`,
          p: [[R`H_0 \text{ is true}`, R`the calculation uses the value in $H_0$`]],
          d: R`It is the probability of the critical region, worked out under $H_0$.`,
          u: R`The size, or actual significance level, of a test.` },
        { n: 'Power', f: R`\text{power} = 1 - \pa{P(\text{Type II error})} = P(\text{reject } H_0 \text{ at the } \pb{\text{true value}})`,
          p: [[R`P(\text{Type II error})`, R`the chance of not rejecting $H_0$ when it is false`], [R`\text{true value}`, R`the actual value of the parameter`]],
          d: R`Power is the chance that the test detects that $H_0$ is false; it depends on how far the true value is from the value in $H_0$.`,
          u: R`Judging how good a test is; the power function shows the power for each possible true value.` }
      ],
      s: { q: R`A test of $H_0: \lambda = 4$ against $H_1: \lambda > 4$, for $X \sim \text{Po}(\lambda)$, rejects $H_0$ when $X \ge 9$. (a) Find the size of the test. (b) Given that in fact $\lambda = 7$, find the probability of a Type II error and the power of the test.`,
        st: [[R`\text{size} = P(X \ge 9 \text{ when } \lambda = 4) = 1 - P(X \le 8 \text{ when } \lambda = 4)`, R`(a) The probability of rejecting $H_0$ when it is true.`],
          [R`= 1 - 0.9786\ldots = 0.0214\ldots`, R`Cumulative Poisson with $\lambda = 4$.`],
          [R`P(\text{Type II}) = P(X \le 8 \text{ when } \lambda = 7)`, R`(b) Not rejecting $H_0$ when it is false; use the true value, $\lambda = 7$.`],
          [R`= 0.7290\ldots`, R`Cumulative Poisson with $\lambda = 7$.`],
          [R`\text{power} = 1 - 0.7290\ldots = 0.2709\ldots`, R`The test detects that $\lambda$ is really 7 only about 27% of the time.`]],
        a: R`\text{(a) } 0.0214 \qquad \text{(b) } 0.729; \ \text{power } 0.271` }
    }
  });
})();
