/* Elements lecture: Methods in differential equations (Pearson Edexcel 9FM0, Core Pure 2 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-de",
 "viz": [
  "plot",
  {
   "x": [
    -3,
    3
   ],
   "y": [
    -3,
    4
   ],
   "sx": 1,
   "sy": 1,
   "field": "x-y",
   "sol": [
    -3,
    3.5
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "x^2/3+1/x",
     "x^2/3+2/x",
     "x^2/3",
     "x^2/3-1/x"
    ],
    "x": [
     0.2,
     3
    ],
    "y": [
     -3,
     5
    ],
    "sx": 0.5,
    "sy": 1
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "e^(-0.5x)*cos(3x)",
     "e^(-0.5x)",
     "-e^(-0.5x)"
    ],
    "x": [
     0,
     6
    ],
    "y": [
     -1.2,
     1.2
    ],
    "sx": 1,
    "sy": 0.5,
    "c": [
     "#2997ff",
     "rgba(245,245,247,.35)",
     "rgba(245,245,247,.35)"
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "e^(-x)*cos(2*x)"
    ],
    "x": [
     0,
     5
    ],
    "y": [
     -1,
     1.2
    ],
    "sx": 1,
    "sy": 0.5
   }
  ]
 },
 "hook": "So today, we're going to solve equations where the unknown isn't a number, but a whole function. And by the end, you'll be able to solve the second order equations that describe things like a car's suspension or a swaying bridge. Have a look at this picture. Each little arrow shows the gradient the differential equation demands at that point. A solution is a curve that follows the arrows everywhere. So solving the equation means finding every curve that fits.",
 "ideas": [
  "Let's start with first order equations of the form d y by d x plus P y equals Q. The trick is to multiply everything by the integrating factor, e to the integral of P. Why that? Because then the left side is exactly the derivative of y times the integrating factor, by the product rule. So you can integrate both sides directly. Make sure the equation is in standard form first, with d y by d x on its own. And don't forget the constant of integration.",
  "That constant matters. The general solution has an arbitrary constant, so it describes a whole family of curves. Have a look: each value of the constant gives a different curve. A boundary condition, like y equals nought when x equals nought, picks out just one of them. That's the particular solution. Exam questions sometimes ask you to sketch a few members of the family, so know what changing the constant does.",
  "Now second order equations, like a y double dash plus b y dash plus c y equals zero, with constant coefficients. What sort of function could work? Well, e to the m x is a good guess, because its derivatives are just multiples of itself. Substitute it in, cancel the e to the m x, and you're left with a quadratic: a m squared plus b m plus c equals zero. That's the auxiliary equation.",
  "The roots of the auxiliary equation decide everything, so look at its discriminant. If it's positive, there are two real roots, and y is A e to the m one x, plus B e to the m two x. If it's zero, there's a repeated root, and y is A plus B x, all times e to the m x. If it's negative, the roots are complex, p plus or minus q i. Then y is e to the p x, times A cos q x plus B sine q x. That's an oscillation, growing or dying away depending on p.",
  "What if the right-hand side isn't zero? Then solve it in two parts. First, the complementary function: the solution with zero on the right, which you already know how to find. Second, a particular integral: any one function that gives the right-hand side. The general solution is the complementary function plus the particular integral. The constants A and B belong to the complementary function only.",
  "So how do you find a particular integral? Guess one with the same shape as the right-hand side, with unknown coefficients. For k e to the p x, try lambda e to the p x. For a linear expression, try a plus b x, and for a quadratic, a plus b x plus c x squared, even if some terms are missing. For cos omega x or sine omega x, try both together, lambda cos plus mu sine. Substitute it in, and compare coefficients.",
  "Finally, the boundary conditions. Typically you're told y and d y by d x when x is nought. Put the first into the general solution to get one equation in A and B. Then differentiate the general solution, and put in the second. Solve the two equations together. Always find the constants after adding the particular integral, not before."
 ],
 "trap": "If your trial particular integral is already part of the complementary function, it gives zero, so it can't work. Multiply it by x and try again.",
 "examples": [
  {
   "q": "Solve $\\dfrac{dy}{dx} + 2y = 4$, given that $y = 0$ when $x = 0$.",
   "steps": [
    "\\text{Integrating factor } e^{\\int 2\\,dx} = e^{2x}",
    "\\dfrac{d}{dx}\\left(ye^{2x}\\right) = 4e^{2x} \\Rightarrow ye^{2x} = 2e^{2x} + c",
    "y = 2 + ce^{-2x}",
    "y(0) = 0 \\Rightarrow c = -2: \\ y = 2 - 2e^{-2x}"
   ],
   "a": "y = 2 - 2e^{-2x}",
   "say": [
    "The integrating factor is e to the two x.",
    "The left side becomes the derivative of y e to the two x. Integrate both sides.",
    "Divide by e to the two x: that's the general solution, a whole family of curves.",
    "The condition picks out c equals minus two."
   ]
  },
  {
   "q": "Find the general solution of $y'' + 2y' + 5y = 0$.",
   "steps": [
    "m^2 + 2m + 5 = 0 \\Rightarrow m = -1 \\pm 2i",
    "y = e^{-x}(A\\cos 2x + B\\sin 2x)"
   ],
   "a": "y = e^{-x}(A\\cos 2x + B\\sin 2x)"
  },
  {
   "q": "Find the general solution of $y'' - 4y' + 4y = 3e^x$.",
   "steps": [
    "m^2 - 4m + 4 = 0 \\Rightarrow m = 2 \\text{ (repeated)}: \\ \\text{CF } (A + Bx)e^{2x}",
    "\\text{Try } y = \\lambda e^x: \\ \\lambda - 4\\lambda + 4\\lambda = 3 \\Rightarrow \\lambda = 3",
    "y = (A + Bx)e^{2x} + 3e^x"
   ],
   "a": "y = (A + Bx)e^{2x} + 3e^x",
   "say": [
    "The auxiliary equation has a repeated root, two, so the complementary function is A plus B x, times e to the two x.",
    "Try lambda e to the x. Every derivative is lambda e to the x, so lambda is three.",
    "Add them together for the general solution."
   ]
  },
  {
   "q": "Find the general solution of $y'' + y' - 2y = 10\\cos x$.",
   "steps": [
    "m^2 + m - 2 = 0 \\Rightarrow m = 1,\\ -2: \\ \\text{CF } Ae^x + Be^{-2x}",
    "\\text{Try } y = \\lambda\\cos x + \\mu\\sin x",
    "(-3\\lambda + \\mu)\\cos x + (-\\lambda - 3\\mu)\\sin x = 10\\cos x",
    "-3\\lambda + \\mu = 10,\\ \\lambda + 3\\mu = 0 \\Rightarrow \\lambda = -3,\\ \\mu = 1",
    "y = Ae^x + Be^{-2x} - 3\\cos x + \\sin x"
   ],
   "a": "y = Ae^x + Be^{-2x} - 3\\cos x + \\sin x",
   "say": [
    "The auxiliary equation factorises, with roots one and minus two.",
    "The right-hand side is a cos, so try lambda cos x plus mu sine x.",
    "Differentiate twice, substitute, and collect the cos terms and the sine terms.",
    "Compare coefficients: lambda is minus three and mu is one.",
    "Add the complementary function and the particular integral."
   ]
  },
  {
   "q": "Solve $y'' + 4y = 8x$, given that $y = 1$ and $\\dfrac{dy}{dx} = 0$ when $x = 0$.",
   "steps": [
    "m^2 + 4 = 0 \\Rightarrow m = \\pm 2i: \\ \\text{CF } A\\cos 2x + B\\sin 2x",
    "\\text{Try } y = ax + b: \\ 4(ax + b) = 8x \\Rightarrow a = 2,\\ b = 0",
    "y = A\\cos 2x + B\\sin 2x + 2x",
    "y(0) = 1 \\Rightarrow A = 1;\\quad y'(0) = 2B + 2 = 0 \\Rightarrow B = -1",
    "y = \\cos 2x - \\sin 2x + 2x"
   ],
   "a": "y = \\cos 2x - \\sin 2x + 2x",
   "say": [
    "The roots are plus or minus two i, so the complementary function is A cos two x plus B sine two x.",
    "Try a linear particular integral. Its second derivative is zero, so a is two and b is nought.",
    "Write the general solution first.",
    "Now use the conditions: A is one, and differentiating gives B equals minus one.",
    "So the particular solution is cos two x minus sine two x plus two x."
   ]
  },
  {
   "q": "Solve $\\dfrac{dy}{dx} + \\dfrac{y}{x} = x$ for $x > 0$.",
   "steps": [
    "\\text{Integrating factor } e^{\\int \\frac1x\\,dx} = x",
    "\\dfrac{d}{dx}(xy) = x^2 \\Rightarrow xy = \\tfrac{x^3}{3} + c",
    "y = \\tfrac{x^2}{3} + \\tfrac cx"
   ],
   "a": "y = \\tfrac{x^2}3 + \\tfrac cx"
  },
  {
   "q": "Find the general solution of $y'' - 5y' + 6y = 0$.",
   "steps": [
    "m^2 - 5m + 6 = 0 \\Rightarrow m = 2 \\text{ or } 3",
    "y = Ae^{2x} + Be^{3x}"
   ],
   "a": "y = Ae^{2x} + Be^{3x}"
  },
  {
   "q": "Find a particular integral for $y'' - 3y' + 2y = 4x$.",
   "steps": [
    "\\text{Try } y = ax + b: \\ y' = a,\\ y'' = 0",
    "-3a + 2(ax + b) = 4x \\Rightarrow 2a = 4,\\ -3a + 2b = 0",
    "a = 2,\\ b = 3: \\ y = 2x + 3"
   ],
   "a": "y = 2x + 3"
  }
 ]
});

/* The lesson's own video, in short parts (one syllabus point each): see js/vx/build.js. */
(() => {
  /* a slope field for dy/dx = f(x, y): short dashes on a grid, each the same length on screen (ranges ax by ay) */
  const field = (f, xs, ys, ax, ay) => {
    const out = [];
    xs.forEach((x) => ys.forEach((y) => {
      const m = f(x, y), u = 1 / ax, v = m / ay, n = Math.hypot(u, v), L = 0.022;
      const dx = (L * u / n) * ax, dy = (L * v / n) * ay;
      out.push({seg: [[+(x - dx).toFixed(3), +(y - dy).toFixed(3)], [+(x + dx).toFixed(3), +(y + dy).toFixed(3)]], color: 'muted'});
    }));
    return out;
  };
  const range = (a, b, s) => Array.from({length: Math.round((b - a) / s) + 1}, (_, i) => +(a + i * s).toFixed(3));
  EL.lec.specs['fm-de'].video = { asks: 2, scenes: [
    { part: 'The integrating factor', k: [0], layout: 'split',
      figure: { view: [0, 3.2, -2, 10], axes: true, grid: false, equal: false },
      beats: [
        { say: "So today, we're going to solve differential equations: first order ones with an integrating factor, and second order ones with constant coefficients. And by the end, you'll be able to find the general solution, and then the one exact solution that fits the conditions you're given.",
          do: [{title: 'The integrating factor'}, {draw: [{fn: 'x^2 - 1/x^2', domain: [0.3, 3.2], color: 'muted', id: 'pf0'}, {fn: 'x^2 + 1/x^2', domain: [0.3, 3.2], color: 'muted', id: 'pf1'}, {fn: 'x^2 + 3/x^2', domain: [0.5, 3.2], color: 'muted', id: 'pf2'}]}] },
        { say: "Here's a puzzle. Solve d y by d x, plus two over x times y, equals four x. You can't separate the variables, because the y and the x are tangled together. So what can we do?",
          t: "Solve $\\frac{dy}{dx} + \\frac2xy = 4x$. The variables won't separate.",
          do: [{math: '\\frac{dy}{dx} + \\frac{2}{x}y = 4x', id: 'q'}, {fade: 'pf0'}, {fade: 'pf1'}, {fade: 'pf2'}] },
        { say: "Look at the left side. It almost looks like the product rule, the derivative of something times y. It just isn't quite there yet.",
          do: [{highlight: 'q'}] },
        { say: "Here's the trick. Multiply everything by x squared. The left side becomes x squared d y by d x, plus two x y.",
          t: "Multiply by $x^2$: $x^2\\frac{dy}{dx} + 2xy = 4x^3$.",
          do: [{math: 'x^2\\frac{dy}{dx} + 2xy = 4x^3', id: 'a1', note: 'times $x^2$'}, {draw: {fn: 'x^2', domain: [0, 3.1], color: 'green', label: '$x^2$', labelAt: 2.9, anchor: 'w', id: 'I'}}] },
        { say: "And that's exactly the derivative of x squared times y, by the product rule. The whole left side collapses into one derivative.",
          t: "The left side is $\\frac{d}{dx}\\left(x^2y\\right)$.",
          do: [{math: '\\frac{d}{dx}\\left(x^2y\\right) = 4x^3', id: 'a2'}, {highlight: 'a2'}, {highlight: 'I'}] },
        { say: "Now just integrate both sides. x squared y equals x to the four, plus c. Then divide by x squared.",
          t: "$x^2y = x^4 + c$, so $y = x^2 + \\frac{c}{x^2}$.",
          do: [{math: 'x^2y = x^4 + c \\Rightarrow y = x^2 + \\frac{c}{x^2}', id: 'a3'}, {box: 'a3'}, {draw: {fn: 'x^2 + c/x^2', domain: [0.3, 3.2], params: {c: 1}, color: 'pink', label: '$y = x^2 + \\frac{c}{x^2}$', labelAt: 0.75, anchor: 'e', id: 'y1'}}, {animate: {id: 'y1', to: {params: {c: 3}}, dur: 2}, at: 1}], pause: 1.5 },
        { say: "So where did x squared come from? It's called the integrating factor. For d y by d x plus P of x times y equals Q of x, the integrating factor is e to the integral of P.",
          t: "For $\\frac{dy}{dx} + P(x)y = Q(x)$, the integrating factor is $I = e^{\\int P\\,dx}$.",
          do: [{clear: 'board'}, {math: '\\frac{dy}{dx} + P(x)\\,y = Q(x)', id: 's1'}, {math: 'I = e^{\\int P\\,dx}', id: 's2'}, {box: 's2'}], pause: 1.5 },
        { say: "So why does that always work? Differentiate I, and the chain rule gives I times P. So I d y by d x, plus I P y, is exactly the derivative of I times y.",
          t: "$I' = PI$, so $I\\frac{dy}{dx} + IPy = \\frac{d}{dx}(Iy)$.",
          do: [{math: "I' = P\\,I \\Rightarrow I\\frac{dy}{dx} + IPy = \\frac{d}{dx}(Iy)", id: 's3'}] },
        { say: "In our puzzle, P is two over x. Its integral is two l n x, which is l n of x squared. And e to the l n of x squared is just x squared. There it is.",
          t: "$P = \\frac2x$: $\\int P\\,dx = 2\\ln x = \\ln x^2$, so $I = x^2$.",
          do: [{math: 'I = e^{2\\ln x} = e^{\\ln x^2} = x^2', id: 's4'}, {highlight: 'I'}] },
        { say: "So here's the method, in four steps.",
          do: [{list: ['Divide so it starts $\\frac{dy}{dx} + P(x)y$.', 'Find $I = e^{\\int P\\,dx}$.', 'Multiply through: $\\frac{d}{dx}(Iy) = IQ$.', 'Integrate, then divide by $I$.']}, {highlight: 'I'}, {highlight: 'y1', at: 1.5}] },
        { say: "Let's do one with a step that catches people out. Solve x d y by d x, minus y, equals x cubed, for x greater than nought.",
          t: "Solve $x\\frac{dy}{dx} - y = x^3$, $x > 0$.",
          do: [{clear: 'all'}, {title: 'Example'}, {math: 'x\\frac{dy}{dx} - y = x^3', id: 'e0'}] },
        { say: "First, d y by d x must stand on its own. So divide everything by x.",
          t: "First, divide by $x$: $\\frac{dy}{dx} - \\frac1xy = x^2$.",
          do: [{math: '\\frac{dy}{dx} - \\frac1x\\,y = x^2', id: 'e1'}] },
        { say: "Next, P is minus one over x. Its integral is minus l n x. So the integrating factor is e to the minus l n x, which is one over x.",
          t: "Next, $I = e^{-\\ln x} = \\frac1x$.",
          do: [{math: 'I = e^{-\\ln x} = \\frac1x', id: 'e2'}, {draw: {fn: '1/x', domain: [0.12, 3.2], color: 'green', label: '$I = \\frac1x$', labelAt: 2.6, anchor: 'n'}}] },
        { say: "Multiply through by one over x. The left side becomes the derivative of y over x, and the right side, x squared over x, is x.",
          t: "Multiply by $\\frac1x$: $\\frac{d}{dx}\\left(\\frac yx\\right) = x$.",
          do: [{math: '\\frac{d}{dx}\\left(\\frac yx\\right) = x', id: 'e3'}] },
        { say: "Integrate: y over x is a half x squared, plus c. Then multiply by x. So y is a half x cubed, plus c x.",
          t: "$\\frac yx = \\frac12x^2 + c$, so $y = \\frac12x^3 + cx$.",
          do: [{math: 'y = \\tfrac12x^3 + cx', id: 'e4'}, {box: 'e4'}, {draw: {fn: '0.5*x^3 + c*x', domain: [0, 2.6], params: {c: 1}, color: 'pink', label: '$y = \\frac12x^3 + cx$', labelAt: 2.2, anchor: 'w', id: 'y2'}}, {animate: {id: 'y2', to: {params: {c: -1}}, dur: 2}, at: 1}], pause: 1.5 },
        { say: "Your turn. Solve d y by d x, minus y, equals e to the two x. Pause the video and try it.",
          t: "Your turn: solve $\\frac{dy}{dx} - y = e^{2x}$.",
          do: [{clear: 'all'}, {try: 'Pause the video and try: solve $\\frac{dy}{dx} - y = e^{2x}$.', seconds: 25}] },
        { say: "P is minus one, so the integrating factor is e to the minus x. Then the derivative of y e to the minus x is e to the x. Integrate, and multiply by e to the x. So y equals e to the two x, plus c e to the x.",
          t: "$I = e^{-x}$: $\\frac{d}{dx}(ye^{-x}) = e^x$, so $ye^{-x} = e^x + c$ and $y = e^{2x} + ce^x$.",
          do: [{math: '\\frac{d}{dx}\\left(ye^{-x}\\right) = e^{x}', id: 'y1'}, {answer: '$y = e^{2x} + ce^{x}$'}, {draw: [{fn: 'exp(-x)', domain: [0, 3.2], color: 'green', label: '$I = e^{-x}$', labelAt: 2.4, anchor: 'n'}, {fn: 'exp(2*x) + c*exp(x)', domain: [0, 1.1], params: {c: -1}, color: 'pink', label: '$y = e^{2x} + ce^x$', labelAt: 0.8, anchor: 'e', id: 'y3'}]}, {animate: {id: 'y3', to: {params: {c: 1}}, dur: 2}, at: 1.5}], pause: 1.5 },
        { say: "The most common slip is to multiply only the left side by the integrating factor. In the example, that leaves x squared on the right.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: '\\frac{d}{dx}\\left(\\frac yx\\right) = x^2', id: 'bad'}, {strike: 'bad'}, {draw: [{fn: 'x^4/3', domain: [0, 2.4], color: 'pink', dashed: true, label: 'wrong: $\\frac13x^4$', labelAt: 2.2, anchor: 'w'}]}] },
        { say: "The integrating factor multiplies the whole equation. So the right side becomes x squared times one over x, which is x.",
          do: [{math: '\\frac{d}{dx}\\left(\\frac yx\\right) = \\frac1x \\cdot x^2 = x', id: 'good'}, {highlight: 'good'}, {draw: {fn: '0.5*x^3', domain: [0, 2.7], color: 'green', label: '$\\frac12x^3$', labelAt: 2.6, anchor: 'e'}}] },
        { say: "So the takeaway. Get d y by d x on its own, multiply the whole equation by e to the integral of P, and the left side becomes the derivative of I y.",
          t: "Multiply the whole equation by $I = e^{\\int P\\,dx}$: the left side becomes $\\frac{d}{dx}(Iy)$.",
          do: [{text: 'Multiply the whole equation by $I = e^{\\int P\\,dx}$; the left side is $\\frac{d}{dx}(Iy)$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Families of solutions', k: [1], layout: 'split',
      figure: { view: [0, 3.2, -2, 10], axes: true, grid: false, equal: false },
      beats: [
        { say: "Our first equation had the answer y equals x squared plus c over x squared. But what is c? Every value of c gives a different curve, and every one of them solves the equation.",
          t: "$y = x^2 + \\frac{c}{x^2}$: a different curve for every $c$.",
          do: [{title: 'Families of solutions'}, {math: '\\frac{dy}{dx} = 4x - \\frac{2y}{x}', id: 'q'}] },
        { say: "Here's a picture of the equation. Each little dash shows the slope the equation demands at that point. A solution is a curve that follows the dashes everywhere it goes.",
          do: field((x, y) => 4 * x - 2 * y / x, range(0.4, 3.2, 0.4), range(-1, 9, 1), 3.2, 12).map((it, i) => ({draw: it, at: +(0.2 + 0.07 * i).toFixed(2)})) },
        { say: "Now watch a solution curve as c changes. It slides through the field, and it always fits the dashes. That's a family of solution curves.",
          do: [{draw: {fn: 'x^2 + c/x^2', domain: [0.15, 3.2], params: {c: -2}, id: 'fam', color: 'pink'}}, {animate: {id: 'fam', to: {params: {c: 4}}, dur: 4}}] },
        { say: "So the general solution, with its arbitrary constant, isn't one curve. It's the whole family. And why is there a constant at all? Because we integrated, and every integration brings its own plus c.",
          do: [{text: 'General solution: a family of curves, one for each $c$.', id: 'g'}, {animate: {id: 'fam', to: {params: {c: -1}}, dur: 3}}] },
        { say: "To pick out one curve, we need one extra fact, called a boundary condition. For example, y equals three when x equals one. That's the point one, three.",
          t: "A boundary condition, such as $y = 3$ when $x = 1$, picks one curve.",
          do: [{draw: {point: [1, 3], label: '$(1,3)$', id: 'pt'}}, {text: 'Particular solution: the one curve that fits the condition.', id: 'p', tone: 'good'}] },
        { say: "Let's find it. Put x equals one and y equals three into the general solution. Three equals one plus c, so c is two.",
          t: "$3 = 1 + c$, so $c = 2$.",
          do: [{math: '3 = 1^2 + \\frac{c}{1^2} \\Rightarrow c = 2', id: 'e1'}, {animate: {id: 'fam', to: {params: {c: 2}}, dur: 2}}] },
        { say: "So the particular solution is y equals x squared plus two over x squared. Out of the whole family, it's the one curve through the point one, three.",
          t: "$y = x^2 + \\frac{2}{x^2}$.",
          do: [{math: 'y = x^2 + \\frac{2}{x^2}', id: 'e2'}, {box: 'e2'}], pause: 1.5 },
        { say: "Notice when we used the condition: at the very end, after integrating. The constant doesn't exist until you've integrated, so there's nothing to find before then.",
          do: [{text: 'Use the condition after integrating.', tone: 'muted'}, {highlight: 'pt'}, {highlight: 'fam', at: 1}] },
        { say: "And a second order equation has two constants, so you'll need two conditions. One fact for each constant. We'll see that later in this lesson.",
          do: [{math: "y'' + \\ldots:\\quad A,\\ B \\;\\to\\; \\text{two conditions}", id: 'two', note: 'later in this lesson'}] },
        { say: "Your turn. The general solution of d y by d x minus y equals e to the two x is y equals e to the two x plus c e to the x. Find the particular solution with y equals three when x equals nought. Pause the video and try it.",
          t: "Your turn: $y = e^{2x} + ce^x$. Find the particular solution with $y = 3$ when $x = 0$.",
          do: [{clear: 'all'}, {try: 'Pause the video and try: $y = e^{2x} + ce^x$ is the general solution. Find the particular solution with $y = 3$ when $x = 0$.', seconds: 20}, {draw: [{fn: 'exp(2*x) + c*exp(x)', domain: [0, 1.15], params: {c: -1}, color: 'muted', id: 'yt'}, {point: [0, 3], label: '$(0, 3)$', anchor: 'e'}]}, {animate: {id: 'yt', to: {params: {c: 1}}, dur: 2.5}, at: 1}] },
        { say: "At x equals nought, both exponentials are one. So three equals one plus c, and c is two. The particular solution is y equals e to the two x, plus two e to the x.",
          t: "$3 = 1 + c$, so $c = 2$: $y = e^{2x} + 2e^x$.",
          do: [{answer: '$y = e^{2x} + 2e^{x}$'}, {animate: {id: 'yt', to: {params: {c: 2}}, dur: 1.5}}, {draw: {label: [1.0, 6], text: '$y = e^{2x} + 2e^x$', anchor: 'e', color: 'pink'}, at: 1.6}], pause: 1.5 },
        { say: "Here's a sneaky slip. From x squared y equals x to the four plus c, some people divide the x to the four, but forget the c. They write y equals x squared plus c.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: 'x^2y = x^4 + c \\Rightarrow y = x^2 + c', id: 'bad'}, {strike: 'bad'}, {draw: {fn: 'x^2 + 2', domain: [0, 2.8], color: 'pink', dashed: true, label: '$x^2 + c$', labelAt: 2.2, anchor: 'w'}}] },
        { say: "The constant is divided by x squared too. That's a completely different family of curves, so every particular solution after it would be wrong.",
          do: [{math: 'y = x^2 + \\frac{c}{x^2}', id: 'good'}, {highlight: 'good'}, {draw: {fn: 'x^2 + 2/x^2', domain: [0.45, 3.1], color: 'green', label: '$x^2 + \\frac{c}{x^2}$', labelAt: 0.6, anchor: 'e'}}] },
        { say: "So the takeaway. The general solution is a family of curves. A boundary condition picks out the one particular solution you want.",
          do: [{text: 'General solution: a family. A boundary condition picks one curve, the particular solution.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'The auxiliary equation', k: [2, 3], layout: 'split',
      figure: { view: [-2, 1.2, -4, 8], axes: true, grid: false, equal: false },
      beats: [
        { say: "Now second order. Something like d two y by d x squared, minus five d y by d x, plus six y, equals nought. Springs, circuits and swaying bridges all obey equations like this. So how do we solve one?",
          t: "Solve $\\frac{d^2y}{dx^2} - 5\\frac{dy}{dx} + 6y = 0$.",
          do: [{title: 'The auxiliary equation'}, {math: "y'' - 5y' + 6y = 0", id: 'q'}] },
        { say: "Here's the key question. What kind of function gives back itself when you differentiate it, just multiplied by a number? An exponential. The derivative of e to the m x is m e to the m x.",
          t: "$\\frac{d}{dx}e^{mx} = me^{mx}$: differentiating just multiplies by $m$.",
          do: [{draw: [{fn: 'exp(2*x)', domain: [-2, 1.2], label: '$e^{2x}$', labelAt: 0.9}, {fn: 'exp(3*x)', domain: [-2, 1.2], color: 'yellow', label: '$e^{3x}$', labelAt: 0.5}]}] },
        { say: "So let's guess y equals e to the m x, and see what m has to be. Then y dash is m e to the m x, and y double dash is m squared e to the m x.",
          t: "Try $y = e^{mx}$: $y' = me^{mx}$, $y'' = m^2e^{mx}$.",
          do: [{math: "y = e^{mx},\\quad y' = me^{mx},\\quad y'' = m^2e^{mx}", id: 'a1'}] },
        { say: "Substitute. Every term has a factor of e to the m x, so take it out.",
          t: "$e^{mx}\\left(m^2 - 5m + 6\\right) = 0$.",
          do: [{math: 'e^{mx}\\left(m^2 - 5m + 6\\right) = 0', id: 'a2'}] },
        { say: "e to the m x is never nought. So the bracket must be. That quadratic is called the auxiliary equation.",
          t: "$e^{mx} \\ne 0$, so $m^2 - 5m + 6 = 0$: the auxiliary equation.",
          do: [{math: 'm^2 - 5m + 6 = 0', id: 'a3'}, {box: 'a3'}], pause: 1.5 },
        { say: "In general, for a y double dash plus b y dash plus c y equals nought, the auxiliary equation is a m squared plus b m plus c equals nought. Each derivative becomes a power of m.",
          t: "$ay'' + by' + cy = 0$ has auxiliary equation $am^2 + bm + c = 0$.",
          do: [{clear: 'board'}, {math: "ay'' + by' + cy = 0 \\quad\\to\\quad am^2 + bm + c = 0", id: 'g'}, {box: 'g'}], pause: 1.2 },
        { say: "Back to ours. It factorises as m minus two, times m minus three. So m is two or three: e to the two x works, and so does e to the three x.",
          t: "$(m - 2)(m - 3) = 0$: $m = 2$ or $3$.",
          do: [{math: '(m - 2)(m - 3) = 0 \\Rightarrow m = 2,\\ 3', id: 'a4'}] },
        { say: "And here's the clever part. The equation is linear, so any mix of the two works as well. The general solution is A e to the two x, plus B e to the three x.",
          t: "$y = Ae^{2x} + Be^{3x}$.",
          do: [{math: 'y = Ae^{2x} + Be^{3x}', id: 'a5'}, {box: 'a5'}, {draw: {fn: 'A*exp(2*x) + B*exp(3*x)', domain: [-2, 1.2], params: {A: 1, B: 1}, id: 'mix', color: 'pink'}}, {animate: {id: 'mix', to: {params: {A: 3, B: -1}}, dur: 2.5}}], pause: 1.5 },
        { say: "So why two constants? A second order equation is like integrating twice, so the family needs two free numbers to cover every solution. Here, every choice of A and B gives another curve.",
          do: [{animate: {id: 'mix', to: {params: {A: -1, B: 0.5}}, dur: 2.5}}, {text: 'Distinct real roots: $y = Ae^{m_1x} + Be^{m_2x}$.', id: 'r', tone: 'accent'}] },
        { say: "Let's try one. Find the general solution of two y double dash, plus y dash, minus three y, equals nought.",
          t: "Find the general solution of $2y'' + y' - 3y = 0$.",
          do: [{clear: 'all'}, {title: 'Example'}, {math: "2y'' + y' - 3y = 0", id: 'e0'}] },
        { say: "First, the auxiliary equation: two m squared, plus m, minus three, equals nought.",
          t: "First, $2m^2 + m - 3 = 0$.",
          do: [{math: '2m^2 + m - 3 = 0', id: 'e1'}] },
        { say: "Next, factorise: two m plus three, times m minus one. So m is one, or minus three over two.",
          t: "Next, $(2m + 3)(m - 1) = 0$: $m = 1$ or $-\\frac32$.",
          do: [{math: '(2m + 3)(m - 1) = 0 \\Rightarrow m = 1,\\ -\\tfrac32', id: 'e2'}, {draw: [{fn: 'exp(x)', domain: [-2, 1.2], color: 'yellow', label: '$e^{x}$', labelAt: 1.1, anchor: 'w'}, {fn: 'exp(-1.5*x)', domain: [-1.35, 1.2], color: 'green', label: '$e^{-\\frac32x}$', labelAt: -1, anchor: 'e'}]}] },
        { say: "Two different real roots, so the general solution is A e to the x, plus B e to the minus three halves x.",
          t: "$y = Ae^{x} + Be^{-\\frac32x}$.",
          do: [{math: 'y = Ae^{x} + Be^{-\\frac32x}', id: 'e3'}, {box: 'e3'}, {draw: {fn: 'A*exp(x) + B*exp(-1.5*x)', domain: [-1.2, 1.2], params: {A: 1, B: 1}, id: 'mx2', color: 'pink'}}, {animate: {id: 'mx2', to: {params: {A: 2, B: -0.5}}, dur: 2.5}, at: 1}], pause: 1.5 },
        { say: "Your turn. Find the general solution of y double dash, plus two y dash, minus eight y, equals nought. Pause the video and try it.",
          t: "Your turn: find the general solution of $y'' + 2y' - 8y = 0$.",
          do: [{clear: 'all'}, {try: "Pause the video and try: find the general solution of $y'' + 2y' - 8y = 0$.", seconds: 20}] },
        { say: "The auxiliary equation is m squared plus two m minus eight, which is m plus four, times m minus two. So y equals A e to the two x, plus B e to the minus four x.",
          t: "$(m + 4)(m - 2) = 0$, so $y = Ae^{2x} + Be^{-4x}$.",
          do: [{answer: '$y = Ae^{2x} + Be^{-4x}$'}, {draw: [{fn: 'exp(2*x)', domain: [-2, 1], color: 'yellow', label: '$e^{2x}$', labelAt: 0.95, anchor: 'w'}, {fn: 'exp(-4*x)', domain: [-0.5, 1.2], color: 'green', label: '$e^{-4x}$', labelAt: -0.45, anchor: 'e'}]}], pause: 1.5 },
        { say: "Watch out when there's no y term. For y double dash minus four y dash equals nought, the auxiliary equation is m squared minus four m, not m squared minus four.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: "y'' - 4y' = 0:\\quad m^2 - 4 = 0", id: 'bad'}, {strike: 'bad'}, {draw: {fn: 'exp(-2*x)', domain: [-1, 1.2], color: 'pink', dashed: true, label: 'wrong: $m = \\pm 2$', labelAt: -0.95, anchor: 'e'}}] },
        { say: "So m is nought or four. And e to the nought x is just one, so the general solution is A plus B e to the four x. Don't drop the A.",
          t: "$m(m - 4) = 0$: $y = A + Be^{4x}$.",
          do: [{math: 'm(m - 4) = 0 \\Rightarrow y = A + Be^{4x}', id: 'good'}, {highlight: 'good'}, {draw: [{line: [[-2, 2], [1.2, 2]], color: 'yellow', dashed: true, label: '$A$', id: 'Aline'}, {fn: '2 + exp(4*x)', domain: [-2, 0.4], color: 'green', label: '$A + Be^{4x}$', labelAt: 0.38, anchor: 'e'}]}] },
        { say: "So the takeaway. Try e to the m x, solve the auxiliary equation, and with two different real roots, the general solution is A e to the m one x, plus B e to the m two x.",
          do: [{text: 'Auxiliary equation $am^2 + bm + c = 0$; distinct roots give $Ae^{m_1x} + Be^{m_2x}$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Repeated and complex roots', k: [3], layout: 'split',
      figure: { view: [0, 8, -3, 3], axes: true, grid: false, equal: false },
      beats: [
        { say: "But a quadratic doesn't always have two different real roots. It can have a repeated root, or complex roots. Each one gives a new kind of solution.",
          do: [{title: 'Repeated and complex roots'}, {draw: [{fn: '(1 + 2*x)*exp(-x)', domain: [0, 8], color: 'muted', id: 'pv1'}, {fn: '2*exp(-0.35*x)*cos(2*x)', domain: [0, 8], color: 'muted', id: 'pv2'}]}] },
        { say: "Take y double dash, minus six y dash, plus nine y, equals nought. The auxiliary equation is m minus three, all squared. So there's just one root, three.",
          t: "$y'' - 6y' + 9y = 0$: $(m - 3)^2 = 0$, one root $m = 3$.",
          do: [{math: "y'' - 6y' + 9y = 0:\\quad (m - 3)^2 = 0", id: 'r1'}, {fade: 'pv1'}, {fade: 'pv2'}, {draw: {fn: 'k*exp(3*x)', domain: [0, 0.36], params: {k: 1}, color: 'yellow', label: '$e^{3x}$', labelAt: 0.33, anchor: 'e', id: 'e3'}}] },
        { say: "e to the three x works. But A e to the three x plus B e to the three x is really just one constant times e to the three x. We need a second, different solution.",
          do: [{text: '$Ae^{3x} + Be^{3x} = (A + B)e^{3x}$: only one constant.', tone: 'muted'}, {animate: {id: 'e3', to: {params: {k: 0.4}}, dur: 1.5}}, {animate: {id: 'e3', to: {params: {k: 1}}, dur: 1.5}, at: 2}] },
        { say: "So try x e to the three x. By the product rule, y dash is one plus three x, times e to the three x, and y double dash is six plus nine x, times e to the three x.",
          t: "Try $y = xe^{3x}$: $y' = (1 + 3x)e^{3x}$, $y'' = (6 + 9x)e^{3x}$.",
          do: [{math: "y = xe^{3x},\\ y' = (1 + 3x)e^{3x},\\ y'' = (6 + 9x)e^{3x}", id: 'r2'}, {draw: {fn: 'x*exp(3*x)', domain: [0, 0.6], color: 'pink', label: '$xe^{3x}$', labelAt: 0.45, anchor: 'e', id: 'xe3'}}] },
        { say: "Substitute: six plus nine x, minus six times one plus three x, plus nine x. That's nought. So x e to the three x works too!",
          t: "$(6 + 9x) - 6(1 + 3x) + 9x = 0$.",
          do: [{math: '(6 + 9x) - 6(1 + 3x) + 9x = 0', id: 'r3'}, {highlight: 'xe3'}] },
        { say: "So for a repeated root m, the general solution is A plus B x, all times e to the m x.",
          t: "Repeated root: $y = (A + Bx)e^{mx}$.",
          do: [{math: 'y = (A + Bx)e^{mx}', id: 'r4'}, {box: 'r4'}, {fade: 'e3'}, {fade: 'xe3'}, {draw: {fn: '(1 + B*x)*exp(-x)', domain: [0, 8], params: {B: 0}, color: 'pink', label: '$(A + Bx)e^{mx}$, $m < 0$', labelAt: 3, anchor: 'ne', id: 'rep'}}, {animate: {id: 'rep', to: {params: {B: 3}}, dur: 2.5}, at: 1}], pause: 1.5 },
        { say: "Now complex roots. Take y double dash, plus four y dash, plus thirteen y, equals nought. The discriminant is sixteen minus fifty two, which is negative. The roots are minus two, plus or minus three i.",
          t: "$y'' + 4y' + 13y = 0$: $m = -2 \\pm 3i$.",
          do: [{clear: 'all'}, {math: "y'' + 4y' + 13y = 0:\\quad m = -2 \\pm 3i", id: 'c1'}] },
        { say: "Formally, the solution is a mix of e to the minus two plus three i, x, and e to the minus two minus three i, x. Both share a factor of e to the minus two x.",
          t: "$y = e^{-2x}\\left(Ce^{3ix} + De^{-3ix}\\right)$.",
          do: [{math: 'y = e^{-2x}\\left(Ce^{3ix} + De^{-3ix}\\right)', id: 'c2'}, {draw: [{fn: '2*exp(-2*x)', domain: [0, 8], dashed: true, color: 'muted', label: '$e^{-2x}$', labelAt: 0.5, anchor: 'ne', id: 'en1'}, {fn: '-2*exp(-2*x)', domain: [0, 8], dashed: true, color: 'muted', id: 'en2'}]}] },
        { say: "Now use Euler's formula: e to the i theta is cos theta plus i sine theta. So both complex exponentials are mixtures of cos three x and sine three x. Collect them, with new constants, and everything is real.",
          t: "$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$, so $y = e^{-2x}(A\\cos 3x + B\\sin 3x)$.",
          do: [{math: 'y = e^{-2x}\\left(A\\cos 3x + B\\sin 3x\\right)', id: 'c3'}, {box: 'c3'}, {draw: {fn: '2*exp(-2*x)*cos(3*x)', domain: [0, 8], color: 'pink', id: 'cw'}}], pause: 1.5 },
        { say: "So what does a solution like that look like? With the real part nought, it's a pure wave that goes on forever.",
          do: [{fade: 'en1'}, {fade: 'en2'}, {fade: 'cw'}, {draw: [{fn: 'exp(p*x)*cos(2*x)', domain: [0, 8], params: {p: 0}, id: 'w', label: '$e^{px}\\cos qx$'}, {fn: 'exp(p*x)', domain: [0, 8], params: {p: 0}, id: 'u', dashed: true, color: 'muted'}, {fn: '-exp(p*x)', domain: [0, 8], params: {p: 0}, id: 'v', dashed: true, color: 'muted'}]}] },
        { say: "Make the real part negative, and the e to the p x factor shrinks it. A wave that dies away.",
          do: [{animate: {id: 'w', to: {params: {p: -0.35}}, dur: 2.5}}, {animate: {id: 'u', to: {params: {p: -0.35}}, dur: 2.5, at: 0}}, {animate: {id: 'v', to: {params: {p: -0.35}}, dur: 2.5, at: 0}}] },
        { say: "Make it positive, and the wave grows instead. So the real part p decides growth or decay, and the imaginary part q decides how fast it oscillates.",
          do: [{animate: {id: 'w', to: {params: {p: 0.12}}, dur: 2.5}}, {animate: {id: 'u', to: {params: {p: 0.12}}, dur: 2.5, at: 0}}, {animate: {id: 'v', to: {params: {p: 0.12}}, dur: 2.5, at: 0}}] },
        { say: "Here are all three cases together.",
          do: [{clear: 'board'}, {table: [['Roots', 'General solution'], ['$m_1 \\ne m_2$, real', '$Ae^{m_1x} + Be^{m_2x}$'], ['$m$ repeated', '$(A + Bx)e^{mx}$'], ['$p \\pm qi$', '$e^{px}(A\\cos qx + B\\sin qx)$']]}], pause: 1.5 },
        { say: "Your turn. Find the general solutions of y double dash plus nine y equals nought, and of y double dash plus two y dash plus y equals nought. Pause the video and try them.",
          t: "Your turn: solve $y'' + 9y = 0$ and $y'' + 2y' + y = 0$.",
          do: [{clear: 'figure'}, {try: "Pause the video and try: find the general solutions of $y'' + 9y = 0$ and $y'' + 2y' + y = 0$.", seconds: 30}] },
        { say: "For the first, m squared is minus nine, so m is plus or minus three i, with real part nought: A cos three x plus B sine three x. For the second, m plus one, all squared: a repeated root, so A plus B x, times e to the minus x.",
          t: "$m = \\pm3i$: $y = A\\cos 3x + B\\sin 3x$. $(m + 1)^2 = 0$: $y = (A + Bx)e^{-x}$.",
          do: [{answer: '$A\\cos 3x + B\\sin 3x$ and $(A + Bx)e^{-x}$'}, {draw: [{fn: 'cos(3*x) + sin(3*x)', domain: [0, 8], color: 'yellow', label: '$A\\cos 3x + B\\sin 3x$', labelAt: 5.5, anchor: 's'}, {fn: '(1 + 2*x)*exp(-x)', domain: [0, 8], color: 'pink'}, {label: [2.5, 2.4], text: '$(A + Bx)e^{-x}$', anchor: 'e', color: 'pink'}]}], pause: 1.5 },
        { say: "With complex roots, it's easy to swap the parts. For minus two plus or minus three i, the mistake is e to the three x, times cos two x and sine two x.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: 'm = -2 \\pm 3i:\\quad y = e^{3x}(A\\cos 2x + B\\sin 2x)', id: 'bad'}, {strike: 'bad'}, {draw: {fn: 'exp(3*x)*cos(2*x)', domain: [0, 0.37], color: 'pink', dashed: true, label: 'wrong: grows', labelAt: 0.3, anchor: 'e'}}] },
        { say: "The real part goes in the exponential, because it controls the growth. The imaginary part goes inside the cos and sine, because it sets the oscillation.",
          do: [{math: 'y = e^{-2x}(A\\cos 3x + B\\sin 3x)', id: 'good'}, {highlight: 'good'}, {draw: [{fn: '2*exp(-2*x)', domain: [0, 8], dashed: true, color: 'muted', label: '$e^{-2x}$: growth', labelAt: 0.6, anchor: 'ne'}, {fn: '2*exp(-2*x)*cos(3*x)', domain: [0, 8], color: 'green', label: '$\\cos 3x$: oscillation', labelAt: 1.05, anchor: 'se'}]}] },
        { say: "So the takeaway. Repeated root: A plus B x, times e to the m x. Complex roots p plus or minus q i: e to the p x, times A cos q x plus B sine q x.",
          t: "Repeated: $(A + Bx)e^{mx}$. Complex $p \\pm qi$: $e^{px}(A\\cos qx + B\\sin qx)$.",
          do: [{text: 'Repeated: $(A + Bx)e^{mx}$. Complex $p \\pm qi$: $e^{px}(A\\cos qx + B\\sin qx)$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Complementary function and particular integral', k: [4, 5], layout: 'split',
      figure: { view: [-1.5, 1.5, -6, 6], axes: true, grid: false, equal: false },
      beats: [
        { say: "Now give the equation something on the right. y double dash, plus y dash, minus six y, equals twelve e to the x. That right side is like a push from outside, a force driving a spring.",
          t: "$y'' + y' - 6y = 12e^x$.",
          do: [{title: 'Complementary function + particular integral'}, {math: "y'' + y' - 6y = 12e^x", id: 'q'}] },
        { say: "Here's the plan. First solve the same equation with nought on the right. That's called the complementary function. Its auxiliary equation is m plus three, times m minus two, so the C F is A e to the two x, plus B e to the minus three x.",
          t: "Complementary function: $(m + 3)(m - 2) = 0$, so $y_c = Ae^{2x} + Be^{-3x}$.",
          do: [{math: 'y_c = Ae^{2x} + Be^{-3x}', id: 'cf', note: 'complementary function'}, {draw: {fn: 'A*exp(2*x) + B*exp(-3*x)', domain: [-0.55, 0.85], params: {A: 1, B: 1}, color: 'green', label: '$y_c$', labelAt: 0.8, anchor: 'w', id: 'ycf'}}, {animate: {id: 'ycf', to: {params: {A: 0.5, B: 2}}, dur: 2.5}, at: 1.5}] },
        { say: "Then find any one function that produces twelve e to the x on the right. That's called a particular integral.",
          do: [{math: 'y_p = ?', id: 'pi', note: 'particular integral'}, {draw: {label: [-1.4, -4.5], text: 'one curve with $12e^x$ on the right: $y_p$', anchor: 'e', id: 'piq'}}] },
        { say: "So why add them? Put the C F into the left side, and you get nought. Put the P I in, and you get twelve e to the x. So their sum gives nought plus twelve e to the x. Exactly what we want.",
          t: "The left side turns $y_c$ into $0$ and $y_p$ into $12e^x$, so $y_c + y_p$ gives $12e^x$.",
          do: [{math: 'y = y_c + y_p', id: 'gs'}, {box: 'gs'}, {highlight: 'ycf'}], pause: 1.5 },
        { say: "So how do we find a P I? Guess a function the same shape as the right side, with unknown coefficients. Differentiating e to the x gives e to the x, so try lambda e to the x.",
          t: "Try $y = \\lambda e^x$.",
          do: [{replace: 'pi', math: 'y_p = \\lambda e^x'}] },
        { say: "Then y dash and y double dash are both lambda e to the x too. Substitute: lambda plus lambda minus six lambda is minus four lambda. That must equal twelve, so lambda is minus three.",
          t: "$\\lambda + \\lambda - 6\\lambda = -4\\lambda = 12$, so $\\lambda = -3$.",
          do: [{math: '-4\\lambda = 12 \\Rightarrow \\lambda = -3', id: 'l'}, {fade: 'piq'}, {draw: {fn: '-3*exp(x)', domain: [-1.5, 0.6], color: 'yellow', label: '$y_p = -3e^x$', labelAt: -1.2, anchor: 's', id: 'yp'}}] },
        { say: "So the general solution is A e to the two x, plus B e to the minus three x, minus three e to the x.",
          t: "$y = Ae^{2x} + Be^{-3x} - 3e^x$.",
          do: [{math: 'y = Ae^{2x} + Be^{-3x} - 3e^x', id: 'ans'}, {box: 'ans'}, {fade: 'ycf'}, {draw: {fn: 'A*exp(2*x) + B*exp(-3*x) - 3*exp(x)', domain: [-0.6, 1.2], params: {A: 2, B: 1}, color: 'pink', label: '$y_c + y_p$', labelAt: 0.7, anchor: 'w', id: 'ys'}}, {animate: {id: 'ys', to: {params: {A: 2.5, B: 0.4}}, dur: 2.5}, at: 1.5}], pause: 1.5 },
        { say: "Here are the standard trial functions. In each one, the trial has the same shape as the right side.",
          do: [{clear: 'all'}, {title: 'Trial particular integrals'}, {table: [['Right side', 'Try'], ['$ke^{px}$', '$\\lambda e^{px}$'], ['$A + Bx$', '$a + bx$'], ['quadratic', '$a + bx + cx^2$'], ['$m\\cos\\omega x + n\\sin\\omega x$', '$\\lambda\\cos\\omega x + \\mu\\sin\\omega x$']]}], pause: 1.5 },
        { say: "So why a full quadratic, even when the right side is just x squared? Because differentiating x squared gives an x, and differentiating again gives a number. You need coefficients to soak those up.",
          do: [{text: 'Always the full form: every power up to the highest.', tone: 'muted'}, {draw: {fn: 'x^2', domain: [-1.5, 1.5], color: 'pink', label: '$x^2$', labelAt: 1.2, anchor: 'w'}}, {draw: {fn: '2*x', domain: [-1.5, 1.5], color: 'yellow', label: "$(x^2)' = 2x$", labelAt: -1, anchor: 'se'}, at: 2}, {draw: {line: [[-1.5, 2], [1.5, 2]], color: 'green', label: "$(x^2)'' = 2$", labelAt: 0.15, anchor: 'n'}, at: 4}] },
        { say: "Let's do a polynomial one. Find the general solution of y double dash plus four y equals eight x squared.",
          t: "Find the general solution of $y'' + 4y = 8x^2$.",
          do: [{clear: 'all'}, {title: 'Example'}, {math: "y'' + 4y = 8x^2", id: 'e0'}] },
        { say: "First, the C F. m squared plus four is nought, so m is plus or minus two i. That gives A cos two x plus B sine two x.",
          t: "First, $m = \\pm 2i$: $y_c = A\\cos 2x + B\\sin 2x$.",
          do: [{math: 'y_c = A\\cos 2x + B\\sin 2x', id: 'e1'}, {draw: {fn: 'cos(2*x) + B*sin(2*x)', domain: [-1.5, 1.5], params: {B: 0}, color: 'green', label: '$y_c$', labelAt: -1.45, anchor: 'n', id: 'yc2'}}, {animate: {id: 'yc2', to: {params: {B: 1}}, dur: 2}, at: 1}] },
        { say: "Next, try a x squared plus b x plus c. Its second derivative is two a. Substitute.",
          t: "Next, try $y = ax^2 + bx + c$: $y'' = 2a$.",
          do: [{math: '2a + 4(ax^2 + bx + c) = 8x^2', id: 'e2'}] },
        { say: "Compare coefficients. x squared: four a is eight, so a is two. x: four b is nought, so b is nought. Numbers: two a plus four c is nought, so c is minus one.",
          t: "$4a = 8$, $4b = 0$, $2a + 4c = 0$: $a = 2$, $b = 0$, $c = -1$.",
          do: [{math: 'a = 2,\\quad b = 0,\\quad c = -1', id: 'e3'}, {draw: {fn: '2*x^2 - 1', domain: [-1.5, 1.5], color: 'yellow', label: '$y_p = 2x^2 - 1$', labelAt: -1.25, anchor: 'e', id: 'yp2'}}] },
        { say: "So the general solution is A cos two x plus B sine two x, plus two x squared minus one.",
          t: "$y = A\\cos 2x + B\\sin 2x + 2x^2 - 1$.",
          do: [{math: 'y = A\\cos 2x + B\\sin 2x + 2x^2 - 1', id: 'e4'}, {box: 'e4'}, {draw: {fn: 'cos(2*x) + sin(2*x) + 2*x^2 - 1', domain: [-1.5, 1.5], color: 'pink', label: '$y$', labelAt: 1.1, anchor: 'se'}}], pause: 1.5 },
        { say: "Your turn. Find the general solution of y double dash plus y dash minus two y equals four x plus six. Pause the video and try it.",
          t: "Your turn: find the general solution of $y'' + y' - 2y = 4x + 6$.",
          do: [{clear: 'all'}, {try: "Pause the video and try: find the general solution of $y'' + y' - 2y = 4x + 6$.", seconds: 35}] },
        { say: "The auxiliary equation is m plus two, times m minus one, so the C F is A e to the x plus B e to the minus two x. Try a plus b x: b minus two a minus two b x equals four x plus six. So b is minus two, and a is minus four.",
          t: "$y_c = Ae^x + Be^{-2x}$. With $y = a + bx$: $b - 2a - 2bx = 4x + 6$, so $b = -2$, $a = -4$.",
          do: [{answer: '$y = Ae^{x} + Be^{-2x} - 2x - 4$'}, {draw: [{fn: '-2*x - 4', domain: [-1, 1], color: 'yellow'}, {label: [-1.45, -5.5], text: '$y_p = -2x - 4$', anchor: 'e', color: 'yellow'}, {fn: 'exp(x) + exp(-2*x) - 2*x - 4', domain: [-1.5, 1.5], color: 'pink', label: '$y$', labelAt: 1.4, anchor: 'w'}]}], pause: 1.5 },
        { say: "And don't stop at the P I. It's only one solution. Writing y equals minus three e to the x as the answer to our first example loses the whole family.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: 'y = -3e^x', id: 'bad', note: 'general solution?'}, {strike: 'bad'}, {draw: {fn: '-3*exp(x)', domain: [-1.5, 0.6], color: 'pink', dashed: true, label: 'only one curve', labelAt: -1.2, anchor: 's'}}] },
        { say: "The general solution needs the C F too, with its two constants.",
          do: [{math: 'y = Ae^{2x} + Be^{-3x} - 3e^x', id: 'good'}, {highlight: 'good'}, {draw: {fn: 'A*exp(2*x) + B*exp(-3*x) - 3*exp(x)', domain: [-0.6, 1.2], params: {A: 2, B: 1}, color: 'green', label: 'a whole family', labelAt: 0.7, anchor: 'w', id: 'fm5'}}, {animate: {id: 'fm5', to: {params: {A: 2.5, B: 0.3}}, dur: 2.5}, at: 1}] },
        { say: "So the takeaway. General solution equals complementary function plus particular integral. And the trial for the P I copies the shape of the right side.",
          do: [{text: 'General solution $=$ CF $+$ PI; the trial PI has the shape of the right side.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Trig right sides and the special case', k: [5], layout: 'split',
      figure: { view: [-3.5, 7, -5, 5], axes: true, grid: false, equal: false },
      beats: [
        { say: "Trig right sides need a little care. Take y double dash, minus y dash, minus two y, equals ten sine x. You might try just lambda sine x. But its derivative is a cos, so a cos term appears that nothing can cancel.",
          t: "$y'' - y' - 2y = 10\\sin x$. Trying only $\\lambda\\sin x$ leaves a $\\cos x$ term.",
          do: [{title: 'Trig right sides'}, {math: "y'' - y' - 2y = 10\\sin x", id: 'q'}, {draw: {fn: 'sin(x)', domain: [-3.5, 7], color: 'yellow', label: '$\\sin x$', labelAt: 4.7, anchor: 's', id: 's0'}}, {draw: {fn: 'cos(x)', domain: [-3.5, 7], color: 'pink', dashed: true, label: "$(\\sin x)' = \\cos x$", labelAt: 0.2, anchor: 'ne', id: 'c0'}, at: 4}] },
        { say: "So always try both: lambda cos x plus mu sine x, even when only one of them is on the right.",
          t: "Try $y = \\lambda\\cos x + \\mu\\sin x$.",
          do: [{math: 'y = \\lambda\\cos x + \\mu\\sin x', id: 'a1'}, {fade: 's0'}, {fade: 'c0'}, {draw: {fn: 'L*cos(x) + M*sin(x)', domain: [-3.5, 7], params: {L: 1, M: 1}, color: 'green', id: 'tr'}}, {animate: {id: 'tr', to: {params: {L: -2, M: 1}}, dur: 2.5}, at: 1}] },
        { say: "Then y dash is minus lambda sine x plus mu cos x. And y double dash is minus lambda cos x minus mu sine x.",
          t: "$y' = -\\lambda\\sin x + \\mu\\cos x$, $y'' = -\\lambda\\cos x - \\mu\\sin x$.",
          do: [{math: "y' = -\\lambda\\sin x + \\mu\\cos x,\\quad y'' = -\\lambda\\cos x - \\mu\\sin x", id: 'a2'}] },
        { say: "Substitute, and collect the cos terms and the sine terms separately. The cos terms must add to nought, and the sine terms to ten.",
          t: "$\\cos x$: $-3\\lambda - \\mu = 0$. $\\sin x$: $\\lambda - 3\\mu = 10$.",
          do: [{math: '\\cos x:\\ -3\\lambda - \\mu = 0,\\qquad \\sin x:\\ \\lambda - 3\\mu = 10', id: 'a3'}] },
        { say: "From the first, mu is minus three lambda. Then lambda plus nine lambda is ten, so lambda is one and mu is minus three.",
          t: "$\\mu = -3\\lambda$, so $10\\lambda = 10$: $\\lambda = 1$, $\\mu = -3$.",
          do: [{math: '\\lambda = 1,\\quad \\mu = -3', id: 'a4'}, {animate: {id: 'tr', to: {params: {L: 1, M: -3}}, dur: 2}}, {draw: {label: [1.9, 4.3], text: '$y_p = \\cos x - 3\\sin x$', anchor: 'e', color: 'green'}, at: 2}] },
        { say: "The C F comes from m minus two, times m plus one. So the general solution is A e to the two x, plus B e to the minus x, plus cos x minus three sine x.",
          t: "$y = Ae^{2x} + Be^{-x} + \\cos x - 3\\sin x$.",
          do: [{math: 'y = Ae^{2x} + Be^{-x} + \\cos x - 3\\sin x', id: 'a5'}, {box: 'a5'}, {draw: [{fn: '0.01*exp(2*x) + exp(-x) + cos(x) - 3*sin(x)', domain: [-0.7, 3], color: 'pink'}, {label: [-3.3, -4.3], text: '$y$ with $A = 0.01$, $B = 1$', anchor: 'e', color: 'pink'}]}], pause: 1.5 },
        { say: "Now a real puzzle. Solve y double dash, plus y dash, minus six y, equals ten e to the two x. The C F is A e to the two x plus B e to the minus three x. So we try lambda e to the two x, as usual.",
          t: "$y'' + y' - 6y = 10e^{2x}$, with $y_c = Ae^{2x} + Be^{-3x}$. Try $\\lambda e^{2x}$.",
          do: [{clear: 'all'}, {title: 'When the trial is in the CF'}, {math: "y'' + y' - 6y = 10e^{2x}", id: 'b0'}, {draw: [{fn: 'exp(2*x)', domain: [-3.5, 0.8], color: 'yellow', id: 'e2x'}, {label: [-3.3, 1.4], text: '$e^{2x}$: in $y_c$', anchor: 'e', color: 'yellow', id: 'e2l'}, {fn: 'exp(-3*x)', domain: [-0.53, 7], color: 'muted', label: '$e^{-3x}$', labelAt: 0.5, anchor: 'ne'}]}] },
        { say: "Substitute: four lambda plus two lambda minus six lambda. That's nought! It can never equal ten e to the two x.",
          t: "$4\\lambda + 2\\lambda - 6\\lambda = 0$.",
          do: [{math: '(4\\lambda + 2\\lambda - 6\\lambda)e^{2x} = 0', id: 'b1'}, {highlight: 'e2x'}, {highlight: 'e2l'}, {draw: {label: [0.3, -2.5], text: '$\\lambda e^{2x} \\to 0$', anchor: 'e', color: 'pink', id: 'zero'}}] },
        { say: "So why did it fail? Because e to the two x is already in the C F. It solves the equation with nought on the right, so the left side turns it into nought, every time.",
          do: [{text: '$e^{2x}$ is in the CF, so it gives $0$.', tone: 'muted'}, {highlight: 'e2x'}, {highlight: 'zero', at: 2}] },
        { say: "The fix is to multiply the trial by x. Try lambda x e to the two x. By the product rule, y dash is lambda e to the two x times one plus two x, and y double dash is lambda e to the two x times four plus four x.",
          t: "Try $y = \\lambda xe^{2x}$: $y' = \\lambda e^{2x}(1 + 2x)$, $y'' = \\lambda e^{2x}(4 + 4x)$.",
          do: [{math: "y = \\lambda xe^{2x},\\ y' = \\lambda e^{2x}(1 + 2x),\\ y'' = \\lambda e^{2x}(4 + 4x)", id: 'b2'}, {fade: 'zero'}, {draw: {fn: 'x*exp(2*x)', domain: [-3.5, 0.85], color: 'pink', label: '$xe^{2x}$', labelAt: 0.75, anchor: 'w', id: 'xe2'}}] },
        { say: "Substitute. Four plus four x, plus one plus two x, minus six x. The x terms cancel, leaving five. So five lambda is ten, and lambda is two.",
          t: "$\\lambda e^{2x}\\left[(4 + 4x) + (1 + 2x) - 6x\\right] = 5\\lambda e^{2x} = 10e^{2x}$, so $\\lambda = 2$.",
          do: [{math: '5\\lambda e^{2x} = 10e^{2x} \\Rightarrow \\lambda = 2', id: 'b3'}] },
        { say: "So the general solution is A e to the two x, plus B e to the minus three x, plus two x e to the two x.",
          t: "$y = Ae^{2x} + Be^{-3x} + 2xe^{2x}$.",
          do: [{math: 'y = Ae^{2x} + Be^{-3x} + 2xe^{2x}', id: 'b4'}, {box: 'b4'}, {fade: 'xe2'}, {draw: {fn: '2*x*exp(2*x)', domain: [-3.5, 0.65], color: 'green', label: '$y_p = 2xe^{2x}$', labelAt: 0.55, anchor: 'w', id: 'p2x'}}], pause: 1.5 },
        { say: "And if x times the trial is in the C F as well, which happens with a repeated root, multiply by x squared instead.",
          do: [{text: 'Repeated root: multiply by $x^2$.', tone: 'muted'}, {draw: {label: [-3.3, -3.5], text: '$\\lambda xe^{mx} \\to \\lambda x^2e^{mx}$', anchor: 'e', id: 'ladder'}}] },
        { say: "Your turn. Find a particular integral for y double dash minus four y equals eight e to the two x. Pause the video and try it.",
          t: "Your turn: find a particular integral for $y'' - 4y = 8e^{2x}$.",
          do: [{clear: 'all'}, {try: "Pause the video and try: find a particular integral for $y'' - 4y = 8e^{2x}$.", seconds: 30}] },
        { say: "The C F is A e to the two x plus B e to the minus two x, so e to the two x is already in it. Try lambda x e to the two x. Substituting gives four lambda e to the two x, so lambda is two. The P I is two x e to the two x.",
          t: "$e^{2x}$ is in the CF, so try $\\lambda xe^{2x}$: $4\\lambda e^{2x} = 8e^{2x}$, $\\lambda = 2$.",
          do: [{answer: '$y_p = 2xe^{2x}$'}, {draw: [{fn: 'exp(2*x)', domain: [-3.5, 0.8], color: 'yellow'}, {label: [-3.3, 1.4], text: '$e^{2x}$: in $y_c$', anchor: 'e', color: 'yellow'}, {fn: '2*x*exp(2*x)', domain: [-3.5, 0.65], color: 'pink', label: '$y_p = 2xe^{2x}$', labelAt: 0.55, anchor: 'w'}]}], pause: 1.5 },
        { say: "So the mistake to avoid: trying lambda e to the two x when e to the two x is already in the complementary function.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: 'y_c = Ae^{2x} + \\ldots,\\quad \\text{try } \\lambda e^{2x}', id: 'bad'}, {strike: 'bad'}, {math: '\\text{try } \\lambda xe^{2x}', id: 'good'}, {draw: [{fn: 'exp(2*x)', domain: [-3.5, 0.8], color: 'pink', dashed: true}, {label: [-3.3, 1.4], text: 'not $\\lambda e^{2x}$', anchor: 'e', color: 'pink'}, {fn: 'x*exp(2*x)', domain: [-3.5, 0.85], color: 'green', label: '$\\lambda xe^{2x}$', labelAt: 0.75, anchor: 'w'}]}] },
        { say: "So the takeaway. For trig, try both cos and sine. And always write down the C F first, so you can see whether the trial needs an extra x.",
          do: [{text: 'Trig: try $\\lambda\\cos\\omega x + \\mu\\sin\\omega x$. Trial already in the CF: multiply by $x$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Boundary conditions', k: [6], layout: 'split',
      figure: { view: [-0.2, 3.2, -3.5, 3.5], axes: true, grid: false, equal: false },
      beats: [
        { say: "A general solution with A and B is still a whole family. To pin down one actual motion, we need two facts. Usually, where it starts, and how fast it's changing at the start.",
          do: [{title: 'Boundary conditions'}, {draw: {fn: 'A*cos(3*x) + B*sin(3*x)', domain: [0, 3.2], params: {A: 1, B: 1}, color: 'muted', id: 'fam0'}}, {animate: {id: 'fam0', to: {params: {A: -2, B: 0.5}}, dur: 3}, at: 1}] },
        { say: "Look at these curves. They all solve y double dash plus nine y equals nought, and they all start at y equals two. They differ only in their starting slope.",
          t: "Solutions of $y'' + 9y = 0$ through $(0, 2)$, with different starting slopes.",
          do: [{draw: [{fn: '2*cos(3*x) + B*sin(3*x)', domain: [0, 3.2], params: {B: -1}, id: 'f', label: "$y''+9y=0$"}, {point: [0, 2], id: 'p0'}]}, {fade: 'fam0'}, {animate: {id: 'f', to: {params: {B: 1}}, dur: 3}}] },
        { say: "So one condition fixes A, and the other fixes B. Two constants, two conditions.",
          do: [{text: 'Two constants need two conditions.', tone: 'muted'}, {highlight: 'p0'}, {draw: {label: [0.15, 2.9], text: '$y(0) = 2$ fixes $A$', anchor: 'e', color: 'yellow'}}, {animate: {id: 'f', to: {params: {B: -0.5}}, dur: 2}, at: 2}, {draw: {label: [1.2, -3], text: "$y'(0)$ fixes $B$", anchor: 'e', color: 'pink'}, at: 2}] },
        { say: "Let's do a full one. Solve y double dash, plus y dash, minus six y, equals twelve e to the x, given that y equals nought and d y by d x equals nought when x equals nought.",
          t: "Solve $y'' + y' - 6y = 12e^x$, with $y = 0$ and $\\frac{dy}{dx} = 0$ when $x = 0$.",
          do: [{clear: 'all'}, {title: 'Example'}, {math: "y'' + y' - 6y = 12e^x,\\quad y(0) = 0,\\ y'(0) = 0", id: 'q'}, {draw: [{point: [0, 0], id: 'o0'}, {label: [0.8, -2.8], text: "$y(0) = 0$, $y'(0) = 0$", anchor: 'e', id: 'o0l'}]}] },
        { say: "We found the general solution earlier. A e to the two x, plus B e to the minus three x, minus three e to the x. The P I is already in.",
          t: "$y = Ae^{2x} + Be^{-3x} - 3e^x$.",
          do: [{math: 'y = Ae^{2x} + Be^{-3x} - 3e^x', id: 'e0'}, {draw: {fn: 'A*exp(2*x) + B*exp(-3*x) - 3*exp(x)', domain: [0, 0.68], params: {A: 1, B: 1}, color: 'muted', id: 'fam7'}}, {animate: {id: 'fam7', to: {params: {A: 1.5, B: 0.4}}, dur: 2.5}, at: 1}] },
        { say: "First, use the condition on y. Put x equals nought, where every exponential is one: A plus B minus three equals nought.",
          t: "First, $y(0) = 0$: $A + B - 3 = 0$.",
          do: [{math: 'A + B - 3 = 0', id: 'e1'}, {animate: {id: 'fam7', to: {params: {A: 2, B: 1}}, dur: 2}, at: 1}, {highlight: 'o0', at: 3}] },
        { say: "Next, differentiate the whole general solution, P I included. y dash is two A e to the two x, minus three B e to the minus three x, minus three e to the x. At x equals nought, that's two A minus three B minus three, which is nought.",
          t: "Next, $y' = 2Ae^{2x} - 3Be^{-3x} - 3e^x$, so $2A - 3B - 3 = 0$.",
          do: [{math: '2A - 3B - 3 = 0', id: 'e2'}] },
        { say: "Then solve them together. From the first, A is three minus B. So six minus two B minus three B minus three is nought, which gives B equals three fifths, and A equals twelve fifths.",
          t: "$A = 3 - B$: $3 - 5B = 0$, so $B = \\frac35$, $A = \\frac{12}5$.",
          do: [{math: 'A = \\tfrac{12}{5},\\quad B = \\tfrac35', id: 'e3'}, {animate: {id: 'fam7', to: {params: {A: 2.4, B: 0.6}}, dur: 2}, at: 1}] },
        { say: "So the solution is twelve fifths e to the two x, plus three fifths e to the minus three x, minus three e to the x. Look how it starts flat, at the origin, just as the conditions said.",
          t: "$y = \\frac{12}5e^{2x} + \\frac35e^{-3x} - 3e^x$.",
          do: [{math: 'y = \\tfrac{12}{5}e^{2x} + \\tfrac35e^{-3x} - 3e^x', id: 'e4'}, {box: 'e4'}, {fade: 'fam7'}, {fade: 'o0l'}, {draw: [{fn: '2.4*exp(2*x) + 0.6*exp(-3*x) - 3*exp(x)', domain: [0, 0.68], label: '$y$', id: 'sol'}, {point: [0, 0], id: 'o'}]}], pause: 1.5 },
        { say: "Conditions don't have to be at the same point. For y double dash plus four y equals nought, with y equals one at nought and y equals three at pi over four, the cos term gives A equals one, and the sine term gives B equals three.",
          t: "$y = A\\cos 2x + B\\sin 2x$, $y(0) = 1$, $y\\left(\\frac\\pi4\\right) = 3$: $A = 1$, $B = 3$.",
          do: [{text: '$y = A\\cos 2x + B\\sin 2x$, $y(0) = 1$, $y(\\frac\\pi4) = 3$: $A = 1$, $B = 3$.', tone: 'muted'}, {fade: 'sol'}, {fade: 'o'}, {fade: 'o0'}, {draw: [{point: [0, 1], label: '$(0, 1)$', anchor: 'se'}, {point: [0.7853981634, 3], label: '$(\\frac\\pi4, 3)$', anchor: 'ne'}]}, {draw: {fn: 'cos(2*x) + 3*sin(2*x)', domain: [0, 3.2], color: 'pink', label: '$\\cos 2x + 3\\sin 2x$', labelAt: 2.4, anchor: 's'}, at: 2}] },
        { say: "Your turn. Solve y double dash plus nine y equals nought, given that y equals two and d y by d x equals six when x equals nought. Pause the video and try it.",
          t: "Your turn: solve $y'' + 9y = 0$, with $y = 2$ and $\\frac{dy}{dx} = 6$ when $x = 0$.",
          do: [{clear: 'all'}, {draw: [{fn: '2*cos(3*x) + B*sin(3*x)', domain: [0, 3.2], params: {B: 0}, id: 'g'}, {point: [0, 2]}]}, {try: "Pause the video and try: solve $y'' + 9y = 0$, given $y = 2$ and $\\frac{dy}{dx} = 6$ when $x = 0$.", seconds: 30}] },
        { say: "The general solution is A cos three x plus B sine three x. At nought, y is A, so A is two. y dash is minus three A sine three x plus three B cos three x, which is three B at nought. So B is two.",
          t: "$y(0) = A = 2$; $y'(0) = 3B = 6$, so $B = 2$.",
          do: [{answer: '$y = 2\\cos 3x + 2\\sin 3x$'}, {animate: {id: 'g', to: {params: {B: 2}}, dur: 2}}], pause: 1.5 },
        { say: "The mistake to avoid: using the conditions on the C F alone, before the P I is added. In our example, that gives A plus B equals nought.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: 'A + B = 0', id: 'bad', note: 'from the CF alone'}, {strike: 'bad'}] },
        { say: "The conditions describe the whole solution. So add the P I first, then put in the conditions.",
          do: [{math: 'A + B - 3 = 0', id: 'good', note: 'from CF + PI'}, {highlight: 'good'}, {draw: [{fn: '2.4*exp(2*x) + 0.6*exp(-3*x) - 3*exp(x)', domain: [0, 0.68], color: 'green', label: 'CF + PI', labelAt: 0.5, anchor: 'e'}, {point: [0, 0]}]}] },
        { say: "So the takeaway. Write the full general solution, C F plus P I. Then use one condition for each constant, differentiating when a condition is on d y by d x.",
          do: [{text: 'Full general solution first, then one condition for each constant.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] }
  ] };
})();
