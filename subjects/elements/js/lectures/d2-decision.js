/* Elements lecture: Decision analysis (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-decision",
 "viz": [
  "net",
  {
   "n": [
    [
     0.02,
     0.5,
     "D"
    ],
    [
     0.45,
     0.25,
     "C"
    ],
    [
     0.45,
     0.85,
     "80"
    ],
    [
     0.97,
     0.05,
     "200"
    ],
    [
     0.97,
     0.5,
     "−50"
    ]
   ],
   "e": [
    [
     0,
     1,
     "launch"
    ],
    [
     0,
     2,
     "sell"
    ],
    [
     1,
     3,
     "0.6"
    ],
    [
     1,
     4,
     "0.4"
    ]
   ],
   "hl": [
    0,
    2,
    3
   ],
   "sq": [
    0
   ],
   "bare": [
    2,
    3,
    4
   ]
  }
 ],
 "hook": "So today, we're going to make decisions when the future's uncertain. Should a company launch a new product, or sell the idea? Should you take an umbrella? And by the end, you'll be able to draw a decision tree, work out the expected monetary value of each choice, and use utility to take account of how much someone fears a loss. Here's the surprising part: the choice with the best average isn't always the sensible one.",
 "ideas": [
  "So how do you draw a decision? A decision tree uses a square for a decision, where you choose, and a circle for a chance node, where luck decides. The payoffs go at the ends of the branches. Have a look at the tree: from the square you can launch or sell, and if you launch, the circle splits into success and failure. Read it from left to right, in the order things happen.",
  "Now here's the method. Solve the tree from right to left, the opposite way. At each chance node, work out the expected value of its branches. At each decision node, choose the branch with the best value, and mark the branches you reject with a double line. Keep going until you reach the start.",
  "The expected monetary value, or EMV, is the sum of each probability times its payoff. It's the average result you'd get if you made the same decision many, many times. And losses count as negative payoffs, so don't forget the minus signs. The probabilities at each chance node must add up to one.",
  "But here's the catch. A company might only get one go. A forty percent chance of losing everything might be too much, however good the average. That's where utility comes in. A utility function turns each payoff into a measure of how much it's really worth to the decision maker. Replace the payoffs with utilities, find the expected utility at each chance node, and choose the biggest. A cautious decision maker's utility grows more slowly for big gains, and that can change the best decision.",
  "Finally, say what to do. The optimal strategy isn't just a number. It's the sequence of decisions, including what to do after each chance outcome. For example: launch the product, and if the trial goes badly, sell the idea. Give its expected value too. Questions often ask for exactly this, so write it out in words."
 ],
 "examples": [
  {
   "q": "A company can launch a product (success with probability $0.6$, profit $200$; failure, a loss of $50$) or sell the idea for $80$. Find the EMV of launching and the best decision.",
   "steps": [
    "\\text{EMV(launch)} = 0.6(200) + 0.4(-50) = 100",
    "\\text{EMV(sell)} = 80",
    "100 > 80 \\text{, so launch}"
   ],
   "a": "\\text{launch, EMV } 100"
  },
  {
   "q": "A chance node has outcomes $150$ with probability $0.3$, $60$ with probability $0.5$ and $-40$ with probability $0.2$. Find its EMV.",
   "steps": [
    "0.3(150) + 0.5(60) + 0.2(-40)",
    "= 45 + 30 - 8 = 67"
   ],
   "a": "67"
  },
  {
   "q": "Why might a cautious company sell for $80$ even though launching has the higher EMV?",
   "steps": [
    "\\text{The EMV is a long-run average}",
    "\\text{A risk-averse company may prefer a certain } 80 \\text{ to a } 40\\% \\text{ chance of a loss}",
    "\\text{A utility function can model this attitude to risk}"
   ],
   "a": "\\text{its attitude to risk}"
  },
  {
   "q": "The company's utility for a payoff $x$ is $\\sqrt{x + 50}$. Launching gives $200$ with probability $0.6$ and $-50$ with probability $0.4$; selling gives $80$ for certain. Which option has the greater expected utility?",
   "steps": [
    "E(u)\\text{ for launching} = 0.6\\sqrt{250} + 0.4\\sqrt{0} = 9.49",
    "u \\text{ for selling} = \\sqrt{130} = 11.40",
    "11.40 > 9.49 \\text{, so sell the idea}"
   ],
   "a": "\\text{sell}",
   "say": [
    "For launching, the expected utility is nought point six times the square root of two hundred and fifty, plus nought point four times zero, which is nine point four nine.",
    "For selling, the utility is the square root of a hundred and thirty, which is eleven point four nought.",
    "So with this utility, selling is better, even though launching has the higher expected monetary value. That's the cautious company's choice."
   ]
  }
 ]
});
