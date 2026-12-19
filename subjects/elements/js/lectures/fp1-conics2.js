/* Elements lecture: Conic sections 2 (Pearson Edexcel 9FM0, Further Pure 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-conics2",
 "viz": [
  "plot",
  {
   "x": [
    -5,
    5
   ],
   "y": [
    -3.8,
    3.8
   ],
   "sx": 1,
   "sy": 1,
   "par": [
    {
     "x": "3cos(t)",
     "y": "2sin(t)",
     "t": [
      0,
      "2pi"
     ]
    }
   ],
   "pts": [
    [
     -2.236,
     0,
     "focus"
    ],
    [
     2.236,
     0,
     "focus"
    ]
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "1.5*sqrt(x^2/4-1)",
     "-1.5*sqrt(x^2/4-1)",
     "0.75x",
     "-0.75x"
    ],
    "x": [
     -6,
     6
    ],
    "y": [
     -4.6,
     4.6
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "#2997ff",
     "rgba(245,245,247,.35)",
     "rgba(245,245,247,.35)"
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "1.5*sqrt(x^2/4-1)",
     "-1.5*sqrt(x^2/4-1)",
     "0.75x",
     "-0.75x"
    ],
    "x": [
     -6,
     6
    ],
    "y": [
     -4.6,
     4.6
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "#2997ff",
     "rgba(245,245,247,.35)",
     "rgba(245,245,247,.35)"
    ]
   }
  ],
  "5": [
   "plot",
   {
    "f": [
     "x+3.606"
    ],
    "x": [
     -5,
     5
    ],
    "y": [
     -3.8,
     3.8
    ],
    "sx": 1,
    "sy": 1,
    "par": [
     {
      "x": "3cos(t)",
      "y": "2sin(t)",
      "t": [
       0,
       "2pi"
      ]
     }
    ]
   }
  ]
 },
 "hook": "So today, we're going to complete the family of conics with the ellipse and the hyperbola. And by the end, you'll be able to find a conic's foci and directrices from its equation, and use one number to say how stretched it is. Here's where you've seen an ellipse before. In the early 1600s, Johannes Kepler worked out that each planet travels round the Sun in an ellipse, with the Sun at one focus. So the shapes in this lesson are the shapes of the solar system.",
 "ideas": [
  "Let's start with the ellipse, x squared over a squared plus y squared over b squared equals one. It's like a circle that's been stretched. Its parameter form is a cos theta, b sine theta, which you can check with cos squared plus sine squared equals one. How stretched it is gets measured by the eccentricity, e. For an ellipse, e is less than one, and b squared equals a squared times one minus e squared.",
  "The hyperbola has a minus sign: x squared over a squared minus y squared over b squared equals one. You can parametrise it with a cosh t, b sinh t, because cosh squared minus sinh squared is one. That gives the right-hand branch. For a hyperbola, the eccentricity is more than one. And here's the trap: b squared equals a squared times e squared minus one, with the bracket the other way round.",
  "There's another parameter form for the hyperbola: a sec theta, b tan theta. That works because sec squared minus tan squared is one, and it covers both branches. Have a look at the dashed lines. Those are the asymptotes, y equals plus or minus b over a, x. Far from the centre, the hyperbola gets closer and closer to them.",
  "Both curves have two foci, at plus or minus a e, nought, on the x axis. And they have two directrices, the vertical lines x equals plus or minus a over e. Notice how they're arranged. For an ellipse, the foci are inside the curve and the directrices are outside it. For a hyperbola, it's the other way round.",
  "So what links all the conics? The focus directrix property. Pick any point on the curve. Its distance to a focus is e times its distance to the matching directrix. When e is less than one, you get an ellipse. When it's exactly one, a parabola. And when it's more than one, a hyperbola.",
  "Tangents and normals work just as before: find the gradient by differentiating implicitly, or with the parameter. And to test whether a line, y equals m x plus c, is a tangent, substitute and set the discriminant to zero. For the ellipse, that gives c squared equals a squared m squared plus b squared. For the hyperbola, it's a squared m squared minus b squared. Notice that familiar change of sign.",
  "Last, loci. A question might ask for the path traced by the midpoint of a chord, or by the point where two lines meet, as a point moves round the curve. Write that point's coordinates in terms of the parameter. Then eliminate the parameter, using an identity like cos squared plus sine squared equals one. What's left is the Cartesian equation of the locus."
 ],
 "trap": "The formulae for b squared differ by a sign. For an ellipse, b squared is a squared times one minus e squared; for a hyperbola, it's a squared times e squared minus one.",
 "examples": [
  {
   "q": "Find the eccentricity, the foci and the directrices of $\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1$.",
   "steps": [
    "16 = 25(1 - e^2) \\Rightarrow e = \\tfrac35",
    "\\text{foci } (\\pm 3, 0)",
    "\\text{directrices } x = \\pm\\tfrac{25}{3}"
   ],
   "a": "e = \\tfrac35,\\ (\\pm3, 0),\\ x = \\pm\\tfrac{25}3"
  },
  {
   "q": "For the hyperbola $\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1$, find the eccentricity, the foci, the directrices and the asymptotes.",
   "steps": [
    "9 = 16(e^2 - 1) \\Rightarrow e^2 = \\tfrac{25}{16} \\Rightarrow e = \\tfrac54",
    "\\text{foci } (\\pm ae, 0) = (\\pm 5, 0)",
    "\\text{directrices } x = \\pm\\tfrac ae = \\pm\\tfrac{16}{5}",
    "\\text{asymptotes } y = \\pm\\tfrac34x"
   ],
   "a": "e = \\tfrac54,\\ (\\pm5, 0),\\ x = \\pm\\tfrac{16}5,\\ y = \\pm\\tfrac34x",
   "say": [
    "For a hyperbola, b squared is a squared times e squared minus one, so e is five quarters.",
    "The foci are at plus or minus a e: plus or minus five.",
    "The directrices are at plus or minus a over e: sixteen fifths.",
    "And the asymptotes are y equals plus or minus b over a, x: three quarters."
   ]
  },
  {
   "q": "Find the equation of the tangent to $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$ at the point $(3\\cos\\theta, 2\\sin\\theta)$.",
   "steps": [
    "\\dfrac{dy}{dx} = \\dfrac{2\\cos\\theta}{-3\\sin\\theta}",
    "y - 2\\sin\\theta = -\\dfrac{2\\cos\\theta}{3\\sin\\theta}(x - 3\\cos\\theta)",
    "3y\\sin\\theta - 6\\sin^2\\theta = -2x\\cos\\theta + 6\\cos^2\\theta",
    "2x\\cos\\theta + 3y\\sin\\theta = 6"
   ],
   "a": "2x\\cos\\theta + 3y\\sin\\theta = 6",
   "say": [
    "Divide d y by d theta by d x by d theta.",
    "Use the point and the gradient.",
    "Multiply through by three sine theta.",
    "Collect the terms, and use cos squared plus sine squared equals one."
   ]
  },
  {
   "q": "Find the values of $c$ for which $y = x + c$ is a tangent to $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$.",
   "steps": [
    "4x^2 + 9(x + c)^2 = 36 \\Rightarrow 13x^2 + 18cx + 9c^2 - 36 = 0",
    "(18c)^2 - 4(13)(9c^2 - 36) = 0 \\Rightarrow -144c^2 + 1872 = 0",
    "c^2 = 13 \\Rightarrow c = \\pm\\sqrt{13}"
   ],
   "a": "c = \\pm\\sqrt{13}",
   "say": [
    "Substitute the line into the ellipse and collect the terms.",
    "Set the discriminant to zero.",
    "So c squared is thirteen. That matches a squared m squared plus b squared: nine plus four."
   ]
  },
  {
   "q": "$P(3\\cos\\theta, 2\\sin\\theta)$ moves on the ellipse $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$, and $A$ is $(3, 0)$. Find the locus of the midpoint $M$ of $AP$.",
   "steps": [
    "M = \\left(\\tfrac{3\\cos\\theta + 3}{2},\\ \\sin\\theta\\right)",
    "\\cos\\theta = \\dfrac{2x - 3}{3},\\quad \\sin\\theta = y",
    "\\left(\\dfrac{2x - 3}{3}\\right)^2 + y^2 = 1 \\Rightarrow (2x - 3)^2 + 9y^2 = 9"
   ],
   "a": "(2x - 3)^2 + 9y^2 = 9",
   "say": [
    "Average the coordinates of A and P.",
    "Make cos theta and sine theta the subjects.",
    "Then use cos squared plus sine squared equals one to remove theta. The locus is a smaller ellipse."
   ]
  },
  {
   "q": "Find the eccentricity of the hyperbola $\\dfrac{x^2}{9} - \\dfrac{y^2}{16} = 1$.",
   "steps": [
    "16 = 9(e^2 - 1)",
    "e^2 = \\tfrac{25}{9} \\Rightarrow e = \\tfrac53"
   ],
   "a": "\\tfrac53"
  },
  {
   "q": "Show that the point $(3\\cos\\theta, 2\\sin\\theta)$ lies on $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$.",
   "steps": [
    "\\tfrac{9\\cos^2\\theta}{9} + \\tfrac{4\\sin^2\\theta}{4} = \\cos^2\\theta + \\sin^2\\theta",
    "= 1"
   ],
   "a": "\\text{it lies on the ellipse}"
  }
 ]
});

/* The lesson's own video, in short parts (one syllabus point each), written by hand. */
(function () {
  const R = String.raw;
  const ell = (a, b, id, color) => ({param: [a + "*cos(t)", b + "*sin(t)"], t: [0, 6.2832], id, color: color || 'blue'});
  const S3 = 1.7320508;
  EL.lec.specs['fp1-conics2'].video = { asks: 2, scenes: [
    { part: 'The ellipse', k: [0],
      layout: 'split', figure: { view: [-6, 6, -4.2, 4.2], axes: true, equal: true },
      beats: [
        { say: "So today, we're going to meet the ellipse and the hyperbola, the last two conics. And by the end, you'll be able to find their foci and directrices, write their tangents and normals, and find the path a moving point traces out.",
          do: [{title: 'The ellipse'}, {draw: [{...ell(5, 3, 'pv1', 'muted'), dashed: true}, {param: ['2*(exp(t)+exp(-t))/2', '1.5*(exp(t)-exp(-t))/2'], t: [-1.4, 1.4], color: 'muted', id: 'pv2', dashed: true}, {param: ['-2*(exp(t)+exp(-t))/2', '1.5*(exp(t)-exp(-t))/2'], t: [-1.4, 1.4], color: 'muted', id: 'pv3', dashed: true}]}] },
        { say: "Let's start with something you know. A circle of radius three. Its points are three cos theta, three sin theta, as theta goes round.",
          t: "A circle of radius 3: points $(3\\cos\\theta, 3\\sin\\theta)$.",
          do: [{fade: 'pv1'}, {fade: 'pv2'}, {fade: 'pv3'}, {draw: [{param: ['a*cos(t)', 'b*sin(t)'], t: [0, 6.2832], params: {a: 3, b: 3}, id: 'E', color: 'blue'}, {point: [1.8648, 2.35], id: 'P', label: '$P$'}]}, {math: R`(3\cos\theta,\ 3\sin\theta)`, id: 'c'}] },
        { say: "Now grab it by the sides and stretch it, so it's five wide instead of three. Every x coordinate gets multiplied by five thirds. The y coordinates don't change.",
          do: [{animate: {id: 'E', to: {params: {a: 5}}, dur: 2}}, {animate: {id: 'P', to: {point: [3.108, 2.35]}, dur: 2}, at: 0}], pause: 0.8 },
        { say: "That stretched circle is an ellipse. And its points are now five cos theta, three sin theta.",
          t: "The ellipse has points $(5\\cos\\theta, 3\\sin\\theta)$.",
          do: [{replace: 'c', math: R`(5\cos\theta,\ 3\sin\theta)`}] },
        { say: "In general, an ellipse is a cos theta, b sin theta. a is how far it reaches along the x axis, and b is how far it reaches up the y axis.",
          t: "In general: $(a\\cos\\theta, b\\sin\\theta)$, reaching $a$ along the $x$-axis and $b$ up the $y$-axis.",
          do: [{math: R`x = a\cos\theta, \quad y = b\sin\theta`, id: 'pe'}, {draw: [{label: [5, 0], text: '$a$', anchor: 'se'}, {label: [0, 3], text: '$b$', anchor: 'ne'}]}] },
        { say: "So what's its Cartesian equation? Well, x over a is cos theta, and y over b is sin theta. And cos squared plus sin squared is always one.",
          t: "$\\frac xa = \\cos\\theta$, $\\frac yb = \\sin\\theta$, and $\\cos^2\\theta + \\sin^2\\theta = 1$.",
          do: [{math: R`\tfrac xa = \cos\theta, \quad \tfrac yb = \sin\theta`, id: 'w'}] },
        { say: "So x squared over a squared, plus y squared over b squared, equals one. That's the ellipse.",
          t: "So $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$.",
          do: [{math: R`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1`, id: 'eq'}, {box: 'eq'}], pause: 1.4 },
        { say: "It crosses the x axis at plus and minus a, and the y axis at plus and minus b. When a is bigger than b, the long axis lies along x.",
          t: "It crosses the axes at $(\\pm a, 0)$ and $(0, \\pm b)$.",
          do: [{text: 'Crosses the axes at $(\\pm a, 0)$ and $(0, \\pm b)$.'}, {draw: [{seg: [[-5, 0], [5, 0]], color: 'yellow'}, {point: [-5, 0], color: 'yellow', label: '$-a$', anchor: 'sw'}, {point: [0, -3], color: 'green', label: '$-b$', anchor: 'se'}]}] },
        { say: "One more thing to keep in mind. How squashed it is gets measured by a number e, the eccentricity, through b squared equals a squared times one minus e squared. We'll see exactly where that comes from in part three.",
          t: "Its shape is measured by the eccentricity $e$: $b^2 = a^2(1 - e^2)$, with $e < 1$.",
          do: [{math: R`b^2 = a^2(1 - e^2), \quad e < 1`, id: 'ecc'}] },
        { say: "Let's work through one. A curve has x equals four cos theta and y equals two sin theta. Find its Cartesian equation, and the point where theta is pi over three.",
          t: "$x = 4\\cos\\theta$, $y = 2\\sin\\theta$. Find the Cartesian equation and the point where $\\theta = \\frac\\pi3$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: '$x = 4\\cos\\theta$, $y = 2\\sin\\theta$. Find the Cartesian equation, and the point where $\\theta = \\frac\\pi3$.'}, {draw: ell(4, 2, 'E4')}] },
        { say: "Cos theta is x over four, and sin theta is y over two. Square and add, because that's what makes the theta disappear.",
          t: "$\\cos\\theta = \\frac x4$, $\\sin\\theta = \\frac y2$; square and add.",
          do: [{math: R`\cos^2\theta + \sin^2\theta = \tfrac{x^2}{16} + \tfrac{y^2}{4}`, id: 's1'}] },
        { say: "So x squared over sixteen plus y squared over four equals one.",
          t: "$\\dfrac{x^2}{16} + \\dfrac{y^2}{4} = 1$.",
          do: [{math: R`\frac{x^2}{16} + \frac{y^2}{4} = 1`, id: 's2'}, {box: 's2'}, {draw: [{label: [4, 0], text: '$4$', anchor: 'se', color: 'muted'}, {label: [0, 2], text: '$2$', anchor: 'ne', color: 'muted'}]}] },
        { say: "At pi over three, cos is a half and sin is root three over two. So the point is two, root three.",
          t: "At $\\theta = \\frac\\pi3$: $\\left(4\\cdot\\frac12, 2\\cdot\\frac{\\sqrt3}{2}\\right) = (2, \\sqrt3)$.",
          do: [{math: R`\theta = \tfrac\pi3: \ (2, \sqrt3)`, id: 's3'}, {draw: [{seg: [[0, 0], [2, 1.732]], color: 'muted', dashed: true}, {point: [2, 1.732], color: 'yellow', label: '$(2, \\sqrt3)$', anchor: 'ne'}]}] },
        { say: "Check: four over sixteen is a quarter, and three over four is three quarters. They add to one. It's on the curve.",
          t: "Check: $\\frac4{16} + \\frac34 = 1$.",
          do: [{math: R`\tfrac{4}{16} + \tfrac{3}{4} = 1 \ \checkmark`, id: 's4'}], pause: 1.2 },
        { say: "Your turn. Pause the video and try this.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: write parametric equations for $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$, and find the point where $\\theta = \\frac\\pi6$.', seconds: 25}] },
        { say: "a is three and b is two, so x is three cos theta and y is two sin theta. At pi over six, that's three root three over two, and one.",
          t: "$x = 3\\cos\\theta$, $y = 2\\sin\\theta$; at $\\frac\\pi6$: $\\left(\\frac{3\\sqrt3}{2}, 1\\right)$.",
          do: [{answer: '$(3\\cos\\theta, 2\\sin\\theta)$; at $\\frac\\pi6$: $\\left(\\frac{3\\sqrt3}{2}, 1\\right)$'}, {draw: [ell(3, 2, 'E3', 'green'), {point: [2.598, 1], color: 'yellow', label: '$\\theta = \\frac\\pi6$', anchor: 'ne'}]}], pause: 1.4 },
        { say: "Watch out for this one. Seeing x squared over nine and writing x equals nine cos theta. The nine is a squared, so a is three.",
          t: "For $\\frac{x^2}{9}$, $a = 3$, not 9.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`\tfrac{x^2}{9}: \ x = 9\cos\theta`, id: 'bad'}, {strike: 'bad'}, {math: R`\tfrac{x^2}{9}: \ x = 3\cos\theta`, id: 'ok'},
               {draw: [{...ell(9, 2, 'E9', 'pink'), dashed: true}, ell(3, 2, 'E3', 'green'), {label: [2.2, 1.7], text: '$a = 3$', anchor: 'ne', color: 'green'}, {label: [-3.6, 3.2], text: 'not $a = 9$', color: 'pink'}]}] },
        { say: "The takeaway. An ellipse is a stretched circle: a cos theta, b sin theta, with x squared over a squared plus y squared over b squared equal to one.",
          t: "An ellipse is a stretched circle: $(a\\cos\\theta, b\\sin\\theta)$.",
          do: [{text: 'An ellipse is a stretched circle: $(a\\cos\\theta,\\ b\\sin\\theta)$.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'The hyperbola', k: [1, 2],
      layout: 'split', figure: { view: [-7, 7, -5, 5], axes: true, equal: true },
      beats: [
        { say: "Here's a question. What happens if we flip one sign, and write x squared over a squared minus y squared over b squared equals one?",
          t: "What if we flip a sign: $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$?",
          do: [{title: 'The hyperbola'}, {math: R`\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1`, id: 'eq'}] },
        { say: "Let's rearrange for y squared. y squared is b squared times x squared over a squared minus one. That can't be negative, so x squared has to be at least a squared.",
          t: "$y^2 = b^2\\left(\\frac{x^2}{a^2} - 1\\right) \\ge 0$, so $x^2 \\ge a^2$.",
          do: [{math: R`y^2 = b^2\left(\tfrac{x^2}{a^2} - 1\right) \ \Rightarrow\ |x| \ge a`, id: 'r'}] },
        { say: "So there's a gap. No curve at all between minus a and a. The curve breaks into two separate pieces, called branches.",
          do: [{draw: [{param: ['2*(exp(t)+exp(-t))/2', '1.5*(exp(t)-exp(-t))/2'], t: [-2.1, 2.1], id: 'Rb', color: 'blue'}, {param: ['-2*(exp(t)+exp(-t))/2', '1.5*(exp(t)-exp(-t))/2'], t: [-2.1, 2.1], id: 'Lb', color: 'blue'}, {point: [2, 0], label: '$a$', anchor: 'se'}, {point: [-2, 0], label: '$-a$', anchor: 'sw'}]}] },
        { say: "And far out, what does it look like? When x is huge, the minus one hardly matters. So y is roughly plus or minus b over a times x. Those two lines are the asymptotes.",
          t: "For large $x$, $y \\approx \\pm\\frac bax$: the asymptotes.",
          do: [{math: R`y = \pm\frac bax`, id: 'as'}, {box: 'as'}, {draw: [{line: [[0, 0], [4, 3]], dashed: true, color: 'muted'}, {line: [[0, 0], [4, -3]], dashed: true, color: 'muted'}]}], pause: 1.2 },
        { say: "In the picture a is two and b is one and a half, so the asymptotes are y equals plus or minus three quarters x. The branches hug them more and more closely.",
          t: "Here $a = 2$, $b = 1.5$: asymptotes $y = \\pm\\frac34x$.",
          do: [{draw: [{rect: [[-2, -1.5], 4, 3], dashed: true, color: 'muted'}, {label: [4.6, 2.2], text: '$y = \\frac34x$', anchor: 'se', color: 'muted'}]}] },
        { say: "Now, how do we describe its points with a parameter? For the ellipse we used cos and sin, because cos squared plus sin squared is one. Here we need two things whose squares differ by one.",
          do: [{clear: 'board'}, {title: 'Parametric equations'}, {text: 'We need two functions whose squares differ by 1.'}, {math: R`(\ \cdot\ )^2 - (\ \cdot\ )^2 = 1`, id: 'sq'}] },
        { say: "And there are two good choices. The hyperbolic functions: cosh squared minus sinh squared is one. So the point a cosh t, b sinh t lies on the hyperbola.",
          t: "$\\cosh^2 t - \\sinh^2 t = 1$, so $(a\\cosh t, b\\sinh t)$ lies on it.",
          do: [{math: R`\cosh^2 t - \sinh^2 t = 1 \ \Rightarrow\ (a\cosh t,\ b\sinh t)`, id: 'ch'}] },
        { say: "But cosh t is never less than one. So this only ever gives the right hand branch. Watch it trace out as t runs from minus two to two.",
          t: "$\\cosh t \\ge 1$, so this gives only the right-hand branch.",
          do: [{clear: 'figure'}, {draw: {param: ['2*(exp(t)+exp(-t))/2', '1.5*(exp(t)-exp(-t))/2'], t: [-2.1, -2.09], id: 'tr', color: 'pink'}}, {animate: {id: 'tr', to: {t: [-2.1, 2.1]}, dur: 2.4}, at: 0.6}], pause: 0.8 },
        { say: "The other choice is sec and tan, because sec squared minus tan squared is also one. So a sec theta, b tan theta is on the hyperbola. And sec can be negative, so this one reaches both branches.",
          t: "$\\sec^2\\theta - \\tan^2\\theta = 1$, so $(a\\sec\\theta, b\\tan\\theta)$ gives both branches.",
          do: [{math: R`\sec^2\theta - \tan^2\theta = 1 \ \Rightarrow\ (a\sec\theta,\ b\tan\theta)`, id: 'st'}, {box: 'st'},
               {draw: {param: ['-2*(exp(t)+exp(-t))/2', '1.5*(exp(t)-exp(-t))/2'], t: [-2.1, 2.1], color: 'yellow'}}], pause: 1.2 },
        { say: "And just like the ellipse, the shape is tied to the eccentricity, but with the sign the other way round. b squared equals a squared times e squared minus one, and e is bigger than one.",
          t: "For the hyperbola, $b^2 = a^2(e^2 - 1)$ with $e > 1$.",
          do: [{math: R`b^2 = a^2(e^2 - 1), \quad e > 1`, id: 'ecc'}] },
        { say: "Let's do an example. For x squared over sixteen minus y squared over nine equals one, write down the asymptotes, and check that t equals ln two gives a point on the curve.",
          t: "For $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$: the asymptotes, and the point where $t = \\ln 2$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'For $\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1$: find the asymptotes, and the point $(4\\cosh t, 3\\sinh t)$ where $t = \\ln 2$.'}, {draw: [{param: ['4*(exp(t)+exp(-t))/2', '3*(exp(t)-exp(-t))/2'], t: [-1.25, 1.25], color: 'blue', id: 'h1'}, {param: ['-4*(exp(t)+exp(-t))/2', '3*(exp(t)-exp(-t))/2'], t: [-1.25, 1.25], color: 'blue', id: 'h2'}]}] },
        { say: "a is four and b is three. So the asymptotes are y equals plus or minus three quarters x.",
          t: "$a = 4$, $b = 3$: $y = \\pm\\frac34x$.",
          do: [{math: R`a = 4,\ b = 3: \quad y = \pm\tfrac34 x`, id: 's1'}, {draw: [{line: [[0, 0], [4, 3]], dashed: true, color: 'yellow', label: '$y = \\frac34x$', labelAt: 0.85}, {line: [[0, 0], [4, -3]], dashed: true, color: 'yellow'}]}] },
        { say: "Now cosh of ln two. Cosh is e to the t plus e to the minus t, over two. That's two plus a half, over two, which is five quarters. And sinh of ln two is two minus a half, over two, three quarters.",
          t: "$\\cosh(\\ln2) = \\frac{2 + \\frac12}{2} = \\frac54$, $\\sinh(\\ln2) = \\frac{2 - \\frac12}{2} = \\frac34$.",
          do: [{math: R`\cosh(\ln 2) = \tfrac{2 + \frac12}{2} = \tfrac54, \quad \sinh(\ln 2) = \tfrac34`, id: 's2'}] },
        { say: "So the point is four times five quarters, three times three quarters. That's five, nine quarters.",
          t: "The point is $\\left(5, \\frac94\\right)$.",
          do: [{math: R`\left(5,\ \tfrac94\right)`, id: 's3'}, {box: 's3'}, {draw: [{point: [5, 2.25], color: 'pink'}, {label: [6.3, 0.8], text: '$t = \\ln 2$', color: 'pink'}]}] },
        { say: "Check: twenty five over sixteen minus eighty one over a hundred and forty four. That's twenty five sixteenths minus nine sixteenths, which is one. It's on the curve.",
          t: "Check: $\\frac{25}{16} - \\frac{81}{144} = \\frac{25}{16} - \\frac{9}{16} = 1$.",
          do: [{math: R`\tfrac{25}{16} - \tfrac{81/16}{9} = \tfrac{25}{16} - \tfrac{9}{16} = 1 \ \checkmark`, id: 's4'}], pause: 1.2 },
        { say: "Your turn. Pause the video and try this one.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: for $\\dfrac{x^2}{9} - \\dfrac{y^2}{25} = 1$, write down the asymptotes, and the point $(3\\sec\\theta, 5\\tan\\theta)$ where $\\theta = \\frac\\pi3$.', seconds: 30}] },
        { say: "The asymptotes are y equals plus or minus five thirds x. And at pi over three, sec is two and tan is root three, so the point is six, five root three.",
          t: "$y = \\pm\\frac53x$; the point is $(6, 5\\sqrt3)$.",
          do: [{answer: '$y = \\pm\\frac53 x$, and the point $(6, 5\\sqrt3)$'}, {draw: [{param: ['3*(exp(t)+exp(-t))/2', '5*(exp(t)-exp(-t))/2'], t: [-0.9, 0.9], color: 'blue'}, {param: ['-3*(exp(t)+exp(-t))/2', '5*(exp(t)-exp(-t))/2'], t: [-0.9, 0.9], color: 'blue'}, {line: [[0, 0], [3, 5]], dashed: true, color: 'yellow', label: '$y = \\pm\\frac53x$', labelAt: 0.9}, {line: [[0, 0], [3, -5]], dashed: true, color: 'yellow'}]}], pause: 1.4 },
        { say: "A very common slip: writing the asymptotes as a over b times x. It's b over a. Think of it as y's number over x's number.",
          t: "The asymptotes are $y = \\pm\\frac bax$, not $\\pm\\frac abx$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`y = \pm\tfrac ab x`, id: 'bad'}, {strike: 'bad'}, {math: R`y = \pm\tfrac ba x`, id: 'ok'},
               {draw: [{param: ['2*(exp(t)+exp(-t))/2', '1.5*(exp(t)-exp(-t))/2'], t: [-2.1, 2.1], color: 'blue', id: 'r'}, {param: ['-2*(exp(t)+exp(-t))/2', '1.5*(exp(t)-exp(-t))/2'], t: [-2.1, 2.1], color: 'blue', id: 'l'}, {line: [[0, 0], [4, 3]], dashed: true, color: 'green'}, {line: [[0, 0], [3, 4]], dashed: true, color: 'pink'}, {label: [-5.4, 0.9], text: '$\\frac ba = \\frac34$', color: 'green'}, {label: [1.4, 5.4], text: 'not $\\frac43$', color: 'pink'}]}] },
        { say: "The takeaway. Cosh and sinh give the right branch. Sec and tan give both. And the asymptotes are y equals plus or minus b over a x.",
          t: "$(a\\cosh t, b\\sinh t)$: right branch. $(a\\sec\\theta, b\\tan\\theta)$: both. Asymptotes $y = \\pm\\frac bax$.",
          do: [{list: ['$(a\\cosh t,\\ b\\sinh t)$: the right branch', '$(a\\sec\\theta,\\ b\\tan\\theta)$: both branches', 'asymptotes $y = \\pm\\frac ba x$']}, {clear: 'figure'}, {draw: [{param: ['2*(exp(t)+exp(-t))/2', '1.5*(exp(t)-exp(-t))/2'], t: [-2.1, 2.1], color: 'pink', id: 'r2'}, {param: ['-2*(exp(t)+exp(-t))/2', '1.5*(exp(t)-exp(-t))/2'], t: [-2.1, 2.1], color: 'yellow', id: 'l2'}, {label: [4.6, -3.6], text: '$\\cosh, \\sinh$', color: 'pink'}, {label: [-4.6, -3.6], text: '$\\sec, \\tan$ too', color: 'yellow'}]}], pause: 1.4 }
      ] },

    { part: 'Eccentricity, foci and directrices', k: [0, 1, 3, 4],
      layout: 'split', figure: { view: [-7, 7, -5, 5], axes: true, equal: true },
      beats: [
        { say: "Last lesson, a parabola was every point equally far from a focus and a directrix. Here's the big idea. Every conic follows that same rule, with one small change.",
          do: [{title: 'Eccentricity'}, {draw: [{param: ['a*cos(t)', 'a*sqrt(1-q^2)*sin(t)'], t: [0, 6.2832], params: {a: 4, q: 0.6}, id: 'E', color: 'blue'}, {point: [2.4, 0], id: 'S1', color: 'yellow', label: '$S$'}, {point: [-2.4, 0], id: 'S2', color: 'yellow', label: "$S'$"},
               {line: [[6.667, -1], [6.667, 1]], id: 'D1', dashed: true, color: 'green'}, {line: [[-6.667, -1], [-6.667, 1]], id: 'D2', dashed: true, color: 'green'}]}] },
        { say: "The distance to the focus is e times the distance to the directrix. The number e is the eccentricity.",
          t: "$PS = e \\times PM$.",
          do: [{math: R`PS = e \times PM`, id: 'r'}, {box: 'r'}], pause: 1.2 },
        { say: "When e is one, we get the parabola. When e is less than one, an ellipse. And when e is more than one, a hyperbola.",
          t: "$e = 1$: parabola. $e < 1$: ellipse. $e > 1$: hyperbola.",
          do: [{table: [['$e < 1$', '$e = 1$', '$e > 1$'], ['ellipse', 'parabola', 'hyperbola']]}] },
        { say: "Watch an ellipse as e grows. The closer e is to zero, the closer it is to a circle. Here e starts at nought point six. As e creeps up towards one, it gets longer and flatter. The two foci slide outwards, and the two directrices, the dashed lines, slide in.",
          do: [{animate: {id: 'E', to: {params: {q: 0.9}}, dur: 2.4}, at: 1.2}, {animate: {id: 'S1', to: {point: [3.6, 0]}, dur: 2.4}, at: 1.2}, {animate: {id: 'S2', to: {point: [-3.6, 0]}, dur: 2.4}, at: 1.2},
               {animate: {id: 'D1', to: {line: [[4.444, -1], [4.444, 1]]}, dur: 2.4}, at: 1.2}, {animate: {id: 'D2', to: {line: [[-4.444, -1], [-4.444, 1]]}, dur: 2.4}, at: 1.2}], pause: 1 },
        { say: "So where exactly are the foci and directrices? For both the ellipse and the hyperbola, the foci are at plus or minus a e, zero, and the directrices are the lines x equals plus or minus a over e.",
          t: "Foci $(\\pm ae, 0)$; directrices $x = \\pm\\frac ae$.",
          do: [{math: R`\text{foci } (\pm ae, 0), \qquad \text{directrices } x = \pm\frac ae`, id: 'fd'}, {box: 'fd'}], pause: 1.4 },
        { say: "Why those? Let's prove it, and see where the formula for b squared comes from. Take the focus at a e, zero and the directrix x equals a over e.",
          t: "Take focus $(ae, 0)$ and directrix $x = \\frac ae$.",
          do: [{clear: 'board'}, {title: 'Why it works'}, {math: R`S(ae, 0), \qquad x = \tfrac ae`, id: 'sd'}, {draw: [{label: [3.6, -0.5], text: '$(ae, 0)$', anchor: 'sw', color: 'yellow'}, {label: [4.444, 3.6], text: '$x = \\frac ae$', anchor: 'e', color: 'green'}]}] },
        { say: "The rule says the distance to the focus squared is e squared times the distance to the directrix squared. So x minus a e, squared, plus y squared, equals e squared times x minus a over e, squared.",
          t: "$(x - ae)^2 + y^2 = e^2\\left(x - \\frac ae\\right)^2 = (ex - a)^2$.",
          do: [{math: R`(x - ae)^2 + y^2 = e^2\left(x - \tfrac ae\right)^2 = (ex - a)^2`, id: 'p1'}, {draw: [{point: [1.449, 1.625], label: '$(x, y)$', anchor: 'nw'}, {seg: [[1.449, 1.625], [3.6, 0]], color: 'yellow'}, {seg: [[1.449, 1.625], [4.444, 1.625]], color: 'green'}]}] },
        { say: "Expand both sides. The minus two a e x terms appear on both sides, so they cancel.",
          t: "$x^2 - 2aex + a^2e^2 + y^2 = e^2x^2 - 2aex + a^2$.",
          do: [{math: R`x^2 - 2aex + a^2e^2 + y^2 = e^2x^2 - 2aex + a^2`, id: 'p2'}] },
        { say: "Collect what's left. x squared times one minus e squared, plus y squared, equals a squared times one minus e squared.",
          t: "$x^2(1 - e^2) + y^2 = a^2(1 - e^2)$.",
          do: [{math: R`x^2(1 - e^2) + y^2 = a^2(1 - e^2)`, id: 'p3'}] },
        { say: "Divide by a squared times one minus e squared. We get x squared over a squared, plus y squared over a squared one minus e squared, equals one. That's an ellipse, with b squared equal to a squared times one minus e squared.",
          t: "$\\dfrac{x^2}{a^2} + \\dfrac{y^2}{a^2(1 - e^2)} = 1$, so $b^2 = a^2(1 - e^2)$.",
          do: [{math: R`\frac{x^2}{a^2} + \frac{y^2}{a^2(1 - e^2)} = 1 \ \Rightarrow\ b^2 = a^2(1 - e^2)`, id: 'p4'}, {box: 'p4'}], pause: 1.4 },
        { say: "And if e is more than one? Then one minus e squared is negative. Write b squared as a squared times e squared minus one, and the plus becomes a minus. A hyperbola. One argument gives both formulas.",
          t: "If $e > 1$, write $b^2 = a^2(e^2 - 1)$ and the equation becomes $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$.",
          do: [{math: R`e > 1: \ b^2 = a^2(e^2 - 1), \ \ \frac{x^2}{a^2} - \frac{y^2}{b^2} = 1`, id: 'p5'}] },
        { say: "Let's use it. For the ellipse x squared over twenty five plus y squared over nine equals one, find the eccentricity, the foci and the directrices.",
          t: "For $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$, find $e$, the foci and the directrices.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'For $\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$, find the eccentricity, the foci and the directrices.'}, {draw: ell(5, 3, 'E5')}] },
        { say: "It's an ellipse, so b squared equals a squared times one minus e squared. Nine equals twenty five times one minus e squared.",
          t: "$9 = 25(1 - e^2)$.",
          do: [{math: R`9 = 25(1 - e^2)`, id: 's1'}] },
        { say: "So one minus e squared is nine twenty fifths, e squared is sixteen twenty fifths, and e is four fifths.",
          t: "$e^2 = \\frac{16}{25}$, so $e = \\frac45$.",
          do: [{replace: 's1', math: R`1 - e^2 = \tfrac{9}{25} \ \Rightarrow\ e = \tfrac45`}] },
        { say: "The foci are at plus or minus a e, which is plus or minus four, zero. The directrices are x equals plus or minus a over e, which is twenty five quarters.",
          t: "Foci $(\\pm4, 0)$; directrices $x = \\pm\\frac{25}{4}$.",
          do: [{math: R`\text{foci } (\pm 4, 0), \quad x = \pm\tfrac{25}{4}`, id: 's2'}, {box: 's2'},
               {draw: [{point: [4, 0], color: 'yellow', label: '$S$'}, {line: [[6.25, -4], [6.25, 4]], dashed: true, color: 'green'}]}], pause: 1.2 },
        { say: "Let's check the rule at the top of the ellipse, zero, three. Its distance to the focus is the root of sixteen plus nine, which is five. Its distance to the directrix is twenty five quarters. And four fifths of twenty five quarters is five. It works.",
          t: "At $(0, 3)$: $PS = \\sqrt{16 + 9} = 5$ and $PM = \\frac{25}4$; $\\frac45\\cdot\\frac{25}{4} = 5$.",
          do: [{math: R`PS = 5 = \tfrac45 \times \tfrac{25}{4} = e \times PM \ \checkmark`, id: 's3'},
               {draw: [{point: [0, 3], label: '$P$'}, {seg: [[0, 3], [4, 0]], color: 'yellow'}, {seg: [[0, 3], [6.25, 3]], color: 'green'}]}], pause: 1.2 },
        { say: "Your turn. Pause the video and try this, for a hyperbola.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: for $\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1$, find the eccentricity, the foci and the directrices.', seconds: 30}] },
        { say: "For a hyperbola, nine equals sixteen times e squared minus one. So e squared is twenty five sixteenths, and e is five quarters. The foci are plus or minus five, zero, and the directrices are x equals plus or minus sixteen fifths.",
          t: "$9 = 16(e^2 - 1)$: $e = \\frac54$, foci $(\\pm5, 0)$, directrices $x = \\pm\\frac{16}{5}$.",
          do: [{answer: '$e = \\frac54$, foci $(\\pm 5, 0)$, directrices $x = \\pm\\frac{16}{5}$'}, {draw: [{param: ['4*(exp(t)+exp(-t))/2', '3*(exp(t)-exp(-t))/2'], t: [-1.25, 1.25], color: 'blue'}, {param: ['-4*(exp(t)+exp(-t))/2', '3*(exp(t)-exp(-t))/2'], t: [-1.25, 1.25], color: 'blue'}, {point: [5, 0], color: 'yellow', label: '$(5, 0)$', anchor: 'se'}, {point: [-5, 0], color: 'yellow', label: '$(-5, 0)$', anchor: 'sw'}, {line: [[3.2, -1], [3.2, 1]], dashed: true, color: 'green'}, {line: [[-3.2, -1], [-3.2, 1]], dashed: true, color: 'green'}]}], pause: 1.4 },
        { say: "The mistake to avoid: using the ellipse's formula for a hyperbola. If you get e squared negative, or e less than one for a hyperbola, check your sign.",
          t: "For a hyperbola, $b^2 = a^2(e^2 - 1)$, not $a^2(1 - e^2)$.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\text{hyperbola: } b^2 = a^2(1 - e^2)`, id: 'bad'}, {strike: 'bad'}, {math: R`\text{hyperbola: } b^2 = a^2(e^2 - 1)`, id: 'ok'}] },
        { say: "So the takeaway. One rule, distance to the focus equals e times distance to the directrix, gives every conic. Foci at plus or minus a e, directrices at plus or minus a over e.",
          t: "$PS = e \\times PM$; foci $(\\pm ae, 0)$, directrices $x = \\pm\\frac ae$.",
          do: [{math: R`PS = e\times PM; \quad (\pm ae, 0); \quad x = \pm\tfrac ae`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Tangents and normals', k: [5], layout: 'split', figure: { view: [-5, 5, -3.4, 3.4], axes: true, equal: true }, beats: [
        { say: "Now tangents and normals. The good news is, nothing new. Same two tools as before: differentiate implicitly, or use the parameter.",
          do: [{title: 'Tangents and normals'}, {draw: ell(2, S3, 'E')}] },
        { say: "Take the ellipse x squared over four plus y squared over three equals one, and the point one, three halves on it. Let's find the tangent there.",
          t: "Take $\\frac{x^2}{4} + \\frac{y^2}{3} = 1$ at $\\left(1, \\frac32\\right)$.",
          do: [{math: R`\frac{x^2}{4} + \frac{y^2}{3} = 1, \quad \left(1, \tfrac32\right)`, id: 'q'}, {draw: {point: [1, 1.5], id: 'P', label: '$P$'}}] },
        { say: "Differentiate every term with respect to x. Two x over four, plus two y over three times d y by d x, equals zero. Remember the chain rule on the y term.",
          t: "$\\frac{2x}{4} + \\frac{2y}{3}\\frac{dy}{dx} = 0$.",
          do: [{math: R`\frac{2x}{4} + \frac{2y}{3}\,\frac{dy}{dx} = 0`, id: 'd1'}] },
        { say: "Put in x equals one and y equals three halves. A half plus one times d y by d x equals zero, so the gradient is minus a half.",
          t: "$\\frac12 + \\frac{dy}{dx} = 0$, so $\\frac{dy}{dx} = -\\frac12$.",
          do: [{math: R`\tfrac12 + 1\cdot\tfrac{dy}{dx} = 0 \ \Rightarrow\ \tfrac{dy}{dx} = -\tfrac12`, id: 'd2'}] },
        { say: "The tangent: y minus three halves equals minus a half times x minus one. Times two and tidy: x plus two y equals four.",
          t: "$y - \\frac32 = -\\frac12(x - 1)$, so $x + 2y = 4$.",
          do: [{math: R`x + 2y = 4`, id: 'tg'}, {box: 'tg'}, {draw: {fn: 'b*(1 - x*cos(u)/a)/sin(u)', params: {a: 2, b: S3, u: 1.0472}, id: 'T', color: 'yellow'}}], pause: 1.2 },
        { say: "The normal has gradient two, the negative reciprocal. y minus three halves equals two times x minus one, which is four x minus two y equals one.",
          t: "Normal: $y - \\frac32 = 2(x - 1)$, so $4x - 2y = 1$.",
          do: [{math: R`\text{normal: } 4x - 2y = 1`, id: 'nm'}, {draw: {fn: '2*x - 0.5', color: 'green', id: 'N', domain: [-0.3, 2.2]}}] },
        { say: "With the parameter, the same method gives a general result. At a cos theta, b sin theta, the tangent is x cos theta over a, plus y sin theta over b, equals one.",
          t: "At $(a\\cos\\theta, b\\sin\\theta)$ the tangent is $\\dfrac{x\\cos\\theta}{a} + \\dfrac{y\\sin\\theta}{b} = 1$.",
          do: [{clear: 'board'}, {title: 'With the parameter'}, {math: R`\frac{dy}{dx} = \frac{b\cos\theta}{-a\sin\theta}`, id: 'pg'}, {math: R`\frac{x\cos\theta}{a} + \frac{y\sin\theta}{b} = 1`, id: 'pt'}, {box: 'pt'}], pause: 1.2 },
        { say: "Watch the tangent as the point moves round. It always just grazes the curve.",
          do: [{fade: 'N'}, {animate: {id: 'P', to: {point: [-0.058, 1.731]}, dur: 1}, at: 0.4}, {animate: {id: 'T', to: {params: {u: 1.6}}, dur: 1}, at: 0.4},
               {animate: {id: 'P', to: {point: [-1.177, 1.4]}, dur: 1}, at: 1.5}, {animate: {id: 'T', to: {params: {u: 2.2}}, dur: 1}, at: 1.5}], pause: 0.8 },
        { say: "Now the other kind of question. When does the line y equals m x plus c touch the ellipse? Just like last lesson: substitute, get a quadratic, and set the discriminant to zero.",
          t: "When does $y = mx + c$ touch the ellipse? Substitute and set the discriminant to zero.",
          do: [{clear: 'board'}, {title: 'When a line touches'}, {math: R`(b^2 + a^2m^2)x^2 + 2a^2mc\,x + a^2(c^2 - b^2) = 0`, id: 'qd'}, {fade: 'T'}, {draw: {fn: '-0.5*x + c', params: {c: 3.2}, color: 'yellow', id: 'Lc'}}] },
        { say: "Work it through, and most of it cancels. What's left is c squared equals a squared m squared plus b squared.",
          t: "The discriminant is zero when $c^2 = a^2m^2 + b^2$.",
          do: [{math: R`\text{ellipse: } c^2 = a^2m^2 + b^2`, id: 'ce'}, {box: 'ce'}, {animate: {id: 'Lc', to: {params: {c: 2}}, dur: 1.4}}, {animate: {id: 'P', to: {point: [1, 1.5]}, dur: 1.4}, at: 0}], pause: 1.2 },
        { say: "Let's test it on our tangent. Gradient minus a half and c equals two. a squared m squared plus b squared is four times a quarter, plus three, which is four. And c squared is four. It checks out.",
          t: "Check: $m = -\\frac12$, $c = 2$: $4\\cdot\\frac14 + 3 = 4 = c^2$.",
          do: [{math: R`4\cdot\tfrac14 + 3 = 4 = 2^2 \ \checkmark`, id: 'ck'}, {draw: {label: [-2.6, 3.0], text: '$m = -\\frac12,\\ c = 2$', color: 'yellow'}}] },
        { say: "For the hyperbola, b squared is replaced by minus b squared all the way through. So the condition is c squared equals a squared m squared minus b squared.",
          t: "For the hyperbola: $c^2 = a^2m^2 - b^2$.",
          do: [{math: R`\text{hyperbola: } c^2 = a^2m^2 - b^2`, id: 'ch'}, {box: 'ch'}, {clear: 'figure'}, {draw: [{param: ['2*(exp(t)+exp(-t))/2', '1.732*(exp(t)-exp(-t))/2'], t: [-1.3, 1.3], color: 'blue'}, {param: ['-2*(exp(t)+exp(-t))/2', '1.732*(exp(t)-exp(-t))/2'], t: [-1.3, 1.3], color: 'blue'}, {fn: '2*x - 3.606', color: 'yellow'}, {fn: '2*x + 3.606', color: 'yellow'}, {point: [2.219, 0.832], color: 'green'}, {point: [-2.219, -0.832], color: 'green'}]}], pause: 1.2 },
        { say: "Your turn. Pause the video and try this one.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: find the tangents to $\\dfrac{x^2}{9} - \\dfrac{y^2}{5} = 1$ that have gradient 1.', seconds: 30}] },
        { say: "c squared is nine times one, minus five, which is four. So c is plus or minus two, and the tangents are y equals x plus two and y equals x minus two.",
          t: "$c^2 = 9 - 5 = 4$: $y = x \\pm 2$.",
          do: [{answer: '$c^2 = 9 - 5 = 4$, so $y = x + 2$ and $y = x - 2$'}, {draw: [{param: ['3*(exp(t)+exp(-t))/2', '2.236*(exp(t)-exp(-t))/2'], t: [-1.1, 1.1], color: 'blue'}, {param: ['-3*(exp(t)+exp(-t))/2', '2.236*(exp(t)-exp(-t))/2'], t: [-1.1, 1.1], color: 'blue'}, {fn: 'x + 2', color: 'yellow'}, {fn: 'x - 2', color: 'yellow'}, {point: [4.5, 2.5], color: 'green'}, {point: [-4.5, -2.5], color: 'green'}]}], pause: 1.4 },
        { say: "Two things go wrong here. Using the ellipse's plus sign for a hyperbola. And forgetting that c squared has two square roots, so there are two tangents.",
          t: "Not $c = 2$ only: $c = \\pm2$, two parallel tangents.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`c^2 = 4 \Rightarrow c = 2 \text{ only}`, id: 'bad'}, {strike: 'bad'}, {math: R`c = \pm 2: \text{ two tangents}`, id: 'ok'}] },
        { say: "The takeaway. Differentiate for a tangent at a point. Use the discriminant for a tangent with a given gradient.",
          do: [{list: ['At a point: differentiate, then $y - y_1 = m(x - x_1)$.', 'With a given gradient: discriminant $= 0$.']}, {math: R`b^2 - 4ac = 0 \iff \text{touches}`, id: 'tk'}], pause: 1.4 }
      ] },

    { part: 'Loci', k: [6],
      layout: 'split', figure: { view: [-5, 6, -3.4, 3.4], axes: true, equal: true },
      beats: [
        { say: "Here's a lovely kind of question. A point P runs round the ellipse x squared over sixteen plus y squared over four equals one. M is the midpoint of P and the fixed point A, four, zero. As P moves, what path does M follow?",
          t: "$P$ moves on $\\frac{x^2}{16} + \\frac{y^2}{4} = 1$; $M$ is the midpoint of $P$ and $A(4, 0)$. What path does $M$ follow?",
          do: [{title: 'Loci'}, {text: '$P$ moves on $\\dfrac{x^2}{16} + \\dfrac{y^2}{4} = 1$. $M$ is the midpoint of $P$ and $A(4, 0)$. Find the path of $M$.'}, {draw: [ell(4, 2, 'E'), {point: [4, 0], label: '$A$', color: 'white'}]}] },
        { say: "That path is called a locus. Let's get a feel for it first. Put P at the top, zero, two. The midpoint is two, one.",
          t: "$P(0, 2)$ gives $M(2, 1)$.",
          do: [{draw: [{point: [0, 2], label: '$P$'}, {seg: [[0, 2], [4, 0]], color: 'muted'}, {point: [2, 1], color: 'pink'}]}] },
        { say: "Put P at the far left, minus four, zero, and M is at the origin. At the bottom, M is two, minus one. Some more points, and a shape appears.",
          do: [{draw: [{point: [-4, 0], color: 'yellow'}, {seg: [[-4, 0], [4, 0]], color: 'muted'}, {point: [0, 0], color: 'pink'}, {point: [0, -2], color: 'yellow'}, {seg: [[0, -2], [4, 0]], color: 'muted'}, {point: [2, -1], color: 'pink'}, {point: [2, 1.732], color: 'yellow'}, {point: [3, 0.866], color: 'pink'}, {point: [-2, -1.732], color: 'yellow'}, {point: [1, -0.866], color: 'pink'}]}] },
        { say: "It looks like a smaller ellipse. But looks aren't proof. Here's the method that always works: write M in terms of the parameter, then eliminate the parameter.",
          do: [{text: 'Write $M$ in terms of the parameter, then eliminate it.', id: 'meth', tone: 'accent'}, {box: 'meth'}, {draw: {param: ['2+2*cos(t)', 'sin(t)'], t: [0, 6.2832], dashed: true, color: 'muted', id: 'guess', label: '?', labelAt: 0.12}}], pause: 1.2 },
        { say: "P is four cos theta, two sin theta. The midpoint of that and four, zero is four cos theta plus four over two, and two sin theta over two.",
          t: "$P(4\\cos\\theta, 2\\sin\\theta)$, so $M = \\left(\\frac{4\\cos\\theta + 4}{2}, \\frac{2\\sin\\theta}{2}\\right)$.",
          do: [{clear: 'board'}, {title: 'Find the locus'}, {math: R`M = \left(\tfrac{4\cos\theta + 4}{2},\ \tfrac{2\sin\theta}{2}\right) = (2 + 2\cos\theta,\ \sin\theta)`, id: 'm'}] },
        { say: "So x equals two plus two cos theta, and y equals sin theta. Make cos theta and sin theta the subjects.",
          t: "$\\cos\\theta = \\frac{x - 2}{2}$, $\\sin\\theta = y$.",
          do: [{math: R`\cos\theta = \tfrac{x - 2}{2}, \quad \sin\theta = y`, id: 'm2'}] },
        { say: "Then cos squared plus sin squared is one gives x minus two, over two, all squared, plus y squared, equals one.",
          t: "$\\left(\\frac{x - 2}{2}\\right)^2 + y^2 = 1$.",
          do: [{math: R`\frac{(x - 2)^2}{4} + y^2 = 1`, id: 'm3'}, {box: 'm3'}, {draw: {param: ['2+2*cos(t)', 'sin(t)'], t: [0, 0.01], id: 'L', color: 'pink'}}, {animate: {id: 'L', to: {t: [0, 6.2832]}, dur: 2.2}, at: 0.8}], pause: 1.4 },
        { say: "So the locus is an ellipse, centred at two, zero, half the size of the first one. Every point we plotted sits on it.",
          do: [{fade: 'guess'}, {highlight: 'L'}, {draw: [{point: [2, 0], color: 'pink'}, {label: [2, -2.7], text: 'centre $(2, 0)$', color: 'pink'}]}] },
        { say: "The second type of locus question: where two lines meet. Here's one. The tangent at P on the same ellipse meets the x axis at A and the y axis at B. Find the locus of the midpoint of A B.",
          t: "The tangent at $P$ meets the axes at $A$ and $B$. Find the locus of the midpoint of $AB$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'The tangent at $P(4\\cos\\theta, 2\\sin\\theta)$ on $\\dfrac{x^2}{16} + \\dfrac{y^2}{4} = 1$ meets the axes at $A$ and $B$. Find the locus of the midpoint of $AB$.'}, {draw: [ell(4, 2, 'E2'), {fn: '2*(1 - x*cos(0.7)/4)/sin(0.7)', color: 'yellow', id: 'tg'}, {point: [3.059, 1.288], label: '$P$', anchor: 'se', id: 'Pp'}, {point: [5.229, 0], label: '$A$', id: 'Ap'}, {point: [0, 3.105], label: '$B$', id: 'Bp'}, {point: [2.615, 1.553], label: '$M$', color: 'pink', anchor: 'nw'}]}] },
        { say: "Start with the tangent. From the general result, it's x cos theta over four, plus y sin theta over two, equals one.",
          t: "Tangent: $\\frac{x\\cos\\theta}{4} + \\frac{y\\sin\\theta}{2} = 1$.",
          do: [{math: R`\frac{x\cos\theta}{4} + \frac{y\sin\theta}{2} = 1`, id: 'w1'}] },
        { say: "Where does it meet the axes? Put y equals zero, and x is four over cos theta. Put x equals zero, and y is two over sin theta.",
          t: "$A\\left(\\frac{4}{\\cos\\theta}, 0\\right)$, $B\\left(0, \\frac{2}{\\sin\\theta}\\right)$.",
          do: [{math: R`A\left(\tfrac{4}{\cos\theta}, 0\right), \quad B\left(0, \tfrac{2}{\sin\theta}\right)`, id: 'w2'}] },
        { say: "So the midpoint is two over cos theta, one over sin theta. That means cos theta is two over x, and sin theta is one over y.",
          t: "Midpoint $\\left(\\frac2{\\cos\\theta}, \\frac1{\\sin\\theta}\\right)$, so $\\cos\\theta = \\frac2x$, $\\sin\\theta = \\frac1y$.",
          do: [{math: R`\left(\tfrac{2}{\cos\theta}, \tfrac{1}{\sin\theta}\right) \Rightarrow \cos\theta = \tfrac2x,\ \sin\theta = \tfrac1y`, id: 'w3'}] },
        { say: "Square and add. The locus is four over x squared plus one over y squared equals one.",
          t: "$\\dfrac{4}{x^2} + \\dfrac{1}{y^2} = 1$.",
          do: [{math: R`\frac{4}{x^2} + \frac{1}{y^2} = 1`, id: 'w4'}, {box: 'w4'}, {fade: 'tg'}, {fade: 'Ap'}, {fade: 'Bp'}, {fade: 'Pp'},
                {draw: [{fn: 'x/sqrt(x^2 - 4)', domain: [2.12, 6], color: 'pink'}, {fn: '-x/sqrt(x^2 - 4)', domain: [-5, -2.12], color: 'pink'}, {fn: '-x/sqrt(x^2 - 4)', domain: [2.12, 6], color: 'pink'}, {fn: 'x/sqrt(x^2 - 4)', domain: [-5, -2.12], color: 'pink'}]}], pause: 1.4 },
        { say: "Your turn. Pause the video and try this one, on a hyperbola.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: $P(3\\sec\\theta, 2\\tan\\theta)$ lies on a hyperbola. $M$ is the midpoint of $OP$. Find the Cartesian equation of the locus of $M$.', seconds: 35}] },
        { say: "M is three halves sec theta, tan theta. So sec theta is two x over three, and tan theta is y. Sec squared minus tan squared is one, so four x squared over nine minus y squared equals one.",
          t: "$M\\left(\\frac32\\sec\\theta, \\tan\\theta\\right)$: $\\frac{4x^2}{9} - y^2 = 1$.",
          do: [{answer: '$\\sec\\theta = \\frac{2x}{3}$, $\\tan\\theta = y$, so $\\dfrac{4x^2}{9} - y^2 = 1$'}, {draw: [{param: ['3*(exp(t)+exp(-t))/2', '2*(exp(t)-exp(-t))/2'], t: [-1, 1], color: 'muted'}, {param: ['-3*(exp(t)+exp(-t))/2', '2*(exp(t)-exp(-t))/2'], t: [-0.75, 0.75], color: 'muted'}, {param: ['1.5*(exp(t)+exp(-t))/2', '1*(exp(t)-exp(-t))/2'], t: [-1.8, 1.8], color: 'pink'}, {param: ['-1.5*(exp(t)+exp(-t))/2', '1*(exp(t)-exp(-t))/2'], t: [-1.75, 1.75], color: 'pink'}, {label: [4.6, -3.0], text: '$M$', color: 'pink'}]}], pause: 1.4 },
        { say: "The mistake to watch: stopping too early. M equals two plus two cos theta, sin theta is a description, not the answer. The question wants a Cartesian equation, so get rid of theta.",
          t: "$M = (2 + 2\\cos\\theta, \\sin\\theta)$ is not the final answer: eliminate $\\theta$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`\text{locus: } (2 + 2\cos\theta,\ \sin\theta)`, id: 'bad'}, {strike: 'bad'}, {math: R`\text{locus: } \tfrac{(x - 2)^2}{4} + y^2 = 1`, id: 'ok'}, {draw: [ell(4, 2, 'E'), {param: ['2+2*cos(t)', 'sin(t)'], t: [0, 6.2832], color: 'pink', id: 'L2'}]}] },
        { say: "The takeaway. Write the moving point in terms of the parameter, then eliminate the parameter with an identity.",
          do: [{text: 'Moving point in terms of the parameter, then eliminate it with an identity.', id: 'take', tone: 'accent'}, {box: 'take'}, {highlight: 'L2'}], pause: 1.4 }
      ] }
  ] };
})();
