/* Elements lecture: am-trigeq (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-trigeq",
 "viz": [
  "plot",
  {
   "f": [
    "sin(x)",
    "0.4"
   ],
   "x": [
    0,
    6.2832
   ],
   "y": [
    -1.4,
    1.4
   ],
   "sx": 1.5708,
   "sy": 0.5,
   "c": [
    "#2997ff",
    "#ffd60a"
   ],
   "pts": [
    [
     0.4115,
     0.4,
     ""
    ],
    [
     2.7301,
     0.4,
     ""
    ]
   ]
  }
 ],
 "hook": "So today, we're going to solve trig equations properly, and find every answer, not just the one your calculator gives you. And by the end, you'll be able to solve equations with all six trig functions, in degrees or radians, and prove identities line by line. Here's the surprising part. Sine x equals nought point four doesn't have one answer. It has infinitely many, because the wave keeps repeating. Have a look at the board: the horizontal line cuts the sine wave twice in every cycle. Our job is to catch every crossing inside the range we're given.",
 "ideas": [
  "First, the toolkit. Tan x is sine x over cos x. Sine squared plus cos squared is one, and that's just Pythagoras on the unit circle. Divide that by cos squared, and you get one plus tan squared equals sec squared. Divide it by sine squared instead, and you get one plus cot squared equals cosec squared. They're all on the formula list, but knowing where they come from helps you spot when to use them.",
  "So how do you find every solution? Your calculator gives the first one: sine inverse of nought point four is twenty three point six degrees. But sine is also positive in the second quadrant. So the second answer is one hundred and eighty minus twenty three point six, which is one hundred and fifty six point four. Have a look: those are the two crossings on the graph. For cosine, the partner is three sixty minus the angle, and for tangent it's the angle plus one eighty.",
  "What if the equation has sec, cosec or cot in it? Flip them into the ones your calculator knows. Sec x equals two just means cos x equals a half. And four cot theta equals tan theta becomes four over tan theta equals tan theta. Multiply up, and tan squared theta is four. But here's the trap: tan theta could be plus two or minus two. Keep both, and you'll get four answers between nought and three sixty.",
  "What about something like sine x equals root three cos x? Divide both sides by cos x, and you get tan x equals root three. Now, isn't dividing by cos x dangerous? Usually yes. But here, if cos x were zero, sine x would have to be zero too, and they're never both zero. So nothing gets lost, and it's safe.",
  "Now multiple angles. For cos two x equals a half, between nought and three sixty, here's the trick. If x goes up to three sixty, then two x goes up to seven twenty. So solve for two x over the doubled range first. You get sixty, three hundred, four twenty and six sixty. Then halve them all: thirty, one fifty, two ten and three thirty. Four answers, not two.",
  "And in radians, with a shift inside the bracket? The same idea, you just change the range carefully. Take cosec of two theta minus pi over three equals two, for theta between nought and pi. Flip it: sine of that bracket is a half. Work out the range of the bracket: from minus pi over three up to five pi over three. Inside that, sine is a half at pi over six and five pi over six. Then undo the bracket, and theta is pi over four or seven pi over twelve.",
  "What if there's a mix of sine and cos? Use an identity to get just one function. In two sine squared x plus three cos x equals three, replace sine squared by one minus cos squared. Now everything's in cos, and it's a quadratic in cos x. Factorise, and solve each bracket separately. And remember, cos x can only be between minus one and one, so throw out anything outside that.",
  "Sec squared and tan go together in the same way. In two sec squared theta plus tan theta minus three equals zero, swap sec squared for one plus tan squared. Tidy up, and you get two tan squared theta plus tan theta minus one equals zero. That factorises as two tan theta minus one, times tan theta plus one. So tan theta is a half or minus one, and each gives two answers in a full turn.",
  "Now proving. The golden rule: start from one side, usually the more complicated one, and work towards the other. Never move things across the equals sign, because you're not solving anything. Each line should follow from the one before. And finish by writing the other side, so the examiner sees you've arrived.",
  "So what moves actually work? Write everything in sine and cos. Put fractions over a common denominator. And look out for sine squared plus cos squared, so you can replace it with one. Take sine x tan x plus cos x. That's sine squared over cos, plus cos. Over a common denominator it's sine squared plus cos squared, over cos x, which is one over cos x. And that's sec x."
 ],
 "examples": [
  {
   "q": "Solve $4\\cot\\theta = \\tan\\theta$ for $0^\\circ \\le \\theta \\le 360^\\circ$.",
   "steps": [
    "\\frac{4}{\\tan\\theta} = \\tan\\theta \\Rightarrow \\tan^2\\theta = 4",
    "\\tan\\theta = 2:\\ \\theta = 63.4°,\\ 243.4°",
    "\\tan\\theta = -2:\\ \\theta = 116.6°,\\ 296.6°"
   ],
   "a": "\\theta = 63.4°,\\ 116.6°,\\ 243.4°,\\ 296.6°",
   "say": [
    "First, cot is one over tan, so multiply up: tan squared theta is four.",
    "Tan theta equals two gives sixty three point four, and add one eighty for the next.",
    "Tan theta equals minus two gives one sixteen point six and two ninety six point six."
   ]
  },
  {
   "q": "Solve $2\\sec^2\\theta + \\tan\\theta - 3 = 0$ for $0^\\circ \\le \\theta \\le 360^\\circ$.",
   "steps": [
    "2(1 + \\tan^2\\theta) + \\tan\\theta - 3 = 0",
    "2\\tan^2\\theta + \\tan\\theta - 1 = 0",
    "(2\\tan\\theta - 1)(\\tan\\theta + 1) = 0",
    "\\tan\\theta = \\tfrac12:\\ \\theta = 26.6°,\\ 206.6°",
    "\\tan\\theta = -1:\\ \\theta = 135°,\\ 315°"
   ],
   "a": "\\theta = 26.6°,\\ 135°,\\ 206.6°,\\ 315°",
   "say": [
    "First, replace sec squared with one plus tan squared.",
    "Tidy it into a quadratic in tan theta.",
    "Factorise.",
    "Tan theta equals a half gives twenty six point six, and one eighty more.",
    "Tan theta equals minus one gives one thirty five and three fifteen."
   ]
  },
  {
   "q": "Solve $\\operatorname{cosec}\\left(2\\theta - \\frac{\\pi}{3}\\right) = 2$ for $0 \\le \\theta \\le \\pi$.",
   "steps": [
    "\\sin\\left(2\\theta - \\tfrac\\pi3\\right) = \\tfrac12",
    "-\\tfrac\\pi3 \\le 2\\theta - \\tfrac\\pi3 \\le \\tfrac{5\\pi}{3}",
    "2\\theta - \\tfrac\\pi3 = \\tfrac\\pi6,\\ \\tfrac{5\\pi}{6}",
    "2\\theta = \\tfrac\\pi2,\\ \\tfrac{7\\pi}{6}"
   ],
   "a": "\\theta = \\frac\\pi4,\\ \\frac{7\\pi}{12}",
   "say": [
    "First, cosec is one over sine, so sine of the bracket is a half.",
    "Then work out the range of the bracket, from minus pi over three to five pi over three.",
    "Sine is a half at pi over six and five pi over six, and no others in that range.",
    "Add pi over three, then halve."
   ]
  },
  {
   "q": "Solve $5\\sin\\frac{\\theta}{3} + 2\\cos\\frac{\\theta}{3} = 0$ for $0 \\le \\theta \\le 3\\pi$, giving your answer correct to 3 significant figures.",
   "steps": [
    "\\tan\\frac\\theta3 = -\\frac25",
    "0 \\le \\tfrac\\theta3 \\le \\pi",
    "\\tfrac\\theta3 = \\pi - 0.3805 = 2.761"
   ],
   "a": "\\theta = 8.28",
   "say": [
    "First, divide by cos of theta over three, which is safe here, to get tan of theta over three equals minus two fifths.",
    "Then the range for theta over three is from nought to pi.",
    "Tangent is negative in the second quadrant, so take pi minus nought point three eight, then multiply by three."
   ]
  },
  {
   "q": "Prove that $\\frac{\\sin\\theta}{1 + \\cos\\theta} + \\frac{1 + \\cos\\theta}{\\sin\\theta} = 2\\operatorname{cosec}\\theta$.",
   "steps": [
    "\\text{LHS} = \\frac{\\sin^2\\theta + (1 + \\cos\\theta)^2}{(1 + \\cos\\theta)\\sin\\theta}",
    "= \\frac{\\sin^2\\theta + 1 + 2\\cos\\theta + \\cos^2\\theta}{(1 + \\cos\\theta)\\sin\\theta}",
    "= \\frac{2 + 2\\cos\\theta}{(1 + \\cos\\theta)\\sin\\theta}",
    "= \\frac{2(1 + \\cos\\theta)}{(1 + \\cos\\theta)\\sin\\theta} = \\frac{2}{\\sin\\theta}"
   ],
   "a": "2\\operatorname{cosec}\\theta = \\text{RHS}",
   "say": [
    "First, start from the left-hand side and put both fractions over a common denominator.",
    "Expand the bracket on top.",
    "Sine squared plus cos squared is one, so the top becomes two plus two cos theta.",
    "Factor out two, and the one plus cos theta cancels, leaving two over sine theta."
   ]
  },
  {
   "q": "Prove that $\\sin x\\tan x + \\cos x = \\sec x$.",
   "steps": [
    "\\text{LHS} = \\sin x \\cdot \\frac{\\sin x}{\\cos x} + \\cos x",
    "= \\frac{\\sin^2 x + \\cos^2 x}{\\cos x}",
    "= \\frac{1}{\\cos x}"
   ],
   "a": "\\sec x = \\text{RHS}",
   "say": [
    "First, start from the left and write tan as sine over cos.",
    "Put everything over cos x.",
    "The top is sine squared plus cos squared, which is one."
   ]
  }
 ]
});
