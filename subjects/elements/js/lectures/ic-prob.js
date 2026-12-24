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
 "hook": "So today, we're going to measure chance with numbers. And by the end, you'll be able to find the probability of an event, the probability that it doesn't happen, and how often to expect it. In 1654, two French mathematicians, Blaise Pascal and Pierre de Fermat, wrote letters to each other about a gambling puzzle: how do you split the prize fairly if a game stops halfway? Their answers started probability as a branch of maths. Now it's used everywhere, from weather forecasts to medicine.",
 "ideas": [
  "So how do we measure chance? On a scale from zero to one. Have a look at the line. Zero means impossible, one means certain, and a half is an even chance. You can write a probability as a fraction, a decimal or a percentage, so a quarter is nought point two five, or twenty five percent. But never as a ratio, and never in words like one in four.",
  "How do you find a probability? When the outcomes are equally likely, it's the number of outcomes you want over the total number of outcomes. Have a look at the bar. With three red and seven blue counters, the chance of red is three out of ten. Count the total carefully: it's everything in the bag, not just the other colour. So it's three tenths, not three sevenths.",
  "What's the chance that something doesn't happen? It's one minus the chance that it does. If the probability of blue is nought point eight, the probability of not blue is nought point two. Have a look at the bar: the two parts always fill the whole. That's also why all the probabilities for one event add up to one. So if you know all but one of them, you can find the last.",
  "So what's relative frequency? It's how often something actually happened, divided by the number of trials. If a spinner lands on four twenty two times in fifty spins, the relative frequency is twenty two fiftieths, nought point four four. It's an estimate of the probability. Have a look at the bars. More trials give a better estimate, because the luck evens out.",
  "And expected frequency? It's the number of trials times the probability. A fair dice rolled one hundred and twenty times should land on six about twenty times. Here's the thing, though: about. The real result will usually be close, not exact. Fair means every outcome is equally likely, biased means some come up more often, and chosen at random means every item has the same chance of being picked."
 ],
 "examples": [
  {
   "q": "A bag contains $4$ red, $5$ blue and $3$ green counters only. A counter is taken at random. Find the probability that it is green.",
   "steps": [
    "\\text{total} = 4 + 5 + 3 = 12",
    "\\text{probability} = \\tfrac{3}{12} = \\tfrac14"
   ],
   "a": "\\tfrac14",
   "say": [
    "Add up all the counters: four plus five plus three is twelve.",
    "Three of them are green, so the probability is three twelfths, which is one quarter."
   ]
  },
  {
   "q": "The probability that a counter is blue is $0.8$. What is the probability that it is not blue?",
   "steps": [
    "\\text{not blue} = 1 - 0.8",
    "= 0.2"
   ],
   "a": "0.2",
   "say": [
    "Not blue is one minus the probability of blue.",
    "One minus nought point eight is nought point two."
   ]
  },
  {
   "q": "Twenty cards are numbered from $1$ to $20$. One card is taken at random. Find the probability that its number is prime.",
   "steps": [
    "2,\\ 3,\\ 5,\\ 7,\\ 11,\\ 13,\\ 17,\\ 19: \\ 8 \\text{ cards}",
    "\\text{probability} = \\tfrac{8}{20} = \\tfrac25"
   ],
   "a": "\\tfrac25",
   "say": [
    "List the primes up to twenty: two, three, five, seven, eleven, thirteen, seventeen and nineteen, so eight cards.",
    "Eight out of twenty simplifies to two fifths."
   ]
  },
  {
   "q": "A spinner can land on red, blue, green or yellow. The probability of red is $0.35$ and of blue is $0.25$. Green and yellow are equally likely. Find the probability of green.",
   "steps": [
    "0.35 + 0.25 + x + x = 1",
    "2x = 1 - 0.6 = 0.4",
    "x = 0.2"
   ],
   "a": "0.2",
   "say": [
    "All the probabilities add up to one, and green and yellow are both x.",
    "So two x is one minus nought point six, which is nought point four.",
    "That makes x nought point two."
   ]
  },
  {
   "q": "A four-sided spinner landed on $4$ a total of $22$ times in $50$ spins. Estimate how many times it will land on $4$ in the next $300$ spins.",
   "steps": [
    "\\text{relative frequency} = \\tfrac{22}{50} = 0.44",
    "300 \\times 0.44 = 132"
   ],
   "a": "132",
   "say": [
    "The relative frequency is twenty two over fifty, nought point four four.",
    "Multiply by the number of spins: three hundred times nought point four four is one hundred and thirty two."
   ]
  },
  {
   "q": "The probability that a seed grows is $0.85$. A gardener plants $400$ seeds. How many are expected to grow?",
   "steps": [
    "\\text{expected frequency} = \\text{number of trials} \\times \\text{probability}",
    "400 \\times 0.85 = 340"
   ],
   "a": "340",
   "say": [
    "Expected frequency is the number of trials times the probability.",
    "Four hundred times nought point eight five is three hundred and forty seeds."
   ]
  }
 ]
});
