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
  "3": [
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
 "hook": "Some curves are easier to describe by how they are traced out than by an equation linking x and y. In parametric form, a third variable, often time, drives both coordinates.",
 "ideas": [
  "With x equals f of t and y equals g of t, every value of the parameter t gives one point. As t runs through its values, the point traces out the curve.",
  "To find the Cartesian equation, eliminate t. Make t the subject of one equation and substitute, or use an identity such as cos squared plus sine squared equals one when the parameter is an angle.",
  "The allowed values of t limit the curve. Work out the range of x and y from the range of t, and state them alongside the Cartesian equation.",
  "To find where a parametric curve meets another curve, substitute the parametric expressions for x and y into the other equation, solve for t, then find the points."
 ],
 "examples": [
  {
   "q": "Find the Cartesian equation of the curve $x = 3\\cos t$, $y = 3\\sin t$.",
   "steps": [
    "\\cos t = \\tfrac x3,\\quad \\sin t = \\tfrac y3",
    "\\cos^2 t + \\sin^2 t = 1 \\Rightarrow \\tfrac{x^2}{9} + \\tfrac{y^2}{9} = 1",
    "x^2 + y^2 = 9"
   ],
   "a": "x^2 + y^2 = 9"
  },
  {
   "q": "A curve has $x = t^2$ and $y = 2t$. Find its Cartesian equation.",
   "steps": [
    "t = \\tfrac y2",
    "x = \\left(\\tfrac y2\\right)^2 \\Rightarrow y^2 = 4x"
   ],
   "a": "y^2 = 4x"
  },
  {
   "q": "Find where the curve $x = t^2$, $y = 2t$ meets the line $y = x - 3$.",
   "steps": [
    "2t = t^2 - 3 \\Rightarrow t^2 - 2t - 3 = 0",
    "(t - 3)(t + 1) = 0 \\Rightarrow t = 3 \\text{ or } t = -1",
    "(9, 6) \\text{ and } (1, -2)"
   ],
   "a": "(9, 6),\\ (1, -2)"
  }
 ]
});
