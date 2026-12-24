/* Elements lecture: Probability and expected frequency (Cambridge IGCSE 0580, E8.1–E8.2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-prob",
 "viz": [
  "bars",
  {
   "v": [
    48,
    52,
    49,
    51,
    47,
    53
   ],
   "l": [
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "show": true,
   "yl": "frequency in 300 rolls"
  }
 ],
 "iv": {
  "0": [
   "line",
   {
    "a": 0,
    "b": 1,
    "step": 0.25,
    "m": [
     [
      "0",
      "impossible"
     ],
     [
      "0.5",
      "even chance"
     ],
     [
      "1",
      "certain"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to measure chance with numbers. And by the end, you'll be able to estimate a probability from an experiment, and predict how often something should happen. Here's a bit of history. In sixteen fifty four, the French mathematicians Blaise Pascal and Pierre de Fermat wrote letters to each other about a gambling problem: how to split the prize fairly when a game is stopped early. Those letters are often seen as the start of probability theory.",
 "ideas": [
  "So how do we measure how likely something is? On a scale from nought to one, like the one on the board. Nought means impossible, one means certain, and a half means an even chance. We write P of A for the probability of A, and P of A dash for the probability of not A. And here's a rule that saves a lot of work. Something either happens or it doesn't, so P of not A is one minus P of A, and if the chance of rain is nought point three, the chance of no rain is nought point seven.",
  "But what if you can't work the probability out in theory, like a drawing pin landing point up? Then you experiment. The relative frequency is the number of successes divided by the number of trials, and it estimates the probability. Have a look at the bars on the board, from three hundred rolls of a dice. They're close to equal, but not exactly. More trials give a better estimate, which is why a large experiment beats a small one.",
  "If you know the probability, you can predict how often something should happen. The expected frequency is the number of trials times the probability. Roll a fair dice three hundred times, and you'd expect about fifty sixes. But here's the important part. That's a long-run average, not a promise. You might get forty six, or fifty five, and that's perfectly normal.",
  "When all the outcomes are equally likely, you can just count. The probability is the number of outcomes you want, divided by the total number of outcomes. A bag with five red, three blue and two green counters has ten counters, so P of red is five tenths, a half. The information might come from a table, a list or a Venn diagram. Give the answer as a fraction, a decimal or a percentage, but never as a ratio.",
  "What do fair, biased and random actually mean? A fair dice gives every number the same chance. A biased one doesn't, perhaps because it's weighted. Random means every outcome, or every person in a group, has the same chance of being picked. So how can you tell if a dice is biased? Roll it many times, and if one number's relative frequency stays far from one sixth, that's evidence of bias."
 ],
 "examples": [
  {
   "q": "A bag has $5$ red, $3$ blue and $2$ green counters. One is taken at random. Find the probability that it is not red.",
   "steps": [
    "P(\\text{red}) = \\tfrac{5}{10} = \\tfrac12",
    "P(\\text{not red}) = 1 - \\tfrac12 = \\tfrac12"
   ],
   "a": "\\tfrac12"
  },
  {
   "q": "A spinner landed on blue $34$ times in $200$ spins. Estimate the probability of blue, and the number of blues expected in $500$ spins.",
   "steps": [
    "\\text{relative frequency} = \\tfrac{34}{200} = 0.17",
    "\\text{expected} = 500 \\times 0.17 = 85"
   ],
   "a": "0.17,\\ 85"
  },
  {
   "q": "Two fair dice are rolled. Find the probability that the total is $8$.",
   "steps": [
    "36 \\text{ equally likely outcomes}",
    "(2,6),\\ (3,5),\\ (4,4),\\ (5,3),\\ (6,2): \\ 5 \\text{ outcomes}",
    "P = \\tfrac{5}{36}"
   ],
   "a": "\\tfrac{5}{36}"
  },
  {
   "q": "The probability that a bus is late is $0.15$. Find the probability that it is not late, and the number of times it is expected to be late in $40$ journeys.",
   "steps": [
    "P(\\text{not late}) = 1 - 0.15 = 0.85",
    "\\text{expected} = 40 \\times 0.15 = 6"
   ],
   "a": "0.85 \\text{ and } 6",
   "say": [
    "The bus is either late or not, so the probability it's not late is one minus nought point one five, which is nought point eight five.",
    "In forty journeys you'd expect forty times nought point one five, which is six late buses."
   ]
  },
  {
   "q": "A spinner has four equal sections. In $200$ spins it lands on red $80$ times. Is there evidence that the spinner is biased?",
   "steps": [
    "\\text{fair: } P(\\text{red}) = \\tfrac14,\\ \\text{expected } 200 \\times \\tfrac14 = 50",
    "\\text{relative frequency} = \\tfrac{80}{200} = 0.4",
    "0.4 \\text{ is far from } 0.25 \\text{ over many spins}"
   ],
   "a": "\\text{yes, it seems biased towards red}",
   "say": [
    "If it were fair, red would come up a quarter of the time, about fifty times in two hundred spins.",
    "The relative frequency of red is eighty out of two hundred, nought point four.",
    "That's far above a quarter, over a large number of spins, so it looks biased towards red."
   ]
  }
 ]
});
