/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 · Probability. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ig-prob': {
      tw: { q: R`A fair coin lands heads 7 times in a row. Is the next throw more likely to be tails?`,
        h: R`Does the coin remember what happened before?`,
        a: R`\text{No: still } \tfrac12`,
        y: R`Each throw is independent: the coin has no memory, so heads and tails stay equally likely. Seven heads in a row is unusual, but it does not change the next throw.` },
      tl: { q: R`A fair dice is rolled 300 times. About how many sixes would you expect?`,
        h: R`What fraction of the rolls should be sixes?`,
        a: R`50`,
        y: R`$P(6) = \frac16$, and $\frac16$ of 300 is 50. That is the expected frequency $n \times P$; the real count will usually be close to 50 but not exactly 50.` },
      f: [
        { n: 'Expected frequency', f: R`\pa{\text{expected frequency}} = \pb{n} \times \pc{P(A)}`,
          p: [[R`\text{expected frequency}`, R`how many times you expect $A$ in the long run`], [R`n`, R`the number of trials`], [R`P(A)`, R`the probability of $A$ in each trial`]],
          d: R`If $A$ happens with probability $P(A)$, then over many trials it happens in about that fraction of them.`,
          u: R`Predicting how often something will happen. The real number will vary around it.` },
        { n: 'Relative frequency', f: R`\pa{\text{relative frequency}} = \dfrac{\pb{\text{number of successes}}}{\pc{\text{number of trials}}}`,
          p: [[R`\text{relative frequency}`, R`an estimate of the probability`], [R`\text{number of successes}`, R`how many times the event happened`], [R`\text{number of trials}`, R`how many times the experiment was done`]],
          d: R`It is the fraction of trials in which the event happened. As the number of trials grows, it settles towards the true probability.`,
          u: R`Estimating a probability from an experiment, for example with a dice that may be biased. More trials give a better estimate.` },
        { n: 'The probability of not happening', f: R`P(\text{not } \pa{A}) = 1 - P(\pa{A})`,
          p: [[R`A`, R`any event`]],
          d: R`Either $A$ happens or it does not, so the two probabilities add to 1.`,
          u: R`Whenever "not $A$" is easier to count. "At least one" is $1 - P(\text{none})$.` }
      ],
      s: { q: R`A spinner has four colours. $P(\text{red}) = 0.3$, $P(\text{blue}) = 0.25$, $P(\text{green}) = x$ and $P(\text{yellow}) = 2x$. (a) Find $x$. (b) The spinner is spun 200 times. How many times would you expect it to land on yellow?`,
        st: [[R`0.3 + 0.25 + x + 2x = 1`, R`The probabilities of all the possible outcomes add to 1.`],
          [R`3x = 1 - 0.55 = 0.45 \;\Rightarrow\; x = 0.15`, R`Collect the $x$ terms and solve.`],
          [R`P(\text{yellow}) = 2x = 0.3`, R`Yellow is $2x$.`],
          [R`200 \times 0.3 = 60`, R`Expected frequency is the number of trials times the probability.`]],
        a: R`\text{(a) } x = 0.15 \qquad \text{(b) } 60` }
    },

    'ig-combined': {
      tw: { q: R`You flip a coin and roll a dice. What is the probability of getting a head and a six?`,
        h: R`How many equally likely pairs of outcomes are there?`,
        a: R`\tfrac{1}{12}`,
        y: R`There are $2 \times 6 = 12$ equally likely pairs, and only one is (head, six). The events are independent, so you can also multiply: $\frac12 \times \frac16 = \frac{1}{12}$.` },
      tl: { q: R`A bag has 5 red and 3 blue sweets. You take one and eat it, then take another. If the first was red, what is the probability that the second is red?`,
        h: R`How many sweets are left, and how many of them are red?`,
        a: R`\tfrac47`,
        y: R`After a red one is eaten there are 7 sweets left, 4 of them red, so the probability is $\frac47$. Without replacement, the second probability depends on the first.` },
      f: [
        { n: 'And: multiply', f: R`P(\pa{A} \text{ and } \pb{B}) = P(\pa{A}) \times P(\pb{B})`,
          p: [[R`A`, R`the first event`], [R`B`, R`the second event, independent of the first`]],
          d: R`$A$ happens in a fraction $P(A)$ of all cases, and $B$ happens in a fraction $P(B)$ of those, so both happen in $P(A) \times P(B)$ of all cases.`,
          u: R`Independent events, and moving along the branches of a tree diagram. Without replacement, use the changed second probability.` },
        { n: 'Or: add', f: R`P(\pa{A} \text{ or } \pb{B}) = P(\pa{A}) + P(\pb{B})`,
          p: [[R`A`, R`one outcome`], [R`B`, R`another outcome that cannot happen at the same time`]],
          d: R`Mutually exclusive outcomes do not overlap, so their probabilities simply add.`,
          u: R`Adding the branches of a tree diagram that give the same result.` }
      ],
      s: { q: R`A bag has 5 red and 3 blue counters. Two are taken at random without replacement. Find the probability that (a) both are red, (b) they are different colours, (c) at least one is blue.`,
        st: [[R`P(RR) = \tfrac58 \times \tfrac47 = \tfrac{20}{56} = \tfrac{5}{14}`, R`Multiply along the branches. After one red is taken, 4 of the 7 left are red.`],
          [R`P(RB) = \tfrac58 \times \tfrac37 = \tfrac{15}{56}`, R`Red first, then blue.`],
          [R`P(BR) = \tfrac38 \times \tfrac57 = \tfrac{15}{56}`, R`Blue first, then red: a different branch with the same probability.`],
          [R`P(\text{different}) = \tfrac{15}{56} + \tfrac{15}{56} = \tfrac{30}{56} = \tfrac{15}{28}`, R`The two branches cannot both happen, so add them.`],
          [R`P(\text{at least one blue}) = 1 - P(RR) = 1 - \tfrac{5}{14} = \tfrac{9}{14}`, R`The opposite of "at least one blue" is "both red".`]],
        a: R`\text{(a) } \tfrac{5}{14} \quad \text{(b) } \tfrac{15}{28} \quad \text{(c) } \tfrac{9}{14}` }
    },

    'ig-condprob': {
      tw: { q: R`In a class of 30, 12 play chess, and 5 of those 12 also play go. A chess player is picked at random. What is the probability that they play go?`,
        h: R`Now that you know they play chess, which students matter?`,
        a: R`\tfrac{5}{12}`,
        y: R`Once we know the student plays chess, only the 12 chess players count, and 5 of them play go: $\frac{5}{12}$. A conditional probability shrinks the bottom of the fraction to the group you are told about.` },
      tl: { q: R`Of 100 people, 10 have a cold, and 8 of those 10 have a sore throat. Of the 90 without a cold, 18 have a sore throat. Someone has a sore throat. How likely is it that they have a cold?`,
        h: R`How many people have a sore throat altogether?`,
        a: R`\tfrac{8}{26} = \tfrac{4}{13}`,
        y: R`$8 + 18 = 26$ people have a sore throat, and 8 of them have a cold: $\frac{8}{26} \approx 0.31$. It is not $\frac{8}{10}$, which is the chance of a sore throat given a cold, a different question.` },
      f: [
        { n: 'Conditional probability from counts', f: R`P(\pa{A} \text{ given } \pb{B}) = \dfrac{\pc{n(A \cap B)}}{\pb{n(B)}}`,
          p: [[R`A`, R`the event you are asked about`], [R`B`, R`the event you are told has happened: it goes on the bottom`], [R`n(A \cap B)`, R`how many are in both`]],
          d: R`Being told that $B$ has happened shrinks everything to $B$. The fraction of $B$ that is also in $A$ is the probability.`,
          u: R`Two-way tables, Venn diagrams with numbers, and frequency trees. The group after "given" always goes on the bottom.` }
      ],
      s: { q: R`60 students were asked how they travel to school. 30 are in Year 10 and 30 in Year 11. 14 of the Year 10 students and 10 of the Year 11 students walk; the rest take the bus. A student is chosen at random. Find (a) $P(\text{walks})$, (b) $P(\text{walks given Year 11})$, (c) $P(\text{Year 11 given walks})$.`,
        st: [[R`n(\text{walk}) = 14 + 10 = 24`, R`Count the walkers in both years.`],
          [R`P(\text{walk}) = \tfrac{24}{60} = \tfrac25`, R`Out of all 60 students.`],
          [R`P(\text{walk given Year 11}) = \tfrac{10}{30} = \tfrac13`, R`Given Year 11, only the 30 Year 11 students count, and 10 of them walk.`],
          [R`P(\text{Year 11 given walk}) = \tfrac{10}{24} = \tfrac{5}{12}`, R`Given that the student walks, only the 24 walkers count, and 10 of them are in Year 11. Swapping the condition changes the bottom.`]],
        a: R`\text{(a) } \tfrac25 \quad \text{(b) } \tfrac13 \quad \text{(c) } \tfrac{5}{12}` }
    }
  });
})();
