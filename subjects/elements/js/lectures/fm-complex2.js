/* Elements lecture: Complex numbers (Pearson Edexcel 9FM0, Core Pure 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-complex2",
 "viz": [
  "argand",
  {
   "roots": 6,
   "rr": 2.6
  }
 ],
 "iv": {
  "0": [
   "argand",
   {
    "z": [
     [
      2.12,
      2.12,
      "re^{iθ}"
     ]
    ],
    "arg": true
   }
  ],
  "1": [
   "argand",
   {
    "z": [
     [
      1.8,
      0.8,
      "z"
     ],
     [
      1.6,
      2.2,
      "z²"
     ]
    ]
   }
  ],
  "3": [
   "argand",
   {
    "roots": 5,
    "rr": 2.6
   }
  ]
 },
 "hook": "Euler’s formula, e to the i theta equals cos theta plus i sine theta, links exponentials, trigonometry and complex numbers in one line. From it come de Moivre’s theorem, trigonometric identities and the roots of any complex number.",
 "ideas": [
  "Euler’s formula means any complex number can be written as r e to the i theta: modulus r, argument theta. Multiplying and powering become easy, because the index laws now apply.",
  "De Moivre’s theorem says cos theta plus i sine theta, to the power n, equals cos n theta plus i sine n theta. Expanding the left side with the binomial theorem gives identities for cos n theta and sine n theta.",
  "If the modulus of z is one, then z to the n plus z to the minus n is two cos n theta, and z to the n minus z to the minus n is two i sine n theta. These turn powers of cos and sine into multiple angles.",
  "The n th roots of unity are spaced evenly around the unit circle, at the corners of a regular polygon. Their sum is zero.",
  "To solve z to the n equals w, find one root using the modulus and argument, then add two pi over n to the argument again and again until you have all n roots."
 ],
 "examples": [
  {
   "q": "Write $z = 1 + i$ in the form $re^{i\\theta}$, and find $z^8$.",
   "steps": [
    "r = \\sqrt2,\\quad \\theta = \\tfrac\\pi4",
    "z = \\sqrt2\\, e^{i\\pi/4}",
    "z^8 = (\\sqrt2)^8 e^{2\\pi i} = 16"
   ],
   "a": "16"
  },
  {
   "q": "Use de Moivre’s theorem to express $\\cos 3\\theta$ in terms of $\\cos\\theta$.",
   "steps": [
    "(\\cos\\theta + i\\sin\\theta)^3 = \\cos 3\\theta + i\\sin 3\\theta",
    "\\text{Real part: } \\cos^3\\theta - 3\\cos\\theta\\sin^2\\theta",
    "= \\cos^3\\theta - 3\\cos\\theta(1 - \\cos^2\\theta) = 4\\cos^3\\theta - 3\\cos\\theta"
   ],
   "a": "4\\cos^3\\theta - 3\\cos\\theta"
  },
  {
   "q": "Solve $z^3 = 8i$.",
   "steps": [
    "8i = 8e^{i\\pi/2}",
    "z = 2e^{i(\\pi/6 + 2k\\pi/3)},\\quad k = 0, 1, 2",
    "z = \\sqrt3 + i,\\quad -\\sqrt3 + i,\\quad -2i"
   ],
   "a": "\\sqrt3 + i,\\ -\\sqrt3 + i,\\ -2i"
  }
 ]
});
