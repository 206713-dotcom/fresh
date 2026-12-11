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
  "3": [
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
 "hook": "Further Pure 2 takes loci further: arcs of circles defined by arguments, circles defined by ratios of distances, and transformations that map one region of the complex plane onto another.",
 "ideas": [
  "The locus where the argument of z minus a over z minus b equals theta is an arc of a circle through a and b. The points a and b themselves are not included, and only one arc, not the whole circle.",
  "The locus where the distance from a is k times the distance from b, with k not equal to one, is a circle, called a circle of Apollonius. Square both sides and complete the square to find it.",
  "To find the image of a locus under w equals f of z, rearrange to make z the subject, then substitute into the equation of the locus of z.",
  "The transformation w equals one over z maps circles and straight lines to circles and straight lines. A line through the origin stays a line; others become circles through the origin."
 ],
 "examples": [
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
   "q": "Find the image of the line $\\text{Re}(z) = 1$ under $w = \\dfrac1z$.",
   "steps": [
    "z = \\dfrac1w = \\dfrac{u - iv}{u^2 + v^2}",
    "\\text{Re}(z) = 1 \\Rightarrow \\dfrac{u}{u^2 + v^2} = 1 \\Rightarrow u^2 + v^2 = u",
    "\\left(u - \\tfrac12\\right)^2 + v^2 = \\tfrac14"
   ],
   "a": "\\text{a circle, centre } \\tfrac12 \\text{, radius } \\tfrac12"
  },
  {
   "q": "Describe the locus $\\arg\\left(\\dfrac{z - 2}{z + 2}\\right) = \\dfrac\\pi2$.",
   "steps": [
    "\\text{The angle at } z \\text{ between the lines to } 2 \\text{ and } -2 \\text{ is } \\tfrac\\pi2",
    "\\text{An angle in a semicircle, so } z \\text{ lies on } |z| = 2",
    "\\text{The upper semicircle, without the points } \\pm 2"
   ],
   "a": "\\text{the upper half of } |z| = 2"
  }
 ]
});
