/* Elements lecture: Probability and expected frequency (Cambridge IGCSE 0580 Core, C8.1–C8.2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-prob",
 "viz": [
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
  ],
  "1": [
   "frac",
   {
    "n": 3,
    "d": 10
   }
  ],
  "2": [
   "frac",
   {
    "n": 8,
    "d": 10
   }
  ],
  "3": [
   "bars",
   {
    "v": [
     8,
     11,
     9,
     22
    ],
    "l": [
     1,
     2,
     3,
     4
    ],
    "show": true,
    "hl": 3,
    "yl": "frequency in 50 spins"
   }
  ],
  "4": [
   "bars",
   {
    "v": [
     20,
     20,
     20,
     20,
     20,
     20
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
    "yl": "expected in 120 rolls of a fair dice"
   }
  ]
 },
 "hook": "Probability measures how likely something is, on a scale from nought to one. This lecture finds the probability of a single event and of it not happening, then uses experiments and expected frequency to predict results.",
 "ideas": [
  "Every probability lies between nought and one. Nought means impossible, one means certain, and one half means an even chance. You can write a probability as a fraction, a decimal or a percentage, so one quarter, nought point two five and twenty five percent are all the same.",
  "When all the outcomes are equally likely, the probability is the number of outcomes you want divided by the total number of outcomes. A bag with three red and seven blue counters has ten counters, so the probability of red is three tenths.",
  "An event either happens or it does not, so the two probabilities add up to one. If the probability that a counter is blue is nought point eight, the probability that it is not blue is one take away nought point eight, which is nought point two.",
  "Sometimes you cannot work out a probability, for example with a spinner that may be unfair. Then you experiment. The relative frequency is the number of times the event happened divided by the number of trials. It is an estimate of the probability, and the more trials you do, the better the estimate.",
  "The expected frequency is the number of trials times the probability. Roll a fair dice one hundred and twenty times and you expect about twenty sixes. Fair means every outcome is equally likely, biased means it is not, and chosen at random means every item has the same chance of being picked."
 ],
 "examples": [
  {
   "q": "A bag contains $4$ red, $5$ blue and $3$ green counters only. A counter is taken at random. Find the probability that it is green.",
   "steps": [
    "\\text{total} = 4 + 5 + 3 = 12",
    "\\text{probability} = \\tfrac{3}{12} = \\tfrac14"
   ],
   "a": "\\tfrac14"
  },
  {
   "q": "The probability that a counter is blue is $0.8$. What is the probability that it is not blue?",
   "steps": [
    "\\text{not blue} = 1 - 0.8",
    "= 0.2"
   ],
   "a": "0.2"
  },
  {
   "q": "Twenty cards are numbered from $1$ to $20$. One card is taken at random. Find the probability that its number is prime.",
   "steps": [
    "2,\\ 3,\\ 5,\\ 7,\\ 11,\\ 13,\\ 17,\\ 19: \\ 8 \\text{ cards}",
    "\\text{probability} = \\tfrac{8}{20} = \\tfrac25"
   ],
   "a": "\\tfrac25"
  },
  {
   "q": "A spinner can land on red, blue, green or yellow. The probability of red is $0.35$ and of blue is $0.25$. Green and yellow are equally likely. Find the probability of green.",
   "steps": [
    "0.35 + 0.25 + x + x = 1",
    "2x = 1 - 0.6 = 0.4",
    "x = 0.2"
   ],
   "a": "0.2"
  },
  {
   "q": "A four-sided spinner landed on $4$ a total of $22$ times in $50$ spins. Estimate how many times it will land on $4$ in the next $300$ spins.",
   "steps": [
    "\\text{relative frequency} = \\tfrac{22}{50} = 0.44",
    "300 \\times 0.44 = 132"
   ],
   "a": "132"
  },
  {
   "q": "The probability that a seed grows is $0.85$. A gardener plants $400$ seeds. How many are expected to grow?",
   "steps": [
    "\\text{expected frequency} = \\text{number of trials} \\times \\text{probability}",
    "400 \\times 0.85 = 340"
   ],
   "a": "340"
  }
 ]
});
