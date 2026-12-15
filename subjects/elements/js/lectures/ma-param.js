/* Elements lecture: Parametric equations (Pearson Edexcel 9MA0, Pure Year 2 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-param",
 "viz": [
  "plot",
  {
   "x": [
    -5,
    10
   ],
   "y": [
    -6,
    6
   ],
   "sx": 1,
   "sy": 1,
   "par": [
    {
     "x": "3cos(t)",
     "y": "3sin(t)",
     "t": [
      0,
      "2pi"
     ]
    },
    {
     "x": "t^2",
     "y": "2t",
     "t": [
      -3,
      3
     ]
    }
   ]
  }
 ],
 "iv": {
  "4": [
   "plot",
   {
    "f": [
     "x-3"
    ],
    "x": [
     -1,
     10
    ],
    "y": [
     -4,
     7
    ],
    "sx": 1,
    "sy": 1,
    "par": [
     {
      "x": "t^2",
      "y": "2t",
      "t": [
       -3,
       3
      ]
     }
    ],
    "pts": [
     [
      9,
      6,
      "(9, 6)"
     ],
     [
      1,
      -2,
      "(1, −2)"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to describe curves in a new way: instead of linking y straight to x, we'll give both of them as functions of a third letter, t. And by the end, you'll be able to describe the path of a moving object, and turn it back into an ordinary equation. Have a look at the board. The circle and the sideways parabola are both drawn by a point moving as t changes. Think of t as time, and the curve as the trail it leaves. So let's follow one.",
 "ideas": [
  "So what's a parametric equation? Instead of y equals something in x, you get two equations: x equals f of t and y equals g of t. Pick a value of t, work out x and y, and you've got a point. Do that for lots of values of t, and the points trace out the curve. It's like a set of instructions for where to be at each moment.",
  "How do you get back to an ordinary Cartesian equation? Get rid of t. Sometimes you can make t the subject of one equation and substitute it into the other. But when the parameter's inside sine and cos, use an identity instead. If x is three cos t and y is three sine t, then cos t is x over three and sine t is y over three. And sine squared plus cos squared is one, so x squared plus y squared is nine.",
  "Some patterns are worth recognising. x equals a plus r cos t, and y equals b plus r sine t, is a circle with centre a, b and radius r. So x equals two plus five cos t, y equals minus four plus five sine t is the circle centred at two, minus four, with radius five. And x equals five t, y equals five over t multiplies to give x y equals twenty-five, a reciprocal curve. And x equals five t, y equals three t squared, gives twenty-five y equals three x squared, a parabola.",
  "But here's the trap. The parametric curve might only be part of the Cartesian one. If t can only be between nought and pi, then y equals three sine t is never negative, so you only get the top half of the circle. So always work out the domain and range from the allowed values of t, and state them with your Cartesian equation.",
  "How do you find where a parametric curve meets a line? Put the x and y expressions into the line's equation. Now you've got an equation in t alone. Solve it, then put each value of t back into x and y to get the points. Have a look at the board: t equals three and t equals minus one give the two crossing points.",
  "Parametric equations are perfect for motion. Let t be time, so x and y give the position. If an object moves with constant velocity from one point to another, x and y each change at a steady rate. So x equals the starting x plus a rate times t, and the same for y. Then you can answer questions like where it is after three seconds, or when it crosses a line."
 ],
 "examples": [
  {
   "q": "Find the Cartesian equation of the curve $x = 3\\cos t$, $y = 3\\sin t$.",
   "steps": [
    "\\cos t = \\tfrac x3,\\quad \\sin t = \\tfrac y3",
    "\\cos^2 t + \\sin^2 t = 1 \\Rightarrow \\tfrac{x^2}{9} + \\tfrac{y^2}{9} = 1",
    "x^2 + y^2 = 9"
   ],
   "a": "x^2 + y^2 = 9",
   "say": [
    "Rearrange each one: cos t is x over three, and sine t is y over three.",
    "Use cos squared plus sine squared equals one: x squared over nine plus y squared over nine equals one.",
    "Multiply by nine: x squared plus y squared equals nine, a circle of radius three."
   ]
  },
  {
   "q": "A curve has $x = t^2$ and $y = 2t$. Find its Cartesian equation.",
   "steps": [
    "t = \\tfrac y2",
    "x = \\left(\\tfrac y2\\right)^2 \\Rightarrow y^2 = 4x"
   ],
   "a": "y^2 = 4x",
   "say": [
    "Make t the subject of the simpler equation: t is y over two.",
    "Substitute into x: x is y over two, all squared, so y squared equals four x."
   ]
  },
  {
   "q": "Find where the curve $x = t^2$, $y = 2t$ meets the line $y = x - 3$.",
   "steps": [
    "2t = t^2 - 3 \\Rightarrow t^2 - 2t - 3 = 0",
    "(t - 3)(t + 1) = 0 \\Rightarrow t = 3 \\text{ or } t = -1",
    "(9, 6) \\text{ and } (1, -2)"
   ],
   "a": "(9, 6),\\ (1, -2)",
   "say": [
    "Put the parametric x and y into the line: two t equals t squared minus three, so t squared minus two t minus three equals zero.",
    "Factorise: t is three or minus one.",
    "Put each t back in to get the points: nine, six and one, minus two."
   ]
  },
  {
   "q": "Find the Cartesian equation of the curve $x = 2 + 5\\cos t$, $y = -4 + 5\\sin t$, $0 \\le t < 2\\pi$.",
   "steps": [
    "\\cos t = \\tfrac{x - 2}{5}, \\quad \\sin t = \\tfrac{y + 4}{5}",
    "\\left(\\tfrac{x - 2}{5}\\right)^2 + \\left(\\tfrac{y + 4}{5}\\right)^2 = 1",
    "(x - 2)^2 + (y + 4)^2 = 25"
   ],
   "a": "(x - 2)^2 + (y + 4)^2 = 25",
   "say": [
    "Rearrange for cos t and sine t.",
    "Square them and add: the total is one.",
    "Multiply by twenty-five: a circle with centre two, minus four and radius five."
   ]
  },
  {
   "q": "A curve has $x = \\sin t$, $y = \\cos 2t$ for $-\\frac\\pi2 \\le t \\le \\frac\\pi2$. Find its Cartesian equation and the domain of $x$.",
   "steps": [
    "\\cos 2t = 1 - 2\\sin^2 t",
    "y = 1 - 2x^2",
    "-\\tfrac\\pi2 \\le t \\le \\tfrac\\pi2 \\Rightarrow -1 \\le x \\le 1"
   ],
   "a": "y = 1 - 2x^2,\\ -1 \\le x \\le 1",
   "say": [
    "Use the double angle formula with only sine in it: cos two t is one minus two sine squared t.",
    "And sine t is x, so y is one minus two x squared.",
    "As t runs from minus pi over two to pi over two, sine t runs from minus one to one, so that's the domain."
   ]
  },
  {
   "q": "A boat moves with constant velocity from $(1, 8)$ at $t = 0$ to $(6, 20)$ at $t = 5$. Find parametric equations for its path, and its position at $t = 2$.",
   "steps": [
    "x: \\ \\tfrac{6 - 1}{5} = 1 \\text{ per unit time}; \\quad y: \\ \\tfrac{20 - 8}{5} = 2.4",
    "x = 1 + t, \\quad y = 8 + 2.4t, \\quad 0 \\le t \\le 5",
    "t = 2: \\ (3, 12.8)"
   ],
   "a": "x = 1 + t,\\ y = 8 + 2.4t;\\ (3, 12.8)",
   "say": [
    "x goes up by five in five units of time, so one per unit; y goes up by twelve, so two point four per unit.",
    "So x is one plus t and y is eight plus two point four t, for t from nought to five.",
    "Put t equals two: the boat is at three, twelve point eight."
   ]
  }
 ]
});
