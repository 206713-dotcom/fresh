/* Elements lecture: Powers, roots, fractions and decimals (Cambridge IGCSE 0580, E1.3–E1.6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-fdp",
 "viz": [
  "frac",
  {
   "n": 5,
   "d": 8
  }
 ],
 "iv": {
  "0": [
   "bars",
   {
    "f": "n^2",
    "n": 7,
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ],
    "show": true
   }
  ],
  "1": [
   "line",
   {
    "a": 0.4,
    "b": 0.5,
    "step": 0.02,
    "m": [
     [
      "5/11",
      "0.4545…"
     ],
     [
      "0.45",
      "0.45",
      "#64d2ff"
     ]
    ]
   }
  ],
  "2": [
   "line",
   {
    "a": 0.2,
    "b": 0.5,
    "step": 0.05,
    "m": [
     [
      "2/7",
      "2⁄7"
     ],
     [
      "0.35",
      "35%"
     ],
     [
      "3/8",
      "3⁄8"
     ],
     [
      "0.4",
      "0.4"
     ]
    ]
   }
  ]
 },
 "hook": "Fractions, decimals and percentages are three ways of writing the same thing. This lecture moves between them, turns recurring decimals back into fractions, and makes sure the order of operations never catches you out.",
 "ideas": [
  "Learn the squares up to fifteen squared and the cubes up to five cubed by heart. They come up everywhere, and they let you spot square and cube roots instantly: the square root of one hundred and forty four is twelve.",
  "A recurring decimal hides a fraction. Call it x, multiply by ten for each digit in the repeating block, and subtract the original. The endless tail cancels, and you are left with a simple equation for x.",
  "To put a mixture of fractions, decimals and percentages in order, change them all into decimals. Then compare digit by digit, and write the answer in the original forms.",
  "To divide by a fraction, multiply by its reciprocal, the fraction turned upside down. Two thirds divided by four fifths is two thirds times five quarters, which is five sixths.",
  "Brackets come first, then powers, then multiplication and division, then addition and subtraction. A calculator follows exactly this order, so type the expression the way it is written."
 ],
 "examples": [
  {
   "q": "Write $0.\\dot 4\\dot 5$ as a fraction in its simplest form.",
   "steps": [
    "x = 0.454545\\ldots",
    "100x = 45.4545\\ldots",
    "100x - x = 45 \\Rightarrow 99x = 45",
    "x = \\dfrac{45}{99} = \\dfrac{5}{11}"
   ],
   "a": "\\tfrac{5}{11}"
  },
  {
   "q": "Work out $2\\frac13 \\div 1\\frac34$.",
   "steps": [
    "2\\tfrac{1}{3} = \\tfrac73,\\quad 1\\tfrac{3}{4} = \\tfrac74",
    "\\tfrac73 \\div \\tfrac74 = \\tfrac73 \\times \\tfrac47",
    "= \\tfrac{28}{21} = \\tfrac43 = 1\\tfrac{1}{3}"
   ],
   "a": "1\\tfrac13"
  },
  {
   "q": "Write in order, smallest first: $\\frac38$, $0.4$, $35\\%$, $\\frac27$.",
   "steps": [
    "\\tfrac38 = 0.375,\\quad 35\\% = 0.35,\\quad \\tfrac27 = 0.2857\\ldots",
    "0.2857 < 0.35 < 0.375 < 0.4"
   ],
   "a": "\\tfrac27,\\ 35\\%,\\ \\tfrac38,\\ 0.4"
  }
 ]
});
