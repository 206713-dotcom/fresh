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
  ]
 },
 "hook": "Parabolas and hyperbolas are conic sections, the curves you get by slicing a cone. Parameters make them easy to work with, and their focus and directrix explain why satellite dishes and headlights are parabolic.",
 "ideas": [
  "The parabola y squared equals four a x can be written with the parameter t as the point a t squared, two a t. Its focus is the point a, nought, and its directrix is the line x equals minus a.",
  "Every point on a parabola is the same distance from the focus as from the directrix. That property is the definition of a parabola, and it is why light from the focus reflects into a parallel beam.",
  "The rectangular hyperbola x y equals c squared has the parameter form c t, c over t. Its asymptotes are the two axes.",
  "For tangents and normals, find d y by d x, either by differentiating implicitly or with the parameter, as d y by d t over d x by d t. Then use y minus y one equals m, x minus x one."
 ],
 "examples": [
  {
   "q": "Find the focus and the directrix of $y^2 = 12x$.",
   "steps": [
    "4a = 12 \\Rightarrow a = 3",
    "\\text{focus } (3, 0),\\quad \\text{directrix } x = -3"
   ],
   "a": "(3, 0),\\ x = -3"
  },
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
  }
 ]
});
