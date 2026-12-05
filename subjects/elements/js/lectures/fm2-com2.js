/* Elements lecture: Further centres of mass (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-com2",
 "viz": [
  "plot",
  {
   "f": [
    "x^2"
   ],
   "x": [
    -0.3,
    2.4
   ],
   "y": [
    -0.3,
    4.4
   ],
   "sx": 0.5,
   "sy": 1,
   "shade": [
    0,
    0,
    2
   ],
   "pts": [
    [
     1.5,
     1.2,
     "G (1.5, 1.2)"
    ]
   ]
  }
 ],
 "iv": {
  "1": [
   "solid",
   {
    "kind": "cone",
    "h": true
   }
  ],
  "2": [
   "solid",
   {
    "kind": "sphere"
   }
  ],
  "3": [
   "force",
   {
    "kind": "incline",
    "a": 18
   }
  ]
 },
 "hook": "Integration finds the centre of mass of curved shapes and solids of revolution. And the centre of mass decides a dramatic question: on a slope, will an object slide or topple first?",
 "ideas": [
  "For a lamina under y equals f of x, x bar is the integral of x y over the integral of y, and y bar is a half the integral of y squared over the integral of y.",
  "For a solid of revolution about the x axis, x bar is the integral of pi x y squared over the integral of pi y squared: the volume formula weighted by x.",
  "Learn two results: a solid hemisphere has its centre of mass three eighths of the radius from its flat face, and a solid cone a quarter of the height from its base.",
  "On a slope, an object topples if its centre of mass passes outside the lower edge of its base. Compare the angle for toppling with the angle for sliding; whichever is reached first happens."
 ],
 "examples": [
  {
   "q": "Find the centre of mass of the uniform lamina under $y = x^2$ from $x = 0$ to $x = 2$.",
   "steps": [
    "\\int_0^2 x^2\\,dx = \\tfrac83",
    "\\bar x = \\dfrac{\\int_0^2 x^3\\,dx}{8/3} = \\dfrac{4}{8/3} = 1.5",
    "\\bar y = \\dfrac{\\frac12\\int_0^2 x^4\\,dx}{8/3} = \\dfrac{16/5}{8/3} = 1.2"
   ],
   "a": "(1.5, 1.2)"
  },
  {
   "q": "A uniform solid cone has height $12$ cm. How far is its centre of mass from the base?",
   "steps": [
    "\\tfrac14 h \\text{ from the base}",
    "= 3 \\text{ cm}"
   ],
   "a": "3\\text{ cm}"
  },
  {
   "q": "A uniform cuboid with a $2$ m by $2$ m base and height $6$ m stands on a rough slope. At what angle would it topple, if it does not slide first?",
   "steps": [
    "\\text{It topples when its centre of mass is above the lower edge}",
    "\\tan\\alpha = \\dfrac{1}{3}",
    "\\alpha = 18.4^\\circ"
   ],
   "a": "18.4^\\circ"
  }
 ]
});
