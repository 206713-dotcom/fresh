/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 Core · Statistics. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ic-averages': {
      tw: { q: R`The weekly wages, in hundreds of dollars, of 7 people in a shop are 18, 19, 21, 21, 23, 25 and 83. Which gives a fairer "typical" wage: the mean or the median?`,
        h: R`Work out both. How many of the wages are above the mean?`,
        a: R`\text{the median, } 21`,
        y: R`The mean is $\frac{210}{7} = 30$, pulled up by the one large wage of 83: six of the seven wages are below it. The median, the middle value, is 21, which is typical of most of the group. One extreme value hardly moves the median.` },
      tl: { q: R`10 students have 2 pets each and 5 students have 3 pets each. What is the mean number of pets per student?`,
        h: R`How many pets are there altogether, and how many students?`,
        a: R`\tfrac{35}{15} \approx 2.3`,
        y: R`$10 \times 2 + 5 \times 3 = 35$ pets shared among 15 students: $\frac{35}{15} = 2.33\ldots$ It is not $\frac{2 + 3}{2} = 2.5$, because that ignores how many students have each number of pets.` },
      f: [
        { n: 'The mean from a frequency table', f: R`\text{mean} = \dfrac{\text{sum of } (\pa{\text{value}} \times \pb{\text{frequency}})}{\text{sum of the } \pb{\text{frequencies}}}`,
          p: [[R`\text{value}`, R`each different value in the table`], [R`\text{frequency}`, R`how many times that value occurs`]],
          d: R`Each value appears as many times as its frequency, so value $\times$ frequency adds it up that many times. The top is the total of all the data and the bottom is how many data values there are.`,
          u: R`Any ungrouped frequency table. Divide by the total frequency, never by the number of columns.` },
        { n: 'The median and the range', f: R`\text{median} = \text{the } \dfrac{\pa{n} + 1}{2}\text{th value in order} \qquad \text{range} = \pb{\text{largest}} - \pc{\text{smallest}}`,
          p: [[R`n`, R`how many values there are`], [R`\text{largest}`, R`the biggest value`], [R`\text{smallest}`, R`the smallest value`]],
          d: R`With $n$ values in order, the middle one has as many values above it as below it; when $n$ is even, the median is halfway between the two middle values. The range measures how spread out the data are.`,
          u: R`Lists (put them in order first), stem-and-leaf diagrams and frequency tables (use running totals). The range is one number, not "3 to 9".` }
      ],
      s: { q: R`The table shows the shoe sizes of the 30 students in a class: size 4: 3 students; size 5: 7; size 6: 12; size 7: 6; size 8: 2. Find the mode, the median and the mean.`,
        st: [[R`\text{mode} = 6`, R`Size 6 has the highest frequency, 12. The mode is the size, not the frequency.`],
          [R`\text{median: halfway between the 15th and 16th values}`, R`There are 30 values, and $\frac{30 + 1}{2} = 15.5$.`],
          [R`\text{running totals: } 3,\ 10,\ 22,\ 28,\ 30`, R`The 11th to the 22nd values are all size 6, so the 15th and 16th are both 6.`],
          [R`4 \times 3 + 5 \times 7 + 6 \times 12 + 7 \times 6 + 8 \times 2 = 177`, R`Multiply each size by its frequency and add: the total of all 30 shoe sizes.`],
          [R`\text{mean} = \dfrac{177}{30} = 5.9`, R`Divide by the total frequency, 30.`]],
        a: R`\text{mode } 6, \ \text{median } 6, \ \text{mean } 5.9` }
    },

    'ic-charts': {
      tw: { q: R`In one pie chart the tea sector is $126^\circ$ out of 40 people. In another it is $120^\circ$ out of 60 people. Which survey had more people choosing tea?`,
        h: R`Turn each angle back into a number of people.`,
        a: R`\text{the second: } 20 > 14`,
        y: R`$\frac{126}{360} \times 40 = 14$ but $\frac{120}{360} \times 60 = 20$. A pie chart shows each group's share of its own total, so a smaller angle can stand for more people when the total is bigger.` },
      tl: { q: R`In a pie chart of 60 students, 15 chose football. What angle is the football sector?`,
        h: R`What fraction of the students chose football?`,
        a: R`90^\circ`,
        y: R`$\frac{15}{60} = \frac14$ of the students, so $\frac14$ of $360^\circ$, which is $90^\circ$. Each student gets $360 \div 60 = 6^\circ$, and $15 \times 6 = 90$.` },
      f: [
        { n: 'A pie chart angle', f: R`\pa{\text{angle}} = \dfrac{\pb{\text{frequency}}}{\pc{\text{total frequency}}} \times 360^\circ`,
          p: [[R`\text{angle}`, R`the angle of the sector at the centre`], [R`\text{frequency}`, R`how many are in this category`], [R`\text{total frequency}`, R`how many there are altogether`]],
          d: R`The whole circle, $360^\circ$, stands for everyone, so each category gets the same fraction of $360^\circ$ as its fraction of the data.`,
          u: R`Drawing a pie chart. To read one, reverse it: frequency $= \frac{\text{angle}}{360^\circ} \times$ total frequency. Check that the angles add up to $360^\circ$.` },
        { n: 'Reading a pictogram or a composite bar', f: R`\pa{\text{number}} = \pb{\text{symbols}} \times \pc{\text{value of one symbol}} \qquad \text{part of a bar} = \pd{\text{top}} - \text{bottom}`,
          p: [[R`\text{number}`, R`how many the row stands for`], [R`\text{symbols}`, R`the number of symbols in the row; half a symbol is $0.5$`], [R`\text{value of one symbol}`, R`what the key says one symbol stands for`], [R`\text{top}`, R`the reading at the top of that part of the stacked bar`]],
          d: R`A key tells you how many each symbol stands for. In a composite bar the parts are stacked, so each part starts where the one below it ends.`,
          u: R`Pictograms (always read the key) and composite bar charts (subtract the readings at the top and bottom of the part).` }
      ],
      s: { q: R`The masses, in kg, of 15 dogs are 23, 31, 18, 27, 35, 22, 19, 30, 28, 41, 26, 33, 24, 29, 37. Draw an ordered stem-and-leaf diagram with a key, then find the median and the range.`,
        st: [[R`\text{stems } 1, 2, 3, 4 \text{ (the tens)}`, R`The masses go from 18 to 41, so the stems are the tens digits 1 to 4.`],
          [R`1 \mid 8\ 9 \quad 2 \mid 2\ 3\ 4\ 6\ 7\ 8\ 9 \quad 3 \mid 0\ 1\ 3\ 5\ 7 \quad 4 \mid 1`, R`Write each units digit as a leaf beside its stem, in order from smallest to largest.`],
          [R`\text{Key: } 2 \mid 3 \text{ means } 23 \text{ kg}`, R`A key tells the reader how to read the diagram.`],
          [R`\text{median} = \text{the } \tfrac{15 + 1}{2} = 8\text{th value} = 28`, R`Count along the ordered leaves: 18, 19, 22, 23, 24, 26, 27, 28.`],
          [R`\text{range} = 41 - 18 = 23`, R`The largest value is the last leaf and the smallest is the first.`]],
        a: R`\text{median } 28 \text{ kg}, \ \text{range } 23 \text{ kg}` }
    },

    'ic-scatter': {
      tw: { q: R`Ice-cream sales and the number of people with sunburn both rise in the same weeks. Does eating ice cream cause sunburn?`,
        h: R`What else happens in those weeks?`,
        a: R`\text{No: sunny weather drives both}`,
        y: R`The two show positive correlation, but correlation does not prove that one causes the other. A third thing, hot sunny weather, makes both of them go up.` },
      tl: { q: R`On a scatter diagram, the points go down from left to right. What type of correlation is this?`,
        h: R`What happens to one value as the other increases?`,
        a: R`\text{negative}`,
        y: R`As one value increases, the other tends to decrease: that is negative correlation. Points going up from left to right show positive correlation, and no pattern shows zero correlation.` },
      f: [
        { n: 'Using a line of best fit', f: R`\pa{x} \;\longrightarrow\; \text{the line} \;\longrightarrow\; \pb{y}`,
          p: [[R`x`, R`the value you know, found on the horizontal axis`], [R`y`, R`the estimate, read from the vertical axis`]],
          d: R`The line sums up the trend of the points. Go up from the value of $x$ to the line, then across to the $y$-axis. To go the other way, start on the $y$-axis, go across to the line, then down. If you are given the equation of the line, substitute instead.`,
          u: R`Estimating a value inside the range of the data. Outside it (extrapolation) the trend may not continue, so the estimate is unreliable.` },
        { n: 'A good line of best fit', f: R`\text{one } \pa{\text{straight ruled line}}, \text{ across the } \pb{\text{whole data set}}, \text{ with } \pc{\text{points on both sides}}`,
          p: [[R`\text{straight ruled line}`, R`a single line drawn with a ruler, not joining the points dot to dot`], [R`\text{whole data set}`, R`it runs from the smallest to the largest $x$ value in the data`], [R`\text{points on both sides}`, R`roughly as many points above as below, all along the line`]],
          d: R`The line shows the general trend, so it should go through the middle of the points rather than through particular ones.`,
          u: R`Drawing a line by eye. Ignore a point that clearly does not follow the trend, and do not force the line through the origin.` }
      ],
      s: { q: R`The line of best fit for temperature, $x$ °C, and ice creams sold, $y$, is $y = 4x - 20$, for temperatures from 10 to 30 °C. (a) Estimate the sales at 25 °C. (b) Estimate the temperature when 60 ice creams are sold. (c) Why should the line not be used at 0 °C?`,
        st: [[R`y = 4 \times 25 - 20 = 80`, R`Substitute $x = 25$, which is inside the data, into the equation of the line.`],
          [R`4x - 20 = 60`, R`This time $y$ is known, so put $y = 60$.`],
          [R`4x = 80 \;\Rightarrow\; x = 20`, R`Add 20 to both sides, then divide by 4.`],
          [R`x = 0 \text{ is outside } 10 \text{ to } 30`, R`The trend may not continue outside the data; here it would even give $4 \times 0 - 20 = -20$ ice creams, which is impossible.`]],
        a: R`\text{(a) } 80 \quad \text{(b) } 20\ ^\circ\text{C} \quad \text{(c) outside the data}` }
    }
  });
})();
