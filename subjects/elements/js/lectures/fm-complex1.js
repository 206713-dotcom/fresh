/* Elements lecture: Complex numbers (Pearson Edexcel 9FM0, Core Pure 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-complex1",
 "viz": [
  "plot",
  {
   "f": [
    "x^2-4*x+13",
    "x^2-4*x+3"
   ],
   "x": [
    -1,
    5
   ],
   "y": [
    -3,
    15
   ],
   "sx": 1,
   "sy": 2,
   "vl": [
    2
   ],
   "pts": [
    [
     2,
     9,
     "vertex (2, 9)"
    ],
    [
     1,
     0
    ],
    [
     3,
     0
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "x^2"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -2,
     6
    ],
    "sx": 1,
    "sy": 1,
    "hl": [
     -1
    ],
    "pts": [
     [
      2,
      4,
      "2 squared is 4"
     ],
     [
      -2,
      4
     ]
    ]
   }
  ],
  "1": [
   "table",
   {
    "h": [
     "i",
     "i²",
     "i³",
     "i⁴",
     "i⁵"
    ],
    "r": [
     [
      "i",
      "−1",
      "−i",
      "1",
      "i"
     ]
    ],
    "hl": [
     [
      0,
      1
     ],
     [
      0,
      3
     ]
    ]
   }
  ],
  "2": [
   "table",
   {
    "h": [
     "",
     "top",
     "bottom"
    ],
    "r": [
     [
      "start",
      "3 + i",
      "1 − 2i"
     ],
     [
      "× (1 + 2i)",
      "1 + 7i",
      "5"
     ],
     [
      "answer",
      "1/5 + 7/5 i",
      ""
     ]
    ],
    "side": true,
    "hl": [
     [
      1,
      2
     ]
    ]
   }
  ],
  "3": [
   "table",
   {
    "h": [
     "×",
     "a",
     "−bi"
    ],
    "r": [
     [
      "a",
      "a²",
      "−abi"
     ],
     [
      "bi",
      "abi",
      "b²"
     ]
    ],
    "side": true,
    "hl": [
     [
      0,
      2
     ],
     [
      1,
      1
     ]
    ]
   }
  ],
  "5": [
   "plot",
   {
    "f": [
     "x^3-5*x^2+9*x-5",
     "x^2-4*x+5"
    ],
    "x": [
     -0.5,
     4
    ],
    "y": [
     -6,
     7
    ],
    "sx": 1,
    "sy": 2,
    "pts": [
     [
      1,
      0,
      "the real root"
     ],
     [
      2,
      1,
      "vertex (2, 1)"
     ]
    ]
   }
  ],
  "6": [
   "plot",
   {
    "f": [
     "x^2-4*x+5"
    ],
    "x": [
     -0.5,
     4.5
    ],
    "y": [
     -1,
     7
    ],
    "sx": 1,
    "sy": 1,
    "vl": [
     2
    ],
    "pts": [
     [
      2,
      1,
      "roots 2 ± i"
     ]
    ]
   }
  ],
  "7": [
   "plot",
   {
    "f": [
     "2*x^3+5*x^2+7*x+10"
    ],
    "x": [
     -3,
     1.2
    ],
    "y": [
     -12,
     26
    ],
    "sx": 1,
    "sy": 5,
    "pts": [
     [
      -2,
      0,
      "z = −2"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to meet a number that people said, for centuries, couldn't exist: the square root of minus one. And by the end, you'll be able to add, multiply and divide complex numbers, and solve quadratics, cubics and quartics, even when the graph never touches the axis. Here's how it started. In the fifteen hundreds, Italian mathematicians had a formula for solving cubic equations. But for some cubics with three perfectly ordinary real answers, the formula went through square roots of negative numbers on the way. Rafael Bombelli decided to calculate with them anyway. And the impossible parts cancelled, leaving the right real answer.",
 "ideas": [
  "So what's the square root of minus one? No real number works, because every real number squared is zero or positive. So we invent one. We call it i, and its one rule is that i squared is minus one. Then a complex number is a real number plus a real multiple of i: a plus b i. a is the real part, and b is the imaginary part. Careful: the imaginary part is the real number b, not b i.",
  "So how do you calculate with them? Treat i like a letter. To add or subtract, collect the real parts and the imaginary parts separately. To multiply, expand the brackets as usual, and wherever i squared turns up, replace it with minus one. For example, two plus three i, times one minus i, gives two, minus two i, plus three i, minus three i squared. That's five plus i.",
  "Dividing is the tricky one. How do you divide by something like one minus two i? Well, do what you'd do with a surd on the bottom. Multiply the top and the bottom by the conjugate, one plus two i. The bottom becomes one plus four, which is five, a real number. And the top, three plus i, times one plus two i, is one plus seven i. So the answer is one fifth plus seven fifths i.",
  "The conjugate of a plus b i is a minus b i, written z star. So why does it matter? Multiply the two, and the middle terms cancel. You're left with a squared minus b squared i squared, which is a squared plus b squared. That's always a real number, and it's never negative. And that's exactly why the conjugate clears i from the bottom of a fraction.",
  "Now take a quadratic whose graph never touches the x axis, like z squared minus four z plus thirteen. Its discriminant is sixteen minus fifty two, which is minus thirty six. Before, we'd have said no solutions. But now, the square root of minus thirty six is six i. So z is four, plus or minus six i, all over two: two plus three i, or two minus three i. And the real part, two, is right on the axis of symmetry.",
  "Did you notice those two roots were conjugates? That's no accident. If a polynomial has real coefficients and z is a root, then z star is a root too. Take the conjugate of the whole equation: the real coefficients don't change, so z star fits it as well. So non real roots always come in pairs. That means a cubic has either three real roots, or one real root and a conjugate pair.",
  "Here's how you use a pair. Say two plus i is a root. Then two minus i is a root too, and together they make a quadratic factor. Their sum is four, and their product is four plus one, which is five. So the factor is x squared minus four x plus five. Real coefficients, and no i in sight.",
  "So how do you solve a cubic or a quartic? Start from what you're given: a root, a factor, or a real root you can find with the factor theorem. Take that factor out, by dividing or by comparing coefficients. Then you're left with a quadratic, and the formula finishes it. For example, two z cubed plus five z squared plus seven z plus ten is zero when z is minus two. Taking out z plus two leaves two z squared plus z plus five. So the other two roots are minus one, plus or minus root thirty nine i, all over four."
 ],
 "trap": "The rule, root a times root b equals root a b, breaks when a and b are both negative. Root minus four, times root minus nine, isn't root thirty six, six. It's two i times three i, which is six i squared, minus six. So write each one with i first, and then multiply.",
 "examples": [
  {
   "q": "Express $\\dfrac{3 + i}{1 - 2i}$ in the form $a + bi$.",
   "steps": [
    "\\dfrac{3 + i}{1 - 2i} \\times \\dfrac{1 + 2i}{1 + 2i}",
    "= \\dfrac{3 + 6i + i + 2i^2}{1 + 4} = \\dfrac{1 + 7i}{5}",
    "= \\tfrac15 + \\tfrac75 i"
   ],
   "a": "\\tfrac15 + \\tfrac75 i",
   "say": [
    "Multiply the top and the bottom by one plus two i, the conjugate of the bottom.",
    "The bottom is one squared plus two squared, five. The top is three plus seven i plus two i squared, which is one plus seven i.",
    "So the answer is one fifth plus seven fifths i."
   ]
  },
  {
   "q": "Solve $z^2 + 6z + 34 = 0$.",
   "steps": [
    "b^2 - 4ac = 36 - 136 = -100",
    "z = \\dfrac{-6 \\pm \\sqrt{-100}}{2} = \\dfrac{-6 \\pm 10i}{2}",
    "z = -3 \\pm 5i"
   ],
   "a": "-3 \\pm 5i"
  },
  {
   "q": "Given that $2 - i$ is a root of $z^3 - 5z^2 + 9z - 5 = 0$, solve the equation.",
   "steps": [
    "2 + i \\text{ is also a root (real coefficients)}",
    "(z - 2 + i)(z - 2 - i) = (z - 2)^2 + 1 = z^2 - 4z + 5",
    "z^3 - 5z^2 + 9z - 5 = (z^2 - 4z + 5)(z - 1)",
    "z = 1,\\ 2 \\pm i"
   ],
   "a": "z = 1,\\ 2 + i,\\ 2 - i",
   "say": [
    "The coefficients are real, so the conjugate, two plus i, is a root too.",
    "The pair adds to four and multiplies to five, so z squared minus four z plus five is a factor.",
    "The constants must multiply to minus five, so the other factor is z minus one.",
    "So the roots are one, two plus i and two minus i."
   ]
  },
  {
   "q": "Given that $1 - i$ is a root of $z^3 + az^2 + bz + 6 = 0$, where $a$ and $b$ are real, find $a$ and $b$, and the other two roots.",
   "steps": [
    "1 + i \\text{ is also a root, so } z^2 - 2z + 2 \\text{ is a factor}",
    "z^3 + az^2 + bz + 6 = (z^2 - 2z + 2)(z + 3)",
    "= z^3 + z^2 - 4z + 6",
    "a = 1,\\ b = -4; \\quad z = 1 + i,\\ -3"
   ],
   "a": "a = 1,\\ b = -4;\\ z = 1 + i,\\ z = -3",
   "say": [
    "The coefficients are real, so one plus i is a root too. The pair adds to two and multiplies to two, giving z squared minus two z plus two.",
    "The constants must multiply to six, so the other factor is z plus three.",
    "Expand: z cubed plus z squared minus four z plus six.",
    "So a is one, b is minus four, and the other roots are one plus i and minus three."
   ]
  },
  {
   "q": "Given that $1 + 2i$ is a root of $z^4 - 2z^3 + 6z^2 - 2z + 5 = 0$, solve the equation.",
   "steps": [
    "1 \\pm 2i \\text{ are roots, so } z^2 - 2z + 5 \\text{ is a factor}",
    "(z^2 - 2z + 5)(z^2 + pz + q):\\ p - 2 = -2,\\ 5q = 5",
    "p = 0,\\ q = 1: \\ (z^2 - 2z + 5)(z^2 + 1) = 0",
    "z = 1 \\pm 2i,\\ \\pm i"
   ],
   "a": "z = 1 \\pm 2i,\\ z = \\pm i",
   "say": [
    "One minus two i is a root too. The pair adds to two and multiplies to five, so z squared minus two z plus five is a factor.",
    "Write the other factor as z squared plus p z plus q, and compare the z cubed terms and the constants.",
    "So p is zero and q is one: the other factor is z squared plus one.",
    "The roots are one plus two i, one minus two i, i and minus i."
   ]
  },
  {
   "q": "Find $(4 - i)(3 + 2i)$.",
   "steps": [
    "= 12 + 8i - 3i - 2i^2",
    "= 12 + 5i + 2 = 14 + 5i"
   ],
   "a": "14 + 5i"
  },
  {
   "q": "Simplify $i^{23}$.",
   "steps": [
    "i^4 = 1",
    "i^{23} = (i^4)^5 \\cdot i^3 = i^3 = -i"
   ],
   "a": "-i"
  }
 ]
});

/* The video, written by hand (one part per syllabus point, in order): js/vx/build.js plays these parts as the lesson. */
(function () {
  const R = String.raw, B = (say, d, x) => Object.assign({say, do: d || []}, x || {});
  /* a vector from the origin turning about it in small steps (degrees), so it turns rather than slides */
  const turn = (id, r, a0, a1, at, n) => Array.from({length: n || 8}, (_, i) => { const a = (a0 + (a1 - a0) * (i + 1) / (n || 8)) * Math.PI / 180;
    return {animate: {id, to: {vector: [[0, 0], [r * Math.cos(a), r * Math.sin(a)]]}, dur: 0.3}, at: at + i * 0.3}; });
  /* a 2 by 2 multiplication grid: columns c, rows r, cells drawn as one outline */
  const GX = 1.5, GY = 0.7, GW = 2.4, GH = 2;
  const grid = (id) => ({seg: [[GX, GY], [GX + 2 * GW, GY], [GX + 2 * GW, GY + 2 * GH], [GX, GY + 2 * GH], [GX, GY], [GX, GY + GH], [GX + 2 * GW, GY + GH], [GX + GW, GY + GH], [GX + GW, GY + 2 * GH], [GX + GW, GY]], color: 'muted', id});
  const cell = (r, c, text, id, color) => ({label: [GX + (c + 0.5) * GW, GY + (1.5 - r) * GH], text, anchor: 'c', id, color: color || 'white'});
  const head = (c, text, id) => ({label: [GX + (c + 0.5) * GW, GY + 2 * GH + 0.5], text, anchor: 'c', id, color: 'yellow'});
  const side = (r, text, id) => ({label: [GX - 0.6, GY + (1.5 - r) * GH], text, anchor: 'c', id, color: 'yellow'});
  const fillc = (r, c, color, id) => ({rect: [[GX + c * GW, GY + (1 - r) * GH], GW, GH], fill: true, color, id});
  EL.lec.specs['fm-complex1'].video = {asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    {part: 'Imaginary numbers and i', k: [0], layout: 'split', figure: {view: [-6.8, 6.8, -7.6, 7.6], axes: true, grid: false, equal: false}, beats: [
      B("So today, we're going to meet a brand new kind of number, built from the square root of minus one. And by the end, you'll be able to calculate with complex numbers, divide by them, and solve quadratics, cubics and quartics, even ones with no real roots at all.", [{title: 'Complex numbers'}, {draw: {label: [0, 2.6], text: R`$i = \sqrt{-1}$`, anchor: 'c', id: 'pv'}}]),
      B("Let's start with a puzzle. Which numbers square to four? Two does, and so does minus two. On the graph of y equals x squared, the line y equals four meets the curve twice.",
        [{fade: 'pv'}, {draw: [{fn: 'x^2', domain: [-2.4, 2.4], id: 'p', label: '$y = x^2$'}, {fn: '0*x + k', domain: [-4, 4], params: {k: 4}, id: 'h', color: 'yellow'}, {point: [-2, 4], id: 'a'}, {point: [2, 4], id: 'b'}]}],
        {t: R`$x^2 = 4$ has two answers, $2$ and $-2$: the line $y = 4$ meets $y = x^2$ twice.`}),
      B("Now slide the line down. Which numbers square to one? One and minus one. The two crossings move in towards each other.",
        [{fade: 'a'}, {fade: 'b'}, {animate: {id: 'h', to: {params: {k: 1}}, dur: 2}}]),
      B("At zero, they meet. Only zero squares to zero.", [{animate: {id: 'h', to: {params: {k: 0}}, dur: 1.5}}]),
      B("Keep going, down to minus one. And the line misses the curve completely. Every real number squared is zero or more, so no real number squares to minus one.",
        [{animate: {id: 'h', to: {params: {k: -1}}, dur: 1.5}}, {math: R`x^2 = -1 \;?`, id: 'q'}], {t: R`No real number has $x^2 = -1$.`}),
      B("For centuries, that was the end of the story: no solution. But in the fifteen hundreds, people solving cubic equations kept running into square roots of negative numbers, halfway to perfectly real answers. So they asked: what if we just allowed one?", [{math: R`x^3 = 15x + 4:\quad x = \sqrt[3]{2 + \sqrt{-121}} + \sqrt[3]{2 - \sqrt{-121}} = 4`, id: 'bom'}, {highlight: 'h'}],
        {t: R`Cubic formulas met square roots of negatives, like $\sqrt{-121}$, on the way to real answers.`}),
      B("So here's the idea. We invent a new number, i, with just one rule. i squared is minus one.", [{math: R`i^2 = -1`, id: 'i'}, {box: 'i'}], {t: R`A new number $i$, with $i^2 = -1$.`, pause: 1.4}),
      B("And that's enough to take the square root of any negative number. The square root of minus nine is the square root of nine, times the square root of minus one. That's three i.",
        [{math: R`\sqrt{-9} = \sqrt{9}\,\sqrt{-1} = 3i`, id: 's9'}], {t: R`$\sqrt{-9} = \sqrt9\,\sqrt{-1} = 3i$.`}),
      B("Check it. Three i, all squared, is nine times i squared. That's nine times minus one, which is minus nine. It works.", [{math: R`(3i)^2 = 9i^2 = -9`, id: 'c9'}], {t: R`$(3i)^2 = 9i^2 = -9$.`}),
      B("Now, a complex number is a real number plus a real multiple of i. We write it a plus b i.", [{clear: 'all'}, {title: 'Complex numbers'}, {math: R`z = a + bi`, id: 'z'},
        {draw: [{label: [6.4, 0.2], text: R`$\text{Re}$`, anchor: 'n'}, {label: [0.15, 7.3], text: R`$\text{Im}$`, anchor: 'e'}, {point: [2, 3], label: '$a + bi$', anchor: 'ne', id: 'zp'}]}], {t: R`A complex number: $z = a + bi$.`}),
      B("a is called the real part, and b is the imaginary part. Notice that both a and b are ordinary real numbers.", [{math: R`\operatorname{Re}(z) = a, \qquad \operatorname{Im}(z) = b`, id: 're'}, {draw: [{seg: [[0, 0], [2, 0]], color: 'blue', label: '$a$', anchor: 's', id: 'sa'}, {seg: [[2, 0], [2, 3]], color: 'pink', label: '$b$', anchor: 'e', id: 'sb'}]}], {t: R`$\operatorname{Re}(z) = a$ and $\operatorname{Im}(z) = b$.`}),
      B("The real numbers haven't gone anywhere. They're just the complex numbers with b equal to zero. And numbers like three i, with a equal to zero, are called purely imaginary.",
        [{list: ['$2 = 2 + 0i$: real', '$3i = 0 + 3i$: purely imaginary', '$-2 + i$: complex']}, {fade: 'zp'}, {fade: 'sa'}, {fade: 'sb'},
          {draw: [{point: [2, 0], label: '$2$', anchor: 's', color: 'blue'}, {point: [0, 3], label: '$3i$', anchor: 'e', color: 'pink'}, {point: [-2, 1], label: '$-2 + i$', anchor: 'n', color: 'green'}]}]),
      B("So why does this help? Because now x squared equals minus one has two answers, i and minus i. Just like x squared equals four had two and minus two.",
        [{clear: 'figure'}, {draw: [{point: [0, 1], label: '$i$', anchor: 'e', color: 'yellow'}, {point: [0, -1], label: '$-i$', anchor: 'e', color: 'yellow'}, {label: [-0.8, 3], text: R`$x^2 = -1$: $x = \pm i$`, anchor: 'w', id: 'lab'}]}], {t: R`$x^2 = -1$ now has two answers: $x = \pm i$.`}),
      B("Let's simplify some square roots. Start with the square root of minus forty nine.", [{clear: 'all'}, {title: 'Example'}, {math: R`\sqrt{-49}`, id: 'e0'}, {draw: [{label: [6.4, 0.2], text: R`$\text{Re}$`, anchor: 'n'}, {label: [0.15, 7.3], text: R`$\text{Im}$`, anchor: 'e'}, {seg: [[0, 0], [0, 7]], color: 'muted', dashed: true, label: '?', labelAt: 0.5, anchor: 'e', id: 'q49'}]}]),
      B("Split off the minus one. It's the square root of forty nine, times the square root of minus one. That's seven i.", [{replace: 'e0', math: R`\sqrt{-49} = \sqrt{49}\,\sqrt{-1} = 7i`}, {fade: 'q49'}, {draw: [{vector: [[0, 0], [0, 7]], color: 'pink'}, {point: [0, 7], color: 'pink', label: '$7i$', anchor: 'w'}]}], {t: R`$\sqrt{-49} = \sqrt{49}\,\sqrt{-1} = 7i$.`}),
      B("Now the square root of minus twelve. Same idea: it's root twelve, times i. And root twelve simplifies to two root three, so it's two root three i.", [{math: R`\sqrt{-12} = \sqrt{12}\,i = 2\sqrt3\,i`, id: 'e1'}, {box: 'e1'}, {draw: {point: [0, 3.464], color: 'green', label: R`$2\sqrt3\,i \approx 3.46i$`, anchor: 'e'}}], {t: R`$\sqrt{-12} = \sqrt{12}\,i = 2\sqrt3\,i$.`, pause: 1.2}),
      B("And one more. What are the real and imaginary parts of four minus seven i? The real part is four, and the imaginary part is minus seven.", [{math: R`\operatorname{Re}(4 - 7i) = 4, \qquad \operatorname{Im}(4 - 7i) = -7`, id: 'e2'}, {draw: [{seg: [[0, 0], [4, 0]], color: 'blue', label: '$4$', labelAt: 0.5, anchor: 'n'}, {seg: [[4, 0], [4, -7]], color: 'orange', label: '$-7$', labelAt: 0.5, anchor: 'e'}, {point: [4, -7], color: 'yellow', label: '$4 - 7i$', anchor: 'w'}]}], {t: R`$\operatorname{Re}(4 - 7i) = 4$ and $\operatorname{Im}(4 - 7i) = -7$.`}),
      B("Your turn. Pause the video, and write the square root of minus fifty in its simplest form.", [{try: R`Pause the video and try: simplify $\sqrt{-50}$.`, seconds: 20}, {clear: 'figure'}, {draw: [{label: [6.4, 0.2], text: R`$\text{Re}$`, anchor: 'n'}, {label: [0.15, 7.3], text: R`$\text{Im}$`, anchor: 'e'}, {seg: [[0, 0], [0, 7.07]], color: 'muted', dashed: true, label: '?', labelAt: 0.5, anchor: 'e'}]}], {t: R`Your turn: simplify $\sqrt{-50}$.`}),
      B("Root fifty is root twenty five times root two, which is five root two. So the square root of minus fifty is five root two i.", [{answer: R`\sqrt{-50} = \sqrt{25}\,\sqrt2\,i = 5\sqrt2\,i`}, {draw: {point: [0, 7.07], color: 'green', label: R`$5\sqrt2\,i \approx 7.07i$`, anchor: 'w'}}], {t: R`$\sqrt{-50} = \sqrt{25}\,\sqrt2\,i = 5\sqrt2\,i$.`, pause: 1.4}),
      B("Now here's a trap. Root minus four, times root minus nine. It's tempting to multiply under the roots. Minus four times minus nine is thirty six, so the answer's six.", [{clear: 'all'}, {title: 'The common mistake'}, {math: R`\sqrt{-4} \times \sqrt{-9} = \sqrt{36} = 6`, id: 'bad'}, {draw: [{label: [6.4, 0.2], text: R`$\text{Re}$`, anchor: 'n'}, {label: [0.15, 7.3], text: R`$\text{Im}$`, anchor: 'e'}, {point: [0, 2], color: 'blue', label: '$2i$', anchor: 'w'}, {point: [0, 3], color: 'blue', label: '$3i$', anchor: 'w'}, {point: [6, 0], color: 'pink', label: '$6$?', anchor: 's'}]}], {t: R`$\sqrt{-4} \times \sqrt{-9} = \sqrt{36} = 6$?`}),
      B("But that rule, root a times root b equals root a b, breaks when a and b are both negative. Take i out first. It's two i times three i, which is six i squared. That's minus six.", [{strike: 'bad'}, {text: R`$\sqrt{-4} \times \sqrt{-9} = 2i \times 3i = 6i^2 = -6$`, id: 'good', tone: 'good'}, {draw: {point: [-6, 0], color: 'green', label: '$-6$', anchor: 's'}}], {t: R`Take $i$ out first: $2i \times 3i = 6i^2 = -6$.`}),
      B("And one more slip. The imaginary part of four minus seven i is minus seven, not minus seven i. It's a real number.", [{text: R`$\operatorname{Im}(4 - 7i) = -7i$`, id: 'bad2'}, {strike: 'bad2'}, {clear: 'figure'}, {draw: [{label: [6.4, 0.2], text: R`$\text{Re}$`, anchor: 'n'}, {label: [0.15, 7.3], text: R`$\text{Im}$`, anchor: 'e'}, {point: [4, -7], color: 'yellow', label: '$4 - 7i$', anchor: 'w'}, {seg: [[4, 0], [4, -7]], color: 'orange', label: R`$\text{Im} = -7$`, labelAt: 0.5, anchor: 'e'}]}]),
      B("So here's the one line to keep. i squared is minus one, so take i out of a negative square root first. And every complex number is a plus b i, with a real part and an imaginary part.", [{text: R`$i^2 = -1$, $\;\sqrt{-k} = \sqrt{k}\,i$, $\;z = a + bi$.`, id: 'take'}, {box: 'take'}, {clear: 'figure'}, {draw: [{label: [6.4, 0.2], text: R`$\text{Re}$`, anchor: 'n'}, {label: [0.15, 7.3], text: R`$\text{Im}$`, anchor: 'e'}, {seg: [[0, 0], [3, 0]], color: 'blue', label: '$a$', anchor: 's'}, {seg: [[3, 0], [3, 4]], color: 'pink', label: '$b$', anchor: 'e'}, {point: [3, 4], label: '$a + bi$', anchor: 'ne'}]}], {pause: 1.4})
    ]},
    /* ---------------------------------------------------------------- Part 2 */
    {part: 'Adding, subtracting and multiplying', k: [1], layout: 'split', figure: {view: [-2, 6.5, -5.8, 7.6], axes: true, grid: false, equal: true}, beats: [
      B("So now we've got these new numbers. Can we do arithmetic with them? Yes. And the good news is, you already know how. Treat i just like a letter, like x.", [{title: 'Arithmetic with complex numbers'}, {draw: [{vector: [[0, 0], [3, 2]], color: 'blue', label: '$3 + 2i$', labelAt: 1, anchor: 'e', id: 'u'}, {vector: [[0, 0], [1, -5]], color: 'pink', label: '$1 - 5i$', labelAt: 1, anchor: 'w', id: 'v'}]}]),
      B("Adding first. Three plus two i, plus one minus five i. Collect the real parts: three plus one is four. Then the imaginary parts: two i minus five i is minus three i.", [{math: R`(3 + 2i) + (1 - 5i) = 4 - 3i`, id: 'a1'}, {draw: [{vector: [[3, 2], [4, -3]], color: 'pink', dashed: true, id: 'v2'}, {vector: [[0, 0], [4, -3]], color: 'green', label: '$4 - 3i$', labelAt: 1, anchor: 'e', id: 's1'}]}], {t: R`$(3 + 2i) + (1 - 5i) = 4 - 3i$.`}),
      B("Subtracting works the same way, but watch the signs. Three plus two i, take away one minus five i. Three minus one is two. And two i, minus minus five i, is plus seven i.", [{math: R`(3 + 2i) - (1 - 5i) = 2 + 7i`, id: 'a2'}, {fade: 'v2'}, {fade: 's1'}, {draw: [{vector: [[3, 2], [2, 7]], color: 'pink', dashed: true, label: '$-(1 - 5i)$', anchor: 'e'}, {vector: [[0, 0], [2, 7]], color: 'green', label: '$2 + 7i$', labelAt: 1, anchor: 'w'}]}], {t: R`$(3 + 2i) - (1 - 5i) = 2 + 7i$.`}),
      B("That's just collecting like terms, as in algebra. Real parts go with real parts, and imaginary parts go with imaginary parts.", [{highlight: 'a1'}, {text: 'Real with real, imaginary with imaginary.', tone: 'accent'}]),
      B("Now multiplying. Here's the only new rule. Expand the brackets as usual, and then, wherever you see i squared, swap it for minus one.", [{clear: 'all'}, {title: 'Multiplying'}, {text: R`Expand, then replace $i^2$ by $-1$.`, id: 'rule', tone: 'accent'}, {draw: grid('g')}]),
      B("So why is that allowed? Because i squared really is minus one. That's its whole definition. So it isn't a trick, it's just substituting.", [{box: 'rule'}, {math: R`i^2 = -1`, id: 'ii'}]),
      B("Let's do two plus three i, times one minus i. That's four terms, like any pair of brackets.", [{math: R`(2 + 3i)(1 - i)`, id: 'm0'}, {draw: [head(0, '$1$'), head(1, '$-i$'), side(0, '$2$'), side(1, '$3i$')]}], {t: R`Find $(2 + 3i)(1 - i)$.`}),
      B("Two times one is two. Two times minus i is minus two i. Three i times one is three i. And three i times minus i is minus three i squared.", [{replace: 'm0', math: R`(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2`}, {draw: [cell(0, 0, '$2$'), cell(0, 1, '$-2i$'), cell(1, 0, '$3i$'), cell(1, 1, '$-3i^2$', 'k11', 'pink')]}], {t: R`$(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2$.`}),
      B("Now swap i squared for minus one. Minus three i squared becomes plus three.", [{math: R`= 2 - 2i + 3i + 3`, id: 'm1'}, {fade: 'k11'}, {draw: cell(1, 1, '$+3$', 'k11b', 'green')}], {t: R`$-3i^2 = +3$.`}),
      B("Collect the parts. Two plus three is five, and minus two i plus three i is i. So the answer's five plus i.", [{math: R`= 5 + i`, id: 'm2'}, {box: 'm2'}, {draw: {label: [3.9, 6.6], text: R`$(2 + 3) + (-2i + 3i) = 5 + i$`, anchor: 'c', color: 'green'}}], {t: R`$= 5 + i$.`, pause: 1.2}),
      B("Here's something neat. Since i squared is minus one, the powers of i go round in a cycle.", [{clear: 'all'}, {title: 'Powers of i'}, {table: [['$i$', '$i^2$', '$i^3$', '$i^4$', '$i^5$'], ['$i$', '$-1$', '$-i$', '$1$', '$i$']]},
        {draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true}, {point: [1, 0], label: '$1$', anchor: 'se'}, {point: [0, 1], label: '$i$', anchor: 'ne'}, {point: [-1, 0], label: '$-1$', anchor: 'sw'}, {point: [0, -1], label: '$-i$', anchor: 'se', id: 'mi'}, {vector: [[0, 0], [1, 0]], color: 'orange', id: 'iv'}]},
        ...turn('iv', 1, 0, 180, 1.4, 10)]),
      B("i cubed is i squared times i, which is minus i. And i to the four is minus one times minus one, which is one. Then it starts again, so the pattern repeats every four.", [{math: R`i^3 = i^2 \cdot i = -i, \qquad i^4 = (i^2)^2 = 1`, id: 'p1'}, ...turn('iv', 1, 180, 360, 0.6, 10)], {t: R`$i^3 = i^2 \cdot i = -i$ and $i^4 = (i^2)^2 = 1$.`}),
      B("So what's i to the twenty three? Twenty is a multiple of four, so i to the twenty is one. That leaves i cubed, which is minus i.", [{math: R`i^{23} = i^{20} \cdot i^3 = 1 \cdot (-i) = -i`, id: 'p2'}, {box: 'p2'}, ...turn('iv', 1, 0, 270, 0.6, 9), {highlight: 'mi', at: 3.4}], {t: R`$i^{23} = i^{20} \cdot i^3 = -i$.`, pause: 1.2}),
      B("Your turn. Pause the video, and work out four minus i, times three plus two i.", [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $(4 - i)(3 + 2i)$.`, seconds: 25}, {draw: [grid('g2'), head(0, '$3$'), head(1, '$2i$'), side(0, '$4$'), side(1, '$-i$')]}], {t: R`Your turn: $(4 - i)(3 + 2i)$.`}),
      B("Expanding gives twelve, plus eight i, minus three i, minus two i squared. And minus two i squared is plus two. So it's fourteen plus five i.", [{answer: R`12 + 8i - 3i - 2i^2 = 14 + 5i`}, {draw: [cell(0, 0, '$12$'), cell(0, 1, '$8i$'), cell(1, 0, '$-3i$'), cell(1, 1, '$+2$', null, 'green')]}], {t: R`$12 + 8i - 3i - 2i^2 = 14 + 5i$.`, pause: 1.4}),
      B("Now the classic slip: squaring three plus two i. People square each part, and get nine plus four i squared, which is five.", [{clear: 'all'}, {title: 'The common mistake'}, {math: R`(3 + 2i)^2 = 9 + 4i^2 = 5`, id: 'bad'}, {draw: [grid('g3'), head(0, '$3$'), head(1, '$2i$'), side(0, '$3$'), side(1, '$2i$'), cell(0, 0, '$9$'), cell(1, 1, '$4i^2$')]}], {t: R`$(3 + 2i)^2 = 9 + 4i^2 = 5$?`}),
      B("But a bracket squared has a middle term, just like x plus y, all squared. It's nine, plus twelve i, plus four i squared. That's five plus twelve i.", [{strike: 'bad'}, {text: R`$(3 + 2i)^2 = 9 + 12i + 4i^2 = 5 + 12i$`, id: 'good', tone: 'good'}, {draw: [cell(0, 1, '$6i$', null, 'pink'), cell(1, 0, '$6i$', null, 'pink')]}], {t: R`$(3 + 2i)^2 = 9 + 12i + 4i^2 = 5 + 12i$.`}),
      B("So here's the takeaway. Calculate exactly as you would in algebra, and every time i squared appears, replace it with minus one.", [{text: R`Treat $i$ like a letter, then use $i^2 = -1$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    /* ---------------------------------------------------------------- Part 3 */
    {part: 'The complex conjugate', k: [3], layout: 'split', figure: {view: [-4, 13, -13, 13], axes: true, grid: false, equal: true}, beats: [
      B("Here's a question. Is there anything you can multiply three plus two i by, to get a plain real number back?", [{title: 'The complex conjugate'}, {math: R`(3 + 2i) \times \;? = \text{a real number}`, id: 'q'}, {draw: [{label: [12.6, -0.4], text: 'Re', anchor: 'n', color: 'muted'}, {label: [0.4, 12.6], text: 'Im', anchor: 'w', color: 'muted'}, {point: [3, 2], color: 'blue', label: '$3 + 2i$', anchor: 'ne', id: 'z'}]}]),
      B("Let's try flipping the sign of the i part. Three plus two i, times three minus two i.", [{math: R`(3 + 2i)(3 - 2i)`, id: 'c0'}, {draw: [{seg: [[3, 2], [3, -2]], color: 'muted', dashed: true, id: 'mir'}, {point: [3, -2], color: 'pink', label: '$3 - 2i$', anchor: 'se', id: 'zs'}]}], {t: R`Try $(3 + 2i)(3 - 2i)$.`}),
      B("Lay the four products out in a grid. Three times three is nine. The two middle ones are minus six i and plus six i. And two i times minus two i is minus four i squared.",
        [{table: [['$\\times$', '$3$', '$-2i$'], ['$3$', '$9$', '$-6i$'], ['$2i$', '$6i$', '$-4i^2$']]}]),
      B("Look: the middle terms cancel. And minus four i squared is plus four. So we're left with nine plus four, thirteen. No i at all.", [{math: R`= 9 + 4 = 13`, id: 'c1'}, {box: 'c1'}, {fade: 'mir'}, {draw: [{seg: [[0, 0], [3, 0]], color: 'orange', label: '$3$', labelAt: 0.5, anchor: 's'}, {seg: [[3, 0], [3, 2]], color: 'orange', label: '$2$', labelAt: 0.5, anchor: 'e'}, {seg: [[0, 0], [3, 2]], color: 'green', id: 'hyp'}, {label: [5, 5], text: R`$3^2 + 2^2 = 13$`, anchor: 'e', color: 'green'}]}], {t: R`$(3 + 2i)(3 - 2i) = 9 + 4 = 13$.`, pause: 1.2}),
      B("That's so useful it gets a name. For z equals a plus b i, the complex conjugate is a minus b i. We write it z star.", [{clear: 'all'}, {title: 'z star'}, {math: R`z = a + bi \quad\Rightarrow\quad z^* = a - bi`, id: 'd0'}, {draw: [{label: [12.6, -0.4], text: 'Re', anchor: 'n', color: 'muted'}, {label: [0.4, 12.6], text: 'Im', anchor: 'w', color: 'muted'}, {point: [6, 4], color: 'blue', label: '$z = a + bi$', anchor: 'ne', id: 'za'}, {seg: [[6, 4], [6, -4]], color: 'muted', dashed: true, id: 'mir2'}, {point: [6, -4], color: 'pink', label: '$z^* = a - bi$', anchor: 'se', id: 'zb'}]}], {t: R`The conjugate of $z = a + bi$ is $z^* = a - bi$.`}),
      B("Does it always give a real number? Let's prove it. Multiply a plus b i by a minus b i.", [{math: R`(a + bi)(a - bi) = a^2 - abi + abi - b^2i^2`, id: 'd1'}, {highlight: 'za'}, {highlight: 'zb', at: 1}], {t: R`$(a + bi)(a - bi) = a^2 - abi + abi - b^2i^2$.`}),
      B("The two middle terms are opposites, so they cancel. And minus b squared i squared is plus b squared.", [{replace: 'd1', math: R`(a + bi)(a - bi) = a^2 - b^2i^2 = a^2 + b^2`}, {fade: 'mir2'}, {draw: [{seg: [[0, 0], [6, 0]], color: 'orange', label: '$a$', labelAt: 0.5, anchor: 's'}, {seg: [[6, 0], [6, 4]], color: 'orange', label: '$b$', labelAt: 0.5, anchor: 'e'}]}], {t: R`$= a^2 - b^2i^2 = a^2 + b^2$.`}),
      B("So z times z star is a squared plus b squared. Since a and b are real, that's a real number. And it's never negative.", [{math: R`zz^* = a^2 + b^2`, id: 'd2'}, {box: 'd2'}, {draw: [{seg: [[0, 0], [6, 4]], color: 'green', id: 'hyp2'}, {label: [1, 9], text: R`$a^2 + b^2 \ge 0$`, anchor: 'e', color: 'green', id: 'ab'}]}], {t: R`$zz^* = a^2 + b^2$, a real number.`, pause: 1.4}),
      B("It's the same pattern as the difference of two squares, which you used to rationalise surds. Three plus root two, times three minus root two, is nine minus two, seven.", [{math: R`(3 + \sqrt2)(3 - \sqrt2) = 9 - 2 = 7`, id: 's', note: 'like surds'}], {t: R`Like surds: $(3 + \sqrt2)(3 - \sqrt2) = 9 - 2 = 7$.`}),
      B("And there's a bonus. Add z and z star, and the i parts cancel again. You get two a, which is real too.", [{math: R`z + z^* = 2a`, id: 'd3'}, {fade: 'hyp2'}, {fade: 'ab'}, {draw: [{vector: [[0, 0], [6, 4]], color: 'blue'}, {vector: [[6, 4], [12, 0]], color: 'pink', dashed: true}, {vector: [[0, 0], [12, 0]], color: 'green', label: '$2a$', labelAt: 0.75, anchor: 's'}]}], {t: R`$z + z^* = 2a$, also real.`}),
      B("Let's try one. Find z times z star, when z is five minus twelve i.", [{clear: 'all'}, {title: 'Example'}, {math: R`z = 5 - 12i, \qquad z^* = 5 + 12i`, id: 'e0'}, {draw: [{label: [12.6, -0.4], text: 'Re', anchor: 'n', color: 'muted'}, {label: [0.4, 12.6], text: 'Im', anchor: 'w', color: 'muted'}, {point: [5, -12], color: 'blue', label: '$5 - 12i$', anchor: 'e'}, {seg: [[5, -12], [5, 12]], color: 'muted', dashed: true}, {point: [5, 12], color: 'pink', label: '$5 + 12i$', anchor: 'e'}]}], {t: R`$z = 5 - 12i$, so $z^* = 5 + 12i$.`}),
      B("Using the result, it's five squared plus twelve squared. That's twenty five plus a hundred and forty four.", [{math: R`zz^* = 5^2 + 12^2 = 25 + 144`, id: 'e1'}, {draw: [{seg: [[0, 0], [5, 0]], color: 'orange', label: '$5$', labelAt: 0.5, anchor: 'n'}, {seg: [[5, 0], [5, -12]], color: 'orange', label: '$12$', labelAt: 0.5, anchor: 'e'}]}], {t: R`$zz^* = 5^2 + 12^2 = 25 + 144$.`}),
      B("So it's a hundred and sixty nine. A real number, just as promised.", [{math: R`= 169`, id: 'e2'}, {box: 'e2'}, {draw: [{seg: [[0, 0], [5, -12]], color: 'green'}, {label: [6.5, -5], text: R`$5^2 + 12^2 = 169$`, anchor: 'e', color: 'green'}]}], {pause: 1.2}),
      B("Your turn. Pause the video, and multiply minus two plus seven i by its conjugate.", [{try: R`Pause the video and try: $(-2 + 7i)(-2 - 7i)$.`, seconds: 20}, {clear: 'figure'}, {draw: [{label: [12.6, -0.4], text: 'Re', anchor: 'n', color: 'muted'}, {label: [0.4, 12.6], text: 'Im', anchor: 'w', color: 'muted'}, {point: [-2, 7], color: 'blue', label: '$-2 + 7i$', anchor: 'n'}, {seg: [[-2, 7], [-2, -7]], color: 'muted', dashed: true}, {point: [-2, -7], color: 'pink', label: '$-2 - 7i$', anchor: 's'}]}], {t: R`Your turn: $(-2 + 7i)(-2 - 7i)$.`}),
      B("It's minus two, squared, plus seven squared. Four plus forty nine, which is fifty three.", [{answer: R`(-2)^2 + 7^2 = 4 + 49 = 53`}, {draw: [{seg: [[0, 0], [-2, 0]], color: 'orange', label: '$2$', labelAt: 0.5, anchor: 's'}, {seg: [[-2, 0], [-2, 7]], color: 'orange', label: '$7$', labelAt: 0.3, anchor: 'w'}, {seg: [[0, 0], [-2, 7]], color: 'green'}, {label: [2, 4], text: R`$2^2 + 7^2 = 53$`, anchor: 'e', color: 'green'}]}], {t: R`$(-2)^2 + 7^2 = 53$.`, pause: 1.4}),
      B("Here's the slip. People remember the difference of two squares, and write a squared minus b squared.", [{clear: 'all'}, {title: 'The common mistake'}, {math: R`(a + bi)(a - bi) = a^2 - b^2`, id: 'bad'}, {draw: [{label: [12.6, -0.4], text: 'Re', anchor: 'n', color: 'muted'}, {label: [0.4, 12.6], text: 'Im', anchor: 'w', color: 'muted'}, {point: [6, 4], color: 'blue', label: '$a + bi$', anchor: 'ne'}, {point: [6, -4], color: 'pink', label: '$a - bi$', anchor: 'se'}, {seg: [[0, 0], [6, 0]], color: 'orange', label: '$a$', labelAt: 0.5, anchor: 's'}, {seg: [[6, 0], [6, 4]], color: 'orange', label: '$b$', labelAt: 0.5, anchor: 'e'}]}], {t: R`$(a + bi)(a - bi) = a^2 - b^2$?`}),
      B("But the last term is b i, all squared, which is minus b squared. Taking away a minus makes a plus. So it's a squared plus b squared.", [{strike: 'bad'}, {text: R`$(a + bi)(a - bi) = a^2 - (bi)^2 = a^2 + b^2$`, id: 'good', tone: 'good'}, {draw: [{seg: [[0, 0], [6, 4]], color: 'green'}, {label: [1, 9], text: R`$a^2 + b^2$`, anchor: 'e', color: 'green'}]}], {t: R`$a^2 - (bi)^2 = a^2 + b^2$.`}),
      B("And one more. The conjugate only flips the sign of the imaginary part. The conjugate of three plus two i is three minus two i, not minus three minus two i.", [{text: R`$(3 + 2i)^* = -3 - 2i$`, id: 'bad2'}, {strike: 'bad2'}, {text: R`$(3 + 2i)^* = 3 - 2i$`, tone: 'good'}, {clear: 'figure'}, {draw: [{label: [12.6, -0.4], text: 'Re', anchor: 'n', color: 'muted'}, {label: [0.4, 12.6], text: 'Im', anchor: 'w', color: 'muted'}, {point: [3, 2], color: 'blue', label: '$3 + 2i$', anchor: 'ne'}, {point: [-3, -2], color: 'pink', label: R`$-3 - 2i$, wrong`, anchor: 's'}, {seg: [[3, 2], [3, -2]], color: 'green', dashed: true}, {point: [3, -2], color: 'green', label: R`$3 - 2i$, right`, anchor: 'se'}]}]),
      B("So here's the line to keep. A complex number times its conjugate is a squared plus b squared. Always real, and never negative.", [{text: R`$zz^* = a^2 + b^2$: always real, never negative.`, id: 'take'}, {box: 'take'}, {clear: 'figure'}, {draw: [{label: [12.6, -0.4], text: 'Re', anchor: 'n', color: 'muted'}, {label: [0.4, 12.6], text: 'Im', anchor: 'w', color: 'muted'}, {point: [6, 4], color: 'blue', label: '$z$', anchor: 'ne'}, {point: [6, -4], color: 'pink', label: '$z^*$', anchor: 'se'}, {seg: [[0, 0], [6, 0]], color: 'orange', label: '$a$', labelAt: 0.5, anchor: 's'}, {seg: [[6, 0], [6, 4]], color: 'orange', label: '$b$', labelAt: 0.5, anchor: 'e'}, {seg: [[0, 0], [6, 4]], color: 'green'}, {label: [1, 9], text: R`$zz^* = a^2 + b^2$`, anchor: 'e', color: 'green'}]}], {pause: 1.4})
    ]},
    /* ---------------------------------------------------------------- Part 4 */
    {part: 'Dividing', k: [2], layout: 'split', figure: {view: [-3, 6, -4.6, 7.6], axes: true, grid: false, equal: true}, beats: [
      B("So how do you divide by a complex number? What's three plus i, over one minus two i? You can't just divide the parts. We need a trick.", [{title: 'Dividing'}, {math: R`\dfrac{3 + i}{1 - 2i} = \;?`, id: 'q'}, {draw: [{label: [5.8, -0.3], text: 'Re', anchor: 'n', color: 'muted'}, {label: [0.3, 7.4], text: 'Im', anchor: 'w', color: 'muted'}, {point: [3, 1], color: 'blue', label: '$3 + i$', anchor: 'e'}, {point: [1, -2], color: 'pink', label: '$1 - 2i$', anchor: 'e', id: 'bot'}]}], {t: R`What is $\dfrac{3 + i}{1 - 2i}$?`}),
      B("And you've seen the trick before. With a surd on the bottom, like one over three minus root two, you multiply the top and the bottom by three plus root two. That makes the bottom rational.", [{math: R`\dfrac{1}{3 - \sqrt2} \times \dfrac{3 + \sqrt2}{3 + \sqrt2} = \dfrac{3 + \sqrt2}{7}`, id: 's'}], {t: R`$\dfrac{1}{3 - \sqrt2} = \dfrac{3 + \sqrt2}{7}$.`}),
      B("Here, we do the same with the conjugate. Multiply the top and the bottom by the conjugate of the bottom. That makes the bottom real.", [{text: 'Multiply the top and the bottom by the conjugate of the bottom.', id: 'rule', tone: 'accent'}, {box: 'rule'}, {draw: [{seg: [[1, -2], [1, 2]], color: 'muted', dashed: true}, {point: [1, 2], color: 'green', label: '$1 + 2i$', anchor: 'e', id: 'cj'}]}]),
      B("So why is that allowed? Multiplying the top and the bottom by the same thing is just multiplying by one. The value doesn't change, only the way it looks.", [{math: R`\dfrac{1 + 2i}{1 + 2i} = 1`, id: 'one'}, {highlight: 'cj'}]),
      B("Let's do it. The bottom is one minus two i, so its conjugate is one plus two i.", [{clear: 'board'}, {title: 'Example'}, {math: R`\dfrac{3 + i}{1 - 2i} \times \dfrac{1 + 2i}{1 + 2i}`, id: 'e0'}], {t: R`Multiply by $\dfrac{1 + 2i}{1 + 2i}$.`}),
      B("The bottom first. One minus two i, times one plus two i, is one squared plus two squared. That's five.", [{math: R`\text{bottom: } 1^2 + 2^2 = 5`, id: 'e1'}, {draw: {point: [5, 0], color: 'orange', label: '$5$', anchor: 's'}}], {t: R`Bottom: $1^2 + 2^2 = 5$.`}),
      B("Now the top. Three plus i, times one plus two i. That's three, plus six i, plus i, plus two i squared.", [{math: R`\text{top: } 3 + 6i + i + 2i^2`, id: 'e2'}, {highlight: 'cj'}], {t: R`Top: $3 + 6i + i + 2i^2$.`}),
      B("Two i squared is minus two. So the top is one plus seven i.", [{replace: 'e2', math: R`\text{top: } 3 + 6i + i - 2 = 1 + 7i`}, {draw: {point: [1, 7], color: 'orange', label: '$1 + 7i$', anchor: 'e'}}], {t: R`Top: $1 + 7i$.`}),
      B("Put it together: one plus seven i, over five. In the form a plus b i, that's one fifth plus seven fifths i.", [{math: R`\dfrac{3 + i}{1 - 2i} = \dfrac{1 + 7i}{5} = \tfrac15 + \tfrac75 i`, id: 'e3'}, {box: 'e3'}, {draw: [{seg: [[0, 0], [1, 7]], color: 'muted', dashed: true}, {point: [0.2, 1.4], color: 'green', label: R`$\tfrac15 + \tfrac75 i$`, anchor: 'w', id: 'ans'}]}], {t: R`$\dfrac{3 + i}{1 - 2i} = \tfrac15 + \tfrac75 i$.`, pause: 1.4}),
      B("You can always check by multiplying back. One fifth plus seven fifths i, times one minus two i, gives three plus i. Good.", [{text: R`Check: $\left(\tfrac15 + \tfrac75 i\right)(1 - 2i) = 3 + i$`, tone: 'muted'}, {highlight: 'ans'}, {highlight: 'bot', at: 0.8}]),
      B("Division also solves equations. Find z, if one plus i, times z, equals three minus i.", [{clear: 'all'}, {title: 'Solving for z'}, {math: R`(1 + i)z = 3 - i`, id: 'f0'}, {draw: [{label: [5.8, -0.3], text: 'Re', anchor: 'n', color: 'muted'}, {label: [0.3, 7.4], text: 'Im', anchor: 'w', color: 'muted'}, {point: [1, 1], color: 'pink', label: '$1 + i$', anchor: 'ne'}, {point: [3, -1], color: 'blue', label: '$3 - i$', anchor: 'e'}]}], {t: R`Solve $(1 + i)z = 3 - i$.`}),
      B("Divide both sides by one plus i. Then multiply the top and the bottom by one minus i.", [{math: R`z = \dfrac{3 - i}{1 + i} \times \dfrac{1 - i}{1 - i}`, id: 'f1'}, {draw: [{seg: [[1, 1], [1, -1]], color: 'muted', dashed: true}, {point: [1, -1], color: 'green', label: '$1 - i$', anchor: 'ne'}]}]),
      B("The bottom is one plus one, two. The top is three, minus three i, minus i, plus i squared. That's two minus four i.", [{math: R`= \dfrac{3 - 3i - i + i^2}{2} = \dfrac{2 - 4i}{2}`, id: 'f2'}, {draw: [{point: [2, 0], color: 'orange', label: '$2$', anchor: 'ne'}, {point: [2, -4], color: 'orange', label: '$2 - 4i$', anchor: 'e'}]}], {t: R`$= \dfrac{2 - 4i}{2}$.`}),
      B("So z is one minus two i.", [{math: R`z = 1 - 2i`, id: 'f3'}, {box: 'f3'}, {draw: [{seg: [[0, 0], [2, -4]], color: 'muted', dashed: true}, {point: [1, -2], color: 'green', label: '$z = 1 - 2i$', anchor: 'e'}]}], {pause: 1.2}),
      B("Your turn. Pause the video, and write two plus i, over one plus i, in the form a plus b i.", [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: write $\dfrac{2 + i}{1 + i}$ as $a + bi$.`, seconds: 25}, {draw: [{label: [5.8, -0.3], text: 'Re', anchor: 'n', color: 'muted'}, {label: [0.3, 7.4], text: 'Im', anchor: 'w', color: 'muted'}, {point: [2, 1], color: 'blue', label: '$2 + i$', anchor: 'e'}, {point: [1, 1], color: 'pink', label: '$1 + i$', anchor: 'n'}]}], {t: R`Your turn: write $\dfrac{2 + i}{1 + i}$ as $a + bi$.`}),
      B("Multiply the top and the bottom by one minus i. The bottom is two. The top is two, minus two i, plus i, minus i squared, which is three minus i. So it's three halves minus a half i.", [{answer: R`\dfrac{(2 + i)(1 - i)}{2} = \dfrac{3 - i}{2} = \tfrac32 - \tfrac12 i`}, {draw: [{point: [3, -1], color: 'orange', label: '$3 - i$', anchor: 'e'}, {seg: [[0, 0], [3, -1]], color: 'muted', dashed: true}, {point: [1.5, -0.5], color: 'green', label: R`$\tfrac32 - \tfrac12 i$`, anchor: 'sw'}]}], {t: R`$\dfrac{(2 + i)(1 - i)}{2} = \tfrac32 - \tfrac12 i$.`, pause: 1.4}),
      B("Now the slip. Some people multiply only the bottom by the conjugate. The bottom turns real, but the fraction has changed its value.", [{clear: 'all'}, {title: 'The common mistake'}, {math: R`\dfrac{3 + i}{1 - 2i} = \dfrac{3 + i}{5}`, id: 'bad'}, {draw: [{label: [5.8, -0.3], text: 'Re', anchor: 'n', color: 'muted'}, {label: [0.3, 7.4], text: 'Im', anchor: 'w', color: 'muted'}, {point: [0.6, 0.2], color: 'pink', label: R`$(3 + i)/5$, wrong`, anchor: 'se'}]}], {t: R`$\dfrac{3 + i}{1 - 2i} = \dfrac{3 + i}{5}$?`}),
      B("Whatever you do to the bottom, you do to the top. Then it's one plus seven i, over five.", [{strike: 'bad'}, {text: R`$\dfrac{3 + i}{1 - 2i} = \dfrac{(3 + i)(1 + 2i)}{5} = \dfrac{1 + 7i}{5}$`, id: 'good', tone: 'good'}, {draw: {point: [0.2, 1.4], color: 'green', label: R`$(1 + 7i)/5$`, anchor: 'e'}}]),
      B("So here's the takeaway. To divide, multiply the top and the bottom by the conjugate of the bottom. The bottom becomes a squared plus b squared.", [{text: 'To divide: multiply the top and the bottom by the conjugate of the bottom.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    /* ---------------------------------------------------------------- Part 5 */
    {part: 'Complex roots of quadratics', k: [4], layout: 'split', figure: {view: [-5, 5, -2.5, 28], axes: true, grid: false, equal: false}, beats: [
      B("Now for the big payoff. Remember quadratics with a negative discriminant? You were told they had no real roots. So let's see what they do have.", [{title: 'Quadratics with no real roots'}, {draw: [{fn: 'x^2 - 4*x + 13', domain: [-1, 5], color: 'muted', dashed: true, id: 'pv'}, {label: [4.6, 24], text: R`$b^2 - 4ac < 0$`, anchor: 'w', color: 'muted', id: 'pvl'}]}]),
      B("Here's y equals x squared minus four x plus c, with c equal to three. It crosses the axis at one and at three.",
        [{fade: 'pv'}, {fade: 'pvl'}, {draw: [{fn: 'x^2 - 4*x + c', domain: [-0.7, 4.7], params: {c: 3}, id: 'q'}, {point: [1, 0], id: 'r1', label: '$1$'}, {point: [3, 0], id: 'r2', label: '$3$'}]}],
        {t: R`$y = x^2 - 4x + 3$ crosses at $1$ and $3$.`}),
      B("Now let's raise c. The curve lifts, and the two roots slide in towards each other.", [{fade: 'r1'}, {fade: 'r2'}, {animate: {id: 'q', to: {params: {c: 4}}, dur: 2}}]),
      B("At c equals four, they meet at two, and the curve just touches the axis. Keep going, and it lifts right off. At c equals thirteen, there's no crossing at all.",
        [{animate: {id: 'q', to: {params: {c: 13}}, dur: 2.5}}, {draw: {seg: [[2, -2.5], [2, 20]], dashed: true, color: 'muted', id: 'ax'}}], {t: R`At $c = 13$: $y = x^2 - 4x + 13$ never meets the axis.`}),
      B("So what's happened to the roots? Let's solve z squared minus four z plus thirteen equals zero, and see.", [{math: R`z^2 - 4z + 13 = 0`, id: 's0'}], {t: R`Solve $z^2 - 4z + 13 = 0$.`}),
      B("Complete the square. z minus two, all squared, is z squared minus four z plus four. So we need nine more.", [{math: R`(z - 2)^2 + 9 = 0`, id: 's1'}], {t: R`$(z - 2)^2 + 9 = 0$.`}),
      B("So z minus two, all squared, is minus nine. Before, we'd have stopped right here. But now minus nine has square roots: three i and minus three i.", [{math: R`(z - 2)^2 = -9 \;\Rightarrow\; z - 2 = \pm 3i`, id: 's2'}], {t: R`$(z - 2)^2 = -9$, so $z - 2 = \pm 3i$.`}),
      B("So z is two plus three i, or two minus three i. Two roots, just as every quadratic should have.", [{math: R`z = 2 \pm 3i`, id: 's3'}, {box: 's3'}], {t: R`$z = 2 \pm 3i$.`, pause: 1.4}),
      B("And look at the picture. The real part, two, is exactly where the axis of symmetry is. And the vertex is at height nine, which is three squared: the imaginary part, squared.",
        [{draw: {point: [2, 9], id: 'v', label: '$(2, 9)$', anchor: 'e'}}, {highlight: 's3'}], {t: R`The vertex is $(2, 9)$: real part $2$, and $9 = 3^2$.`}),
      B("That's no fluke. Completing the square always puts the vertex at the real part, with height the imaginary part squared. The roots sit either side of the axis, just as real roots do, but pushed off in the imaginary direction.", [{draw: [{seg: [[2, 0], [2, 9]], color: 'orange', label: R`height $9 = 3^2$`, labelAt: 0.5, anchor: 'w', id: 'h9'}, {point: [2, 0], color: 'green', label: R`real part $2$`, anchor: 'se', id: 'rp'}]}, {math: R`(z - 2)^2 + 3^2 \;\Rightarrow\; z = 2 \pm 3i`, id: 'vx'}]),
      B("The quadratic formula does the same job. The discriminant is sixteen minus fifty two, minus thirty six. And the square root of minus thirty six is six i.", [{clear: 'board'}, {title: 'With the formula'}, {math: R`z = \dfrac{4 \pm \sqrt{-36}}{2} = \dfrac{4 \pm 6i}{2} = 2 \pm 3i`, id: 'f0'}], {t: R`$z = \dfrac{4 \pm \sqrt{-36}}{2} = \dfrac{4 \pm 6i}{2} = 2 \pm 3i$.`}),
      B("So a negative discriminant doesn't mean no roots. It means two complex roots, and they're conjugates of each other.", [{text: R`$b^2 - 4ac < 0$: two complex roots, a conjugate pair.`, id: 'f1', tone: 'accent'}, {highlight: 'q'}], {pause: 1.2}),
      B("Let's do another. Solve z squared plus six z plus thirty four equals zero.", [{clear: 'all'}, {title: 'Example'}, {math: R`z^2 + 6z + 34 = 0`, id: 'e0'}, {draw: [{fn: 'x^2 + 6*x + 34', domain: [-4.7, -1.3], id: 'q2'}, {label: [0.3, 21], text: R`$y = x^2 + 6x + 34$`, anchor: 'e'}]}], {t: R`Solve $z^2 + 6z + 34 = 0$.`}),
      B("The discriminant is thirty six minus a hundred and thirty six. That's minus a hundred.", [{math: R`b^2 - 4ac = 36 - 136 = -100`, id: 'e1'}, {highlight: 'q2'}], {t: R`$b^2 - 4ac = 36 - 136 = -100$.`}),
      B("The square root of minus a hundred is ten i. So z is minus six, plus or minus ten i, all over two.", [{math: R`z = \dfrac{-6 \pm 10i}{2}`, id: 'e2'}, {draw: {seg: [[-3, -2.5], [-3, 28]], dashed: true, color: 'muted'}}], {t: R`$z = \dfrac{-6 \pm 10i}{2}$.`}),
      B("Divide both parts by two. So z is minus three plus five i, or minus three minus five i.", [{math: R`z = -3 \pm 5i`, id: 'e3'}, {box: 'e3'}, {draw: [{point: [-3, 25], label: '$(-3, 25)$', anchor: 'w'}, {seg: [[-3, 0], [-3, 25]], color: 'orange', label: R`$25 = 5^2$`, labelAt: 0.5, anchor: 'e'}, {point: [-3, 0], color: 'green', label: '$-3$', anchor: 's'}]}], {t: R`$z = -3 \pm 5i$.`, pause: 1.2}),
      B("Your turn. Pause the video, and solve z squared minus two z plus ten equals zero.", [{try: R`Pause the video and try: solve $z^2 - 2z + 10 = 0$.`, seconds: 25}, {clear: 'figure'}, {draw: [{fn: 'x^2 - 2*x + 10', domain: [-3, 5], id: 'q3'}, {label: [4.6, 27], text: R`$y = x^2 - 2x + 10$`, anchor: 'w'}]}], {t: R`Your turn: solve $z^2 - 2z + 10 = 0$.`}),
      B("The discriminant is four minus forty, minus thirty six. So z is two, plus or minus six i, over two. That's one plus three i, or one minus three i.", [{answer: R`z = \dfrac{2 \pm 6i}{2} = 1 \pm 3i`}, {draw: [{point: [1, 9], label: '$(1, 9)$', anchor: 'e'}, {seg: [[1, 0], [1, 9]], color: 'orange', label: R`$9 = 3^2$`, labelAt: 0.5, anchor: 'e'}, {point: [1, 0], color: 'green', label: '$1$', anchor: 's'}]}], {t: R`$z = \dfrac{2 \pm 6i}{2} = 1 \pm 3i$.`, pause: 1.4}),
      B("Now watch this slip. Four, plus or minus six i, over two. People halve the four, forget the six i, and write two plus or minus six i.", [{clear: 'all'}, {title: 'The common mistake'}, {math: R`\dfrac{4 \pm 6i}{2} = 2 \pm 6i`, id: 'bad'}, {draw: [{fn: 'x^2 - 4*x + 13', domain: [-1, 5]}, {point: [2, 9], label: '$(2, 9)$', anchor: 'e'}, {seg: [[2, 0], [2, 9]], color: 'orange', id: 'h3'}]}], {t: R`$\dfrac{4 \pm 6i}{2} = 2 \pm 6i$?`}),
      B("The two divides everything on top. So it's two plus or minus three i.", [{strike: 'bad'}, {text: R`$\dfrac{4 \pm 6i}{2} = 2 \pm 3i$`, id: 'good', tone: 'good'}, {draw: {label: [2.3, 4.5], text: R`$3^2$, not $6^2$`, anchor: 'e', color: 'green'}}, {highlight: 'h3'}]),
      B("So here's the takeaway. A negative discriminant gives two complex roots, p plus q i and p minus q i. And the formula works exactly as before.", [{text: R`$b^2 - 4ac < 0$: roots $p \pm qi$, from the usual formula.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    /* ---------------------------------------------------------------- Part 6 */
    {part: 'Conjugate pairs and quadratic factors', k: [5, 6], layout: 'split', figure: {view: [-0.6, 4.4, -6.5, 10.5], axes: true, grid: false, equal: false}, beats: [
      B("Have you noticed? Every time, the complex roots came as a pair, like two plus three i and two minus three i. Is that always true?", [{title: 'Conjugate pairs'}, {math: R`z = 2 + 3i \quad\text{and}\quad z = 2 - 3i`, id: 'pp'}, {draw: [{fn: 'x^2 - 4*x + 13', domain: [0.9, 3.1], color: 'muted', dashed: true, id: 'pv'}, {point: [2, 9], color: 'muted', label: R`roots $2 \pm 3i$`, anchor: 'e', id: 'pvp'}]}]),
      B("For a polynomial with real coefficients, yes. If z is a root, then its conjugate, z star, is a root too.", [{math: R`p(z) = 0 \;\Rightarrow\; p(z^*) = 0`, id: 'r0', note: 'real coefficients'}], {t: R`With real coefficients: $p(z) = 0 \Rightarrow p(z^*) = 0$.`}),
      B("So why? Two facts about conjugates. The conjugate of a sum is the sum of the conjugates. And the conjugate of a product is the product of the conjugates.", [{math: R`(z + w)^* = z^* + w^*, \qquad (zw)^* = z^*w^*`, id: 'r1'}]),
      B("Now take the conjugate of the whole equation. Each power of z becomes the same power of z star. And each coefficient stays exactly as it is, because the conjugate of a real number is itself.", [{math: R`a_n(z^*)^n + \cdots + a_1z^* + a_0 = 0`, id: 'r2'}], {t: R`Taking conjugates: $a_n(z^*)^n + \cdots + a_1z^* + a_0 = 0$.`}),
      B("So z star fits the same equation. Non real roots always come in conjugate pairs.", [{box: 'r0'}], {pause: 1.4}),
      B("Here's what that means for a cubic. Its graph has to cross the axis at least once, because one end goes down and the other goes up. So a cubic always has a real root.",
        [{fade: 'pv'}, {fade: 'pvp'}, {draw: [{fn: 'x^3 - 5*x^2 + 9*x - 5', domain: [-0.1, 3.5], id: 'c'}, {point: [1, 0], id: 'r', label: '$1$', anchor: 'nw'}]}]),
      B("The other two roots are either both real, or a conjugate pair. So a cubic has three real roots, or one real root and a pair. It can never have exactly two real ones.",
        [{list: ['3 real roots, or', '1 real root and a conjugate pair']}, {draw: [{fn: '(x - 0.5)*(x - 2)*(x - 3.5)', domain: [0.1, 3.9], color: 'pink', dashed: true, id: 'c3'}, {point: [0.5, 0], color: 'pink', id: 'p1'}, {point: [2, 0], color: 'pink', id: 'p2'}, {point: [3.5, 0], color: 'pink', id: 'p3'}, {label: [3.9, -3], text: '3 real roots', anchor: 'w', color: 'pink', id: 'l3'}]}]),
      B("This curve is x cubed minus five x squared plus nine x minus five. It only crosses once, at one. So its other two roots have to be a pair.", [{fade: 'c3'}, {fade: 'p1'}, {fade: 'p2'}, {fade: 'p3'}, {fade: 'l3'}, {highlight: 'c'}, {highlight: 'r', at: 1.2}], {t: R`$x^3 - 5x^2 + 9x - 5$ crosses only at $1$: the other two roots are a pair.`}),
      B("Now let's build a quadratic factor from a pair. Say two plus i is a root. Then two minus i is a root too.", [{clear: 'board'}, {title: 'A factor from a pair'}, {math: R`z = 2 + i \;\Rightarrow\; z^* = 2 - i`, id: 'q0'}], {t: R`$2 + i$ is a root, so $2 - i$ is too.`}),
      B("Each root gives a factor. Multiply them: z minus two minus i, times z minus two plus i.", [{math: R`(z - 2 - i)(z - 2 + i)`, id: 'q1'}]),
      B("Treat z minus two as one block. Then it's z minus two, all squared, minus i squared. That's z minus two, all squared, plus one.", [{replace: 'q1', math: R`(z - 2 - i)(z - 2 + i) = (z - 2)^2 - i^2 = (z - 2)^2 + 1`}], {t: R`$= (z - 2)^2 - i^2 = (z - 2)^2 + 1$.`}),
      B("Expand, and you get z squared minus four z plus five. Real coefficients, and no i in sight.", [{math: R`= z^2 - 4z + 5`, id: 'q2'}, {box: 'q2'}], {t: R`$= z^2 - 4z + 5$.`, pause: 1.4}),
      B("And there it is on the graph. This quadratic is the hump that lifted off the axis. Its vertex is at two, one: real part two, and imaginary part one, squared. The cubic is x minus one, times this.",
        [{draw: [{fn: 'x^2 - 4*x + 5', domain: [-0.3, 4.3], id: 'qq', color: 'green', label: '$x^2 - 4x + 5$', labelAt: 0.2, anchor: 'e'}, {point: [2, 1], id: 'v', color: 'green', label: '$(2, 1)$', anchor: 'se'}]}], {t: R`$x^3 - 5x^2 + 9x - 5 = (x - 1)(x^2 - 4x + 5)$.`}),
      B("There's a quicker way. The two roots add to four, and multiply to two squared plus one squared, which is five. And a quadratic is z squared, minus the sum times z, plus the product.",
        [{clear: 'board'}, {title: 'The shortcut'}, {math: R`z^2 - (\text{sum})\,z + (\text{product})`, id: 'h0'}, {math: R`\text{sum} = 2a, \qquad \text{product} = zz^* = a^2 + b^2`, id: 'h1'}], {t: R`$z^2 - (\text{sum})z + (\text{product})$, with sum $2a$ and product $a^2 + b^2$.`}),
      B("Your turn. Pause the video. Three minus two i is a root of a quadratic with real coefficients. Find the quadratic.", [{try: R`Pause the video and try: $3 - 2i$ is a root of a real quadratic $z^2 + bz + c$. Find it.`, seconds: 25}, {clear: 'figure'}], {t: R`Your turn: $3 - 2i$ is a root of a real quadratic. Find it.`}),
      B("The other root is three plus two i. They add to six, and multiply to nine plus four, thirteen. So it's z squared minus six z plus thirteen.", [{answer: R`z^2 - 6z + 13`}, {draw: [{fn: 'x^2 - 6*x + 13', domain: [0.2, 4.4], color: 'green', label: '$x^2 - 6x + 13$', labelAt: 4.2, anchor: 'w'}, {point: [3, 4], color: 'green', label: R`$(3, 4)$: $4 = 2^2$`, anchor: 's'}]}], {t: R`Sum $6$, product $13$: $z^2 - 6z + 13$.`, pause: 1.4}),
      B("Here's the catch. The pairing only works when the coefficients are real. Look at z squared minus two i z minus one. It's z minus i, all squared. Its only root is i, and minus i isn't a root at all.",
        [{clear: 'all'}, {title: 'The common mistake'}, {text: R`$z^2 - 2iz - 1 = 0$ has roots $\pm i$`, id: 'bad'}, {strike: 'bad'}, {text: R`$z^2 - 2iz - 1 = (z - i)^2$: only $z = i$`, id: 'good', tone: 'good'}], {t: R`$z^2 - 2iz - 1 = (z - i)^2$: its only root is $i$.`}),
      B("So check the coefficients are real before you use a conjugate root.", [{text: 'Pairs need real coefficients.', tone: 'accent', id: 'pr'}, {box: 'pr'}]),
      B("So keep this. With real coefficients, non real roots come in conjugate pairs. And each pair gives a real quadratic factor: z squared, minus the sum times z, plus the product.", [{text: R`Real coefficients: roots in pairs $a \pm bi$, factor $z^2 - 2az + (a^2 + b^2)$.`, id: 'take'}, {box: 'take'}, {draw: [{fn: 'x^2 - 4*x + 5', domain: [-0.3, 4.3], color: 'green', label: R`$(x - a)^2 + b^2$`, labelAt: 3.6, anchor: 'w'}, {point: [2, 1], color: 'green', label: R`$(a, b^2)$`, anchor: 'n'}]}], {pause: 1.4})
    ]},
    /* ---------------------------------------------------------------- Part 7 */
    {part: 'Solving cubic equations', k: [7], layout: 'split', figure: {view: [-3.4, 2.6, -13, 26], axes: true, grid: false, equal: false}, beats: [
      B("So now we can solve cubics. The plan is always the same: find one factor, take it out, and solve the quadratic that's left.", [{title: 'Solving cubics'}, {list: ['Find one factor', 'Take it out', 'Solve the quadratic left']}, {draw: [{fn: '(x + 2)*(2*x^2 + x + 5)', domain: [-2.75, 1.05], color: 'muted', dashed: true, id: 'pv'}, {point: [-2, 0], color: 'muted', id: 'pvr', label: 'one factor', anchor: 'nw'}]}]),
      B("Let's solve two z cubed plus five z squared plus seven z plus ten equals zero.", [{clear: 'board'}, {title: 'Example'}, {math: R`2z^3 + 5z^2 + 7z + 10 = 0`, id: 'c0'}, {fade: 'pv'}, {fade: 'pvr'}, {draw: {fn: '2*x^3 + 5*x^2 + 7*x + 10', domain: [-2.75, 1.05], id: 'c'}}], {t: R`Solve $2z^3 + 5z^2 + 7z + 10 = 0$.`}),
      B("The graph crosses the axis once, near minus two. So try z equals minus two, with the factor theorem.", [{draw: {point: [-2, 0], id: 'r', label: '$-2$'}}]),
      B("Two times minus eight is minus sixteen. Plus five times four, twenty. Then minus fourteen, plus ten. That's zero. So z plus two is a factor.", [{math: R`f(-2) = -16 + 20 - 14 + 10 = 0`, id: 'c1'}], {t: R`$f(-2) = -16 + 20 - 14 + 10 = 0$, so $(z + 2)$ is a factor.`}),
      B("Now take it out. The cubic is z plus two, times a quadratic. Its z squared term must be two z squared, and its constant must be five, to make ten.", [{math: R`= (z + 2)(2z^2 + bz + 5)`, id: 'c2'}], {t: R`$2z^3 + 5z^2 + 7z + 10 = (z + 2)(2z^2 + bz + 5)$.`}),
      B("Compare the z squared terms. On the right, they come to b plus four. On the left, it's five. So b is one.", [{replace: 'c2', math: R`= (z + 2)(2z^2 + z + 5)`}], {t: R`$z^2$: $b + 4 = 5$, so $b = 1$.`}),
      B("Check with the z terms: five plus two b is seven. It matches.", [{text: R`Check $z$: $5 + 2b = 7$ ✓`, tone: 'muted'}, {highlight: 'c2'}]),
      B("Now the quadratic, two z squared plus z plus five. Its discriminant is one minus forty, which is minus thirty nine.", [{clear: 'board'}, {title: 'The quadratic left'}, {math: R`2z^2 + z + 5 = 0, \qquad b^2 - 4ac = 1 - 40 = -39`, id: 'c3'}, {draw: {fn: '2*x^2 + x + 5', domain: [-3.2, 2.4], color: 'green', dashed: true, label: '$2x^2 + x + 5$', labelAt: -2.9, anchor: 'e'}}], {t: R`$2z^2 + z + 5 = 0$: $b^2 - 4ac = -39$.`}),
      B("So z is minus one, plus or minus root thirty nine i, all over four.", [{math: R`z = \dfrac{-1 \pm i\sqrt{39}}{4}`, id: 'c4'}], {t: R`$z = \dfrac{-1 \pm i\sqrt{39}}{4}$.`}),
      B("So the three roots are minus two, and that conjugate pair. One real root and one pair, just as the graph said.", [{math: R`z = -2, \qquad z = -\tfrac14 \pm \tfrac{\sqrt{39}}{4}\,i`, id: 'c5'}, {box: 'c5'}], {pause: 1.4}),
      B("Exam questions often give you a complex root instead, with some coefficients missing. Given that one minus i is a root of z cubed plus a z squared plus b z plus six, where a and b are real, find a and b.",
        [{clear: 'all'}, {title: 'Given a complex root'}, {math: R`z^3 + az^2 + bz + 6 = 0, \qquad 1 - i \text{ a root}`, id: 'g0'}], {t: R`$1 - i$ is a root of $z^3 + az^2 + bz + 6 = 0$, with $a, b$ real.`}),
      B("The coefficients are real, so one plus i is a root too. The pair adds to two, and multiplies to one plus one, which is two. So z squared minus two z plus two is a factor.", [{math: R`z^2 - 2z + 2 \text{ is a factor}`, id: 'g1'}, {draw: {fn: 'x^2 - 2*x + 2', domain: [-3.4, 2.6], color: 'orange', dashed: true, label: '$x^2 - 2x + 2$', labelAt: -2.6, anchor: 'e', id: 'fq'}}], {t: R`Sum $2$, product $2$: $z^2 - 2z + 2$ is a factor.`}),
      B("The other factor is z plus k. The constants must multiply to six, so two k is six, and k is three.", [{math: R`z^3 + az^2 + bz + 6 = (z^2 - 2z + 2)(z + 3)`, id: 'g2'}, {draw: {fn: 'x + 3', domain: [-3.4, 2.6], color: 'pink', dashed: true, label: '$x + 3$', labelAt: 2.2, anchor: 'n', id: 'fl'}}], {t: R`$2k = 6$, so the other factor is $z + 3$.`}),
      B("Expand: z cubed, plus three z squared, minus two z squared, minus six z, plus two z, plus six. That's z cubed plus z squared minus four z plus six.", [{math: R`= z^3 + z^2 - 4z + 6`, id: 'g3'}], {t: R`$= z^3 + z^2 - 4z + 6$.`}),
      B("So a is one, b is minus four, and the third root is minus three. And there's the curve, crossing at minus three.",
        [{math: R`a = 1,\ b = -4; \qquad z = 1 \pm i,\ -3`, id: 'g4'}, {box: 'g4'}, {draw: [{fn: 'x^3 + x^2 - 4*x + 6', domain: [-3.35, 2.4], id: 'c2g', color: 'green'}, {point: [-3, 0], id: 'r3', color: 'green', label: '$-3$'}]}], {t: R`$a = 1$, $b = -4$; the roots are $1 \pm i$ and $-3$.`, pause: 1.4}),
      B("Your turn. Pause the video. Given that three i is a root of z cubed minus two z squared plus nine z minus eighteen equals zero, find the other two roots.",
        [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: $3i$ is a root of $z^3 - 2z^2 + 9z - 18 = 0$. Find the other roots.`, seconds: 35}, {clear: 'figure'}], {t: R`Your turn: $3i$ is a root of $z^3 - 2z^2 + 9z - 18 = 0$. Find the other roots.`}),
      B("Minus three i is a root too. The pair adds to zero and multiplies to nine, so z squared plus nine is a factor. The constants give z minus two. So the roots are three i, minus three i, and two.",
        [{answer: R`(z^2 + 9)(z - 2) = 0, \quad z = \pm 3i,\ 2`}, {draw: [{fn: 'x^3 - 2*x^2 + 9*x - 18', domain: [0.65, 2.6], id: 'c3g', color: 'pink'}, {point: [2, 0], id: 'r2', color: 'pink', label: '$2$'}]}], {t: R`$(z^2 + 9)(z - 2) = 0$: $z = \pm 3i$ or $2$.`, pause: 1.4}),
      B("Now the slip. From the pair one plus or minus i, people write the factor z squared plus two z plus two. But the middle term is minus the sum.", [{clear: 'all'}, {title: 'The common mistake'}, {math: R`1 \pm i:\ z^2 + 2z + 2`, id: 'bad'}, {strike: 'bad'}, {text: R`$1 \pm i$: $z^2 - 2z + 2$, minus the sum`, id: 'good', tone: 'good'},
          {draw: [{fn: 'x^2 + 2*x + 2', domain: [-3.4, 1.4], color: 'pink', dashed: true}, {point: [-1, 1], color: 'pink'}, {label: [-3.3, 14], text: R`roots $-1 \pm i$`, anchor: 'e', color: 'pink'}, {fn: 'x^2 - 2*x + 2', domain: [-1.4, 2.6], color: 'green'}, {point: [1, 1], color: 'green'}, {label: [2.5, 14], text: R`roots $1 \pm i$`, anchor: 'w', color: 'green'}]}]),
      B("A quick test: put z equals one plus i into your factor. If it doesn't give zero, the sign's wrong.", [{math: R`(1 + i)^2 - 2(1 + i) + 2 = 2i - 2 - 2i + 2 = 0`, id: 'tst'}, {box: 'tst'}]),
      B("So here's the takeaway. Find one factor, from a real root or from a conjugate pair. Take it out, and solve the quadratic that's left.", [{text: 'One factor out, then solve the quadratic that is left.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    /* ---------------------------------------------------------------- Part 8 */
    {part: 'Solving quartic equations', k: [7, 5], layout: 'split', figure: {view: [-1.6, 3.2, -7.5, 24], axes: true, grid: false, equal: false}, beats: [
      B("Last, quartics. A quartic has four roots. With real coefficients, the non real ones still come in pairs. So what can the four roots look like?", [{title: 'Solving quartics'}, {draw: [{fn: '3*(x + 1)*(x - 0.5)*(x - 1.5)*(x - 2.8)', domain: [-1.3, 3.05], color: 'pink', dashed: true, id: 'qa'}, {label: [3.1, 15], text: '4 real roots', anchor: 'w', color: 'pink', id: 'qal'}]}]),
      B("There are three ways. Four real roots. Two real roots and a pair. Or two pairs, and no real roots at all.", [{list: ['4 real roots', '2 real roots and a conjugate pair', '2 conjugate pairs: no real roots']}, {draw: [{fn: '1.5*(x + 1)*(x - 2)*(x^2 + 1)', domain: [-1.3, 2.4], color: 'orange', dashed: true, id: 'qb'}, {label: [2.3, 20], text: '2 real + a pair', anchor: 'w', color: 'orange', id: 'qbl'}]}]),
      B("That last one surprises people. Here's a quartic that never touches the axis: z to the four, minus two z cubed, plus six z squared, minus two z, plus five. Both ends go up, so it can miss the axis completely.",
        [{clear: 'board'}, {title: 'Example'}, {math: R`z^4 - 2z^3 + 6z^2 - 2z + 5 = 0`, id: 'e0'}, {fade: 'qa'}, {fade: 'qal'}, {fade: 'qb'}, {fade: 'qbl'}, {draw: [{fn: 'x^4 - 2*x^3 + 6*x^2 - 2*x + 5', domain: [-0.95, 1.95], id: 'q'}, {label: [1.8, 21], text: 'no real roots', anchor: 'w', color: 'blue'}]}], {t: R`$z^4 - 2z^3 + 6z^2 - 2z + 5 = 0$ never meets the axis.`}),
      B("We're told one plus two i is a root. So one minus two i is a root too, because the coefficients are real.", [{math: R`1 \pm 2i \text{ are roots}`, id: 'e1'}], {t: R`$1 + 2i$ is a root, so $1 - 2i$ is too.`}),
      B("The pair adds to two, and multiplies to one plus four, which is five. So z squared minus two z plus five is a factor.", [{math: R`z^2 - 2z + 5 \text{ is a factor}`, id: 'e2'}, {draw: {fn: 'x^2 - 2*x + 5', domain: [-1.6, 3.2], color: 'orange', dashed: true, label: '$x^2 - 2x + 5$', labelAt: 3, anchor: 'w', id: 'f1'}}], {t: R`Sum $2$, product $5$: $z^2 - 2z + 5$ is a factor.`}),
      B("The other factor is another quadratic, z squared plus p z plus q. Let's find p and q by comparing coefficients, instead of long division.", [{clear: 'board'}, {title: 'Compare coefficients'}, {math: R`(z^2 - 2z + 5)(z^2 + pz + q)`, id: 'c0'}], {t: R`Write it as $(z^2 - 2z + 5)(z^2 + pz + q)$.`}),
      B("Compare the z cubed terms. On the right, they come to p minus two. On the left, it's minus two. So p is zero.", [{math: R`z^3:\ p - 2 = -2 \;\Rightarrow\; p = 0`, id: 'c1'}], {t: R`$z^3$: $p - 2 = -2$, so $p = 0$.`}),
      B("Compare the constants. Five q equals five, so q is one.", [{math: R`\text{constants: } 5q = 5 \;\Rightarrow\; q = 1`, id: 'c2'}], {t: R`Constants: $5q = 5$, so $q = 1$.`}),
      B("Always check with a term you haven't used yet. The z squared terms: q, minus two p, plus five. That's six, and it matches.", [{math: R`z^2:\ q - 2p + 5 = 6 \ \checkmark`, id: 'c3'}], {t: R`$z^2$: $q - 2p + 5 = 6$, which matches.`}),
      B("So the quartic is z squared minus two z plus five, times z squared plus one. And z squared plus one is zero when z is plus or minus i.", [{clear: 'board'}, {title: 'The roots'}, {math: R`(z^2 - 2z + 5)(z^2 + 1) = 0`, id: 'r0'}, {draw: [{fn: 'x^2 + 1', domain: [-1.6, 3.2], color: 'green', dashed: true, id: 'f2'}, {label: [-1.5, 4.5], text: '$x^2 + 1$', anchor: 'e', color: 'green'}]}], {t: R`$(z^2 - 2z + 5)(z^2 + 1) = 0$.`}),
      B("So the four roots are one plus two i, one minus two i, i, and minus i. Two conjugate pairs, and no real root, just as the graph promised.", [{math: R`z = 1 \pm 2i, \qquad z = \pm i`, id: 'r1'}, {box: 'r1'}, {highlight: 'q'}], {t: R`$z = 1 \pm 2i$ and $z = \pm i$.`, pause: 1.4}),
      B("Your turn. Pause the video. Given that two minus i is a root of z to the four, minus four z cubed, plus four z squared, plus four z, minus five, equals zero, solve the equation.",
        [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $2 - i$ is a root of $z^4 - 4z^3 + 4z^2 + 4z - 5 = 0$. Solve it.`, seconds: 45}], {t: R`Your turn: $2 - i$ is a root of $z^4 - 4z^3 + 4z^2 + 4z - 5 = 0$. Solve it.`}),
      B("Two plus i is a root too, so z squared minus four z plus five is a factor. Comparing coefficients, the other factor is z squared minus one. So the roots are two plus i, two minus i, one and minus one.",
        [{answer: R`(z^2 - 4z + 5)(z^2 - 1) = 0, \quad z = 2 \pm i,\ \pm 1`}, {draw: [{fn: 'x^2 - 4*x + 5', domain: [-1.6, 3.2], color: 'orange', dashed: true, label: '$x^2 - 4x + 5$', labelAt: -1, anchor: 'e'}, {fn: 'x^2 - 1', domain: [-1.6, 3.2], color: 'green', dashed: true, label: '$x^2 - 1$', labelAt: 3, anchor: 'w'}]}], {t: R`$(z^2 - 4z + 5)(z^2 - 1) = 0$: $z = 2 \pm i$, $z = \pm 1$.`, pause: 1.4}),
      B("And here's its graph. It crosses at one and at minus one, the two real roots. The pair doesn't show up as crossings at all.",
        [{draw: [{fn: 'x^4 - 4*x^3 + 4*x^2 + 4*x - 5', domain: [-1.35, 3.05], id: 'q2', color: 'pink'}, {point: [1, 0], id: 'p1', color: 'pink', label: '$1$'}, {point: [-1, 0], id: 'p2', color: 'pink', label: '$-1$'}]}]),
      B("Now the common slip: stopping too soon. People find the pair from the given root, and forget to solve the quadratic that's left. A quartic has four roots, so give all four.",
        [{clear: 'all'}, {title: 'The common mistake'}, {text: R`Roots: $1 + 2i,\ 1 - 2i$`, id: 'bad'}, {strike: 'bad'}, {text: R`Roots: $1 \pm 2i,\ \pm i$: all four`, id: 'good', tone: 'good'},
          {draw: [{fn: 'x^4 - 2*x^3 + 6*x^2 - 2*x + 5', domain: [-0.95, 1.95]}, {fn: 'x^2 - 2*x + 5', domain: [-1.6, 3.2], color: 'orange', dashed: true, label: R`$1 \pm 2i$`, labelAt: 3, anchor: 'w'}, {fn: 'x^2 + 1', domain: [-1.6, 3.2], color: 'green', id: 'f2b'}, {label: [-1.5, 4.5], text: R`$\pm i$ too`, anchor: 'e', color: 'green'}]}, {highlight: 'f2b', at: 1.5}]),
      B("So for any cubic or quartic, here's the plan. Use the given root and its conjugate to make a quadratic factor. Take it out, and solve what's left.", [{text: 'Pair, quadratic factor, take it out, solve what is left.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]}
  ]};
})();
