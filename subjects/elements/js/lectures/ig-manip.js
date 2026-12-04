/* Elements lecture: Algebraic manipulation (Cambridge IGCSE 0580, E2.1–E2.2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-manip",
 "viz": [
  "table",
  {
   "h": [
    "×",
    "x",
    "−5"
   ],
   "r": [
    [
     "x",
     "x²",
     "−5x"
    ],
    [
     "+3",
     "3x",
     "−15"
    ]
   ],
   "side": true,
   "hl": [
    [
     0,
     2
    ],
    [
     1,
     1
    ]
   ]
  }
 ],
 "hook": "Expanding and factorising are the same move run in opposite directions. Expanding multiplies brackets out; factorising puts them back. This lecture builds both, and finishes with completing the square.",
 "ideas": [
  "Every term in the first bracket multiplies every term in the second. A grid keeps track: write one bracket across the top, the other down the side, fill in the products, then collect the like terms.",
  "To factorise x squared plus b x plus c, look for two numbers that multiply to give c and add to give b. Their signs matter: a negative c means one number is positive and one is negative.",
  "A squared minus b squared always factorises as a minus b, times a plus b. Spot it whenever you see one square taken away from another.",
  "When x squared has a number in front, multiply that number by the constant, find the pair with the right sum, split the middle term and factorise in pairs.",
  "To complete the square, halve the coefficient of x, write x plus that half, all squared, and subtract the half squared to keep the expression equal."
 ],
 "examples": [
  {
   "q": "Expand and simplify $(2x - 3)(x + 4)$.",
   "steps": [
    "2x \\times x = 2x^2,\\quad 2x \\times 4 = 8x",
    "-3 \\times x = -3x,\\quad -3 \\times 4 = -12",
    "2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12"
   ],
   "a": "2x^2 + 5x - 12"
  },
  {
   "q": "Factorise $6x^2 + x - 2$.",
   "steps": [
    "6 \\times (-2) = -12 = 4 \\times (-3),\\quad 4 - 3 = 1",
    "6x^2 + 4x - 3x - 2",
    "= 2x(3x + 2) - (3x + 2) = (2x - 1)(3x + 2)"
   ],
   "a": "(2x - 1)(3x + 2)"
  },
  {
   "q": "Write $x^2 - 8x + 5$ in the form $(x + a)^2 + b$.",
   "steps": [
    "x^2 - 8x = (x - 4)^2 - 16",
    "x^2 - 8x + 5 = (x - 4)^2 - 16 + 5",
    "= (x - 4)^2 - 11"
   ],
   "a": "(x - 4)^2 - 11"
  }
 ]
});
