/* Elements lecture: am-poly (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-poly",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-2*x^2-5*x+6"
   ],
   "x": [
    -3,
    4
   ],
   "y": [
    -10,
    10
   ],
   "sx": 1,
   "sy": 2,
   "pts": [
    [
     1,
     0,
     "1"
    ],
    [
     -2,
     0,
     "−2"
    ],
    [
     3,
     0,
     "3"
    ]
   ]
  }
 ],
 "hook": "A cubic can look impossible to solve. The factor theorem cracks it open: find one root by trying a few numbers, and the rest falls out as a quadratic you already know how to handle.",
 "ideas": [
  "The remainder theorem says that when you divide p of x by x minus a, the remainder is simply p of a. No long division needed: just substitute.",
  "If that remainder is zero, then x minus a divides exactly, and x minus a is a factor. That is the factor theorem.",
  "To factorise a cubic, try the factors of the constant term until one makes p zero. For x cubed minus two x squared minus five x plus six, p of one is zero, so x minus one is a factor; dividing leaves x squared minus x minus six, which is x plus two times x minus three.",
  "When a cubic has two unknown coefficients, you need two facts: perhaps a factor, giving p of a equals zero, and a remainder, giving p of b equals r. Two equations, two unknowns."
 ]
});
