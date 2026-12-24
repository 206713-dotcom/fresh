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

/* The lesson's own video, in short parts (one syllabus point each): see js/vx/build.js. */
(() => {
  EL.lec.specs['fp1-calc'].video = { asks: 2, scenes: [
    { part: "Leibniz's theorem", k: [0], layout: 'split',
      figure: { view: [0.6, 9.4, -3, 13], axes: false, grid: false, equal: false }, beats: [
        { say: "So today, we're going to pick up three tools for calculus: Leibniz's theorem, L'Hôpital's rule, and the Weierstrass substitution. And by the end, you'll be able to find a high derivative of a product in one line, work out limits that look like nought over nought, and integrate awkward trig fractions.",
          do: [{"title": "Leibniz's theorem"}, {"draw": [{"label": [5.0, 12], "text": "$uv$", "id": "n00"}, {"seg": [[5, 11.35], [3.85, 9.85]], "color": "blue", "id": "eu"}, {"seg": [[5, 11.35], [6.15, 9.85]], "color": "yellow", "id": "ev"}, {"label": [3.85, 9.2], "text": "$u'v$", "id": "n10"}, {"label": [6.15, 9.2], "text": "$uv'$", "id": "n11"}]}] },
        { say: "Suppose you need the fifth derivative of x squared sine x. Using the product rule five times, the terms multiply out of control. There's a much faster way.",
          t: "Find $\\frac{d^5}{dx^5}\\left(x^2\\sin x\\right)$.",
          do: [{"math": "\\frac{d^5}{dx^5}\\left(x^2\\sin x\\right) = ?", "id": "q"}, {"draw": {"label": [5, -1.6], "text": "product rule $5$ times: $2^5 = 32$ terms", "color": "pink", "id": "n32"}}] },
        { say: "Watch what the product rule does. The first derivative of u v is u dash v, plus u v dash.",
          t: "$(uv)' = u'v + uv'$.",
          do: [{"clear": "board"}, {"math": "(uv)' = u'v + uv'", "id": "d1"}, {"fade": "n32"}, {"draw": [{"label": [4.2, 10.75], "text": "dash on $u$", "anchor": "w", "color": "blue"}, {"label": [5.8, 10.75], "text": "dash on $v$", "anchor": "e", "color": "yellow"}]}] },
        { say: "Differentiate again. Each term splits in two, and the middle ones match up. u double dash v, plus two u dash v dash, plus u v double dash.",
          t: "$(uv)'' = u''v + 2u'v' + uv''$.",
          do: [{"math": "(uv)'' = u''v + 2u'v' + uv''", "id": "d2"}, {"draw": [{"seg": [[2.7, 7.05], [3.85, 8.55], [5.0, 7.05], [6.15, 8.55], [7.3, 7.05]], "color": "muted"}, {"label": [2.7, 6.4], "text": "$u''v$", "id": "n20"}, {"label": [5.0, 6.4], "text": "$2u'v'$", "id": "n21"}, {"label": [7.3, 6.4], "text": "$uv''$", "id": "n22"}]}] },
        { say: "Once more, and the numbers are one, three, three, one. Those are the rows of Pascal's triangle: the binomial coefficients!",
          t: "$(uv)''' = u'''v + 3u''v' + 3u'v'' + uv'''$.",
          do: [{"math": "(uv)''' = u'''v + 3u''v' + 3u'v'' + uv'''", "id": "d3"}, {"table": [["$1$", "$1$", "", ""], ["$1$", "$2$", "$1$", ""], ["$1$", "$3$", "$3$", "$1$"]]}, {"draw": [{"seg": [[1.55, 4.25], [2.7, 5.75], [3.85, 4.25], [5.0, 5.75], [6.15, 4.25], [7.3, 5.75], [8.45, 4.25]], "color": "muted"}, {"label": [1.55, 3.6], "text": "$u'''v$", "id": "n30"}, {"label": [3.85, 3.6], "text": "$3u''v'$", "id": "n31"}, {"label": [6.15, 3.6], "text": "$3u'v''$", "id": "n32"}, {"label": [8.45, 3.6], "text": "$uv'''$", "id": "n33"}]}] },
        { say: "So why Pascal? Each time you differentiate, every term splits in two: the new dash lands either on u or on v. That's exactly how Pascal's triangle is built. Each number is the sum of the two above it.",
          do: [{"text": "Each dash lands on $u$ or on $v$: Pascal’s rule.", "tone": "muted"}, {"draw": [{"seg": [[5.0, 5.75], [6.15, 4.25], [7.3, 5.75]], "color": "pink"}, {"label": [6.15, 2.2], "text": "$2 + 1 = 3$", "color": "pink"}]}] },
        { say: "So here's Leibniz's theorem. The n th derivative of u v is the sum, from r equals nought to n, of n choose r, times the n minus r th derivative of u, times the r th derivative of v.",
          t: "$\\frac{d^n}{dx^n}(uv) = \\sum_{r=0}^{n}\\binom nr u^{(n-r)}v^{(r)}$.",
          do: [{"clear": "all"}, {"math": "\\frac{d^n}{dx^n}(uv) = \\sum_{r=0}^{n}\\binom nr u^{(n-r)}v^{(r)}", "id": "L"}, {"box": "L"}, {"draw": [{"bars": {"values": [1, 5, 10, 10, 5, 1], "x0": 2.5, "width": 0.7, "showValues": true, "labels": ["$v$", "$v'$", "$v''$", "$v'''$", "$v^{(4)}$", "$v^{(5)}$"]}, "id": "pas"}, {"label": [2.8, 12.3], "text": "$\\binom 5r$, $n = 5$", "id": "bl"}]}], pause: 1.5 },
        { say: "Here's the trick that makes it fast. Let v be the polynomial. Its derivatives soon become nought, and every term after that vanishes.",
          do: [{"text": "Let $v$ be the polynomial: its derivatives soon reach $0$.", "tone": "accent"}, {"draw": [{"rect": [[5, -0.2], 3, 11.4], "color": "pink", "dashed": true, "id": "gone"}, {"label": [6.5, 12.3], "text": "$v^{(r)} = 0$", "color": "pink"}]}] },
        { say: "Back to x squared sine x. Let u be sine x and v be x squared. Then v dash is two x, v double dash is two, and v triple dash is nought.",
          t: "$u = \\sin x$, $v = x^2$: $v' = 2x$, $v'' = 2$, $v''' = 0$.",
          do: [{"clear": "board"}, {"title": "Example"}, {"math": "u = \\sin x,\\quad v = x^2,\\ v' = 2x,\\ v'' = 2,\\ v''' = 0", "id": "e1"}, {"draw": [{"label": [2.5, -2.1], "text": "$x^2$", "color": "green"}, {"label": [3.5, -2.1], "text": "$2x$", "color": "green"}, {"label": [4.5, -2.1], "text": "$2$", "color": "green"}, {"label": [6.5, -2.1], "text": "$0$", "color": "pink"}]}] },
        { say: "So only three terms survive, with r equals nought, one and two. The coefficients are five choose nought, one, and two: one, five and ten.",
          t: "Only $r = 0, 1, 2$ survive, with $\\binom50 = 1$, $\\binom51 = 5$, $\\binom52 = 10$.",
          do: [{"math": "\\binom50 = 1,\\quad \\binom51 = 5,\\quad \\binom52 = 10", "id": "e2"}, {"draw": {"rect": [[2, -0.2], 3, 11.4], "color": "green", "dashed": true, "id": "keep"}}] },
        { say: "Derivatives of sine go round in a cycle of four: cos, minus sine, minus cos, sine. So the fifth is cos x, the fourth is sine x, and the third is minus cos x.",
          t: "$u^{(5)} = \\cos x$, $u^{(4)} = \\sin x$, $u^{(3)} = -\\cos x$.",
          do: [{math: 'u^{(5)} = \\cos x,\\ u^{(4)} = \\sin x,\\ u^{(3)} = -\\cos x', id: 'e3'}] },
        { say: "Put it together: one times cos x times x squared, plus five times sine x times two x, plus ten times minus cos x times two.",
          t: "$1(\\cos x)(x^2) + 5(\\sin x)(2x) + 10(-\\cos x)(2)$.",
          do: [{math: '= x^2\\cos x + 10x\\sin x - 20\\cos x', id: 'e4'}, {box: 'e4'}], pause: 1.5 },
        { say: "Your turn. Find the third derivative of x e to the two x. Pause the video and try it.",
          t: "Your turn: find $\\frac{d^3}{dx^3}\\left(xe^{2x}\\right)$.",
          do: [{"clear": "all"}, {"try": "Pause the video and try: find $\\frac{d^3}{dx^3}\\left(xe^{2x}\\right)$.", "seconds": 25}, {"draw": [{"bars": {"values": [3, 9, 9, 3], "x0": 3.5, "width": 0.7, "labels": ["$v$", "$v'$", "$v''$", "$v'''$"]}, "id": "p3"}, {"label": [5, 11], "text": "$\\binom 3r$: $1,\\ 3,\\ 3,\\ 1$", "id": "p3l"}]}] },
        { say: "Let v be x, so only two terms survive. The third derivative of e to the two x is eight e to the two x, and the second is four e to the two x. So it's eight x e to the two x, plus three times four e to the two x. That's e to the two x, times eight x plus twelve.",
          t: "$1\\cdot 8e^{2x}\\cdot x + 3\\cdot 4e^{2x}\\cdot 1 = e^{2x}(8x + 12)$.",
          do: [{"answer": "$e^{2x}(8x + 12)$"}, {"draw": [{"rect": [[5, -0.2], 2, 10.2], "color": "pink", "dashed": true}, {"label": [6, 12.3], "text": "$v = x$: $v'' = 0$", "color": "pink"}]}], pause: 1.5 },
        { say: "The slip to avoid is leaving out the binomial coefficients, as if every term had a one in front.",
          do: [{"clear": "all"}, {"title": "The usual mistake"}, {"math": "(uv)''' = u'''v + u''v' + u'v'' + uv'''", "id": "bad"}, {"strike": "bad"}, {"draw": [{"bars": {"values": [3, 3, 3, 3], "x0": 3.5, "width": 0.7}, "color": "pink", "id": "bb"}, {"label": [5, 6], "text": "$1,\\ 1,\\ 1,\\ 1$ ?", "color": "pink", "id": "bbl"}]}] },
        { say: "The middle terms are counted more than once, because there's more than one way to share out the dashes. That's what n choose r counts.",
          do: [{"math": "(uv)''' = u'''v + 3u''v' + 3u'v'' + uv'''", "id": "good"}, {"highlight": "good"}, {"fade": "bb"}, {"fade": "bbl"}, {"draw": [{"bars": {"values": [3, 9, 9, 3], "x0": 3.5, "width": 0.7}, "color": "green"}, {"label": [5, 11], "text": "$1,\\ 3,\\ 3,\\ 1$: routes to each term", "color": "green"}]}] },
        { say: "So the takeaway. Leibniz's theorem is the binomial expansion for derivatives. Let v be the polynomial, so most terms vanish.",
          do: [{text: 'Leibniz: $\\sum\\binom nr u^{(n-r)}v^{(r)}$. Let $v$ be the polynomial.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: "L'Hôpital's rule", k: [1], layout: 'split',
      figure: { view: [-0.3, 0.55, -0.9, 3.4], axes: true, grid: false, equal: false },
      beats: [
        { say: "What's the limit, as x tends to nought, of e to the three x minus one, over sine x? Put in nought, and you get nought over nought. So what's really going on?",
          t: "$\\displaystyle\\lim_{x \\to 0}\\frac{e^{3x} - 1}{\\sin x}$ gives $\\frac00$.",
          do: [{title: "L'Hôpital's rule"}, {math: '\\lim_{x \\to 0}\\frac{e^{3x} - 1}{\\sin x}', id: 'q'}] },
        { say: "Here are the top and the bottom. Both pass through the origin, so both head to nought. The real question is: which one gets there faster?",
          do: [{draw: [{fn: 'exp(3*x) - 1', domain: [-0.3, 0.55], label: '$e^{3x}-1$', labelAt: 0.42}, {fn: 'sin(x)', domain: [-0.3, 0.55], color: 'yellow', label: '$\\sin x$', labelAt: 0.5}]}] },
        { say: "Near the origin, every smooth curve looks like its tangent line. The top looks like three x. The bottom looks like x.",
          t: "Near $0$: $e^{3x} - 1 \\approx 3x$ and $\\sin x \\approx x$.",
          do: [{draw: [{fn: '3*x', domain: [-0.3, 0.55], dashed: true, color: 'muted'}, {fn: 'x', domain: [-0.3, 0.55], dashed: true, color: 'muted'}]}] },
        { say: "Watch the two heights as x slides towards nought. The top one is always about three times the bottom one.",
          do: [{draw: [{point: [0.4, 2.3201], id: 'pf'}, {point: [0.4, 0.3894], id: 'pg', color: 'yellow'}]}, {animate: {id: 'pf', to: {point: [0.04, 0.1275]}, dur: 3}}, {animate: {id: 'pg', to: {point: [0.04, 0.04]}, dur: 3, at: 0}}] },
        { say: "So the fraction is about three x over x, which is three. The limit is the ratio of the slopes, the derivatives.",
          t: "$\\frac{e^{3x} - 1}{\\sin x} \\approx \\frac{3x}{x} = 3$.",
          do: [{math: '\\frac{e^{3x} - 1}{\\sin x} \\approx \\frac{3x}{x} = 3', id: 'a1'}] },
        { say: "That's L'Hôpital's rule. If f of a over g of a is nought over nought, then the limit of f over g equals the limit of f dash over g dash, provided that limit exists.",
          t: "If $\\frac{f(a)}{g(a)} = \\frac00$, then $\\lim\\frac{f(x)}{g(x)} = \\lim\\frac{f'(x)}{g'(x)}$.",
          do: [{clear: 'board'}, {math: '\\frac{f(a)}{g(a)} = \\frac00 \\Rightarrow \\lim_{x \\to a}\\frac{f(x)}{g(x)} = \\lim_{x \\to a}\\frac{f\'(x)}{g\'(x)}', id: 'R'}, {box: 'R'}], pause: 1.5 },
        { say: "Why is it true? Near a, f of x is about f of a plus f dash of a times x minus a. But f of a is nought. The same goes for g. So the x minus a cancels, leaving f dash over g dash.",
          t: "$\\frac{f(x)}{g(x)} \\approx \\frac{f'(a)(x - a)}{g'(a)(x - a)} = \\frac{f'(a)}{g'(a)}$.",
          do: [{math: "\\frac{f(x)}{g(x)} \\approx \\frac{f'(a)(x - a)}{g'(a)(x - a)}", id: 'w'}] },
        { say: "It works for infinity over infinity too, and for limits as x tends to infinity.",
          do: [{"math": "\\tfrac{\\infty}{\\infty} \\text{ too, and as } x \\to \\infty", "id": "inf"}] },
        { say: "So our limit: differentiate the top and the bottom separately. Three e to the three x over cos x. At nought, that's three over one, which is three.",
          t: "$\\lim\\frac{3e^{3x}}{\\cos x} = \\frac31 = 3$.",
          do: [{clear: 'board'}, {title: 'Examples'}, {math: '\\lim_{x \\to 0}\\frac{3e^{3x}}{\\cos x} = 3', id: 'e1'}, {box: 'e1'}] },
        { say: "Now the limit of one minus cos three x, over x squared. That's nought over nought. Differentiate: three sine three x, over two x. Still nought over nought. So apply the rule again: nine cos three x over two. That's nine halves.",
          t: "$\\lim\\frac{1 - \\cos 3x}{x^2} = \\lim\\frac{3\\sin 3x}{2x} = \\lim\\frac{9\\cos 3x}{2} = \\frac92$.",
          do: [{"math": "\\lim_{x \\to 0}\\frac{1 - \\cos 3x}{x^2} = \\lim\\frac{3\\sin 3x}{2x} = \\lim\\frac{9\\cos 3x}{2} = \\frac92", "id": "e2"}, {"box": "e2"}, {"clear": "figure"}, {"draw": [{"fn": "1 - cos(3*x)", "domain": [-0.3, 0.55], "label": "$1-\\cos 3x$", "labelAt": 0.5}, {"fn": "x^2", "domain": [-0.3, 0.55], "color": "yellow", "label": "$x^2$", "labelAt": 0.5}, {"label": [0.3, 2.2], "text": "top $\\approx 4.5\\times$ bottom", "color": "muted"}]}], pause: 1.2 },
        { say: "And infinity over infinity: x squared over e to the x as x tends to infinity. Differentiate twice, and you get two over e to the x, which tends to nought. Exponentials beat powers.",
          t: "$\\lim_{x \\to \\infty}\\frac{x^2}{e^x} = \\lim\\frac{2x}{e^x} = \\lim\\frac{2}{e^x} = 0$.",
          do: [{"math": "\\lim_{x \\to \\infty}\\frac{x^2}{e^x} = \\lim\\frac{2x}{e^x} = \\lim\\frac{2}{e^x} = 0", "id": "e3"}, {"clear": "figure"}] },
        { say: "Your turn. Use L'Hôpital's rule to find the limit, as x tends to nought, of e to the x minus one minus x, over x squared. Pause the video and try it.",
          t: "Your turn: find $\\displaystyle\\lim_{x \\to 0}\\frac{e^x - 1 - x}{x^2}$.",
          do: [{"clear": "all"}, {"try": "Pause the video and try: use L'Hôpital's rule to find $\\displaystyle\\lim_{x \\to 0}\\frac{e^x - 1 - x}{x^2}$.", "seconds": 25}] },
        { say: "It's nought over nought, so differentiate: e to the x minus one, over two x. Still nought over nought, so again: e to the x over two. At nought, that's a half.",
          t: "$\\lim\\frac{e^x - 1}{2x} = \\lim\\frac{e^x}{2} = \\frac12$.",
          do: [{answer: '$\\tfrac12$'}], pause: 1.5 },
        { say: "Here's the trap. The rule only works for an indeterminate form. Take cos x over one plus x, as x tends to nought. If you differentiate anyway, you get minus sine x over one, which tends to nought.",
          do: [{"clear": "all"}, {"title": "The usual mistake"}, {"math": "\\lim_{x \\to 0}\\frac{\\cos x}{1 + x} = \\lim\\frac{-\\sin x}{1} = 0", "id": "bad"}, {"strike": "bad"}, {"draw": [{"fn": "cos(x)/(1 + x)", "domain": [-0.3, 0.55], "label": "$\\frac{\\cos x}{1+x}$", "labelAt": 0.45}]}] },
        { say: "But just put in nought: one over one, which is one. It was never nought over nought. So always check the form first. And remember, it's the top and the bottom differentiated separately, not the quotient rule.",
          do: [{"math": "\\lim_{x \\to 0}\\frac{\\cos x}{1 + x} = \\frac11 = 1", "id": "good"}, {"highlight": "good"}, {"draw": {"point": [0, 1], "label": "not $\\frac00$: just $1$", "anchor": "ne", "color": "green"}}] },
        { say: "So the takeaway. Check you have nought over nought or infinity over infinity. Then differentiate the top and the bottom separately, and try again.",
          do: [{text: 'Check for $\\frac00$ or $\\frac\\infty\\infty$; then differentiate top and bottom separately.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Other indeterminate forms', k: [2], layout: 'split',
      figure: { view: [0, 10, 0, 10], axes: false, grid: false, equal: false }, beats: [
        { say: "Here's a puzzle about money. Put one pound in a bank at a hundred percent interest a year. If interest is added n times a year, you end up with one plus one over n, to the power n. So what happens as n grows?",
          t: "£1 at 100% interest, added $n$ times a year: $\\left(1 + \\frac1n\\right)^n$.",
          do: [{title: 'Other indeterminate forms'}, {math: '\\left(1 + \\frac1n\\right)^n', id: 'q'}] },
        { say: "The bracket tends to one, and the power tends to infinity. So is it one? Or does it grow forever? Neither! The graph levels off at two point seven one eight. That's e.",
          do: [{"draw": [{"seg": [[0.8, 1], [9.8, 1]], "color": "muted", "arrow": true, "id": "bx"}, {"seg": [[0.8, 0.6], [0.8, 9.4]], "color": "muted", "arrow": true, "id": "by"}, {"label": [9.8, 1], "text": "$n$", "anchor": "s", "color": "muted", "id": "bxl"}, {"seg": [[0.8, 7.7957], [9.6, 7.7957]], "dashed": true, "color": "muted", "id": "eline"}, {"label": [9.6, 7.796], "text": "$e$", "anchor": "n", "color": "muted", "id": "el"}, {"param": ["0.8 + 0.44*t", "1 + 2.5*(1 + 1/t)^t"], "t": [0.05, 0.3], "id": "g"}, {"label": [5.6, 6.2], "text": "$\\left(1+\\frac1n\\right)^n$", "id": "gl"}]}, {"animate": {"id": "g", "to": {"t": [0.05, 20]}, "dur": 3}}] },
        { say: "So one to the power infinity is an indeterminate form, just like nought over nought. There are others too: nought times infinity, and infinity minus infinity.",
          t: "Indeterminate: $1^\\infty$, $0 \\times \\infty$, $\\infty - \\infty$, $0^0$.",
          do: [{"list": ["$0 \\times \\infty$: rearrange into a fraction", "$1^\\infty$ and other powers: take logarithms first"]}, {"draw": [{"seg": [[0.8, 3.5], [9.6, 3.5]], "dashed": true, "color": "pink"}, {"label": [6, 3.5], "text": "not $1$", "anchor": "s", "color": "pink"}]}] },
        { say: "First, nought times infinity. Take x l n x, as x tends to nought from above. x goes to nought, but l n x goes to minus infinity.",
          t: "$\\displaystyle\\lim_{x \\to 0^+} x\\ln x$: a $0 \\times \\infty$ form.",
          do: [{"clear": "all"}, {"math": "\\lim_{x \\to 0^+} x\\ln x", "id": "a0"}, {"draw": [{"seg": [[0.6, 6.4], [9.6, 6.4]], "color": "muted", "arrow": true}, {"seg": [[1, 0.6], [1, 9.4]], "color": "muted", "arrow": true}, {"label": [9.6, 6.4], "text": "$x$", "anchor": "s", "color": "muted"}, {"label": [9, 6.4], "text": "$1$", "anchor": "n", "color": "muted"}, {"param": ["1 + 8*t", "6.4 + 12*t*ln(t)"], "t": [0.002, 1], "id": "xlx", "label": "$y = x\\ln x$", "labelAt": 0.8}]}] },
        { say: "Rearrange it as a fraction: l n x over one over x. Now it's infinity over infinity, so L'Hôpital applies.",
          t: "$x\\ln x = \\frac{\\ln x}{1/x}$, an $\\frac\\infty\\infty$ form.",
          do: [{"math": "= \\lim\\frac{\\ln x}{1/x}", "id": "a1"}, {"draw": {"point": [5, 2.241], "id": "pt", "color": "yellow"}}] },
        { say: "Differentiate: one over x, over minus one over x squared. That simplifies to minus x, which tends to nought.",
          t: "$\\lim\\frac{1/x}{-1/x^2} = \\lim(-x) = 0$.",
          do: [{"math": "= \\lim\\frac{1/x}{-1/x^2} = \\lim(-x) = 0", "id": "a2"}, {"box": "a2"}, {"animate": {"id": "pt", "to": {"point": [1.16, 5.461]}, "dur": 2.5}}, {"draw": {"label": [1, 6.4], "text": "$\\to 0$", "anchor": "ne", "color": "yellow"}}], pause: 1.2 },
        { say: "Now powers. Find the limit, as x tends to infinity, of one plus three over x, to the power two x. The trick is to take logarithms, because a log turns a power into a product.",
          t: "Find $\\displaystyle\\lim_{x \\to \\infty}\\left(1 + \\frac3x\\right)^{2x}$.",
          do: [{"clear": "all"}, {"title": "Example"}, {"math": "y = \\left(1 + \\frac3x\\right)^{2x}", "id": "b0"}, {"draw": [{"seg": [[1, 1], [9.8, 1]], "color": "muted", "arrow": true}, {"seg": [[1, 0.6], [1, 9.4]], "color": "muted", "arrow": true}, {"label": [9.8, 1], "text": "$x$", "anchor": "s", "color": "muted"}, {"seg": [[1, 8.204], [9.6, 8.204]], "dashed": true, "color": "muted"}, {"label": [9.6, 8.204], "text": "$e^6 \\approx 403$", "anchor": "nw", "color": "muted"}, {"param": ["1 + 0.0425*t", "1 + ((1 + 3/t)^(2*t))/56"], "t": [0.3, 200], "id": "pc"}]}] },
        { say: "First, l n y is two x times l n of one plus three over x. Write it as a fraction: two l n of one plus three over x, over one over x. That's nought over nought.",
          t: "First, $\\ln y = 2x\\ln\\left(1 + \\frac3x\\right) = \\frac{2\\ln(1 + 3/x)}{1/x}$, a $\\frac00$ form.",
          do: [{math: '\\ln y = \\frac{2\\ln\\left(1 + \\frac3x\\right)}{1/x}', id: 'b1'}] },
        { say: "Next, differentiate the top: two times minus three over x squared, over one plus three over x. And the bottom: minus one over x squared. The minus one over x squared parts cancel.",
          t: "Next, $\\frac{2\\cdot\\frac{-3/x^2}{1 + 3/x}}{-1/x^2} = \\frac{6}{1 + 3/x}$.",
          do: [{math: '\\to \\frac{6}{1 + 3/x} \\to 6', id: 'b2'}] },
        { say: "So l n y tends to six. And that means y tends to e to the six. Don't forget that last step!",
          t: "$\\ln y \\to 6$, so $y \\to e^6$.",
          do: [{"math": "y \\to e^6", "id": "b3"}, {"box": "b3"}, {"highlight": "pc"}], pause: 1.5 },
        { say: "The same steps show that one plus a over x, to the power x, tends to e to the a. With a equals one, that's our bank account.",
          t: "In general, $\\left(1 + \\frac ax\\right)^x \\to e^a$.",
          do: [{math: '\\left(1 + \\frac ax\\right)^x \\to e^a', id: 'b4'}] },
        { say: "Your turn. Find the limit, as x tends to nought, of one plus two x, to the power one over x. Pause the video and try it.",
          t: "Your turn: find $\\displaystyle\\lim_{x \\to 0}(1 + 2x)^{1/x}$.",
          do: [{clear: 'board'}, {try: 'Pause the video and try: find $\\displaystyle\\lim_{x \\to 0}(1 + 2x)^{1/x}$.', seconds: 30}] },
        { say: "l n y is l n of one plus two x, over x. That's nought over nought. Differentiate: two over one plus two x, over one, which tends to two. So y tends to e squared.",
          t: "$\\ln y = \\frac{\\ln(1 + 2x)}{x} \\to \\frac{2}{1 + 2x} \\to 2$, so $y \\to e^2$.",
          do: [{"answer": "$e^2$"}, {"clear": "figure"}, {"draw": [{"seg": [[1, 1], [9.6, 1]], "color": "muted", "arrow": true}, {"seg": [[1, 0.6], [1, 9.4]], "color": "muted", "arrow": true}, {"label": [9.6, 1], "text": "$x$", "anchor": "s", "color": "muted"}, {"label": [9, 1], "text": "$1$", "anchor": "n", "color": "muted"}, {"param": ["1 + 8*t", "1 + (1 + 2*t)^(1/t)"], "t": [0.002, 1], "label": "$(1+2x)^{1/x}$", "labelAt": 0.75}, {"point": [1, 8.389], "label": "$e^2 \\approx 7.39$", "anchor": "ne", "color": "yellow"}]}], pause: 1.5 },
        { say: "Two slips to avoid. Saying one to the power infinity is one. And stopping at l n y, so the answer comes out as six, instead of e to the six.",
          do: [{"clear": "all"}, {"title": "The usual mistakes"}, {"math": "1^\\infty = 1", "id": "bad"}, {"strike": "bad"}, {"math": "\\ln y \\to 6 \\Rightarrow \\text{limit } 6", "id": "bad2"}, {"strike": "bad2"}, {"draw": [{"seg": [[0.8, 1], [9.8, 1]], "color": "muted", "arrow": true, "id": "bx"}, {"seg": [[0.8, 0.6], [0.8, 9.4]], "color": "muted", "arrow": true, "id": "by"}, {"label": [9.8, 1], "text": "$n$", "anchor": "s", "color": "muted", "id": "bxl"}, {"param": ["0.8 + 0.44*t", "1 + 2.5*(1 + 1/t)^t"], "t": [0.05, 20]}, {"label": [5.6, 6.2], "text": "$\\left(1+\\frac1n\\right)^n \\to e$"}, {"seg": [[0.8, 3.5], [9.6, 3.5]], "dashed": true, "color": "pink"}, {"label": [6, 3.5], "text": "not $1$", "anchor": "s", "color": "pink"}]}] },
        { say: "So the takeaway. Turn nought times infinity into a fraction. For a power, take logs, find the limit of l n y, then raise e to it.",
          do: [{text: '$0 \\times \\infty$: make a fraction. Powers: take logs, then $y = e^{\\lim \\ln y}$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'The Weierstrass substitution', k: [3, 4], layout: 'split',
      figure: { view: [-0.3, 1.7, -0.35, 1.35], axes: false, grid: false, equal: true },
      beats: [
        { say: "Integrals like one over one plus sine x plus cos x are awkward. Sines and cosines are tangled together. But one substitution turns any fraction like that into an ordinary fraction in t.",
          t: "$\\int\\frac{1}{1 + \\sin x + \\cos x}\\,dx$: sines and cosines tangled together.",
          do: [{"title": "The Weierstrass substitution"}, {"math": "\\int\\frac{1}{1 + \\sin x + \\cos x}\\,dx", "id": "q0"}] },
        { say: "It's t equals tan of x over two. Why half of x? Because the double angle formulae then build sine x and cos x neatly.",
          t: "$t = \\tan\\frac x2$.",
          do: [{"math": "t = \\tan\\tfrac x2", "id": "t"}, {"box": "t"}], pause: 1.2 },
        { say: "Draw a right angled triangle with angle x over two. Make the adjacent side one, and the opposite side t. Then tan of x over two is t, and by Pythagoras the hypotenuse is root one plus t squared.",
          t: "Adjacent $1$, opposite $t$, hypotenuse $\\sqrt{1 + t^2}$.",
          do: [{"draw": [{"poly": [[0, 0], [1.2, 0], [1.2, 0.9]], "id": "tri", "color": "blue"}, {"angle": [[1.2, 0], [0, 0], [1.2, 0.9]], "label": "$\\frac x2$"}, {"label": [0.6, -0.12], "text": "$1$", "anchor": "c"}, {"label": [1.32, 0.45], "text": "$t$", "anchor": "c", "id": "tl"}, {"label": [0.47, 0.55], "text": "$\\sqrt{1+t^2}$", "anchor": "nw", "id": "hl"}]}] },
        { say: "So sine of x over two is t over root one plus t squared. And cos of x over two is one over root one plus t squared.",
          t: "$\\sin\\frac x2 = \\frac{t}{\\sqrt{1 + t^2}}$, $\\cos\\frac x2 = \\frac{1}{\\sqrt{1 + t^2}}$.",
          do: [{"math": "\\sin\\tfrac x2 = \\frac{t}{\\sqrt{1 + t^2}},\\quad \\cos\\tfrac x2 = \\frac{1}{\\sqrt{1 + t^2}}", "id": "h"}, {"highlight": "tri"}] },
        { say: "Now double up. Sine x is two sine of x over two, cos of x over two. That's two t over one plus t squared.",
          t: "$\\sin x = 2\\sin\\frac x2\\cos\\frac x2 = \\frac{2t}{1 + t^2}$.",
          do: [{math: '\\sin x = \\frac{2t}{1 + t^2}', id: 's'}, {box: 's'}] },
        { say: "And cos x is cos squared minus sine squared of x over two. That's one minus t squared, over one plus t squared.",
          t: "$\\cos x = \\cos^2\\frac x2 - \\sin^2\\frac x2 = \\frac{1 - t^2}{1 + t^2}$.",
          do: [{math: '\\cos x = \\frac{1 - t^2}{1 + t^2}', id: 'c'}, {box: 'c'}] },
        { say: "Next, d x. Differentiate t equals tan of x over two: d t by d x is a half sec squared of x over two. And sec squared is one plus tan squared, so that's a half, times one plus t squared.",
          t: "$\\frac{dt}{dx} = \\frac12\\sec^2\\frac x2 = \\frac12(1 + t^2)$.",
          do: [{clear: 'board'}, {math: '\\frac{dt}{dx} = \\tfrac12\\sec^2\\tfrac x2 = \\tfrac12\\left(1 + t^2\\right)', id: 'd1'}] },
        { say: "Flip it over: d x is two over one plus t squared, d t.",
          t: "$dx = \\frac{2}{1 + t^2}\\,dt$.",
          do: [{math: 'dx = \\frac{2}{1 + t^2}\\,dt', id: 'd2'}, {box: 'd2'}], pause: 1.5 },
        { say: "So every piece, sine x, cos x and d x, becomes a fraction in t. And as x goes from nought up to pi over two, x over two reaches pi over four, so t goes from nought to one.",
          do: [{table: [['$\\sin x$', '$\\cos x$', '$dx$'], ['$\\frac{2t}{1 + t^2}$', '$\\frac{1 - t^2}{1 + t^2}$', '$\\frac{2\\,dt}{1 + t^2}$']]}, {animate: {id: 'tri', to: {poly: [[0, 0], [1.2, 0], [1.2, 1.2]]}, dur: 2}}] },
        { say: "Let's use it. Find the integral of one over one plus sine x plus cos x.",
          t: "Find $\\int\\frac{1}{1 + \\sin x + \\cos x}\\,dx$.",
          do: [{clear: 'board'}, {title: 'Example'}, {math: '\\int\\frac{1}{1 + \\sin x + \\cos x}\\,dx', id: 'e0'}] },
        { say: "First, put the bottom over one plus t squared. One plus t squared, plus two t, plus one minus t squared. The t squareds cancel, leaving two plus two t.",
          t: "First, $1 + \\sin x + \\cos x = \\frac{(1 + t^2) + 2t + (1 - t^2)}{1 + t^2} = \\frac{2 + 2t}{1 + t^2}$.",
          do: [{math: '1 + \\sin x + \\cos x = \\frac{2 + 2t}{1 + t^2}', id: 'e1'}] },
        { say: "Next, flip it, and times by d x. The one plus t squared cancels, and the twos cancel, leaving one over one plus t.",
          t: "Next, $\\frac{1 + t^2}{2 + 2t}\\cdot\\frac{2}{1 + t^2} = \\frac{1}{1 + t}$.",
          do: [{math: '\\int\\frac{1 + t^2}{2 + 2t}\\cdot\\frac{2}{1 + t^2}\\,dt = \\int\\frac{1}{1 + t}\\,dt', id: 'e2'}] },
        { say: "Then integrate: l n of one plus t. And write it back in terms of x: l n of one plus tan x over two, plus c.",
          t: "$= \\ln|1 + t| + c = \\ln\\left|1 + \\tan\\frac x2\\right| + c$.",
          do: [{math: '= \\ln\\left|1 + \\tan\\tfrac x2\\right| + c', id: 'e3'}, {box: 'e3'}], pause: 1.5 },
        { say: "Your turn. Use t equals tan x over two to find the integral of one over one minus cos x. Pause the video and try it.",
          t: "Your turn: use $t = \\tan\\frac x2$ to find $\\int\\frac{1}{1 - \\cos x}\\,dx$.",
          do: [{clear: 'board'}, {try: 'Pause the video and try: use $t = \\tan\\frac x2$ to find $\\int\\frac{1}{1 - \\cos x}\\,dx$.', seconds: 30}] },
        { say: "One minus cos x is two t squared over one plus t squared. Flip it and times by d x, and you're left with one over t squared. That integrates to minus one over t, which is minus cot of x over two, plus c.",
          t: "$1 - \\cos x = \\frac{2t^2}{1 + t^2}$, so the integral is $\\int\\frac{1}{t^2}\\,dt = -\\frac1t + c = -\\cot\\frac x2 + c$.",
          do: [{answer: '$-\\cot\\tfrac x2 + c$'}], pause: 1.5 },
        { say: "The slip to avoid is changing sine and cos, but forgetting to change d x.",
          do: [{clear: 'board'}, {title: 'The usual mistake'}, {math: '\\int\\frac{1 + t^2}{2 + 2t}\\,dt', id: 'bad'}, {strike: 'bad'}] },
        { say: "d x is not d t. It's two over one plus t squared, d t, and that factor is what makes things cancel.",
          do: [{math: '\\int\\frac{1 + t^2}{2 + 2t}\\cdot\\frac{2}{1 + t^2}\\,dt', id: 'good'}, {highlight: 'good'}] },
        { say: "So the takeaway. With t equals tan x over two, sine x is two t over one plus t squared, cos x is one minus t squared over one plus t squared, and d x is two over one plus t squared, d t.",
          do: [{text: '$t = \\tan\\frac x2$: $\\sin x = \\frac{2t}{1+t^2}$, $\\cos x = \\frac{1-t^2}{1+t^2}$, $dx = \\frac{2\\,dt}{1+t^2}$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Definite integrals with t = tan(x/2)', k: [4], layout: 'split',
      figure: { view: [-0.1, 1.75, -0.1, 1.15], axes: true, grid: false, equal: false },
      beats: [
        { say: "For a definite integral, there's a bonus. Change the limits to values of t, and you never have to go back to x at all.",
          do: [{"title": "Definite integrals"}, {"draw": [{"fn": "1/(1 + sin(x))", "domain": [-0.1, 1.75], "label": "$y=\\frac{1}{1+\\sin x}$", "labelAt": 0.3, "id": "cv"}]}] },
        { say: "x equals nought gives t equals tan nought, which is nought. x equals pi over two gives tan of pi over four, which is one. And x equals pi over three gives tan pi over six, one over root three.",
          t: "$x = 0 \\to t = 0$, $x = \\frac\\pi2 \\to t = 1$, $x = \\frac\\pi3 \\to t = \\frac{1}{\\sqrt3}$.",
          do: [{"table": [["$x$", "$0$", "$\\frac\\pi3$", "$\\frac\\pi2$"], ["$t = \\tan\\frac x2$", "$0$", "$\\frac1{\\sqrt3}$", "$1$"]]}, {"draw": [{"point": [0, 1], "label": "$t = 0$", "anchor": "ne", "color": "yellow"}, {"point": [1.0472, 0.5359], "label": "$t = \\frac{1}{\\sqrt3}$", "anchor": "sw", "color": "yellow"}, {"point": [1.5708, 0.5], "label": "$t = 1$", "anchor": "n", "color": "yellow"}]}] },
        { say: "Let's find the integral from nought to pi over two of one over one plus sine x. That's the area shaded here.",
          t: "Find $\\int_0^{\\pi/2}\\frac{1}{1 + \\sin x}\\,dx$.",
          do: [{"draw": [{"shade": {"fn": "1/(1 + sin(x))", "to2": "0", "from": 0, "to": 1.5708}, "color": "blue", "id": "sh"}]}, {"math": "\\int_0^{\\pi/2}\\frac{1}{1 + \\sin x}\\,dx", "id": "q"}] },
        { say: "First, the bottom. One plus two t over one plus t squared is one plus t squared plus two t, over one plus t squared. And the top of that is one plus t, all squared.",
          t: "First, $1 + \\sin x = \\frac{1 + 2t + t^2}{1 + t^2} = \\frac{(1 + t)^2}{1 + t^2}$.",
          do: [{math: '1 + \\sin x = \\frac{(1 + t)^2}{1 + t^2}', id: 'e1'}] },
        { say: "Next, flip it and times by d x. The one plus t squared cancels, leaving two over one plus t, squared. And the limits are now nought and one.",
          t: "Next, $\\int_0^1 \\frac{2}{(1 + t)^2}\\,dt$.",
          do: [{math: '= \\int_0^1\\frac{2}{(1 + t)^2}\\,dt', id: 'e2'}] },
        { say: "Then integrate: minus two over one plus t. At one, that's minus one. At nought, minus two. Minus one, take away minus two, is one.",
          t: "$= \\left[-\\frac{2}{1 + t}\\right]_0^1 = -1 - (-2) = 1$.",
          do: [{math: '= \\left[-\\frac{2}{1 + t}\\right]_0^1 = -1 + 2 = 1', id: 'e3'}, {box: 'e3'}], pause: 1.5 },
        { say: "So the shaded area is exactly one. Does that make sense? The curve runs from one down to a half, over a width of about one point five seven. So the area should be between nought point eight and one point six. It is.",
          do: [{"text": "Check: heights between $\\frac12$ and $1$ over a width of $\\frac\\pi2$.", "tone": "muted"}, {"draw": [{"rect": [[0, 0], 1.5708, 1], "dashed": true, "color": "muted"}, {"rect": [[0, 0], 1.5708, 0.5], "dashed": true, "color": "pink"}, {"label": [0.78, 0.25], "text": "$0.79 < 1 < 1.57$", "color": "white"}]}] },
        { say: "So why must the limits change? After the substitution, the integral is in t. Pi over two is a value of x, not of t.",
          do: [{"math": "x = \\tfrac\\pi2 \\;\\to\\; t = 1", "id": "lim"}, {"highlight": "lim"}] },
        { say: "One more caution. Tan of x over two blows up when x is pi. So use this substitution only on an interval where x over two stays between minus pi over two and pi over two.",
          do: [{"math": "\\tan\\tfrac x2 \\text{ undefined at } x = \\pi:\\ \\text{keep } -\\pi < x < \\pi", "id": "cau"}] },
        { say: "Your turn. Use t equals tan x over two to show that the integral from nought to pi over two of one over three plus five cos x is a quarter l n three. You'll need partial fractions. Pause the video and try it.",
          t: "Your turn: show that $\\int_0^{\\pi/2}\\frac{1}{3 + 5\\cos x}\\,dx = \\frac14\\ln 3$.",
          do: [{clear: 'all'}, {try: 'Pause the video and try: use $t = \\tan\\frac x2$ to show that $\\int_0^{\\pi/2}\\frac{1}{3 + 5\\cos x}\\,dx = \\frac14\\ln 3$.', seconds: 40}] },
        { say: "Three plus five cos x is eight minus two t squared, over one plus t squared. So the integral becomes the integral from nought to one of one over four minus t squared. In partial fractions, that's a quarter of one over two minus t, plus one over two plus t. It integrates to a quarter l n of two plus t over two minus t, which is a quarter l n three at t equals one.",
          t: "$\\int_0^1\\frac{1}{4 - t^2}\\,dt = \\frac14\\left[\\ln\\frac{2 + t}{2 - t}\\right]_0^1 = \\frac14\\ln 3$.",
          do: [{"math": "\\int_0^1\\frac{1}{4 - t^2}\\,dt = \\tfrac14\\left[\\ln\\frac{2 + t}{2 - t}\\right]_0^1", "id": "y1"}, {"answer": "$\\tfrac14\\ln 3$"}, {"draw": [{"fn": "1/(3 + 5*cos(x))", "domain": [-0.1, 1.75]}, {"shade": {"fn": "1/(3 + 5*cos(x))", "to2": "0", "from": 0, "to": 1.5708}, "color": "green", "label": "$\\frac14\\ln 3 \\approx 0.275$"}]}], pause: 1.5 },
        { say: "The slip to avoid: keeping pi over two as the top limit, after changing to t.",
          do: [{"clear": "all"}, {"title": "The usual mistake"}, {"math": "\\int_0^{\\pi/2}\\frac{2}{(1 + t)^2}\\,dt", "id": "bad"}, {"strike": "bad"}, {"math": "\\int_0^{1}\\frac{2}{(1 + t)^2}\\,dt", "id": "good"}, {"highlight": "good"}, {"draw": [{"fn": "1/(1 + sin(x))", "domain": [-0.1, 1.75], "color": "muted"}, {"shade": {"fn": "1/(1 + sin(x))", "to2": "0", "from": 0, "to": 1.5708}, "color": "blue"}, {"label": [0.8, 1.02], "text": "$x$ from $0$ to $\\frac\\pi2$ is $t$ from $0$ to $1$", "color": "yellow"}]}] },
        { say: "So the takeaway. Change the limits with t equals tan x over two, so nought stays nought and pi over two becomes one. Then finish entirely in t.",
          do: [{text: 'Change the limits too ($x = \\frac\\pi2 \\to t = 1$), then finish in $t$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] }
  ] };
})();
