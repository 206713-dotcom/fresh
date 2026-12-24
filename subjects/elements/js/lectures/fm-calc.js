/* Elements lecture: Methods in calculus (Pearson Edexcel 9FM0, Core Pure 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-calc",
 "viz": [
  "plot",
  {
   "f": [
    "1/x^2"
   ],
   "x": [
    0,
    6
   ],
   "y": [
    0,
    2
   ],
   "sx": 1,
   "sy": 0.5,
   "shade": [
    0,
    1,
    6
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "1/sqrt(x)"
    ],
    "x": [
     0,
     5
    ],
    "y": [
     0,
     4
    ],
    "sx": 1,
    "sy": 1,
    "shade": [
     0,
     0.02,
     4
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "sin(x)"
    ],
    "x": [
     0,
     3.3
    ],
    "y": [
     -0.2,
     1.2
    ],
    "sx": 0.5,
    "sy": 0.25,
    "hl": [
     0.6366
    ],
    "shade": [
     0,
     0,
     "pi"
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "1/(1+x^2)"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -0.2,
     1.2
    ],
    "sx": 1,
    "sy": 0.25
   }
  ],
  "5": [
   "plot",
   {
    "f": [
     "1/(9+x^2)"
    ],
    "x": [
     -6,
     6
    ],
    "y": [
     -0.03,
     0.14
    ],
    "sx": 1,
    "sy": 0.05,
    "shade": [
     0,
     0,
     3
    ]
   }
  ]
 },
 "hook": "So today, we're going to push integration into some strange places. And by the end, you'll be able to find the area under a curve that stretches off to infinity, and still get a finite answer. Have a look at the curve y equals one over x squared. It goes on forever to the right, never quite touching the axis. You'd think the area under it must be infinite. But here's the surprise: from one to infinity, it's exactly one.",
 "ideas": [
  "So how do you integrate all the way to infinity? You can't put infinity into a formula, so we sneak up on it. Replace the infinite limit with a letter, t, and integrate as usual. Then ask what happens as t gets bigger and bigger. If the answer settles down to a number, the integral converges, and that number is its value. If it grows without limit, the integral diverges, and it has no value.",
  "There's a second kind of improper integral. Sometimes the limits are fine, but the function blows up at one end. One over root x, for example, shoots up at x equals zero. The trick is the same: replace the bad end with t, integrate, then let t tend to that end. From nought to four, this one comes to exactly four. So a curve can go infinitely high and still trap a finite area.",
  "What's the average height of a curve? Picture the area under it, then flatten it into a rectangle with the same width and the same area. The height of that rectangle is the mean value. So it's the integral from a to b, divided by b minus a. Have a look at sine x from nought to pi: its mean value is two over pi, about nought point six four.",
  "Now the inverse trig functions. The derivative of arc sine x is one over the square root of one minus x squared. And the derivative of arc tan x is one over one plus x squared. So where do they come from? Well, write y equals arc sine x, so sine y equals x. Differentiate implicitly, and use cos squared equals one minus sine squared.",
  "Arc cos is just like arc sine, but with a minus sign. That makes sense: arc sine x plus arc cos x is always pi over two, so their derivatives must cancel. And the chain rule works as usual. The derivative of arc tan of x squared is two x, over one plus x to the four. Don't forget to multiply by the derivative of the inside.",
  "So here's the payoff for integration. Turn those derivatives round, and you get two standard integrals. The integral of one over a squared plus x squared is one over a, times arc tan of x over a. And the integral of one over the square root of a squared minus x squared is arc sine of x over a. Watch the one over a: it's there for arc tan, but not for arc sine.",
  "What if the integral doesn't quite match? Then choose a substitution that makes it match. For the square root of a squared minus x squared, try x equals a sine theta, because one minus sine squared is cos squared. For a squared plus x squared, try x equals a tan theta, because one plus tan squared is sec squared. And for something like one over four plus nine x squared, take the nine out first, so x squared stands alone.",
  "Finally, partial fractions with a quadratic factor that won't factorise, like x squared plus four. Its numerator is a linear expression, A x plus B, not just a constant. When you integrate, split it into two pieces. The A x part gives a logarithm, because the top is a multiple of the derivative of the bottom. The constant part gives an arc tan."
 ],
 "trap": "An improper integral might not have a value at all. Replace the awkward limit with t and show the limit, rather than just substituting infinity.",
 "examples": [
  {
   "q": "Evaluate $\\displaystyle\\int_1^\\infty \\frac{1}{x^2}\\,dx$.",
   "steps": [
    "\\int_1^t x^{-2}\\,dx = \\left[-\\tfrac1x\\right]_1^t = 1 - \\tfrac1t",
    "\\text{As } t \\to \\infty,\\ \\tfrac1t \\to 0",
    "\\int_1^\\infty \\tfrac{1}{x^2}\\,dx = 1"
   ],
   "a": "1"
  },
  {
   "q": "Evaluate $\\displaystyle\\int_0^4 \\frac{1}{\\sqrt x}\\,dx$.",
   "steps": [
    "\\int_t^4 x^{-\\frac12}\\,dx = \\left[2\\sqrt x\\right]_t^4 = 4 - 2\\sqrt t",
    "\\text{As } t \\to 0,\\ 2\\sqrt t \\to 0",
    "\\int_0^4 \\dfrac{1}{\\sqrt x}\\,dx = 4"
   ],
   "a": "4",
   "say": [
    "The integrand is undefined at nought, so replace nought by t and integrate.",
    "As t tends to nought, two root t tends to nought.",
    "So the integral converges, to four."
   ]
  },
  {
   "q": "Differentiate $\\arcsin x + x\\sqrt{1 - x^2}$, simplifying your answer.",
   "steps": [
    "\\dfrac{d}{dx}\\arcsin x = \\dfrac{1}{\\sqrt{1 - x^2}}",
    "\\dfrac{d}{dx}\\left(x\\sqrt{1 - x^2}\\right) = \\sqrt{1 - x^2} - \\dfrac{x^2}{\\sqrt{1 - x^2}}",
    "\\text{Total: } \\dfrac{1 + (1 - x^2) - x^2}{\\sqrt{1 - x^2}} = \\dfrac{2(1 - x^2)}{\\sqrt{1 - x^2}}",
    "= 2\\sqrt{1 - x^2}"
   ],
   "a": "2\\sqrt{1 - x^2}",
   "say": [
    "The derivative of arc sine x is one over root one minus x squared.",
    "Use the product rule on the second part.",
    "Put everything over root one minus x squared.",
    "And simplify: two root one minus x squared."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int \\frac{1}{4 + 9x^2}\\,dx$.",
   "steps": [
    "\\dfrac{1}{4 + 9x^2} = \\dfrac19 \\cdot \\dfrac{1}{\\frac49 + x^2}",
    "\\int = \\dfrac19 \\cdot \\dfrac32\\arctan\\dfrac{3x}{2}",
    "= \\tfrac16\\arctan\\tfrac{3x}{2} + c"
   ],
   "a": "\\tfrac16\\arctan\\tfrac{3x}{2} + c",
   "say": [
    "Take the nine out, so it's a ninth of one over four ninths plus x squared. Here a is two thirds.",
    "Use the arc tan integral: one over a is three halves.",
    "Multiply out: a sixth arc tan of three x over two, plus c."
   ]
  },
  {
   "q": "Find $\\displaystyle\\int \\frac{3x^2 + 3x + 5}{(x + 1)(x^2 + 4)}\\,dx$.",
   "steps": [
    "\\dfrac{3x^2 + 3x + 5}{(x + 1)(x^2 + 4)} = \\dfrac{A}{x + 1} + \\dfrac{Bx + C}{x^2 + 4}",
    "x = -1: \\ 5A = 5 \\Rightarrow A = 1",
    "x^2: \\ A + B = 3 \\Rightarrow B = 2;\\quad \\text{constants: } 4A + C = 5 \\Rightarrow C = 1",
    "\\int\\left(\\dfrac{1}{x + 1} + \\dfrac{2x}{x^2 + 4} + \\dfrac{1}{x^2 + 4}\\right)dx",
    "= \\ln|x + 1| + \\ln(x^2 + 4) + \\tfrac12\\arctan\\tfrac x2 + c"
   ],
   "a": "\\ln|x + 1| + \\ln(x^2 + 4) + \\tfrac12\\arctan\\tfrac x2 + c",
   "say": [
    "The quadratic factor gets a linear numerator, B x plus C.",
    "Put x equals minus one: five A equals five, so A is one.",
    "Compare the x squared terms and the constants: B is two and C is one.",
    "Split the quadratic part into two pieces.",
    "The two x piece gives a logarithm, and the one gives an arc tan."
   ]
  },
  {
   "q": "Show that $\\displaystyle\\int_1^\\infty \\frac1x\\,dx$ does not converge.",
   "steps": [
    "\\int_1^t \\tfrac1x\\,dx = \\left[\\ln x\\right]_1^t = \\ln t",
    "\\ln t \\to \\infty \\text{ as } t \\to \\infty",
    "\\text{So the integral diverges}"
   ],
   "a": "\\text{diverges}",
   "say": [
    "Replace infinity by t: the integral is l n t.",
    "As t gets larger, l n t grows without limit.",
    "So the integral has no value: it diverges. Compare that with one over x squared, which converged."
   ]
  },
  {
   "q": "Find the mean value of $\\sin x$ on the interval $[0, \\pi]$.",
   "steps": [
    "\\dfrac{1}{\\pi}\\int_0^\\pi \\sin x\\,dx = \\dfrac1\\pi\\left[-\\cos x\\right]_0^\\pi",
    "= \\dfrac{2}{\\pi}"
   ],
   "a": "\\tfrac2\\pi"
  },
  {
   "q": "Find $\\displaystyle\\int_0^3 \\frac{1}{9 + x^2}\\,dx$.",
   "steps": [
    "\\int \\dfrac{1}{3^2 + x^2}\\,dx = \\tfrac13\\arctan\\tfrac x3",
    "\\left[\\tfrac13\\arctan\\tfrac x3\\right]_0^3 = \\tfrac13 \\cdot \\tfrac\\pi4",
    "= \\tfrac{\\pi}{12}"
   ],
   "a": "\\tfrac\\pi{12}"
  }
 ]
});

/* The lesson's own video, in short parts, one syllabus point each (written by hand; js/vx/build.js plays it). */
(function () {
  var R = String.raw;
  var B = function (say, d, t, pause) { var o = {say: say, do: d || []}; if (t) o.t = t; if (pause != null) o.pause = pause; return o; };
  /* a comb of heights under y = root x, for "you can't add up all the heights" */
  var comb = [[0.25, 0]];
  for (var cx = 0.25; cx <= 4.01; cx += 0.25) comb.push([cx, 0], [cx, Math.sqrt(cx)], [cx, 0]);

  EL.lec.specs['fm-calc'].video = {asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    {part: 'Integrating to infinity', k: [0], layout: 'split', figure: {view: [-0.3, 10.5, -0.12, 1.25], axes: true},
      beats: [
        B("So today, we're going to start with areas that stretch out to infinity. And by the end of this part, you'll be able to tell whether such an area is finite, and find it when it is.",
          [{title: 'Improper integrals'}, {draw: {seg: [[4, 0.35], [10.2, 0.35]], arrow: true, color: 'muted', label: R`$\to \infty$`, anchor: 'n', id: 'pv'}}]),
        B("Here's a puzzle. The curve y equals one over x squared goes on for ever to the right, never quite touching the axis. Is the area under it, from one onwards, finite or infinite?",
          [{fade: 'pv'}, {draw: {fn: '1/x^2', domain: [0.88, 10.5], color: 'blue', label: R`$y = \frac{1}{x^2}$`, id: 'f'}}]),
        B("You can't put infinity into a formula. So sneak up on it. Find the area from one up to some number t, then see what happens as t grows.",
          [{draw: [{shade: {fn: '1/x^2', to2: '0', from: 1, to: 2}, color: 'green', id: 'sh'}, {seg: [[1, 0], [1, 1]], color: 'muted', dashed: true}, {seg: [[2, 0], [2, 0.5]], color: 'yellow', label: '$t$', labelAt: 1, anchor: 'n', id: 'tm'}]}]),
        B("Integrate as usual. The integral of x to the minus two is minus one over x. From one to t, that's one minus one over t.",
          [{math: R`\int_1^t \frac{1}{x^2}\,dx = \left[-\frac1x\right]_1^t = 1 - \frac1t`, id: 'w1'}], R`$\int_1^t\frac{1}{x^2}\,dx = \left[-\frac1x\right]_1^t = 1 - \frac1t$`),
        B("Now push t out. Ten, a hundred, a million. One over t shrinks towards nought, so the area creeps up towards one, and never gets past it.",
          [{animate: {id: 'sh', to: {shade: {to: 10.4}}, dur: 3}}, {animate: {id: 'tm', to: {seg: [[10.4, 0], [10.4, 0.5]]}, dur: 3}, at: 0},
            {table: [[R`$t$`, R`$10$`, R`$100$`, R`$10^6$`], [R`$1 - \frac1t$`, R`$0.9$`, R`$0.99$`, R`$0.999999$`]]}]),
        B("So the area is one. An infinitely long region with a finite area.",
          [{math: R`\int_1^\infty \frac{1}{x^2}\,dx = \lim_{t \to \infty}\left(1 - \frac1t\right) = 1`, id: 'w2'}, {box: 'w2'}],
          R`$\int_1^\infty\frac{1}{x^2}\,dx = \lim_{t \to \infty}\left(1 - \frac1t\right) = 1$`, 1.4),
        B("That's an improper integral. In general, replace the infinite limit with t, integrate, and take the limit as t tends to infinity. If the limit exists, the integral converges.",
          [{clear: 'board'}, {title: 'The definition'}, {math: R`\int_a^\infty f(x)\,dx = \lim_{t \to \infty}\int_a^t f(x)\,dx`, id: 'def'}, {box: 'def'}],
          R`$\int_a^\infty f(x)\,dx = \lim_{t \to \infty}\int_a^t f(x)\,dx$`, 1.2),
        B("But does every curve that falls to nought give a finite area? No. Try one over x. It looks almost the same.",
          [{fade: 'tm'}, {draw: {fn: '1/x', domain: [0.8, 10.5], color: 'pink', dashed: true, label: R`$\frac1x$`, id: 'g'}}]),
        B("The integral from one to t is l n t. And l n t grows without limit: slowly, but for ever. So this integral diverges. There's no area to find.",
          [{math: R`\int_1^t\frac1x\,dx = \ln t \to \infty`, id: 'w3'}, {draw: {shade: {fn: '1/x', to2: '1/x^2', from: 1, to: 10.4}, color: 'pink', id: 'sg'}}], R`$\int_1^t\frac1x\,dx = \ln t \to \infty$: it diverges.`, 1.2),
        B("So it's a race. One over x squared falls fast enough, and one over x doesn't. That's why you always have to work out the limit, not guess.",
          [{highlight: 'f'}, {highlight: 'g'}, {math: R`\frac{1}{x^2}: \text{ converges} \qquad \frac1x: \text{ diverges}`, id: 'race'}]),
        B("Let's do one. Evaluate the integral from nought to infinity of e to the minus two x.",
          [{clear: 'all'}, {title: 'Example'}, {math: R`\int_0^\infty e^{-2x}\,dx`, id: 'q'}, {draw: {fn: 'exp(-2*x)', domain: [0, 10.5], color: 'blue', label: R`$y = e^{-2x}$`, labelAt: 1.2, anchor: 'ne'}}], R`Evaluate $\int_0^\infty e^{-2x}\,dx$.`),
        B("Integrate up to t: minus a half e to the minus two x, from nought to t. That's a half, minus a half e to the minus two t.",
          [{math: R`\int_0^t e^{-2x}\,dx = \left[-\tfrac12e^{-2x}\right]_0^t = \tfrac12 - \tfrac12e^{-2t}`, id: 'e1'}, {draw: [{shade: {fn: 'exp(-2*x)', to2: '0', from: 0, to: 1}, color: 'green', id: 'es'}, {seg: [[1, 0], [1, 0.5]], color: 'yellow', label: '$t$', labelAt: 1, anchor: 'n', id: 'et'}]}], R`$\int_0^t e^{-2x}\,dx = \frac12 - \frac12e^{-2t}$`),
        B("As t tends to infinity, e to the minus two t tends to nought. So the integral is a half.",
          [{animate: {id: 'es', to: {shade: {to: 10.4}}, dur: 2.5}}, {animate: {id: 'et', to: {seg: [[10.4, 0], [10.4, 0.5]]}, dur: 2.5}, at: 0}, {math: R`\lim_{t \to \infty}\left(\tfrac12 - \tfrac12e^{-2t}\right) = \tfrac12`, id: 'e2'}, {box: 'e2'}], R`$\lim_{t \to \infty}\left(\frac12 - \frac12e^{-2t}\right) = \frac12$`, 1.4),
        B("Your turn. Evaluate the integral from four to infinity of x to the minus three halves. Show the limit.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $\int_4^\infty x^{-3/2}\,dx$, showing the limit.`, seconds: 30},
            {draw: [{fn: 'x^(-1.5)', domain: [0.75, 10.5], color: 'blue', label: R`$y = x^{-3/2}$`, labelAt: 1.1, anchor: 'e'}, {seg: [[4, 0], [4, 0.5]], color: 'muted', dashed: true, label: '$4$', labelAt: 1, anchor: 'n'}]}], R`Evaluate $\int_4^\infty x^{-3/2}\,dx$.`),
        B("The integral of x to the minus three halves is minus two over root x. From four to t, that's one minus two over root t. As t tends to infinity, that tends to one.",
          [{answer: R`$\lim_{t\to\infty}\left(1 - \frac{2}{\sqrt t}\right) = 1$`}, {draw: {shade: {fn: 'x^(-1.5)', to2: '0', from: 4, to: 10.4}, color: 'green'}}], R`$\int_4^t x^{-3/2}\,dx = 1 - \frac{2}{\sqrt t} \to 1$.`, 1.4),
        B("Here's the slip. Putting infinity straight in, and writing things like minus one over infinity. Infinity isn't a number. Write t, and take the limit, and the marks follow.",
          [{clear: 'all'}, {math: R`\left[-\frac1x\right]_1^\infty = -\frac1\infty + 1`, id: 'bad'}, {strike: 'bad'}, {math: R`\lim_{t \to \infty}\left[-\frac1x\right]_1^t = \lim_{t \to \infty}\left(1 - \frac1t\right) = 1`, id: 'ok'},
            {draw: [{fn: '1/x^2', domain: [0.88, 10.5], color: 'blue'}, {shade: {fn: '1/x^2', to2: '0', from: 1, to: 6}, color: 'green'}, {seg: [[6, 0], [6, 0.5]], color: 'yellow', label: R`$t \to \infty$`, labelAt: 1, anchor: 'n'}]}], R`Do not substitute $\infty$: use $t$ and a limit.`),
        B("So the line to keep: swap the infinite limit for t, integrate, then let t tend to infinity. If there's a finite limit, it converges.",
          [{text: R`Replace $\infty$ by $t$, integrate, take the limit.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 2 */
    {part: 'When the function blows up', k: [1], layout: 'split', figure: {view: [-1.6, 8.4, -2.8, 4.4], axes: true},
      beats: [
        B("There's a second kind of improper integral. Here, the limits are ordinary numbers, but the function blows up at one end.",
          [{title: 'Undefined at an end'}, {draw: {seg: [[0.35, 2], [0.35, 4.3]], arrow: true, color: 'muted', label: R`$\infty$`, anchor: 'e', labelAt: 1, id: 'pv'}}]),
        B("Take one over root x, from nought to four. At x equals nought, it shoots up to infinity. So can there be a finite area?",
          [{fade: 'pv'}, {draw: {fn: '1/sqrt(x)', domain: [0.05, 8.4], color: 'blue', label: R`$y = \frac{1}{\sqrt x}$`, labelAt: 5, anchor: 'n'}}]),
        B("Same trick: stop just short of the trouble. Integrate from t to four, then let t shrink to nought from above.",
          [{draw: [{shade: {fn: '1/sqrt(x)', to2: '0', from: 1, to: 4}, color: 'green', id: 'sh'}, {seg: [[1, 0], [1, 1]], color: 'yellow', label: '$t$', labelAt: 0, anchor: 's', id: 'tm'}, {seg: [[4, 0], [4, 0.5]], color: 'muted', dashed: true, label: '$4$', labelAt: 0, anchor: 's'}]},
            {math: R`\int_t^4 \frac{1}{\sqrt x}\,dx = \left[2\sqrt x\right]_t^4 = 4 - 2\sqrt t`, id: 'w1'}],
          R`$\int_t^4\frac{1}{\sqrt x}\,dx = [2\sqrt x]_t^4 = 4 - 2\sqrt t$`),
        B("Watch t slide towards nought. The region gets taller and taller. But two root t shrinks to nought, so the area settles at four.",
          [{animate: {id: 'sh', to: {shade: {from: 0.06}}, dur: 3}}, {animate: {id: 'tm', to: {seg: [[0.06, 0], [0.06, 4.1]]}, dur: 3}, at: 0}, {math: R`\lim_{t \to 0^+}\left(4 - 2\sqrt t\right) = 4`, id: 'w2', at: 3}, {box: 'w2', at: 3.4}],
          R`$\lim_{t \to 0^+}(4 - 2\sqrt t) = 4$`, 1.4),
        B("The little plus on the nought means t comes from above. That matters: root t doesn't exist for negative t.",
          [{text: R`$t \to 0^+$: $t$ approaches 0 from above.`, tone: 'muted'}, {draw: {seg: [[2.4, -0.6], [0.15, -0.6]], arrow: true, color: 'yellow', label: R`$t \to 0^+$`, anchor: 's'}}]),
        B("Let's try a harder one. Evaluate the integral from nought to one of l n x. L n x heads to minus infinity at nought.",
          [{clear: 'all'}, {title: 'Example'}, {math: R`\int_0^1 \ln x\,dx`, id: 'q'}, {draw: [{fn: 'ln(x)', domain: [0.06, 8.4], color: 'pink', label: R`$y = \ln x$`, labelAt: 5, anchor: 'n'}, {shade: {fn: 'ln(x)', to2: '0', from: 0.4, to: 1}, color: 'pink', id: 'ls'}, {seg: [[0.4, 0], [0.4, Math.log(0.4)]], color: 'yellow', label: '$t$', labelAt: 0, anchor: 'n', id: 'lt'}]}],
          R`Evaluate $\int_0^1\ln x\,dx$.`),
        B("By parts, the integral of l n x is x l n x minus x. So from t to one, you get minus one, minus t l n t, plus t.",
          [{math: R`\int_t^1 \ln x\,dx = \left[x\ln x - x\right]_t^1 = -1 - t\ln t + t`, id: 'e1'}], R`$\int_t^1\ln x\,dx = [x\ln x - x]_t^1 = -1 - t\ln t + t$`),
        B("Now, what does t l n t do as t goes to nought? It's nought times minus infinity, a tug of war. And the power wins: t l n t tends to nought.",
          [{math: R`t\ln t \to 0 \text{ as } t \to 0^+`, id: 'e2'}, {animate: {id: 'ls', to: {shade: {from: 0.062}}, dur: 2.5}}, {animate: {id: 'lt', to: {seg: [[0.062, 0], [0.062, Math.log(0.062)]]}, dur: 2.5}, at: 0}], R`$t\ln t \to 0$ as $t \to 0^+$.`),
        B("So the integral is minus one. The area is one, below the axis.",
          [{math: R`\int_0^1 \ln x\,dx = -1`, id: 'e3'}, {box: 'e3'}, {fade: 'lt'}, {draw: {label: [1.1, -0.5], text: R`$\text{area } 1$`, anchor: 'e', color: 'pink'}}], R`$\int_0^1\ln x\,dx = -1$`, 1.4),
        B("Your turn. Evaluate the integral from nought to eight of x to the minus a third.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $\int_0^8 x^{-1/3}\,dx$.`, seconds: 30},
            {draw: [{fn: '1/x^(1/3)', domain: [0.012, 8.4], color: 'blue', label: R`$y = x^{-1/3}$`, labelAt: 5, anchor: 'n'}, {seg: [[8, 0], [8, 0.5]], color: 'muted', dashed: true, label: '$8$', labelAt: 0, anchor: 's'}]}], R`Evaluate $\int_0^8 x^{-1/3}\,dx$.`),
        B("The integral is three halves x to the two thirds. From t to eight, that's three halves times four, minus three halves t to the two thirds. As t tends to nought, you get six.",
          [{answer: R`$\lim_{t \to 0^+}\left(6 - \frac32t^{2/3}\right) = 6$`}, {draw: {shade: {fn: '1/x^(1/3)', to2: '0', from: 0.012, to: 8}, color: 'green'}}], R`$\int_t^8 x^{-1/3}\,dx = 6 - \frac32t^{2/3} \to 6$.`, 1.4),
        B("Here's a nasty slip. The integral from minus one to one of one over x squared. Push it through blindly, and you get minus one minus one: minus two. A negative area, for a curve that's always above the axis! The function blows up at nought, in the middle, and the integral actually diverges.",
          [{clear: 'all'}, {math: R`\int_{-1}^1 \frac{1}{x^2}\,dx = \left[-\frac1x\right]_{-1}^1 = -2`, id: 'bad'}, {strike: 'bad'},
            {draw: [{fn: '1/x^2', domain: [-1.6, -0.46], color: 'blue'}, {fn: '1/x^2', domain: [0.46, 8.4], color: 'blue', label: R`$\frac{1}{x^2}$`, labelAt: 2, anchor: 'ne'}, {shade: {fn: '1/x^2', to2: '0', from: -1, to: -0.48}, color: 'pink'}, {shade: {fn: '1/x^2', to2: '0', from: 0.48, to: 1}, color: 'pink'}, {label: [0, 4.2], text: R`$\to \infty \text{ at } 0$`, anchor: 'e', color: 'pink'}]}], R`Not $-2$: the integrand is undefined at $0$, and the integral diverges.`),
        B("So the line to keep: before you integrate, check where the function is undefined. If it's at an end, or inside, stop short with t and take a limit.",
          [{text: 'Check where $f$ is undefined. Stop short with $t$, then take the limit.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 3 */
    {part: 'The mean value of a function', k: [2], layout: 'split', figure: {view: [-0.3, 4.5, -0.3, 5.3], axes: true},
      beats: [
        B("What's the average height of a curve? You can't add up all the heights and divide: there are infinitely many of them.",
          [{title: 'The mean value'}, {draw: {seg: comb, color: 'muted', id: 'cb'}}]),
        B("Here's a better way to think about it. Take the area under the curve.",
          [{fade: 'cb'}, {draw: [{fn: 'sqrt(x)', domain: [0, 4.5], color: 'blue', label: R`$y = \sqrt x$`, labelAt: 3, anchor: 'nw', id: 'f'}, {shade: {fn: 'sqrt(x)', to2: '0', from: 0, to: 4}, color: 'green', id: 'sh'}]}]),
        B("Now flatten it into a rectangle, with the same width and the same area. The height of that rectangle is the mean value.",
          [{draw: {rect: [[0, 0], 4, 0.01], color: 'yellow', id: 'r'}}, {animate: {id: 'r', to: {rect: [[0, 0], 4, 4 / 3]}, dur: 2}, at: 0.6}]),
        B("Area is width times height, so height is area over width. That gives the formula: the mean value is one over b minus a, times the integral from a to b.",
          [{math: R`\bar f = \frac{1}{b - a}\int_a^b f(x)\,dx`, id: 'mv'}, {box: 'mv'}], R`$\bar f = \frac{1}{b - a}\int_a^b f(x)\,dx$`, 1.4),
        B("So for root x, from nought to four, the area is two thirds x to the three halves. At four, that's two thirds times eight: sixteen thirds.",
          [{math: R`\int_0^4\sqrt x\,dx = \left[\tfrac23x^{3/2}\right]_0^4 = \tfrac{16}3`, id: 'w1'}], R`$\int_0^4\sqrt x\,dx = \left[\frac23x^{3/2}\right]_0^4 = \frac{16}3$`),
        B("Divide by the width, four. The mean value is four thirds.",
          [{math: R`\bar f = \tfrac14 \times \tfrac{16}3 = \tfrac43`, id: 'w2'}, {box: 'w2'}], R`$\bar f = \frac14 \times \frac{16}3 = \frac43$`, 1.4),
        B("Look at the picture. The bit of the curve above the rectangle exactly fills the gap below it, near nought. That's what average means here.",
          [{fade: 'sh'}, {draw: [{shade: {fn: 'sqrt(x)', to2: '4/3', from: 16 / 9, to: 4}, color: 'pink', id: 'up'}, {shade: {fn: '4/3', to2: 'sqrt(x)', from: 0, to: 16 / 9}, color: 'green', id: 'dn'}]}]),
        B("Two quick facts. Add a constant to f, and the mean goes up by that constant. Multiply f by k, and the mean is multiplied by k.",
          [{math: R`\overline{f + k} = \bar f + k, \quad \overline{kf} = k\bar f`, id: 'pr'}], R`The mean of $f + k$ is $\bar f + k$, and of $kf$ is $k\bar f$.`),
        B("So the mean of root x plus three, on the same interval, is four thirds plus three: thirteen thirds. No new integral needed.",
          [{math: R`\overline{\sqrt x + 3} = \tfrac43 + 3 = \tfrac{13}3`, id: 'pr2'}, {fade: 'up'}, {fade: 'dn'}, {draw: {fn: 'sqrt(x) + 3', domain: [0, 4.5], color: 'pink', label: R`$\sqrt x + 3$`, labelAt: 3, anchor: 'nw', id: 'g'}},
            {animate: {id: 'r', to: {rect: [[0, 0], 4, 13 / 3]}, dur: 1.6}, at: 1}], R`The mean of $\sqrt x + 3$ is $\frac{13}3$.`),
        B("Your turn. Find the mean value of e to the two x, on the interval from nought to l n three.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: the mean value of $e^{2x}$ on $[0, \ln3]$.`, seconds: 30},
            {draw: [{fn: 'exp(2*x)', domain: [0, Math.log(3)], color: 'blue', label: R`$y = e^{2x}$`, labelAt: 0.5, anchor: 'w'}, {seg: [[Math.log(3), 0], [Math.log(3), 5.3]], color: 'muted', dashed: true, label: R`$\ln 3$`, labelAt: 0, anchor: 'se'}]}], R`Find the mean value of $e^{2x}$ on $[0, \ln3]$.`),
        B("The integral is a half e to the two x. At l n three, e to the two l n three is nine. So the area is nine halves minus a half: four. Divide by l n three: the mean is four over l n three.",
          [{answer: R`$\frac{1}{\ln3}\left[\frac12e^{2x}\right]_0^{\ln3} = \frac{4}{\ln3}$`}, {draw: [{shade: {fn: 'exp(2*x)', to2: '0', from: 0, to: Math.log(3)}, color: 'green'}, {rect: [[0, 0], Math.log(3), 4 / Math.log(3)], color: 'yellow', label: R`$\frac{4}{\ln 3}$`, anchor: 'c'}]}], R`$\frac{1}{\ln3}\left[\frac12e^{2x}\right]_0^{\ln3} = \frac{4}{\ln3}$.`, 1.4),
        B("Here's the slip. Stopping at the integral, which is the area, and forgetting to divide by the width.",
          [{clear: 'all'}, {math: R`\bar f = \int_a^b f(x)\,dx`, id: 'bad'}, {strike: 'bad'}, {math: R`\bar f = \frac{1}{b - a}\int_a^b f(x)\,dx`, id: 'ok'},
            {draw: [{fn: 'sqrt(x)', domain: [0, 4.5], color: 'blue'}, {shade: {fn: 'sqrt(x)', to2: '0', from: 0, to: 4}, color: 'green'}, {label: [2.6, 3.6], text: R`$\text{area} = \frac{16}3$`, anchor: 'c', color: 'green'}, {seg: [[0, 4 / 3], [4, 4 / 3]], color: 'yellow', dashed: true, label: R`$\bar f = \frac43$`, labelAt: 1, anchor: 'e'}]}], R`Not just the integral: divide by $b - a$.`),
        B("So the line to keep: the mean value is the area divided by the width. The height of the rectangle with the same area.",
          [{text: R`Mean value $= \dfrac{\text{area}}{\text{width}}$`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 4 */
    {part: 'Differentiating inverse trig functions', k: [3, 4], layout: 'split', figure: {view: [-3, 3, -1.8, 3.4], axes: true, equal: true},
      beats: [
        B("Arc sine, arc cos and arc tan undo the trig functions. So how do you differentiate them? Use a trick you've met before: write x as a function of y.",
          [{title: 'Inverse trig derivatives'}, {draw: [{fn: 'sin(x)', domain: [-Math.PI / 2, Math.PI / 2], color: 'muted', label: R`$\sin x$`, labelAt: 1.4, anchor: 'se', id: 'sn'}, {line: [[0, 0], [1, 1]], color: 'muted', dashed: true, id: 'yx'}]}]),
        B("Let y be arc sine x. Then sine y is x. Differentiate both sides with respect to x: cos y times d y by d x is one.",
          [{math: R`y = \arcsin x \Rightarrow \sin y = x \Rightarrow \cos y\,\frac{dy}{dx} = 1`, id: 'a1'}, {draw: [{fn: 'asin(x)', domain: [-1, 1], color: 'blue', label: R`$y = \arcsin x$`, labelAt: 0.8, anchor: 'w', id: 'as'}, {point: [0.6, Math.asin(0.6)], color: 'yellow', id: 'pt'}]}],
          R`$y = \arcsin x$, so $\sin y = x$ and $\cos y\frac{dy}{dx} = 1$.`),
        B("Now we need cos y in terms of x. Arc sine gives y between minus pi over two and pi over two, where cos is positive. So cos y is the positive root of one minus sine squared y. That's root one minus x squared.",
          [{math: R`\cos y = \sqrt{1 - \sin^2y} = \sqrt{1 - x^2}`, id: 'a2'}, {fade: 'sn'}, {draw: [{seg: [[-3, Math.PI / 2], [3, Math.PI / 2]], color: 'muted', dashed: true, label: R`$\frac\pi2$`, labelAt: 1, anchor: 'nw', id: 'h1'}, {seg: [[-3, -Math.PI / 2], [3, -Math.PI / 2]], color: 'muted', dashed: true, label: R`$-\frac\pi2$`, labelAt: 0, anchor: 'ne', id: 'h2'}]}], R`$\cos y = \sqrt{1 - x^2}$`),
        B("So the derivative of arc sine x is one over the square root of one minus x squared.",
          [{math: R`\frac{d}{dx}\arcsin x = \frac{1}{\sqrt{1 - x^2}}`, id: 'a3'}, {box: 'a3'}], R`$\frac{d}{dx}\arcsin x = \frac{1}{\sqrt{1 - x^2}}$`, 1.4),
        B("Look at the graph. In the middle, its gradient is one. At the ends, plus and minus one, it goes vertical. That's one minus x squared heading to nought on the bottom.",
          [{fade: 'pt'}, {fade: 'h1'}, {fade: 'h2'}, {highlight: 'yx'}, {draw: [{seg: [[1, 0.9], [1, 2.2]], color: 'yellow', id: 'v1'}, {seg: [[-1, -0.9], [-1, -1.8]], color: 'yellow', id: 'v2'}], at: 1.4}]),
        B("Arc tan, the same way. Tan y is x, so sec squared y, d y by d x, is one. And sec squared is one plus tan squared, which is one plus x squared.",
          [{math: R`\tan y = x \Rightarrow \sec^2y\,\frac{dy}{dx} = 1 \Rightarrow \frac{d}{dx}\arctan x = \frac{1}{1 + x^2}`, id: 'b1'}, {box: 'b1'},
            {fade: 'v1'}, {fade: 'v2'}, {draw: {fn: 'atan(x)', color: 'green', label: R`$\arctan x$`, labelAt: 2.4, anchor: 's', id: 'at'}}],
          R`$\frac{d}{dx}\arctan x = \frac{1}{1 + x^2}$`, 1.4),
        B("Arc tan is gentle everywhere, flattening out towards pi over two. That's why its gradient, one over one plus x squared, is never more than one.",
          [{highlight: 'at'}, {draw: {seg: [[-3, Math.PI / 2], [3, Math.PI / 2]], color: 'muted', dashed: true, label: R`$\frac\pi2$`, labelAt: 1, anchor: 'n'}}, {math: R`\frac{1}{1 + x^2} \le 1`, id: 'le'}]),
        B("And arc cos? Arc sine x plus arc cos x is always pi over two. So their derivatives add to nought, and arc cos has a minus sign.",
          [{clear: 'all'}, {math: R`\arcsin x + \arccos x = \frac\pi2`, id: 'c0'}, {math: R`\frac{d}{dx}\arccos x = -\frac{1}{\sqrt{1 - x^2}}`, id: 'c1'},
            {draw: [{fn: 'asin(x)', domain: [-1, 1], color: 'blue', label: R`$\arcsin x$`, labelAt: -0.6, anchor: 'e'}, {fn: 'acos(x)', domain: [-1, 1], color: 'pink', label: R`$\arccos x$`, labelAt: -0.6, anchor: 'w'}, {seg: [[-1.6, Math.PI / 4], [1.6, Math.PI / 4]], color: 'muted', dashed: true}]}], R`$\frac{d}{dx}\arccos x = -\frac{1}{\sqrt{1 - x^2}}$`, 1.2),
        B("The chain rule works as usual. Arc sine three x gives three over the square root of one minus nine x squared. Notice the three gets squared inside.",
          [{math: R`\frac{d}{dx}\arcsin3x = \frac{3}{\sqrt{1 - 9x^2}}`, id: 'c2'}, {clear: 'figure'}, {draw: [{fn: 'asin(x)', domain: [-1, 1], color: 'muted', label: R`$\arcsin x$`, labelAt: 0.7, anchor: 'e'}, {fn: 'asin(3*x)', domain: [-1 / 3, 1 / 3], color: 'blue', label: R`$\arcsin 3x$`, labelAt: -0.2, anchor: 'w'}]}], R`$\frac{d}{dx}\arcsin3x = \frac{3}{\sqrt{1 - 9x^2}}$`),
        B("Let's do a product. Differentiate x arc tan x. The product rule gives arc tan x, plus x times one over one plus x squared.",
          [{clear: 'all'}, {title: 'Example'}, {math: R`\frac{d}{dx}(x\arctan x) = \arctan x + \frac{x}{1 + x^2}`, id: 'w1'}, {box: 'w1'},
            {draw: [{fn: 'x*atan(x)', color: 'yellow', label: R`$x\arctan x$`, labelAt: 1.9, anchor: 'nw'}, {fn: 'atan(x) + x/(1 + x^2)', color: 'blue', dashed: true, label: R`$\text{gradient}$`, labelAt: 2.4, anchor: 's'}]}],
          R`$\frac{d}{dx}(x\arctan x) = \arctan x + \frac{x}{1 + x^2}$`, 1.2),
        B("Your turn. Differentiate arc tan of e to the x.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: differentiate $\arctan(e^x)$.`, seconds: 25}, {draw: {fn: 'atan(exp(x))', color: 'yellow', label: R`$\arctan(e^x)$`, labelAt: 1.5, anchor: 'nw'}}], R`Differentiate $\arctan(e^x)$.`),
        B("One over one plus e to the x squared, times the derivative of e to the x. That's e to the x, over one plus e to the two x.",
          [{answer: R`$\dfrac{e^x}{1 + e^{2x}}$`}, {draw: {fn: 'exp(x)/(1 + exp(2*x))', color: 'blue', label: R`$\frac{e^x}{1 + e^{2x}}$`, labelAt: 1.6, anchor: 'ne'}}], R`$\frac{e^x}{1 + e^{2x}}$`, 1.4),
        B("Here's the slip. With arc sine three x, people write three over the square root of one minus three x squared. But it's three x, all squared: nine x squared.",
          [{clear: 'all'}, {math: R`\frac{d}{dx}\arcsin3x = \frac{3}{\sqrt{1 - 3x^2}}`, id: 'bad'}, {strike: 'bad'}, {math: R`(3x)^2 = 9x^2`, id: 'ok'},
            {draw: [{fn: 'asin(3*x)', domain: [-1 / 3, 1 / 3], color: 'blue', label: R`$\arcsin 3x$`, labelAt: -0.2, anchor: 'w'}, {seg: [[1 / 3, -1.8], [1 / 3, 3.4]], color: 'pink', dashed: true, label: R`$x = \frac13$`, labelAt: 0.85, anchor: 'e'}]}], R`Not $\sqrt{1 - 3x^2}$: it is $\sqrt{1 - 9x^2}$.`),
        B("So the line to keep: arc sine gives one over root one minus x squared, arc tan gives one over one plus x squared, and arc cos is minus arc sine's.",
          [{text: R`$\arcsin: \frac{1}{\sqrt{1 - x^2}}$, $\ \arccos: -\frac{1}{\sqrt{1 - x^2}}$, $\ \arctan: \frac{1}{1 + x^2}$`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 5 */
    {part: 'Integrals that give arctan and arcsin', k: [5], layout: 'split', figure: {view: [-6.5, 6.5, -0.9, 1.25], axes: true},
      beats: [
        B("Turn those derivatives round, and you get two integrals that come up again and again.",
          [{title: 'Two standard integrals'}, {math: R`\int\frac{1}{1 + x^2}\,dx = \arctan x + c, \quad \int\frac{1}{\sqrt{1 - x^2}}\,dx = \arcsin x + c`, id: 's1'}],
          R`$\int\frac{1}{1 + x^2}\,dx = \arctan x + c$ and $\int\frac{1}{\sqrt{1 - x^2}}\,dx = \arcsin x + c$.`),
        B("Here's something lovely. Have a look at one over one plus x squared. Shade the area under it, out to plus and minus t.",
          [{draw: [{fn: '1/(1+x^2)', color: 'blue', label: R`$\frac{1}{1 + x^2}$`, labelAt: 1.6, anchor: 'ne'}, {shade: {fn: '1/(1+x^2)', to2: '0', from: -1, to: 1}, color: 'green', id: 'sh'}, {seg: [[-1, -0.25], [1, -0.25]], color: 'yellow', id: 'tt', label: R`$-t \ \text{to}\ t$`, anchor: 's'}]}]),
        B("That area is arc tan t minus arc tan of minus t: two arc tan t. Now let t grow. Arc tan t heads to pi over two. So the whole area under this curve, from minus infinity to infinity, is exactly pi.",
          [{animate: {id: 'sh', to: {shade: {from: -6.4, to: 6.4}}, dur: 3}}, {animate: {id: 'tt', to: {seg: [[-6.4, -0.25], [6.4, -0.25]]}, dur: 3}, at: 0}, {math: R`\int_{-\infty}^{\infty}\frac{1}{1 + x^2}\,dx = \lim_{t \to \infty}2\arctan t = \pi`, id: 'pi', at: 3}],
          R`$\int_{-\infty}^{\infty}\frac{1}{1 + x^2}\,dx = \lim_{t\to\infty}2\arctan t = \pi$`, 1.4),
        B("Now with any a. The integral of one over a squared plus x squared is one over a, times arc tan of x over a.",
          [{clear: 'all'}, {title: 'With a constant a'}, {math: R`\int\frac{1}{a^2 + x^2}\,dx = \frac1a\arctan\frac xa + c`, id: 'f1'},
            {draw: {fn: '1/(a^2+x^2)', params: {a: 1}, color: 'blue', label: R`$\frac{1}{a^2 + x^2}$`, labelAt: 2, anchor: 'ne', id: 'fa'}}, {animate: {id: 'fa', to: {params: {a: 2}}, dur: 1.6}, at: 1.2}], R`$\int\frac{1}{a^2 + x^2}\,dx = \frac1a\arctan\frac xa + c$`),
        B("Why one over a? Differentiate arc tan of x over a. The chain rule gives one over a, times one over one plus x squared over a squared. Tidy it, and you get a over a squared plus x squared. So one over a in front cancels that a.",
          [{math: R`\frac{d}{dx}\arctan\frac xa = \frac{1}{a}\cdot\frac{1}{1 + \frac{x^2}{a^2}} = \frac{a}{a^2 + x^2}`, id: 'f2'}, {draw: {fn: 'atan(x/2)/2', color: 'green', label: R`$\frac12\arctan\frac x2$`, labelAt: 4, anchor: 'n', id: 'ga'}}], R`$\frac{d}{dx}\arctan\frac xa = \frac{a}{a^2 + x^2}$`),
        B("And the integral of one over root a squared minus x squared is arc sine of x over a. Here the a's cancel by themselves, so there's no factor in front.",
          [{math: R`\int\frac{1}{\sqrt{a^2 - x^2}}\,dx = \arcsin\frac xa + c`, id: 'f3'}, {box: 'f1'}, {box: 'f3'}, {fade: 'fa'}, {fade: 'ga'},
            {draw: [{fn: '1/sqrt(9-x^2)', domain: [-2.98, 2.98], color: 'pink', label: R`$\frac{1}{\sqrt{9 - x^2}}$`, labelAt: -1.5, anchor: 'n'}, {seg: [[-3, -0.9], [-3, 1.25]], color: 'muted', dashed: true}, {seg: [[3, -0.9], [3, 1.25]], color: 'muted', dashed: true}]}], R`$\int\frac{1}{\sqrt{a^2 - x^2}}\,dx = \arcsin\frac xa + c$`, 1.4),
        B("Let's use both. First, the integral from nought to two of one over four plus x squared. Here a is two.",
          [{clear: 'all'}, {title: 'Examples'}, {math: R`\int_0^2\frac{1}{4 + x^2}\,dx = \left[\tfrac12\arctan\tfrac x2\right]_0^2 = \tfrac12\cdot\tfrac\pi4 = \tfrac\pi8`, id: 'w1'},
            {draw: [{fn: '1/(4+x^2)', color: 'blue', label: R`$\frac{1}{4 + x^2}$`, labelAt: -3, anchor: 'n'}, {shade: {fn: '1/(4+x^2)', to2: '0', from: 0, to: 2}, color: 'green', id: 'e1'}]}],
          R`$\int_0^2\frac{1}{4 + x^2}\,dx = \left[\frac12\arctan\frac x2\right]_0^2 = \frac\pi8$`),
        B("Arc tan one is pi over four, and arc tan nought is nought. So that's pi over eight.",
          [{box: 'w1'}, {highlight: 'e1'}, {draw: {label: [2.2, 0.5], text: R`$\frac\pi8$`, anchor: 'e', color: 'green'}}], null, 1.2),
        B("Second, the integral from nought to three halves of one over root nine minus x squared. Here a is three. It's arc sine of a half, which is pi over six.",
          [{math: R`\int_0^{3/2}\frac{1}{\sqrt{9 - x^2}}\,dx = \left[\arcsin\tfrac x3\right]_0^{3/2} = \tfrac\pi6`, id: 'w2'}, {box: 'w2'}, {clear: 'figure'},
            {draw: [{fn: '1/sqrt(9-x^2)', domain: [-2.98, 2.98], color: 'pink', label: R`$\frac{1}{\sqrt{9 - x^2}}$`, labelAt: -1.5, anchor: 'n'}, {shade: {fn: '1/sqrt(9-x^2)', to2: '0', from: 0, to: 1.5}, color: 'green'}, {label: [1.6, 0.6], text: R`$\frac\pi6$`, anchor: 'e', color: 'green'}]}],
          R`$\int_0^{3/2}\frac{1}{\sqrt{9 - x^2}}\,dx = \left[\arcsin\frac x3\right]_0^{3/2} = \frac\pi6$`, 1.4),
        B("Your turn. Find the integral of one over x squared plus two x plus five. Complete the square first.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $\int\frac{1}{x^2 + 2x + 5}\,dx$.`, seconds: 35}, {draw: {fn: '1/(x^2+2*x+5)', color: 'blue', label: R`$\frac{1}{x^2 + 2x + 5}$`, labelAt: -4, anchor: 'n'}}], R`Find $\int\frac{1}{x^2 + 2x + 5}\,dx$.`),
        B("x squared plus two x plus five is x plus one, squared, plus four. So a is two, with x plus one in place of x. The answer is a half arc tan of x plus one over two, plus c.",
          [{answer: R`$\frac12\arctan\frac{x + 1}{2} + c$`}, {draw: [{fn: '1/(4+x^2)', color: 'muted', dashed: true}, {seg: [[0, 0.3], [-1, 0.3]], arrow: true, color: 'yellow', label: R`$x \to x + 1$`, anchor: 'n'}]}], R`$(x + 1)^2 + 4$, so $\frac12\arctan\frac{x + 1}2 + c$.`, 1.4),
        B("Here's the slip. Dropping the one over a. The integral of one over nine plus x squared is a third arc tan of x over three, not just arc tan of x over three.",
          [{clear: 'all'}, {math: R`\int\frac{1}{9 + x^2}\,dx = \arctan\frac x3 + c`, id: 'bad'}, {strike: 'bad'}, {math: R`\int\frac{1}{9 + x^2}\,dx = \tfrac13\arctan\frac x3 + c`, id: 'ok'},
            {draw: [{fn: 'atan(x/3)', color: 'pink', dashed: true, label: R`$\arctan\frac x3$`, labelAt: 3.5, anchor: 'nw'}, {fn: 'atan(x/3)/3', color: 'green', label: R`$\frac13\arctan\frac x3$`, labelAt: 3, anchor: 'n'}]}], R`Not $\arctan\frac x3$: it is $\frac13\arctan\frac x3$.`),
        B("So the line to keep: a squared plus x squared gives one over a, arc tan x over a. Root a squared minus x squared gives arc sine x over a.",
          [{text: R`$\frac{1}{a^2 + x^2} \to \frac1a\arctan\frac xa$; $\ \frac{1}{\sqrt{a^2 - x^2}} \to \arcsin\frac xa$`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 6 */
    {part: 'Making it fit: factors and substitutions', k: [6], layout: 'split', figure: {view: [-0.3, 2.5, -0.25, 2.4], axes: true, equal: true},
      beats: [
        B("What if an integral doesn't quite match? Like one over the square root of four minus nine x squared. Or the square root of four minus x squared, with no fraction at all. There are two tools.",
          [{title: 'Making it fit'}, {draw: [{fn: '1/sqrt(4-9*x^2)', domain: [0, 0.664], color: 'pink', label: R`$\frac{1}{\sqrt{4 - 9x^2}}$`, labelAt: 0.3, anchor: 'n', id: 'g1'}, {fn: 'sqrt(4-x^2)', domain: [0, 2], color: 'blue', label: R`$\sqrt{4 - x^2}$`, labelAt: 1.7, anchor: 'ne', id: 'g2'}]}]),
        B("Tool one: take out the coefficient of x squared. Four minus nine x squared is nine, times four ninths minus x squared.",
          [{fade: 'g2'}, {math: R`\int\frac{dx}{\sqrt{4 - 9x^2}} = \frac13\int\frac{dx}{\sqrt{\frac49 - x^2}}`, id: 'a1'}, {draw: {seg: [[2 / 3, 0], [2 / 3, 2.4]], color: 'yellow', dashed: true, label: R`$x = \frac23$`, labelAt: 0.75, anchor: 'e', id: 'as'}}], R`$\int\frac{dx}{\sqrt{4 - 9x^2}} = \frac13\int\frac{dx}{\sqrt{\frac49 - x^2}}$`),
        B("The square root of nine came out as three. Now a is two thirds, so it's a third arc sine of x over two thirds: a third arc sine of three x over two.",
          [{math: R`= \tfrac13\arcsin\frac{3x}{2} + c`, id: 'a2'}, {box: 'a2'}, {highlight: 'as'}], R`$= \frac13\arcsin\frac{3x}2 + c$`, 1.2),
        B("Tool two: a substitution chosen to kill the square root. For the square root of a squared minus x squared, use x equals a sine theta. Because one minus sine squared is cos squared.",
          [{clear: 'all'}, {title: 'Substitution'}, {text: R`$\sqrt{a^2 - x^2}$: $x = a\sin\theta$. $\quad a^2 + x^2$: $x = a\tan\theta$.`, tone: 'accent'},
            {draw: [{poly: [[0.2, 0.3], [2.2, 0.3], [2.2, 1.95]], color: 'white'}, {label: [1.05, 1.3], text: '$a$', anchor: 'nw'}, {seg: [[2.2, 0.3], [2.2, 1.95]], color: 'yellow', label: '$x$', anchor: 'e'}, {seg: [[0.2, 0.3], [2.2, 0.3]], color: 'blue', label: R`$\sqrt{a^2 - x^2}$`, anchor: 's'}, {angle: [[1.2, 0.3], [0.2, 0.3], [2.2, 1.95]], label: R`$\theta$`}, {angle: [[2.2, 1.3], [2.2, 0.3], [1.2, 0.3]], right: true}]},
            {math: R`1 - \sin^2\theta = \cos^2\theta`, id: 'pyth'}]),
        B("Let's find the integral from nought to two of the square root of four minus x squared. Put x equals two sine theta.",
          [{clear: 'all'}, {math: R`\int_0^2\sqrt{4 - x^2}\,dx, \quad x = 2\sin\theta`, id: 'w0'}, {draw: {fn: 'sqrt(4-x^2)', domain: [0, 2], color: 'blue', label: R`$\sqrt{4 - x^2}$`, labelAt: 1.75, anchor: 'ne'}}],
          R`Find $\int_0^2\sqrt{4 - x^2}\,dx$ with $x = 2\sin\theta$.`),
        B("Then the square root is two cos theta, and d x is two cos theta d theta. The limits change too: x equals nought is theta nought, and x equals two is theta pi over two.",
          [{math: R`\sqrt{4 - 4\sin^2\theta} = 2\cos\theta, \quad dx = 2\cos\theta\,d\theta`, id: 'w1'},
            {draw: [{seg: [[0, 0], [2 * Math.sin(0.7), 2 * Math.cos(0.7)]], color: 'muted', label: '$2$', anchor: 'nw', labelAt: 0.5}, {angle: [[0, 1], [0, 0], [2 * Math.sin(0.7), 2 * Math.cos(0.7)]], label: R`$\theta$`, color: 'yellow'}, {seg: [[2 * Math.sin(0.7), 0], [2 * Math.sin(0.7), 2 * Math.cos(0.7)]], color: 'yellow', dashed: true, label: R`$2\cos\theta$`, anchor: 'e'}, {point: [2 * Math.sin(0.7), 0], label: R`$2\sin\theta$`, anchor: 's'}]}], R`$\sqrt{4 - 4\sin^2\theta} = 2\cos\theta$ and $dx = 2\cos\theta\,d\theta$.`),
        B("So it's the integral of four cos squared theta, from nought to pi over two. Use the double angle formula: that's two, times one plus cos two theta.",
          [{math: R`\int_0^{\pi/2}4\cos^2\theta\,d\theta = \int_0^{\pi/2}2(1 + \cos2\theta)\,d\theta`, id: 'w2'}], R`$\int_0^{\pi/2}4\cos^2\theta\,d\theta = \int_0^{\pi/2}2(1 + \cos2\theta)\,d\theta$`),
        B("Integrate: two theta plus sine two theta. At pi over two, that's pi plus nought. At nought, it's nought. So the answer is pi.",
          [{math: R`= \left[2\theta + \sin2\theta\right]_0^{\pi/2} = \pi`, id: 'w3'}, {box: 'w3'}], R`$= [2\theta + \sin2\theta]_0^{\pi/2} = \pi$`, 1.4),
        B("Does pi make sense? Look at the picture. The curve is a quarter of a circle of radius two. A quarter of four pi is pi. Exactly right.",
          [{draw: [{shade: {fn: 'sqrt(4-x^2)', to2: '0', from: 0, to: 2}, color: 'green'}, {label: [0.8, 0.3], text: R`$\pi$`, anchor: 'c', color: 'green'}]}]),
        B("Your turn. Evaluate the integral from nought to one of one over one plus three x squared.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $\int_0^1\frac{1}{1 + 3x^2}\,dx$.`, seconds: 40}, {draw: [{fn: '1/(1+3*x^2)', domain: [0, 2.5], color: 'blue', label: R`$\frac{1}{1 + 3x^2}$`, labelAt: 1.6, anchor: 'n'}, {shade: {fn: '1/(1+3*x^2)', to2: '0', from: 0, to: 1}, color: 'green'}]}], R`Evaluate $\int_0^1\frac{1}{1 + 3x^2}\,dx$.`),
        B("Take out the three: a third of one over a third plus x squared. a is one over root three, so it's one over root three, arc tan of root three x. At one, arc tan root three is pi over three. The answer is pi over three root three.",
          [{answer: R`$\left[\frac{1}{\sqrt3}\arctan\left(\sqrt3x\right)\right]_0^1 = \frac{\pi}{3\sqrt3}$`}, {draw: {label: [0.45, 0.3], text: R`$\frac{\pi}{3\sqrt3}$`, anchor: 'c', color: 'white'}}], R`$\left[\frac{1}{\sqrt3}\arctan(\sqrt3x)\right]_0^1 = \frac{\pi}{3\sqrt3}$.`, 1.4),
        B("Here's the slip. Taking out the factor, and then forgetting it. One over four plus nine x squared is a ninth of one over four ninths plus x squared. With a equal to two thirds, the answer is a sixth arc tan of three x over two, not a half.",
          [{clear: 'all'}, {math: R`\int\frac{dx}{4 + 9x^2} = \tfrac12\arctan\frac{3x}{2} + c`, id: 'bad'}, {strike: 'bad'}, {math: R`\frac{1}{4 + 9x^2} = \frac19\cdot\frac{1}{\frac49 + x^2}`, id: 'mid'}, {math: R`= \tfrac16\arctan\frac{3x}{2} + c`, id: 'ok'},
            {draw: [{fn: 'atan(1.5*x)/2', domain: [0, 2.5], color: 'pink', dashed: true, label: R`$\frac12\arctan\frac{3x}2$`, labelAt: 2, anchor: 'n'}, {fn: 'atan(1.5*x)/6', domain: [0, 2.5], color: 'green', label: R`$\frac16\arctan\frac{3x}2$`, labelAt: 2, anchor: 'n'}]}],
          R`Not $\frac12$: $\int\frac{dx}{4 + 9x^2} = \frac16\arctan\frac{3x}2 + c$.`),
        B("So the line to keep: make the coefficient of x squared one by taking it out, or substitute a sine theta or a tan theta. Then the standard result applies.",
          [{text: R`Take out the $x^2$ coefficient, or substitute $a\sin\theta$ or $a\tan\theta$.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 7 */
    {part: 'Partial fractions with a quadratic factor', k: [7], layout: 'split', figure: {view: [-4, 5, -6, 6], axes: true},
      beats: [
        B("Last part. You've used partial fractions before, but now there's a new kind of factor: a quadratic that won't factorise, like x squared plus one.",
          [{title: 'A quadratic factor'}, {draw: {fn: 'x^2+1', color: 'blue', label: R`$x^2 + 1 > 0$`, labelAt: 1.6, anchor: 'e'}}, {math: R`x^2 + 1 \ \text{has no real roots}`, id: 'nr'}]),
        B("Over a factor like that, the top must be linear: B x plus C, not just a constant. Why? Each fraction's top needs one degree less than its bottom, and the bottom here is a quadratic.",
          [{math: R`\frac{\ldots}{(x - 1)(x^2 + 1)} = \frac{A}{x - 1} + \frac{Bx + C}{x^2 + 1}`, id: 'form'}, {box: 'form'}],
          R`$\frac{\ldots}{(x - 1)(x^2 + 1)} = \frac{A}{x - 1} + \frac{Bx + C}{x^2 + 1}$`, 1.2),
        B("Let's find the integral of five x plus three, over x minus one, times x squared plus one.",
          [{clear: 'all'}, {title: 'Example'}, {math: R`\int\frac{5x + 3}{(x - 1)(x^2 + 1)}\,dx`, id: 'q'},
            {draw: [{fn: '(5*x+3)/((x-1)*(x^2+1))', domain: [-4, 0.97], color: 'blue', id: 'ig1'}, {fn: '(5*x+3)/((x-1)*(x^2+1))', domain: [1.03, 5], color: 'blue', id: 'ig2', label: R`$\frac{5x + 3}{(x - 1)(x^2 + 1)}$`, labelAt: 4.2, anchor: 's'}, {seg: [[1, -6], [1, 6]], color: 'muted', dashed: true, id: 'asy'}]}], R`Find $\int\frac{5x + 3}{(x - 1)(x^2 + 1)}\,dx$.`),
        B("Multiply up: five x plus three equals A times x squared plus one, plus B x plus C, times x minus one. Put x equals one: eight equals two A, so A is four.",
          [{math: R`5x + 3 = A(x^2 + 1) + (Bx + C)(x - 1), \quad x = 1:\ A = 4`, id: 'w1'}, {highlight: 'asy'}, {draw: {label: [1, 5.4], text: '$x = 1$', anchor: 'e'}}], R`$5x + 3 = A(x^2 + 1) + (Bx + C)(x - 1)$; $x = 1$ gives $A = 4$.`),
        B("Compare the x squared terms: nought equals A plus B, so B is minus four. Compare the constants: three equals A minus C, so C is one.",
          [{math: R`x^2:\ 0 = 4 + B \Rightarrow B = -4; \quad \text{const}:\ 3 = 4 - C \Rightarrow C = 1`, id: 'w2'}], R`$B = -4$ and $C = 1$.`),
        B("So the integrand is four over x minus one, plus one minus four x, over x squared plus one.",
          [{math: R`\frac{4}{x - 1} + \frac{1 - 4x}{x^2 + 1}`, id: 'w3'}, {draw: [{fn: '4/(x-1)', domain: [-4, 0.4], color: 'pink', dashed: true, label: R`$\frac{4}{x - 1}$`, labelAt: -3, anchor: 'n'}, {fn: '4/(x-1)', domain: [1.7, 5], color: 'pink', dashed: true}, {fn: '(1-4*x)/(x^2+1)', color: 'green', dashed: true, label: R`$\frac{1 - 4x}{x^2 + 1}$`, labelAt: 3.5, anchor: 's', id: 'qp'}]}]),
        B("Now split that second fraction in two. Minus four x over x squared plus one has a top that's a multiple of the bottom's derivative, two x. So it gives a log: minus two l n of x squared plus one.",
          [{math: R`\int\frac{-4x}{x^2 + 1}\,dx = -2\ln(x^2 + 1)`, id: 'w4'}, {highlight: 'qp'}], R`$\int\frac{-4x}{x^2 + 1}\,dx = -2\ln(x^2 + 1)$`),
        B("And one over x squared plus one is our arc tan friend.",
          [{math: R`\int\frac{1}{x^2 + 1}\,dx = \arctan x`, id: 'w5'}]),
        B("Put it all together: four l n of the modulus of x minus one, minus two l n of x squared plus one, plus arc tan x, plus c.",
          [{clear: 'all'}, {title: 'Example'}, {math: R`4\ln|x - 1| - 2\ln(x^2 + 1) + \arctan x + c`, id: 'ans'}, {box: 'ans'},
            {draw: [{fn: '4*ln(abs(x-1)) - 2*ln(x^2+1) + atan(x)', domain: [-4, 0.995], color: 'yellow'}, {fn: '4*ln(abs(x-1)) - 2*ln(x^2+1) + atan(x)', domain: [1.005, 5], color: 'yellow'}, {seg: [[1, -6], [1, 6]], color: 'muted', dashed: true}]}],
          R`$4\ln|x - 1| - 2\ln(x^2 + 1) + \arctan x + c$`, 1.4),
        B("So a linear top over a quadratic splits two ways. The x part gives a log. The constant part gives arc tan.",
          [{text: R`$\frac{Bx}{x^2 + a^2} \to \log$; $\ \frac{C}{x^2 + a^2} \to \arctan$`, tone: 'accent'}, {clear: 'figure'},
            {draw: [{fn: '2*x/(x^2+1)', color: 'pink', label: R`$\frac{2x}{x^2 + 1} \to \ln(x^2 + 1)$`, labelAt: -2, anchor: 's'}, {fn: '1/(x^2+1)', color: 'green', label: R`$\frac{1}{x^2 + 1} \to \arctan x$`, labelAt: 0.4, anchor: 'n'}]}]),
        B("Your turn. Find the integral of two x squared plus x plus eight, over x times x squared plus four.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $\int\frac{2x^2 + x + 8}{x(x^2 + 4)}\,dx$.`, seconds: 50},
            {draw: [{fn: '(2*x^2+x+8)/(x*(x^2+4))', domain: [-4, -0.03], color: 'blue'}, {fn: '(2*x^2+x+8)/(x*(x^2+4))', domain: [0.03, 5], color: 'blue', label: R`$\frac{2x^2 + x + 8}{x(x^2 + 4)}$`, labelAt: 2.5, anchor: 'n'}]}], R`Find $\int\frac{2x^2 + x + 8}{x(x^2 + 4)}\,dx$.`),
        B("Write it as A over x, plus B x plus C over x squared plus four. x equals nought gives A equals two. Then B is nought and C is one. So the answer is two l n of the modulus of x, plus a half arc tan of x over two, plus c.",
          [{answer: R`$\frac2x + \frac{1}{x^2 + 4}$: $\ 2\ln|x| + \frac12\arctan\frac x2 + c$`}, {draw: [{fn: '2/x', domain: [-4, -0.34], color: 'pink', dashed: true}, {fn: '2/x', domain: [0.34, 5], color: 'pink', dashed: true}, {fn: '1/(x^2+4)', color: 'green', dashed: true}]}], R`$\frac2x + \frac{1}{x^2 + 4}$, so $2\ln|x| + \frac12\arctan\frac x2 + c$.`, 1.4),
        B("Here's the slip. Giving the quadratic factor only a constant on top. Then there aren't enough unknowns, and the equations won't all work.",
          [{clear: 'all'}, {math: R`\frac{A}{x - 1} + \frac{B}{x^2 + 1}`, id: 'bad'}, {strike: 'bad'}, {math: R`\frac{A}{x - 1} + \frac{Bx + C}{x^2 + 1}`, id: 'ok'}, {math: R`3 \text{ unknowns} \leftrightarrow 3 \text{ equations}`, id: 'cnt'}], R`Not $\frac{B}{x^2 + 1}$: use $\frac{Bx + C}{x^2 + 1}$.`),
        B("So the line to keep: over a quadratic that won't factorise, put B x plus C. Then the x part integrates to a log, and the constant to arc tan.",
          [{text: R`Over $x^2 + a^2$ put $Bx + C$: a log and an arctan.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]}
  ]};
})();
