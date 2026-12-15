/* Elements lecture: Quadratics (Pearson Edexcel 9MA0, Pure Year 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-quad",
 "viz": [
  "plot",
  {
   "f": [
    "x^2-4x+1"
   ],
   "x": [
    -1,
    5
   ],
   "y": [
    -4,
    6
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     2,
     -3,
     "(2, −3)"
    ]
   ]
  }
 ],
 "iv": {
  "3": [
   "plot",
   {
    "f": [
     "x^2-4x+1",
     "x^2-4x+4",
     "x^2-4x+6"
    ],
    "x": [
     -1,
     5
    ],
    "y": [
     -4,
     8
    ],
    "sx": 1,
    "sy": 1
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "x^4-5x^2+4"
    ],
    "x": [
     -2.6,
     2.6
    ],
    "y": [
     -3,
     6
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      -2,
      0
     ],
     [
      -1,
      0
     ],
     [
      1,
      0
     ],
     [
      2,
      0
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to take quadratics apart: how to solve them, where their graphs turn, and how to tell how many roots there are without solving anything. And by the end, you'll be able to find the highest point a thrown ball reaches straight from its equation. Have a look at this curve. It's y equals x squared minus four x plus one, and it bottoms out at the point two, minus three. Every quadratic graph is this same U shape, moved, stretched or flipped. So let's find out how to read it.",
 "ideas": [
  "So how do you actually solve a quadratic? Well, you've got four tools: factorise, complete the square, use the formula, or use your calculator to check. Factorising is quickest when the numbers are kind. When they're not, the formula always works. And here's the picture to keep in your head: the roots of f of x equals zero are exactly where the graph of y equals f of x crosses the x-axis.",
  "Now, completing the square. Take the x squared and x terms, halve the coefficient of x, and write it as a bracket squared, then fix the constant. So x squared minus four x plus one becomes x minus two, all squared, minus three. Why bother? Because a square can never be negative, so the smallest value is minus three, at x equals two. Have a look: that's exactly the turning point on the board. With a number in front of x squared, take it out of the first two terms before you start.",
  "The quadratic formula is just completing the square done once and for all, on a x squared plus b x plus c. x equals minus b, plus or minus the square root of b squared minus four a c, all over two a. Watch the signs: if b is minus five, then minus b is plus five. And the whole of the top sits over two a, not just the square root. If the answer has to be exact, leave the square root as a surd.",
  "So what's the bit under the square root telling us? That's the discriminant, b squared minus four a c. If it's positive, you get two distinct real roots. If it's zero, the plus or minus does nothing, so there's one repeated root and the curve just touches the axis. And if it's negative, there are no real roots at all. Have a look at the three curves: same shape, lifted up, and they go from two crossings to one to none.",
  "Some equations are quadratics in disguise. x to the four minus five x squared plus four looks scary, but let u be x squared and it's u squared minus five u plus four. And x minus five root x plus four is a quadratic in root x. Solve for u first, then go back to x. But here's the trap: every value of u can give two values of x, or none, so check each one.",
  "Quadratics are great models for anything that rises and falls, like the height of a ball. So where's the highest point? Well, it's the turning point, so complete the square and read it off. Then ask whether the answer makes sense: a model for height only works until the ball hits the ground."
 ],
 "examples": [
  {
   "q": "Write $2x^2 - 12x + 7$ in the form $a(x + b)^2 + c$.",
   "steps": [
    "2(x^2 - 6x) + 7",
    "= 2\\left[(x - 3)^2 - 9\\right] + 7",
    "= 2(x - 3)^2 - 11"
   ],
   "a": "2(x - 3)^2 - 11",
   "say": [
    "Take the two out of the first two terms only: two, times x squared minus six x, plus seven.",
    "Complete the square inside: x squared minus six x is x minus three, all squared, minus nine.",
    "Multiply the minus nine by two to get minus eighteen, and minus eighteen plus seven is minus eleven."
   ]
  },
  {
   "q": "Find the values of $k$ for which $x^2 + kx + 9 = 0$ has no real roots.",
   "steps": [
    "b^2 - 4ac < 0 \\Rightarrow k^2 - 36 < 0",
    "(k - 6)(k + 6) < 0",
    "-6 < k < 6"
   ],
   "a": "-6 < k < 6",
   "say": [
    "No real roots means the discriminant is negative: k squared minus thirty-six is less than zero.",
    "Factorise: k minus six, times k plus six, is less than zero.",
    "A U-shaped graph is below the axis between its roots, so k is between minus six and six."
   ]
  },
  {
   "q": "Solve $x^4 - 5x^2 + 4 = 0$.",
   "steps": [
    "\\text{Let } u = x^2: \\ u^2 - 5u + 4 = 0",
    "(u - 1)(u - 4) = 0 \\Rightarrow u = 1 \\text{ or } 4",
    "x = \\pm 1 \\text{ or } x = \\pm 2"
   ],
   "a": "x = \\pm 1,\\ \\pm 2",
   "say": [
    "Let u equal x squared, and it becomes u squared minus five u plus four equals zero.",
    "That factorises to u minus one, times u minus four, so u is one or four.",
    "Now go back to x: x squared is one or four, so x is plus or minus one, or plus or minus two."
   ]
  },
  {
   "q": "Solve $x - 5\\sqrt x + 4 = 0$.",
   "steps": [
    "\\text{Let } u = \\sqrt x: \\ u^2 - 5u + 4 = 0",
    "(u - 1)(u - 4) = 0 \\Rightarrow u = 1 \\text{ or } u = 4",
    "\\sqrt x = 1 \\Rightarrow x = 1; \\quad \\sqrt x = 4 \\Rightarrow x = 16"
   ],
   "a": "x = 1 \\text{ or } x = 16",
   "say": [
    "Let u be root x, so x is u squared, and the equation becomes u squared minus five u plus four equals zero.",
    "It factorises: u is one or u is four.",
    "Square each one to get back to x: x is one or sixteen."
   ]
  },
  {
   "q": "A ball's height is $h = 20t - 5t^2$ metres after $t$ seconds. Find its greatest height and when the model stops being valid.",
   "steps": [
    "h = -5(t^2 - 4t) = -5\\left[(t - 2)^2 - 4\\right]",
    "h = 20 - 5(t - 2)^2 \\Rightarrow \\text{greatest height } 20 \\text{ m at } t = 2",
    "h = 0 \\Rightarrow 5t(4 - t) = 0 \\Rightarrow t = 4"
   ],
   "a": "20\\text{ m; valid for } 0 \\le t \\le 4",
   "say": [
    "Take out minus five, and complete the square inside the bracket.",
    "So h is twenty minus five times t minus two, all squared, and the greatest height is twenty metres, at two seconds.",
    "The ball lands when h is zero, at four seconds, so the model only makes sense from nought to four seconds."
   ]
  }
 ]
});
