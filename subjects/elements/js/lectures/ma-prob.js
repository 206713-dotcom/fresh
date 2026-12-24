/* Elements lecture: Probability (Pearson Edexcel 9MA0, Statistics Year 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-prob",
 "viz": [
  "venn",
  {
   "l": [
    "A",
    "B"
   ],
   "n": [
    0.3,
    0.2,
    0.25,
    0.25
   ]
  }
 ],
 "iv": {
  "3": [
   "tree",
   {
    "p": [
     0.4,
     0.333,
     0.667
    ],
    "l": [
     "R",
     "G",
     "R",
     "G"
    ]
   }
  ]
 },
 "hook": "So today, we're going to put numbers on chance. And by the end, you'll be able to use Venn diagrams and tree diagrams to find any probability, and tell the difference between independent and mutually exclusive events, which is exactly where people lose marks. Probability actually started with gamblers. In 1654, two French mathematicians, Blaise Pascal and Pierre de Fermat, wrote letters to each other about how to split the stakes fairly in a game that was stopped halfway. Those letters were the beginning of the whole subject.",
 "ideas": [
  "Let's start with the easiest trick in the book. A dash after A means not A, and its probability is one minus the probability of A. Why? Because A either happens or it doesn't, and those two chances have to add up to one. When a question says at least one, this is usually the quickest way in.",
  "So what's the chance of A or B? You might think you just add them. But have a look at the Venn diagram. The overlap gets counted twice. So the probability of A union B is P of A, plus P of B, minus P of A and B.",
  "Now two words that sound alike but mean very different things. Mutually exclusive means A and B can't happen together, so the probability of both is zero. Independent means one doesn't affect the other, so the probability of both is P of A times P of B. And here's the surprising part: if both events can actually happen, they can't be both at once.",
  "Have a look at the tree diagram. Along a path you multiply, because you need this and then that. Between the different paths that you want, you add. And when you sample without replacement, remember the numbers on the second branches change.",
  "A Venn diagram can hold probabilities or frequencies. Either way, all the regions together, including the bit outside both circles, add up to one, or to the total. So if you know every region but one, you can always fill in the last. Always start filling a Venn diagram from the middle, the overlap, and work outwards.",
  "But here's a question worth asking. Every model we use rests on assumptions. Is that coin really fair? Are the trials really independent? In the exam, you might be asked to criticise an assumption, and to say how a more realistic one would change the answer. For example, if the data show far more heads than expected, estimate the probability from the data instead."
 ],
 "examples": [
  {
   "q": "$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \\cup B) = 0.7$. Find $P(A \\cap B)$, and decide whether $A$ and $B$ are independent.",
   "steps": [
    "P(A \\cap B) = 0.5 + 0.4 - 0.7 = 0.2",
    "P(A)P(B) = 0.5 \\times 0.4 = 0.2",
    "\\text{They are equal, so } A \\text{ and } B \\text{ are independent}"
   ],
   "a": "0.2,\\ \\text{independent}",
   "say": [
    "Rearrange the addition rule: the overlap is P of A plus P of B minus P of A or B.",
    "That's nought point five plus nought point four minus nought point seven, which is nought point two.",
    "Now check: P of A times P of B is also nought point two, so yes, they're independent."
   ]
  },
  {
   "q": "In a Venn diagram, $P(A \\text{ only}) = 0.3$, $P(A \\cap B) = 0.15$ and $P(B \\text{ only}) = 0.25$. Find the probability of neither.",
   "steps": [
    "0.3 + 0.15 + 0.25 = 0.7",
    "P(\\text{neither}) = 1 - 0.7 = 0.3"
   ],
   "a": "0.3",
   "say": [
    "Add up everything inside the circles: nought point three, plus nought point one five, plus nought point two five.",
    "That gives nought point seven, so neither is one minus nought point seven, which is nought point three."
   ]
  },
  {
   "q": "A bag has $4$ red and $6$ green balls. Two are taken without replacement. Find the probability that they are the same colour.",
   "steps": [
    "P(RR) = \\tfrac{4}{10} \\times \\tfrac39 = \\tfrac{12}{90}",
    "P(GG) = \\tfrac{6}{10} \\times \\tfrac59 = \\tfrac{30}{90}",
    "P = \\tfrac{42}{90} = \\tfrac{7}{15}"
   ],
   "a": "\\tfrac7{15}",
   "say": [
    "Same colour means two reds or two greens.",
    "Two reds: four tenths times three ninths. Two greens: six tenths times five ninths.",
    "Add them: twelve ninetieths plus thirty ninetieths is forty-two ninetieths, which is seven fifteenths."
   ]
  },
  {
   "q": "$P(A) = 0.4$ and $P(B) = 0.25$, and $A$ and $B$ are mutually exclusive. Find $P(A \\cup B)$ and $P(A' \\cap B')$.",
   "steps": [
    "P(A \\cup B) = 0.4 + 0.25 = 0.65",
    "P(A' \\cap B') = 1 - 0.65 = 0.35"
   ],
   "a": "0.65,\\ 0.35",
   "say": [
    "Mutually exclusive, so just add: nought point four plus nought point two five is nought point six five.",
    "Neither A nor B is everything else: one minus nought point six five, which is nought point three five."
   ]
  },
  {
   "q": "A biased coin shows heads with probability $0.6$. It is thrown twice. Find the probability of exactly one head.",
   "steps": [
    "P(HT) + P(TH) = 0.6 \\times 0.4 + 0.4 \\times 0.6",
    "= 0.48"
   ],
   "a": "0.48",
   "say": [
    "Exactly one head can happen two ways: head then tail, or tail then head. Each way is nought point six times nought point four.",
    "That's nought point two four each, and two ways makes nought point four eight."
   ]
  },
  {
   "q": "$P(A) = 0.3$ and $P(B) = 0.5$. Explain why $A$ and $B$ cannot be both independent and mutually exclusive.",
   "steps": [
    "\\text{independent: } P(A \\cap B) = 0.3 \\times 0.5 = 0.15",
    "\\text{mutually exclusive: } P(A \\cap B) = 0",
    "0.15 \\ne 0, \\text{ so they cannot be both}"
   ],
   "a": "0.15 \\ne 0",
   "say": [
    "If they were independent, P of both would be nought point three times nought point five, which is nought point one five.",
    "If they were mutually exclusive, P of both would be zero.",
    "It can't be both nought point one five and zero, so they can't be both."
   ]
  },
  {
   "q": "A model assumes two coins are fair, so $P(\\text{two heads}) = 0.25$. In $200$ throws of the pair, two heads appear $74$ times. Comment on the model.",
   "steps": [
    "\\text{Expected two heads: } 0.25 \\times 200 = 50",
    "\\text{Observed: } 74,\\ \\text{so } \\tfrac{74}{200} = 0.37",
    "\\text{Much more than expected: the coins may be biased; estimate } P \\text{ from the data instead}"
   ],
   "a": "\\text{the fair-coin assumption looks doubtful}",
   "say": [
    "If the model's right, we'd expect about nought point two five times two hundred, which is fifty pairs of heads.",
    "But we got seventy-four, which is a proportion of nought point three seven.",
    "That's a lot more than fifty, so the coins may well be biased. A better model would use the proportion from the data."
   ]
  }
 ]
});
