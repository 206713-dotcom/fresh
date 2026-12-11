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
 "hook": "Decisions under uncertainty can be drawn as trees, with choices at decision points and chance at chance points. Working back through the tree finds the decision with the best expected value.",
 "ideas": [
  "A decision tree uses squares for decisions, circles for chance events, and payoffs at the ends of the branches. Read it from left to right as the order in which things happen.",
  "Solve it from right to left. At each chance node, calculate the expected value; at each decision node, choose the branch with the best value and mark it.",
  "The expected monetary value is the sum of each probability times its payoff: the average result over many repetitions.",
  "The expected value alone ignores attitudes to risk. A utility function rescales the payoffs to reflect how much a decision maker fears losses, and can change the best decision."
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
  }
 ]
});
