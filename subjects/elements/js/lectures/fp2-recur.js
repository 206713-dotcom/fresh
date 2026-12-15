/* Elements lecture: Recurrence relations (Pearson Edexcel 9FM0, Further Pure 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp2-recur",
 "viz": [
  "bars",
  {
   "v": [
    1,
    1,
    2,
    3,
    5,
    8,
    13,
    21,
    34
   ],
   "l": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9
   ],
   "show": true,
   "yl": "Fibonacci numbers"
  }
 ],
 "iv": {
  "6": [
   "bars",
   {
    "v": [
     200,
     210,
     222,
     236,
     254,
     274,
     299,
     329,
     365
    ],
    "l": [
     0,
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8
    ],
    "show": true,
    "yl": "bats"
   }
  ]
 },
 "hook": "So today, we're going to solve recurrence relations: rules that build each term of a sequence from the ones before. And by the end, you'll be able to turn a step-by-step rule into a formula that jumps straight to the hundredth term. Here's a famous one. In 1202, Leonardo of Pisa, known as Fibonacci, asked how many pairs of rabbits you'd have if each pair had a new pair every month. The answer is the sequence one, one, two, three, five, eight, and so on. And it has a formula with root five in it.",
 "ideas": [
  "So what's a recurrence relation? It's a rule that gives each term from earlier ones. If u n plus one depends only on u n, it's first order. If u n plus two depends on the two terms before it, it's second order. Here's the plan for solving any of them. Find the complementary function, which solves the relation with nought on the right. Then add a particular solution, which fits the right-hand side.",
  "Let's start simple: u n plus one equals a u n plus b. Without the b, each term is a times the last, so the complementary function is A times a to the n. For a particular solution, try a constant, c. Then c equals a c plus b, so you can solve for c. Add them, and use the first term to find A.",
  "For second order, try u n equals m to the n. Substitute, divide through, and you get the auxiliary equation: m squared plus p m plus q equals nought. Two different roots, alpha and beta, give A alpha to the n plus B beta to the n. But a repeated root gives A plus B n, times alpha to the n. You need two given terms to find A and B.",
  "If the right-hand side isn't zero, add a particular solution that looks like it. A constant on the right? Try a constant. A linear expression in n? Try lambda n plus mu. A power, like three to the n? Try lambda times three to the n. Substitute it in, and compare coefficients.",
  "But here's the twist. What if your trial is already part of the complementary function? Then substituting it gives nought, and you can't match the right-hand side. So multiply the trial by n. For example, if two to the n is in the complementary function, try lambda n two to the n instead.",
  "Here's a beautiful example: the Fibonacci numbers. Each term is the sum of the two before, so the auxiliary equation is m squared minus m minus one equals nought. Its roots are phi, the golden ratio, which is one plus root five over two, and psi, which is one minus root five over two. So F n is phi to the n minus psi to the n, all over root five. Surprisingly, all those root fives cancel, leaving whole numbers every time.",
  "Recurrence relations are natural models for things that change in steps. Have a look at these bats. Each year, the colony grows by twenty per cent, then thirty are moved to another site. So u n plus one is one point two u n minus thirty. Solve it, and the closed form tells you how the colony grows. You can then answer questions like when it first passes a thousand.",
  "Finally, proof by induction. Sometimes you're given a closed form and asked to prove it. Check it works for the first term. Then assume it's true for u k. Put that into the recurrence relation to get u k plus one, and simplify it into the same form, with k plus one. Finish with the conclusion sentence, just as in core pure."
 ],
 "trap": "A repeated root of the auxiliary equation gives A plus B n, times alpha to the n, not A alpha to the n plus B alpha to the n.",
 "examples": [
  {
   "q": "Solve $u_{n+1} - 5u_n = 8$, with $u_1 = 1$.",
   "steps": [
    "\\text{CF: } A \\cdot 5^n",
    "\\text{PS: } c - 5c = 8 \\Rightarrow c = -2",
    "u_1 = 5A - 2 = 1 \\Rightarrow A = \\tfrac35",
    "u_n = \\tfrac35 \\cdot 5^n - 2 = 3 \\cdot 5^{n-1} - 2"
   ],
   "a": "u_n = 3 \\cdot 5^{n-1} - 2",
   "say": [
    "Without the eight, each term is five times the last.",
    "Try a constant: c is minus two.",
    "This time the first term is u one, so put n equals one: A is three fifths.",
    "Tidy up. Check: u two is five plus eight, thirteen, and the formula gives fifteen minus two."
   ]
  },
  {
   "q": "Solve $2u_{n+2} + 7u_{n+1} - 15u_n = 6$, with $u_1 = 10$ and $u_2 = -17$.",
   "steps": [
    "2m^2 + 7m - 15 = 0 \\Rightarrow (2m - 3)(m + 5) = 0 \\Rightarrow m = \\tfrac32,\\ -5",
    "\\text{PS: } 2c + 7c - 15c = 6 \\Rightarrow c = -1",
    "u_n = A\\left(\\tfrac32\\right)^n + B(-5)^n - 1",
    "\\tfrac32A - 5B = 11,\\quad \\tfrac94A + 25B = -16 \\Rightarrow A = 4,\\ B = -1",
    "u_n = 4\\left(\\tfrac32\\right)^n - (-5)^n - 1"
   ],
   "a": "u_n = 4\\left(\\tfrac32\\right)^n - (-5)^n - 1",
   "say": [
    "The auxiliary equation factorises: three halves and minus five.",
    "Try a constant: minus six c equals six, so c is minus one.",
    "Add the complementary function and the particular solution.",
    "Use u one and u two to get two equations, and solve them: A is four, B is minus one.",
    "Check u one: six plus five minus one is ten."
   ]
  },
  {
   "q": "$u_{n+1} - 3u_n = 4$ and $u_1 = 1$. Prove by induction that $u_n = 3^n - 2$.",
   "steps": [
    "n = 1: \\ 3^1 - 2 = 1 = u_1",
    "\\text{Assume } u_k = 3^k - 2",
    "u_{k+1} = 3u_k + 4 = 3\\left(3^k - 2\\right) + 4 = 3^{k+1} - 2",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{true for } k + 1 \\text{, so true for all } n \\ge 1"
   ],
   "a": "u_n = 3^n - 2",
   "say": [
    "Check the first term: three minus two is one.",
    "Assume it's true for u k.",
    "Use the recurrence relation: three lots of three to the k minus two, plus four, is three to the k plus one, minus two.",
    "Then write the conclusion."
   ]
  },
  {
   "q": "A colony has $200$ bats at the start. Each year it grows by $20\\%$, then $30$ bats are moved away. Find $u_n$, the number after $n$ years, and the first year it is over $1000$.",
   "steps": [
    "u_{n+1} = 1.2u_n - 30,\\quad u_0 = 200",
    "c = 1.2c - 30 \\Rightarrow c = 150",
    "u_n = A(1.2)^n + 150,\\quad u_0 = 200 \\Rightarrow A = 50",
    "50(1.2)^n + 150 > 1000 \\Rightarrow 1.2^n > 17 \\Rightarrow n > \\dfrac{\\ln 17}{\\ln 1.2} = 15.5",
    "n = 16"
   ],
   "a": "u_n = 50(1.2)^n + 150;\\ \\text{year } 16",
   "say": [
    "Grow by twenty per cent, then take thirty away.",
    "Try a constant: c is a hundred and fifty.",
    "Use the start value: A is fifty.",
    "Set it over a thousand and take logs: n is more than fifteen point five.",
    "So it first passes a thousand after sixteen years."
   ]
  },
  {
   "q": "Find the general solution of $u_{n+2} - 5u_{n+1} + 6u_n = 2^n$.",
   "steps": [
    "m^2 - 5m + 6 = 0 \\Rightarrow m = 2,\\ 3: \\ \\text{CF } A \\cdot 2^n + B \\cdot 3^n",
    "2^n \\text{ is in the CF, so try } \\lambda n2^n",
    "\\lambda 2^n\\left[4(n + 2) - 10(n + 1) + 6n\\right] = -2\\lambda 2^n = 2^n \\Rightarrow \\lambda = -\\tfrac12",
    "u_n = A \\cdot 2^n + B \\cdot 3^n - n2^{n-1}"
   ],
   "a": "u_n = A \\cdot 2^n + B \\cdot 3^n - n2^{n-1}",
   "say": [
    "The roots are two and three.",
    "Two to the n is already in the complementary function, so multiply the trial by n.",
    "Substitute and take out two to the n: the n terms cancel, leaving minus two lambda. So lambda is minus a half.",
    "Add them up."
   ]
  },
  {
   "q": "Solve $u_{n+1} = 3u_n + 4$ with $u_0 = 1$.",
   "steps": [
    "c = 3c + 4 \\Rightarrow c = -2",
    "u_n = A \\cdot 3^n - 2,\\quad u_0 = 1 \\Rightarrow A = 3",
    "u_n = 3^{n+1} - 2"
   ],
   "a": "u_n = 3^{n+1} - 2"
  },
  {
   "q": "Solve $u_{n+2} = 5u_{n+1} - 6u_n$ with $u_0 = 2$ and $u_1 = 5$.",
   "steps": [
    "m^2 - 5m + 6 = 0 \\Rightarrow m = 2,\\ 3",
    "u_n = A \\cdot 2^n + B \\cdot 3^n",
    "A + B = 2,\\ 2A + 3B = 5 \\Rightarrow A = B = 1",
    "u_n = 2^n + 3^n"
   ],
   "a": "2^n + 3^n"
  },
  {
   "q": "Find the general solution of $u_{n+2} - 4u_{n+1} + 4u_n = 0$.",
   "steps": [
    "m^2 - 4m + 4 = 0 \\Rightarrow m = 2 \\text{ (repeated)}",
    "u_n = (A + Bn)2^n"
   ],
   "a": "(A + Bn)2^n"
  }
 ]
});
