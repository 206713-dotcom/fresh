/* Elements lecture: Conditional probability (Pearson Edexcel 9MA0, Statistics Year 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-condprob",
 "viz": [
  "venn",
  {
   "l": [
    "A",
    "B"
   ],
   "n": [
    0.25,
    0.15,
    0.35,
    0.25
   ]
  }
 ],
 "iv": {
  "2": [
   "tree",
   {
    "p": [
     0.01,
     0.95,
     0.02
    ],
    "l": [
     "D",
     "D'",
     "+",
     "−"
    ]
   }
  ]
 },
 "hook": "New information changes probabilities. Conditional probability makes that precise, and it explains why a positive result from a very accurate test can still be more likely to be wrong than right.",
 "ideas": [
  "The probability of A given B is the probability of A and B divided by the probability of B. You are restricting attention to the part of the diagram inside B.",
  "If A and B are independent, knowing B tells you nothing about A, so the probability of A given B is just the probability of A. This is a neat test for independence.",
  "Rearranged, the probability of A and B is P of A given B times P of B. That is exactly what you do when you multiply along the branches of a tree diagram.",
  "Venn diagrams make conditional questions visual. Shade the region you are restricted to, then read off the part of it you want, remembering that a dash means not."
 ],
 "examples": [
  {
   "q": "$P(A) = 0.4$, $P(B) = 0.5$ and $P(A \\cap B) = 0.15$. Find $P(A \\mid B)$ and $P(B \\mid A)$.",
   "steps": [
    "P(A \\mid B) = \\dfrac{0.15}{0.5} = 0.3",
    "P(B \\mid A) = \\dfrac{0.15}{0.4} = 0.375"
   ],
   "a": "0.3,\\ 0.375"
  },
  {
   "q": "A test detects a disease in $95\\%$ of people who have it, but gives a false positive for $2\\%$ of people who do not. $1\\%$ of people have the disease. Find the probability that someone with a positive result has the disease.",
   "steps": [
    "P(\\text{positive}) = 0.01 \\times 0.95 + 0.99 \\times 0.02 = 0.0293",
    "P(\\text{disease and positive}) = 0.0095",
    "P(\\text{disease} \\mid \\text{positive}) = \\dfrac{0.0095}{0.0293} = 0.324"
   ],
   "a": "0.324"
  },
  {
   "q": "$P(A) = 0.6$ and $P(A \\mid B) = 0.6$. What can you conclude?",
   "steps": [
    "P(A \\mid B) = P(A)",
    "\\text{Knowing } B \\text{ does not change the probability of } A",
    "A \\text{ and } B \\text{ are independent}"
   ],
   "a": "\\text{independent}"
  }
 ]
});
