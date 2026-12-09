/* Elements lecture: Powers, roots, fractions and decimals (Cambridge IGCSE 0580 Core, C1.3–C1.6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-fdp",
 "viz": [
  "frac",
  {
   "n": 3,
   "d": 8
  }
 ],
 "iv": {
  "0": [
   "bars",
   {
    "f": "n^2",
    "n": 8,
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8
    ],
    "show": true
   }
  ],
  "1": [
   "frac",
   {
    "n": 3,
    "d": 8
   }
  ],
  "2": [
   "line",
   {
    "a": 0.55,
    "b": 0.65,
    "step": 0.01,
    "m": [
     [
      "0.6",
      "3⁄5"
     ],
     [
      "0.62",
      "0.62"
     ],
     [
      "0.625",
      "5⁄8"
     ],
     [
      "0.63",
      "63%"
     ]
    ]
   }
  ],
  "4": [
   "line",
   {
    "a": -6,
    "b": 6,
    "m": [
     [
      "-4",
      "−4 °C"
     ],
     [
      "5",
      "5 °C"
     ]
    ]
   }
  ]
 },
 "hook": "Fractions, decimals and percentages are three ways of writing the same amount. Three eighths, nought point three seven five and thirty seven and a half percent all mean the same share. In this lesson you will recall squares, cubes and their roots, move between the three forms, put numbers in order, and calculate with fractions, mixed numbers and negative numbers in the right order.",
 "ideas": [
  "Learn the squares from one squared to fifteen squared, and the cubes of one, two, three, four, five and ten. Then the roots come for free. The square root of one hundred and sixty nine is thirteen, and the cube root of one hundred and twenty five is five. So five squared times the cube root of eight is twenty five times two, which is fifty.",
  "To turn a fraction into a decimal, divide the top by the bottom. To turn a decimal into a percentage, multiply by one hundred. Three eighths is three divided by eight, nought point three seven five, which is thirty seven and a half percent. Going back, nought point three five is thirty five hundredths, which simplifies to seven twentieths. Always give a fraction in its simplest form.",
  "To put fractions, decimals and percentages in order, write them all as decimals first, then compare digit by digit. Learn the symbols too: equals, not equal to, less than, greater than, and the less than or equal to and greater than or equal to signs.",
  "To add or subtract fractions, write them over a common denominator first. To multiply, multiply the tops and multiply the bottoms. To divide, turn the second fraction upside down and multiply. Change mixed numbers into improper fractions before you multiply or divide.",
  "Brackets come first, then powers, then multiplying and dividing, then adding and subtracting. With negative numbers, think of a number line or a thermometer. A temperature of minus four degrees that rises by nine degrees ends at five degrees. Two negatives multiplied together give a positive."
 ],
 "examples": [
  {
   "q": "Work out $5^2 \\times \\sqrt[3]{8}$.",
   "steps": [
    "5^2 = 25",
    "\\sqrt[3]{8} = 2",
    "25 \\times 2 = 50"
   ],
   "a": "50"
  },
  {
   "q": "Write $\\tfrac38$ as a decimal and as a percentage.",
   "steps": [
    "3 \\div 8 = 0.375",
    "0.375 \\times 100 = 37.5\\%"
   ],
   "a": "0.375 = 37.5\\%"
  },
  {
   "q": "Write in order, smallest first: $\\tfrac58,\\ 0.62,\\ 63\\%,\\ \\tfrac35$.",
   "steps": [
    "\\tfrac58 = 0.625,\\quad 63\\% = 0.63,\\quad \\tfrac35 = 0.6",
    "0.6 < 0.62 < 0.625 < 0.63"
   ],
   "a": "\\tfrac35,\\ 0.62,\\ \\tfrac58,\\ 63\\%"
  },
  {
   "q": "Work out $2\\tfrac12 \\times 1\\tfrac13$.",
   "steps": [
    "2\\tfrac12 = \\tfrac52,\\quad 1\\tfrac13 = \\tfrac43",
    "\\tfrac52 \\times \\tfrac43 = \\tfrac{20}{6}",
    "= \\tfrac{10}{3} = 3\\tfrac13"
   ],
   "a": "3\\tfrac13"
  },
  {
   "q": "Work out $\\tfrac23 \\div \\tfrac45$.",
   "steps": [
    "\\tfrac23 \\div \\tfrac45 = \\tfrac23 \\times \\tfrac54",
    "= \\tfrac{10}{12} = \\tfrac56"
   ],
   "a": "\\tfrac56"
  },
  {
   "q": "The temperature is $-4\\,^\\circ\\text{C}$ at 6 a.m. and rises by $9$ degrees by noon. Then work out $3 - 4 \\times (-2)$.",
   "steps": [
    "-4 + 9 = 5\\,^\\circ\\text{C}",
    "4 \\times (-2) = -8",
    "3 - (-8) = 3 + 8 = 11"
   ],
   "a": "5\\,^\\circ\\text{C};\\ 11"
  }
 ]
});
