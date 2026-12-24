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
   "table",
   {
    "h": [
     "n",
     "n²",
     "n³",
     "n⁴",
     "n⁵"
    ],
    "r": [
     [
      "2",
      "4",
      "8",
      "16",
      "32"
     ],
     [
      "3",
      "9",
      "27",
      "81",
      "243"
     ]
    ],
    "hl": [
     [
      0,
      4
     ],
     [
      1,
      3
     ]
    ]
   }
  ],
  "2": [
   "frac",
   {
    "n": 3,
    "d": 8
   }
  ],
  "3": [
   "frac",
   {
    "n": 3,
    "d": 4
   }
  ],
  "4": [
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
  "6": [
   "table",
   {
    "h": [
     "",
     "wholes",
     "twelfths"
    ],
    "r": [
     [
      "2⅓",
      "2",
      "4/12"
     ],
     [
      "1¾",
      "1",
      "9/12"
     ],
     [
      "total",
      "3",
      "13/12 = 1 1/12"
     ]
    ],
    "hl": [
     [
      2,
      1
     ],
     [
      2,
      2
     ]
    ]
   }
  ],
  "7": [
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
 "hook": "So today, we're going to get fluent with powers, roots and fractions, the everyday tools you'll lean on in every other topic. And by the end, you'll be able to switch between fractions, decimals and percentages, put them in order, and calculate with mixed numbers without a calculator. Here's a nice bit of history. More than three and a half thousand years ago, Egyptian scribes wrote almost every fraction as a sum of fractions with one on top, so three quarters was a half plus a quarter. We've got an easier system now, so let's use it.",
 "ideas": [
  "Which squares and cubes do you need to know by heart? The squares from one squared up to fifteen squared, and the cubes of one, two, three, four, five and ten. That's what lets you write down the square root of one hundred and sixty nine straight away: it's thirteen. And the cube root of one hundred and twenty five is five, because five times five times five is one hundred and twenty five. So five squared times the cube root of eight is twenty five times two, which is fifty. No calculator needed.",
  "So what about other powers? Two to the power five means five twos multiplied together, which is thirty two. Have a look at this table: each power is the one before it, times the number again. Roots work backwards. The fourth root of eighty one is three, because three to the power four is eighty one. For anything harder, like one point two cubed, use the power and root keys on your calculator.",
  "How do you turn a fraction into a decimal? Divide the top by the bottom. Three eighths is three divided by eight, which is nought point three seven five. Then multiply by a hundred to get a percentage: thirty seven point five percent. Have a look at the bar: three of the eight parts shaded is the same amount, written three different ways. And always give fractions in their simplest form.",
  "So what's the difference between proper and improper fractions? A proper fraction is less than one, like three quarters. An improper fraction is top heavy, like seven quarters, and a mixed number writes that same amount as a whole number and a fraction: one and three quarters. Equivalent fractions are the same amount in different clothes. Multiply or divide the top and the bottom by the same number, and the value doesn't change. So eighteen twenty fourths simplifies to three quarters, dividing both by six.",
  "How do you put a mix of fractions, decimals and percentages in order? Write them all as decimals first, then compare them digit by digit. Have a look at the number line: once everything's a decimal, you can see which comes first. Then use the symbols properly: equals, not equal to, less than, greater than, less than or equal to, and greater than or equal to. The open end of a less than sign always faces the bigger number.",
  "Now let's calculate with fractions. To add or subtract, you need a common denominator first. To multiply, multiply the tops and multiply the bottoms. And to divide? Here's the trick: flip the second fraction and multiply instead. So two thirds divided by four fifths becomes two thirds times five quarters, which is ten twelfths, or five sixths.",
  "What about mixed numbers? Turn them into improper fractions before you do anything else. Two and a third plus one and three quarters becomes twenty eight twelfths plus twenty one twelfths, which is forty nine twelfths, or four and one twelfth. Have a look at the table for another way that works when you add: add the wholes, then add the fractions. Decimals have their own rule. To multiply, ignore the points, multiply, then count the decimal places in the question: nought point three times nought point four is nought point one two.",
  "So which comes first, the times or the plus? Brackets first, then powers, then times and divide, then add and subtract. And with negative numbers, watch the signs: a negative times a negative gives a positive, but a negative times a positive gives a negative. That's why three minus four times minus two is three plus eight, which is eleven. It works in real life too. If it's minus four degrees and the temperature rises by nine degrees, it's now five degrees."
 ],
 "examples": [
  {
   "q": "Work out $5^2 \\times \\sqrt[3]{8}$.",
   "steps": [
    "5^2 = 25",
    "\\sqrt[3]{8} = 2",
    "25 \\times 2 = 50"
   ],
   "a": "50",
   "say": [
    "Five squared is twenty five.",
    "The cube root of eight is two, because two cubed is eight.",
    "So twenty five times two gives fifty."
   ]
  },
  {
   "q": "Work out $2^5$ plus the fourth root of $81$.",
   "steps": [
    "2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32",
    "3^4 = 81, \\text{ so } \\sqrt[4]{81} = 3",
    "32 + 3 = 35"
   ],
   "a": "35",
   "say": [
    "Two to the power five is five twos multiplied together: thirty two.",
    "Three to the power four is eighty one, so the fourth root of eighty one is three.",
    "Add them: thirty five."
   ]
  },
  {
   "q": "Write $\\tfrac38$ as a decimal and as a percentage.",
   "steps": [
    "3 \\div 8 = 0.375",
    "0.375 \\times 100 = 37.5\\%"
   ],
   "a": "0.375 = 37.5\\%",
   "say": [
    "Divide the top by the bottom: three divided by eight is nought point three seven five.",
    "Then times by a hundred for the percentage: thirty seven point five percent."
   ]
  },
  {
   "q": "Write $\\frac{18}{24}$ in its simplest form, and write $2\\frac35$ as an improper fraction.",
   "steps": [
    "\\frac{18}{24} = \\frac{18 \\div 6}{24 \\div 6} = \\frac34",
    "2\\frac35 = \\frac{2 \\times 5 + 3}{5} = \\frac{13}{5}"
   ],
   "a": "\\frac34,\\ \\frac{13}{5}",
   "say": [
    "Six is the highest common factor of eighteen and twenty four, so divide both by six to get three quarters.",
    "For the mixed number, two wholes are ten fifths, plus three more fifths makes thirteen fifths."
   ]
  },
  {
   "q": "Write in order, smallest first: $\\tfrac58,\\ 0.62,\\ 63\\%,\\ \\tfrac35$.",
   "steps": [
    "\\tfrac58 = 0.625,\\quad 63\\% = 0.63,\\quad \\tfrac35 = 0.6",
    "0.6 < 0.62 < 0.625 < 0.63"
   ],
   "a": "\\tfrac35,\\ 0.62,\\ \\tfrac58,\\ 63\\%",
   "say": [
    "Turn everything into a decimal: nought point six two five, nought point six three and nought point six.",
    "Now line them up, smallest first: nought point six, nought point six two, nought point six two five, then nought point six three."
   ]
  },
  {
   "q": "Work out $2\\tfrac12 \\times 1\\tfrac13$.",
   "steps": [
    "2\\tfrac12 = \\tfrac52,\\quad 1\\tfrac13 = \\tfrac43",
    "\\tfrac52 \\times \\tfrac43 = \\tfrac{20}{6}",
    "= \\tfrac{10}{3} = 3\\tfrac13"
   ],
   "a": "3\\tfrac13",
   "say": [
    "Make both mixed numbers improper: five halves and four thirds.",
    "Multiply the tops and the bottoms: twenty sixths.",
    "Simplify to ten thirds, which is three and a third."
   ]
  },
  {
   "q": "Work out $\\tfrac23 \\div \\tfrac45$.",
   "steps": [
    "\\tfrac23 \\div \\tfrac45 = \\tfrac23 \\times \\tfrac54",
    "= \\tfrac{10}{12} = \\tfrac56"
   ],
   "a": "\\tfrac56",
   "say": [
    "Flip the second fraction and multiply instead.",
    "That gives ten twelfths, which simplifies to five sixths."
   ]
  },
  {
   "q": "Work out $2\\frac13 + 1\\frac34$.",
   "steps": [
    "2\\frac13 = \\frac73,\\quad 1\\frac34 = \\frac74",
    "\\frac73 + \\frac74 = \\frac{28}{12} + \\frac{21}{12}",
    "= \\frac{49}{12} = 4\\frac{1}{12}"
   ],
   "a": "4\\frac{1}{12}",
   "say": [
    "Make both improper: seven thirds and seven quarters.",
    "Twelve is a common denominator, so that's twenty eight twelfths plus twenty one twelfths.",
    "Add the tops to get forty nine twelfths, which is four and one twelfth."
   ]
  },
  {
   "q": "Without a calculator, work out $0.3 \\times 0.4$ and $4.5 - 1.75$.",
   "steps": [
    "3 \\times 4 = 12, \\text{ with } 2 \\text{ decimal places: } 0.12",
    "4.50 - 1.75 = 2.75"
   ],
   "a": "0.12,\\ 2.75",
   "say": [
    "Ignore the points: three times four is twelve, and the question has two decimal places, so it's nought point one two.",
    "Line up the points, writing four point five as four point five zero, then subtract to get two point seven five."
   ]
  },
  {
   "q": "The temperature is $-4\\,^\\circ\\text{C}$ at 6 a.m. and rises by $9$ degrees by noon. Then work out $3 - 4 \\times (-2)$.",
   "steps": [
    "-4 + 9 = 5\\,^\\circ\\text{C}",
    "4 \\times (-2) = -8",
    "3 - (-8) = 3 + 8 = 11"
   ],
   "a": "5\\,^\\circ\\text{C};\\ 11",
   "say": [
    "Minus four plus nine takes you up to five degrees.",
    "For the second part, the times comes first: four times minus two is minus eight.",
    "And taking away minus eight is the same as adding eight, so the answer's eleven."
   ]
  }
 ]
});
