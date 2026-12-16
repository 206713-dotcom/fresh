/* Elements lecture: Reducible differential equations (Pearson Edexcel 9FM0, Further Pure 1 · Ch 9). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-reducible",
 "viz": [
  "plot",
  {
   "x": [
    0.3,
    3
   ],
   "y": [
    -2,
    4
   ],
   "sx": 0.5,
   "sy": 1,
   "field": "(y+x)/x",
   "sol": [
    1,
    0
   ]
  }
 ],
 "hook": "So today, we're going to tackle differential equations that don't fit any method you know, at least not at first. And by the end, you'll be able to use a given substitution to turn them into a type you can solve. Think of it like finding the right key for a lock. The equation looks impossible, but the right change of variable makes it separable, linear, or one with constant coefficients. The exam always tells you which substitution to use. Your job is to carry it through carefully.",
 "ideas": [
  "Let's start with equations where d y by d x depends only on y over x, like x plus y, over x. Substitute y equals v x, where v is a new function of x. Here's the key step: by the product rule, d y by d x is v plus x d v by d x. Put that in, and the v on its own often cancels. What's left separates, with v on one side and x on the other.",
  "Next, Bernoulli equations: d y by d x plus P y equals Q y to the n. That power of y spoils the integrating factor method. So substitute z equals y to the power one minus n. Divide the whole equation by y to the n, and the equation in z turns out to be linear. Then use an integrating factor, as usual. Be careful with the chain rule when you find d z by d x.",
  "Now a second order type: a x squared y double dash, plus b x y dash, plus c y, equals f of x. The powers of x match the order of each derivative, and that's the clue. Substitute x equals e to the u. Then x d y by d x becomes d y by d u, and x squared times the second derivative becomes the second derivative in u, minus the first. The x's vanish, leaving constant coefficients.",
  "However you get there, finish properly. Solve the new equation, then substitute back to get the answer in x and y. With y equals v x, replace v by y over x. With x equals e to the u, e to the u is x, and u is l n x. An answer left in v or u won't get full marks."
 ],
 "trap": "Differentiate the substitution with the product rule: the derivative of v x is v plus x d v by d x, not just x d v by d x.",
 "examples": [
  {
   "q": "Use $y = vx$ to find the general solution of $\\dfrac{dy}{dx} = \\dfrac{x^2 + y^2}{xy}$, for $x > 0$.",
   "steps": [
    "v + x\\dfrac{dv}{dx} = \\dfrac{1 + v^2}{v} = \\dfrac1v + v",
    "x\\dfrac{dv}{dx} = \\dfrac1v \\Rightarrow \\int v\\,dv = \\int \\dfrac1x\\,dx",
    "\\tfrac12v^2 = \\ln x + c",
    "y^2 = 2x^2(\\ln x + c)"
   ],
   "a": "y^2 = 2x^2(\\ln x + c)",
   "say": [
    "Substitute: the left side is v plus x d v by d x, and the right side divides through by x squared.",
    "The v's cancel, so separate the variables.",
    "Integrate both sides.",
    "Replace v by y over x, and tidy up."
   ]
  },
  {
   "q": "Use $z = y^{-1}$ to solve $\\dfrac{dy}{dx} + \\dfrac yx = xy^2$, for $x > 0$.",
   "steps": [
    "\\dfrac{dz}{dx} = -y^{-2}\\dfrac{dy}{dx}",
    "\\text{Divide by } y^2: \\ -\\dfrac{dz}{dx} + \\dfrac zx = x \\Rightarrow \\dfrac{dz}{dx} - \\dfrac zx = -x",
    "\\text{Integrating factor } \\tfrac1x: \\ \\dfrac{d}{dx}\\left(\\dfrac zx\\right) = -1 \\Rightarrow z = -x^2 + cx",
    "y = \\dfrac{1}{cx - x^2}"
   ],
   "a": "y = \\dfrac{1}{cx - x^2}",
   "say": [
    "Differentiate the substitution with the chain rule.",
    "Divide the equation by y squared, and replace each part with z. It's linear now.",
    "The integrating factor is one over x. Integrate, and multiply by x.",
    "Finally, y is one over z."
   ]
  },
  {
   "q": "Use $x = e^u$ to find the general solution of $x^2\\dfrac{d^2y}{dx^2} - 2x\\dfrac{dy}{dx} + 2y = x^3$.",
   "steps": [
    "x\\dfrac{dy}{dx} = \\dfrac{dy}{du},\\quad x^2\\dfrac{d^2y}{dx^2} = \\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}",
    "\\dfrac{d^2y}{du^2} - 3\\dfrac{dy}{du} + 2y = e^{3u}",
    "\\text{CF } Ae^u + Be^{2u};\\quad \\text{try } \\lambda e^{3u}: \\ 2\\lambda = 1 \\Rightarrow \\lambda = \\tfrac12",
    "y = Ax + Bx^2 + \\tfrac12x^3"
   ],
   "a": "y = Ax + Bx^2 + \\tfrac12x^3",
   "say": [
    "Use the standard results for x equals e to the u.",
    "Substitute, and the right side x cubed becomes e to the three u.",
    "The auxiliary equation has roots one and two. Try lambda e to the three u: lambda is a half.",
    "Swap e to the u back to x."
   ]
  },
  {
   "q": "Use $x = e^u$ to solve $x^2y'' + xy' - y = 0$.",
   "steps": [
    "x\\dfrac{dy}{dx} = \\dfrac{dy}{du},\\quad x^2\\dfrac{d^2y}{dx^2} = \\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}",
    "\\dfrac{d^2y}{du^2} - y = 0",
    "y = Ae^u + Be^{-u} = Ax + \\dfrac Bx"
   ],
   "a": "y = Ax + \\dfrac Bx"
  },
  {
   "q": "Use $z = y^{-1}$ to solve $\\dfrac{dy}{dx} + y = y^2$.",
   "steps": [
    "\\dfrac{dz}{dx} = -y^{-2}\\dfrac{dy}{dx}",
    "\\text{Divide by } y^2: \\ -\\dfrac{dz}{dx} + z = 1",
    "\\dfrac{dz}{dx} - z = -1 \\Rightarrow z = 1 + ce^x",
    "y = \\dfrac{1}{1 + ce^x}"
   ],
   "a": "y = \\dfrac{1}{1 + ce^x}"
  },
  {
   "q": "Use $y = vx$ to solve $\\dfrac{dy}{dx} = \\dfrac{x + y}{x}$.",
   "steps": [
    "v + x\\dfrac{dv}{dx} = 1 + v",
    "\\dfrac{dv}{dx} = \\dfrac1x \\Rightarrow v = \\ln x + c",
    "y = x\\ln x + cx"
   ],
   "a": "y = x\\ln x + cx"
  }
 ]
});

/* The lesson's own video, in short parts (one syllabus point each), written by hand. */
(function () {
  const R = String.raw;
  /* slope field of dy/dx = v + v^2 with v = y/x: short segments at grid points */
  const field = [];
  for (let i = 1; i <= 6; i++) for (let j = -2; j <= 7; j++) {
    const x = i * 0.5, y = j * 0.5, v = y / x, m = v + v * v, n = Math.hypot(1, m), L = 0.13;
    field.push({seg: [[+(x - L / n).toFixed(3), +(y - L * m / n).toFixed(3)], [+(x + L / n).toFixed(3), +(y + L * m / n).toFixed(3)]], color: 'muted'});
  }
  EL.lec.specs['fp1-reducible'].video = { asks: 2, scenes: [
    { part: 'Homogeneous equations: y = vx', k: [0, 3],
      layout: 'split', figure: { view: [-0.2, 3.3, -1.3, 4], axes: true, equal: true },
      beats: [
        { say: "So today, we're going to turn differential equations we can't solve into ones we can, using a substitution. And by the end, you'll be able to use y equals v x, z equals y to a power, and x equals e to the u, and get back to an answer in x and y.",
          do: [{title: 'The substitution $y = vx$'}] },
        { say: "Here's one to start. d y by d x equals x y plus y squared, over x squared. Can we separate the variables? No. Is it linear? No, there's a y squared. So we're stuck. Or are we?",
          t: "$\\dfrac{dy}{dx} = \\dfrac{xy + y^2}{x^2}$: not separable, not linear.",
          do: [{math: R`\frac{dy}{dx} = \frac{xy + y^2}{x^2}`, id: 'q'}] },
        { say: "Look closely. Every term, top and bottom, has degree two. So divide everything by x squared. The right side becomes y over x, plus y over x, squared.",
          t: "Divide by $x^2$: $\\dfrac{dy}{dx} = \\dfrac yx + \\left(\\dfrac yx\\right)^2$.",
          do: [{math: R`\frac{dy}{dx} = \frac yx + \left(\frac yx\right)^2`, id: 'q2'}] },
        { say: "So the gradient depends only on y over x. That's called a homogeneous equation. And here's what it looks like. At each point, a little line shows the gradient there.",
          do: [{draw: field}] },
        { say: "Now pick any line through the origin. All along it, y over x is the same, so every gradient on it is the same. Look: the little lines on it all point the same way.",
          do: [{draw: [{line: [[0, 0], [3, 1.5]], dashed: true, color: 'yellow', id: 'ray', label: '$\\frac yx = \\frac12$'}]}] },
        { say: "So y over x is the natural thing to work with. Let's give it a name, v. Then y equals v x, where v is a new function of x.",
          t: "Let $v = \\frac yx$, so $y = vx$.",
          do: [{clear: 'board'}, {title: 'The substitution'}, {math: R`y = vx`, id: 's'}] },
        { say: "Now the key step. What's d y by d x? v depends on x, so we need the product rule. d y by d x is v times one, plus x times d v by d x.",
          t: "$\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}$ by the product rule.",
          do: [{math: R`\frac{dy}{dx} = v + x\frac{dv}{dx}`, id: 'pr'}, {box: 'pr'}], pause: 1.4 },
        { say: "Substitute both sides. On the left, v plus x d v by d x. On the right, v plus v squared.",
          t: "$v + x\\frac{dv}{dx} = v + v^2$.",
          do: [{math: R`v + x\frac{dv}{dx} = v + v^2`, id: 'w1'}] },
        { say: "The v's cancel. x d v by d x equals v squared. And now the variables separate.",
          t: "$x\\frac{dv}{dx} = v^2$.",
          do: [{replace: 'w1', math: R`x\frac{dv}{dx} = v^2 \;\Rightarrow\; \int \frac{1}{v^2}\,dv = \int\frac1x\,dx`}] },
        { say: "Integrate both sides. Minus one over v equals ln x plus c.",
          t: "$-\\frac1v = \\ln x + c$.",
          do: [{math: R`-\frac1v = \ln x + c`, id: 'w2'}] },
        { say: "Now don't stop. The question was about y, so substitute back. v is y over x, so minus x over y equals ln x plus c. So y equals minus x over ln x plus c.",
          t: "$-\\frac xy = \\ln x + c$, so $y = -\\dfrac{x}{\\ln x + c}$.",
          do: [{math: R`y = -\frac{x}{\ln x + c}`, id: 'w3'}, {box: 'w3'}], pause: 1.4 },
        { say: "Suppose y is one when x is one. Then minus one over c is one, so c is minus one. The solution is y equals x over one minus ln x.",
          t: "$y(1) = 1$: $c = -1$, so $y = \\dfrac{x}{1 - \\ln x}$.",
          do: [{math: R`y = \frac{x}{1 - \ln x}`, id: 'w4'}, {box: 'w4'}] },
        { say: "And here it is, drawn through the field. See how it follows every little line? That's what solving a differential equation means.",
          do: [{draw: [{fn: 'x/(1 - ln(x))', domain: [0.25, 1.98], color: 'blue', id: 'sol'}, {point: [1, 1], label: '$(1, 1)$', anchor: 'se'}]}], pause: 1 },
        { say: "Your turn. Pause the video and try this.",
          do: [{try: 'Pause the video and try: use $y = vx$ to show that the general solution of $\\dfrac{dy}{dx} = \\dfrac{x^2 + 3y^2}{2xy}$ is $y^2 = Ax^3 - x^2$.', seconds: 60}] },
        { say: "You get v plus x d v by d x equals one plus three v squared, over two v. So x d v by d x is one plus v squared over two v. Separate: two v over one plus v squared, d v, equals d x over x. Integrate: ln of one plus v squared is ln x plus c, so one plus v squared is A x. Put v equals y over x and multiply by x squared: y squared equals A x cubed minus x squared.",
          t: "$x\\frac{dv}{dx} = \\frac{1 + v^2}{2v}$, so $\\ln(1 + v^2) = \\ln x + c$, $1 + v^2 = Ax$, and $y^2 = Ax^3 - x^2$.",
          do: [{answer: '$1 + v^2 = Ax$, so $x^2 + y^2 = Ax^3$: $y^2 = Ax^3 - x^2$'}], pause: 1.4 },
        { say: "The big mistake: writing d y by d x equals d v by d x, or x d v by d x. Forgetting the product rule. y is v times x, and both parts change.",
          t: "Not $\\frac{dy}{dx} = x\\frac{dv}{dx}$: it is $v + x\\frac{dv}{dx}$.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\frac{dy}{dx} = x\frac{dv}{dx}`, id: 'bad'}, {strike: 'bad'}, {math: R`\frac{dy}{dx} = v + x\frac{dv}{dx}`, id: 'ok'}] },
        { say: "The takeaway. When the gradient depends only on y over x, put y equals v x, use the product rule, separate, and substitute back.",
          do: [{text: 'Gradient depends on $\\frac yx$: put $y = vx$, product rule, separate, substitute back.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Bernoulli equations', k: [1, 3],
      layout: 'board',
      beats: [
        { say: "Next, an equation that's almost linear. d y by d x plus y over x equals x y squared.",
          t: "$\\dfrac{dy}{dx} + \\dfrac yx = xy^2$.",
          do: [{title: 'Bernoulli equations'}, {math: R`\frac{dy}{dx} + \frac yx = xy^2`, id: 'q'}] },
        { say: "Remember, a linear equation looks like d y by d x plus P y equals Q, and we solve it with an integrating factor. This one would be linear, if it weren't for that y squared on the right.",
          t: "Linear: $\\frac{dy}{dx} + Py = Q$. Here the $y^2$ spoils it.",
          do: [{math: R`\text{linear: } \frac{dy}{dx} + Py = Q`, id: 'lin'}] },
        { say: "In general, d y by d x plus P y equals Q y to the n is called a Bernoulli equation. So how do we get rid of the y to the n?",
          t: "Bernoulli: $\\dfrac{dy}{dx} + Py = Qy^n$.",
          do: [{math: R`\frac{dy}{dx} + Py = Qy^n`, id: 'bern'}, {box: 'bern'}], pause: 1.2 },
        { say: "Divide everything by y to the n. We get y to the minus n d y by d x, plus P y to the one minus n, equals Q.",
          t: "$y^{-n}\\frac{dy}{dx} + Py^{1-n} = Q$.",
          do: [{clear: 'board'}, {title: 'Why $z = y^{1-n}$ works'}, {math: R`y^{-n}\frac{dy}{dx} + P\,y^{1-n} = Q`, id: 'd1'}] },
        { say: "Now notice something. If z is y to the one minus n, then by the chain rule, d z by d x is one minus n, times y to the minus n, times d y by d x. That's exactly the first term, apart from a constant.",
          t: "$z = y^{1-n} \\Rightarrow \\frac{dz}{dx} = (1 - n)y^{-n}\\frac{dy}{dx}$.",
          do: [{math: R`z = y^{1-n} \;\Rightarrow\; \frac{dz}{dx} = (1 - n)\,y^{-n}\frac{dy}{dx}`, id: 'd2'}] },
        { say: "So the equation becomes one over one minus n, d z by d x, plus P z, equals Q. And that's linear in z.",
          t: "$\\dfrac{1}{1 - n}\\dfrac{dz}{dx} + Pz = Q$: linear in $z$.",
          do: [{math: R`\frac{1}{1 - n}\frac{dz}{dx} + Pz = Q`, id: 'd3'}, {box: 'd3'}], pause: 1.4 },
        { say: "Back to ours. n is two, so z is y to the minus one, one over y. Then d z by d x is minus y to the minus two, d y by d x.",
          t: "$n = 2$: $z = \\frac1y$, $\\frac{dz}{dx} = -y^{-2}\\frac{dy}{dx}$.",
          do: [{clear: 'board'}, {title: 'Example'}, {math: R`\frac{dy}{dx} + \frac yx = xy^2, \qquad z = \frac1y`, id: 'w0'}] },
        { say: "Divide the equation by y squared: y to the minus two d y by d x, plus one over x times one over y, equals x. In terms of z, that's minus d z by d x plus z over x equals x.",
          t: "$-\\frac{dz}{dx} + \\frac zx = x$.",
          do: [{math: R`-\frac{dz}{dx} + \frac zx = x \;\Rightarrow\; \frac{dz}{dx} - \frac zx = -x`, id: 'w1'}] },
        { say: "It's linear. The integrating factor is e to the integral of minus one over x, which is one over x.",
          t: "Integrating factor $e^{-\\int \\frac1x dx} = \\frac1x$.",
          do: [{math: R`\text{IF} = e^{-\ln x} = \frac1x`, id: 'w2'}] },
        { say: "Multiply through, and the left side is the derivative of z over x. So the derivative of z over x is minus one. Integrate: z over x equals minus x plus c, so z equals c x minus x squared.",
          t: "$\\frac{d}{dx}\\left(\\frac zx\\right) = -1$, so $z = cx - x^2$.",
          do: [{math: R`\frac{d}{dx}\left(\frac zx\right) = -1 \;\Rightarrow\; z = cx - x^2`, id: 'w3'}] },
        { say: "And back to y. z is one over y, so y is one over c x minus x squared.",
          t: "$y = \\dfrac{1}{cx - x^2}$.",
          do: [{math: R`y = \frac{1}{cx - x^2}`, id: 'w4'}, {box: 'w4'}], pause: 1.4 },
        { say: "Your turn. Pause the video and try this.",
          do: [{try: 'Pause the video and try: use $z = \\dfrac1y$ to solve $\\dfrac{dy}{dx} - y = xy^2$.', seconds: 60}] },
        { say: "Dividing by y squared and using z gives minus d z by d x minus z equals x, so d z by d x plus z equals minus x. The integrating factor is e to the x. Then z e to the x is the integral of minus x e to the x, which is one minus x, times e to the x, plus c. So z is one minus x plus c e to the minus x, and y is one over that.",
          t: "$\\frac{dz}{dx} + z = -x$; $ze^x = (1 - x)e^x + c$; $y = \\dfrac{1}{1 - x + ce^{-x}}$.",
          do: [{answer: '$y = \\dfrac{1}{1 - x + ce^{-x}}$'}], pause: 1.4 },
        { say: "Two mistakes to watch. Using z equals y to the n minus one, the wrong way round. And stopping at z. The answer must be in terms of y.",
          t: "$z = y^{1-n}$, not $y^{n-1}$; and finish with $y$, not $z$.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`z = y^{n-1}`, id: 'bad'}, {strike: 'bad'}, {math: R`z = y^{1-n}`, id: 'ok'}, {text: 'And give the answer in $y$, not $z$.'}] },
        { say: "The takeaway. For d y by d x plus P y equals Q y to the n, put z equals y to the one minus n. It turns into a linear equation.",
          do: [{text: '$\\frac{dy}{dx} + Py = Qy^n$: put $z = y^{1-n}$ and it becomes linear.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Euler equations: x = eᵘ', k: [2, 3],
      layout: 'split', figure: { view: [-1.6, 2.4, -0.5, 8], axes: true },
      beats: [
        { say: "Now second order. Look at x squared d two y by d x squared, minus three x d y by d x, plus three y, equals x squared. The coefficients aren't constant, so our usual auxiliary equation won't work directly.",
          t: "$x^2\\dfrac{d^2y}{dx^2} - 3x\\dfrac{dy}{dx} + 3y = x^2$.",
          do: [{title: 'The substitution $x = e^u$'}, {math: R`x^2\frac{d^2y}{dx^2} - 3x\frac{dy}{dx} + 3y = x^2`, id: 'q'}] },
        { say: "But there's a pattern. The power of x matches the order of each derivative: x squared with the second derivative, x with the first. That's the sign to use x equals e to the u.",
          do: [{text: 'The power of $x$ matches the order of the derivative: use $x = e^u$.', tone: 'accent'}] },
        { say: "Why e to the u? Here's the curve x equals e to the u. Equal steps in u become bigger and bigger steps in x. It turns multiplying into adding, so powers of x become exponentials in u. And exponentials are exactly what constant coefficient equations produce.",
          t: "$x = e^u$: powers $x^m = e^{mu}$.",
          do: [{draw: [{fn: 'exp(x)', domain: [-1.6, 2.1], color: 'blue', label: '$x = e^u$'}, {point: [0, 1], label: '$1$'}, {point: [1, 2.718], label: '$e$'}, {point: [2, 7.389], label: '$e^2$'}]}] },
        { say: "Let's find the derivatives. d x by d u is e to the u, which is x. So by the chain rule, d y by d u is d y by d x times x.",
          t: "$\\frac{dx}{du} = e^u = x$, so $\\frac{dy}{du} = x\\frac{dy}{dx}$.",
          do: [{clear: 'board'}, {title: 'The derivatives'}, {math: R`\frac{dy}{du} = \frac{dy}{dx}\cdot\frac{dx}{du} = x\frac{dy}{dx}`, id: 'd1'}, {box: 'd1'}] },
        { say: "Now differentiate that again with respect to u. It's a product: x times d y by d x. The first part gives d x by d u times d y by d x, which is x d y by d x.",
          t: "$\\frac{d^2y}{du^2} = \\frac{d}{du}\\left(x\\frac{dy}{dx}\\right) = \\frac{dx}{du}\\frac{dy}{dx} + x\\frac{d}{du}\\left(\\frac{dy}{dx}\\right)$.",
          do: [{math: R`\frac{d^2y}{du^2} = \frac{dx}{du}\frac{dy}{dx} + x\,\frac{d}{du}\!\left(\frac{dy}{dx}\right)`, id: 'd2'}] },
        { say: "The second part needs the chain rule again: the derivative of d y by d x with respect to u is d two y by d x squared, times x. So altogether, x d y by d x, plus x squared d two y by d x squared.",
          t: "$\\frac{d^2y}{du^2} = x\\frac{dy}{dx} + x^2\\frac{d^2y}{dx^2}$.",
          do: [{replace: 'd2', math: R`\frac{d^2y}{du^2} = x\frac{dy}{dx} + x^2\frac{d^2y}{dx^2}`}] },
        { say: "Rearrange. x squared d two y by d x squared is d two y by d u squared, minus d y by d u.",
          t: "$x^2\\dfrac{d^2y}{dx^2} = \\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}$.",
          do: [{math: R`x^2\frac{d^2y}{dx^2} = \frac{d^2y}{du^2} - \frac{dy}{du}`, id: 'd3'}, {box: 'd3'}], pause: 1.4 },
        { say: "Now put it all into our equation. The second derivative term, minus three times d y by d u, plus three y, equals e to the two u, because x squared is e to the two u.",
          t: "$\\left(\\frac{d^2y}{du^2} - \\frac{dy}{du}\\right) - 3\\frac{dy}{du} + 3y = e^{2u}$.",
          do: [{clear: 'board'}, {title: 'Example'}, {math: R`\frac{d^2y}{du^2} - 4\frac{dy}{du} + 3y = e^{2u}`, id: 'w1'}] },
        { say: "Constant coefficients! The auxiliary equation is m squared minus four m plus three equals zero, so m is one or three. The complementary function is A e to the u plus B e to the three u.",
          t: "$m^2 - 4m + 3 = 0$: $m = 1, 3$; CF $Ae^u + Be^{3u}$.",
          do: [{math: R`m = 1,\ 3: \quad Ae^u + Be^{3u}`, id: 'w2'}] },
        { say: "For the particular integral, try k e to the two u. Four k minus eight k plus three k is minus k, and that must be one. So k is minus one.",
          t: "PI $ke^{2u}$: $4k - 8k + 3k = -k = 1$, so $k = -1$.",
          do: [{math: R`ke^{2u}: \ -k = 1 \Rightarrow k = -1`, id: 'w3'}] },
        { say: "So y equals A e to the u, plus B e to the three u, minus e to the two u. Then substitute back. e to the u is x, so y equals A x plus B x cubed minus x squared.",
          t: "$y = Ae^u + Be^{3u} - e^{2u} = Ax + Bx^3 - x^2$.",
          do: [{math: R`y = Ax + Bx^3 - x^2`, id: 'w4'}, {box: 'w4'}], pause: 1.4 },
        { say: "Quick check of the particular part. If y is minus x squared, then x squared times minus two, minus three x times minus two x, plus three times minus x squared. That's minus two, plus six, minus three: one x squared. It works.",
          t: "Check $y = -x^2$: $-2x^2 + 6x^2 - 3x^2 = x^2$.",
          do: [{math: R`-2x^2 + 6x^2 - 3x^2 = x^2 \ \checkmark`, id: 'w5'}] },
        { say: "Your turn. Pause the video and try this.",
          do: [{try: 'Pause the video and try: use $x = e^u$ to find the general solution of $x^2\\dfrac{d^2y}{dx^2} + x\\dfrac{dy}{dx} - 4y = x$.', seconds: 60}] },
        { say: "The equation becomes d two y by d u squared minus four y equals e to the u. So m is plus or minus two, and the particular integral k e to the u needs minus three k equals one, so k is minus a third. Back in x: y equals A x squared plus B over x squared, minus x over three.",
          t: "$\\frac{d^2y}{du^2} - 4y = e^u$: $y = Ax^2 + \\frac{B}{x^2} - \\frac x3$.",
          do: [{answer: '$y = Ax^2 + \\dfrac{B}{x^2} - \\dfrac{x}{3}$'}], pause: 1.4 },
        { say: "The trap: writing x squared d two y by d x squared as just d two y by d u squared. Don't forget the minus d y by d u.",
          t: "Not $x^2\\frac{d^2y}{dx^2} = \\frac{d^2y}{du^2}$.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`x^2\frac{d^2y}{dx^2} = \frac{d^2y}{du^2}`, id: 'bad'}, {strike: 'bad'}, {math: R`x^2\frac{d^2y}{dx^2} = \frac{d^2y}{du^2} - \frac{dy}{du}`, id: 'ok'}] },
        { say: "The takeaway. When the power of x matches the derivative, put x equals e to the u. Solve with constant coefficients, then turn e to the u back into x.",
          do: [{text: 'Powers of $x$ match the derivatives: $x = e^u$, solve, then $e^u = x$.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Using a given substitution', k: [3, 0],
      layout: 'split', figure: { view: [-2.2, 2.2, -3, 3], axes: true, equal: true },
      beats: [
        { say: "In the exam, you'll often be told which substitution to use, and it might be one you've never seen. That's fine. The method is always the same four steps.",
          do: [{title: 'Using a given substitution'}, {list: ['Write $y$ and its derivatives in the new variable.', 'Substitute.', 'Solve the new equation.', 'Substitute back.']}] },
        { say: "Here's one. Use the substitution u equals x plus y to solve d y by d x equals x plus y, all squared.",
          t: "Use $u = x + y$ to solve $\\frac{dy}{dx} = (x + y)^2$.",
          do: [{clear: 'board'}, {title: 'Example'}, {math: R`\frac{dy}{dx} = (x + y)^2, \qquad u = x + y`, id: 'q'}] },
        { say: "Step one. Differentiate the substitution. d u by d x is one plus d y by d x. So d y by d x is d u by d x minus one.",
          t: "$\\frac{du}{dx} = 1 + \\frac{dy}{dx}$, so $\\frac{dy}{dx} = \\frac{du}{dx} - 1$.",
          do: [{math: R`\frac{dy}{dx} = \frac{du}{dx} - 1`, id: 's1'}] },
        { say: "Step two. Substitute. d u by d x minus one equals u squared. So d u by d x equals one plus u squared.",
          t: "$\\frac{du}{dx} - 1 = u^2$, so $\\frac{du}{dx} = 1 + u^2$.",
          do: [{math: R`\frac{du}{dx} = 1 + u^2`, id: 's2'}] },
        { say: "Step three. It separates. The integral of one over one plus u squared is arctan u. So arctan u equals x plus c, and u equals tan of x plus c.",
          t: "$\\int\\frac{du}{1 + u^2} = \\int dx$: $\\arctan u = x + c$, $u = \\tan(x + c)$.",
          do: [{math: R`\arctan u = x + c \;\Rightarrow\; u = \tan(x + c)`, id: 's3'}] },
        { say: "Step four. Substitute back. x plus y equals tan of x plus c, so y equals tan of x plus c, minus x.",
          t: "$y = \\tan(x + c) - x$.",
          do: [{math: R`y = \tan(x + c) - x`, id: 's4'}, {box: 's4'}], pause: 1.4 },
        { say: "Here are a few of those solutions, for different values of c. Each one is a tan curve, tilted down by the minus x.",
          do: [{draw: [{fn: 'tan(x) - x', domain: [-1.45, 1.45], color: 'blue', label: '$c = 0$'}, {fn: 'tan(x + 0.8) - x', domain: [-2.2, 0.68], color: 'green'}, {fn: 'tan(x - 0.8) - x', domain: [-0.68, 2.2], color: 'orange'}]}] },
        { say: "And notice: every one of these slopes upwards. Of course. The gradient is a square, so it can never be negative.",
          do: [{text: 'The gradient is a square, so every solution rises.', tone: 'muted'}] },
        { say: "Substitutions work for second order equations too. Say you're told to use y equals z over x on x times d two y by d x squared, plus two d y by d x, plus four x y, equals zero.",
          t: "Use $y = \\frac zx$ on $x\\frac{d^2y}{dx^2} + 2\\frac{dy}{dx} + 4xy = 0$.",
          do: [{clear: 'board'}, {title: 'A second order example'}, {math: R`x\frac{d^2y}{dx^2} + 2\frac{dy}{dx} + 4xy = 0, \qquad y = \frac zx`, id: 'q2'}] },
        { say: "Differentiate y equals z over x twice, carefully, with the quotient or product rule. Then x times d two y by d x squared, plus two d y by d x, simplifies to just d two z by d x squared.",
          t: "$x\\frac{d^2y}{dx^2} + 2\\frac{dy}{dx} = \\frac{d^2z}{dx^2}$.",
          do: [{math: R`x\frac{d^2y}{dx^2} + 2\frac{dy}{dx} = \frac{d^2z}{dx^2}`, id: 'e1'}] },
        { say: "And four x y is four z. So the equation is d two z by d x squared plus four z equals zero. That's simple harmonic motion. z is A cos two x plus B sin two x.",
          t: "$\\frac{d^2z}{dx^2} + 4z = 0$: $z = A\\cos2x + B\\sin2x$.",
          do: [{math: R`\frac{d^2z}{dx^2} + 4z = 0 \;\Rightarrow\; z = A\cos 2x + B\sin 2x`, id: 'e2'}] },
        { say: "Substitute back: y equals A cos two x plus B sin two x, all over x.",
          t: "$y = \\dfrac{A\\cos2x + B\\sin2x}{x}$.",
          do: [{math: R`y = \frac{A\cos 2x + B\sin 2x}{x}`, id: 'e3'}, {box: 'e3'}], pause: 1.4 },
        { say: "Your turn. Pause the video and try this.",
          do: [{try: 'Pause the video and try: use $u = y - 2x$ to solve $\\dfrac{dy}{dx} = 2 + e^{\\,y - 2x}$.', seconds: 50}] },
        { say: "d u by d x is d y by d x minus two, which is e to the u. Separate: e to the minus u d u equals d x, so minus e to the minus u equals x plus c. Then e to the minus u is k minus x, for a constant k. So u is minus ln of k minus x, and y is two x minus ln of k minus x.",
          t: "$\\frac{du}{dx} = e^u$; $-e^{-u} = x + c$; $y = 2x - \\ln(k - x)$.",
          do: [{answer: '$\\dfrac{du}{dx} = e^u$, so $y = 2x - \\ln(k - x)$'}], pause: 1.4 },
        { say: "The slip to avoid: forgetting the minus one, and writing d y by d x equals d u by d x. Always differentiate the substitution properly first.",
          t: "Not $\\frac{dy}{dx} = \\frac{du}{dx}$: it is $\\frac{du}{dx} - 1$.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\frac{dy}{dx} = \frac{du}{dx}`, id: 'bad'}, {strike: 'bad'}, {math: R`\frac{dy}{dx} = \frac{du}{dx} - 1`, id: 'ok'}] },
        { say: "The takeaway. Whatever the substitution: differentiate it, substitute, solve, and always substitute back to give the answer in x and y.",
          do: [{text: 'Differentiate the substitution, substitute, solve, substitute back.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
