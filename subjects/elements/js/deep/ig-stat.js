/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 · Statistics. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ig-averages': {
      tw: { q: R`Five friends earn 20, 22, 25, 26 and 400 thousand a year. Which gives a fairer "typical" salary: the mean or the median?`,
        h: R`Work out both.`,
        a: R`\text{the median, } 25`,
        y: R`The mean is $\frac{493}{5} = 98.6$, dragged up by the one huge salary. The median, the middle value, is 25, which is typical of four of the five. One extreme value does not move the median.` },
      tl: { q: R`10 people have 2 pets each and 5 people have 3 pets each. What is the mean number of pets per person?`,
        h: R`How many pets are there altogether, and how many people?`,
        a: R`\tfrac{35}{15} \approx 2.33`,
        y: R`$10 \times 2 + 5 \times 3 = 35$ pets among 15 people: $\frac{35}{15} \approx 2.33$. That is $\frac{\sum fx}{\sum f}$. It is not $\frac{2 + 3}{2} = 2.5$, which ignores how many people have each number.` },
      f: [
        { n: 'The mean of a frequency table', f: R`\bar x = \dfrac{\sum \pa{f}\pb{x}}{\sum \pa{f}}`,
          p: [[R`f`, R`the frequency: how many times each value occurs`], [R`x`, R`the value, or the class midpoint for grouped data`]],
          d: R`$fx$ counts each value as many times as it occurs, so $\sum fx$ is the total of all the data; dividing by $\sum f$ shares it out equally.`,
          u: R`Frequency tables. For grouped data use the midpoints, so the mean is only an estimate.` },
        { n: 'The interquartile range', f: R`\text{IQR} = \pa{Q_3} - \pb{Q_1}`,
          p: [[R`Q_3`, R`the upper quartile: three quarters of the way through the ordered data`], [R`Q_1`, R`the lower quartile: a quarter of the way through`]],
          d: R`It is the range of the middle half of the data, so extreme values at either end do not affect it.`,
          u: R`Comparing how spread out two sets of data are, especially with outliers. Pair it with the median.` }
      ],
      s: { q: R`The lengths, in cm, of 40 leaves are grouped: $0 < l \le 4$: 6 leaves; $4 < l \le 8$: 15; $8 < l \le 12$: 12; $12 < l \le 16$: 7. Calculate an estimate of the mean length.`,
        st: [[R`\text{midpoints: } 2,\ 6,\ 10,\ 14`, R`Each class is represented by its midpoint, halfway between its boundaries.`],
          [R`\sum fx = 6 \times 2 + 15 \times 6 + 12 \times 10 + 7 \times 14`, R`Multiply each midpoint by its frequency.`],
          [R`= 12 + 90 + 120 + 98 = 320`, R`An estimate of the total length of all the leaves.`],
          [R`\sum f = 6 + 15 + 12 + 7 = 40`, R`The number of leaves.`],
          [R`\bar x \approx \dfrac{320}{40} = 8`, R`It is an estimate, because the midpoints stand in for the real lengths.`]],
        a: R`8\ \text{cm (an estimate)}` }
    },

    'ig-charts': {
      tw: { q: R`Ice-cream sales and cases of sunburn both rise in the same weeks. Does eating ice cream cause sunburn?`,
        h: R`What else happens in those weeks?`,
        a: R`\text{No: hot, sunny weather drives both}`,
        y: R`The two are positively correlated, but correlation does not show that one causes the other. A third thing, sunny weather, makes both go up.` },
      tl: { q: R`In a pie chart of 60 students, 15 chose football. What angle is the football sector?`,
        h: R`What fraction of the students chose football?`,
        a: R`90^\circ`,
        y: R`$\frac{15}{60} = \frac14$ of the students, so $\frac14$ of $360^\circ$, which is $90^\circ$.` },
      f: [
        { n: 'A pie chart angle', f: R`\pa{\text{angle}} = \dfrac{\pb{\text{frequency}}}{\pc{\text{total}}} \times 360^\circ`,
          p: [[R`\text{angle}`, R`the angle of the sector at the centre`], [R`\text{frequency}`, R`how many are in this category`], [R`\text{total}`, R`how many there are altogether`]],
          d: R`Each category's share of the circle matches its share of the data.`,
          u: R`Drawing pie charts. To read one, reverse it: frequency $= \frac{\text{angle}}{360^\circ} \times$ total.` },
        { n: 'A line of best fit', f: R`y = \pa{m}x + \pb{c}`,
          p: [[R`m`, R`the gradient: how much $y$ changes, on average, when $x$ goes up by 1`], [R`c`, R`where the line crosses the $y$-axis`]],
          d: R`A straight line through the middle of the points sums up the trend; its gradient is positive for positive correlation and negative for negative correlation.`,
          u: R`Estimating a value inside the range of the data. Outside it (extrapolation), the trend may not continue.` }
      ],
      s: { q: R`72 people chose their favourite fruit: apples 18, bananas 24, grapes 12, oranges 18. (a) Find the angle for each fruit in a pie chart. (b) In another pie chart, bananas have an angle of $150^\circ$ out of 96 people. How many chose bananas?`,
        st: [[R`\dfrac{360^\circ}{72} = 5^\circ \text{ per person}`, R`Share the full circle among the 72 people.`],
          [R`\text{apples } 18 \times 5 = 90^\circ, \quad \text{bananas } 24 \times 5 = 120^\circ`, R`Multiply each frequency by $5^\circ$.`],
          [R`\text{grapes } 12 \times 5 = 60^\circ, \quad \text{oranges } 18 \times 5 = 90^\circ`, R`Check: $90 + 120 + 60 + 90 = 360$.`],
          [R`\dfrac{150}{360} \times 96 = 40`, R`(b) Reverse it: the fraction of the circle times the total.`]],
        a: R`\text{(a) } 90^\circ, \ 120^\circ, \ 60^\circ, \ 90^\circ \qquad \text{(b) } 40` }
    },

    'ig-cumfreq': {
      tw: { q: R`In a race of 80 runners, how many finish faster than the median time? How many faster than the lower quartile?`,
        h: R`The median splits the runners in half, and the quartiles into quarters.`,
        a: R`40 \text{ and } 20`,
        y: R`The median is the time of the runner halfway through the field, so 40 runners are faster. The lower quartile is a quarter of the way through: 20 runners. On a cumulative frequency graph you read across at $\frac n2$ and $\frac n4$.` },
      tl: { q: R`A cumulative frequency table shows that 35 of 50 students scored 40 marks or fewer. How many scored more than 40?`,
        h: R`Cumulative means "up to and including".`,
        a: R`15`,
        y: R`The cumulative frequency counts everyone up to that mark: 35 scored at most 40. The rest, $50 - 35 = 15$, scored more.` },
      f: [
        { n: 'Reading a cumulative frequency curve', f: R`\text{median at } \tfrac{\pa{n}}{2}, \qquad \pb{Q_1} \text{ at } \tfrac{\pa{n}}{4}, \qquad \pc{Q_3} \text{ at } \tfrac{3\pa{n}}{4}`,
          p: [[R`n`, R`the total frequency: the top of the curve`], [R`Q_1`, R`the lower quartile`], [R`Q_3`, R`the upper quartile`]],
          d: R`The height of the curve at each value counts how many data lie at or below it, so read across at the right fraction of $n$ and down to the value.`,
          u: R`The median, quartiles, interquartile range and percentiles of grouped data. The $p$th percentile is at $\frac{p}{100}n$.` }
      ],
      s: { q: R`The masses of 120 apples: 12 weigh 100 g or less, 40 weigh 120 g or less, 84 weigh 140 g or less, 110 weigh 160 g or less, and all 120 weigh 180 g or less. (a) Estimate the median mass. (b) How many apples weigh more than 140 g?`,
        st: [[R`\tfrac n2 = \tfrac{120}{2} = 60`, R`The median is the 60th apple.`],
          [R`40 < 60 \le 84`, R`The cumulative frequency passes 60 in the class from 120 g to 140 g.`],
          [R`120 + \dfrac{60 - 40}{84 - 40} \times 20 = 129.1\ldots`, R`The 20 apples needed after the 40th are $\frac{20}{44}$ of the way through a class 20 g wide. A curve drawn through the points gives about the same reading.`],
          [R`120 - 84 = 36`, R`84 apples weigh 140 g or less, so the rest weigh more.`]],
        a: R`\text{(a) about } 129\ \text{g} \qquad \text{(b) } 36` }
    },

    'ig-histo': {
      tw: { q: R`Two bars of a histogram are the same height, but one is twice as wide. Which class holds more data?`,
        h: R`In a histogram, what does the area of a bar show?`,
        a: R`\text{the wider one: twice as many}`,
        y: R`In a histogram the area of a bar is the frequency. The same height and twice the width means twice the area, so twice the frequency.` },
      tl: { q: R`A class from 10 to 30 seconds contains 40 people. How tall should its bar be in a histogram?`,
        h: R`Height = frequency ÷ class width.`,
        a: R`2`,
        y: R`The class is 20 seconds wide, so the frequency density is $\frac{40}{20} = 2$ people per second. The bar's area, $20 \times 2 = 40$, is the frequency.` },
      f: [
        { n: 'Frequency density', f: R`\pa{\text{frequency density}} = \dfrac{\pb{\text{frequency}}}{\pc{\text{class width}}}`,
          p: [[R`\text{frequency density}`, R`the height of the bar`], [R`\text{frequency}`, R`how many are in the class`], [R`\text{class width}`, R`the upper boundary minus the lower`]],
          d: R`Dividing by the width gives the frequency per unit, so wide classes do not look bigger than they are. Then width × height = frequency: the area is the frequency.`,
          u: R`Histograms with unequal class widths. To find a frequency from a histogram, multiply the bar's height by its width.` }
      ],
      s: { q: R`The times taken, in seconds, to finish a puzzle: $0 < t \le 10$: 8 people; $10 < t \le 15$: 12; $15 < t \le 20$: 15; $20 < t \le 40$: 10. (a) Find the frequency density of each class. (b) Estimate how many people took more than 30 seconds.`,
        st: [[R`\text{widths: } 10,\ 5,\ 5,\ 20`, R`Each width is the upper boundary minus the lower.`],
          [R`\tfrac{8}{10} = 0.8, \quad \tfrac{12}{5} = 2.4, \quad \tfrac{15}{5} = 3, \quad \tfrac{10}{20} = 0.5`, R`Frequency divided by width: these are the heights of the bars.`],
          [R`30 < t \le 40 \text{ is half of the class } 20 < t \le 40`, R`(b) Only part of the last class is more than 30 seconds.`],
          [R`\tfrac12 \times 10 = 5`, R`Assume the times are spread evenly through the class: half the area is half the frequency.`]],
        a: R`\text{(a) } 0.8,\ 2.4,\ 3,\ 0.5 \qquad \text{(b) about } 5` }
    }
  });
})();
