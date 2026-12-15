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
 "hook": "So today, we're going to draw and read histograms, charts where the area of each bar tells you the frequency. And by the end, you'll be able to find frequencies from any histogram, even when the classes have different widths. Here's why it matters. Imagine grouping people's ages as nought to ten, ten to twenty, and then twenty to eighty. That last class is so wide that an ordinary bar chart would make it look enormous. A histogram fixes that by spreading each frequency across the width of its class.",
 "ideas": [
  "Why can't we just use a bar chart? Because when the classes have different widths, a wide class collects more values just by being wide. So the height of a histogram bar isn't the frequency. It's the frequency density, the frequency divided by the class width. Have a look at the board: the wide classes get shorter bars for the same frequency. And label the vertical axis frequency density, never frequency.",
  "Here's the surprising part. Because the height is frequency over width, the area of each bar, height times width, is the frequency itself. So in a histogram, it's the area that shows how many values there are, not the height. A tall, thin bar can hold fewer values than a short, wide one. Whenever you're stuck, think area.",
  "What if you need just part of a class? Take the same fraction of the bar's area. If you want the values from thirty to thirty five, and the class runs from thirty to fifty, that's five units out of twenty, a quarter of the bar. So it's about a quarter of the class frequency. It's an estimate, because we're assuming the values are spread evenly across the class.",
  "Finally, the bars in a histogram touch, with no gaps between them. That's because the data are continuous, so one class runs straight into the next. The horizontal axis is a proper number scale, not just labels. And every bar's width must match its class exactly."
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
