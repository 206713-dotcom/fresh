/* Elements lecture: Hyperbolic functions (Pearson Edexcel 9FM0, Core Pure 2 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-hyper",
 "viz": [
  "plot",
  {
   "f": [
    "(e^x-e^(-x))/2",
    "(e^x+e^(-x))/2",
    "(e^x-e^(-x))/(e^x+e^(-x))"
   ],
   "x": [
    -3,
    3
   ],
   "y": [
    -4,
    4
   ],
   "sx": 1,
   "sy": 1
  }
 ],
 "iv": {
  "3": [
   "plot",
   {
    "f": [
     "ln(x+sqrt(x^2+1))",
     "ln(x+sqrt(x^2-1))"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -3,
     3
    ],
    "sx": 1,
    "sy": 1
   }
  ]
 },
 "hook": "So today, we're going to meet a family of functions that look like trig, but are built from e to the x. And by the end, you'll be able to solve equations like cosh x equals two exactly, and integrate fractions that would otherwise need a long substitution. Picture a chain hanging between two hooks. It sags into a curve that looks a bit like a parabola, but it isn't one. It's a cosh curve, called a catenary, from the Latin word for chain.",
 "ideas": [
  "So what are these functions? Sinh x is e to the x minus e to the minus x, all over two. Cosh x is the same with a plus sign. And tanh x is sinh over cosh, just like tan is sine over cos. Have a look at the graphs. Cosh is the hanging chain, sinh is an S shape through the origin, and tanh flattens out between two horizontal asymptotes.",
  "Unlike sine and cos, these functions aren't periodic, so their ranges look different. All three are defined for every real x. Sinh x takes every real value. But cosh x is never less than one, because the two exponentials always add up to at least two. And tanh x stays strictly between minus one and one. Like cos, cosh is an even function, while sinh and tanh are odd.",
  "So what's the hyperbolic version of cos squared plus sine squared equals one? Square the definitions and subtract, and you get cosh squared x minus sinh squared x equals one. Here's the twist: there's a minus where the trig identity has a plus. There's a handy rule for converting trig identities, called Osborn's rule. Swap each trig function for its hyperbolic version, and change the sign of any term containing a product of two sines. It works for the double angle formulae too.",
  "Now the inverses. Because these functions are built from exponentials, their inverses come out as logarithms. Arsinh x is l n of x plus the square root of x squared plus one, for every x. Arcosh x is l n of x plus the square root of x squared minus one, but only for x at least one. Since cosh isn't one to one, we choose the positive value. So arcosh always gives an answer of nought or more.",
  "Artanh x is a half l n of one plus x over one minus x, and it only works between minus one and one. So where do these log forms come from? Let's derive one. Say y is arsinh x, so x is sinh y. Write sinh y using exponentials, and multiply through by e to the y. That gives a quadratic in e to the y. Solve it, and reject the negative root, because e to the y is always positive.",
  "Differentiating is clean. The derivative of sinh x is cosh x, and the derivative of cosh x is sinh x. Notice there's no minus sign this time, unlike cos. That's because differentiating e to the minus x gives a minus sign that fixes everything up. So in some ways, the hyperbolic functions are simpler than the trig ones.",
  "What about tanh? Use the quotient rule, and the identity you just met. The derivative of tanh x is sech squared x, where sech is one over cosh. And the chain rule works as usual, so tanh three x differentiates to three sech squared three x. Reverse these to integrate: cosh integrates to sinh, and sinh integrates to cosh.",
  "Now the integrals that make all this worthwhile. The integral of one over the square root of x squared plus a squared is arsinh of x over a. That's the hyperbolic partner of the arc sine integral. So when you see a plus inside the square root, think sinh. It's in the formula book, but recognising it is the real skill.",
  "And with a minus inside, the integral of one over the square root of x squared minus a squared is arcosh of x over a. That's for x bigger than a. For something that doesn't quite match, choose a substitution yourself. Use x equals a sinh u for a square root of x squared plus a squared, and x equals a cosh u for x squared minus a squared. The identity cosh squared minus sinh squared equals one then gets rid of the square root."
 ],
 "trap": "The identity is cosh squared minus sinh squared equals one. There's a minus sign where the trig identity has a plus.",
 "examples": [
  {
   "q": "Solve $3\\sinh x + \\cosh x = 1$.",
   "steps": [
    "\\tfrac32(e^x - e^{-x}) + \\tfrac12(e^x + e^{-x}) = 1",
    "2e^x - e^{-x} = 1 \\Rightarrow 2e^{2x} - e^x - 1 = 0",
    "(2e^x + 1)(e^x - 1) = 0 \\Rightarrow e^x = 1",
    "x = 0"
   ],
   "a": "x = 0"
  },
  {
   "q": "Show that $\\operatorname{artanh}x = \\frac12\\ln\\left(\\dfrac{1 + x}{1 - x}\\right)$ for $-1 < x < 1$.",
   "steps": [
    "y = \\operatorname{artanh}x \\Rightarrow x = \\tanh y = \\dfrac{e^{2y} - 1}{e^{2y} + 1}",
    "xe^{2y} + x = e^{2y} - 1 \\Rightarrow e^{2y}(1 - x) = 1 + x",
    "y = \\tfrac12\\ln\\left(\\dfrac{1 + x}{1 - x}\\right)"
   ],
   "a": "\\tfrac12\\ln\\left(\\dfrac{1 + x}{1 - x}\\right)",
   "say": [
    "Write x as tanh y, and multiply the top and bottom of the definition by e to the y.",
    "Multiply up, and collect the e to the two y terms.",
    "Take logs and halve. One minus x isn't zero, because x is less than one."
   ]
  },
  {
   "q": "Differentiate $\\tanh 3x$, and hence find $\\displaystyle\\int \\operatorname{sech}^2 3x\\,dx$.",
   "steps": [
    "\\dfrac{d}{dx}\\tanh 3x = 3\\operatorname{sech}^2 3x",
    "\\int \\operatorname{sech}^2 3x\\,dx = \\tfrac13\\tanh 3x + c"
   ],
   "a": "3\\operatorname{sech}^2 3x,\\ \\tfrac13\\tanh 3x + c",
   "say": [
    "By the chain rule, the derivative is three sech squared three x.",
    "So integrating sech squared three x gives a third tanh three x, plus c."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int \\frac{1}{\\sqrt{4x^2 + 9}}\\,dx$.",
   "steps": [
    "\\dfrac{1}{\\sqrt{4x^2 + 9}} = \\dfrac12 \\cdot \\dfrac{1}{\\sqrt{x^2 + \\frac94}}",
    "\\int = \\tfrac12\\operatorname{arsinh}\\dfrac{x}{\\frac32} + c",
    "= \\tfrac12\\operatorname{arsinh}\\tfrac{2x}{3} + c"
   ],
   "a": "\\tfrac12\\operatorname{arsinh}\\tfrac{2x}{3} + c",
   "say": [
    "Take the four out of the square root: it comes out as two. Now a is three halves.",
    "It's the arsinh integral, so the answer is a half arsinh of x over three halves.",
    "Tidy up: a half arsinh of two x over three, plus c."
   ]
  },
  {
   "q": "Evaluate $\\displaystyle\\int_2^4 \\frac{1}{\\sqrt{x^2 - 4}}\\,dx$, giving an exact answer.",
   "steps": [
    "\\int \\dfrac{1}{\\sqrt{x^2 - 2^2}}\\,dx = \\operatorname{arcosh}\\dfrac x2",
    "\\left[\\operatorname{arcosh}\\tfrac x2\\right]_2^4 = \\operatorname{arcosh}2 - \\operatorname{arcosh}1",
    "= \\ln(2 + \\sqrt3) - 0 = \\ln(2 + \\sqrt3)"
   ],
   "a": "\\ln(2 + \\sqrt3)",
   "say": [
    "A minus inside the square root means arcosh, with a equal to two.",
    "Put in the limits.",
    "Arcosh two is l n of two plus root three, and arcosh one is zero."
   ]
  },
  {
   "q": "Use the definitions to show that $\\cosh^2 x - \\sinh^2 x = 1$.",
   "steps": [
    "\\cosh^2 x = \\tfrac14(e^{2x} + 2 + e^{-2x})",
    "\\sinh^2 x = \\tfrac14(e^{2x} - 2 + e^{-2x})",
    "\\cosh^2 x - \\sinh^2 x = \\tfrac14 \\times 4 = 1"
   ],
   "a": "1"
  },
  {
   "q": "Solve $\\cosh x = 2$, giving exact answers.",
   "steps": [
    "x = \\pm\\operatorname{arcosh} 2",
    "\\operatorname{arcosh} 2 = \\ln(2 + \\sqrt3)",
    "x = \\pm\\ln(2 + \\sqrt3)"
   ],
   "a": "\\pm\\ln(2 + \\sqrt3)"
  },
  {
   "q": "Differentiate $y = \\sinh 3x\\cosh x$.",
   "steps": [
    "u = \\sinh 3x,\\quad v = \\cosh x",
    "\\dfrac{dy}{dx} = 3\\cosh 3x\\cosh x + \\sinh 3x\\sinh x"
   ],
   "a": "3\\cosh 3x\\cosh x + \\sinh 3x\\sinh x"
  },
  {
   "q": "Find $\\displaystyle\\int \\frac{1}{\\sqrt{x^2 + 9}}\\,dx$.",
   "steps": [
    "\\int \\dfrac{1}{\\sqrt{x^2 + 3^2}}\\,dx",
    "= \\operatorname{arsinh}\\tfrac x3 + c"
   ],
   "a": "\\operatorname{arsinh}\\tfrac x3 + c"
  }
 ]
});

/* The lesson's own video, in short parts, one syllabus point each (written by hand; js/vx/build.js plays it). */
(function () {
  var R = String.raw;
  var B = function (say, d, t, pause) { var o = {say: say, do: d || []}; if (t) o.t = t; if (pause != null) o.pause = pause; return o; };
  var CH = '(exp(x)+exp(-x))/2', SH = '(exp(x)-exp(-x))/2', TH = '(exp(x)-exp(-x))/(exp(x)+exp(-x))';
  var ch = function (a) { return (Math.exp(a) + Math.exp(-a)) / 2; }, sh = function (a) { return (Math.exp(a) - Math.exp(-a)) / 2; };
  /* Part 5: a tangent sliding along y = cosh x, and the point (x, sinh x) that gives its gradient */
  var slide = []; for (var i = 1; i <= 12; i++) { var a = -1.8 + 3.6 * i / 12;
    slide.push({animate: {id: 'tan', to: {line: [[a, ch(a)], [a + 1, ch(a) + sh(a)]]}, dur: 0.4}, at: 0.3 + 0.4 * (i - 1)},
      {animate: {id: 'gp', to: {point: [a, sh(a)]}, dur: 0.4}, at: 0.3 + 0.4 * (i - 1)},
      {animate: {id: 'tp', to: {point: [a, ch(a)]}, dur: 0.4}, at: 0.3 + 0.4 * (i - 1)}); }

  EL.lec.specs['fm-hyper'].video = {asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    {part: 'sinh, cosh and tanh', k: [0, 1], layout: 'split', figure: {view: [-3, 3, -3.4, 4.6], axes: true},
      beats: [
        B("So today, we're going to start by building three new functions out of e to the x. And by the end of this part, you'll be able to define sinh, cosh and tanh, sketch them, and say what values they can take.",
          [{title: 'The hyperbolic functions'}, {math: R`e^x \;\longrightarrow\; \sinh x,\ \cosh x,\ \tanh x`},
            {draw: [{fn: CH, color: 'blue'}, {fn: SH, color: 'pink'}, {fn: TH, color: 'yellow'}]}]),
        B("Hang a chain between two hooks. It sags into a curve that looks like a parabola, but it isn't one. It's made from e to the x and e to the minus x. Let's build it.",
          [{clear: 'figure'}, {draw: [{point: [-1.8, ch(1.8)], color: 'white', id: 'hk1'}, {point: [1.8, ch(1.8)], color: 'white', id: 'hk2'},
            {fn: CH, domain: [-1.8, 1.8], color: 'white', id: 'chain'}, {label: [0, 4.1], text: 'a hanging chain', anchor: 'c', id: 'chl'}]}]),
        B("Here's e to the x, rising to the right. And here's e to the minus x, its mirror image in the y axis.",
          [{fade: 'chain'}, {fade: 'hk1'}, {fade: 'hk2'}, {fade: 'chl'}, {draw: [{fn: 'exp(x)', color: 'muted', label: '$e^x$', id: 'ex'}, {fn: 'exp(-x)', color: 'muted', dashed: true, label: '$e^{-x}$', id: 'emx'}]}]),
        B("Now take their average: halfway between them, at every x. That's cosh x. It's the shape of the hanging chain.",
          [{draw: {fn: CH, color: 'blue', label: R`$\cosh x$`, id: 'cosh'}}, {math: R`\cosh x = \frac{e^x + e^{-x}}{2}`, id: 'dc'}],
          R`$\cosh x = \frac{e^x + e^{-x}}{2}$`),
        B("Swap x for minus x, and the two exponentials just swap places. So cosh is even: symmetric in the y axis. And at nought, both are one, so cosh nought is one. That's the bottom of the curve.",
          [{draw: {point: [0, 1], label: R`$(0, 1)$`}}]),
        B("Can cosh x ever dip below one? No, and here's why. Cosh x minus one is a half, times e to the half x minus e to the minus half x, all squared. A square is never negative.",
          [{math: R`\cosh x - 1 = \tfrac12\left(e^{x/2} - e^{-x/2}\right)^2 \ge 0`, id: 'ge'}],
          R`$\cosh x - 1 = \frac12\left(e^{x/2} - e^{-x/2}\right)^2 \ge 0$`),
        B("Now take half the difference instead: e to the x minus e to the minus x, over two. That's sinh x.",
          [{clear: 'figure'}, {draw: {fn: SH, color: 'pink', label: R`$\sinh x$`, id: 'sinh'}}, {math: R`\sinh x = \frac{e^x - e^{-x}}{2}`, id: 'ds'}],
          R`$\sinh x = \frac{e^x - e^{-x}}{2}$`),
        B("Sinh goes through the origin, and it's odd: swapping x for minus x changes its sign. And it takes every real value, from far below to far above.",
          [{draw: {point: [0, 0], color: 'white'}}]),
        B("And tanh x is sinh x over cosh x, just as tan is sine over cos.",
          [{math: R`\tanh x = \frac{\sinh x}{\cosh x} = \frac{e^x - e^{-x}}{e^x + e^{-x}}`, id: 'dt'}, {draw: {fn: TH, color: 'yellow', label: R`$\tanh x$`, labelAt: -2.2, anchor: 's', id: 'tanh'}}],
          R`$\tanh x = \frac{\sinh x}{\cosh x} = \frac{e^x - e^{-x}}{e^x + e^{-x}}$`),
        B("For large x, e to the minus x is tiny, so sinh and cosh are almost equal, and tanh creeps up towards one. For large negative x, it creeps down towards minus one. It never reaches either.",
          [{draw: [{line: [[0, 1], [1, 1]], dashed: true, color: 'muted'}, {line: [[0, -1], [1, -1]], dashed: true, color: 'muted'}]}]),
        B("So here's the summary. All three are defined for every real x. Sinh takes every value, cosh is at least one, and tanh is strictly between minus one and one. Cosh is even; sinh and tanh are odd.",
          [{clear: 'board'}, {title: 'Ranges'}, {table: [['', 'range', 'symmetry'], [R`$\sinh x$`, 'all real', 'odd'], [R`$\cosh x$`, R`$\cosh x \ge 1$`, 'even'], [R`$\tanh x$`, R`$-1 < \tanh x < 1$`, 'odd']]}], null, 1.2),
        B("Let's evaluate some. Find sinh, cosh and tanh of l n three. The key is that e to the l n three is three, and e to the minus l n three is a third.",
          [{clear: 'all'}, {title: 'Example'}, {text: R`Find $\sinh(\ln 3)$, $\cosh(\ln 3)$ and $\tanh(\ln 3)$.`, id: 'q'}, {math: R`e^{\ln 3} = 3, \quad e^{-\ln 3} = \tfrac13`},
            {draw: [{seg: [[1.0986, -3.3], [1.0986, 4.5]], dashed: true, color: 'muted'}, {label: [1.0986, -2.6], text: R`$x = \ln 3$`, anchor: 'e'}]}],
          R`Find $\sinh(\ln3)$, $\cosh(\ln3)$ and $\tanh(\ln3)$.`),
        B("Sinh of l n three is three minus a third, over two, which is four thirds. Cosh of l n three is three plus a third, over two, which is five thirds.",
          [{math: R`\sinh(\ln3) = \frac{3 - \frac13}{2} = \tfrac43, \quad \cosh(\ln3) = \frac{3 + \frac13}{2} = \tfrac53`, id: 'w1'},
            {draw: [{fn: SH, color: 'pink'}, {point: [1.0986, 4 / 3], color: 'pink', label: '$4/3$', anchor: 'se'}, {fn: CH, color: 'blue'}, {point: [1.0986, 5 / 3], color: 'blue', label: '$5/3$', anchor: 'nw'}]}],
          R`$\sinh(\ln3) = \frac43$ and $\cosh(\ln3) = \frac53$.`),
        B("And tanh is the ratio: four thirds over five thirds, which is four fifths.",
          [{math: R`\tanh(\ln3) = \tfrac45`, id: 'w2'}, {box: 'w2'}, {draw: [{fn: TH, color: 'yellow'}, {point: [1.0986, 0.8], color: 'yellow', label: '$4/5$', anchor: 'se'}]}], R`$\tanh(\ln3) = \frac45$.`, 1.4),
        B("Your turn. Find cosh of l n two, and tanh of l n two.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: find $\cosh(\ln2)$ and $\tanh(\ln2)$.`, seconds: 25},
            {draw: [{fn: CH, color: 'blue', label: R`$\cosh x$`, labelAt: -1.9, anchor: 'w'}, {fn: TH, color: 'yellow', label: R`$\tanh x$`, labelAt: -2.2, anchor: 's'}, {seg: [[0.693, -3.3], [0.693, 4.5]], dashed: true, color: 'muted'}, {label: [0.693, -2.6], text: R`$x = \ln 2$`, anchor: 'e'}]}], R`Find $\cosh(\ln2)$ and $\tanh(\ln2)$.`),
        B("Cosh of l n two is two plus a half, over two: five quarters. Sinh is two minus a half, over two: three quarters. So tanh is three fifths.",
          [{answer: R`$\cosh(\ln2) = \frac54$, $\tanh(\ln2) = \frac35$`}, {draw: [{point: [0.693, 1.25], color: 'blue', label: '$5/4$', anchor: 'nw'}, {point: [0.693, 0.6], color: 'yellow', label: '$3/5$', anchor: 'se'}]}], R`$\cosh(\ln2) = \frac54$ and $\tanh(\ln2) = \frac35$.`, 1.4),
        B("Here's the slip. Thinking cosh nought is nought, because sine nought is. But cosh is the average of e to the nought and e to the nought. That's one.",
          [{clear: 'figure'}, {draw: [{fn: CH, color: 'blue', label: R`$\cosh x$`, labelAt: 1.9, anchor: 'e'}, {point: [0, 1], color: 'yellow', label: R`$(0, 1)$`, anchor: 'se'}]},
            {math: R`\cosh 0 = 0`, id: 'bad'}, {strike: 'bad'}, {math: R`\cosh 0 = \tfrac{1 + 1}{2} = 1`, id: 'ok'}], R`Not 0: $\cosh 0 = 1$.`),
        B("So the line to keep: cosh is the average of e to the x and e to the minus x, sinh is half the difference, and tanh is their ratio.",
          [{text: R`$\cosh$: the average. $\sinh$: half the difference. $\tanh = \frac{\sinh}{\cosh}$.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 2 */
    {part: 'Inverse hyperbolic functions', k: [3, 4], layout: 'split', figure: {view: [-3.6, 3.6, -3.6, 3.6], axes: true, equal: true},
      beats: [
        B("Now let's undo these functions. Because they're built from exponentials, their inverses turn out to be logarithms. Let's see how.",
          [{title: 'Inverse functions'}, {math: R`\sinh x,\ \cosh x,\ \tanh x \;\longrightarrow\; \ln(\dots)`}, {draw: {fn: SH, domain: [-2.2, 2.2], color: 'pink', id: 'pre', label: R`$\sinh x$`, labelAt: 1.6, anchor: 'w'}}]),
        B("Start with sinh. Every output comes from exactly one input, so it has an inverse, called ar sinh. Its graph is the reflection of sinh in the line y equals x.",
          [{fade: 'pre'}, {draw: [{line: [[0, 0], [1, 1]], dashed: true, color: 'muted'}, {param: ['(1-a)*t + a*(exp(t)-exp(-t))/2', '(1-a)*(exp(t)-exp(-t))/2 + a*t'], t: [-2.2, 2.2], params: {a: 0}, id: 'm', color: 'pink'}]},
            {animate: {id: 'm', to: {params: {a: 1}}, dur: 2.5}, at: 1.5}, {draw: [{label: [2.7, 1.3], text: R`$\operatorname{arsinh}x$`, color: 'pink', anchor: 's'}, {label: [2.5, 3.1], text: R`$y = x$`, color: 'muted', anchor: 'w'}], at: 4.2}]),
        B("To find a formula, let y be ar sinh x. Then x is sinh y, which is e to the y minus e to the minus y, over two.",
          [{math: R`y = \operatorname{arsinh}x \Rightarrow x = \sinh y = \frac{e^y - e^{-y}}{2}`, id: 'a1'}],
          R`$y = \operatorname{arsinh}x$ means $x = \frac{e^y - e^{-y}}2$.`),
        B("Multiply both sides by two e to the y. You get e to the two y, minus two x e to the y, minus one, equals nought. That's a quadratic in e to the y.",
          [{math: R`e^{2y} - 2x\,e^y - 1 = 0`, id: 'a2'}], R`$e^{2y} - 2xe^y - 1 = 0$, a quadratic in $e^y$.`),
        B("The quadratic formula gives e to the y equals x plus or minus the square root of x squared plus one.",
          [{math: R`e^y = x \pm \sqrt{x^2 + 1}`, id: 'a3'}]),
        B("But the square root of x squared plus one is bigger than x. So the minus sign would make e to the y negative, and e to the y is always positive. Keep the plus.",
          [{math: R`\operatorname{arsinh}x = \ln\left(x + \sqrt{x^2 + 1}\right)`, id: 'a4'}, {box: 'a4'}],
          R`$\operatorname{arsinh}x = \ln\left(x + \sqrt{x^2 + 1}\right)$`, 1.4),
        B("Now cosh. It isn't one-to-one: cosh of two and cosh of minus two are equal. So we only use the right half, x at least nought. Then ar cosh is defined for x at least one.",
          [{clear: 'figure'}, {draw: [{fn: '(exp(x)+exp(-x))/2', domain: [0, 2.05], color: 'blue', label: R`$\cosh x$`}, {fn: '(exp(x)+exp(-x))/2', domain: [-2.05, 0], color: 'muted', dashed: true}]}]),
        B("Let's derive its log form. Same start: x is cosh y, with y at least nought. Multiply by two e to the y.",
          [{clear: 'board'}, {title: 'Example'}, {math: R`x = \cosh y = \frac{e^y + e^{-y}}{2} \Rightarrow e^{2y} - 2x\,e^y + 1 = 0`, id: 'b1'}],
          R`$x = \cosh y$ gives $e^{2y} - 2xe^y + 1 = 0$.`),
        B("So e to the y is x plus or minus the square root of x squared minus one. Now here's the twist: both are positive this time.",
          [{math: R`e^y = x \pm \sqrt{x^2 - 1}`, id: 'b2'}, {draw: [{line: [[0, 5 / 3], [1, 5 / 3]], dashed: true, color: 'yellow', id: 'hl'}, {point: [1.0986, 5 / 3], color: 'green', id: 'r1'}, {point: [-1.0986, 5 / 3], color: 'pink', id: 'r2'}]}]),
        B("Multiply them together, and you get x squared minus x squared minus one, which is one. So they're reciprocals, and their logs are y and minus y. Ar cosh is the one that's at least nought, so take the plus.",
          [{math: R`\left(x + \sqrt{x^2 - 1}\right)\left(x - \sqrt{x^2 - 1}\right) = 1`, id: 'b3'},
            {draw: [{label: [1.0986, 1.1], text: '$y$', color: 'green', anchor: 's'}, {label: [-1.0986, 1.1], text: '$-y$', color: 'pink', anchor: 's'}]}],
          R`$\left(x + \sqrt{x^2 - 1}\right)\left(x - \sqrt{x^2 - 1}\right) = 1$: the two roots are reciprocals.`),
        B("So ar cosh x is l n of x plus the square root of x squared minus one, for x at least one.",
          [{math: R`\operatorname{arcosh}x = \ln\left(x + \sqrt{x^2 - 1}\right), \quad x \ge 1`, id: 'b4'}, {box: 'b4'},
            {clear: 'figure'}, {draw: [{fn: CH, domain: [0, 2.05], color: 'blue', label: R`$\cosh x$`, labelAt: 1.9, anchor: 'w'}, {line: [[0, 0], [1, 1]], dashed: true, color: 'muted'},
              {param: ['(exp(t)+exp(-t))/2', 't'], t: [0, 1.95], color: 'green', label: R`$\operatorname{arcosh}x$`, labelAt: 0.6, anchor: 'se'}, {point: [1, 0], color: 'green'}]}],
          R`$\operatorname{arcosh}x = \ln\left(x + \sqrt{x^2 - 1}\right)$ for $x \ge 1$.`, 1.4),
        B("And ar tanh works the same way. It's a half l n of one plus x over one minus x, and it only exists between minus one and one, because that's where tanh lives.",
          [{math: R`\operatorname{artanh}x = \tfrac12\ln\frac{1 + x}{1 - x}, \quad -1 < x < 1`, id: 'b5'},
            {clear: 'figure'}, {draw: [{fn: TH, color: 'yellow', dashed: true, label: R`$\tanh x$`, labelAt: 3, anchor: 'n'}, {fn: '0.5*ln((1+x)/(1-x))', domain: [-0.9985, 0.9985], color: 'pink', label: R`$\operatorname{artanh}x$`, labelAt: 0.97, anchor: 'w'},
              {line: [[-1, 0], [-1, 1]], dashed: true, color: 'muted'}, {line: [[1, 0], [1, 1]], dashed: true, color: 'muted'}]}],
          R`$\operatorname{artanh}x = \frac12\ln\frac{1 + x}{1 - x}$ for $-1 < x < 1$.`, 1.2),
        B("Your turn. Write ar sinh of three quarters, and ar cosh of five thirds, as simple logarithms.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $\operatorname{arsinh}\frac34$ and $\operatorname{arcosh}\frac53$ as logarithms.`, seconds: 30},
            {draw: [{fn: 'ln(x+sqrt(x^2+1))', color: 'pink', label: R`$\operatorname{arsinh}x$`, labelAt: -2.6, anchor: 'n'}, {fn: 'ln(x+sqrt(x^2-1))', domain: [1, 3.6], color: 'green', label: R`$\operatorname{arcosh}x$`, labelAt: 2.2, anchor: 'se'}]}],
          R`Write $\operatorname{arsinh}\frac34$ and $\operatorname{arcosh}\frac53$ as logarithms.`),
        B("Ar sinh of three quarters is l n of three quarters plus five quarters, which is l n two. Ar cosh of five thirds is l n of five thirds plus four thirds, which is l n three.",
          [{answer: R`$\ln2$ and $\ln3$`}, {draw: [{point: [0.75, 0.693], color: 'pink', label: R`$\ln 2$`, anchor: 'nw'}, {point: [5 / 3, 1.0986], color: 'green', label: R`$\ln 3$`, anchor: 'se'}]}], R`$\ln\left(\frac34 + \frac54\right) = \ln2$ and $\ln\left(\frac53 + \frac43\right) = \ln3$.`, 1.4),
        B("Here's the slip. For ar sinh, keeping both roots. x minus the square root of x squared plus one is always negative, and there's no log of a negative number.",
          [{clear: 'figure'}, {draw: [{fn: 'x-sqrt(x^2+1)', domain: [-1.5, 3.6], color: 'pink'}, {label: [1.9, -1.6], text: R`$x - \sqrt{x^2 + 1} < 0$`, color: 'pink'}]},
            {math: R`e^y = x - \sqrt{x^2 + 1}`, id: 'bad'}, {strike: 'bad'}], R`Reject $e^y = x - \sqrt{x^2 + 1}$: it is negative.`),
        B("So the line to keep: to find a log form, write x as the function of y, make a quadratic in e to the y, and keep the root that fits.",
          [{text: R`Quadratic in $e^y$; keep the root that fits.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 3 */
    {part: 'Identities', k: [2], layout: 'split', figure: {view: [-2.6, 3.8, -3.2, 3.2], axes: true, equal: true},
      beats: [
        B("Why are these called hyperbolic functions? The answer gives us the most important identity of the chapter.",
          [{title: 'Identities'}, {math: R`\cos^2t + \sin^2t = 1 \qquad \cosh^2t\ ?\ \sinh^2t`}]),
        B("For ordinary trig, the point cos t, sine t lies on the circle x squared plus y squared equals one.",
          [{draw: [{circle: [[0, 0], 1], color: 'green'}, {label: [-0.75, -0.95], text: R`$x^2 + y^2 = 1$`, color: 'green', anchor: 'sw'}, {point: [Math.cos(2.2), Math.sin(2.2)], color: 'green', label: R`$(\cos t, \sin t)$`, anchor: 'nw'}]}]),
        B("Now plot the point cosh t, sinh t, and let t change. It traces out a hyperbola: x squared minus y squared equals one.",
          [{draw: {param: ['(exp(t)+exp(-t))/2', '(exp(t)-exp(-t))/2'], t: [0, 0.01], id: 'h', color: 'blue'}},
            {animate: {id: 'h', to: {t: [-1.9, 1.9]}, dur: 3}, at: 0.5}, {draw: {label: [2.7, -1.5], text: R`$x^2 - y^2 = 1$`, color: 'blue'}, at: 3.5}]),
        B("Let's prove it. Square the definitions. Cosh squared x is e to the two x, plus two, plus e to the minus two x, all over four. Sinh squared has minus two in the middle.",
          [{math: R`\cosh^2x = \frac{e^{2x} + 2 + e^{-2x}}{4}, \quad \sinh^2x = \frac{e^{2x} - 2 + e^{-2x}}{4}`, id: 'p1'}],
          R`$\cosh^2x = \frac{e^{2x} + 2 + e^{-2x}}4$ and $\sinh^2x = \frac{e^{2x} - 2 + e^{-2x}}4$.`),
        B("Subtract. The e to the two x terms cancel, so do the e to the minus two x terms. You're left with four over four.",
          [{math: R`\cosh^2x - \sinh^2x \equiv 1`, id: 'id'}, {box: 'id'}], R`$\cosh^2x - \sinh^2x \equiv 1$`, 1.4),
        B("Notice the minus sign, where trig has a plus. That's the hyperbola instead of the circle.",
          [{highlight: 'id'}, {draw: {point: [ch(1), sh(1)], color: 'blue', label: R`$(\cosh t, \sinh t)$`, anchor: 'se'}}]),
        B("Divide through by cosh squared x, and you get another one: one minus tanh squared x is sech squared x. Sech is one over cosh.",
          [{math: R`1 - \tanh^2x \equiv \operatorname{sech}^2x`, id: 'id2'}], R`$1 - \tanh^2x \equiv \operatorname{sech}^2x$`),
        B("Here's a memory aid, called Osborn's rule. Take a trig identity, swap each function for its hyperbolic partner, and change the sign wherever two sines are multiplied together. But in an exam proof, always work from the definitions.",
          [{math: R`\cos^2x + \sin^2x = 1 \;\longrightarrow\; \cosh^2x - \sinh^2x = 1`, note: "Osborn's rule: sin² becomes −sinh²"}]),
        B("Let's prove one. Show that cosh two x equals one plus two sinh squared x. Osborn's rule says that's the partner of cos two x equals one minus two sine squared x.",
          [{clear: 'all'}, {title: 'Example'}, {text: R`Show that $\cosh2x \equiv 1 + 2\sinh^2x$.`, id: 'q'}, {math: R`\cos2x = 1 - 2\sin^2x \;\longrightarrow\; \cosh2x = 1 + 2\sinh^2x`},
            {draw: {fn: '(exp(2*x)+exp(-2*x))/2', domain: [-0.9, 0.9], color: 'blue', label: R`$\cosh 2x$`, labelAt: -0.8, anchor: 'w'}}], R`Show that $\cosh2x \equiv 1 + 2\sinh^2x$.`),
        B("Start from the right. Two sinh squared x is two times e to the two x minus two plus e to the minus two x, over four. That's a half of e to the two x, minus one, plus a half of e to the minus two x.",
          [{math: R`1 + 2\sinh^2x = 1 + \frac{e^{2x} - 2 + e^{-2x}}{2}`, id: 'w1'}], R`$1 + 2\sinh^2x = 1 + \frac{e^{2x} - 2 + e^{-2x}}2$`),
        B("The one and the minus one cancel. What's left is e to the two x plus e to the minus two x, over two. And that's exactly cosh two x.",
          [{math: R`= \frac{e^{2x} + e^{-2x}}{2} = \cosh2x`, id: 'w2'}, {box: 'w2'}, {draw: {fn: '1 + 2*((exp(x)-exp(-x))/2)^2', domain: [-0.9, 0.9], color: 'yellow', dashed: true, label: R`$1 + 2\sinh^2x$`, labelAt: 0.8, anchor: 'e'}}], R`$= \frac{e^{2x} + e^{-2x}}2 = \cosh2x$`, 1.4),
        B("Your turn. Prove that sinh two x equals two sinh x cosh x, from the definitions.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: prove $\sinh2x \equiv 2\sinh x\cosh x$.`, seconds: 35}], R`Prove $\sinh2x \equiv 2\sinh x\cosh x$.`),
        B("Two times e to the x minus e to the minus x, over two, times e to the x plus e to the minus x, over two. The brackets make a difference of two squares: e to the two x minus e to the minus two x, over two. That's sinh two x.",
          [{answer: R`$2\cdot\frac{(e^x - e^{-x})(e^x + e^{-x})}{4} = \frac{e^{2x} - e^{-2x}}{2} = \sinh2x$`},
            {draw: [{fn: '(exp(2*x)-exp(-2*x))/2', domain: [-1, 1], color: 'pink', label: R`$\sinh 2x$`, labelAt: -0.8, anchor: 'w'}, {fn: '2*((exp(x)-exp(-x))/2)*((exp(x)+exp(-x))/2)', domain: [-1, 1], color: 'yellow', dashed: true, label: R`$2\sinh x\cosh x$`, labelAt: 0.8, anchor: 'e'}]}],
          R`$2 \times \frac{(e^x - e^{-x})(e^x + e^{-x})}4 = \frac{e^{2x} - e^{-2x}}2 = \sinh2x$.`, 1.4),
        B("Here's the slip. Copying trig too closely and writing cosh squared x plus sinh squared x equals one. With a plus, you actually get cosh two x.",
          [{math: R`\cosh^2x + \sinh^2x = 1`, id: 'bad'}, {strike: 'bad'}, {math: R`\cosh^2x + \sinh^2x = \cosh2x`, id: 'ok'}],
          R`Not 1: $\cosh^2x + \sinh^2x = \cosh2x$.`),
        B("So the line to keep: cosh squared minus sinh squared is one. To prove any identity, go back to e to the x.",
          [{text: R`$\cosh^2x - \sinh^2x \equiv 1$. Prove identities from the definitions.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 4 */
    {part: 'Solving equations', k: [2, 4], layout: 'split', figure: {view: [-3, 2.2, -1.6, 7], axes: true},
      beats: [
        B("How do you solve an equation like two cosh x plus sinh x equals four? There are two routes, and choosing the right one saves a lot of work.",
          [{title: 'Solving equations'}, {math: R`2\cosh x + \sinh x = 4`},
            {draw: [{fn: '(3*exp(x)+exp(-x))/2', color: 'blue'}, {label: [-0.6, 6.6], text: R`$2\cosh x + \sinh x$`, anchor: 'c', color: 'blue'}, {line: [[0, 4], [1, 4]], color: 'yellow', dashed: true}, {label: [2.1, 4.3], text: '$y = 4$', anchor: 'nw', color: 'yellow'}]}]),
        B("Route one: write everything in exponentials. Two cosh x plus sinh x is two e to the x plus two e to the minus x, plus e to the x minus e to the minus x, all over two.",
          [{math: R`\frac{2(e^x + e^{-x}) + (e^x - e^{-x})}{2} = 4`, id: 'w1'}], R`$\frac{2(e^x + e^{-x}) + (e^x - e^{-x})}2 = 4$`),
        B("Collect: three e to the x plus e to the minus x equals eight.",
          [{math: R`3e^x + e^{-x} = 8`, id: 'w2'}]),
        B("Multiply through by e to the x, and call e to the x u. You get three u squared minus eight u plus one equals nought.",
          [{math: R`3u^2 - 8u + 1 = 0, \quad u = e^x`, id: 'w3'}], R`$3u^2 - 8u + 1 = 0$ with $u = e^x$.`),
        B("The formula gives u equals four plus or minus root thirteen, over three. Is either negative? Root thirteen is about three point six, so both are positive. Keep both.",
          [{math: R`e^x = \frac{4 \pm \sqrt{13}}{3}`, id: 'w4'}], R`$e^x = \frac{4 \pm \sqrt{13}}3$`),
        B("So x is l n of four plus root thirteen, over three, or l n of four minus root thirteen, over three.",
          [{math: R`x = \ln\frac{4 + \sqrt{13}}{3} \ \text{ or } \ \ln\frac{4 - \sqrt{13}}{3}`, id: 'w5'}, {box: 'w5'}],
          R`$x = \ln\frac{4 + \sqrt{13}}3$ or $\ln\frac{4 - \sqrt{13}}3$.`, 1.4),
        B("And the graph agrees. Here's two cosh x plus sinh x, and the line y equals four. They cross twice: once near nought point nine three, and once near minus two point nought three.",
          [{draw: [{point: [0.930, 4], color: 'pink', label: '$0.93$', anchor: 'se'}, {point: [-2.029, 4], color: 'pink', label: '$-2.03$', anchor: 'sw'}]}]),
        B("Route two: if the equation has cosh two x, or squares, use an identity to turn it into a quadratic in one function. Then use the log forms.",
          [{clear: 'all'}, {title: 'Route two: an identity'}, {math: R`\cosh 2x = 1 + 2\sinh^2x`, note: 'swap cosh 2x'}, {math: R`\cosh^2x = 1 + \sinh^2x`, note: 'swap cosh squared'},
            {math: R`\Rightarrow\ a\sinh^2x + b\sinh x + c = 0`, id: 'q2'}, {highlight: 'q2'}]),
        B("Your turn. Solve cosh two x minus five sinh x equals four. Give exact answers as logarithms.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: solve $\cosh2x - 5\sinh x = 4$, exactly.`, seconds: 45}], R`Solve $\cosh2x - 5\sinh x = 4$.`),
        B("Cosh two x is one plus two sinh squared x. So two sinh squared x minus five sinh x minus three equals nought, which factorises: two sinh x plus one, times sinh x minus three. So sinh x is three, or minus a half.",
          [{math: R`2\sinh^2x - 5\sinh x - 3 = 0 \Rightarrow \sinh x = 3 \text{ or } -\tfrac12`, id: 't1'},
            {draw: [{fn: SH, color: 'pink', label: R`$\sinh x$`, labelAt: 1, anchor: 'e'}, {line: [[0, 3], [1, 3]], dashed: true, color: 'yellow'}, {label: [-2.8, 3.1], text: '$y = 3$', anchor: 'ne', color: 'yellow'}, {line: [[0, -0.5], [1, -0.5]], dashed: true, color: 'yellow'}, {label: [-2.8, -0.6], text: R`$y = -\tfrac12$`, anchor: 'se', color: 'yellow'}]}],
          R`$2\sinh^2x - 5\sinh x - 3 = 0$, so $\sinh x = 3$ or $-\frac12$.`),
        B("Both are fine, because sinh takes every value. So x is ar sinh three, l n of three plus root ten. Or ar sinh of minus a half, which is l n of root five minus one, over two.",
          [{answer: R`$x = \ln\left(3 + \sqrt{10}\right)$ or $\ln\frac{\sqrt5 - 1}{2}$`}, {draw: [{point: [1.818, 3], color: 'green', label: '$1.82$', anchor: 'nw'}, {point: [-0.481, -0.5], color: 'green', label: '$-0.48$', anchor: 'se'}]}], R`$x = \ln(3 + \sqrt{10})$ or $x = \ln\frac{\sqrt5 - 1}2$.`, 1.4),
        B("Here's the slip. Throwing away sinh x equals minus a half, as if it were e to the x. Sinh can be negative. Only e to the x, and cosh x below one, need rejecting.",
          [{math: R`\sinh x = -\tfrac12 \text{ (reject)}`, id: 'bad'}, {strike: 'bad'}, {math: R`\sinh x = -\tfrac12 \Rightarrow x = \ln\tfrac{\sqrt5 - 1}{2}\ \checkmark`}], R`Do not reject $\sinh x = -\frac12$: $\sinh$ takes every value.`),
        B("So the line to keep: rewrite in exponentials, or use an identity, to get a quadratic. Then check each root against what the function can actually be.",
          [{text: 'Make a quadratic, then check each root against the range.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 5 */
    {part: 'Differentiating', k: [5, 6], layout: 'split', figure: {view: [-2.4, 2.4, -3.8, 4.4], axes: true},
      beats: [
        B("Here's where hyperbolic functions become really tidy. Their derivatives are each other, with no awkward minus signs.",
          [{title: 'Differentiating'}, {math: R`\sinh x \;\rightleftarrows\; \cosh x`, note: 'each is the derivative of the other'}]),
        B("Differentiate sinh x from the definition. The derivative of e to the x is e to the x, and of e to the minus x is minus e to the minus x. So you get e to the x plus e to the minus x, over two. That's cosh x.",
          [{math: R`\frac{d}{dx}\sinh x = \frac{e^x + e^{-x}}{2} = \cosh x`, id: 'd1'}], R`$\frac{d}{dx}\sinh x = \frac{e^x + e^{-x}}2 = \cosh x$`),
        B("And cosh x differentiates to e to the x minus e to the minus x, over two. That's sinh x. No minus sign, unlike cos.",
          [{math: R`\frac{d}{dx}\cosh x = \sinh x`, id: 'd2'}, {box: 'd1'}, {box: 'd2'}], R`$\frac{d}{dx}\cosh x = \sinh x$`, 1.2),
        B("Watch it. As the tangent slides along cosh x, its gradient is the height of sinh x at the same x. Negative on the left, nought at the bottom, positive on the right.",
          [{draw: [{fn: '(exp(x)+exp(-x))/2', color: 'blue', label: R`$\cosh x$`, labelAt: -1.9, anchor: 'e'}, {fn: '(exp(x)-exp(-x))/2', color: 'pink', label: R`$\sinh x$`, labelAt: -1.2, anchor: 'se'},
            {line: [[-1.8, ch(-1.8)], [-0.8, ch(-1.8) + sh(-1.8)]], id: 'tan', color: 'yellow'}, {point: [-1.8, ch(-1.8)], id: 'tp', color: 'yellow'}, {point: [-1.8, sh(-1.8)], id: 'gp', color: 'pink'}]}].concat(slide)),
        B("Now tanh. Use the quotient rule on sinh over cosh. The top becomes cosh squared minus sinh squared, which is one. So the derivative is one over cosh squared: sech squared x.",
          [{math: R`\frac{d}{dx}\tanh x = \frac{\cosh^2x - \sinh^2x}{\cosh^2x} = \operatorname{sech}^2x`, id: 'd3'}, {box: 'd3'},
            {clear: 'figure'}, {draw: [{fn: TH, color: 'yellow', label: R`$\tanh x$`, labelAt: 2, anchor: 'n'}, {fn: '4/(exp(x)+exp(-x))^2', color: 'pink', label: R`$\operatorname{sech}^2x$`, labelAt: -1.4, anchor: 'n'}]}],
          R`$\frac{d}{dx}\tanh x = \frac{\cosh^2x - \sinh^2x}{\cosh^2x} = \operatorname{sech}^2x$`, 1.2),
        B("The chain rule works as usual. Tanh three x differentiates to three sech squared three x.",
          [{math: R`\frac{d}{dx}\tanh3x = 3\operatorname{sech}^23x`, id: 'd4'}, {draw: {fn: '(exp(3*x)-exp(-3*x))/(exp(3*x)+exp(-3*x))', color: 'yellow', dashed: true}}, {draw: {label: [-2.3, -1.45], text: R`$\tanh 3x$ (dashed)`, anchor: 'e', color: 'yellow'}}]),
        B("And the inverses? Let y be ar sinh x, so x is sinh y. Then d x by d y is cosh y, which is the square root of one plus sinh squared y. That's the square root of one plus x squared.",
          [{clear: 'all'}, {title: 'The inverses'}, {math: R`x = \sinh y \Rightarrow \frac{dx}{dy} = \cosh y = \sqrt{1 + x^2}`, id: 'i1'},
            {draw: [{fn: 'ln(x+sqrt(x^2+1))', color: 'pink', label: R`$\operatorname{arsinh}x$`, labelAt: -1.9, anchor: 'n'}]}],
          R`$x = \sinh y$, so $\frac{dx}{dy} = \cosh y = \sqrt{1 + x^2}$.`),
        B("Flip it over. The derivative of ar sinh x is one over the square root of x squared plus one. And in the same way, ar cosh x gives one over the square root of x squared minus one.",
          [{math: R`\frac{d}{dx}\operatorname{arsinh}x = \frac{1}{\sqrt{x^2 + 1}}, \quad \frac{d}{dx}\operatorname{arcosh}x = \frac{1}{\sqrt{x^2 - 1}}`, id: 'i2'}, {box: 'i2'},
            {draw: [{fn: '1/sqrt(x^2+1)', color: 'pink', dashed: true, label: R`$\frac{1}{\sqrt{x^2 + 1}}$`, labelAt: 0, anchor: 'n'}, {fn: 'ln(x+sqrt(x^2-1))', domain: [1, 2.4], color: 'green', label: R`$\operatorname{arcosh}x$`, labelAt: 2.2, anchor: 's'}]}],
          R`$\frac{d}{dx}\operatorname{arsinh}x = \frac{1}{\sqrt{x^2 + 1}}$ and $\frac{d}{dx}\operatorname{arcosh}x = \frac{1}{\sqrt{x^2 - 1}}$.`, 1.4),
        B("Let's use them. Differentiate x cosh two x. It's a product: cosh two x, plus x times two sinh two x.",
          [{clear: 'all'}, {title: 'Example'}, {math: R`\frac{d}{dx}(x\cosh2x) = \cosh2x + 2x\sinh2x`, id: 'w1'},
            {draw: [{fn: 'x*(exp(2*x)+exp(-2*x))/2', domain: [-1.05, 1.05], color: 'blue', label: R`$x\cosh 2x$`, labelAt: -0.9, anchor: 'e'}, {fn: '(exp(2*x)+exp(-2*x))/2 + x*(exp(2*x)-exp(-2*x))', domain: [-0.65, 0.65], color: 'yellow', dashed: true, label: 'gradient', labelAt: -0.55, anchor: 'w'}]}], R`$\frac{d}{dx}(x\cosh2x) = \cosh2x + 2x\sinh2x$`),
        B("And ar cosh of two x: the chain rule gives two, over the square root of two x squared minus one. That's two over the square root of four x squared minus one.",
          [{math: R`\frac{d}{dx}\operatorname{arcosh}2x = \frac{2}{\sqrt{4x^2 - 1}}`, id: 'w2'}, {box: 'w2'},
            {clear: 'figure'}, {draw: [{fn: 'ln(2*x+sqrt(4*x^2-1))', domain: [0.5, 2.4], color: 'green', label: R`$\operatorname{arcosh}2x$`, labelAt: 2.1, anchor: 'n'}, {fn: '2/sqrt(4*x^2-1)', domain: [0.56, 2.4], color: 'yellow', dashed: true, label: 'gradient', labelAt: 1.2, anchor: 'se'}]}], R`$\frac{d}{dx}\operatorname{arcosh}2x = \frac{2}{\sqrt{4x^2 - 1}}$`, 1.2),
        B("Your turn. Differentiate sinh squared three x, and simplify using an identity.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: differentiate $\sinh^2 3x$.`, seconds: 30}], R`Differentiate $\sinh^2 3x$.`),
        B("The chain rule twice: two sinh three x, times cosh three x, times three. That's six sinh three x cosh three x. And two sinh cosh is sinh of double, so it's three sinh six x.",
          [{answer: R`$6\sinh3x\cosh3x = 3\sinh6x$`}], R`$6\sinh3x\cosh3x = 3\sinh6x$.`, 1.4),
        B("Here's the slip. Bringing the minus sign over from trig. The derivative of cosh x is sinh x, not minus sinh x.",
          [{clear: 'figure'}, {draw: [{fn: CH, color: 'blue', label: R`$\cosh x$`, labelAt: -1.9, anchor: 'e'}, {line: [[1, ch(1)], [2, ch(1) + sh(1)]], color: 'yellow'}, {point: [1, ch(1)], color: 'yellow', label: 'gradient > 0', anchor: 'se'}]},
            {math: R`\frac{d}{dx}\cosh x = -\sinh x`, id: 'bad'}, {strike: 'bad'}], R`Not $-\sinh x$: $\frac{d}{dx}\cosh x = \sinh x$.`),
        B("So the line to keep: sinh and cosh differentiate to each other, tanh gives sech squared, and the inverses give one over a square root.",
          [{text: R`$\sinh \leftrightarrow \cosh$, $\tanh \to \operatorname{sech}^2$, inverses $\to \frac{1}{\sqrt{x^2 \pm 1}}$.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 6 */
    {part: 'Integrating, and the arsinh integral', k: [6, 7], layout: 'split', figure: {view: [-4.2, 4.2, -0.12, 1.12], axes: true},
      beats: [
        B("Every derivative, read backwards, is an integral. So the integral of cosh x is sinh x, and the integral of sinh x is cosh x. Plus a constant.",
          [{title: 'Integrating'}, {math: R`\int\cosh x\,dx = \sinh x + c, \quad \int\sinh x\,dx = \cosh x + c`, id: 'i1'}],
          R`$\int\cosh x\,dx = \sinh x + c$ and $\int\sinh x\,dx = \cosh x + c$.`),
        B("And from tanh, the integral of sech squared x is tanh x. With a chain rule inside, divide by the inner factor: the integral of sech squared three x is a third tanh three x.",
          [{math: R`\int\operatorname{sech}^2 3x\,dx = \tfrac13\tanh3x + c`, id: 'i2'}], R`$\int\operatorname{sech}^23x\,dx = \frac13\tanh3x + c$`),
        B("Now the real prize. You just saw that ar sinh x differentiates to one over the square root of x squared plus one. So that integral is ar sinh x.",
          [{math: R`\int\frac{1}{\sqrt{x^2 + 1}}\,dx = \operatorname{arsinh}x + c`, id: 'i3'},
            {draw: [{fn: '1/sqrt(x^2+a^2)', params: {a: 1}, color: 'blue', id: 'g'}, {label: [-4, 1.0], text: R`$y = \frac{1}{\sqrt{x^2 + a^2}}$`, anchor: 'e', color: 'blue'}, {label: [2.2, 0.75], text: '$a = 1$', id: 'la1'}]}]),
        B("With a squared instead of one, it becomes ar sinh of x over a. Check it by differentiating: the chain rule gives one over a, times one over the square root of x over a, squared, plus one. Tidy it up, and you get one over the square root of x squared plus a squared.",
          [{math: R`\int\frac{1}{\sqrt{x^2 + a^2}}\,dx = \operatorname{arsinh}\frac xa + c`, id: 'i4'}, {box: 'i4'},
            {fade: 'la1'}, {animate: {id: 'g', to: {params: {a: 3}}, dur: 2.5}}, {draw: {label: [2.8, 0.42], text: '$a = 3$', id: 'la3'}, at: 2.8}],
          R`$\int\frac{1}{\sqrt{x^2 + a^2}}\,dx = \operatorname{arsinh}\frac xa + c$`, 1.4),
        B("Let's find the area under one over the square root of x squared plus nine, from nought to three.",
          [{clear: 'board'}, {title: 'Example'}, {math: R`\int_0^3\frac{1}{\sqrt{x^2 + 9}}\,dx`, id: 'q'},
            {draw: [{shade: {fn: '1/sqrt(x^2+9)', to2: '0', from: 0, to: 3}, color: 'green', id: 'sh'}, {seg: [[3, 0], [3, 1 / Math.sqrt(18)]], color: 'green', id: 'x3'}]}],
          R`Find $\int_0^3\frac{1}{\sqrt{x^2 + 9}}\,dx$.`),
        B("Here a is three. So it's ar sinh of x over three, from nought to three. That's ar sinh one, minus ar sinh nought, which is nought.",
          [{math: R`= \left[\operatorname{arsinh}\tfrac x3\right]_0^3 = \operatorname{arsinh}1`, id: 'w1'}], R`$= \left[\operatorname{arsinh}\frac x3\right]_0^3 = \operatorname{arsinh}1$`),
        B("And the log form turns ar sinh one into l n of one plus root two. About nought point eight eight.",
          [{math: R`= \ln\left(1 + \sqrt2\right) \approx 0.881`, id: 'w2'}, {box: 'w2'}, {draw: {label: [1.5, 0.12], text: R`$\approx 0.881$`, color: 'green'}}], R`$= \ln(1 + \sqrt2) \approx 0.881$`, 1.4),
        B("What if the quadratic isn't just x squared plus a number? Complete the square. x squared plus four x plus thirteen is x plus two, squared, plus nine.",
          [{clear: 'all'}, {title: 'Completing the square'}, {math: R`\int\frac{dx}{\sqrt{x^2 + 4x + 13}} = \int\frac{dx}{\sqrt{(x + 2)^2 + 9}}`, id: 'c1'},
            {draw: [{fn: '1/sqrt(x^2+9)', color: 'muted', dashed: true}, {fn: '1/sqrt((x+h)^2+9)', params: {h: 0}, color: 'blue', id: 'sq'}]},
            {animate: {id: 'sq', to: {params: {h: 2}}, dur: 2}, at: 2.2}, {draw: {seg: [[0, 0.42], [-2, 0.42]], arrow: true, color: 'yellow'}, at: 4.3}, {draw: {label: [-1, 0.44], text: 'shift 2 left', anchor: 'n', color: 'yellow'}, at: 4.5}],
          R`$x^2 + 4x + 13 = (x + 2)^2 + 9$`),
        B("Now it's the same form, with x plus two in place of x. So it's ar sinh of x plus two, over three, plus c.",
          [{math: R`= \operatorname{arsinh}\frac{x + 2}{3} + c`, id: 'c2'}, {box: 'c2'}], R`$= \operatorname{arsinh}\frac{x + 2}3 + c$`, 1.2),
        B("Your turn. Find the integral of one over the square root of four x squared plus nine.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $\int\frac{1}{\sqrt{4x^2 + 9}}\,dx$.`, seconds: 35}], R`Find $\int\frac{1}{\sqrt{4x^2 + 9}}\,dx$.`),
        B("Take out the four: it's a half, times one over the square root of x squared plus nine quarters. So a is three halves, and the answer is a half ar sinh of two x over three, plus c.",
          [{answer: R`$\frac12\operatorname{arsinh}\frac{2x}{3} + c$`}], R`$\frac12\int\frac{1}{\sqrt{x^2 + \frac94}}\,dx = \frac12\operatorname{arsinh}\frac{2x}3 + c$.`, 1.4),
        B("Here's the slip. Forgetting the a. The integral of one over the square root of x squared plus nine is ar sinh of x over three, not ar sinh x.",
          [{math: R`\int\frac{1}{\sqrt{x^2 + 9}}\,dx = \operatorname{arsinh}x + c`, id: 'bad'}, {strike: 'bad'}], R`Not $\operatorname{arsinh}x$: it is $\operatorname{arsinh}\frac x3$.`),
        B("So the line to keep: get it into the form x squared plus a squared, under a square root. Then it's ar sinh of x over a.",
          [{text: R`$\int\frac{1}{\sqrt{x^2 + a^2}}\,dx = \operatorname{arsinh}\frac xa + c$`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 7 */
    {part: 'The arcosh integral and substitutions', k: [8], layout: 'split', figure: {view: [0, 5.8, -0.15, 1.7], axes: true},
      beats: [
        B("Last part. What if there's a minus inside the square root: x squared minus a squared? Then ar cosh takes over.",
          [{title: 'The arcosh integral'}, {math: R`\int\frac{1}{\sqrt{x^2 - a^2}}\,dx\ ?`},
            {draw: [{fn: '1/sqrt(x^2-9)', domain: [3.01, 5.8], color: 'blue', label: R`$\frac{1}{\sqrt{x^2 - 9}}$`, labelAt: 4.8, anchor: 'ne'}, {seg: [[3, 0], [3, 1.7]], dashed: true, color: 'muted'}, {label: [3, 1.45], text: '$x = a$', anchor: 'w', color: 'muted'}]}]),
        B("Ar cosh x differentiates to one over the square root of x squared minus one. So the integral of one over the square root of x squared minus a squared is ar cosh of x over a. That's for x bigger than a.",
          [{math: R`\int\frac{1}{\sqrt{x^2 - a^2}}\,dx = \operatorname{arcosh}\frac xa + c, \quad x > a`, id: 'i1'}, {box: 'i1'}],
          R`$\int\frac{1}{\sqrt{x^2 - a^2}}\,dx = \operatorname{arcosh}\frac xa + c$ for $x > a$.`, 1.4),
        B("Why do both of these work? Because of cosh squared minus sinh squared equals one. Let's see that with a substitution, which is also how you handle integrals that don't quite match.",
          [{math: R`x = a\sinh u:\quad x^2 + a^2 = a^2(\sinh^2u + 1) = a^2\cosh^2u`, id: 's1'}, {math: R`x = a\cosh u:\quad x^2 - a^2 = a^2(\cosh^2u - 1) = a^2\sinh^2u`, id: 's2'}, {highlight: 's2'}]),
        B("Find the integral of one over the square root of nine x squared minus four, using x equals two thirds cosh u.",
          [{clear: 'all'}, {title: 'Example'}, {math: R`\int\frac{1}{\sqrt{9x^2 - 4}}\,dx, \quad x = \tfrac23\cosh u`, id: 'q'},
            {draw: [{fn: '1/sqrt(9*x^2-4)', domain: [0.672, 5.8], color: 'blue', label: R`$\frac{1}{\sqrt{9x^2 - 4}}$`, labelAt: 2.2, anchor: 'ne'}, {seg: [[2 / 3, 0], [2 / 3, 1.7]], dashed: true, color: 'muted'}, {label: [2 / 3, 1.45], text: R`$x = \tfrac23$`, anchor: 'e', color: 'muted'}]}],
          R`Find $\int\frac{1}{\sqrt{9x^2 - 4}}\,dx$ using $x = \frac23\cosh u$.`),
        B("Why two thirds? Because then nine x squared is four cosh squared u, and nine x squared minus four is four, cosh squared u minus one. That's four sinh squared u.",
          [{math: R`9x^2 - 4 = 4\cosh^2u - 4 = 4\sinh^2u`, id: 'w1'}], R`$9x^2 - 4 = 4\cosh^2u - 4 = 4\sinh^2u$`),
        B("So the square root is two sinh u. And d x is two thirds sinh u, d u.",
          [{math: R`\sqrt{9x^2 - 4} = 2\sinh u, \quad dx = \tfrac23\sinh u\,du`, id: 'w2'}], R`$\sqrt{9x^2 - 4} = 2\sinh u$, $dx = \frac23\sinh u\,du$`),
        B("Put it together. The sinh u cancels, leaving a third. The integral of a third, d u, is u over three.",
          [{math: R`\int\frac{\frac23\sinh u}{2\sinh u}\,du = \int\tfrac13\,du = \tfrac u3 + c`, id: 'w3'}], R`$\int\frac{\frac23\sinh u}{2\sinh u}\,du = \frac u3 + c$`),
        B("And u is ar cosh of three x over two. So the answer is a third ar cosh of three x over two, plus c.",
          [{math: R`= \tfrac13\operatorname{arcosh}\frac{3x}{2} + c`, id: 'w4'}, {box: 'w4'}], R`$= \frac13\operatorname{arcosh}\frac{3x}2 + c$`, 1.4),
        B("Your turn. Evaluate the integral from three to five of one over the square root of x squared minus nine. Give an exact answer.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $\int_3^5\frac{1}{\sqrt{x^2 - 9}}\,dx$, exactly.`, seconds: 35},
            {draw: [{fn: '1/sqrt(x^2-9)', domain: [3.02, 5.6], color: 'blue'}, {shade: {fn: '1/sqrt(x^2-9)', to2: '0', from: 3.02, to: 5}, color: 'green'}]}],
          R`Evaluate $\int_3^5\frac{1}{\sqrt{x^2 - 9}}\,dx$.`),
        B("It's ar cosh of five thirds, minus ar cosh one, which is nought. And ar cosh of five thirds is l n of five thirds plus four thirds: l n three. The curve shoots up at three, but the area is still finite.",
          [{answer: R`$\operatorname{arcosh}\frac53 - \operatorname{arcosh}1 = \ln3$`}, {draw: {label: [4.1, 0.12], text: R`$\ln 3$`, color: 'green'}}], R`$\operatorname{arcosh}\frac53 - \operatorname{arcosh}1 = \ln3$.`, 1.4),
        B("Here's the slip. Mixing up the two. A plus inside the square root means ar sinh. A minus means ar cosh.",
          [{math: R`\int\frac{1}{\sqrt{x^2 - 9}}\,dx = \operatorname{arsinh}\frac x3 + c`, id: 'bad'}, {strike: 'bad'}], R`Not $\operatorname{arsinh}$: with a minus it is $\operatorname{arcosh}\frac x3$.`),
        B("So the line to keep: plus a squared gives ar sinh, minus a squared gives ar cosh. And when it doesn't match, substitute a sinh u or a cosh u, and let the identity clear the square root.",
          [{text: R`$x^2 + a^2$: $\operatorname{arsinh}$. $x^2 - a^2$: $\operatorname{arcosh}$. Otherwise substitute.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]}
  ]};
})();
