/* Elements lecture: Proof by induction (Pearson Edexcel 9FM0, Core Pure 1 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-proof",
 "viz": [
  "bars",
  {
   "f": "n*(n+1)/2",
   "n": 8,
   "l": [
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
   "yl": "1 + 2 + … + n"
  }
 ],
 "hook": "Checking a formula for the first few values proves nothing about the millionth. Proof by induction works like a line of dominoes: show the first one falls, and that each one knocks over the next, and every one must fall.",
 "ideas": [
  "The basis: show the statement is true for the first value, usually n equals one. Write out both sides and show they are equal.",
  "The assumption: assume the statement is true for n equals k. This is not assuming what you want to prove; it is a stepping stone.",
  "The inductive step: use that assumption to show the statement is true for n equals k plus one. For a sum, add the next term to the assumed formula and rearrange it into the formula with k plus one.",
  "The conclusion: it is true for n equals one, and if true for k then true for k plus one, so it is true for all positive integers n. This sentence carries marks, so write it out in full.",
  "For divisibility, write f of k plus one in terms of f of k, which you know is a multiple of the divisor, and show that what is left is a multiple too."
 ],
 "examples": [
  {
   "q": "Prove by induction that $\\sum_{r=1}^n r^2 = \\frac16n(n + 1)(2n + 1)$.",
   "steps": [
    "n = 1: \\ 1 = \\tfrac16(1)(2)(3) \\text{, true}",
    "\\text{Assume } \\sum_{r=1}^k r^2 = \\tfrac16k(k + 1)(2k + 1)",
    "\\sum_{r=1}^{k+1} r^2 = \\tfrac16k(k + 1)(2k + 1) + (k + 1)^2 = \\tfrac16(k + 1)(2k^2 + 7k + 6)",
    "= \\tfrac16(k + 1)(k + 2)(2k + 3) \\text{, the formula with } n = k + 1",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}"
  },
  {
   "q": "Prove by induction that $4^n - 1$ is divisible by $3$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ 4 - 1 = 3 \\text{, divisible by } 3",
    "\\text{Assume } 4^k - 1 = 3m",
    "4^{k+1} - 1 = 4 \\cdot 4^k - 1 = 4(3m + 1) - 1 = 12m + 3 = 3(4m + 1)",
    "\\text{So true for } k + 1 \\text{, and true for all } n \\in \\mathbb Z^+ \\text{ by induction}"
   ],
   "a": "\\text{proved}"
  },
  {
   "q": "Prove by induction that $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}^n = \\begin{pmatrix} 2^n & 0 \\\\ 0 & 3^n \\end{pmatrix}$.",
   "steps": [
    "n = 1: \\text{ both sides are } \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}",
    "\\text{Assume it is true for } n = k",
    "\\begin{pmatrix} 2^k & 0 \\\\ 0 & 3^k \\end{pmatrix}\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix} = \\begin{pmatrix} 2^{k+1} & 0 \\\\ 0 & 3^{k+1} \\end{pmatrix}",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n"
   ],
   "a": "\\text{proved}"
  },
  {
   "q": "Prove by induction that $\\sum_{r=1}^n \\frac{1}{r(r + 1)} = \\frac{n}{n + 1}$.",
   "steps": [
    "n = 1: \\ \\tfrac12 = \\tfrac12 \\text{, true}",
    "\\text{Assume } \\sum_{r=1}^k \\tfrac{1}{r(r + 1)} = \\tfrac{k}{k + 1}",
    "\\tfrac{k}{k + 1} + \\tfrac{1}{(k + 1)(k + 2)} = \\tfrac{k(k + 2) + 1}{(k + 1)(k + 2)} = \\tfrac{(k + 1)^2}{(k + 1)(k + 2)} = \\tfrac{k + 1}{k + 2}",
    "\\text{This is the formula for } n = k + 1 \\text{, so it is true for all } n"
   ],
   "a": "\\text{proved}"
  },
  {
   "q": "Prove by induction that $5^n + 3$ is divisible by $4$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ 5 + 3 = 8 = 4 \\times 2",
    "\\text{Assume } 5^k + 3 = 4m",
    "5^{k+1} + 3 = 5(5^k + 3) - 12 = 20m - 12 = 4(5m - 3)",
    "\\text{So true for } k + 1 \\text{, and for all } n \\text{ by induction}"
   ],
   "a": "\\text{proved}"
  },
  {
   "q": "A sequence has $u_1 = 2$ and $u_{n+1} = 2u_n - 1$. Prove by induction that $u_n = 2^{n-1} + 1$.",
   "steps": [
    "n = 1: \\ 2^0 + 1 = 2 = u_1",
    "\\text{Assume } u_k = 2^{k-1} + 1",
    "u_{k+1} = 2(2^{k-1} + 1) - 1 = 2^k + 1",
    "\\text{This is the formula for } n = k + 1 \\text{, so it is true for all } n"
   ],
   "a": "\\text{proved}"
  },
  {
   "q": "Prove by induction that $2^n > n$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ 2 > 1",
    "\\text{Assume } 2^k > k",
    "2^{k+1} = 2 \\cdot 2^k > 2k \\ge k + 1 \\text{ for } k \\ge 1",
    "\\text{So } 2^{k+1} > k + 1 \\text{, and it is true for all } n \\text{ by induction}"
   ],
   "a": "\\text{proved}"
  },
  {
   "q": "Prove by induction that $\\sum_{r=1}^n r^3 = \\frac14n^2(n + 1)^2$.",
   "steps": [
    "n = 1: \\ 1 = \\tfrac14(1)(4), \\text{ true}",
    "\\text{Assume } \\sum_{r=1}^k r^3 = \\tfrac14k^2(k + 1)^2",
    "\\sum_{r=1}^{k+1} r^3 = \\tfrac14k^2(k + 1)^2 + (k + 1)^3 = \\tfrac14(k + 1)^2(k^2 + 4k + 4)",
    "= \\tfrac14(k + 1)^2(k + 2)^2, \\text{ the formula with } n = k + 1",
    "\\text{True for } n = 1, \\text{ and true for } k \\Rightarrow \\text{ true for } k + 1, \\text{ so true for all } n \\ge 1"
   ],
   "a": "\\text{proved}"
  },
  {
   "q": "Prove by induction that $7^n - 2^n$ is divisible by $5$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ 7 - 2 = 5",
    "\\text{Assume } 7^k - 2^k = 5m",
    "7^{k+1} - 2^{k+1} = 7(7^k - 2^k) + 5 \\times 2^k = 35m + 5 \\times 2^k",
    "= 5(7m + 2^k), \\text{ divisible by } 5",
    "\\text{So it is true for all } n \\ge 1"
   ],
   "a": "\\text{proved}"
  }
 ]
});
