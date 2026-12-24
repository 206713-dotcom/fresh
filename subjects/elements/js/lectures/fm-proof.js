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

/* The video, written by hand (one part per syllabus point, in order): js/vx/build.js plays these parts as the lesson. */
(function () {
  const R = String.raw, B = (say, d, x) => Object.assign({say, do: d || []}, x || {});
  /* six dominoes that fall one after another, each turning about its bottom right corner */
  const W = 0.22, H = 1.6, tilt = (x0, deg) => {
    const a = -deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), bx = x0 + W;
    return [[x0, 0], [bx, 0], [bx, H], [x0, H]].map(([x, y]) => [+(bx + c * (x - bx) - s * y).toFixed(3), +(s * (x - bx) + c * y).toFixed(3)]);
  };
  const dom = [0, 1, 2, 3, 4, 5].map(i => ({poly: tilt(i * 1.05, 0), fill: true, color: i ? 'blue' : 'yellow', id: 'd' + i}));
  const fall = [0, 1, 2, 3, 4, 5].map(i => ({animate: {id: 'd' + i, to: {poly: tilt(i * 1.05, i < 5 ? 40 : 75)}, dur: 0.7}, at: 0.3 + 0.55 * i}));
  const SQ = [[0, 0], [1, 0], [1, 1], [0, 1]], sh = n => [[0, 0], [1, 0], [1 + n, 1], [n, 1]];
  /* a number under domino i, and the fall started a little later (after the dominoes are drawn) */
  const under = (i, text, color, id) => ({label: [i * 1.05 + 0.11, -0.08], text, anchor: 's', color: color || 'muted', id});
  const fallLate = fall.map(a => ({...a, at: a.at + 1.4}));
  /* a block of a sum, as a tower: rect from height y, h tall */
  const blk = (x, y, h, color, label, id, more) => Object.assign({rect: [[x, y], 1.8, h], fill: true, color, label, id}, more || {});
  EL.lec.specs['fm-proof'].video = {asks: 2, scenes: [
    {part: 'Why we need induction: the four steps', k: [0, 1, 2, 3], layout: 'split', figure: {view: [-0.6, 6.6, -0.6, 2.4], axes: false, grid: false, equal: true}, beats: [
      B("So today, we're going to prove that a statement is true for every positive whole number, not just the ones we've checked. And by the end, you'll be able to prove results about sums, divisibility and powers of matrices by induction, and write the proof so it earns every mark.", [{title: 'Proof by induction'}, {math: R`\text{true for } n = 1, 2, 3, \ldots \text{ (every } n \in \mathbb Z^+)`, id: 'all'}, {math: R`\text{sums} \quad\cdot\quad \text{divisibility} \quad\cdot\quad \text{powers of matrices}`, id: 'uses'}]),
      B("First, why do we need a proof at all? Look at n squared, minus n, plus forty-one. Put in n equals one: forty-one, a prime. n equals two: forty-three, prime. Three: forty-seven, prime.", [{math: R`n^2 - n + 41`, id: 'e'}, {table: [['$n$', '$1$', '$2$', '$3$', '$4$', '$\\cdots$', '$40$'], ['value', '$41$', '$43$', '$47$', '$53$', '$\\cdots$', '$1601$']]}]),
      B("In fact it's prime for every n from one to forty. Forty cases in a row! Surely it's always prime?", [{math: R`n = 1, 2, \ldots, 40: \text{ all prime} \ \Rightarrow\ \text{always prime?}`, id: 'g'}]),
      B("No. At n equals forty-one, it's forty-one squared, which is forty-one times forty-one. Not prime. So checking lots of cases, even forty of them, proves nothing.", [{math: R`n = 41: \ 41^2 - 41 + 41 = 41^2`, id: 'f'}, {strike: 'g'}], {t: R`$n = 41$: $41^2 - 41 + 41 = 41^2$, not prime.`}),
      B("We need a way to cover infinitely many cases in a finite argument. Here's the picture. A long line of dominoes.", [{clear: 'board'}, {draw: dom}]),
      B("To be sure every domino falls, you need just two things. The first one falls. And each domino, when it falls, knocks over the next one.", [...fall]),
      B("Then the first knocks the second, the second knocks the third, and so on forever. Nothing is left standing. That's induction.", [{draw: {label: [2.7, 2.15], text: R`$1 \Rightarrow 2 \Rightarrow 3 \Rightarrow \cdots$`, anchor: 'c', color: 'green', id: 'chain'}}]),
      B("In maths, the dominoes are the statements for n equals one, two, three, and so on. The proof has four parts. First, the basis: show the statement is true for n equals one.", [{draw: [under(0, '$1$', 'yellow', 'u0'), under(1, '$2$', 'muted', 'u1'), under(2, '$3$', 'muted', 'u2')]}, {math: R`\textbf{1. Basis: } \text{true for } n = 1`, id: 's1'}], {t: R`1. Basis: show it is true for $n = 1$.`}),
      B("Second, the assumption: assume it's true for n equals k. We aren't claiming it is. We're saying: suppose this domino falls.", [{draw: under(3, '$k$', 'blue', 'u3')}, {math: R`\textbf{2. Assume: } \text{true for } n = k`, id: 's2'}], {t: R`2. Assumption: assume it is true for $n = k$.`}),
      B("Third, the inductive step: use that assumption to show it must then be true for n equals k plus one. That's one domino knocking over the next.", [{draw: under(4, '$k + 1$', 'green', 'u4')}, {math: R`\textbf{3. Step: } \text{then true for } n = k + 1`, id: 's3'}], {t: R`3. Inductive step: show it is then true for $n = k + 1$.`}),
      B("And fourth, the conclusion, in words. It's true for n equals one. If it's true for n equals k, it's true for n equals k plus one. So by induction, it's true for all positive integers n.", [{math: R`\textbf{4. Conclude: } \text{true for all } n \in \mathbb Z^+`, id: 's4'}, {box: 's4'}], {t: R`4. Conclusion: true for $n = 1$, and true for $k$ implies true for $k + 1$, so true for all $n \in \mathbb Z^+$.`, pause: 1.4}),
      B("Why does each part matter? Without the basis, nothing starts falling. Without the step, the chain breaks. And the conclusion is where you say the chain covers everything. Examiners give a mark for it.", [{clear: 'board'}, {math: R`\text{no basis} \ \Rightarrow\ \text{nothing starts falling}`, id: 'w1'}, {math: R`\text{no step} \ \Rightarrow\ \text{the chain breaks}`, id: 'w2'}, {math: R`\text{no conclusion} \ \Rightarrow\ \text{a mark lost}`, id: 'w3'}]),
      B("Quick check. Pause the video. In the domino picture, which part of the proof is the first domino falling, and which is the gap between neighbours being small enough?", [{try: 'Pause the video and try: which step is the first domino, and which is the gap between neighbours?', seconds: 15}]),
      B("The first domino falling is the basis. Each one being close enough to knock the next is the inductive step, true for k implies true for k plus one.", [{answer: R`\text{first domino: basis};\ \text{the gaps: the inductive step}`}], {pause: 1.4}),
      B("The classic mistake is thinking that checking several values is a proof. Forty cases in a row fooled us at the start.", [{title: 'The common mistake'}, {text: 'It works for $n = 1, 2, \\ldots, 40$, so it works for all $n$.', id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Basis, assumption, inductive step, conclusion. The first domino, and every domino knocking over the next.", [{text: 'Basis, assumption, step, conclusion.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Induction for sums of series', k: [0, 1, 2, 3], layout: 'split', figure: {view: [-0.3, 4.3, -0.4, 4.4], axes: false, grid: false, equal: false}, beats: [
      B("Let's write a full proof for a sum. Prove by induction that the sum of r times three r minus one, from one to n, is n squared, times n plus one.", [{title: 'Sums of series'}, {text: R`Prove that $\displaystyle\sum_{r=1}^{n} r(3r - 1) = n^2(n + 1)$ for all $n \in \mathbb Z^+$.`, id: 'q'}, {draw: [blk(0, 0, 0.5, 'blue', '$1(2)$', 'r1'), blk(0, 0.5, 0.7, 'blue', '$2(5)$', 'r2'), blk(0, 1.2, 0.8, 'blue', '$\\vdots$', 'r3'), blk(0, 2.0, 1.2, 'blue', '$n(3n - 1)$', 'r4'), {label: [2.0, 1.6], text: R`$= n^2(n + 1)$`, anchor: 'e', color: 'white', id: 'tot'}]}], {t: R`Prove that $\sum_{r=1}^{n} r(3r - 1) = n^2(n + 1)$.`}),
      B("Basis. For n equals one, work out the two sides separately. The left is one times two, which is two. The right is one squared times two, which is two. They're equal, so it's true for n equals one.", [{math: R`n = 1: \ \text{LHS} = 1(2) = 2, \quad \text{RHS} = 1^2(2) = 2`, id: 'b'}, {fade: 'r2'}, {fade: 'r3'}, {fade: 'r4'}, {fade: 'tot'}, {draw: {label: [2.0, 0.25], text: R`$2 = 1^2(2)$`, anchor: 'e', color: 'green', id: 'bl'}}], {t: R`$n = 1$: LHS $= 1(2) = 2$, RHS $= 1^2(2) = 2$.`}),
      B("Assumption. Assume it's true for n equals k. Write it out in full, because we're going to use it.", [{math: R`\text{Assume } \sum_{r=1}^{k} r(3r - 1) = k^2(k + 1)`, id: 'a'}, {clear: 'figure'}, {draw: [blk(0, 0, 2.4, 'blue', 'first $k$ terms', 'K'), {label: [2.0, 1.2], text: R`$k^2(k + 1)$`, anchor: 'e', color: 'blue', id: 'Kl'}]}]),
      B("Now, before the step, write down the target: what the formula says for k plus one. Replace every n by k plus one. Then you know exactly where you're heading.", [{math: R`\text{Target: } (k + 1)^2(k + 2)`, id: 't', note: 'n replaced by k + 1'}, {draw: [{rect: [[0, 0], 1.8, 3.6], dashed: true, color: 'yellow', id: 'T'}, {label: [0.9, 3.6], text: R`target: $(k + 1)^2(k + 2)$`, anchor: 'n', color: 'yellow', id: 'Tl'}]}], {t: R`Target: $(k + 1)^2(k + 2)$.`}),
      B("The step. The sum of the first k plus one terms is the sum of the first k, plus the next term. And the next term is r times three r minus one, with r equal to k plus one.", [{clear: 'board'}, {math: R`\sum_{r=1}^{k+1} r(3r - 1) = k^2(k + 1) + (k + 1)(3k + 2)`, id: 'p1', note: 'the assumption, plus the (k+1)th term'}, {draw: [blk(0, 2.4, 1.2, 'yellow', '$(k + 1)$th', 'N'), {label: [2.0, 3.0], text: R`$+\ (k + 1)(3k + 2)$`, anchor: 'e', color: 'yellow', id: 'Nl'}]}], {t: R`$\sum_{r=1}^{k+1} = k^2(k + 1) + (k + 1)(3k + 2)$.`}),
      B("Don't expand. Both terms have a factor of k plus one, and so does the target. So take it out.", [{math: R`= (k + 1)(k^2 + 3k + 2)`, id: 'p2'}]),
      B("The quadratic factorises: k plus one, times k plus two.", [{math: R`= (k + 1)(k + 1)(k + 2) = (k + 1)^2(k + 2)`, id: 'p3'}, {box: 'p3'}], {pause: 1.2}),
      B("That's exactly the target. So if it's true for n equals k, it's true for n equals k plus one.", [{text: 'This is the formula with $n = k + 1$.', tone: 'good'}, {fade: 'Tl'}, {draw: [{rect: [[0, 0], 1.8, 3.6], color: 'green', id: 'ok'}, {label: [0.9, 3.6], text: R`$(k + 1)^2(k + 2)\ \checkmark$`, anchor: 'n', color: 'green', id: 'okl'}]}]),
      B("Conclusion. It's true for n equals one, and if it's true for n equals k, then it's true for n equals k plus one. So by mathematical induction, it's true for all positive integers n.", [{text: R`True for $n = 1$; true for $n = k$ $\Rightarrow$ true for $n = k + 1$; so by induction true for all $n \in \mathbb Z^+$.`, id: 'c'}, {box: 'c'}], {pause: 1.4}),
      B("Notice where the assumption was used: it replaced the first k terms in one go. If your step never uses the assumption, it isn't an induction proof.", [{text: 'The step must use the assumption.', tone: 'accent'}, {draw: [{rect: [[0, 0], 1.8, 2.4], color: 'orange', id: 'Kh'}, {label: [2.0, 0.55], text: 'the assumption', anchor: 'e', color: 'orange', id: 'al'}]}]),
      B("Your turn. Pause the video, and do the inductive step for this one: the sum of two r plus one, from one to n, equals n times n plus two.", [{clear: 'all'}, {try: R`Pause the video and try: the inductive step for $\displaystyle\sum_{r=1}^{n} (2r + 1) = n(n + 2)$.`, seconds: 40}], {t: R`Your turn: the inductive step for $\sum_{r=1}^{n} (2r + 1) = n(n + 2)$.`}),
      B("Assume the sum to k is k times k plus two. Add the next term, two k plus three. That's k squared plus four k plus three, which factorises to k plus one, times k plus three. And that's the formula with n equals k plus one.", [{answer: R`k(k + 2) + (2k + 3) = k^2 + 4k + 3 = (k + 1)(k + 3)`}, {draw: [blk(0, 0, 2.0, 'blue', '$k(k + 2)$', 'K2'), blk(0, 2.0, 1.0, 'yellow', '$2k + 3$', 'N2'), {label: [2.0, 1.5], text: R`$= (k + 1)(k + 3)$`, anchor: 'e', color: 'green', id: 'A2'}]}], {pause: 1.4}),
      B("The common slip is adding the wrong next term: using the k th term again, or substituting k instead of k plus one. The new term always has r equal to k plus one.", [{title: 'The common mistake'}, {clear: 'figure'}, {math: R`k^2(k + 1) + k(3k - 1)`, id: 'bad'}, {strike: 'bad'}, {math: R`k^2(k + 1) + (k + 1)(3k + 2)`, id: 'good'}, {draw: [blk(0, 0, 2.4, 'blue', '$k^2(k + 1)$', 'Kx'), blk(0, 2.4, 1.0, 'pink', '$r = k$', 'Nx', {fill: false, dashed: true}), blk(2.3, 0, 2.4, 'blue', '$k^2(k + 1)$', 'Ky'), blk(2.3, 2.4, 1.2, 'green', '$r = k + 1$', 'Ny')]}]),
      B("So here's the takeaway. Write the target first, add the k plus one th term to the assumption, and factorise towards the target.", [{text: 'Target first; add the $(k + 1)$th term; factorise.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Induction for divisibility', k: [4, 0, 2, 3], layout: 'split', figure: {view: [0.3, 4.7, -150, 2600], axes: true, grid: false, equal: false}, beats: [
      B("Here's a different kind of statement. Seven to the n, minus one, is always divisible by six. Is that believable? Let's look.", [{title: 'Divisibility'}, {math: R`f(n) = 7^n - 1`, id: 'f'}]),
      B("Six, forty-eight, three hundred and forty-two, two thousand four hundred. Six, six times eight, six times fifty-seven, six times four hundred. So far, so good. But we know that's not a proof.", [{draw: {bars: {values: [6, 48, 342, 2400], x0: 1, width: 0.6, showValues: true}}}]),
      B("Look at how each value is made from the one before. Multiply by seven and add six. Six times seven is forty-two, plus six is forty-eight.", [{math: R`f(n + 1) = 7f(n) + 6`, id: 'rec'}], {t: R`$f(n + 1) = 7f(n) + 6$.`}),
      B("So if f of k is a multiple of six, then seven times it is too, and adding six keeps it a multiple of six. That's the inductive step, in one line.", [{highlight: 'rec'}]),
      B("Here's the general trick. Work out f of k plus one, minus m times f of k. Choose m so the big powers cancel. If what's left is a multiple of the divisor, you're done.", [{math: R`f(k + 1) - m\,f(k) = \text{a multiple of the divisor}`, id: 'res'}, {box: 'res'}], {t: R`Show $f(k + 1) - m\,f(k)$ is a multiple of the divisor.`, pause: 1.4}),
      B("Why does that work? Rearrange it. f of k plus one equals m times f of k, plus that multiple. Both pieces are divisible, so the sum is too.", [{math: R`f(k + 1) = m\,f(k) + (\text{multiple})`, id: 'why'}]),
      B("Let's do a harder one. Prove that two to the n plus two, plus three to the two n plus one, is divisible by seven.", [{clear: 'all'}, {title: 'Example'}, {math: R`f(n) = 2^{n+2} + 3^{2n+1}`, id: 'e0'}, {draw: {bars: {values: [35, 259, 2219], x0: 1, width: 0.6, showValues: true}, id: 'fb'}}]),
      B("Basis. f of one is two cubed plus three cubed. Eight plus twenty-seven is thirty-five, which is seven times five. True.", [{math: R`f(1) = 8 + 27 = 35 = 7 \times 5`, id: 'e1'}, {draw: {label: [1, 330], text: R`$7 \times 5$`, anchor: 'n', color: 'green', id: 'b7'}}]),
      B("Assume f of k is divisible by seven. Now write f of k plus one, with each power split up. Two to the k plus three is two times two to the k plus two. Three to the two k plus three is nine times three to the two k plus one.", [{math: R`f(k + 1) = 2 \cdot 2^{k+2} + 9 \cdot 3^{2k+1}`, id: 'e2'}]),
      B("Take away two lots of f of k. The powers of two cancel, and we're left with seven lots of three to the two k plus one.", [{math: R`f(k + 1) - 2f(k) = 7 \cdot 3^{2k+1}`, id: 'e3'}, {draw: [{rect: [[2.7, 0], 0.6, 518], fill: true, color: 'orange', id: 'two'}, {label: [3.35, 260], text: R`$2f(2)$`, anchor: 'e', color: 'orange', id: 'twol'}]}]),
      B("So f of k plus one is two f of k, plus seven times something. Both are multiples of seven, so f of k plus one is too.", [{math: R`f(k + 1) = 2f(k) + 7 \cdot 3^{2k+1}`, id: 'e4'}, {box: 'e4'}, {draw: [{rect: [[2.7, 518], 0.6, 1701], fill: true, color: 'green', id: 'sev'}, {label: [3.35, 1370], text: R`$7 \cdot 3^5$`, anchor: 'e', color: 'green', id: 'sevl'}]}], {pause: 1.2}),
      B("Then the conclusion, in full: true for n equals one, and true for k implies true for k plus one, so by induction it's true for every positive integer n.", [{math: R`\begin{gathered} n = 1 \ \checkmark, \quad k \Rightarrow k + 1 \ \checkmark \\ \Rightarrow\ \text{divisible by } 7 \text{ for all } n \in \mathbb Z^+ \end{gathered}`, id: 'e5'}, {box: 'e5'}]),
      B("Your turn. Pause the video, and prove that eleven to the n, minus six, is divisible by five.", [{clear: 'all'}, {try: R`Pause the video and try: prove $11^n - 6$ is divisible by $5$ for all $n \in \mathbb Z^+$.`, seconds: 45}], {t: R`Your turn: prove $11^n - 6$ is divisible by $5$.`}),
      B("f of one is five. Then f of k plus one, minus eleven f of k, is minus six plus sixty-six. That's sixty, which is five times twelve. So f of k plus one is eleven f of k plus sixty, a multiple of five. Then conclude.", [{answer: R`f(k + 1) - 11f(k) = 60 = 5 \times 12`}, {draw: {bars: {values: [5, 115, 1325], x0: 1, width: 0.6, showValues: true}, id: 'gb'}}], {t: R`$f(1) = 5$; $f(k + 1) - 11f(k) = -6 + 66 = 60 = 5 \times 12$.`, pause: 1.4}),
      B("The mistake is ending with a line like seven times three to the two k plus one, and stopping. You still have to say why f of k plus one is divisible: it's a multiple of f of k, plus a multiple of seven.", [{title: 'The common mistake'}, {text: R`$f(k + 1) - 2f(k) = 7 \cdot 3^{2k+1}$. Done.`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Find f of k plus one, minus m f of k, show it's a multiple of the divisor, and say why that makes f of k plus one divisible.", [{text: R`$f(k + 1) = m\,f(k) + (\text{multiple})$, so divisible.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Induction for powers of matrices', k: [2, 0, 1, 3], layout: 'split', figure: {view: [-0.4, 5.4, -0.4, 1.6], axes: false, grid: false, equal: true}, beats: [
      B("Matrices raised to powers often follow a pattern. Induction is how we prove the pattern holds forever.", [{title: 'Powers of matrices'}, {math: R`M,\ M^2,\ M^3,\ \ldots \ \Rightarrow\ M^n = \ ?`, id: 'pat'}]),
      B("Take the shear one, one, nought, one. Here's the unit square. Apply it once, and the square leans over by one.", [{draw: [{poly: SQ, color: 'muted'}, {poly: SQ, fill: true, color: 'green', id: 's'}]}, {animate: {id: 's', to: {poly: sh(1)}, dur: 1.2}, at: 0.8}, {math: R`\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}`, id: 'm1'}]),
      B("Apply it again: it leans by two. Again: by three. So it looks as if the n th power is one, n, nought, one.", [{animate: {id: 's', to: {poly: sh(2)}, dur: 1}}, {animate: {id: 's', to: {poly: sh(3)}, dur: 1}, at: 1.3}, {math: R`\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}\ ?`, id: 'mn'}]),
      B("The picture convinces us. But a proof needs induction, and the step is the same idea as the picture: one more application of the matrix.", [{text: R`$M^{k+1} = M^k M$: one more step.`, tone: 'accent', id: 'idea'}, {box: 'idea'}], {pause: 1.2}),
      B("Let's prove a harder one. Prove that four, minus three, three, minus two, to the power n, is three n plus one, minus three n, three n, one minus three n.", [{clear: 'all'}, {title: 'Example'}, {math: R`\begin{pmatrix} 4 & -3 \\ 3 & -2 \end{pmatrix}^n = \begin{pmatrix} 3n + 1 & -3n \\ 3n & 1 - 3n \end{pmatrix}`, id: 'q'}]),
      B("Basis. With n equals one, the right side is four, minus three, three, minus two. That's the matrix itself. True.", [{math: R`n = 1: \begin{pmatrix} 4 & -3 \\ 3 & -2 \end{pmatrix} \ \checkmark`, id: 'b'}]),
      B("Assume it's true for n equals k. Then the k plus one th power is the k th power, times the matrix once more.", [{clear: 'board'}, {math: R`M^{k+1} = \begin{pmatrix} 3k + 1 & -3k \\ 3k & 1 - 3k \end{pmatrix}\begin{pmatrix} 4 & -3 \\ 3 & -2 \end{pmatrix}`, id: 's1'}]),
      B("Multiply rows by columns. Top left: four times three k plus one, minus nine k. That's three k plus four. Top right: minus nine k minus three, plus six k. That's minus three k minus three.", [{math: R`= \begin{pmatrix} 12k + 4 - 9k & -9k - 3 + 6k \\ 12k + 3 - 9k & -9k - 2 + 6k \end{pmatrix}`, id: 's2'}]),
      B("Bottom row: three k plus three, and minus three k minus two.", [{math: R`= \begin{pmatrix} 3k + 4 & -3k - 3 \\ 3k + 3 & -3k - 2 \end{pmatrix}`, id: 's3'}]),
      B("Now write each entry in terms of k plus one. Three k plus four is three, k plus one, plus one. Minus three k minus three is minus three, k plus one. And so on.", [{math: R`= \begin{pmatrix} 3(k + 1) + 1 & -3(k + 1) \\ 3(k + 1) & 1 - 3(k + 1) \end{pmatrix}`, id: 's4'}, {box: 's4'}], {pause: 1.2}),
      B("That's the formula with n equals k plus one. Then the conclusion, in full, as always.", [{math: R`\begin{gathered} n = 1 \ \checkmark, \quad k \Rightarrow k + 1 \ \checkmark \\ \Rightarrow\ \text{true for all } n \in \mathbb Z^+ \end{gathered}`, id: 'cc'}, {box: 'cc'}]),
      B("Your turn. Pause the video, and prove that three, nought, two, one, to the power n, is three to the n, nought, three to the n minus one, one.", [{clear: 'board'}, {try: R`Pause the video and try: prove $\begin{pmatrix} 3 & 0 \\ 2 & 1 \end{pmatrix}^n = \begin{pmatrix} 3^n & 0 \\ 3^n - 1 & 1 \end{pmatrix}$.`, seconds: 45}], {t: R`Your turn: prove $\begin{pmatrix} 3 & 0 \\ 2 & 1 \end{pmatrix}^n = \begin{pmatrix} 3^n & 0 \\ 3^n - 1 & 1 \end{pmatrix}$.`}),
      B("The basis is clear. For the step, the bottom left entry is three times, three to the k minus one, plus two. That's three to the k plus one, minus three, plus two: three to the k plus one, minus one. The other entries follow the same way.", [{answer: R`\begin{pmatrix} 3^k & 0 \\ 3^k - 1 & 1 \end{pmatrix}\begin{pmatrix} 3 & 0 \\ 2 & 1 \end{pmatrix} = \begin{pmatrix} 3^{k+1} & 0 \\ 3^{k+1} - 1 & 1 \end{pmatrix}`}], {pause: 1.4}),
      B("The mistake is to stop at three k plus four, and say it matches. It only matches once you show it's the formula with k plus one in place of n.", [{title: 'The common mistake'}, {math: R`\begin{pmatrix} 3k + 4 & -3k - 3 \\ 3k + 3 & -3k - 2 \end{pmatrix}, \text{ so true}`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Multiply the assumed power by one more copy, then rewrite every entry in terms of k plus one.", [{text: R`$M^{k+1} = M^kM$; write each entry in terms of $k + 1$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Why every step matters', k: [0, 3], layout: 'split', figure: {view: [-0.6, 6.6, -0.6, 2.4], axes: false, grid: false, equal: true}, beats: [
      B("Here's a strange one. Let's try to prove that n squared plus n is always odd.", [{title: 'Why every step matters'}, {math: R`n^2 + n \text{ is odd?}`, id: 'q'}, {draw: dom}]),
      B("The inductive step works! Suppose k squared plus k is odd. Then k plus one, squared, plus k plus one, is k squared plus k, plus two k plus two.", [{math: R`(k + 1)^2 + (k + 1) = (k^2 + k) + 2(k + 1)`, id: 's'}, {draw: [0, 1, 2, 3, 4].map(i => ({seg: [[i * 1.05 + 0.32, 1.85], [i * 1.05 + 0.95, 1.85]], arrow: true, color: 'green', id: 'ar' + i}))}]),
      B("That's an odd number plus an even number, which is odd. So if it's true for k, it's true for k plus one.", [{math: R`\text{odd} + \text{even} = \text{odd}`, id: 'oe'}, {draw: {label: [2.7, 2.25], text: R`$k \Rightarrow k + 1\ \checkmark$`, anchor: 'c', color: 'green', id: 'stepok'}}]),
      B("But it's false! One squared plus one is two. Two squared plus two is six. They're all even. So what went wrong?", [{math: R`n = 1: \ 1 + 1 = 2, \text{ even}`, id: 'b'}, {strike: 'q'}, {draw: under(0, R`$n = 1$: even`, 'pink', 'nb')}], {t: R`$n = 1$: $1^2 + 1 = 2$, which is even.`}),
      B("The basis fails. The first domino never falls. The step only says that if one falls, the next does. With no first domino, nothing falls at all.", [{text: 'No basis: no first domino, so nothing falls.', tone: 'accent', id: 'k'}, {box: 'k'}, {draw: {label: [3.8, -0.08], text: 'nothing falls', anchor: 's', color: 'muted', id: 'nf'}}], {pause: 1.4}),
      B("That's why the basis isn't a formality. And it's why the conclusion must mention both parts: true for n equals one, and true for k implies true for k plus one.", [{math: R`\text{true for } n = 1 \quad\textbf{and}\quad k \Rightarrow k + 1`, id: 'both'}, {box: 'both'}, {clear: 'figure'}, {draw: dom}, ...fallLate]),
      B("The conclusion is worth a mark on its own, so here's a sentence you can use every time.", [{clear: 'board'}, {title: 'A conclusion that earns the mark'}, {text: 'The statement is true for $n = 1$. If it is true for $n = k$, then it is true for $n = k + 1$. So, by mathematical induction, it is true for all $n \\in \\mathbb Z^+$.', id: 'c'}, {box: 'c'}], {pause: 1.4}),
      B("And the basis has to be shown, not just stated. Work out both sides for n equals one, separately, and show they match. Writing it works, with no numbers, can lose the mark.", [{math: R`n = 1: \ \text{LHS} = 1(2) = 2, \quad \text{RHS} = 1^2(2) = 2`, id: 'bs', note: 'both sides, with numbers'}, {text: 'When $n = 1$, it works.', id: 'bw'}, {strike: 'bw'}]),
      B("Your turn. Pause the video. A student proves that two to the n is greater than n squared, showing that true for k implies true for k plus one whenever k is at least four. For which n has the student actually proved it?", [{try: R`Pause the video and try: the step works for $k \ge 4$. What else is needed, and which $n$ are proved?`, seconds: 30}], {t: R`Your turn: the step for $2^n > n^2$ works for $k \ge 4$. Which $n$ are proved?`}),
      B("Nothing yet, without a basis. Two to the n is bigger than n squared at n equals five: thirty-two beats twenty-five. So with that as the basis, the proof covers every n from five upwards. At n equals four they're equal, and at three it's false.", [{answer: R`\text{basis } n = 5:\ 32 > 25, \text{ so true for all } n \ge 5`}, {clear: 'figure'}, {draw: [...dom, under(0, '$5$', 'yellow', 'v0'), under(1, '$6$', 'muted', 'v1'), under(2, '$7$', 'muted', 'v2'), under(3, '$8$', 'muted', 'v3'), under(4, '$9$', 'muted', 'v4'), under(5, '$\\cdots$', 'muted', 'v5')]}, ...fallLate], {pause: 1.4}),
      B("So the mistake is treating the basis as a formality, or the conclusion as optional. Both carry the logic, and both carry marks.", [{title: 'The common mistake'}, {text: 'The step works, so it is true.', id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. A proof by induction needs a basis you've shown, a step that uses the assumption, and a conclusion that says both.", [{text: 'Basis shown, step uses the assumption, conclusion says both.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]}
  ]};
})();
