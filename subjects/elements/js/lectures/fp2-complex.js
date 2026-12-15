/* Elements lecture: Complex numbers (Pearson Edexcel 9FM0, Further Pure 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp2-complex",
 "viz": [
  "argand",
  {
   "circ": [
    -3,
    0,
    2
   ],
   "z": [
    [
     1,
     0,
     "1"
    ],
    [
     -2,
     0,
     "−2"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "argand",
   {
    "circ": [
     0,
     0,
     2
    ],
    "z": [
     [
      0,
      2,
      "z"
     ]
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "x-1"
    ],
    "x": [
     -1,
     5
    ],
    "y": [
     -1.5,
     3
    ],
    "sx": 1,
    "sy": 1,
    "vl": [
     1,
     3
    ],
    "shade": [
     0,
     1,
     3
    ]
   }
  ],
  "4": [
   "argand",
   {
    "z": [
     [
      1.2,
      0.9,
      "z"
     ],
     [
      0.63,
      2.16,
      "z²"
     ]
    ]
   }
  ],
  "5": [
   "argand",
   {
    "z": [
     [
      1.5,
      1,
      "z"
     ],
     [
      0.46,
      -0.31,
      "1/z"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to draw pictures in the Argand diagram, and then bend them. And by the end, you'll be able to describe tricky loci and regions, and find what happens to a circle or a line when you transform the whole complex plane. Here's the surprise waiting for you. A transformation like w equals one over z takes straight lines and turns them into circles. It's the same maths that aerospace engineers once used to turn a simple circle into the shape of an aircraft wing.",
 "ideas": [
  "Let's start with the locus where the argument of z minus a, over z minus b, equals theta. That's the angle at z between the lines to a and to b. And from circle theorems, angles in the same segment are equal. So z moves round an arc of a circle through a and b. Have a look: when theta is a right angle, it's a semicircle, from the angle in a semicircle. The end points a and b aren't included, because the argument isn't defined there.",
  "Now the modulus of z minus a equals k times the modulus of z minus b. If k is one, z is the same distance from a and b, so it's the perpendicular bisector. But if k isn't one, it's a circle. To find it, write z as x plus i y, square both sides, and complete the square. It's called a circle of Apollonius, after a Greek geometer who studied it.",
  "Regions are just inequalities. The argument of z minus z one, between alpha and beta, is the wedge between two half-lines starting at z one. And p up to the real part of z, up to q, is a vertical strip. Have a look at the shading: the overlap of a wedge and a strip makes a triangle. And always say whether the edges are included. A strict inequality means a dashed edge.",
  "Now transformations. A function w equals f of z sends each point in the z plane to a point in the w plane. So how do you find the image of a locus? Make z the subject, in terms of w. Then substitute into the equation of the locus, and write w as u plus i v. Tidy up, and you've got the locus in the w plane.",
  "Here's a nice one: w equals z squared. Squaring squares the modulus and doubles the argument. Have a look: z is turned round twice as far, and pushed further out. So the circle with radius r maps to a circle with radius r squared. For a line, though, write z as x plus i y, and find the real and imaginary parts of w. Then eliminate the parameter.",
  "What about w equals one over z? It's a remarkable transformation. It turns the modulus upside down, and reflects the argument in the real axis. And here's the twist: it maps circles and lines to circles and lines, but not always to the same kind. A line that doesn't pass through the origin becomes a circle that does.",
  "The general version is w equals a z plus b, over c z plus d. To find an image, make z the subject: z equals b minus d w, over c w minus a. Then substitute into the locus. If the locus is a modulus, split the fraction into two moduli, so you get a circle of Apollonius in the w plane. These transformations always send circles and lines to circles and lines."
 ],
 "trap": "For arg loci, the end points are never included: at z equals a or z equals b, the argument isn't defined.",
 "examples": [
  {
   "q": "$R$ is the region where $0 \\le \\arg(z - 1) \\le \\dfrac\\pi4$ and $1 \\le \\text{Re}(z) \\le 3$. Find the area of $R$.",
   "steps": [
    "\\arg(z - 1) = 0: \\text{ the half-line from } 1 \\text{ along the real axis}",
    "\\arg(z - 1) = \\tfrac\\pi4: \\text{ the half-line } y = x - 1,\\ x > 1",
    "\\text{With } 1 \\le x \\le 3: \\text{ the triangle } 1,\\ 3,\\ 3 + 2i",
    "\\text{Area} = \\tfrac12 \\times 2 \\times 2 = 2"
   ],
   "a": "2",
   "say": [
    "Argument nought is the half-line going right from one.",
    "Argument pi over four is the half-line at forty five degrees from one.",
    "The strip cuts the wedge off at the real part three, leaving a triangle.",
    "Its base and height are both two, so the area is two."
   ]
  },
  {
   "q": "Find the image of $|z| = 1$ under $w = \\dfrac{z + 1}{z - 2}$.",
   "steps": [
    "w(z - 2) = z + 1 \\Rightarrow z = \\dfrac{2w + 1}{w - 1}",
    "|z| = 1 \\Rightarrow |2w + 1| = |w - 1|",
    "(2u + 1)^2 + 4v^2 = (u - 1)^2 + v^2 \\Rightarrow 3u^2 + 6u + 3v^2 = 0",
    "(u + 1)^2 + v^2 = 1"
   ],
   "a": "\\text{the circle centre } -1 \\text{, radius } 1",
   "say": [
    "Make z the subject.",
    "The modulus of a fraction is the modulus of the top over the modulus of the bottom.",
    "Write w as u plus i v, square both sides, and simplify.",
    "Complete the square: a circle with centre minus one and radius one."
   ]
  },
  {
   "q": "Find the image of the line $\\text{Re}(z) = 1$ under $w = z^2$.",
   "steps": [
    "z = 1 + iy: \\ w = 1 - y^2 + 2iy",
    "u = 1 - y^2,\\quad v = 2y",
    "y = \\tfrac v2 \\Rightarrow u = 1 - \\tfrac{v^2}{4}"
   ],
   "a": "\\text{the parabola } v^2 = 4(1 - u)",
   "say": [
    "Write z as one plus i y, and square it.",
    "Read off the real and imaginary parts.",
    "Eliminate y: the image is a parabola."
   ]
  },
  {
   "q": "Show that $|z - 1| = 2|z + 2|$ is a circle, and find its centre and radius.",
   "steps": [
    "(x - 1)^2 + y^2 = 4\\left[(x + 2)^2 + y^2\\right]",
    "3x^2 + 18x + 3y^2 + 15 = 0 \\Rightarrow x^2 + 6x + y^2 + 5 = 0",
    "(x + 3)^2 + y^2 = 4 \\text{: centre } -3 \\text{, radius } 2"
   ],
   "a": "\\text{centre } -3,\\ r = 2"
  },
  {
   "q": "Describe the locus $\\arg\\left(\\dfrac{z - 2}{z + 2}\\right) = \\dfrac\\pi2$.",
   "steps": [
    "\\text{The angle at } z \\text{ between the lines to } 2 \\text{ and } -2 \\text{ is } \\tfrac\\pi2",
    "\\text{An angle in a semicircle, so } z \\text{ lies on } |z| = 2",
    "\\text{The upper semicircle, without the points } \\pm 2"
   ],
   "a": "\\text{the upper half of } |z| = 2"
  },
  {
   "q": "Find the image of the line $\\text{Re}(z) = 1$ under $w = \\dfrac1z$.",
   "steps": [
    "z = \\dfrac1w = \\dfrac{u - iv}{u^2 + v^2}",
    "\\text{Re}(z) = 1 \\Rightarrow \\dfrac{u}{u^2 + v^2} = 1 \\Rightarrow u^2 + v^2 = u",
    "\\left(u - \\tfrac12\\right)^2 + v^2 = \\tfrac14"
   ],
   "a": "\\text{a circle, centre } \\tfrac12 \\text{, radius } \\tfrac12"
  }
 ]
});
