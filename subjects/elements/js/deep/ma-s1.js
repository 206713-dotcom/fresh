/* Elements — Think first, Formulas taken apart and Solved in full: A Level Mathematics · Statistics Year 1. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ma-sampling': {
      tw: { q: R`To find out how much exercise the students at a school do, you survey the first 30 students who arrive at the gym. What is wrong with this sample?`,
        h: R`Who is likely to be at the gym?`,
        a: R`\text{It is biased towards active students}`,
        y: R`Students at the gym probably exercise more than most, so they are over-represented. This is an opportunity sample: quick, but not random. A random sample gives every student the same chance of being chosen.` },
      tl: { q: R`A school has 300 boys and 200 girls. You want a sample of 50 that reflects this. How many boys and how many girls should you choose?`,
        h: R`What fraction of the school are boys?`,
        a: R`30 \text{ boys and } 20 \text{ girls}`,
        y: R`Boys are $\frac{300}{500} = \frac35$ of the school, so take $\frac35 \times 50 = 30$ boys and 20 girls. That is stratified sampling: each group in proportion to its size.` },
      f: [
        { n: 'A stratified sample', f: R`\pa{\text{number from a group}} = \dfrac{\pb{\text{group size}}}{\pc{\text{population size}}} \times \pd{\text{sample size}}`,
          p: [[R`\text{number from a group}`, R`how many to choose from this group`], [R`\text{group size}`, R`how many are in the group`], [R`\text{population size}`, R`how many there are altogether`], [R`\text{sample size}`, R`how many you are choosing in total`]],
          d: R`Each group gets the same share of the sample as it has of the population.`,
          u: R`Stratified sampling. Then choose at random within each group, and round so that the total is right.` },
        { n: 'The interval of a systematic sample', f: R`\pa{k} = \dfrac{\pb{N}}{\pc{n}}`,
          p: [[R`k`, R`take every $k$th member of the list`], [R`N`, R`the population size`], [R`n`, R`the sample size`]],
          d: R`To spread $n$ choices evenly through $N$ members, step $\frac Nn$ along the list each time, starting from a random place among the first $k$.`,
          u: R`Systematic sampling from an ordered list.` }
      ],
      s: { q: R`A company has 120 office staff, 240 factory staff and 40 managers. A stratified sample of 50 employees is to be taken. (a) Find how many to take from each group. (b) Describe how the employees in each group would be chosen. (c) Give one advantage of stratified sampling over a simple random sample.`,
        st: [[R`120 + 240 + 40 = 400`, R`The population size.`],
          [R`\text{office: } \tfrac{120}{400} \times 50 = 15`, R`Each group gets its share of the sample.`],
          [R`\text{factory: } \tfrac{240}{400} \times 50 = 30, \quad \text{managers: } \tfrac{40}{400} \times 50 = 5`, R`Check: $15 + 30 + 5 = 50$.`],
          [R`\text{number each group's list; pick with random numbers}`, R`(b) Within each group every member must have the same chance of being picked.`],
          [R`\text{each group is represented in proportion}`, R`(c) A simple random sample could, by chance, contain very few managers. A disadvantage: you need a list of each group, and the groups must be clearly defined.`]],
        a: R`15 \text{ office}, \ 30 \text{ factory}, \ 5 \text{ managers}` }
    },

    'ma-spread': {
      tw: { q: R`Two classes both average 60% in a test. In class A every score is between 55% and 65%; in class B the scores range from 20% to 100%. What single number would describe the difference?`,
        h: R`What measures how far the scores are from the mean?`,
        a: R`\text{a measure of spread, such as the standard deviation}`,
        y: R`The means are equal, but class B's scores are far more spread out. The standard deviation measures the typical distance from the mean: small for class A, large for class B.` },
      tl: { q: R`The data are 2, 4, 6, with mean 4. Work out the mean of the squares minus the square of the mean. What does it measure?`,
        h: R`The mean of the squares is $\frac{4 + 16 + 36}{3}$.`,
        a: R`\tfrac{56}{3} - 16 = \tfrac83`,
        y: R`$\frac{56}{3} - 4^2 = \frac83$, which is the variance: the mean squared distance from the mean, $\frac{(-2)^2 + 0^2 + 2^2}{3} = \frac83$. The standard deviation is $\sqrt{\frac83} \approx 1.63$.` },
      f: [
        { n: 'Variance', f: R`\sigma^2 = \dfrac{\pa{\sum x^2}}{\pb{n}} - \pc{\bar x}^2`,
          p: [[R`\sum x^2`, R`the sum of the squares of the data`], [R`n`, R`the number of values`], [R`\bar x`, R`the mean`]],
          d: R`The variance is the mean of $(x - \bar x)^2$. Expanding, $\frac{\sum (x^2 - 2x\bar x + \bar x^2)}{n} = \frac{\sum x^2}{n} - 2\bar x^2 + \bar x^2 = \frac{\sum x^2}{n} - \bar x^2$.`,
          u: R`The standard deviation from summary statistics: $\sigma = \sqrt{\sigma^2}$. With frequencies, use $\frac{\sum fx^2}{\sum f} - \bar x^2$.` },
        { n: 'Coding', f: R`y = \dfrac{x - \pa{a}}{\pb{b}} \;\Rightarrow\; \bar x = \pa{a} + \pb{b}\,\bar y, \quad \sigma_x = \pb{b}\,\sigma_y`,
          p: [[R`a`, R`a shift: it moves the mean but not the spread`], [R`b`, R`a scale: it scales both the mean and the spread`]],
          d: R`Subtracting $a$ moves every value along without changing the gaps between them; dividing by $b$ shrinks every gap by the factor $b$.`,
          u: R`Making large numbers manageable, and summary statistics given in coded form.` }
      ],
      s: { q: R`For 20 values, $\sum x = 340$ and $\sum x^2 = 5980$. (a) Find the mean and the standard deviation. (b) One more value, 17, is added. Find the new mean and standard deviation.`,
        st: [[R`\bar x = \dfrac{340}{20} = 17`, R`The mean.`],
          [R`\sigma^2 = \dfrac{5980}{20} - 17^2 = 299 - 289 = 10`, R`The mean of the squares minus the square of the mean.`],
          [R`\sigma = \sqrt{10} = 3.16\ldots`, R`The standard deviation.`],
          [R`\sum x = 357, \quad \sum x^2 = 5980 + 17^2 = 6269, \quad n = 21`, R`(b) Add the new value to both sums.`],
          [R`\bar x = \tfrac{357}{21} = 17, \quad \sigma^2 = \tfrac{6269}{21} - 17^2 = 9.52\ldots`, R`The new value equals the mean, so the mean stays at 17 and the spread shrinks slightly.`],
          [R`\sigma = 3.09`, R`Take the square root.`]],
        a: R`\text{(a) } 17, \ 3.16 \qquad \text{(b) } 17, \ 3.09` }
    },

    'ma-repr': {
      tw: { q: R`In a set of data $Q_1 = 20$ and $Q_3 = 30$. Is a value of 48 an outlier, using the rule "more than $1.5 \times$ IQR beyond a quartile"?`,
        h: R`IQR = 10, so the upper limit is $30 + 15$.`,
        a: R`\text{Yes: } 48 > 45`,
        y: R`IQR $= 30 - 20 = 10$, and the upper limit is $30 + 1.5 \times 10 = 45$. Since $48 > 45$, it is an outlier.` },
      tl: { q: R`In a histogram, a class 10 units wide has a bar of height 3. How many data values does it hold, if area equals frequency?`,
        h: R`Area = width × height.`,
        a: R`30`,
        y: R`The area $10 \times 3 = 30$ is the frequency; the height, 3, is the frequency density.` },
      f: [
        { n: 'Outliers', f: R`x < \pa{Q_1} - 1.5 \times \pc{\text{IQR}} \quad \text{or} \quad x > \pb{Q_3} + 1.5 \times \pc{\text{IQR}}`,
          p: [[R`Q_1`, R`the lower quartile`], [R`Q_3`, R`the upper quartile`], [R`\text{IQR}`, R`the interquartile range, $Q_3 - Q_1$`]],
          d: R`Values far beyond the middle half of the data are unusual compared with the rest. The 1.5 is a convention: use whatever rule the question gives.`,
          u: R`Identifying outliers and drawing box plots, where outliers are marked separately.` },
        { n: 'Frequency density', f: R`\pa{\text{frequency density}} = \dfrac{\pb{\text{frequency}}}{\pc{\text{class width}}}`,
          p: [[R`\text{frequency density}`, R`the height of the bar`], [R`\text{frequency}`, R`how many are in the class`], [R`\text{class width}`, R`the upper boundary minus the lower`]],
          d: R`Dividing by the width makes the area of each bar proportional to its frequency, so wide classes do not look bigger than they are.`,
          u: R`Histograms with unequal class widths.` }
      ],
      s: { q: R`The times, in minutes, of 40 runners have $Q_1 = 24$, median 28 and $Q_3 = 33$. The fastest time is 19 and the slowest is 50. (a) Show that 50 is an outlier and 19 is not. (b) The second slowest time is 41. Describe the box plot and the skewness.`,
        st: [[R`\text{IQR} = 33 - 24 = 9`, R`Upper quartile minus lower quartile.`],
          [R`33 + 1.5 \times 9 = 46.5 < 50`, R`50 is beyond the upper limit, so it is an outlier.`],
          [R`24 - 1.5 \times 9 = 10.5 < 19`, R`19 is inside the lower limit, so it is not.`],
          [R`\text{whiskers from } 19 \text{ to } 41, \ \ 50 \text{ marked separately}`, R`(b) The upper whisker stops at the largest value that is not an outlier.`],
          [R`28 - 24 = 4 < 33 - 28 = 5 \;\Rightarrow\; \text{positive skew}`, R`The upper part of the box and the upper whisker are longer: the slower times are more spread out.`]],
        a: R`\text{IQR} = 9: \ 50 > 46.5; \quad \text{positive skew}` }
    },

    'ma-corr1': {
      tw: { q: R`Countries that eat more chocolate win more Nobel prizes per person. Should a country eat more chocolate to win prizes?`,
        h: R`What else do richer countries have more of?`,
        a: R`\text{No: correlation is not causation}`,
        y: R`Both are linked to wealth and spending on education. A strong correlation shows that two things vary together, not that one causes the other.` },
      tl: { q: R`The regression line $y = 12 + 3.5x$ links $x$, hours of revision, to $y$, a test score. What does the 3.5 mean?`,
        h: R`What happens to $y$ when $x$ goes up by 1?`,
        a: R`\text{each extra hour adds about } 3.5 \text{ marks}`,
        y: R`3.5 is the gradient: the predicted change in score for each extra hour of revision. The 12 is the predicted score with no revision, which only makes sense if $x = 0$ is within the data.` },
      f: [
        { n: 'The regression line of y on x', f: R`y = \pa{a} + \pb{b}x`,
          p: [[R`a`, R`the predicted $y$ when $x = 0$`], [R`b`, R`the predicted change in $y$ for each extra unit of $x$`]],
          d: R`The least-squares line makes the total of the squared vertical distances from the points to the line as small as possible.`,
          u: R`Predicting $y$ from $x$ inside the range of the data (interpolation). Always interpret $b$ in context. Do not use it to predict $x$ from $y$.` }
      ],
      s: { q: R`For 8 days, the regression line of $y$ on $x$ is $y = 4.2 + 0.85x$, where $x$ is the temperature in °C, between 12 and 30, and $y$ is the number of ice creams sold, in hundreds. (a) Interpret the 0.85. (b) Estimate the sales when the temperature is 20 °C. (c) Explain why an estimate for 40 °C would be unreliable.`,
        st: [[R`b = 0.85`, R`(a) For each 1 °C rise, sales go up by about 0.85 hundred: 85 ice creams.`],
          [R`y = 4.2 + 0.85 \times 20 = 21.2`, R`(b) Substitute $x = 20$.`],
          [R`21.2 \text{ hundred} = 2120 \text{ ice creams}`, R`Answer in context, in the units of $y$.`],
          [R`12 \le 20 \le 30`, R`20 °C is inside the data, so this is interpolation and reasonably reliable.`],
          [R`40 > 30`, R`(c) 40 °C is outside the data: extrapolation, where the trend may not continue.`]],
        a: R`85 \text{ more per degree}; \ 2120; \ \text{extrapolation}` }
    },

    'ma-prob': {
      tw: { q: R`In a class, 60% study French and 50% study Spanish, and every student studies at least one of them. What percentage study both?`,
        h: R`60% + 50% is more than 100%. Why?`,
        a: R`10\%`,
        y: R`Adding 60% and 50% counts those who study both twice. Everyone studies at least one, so $60 + 50 - \text{both} = 100$, giving 10%. That is $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.` },
      tl: { q: R`A dice is rolled. $A$ is "an even number" and $B$ is "a 6". Are $A$ and $B$ independent?`,
        h: R`Does knowing that $A$ happened change the chance of $B$?`,
        a: R`\text{No}`,
        y: R`$P(B) = \frac16$, but once you know the number is even, $P(B) = \frac13$. Knowing $A$ changes the probability of $B$. Check: $P(A \cap B) = \frac16$, but $P(A)P(B) = \frac{1}{12}$.` },
      f: [
        { n: 'The addition rule', f: R`P(\pa{A} \cup \pb{B}) = P(\pa{A}) + P(\pb{B}) - P(\pc{A \cap B})`,
          p: [[R`A`, R`one event`], [R`B`, R`another event`], [R`A \cap B`, R`both happen: counted twice by the first two terms`]],
          d: R`Adding $P(A)$ and $P(B)$ counts the overlap twice, so subtract it once.`,
          u: R`Any two events. For mutually exclusive events the overlap is 0.` },
        { n: 'Independence', f: R`P(\pa{A} \cap \pb{B}) = P(\pa{A}) \times P(\pb{B})`,
          p: [[R`A`, R`one event`], [R`B`, R`another event`]],
          d: R`Independent means that knowing one event happened does not change the probability of the other, so $P(A \cap B) = P(A) \times P(B \text{ given } A) = P(A)P(B)$.`,
          u: R`Testing whether events are independent, and combining independent events.` }
      ],
      s: { q: R`Events $A$ and $B$ have $P(A) = 0.4$, $P(B) = 0.3$ and $P(A \cup B) = 0.58$. (a) Find $P(A \cap B)$. (b) Determine whether $A$ and $B$ are independent. (c) Find $P(A' \cap B)$.`,
        st: [[R`0.58 = 0.4 + 0.3 - P(A \cap B)`, R`The addition rule.`],
          [R`P(A \cap B) = 0.12`, R`Rearrange.`],
          [R`P(A) \times P(B) = 0.4 \times 0.3 = 0.12`, R`(b) Compare with the product.`],
          [R`P(A \cap B) = P(A)P(B)`, R`They are equal, so $A$ and $B$ are independent.`],
          [R`P(A' \cap B) = P(B) - P(A \cap B) = 0.3 - 0.12 = 0.18`, R`(c) The part of $B$ outside $A$; a Venn diagram shows it.`]],
        a: R`\text{(a) } 0.12 \quad \text{(b) independent} \quad \text{(c) } 0.18` }
    },

    'ma-binom': {
      tw: { q: R`A fair coin is tossed 4 times. What is the probability of exactly 2 heads?`,
        h: R`List the orders: HHTT, HTHT, … How many are there?`,
        a: R`\tfrac{6}{16} = \tfrac38`,
        y: R`Each sequence has probability $\left(\frac12\right)^4 = \frac{1}{16}$, and there are $\binom42 = 6$ orders with two heads: $\frac{6}{16} = \frac38$. That is the binomial formula.` },
      tl: { q: R`A test has 10 multiple-choice questions, each with 4 options. If you guess every answer, what is the probability of getting none right?`,
        h: R`Each guess is wrong with probability $\frac34$, independently.`,
        a: R`\left(\tfrac34\right)^{10} \approx 0.0563`,
        y: R`All 10 wrong: $\left(\frac34\right)^{10} \approx 0.056$. The number right is $X \sim B(10, 0.25)$, and this is $P(X = 0)$.` },
      f: [
        { n: 'The binomial distribution', f: R`P(X = \pa{r}) = \binom{\pb{n}}{\pa{r}}\,\pc{p}^{\pa{r}}(1 - \pc{p})^{\pb{n} - \pa{r}}`,
          p: [[R`r`, R`the number of successes`], [R`n`, R`the number of trials`], [R`p`, R`the probability of success in each trial`]],
          d: R`Any one order of $r$ successes and $n - r$ failures has probability $p^r(1 - p)^{n - r}$, because the trials are independent, and there are $\binom nr$ such orders.`,
          u: R`A fixed number of independent trials, each with two outcomes and the same probability of success.` },
        { n: 'At least r', f: R`P(X \ge \pa{r}) = 1 - P(X \le \pa{r} - 1)`,
          p: [[R`r`, R`the smallest number of successes you want`]],
          d: R`"At least $r$" and "at most $r - 1$" together cover every outcome, with no overlap.`,
          u: R`Using cumulative tables or a calculator, which give $P(X \le r)$. "More than 4" is $X \ge 5$, so $1 - P(X \le 4)$.` }
      ],
      s: { q: R`On average 15% of seeds fail to germinate. A packet holds 20 seeds. Find the probability that (a) exactly 3 fail, (b) at most 2 fail, (c) more than 4 fail.`,
        st: [[R`X \sim B(20, 0.15)`, R`$X$ is the number that fail: 20 independent seeds, each failing with probability 0.15.`],
          [R`P(X = 3) = \binom{20}{3}(0.15)^3(0.85)^{17} = 0.2428\ldots`, R`(a) The binomial formula, with $\binom{20}{3} = 1140$.`],
          [R`P(X \le 2) = 0.4049\ldots`, R`(b) A cumulative probability: add $P(X = 0)$, $P(X = 1)$ and $P(X = 2)$, or use the cumulative function.`],
          [R`P(X > 4) = 1 - P(X \le 4)`, R`(c) "More than 4" starts at 5.`],
          [R`= 1 - 0.8298\ldots = 0.1702\ldots`, R`Use the cumulative function for $P(X \le 4)$.`]],
        a: R`\text{(a) } 0.243 \quad \text{(b) } 0.405 \quad \text{(c) } 0.170` }
    },

    'ma-hyp': {
      tw: { q: R`A coin is tossed 10 times and lands heads 9 times. Is it biased? How likely would 9 or more heads be from a fair coin?`,
        h: R`Count the sequences with 9 or 10 heads, out of $2^{10} = 1024$.`,
        a: R`\tfrac{11}{1024} \approx 1.1\%`,
        y: R`There are $\binom{10}{9} + \binom{10}{10} = 11$ such sequences out of 1024. A fair coin does this only about 1% of the time, which is strong evidence against fairness, though not proof.` },
      tl: { q: R`Why do we judge a result like that with $P(X \ge 9)$ rather than $P(X = 9)$?`,
        h: R`With many trials, even the most likely single value is unlikely.`,
        a: R`\text{We need the result or anything more extreme}`,
        y: R`Any one exact value can be improbable: with 100 fair tosses, even $P(X = 50)$ is only 0.08. A test asks how likely a result at least this extreme would be if $H_0$ were true.` },
      f: [
        { n: 'The test decision', f: R`\text{reject } H_0 \text{ if } P(X \ge \pa{x} \text{ when } \pb{p = p_0}) < \pc{\alpha}`,
          p: [[R`x`, R`the observed value`], [R`p = p_0`, R`the null hypothesis, assumed true for the calculation`], [R`\alpha`, R`the significance level`]],
          d: R`Assume $H_0$. If a result this extreme or more would happen less often than $\alpha$, it is surprising enough to doubt $H_0$.`,
          u: R`One-tailed tests for a binomial proportion. For a lower tail use $P(X \le x)$; for a two-tailed test compare each tail with $\frac{\alpha}{2}$. Conclude in context and without certainty.` },
        { n: 'The critical value', f: R`P(X \ge \pa{c}) \le \pb{\alpha} < P(X \ge \pa{c} - 1)`,
          p: [[R`c`, R`the critical value: the smallest result that rejects $H_0$`], [R`\alpha`, R`the significance level`]],
          d: R`The critical region is as large as possible while its probability stays at or below $\alpha$. Its probability is the actual significance level of the test.`,
          u: R`Finding critical regions from cumulative tables.` }
      ],
      s: { q: R`A website claims that 30% of its visitors buy something. A manager suspects the proportion is lower. In a random sample of 25 visitors, 3 bought something. Test, at the 5% level of significance, whether there is evidence that the proportion is less than 30%.`,
        st: [[R`H_0: p = 0.3, \qquad H_1: p < 0.3`, R`The claim goes in $H_0$; the manager's suspicion of a lower proportion is $H_1$, so the test is one-tailed.`],
          [R`X \sim B(25, 0.3) \text{ under } H_0`, R`$X$ is the number in the sample who buy something.`],
          [R`P(X \le 3) = 0.0332\ldots`, R`The probability of the observed value or anything more extreme, which here means lower.`],
          [R`0.0332 < 0.05`, R`Compare with the significance level.`],
          [R`\text{reject } H_0`, R`There is sufficient evidence at the 5% level to suggest that fewer than 30% of visitors buy something.`]],
        a: R`P(X \le 3) = 0.0332 < 0.05: \ \text{reject } H_0` }
    }
  });
})();
