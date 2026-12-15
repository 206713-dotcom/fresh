/* Elements lecture: Trigonometry and modelling (Pearson Edexcel 9MA0, Pure Year 2 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-trig2",
 "viz": [
  "plot",
  {
   "f": [
    "3*cos(x)+4*sin(x)",
    "5*cos(x-0.9273)"
   ],
   "x": [
    0,
    6.3
   ],
   "y": [
    -6,
    6
   ],
   "sx": 1,
   "sy": 1,
   "hl": [
    5,
    -5
   ],
   "c": [
    "#2997ff",
    "rgba(255,214,10,.8)"
   ]
  }
 ],
 "hook": "So today, we're going to split up the sine and cos of a sum of two angles, and then squash a mix of sine and cos back into a single wave. And by the end, you'll be able to find the highest point of a Ferris wheel ride, and exactly when you get there. Have a look at the two curves on the board. One is three cos theta plus four sine theta. The other is five cos of theta minus fifty-three degrees. They're exactly the same curve. So let's see how that works.",
 "ideas": [
  "So is sine of A plus B the same as sine A plus sine B? No! Try A and B both ninety degrees: sine of one hundred and eighty is zero, but one plus one is two. The real formula is sine A cos B plus cos A sine B. And cos of A plus B is cos A cos B minus sine A sine B. Watch the sign in the cos formula: a plus inside gives a minus outside.",
  "There's a tan version too. Tan of A plus B is tan A plus tan B, over one minus tan A tan B. And with a minus, both signs flip. You can get it by dividing the sine formula by the cos formula. It's in the formula book, but you need to know how to use it, for example to find tan fifteen degrees exactly.",
  "Where do these formulas come from? You're expected to understand a geometric proof. Draw a right-angled triangle with angle B, then build another right-angled triangle with angle A on top of its hypotenuse. The whole angle at the bottom is A plus B. Reading off the lengths, using sine and cos in each small triangle, gives the formula. And once you have it, putting minus B in place of B gives the minus versions.",
  "Now put B equal to A. Sine two A becomes two sine A cos A. And cos two A becomes cos squared A minus sine squared A. Here's the surprising part: using sine squared plus cos squared equals one, there are three versions of cos two A. Choose the one that leaves you with just one function, sine or cos.",
  "Tan two A is two tan A, over one minus tan squared A. And these double angle formulas work for half angles too. Just write A as x over two. So cos x is two cos squared of x over two, minus one. That's handy when an equation has both x and x over two in it.",
  "Now the big idea. Any mix of a cos theta plus b sine theta is a single wave, R cos of theta minus alpha. So how do you find R and alpha? Expand R cos of theta minus alpha, and match the coefficients: R cos alpha is a and R sine alpha is b. Square and add to get R, the square root of a squared plus b squared. Divide to get tan alpha equals b over a.",
  "You might be asked for R sine of theta plus alpha, or R cos of theta plus alpha, instead. The method is identical: expand the form you're given, and match the coefficients. Then solving a cos theta plus b sine theta equals c is easy. Write it as one wave, adjust the interval for theta minus alpha, and solve it like any other trig equation.",
  "Why go to all that trouble? Because now you can read off the maximum and minimum straight away. R cos of theta minus alpha is biggest when the cos is one, so the maximum is R, and it happens when theta equals alpha. The minimum is minus R. Have a look at the board: the wave peaks at five, at about fifty-three degrees.",
  "Trig functions are perfect for anything that repeats: tides, hours of daylight through the year, or the height of a seat on a Ferris wheel. So what do the numbers mean? The amplitude R is how far above and below the middle it goes. The multiple of t sets the period. And a number added on the outside is the middle height. Always check the model in context: does the period make sense?"
 ],
 "examples": [
  {
   "q": "Find the exact value of $\\sin 75^\\circ$.",
   "steps": [
    "\\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\sin 30^\\circ",
    "= \\dfrac{\\sqrt2}{2} \\cdot \\dfrac{\\sqrt3}{2} + \\dfrac{\\sqrt2}{2} \\cdot \\dfrac12",
    "= \\dfrac{\\sqrt6 + \\sqrt2}{4}"
   ],
   "a": "\\dfrac{\\sqrt6 + \\sqrt2}{4}",
   "say": [
    "Write seventy-five as forty-five plus thirty, and use the sine formula.",
    "Put in the exact values: root two over two, times root three over two, plus root two over two times a half.",
    "Combine over four: root six plus root two, all over four."
   ]
  },
  {
   "q": "Write $3\\cos\\theta + 4\\sin\\theta$ in the form $R\\cos(\\theta - \\alpha)$.",
   "steps": [
    "R\\cos\\alpha = 3,\\quad R\\sin\\alpha = 4",
    "R = \\sqrt{9 + 16} = 5",
    "\\tan\\alpha = \\tfrac43 \\Rightarrow \\alpha = 53.1^\\circ",
    "5\\cos(\\theta - 53.1^\\circ)"
   ],
   "a": "5\\cos(\\theta - 53.1^\\circ)",
   "say": [
    "Expand R cos of theta minus alpha and match: R cos alpha is three, and R sine alpha is four.",
    "Square and add: R is the root of nine plus sixteen, which is five.",
    "Divide: tan alpha is four thirds, so alpha is fifty-three point one degrees.",
    "So it's five cos of theta minus fifty-three point one degrees."
   ]
  },
  {
   "q": "Solve $\\cos 2\\theta = \\sin\\theta$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "1 - 2\\sin^2\\theta = \\sin\\theta \\Rightarrow 2\\sin^2\\theta + \\sin\\theta - 1 = 0",
    "(2\\sin\\theta - 1)(\\sin\\theta + 1) = 0",
    "\\sin\\theta = \\tfrac12: \\ 30^\\circ,\\ 150^\\circ;\\quad \\sin\\theta = -1: \\ 270^\\circ"
   ],
   "a": "30^\\circ,\\ 150^\\circ,\\ 270^\\circ",
   "say": [
    "Use the version of cos two theta with only sine in it, and rearrange: two sine squared theta plus sine theta minus one equals zero.",
    "Factorise: two sine theta minus one, times sine theta plus one.",
    "Sine theta is a half at thirty and one hundred and fifty degrees, and sine theta is minus one at two hundred and seventy degrees."
   ]
  },
  {
   "q": "Show that $\\tan 15^\\circ = 2 - \\sqrt3$.",
   "steps": [
    "\\tan(45^\\circ - 30^\\circ) = \\dfrac{\\tan 45^\\circ - \\tan 30^\\circ}{1 + \\tan 45^\\circ\\tan 30^\\circ} = \\dfrac{1 - \\frac{1}{\\sqrt3}}{1 + \\frac{1}{\\sqrt3}}",
    "= \\dfrac{\\sqrt3 - 1}{\\sqrt3 + 1} = \\dfrac{(\\sqrt3 - 1)^2}{3 - 1}",
    "= \\dfrac{4 - 2\\sqrt3}{2} = 2 - \\sqrt3"
   ],
   "a": "2 - \\sqrt3",
   "say": [
    "Write fifteen as forty-five minus thirty, and use the tan formula with tan forty-five equals one and tan thirty equals one over root three.",
    "Multiply top and bottom by root three, then rationalise by multiplying by root three minus one.",
    "The top is four minus two root three, and halving gives two minus root three."
   ]
  },
  {
   "q": "Solve $3\\cos\\theta + 4\\sin\\theta = 2$ for $0 \\le \\theta < 360^\\circ$.",
   "steps": [
    "3\\cos\\theta + 4\\sin\\theta = 5\\cos(\\theta - 53.13^\\circ)",
    "\\cos(\\theta - 53.13^\\circ) = 0.4, \\quad -53.13^\\circ \\le \\theta - 53.13^\\circ < 306.87^\\circ",
    "\\theta - 53.13^\\circ = 66.42^\\circ \\text{ or } 293.58^\\circ",
    "\\theta = 119.6^\\circ \\text{ or } 346.7^\\circ"
   ],
   "a": "119.6^\\circ,\\ 346.7^\\circ",
   "say": [
    "We've already found that three cos theta plus four sine theta is five cos of theta minus fifty-three point one three degrees.",
    "So cos of theta minus alpha is nought point four, and shift the interval by alpha too.",
    "Cos is nought point four at sixty-six point four two, and at three hundred and sixty minus that, two hundred and ninety-three point five eight.",
    "Add alpha back on: theta is one hundred and nineteen point six, or three hundred and forty-six point seven degrees."
   ]
  },
  {
   "q": "The height of a seat on a Ferris wheel is $H = 11 - 10\\cos(18t^\\circ)$ metres, where $t$ is the time in minutes after it starts. Find the greatest height, the time for one turn, and when the seat first reaches $16$ m.",
   "steps": [
    "\\cos(18t^\\circ) = -1 \\Rightarrow H_{\\max} = 11 + 10 = 21 \\text{ m}",
    "\\text{One turn: } 18t = 360 \\Rightarrow t = 20 \\text{ minutes}",
    "11 - 10\\cos(18t^\\circ) = 16 \\Rightarrow \\cos(18t^\\circ) = -0.5",
    "18t = 120 \\Rightarrow t = 6.67 \\text{ minutes}"
   ],
   "a": "21\\text{ m};\\ 20\\text{ min};\\ 6.67\\text{ min}",
   "say": [
    "The height is biggest when cos is minus one, so the greatest height is eleven plus ten, twenty-one metres.",
    "One full turn is when eighteen t reaches three hundred and sixty, so it takes twenty minutes.",
    "Set the height equal to sixteen: cos of eighteen t is minus a half.",
    "The first angle with cos minus a half is one hundred and twenty degrees, so t is six point six seven minutes."
   ]
  },
  {
   "q": "Prove that $\\cos x\\cos 2x + \\sin x\\sin 2x \\equiv \\cos x$.",
   "steps": [
    "\\cos 2x\\cos x + \\sin 2x\\sin x = \\cos(2x - x)",
    "= \\cos x"
   ],
   "a": "\\cos x",
   "say": [
    "This is exactly the pattern of cos of A minus B, with A equal to two x and B equal to x.",
    "And two x minus x is x, so it's cos x, as required."
   ]
  }
 ]
});
