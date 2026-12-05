/* Elements lecture: Indices and standard form (Cambridge IGCSE 0580, E1.7–E1.8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-stdform",
 "viz": [
  "line",
  {
   "a": -6,
   "b": 9,
   "step": 3,
   "pow": true,
   "m": [
    [
     -3.14,
     "7.2 × 10⁻⁴"
    ],
    [
     3.48,
     "3000"
    ],
    [
     8.18,
     "1.5 × 10⁸"
    ]
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "2^x"
    ],
    "x": [
     -3,
     4
    ],
    "y": [
     -1,
     12
    ],
    "sx": 1,
    "sy": 2,
    "pts": [
     [
      0,
      1,
      "2⁰ = 1"
     ],
     [
      -1,
      0.5,
      "2⁻¹ = ½"
     ],
     [
      3,
      8,
      "2³ = 8"
     ]
    ]
   }
  ]
 },
 "hook": "Powers are a shorthand for repeated multiplication, and their rules let you handle huge and tiny numbers with ease. Standard form uses them to write the mass of the Earth and the size of an atom in the same tidy way.",
 "ideas": [
  "When you multiply powers of the same base, add the indices. When you divide, subtract them. A power of a power multiplies the indices. All three rules come from counting how many times the base is multiplied.",
  "Zero, negative and fractional indices follow from the same rules. Anything to the power zero is one. A negative index means one over the positive power. A fractional index means a root, so twenty seven to the power two thirds is the cube root of twenty seven, squared, which is nine.",
  "In standard form the first number is at least one and less than ten, and it is multiplied by a power of ten. Count how many places the decimal point moves: to the left gives a positive power, to the right a negative one.",
  "To multiply numbers in standard form, multiply the front numbers and add the powers of ten. If the front number is now ten or more, move one factor of ten across so the answer is in standard form again.",
  "Adding and subtracting is different. You cannot just add the front numbers unless the powers of ten match, so rewrite one of them with the same power first, or change both to ordinary numbers."
 ],
 "examples": [
  {
   "q": "Evaluate $27^{\\frac23}$ and $16^{-\\frac12}$.",
   "steps": [
    "27^{\\frac23} = \\left(\\sqrt[3]{27}\\right)^2 = 3^2 = 9",
    "16^{-\\frac12} = \\dfrac{1}{16^{\\frac12}} = \\dfrac14"
   ],
   "a": "9 \\text{ and } \\tfrac14"
  },
  {
   "q": "Work out $(4 \\times 10^{5}) \\times (6 \\times 10^{-2})$, giving your answer in standard form.",
   "steps": [
    "4 \\times 6 = 24",
    "10^{5} \\times 10^{-2} = 10^{3}",
    "24 \\times 10^{3} = 2.4 \\times 10^{4}"
   ],
   "a": "2.4 \\times 10^4"
  },
  {
   "q": "Work out $3.2 \\times 10^{4} + 5 \\times 10^{3}$, in standard form.",
   "steps": [
    "5 \\times 10^{3} = 0.5 \\times 10^{4}",
    "3.2 \\times 10^{4} + 0.5 \\times 10^{4} = 3.7 \\times 10^{4}"
   ],
   "a": "3.7 \\times 10^4"
  }
 ]
});
