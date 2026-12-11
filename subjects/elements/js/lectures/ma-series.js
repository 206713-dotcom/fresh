/* Elements lecture: Sequences and series (Pearson Edexcel 9MA0, Pure Year 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-series",
 "viz": [
  "bars",
  {
   "f": "3+4*(n-1)",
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
   "show": true
  }
 ],
 "iv": {
  "1": [
   "bars",
   {
    "f": "2*1.5^(n-1)",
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
    "c": "rgba(255,214,10,.8)"
   }
  ],
  "2": [
   "bars",
   {
    "f": "16*(1-0.5^n)",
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
    "max": 19,
    "c": "rgba(100,210,255,.8)",
    "yl": "partial sums approach 16"
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "0.5x+3"
    ],
    "x": [
     0,
     10
    ],
    "y": [
     0,
     10
    ],
    "sx": 2,
    "sy": 2,
    "cob": [
     0,
     0,
     6
    ]
   }
  ]
 },
 "hook": "Sequences and series are about patterns that go on and on. Arithmetic ones add the same amount each time, geometric ones multiply, and some geometric series add up to a finite total even with infinitely many terms.",
 "ideas": [
  "An arithmetic sequence adds d each time, so the n th term is a plus n minus one lots of d. Its sum is n over two times two a plus n minus one d: the average of the first and last terms, times how many there are.",
  "A geometric sequence multiplies by r each time, so the n th term is a r to the n minus one. Its sum is a times one minus r to the n, over one minus r.",
  "When the ratio is between minus one and one, the terms shrink towards zero and the sum settles down. The sum to infinity is a over one minus r.",
  "A recurrence relation gives each term from the one before. The sequence may increase, decrease, or repeat in a cycle, which is called periodic."
 ],
 "examples": [
  {
   "q": "An arithmetic series has first term $3$ and common difference $4$. Find the sum of the first $20$ terms.",
   "steps": [
    "S_{20} = \\tfrac{20}{2}\\left[2(3) + 19(4)\\right]",
    "= 10 \\times 82 = 820"
   ],
   "a": "820"
  },
  {
   "q": "A geometric series has first term $8$ and common ratio $\\frac34$. Find its sum to infinity.",
   "steps": [
    "|r| = \\tfrac34 < 1 \\text{, so the sum to infinity exists}",
    "S_\\infty = \\dfrac{8}{1 - \\frac34} = 32"
   ],
   "a": "32"
  },
  {
   "q": "Find the least $n$ for which $1 + 2 + 4 + \\dots + 2^{n-1}$ is greater than $1000$.",
   "steps": [
    "S_n = \\dfrac{1(2^n - 1)}{2 - 1} = 2^n - 1",
    "2^n - 1 > 1000 \\Rightarrow 2^n > 1001",
    "n = 10 \\text{, since } 2^9 = 512 \\text{ and } 2^{10} = 1024"
   ],
   "a": "n = 10"
  }
 ]
});
