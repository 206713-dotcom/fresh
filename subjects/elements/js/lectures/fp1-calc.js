/* Elements lecture: Methods in calculus (Pearson Edexcel 9FM0, Further Pure 1 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-calc",
 "viz": [
  "plot",
  {
   "f": [
    "(e^(2x)-1)/(3x)"
   ],
   "x": [
    -1,
    1
   ],
   "y": [
    -0.5,
    2.5
   ],
   "sx": 0.5,
   "sy": 0.5,
   "pts": [
    [
     0,
     0.667,
     "limit ⅔"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "x^2*e^x"
    ],
    "x": [
     -4,
     1.5
    ],
    "y": [
     -0.5,
     3
    ],
    "sx": 1,
    "sy": 1,
    "tan": 0
   }
  ]
 },
 "hook": "So today, we're going to pick up three powerful tools for calculus. And by the end, you'll be able to find a high derivative of a product in one line, and work out limits that look like nought over nought. The second tool is named after the Marquis de L'Hôpital, whose book of 1696 was the first textbook on differential calculus. But the rule itself is believed to have come from his teacher, Johann Bernoulli, whom he paid for his discoveries. Maths history is full of surprises like that.",
 "ideas": [
  "Suppose you need the fourth derivative of x squared e to the x. Differentiating four times with the product rule would be painful. Leibniz's theorem does it in one go. It looks just like the binomial expansion: the n th derivative of u v is the sum of n choose r, times the n minus r th derivative of u, times the r th derivative of v. Here's the trick that makes it fast. Choose v to be the polynomial, because its derivatives soon become zero, and most terms vanish.",
  "Now limits. If putting in the value gives nought over nought, or infinity over infinity, the limit is still out there, but you can't see it yet. L'Hôpital's rule says: differentiate the top and the bottom separately, and try the limit again. That's not the quotient rule, just each part on its own. If you get nought over nought again, apply the rule again. But always check the form first, because if it isn't indeterminate, the rule gives nonsense.",
  "What about other strange forms, like nought times infinity, or one to the power infinity? Rearrange them into a fraction first. For a power, take logarithms: the l n turns the power into a product, which you can write as a fraction. Then L'Hôpital's rule finishes it off, and you take e to the answer at the end. That's how you can show that one plus a over x, to the power x, tends to e to the a.",
  "Finally, integration. The Weierstrass substitution sets t equal to tan of x over two. Then d x becomes two over one plus t squared, d t. Combined with the t formulae for sine and cos, it turns any fraction made of sines and cosines into a fraction in t. And fractions in t can be handled with partial fractions or standard integrals.",
  "Let's be careful with the details. Sine x becomes two t over one plus t squared, and cos x becomes one minus t squared over one plus t squared. For a definite integral, change the limits too: x equals nought gives t equals nought, and x equals pi over two gives t equals one. Then there's no need to substitute back at the end. For an indefinite integral, though, finish by writing the answer in terms of x."
 ],
 "trap": "L'Hôpital's rule needs an indeterminate form, nought over nought, or infinity over infinity. Check that before you differentiate.",
 "examples": [
  {
   "q": "Find $\\dfrac{d^4}{dx^4}\\left(x^2e^x\\right)$.",
   "steps": [
    "\\binom40x^2e^x + \\binom41(2x)e^x + \\binom42(2)e^x",
    "= e^x(x^2 + 8x + 12)"
   ],
   "a": "e^x(x^2 + 8x + 12)"
  },
  {
   "q": "Use L'Hôpital's rule to find $\\displaystyle\\lim_{x \\to 0}\\frac{2\\sin x - \\sin 2x}{x - \\sin x}$.",
   "steps": [
    "\\tfrac00: \\ \\lim\\dfrac{2\\cos x - 2\\cos 2x}{1 - \\cos x}",
    "\\tfrac00 \\text{ again}: \\ \\lim\\dfrac{-2\\sin x + 4\\sin 2x}{\\sin x}",
    "\\tfrac00 \\text{ again}: \\ \\lim\\dfrac{-2\\cos x + 8\\cos 2x}{\\cos x} = \\dfrac{-2 + 8}{1} = 6"
   ],
   "a": "6",
   "say": [
    "It's nought over nought, so differentiate the top and the bottom.",
    "Still nought over nought, so do it again.",
    "And once more. Now the bottom is one, and the top is six."
   ]
  },
  {
   "q": "Find $\\displaystyle\\lim_{x \\to \\infty}\\left(1 + \\frac ax\\right)^x$.",
   "steps": [
    "\\ln y = x\\ln\\left(1 + \\tfrac ax\\right) = \\dfrac{\\ln\\left(1 + \\frac ax\\right)}{\\frac1x} \\to \\tfrac00",
    "\\text{L'Hôpital: } \\dfrac{-\\frac{a}{x^2} \\div \\left(1 + \\frac ax\\right)}{-\\frac{1}{x^2}} = \\dfrac{a}{1 + \\frac ax} \\to a",
    "y \\to e^a"
   ],
   "a": "e^a",
   "say": [
    "Call the expression y and take logs. Rewrite it as a fraction, which gives nought over nought.",
    "Differentiate the top and the bottom. The minus one over x squared parts cancel, leaving a over one plus a over x, which tends to a.",
    "So l n y tends to a, and y tends to e to the a."
   ]
  },
  {
   "q": "Use $t = \\tan\\frac x2$ to find $\\displaystyle\\int \\operatorname{cosec}x\\,dx$.",
   "steps": [
    "\\operatorname{cosec}x = \\dfrac{1 + t^2}{2t},\\quad dx = \\dfrac{2}{1 + t^2}\\,dt",
    "\\int \\dfrac{1 + t^2}{2t} \\cdot \\dfrac{2}{1 + t^2}\\,dt = \\int \\dfrac1t\\,dt",
    "= \\ln|t| + c = \\ln\\left|\\tan\\tfrac x2\\right| + c"
   ],
   "a": "\\ln\\left|\\tan\\tfrac x2\\right| + c",
   "say": [
    "Cosec is one over sine, so flip the t formula for sine.",
    "Everything cancels except one over t.",
    "Integrate, and write the answer back in terms of x."
   ]
  },
  {
   "q": "Use $t = \\tan\\frac x2$ to show that $\\displaystyle\\int_0^{\\pi/2} \\frac{1}{2 + \\cos x}\\,dx = \\frac{\\pi}{3\\sqrt3}$.",
   "steps": [
    "2 + \\cos x = \\dfrac{3 + t^2}{1 + t^2},\\quad dx = \\dfrac{2}{1 + t^2}\\,dt",
    "\\int_0^1 \\dfrac{2}{3 + t^2}\\,dt = \\left[\\tfrac{2}{\\sqrt3}\\arctan\\tfrac{t}{\\sqrt3}\\right]_0^1",
    "= \\tfrac{2}{\\sqrt3} \\cdot \\tfrac\\pi6 = \\tfrac{\\pi}{3\\sqrt3}"
   ],
   "a": "\\tfrac{\\pi}{3\\sqrt3}",
   "say": [
    "Write two plus cos x over one denominator, and change d x. The limits become nought and one.",
    "The one plus t squared factors cancel, leaving an arc tan integral.",
    "Arc tan of one over root three is pi over six."
   ]
  },
  {
   "q": "Use $t = \\tan\\frac x2$ to find $\\displaystyle\\int \\frac{1}{1 + \\cos x}\\,dx$.",
   "steps": [
    "1 + \\cos x = \\dfrac{2}{1 + t^2},\\quad dx = \\dfrac{2}{1 + t^2}\\,dt",
    "\\int \\dfrac{1 + t^2}{2} \\cdot \\dfrac{2}{1 + t^2}\\,dt = \\int 1\\,dt",
    "= t + c = \\tan\\tfrac x2 + c"
   ],
   "a": "\\tan\\tfrac x2 + c"
  },
  {
   "q": "Use L'Hôpital's rule to find $\\displaystyle\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$.",
   "steps": [
    "\\tfrac00 \\text{: differentiate the top and the bottom}",
    "\\lim \\dfrac{\\sin x}{2x} \\text{ is } \\tfrac00 \\text{ again}",
    "\\lim \\dfrac{\\cos x}{2} = \\tfrac12"
   ],
   "a": "\\tfrac12"
  }
 ]
});
