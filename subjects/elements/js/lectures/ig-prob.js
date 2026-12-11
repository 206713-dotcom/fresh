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
 "hook": "Probability measures how likely something is, on a scale from impossible to certain. This lecture covers the basic rules, estimates probabilities from experiments, and predicts how often things should happen.",
 "ideas": [
  "Every probability is between nought and one. The probability that something does not happen is one minus the probability that it does.",
  "When you cannot work out a probability in theory, experiment. The relative frequency, successes divided by trials, estimates it, and more trials give a better estimate.",
  "The expected frequency is the number of trials times the probability. Roll a fair dice three hundred times and you expect about fifty sixes.",
  "When all the outcomes are equally likely, count them. The probability is the number of outcomes you want divided by the total number of outcomes."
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
  }
 ]
});
