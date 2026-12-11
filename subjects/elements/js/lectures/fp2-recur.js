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
 "hook": "A recurrence relation builds a sequence one term at a time. Finding a formula for the n th term, a closed form, works just like solving a differential equation, with powers in place of exponentials.",
 "ideas": [
  "For u n plus one equals a u n plus b, the general solution is A times a to the n, plus a constant particular solution. Find the constant by putting it into the recurrence, then use the first term to find A.",
  "For a second-order relation, write the auxiliary equation m squared plus p m plus q equals zero. Two roots alpha and beta give A alpha to the n plus B beta to the n; a repeated root alpha gives A plus B n, times alpha to the n.",
  "If there is a term on the right, add a particular solution of the same form, such as a constant, a linear expression in n, or a power.",
  "The Fibonacci sequence has the closed form phi to the n minus psi to the n, over root five, where phi is the golden ratio. Remarkably, it gives a whole number every time."
 ],
 "examples": [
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
