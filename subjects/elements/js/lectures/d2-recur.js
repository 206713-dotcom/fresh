/* Elements lecture: Recurrence relations (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-recur",
 "viz": [
  "bars",
  {
   "f": "2^n-1",
   "n": 7,
   "n0": 0,
   "l": [
    0,
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "show": true,
   "yl": "uₙ = 2ⁿ − 1"
  }
 ],
 "hook": "So today, we're going to model things that change step by step: a loan balance month by month, a population year by year, the number of moves in a puzzle. Each term depends on the ones before it. And by the end, you'll be able to write a recurrence relation for a situation, and solve it, so you get a formula for any term without stepping through all the others. Want the balance after ten years? You won't need to work out all one hundred and twenty months first.",
 "ideas": [
  "So how do you form a recurrence relation? Ask: how does next time depend on this time? Say a population grows by five percent each year, and then a hundred are removed. Next year's population is one point nought five times this year's, minus one hundred. And don't forget the starting value, because the relation alone doesn't fix the sequence.",
  "Now some words you need to know. The general solution has two parts. The complementary function solves the relation with the extra term taken away, the homogeneous relation. You find it from the auxiliary equation. The particular solution is any one solution that fits the extra term. Add them together, and you've got every solution.",
  "For a first order relation, u n plus one equals a u n plus b, with a not equal to one, the complementary function is A times a to the n. For the particular solution, try a constant: it has to equal a times itself plus b, so it's b over one minus a. That's the long-term level the sequence settles towards, if a is between minus one and one. But here's the surprising part. If a is exactly one, there's no constant that works, and u n is just u nought plus n b.",
  "For a second order relation, write down the auxiliary equation, by replacing u n plus two by m squared, u n plus one by m, and u n by one. If it has two different roots, alpha and beta, the complementary function is A alpha to the n, plus B beta to the n. If it has a repeated root, alpha, it's A plus B n, all times alpha to the n. That extra n is what stops the two parts being the same.",
  "So what form should the particular solution take? The same form as the extra term. A constant needs a constant, lambda. A linear term needs lambda n plus mu. And k to the n needs lambda times k to the n. Substitute it in, and compare coefficients. But here's the trap: if your trial form is already part of the complementary function, it'll just give zero. So multiply it by n and try again.",
  "Last, find the constants. Use the given terms, like u one and u two, to make simultaneous equations for A and B. Solve them, and write out the final formula. Then always check it against the first few terms, worked out straight from the relation. It takes ten seconds, and it catches almost every slip."
 ],
 "examples": [
  {
   "q": "Solve $u_{n+1} = 2u_n + 1$ with $u_0 = 0$.",
   "steps": [
    "c = 2c + 1 \\Rightarrow c = -1",
    "u_n = A \\cdot 2^n - 1,\\quad u_0 = 0 \\Rightarrow A = 1",
    "u_n = 2^n - 1"
   ],
   "a": "2^n - 1"
  },
  {
   "q": "A loan of $1000$ grows by $1\\%$ a month, and $50$ is repaid at the end of each month. Write a recurrence relation for the debt.",
   "steps": [
    "u_{n+1} = 1.01u_n - 50",
    "u_0 = 1000"
   ],
   "a": "u_{n+1} = 1.01u_n - 50"
  },
  {
   "q": "Solve $u_{n+2} = u_{n+1} + 6u_n$ with $u_0 = 1$ and $u_1 = 8$.",
   "steps": [
    "m^2 - m - 6 = 0 \\Rightarrow m = 3,\\ -2",
    "A + B = 1,\\quad 3A - 2B = 8 \\Rightarrow A = 2,\\ B = -1",
    "u_n = 2 \\cdot 3^n - (-2)^n"
   ],
   "a": "2 \\cdot 3^n - (-2)^n"
  },
  {
   "q": "Solve $u_{n+1} - 5u_n = 8$ with $u_1 = 1$.",
   "steps": [
    "\\text{complementary function: } A \\cdot 5^n",
    "\\text{particular solution: } \\lambda - 5\\lambda = 8 \\Rightarrow \\lambda = -2",
    "u_1 = 5A - 2 = 1 \\Rightarrow A = \\tfrac35",
    "u_n = \\tfrac35 \\cdot 5^n - 2 = 3 \\cdot 5^{n-1} - 2"
   ],
   "a": "u_n = 3 \\cdot 5^{n-1} - 2",
   "say": [
    "Without the eight, the relation multiplies by five each time, so the complementary function is A times five to the n.",
    "Try a constant lambda: lambda minus five lambda equals eight, so lambda is minus two.",
    "Use u one: five A minus two equals one, so A is three fifths.",
    "So u n is three fifths of five to the n, minus two, which is three times five to the n minus one, minus two. Check: u one is three minus two, which is one."
   ]
  },
  {
   "q": "Solve $2u_{n+2} + 7u_{n+1} - 15u_n = 6$ with $u_1 = 10$ and $u_2 = -17$.",
   "steps": [
    "2m^2 + 7m - 15 = 0 \\Rightarrow (2m - 3)(m + 5) = 0 \\Rightarrow m = 1.5,\\ -5",
    "\\text{particular solution: } 2\\lambda + 7\\lambda - 15\\lambda = 6 \\Rightarrow \\lambda = -1",
    "u_n = A(1.5)^n + B(-5)^n - 1",
    "1.5A - 5B = 11,\\quad 2.25A + 25B = -16 \\Rightarrow A = 4,\\ B = -1",
    "u_n = 4(1.5)^n - (-5)^n - 1"
   ],
   "a": "u_n = 4(1.5)^n - (-5)^n - 1",
   "say": [
    "The auxiliary equation is two m squared plus seven m minus fifteen equals zero, which factorises to give m equals one and a half, or minus five.",
    "For the particular solution, try a constant: two lambda plus seven lambda minus fifteen lambda equals six, so lambda is minus one.",
    "So the general solution is A times one point five to the n, plus B times minus five to the n, minus one.",
    "From u one and u two we get two simultaneous equations, which give A equals four and B equals minus one.",
    "So u n is four times one point five to the n, minus, minus five to the n, minus one. Check u one: six plus five minus one is ten."
   ]
  },
  {
   "q": "Solve $u_{n+2} = 4u_{n+1} - 4u_n$ with $u_0 = 1$ and $u_1 = 6$.",
   "steps": [
    "m^2 - 4m + 4 = 0 \\Rightarrow m = 2 \\text{ (repeated)}",
    "u_n = (A + Bn)2^n",
    "u_0 = A = 1,\\quad u_1 = 2(1 + B) = 6 \\Rightarrow B = 2",
    "u_n = (1 + 2n)2^n"
   ],
   "a": "u_n = (1 + 2n)2^n",
   "say": [
    "The auxiliary equation is m squared minus four m plus four equals zero, with the repeated root two.",
    "So the solution is A plus B n, all times two to the n.",
    "u nought gives A equals one, and u one gives two times one plus B equals six, so B is two.",
    "So u n is one plus two n, times two to the n. Check u two: five times four is twenty, and the relation gives twenty four minus four, twenty."
   ]
  }
 ]
});
