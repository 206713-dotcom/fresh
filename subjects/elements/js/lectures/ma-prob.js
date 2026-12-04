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
  }
 ]
});
