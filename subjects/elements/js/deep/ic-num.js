/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 Core · Number. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ic-types': {
      tw: { q: R`Two buses leave a bus station together at 8 a.m. One leaves every 12 minutes and the other every 18 minutes. When do they next leave together?`,
        h: R`List the times each bus leaves: 12, 24, 36, … minutes after 8 a.m., and 18, 36, … minutes after 8 a.m.`,
        a: R`36 \text{ minutes later, at 8.36 a.m.}`,
        y: R`They leave together at times that are multiples of both 12 and 18. The first one is the lowest common multiple, 36.` },
      tl: { q: R`Is 1 a prime number? Is 51 a prime number?`,
        h: R`A prime has exactly two factors. List the factors of each number.`,
        a: R`\text{Neither is prime}`,
        y: R`1 has only one factor, itself, so it is not prime. 51 looks prime, but $51 = 3 \times 17$, so it has the factors 1, 3, 17 and 51.` },
      f: [
        { n: 'Writing a number as a product of primes', f: R`\pa{72} = \pb{2^3} \times \pc{3^2}`,
          p: [[R`72`, R`the number you start with`], [R`2^3`, R`the prime 2, used three times: $2 \times 2 \times 2$`], [R`3^2`, R`the prime 3, used twice: $3 \times 3$`]],
          d: [[R`72 = 2 \times 36`, R`Divide by the smallest prime that works.`], [R`36 = 2 \times 18,\quad 18 = 2 \times 9`, R`Keep dividing by 2 while you can.`], [R`9 = 3 \times 3`, R`Then try 3, then 5, then 7, until only primes are left.`], [R`72 = 2 \times 2 \times 2 \times 3 \times 3 = 2^3 \times 3^2`, R`Collect the repeated primes as powers.`]],
          u: R`Whenever a question says "product of prime factors", and as the first step to an HCF or an LCM.` },
        { n: 'Counting a union', f: R`\pa{n(A \cup B)} = \pb{n(A) + n(B)} - \pc{n(A \cap B)}`,
          p: [[R`n(A \cup B)`, R`how many are in $A$ or $B$ or both`], [R`n(A) + n(B)`, R`the two sets counted separately`], [R`n(A \cap B)`, R`the overlap, which was counted twice, so take it away once`]],
          d: R`Everything in the overlap is in both circles, so adding $n(A)$ and $n(B)$ counts it twice. For $A = \{2, 4, 6\}$ and $B = \{3, 6\}$: $3 + 2 - 1 = 4$, and $A \cup B = \{2, 3, 4, 6\}$.`,
          u: R`Two-set Venn diagram questions. The number outside both circles is $n(\mathscr E) - n(A \cup B)$.` }
      ],
      s: { q: R`Find the highest common factor and the lowest common multiple of $60$ and $72$.`,
        st: [[R`60 = 2^2 \times 3 \times 5`, R`Write the first number as a product of primes: $60 \to 30 \to 15 \to 5$.`],
          [R`72 = 2^3 \times 3^2`, R`The same for the second number.`],
          [R`\text{HCF} = 2^2 \times 3 = 12`, R`The HCF uses only the primes in both numbers, each the fewer number of times: two 2s and one 3.`],
          [R`\text{LCM} = 2^3 \times 3^2 \times 5 = 360`, R`The LCM uses every prime that appears, each the greater number of times.`],
          [R`360 \div 60 = 6,\quad 360 \div 72 = 5`, R`Check: both numbers divide exactly into the LCM.`]],
        a: R`\text{HCF} = 12,\quad \text{LCM} = 360` }
    },

    'ic-fdp': {
      tw: { q: R`Without a calculator: which is bigger, $\frac58$ or $0.6$?`,
        h: R`What is $\frac18$ as a decimal?`,
        a: R`\tfrac58 = 0.625 > 0.6`,
        y: R`$\frac18 = 0.125$, so $\frac58 = 5 \times 0.125 = 0.625$, which is bigger than $0.6$. Writing everything as a decimal is the quickest way to compare.` },
      tl: { q: R`A student works out $1\frac12 \times 1\frac12$ as $1\frac14$. Is that right?`,
        h: R`$1\frac12$ is a bit more than 1. Write it as an improper fraction.`,
        a: R`2\tfrac14`,
        y: R`$1\frac12 = \frac32$, and $\frac32 \times \frac32 = \frac94 = 2\frac14$. Multiplying the whole numbers and the fractions separately misses the two "1 times a half" pieces.` },
      f: [
        { n: 'Dividing by a fraction', f: R`\pa{\dfrac ab} \div \pb{\dfrac cd} = \pa{\dfrac ab} \times \pc{\dfrac dc}`,
          p: [[R`\dfrac ab`, R`the first fraction stays as it is`], [R`\dfrac cd`, R`the fraction you divide by`], [R`\dfrac dc`, R`its reciprocal: the same fraction turned upside down`]],
          d: R`Dividing asks "how many of these fit?". $3 \div \frac12$ asks how many halves fit into 3, and the answer is 6, the same as $3 \times 2$. Turning $\frac cd$ upside down always gives the same answer as dividing by it.`,
          u: R`Every division by a fraction. Make mixed numbers improper first.` },
        { n: 'Fraction to percentage', f: R`\pa{\dfrac ab} = \pb{a \div b} = \pc{(a \div b) \times 100}\%`,
          p: [[R`\dfrac ab`, R`the fraction`], [R`a \div b`, R`the same amount as a decimal`], [R`(a \div b) \times 100`, R`the same amount as a percentage`]],
          d: R`Percent means "out of 100", so multiplying the decimal by 100 says how many hundredths there are: $\frac38 = 0.375 = 37.5\%$.`,
          u: R`Converting between the three forms and putting mixed lists of numbers in order.` }
      ],
      s: { q: R`Without a calculator, work out $2\tfrac12 \div 1\tfrac13$, giving your answer as a mixed number.`,
        st: [[R`2\tfrac12 = \tfrac52,\quad 1\tfrac13 = \tfrac43`, R`Make both mixed numbers improper: $2 \times 2 + 1 = 5$ and $1 \times 3 + 1 = 4$.`],
          [R`\tfrac52 \div \tfrac43 = \tfrac52 \times \tfrac34`, R`Divide by multiplying by the reciprocal of the second fraction.`],
          [R`= \tfrac{15}{8}`, R`Multiply the tops and multiply the bottoms.`],
          [R`= 1\tfrac78`, R`8 goes into 15 once with 7 left over.`]],
        a: R`1\tfrac78` }
    },

    'ic-stdform': {
      tw: { q: R`What is $2^{-3}$? A student says $-8$. Are they right?`,
        h: R`Look at the pattern $2^3 = 8$, $2^2 = 4$, $2^1 = 2$, $2^0 = 1$: each step down halves the answer.`,
        a: R`2^{-3} = \tfrac18`,
        y: R`Keep halving: $2^{-1} = \frac12$, $2^{-2} = \frac14$, $2^{-3} = \frac18$. A negative index means one over, not a negative number.` },
      tl: { q: R`Is $34 \times 10^5$ written in standard form?`,
        h: R`In standard form the first number must be at least 1 and less than 10.`,
        a: R`\text{No: } 3.4 \times 10^6`,
        y: R`34 is not less than 10. $34 = 3.4 \times 10$, so $34 \times 10^5 = 3.4 \times 10^1 \times 10^5 = 3.4 \times 10^6$.` },
      f: [
        { n: 'Multiplying powers of the same number', f: R`\pa{a^m} \times \pb{a^n} = a^{\pa{m} + \pb{n}}`,
          p: [[R`a^m`, R`$a$ multiplied by itself $m$ times`], [R`a^n`, R`$a$ multiplied by itself $n$ times`]],
          d: R`$2^3 \times 2^2 = (2 \times 2 \times 2) \times (2 \times 2)$, five 2s in a row, which is $2^5$. Dividing takes copies away, so $a^m \div a^n = a^{m-n}$; and $(a^m)^n$ is $n$ lots of $m$ copies, so $a^{mn}$.`,
          u: R`Simplifying products and quotients of powers of the same number, including zero and negative indices: $2^{-3} \times 2^4 = 2^1$.` },
        { n: 'Standard form', f: R`\pa{A} \times 10^{\pb{n}},\quad 1 \le \pa{A} < 10`,
          p: [[R`A`, R`a number from 1 up to, but not including, 10`], [R`n`, R`a whole number: positive for big numbers, negative for small ones`]],
          d: R`Multiplying by 10 moves every digit one place to the left. $45\,000 = 4.5 \times 10 \times 10 \times 10 \times 10 = 4.5 \times 10^4$, and $0.0063 = 6.3 \div 1000 = 6.3 \times 10^{-3}$.`,
          u: R`Very large and very small numbers, and calculator answers that come out in standard form.` }
      ],
      s: { q: R`Use a calculator to work out $(6.4 \times 10^5) \times (3.5 \times 10^{-2})$. Give your answer in standard form.`,
        st: [[R`6.4 \times 3.5 = 22.4`, R`Multiply the number parts.`],
          [R`10^5 \times 10^{-2} = 10^3`, R`Add the indices: $5 + (-2) = 3$.`],
          [R`22.4 \times 10^3`, R`This is the right value but not standard form, because 22.4 is not less than 10.`],
          [R`= 2.24 \times 10 \times 10^3 = 2.24 \times 10^4`, R`Write 22.4 as $2.24 \times 10$ and add one to the power.`]],
        a: R`2.24 \times 10^4` }
    },

    'ic-accuracy': {
      tw: { q: R`A pencil is 15 cm long, correct to the nearest centimetre. What is the shortest it could be? What is the longest?`,
        h: R`Which lengths round to 15 cm? Would 14.4 cm? Would 15.6 cm?`,
        a: R`14.5 \le l < 15.5`,
        y: R`Anything from 14.5 cm up to just under 15.5 cm rounds to 15 cm. 15.5 itself would round up to 16, so the upper bound 15.5 is not included.` },
      tl: { q: R`Roughly, what is $\dfrac{48.7 \times 3.1}{0.52}$? Try it without a calculator.`,
        h: R`Round each number to 1 significant figure first.`,
        a: R`\approx 300`,
        y: R`$\dfrac{50 \times 3}{0.5} = \dfrac{150}{0.5} = 300$. The exact answer is 290.3…, so the estimate is close. Dividing by a number less than 1 makes the answer bigger.` },
      f: [
        { n: 'Bounds of a rounded value', f: R`\pa{x} - \tfrac12\pb{u} \le \text{true value} < \pa{x} + \tfrac12\pb{u}`,
          p: [[R`x`, R`the rounded value you are given`], [R`u`, R`the unit it was rounded to: 1, 10, 0.1, 5, …`]],
          d: R`Rounding to the nearest $u$ sends every value to the closest multiple of $u$. The values that go to $x$ are those within half a unit of it. The halfway point above rounds up to the next value, so it is not included.`,
          u: R`Any "write down the upper and lower bound" question about one rounded measurement.` },
        { n: 'Rounding to significant figures', f: R`0.00\pa{48}\pb{1}6 \to 0.00\pa{48}`,
          p: [[R`48`, R`the significant figures you keep, counted from the first digit that is not zero`], [R`1`, R`the next digit: 5 or more rounds up, 4 or less does not`]],
          d: R`Zeros at the front only show where the point is, so they are not counted. Zeros needed to keep the size of a big number are kept: $72\,491 \to 72\,500$ to 3 significant figures.`,
          u: R`Whenever a question asks for significant figures, and to round every number to 1 significant figure when estimating.` }
      ],
      s: { q: R`(a) Estimate $\dfrac{19.6 + 41.2}{4.87}$ by rounding each number to 1 significant figure. (b) A length is 8.3 cm, correct to 1 decimal place. Write down its lower and upper bounds.`,
        st: [[R`19.6 \approx 20,\quad 41.2 \approx 40,\quad 4.87 \approx 5`, R`Round every number to 1 significant figure.`],
          [R`\dfrac{20 + 40}{5} = \dfrac{60}{5} = 12`, R`Work out the easy version in your head.`],
          [R`\tfrac12 \times 0.1 = 0.05`, R`1 decimal place means the unit is 0.1, so go half of 0.1 each way.`],
          [R`8.3 - 0.05 = 8.25,\quad 8.3 + 0.05 = 8.35`, R`The lower bound is included; the upper bound 8.35 is not, because it would round to 8.4.`]],
        a: R`\text{(a) } 12 \qquad \text{(b) } 8.25 \le l < 8.35` }
    },

    'ic-ratio': {
      tw: { q: R`Two friends share 60 dollars in the ratio $2 : 3$. How much does each get?`,
        h: R`How many equal parts are there altogether?`,
        a: R`24 \text{ and } 36`,
        y: R`$2 + 3 = 5$ parts, so each part is $60 \div 5 = 12$. The shares are $2 \times 12 = 24$ and $3 \times 12 = 36$, which add back to 60.` },
      tl: { q: R`A car travels 60 km at 30 km/h, then 60 km at 60 km/h. Is its average speed 45 km/h?`,
        h: R`Work out how long each part takes.`,
        a: R`\text{No: } 40 \text{ km/h}`,
        y: R`The first part takes 2 hours and the second 1 hour. Average speed $= \dfrac{\text{total distance}}{\text{total time}} = \dfrac{120}{3} = 40$ km/h. The car spends longer at the slower speed, so the average is not halfway.` },
      f: [
        { n: 'Sharing in a ratio', f: R`\text{one part} = \dfrac{\pa{\text{total}}}{\pb{a + b}},\quad \text{shares} = \pc{a} \times \text{one part},\ \pc{b} \times \text{one part}`,
          p: [[R`\text{total}`, R`the amount being shared`], [R`a + b`, R`how many equal parts there are altogether`], [R`a, b`, R`the numbers of parts each person gets`]],
          d: R`The ratio $a : b$ splits the total into $a + b$ equal parts. Find one part, then give out $a$ of them and $b$ of them.`,
          u: R`Sharing money or quantities in a ratio. If you are told the difference between shares instead of the total, the difference is $b - a$ parts.` },
        { n: 'Average speed', f: R`\pa{\text{speed}} = \dfrac{\pb{\text{distance}}}{\pc{\text{time}}}`,
          p: [[R`\text{speed}`, R`the average speed, e.g. in km/h`], [R`\text{distance}`, R`the total distance travelled`], [R`\text{time}`, R`the total time taken, in hours for km/h`]],
          d: R`Speed is a rate: distance covered for each unit of time. Rearranged, $\text{distance} = \text{speed} \times \text{time}$ and $\text{time} = \dfrac{\text{distance}}{\text{speed}}$.`,
          u: R`Every speed question. You must know this formula; change minutes to hours first (45 min $= 0.75$ h).` }
      ],
      s: { q: R`A cyclist rides 24 km at 16 km/h, then 18 km in 45 minutes. Find the average speed for the whole ride.`,
        st: [[R`24 \div 16 = 1.5 \text{ h}`, R`Time for the first part: distance divided by speed.`],
          [R`45 \text{ min} = 0.75 \text{ h}`, R`Change minutes to hours by dividing by 60.`],
          [R`24 + 18 = 42 \text{ km},\quad 1.5 + 0.75 = 2.25 \text{ h}`, R`Average speed needs the total distance and the total time.`],
          [R`42 \div 2.25 = 18.66\ldots \approx 18.7 \text{ km/h}`, R`Divide, then round the final answer only.`]],
        a: R`18.7 \text{ km/h}` }
    },

    'ic-percent': {
      tw: { q: R`A calculator gives a journey time of 3.25 hours. A student writes 3 hours 25 minutes. Is that right?`,
        h: R`What fraction of an hour is 0.25?`,
        a: R`3 \text{ h } 15 \text{ min}`,
        y: R`0.25 of an hour is a quarter of 60 minutes, which is 15 minutes. Decimal hours are not hours and minutes: multiply the decimal part by 60.` },
      tl: { q: R`A jacket costs 80 dollars. Its price goes up by 25%. What is the new price?`,
        h: R`Find 25% of 80 first, or multiply by 1.25.`,
        a: R`100`,
        y: R`25% of 80 is 20, so the new price is $80 + 20 = 100$. In one step: $80 \times 1.25 = 100$, because the new price is 125% of the old one.` },
      f: [
        { n: 'A percentage change as a multiplier', f: R`\pa{\text{new}} = \pb{\text{original}} \times \left(1 \pm \dfrac{\pc{r}}{100}\right)`,
          p: [[R`\text{new}`, R`the amount after the change`], [R`\text{original}`, R`the amount before: it is the 100%`], [R`r`, R`the percentage change: $+$ for an increase, $-$ for a decrease or discount`]],
          d: R`The original is 100%. A rise of $r\%$ makes it $(100 + r)\%$, which as a decimal is $1 + \frac{r}{100}$. A 15% discount leaves 85%, so multiply by 0.85.`,
          u: R`Increases, decreases, discounts and pay rises. Percentage profit or loss is $\dfrac{\text{change}}{\text{original}} \times 100$.` },
        { n: 'Simple interest', f: R`\pa{I} = \dfrac{\pb{P} \times \pc{R} \times \pd{T}}{100}`,
          p: [[R`I`, R`the interest earned`], [R`P`, R`the amount invested`], [R`R`, R`the rate, as a percentage per year`], [R`T`, R`the time in years`]],
          d: R`Each year pays $R\%$ of $P$, which is $\frac{P \times R}{100}$, the same every year; $T$ years pay $T$ times as much. This formula is not given in the exam.`,
          u: R`Simple interest only. Compound interest is paid on the interest too, so multiply by $1 + \frac{R}{100}$ once for every year: $P\left(1 + \frac{R}{100}\right)^T$.` }
      ],
      s: { q: R`&#36;2500 is invested for 2 years. Account A pays 3.2% per year simple interest. Account B pays 3% per year compound interest. Which account gives more interest, and by how much?`,
        st: [[R`I_A = \dfrac{2500 \times 3.2 \times 2}{100} = 160`, R`Simple interest: the same 80 dollars each year, for 2 years.`],
          [R`2500 \times 1.03^2 = 2652.25`, R`Compound interest: multiply by 1.03 once for each year.`],
          [R`I_B = 2652.25 - 2500 = 152.25`, R`The interest is the final value minus the amount invested.`],
          [R`160 - 152.25 = 7.75`, R`Compare the two amounts of interest.`]],
        a: R`\text{Account A, by } \$7.75` }
    }
  });
})();
