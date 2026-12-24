/* Elements lecture: Sequences (Cambridge IGCSE 0580, E2.7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-seq",
 "viz": [
  "bars",
  {
   "f": "3n+2",
   "n": 7,
   "l": [
    1,
    2,
    3,
    4,
    5,
    6,
    7
   ],
   "show": true
  }
 ],
 "iv": {
  "2": [
   "bars",
   {
    "f": "n^2+2n",
    "n": 7,
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ],
    "show": true,
    "c": "rgba(100,210,255,.8)"
   }
  ],
  "3": [
   "bars",
   {
    "f": "3*2^(n-1)",
    "n": 6,
    "l": [
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "show": true,
    "c": "rgba(255,214,10,.8)"
   }
  ]
 },
 "hook": "So today, we're going to find the rules behind number patterns. And by the end, you'll be able to write the nth term of linear, quadratic, cubic and exponential sequences, and jump straight to the hundredth term. Here's a pattern you might know: one, one, two, three, five, eight. Each term is the sum of the two before it. It's named after Fibonacci, an Italian mathematician who wrote about it in twelve hundred and two, in a puzzle about breeding rabbits.",
 "ideas": [
  "There are two ways to describe a sequence. A term-to-term rule tells you how to get from one term to the next, like add three, or double it. That's great for continuing a pattern, but slow if you want the hundredth term. A position-to-term rule, the nth term, gives any term straight away. We often write it with a small n underneath, so T n is the nth term of sequence T. If T n is three n plus two, the tenth term is thirty two.",
  "So how do you find the nth term of a linear sequence? It goes up by the same amount every time, the common difference. That difference is the number in front of n. Then adjust: the first term minus the difference gives the constant. For five, eight, eleven, the difference is three, and five minus three is two, so it's three n plus two. Have a look at the bars on the board, climbing in equal steps.",
  "In a quadratic sequence the differences change, but the second differences are constant. Here's the key fact: half the second difference is the number in front of n squared. So if the second difference is two, you start with one n squared. Subtract that n squared part from every term, and what's left is a linear sequence. Find its nth term in the usual way, and add the two parts together.",
  "An exponential sequence multiplies by the same ratio each time, rather than adding. Three, six, twelve, twenty four doubles at every step. Its nth term is the first term times the ratio to the power n minus one. Why n minus one? Because the first term hasn't been multiplied at all yet. So this one is three times two to the power n minus one.",
  "Cubic sequences come from n cubed. Compare the terms with one, eight, twenty seven, sixty four, and look for what's been added or multiplied. Two, nine, twenty eight, sixty five is one more than each cube. So its nth term is n cubed plus one. And if the differences take three rounds to become constant, that's a strong hint the sequence is cubic.",
  "Some sequences are disguised versions of ones you already know. Two, five, ten, seventeen looks awkward. But write the square numbers underneath, one, four, nine, sixteen, and you'll see each term is one more. So T n is n squared plus one. In the same way, three, five, nine, seventeen is one more than the powers of two, so it's two to the n, plus one. Always ask yourself: what does this look like?"
 ],
 "examples": [
  {
   "q": "Find the $n$th term of $7, 11, 15, 19, \\dots$",
   "steps": [
    "\\text{Common difference } 4",
    "7 - 4 = 3",
    "u_n = 4n + 3"
   ],
   "a": "4n + 3"
  },
  {
   "q": "Find the $n$th term of $3, 8, 15, 24, 35, \\dots$",
   "steps": [
    "\\text{Differences } 5, 7, 9, 11;\\ \\text{second difference } 2",
    "\\tfrac22 = 1 \\text{, so subtract } n^2: \\ 2, 4, 6, 8",
    "2, 4, 6, 8 \\text{ is } 2n \\text{, so } u_n = n^2 + 2n"
   ],
   "a": "n^2 + 2n"
  },
  {
   "q": "Find the $n$th term of $5, 15, 45, 135, \\dots$",
   "steps": [
    "\\text{Common ratio } 3",
    "u_n = 5 \\times 3^{n-1}"
   ],
   "a": "5 \\times 3^{n-1}"
  },
  {
   "q": "Find the $n$th term of $0, 7, 26, 63, \\dots$",
   "steps": [
    "n^3:\\ \\ 1,\\ 8,\\ 27,\\ 64",
    "\\text{each term is } 1 \\text{ less than } n^3",
    "T_n = n^3 - 1"
   ],
   "a": "n^3 - 1",
   "say": [
    "Write the cube numbers underneath: one, eight, twenty seven, sixty four.",
    "Each term is one less than the cube.",
    "So the nth term is n cubed minus one."
   ]
  },
  {
   "q": "Find the $n$th term of $3, 6, 11, 18, 27, \\dots$",
   "steps": [
    "n^2:\\ \\ 1,\\ 4,\\ 9,\\ 16,\\ 25",
    "\\text{each term is } 2 \\text{ more than } n^2",
    "T_n = n^2 + 2"
   ],
   "a": "n^2 + 2",
   "say": [
    "The second differences are two, so compare with the square numbers.",
    "Each term is two more than the square number.",
    "So the nth term is n squared plus two."
   ]
  }
 ]
});
