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
  "3": [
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
 "hook": "So today, we're going to see how a probability changes once you know something extra. And by the end, you'll be able to use the conditional probability formula with Venn diagrams, tree diagrams and two-way tables. Here's why it matters. A medical test can be ninety-five percent accurate, and yet most people who test positive might not have the disease at all. Sounds impossible, right? The maths behind it goes back to an English minister called Thomas Bayes, whose essay on it was published in 1763, after he died.",
 "ideas": [
  "First, the language. The upside-down U, A intersection B, means A and B both happen. The U, A union B, means A or B or both. And A dash means not A. Once you can read these, a Venn diagram tells you everything.",
  "So what does given mean? P of A given B is the probability of A when we already know B has happened. Have a look at the Venn diagram. Knowing B shrinks our world to just the B circle. So P of A given B is P of A and B, divided by P of B.",
  "Here's a neat check for independence. If A and B are independent, then knowing B tells you nothing about A. So P of A given B is just P of A. That's one of the quickest ways to test for independence in the exam.",
  "Now turn the formula round. P of A and B equals P of A given B, times P of B. And that's exactly what you do along the branches of a tree diagram. The second set of branches are conditional probabilities, because they depend on what happened first.",
  "Venn diagrams let you read off trickier regions too. A dash and B means in B but not in A. A or B dash means everything except the part of B outside A. Shade the region first, then add up what's in it.",
  "What about a two-way table? Conditional probability is really simple here. For P of A given B, look only at B's row or column, and ignore everything else. Divide the number that's also in A by B's total. And here's the trap: P of A given B and P of B given A use different totals."
 ],
 "examples": [
  {
   "q": "$P(A) = 0.4$, $P(B) = 0.5$ and $P(A \\cap B) = 0.15$. Find $P(A \\mid B)$ and $P(B \\mid A)$.",
   "steps": [
    "P(A \\mid B) = \\dfrac{0.15}{0.5} = 0.3",
    "P(B \\mid A) = \\dfrac{0.15}{0.4} = 0.375"
   ],
   "a": "0.3,\\ 0.375",
   "say": [
    "P of A given B is the overlap, nought point one five, divided by P of B, nought point five. That's nought point three.",
    "P of B given A uses the same overlap, but divides by P of A instead: nought point one five over nought point four is nought point three seven five."
   ]
  },
  {
   "q": "A test detects a disease in $95\\%$ of people who have it, but gives a false positive for $2\\%$ of people who do not. $1\\%$ of people have the disease. Find the probability that someone with a positive result has the disease.",
   "steps": [
    "P(\\text{positive}) = 0.01 \\times 0.95 + 0.99 \\times 0.02 = 0.0293",
    "P(\\text{disease and positive}) = 0.0095",
    "P(\\text{disease} \\mid \\text{positive}) = \\dfrac{0.0095}{0.0293} = 0.324"
   ],
   "a": "0.324",
   "say": [
    "A positive result happens two ways: has the disease and tests positive, or doesn't and gets a false positive. Together that's nought point nought two nine three.",
    "Having the disease and testing positive is nought point nought one times nought point nine five, which is nought point nought nought nine five.",
    "Divide one by the other: only about nought point three two four. That's the surprising part. Most positive results are false alarms, because the disease is so rare."
   ]
  },
  {
   "q": "$P(A) = 0.6$ and $P(A \\mid B) = 0.6$. What can you conclude?",
   "steps": [
    "P(A \\mid B) = P(A)",
    "\\text{Knowing } B \\text{ does not change the probability of } A",
    "A \\text{ and } B \\text{ are independent}"
   ],
   "a": "\\text{independent}",
   "say": [
    "P of A given B equals P of A.",
    "So knowing B happened doesn't change the chance of A at all.",
    "That means A and B are independent."
   ]
  },
  {
   "q": "In a sixth form of $200$ students, $100$ are in Year 12, of whom $40$ study maths, and $100$ are in Year 13, of whom $50$ study maths. A student is chosen at random. Find $P(\\text{maths} \\mid \\text{Year 13})$ and $P(\\text{Year 13} \\mid \\text{maths})$.",
   "steps": [
    "P(\\text{maths} \\mid \\text{Y13}) = \\tfrac{50}{100} = 0.5",
    "\\text{maths total} = 40 + 50 = 90",
    "P(\\text{Y13} \\mid \\text{maths}) = \\tfrac{50}{90} = \\tfrac59"
   ],
   "a": "0.5,\\ \\tfrac59",
   "say": [
    "Given Year 13, look only at the hundred Year 13 students: fifty of them study maths, so it's a half.",
    "Now given maths, the total changes. Forty plus fifty is ninety maths students.",
    "Fifty of those ninety are in Year 13, so it's fifty over ninety, which is five ninths. Different totals, different answers."
   ]
  }
 ]
});
