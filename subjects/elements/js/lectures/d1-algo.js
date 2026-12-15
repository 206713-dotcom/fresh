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
  "3": [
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
  "4": [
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
 "hook": "So today, we're going to start Decision Maths with the idea everything else is built on: the algorithm. An algorithm is a list of instructions so precise that anyone, or any computer, gets the same answer by following it. And by the end, you'll be able to follow one from a flow chart, sort a list two different ways, pack items into bins, and say how much slower an algorithm gets as a problem grows. In fact, the word algorithm comes from the name of al-Khwarizmi, a mathematician in ninth-century Baghdad.",
 "ideas": [
  "So how do you follow an algorithm? Exactly as it's written, one step at a time, with no shortcuts and no guessing what it's meant to do. Keep a trace table: a column for each variable, and a new row every time something changes. In a flow chart, a rectangle is an instruction, and a diamond is a question with a yes or no answer. The algorithm stops when it reaches the end box, and the output is what it prints there.",
  "Now our first sort, the bubble sort. Compare the first two items, and swap them if they're in the wrong order. Then compare the second and third, and so on to the end. Have a look at the bars: after one pass, the biggest item has bubbled all the way to the end. So each pass can stop one item earlier. And here's the rule for stopping: when a whole pass makes no swaps, the list is sorted.",
  "The quick sort is usually much faster. Choose a pivot, the middle item of the list. For n items that's item n plus one over two, rounding up if it's not a whole number. Write the items smaller than the pivot before it, in their original order, and the larger ones after it. Then do the same to each sublist, with its own middle item, until every item has been a pivot.",
  "Bin packing puts items into as few bins as possible. First-fit puts each item in the first bin with room. First-fit decreasing sorts the items, biggest first, and then does first-fit, which usually does better. Full-bin packing looks for combinations that fill bins exactly. And here's a quick check. The total size divided by the bin size, rounded up, is a lower bound. If you match it, like here with three full bins, you know you can't do better.",
  "So how much slower does an algorithm get as the problem grows? That's its order. If the time is proportional to n squared, we say it has quadratic order. Doubling n multiplies the time by four, and tripling it multiplies by nine. Have a look at the curve: it climbs fast. A bubble sort is quadratic, because it makes at most a half n times n minus one comparisons. Dijkstra's algorithm is quadratic too, and Floyd's is cubic, so doubling n there multiplies the time by eight."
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
  },
  {
   "q": "Step 1: let $a = 1$, $b = 1$. Step 2: let $c = a + b$. Step 3: let $a = b$, then $b = c$. Step 4: if $c > 10$, output $c$ and stop; otherwise go to step 2. Trace the algorithm.",
   "steps": [
    "c = 2\\ (a = 1,\\ b = 2),\\quad c = 3\\ (a = 2,\\ b = 3)",
    "c = 5\\ (a = 3,\\ b = 5),\\quad c = 8\\ (a = 5,\\ b = 8)",
    "c = 13 > 10: \\text{ output } 13"
   ],
   "a": "13",
   "say": [
    "Start with a and b both one. The first time round, c is two, then a becomes one and b becomes two. Next, c is three, a is two and b is three.",
    "Then c is five, with a three and b five, and then c is eight, with a five and b eight.",
    "Next c is thirteen, which is more than ten, so the algorithm outputs thirteen and stops."
   ]
  },
  {
   "q": "Carry out the first pass of a quick sort on $8, 3, 9, 4, 7, 1, 6$, sorting into ascending order.",
   "steps": [
    "7 \\text{ items: the pivot is the } 4\\text{th, which is } 4",
    "\\text{smaller: } 3,\\ 1 \\qquad \\text{larger: } 8,\\ 9,\\ 7,\\ 6",
    "3,\\ 1,\\ \\boxed{4},\\ 8,\\ 9,\\ 7,\\ 6"
   ],
   "a": "3, 1, 4, 8, 9, 7, 6",
   "say": [
    "There are seven items, so the pivot is item seven plus one over two, the fourth one, which is four.",
    "The items smaller than four, in their original order, are three and one. The larger ones are eight, nine, seven and six.",
    "So after the first pass the list is three, one, four, then eight, nine, seven, six, with four fixed in its place."
   ]
  },
  {
   "q": "Find the greatest number of comparisons a bubble sort can need for a list of $8$ items.",
   "steps": [
    "\\text{passes make } 7 + 6 + 5 + 4 + 3 + 2 + 1 \\text{ comparisons}",
    "= \\tfrac12(8)(7) = 28"
   ],
   "a": "28",
   "say": [
    "The first pass makes seven comparisons, the next six, and so on down to one.",
    "That adds up to a half times eight times seven, which is twenty eight."
   ]
  }
 ]
});
