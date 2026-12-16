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
   "q": "Let $f(n) = 6^n - 1$. In a proof that $f(n)$ is divisible by $5$, find $f(k + 1) - 6f(k)$.",
   "steps": [
    "f(k + 1) - 6f(k) = 6^{k+1} - 1 - 6^{k+1} + 6",
    "= 5"
   ],
   "a": "5",
   "say": [
    "Multiply out six times f of k, and the powers of six cancel.",
    "That leaves five, a multiple of five, which is just what the proof needs."
   ]
  },
  {
   "q": "In a proof by induction of a formula for $\\sum_{r=1}^n r(r + 2)$, which term do you add to the sum of the first $k$ terms to get the sum of the first $k + 1$ terms?",
   "steps": [
    "\\sum_{r=1}^{k+1} r(r + 2) = \\sum_{r=1}^{k} r(r + 2) + (k + 1)(k + 3)"
   ],
   "a": "(k + 1)(k + 3)",
   "say": [
    "Put r equal to k plus one in the general term: k plus one, times k plus three."
   ]
  },
  {
   "q": "You are proving $\\sum_{r=1}^n r^2 = \\frac16n(n + 1)(2n + 1)$ by induction. What must the sum of the first $k + 1$ terms come to?",
   "steps": [
    "\\text{Replace } n \\text{ by } k + 1: \\ \\tfrac16(k + 1)(k + 2)\\bigl(2(k + 1) + 1\\bigr)",
    "= \\tfrac16(k + 1)(k + 2)(2k + 3)"
   ],
   "a": "\\tfrac16(k + 1)(k + 2)(2k + 3)",
   "say": [
    "Write the formula with k plus one in place of n.",
    "Tidy the last bracket to two k plus three. That's the target to aim for."
   ]
  },
  {
   "q": "Given that $\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}^k = \\begin{pmatrix} 1 & 2k \\\\ 0 & 1 \\end{pmatrix}$, find $\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}^{k+1}$.",
   "steps": [
    "\\begin{pmatrix} 1 & 2k \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & 2 + 2k \\\\ 0 & 1 \\end{pmatrix}",
    "= \\begin{pmatrix} 1 & 2(k + 1) \\\\ 0 & 1 \\end{pmatrix}"
   ],
   "a": "\\begin{pmatrix} 1 & 2k + 2 \\\\ 0 & 1 \\end{pmatrix}",
   "say": [
    "Multiply the assumed matrix by one more copy, row by column.",
    "The top right entry is two k plus two, which is two lots of k plus one."
   ]
  },
  {
   "q": "In a proof that $\\dfrac{d^n}{dx^n}\\left(xe^x\\right) = (x + n)e^x$, differentiate $(x + k)e^x$.",
   "steps": [
    "\\dfrac{d}{dx}\\bigl((x + k)e^x\\bigr) = e^x + (x + k)e^x",
    "= (x + k + 1)e^x"
   ],
   "a": "(x + k + 1)e^x",
   "say": [
    "Use the product rule: the derivative of x plus k is one, so you get e to the x, plus x plus k, times e to the x.",
    "Take out e to the x, and you're left with x plus k plus one. That's the formula for k plus one."
   ]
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
  },
  {
   "q": "Prove by induction that $\\sum_{r=1}^n r(r + 1) = \\frac13n(n + 1)(n + 2)$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ \\text{LHS} = 1 \\times 2 = 2, \\ \\text{RHS} = \\tfrac13(1)(2)(3) = 2",
    "\\text{Assume } \\sum_{r=1}^k r(r + 1) = \\tfrac13k(k + 1)(k + 2)",
    "\\sum_{r=1}^{k+1} r(r + 1) = \\tfrac13k(k + 1)(k + 2) + (k + 1)(k + 2)",
    "= \\tfrac13(k + 1)(k + 2)(k + 3) \\text{, the formula with } n = k + 1",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "When n is one, both sides come to two, so it's true.",
    "Now assume it's true for n equals k.",
    "Add on the next term: k plus one, times k plus two.",
    "Take out k plus one, times k plus two, and what's left is a third of k plus three. That's the formula with k plus one in place of n.",
    "So it's true for one, and true for k means true for k plus one. By induction, it's true for every positive integer."
   ]
  },
  {
   "q": "Prove by induction that $6^n + 4$ is divisible by $5$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ 6 + 4 = 10 = 5 \\times 2",
    "\\text{Assume } f(k) = 6^k + 4 \\text{ is divisible by } 5",
    "f(k + 1) - 6f(k) = 6^{k+1} + 4 - 6^{k+1} - 24 = -20",
    "f(k + 1) = 6f(k) - 20 = 6f(k) - 5 \\times 4 \\text{, divisible by } 5",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "Six plus four is ten, which is five times two.",
    "Assume f of k is a multiple of five.",
    "Take away six lots of f of k, so the powers of six cancel. That leaves minus twenty.",
    "So f of k plus one is six f of k, minus twenty, and both parts are multiples of five.",
    "Then the full conclusion: true for one, and true for k gives true for k plus one, so true for all positive integers."
   ]
  },
  {
   "q": "Prove by induction that $\\begin{pmatrix} 2 & 1 \\\\ 0 & 1 \\end{pmatrix}^n = \\begin{pmatrix} 2^n & 2^n - 1 \\\\ 0 & 1 \\end{pmatrix}$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ \\begin{pmatrix} 2 & 2 - 1 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 0 & 1 \\end{pmatrix} \\text{, true}",
    "\\text{Assume } \\begin{pmatrix} 2 & 1 \\\\ 0 & 1 \\end{pmatrix}^k = \\begin{pmatrix} 2^k & 2^k - 1 \\\\ 0 & 1 \\end{pmatrix}",
    "\\begin{pmatrix} 2^k & 2^k - 1 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 2 & 1 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 2^{k+1} & 2^k + 2^k - 1 \\\\ 0 & 1 \\end{pmatrix}",
    "= \\begin{pmatrix} 2^{k+1} & 2^{k+1} - 1 \\\\ 0 & 1 \\end{pmatrix} \\text{, the formula with } n = k + 1",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "With n equal to one, the formula gives two, one, nought, one: the matrix itself.",
    "Assume it's true for n equals k.",
    "Multiply by one more copy of the matrix. The top right entry is two to the k, plus two to the k, minus one.",
    "Two lots of two to the k make two to the k plus one, so it's the formula with k plus one in place of n.",
    "Then write the full conclusion."
   ]
  },
  {
   "q": "A sequence has $u_1 = 3$ and $u_{n+1} = 3u_n - 2$. Prove by induction that $u_n = 2 \\times 3^{n-1} + 1$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ 2 \\times 3^0 + 1 = 3 = u_1",
    "\\text{Assume } u_k = 2 \\times 3^{k-1} + 1",
    "u_{k+1} = 3u_k - 2 = 3\\left(2 \\times 3^{k-1} + 1\\right) - 2 = 2 \\times 3^k + 1",
    "\\text{This is the formula with } n = k + 1",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "When n is one, the formula gives two times one, plus one, which is three. That matches the first term.",
    "Assume the formula works for the k th term.",
    "Use the recurrence: three times u k, minus two. The three goes into the power, and three minus two leaves one.",
    "So we get two times three to the k, plus one, the formula for the next term.",
    "And that completes the proof by induction."
   ]
  },
  {
   "q": "Prove by induction that $3^n > 2n + 1$ for every integer $n \\ge 2$.",
   "steps": [
    "n = 2: \\ 3^2 = 9 > 5 = 2(2) + 1",
    "\\text{Assume } 3^k > 2k + 1 \\text{ for some } k \\ge 2",
    "3^{k+1} = 3 \\times 3^k > 3(2k + 1) = 6k + 3",
    "6k + 3 > 2k + 3 = 2(k + 1) + 1 \\text{, since } k > 0",
    "\\text{True for } n = 2 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\ge 2"
   ],
   "a": "\\text{proved}",
   "say": [
    "The statement starts at two, so check n equals two: nine is more than five.",
    "Assume it's true for some k, at least two.",
    "Three to the k plus one is three times three to the k, which is more than three times two k plus one.",
    "And six k plus three is certainly more than two k plus three, which is two times k plus one, plus one.",
    "So true for two, and true for k gives true for k plus one. It's true for every whole number from two upwards."
   ]
  },
  {
   "q": "Prove by induction that $\\dfrac{d^n}{dx^n}\\left(\\dfrac{1}{x}\\right) = \\dfrac{(-1)^n n!}{x^{n+1}}$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ \\dfrac{d}{dx}\\left(x^{-1}\\right) = -x^{-2} = \\dfrac{(-1)^1 1!}{x^2}",
    "\\text{Assume } \\dfrac{d^k}{dx^k}\\left(\\dfrac1x\\right) = (-1)^k k!\\,x^{-(k+1)}",
    "\\dfrac{d^{k+1}}{dx^{k+1}}\\left(\\dfrac1x\\right) = (-1)^k k! \\times \\bigl(-(k + 1)\\bigr)x^{-(k+2)}",
    "= \\dfrac{(-1)^{k+1}(k + 1)!}{x^{k+2}} \\text{, the formula with } n = k + 1",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "Differentiate once: minus one over x squared, and the formula gives the same.",
    "Assume the k th derivative is minus one to the k, times k factorial, over x to the k plus one.",
    "Differentiate that once more. The power comes down as minus k plus one, and the power drops by one.",
    "The extra minus sign makes minus one to the k plus one, and k plus one times k factorial is k plus one factorial.",
    "So true for one, and true for k gives true for k plus one. Done by induction."
   ]
  },
  {
   "q": "Prove by induction that $\\sum_{r=1}^n (2r - 1) = n^2$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ 2(1) - 1 = 1 = 1^2",
    "\\text{Assume } \\sum_{r=1}^k (2r - 1) = k^2",
    "\\sum_{r=1}^{k+1} (2r - 1) = k^2 + \\bigl(2(k + 1) - 1\\bigr) = k^2 + 2k + 1",
    "= (k + 1)^2 \\text{, the formula with } n = k + 1",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "The first odd number is one, and one squared is one.",
    "Assume the first k odd numbers add up to k squared.",
    "The next odd number is two k plus one, so the total is k squared plus two k plus one.",
    "That's k plus one, all squared: exactly the formula for k plus one.",
    "So it's true for every positive integer."
   ]
  },
  {
   "q": "Prove by induction that $n^3 + 2n$ is divisible by $3$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ 1 + 2 = 3",
    "\\text{Assume } k^3 + 2k = 3m",
    "(k + 1)^3 + 2(k + 1) = k^3 + 3k^2 + 3k + 1 + 2k + 2",
    "= (k^3 + 2k) + 3(k^2 + k + 1) = 3\\left(m + k^2 + k + 1\\right)",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "One plus two is three, so it's true for one.",
    "Assume k cubed plus two k is three times some whole number m.",
    "Expand k plus one, cubed, and add two k plus two.",
    "Group the k cubed plus two k together. Everything else has a factor of three, so the whole thing is a multiple of three.",
    "Then write the full conclusion."
   ]
  },
  {
   "q": "Prove by induction that $\\begin{pmatrix} 5 & -8 \\\\ 2 & -3 \\end{pmatrix}^n = \\begin{pmatrix} 4n + 1 & -8n \\\\ 2n & 1 - 4n \\end{pmatrix}$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ \\begin{pmatrix} 5 & -8 \\\\ 2 & -3 \\end{pmatrix} \\text{ on both sides}",
    "\\text{Assume } \\begin{pmatrix} 5 & -8 \\\\ 2 & -3 \\end{pmatrix}^k = \\begin{pmatrix} 4k + 1 & -8k \\\\ 2k & 1 - 4k \\end{pmatrix}",
    "\\begin{pmatrix} 4k + 1 & -8k \\\\ 2k & 1 - 4k \\end{pmatrix}\\begin{pmatrix} 5 & -8 \\\\ 2 & -3 \\end{pmatrix} = \\begin{pmatrix} 4k + 5 & -8k - 8 \\\\ 2k + 2 & -4k - 3 \\end{pmatrix}",
    "= \\begin{pmatrix} 4(k + 1) + 1 & -8(k + 1) \\\\ 2(k + 1) & 1 - 4(k + 1) \\end{pmatrix}",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "With n equal to one, the formula gives five, minus eight, two, minus three: the matrix itself.",
    "Assume it's true for n equals k.",
    "Multiply by one more copy, row by column. Take your time with the signs here.",
    "Each entry is the formula with k plus one in place of n.",
    "Then write the full conclusion."
   ]
  },
  {
   "q": "A sequence has $u_1 = 1$ and $u_{n+1} = \\dfrac{u_n}{u_n + 1}$. Prove by induction that $u_n = \\dfrac{1}{n}$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ \\tfrac11 = 1 = u_1",
    "\\text{Assume } u_k = \\tfrac1k",
    "u_{k+1} = \\dfrac{\\frac1k}{\\frac1k + 1} = \\dfrac{1}{1 + k}",
    "\\text{This is the formula with } n = k + 1",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "One over one is one, which is the first term.",
    "Assume the k th term is one over k.",
    "Put that into the recurrence, then multiply top and bottom by k. You get one over one plus k.",
    "That's the formula for the next term.",
    "So by induction, it's true for every positive integer."
   ]
  },
  {
   "q": "Prove by induction that $n! > 2^n$ for every integer $n \\ge 4$.",
   "steps": [
    "n = 4: \\ 4! = 24 > 16 = 2^4",
    "\\text{Assume } k! > 2^k \\text{ for some } k \\ge 4",
    "(k + 1)! = (k + 1) \\times k! > (k + 1) \\times 2^k",
    "k + 1 > 2, \\text{ so } (k + 1) \\times 2^k > 2 \\times 2^k = 2^{k+1}",
    "\\text{True for } n = 4 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\ge 4"
   ],
   "a": "\\text{proved}",
   "say": [
    "It starts at four. Four factorial is twenty four, and two to the four is sixteen. True.",
    "Assume k factorial is more than two to the k, for some k at least four.",
    "k plus one factorial is k plus one, times k factorial, so it's more than k plus one, times two to the k.",
    "And k plus one is more than two, so that's more than two to the k plus one.",
    "So true for four, and true for k gives true for k plus one. It's true for every whole number from four upwards."
   ]
  },
  {
   "q": "Prove by induction that $\\sum_{r=1}^n r \\times 2^{r-1} = (n - 1)2^n + 1$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ \\text{LHS} = 1 \\times 2^0 = 1, \\ \\text{RHS} = 0 \\times 2 + 1 = 1",
    "\\text{Assume } \\sum_{r=1}^k r \\times 2^{r-1} = (k - 1)2^k + 1",
    "\\sum_{r=1}^{k+1} r \\times 2^{r-1} = (k - 1)2^k + 1 + (k + 1)2^k = 2k \\times 2^k + 1",
    "= k \\times 2^{k+1} + 1 = \\bigl((k + 1) - 1\\bigr)2^{k+1} + 1",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "When n is one, both sides come to one.",
    "Assume the formula works for k terms.",
    "Add on the next term, k plus one times two to the k. Together with k minus one lots of two to the k, that's two k lots of two to the k.",
    "And two k times two to the k is k times two to the k plus one, which is the formula with k plus one in place of n.",
    "Then the full conclusion."
   ]
  },
  {
   "q": "Prove by induction that $3^{2n+2} - 8n - 9$ is divisible by $64$ for every positive integer $n$.",
   "steps": [
    "n = 1: \\ 3^4 - 8 - 9 = 64",
    "\\text{Assume } f(k) = 3^{2k+2} - 8k - 9 \\text{ is divisible by } 64",
    "f(k + 1) - 9f(k) = 3^{2k+4} - 8k - 17 - 3^{2k+4} + 72k + 81 = 64k + 64",
    "f(k + 1) = 9f(k) + 64(k + 1) \\text{, divisible by } 64",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{ true for } k + 1 \\text{, so true for all } n \\in \\mathbb Z^+"
   ],
   "a": "\\text{proved}",
   "say": [
    "Eighty one, minus eight, minus nine, is sixty four. True for one.",
    "Assume f of k is a multiple of sixty four.",
    "Take away nine lots of f of k, so the powers of three cancel. What's left is sixty four k plus sixty four.",
    "So f of k plus one is nine f of k, plus sixty four times k plus one. Both parts are multiples of sixty four.",
    "Then write the full conclusion."
   ]
  }
 ]
});
