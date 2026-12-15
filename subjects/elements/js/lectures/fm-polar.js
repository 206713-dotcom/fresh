/* Elements lecture: Polar coordinates (Pearson Edexcel 9FM0, Core Pure 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-polar",
 "viz": [
  "plot",
  {
   "x": [
    -1.2,
    4.6
   ],
   "y": [
    -2.25,
    2.25
   ],
   "sx": 1,
   "sy": 1,
   "pol": [
    {
     "r": "2*(1+cos(t))",
     "t": [
      0,
      "2pi"
     ]
    }
   ],
   "pts": [
    [
     1.5,
     2.598,
     "θ = π/3"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "x": [
     -1,
     5
    ],
    "y": [
     -2.3,
     2.3
    ],
    "sx": 1,
    "sy": 1,
    "pol": [
     {
      "r": "4*cos(t)",
      "t": [
       "-pi/2",
       "pi/2"
      ]
     }
    ]
   }
  ],
  "2": [
   "plot",
   {
    "x": [
     -2.6,
     2.6
    ],
    "y": [
     -2.25,
     2.25
    ],
    "sx": 1,
    "sy": 1,
    "pol": [
     {
      "r": "2*cos(2*t)",
      "t": [
       0,
       "2pi"
      ]
     }
    ]
   }
  ],
  "3": [
   "plot",
   {
    "x": [
     -1.6,
     5.6
    ],
    "y": [
     -3.4,
     3.4
    ],
    "sx": 1,
    "sy": 1,
    "pol": [
     {
      "r": "3+2*cos(t)",
      "t": [
       0,
       "2pi"
      ]
     }
    ]
   }
  ],
  "5": [
   "plot",
   {
    "x": [
     -0.8,
     3.6
    ],
    "y": [
     -1.8,
     1.8
    ],
    "sx": 1,
    "sy": 1,
    "pol": [
     {
      "r": "1+cos(t)",
      "t": [
       0,
       "2pi"
      ]
     },
     {
      "r": "3*cos(t)",
      "t": [
       "-pi/2",
       "pi/2"
      ]
     }
    ]
   }
  ]
 },
 "hook": "So today, we're going to describe points by how far away they are and in which direction, instead of across and up. And by the end, you'll be able to sketch heart shapes, spirals and petals, and find the areas they enclose. Picture a radar screen. The beam sweeps round from the centre, and each blip is marked by its distance and its angle. That's exactly how polar coordinates work. And some curves that are horrible in x and y become beautifully simple.",
 "ideas": [
  "So how do polar and Cartesian coordinates connect? Picture the point at distance r and angle theta. Drop a perpendicular, and you get a right-angled triangle. So x is r cos theta, y is r sine theta, and r squared is x squared plus y squared. A handy trick when converting: multiply the polar equation by r, so you get r squared and r cos theta terms you can swap out.",
  "How do you sketch a polar curve? Make a table of r at key angles, like nought, pi over two, pi and three pi over two. Then plot each point as a distance along that direction from the pole. Have a look at r equals a, times one plus cos theta. It starts at two a, shrinks to nothing at pi, and grows back again. That's a heart shape, called a cardioid.",
  "Some curves come up again and again, so it's worth knowing them on sight. r equals a is a circle round the pole, and theta equals alpha is a half-line. r equals two a cos theta is a circle that passes through the pole. r equals k theta is a spiral that winds outwards. And r equals p sec of alpha minus theta is actually a straight line. Then there are the petals: r equals a cos two theta has two petals along the initial line, and r squared equals a squared cos two theta is a figure of eight.",
  "Here's an important rule. In this course, r is never negative. So where the formula gives a negative r, you simply don't draw anything. That's why r equals a cos two theta has only two petals here, not four. And for r equals a, times p plus q cos theta, the shape depends on p and q. If p equals q, it's a cardioid, with a point at the pole. If p is between q and two q, there's a dimple. And if p is at least two q, it's a smooth egg shape.",
  "So how do we find the area inside a polar curve? Split it into thin slices, like slices of a pizza. Each slice is nearly a sector of a circle, with area a half r squared times its tiny angle. Add them all up, and the area is a half times the integral of r squared, d theta, between the two angles. Notice that r is squared, so you'll often need the double angle formula for cos squared.",
  "For the area between two curves, start by finding where they meet: set the two r's equal and solve for theta. Then sketch carefully, and work out which curve is the boundary over each range of angles. Often you add a piece from one curve to a piece from the other, or take one away from another. Use symmetry about the initial line when you can, and double the answer. It saves a lot of work.",
  "Finally, tangents. A tangent parallel to the initial line is where the curve is at its highest or lowest. So y, which is r sine theta, is stationary: set its derivative with respect to theta to zero. A tangent perpendicular to the initial line is where x, r cos theta, is stationary. So differentiate r cos theta instead. Then solve for theta and find r."
 ],
 "trap": "Square r before you integrate: the area is a half times the integral of r squared. And only use the angles where r is zero or positive.",
 "examples": [
  {
   "q": "Show that $r = 4\\sec\\left(\\frac\\pi3 - \\theta\\right)$ is a straight line, and find its Cartesian equation.",
   "steps": [
    "r\\cos\\left(\\tfrac\\pi3 - \\theta\\right) = 4",
    "r\\cos\\theta\\cos\\tfrac\\pi3 + r\\sin\\theta\\sin\\tfrac\\pi3 = 4",
    "\\tfrac12x + \\tfrac{\\sqrt3}{2}y = 4 \\Rightarrow x + \\sqrt3\\,y = 8"
   ],
   "a": "x + \\sqrt3\\,y = 8",
   "say": [
    "Sec is one over cos, so multiply up.",
    "Expand with the compound angle formula.",
    "Swap r cos theta for x and r sine theta for y. It's linear, so it's a straight line."
   ]
  },
  {
   "q": "Find the area enclosed by the spiral $r = 3\\theta$, for $0 \\le \\theta \\le \\pi$, and the initial line.",
   "steps": [
    "\\tfrac12\\int_0^\\pi 9\\theta^2\\,d\\theta",
    "= \\tfrac92\\left[\\tfrac{\\theta^3}{3}\\right]_0^\\pi = \\tfrac32\\pi^3",
    "\\approx 46.5"
   ],
   "a": "\\tfrac32\\pi^3"
  },
  {
   "q": "Find the area of the region inside $r = 3\\cos\\theta$ and outside $r = 1 + \\cos\\theta$.",
   "steps": [
    "1 + \\cos\\theta = 3\\cos\\theta \\Rightarrow \\theta = \\pm\\tfrac\\pi3",
    "A = 2 \\times \\tfrac12\\int_0^{\\pi/3}\\left[9\\cos^2\\theta - (1 + \\cos\\theta)^2\\right]d\\theta",
    "= \\int_0^{\\pi/3}\\left(3 + 4\\cos 2\\theta - 2\\cos\\theta\\right)d\\theta",
    "= \\left[3\\theta + 2\\sin 2\\theta - 2\\sin\\theta\\right]_0^{\\pi/3} = \\pi"
   ],
   "a": "\\pi",
   "say": [
    "The curves meet where cos theta is a half, at plus or minus pi over three.",
    "Use symmetry: twice the area above the initial line, outer r squared minus inner r squared.",
    "Expand, and use cos squared equals a half, one plus cos two theta.",
    "Integrate and put in the limits. The root threes cancel, and the area is pi."
   ]
  },
  {
   "q": "Find the point on $r = 2(1 + \\cos\\theta)$, $0 < \\theta < \\pi$, where the tangent is parallel to the initial line.",
   "steps": [
    "y = r\\sin\\theta = 2\\sin\\theta + \\sin 2\\theta",
    "\\dfrac{dy}{d\\theta} = 2\\cos\\theta + 2\\cos 2\\theta = 0 \\Rightarrow 2\\cos^2\\theta + \\cos\\theta - 1 = 0",
    "(2\\cos\\theta - 1)(\\cos\\theta + 1) = 0 \\Rightarrow \\theta = \\tfrac\\pi3",
    "r = 2\\left(1 + \\tfrac12\\right) = 3"
   ],
   "a": "\\left(3, \\tfrac\\pi3\\right)"
  },
  {
   "q": "Find the point on $r = 2(1 + \\cos\\theta)$, $0 < \\theta < \\pi$, where the tangent is perpendicular to the initial line.",
   "steps": [
    "x = r\\cos\\theta = 2\\cos\\theta + 2\\cos^2\\theta",
    "\\dfrac{dx}{d\\theta} = -2\\sin\\theta - 4\\sin\\theta\\cos\\theta = -2\\sin\\theta(1 + 2\\cos\\theta)",
    "\\sin\\theta \\ne 0, \\text{ so } \\cos\\theta = -\\tfrac12 \\Rightarrow \\theta = \\tfrac{2\\pi}{3}",
    "r = 2\\left(1 - \\tfrac12\\right) = 1"
   ],
   "a": "\\left(1, \\tfrac{2\\pi}{3}\\right)",
   "say": [
    "Perpendicular to the initial line means x is stationary, so write x as r cos theta.",
    "Differentiate with respect to theta and factorise.",
    "Sine theta isn't zero in this range, so cos theta is minus a half, and theta is two pi over three.",
    "Then r is one."
   ]
  },
  {
   "q": "Convert $r = 4\\cos\\theta$ to Cartesian form.",
   "steps": [
    "r^2 = 4r\\cos\\theta",
    "x^2 + y^2 = 4x",
    "(x - 2)^2 + y^2 = 4"
   ],
   "a": "(x - 2)^2 + y^2 = 4"
  },
  {
   "q": "Find the area enclosed by the cardioid $r = 2(1 + \\cos\\theta)$.",
   "steps": [
    "A = \\tfrac12\\int_0^{2\\pi} 4(1 + \\cos\\theta)^2\\,d\\theta",
    "= 2\\int_0^{2\\pi} \\left(\\tfrac32 + 2\\cos\\theta + \\tfrac12\\cos 2\\theta\\right)d\\theta",
    "= 2 \\times \\tfrac32 \\times 2\\pi = 6\\pi"
   ],
   "a": "6\\pi"
  },
  {
   "q": "Find the area enclosed by the curve $r = 2\\sin\\theta$, $0 \\le \\theta \\le \\pi$.",
   "steps": [
    "A = \\tfrac12\\int_0^\\pi 4\\sin^2\\theta\\,d\\theta = \\int_0^\\pi (1 - \\cos 2\\theta)\\,d\\theta",
    "= \\left[\\theta - \\tfrac12\\sin 2\\theta\\right]_0^\\pi = \\pi"
   ],
   "a": "\\pi"
  },
  {
   "q": "Find a polar equation for the circle $x^2 + y^2 = 6y$.",
   "steps": [
    "r^2 = 6r\\sin\\theta",
    "r = 6\\sin\\theta"
   ],
   "a": "r = 6\\sin\\theta"
  },
  {
   "q": "On $r = 2(1 + \\cos\\theta)$, find $r$ when $\\theta = \\frac\\pi3$ and the Cartesian coordinates of the point.",
   "steps": [
    "r = 2\\left(1 + \\tfrac12\\right) = 3",
    "x = 3\\cos\\tfrac\\pi3 = 1.5,\\quad y = 3\\sin\\tfrac\\pi3 = 2.60"
   ],
   "a": "(1.5, 2.60)"
  },
  {
   "q": "Find where the curves $r = 1 + \\cos\\theta$ and $r = 3\\cos\\theta$ meet, for $-\\frac\\pi2 < \\theta < \\frac\\pi2$.",
   "steps": [
    "1 + \\cos\\theta = 3\\cos\\theta \\Rightarrow \\cos\\theta = \\tfrac12",
    "\\theta = \\pm\\tfrac\\pi3,\\quad r = \\tfrac32"
   ],
   "a": "\\left(\\tfrac32, \\pm\\tfrac\\pi3\\right)"
  }
 ]
});
