/* Elements — Think first, Formulas taken apart and Solved in full: IGCSE 0580 Core · Probability. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'ic-prob': {
      tw: { q: R`A fair coin lands on heads 6 times in a row. Is the next throw more likely to be tails?`,
        h: R`Does the coin remember what happened before?`,
        a: R`\text{No: it is still } \tfrac12`,
        y: R`The coin has no memory, so heads and tails stay equally likely on every throw: the probability of tails is still $\frac12$. Six heads in a row is unusual, but it does not change the next throw.` },
      tl: { q: R`A bag has 3 red and 7 blue counters. One is taken at random. What is the probability that it is not red?`,
        h: R`How many counters are not red, out of how many altogether?`,
        a: R`\tfrac{7}{10}`,
        y: R`7 of the 10 counters are not red, so the probability is $\frac{7}{10}$. You can also work it out as $1 - \frac{3}{10} = \frac{7}{10}$: an event and "not the event" always add up to 1.` },
      f: [
        { n: 'Probability with equally likely outcomes', f: R`\pa{\text{probability}} = \dfrac{\pb{\text{number of outcomes you want}}}{\pc{\text{total number of outcomes}}}`,
          p: [[R`\text{probability}`, R`how likely the event is, from $0$ (impossible) to $1$ (certain)`], [R`\text{number of outcomes you want}`, R`how many of the outcomes give the event`], [R`\text{total number of outcomes}`, R`how many outcomes there are altogether, all equally likely`]],
          d: R`If every outcome is equally likely, each one has the same share of the probability, so the event gets the fraction of outcomes that belong to it.`,
          u: R`Counters in a bag, cards, fair dice and fair spinners. Give the answer as a fraction, a decimal or a percentage.` },
        { n: 'The probability that an event does not happen', f: R`\text{probability of not } \pa{A} = 1 - \text{probability of } \pa{A}`,
          p: [[R`A`, R`any event, such as "the counter is blue"`]],
          d: R`Either $A$ happens or it does not, and one of the two is certain, so their probabilities add up to 1.`,
          u: R`Whenever "not $A$" is asked for, or is easier to find. If the probability of blue is $0.8$, the probability of not blue is $0.2$.` },
        { n: 'Relative and expected frequency', f: R`\pa{\text{relative frequency}} = \dfrac{\pb{\text{successes}}}{\pc{\text{trials}}} \qquad \pd{\text{expected frequency}} = \pc{\text{trials}} \times \text{probability}`,
          p: [[R`\text{relative frequency}`, R`an estimate of the probability from an experiment`], [R`\text{successes}`, R`how many times the event happened`], [R`\text{trials}`, R`how many times the experiment was done`], [R`\text{expected frequency}`, R`how many times you expect the event in that many trials`]],
          d: R`An event with probability $\frac14$ should happen in about a quarter of the trials. Turned round, the fraction of trials in which it did happen estimates its probability.`,
          u: R`Experiments with a spinner or a dice that may be biased, and estimating how many in a population. More trials give a better estimate.` }
      ],
      s: { q: R`A spinner can land on red, blue, green or yellow. The probability of red is $0.3$ and of blue is $0.25$. Green and yellow are equally likely. (a) Find the probability of green. (b) The spinner is spun 200 times. How many times would you expect it to land on red? (c) Is the spinner fair?`,
        st: [[R`0.3 + 0.25 + x + x = 1`, R`The probabilities of all the possible outcomes add up to 1. Call the probability of green $x$; yellow is also $x$.`],
          [R`2x = 1 - 0.55 = 0.45`, R`Take the known probabilities from 1.`],
          [R`x = 0.225`, R`Divide by 2.`],
          [R`200 \times 0.3 = 60`, R`Expected frequency is the number of trials times the probability.`],
          [R`\text{not fair}`, R`A fair four-colour spinner would give each colour $0.25$; these probabilities are not all equal, so the spinner is biased.`]],
        a: R`\text{(a) } 0.225 \quad \text{(b) } 60 \quad \text{(c) no}` }
    },

    'ic-combined': {
      tw: { q: R`Two fair coins are thrown. Is the probability of one head and one tail $\frac13$ (the outcomes are two heads, two tails, or one of each)?`,
        h: R`List the outcomes for the first coin and the second coin separately.`,
        a: R`\text{No: it is } \tfrac12`,
        y: R`There are four equally likely outcomes: HH, HT, TH and TT. Two of them give one of each, so the probability is $\frac24 = \frac12$. "One of each" happens in two ways, which is why a sample space diagram lists every order.` },
      tl: { q: R`A bag has 3 red and 2 blue counters. A counter is taken and put back, then a second counter is taken. What is the probability that both are red?`,
        h: R`What is the probability of red each time? Does putting the counter back change it?`,
        a: R`\tfrac{9}{25}`,
        y: R`Each time the probability of red is $\frac35$, because the counter is replaced. Both red is $\frac35 \times \frac35 = \frac{9}{25}$: multiply along the branches of the tree diagram.` },
      f: [
        { n: 'Probability from a sample space diagram or a Venn diagram', f: R`\pa{\text{probability}} = \dfrac{\pb{\text{outcomes (or people) you want}}}{\pc{\text{total in the diagram}}}`,
          p: [[R`\text{probability}`, R`the chance of the combined event`], [R`\text{outcomes (or people) you want}`, R`count the cells of the sample space, or add the numbers in the regions of the Venn diagram`], [R`\text{total in the diagram}`, R`all the cells, or all the numbers in the Venn diagram, including the one outside both circles`]],
          d: R`A sample space diagram lists every equally likely outcome of two events, so the single-event rule still works: count and divide. A Venn diagram counts people, and choosing one at random gives each person the same chance.`,
          u: R`Two dice, two spinners, a coin and a dice; and two-set Venn diagrams.` },
        { n: 'Along the branches of a tree diagram', f: R`\text{probability of } \pa{A} \text{ then } \pb{B} = \text{probability of } \pa{A} \times \text{probability of } \pb{B}`,
          p: [[R`A`, R`the outcome on the first branch`], [R`B`, R`the outcome on the second branch`]],
          d: R`$A$ happens in a fraction of all cases, and with replacement $B$ then happens in the same fraction of those as always, so both happen in the product of the two fractions.`,
          u: R`Moving along a route on a tree diagram. To combine different routes that give the same result, add their probabilities.` }
      ],
      s: { q: R`A bag contains 5 red, 3 green and 2 yellow sweets. A sweet is taken at random, its colour is recorded and it is put back. A second sweet is then taken. Find the probability that (a) both are green, (b) both are the same colour, (c) they are different colours.`,
        st: [[R`\tfrac{3}{10} \times \tfrac{3}{10} = \tfrac{9}{100}`, R`Green then green: multiply along the branches. The sweet is replaced, so the second probability is still $\frac{3}{10}$.`],
          [R`\tfrac{5}{10} \times \tfrac{5}{10} = \tfrac{25}{100}, \quad \tfrac{2}{10} \times \tfrac{2}{10} = \tfrac{4}{100}`, R`The other two ways to get the same colour: both red and both yellow.`],
          [R`\tfrac{25}{100} + \tfrac{9}{100} + \tfrac{4}{100} = \tfrac{38}{100} = \tfrac{19}{50}`, R`These routes cannot happen together, so add them.`],
          [R`1 - \tfrac{19}{50} = \tfrac{31}{50}`, R`Two sweets are either the same colour or different colours, so the two probabilities add up to 1.`]],
        a: R`\text{(a) } \tfrac{9}{100} \quad \text{(b) } \tfrac{19}{50} \quad \text{(c) } \tfrac{31}{50}` }
    }
  });
})();
