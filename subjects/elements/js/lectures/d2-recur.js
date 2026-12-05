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
 "hook": "Recurrence relations model things that change step by step: loan balances, populations, the number of moves in a puzzle. Solving them gives a formula for any term without stepping through all the others.",
 "ideas": [
  "For u n plus one equals a u n plus b, with a not equal to one, the solution is A times a to the n, plus b over one minus a. The second part is the constant particular solution.",
  "For a second-order relation, solve the auxiliary equation. Two different roots give A alpha to the n plus B beta to the n; a repeated root gives A plus B n, times alpha to the n.",
  "If there is an extra term, find a particular solution of the same form, such as a constant, a multiple of n, or a power, and add it to the general solution.",
  "Use the first one or two terms to find the constants, and always check your formula against the first few terms."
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
  }
 ]
});
