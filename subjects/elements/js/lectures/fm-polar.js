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
  ]
 },
 "hook": "Polar coordinates describe a point by its distance from the origin and its angle, instead of x and y. Curves that are awkward in Cartesian form, spirals, roses and cardioids, become simple.",
 "ideas": [
  "Convert with x equals r cos theta and y equals r sine theta, and r squared equals x squared plus y squared. Multiplying a polar equation by r often helps the conversion.",
  "To sketch a polar curve, make a table of r at key angles, nought, pi over two, pi and so on, and plot the points as distances along those directions. The cardioid r equals a, one plus cos theta, is heart-shaped.",
  "The area swept out by a polar curve is a half times the integral of r squared d theta, between the two angles. It comes from adding up thin sectors.",
  "A tangent is parallel to the initial line where y, which is r sine theta, is stationary, and perpendicular to it where x, r cos theta, is stationary."
 ],
 "examples": [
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
   "q": "Find the area enclosed by the spiral $r = 3\\theta$, for $0 \\le \\theta \\le \\pi$, and the initial line.",
   "steps": [
    "\\tfrac12\\int_0^\\pi 9\\theta^2\\,d\\theta",
    "= \\tfrac92\\left[\\tfrac{\\theta^3}{3}\\right]_0^\\pi = \\tfrac32\\pi^3",
    "\\approx 46.5"
   ],
   "a": "\\tfrac32\\pi^3"
  },
  {
   "q": "Find where the curves $r = 1 + \\cos\\theta$ and $r = 3\\cos\\theta$ meet, for $-\\frac\\pi2 < \\theta < \\frac\\pi2$.",
   "steps": [
    "1 + \\cos\\theta = 3\\cos\\theta \\Rightarrow \\cos\\theta = \\tfrac12",
    "\\theta = \\pm\\tfrac\\pi3,\\quad r = \\tfrac32"
   ],
   "a": "\\left(\\tfrac32, \\pm\\tfrac\\pi3\\right)"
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
  }
 ]
});
