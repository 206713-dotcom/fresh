/* Elements lecture: Volumes of revolution (Pearson Edexcel 9FM0, Core Pure 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-volumes2",
 "viz": [
  "plot",
  {
   "f": [
    "sin(x)",
    "-sin(x)"
   ],
   "x": [
    -0.5,
    3.6
   ],
   "y": [
    -1.4,
    1.4
   ],
   "sx": 0.5,
   "sy": 0.5,
   "shade": [
    0,
    0,
    "pi"
   ],
   "c": [
    "#2997ff",
    "rgba(41,151,255,.45)"
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "cosh(x)",
     "-cosh(x)"
    ],
    "x": [
     -1.8,
     1.8
    ],
    "y": [
     -2.2,
     2.2
    ],
    "sx": 1,
    "sy": 1,
    "shade": [
     0,
     -1,
     1
    ],
    "c": [
     "#2997ff",
     "rgba(41,151,255,.45)"
    ]
   }
  ],
  "2": [
   "plot",
   {
    "x": [
     -0.5,
     4.5
    ],
    "y": [
     -4.5,
     4.5
    ],
    "sx": 1,
    "sy": 1,
    "par": [
     {
      "x": "t^2",
      "y": "2t",
      "t": [
       -2,
       2
      ]
     }
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "x",
     "x^2"
    ],
    "x": [
     -0.2,
     1.3
    ],
    "y": [
     -0.2,
     1.3
    ],
    "sx": 0.5,
    "sy": 0.5,
    "pts": [
     [
      0,
      0
     ],
     [
      1,
      1
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to find volumes of solids made by spinning harder curves: sine waves, exponentials, and curves given by parameters. And by the end, you'll be able to find the volume of a shape like a rugby ball, made from a sine curve. Have a look at this arch of y equals sine x. Spin it about the x axis, and you get a smooth, pointed solid. The formula is the same as before. What's new is the integration.",
 "ideas": [
  "So what's harder this time? The formula is still pi times the integral of y squared. But squaring sine x gives sine squared x, and you can't integrate that directly. So use the double angle identity: sine squared x is a half, times one minus cos two x. Cos squared works the same way, with a plus sign. After that, it's routine.",
  "Exponentials and hyperbolic functions are friendlier. Square e to the x, and you get e to the two x, which integrates to a half e to the two x. For cosh squared x, there's an identity just like the trig one: a half, times one plus cosh two x. Notice the plus sign there. Hyperbolic identities often look like trig ones, but with a sign changed.",
  "Now curves given by parameters, with x and y both in terms of t. We still want pi times the integral of y squared, d x. But we can only integrate with respect to t. So swap d x for d x by d t, times d t. And here's the bit people forget: the limits must change to values of t too.",
  "About the y axis, everything swaps over. The volume is pi times the integral of x squared, times d y by d t, d t. Again, use t limits. A quick sketch helps: check which values of t give the bottom and the top of the region.",
  "What about a region trapped between two curves? Spin it, and you get a solid with a hole through the middle, like a ring. So rotate the outer curve, rotate the inner curve, and subtract. That's pi times the integral of the outer y squared, minus the inner y squared. Careful: that's not the same as squaring the difference. And first find where the curves meet, to get the limits."
 ],
 "trap": "In the parametric formula, the limits must be values of t, not x. Change them before you integrate.",
 "examples": [
  {
   "q": "The region under $y = \\sin x$ for $0 \\le x \\le \\pi$ is rotated through $2\\pi$ about the $x$-axis. Find the volume.",
   "steps": [
    "V = \\pi\\int_0^\\pi \\sin^2x\\,dx = \\tfrac\\pi2\\int_0^\\pi (1 - \\cos 2x)\\,dx",
    "= \\tfrac\\pi2\\left[x - \\tfrac12\\sin 2x\\right]_0^\\pi = \\tfrac{\\pi^2}{2}"
   ],
   "a": "\\tfrac{\\pi^2}2"
  },
  {
   "q": "The region under $y = \\cosh x$ for $-1 \\le x \\le 1$ is rotated through $2\\pi$ about the $x$-axis. Find the volume, to 3 significant figures.",
   "steps": [
    "V = \\pi\\int_{-1}^1 \\cosh^2x\\,dx = \\tfrac\\pi2\\int_{-1}^1 (1 + \\cosh 2x)\\,dx",
    "= \\tfrac\\pi2\\left[x + \\tfrac12\\sinh 2x\\right]_{-1}^1",
    "= \\tfrac\\pi2(2 + \\sinh 2) = 8.84"
   ],
   "a": "8.84",
   "say": [
    "Use cosh squared equals a half, one plus cosh two x.",
    "Integrate: x plus a half sinh two x.",
    "Between minus one and one, that's two plus sinh two, times pi over two: eight point eight four."
   ]
  },
  {
   "q": "A curve has $x = t^2$, $y = 2t$, for $0 \\le t \\le 2$. It is rotated through $2\\pi$ about the $x$-axis. Find the volume.",
   "steps": [
    "V = \\pi\\int y^2\\dfrac{dx}{dt}\\,dt = \\pi\\int_0^2 4t^2 \\cdot 2t\\,dt",
    "= 8\\pi\\left[\\tfrac{t^4}{4}\\right]_0^2 = 32\\pi"
   ],
   "a": "32\\pi"
  },
  {
   "q": "A curve has $x = 2t$, $y = t^2$, for $0 \\le t \\le 2$. The region between the curve, the $y$-axis and the line $y = 4$ is rotated through $2\\pi$ about the $y$-axis. Find the volume.",
   "steps": [
    "V = \\pi\\int x^2\\dfrac{dy}{dt}\\,dt = \\pi\\int_0^2 4t^2 \\cdot 2t\\,dt",
    "= 8\\pi\\left[\\tfrac{t^4}{4}\\right]_0^2 = 32\\pi"
   ],
   "a": "32\\pi",
   "say": [
    "About the y axis, use x squared times d y by d t, with t going from nought to two.",
    "Integrate: thirty two pi. You can check it in Cartesian form, since y is x squared over four."
   ]
  },
  {
   "q": "The region between $y = x$ and $y = x^2$ is rotated through $2\\pi$ about the $x$-axis. Find the volume.",
   "steps": [
    "\\text{The curves meet at } x = 0 \\text{ and } x = 1",
    "V = \\pi\\int_0^1 (x^2 - x^4)\\,dx",
    "= \\pi\\left(\\tfrac13 - \\tfrac15\\right) = \\tfrac{2\\pi}{15}"
   ],
   "a": "\\tfrac{2\\pi}{15}"
  },
  {
   "q": "The region bounded by $y = e^x$, the $y$-axis and the line $y = e$ is rotated through $2\\pi$ about the $y$-axis. Find the exact volume.",
   "steps": [
    "x = \\ln y,\\quad V = \\pi\\int_1^e (\\ln y)^2\\,dy",
    "\\int (\\ln y)^2\\,dy = y(\\ln y)^2 - 2y\\ln y + 2y",
    "V = \\pi\\left[(e - 2e + 2e) - (0 - 0 + 2)\\right] = \\pi(e - 2)"
   ],
   "a": "\\pi(e - 2)",
   "say": [
    "About the y axis we need x in terms of y: x is l n y, and y goes from one to e.",
    "Integrate l n y, squared, by parts twice.",
    "Put in the limits: the volume is pi, times e minus two."
   ]
  },
  {
   "q": "The region under $y = e^x$ for $0 \\le x \\le \\ln 2$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
   "steps": [
    "V = \\pi\\int_0^{\\ln 2} e^{2x}\\,dx = \\tfrac\\pi2\\left[e^{2x}\\right]_0^{\\ln 2}",
    "= \\tfrac\\pi2(4 - 1) = \\tfrac{3\\pi}{2}"
   ],
   "a": "\\tfrac{3\\pi}2",
   "say": [
    "Square e to the x to get e to the two x, and integrate.",
    "e to the two l n two is four, so the volume is three pi over two."
   ]
  }
 ]
});

/* The lesson's own video, in short parts (one syllabus point each): see js/vx/build.js. */
(() => {
  const C = (cx, cy, r, color) => ({param: [cx + ' + ' + r + '*cos(t)', cy + ' + ' + r + '*sin(t)'], t: [0, 6.2832], color});
  EL.lec.specs['fm-volumes2'].video = { asks: 2, scenes: [
    { part: 'Squared trig functions', k: [0], layout: 'split',
      figure: { view: [-0.3, 3.5, -1.3, 1.3], axes: true, grid: false, equal: false },
      beats: [
        { say: "So today, we're going to find volumes of revolution when the curve is a trig, exponential or hyperbolic function, or when it's given in parametric form. And by the end, you'll be able to find the volume of solids with holes, even a doughnut.",
          do: [{title: 'Squared trig functions'}, {draw: [{fn: 'sin(x)', domain: [0, 3.1416], color: 'muted', id: 'p1'}, {fn: '-sin(x)', domain: [0, 3.1416], color: 'muted', id: 'p2'}]}] },
        { say: "Spin one arch of y equals sine x about the x axis, and you get something like a rugby ball. The formula hasn't changed: pi times the integral of y squared, d x. So the only real question is, how do you integrate sine squared?",
          t: "Spin $y = \\sin x$, $0 \\le x \\le \\pi$, about the $x$-axis: $V = \\pi\\int_0^\\pi \\sin^2x\\,dx$.",
          do: [{fade: 'p1'}, {fade: 'p2'}, {draw: [{fn: 'sin(x)', domain: [0, 3.1416], label: '$y=\\sin x$'}, {shade: {fn: 'sin(x)', to2: '0', from: 0, to: 3.1416}, color: 'blue'}]}, {draw: {fn: 'k*sin(x)', domain: [0, 3.1416], params: {k: 1}, id: 'spin', color: 'pink'}}, {animate: {id: 'spin', to: {params: {k: -1}}, dur: 2.5}}, {math: 'V = \\pi\\int_0^\\pi \\sin^2x\\,dx', id: 'q'}] },
        { say: "Let's look at sine squared itself. It never goes below nought, it rises to one and falls back, and it looks a lot like a cos wave that's been flipped and lifted up.",
          do: [{clear: 'figure'}, {draw: {fn: 'sin(x)^2', domain: [0, 3.5], color: 'pink', label: '$y=\\sin^2x$', id: 's2'}}] },
        { say: "Start with the flat line y equals a half, right through the middle. Now add a cos wave of twice the frequency, flipped and halved. It lands exactly on sine squared.",
          t: "Start at $y = \\frac12$ and add $-\\frac12\\cos 2x$: it lands on $\\sin^2x$.",
          do: [{draw: {fn: '0.5 - a*0.5*cos(2*x)', domain: [0, 3.5], params: {a: 0}, id: 'w', color: 'yellow', dashed: true}}, {animate: {id: 'w', to: {params: {a: 1}}, dur: 2.5}}] },
        { say: "That's the double angle formula. Cos two x is one minus two sine squared x. Rearrange, and sine squared x is a half, times one minus cos two x.",
          t: "$\\cos 2x = 1 - 2\\sin^2x$, so $\\sin^2x = \\frac12(1 - \\cos 2x)$.",
          do: [{math: '\\cos 2x = 1 - 2\\sin^2x', id: 'd1'}, {math: '\\sin^2x = \\tfrac12(1 - \\cos 2x)', id: 'd2'}, {box: 'd2'}], pause: 1.5 },
        { say: "And for cos squared, the sign flips. Cos squared x is a half, times one plus cos two x.",
          t: "$\\cos^2x = \\frac12(1 + \\cos 2x)$.",
          do: [{math: '\\cos^2x = \\tfrac12(1 + \\cos 2x)', id: 'd3'}, {box: 'd3'}], pause: 1.2 },
        { say: "So why does that help? Because cos two x is easy to integrate: it's a half sine two x. We've swapped a square for something we can integrate in one step.",
          do: [{text: 'A square becomes something linear in $\\cos 2x$.', tone: 'muted'}, {math: '\\int\\cos 2x\\,dx = \\tfrac12\\sin 2x + c', id: 'ic'}, {highlight: 'w'}] },
        { say: "Let's use it. The region under y equals cos x, from nought to pi over two, is rotated through two pi about the x axis. Find the exact volume.",
          t: "The region under $y = \\cos x$, $0 \\le x \\le \\frac\\pi2$, is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
          do: [{clear: 'all'}, {title: 'Example'}, {draw: [{fn: 'cos(x)', domain: [0, 3.3], label: '$y=\\cos x$'}, {shade: {fn: 'cos(x)', to2: '0', from: 0, to: 1.5708}, color: 'blue'}, {fn: '-cos(x)', domain: [0, 1.5708], dashed: true, color: 'muted'}]}] },
        { say: "First, square y to get cos squared x. Then swap in the identity, and take the half outside.",
          t: "First, $V = \\pi\\int_0^{\\pi/2}\\cos^2x\\,dx = \\frac\\pi2\\int_0^{\\pi/2}(1 + \\cos 2x)\\,dx$.",
          do: [{math: 'V = \\pi\\int_0^{\\pi/2}\\cos^2x\\,dx = \\frac\\pi2\\int_0^{\\pi/2}(1 + \\cos 2x)\\,dx', id: 'e1'}] },
        { say: "Next, integrate. One gives x, and cos two x gives a half sine two x.",
          t: "Next, $\\frac\\pi2\\left[x + \\frac12\\sin 2x\\right]_0^{\\pi/2}$.",
          do: [{math: '= \\frac\\pi2\\left[x + \\tfrac12\\sin 2x\\right]_0^{\\pi/2}', id: 'e2'}] },
        { say: "At pi over two, sine pi is nought, so the bracket is pi over two. At nought, it's all nought. So the volume is pi over two times pi over two, which is pi squared over four.",
          t: "$= \\frac\\pi2 \\cdot \\frac\\pi2 = \\frac{\\pi^2}{4}$.",
          do: [{math: '= \\frac\\pi2 \\cdot \\frac\\pi2 = \\frac{\\pi^2}{4}', id: 'e3'}, {box: 'e3'}], pause: 1.5 },
        { say: "Here's a neat check. Over a quarter turn, cos squared averages a half, just like the flat line in our picture. So pi, times a half, times the length pi over two, is pi squared over four again.",
          t: "Check: $\\cos^2x$ averages $\\frac12$, so $V = \\pi \\cdot \\frac12 \\cdot \\frac\\pi2 = \\frac{\\pi^2}4$.",
          do: [{text: 'Check: $\\cos^2x$ averages $\\frac12$, so $V = \\pi\\cdot\\frac12\\cdot\\frac\\pi2$.', tone: 'muted'}, {draw: [{fn: 'cos(x)^2', domain: [0, 1.5708], color: 'pink', label: '$\\cos^2x$', labelAt: 1.1}, {seg: [[0, 0.5], [1.5708, 0.5]], color: 'yellow', dashed: true, label: '$\\frac12$', labelAt: 0.15}]}] },
        { say: "Tan squared needs a different identity. One plus tan squared is sec squared, so tan squared is sec squared minus one. And sec squared integrates to tan.",
          t: "$\\tan^2x = \\sec^2x - 1$, and $\\int\\sec^2x\\,dx = \\tan x$.",
          do: [{clear: 'figure'}, {math: '\\tan^2x = \\sec^2x - 1', id: 't1'}, {draw: [{fn: 'tan(x)^2', domain: [0, 0.85], color: 'pink', label: '$y=\\tan^2x$', labelAt: 0.75, anchor: 'e'}, {fn: '1/cos(x)^2', domain: [0, 0.75], color: 'yellow', dashed: true, label: '$\\sec^2x$', labelAt: 0.3}]}] },
        { say: "Your turn. The region under y equals sine x plus cos x, from nought to pi over two, is rotated through two pi about the x axis. Find the exact volume. Expand the square first. Pause the video and try it.",
          t: "Your turn: the region under $y = \\sin x + \\cos x$, $0 \\le x \\le \\frac\\pi2$, is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
          do: [{clear: 'all'}, {draw: [{fn: 'sin(x) + cos(x)', domain: [0, 2.4], label: '$y=\\sin x+\\cos x$'}, {shade: {fn: 'sin(x) + cos(x)', to2: '0', from: 0, to: 1.5708}, color: 'blue'}]}, {try: 'Pause the video and try: rotate the region under $y = \\sin x + \\cos x$, $0 \\le x \\le \\frac\\pi2$, through $2\\pi$ about the $x$-axis. Find the exact volume.', seconds: 35}] },
        { say: "Squaring gives sine squared plus cos squared, plus two sine x cos x. That's one plus sine two x. It integrates to x minus a half cos two x, which comes to pi over two plus one. So the volume is pi times pi over two plus one.",
          t: "$(\\sin x + \\cos x)^2 = 1 + \\sin 2x$, so $V = \\pi\\left[x - \\frac12\\cos 2x\\right]_0^{\\pi/2} = \\pi\\left(\\frac\\pi2 + 1\\right)$.",
          do: [{math: '(\\sin x + \\cos x)^2 = 1 + \\sin 2x', id: 'y1'}, {answer: '$\\pi\\left(\\tfrac{\\pi}{2} + 1\\right)$'}], pause: 1.5 },
        { say: "Now the classic mistake. People treat sine squared like x squared, and write a third sine cubed x.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: '\\int\\sin^2x\\,dx = \\tfrac13\\sin^3x', id: 'bad'}, {strike: 'bad'}, {draw: {fn: 'sin(x)^2', domain: [0, 3.5], color: 'pink', label: '$\\sin^2x$', labelAt: 1.57}}] },
        { say: "So why is that wrong? Differentiate a third sine cubed, and the chain rule gives sine squared x times cos x. There's an extra cos x that shouldn't be there. Use the identity instead.",
          do: [{math: '\\int\\sin^2x\\,dx = \\tfrac12x - \\tfrac14\\sin 2x + c', id: 'good'}, {highlight: 'good'}, {draw: {fn: 'sin(x)^2*cos(x)', domain: [0, 3.5], color: 'yellow', dashed: true, label: '$\\sin^2x\\cos x$', labelAt: 2.6}}] },
        { say: "So the takeaway. Before integrating a squared trig function, use a double angle identity to get rid of the square.",
          do: [{text: '$\\sin^2x = \\frac12(1 - \\cos 2x)$, $\\cos^2x = \\frac12(1 + \\cos 2x)$: remove the square, then integrate.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Exponential and hyperbolic curves', k: [1], layout: 'split',
      figure: { view: [-0.3, 4.3, -1.6, 1.6], axes: true, grid: false, equal: false },
      beats: [
        { say: "Here's a strange solid. Spin y equals e to the minus x about the x axis, from nought, forever. You get an infinitely long horn. So does it have an infinite volume?",
          t: "Spin $y = e^{-x}$, $x \\ge 0$, about the $x$-axis: an infinitely long horn.",
          do: [{title: 'Exponential and hyperbolic curves'}, {draw: [{fn: 'exp(-x)', domain: [0, 4.3], label: '$y=e^{-x}$'}, {fn: '-exp(-x)', domain: [0, 4.3], dashed: true, color: 'muted'}]}] },
        { say: "Squaring an exponential is the easy part. e to the minus x, squared, is e to the minus two x. The powers double.",
          t: "$\\left(e^{-x}\\right)^2 = e^{-2x}$.",
          do: [{math: '\\left(e^{-x}\\right)^2 = e^{-2x}', id: 'h1'}] },
        { say: "So the horn from nought up to b has volume pi times the integral of e to the minus two x. That's pi over two, times one minus e to the minus two b.",
          t: "$V = \\pi\\int_0^b e^{-2x}\\,dx = \\frac\\pi2\\left(1 - e^{-2b}\\right)$.",
          do: [{math: 'V = \\pi\\int_0^b e^{-2x}\\,dx = \\frac\\pi2\\left(1 - e^{-2b}\\right)', id: 'h2'}, {draw: {shade: {fn: 'exp(-x)', to2: '-exp(-x)', from: 0, to: 0.5}, color: 'blue', id: 'hs'}}] },
        { say: "Now let b grow. e to the minus two b shrinks towards nought, so the volume tends to pi over two. An infinitely long solid, with a finite volume. Strange, but true.",
          t: "As $b \\to \\infty$, $V \\to \\frac\\pi2$.",
          do: [{animate: {id: 'hs', to: {shade: {to: 4.3}}, dur: 3}}, {math: 'V \\to \\frac\\pi2', id: 'h3'}, {box: 'h3'}], pause: 1.5 },
        { say: "Hyperbolic functions need one more step. Remember, cosh x is a half of e to the x plus e to the minus x. And sinh x is a half of e to the x minus e to the minus x.",
          t: "$\\cosh x = \\frac12(e^x + e^{-x})$, $\\sinh x = \\frac12(e^x - e^{-x})$.",
          do: [{clear: 'all'}, {math: '\\cosh x = \\tfrac12(e^x + e^{-x}),\\quad \\sinh x = \\tfrac12(e^x - e^{-x})', id: 'c1'}, {draw: [{fn: '(exp(x) + exp(-x))/2', domain: [0, 2], label: '$\\cosh x$'}, {fn: '(exp(x) - exp(-x))/2', domain: [0, 2], color: 'yellow', label: '$\\sinh x$'}]}] },
        { say: "To square them, use the double angle identities. Cosh squared x is a half, cosh two x plus one. And sinh squared x is a half, cosh two x minus one.",
          t: "$\\cosh^2x = \\frac12(\\cosh 2x + 1)$, $\\sinh^2x = \\frac12(\\cosh 2x - 1)$.",
          do: [{math: '\\cosh^2x = \\tfrac12(\\cosh 2x + 1)', id: 'c2'}, {math: '\\sinh^2x = \\tfrac12(\\cosh 2x - 1)', id: 'c3'}, {box: 'c3'}], pause: 1.2 },
        { say: "So why do they look like the trig ones with a sign changed? Osborn's rule: take a trig identity, and wherever two sines are multiplied, flip the sign. Sine squared becomes minus sinh squared.",
          do: [{text: "Osborn's rule: change the sign of every product of two sines.", tone: 'muted'}, {math: '\\sin^2x = \\tfrac12(1 - \\cos 2x) \\ \\to\\ -\\sinh^2x = \\tfrac12(1 - \\cosh 2x)', id: 'os'}] },
        { say: "Let's try one. The region bounded by y equals sinh x, the x axis and the line x equals l n three is rotated through two pi about the x axis. Find the exact volume.",
          t: "The region bounded by $y = \\sinh x$, the $x$-axis and $x = \\ln 3$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
          do: [{clear: 'all'}, {title: 'Example'}, {draw: [{fn: '(exp(x) - exp(-x))/2', domain: [0, 1.45], label: '$y=\\sinh x$'}, {shade: {fn: '(exp(x) - exp(-x))/2', to2: '0', from: 0, to: 1.0986}, color: 'blue'}, {seg: [[1.0986, 0], [1.0986, 1.3333]], color: 'muted', label: '$x=\\ln 3$'}]}] },
        { say: "First, square y and use the identity. Sinh squared x is a half, cosh two x minus one.",
          t: "First, $V = \\pi\\int_0^{\\ln 3}\\sinh^2x\\,dx = \\frac\\pi2\\int_0^{\\ln 3}(\\cosh 2x - 1)\\,dx$.",
          do: [{math: 'V = \\frac\\pi2\\int_0^{\\ln 3}(\\cosh 2x - 1)\\,dx', id: 'e1'}] },
        { say: "Next, integrate. Cosh two x gives a half sinh two x, and minus one gives minus x.",
          t: "Next, $\\frac\\pi2\\left[\\frac12\\sinh 2x - x\\right]_0^{\\ln 3}$.",
          do: [{math: '= \\frac\\pi2\\left[\\tfrac12\\sinh 2x - x\\right]_0^{\\ln 3}', id: 'e2'}] },
        { say: "Now we need sinh of two l n three. Two l n three is l n nine. And sinh of l n nine is a half of nine minus a ninth, which is forty ninths.",
          t: "$\\sinh(2\\ln 3) = \\sinh(\\ln 9) = \\frac12\\left(9 - \\frac19\\right) = \\frac{40}{9}$.",
          do: [{math: '\\sinh(\\ln 9) = \\tfrac12\\left(9 - \\tfrac19\\right) = \\tfrac{40}{9}', id: 'e3'}] },
        { say: "So the volume is pi over two, times twenty ninths minus l n three. Tidy that up: pi over eighteen, times twenty minus nine l n three.",
          t: "$V = \\frac\\pi2\\left(\\frac{20}{9} - \\ln 3\\right) = \\frac{\\pi}{18}(20 - 9\\ln 3)$.",
          do: [{math: 'V = \\frac\\pi2\\left(\\tfrac{20}{9} - \\ln 3\\right) = \\tfrac{\\pi}{18}(20 - 9\\ln 3)', id: 'e4'}, {box: 'e4'}], pause: 1.5 },
        { say: "There's another route. Write sinh squared as a quarter of e to the two x, minus two, plus e to the minus two x, and integrate each term. You get the same answer. Use whichever you find cleaner.",
          t: "Or: $\\sinh^2x = \\frac14\\left(e^{2x} - 2 + e^{-2x}\\right)$, term by term.",
          do: [{math: '\\sinh^2x = \\tfrac14\\left(e^{2x} - 2 + e^{-2x}\\right)', id: 'alt', note: 'term by term'}] },
        { say: "Your turn. The region under y equals cosh x, from x equals nought to x equals one, is rotated through two pi about the x axis. Show that the volume is pi over four, times two plus sinh two. Pause the video and try it.",
          t: "Your turn: the region under $y = \\cosh x$, $0 \\le x \\le 1$, is rotated through $2\\pi$ about the $x$-axis. Show that $V = \\frac\\pi4(2 + \\sinh 2)$.",
          do: [{clear: 'all'}, {draw: [{fn: '(exp(x) + exp(-x))/2', domain: [0, 1.35], label: '$y=\\cosh x$'}, {shade: {fn: '(exp(x) + exp(-x))/2', to2: '0', from: 0, to: 1}, color: 'blue'}]}, {try: 'Pause the video and try: rotate the region under $y = \\cosh x$, $0 \\le x \\le 1$, through $2\\pi$ about the $x$-axis. Show that $V = \\frac\\pi4(2 + \\sinh 2)$.', seconds: 35}] },
        { say: "Cosh squared is a half, cosh two x plus one. That integrates to a half sinh two x, plus x. Between nought and one, that's a half sinh two, plus one. Times pi over two gives pi over four, times two plus sinh two.",
          t: "$V = \\frac\\pi2\\left[\\frac12\\sinh 2x + x\\right]_0^1 = \\frac\\pi2\\left(\\frac12\\sinh 2 + 1\\right) = \\frac\\pi4(2 + \\sinh 2)$.",
          do: [{math: 'V = \\frac\\pi2\\left[\\tfrac12\\sinh 2x + x\\right]_0^1', id: 'y1'}, {answer: '$\\tfrac{\\pi}{4}(2 + \\sinh 2)$'}], pause: 1.5 },
        { say: "Watch out for this one. e to the x, squared, is not e to the x squared.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: '\\left(e^x\\right)^2 = e^{x^2}', id: 'bad'}, {strike: 'bad'}] },
        { say: "Squaring a power doubles the power. So e to the x, squared, is e to the two x. And e to the x squared can't even be integrated with the methods we have.",
          t: "$\\left(e^x\\right)^2 = e^{2x}$.",
          do: [{math: '\\left(e^x\\right)^2 = e^{2x}', id: 'good'}, {highlight: 'good'}] },
        { say: "So the takeaway. Square exponentials by doubling the power, and square hyperbolic functions with cosh two x.",
          do: [{text: '$(e^{kx})^2 = e^{2kx}$; $\\cosh^2x$ and $\\sinh^2x$ go through $\\cosh 2x$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Parametric curves about the x-axis', k: [2], layout: 'split',
      figure: { view: [-3.7, 3.7, -2.5, 2.5], axes: true, grid: false, equal: true },
      beats: [
        { say: "Some curves are easier to describe with a parameter. This ellipse is x equals three cos t, y equals two sine t. Watch it being drawn as t goes round.",
          t: "An ellipse: $x = 3\\cos t$, $y = 2\\sin t$.",
          do: [{title: 'Parametric curves: the $x$-axis'}, {draw: {param: ['3*cos(t)', '2*sin(t)'], t: [0, 0.05], id: 'el', color: 'pink'}}, {animate: {id: 'el', to: {t: [0, 6.2832]}, dur: 3}}] },
        { say: "Spin the top half about the x axis, and you get a rugby ball shape, called an ellipsoid. So what's its volume?",
          do: [{draw: [{shade: {fn: '2*sqrt(max(0, 1 - x^2/9))', to2: '0', from: -3, to: 3}, color: 'blue'}]}] },
        { say: "We still want pi times the integral of y squared, d x. But y and x are both given in terms of t. So we change the variable from x to t.",
          t: "We want $\\pi\\int y^2\\,dx$, but $x$ and $y$ are in terms of $t$.",
          do: [{math: 'V = \\pi\\int y^2\\,dx', id: 'p0'}] },
        { say: "By the chain rule, d x is d x by d t, times d t. It's the same substitution rule you've used before.",
          t: "$dx = \\frac{dx}{dt}\\,dt$.",
          do: [{math: 'dx = \\frac{dx}{dt}\\,dt', id: 'p1'}] },
        { say: "So the volume is pi times the integral of y squared, times d x by d t, d t. And the limits change to the values of t where the curve starts and stops.",
          t: "$V = \\pi\\int_{t_1}^{t_2} y^2\\frac{dx}{dt}\\,dt$, with limits in $t$.",
          do: [{math: 'V = \\pi\\int_{t_1}^{t_2} y^2\\,\\frac{dx}{dt}\\,dt', id: 'p2'}, {box: 'p2'}], pause: 1.5 },
        { say: "Let's find the ellipsoid. The region between the top half of the ellipse, for t from nought to pi, and the x axis, is rotated through two pi about the x axis.",
          t: "The region between $x = 3\\cos t$, $y = 2\\sin t$ ($0 \\le t \\le \\pi$) and the $x$-axis is rotated through $2\\pi$ about the $x$-axis.",
          do: [{clear: 'board'}, {title: 'Example'}, {math: 'x = 3\\cos t,\\ \\ y = 2\\sin t,\\ \\ 0 \\le t \\le \\pi', id: 'e0'}] },
        { say: "First, the pieces. y squared is four sine squared t. And d x by d t is minus three sine t.",
          t: "First, $y^2 = 4\\sin^2t$ and $\\frac{dx}{dt} = -3\\sin t$.",
          do: [{math: 'y^2 = 4\\sin^2t,\\quad \\frac{dx}{dt} = -3\\sin t', id: 'e1'}] },
        { say: "Next, the limits. x runs from minus three to three. x is minus three when t is pi, and x is three when t is nought. So the integral runs from pi to nought.",
          t: "Next, $x = -3$ at $t = \\pi$, and $x = 3$ at $t = 0$.",
          do: [{math: 'x = -3 \\Rightarrow t = \\pi,\\quad x = 3 \\Rightarrow t = 0', id: 'e2'}, {draw: [{point: [-3, 0], label: '$t=\\pi$', anchor: 'nw'}, {point: [3, 0], label: '$t=0$', anchor: 'ne'}]}] },
        { say: "Put it together: pi times the integral from pi to nought, of four sine squared t times minus three sine t.",
          t: "$V = \\pi\\int_\\pi^0 4\\sin^2t\\,(-3\\sin t)\\,dt$.",
          do: [{math: 'V = \\pi\\int_\\pi^0 4\\sin^2t\\,(-3\\sin t)\\,dt', id: 'e3'}] },
        { say: "Swapping the limits flips the sign, and that cancels the minus. So it's twelve pi times the integral from nought to pi of sine cubed t.",
          t: "$= 12\\pi\\int_0^\\pi \\sin^3t\\,dt$.",
          do: [{replace: 'e3', math: 'V = 12\\pi\\int_0^\\pi \\sin^3t\\,dt'}] },
        { say: "For sine cubed, write it as sine t times one minus cos squared t. That's a reverse chain rule, and from nought to pi it comes to four thirds.",
          t: "$\\int_0^\\pi \\sin t(1 - \\cos^2t)\\,dt = \\left[-\\cos t + \\frac13\\cos^3t\\right]_0^\\pi = \\frac43$.",
          do: [{math: '\\int_0^\\pi \\sin t\\,(1 - \\cos^2t)\\,dt = \\left[-\\cos t + \\tfrac13\\cos^3t\\right]_0^\\pi = \\tfrac43', id: 'e4'}] },
        { say: "So the volume is twelve pi times four thirds, which is sixteen pi. And that matches the ellipsoid formula, four thirds pi times three times two times two. Lovely.",
          t: "$V = 12\\pi \\cdot \\frac43 = 16\\pi$, matching $\\frac43\\pi(3)(2)(2)$.",
          do: [{math: 'V = 16\\pi', id: 'e5', note: '$\\tfrac43\\pi(3)(2)(2)$'}, {box: 'e5'}], pause: 1.5 },
        { say: "Notice what that minus sign was telling us. As t goes from nought to pi, x goes backwards, from three to minus three. Put the limits in the right order, and the sign sorts itself out.",
          do: [{text: 'Limits in the right order fix the sign of $\\frac{dx}{dt}$.', tone: 'muted'}, {draw: [{param: ['3*cos(t)', '2*sin(t)'], t: [0, 0.05], color: 'yellow', id: 'tr'}, {vector: [[2.4, -0.7], [-2.4, -0.7]], color: 'yellow', id: 'xb'}, {label: [0, -1.15], text: '$x$ goes from $3$ to $-3$', color: 'yellow'}]}, {animate: {id: 'tr', to: {t: [0, 3.1416]}, dur: 2.5}}] },
        { say: "Your turn. A curve has x equals tan t, y equals cos t, for t from nought to pi over four. The region under it is rotated through two pi about the x axis. Find the exact volume. Pause the video and try it.",
          t: "Your turn: $x = \\tan t$, $y = \\cos t$, $0 \\le t \\le \\frac\\pi4$. The region under it is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
          do: [{clear: 'all'}, {draw: [{param: ['tan(t)', 'cos(t)'], t: [0, 0.7854], label: '$x=\\tan t,\\ y=\\cos t$'}, {shade: {fn: '1/sqrt(1 + x^2)', to2: '0', from: 0, to: 1}, color: 'blue'}]}, {try: 'Pause the video and try: $x = \\tan t$, $y = \\cos t$, $0 \\le t \\le \\frac\\pi4$. Rotate the region under it through $2\\pi$ about the $x$-axis. Find the exact volume.', seconds: 30}] },
        { say: "y squared is cos squared t, and d x by d t is sec squared t. They multiply to one! So the volume is pi times the integral from nought to pi over four of one, d t. That's pi squared over four.",
          t: "$\\cos^2t\\sec^2t = 1$, so $V = \\pi\\int_0^{\\pi/4}1\\,dt = \\frac{\\pi^2}{4}$.",
          do: [{math: 'V = \\pi\\int_0^{\\pi/4}\\cos^2t\\,\\sec^2t\\,dt = \\pi\\int_0^{\\pi/4}1\\,dt', id: 'y1'}, {answer: '$\\tfrac{\\pi^2}{4}$'}], pause: 1.5 },
        { say: "The usual slip is keeping the x limits. In the ellipse, that would mean minus three to three, put straight into an integral in t.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: '\\pi\\int_{-3}^{3} 4\\sin^2t\\,(-3\\sin t)\\,dt', id: 'bad'}, {strike: 'bad'}, {draw: [{param: ['3*cos(t)', '2*sin(t)'], t: [0, 3.1416], color: 'pink'}, {point: [-3, 0], label: '$t=\\pi$', anchor: 'nw'}, {point: [3, 0], label: '$t=0$', anchor: 'ne'}]}] },
        { say: "The integral is in t now, so its limits must be values of t. Find the t at each end of the curve.",
          do: [{math: '\\pi\\int_{\\pi}^{0} 4\\sin^2t\\,(-3\\sin t)\\,dt', id: 'good'}, {highlight: 'good'}] },
        { say: "So the takeaway. About the x axis, the volume is pi times the integral of y squared times d x by d t, with limits in t.",
          t: "About the $x$-axis, $V = \\pi\\int y^2\\frac{dx}{dt}\\,dt$, limits in $t$.",
          do: [{text: 'About the $x$-axis: $V = \\pi\\int y^2\\frac{dx}{dt}\\,dt$, with limits in $t$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Parametric curves about the y-axis', k: [3], layout: 'split',
      figure: { view: [-2.3, 3.0, -1.5, 1.5], axes: true, grid: false, equal: true },
      beats: [
        { say: "Here's a shape you might have seen at a power station: a cooling tower. Its sides are a hyperbola spun about an upright axis. The shape is strong, and, surprisingly, it can be built from straight beams.",
          do: [{title: 'Parametric curves: the $y$-axis'}, {draw: [{param: ['1/cos(t)', 'tan(t)'], t: [-0.7854, 0.7854], color: 'muted', id: 'p1'}, {param: ['-1/cos(t)', 'tan(t)'], t: [-0.7854, 0.7854], color: 'muted', id: 'p2'}, {seg: [[1.4142, -1], [0, 1]], color: 'yellow', id: 'p3'}, {seg: [[0, -1], [1.4142, 1]], color: 'yellow', id: 'p4'}, {seg: [[-1.4142, -1], [0, 1]], color: 'yellow', id: 'p5'}, {seg: [[0, -1], [-1.4142, 1]], color: 'yellow', id: 'p6'}]}] },
        { say: "Here's the hyperbola: x equals sec t, y equals tan t. Spin it about the y axis, and watch the tower appear.",
          t: "The hyperbola $x = \\sec t$, $y = \\tan t$, spun about the $y$-axis.",
          do: [{fade: 'p1'}, {fade: 'p2'}, {fade: 'p3'}, {fade: 'p4'}, {fade: 'p5'}, {fade: 'p6'}, {draw: [{param: ['1/cos(t)', 'tan(t)'], t: [-0.7854, 0.7854], id: 'hy'}, {label: [1.5, -1.65], text: '$x=\\sec t,\\ y=\\tan t$'}]}, {draw: {param: ['k/cos(t)', 'tan(t)'], t: [-0.7854, 0.7854], params: {k: 1}, id: 'spin', color: 'pink'}}, {animate: {id: 'spin', to: {params: {k: -1}}, dur: 2.5}}, {draw: [{param: ['1.4142*cos(t)', '1 + 0.12*sin(t)'], t: [0, 6.2832], color: 'muted'}, {param: ['1.4142*cos(t)', '-1 + 0.12*sin(t)'], t: [0, 6.2832], color: 'muted'}, {param: ['cos(t)', '0.1*sin(t)'], t: [0, 6.2832], color: 'muted'}]}] },
        { say: "About the y axis, we need pi times the integral of x squared, d y. And just as before, d y becomes d y by d t, times d t.",
          t: "$V = \\pi\\int x^2\\,dy$ and $dy = \\frac{dy}{dt}\\,dt$.",
          do: [{math: 'V = \\pi\\int_{t_1}^{t_2} x^2\\,\\frac{dy}{dt}\\,dt', id: 'f'}, {box: 'f'}], pause: 1.5 },
        { say: "So the pattern's the same each time: the radius squared, times the rate of change of whatever you're slicing along.",
          do: [{table: [['About', 'Volume'], ['the $x$-axis', '$\\pi\\int y^2\\,\\frac{dx}{dt}\\,dt$'], ['the $y$-axis', '$\\pi\\int x^2\\,\\frac{dy}{dt}\\,dt$']]}] },
        { say: "Let's find the volume inside the tower, between y equals minus one and y equals one.",
          t: "Find the volume inside the tower between $y = -1$ and $y = 1$.",
          do: [{clear: 'board'}, {title: 'Example'}, {math: 'x = \\sec t,\\ \\ y = \\tan t,\\ \\ -1 \\le y \\le 1', id: 'e0'}, {highlight: 'hy'}] },
        { say: "First, the limits. y is tan t, so y equals minus one gives t equals minus pi over four, and y equals one gives t equals pi over four.",
          t: "First, $y = \\tan t$: $y = \\pm1$ gives $t = \\pm\\frac\\pi4$.",
          do: [{math: 'y = \\pm1 \\Rightarrow t = \\pm\\tfrac\\pi4', id: 'e1'}] },
        { say: "Next, the pieces. x squared is sec squared t. And d y by d t is also sec squared t. So the integrand is sec to the four t.",
          t: "Next, $x^2 = \\sec^2t$ and $\\frac{dy}{dt} = \\sec^2t$.",
          do: [{math: 'V = \\pi\\int_{-\\pi/4}^{\\pi/4} \\sec^2t\\cdot\\sec^2t\\,dt', id: 'e2'}] },
        { say: "So how do we integrate sec to the four? Split off one sec squared, and write the other one as one plus tan squared. Then it's a reverse chain rule, because sec squared is the derivative of tan.",
          t: "$\\sec^4t = \\sec^2t\\,(1 + \\tan^2t)$.",
          do: [{math: '\\sec^4t = \\sec^2t\\,(1 + \\tan^2t)', id: 'e3'}] },
        { say: "That integrates to tan t, plus a third tan cubed t.",
          t: "$V = \\pi\\left[\\tan t + \\frac13\\tan^3t\\right]_{-\\pi/4}^{\\pi/4}$.",
          do: [{math: 'V = \\pi\\left[\\tan t + \\tfrac13\\tan^3t\\right]_{-\\pi/4}^{\\pi/4}', id: 'e4'}] },
        { say: "At pi over four, that's one and a third. At minus pi over four, it's minus one and a third. Subtract, and we get eight thirds. So the volume is eight pi over three.",
          t: "$= \\pi\\left(\\frac43 + \\frac43\\right) = \\frac{8\\pi}{3}$.",
          do: [{math: '= \\pi\\left(\\tfrac43 + \\tfrac43\\right) = \\tfrac{8\\pi}{3}', id: 'e5'}, {box: 'e5'}], pause: 1.5 },
        { say: "Let's check it the Cartesian way. Sec squared minus tan squared is one, so x squared is one plus y squared. And pi times the integral from minus one to one of one plus y squared is pi times two and two thirds. Eight pi over three again.",
          t: "Check: $x^2 = 1 + y^2$, and $\\pi\\int_{-1}^1 (1 + y^2)\\,dy = \\frac{8\\pi}{3}$.",
          do: [{math: 'x^2 = 1 + y^2: \\ \\ \\pi\\int_{-1}^{1}(1 + y^2)\\,dy = \\tfrac{8\\pi}{3}', id: 'ck'}] },
        { say: "Your turn. A curve has x equals e to the t, y equals t squared, for t from nought to one. The region between the curve, the y axis, the x axis and the line y equals one is rotated through two pi about the y axis. Find the exact volume. Pause the video and try it.",
          t: "Your turn: $x = e^t$, $y = t^2$, $0 \\le t \\le 1$. The region between the curve, the $y$-axis, the $x$-axis and $y = 1$ is rotated through $2\\pi$ about the $y$-axis. Find the exact volume.",
          do: [{clear: 'all'}, {draw: [{param: ['exp(t)', 't^2'], t: [0, 1]}, {seg: [[0, 1], [2.718, 1]], color: 'muted'}, {label: [1.4, -0.75], text: '$x=e^t,\\ y=t^2$'}]}, {try: 'Pause the video and try: $x = e^t$, $y = t^2$, $0 \\le t \\le 1$. Rotate the region between the curve, the axes and $y = 1$ through $2\\pi$ about the $y$-axis. Find the exact volume.', seconds: 40}] },
        { say: "x squared is e to the two t, and d y by d t is two t. So the volume is pi times the integral of two t e to the two t, from nought to one. By parts, that's t e to the two t, minus a half e to the two t. It comes to pi over two, times e squared plus one.",
          t: "$V = \\pi\\int_0^1 2te^{2t}\\,dt = \\pi\\left[te^{2t} - \\frac12e^{2t}\\right]_0^1 = \\frac\\pi2(e^2 + 1)$.",
          do: [{math: 'V = \\pi\\int_0^1 2t\\,e^{2t}\\,dt = \\pi\\left[te^{2t} - \\tfrac12e^{2t}\\right]_0^1', id: 'y1'}, {answer: '$\\tfrac{\\pi}{2}(e^2 + 1)$'}], pause: 1.5 },
        { say: "A common slip here is reaching for d x by d t, out of habit from the x axis.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: '\\pi\\int x^2\\,\\frac{dx}{dt}\\,dt', id: 'bad'}, {strike: 'bad'}, {draw: [{param: ['1/cos(t)', 'tan(t)'], t: [-0.7854, 0.7854]}, {param: ['-1/cos(t)', 'tan(t)'], t: [-0.7854, 0.7854], color: 'muted', dashed: true}]}] },
        { say: "About the y axis, the slices are stacked along y. So it's d y by d t that goes with x squared.",
          do: [{math: '\\pi\\int x^2\\,\\frac{dy}{dt}\\,dt', id: 'good'}, {highlight: 'good'}, {draw: [{rect: [[-1.166, -0.65], 2.332, 0.1], fill: true, color: 'yellow'}, {rect: [[-1, -0.05], 2, 0.1], fill: true, color: 'yellow'}, {rect: [[-1.166, 0.55], 2.332, 0.1], fill: true, color: 'yellow'}, {vector: [[2, -1.2], [2, 1.2]], color: 'pink', label: '$y$', anchor: 'e'}]}] },
        { say: "So the takeaway. About the y axis, use pi times the integral of x squared times d y by d t, with limits in t.",
          t: "About the $y$-axis, $V = \\pi\\int x^2\\frac{dy}{dt}\\,dt$, limits in $t$.",
          do: [{text: 'About the $y$-axis: $V = \\pi\\int x^2\\frac{dy}{dt}\\,dt$, with limits in $t$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Regions between curves', k: [4], layout: 'split',
      figure: { view: [-1.8, 1.8, -4.3, 4.3], axes: true, grid: false, equal: true },
      beats: [
        { say: "How much dough is in a ring doughnut? Mathematicians call that shape a torus. It's what you get when you spin a circle about an axis that doesn't cross it.",
          do: [{title: 'Regions between curves'}, {draw: [{...C(0, 3, 1, 'muted'), id: 'p1'}, {...C(0, -3, 1, 'muted'), id: 'p2'}, {vector: [[-1.6, 0], [1.6, 0]], color: 'yellow', id: 'p3'}]}] },
        { say: "Take the circle x squared plus, y minus three all squared, equals one. Its centre is three above the x axis, and its radius is one. Now spin it about the x axis.",
          t: "The circle $x^2 + (y - 3)^2 = 1$: centre $(0, 3)$, radius $1$.",
          do: [{fade: 'p1'}, {fade: 'p2'}, {fade: 'p3'}, {draw: [C(0, 3, 1, 'blue'), {shade: {fn: '3 + sqrt(max(0, 1 - x^2))', to2: '3 - sqrt(max(0, 1 - x^2))', from: -1, to: 1}, color: 'blue'}]}, {draw: {param: ['cos(t)', 'k*(3 + sin(t))'], t: [0, 6.2832], params: {k: 1}, id: 'spin', color: 'pink'}}, {animate: {id: 'spin', to: {params: {k: -1}}, dur: 2.5}}] },
        { say: "The inside of the circle lies between two curves. The top half is y equals three plus root one minus x squared. The bottom half is three minus root one minus x squared.",
          t: "Top: $y = 3 + \\sqrt{1 - x^2}$. Bottom: $y = 3 - \\sqrt{1 - x^2}$.",
          do: [{math: 'y_{\\text{out}} = 3 + \\sqrt{1 - x^2},\\quad y_{\\text{in}} = 3 - \\sqrt{1 - x^2}', id: 'r1'}] },
        { say: "Each slice is a washer. The outer edge comes from the top half, and the hole comes from the bottom half.",
          do: [{draw: [{rect: [[0.3, 2.046], 0.1, 1.908], fill: true, color: 'yellow'}, {rect: [[0.3, -3.954], 0.1, 1.908], fill: true, color: 'yellow'}]}] },
        { say: "So the volume is pi times the integral of the outer y squared, minus the inner y squared.",
          t: "$V = \\pi\\int_{-1}^{1}\\left(y_{\\text{out}}^2 - y_{\\text{in}}^2\\right)dx$.",
          do: [{math: 'V = \\pi\\int_{-1}^{1}\\left(y_{\\text{out}}^2 - y_{\\text{in}}^2\\right)dx', id: 'r2'}, {box: 'r2'}], pause: 1.2 },
        { say: "Here's a lovely shortcut. Outer squared minus inner squared is a difference of two squares. With s for the root, three plus s, squared, minus three minus s, squared, is just twelve s.",
          t: "With $s = \\sqrt{1 - x^2}$: $(3 + s)^2 - (3 - s)^2 = 12s$.",
          do: [{math: '(3 + s)^2 - (3 - s)^2 = 12s', id: 'r3'}] },
        { say: "So the volume is pi times the integral from minus one to one of twelve root one minus x squared.",
          t: "$V = 12\\pi\\int_{-1}^{1}\\sqrt{1 - x^2}\\,dx$.",
          do: [{replace: 'r2', math: 'V = 12\\pi\\int_{-1}^{1}\\sqrt{1 - x^2}\\,dx'}] },
        { say: "And here's the clever bit. The integral of root one minus x squared, from minus one to one, is the area under a semicircle of radius one. That's pi over two. No integrating needed.",
          t: "$\\int_{-1}^1\\sqrt{1 - x^2}\\,dx$ is a semicircle's area, $\\frac\\pi2$.",
          do: [{clear: 'figure'}, {draw: [{fn: 'sqrt(max(0, 1 - x^2))', domain: [-1, 1], label: '$y=\\sqrt{1-x^2}$'}, {shade: {fn: 'sqrt(max(0, 1 - x^2))', to2: '0', from: -1, to: 1}, color: 'green'}]}, {math: '\\int_{-1}^{1}\\sqrt{1 - x^2}\\,dx = \\tfrac\\pi2', id: 'r4'}] },
        { say: "So the volume is twelve pi times pi over two, which is six pi squared. About fifty nine cubic units.",
          t: "$V = 12\\pi \\cdot \\frac\\pi2 = 6\\pi^2 \\approx 59.2$.",
          do: [{math: 'V = 12\\pi\\cdot\\tfrac\\pi2 = 6\\pi^2 \\approx 59.2', id: 'r5'}, {box: 'r5'}], pause: 1.5 },
        { say: "Does that make sense? Here's a check. The circle's area is pi, and its centre travels round a circle of radius three, a distance of six pi. Pi times six pi is six pi squared. It agrees.",
          t: "Check: area $\\pi$ times the distance the centre travels, $6\\pi$, is $6\\pi^2$.",
          do: [{text: 'Check: area $\\pi$ times the distance the centre travels, $2\\pi(3)$, is $6\\pi^2$.', tone: 'muted'}, {clear: 'figure'}, {draw: [{...C(0, 3, 1, 'blue'), id: 'cc'}, {point: [0, 3], color: 'yellow'}, {seg: [[0, 0], [0, 3]], color: 'yellow', dashed: true}, {label: [0.15, 1.5], text: '$3$', anchor: 'e', color: 'yellow'}, {...C(0, -3, 1, 'muted'), dashed: true}]}] },
        { say: "When you model a real ring or pipe this way, criticise the model too. A real doughnut's cross section isn't a perfect circle, and it isn't the same all the way round.",
          do: [{text: 'Model: a real cross-section is not a perfect circle.', tone: 'muted'}, {draw: {param: ['1.15*cos(t)', '3 + 0.8*sin(t) + 0.12*cos(2*t)'], t: [0, 6.2832], color: 'pink', dashed: true}}] },
        { say: "Your turn. The region bounded by y equals cos x, y equals sine x, and the y axis is rotated through two pi about the x axis. Find the exact volume. Pause the video and try it.",
          t: "Your turn: the region bounded by $y = \\cos x$, $y = \\sin x$ and the $y$-axis is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
          do: [{clear: 'all'}, {draw: [{fn: 'cos(x)', domain: [0, 1.7], label: '$y=\\cos x$'}, {fn: 'sin(x)', domain: [0, 1.7], color: 'yellow', label: '$y=\\sin x$'}, {shade: {fn: 'cos(x)', to2: 'sin(x)', from: 0, to: 0.7854}, color: 'blue'}]}, {try: 'Pause the video and try: the region bounded by $y = \\cos x$, $y = \\sin x$ and the $y$-axis is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.', seconds: 35}] },
        { say: "They meet where tan x is one, at pi over four, and cos is on top. Cos squared minus sine squared is cos two x, which integrates to a half sine two x. From nought to pi over four that's a half. So the volume is pi over two.",
          t: "They meet at $x = \\frac\\pi4$. $V = \\pi\\int_0^{\\pi/4}(\\cos^2x - \\sin^2x)\\,dx = \\pi\\int_0^{\\pi/4}\\cos 2x\\,dx = \\frac\\pi2$.",
          do: [{math: 'V = \\pi\\int_0^{\\pi/4}\\left(\\cos^2x - \\sin^2x\\right)dx = \\pi\\int_0^{\\pi/4}\\cos 2x\\,dx', id: 'y1'}, {answer: '$\\tfrac{\\pi}{2}$'}], pause: 1.5 },
        { say: "And the trap, once more. For the doughnut, subtracting first gives the gap, two root one minus x squared, and squaring that.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: '\\pi\\int_{-1}^{1}\\left(2\\sqrt{1 - x^2}\\right)^2dx', id: 'bad'}, {strike: 'bad'}, {draw: [C(0, 3, 1, 'blue'), {shade: {fn: '3 + sqrt(max(0, 1 - x^2))', to2: '3 - sqrt(max(0, 1 - x^2))', from: -1, to: 1}, color: 'blue'}]}] },
        { say: "That spins the gap down onto the axis, making a solid with no hole, of volume sixteen pi over three. Square each radius first, then subtract.",
          t: "That gives $\\frac{16\\pi}{3}$, a solid with no hole.",
          do: [{math: '\\pi\\int_{-1}^{1}\\left(y_{\\text{out}}^2 - y_{\\text{in}}^2\\right)dx', id: 'good'}, {highlight: 'good'}, {draw: [{fn: '2*sqrt(max(0, 1 - x^2))', domain: [-1, 1], color: 'pink'}, {shade: {fn: '2*sqrt(max(0, 1 - x^2))', to2: '0', from: -1, to: 1}, color: 'pink'}, {fn: '-2*sqrt(max(0, 1 - x^2))', domain: [-1, 1], color: 'pink', dashed: true}]}] },
        { say: "So the takeaway. For a region between curves, the volume is the outer volume minus the inner volume. Look for shortcuts like the difference of two squares.",
          do: [{text: 'Between curves: $V = \\pi\\int(y_{\\text{out}}^2 - y_{\\text{in}}^2)\\,dx$, outer minus inner.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] }
  ] };
})();
