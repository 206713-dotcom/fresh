/* Elements lecture: The t-formulae (Pearson Edexcel 9FM0, Further Pure 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-tform",
 "viz": [
  "unit",
  {}
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "3*cos(x)+4*sin(x)",
     "3"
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
    "pts": [
     [
      0,
      3,
      "θ = 0"
     ],
     [
      1.8546,
      3,
      "θ = 1.85"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to replace sine, cos and tan with a single letter, t. And by the end, you'll be able to turn a tricky trigonometric equation into an ordinary quadratic, and solve it. Here's the idea. Let t be the tan of half the angle. Then sine, cos and tan of the whole angle are all simple fractions in t. So equations that mix sines and cosines become plain algebra.",
 "ideas": [
  "So what are the t formulae? With t equal to tan of theta over two, sine theta is two t over one plus t squared. Cos theta is one minus t squared, over one plus t squared. And tan theta is two t over one minus t squared. Notice that sine and cos share the same denominator, one plus t squared. That's what makes them combine so neatly.",
  "Where do they come from? Start with the double angle formula: tan theta is two tan of theta over two, over one minus tan squared of theta over two. That's two t over one minus t squared. Now draw a right-angled triangle with opposite side two t and adjacent side one minus t squared. Pythagoras gives the hypotenuse: exactly one plus t squared. Then read off sine and cos as opposite over hypotenuse, and adjacent over hypotenuse.",
  "So how do we use them? Take an equation like a cos theta plus b sine theta equals c. Substitute the t formulae, and multiply through by one plus t squared. What's left is a quadratic in t. Solve it, then turn each t back into an angle using theta equals two arc tan t. Watch the range: theta over two has to lie in the right interval.",
  "But here's the catch. When theta is pi, theta over two is a right angle, and the tan of a right angle is undefined. So the substitution simply can't see theta equals pi, or any odd multiple of it. Always test theta equals pi in the original equation separately. Sometimes it's a solution you'd otherwise lose.",
  "The t formulae are also great for proving identities. Write every term in terms of t, put the fractions over a common denominator, and simplify. Often the one plus t squared denominators cancel completely. For example, one minus cos theta, over sine theta, comes out as just t. That's a neat way to show it equals tan of theta over two.",
  "The same substitution can also turn some trigonometric integrals into fractions in t. Since t is tan of x over two, d x becomes two over one plus t squared, d t. Then the whole integral is a fraction in t, which you can integrate with the usual methods. It's called the Weierstrass substitution, and you'll use it more in methods in calculus."
 ],
 "trap": "Solutions at theta equals pi are lost by the substitution, because the tan of a right angle is undefined. Always test theta equals pi directly.",
 "examples": [
  {
   "q": "Use $t = \\tan\\frac\\theta2$ to solve $3\\sin\\theta + \\cos\\theta = -1$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "\\dfrac{6t}{1 + t^2} + \\dfrac{1 - t^2}{1 + t^2} = -1 \\Rightarrow 6t + 1 - t^2 = -1 - t^2",
    "6t = -2 \\Rightarrow t = -\\tfrac13",
    "\\tfrac\\theta2 = \\pi - \\arctan\\tfrac13 \\Rightarrow \\theta = 5.64",
    "\\theta = \\pi: \\ 3\\sin\\pi + \\cos\\pi = -1 \\text{, a solution}"
   ],
   "a": "\\theta = \\pi,\\ 5.64",
   "say": [
    "Substitute the t formulae and multiply through by one plus t squared.",
    "The t squared terms cancel, leaving t equals minus a third.",
    "Half the angle is between nought and pi, so it's pi minus arc tan of a third. Double it: five point six four.",
    "Now test theta equals pi: three sine pi plus cos pi is minus one. So pi is a solution too, and the substitution missed it."
   ]
  },
  {
   "q": "Use $t = \\tan\\frac\\theta2$ to solve $3\\cos\\theta + 4\\sin\\theta = 3$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "3\\cdot\\dfrac{1 - t^2}{1 + t^2} + 4\\cdot\\dfrac{2t}{1 + t^2} = 3",
    "3 - 3t^2 + 8t = 3 + 3t^2 \\Rightarrow 2t(4 - 3t) = 0",
    "t = 0 \\Rightarrow \\theta = 0;\\quad t = \\tfrac43 \\Rightarrow \\theta = 2\\arctan\\tfrac43 = 1.85",
    "\\theta = \\pi: \\ -3 \\ne 3 \\text{, so there is no extra solution}"
   ],
   "a": "\\theta = 0,\\ 1.85"
  },
  {
   "q": "Show that $\\dfrac{1 + \\operatorname{cosec}\\theta}{\\cot\\theta} \\equiv \\dfrac{1 + \\tan\\frac\\theta2}{1 - \\tan\\frac\\theta2}$.",
   "steps": [
    "\\operatorname{cosec}\\theta = \\dfrac{1 + t^2}{2t},\\quad \\cot\\theta = \\dfrac{1 - t^2}{2t}",
    "\\dfrac{1 + \\operatorname{cosec}\\theta}{\\cot\\theta} = \\dfrac{2t + 1 + t^2}{2t} \\div \\dfrac{1 - t^2}{2t} = \\dfrac{(1 + t)^2}{1 - t^2}",
    "= \\dfrac{(1 + t)^2}{(1 - t)(1 + t)} = \\dfrac{1 + t}{1 - t}"
   ],
   "a": "\\dfrac{1 + \\tan\\frac\\theta2}{1 - \\tan\\frac\\theta2}",
   "say": [
    "Write cosec and cot in terms of t, flipping the formulae for sine and tan.",
    "Combine the top, and divide. The two t's cancel, and the top is a perfect square.",
    "Factorise the bottom as a difference of two squares, and cancel one plus t."
   ]
  },
  {
   "q": "Use the $t$-formulae to solve $2\\cos\\theta - \\sin\\theta = 2$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "\\dfrac{2(1 - t^2)}{1 + t^2} - \\dfrac{2t}{1 + t^2} = 2 \\Rightarrow 2 - 2t^2 - 2t = 2 + 2t^2",
    "4t^2 + 2t = 0 \\Rightarrow t = 0 \\text{ or } t = -\\tfrac12",
    "\\theta = 0 \\text{ or } \\theta = 2\\left(\\pi - \\arctan\\tfrac12\\right) = 5.36",
    "\\theta = \\pi: \\ 2\\cos\\pi - \\sin\\pi = -2, \\text{ not a solution}"
   ],
   "a": "0,\\ 5.36"
  },
  {
   "q": "Show that $\\dfrac{1 - \\cos\\theta}{\\sin\\theta} = \\tan\\frac\\theta2$.",
   "steps": [
    "1 - \\cos\\theta = \\dfrac{2t^2}{1 + t^2}",
    "\\dfrac{2t^2}{1 + t^2} \\div \\dfrac{2t}{1 + t^2} = t = \\tan\\tfrac\\theta2"
   ],
   "a": "\\tan\\tfrac\\theta2"
  },
  {
   "q": "Use $t = \\tan\\frac\\theta2$ to solve $\\sin\\theta + \\cos\\theta = 1$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "\\dfrac{2t}{1 + t^2} + \\dfrac{1 - t^2}{1 + t^2} = 1 \\Rightarrow 2t + 1 - t^2 = 1 + t^2",
    "2t - 2t^2 = 0 \\Rightarrow t = 0 \\text{ or } t = 1",
    "\\theta = 0 \\text{ or } \\theta = \\tfrac\\pi2",
    "\\text{Check } \\theta = \\pi: \\ \\sin\\pi + \\cos\\pi = -1, \\text{ not a solution}"
   ],
   "a": "0,\\ \\tfrac\\pi2"
  },
  {
   "q": "Use the substitution $t = \\tan\\frac x2$ to show that $\\displaystyle\\int_0^{\\pi/2} \\frac{1}{1 + \\sin x}\\,dx = 1$.",
   "steps": [
    "1 + \\sin x = \\dfrac{(1 + t)^2}{1 + t^2},\\quad dx = \\dfrac{2}{1 + t^2}\\,dt",
    "\\int_0^1 \\dfrac{2}{(1 + t)^2}\\,dt = \\left[-\\dfrac{2}{1 + t}\\right]_0^1",
    "= -1 + 2 = 1"
   ],
   "a": "1"
  },
  {
   "q": "Show that, with $t = \\tan\\frac\\theta2$, $\\dfrac{d\\theta}{dt} = \\dfrac{2}{1 + t^2}$.",
   "steps": [
    "\\dfrac{dt}{d\\theta} = \\tfrac12\\sec^2\\tfrac\\theta2",
    "= \\tfrac12\\left(1 + \\tan^2\\tfrac\\theta2\\right) = \\tfrac12(1 + t^2)",
    "\\dfrac{d\\theta}{dt} = \\dfrac{2}{1 + t^2}"
   ],
   "a": "\\dfrac{2}{1 + t^2}"
  },
  {
   "q": "If $\\tan\\frac\\theta2 = \\frac12$, find $\\sin\\theta$ and $\\cos\\theta$.",
   "steps": [
    "\\sin\\theta = \\dfrac{2 \\cdot \\frac12}{1 + \\frac14} = \\tfrac45",
    "\\cos\\theta = \\dfrac{1 - \\frac14}{1 + \\frac14} = \\tfrac35"
   ],
   "a": "\\tfrac45,\\ \\tfrac35"
  }
 ]
});
