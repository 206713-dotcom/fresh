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
  "2": [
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
 "hook": "Probability at A Level is about structure: adding and multiplying correctly, and knowing which rule applies. Venn diagrams and tree diagrams keep the structure visible.",
 "ideas": [
  "The addition rule: the probability of A or B is P of A plus P of B, minus P of A and B. Subtracting the overlap stops it being counted twice.",
  "Mutually exclusive events cannot happen together, so their overlap is zero. Independent events do not influence each other, so the probability of both is the product.",
  "On a tree diagram, multiply along a path and add across paths. The branches from any point add up to one.",
  "In a Venn diagram, fill in the overlap first. The regions must add up to one, or to the total if they show frequencies."
 ],
 "examples": [
  {
   "q": "$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \\cup B) = 0.7$. Find $P(A \\cap B)$, and decide whether $A$ and $B$ are independent.",
   "steps": [
    "P(A \\cap B) = 0.5 + 0.4 - 0.7 = 0.2",
    "P(A)P(B) = 0.5 \\times 0.4 = 0.2",
    "\\text{They are equal, so } A \\text{ and } B \\text{ are independent}"
   ],
   "a": "0.2,\\ \\text{independent}"
  },
  {
   "q": "In a Venn diagram, $P(A \\text{ only}) = 0.3$, $P(A \\cap B) = 0.15$ and $P(B \\text{ only}) = 0.25$. Find the probability of neither.",
   "steps": [
    "0.3 + 0.15 + 0.25 = 0.7",
    "P(\\text{neither}) = 1 - 0.7 = 0.3"
   ],
   "a": "0.3"
  },
  {
   "q": "A bag has $4$ red and $6$ green balls. Two are taken without replacement. Find the probability that they are the same colour.",
   "steps": [
    "P(RR) = \\tfrac{4}{10} \\times \\tfrac39 = \\tfrac{12}{90}",
    "P(GG) = \\tfrac{6}{10} \\times \\tfrac59 = \\tfrac{30}{90}",
    "P = \\tfrac{42}{90} = \\tfrac{7}{15}"
   ],
   "a": "\\tfrac7{15}"
  },
  {
   "q": "$P(A) = 0.4$ and $P(B) = 0.25$, and $A$ and $B$ are mutually exclusive. Find $P(A \\cup B)$ and $P(A' \\cap B')$.",
   "steps": [
    "P(A \\cup B) = 0.4 + 0.25 = 0.65",
    "P(A' \\cap B') = 1 - 0.65 = 0.35"
   ],
   "a": "0.65,\\ 0.35"
  },
  {
   "q": "A biased coin shows heads with probability $0.6$. It is thrown twice. Find the probability of exactly one head.",
   "steps": [
    "P(HT) + P(TH) = 0.6 \\times 0.4 + 0.4 \\times 0.6",
    "= 0.48"
   ],
   "a": "0.48"
  },
  {
   "q": "$P(A) = 0.3$ and $P(B) = 0.5$. Explain why $A$ and $B$ cannot be both independent and mutually exclusive.",
   "steps": [
    "\\text{independent: } P(A \\cap B) = 0.3 \\times 0.5 = 0.15",
    "\\text{mutually exclusive: } P(A \\cap B) = 0",
    "0.15 \\ne 0, \\text{ so they cannot be both}"
   ],
   "a": "0.15 \\ne 0"
  }
 ]
});
