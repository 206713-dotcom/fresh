/* Elements lecture: Algorithms (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-algo",
 "viz": [
  "bars",
  {
   "v": [
    2,
    5,
    1,
    6,
    8
   ],
   "show": true,
   "hl": [
    4
   ],
   "yl": "after the first pass of a bubble sort"
  }
 ],
 "iv": {
  "2": [
   "table",
   {
    "h": [
     "bin",
     "items",
     "total"
    ],
    "r": [
     [
      "1",
      "8, 2",
      "10"
     ],
     [
      "2",
      "7, 3",
      "10"
     ],
     [
      "3",
      "6, 4",
      "10"
     ]
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "x^2"
    ],
    "x": [
     0,
     10
    ],
    "y": [
     0,
     100
    ],
    "sx": 2,
    "sy": 20,
    "xl": "n",
    "yl": "time"
   }
  ]
 },
 "hook": "An algorithm is a precise list of instructions that always works. Decision Mathematics begins with algorithms for sorting lists and packing bins, and with a way to measure how much work an algorithm needs.",
 "ideas": [
  "A bubble sort compares neighbouring items and swaps them if they are in the wrong order. After each pass, the largest unsorted item has bubbled to its final place, so each pass can stop one item earlier.",
  "A quick sort picks a pivot, the middle item, and splits the list into the items smaller and larger than it. Each sublist is then sorted the same way, until every item has been a pivot.",
  "Bin packing puts items into as few bins as possible. First-fit puts each item in the first bin with room; first-fit decreasing sorts the items largest first, which usually does better. The total size divided by the bin size, rounded up, is a lower bound.",
  "The order of an algorithm describes how its run time grows. If the time is proportional to n squared, doubling the size of the problem multiplies the time by four."
 ],
 "examples": [
  {
   "q": "Carry out the first pass of a bubble sort on $5, 2, 8, 1, 6$, sorting into ascending order.",
   "steps": [
    "5, 2 \\text{ swap} \\to 2, 5, 8, 1, 6",
    "8, 1 \\text{ swap} \\to 2, 5, 1, 8, 6",
    "8, 6 \\text{ swap} \\to 2, 5, 1, 6, 8"
   ],
   "a": "2, 5, 1, 6, 8"
  },
  {
   "q": "Items of sizes $8, 7, 6, 4, 3, 2$ are packed into bins of size $10$. Find a lower bound for the number of bins, and show it can be achieved.",
   "steps": [
    "\\text{total} = 30",
    "\\left\\lceil \\tfrac{30}{10} \\right\\rceil = 3",
    "\\text{First-fit decreasing: } 8 + 2,\\ 7 + 3,\\ 6 + 4 \\text{ uses } 3 \\text{ bins, which is optimal}"
   ],
   "a": "3"
  },
  {
   "q": "An algorithm of order $n^2$ takes $4$ seconds for $500$ items. Estimate the time for $1500$ items.",
   "steps": [
    "n \\text{ is multiplied by } 3",
    "\\text{time} \\propto n^2 \\text{, so it is multiplied by } 9",
    "4 \\times 9 = 36 \\text{ s}"
   ],
   "a": "36\\text{ s}"
  }
 ]
});
