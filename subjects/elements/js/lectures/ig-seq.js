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
  "1": [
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
  "2": [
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
 "hook": "A sequence is a list of numbers that follows a rule. The skill is finding the rule for the nth term, so you can jump straight to the hundredth term without writing out all the others.",
 "ideas": [
  "A linear sequence goes up by the same amount each time. That common difference is the number in front of n. Then adjust: the first term minus the difference gives the constant.",
  "In a quadratic sequence the differences change, but the second differences are constant. Half the second difference is the number in front of n squared. Subtract that n squared part, and what is left is a linear sequence.",
  "An exponential sequence multiplies by the same ratio each time. Its nth term is the first term times the ratio to the power n minus one.",
  "Cubic sequences come from n cubed. Compare the terms with one, eight, twenty seven, sixty four, and see what has been added or multiplied."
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
  }
 ]
});
