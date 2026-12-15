/* Elements lecture: Conic sections 1 (Pearson Edexcel 9FM0, Further Pure 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-conics1",
 "viz": [
  "plot",
  {
   "x": [
    -2,
    9
   ],
   "y": [
    -6.5,
    6.5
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
   "vl": [
    -1
   ],
   "pts": [
    [
     1,
     0,
     "focus (1, 0)"
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "4/x"
    ],
    "x": [
     -6,
     6
    ],
    "y": [
     -6,
     6
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      2,
      2,
      "(ct, c/t)"
     ]
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "x/2+2"
    ],
    "x": [
     -2,
     9
    ],
    "y": [
     -6.5,
     6.5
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
      4,
      4,
      "t = 2"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to study two curves you get by slicing through a cone: the parabola and the rectangular hyperbola. And by the end, you'll be able to find tangents and normals to them, using a parameter to keep the algebra tidy. Here's a real use. A satellite dish is a parabola spun round its axis. Signals arriving parallel to the axis all bounce off the dish into one point, the focus. That's where the receiver sits. And the reason it works is one simple property of the curve.",
 "ideas": [
  "Let's start with the parabola y squared equals four a x. Instead of x and y separately, we can describe every point with one parameter, t: the point a t squared, two a t. Check it: two a t, squared, is four a squared t squared, which is four a times a t squared. The focus is the point a, nought, and the directrix is the vertical line x equals minus a.",
  "So what makes it a parabola? Every point on it is the same distance from the focus as from the directrix. Have a look: pick any point on the curve, measure to the focus, then straight across to the directrix. The two distances match. That's actually the definition. And it's why light from a bulb at the focus reflects off a parabolic mirror into a parallel beam.",
  "The rectangular hyperbola, x y equals c squared, is the other curve here. Its parameter form is c t, c over t, and multiplying them gives c squared, as it should. Its asymptotes are the two axes, which cross at right angles; that's why it's called rectangular. Positive t gives the branch in the first quadrant, and negative t the branch in the third.",
  "So how do we find a tangent? We need d y by d x. You can differentiate implicitly, straight from the Cartesian equation. Or use the parameter: d y by d x is d y by d t divided by d x by d t. Then use y minus y one equals m, times x minus x one. The normal is perpendicular to the tangent, so its gradient is minus one over m.",
  "Here's a different question: when is a given straight line a tangent? Substitute y equals m x plus c into the curve's equation. You get a quadratic in x. A tangent touches the curve at just one point, so that quadratic must have a repeated root. Set the discriminant to zero. For y squared equals four a x, that gives c equals a over m.",
  "It's worth having the general tangents and normals ready. At the point a t squared, two a t, the tangent is t y equals x plus a t squared. The normal is y plus t x equals two a t plus a t cubed. And for x y equals c squared, at c t, c over t, the tangent is x plus t squared y equals two c t. Exam questions often build on these, like finding where two tangents meet."
 ],
 "trap": "The directrix of y squared equals four a x is x equals minus a, not x equals a. The focus and the directrix are on opposite sides of the vertex.",
 "examples": [
  {
   "q": "Find the equation of the tangent to $y^2 = 8x$ at the point $(2t^2, 4t)$.",
   "steps": [
    "\\dfrac{dy}{dx} = \\dfrac{4}{4t} = \\dfrac1t",
    "y - 4t = \\tfrac1t(x - 2t^2)",
    "ty = x + 2t^2"
   ],
   "a": "ty = x + 2t^2"
  },
  {
   "q": "Find the equation of the normal to $xy = 16$ at the point $\\left(4t, \\frac4t\\right)$.",
   "steps": [
    "\\dfrac{dy}{dx} = \\dfrac{-4/t^2}{4} = -\\dfrac{1}{t^2}",
    "\\text{normal gradient } t^2",
    "y - \\tfrac4t = t^2(x - 4t)"
   ],
   "a": "y = t^2x - 4t^3 + \\tfrac4t"
  },
  {
   "q": "Find the value of $c$ for which $y = 2x + c$ is a tangent to $y^2 = 8x$.",
   "steps": [
    "(2x + c)^2 = 8x \\Rightarrow 4x^2 + (4c - 8)x + c^2 = 0",
    "(4c - 8)^2 - 16c^2 = 0 \\Rightarrow 64 - 64c = 0",
    "c = 1"
   ],
   "a": "c = 1",
   "say": [
    "Substitute the line into the parabola and collect the terms.",
    "A tangent gives a repeated root, so set the discriminant to zero.",
    "So c is one. That matches c equals a over m, with a equal to two and m equal to two."
   ]
  },
  {
   "q": "Find where the tangents to $y^2 = 4x$ at the points with $t = 1$ and $t = 3$ meet.",
   "steps": [
    "t = 1: \\ y = x + 1;\\quad t = 3: \\ 3y = x + 9",
    "3(x + 1) = x + 9 \\Rightarrow x = 3",
    "y = 4"
   ],
   "a": "(3, 4)",
   "say": [
    "Use t y equals x plus a t squared, with a equal to one.",
    "Substitute the first into the second: x is three.",
    "Then y is four. In general, the tangents at p and q meet at a p q, a times p plus q."
   ]
  },
  {
   "q": "Show that $y = -4x + k$ is a tangent to $xy = 4$ exactly when $k = \\pm 8$.",
   "steps": [
    "x(-4x + k) = 4 \\Rightarrow 4x^2 - kx + 4 = 0",
    "k^2 - 4(4)(4) = 0",
    "k^2 = 64 \\Rightarrow k = \\pm 8"
   ],
   "a": "k = \\pm 8",
   "say": [
    "Substitute the line into the hyperbola, and rearrange into a quadratic.",
    "For a tangent, the discriminant is zero.",
    "So k squared is sixty four, and k is plus or minus eight."
   ]
  },
  {
   "q": "Find the focus and the directrix of $y^2 = 12x$.",
   "steps": [
    "4a = 12 \\Rightarrow a = 3",
    "\\text{focus } (3, 0),\\quad \\text{directrix } x = -3"
   ],
   "a": "(3, 0),\\ x = -3"
  }
 ]
});
