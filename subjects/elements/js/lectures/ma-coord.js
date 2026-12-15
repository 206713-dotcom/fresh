/* Elements lecture: Straight line graphs (Pearson Edexcel 9MA0, Pure Year 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-coord",
 "viz": [
  "plot",
  {
   "f": [
    "0.5x+1",
    "-2x+6"
   ],
   "x": [
    -2,
    6
   ],
   "y": [
    -1,
    5
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     2,
     2,
     "(2, 2)"
    ],
    [
     4,
     -2,
     "(4, −2)"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to pin down straight lines completely: their equations, how they meet, and what they mean in real life. And by the end, you'll be able to take any two points, or a point and a gradient, and write the line's equation in whichever form the question asks for. Have a look at these two lines on the board. One climbs gently, the other drops steeply, and they meet at exactly a right angle. That's not luck, it's in their gradients. So let's find out how.",
 "ideas": [
  "So what's the quickest way to write down a line? Well, if you know one point on it, x one, y one, and its gradient m, then y minus y one equals m, times x minus x one. No need to find the intercept first. And when a question asks for the form a x plus b y plus c equals zero, it wants whole numbers, so clear any fractions and bring everything to one side.",
  "How do you spot parallel lines? Their gradients are equal, so they never meet. And perpendicular lines? Here's the surprising part. Their gradients multiply to minus one. So if one line has gradient a half, the perpendicular one has gradient minus two: flip it and change the sign. Have a look at the board: gradients a half and minus two, and a perfect right angle where they cross.",
  "To find the distance between two points, use Pythagoras. The horizontal gap squared, plus the vertical gap squared, then square root. And that's how you get areas too. If two sides of a triangle are perpendicular, find each length with the distance formula, then it's a half, times base, times height.",
  "Straight lines are everywhere in modelling. So what do the numbers mean? The gradient is a rate of change: pounds per hour, or degrees Fahrenheit per degree Celsius. The intercept is the starting value, when the input is zero. And always ask whether the model still makes sense far outside the data."
 ],
 "examples": [
  {
   "q": "Find the equation of the line through $(2, -1)$ and $(6, 7)$, in the form $ax + by + c = 0$.",
   "steps": [
    "m = \\dfrac{7 - (-1)}{6 - 2} = 2",
    "y + 1 = 2(x - 2) \\Rightarrow y = 2x - 5",
    "2x - y - 5 = 0"
   ],
   "a": "2x - y - 5 = 0",
   "say": [
    "The gradient is the change in y over the change in x: eight over four, which is two.",
    "Use y minus y one equals m, times x minus x one, with the point two, minus one, and tidy up to y equals two x minus five.",
    "Bring everything to one side with whole numbers: two x minus y minus five equals zero."
   ]
  },
  {
   "q": "Find where $y = \\frac12x + 1$ meets the perpendicular line through $(4, -2)$.",
   "steps": [
    "m = -2: \\ y + 2 = -2(x - 4) \\Rightarrow y = -2x + 6",
    "\\tfrac12 x + 1 = -2x + 6 \\Rightarrow x = 2",
    "y = 2"
   ],
   "a": "(2, 2)",
   "say": [
    "The given line has gradient a half, so the perpendicular one has gradient minus two, through four, minus two.",
    "Set the two equations equal and solve: x equals two.",
    "Put it back in, and y equals two, so they meet at two, two."
   ]
  },
  {
   "q": "A plumber charges $C = 35 + 28h$ pounds for a job lasting $h$ hours. Interpret the gradient and the intercept.",
   "steps": [
    "\\text{Gradient } 28: \\text{ each extra hour costs 28 pounds}",
    "\\text{Intercept } 35: \\text{ a fixed call-out charge}"
   ],
   "a": "28 \\text{ per hour; } 35 \\text{ fixed}",
   "say": [
    "The gradient, twenty-eight, is the cost of each extra hour.",
    "The intercept, thirty-five, is what you pay before any time is spent: a fixed call-out charge."
   ]
  },
  {
   "q": "The points $A$, $B$ and $C$ are $(1, 2)$, $(5, 4)$ and $(3, 8)$. Show that angle $ABC$ is a right angle, and find the area of triangle $ABC$.",
   "steps": [
    "m_{AB} = \\tfrac{4 - 2}{5 - 1} = \\tfrac12, \\quad m_{BC} = \\tfrac{8 - 4}{3 - 5} = -2",
    "m_{AB} \\times m_{BC} = \\tfrac12 \\times (-2) = -1, \\text{ so } AB \\perp BC",
    "AB = \\sqrt{4^2 + 2^2} = \\sqrt{20},\\quad BC = \\sqrt{2^2 + 4^2} = \\sqrt{20}",
    "\\text{Area} = \\tfrac12 \\times \\sqrt{20} \\times \\sqrt{20} = 10"
   ],
   "a": "\\text{area } 10",
   "say": [
    "Work out the two gradients that meet at B: A B has gradient a half, and B C has gradient minus two.",
    "A half times minus two is minus one, so the lines are perpendicular, and angle A B C is a right angle.",
    "Now the two sides at B, by Pythagoras: each one is root twenty long.",
    "They're the base and height, so the area is a half times root twenty times root twenty, which is ten."
   ]
  }
 ]
});
