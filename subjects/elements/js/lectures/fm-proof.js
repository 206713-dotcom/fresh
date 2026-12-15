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
 "hook": "So today, we're going to prove that a formula works for every positive whole number, not just the ones we've checked. And by the end, you'll be able to write a proof by induction that earns every mark. Have a look at this. One plus two plus three, up to n, seems to be a half n, times n plus one. It works for one, for two, for ten. But checking a million cases still wouldn't prove the next one. So we need something stronger.",
 "ideas": [
  "Think of a long line of dominoes. To knock them all down, you need two things. First, the first domino has to fall. That's the basis: show the statement is true for n equals one. Work out both sides separately, and show they're equal.",
  "Next, we assume the statement is true for some value, n equals k. So isn't that assuming what we want to prove? Well, no. We're not saying it is true for k. We're saying: suppose it is, and see what follows. Write the assumption out in full, because you'll use it in the next step.",
  "Now the heart of the proof. Show that if it's true for k, it must be true for k plus one. That's each domino knocking over the next. For a sum, take the assumed formula for k terms, and add on the next term, the k plus one th. Then rearrange it into the formula with n replaced by k plus one. It helps to write down that target first, so you know what you're aiming for.",
  "Finally, put the pieces together in words. It's true for n equals one. If it's true for n equals k, then it's true for n equals k plus one. So by mathematical induction, it's true for every positive integer n. This sentence really does carry marks, so don't skip it.",
  "What about divisibility, like proving four to the n, minus one, is always a multiple of three? Here's a neat trick. Look at f of k plus one, minus some multiple of f of k. Choose the multiple so the big powers cancel. If what's left is a multiple of the divisor, then f of k plus one is a multiple too. The same structure works for powers of matrices: multiply the assumed matrix by one more copy, and show it matches."
 ],
 "trap": "The conclusion is part of the proof, and it earns marks. Write it out in full: true for one, and true for k implies true for k plus one, so true for all positive integers.",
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
   "q": "Prove by induction that $3^{2n} + 11$ is divisible by $4$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ 9 + 11 = 20 = 4 \\times 5",
    "\\text{Assume } f(k) = 3^{2k} + 11 \\text{ is divisible by } 4",
    "f(k + 1) - 9f(k) = 3^{2k+2} + 11 - 9 \\cdot 3^{2k} - 99 = -88",
    "f(k + 1) = 9f(k) - 88 = 9f(k) - 4 \\times 22 \\text{, divisible by } 4",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "Check the basis: nine plus eleven is twenty, which is four times five.",
    "Assume it's true for n equals k.",
    "Take away nine times f of k, so the powers of three cancel, leaving minus eighty eight.",
    "So f of k plus one is nine f of k, minus four times twenty two, and both parts are multiples of four.",
    "Then write the full conclusion."
   ]
  },
  {
   "q": "Prove by induction that $\\begin{pmatrix} 3 & -4 \\\\ 1 & -1 \\end{pmatrix}^n = \\begin{pmatrix} 2n + 1 & -4n \\\\ n & 1 - 2n \\end{pmatrix}$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ \\begin{pmatrix} 3 & -4 \\\\ 1 & -1 \\end{pmatrix} \\text{ on both sides}",
    "\\text{Assume } \\begin{pmatrix} 3 & -4 \\\\ 1 & -1 \\end{pmatrix}^k = \\begin{pmatrix} 2k + 1 & -4k \\\\ k & 1 - 2k \\end{pmatrix}",
    "\\begin{pmatrix} 2k + 1 & -4k \\\\ k & 1 - 2k \\end{pmatrix}\\begin{pmatrix} 3 & -4 \\\\ 1 & -1 \\end{pmatrix} = \\begin{pmatrix} 2k + 3 & -4k - 4 \\\\ k + 1 & -2k - 1 \\end{pmatrix}",
    "= \\begin{pmatrix} 2(k + 1) + 1 & -4(k + 1) \\\\ k + 1 & 1 - 2(k + 1) \\end{pmatrix}",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "With n equal to one, the formula gives three, minus four, one, minus one: the matrix itself.",
    "Assume it's true for n equals k.",
    "Multiply by one more copy of the matrix, row by column.",
    "That's exactly the formula with k plus one in place of n.",
    "Then write the full conclusion."
   ]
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
  }
 ]
});
