/* Elements lecture: Histograms (Cambridge IGCSE 0580, E9.7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-histo",
 "viz": [
  "hist",
  {
   "h": [
    [
     0,
     10,
     0.8
    ],
    [
     10,
     15,
     2.4
    ],
    [
     15,
     20,
     3
    ],
    [
     20,
     30,
     1.2
    ],
    [
     30,
     50,
     0.3
    ]
   ],
   "ax": [
    0,
    50,
    10
   ],
   "hl": 1,
   "xl": "t"
  }
 ],
 "hook": "When classes have different widths, an ordinary bar chart misleads. In a histogram it is the area of each bar, not its height, that shows the frequency.",
 "ideas": [
  "The height of a histogram bar is the frequency density: the frequency divided by the class width. Wide classes get shorter bars for the same frequency.",
  "Because height is frequency over width, the area of each bar, height times width, is the frequency itself.",
  "To estimate how many values are in part of a class, take the same fraction of the bar’s area. Five units out of a class twenty wide is a quarter of its frequency.",
  "The data are continuous, so the bars touch, with no gaps between them."
 ],
 "examples": [
  {
   "q": "A class $10 \\le t < 15$ has frequency $12$. Find the height of its bar.",
   "steps": [
    "\\text{class width} = 5",
    "\\text{frequency density} = \\dfrac{12}{5} = 2.4"
   ],
   "a": "2.4"
  },
  {
   "q": "The bar for the class $20 \\le t < 30$ has height $1.8$. How many values are in this class?",
   "steps": [
    "\\text{frequency} = \\text{frequency density} \\times \\text{width}",
    "= 1.8 \\times 10 = 18"
   ],
   "a": "18"
  },
  {
   "q": "The class $30 \\le t < 50$ has frequency $16$. Estimate how many values lie between $30$ and $35$.",
   "steps": [
    "30 \\text{ to } 35 \\text{ is } \\tfrac{5}{20} = \\tfrac14 \\text{ of the class}",
    "\\tfrac14 \\times 16 = 4"
   ],
   "a": "4"
  },
  {
   "q": "The class $0 \\le t < 5$ has frequency $15$, and the class $5 \\le t < 15$ has frequency $20$. Which bar is taller?",
   "steps": [
    "\\tfrac{15}{5} = 3,\\quad \\tfrac{20}{10} = 2",
    "\\text{The } 0 \\le t < 5 \\text{ bar is taller, though its frequency is smaller}"
   ],
   "a": "0 \\le t < 5"
  },
  {
   "q": "Find the height of the bar for $25$ values in the class $40 \\le m < 60$.",
   "steps": [
    "\\text{frequency density} = \\dfrac{25}{20}",
    "= 1.25"
   ],
   "a": "1.25"
  },
  {
   "q": "The bars for $0 \\le t < 10$, $10 \\le t < 15$ and $15 \\le t < 20$ have heights $0.8$, $2.4$ and $3$. Find the total frequency of these classes.",
   "steps": [
    "10 \\times 0.8 = 8,\\quad 5 \\times 2.4 = 12,\\quad 5 \\times 3 = 15",
    "8 + 12 + 15 = 35"
   ],
   "a": "35"
  }
 ]
});
