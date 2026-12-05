/* Elements lecture: Combined events (Cambridge IGCSE 0580, E8.3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-combined",
 "viz": [
  "tree",
  {
   "p": [
    0.625,
    0.571,
    0.714
   ],
   "l": [
    "R",
    "B",
    "R",
    "B"
   ]
  }
 ],
 "hook": "Life is rarely one event at a time. This lecture combines events: both happening, either happening, and one after another, with tree diagrams to keep everything organised.",
 "ideas": [
  "Independent events do not affect each other. The probability of both is the product of their probabilities.",
  "Mutually exclusive events cannot happen together. The probability of one or the other is the sum of their probabilities.",
  "On a tree diagram, multiply along each path to get the probability of that whole route. If several routes give the outcome you want, add their probabilities.",
  "Without replacement, the second probabilities change, because there is one fewer item in the bag, and one fewer of the colour already taken."
 ],
 "examples": [
  {
   "q": "A coin is flipped and a dice is rolled. Find the probability of a head and a six.",
   "steps": [
    "\\text{Independent events: multiply}",
    "\\tfrac12 \\times \\tfrac16 = \\tfrac{1}{12}"
   ],
   "a": "\\tfrac1{12}"
  },
  {
   "q": "A bag has $5$ red and $3$ blue counters. Two are taken without replacement. Find the probability of one of each colour.",
   "steps": [
    "P(RB) = \\tfrac58 \\times \\tfrac37 = \\tfrac{15}{56}",
    "P(BR) = \\tfrac38 \\times \\tfrac57 = \\tfrac{15}{56}",
    "P = \\tfrac{30}{56} = \\tfrac{15}{28}"
   ],
   "a": "\\tfrac{15}{28}"
  },
  {
   "q": "It rains on any given day with probability $0.3$, independently. Find the probability that it rains on at least one of three days.",
   "steps": [
    "P(\\text{no rain on all three}) = 0.7^3 = 0.343",
    "P(\\text{at least one}) = 1 - 0.343 = 0.657"
   ],
   "a": "0.657"
  }
 ]
});
