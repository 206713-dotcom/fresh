/* Elements lecture: Functions and graphs (Pearson Edexcel 9MA0, Pure Year 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-functions",
 "viz": [
  "plot",
  {
   "f": [
    "abs(2x-1)",
    "5"
   ],
   "x": [
    -4,
    5
   ],
   "y": [
    -1,
    8
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     -2,
     5,
     "x = −2"
    ],
    [
     3,
     5,
     "x = 3"
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "x^2",
     "2x+1"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -3,
     9
    ],
    "sx": 1,
    "sy": 1,
    "hl": [
     4
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "e^x",
     "ln(x)",
     "x"
    ],
    "x": [
     -3,
     5
    ],
    "y": [
     -3,
     5
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "#ffd60a",
     "rgba(245,245,247,.45)"
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "abs(x^2-4)",
     "x^2-4"
    ],
    "x": [
     -3.5,
     3.5
    ],
    "y": [
     -5,
     8
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#ffd60a",
     "rgba(41,151,255,.5)"
    ]
   }
  ],
  "5": [
   "plot",
   {
    "f": [
     "x^2",
     "2*(x-1)^2+1"
    ],
    "x": [
     -3,
     4
    ],
    "y": [
     -1,
     9
    ],
    "sx": 1,
    "sy": 1
   }
  ]
 },
 "hook": "So today, we're going to treat functions like machines you can chain together, run backwards, and reflect. And by the end, you'll be able to take a function, find its inverse, and say exactly which inputs it's allowed. Have a look at this V shape. It's the modulus of two x minus one, and wherever it would have dipped below the axis, it's been bounced back up. The line at height five crosses it twice, at minus two and three. So let's see why.",
 "ideas": [
  "So what does the modulus do? Well, it makes any number positive: the modulus of minus three is three. So to solve the modulus of two x minus one equals five, the inside could be five, or it could be minus five. Solve both: x is three, or x is minus two. Have a look at the board: those are exactly the two crossings.",
  "What does y equals the modulus of a x plus b look like? It's a V, with its point on the x-axis where the inside is zero, at x equals minus b over a. Now for an inequality like the modulus of two x minus one greater than x, sketch both graphs. Find where the line meets each arm of the V, then read off where the V is above the line. Here that's x less than a third, or x greater than one.",
  "A function gives exactly one output for each input. If different inputs always give different outputs, it's one-to-one. If two inputs can share an output, like x squared giving four for both two and minus two, it's many-to-one. And here's why that matters: only one-to-one functions can be run backwards, so only they have inverses. Have a look at the board: one horizontal line hits x squared twice.",
  "Now composite functions. f g of x means do g first, then f. That feels backwards, but it's because g is closest to the x. To find an inverse, write y equals f of x, rearrange for x, then swap the letters. And the domain of the inverse is the range of the original. The graph of the inverse is its reflection in the line y equals x, like e to the x and l n x on the board.",
  "What's the difference between the modulus of f of x and f of the modulus of x? The modulus of f of x takes the outputs and makes them positive, so any part below the x-axis is reflected up. Have a look at the board. f of the modulus of x is different: it feeds in positive inputs only, so the right-hand half of the graph is copied onto the left. That makes the new graph symmetrical about the y-axis.",
  "When you combine transformations, do them one at a time. Changes inside the bracket affect x, and they happen in the opposite way to what you'd expect. Changes outside affect y, and they do what they say. Track a key point, like the vertex, through each step. Have a look at x squared turning into two, times x minus one, all squared, plus one.",
  "Functions are great for modelling, but every model has limits. So what's a sensible domain? A ball's height only makes sense from when it's thrown to when it lands, and a population can't be negative. Say what the model assumes, where it breaks down, and how you might improve it, perhaps with a different kind of function."
 ],
 "examples": [
  {
   "q": "Solve $|2x - 1| = 5$.",
   "steps": [
    "2x - 1 = 5 \\Rightarrow x = 3",
    "2x - 1 = -5 \\Rightarrow x = -2"
   ],
   "a": "x = 3 \\text{ or } x = -2",
   "say": [
    "The inside could be plus five: two x minus one equals five, so x is three.",
    "Or it could be minus five: two x minus one equals minus five, so x is minus two."
   ]
  },
  {
   "q": "$f(x) = e^x + 2$ for $x \\in \\mathbb R$. Find $f^{-1}(x)$ and state its domain.",
   "steps": [
    "y = e^x + 2 \\Rightarrow x = \\ln(y - 2)",
    "f^{-1}(x) = \\ln(x - 2)",
    "\\text{The range of } f \\text{ is } f(x) > 2 \\text{, so the domain of } f^{-1} \\text{ is } x > 2"
   ],
   "a": "f^{-1}(x) = \\ln(x - 2),\\ x > 2",
   "say": [
    "Write y equals e to the x plus two, and rearrange: x equals l n of y minus two.",
    "Swap the letters: f inverse of x is l n of x minus two.",
    "The range of f is everything above two, so that's the domain of the inverse: x greater than two."
   ]
  },
  {
   "q": "$f(x) = x^2$ and $g(x) = 2x + 1$. Solve $fg(x) = gf(x)$.",
   "steps": [
    "fg(x) = (2x + 1)^2,\\quad gf(x) = 2x^2 + 1",
    "4x^2 + 4x + 1 = 2x^2 + 1 \\Rightarrow 2x^2 + 4x = 0",
    "2x(x + 2) = 0 \\Rightarrow x = 0 \\text{ or } x = -2"
   ],
   "a": "x = 0,\\ -2",
   "say": [
    "f g means g first: two x plus one, all squared. And g f is two x squared plus one.",
    "Set them equal and simplify: two x squared plus four x equals zero.",
    "Factorise: two x times x plus two, so x is nought or minus two."
   ]
  },
  {
   "q": "Solve $|2x - 1| > x$.",
   "steps": [
    "\\text{Right arm: } 2x - 1 = x \\Rightarrow x = 1",
    "\\text{Left arm: } -(2x - 1) = x \\Rightarrow x = \\tfrac13",
    "\\text{From the sketch, the V is above the line outside these: } x < \\tfrac13 \\text{ or } x > 1"
   ],
   "a": "x < \\tfrac13 \\text{ or } x > 1",
   "say": [
    "Sketch the V and the line y equals x. The right arm is two x minus one, and it meets the line at x equals one.",
    "The left arm is minus, two x minus one, and it meets the line at x equals a third.",
    "The V is above the line outside those two points, so x is less than a third, or greater than one."
   ]
  },
  {
   "q": "$f(x) = x^2 + 1$, $x \\ge 0$. State the range of $f$, find $f^{-1}(x)$ and give its domain.",
   "steps": [
    "x \\ge 0 \\Rightarrow f(x) \\ge 1",
    "y = x^2 + 1 \\Rightarrow x = \\sqrt{y - 1}",
    "f^{-1}(x) = \\sqrt{x - 1}, \\quad x \\ge 1"
   ],
   "a": "f(x) \\ge 1;\\ f^{-1}(x) = \\sqrt{x - 1},\\ x \\ge 1",
   "say": [
    "With x at least nought, x squared plus one is at least one, so the range is f of x at least one.",
    "Rearrange y equals x squared plus one: x is the square root of y minus one, the positive root because x is at least nought.",
    "So f inverse of x is root of x minus one, and its domain is the range of f: x at least one."
   ]
  }
 ]
});
