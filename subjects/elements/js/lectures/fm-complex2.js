/* Elements lecture: Complex numbers (Pearson Edexcel 9FM0, Core Pure 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-complex2",
 "viz": [
  "argand",
  {
   "roots": 6,
   "rr": 2.6
  }
 ],
 "iv": {
  "0": [
   "argand",
   {
    "z": [
     [
      2.12,
      2.12,
      "re^{iθ}"
     ]
    ],
    "arg": true
   }
  ],
  "2": [
   "argand",
   {
    "z": [
     [
      1.8,
      0.8,
      "z"
     ],
     [
      1.6,
      2.2,
      "z²"
     ]
    ]
   }
  ],
  "7": [
   "argand",
   {
    "roots": 5,
    "rr": 2.6
   }
  ],
  "9": [
   "argand",
   {
    "roots": 3,
    "rr": 2.6
   }
  ]
 },
 "hook": "So today, we're going to meet what many people call the most beautiful equation in mathematics. And by the end, you'll be able to use it to find all the cube roots of a complex number, and turn powers of cos into multiple angles in a few lines. Leonhard Euler wrote down this link between exponentials and trigonometry in the 1740s. Put pi into it, and you get e to the i pi, plus one, equals zero. Five of the most important numbers in mathematics, in one short line.",
 "ideas": [
  "So what does e to the i theta actually mean? Euler's formula says it's cos theta plus i sine theta: a point on the unit circle, at angle theta. So any complex number can be written as r e to the i theta, with modulus r and argument theta. Here's why that's so handy. The index laws now work, so multiplying, dividing and taking powers become easy.",
  "Now flip Euler's formula around. Write it for theta and for minus theta, and add them. The sines cancel, so cos theta is a half, times e to the i theta plus e to the minus i theta. Subtract instead, and sine theta is one over two i, times e to the i theta minus e to the minus i theta. And multiplying in exponential form is just the index laws: multiply the moduli, add the arguments.",
  "De Moivre's theorem says cos theta plus i sine theta, to the power n, equals cos n theta plus i sine n theta. Why? Well, it's e to the i theta, to the power n, which is e to the i n theta. Raising to a power multiplies the angle. Have a look: squaring z doubles its argument. You can also prove it by induction for positive integers, and it holds for negative ones too.",
  "So how do we get a formula for cos three theta? Expand cos theta plus i sine theta, all cubed, using the binomial theorem. De Moivre says that's also cos three theta plus i sine three theta. So compare the real parts to get cos three theta, and the imaginary parts to get sine three theta. Then use sine squared equals one minus cos squared to write it in one function. For tan, divide the sine result by the cos result, then divide the top and bottom by cos cubed.",
  "Now go the other way. Let z be cos theta plus i sine theta, so its modulus is one. Then z to the n plus one over z to the n is two cos n theta, because the sine parts cancel. And z to the n minus one over z to the n is two i sine n theta. Those two results are the key to the next idea.",
  "So how do you write cos to the fifth theta using multiple angles? Start with z plus one over z, which is two cos theta, and raise it to the fifth power. Expand with the binomial theorem, and pair each term with its partner, like z cubed with one over z cubed. Each pair becomes two cos of a multiple angle. That's how you'd integrate a power of cos in one line. For powers of sine, use z minus one over z, which is two i sine theta, and keep track of the powers of i.",
  "Here's a surprising use: adding up trig series. Suppose you want one plus cos theta plus cos two theta, and so on. Call that C, and the matching sine sum S. Then C plus i S is a geometric series, with common ratio e to the i theta. Sum it with the usual formula, a, times one minus r to the n, over one minus r. Then the real part is C, and the imaginary part is S.",
  "The n th roots of unity solve z to the n equals one. They're e to the two k pi i over n, for k from nought up to n minus one. Have a look: they sit evenly around the unit circle, at the corners of a regular polygon. And here's a lovely fact. They always add up to zero, because the whole shape is perfectly balanced.",
  "So how do you solve z to the n equals any complex number w? First write w in exponential form, with its modulus and argument. One root has modulus the n th root of the modulus of w, and argument the argument of w divided by n. Then keep adding two pi over n to the argument to get the others. You need exactly n roots, so don't stop early. Finally, adjust the arguments if a question wants them between minus pi and pi.",
  "Roots of unity are great for geometry too. Multiplying by omega, which is e to the two pi i over n, turns a point through two pi over n about the origin. So if you know one vertex of a regular polygon centred at the origin, keep multiplying by omega to get the rest. An equilateral triangle uses a third of a turn, and a square uses i. It's rotation without any trigonometry at all."
 ],
 "trap": "There are n distinct n th roots, so don't stop at the first. Keep adding two pi over n to the argument until you have all of them.",
 "examples": [
  {
   "q": "Use de Moivre’s theorem to express $\\cos 3\\theta$ in terms of $\\cos\\theta$.",
   "steps": [
    "(\\cos\\theta + i\\sin\\theta)^3 = \\cos 3\\theta + i\\sin 3\\theta",
    "\\text{Real part: } \\cos^3\\theta - 3\\cos\\theta\\sin^2\\theta",
    "= \\cos^3\\theta - 3\\cos\\theta(1 - \\cos^2\\theta) = 4\\cos^3\\theta - 3\\cos\\theta"
   ],
   "a": "4\\cos^3\\theta - 3\\cos\\theta"
  },
  {
   "q": "Express $\\cos^4\\theta$ in the form $a\\cos 4\\theta + b\\cos 2\\theta + c$.",
   "steps": [
    "\\left(z + \\tfrac1z\\right)^4 = z^4 + 4z^2 + 6 + \\tfrac{4}{z^2} + \\tfrac{1}{z^4}",
    "16\\cos^4\\theta = 2\\cos 4\\theta + 8\\cos 2\\theta + 6",
    "\\cos^4\\theta = \\tfrac18\\cos 4\\theta + \\tfrac12\\cos 2\\theta + \\tfrac38"
   ],
   "a": "\\tfrac18\\cos 4\\theta + \\tfrac12\\cos 2\\theta + \\tfrac38",
   "say": [
    "Let z be cos theta plus i sine theta, and expand z plus one over z, to the fourth.",
    "The left side is two cos theta, to the fourth, which is sixteen cos to the fourth. Pair the terms on the right into cosines.",
    "Divide by sixteen."
   ]
  },
  {
   "q": "Solve $z^3 = 8i$.",
   "steps": [
    "8i = 8e^{i\\pi/2}",
    "z = 2e^{i(\\pi/6 + 2k\\pi/3)},\\quad k = 0, 1, 2",
    "z = \\sqrt3 + i,\\quad -\\sqrt3 + i,\\quad -2i"
   ],
   "a": "\\sqrt3 + i,\\ -\\sqrt3 + i,\\ -2i",
   "say": [
    "Write eight i in exponential form: modulus eight, argument pi over two.",
    "Take the cube root of the modulus, two, and divide the argument by three. Then add two pi over three, twice more.",
    "That gives root three plus i, minus root three plus i, and minus two i. Have a look: they're the corners of an equilateral triangle."
   ]
  },
  {
   "q": "Given $z = e^{i\\pi/n}$, show that $1 + z + z^2 + \\cdots + z^{n-1} = 1 + i\\cot\\dfrac{\\pi}{2n}$.",
   "steps": [
    "z^n = e^{i\\pi} = -1",
    "1 + z + \\cdots + z^{n-1} = \\dfrac{1 - z^n}{1 - z} = \\dfrac{2}{1 - e^{i\\pi/n}}",
    "1 - e^{i\\pi/n} = e^{i\\pi/2n}\\left(e^{-i\\pi/2n} - e^{i\\pi/2n}\\right) = -2i\\sin\\tfrac{\\pi}{2n}\\,e^{i\\pi/2n}",
    "\\dfrac{2}{1 - e^{i\\pi/n}} = \\dfrac{i\\,e^{-i\\pi/2n}}{\\sin\\frac{\\pi}{2n}} = \\dfrac{\\sin\\frac{\\pi}{2n} + i\\cos\\frac{\\pi}{2n}}{\\sin\\frac{\\pi}{2n}}",
    "= 1 + i\\cot\\tfrac{\\pi}{2n}"
   ],
   "a": "1 + i\\cot\\tfrac{\\pi}{2n}",
   "say": [
    "First, z to the n is e to the i pi, which is minus one.",
    "It's a geometric series, so use the sum formula. The top becomes two.",
    "Take out e to the i pi over two n from the bottom. What's left in the bracket is minus two i sine pi over two n.",
    "Flip it over. Since minus one over i is i, the top becomes i times e to the minus i pi over two n.",
    "Split the fraction, and the answer is one plus i cot pi over two n."
   ]
  },
  {
   "q": "One vertex of an equilateral triangle centred at the origin is $2 + 2i$. Find the other two vertices.",
   "steps": [
    "\\omega = e^{2\\pi i/3} = -\\tfrac12 + \\tfrac{\\sqrt3}{2}i",
    "(2 + 2i)\\omega = (-1 - \\sqrt3) + (\\sqrt3 - 1)i",
    "(2 + 2i)\\omega^2 = (\\sqrt3 - 1) - (1 + \\sqrt3)i"
   ],
   "a": "(-1 - \\sqrt3) + (\\sqrt3 - 1)i,\\ (\\sqrt3 - 1) - (1 + \\sqrt3)i",
   "say": [
    "A third of a turn is multiplication by omega, e to the two pi i over three.",
    "Multiply the first vertex by omega to get the second.",
    "Multiply by omega again for the third. Check: the three vertices add up to zero."
   ]
  },
  {
   "q": "Use de Moivre's theorem to express $\\tan 3\\theta$ in terms of $t = \\tan\\theta$.",
   "steps": [
    "(c + is)^3 = c^3 + 3ic^2s - 3cs^2 - is^3",
    "\\cos 3\\theta = c^3 - 3cs^2,\\quad \\sin 3\\theta = 3c^2s - s^3",
    "\\tan 3\\theta = \\dfrac{3c^2s - s^3}{c^3 - 3cs^2} \\div \\dfrac{c^3}{c^3}",
    "= \\dfrac{3t - t^3}{1 - 3t^2}"
   ],
   "a": "\\tan 3\\theta = \\dfrac{3t - t^3}{1 - 3t^2}",
   "say": [
    "Write c for cos theta and s for sine theta, and expand c plus i s, cubed.",
    "The real part is cos three theta, and the imaginary part is sine three theta.",
    "Divide, then divide the top and the bottom by c cubed.",
    "Each s over c becomes t, which gives three t minus t cubed, over one minus three t squared."
   ]
  },
  {
   "q": "Write $z = 1 + i$ in the form $re^{i\\theta}$, and find $z^8$.",
   "steps": [
    "r = \\sqrt2,\\quad \\theta = \\tfrac\\pi4",
    "z = \\sqrt2\\, e^{i\\pi/4}",
    "z^8 = (\\sqrt2)^8 e^{2\\pi i} = 16"
   ],
   "a": "16"
  }
 ]
});

/* The lesson's own video, in short parts, one syllabus point each (written by hand; js/vx/build.js plays it). */
(function () {
  var R = String.raw;
  var B = function (say, d, t, pause) { var o = {say: say, do: d || []}; if (t) o.t = t; if (pause != null) o.pause = pause; return o; };
  var D = Math.PI / 180, r3 = Math.sqrt(3);
  var P = function (r, a) { return [r * Math.cos(a * D), r * Math.sin(a * D)]; };
  var add = function (p, q) { return [p[0] + q[0], p[1] + q[1]]; };
  /* Part 2: powers of w = 1.15 e^(40 degrees i), spiralling out */
  var spiral = [], sp = [];
  for (var k = 0; k <= 8; k++) { var pk = P(Math.pow(1.15, k), 40 * k); sp.push(pk); spiral.push({point: pk, color: k ? 'yellow' : 'white', label: k < 3 ? (k ? (k === 1 ? '$w$' : '$w^2$') : '$1$') : undefined}); }
  /* Part 5: the terms (e^(i theta)/2)^k, tip to tail, spiralling in to C + iS (theta = 50 degrees) */
  var chain = [], at = [0, 0];
  for (var j = 0; j < 7; j++) { var st = P(Math.pow(0.5, j), 50 * j), nx = add(at, st); chain.push({vector: [at, nx], color: ['blue', 'yellow', 'pink', 'green', 'orange', 'blue', 'yellow'][j]}); at = nx; }
  var c50 = Math.cos(50 * D), s50 = Math.sin(50 * D), lim = [(4 - 2 * c50) / (5 - 4 * c50), 2 * s50 / (5 - 4 * c50)];
  /* Part 6: the fifth roots of unity as arrows, then tip to tail */
  var roots = [], walk = [], here = [0, 0];
  for (var m = 0; m < 5; m++) { var e = P(1.6, 72 * m), to = add(here, e);
    roots.push({vector: [[0, 0], e], id: 'u' + m, color: ['blue', 'yellow', 'pink', 'green', 'orange'][m]});
    walk.push({animate: {id: 'u' + m, to: {vector: [here, to]}, dur: 1.2}, at: 0.3 + 0.9 * m}); here = to; }
  /* a vector from the origin turned step by step from angle a0 to a1 (degrees) */
  var turn = function (id, r, a0, a1, t0, n) { var out = []; n = n || 8;
    for (var i = 1; i <= n; i++) out.push({animate: {id: id, to: {vector: [[0, 0], P(r, a0 + (a1 - a0) * i / n)]}, dur: 0.3}, at: t0 + (i - 1) * 0.3}); return out; };
  /* Part 5, your turn: the terms (e^(i theta)/3)^k, tip to tail (theta = 50 degrees) */
  var chain3 = [], at3 = [0, 0];
  for (var q = 0; q < 6; q++) { var st3 = P(Math.pow(1 / 3, q), 50 * q), nx3 = add(at3, st3); chain3.push({vector: [at3, nx3], color: ['blue', 'yellow', 'pink', 'green', 'orange', 'blue'][q]}); at3 = nx3; }
  var lim3 = [(9 - 3 * c50) / (10 - 6 * c50), 3 * s50 / (10 - 6 * c50)];
  /* Part 1: a point at angle 50 degrees on the unit circle, and its parts */
  var U = P(1, 50);

  EL.lec.specs['fm-complex2'].video = {asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    {part: "Euler's formula and exponential form", k: [0, 1], layout: 'split', figure: {view: [-1.7, 1.7, -1.7, 1.7], axes: true, equal: true},
      beats: [
        B("So today, we're going to start with the formula behind this whole topic: e to the i theta. And by the end of this part, you'll be able to write any complex number as r e to the i theta, and multiply and divide in one line.",
          [{title: "Euler's formula"}, {draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true, id: 'c0'}, {vector: [[0, 0], U], color: 'muted', label: R`$e^{i\theta}$`, id: 'pv'}]}]),
        B("Here's a strange question. What could e to the power of an imaginary number possibly mean? You can't multiply e by itself i times.", [{fade: 'pv'}, {math: R`e^{i\theta} = \;?`, id: 'q0'}]),
        B("So let's use something we can trust: the Maclaurin series for e to the x. Put x equals i theta. Then watch the powers of i go round: i, minus one, minus i, one.",
          [{math: R`e^{i\theta} = 1 + i\theta + \frac{(i\theta)^2}{2!} + \frac{(i\theta)^3}{3!} + \frac{(i\theta)^4}{4!} + \cdots`, id: 's1'}, {draw: [{point: [0, 1], color: 'blue', label: '$i$', anchor: 'ne', id: 'k1'}, {point: [-1, 0], color: 'yellow', label: '$i^2 = -1$', anchor: 'nw', id: 'k2'}, {point: [0, -1], color: 'pink', label: '$i^3 = -i$', anchor: 'se', id: 'k3'}, {point: [1, 0], color: 'green', label: '$i^4 = 1$', anchor: 'se', id: 'k4'}]}],
          R`$e^{i\theta} = 1 + i\theta + \frac{(i\theta)^2}{2!} + \frac{(i\theta)^3}{3!} + \cdots$`),
        B("So the terms split into two groups. The real ones are one, minus theta squared over two factorial, plus theta to the four over four factorial. That's the series for cos theta.",
          [{replace: 's1', math: R`e^{i\theta} = \left(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \cdots\right) + i\left(\theta - \frac{\theta^3}{3!} + \cdots\right)`}, {fade: 'k1'}, {fade: 'k2'}, {fade: 'k3'}, {fade: 'k4'}, {draw: [{vector: [[0, 0], U], color: 'white', id: 'v50'}, {seg: [[0, 0], [U[0], 0]], color: 'blue', label: R`$\cos\theta$`, labelAt: 0.5, anchor: 's', id: 'cx'}]}],
          R`$e^{i\theta} = \left(1 - \frac{\theta^2}{2!} + \cdots\right) + i\left(\theta - \frac{\theta^3}{3!} + \cdots\right)$`),
        B("And the imaginary ones are theta, minus theta cubed over three factorial, and so on. That's sine theta. So e to the i theta is cos theta plus i sine theta. That's Euler's formula.",
          [{math: R`e^{i\theta} = \cos\theta + i\sin\theta`, id: 'eu'}, {box: 'eu'}, {draw: [{seg: [[U[0], 0], U], color: 'pink', label: R`$\sin\theta$`, labelAt: 0.5, anchor: 'e', id: 'sx'}, {point: U, color: 'yellow', label: R`$\cos\theta + i\sin\theta$`, anchor: 'ne', id: 'zl'}]}],
          R`$e^{i\theta} = \cos\theta + i\sin\theta$.`, 1.4),
        B("Now the picture. Cos theta plus i sine theta is the point on the unit circle at angle theta. So as theta grows, e to the i theta walks round the circle.",
          [{fade: 'cx'}, {fade: 'sx'}, {fade: 'v50'}, {fade: 'zl'}, {draw: [{param: ['cos(t)', 'sin(t)'], t: [0, 0.02], id: 'arc', color: 'yellow'}]},
            {animate: {id: 'arc', to: {t: [0, 2.2]}, dur: 2}, at: 1}, {draw: {vector: [[0, 0], [Math.cos(2.2), Math.sin(2.2)]], color: 'orange', label: R`$e^{i\theta}$`}, at: 3}]),
        B("Keep going to theta equals pi, and you reach minus one. So e to the i pi is minus one. Put it as e to the i pi, plus one, equals nought, and you have five famous numbers in one line.",
          [{animate: {id: 'arc', to: {t: [0, Math.PI]}, dur: 1}}, {draw: {point: [-1, 0], label: '$-1$', color: 'pink'}}, {math: R`e^{i\pi} + 1 = 0`, id: 'pi'}],
          R`$e^{i\pi} = -1$, so $e^{i\pi} + 1 = 0$.`),
        B("So a complex number with modulus r and argument theta is r e to the i theta. That's exponential form.",
          [{clear: 'all'}, {title: 'Exponential form'}, {math: R`z = re^{i\theta}`, id: 'ef'}, {draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true}, {vector: [[0, 0], P(1.45, 50)], color: 'orange', label: '$r$', labelAt: 0.55, anchor: 'nw', id: 'rz'}, {point: P(1.45, 50), color: 'orange', label: R`$re^{i\theta}$`, anchor: 'e', id: 'rzp'}, {angle: [[1, 0], [0, 0], P(1, 50)], label: R`$\theta$`}]}]),
        B("Why bother? Because the index laws do the work. Multiply r one e to the i theta one, by r two e to the i theta two, and you get r one r two, e to the i, theta one plus theta two.",
          [{math: R`r_1e^{i\theta_1} \times r_2e^{i\theta_2} = r_1r_2\,e^{i(\theta_1 + \theta_2)}`, id: 'mul'}, {clear: 'figure'}, {draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true}, {vector: [[0, 0], P(1.2, 20)], color: 'blue', label: '$z_1$', anchor: 'e'}, {vector: [[0, 0], P(1.1, 45)], color: 'pink', label: '$z_2$', anchor: 'ne'}, {vector: [[0, 0], P(1.32, 65)], color: 'green', label: '$z_1z_2$', anchor: 'n', id: 'pr'}]}],
          R`$r_1e^{i\theta_1} \times r_2e^{i\theta_2} = r_1r_2\,e^{i(\theta_1 + \theta_2)}$`),
        B("Multiply the moduli, add the arguments. The same rule as before, but now it's just the index laws. And dividing divides the moduli and subtracts the arguments.",
          [{math: R`\frac{r_1e^{i\theta_1}}{r_2e^{i\theta_2}} = \frac{r_1}{r_2}\,e^{i(\theta_1 - \theta_2)}`, id: 'div'}, {highlight: 'pr'}, {draw: {vector: [[0, 0], P(1.09, -25)], color: 'orange', dashed: true, label: R`$\frac{z_1}{z_2}$`, anchor: 'se'}, at: 1.5}],
          R`$\frac{r_1e^{i\theta_1}}{r_2e^{i\theta_2}} = \frac{r_1}{r_2}e^{i(\theta_1 - \theta_2)}$`),
        B("Now flip Euler's formula round. Write it for minus theta. Cos is even and sine is odd, so e to the minus i theta is cos theta minus i sine theta.",
          [{math: R`e^{-i\theta} = \cos\theta - i\sin\theta`, id: 'neg'}, {clear: 'figure'}, {draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true}, {vector: [[0, 0], U], color: 'blue', label: R`$e^{i\theta}$`, anchor: 'ne'}, {vector: [[0, 0], P(1, -50)], color: 'pink', label: R`$e^{-i\theta}$`, anchor: 'se'}]}], R`$e^{-i\theta} = \cos\theta - i\sin\theta$.`),
        B("Add the two, and the sines cancel: cos theta is a half, times e to the i theta plus e to the minus i theta. Subtract, and the cos terms cancel: sine theta is one over two i, times e to the i theta minus e to the minus i theta.",
          [{math: R`\cos\theta = \tfrac12\left(e^{i\theta} + e^{-i\theta}\right), \quad \sin\theta = \tfrac{1}{2i}\left(e^{i\theta} - e^{-i\theta}\right)`, id: 'cs'}, {box: 'cs'},
            {draw: [{vector: [U, [2 * U[0], 0]], color: 'pink', dashed: true}, {point: [2 * U[0], 0], color: 'yellow', label: R`$2\cos\theta$`, anchor: 's'}, {seg: [P(1, -50), U], color: 'green', label: R`$2i\sin\theta$`, labelAt: 0.5, anchor: 'w'}]}],
          R`$\cos\theta = \frac12(e^{i\theta} + e^{-i\theta})$ and $\sin\theta = \frac{1}{2i}(e^{i\theta} - e^{-i\theta})$.`, 1.4),
        B("Let's use it. Write one minus root three i in exponential form, and then multiply it by three e to the i pi over four.",
          [{clear: 'all'}, {title: 'Example'}, {text: R`Write $1 - \sqrt3\,i$ as $re^{i\theta}$, then find $(1 - \sqrt3\,i) \times 3e^{i\pi/4}$.`, id: 'q'},
            {draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true}, {vector: [[0, 0], [0.5, -r3 / 2]], color: 'orange', label: R`$\frac12 z$`}]}],
          R`Write $1 - \sqrt3\,i$ as $re^{i\theta}$, then find $(1 - \sqrt3\,i) \times 3e^{i\pi/4}$.`),
        B("The modulus is the square root of one plus three, which is two. It's in the fourth quadrant, and tan of the angle is root three, so the argument is minus pi over three.",
          [{math: R`1 - \sqrt3\,i = 2e^{-i\pi/3}`, id: 'w1'}, {draw: {angle: [[1, 0], [0, 0], [0.5, -r3 / 2]], label: R`$-\frac\pi3$`}}], R`$1 - \sqrt3\,i = 2e^{-i\pi/3}$.`),
        B("Now multiply. Two times three is six. Minus pi over three plus pi over four is minus pi over twelve.",
          [{math: R`2e^{-i\pi/3} \times 3e^{i\pi/4} = 6e^{-i\pi/12}`, id: 'w2'}, {box: 'w2'}, {draw: [{vector: [[0, 0], P(1, 45)], color: 'pink', label: R`$e^{i\pi/4}$`, anchor: 'ne'}, {vector: [[0, 0], P(1, -15)], color: 'green', label: R`$e^{-i\pi/12}$`, anchor: 'e'}]}], R`$2e^{-i\pi/3} \times 3e^{i\pi/4} = 6e^{-i\pi/12}$.`, 1.4),
        B("Your turn. Write minus three i, and root three plus i, in exponential form. Then find their product in exponential form.",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: write $-3i$ and $\sqrt3 + i$ as $re^{i\theta}$, and find their product.`, seconds: 30}, {clear: 'figure'}, {draw: {circle: [[0, 0], 1], color: 'muted', dashed: true}}],
          R`Write $-3i$ and $\sqrt3 + i$ as $re^{i\theta}$, and find their product.`),
        B("Minus three i is three e to the minus i pi over two. Root three plus i is two e to the i pi over six. The product is six e to the minus i pi over three.",
          [{answer: R`$3e^{-i\pi/2} \times 2e^{i\pi/6} = 6e^{-i\pi/3}$`}, {draw: [{vector: [[0, 0], [0, -1]], color: 'blue', label: R`$e^{-i\pi/2}$`, anchor: 'w'}, {vector: [[0, 0], P(1, 30)], color: 'pink', label: R`$e^{i\pi/6}$`, anchor: 'ne'}, {vector: [[0, 0], P(1, -60)], color: 'green', label: R`$e^{-i\pi/3}$`, anchor: 'e'}]}], R`$3e^{-i\pi/2} \times 2e^{i\pi/6} = 6e^{-i\pi/3}$.`, 1.4),
        B("Here's the slip. Minus two e to the i pi over four is not in exponential form, because r has to be positive. The minus sign is a half turn, so it's two e to the minus three i pi over four.",
          [{math: R`-2e^{i\pi/4} \text{ has } r = -2`, id: 'bad'}, {strike: 'bad'}, {math: R`-2e^{i\pi/4} = 2e^{-3i\pi/4}`, id: 'ok'}, {clear: 'figure'},
            {draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true}, {vector: [[0, 0], P(1, 45)], color: 'muted', dashed: true, label: R`$e^{i\pi/4}$`, anchor: 'ne'}, {arc: [[0, 0], 0.45, 45, 225], color: 'yellow', label: 'half turn', anchor: 'nw'}, {vector: [[0, 0], P(1, -135)], color: 'green', label: R`$e^{-3i\pi/4}$`, anchor: 'sw'}]}],
          R`$-2e^{i\pi/4}$ is not in the form; it is $2e^{-3i\pi/4}$.`),
        B("So the line to keep: e to the i theta is cos theta plus i sine theta, a point on the unit circle. Then multiplying and dividing are just the index laws.",
          [{text: R`$e^{i\theta} = \cos\theta + i\sin\theta$; then use the index laws.`, id: 'take'}, {box: 'take'}, {clear: 'figure'},
            {draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true}, {vector: [[0, 0], U], color: 'yellow', label: R`$e^{i\theta}$`, anchor: 'ne'}, {seg: [[0, 0], [U[0], 0]], color: 'blue', label: R`$\cos\theta$`, labelAt: 0.5, anchor: 's'}, {seg: [[U[0], 0], U], color: 'pink', label: R`$\sin\theta$`, labelAt: 0.5, anchor: 'e'}]}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 2 */
    {part: "De Moivre's theorem", k: [2], layout: 'split', figure: {view: [-3.4, 3.4, -3.4, 3.4], axes: true, equal: true},
      beats: [
        B("Here's a puzzle. Work out one plus i, to the power ten. Multiplying the bracket out ten times would be painful. There must be a better way.",
          [{title: "De Moivre's theorem"}, {math: R`(1 + i)^{10} = \;?`, id: 'puz'}, {draw: [{vector: [[0, 0], [1, 1]], color: 'blue', id: 'p0'}, {point: [1, 1], color: 'blue', label: '$1 + i$', anchor: 'ne', id: 'p0l'}]}], R`Work out $(1 + i)^{10}$.`),
        B("There is. Cos theta plus i sine theta is e to the i theta. Raise it to the power n, and the index laws give e to the i n theta. That's cos n theta plus i sine n theta.",
          [{math: R`(\cos\theta + i\sin\theta)^n = \left(e^{i\theta}\right)^n = e^{in\theta} = \cos n\theta + i\sin n\theta`, id: 'dm'}, {fade: 'p0'}, {fade: 'p0l'},
            {draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true, id: 'uc'}, {vector: [[0, 0], P(1, 40)], color: 'blue', label: R`$e^{i\theta}$`, anchor: 'e', id: 'e1'}, {vector: [[0, 0], P(1, 120)], color: 'green', label: R`$e^{3i\theta}$`, anchor: 'nw', id: 'e3'}]}],
          R`$(\cos\theta + i\sin\theta)^n = (e^{i\theta})^n = e^{in\theta} = \cos n\theta + i\sin n\theta$.`),
        B("That's de Moivre's theorem. For positive whole numbers you can also prove it by induction, using the rule for multiplying. And it holds for negative whole numbers too.",
          [{math: R`(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta`, id: 'dm2'}, {box: 'dm2'}],
          R`$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.`, 1.4),
        B("So what does it look like? Each multiplication turns by the same angle. So n multiplications turn n times as far.",
          [{fade: 'uc'}, {fade: 'e1'}, {fade: 'e3'}, {draw: spiral.slice(0, 3)}]),
        B("And if the modulus isn't one, each multiplication stretches too, by r. After n of them, the modulus is r to the n. That's why these powers spiral outwards.",
          [{draw: spiral.slice(3).concat([{seg: sp, color: 'muted', dashed: true}])}]),
        B("So for any z equals r, cos theta plus i sine theta, z to the n is r to the n, times cos n theta plus i sine n theta.",
          [{math: R`z^n = r^n(\cos n\theta + i\sin n\theta)`, id: 'gen'}], R`$z^n = r^n(\cos n\theta + i\sin n\theta)$.`, 1.2),
        B("Now the puzzle. One plus i has modulus root two and argument pi over four. So to the ten, the modulus is root two to the ten, thirty-two. The argument is ten pi over four, which is two pi plus pi over two.",
          [{math: R`(1 + i)^{10} = \left(\sqrt2\right)^{10}e^{10i\pi/4} = 32e^{i\pi/2} = 32i`, id: 'p2'}, {box: 'p2'}, {clear: 'figure'},
            {draw: [{vector: [[0, 0], [1, 1]], color: 'blue', label: '$1 + i$', anchor: 'e'}, {param: ['(0.35 + 0.05*t)*cos(t)', '(0.35 + 0.05*t)*sin(t)'], t: [0, 2.5 * Math.PI], color: 'yellow', label: R`$\frac{10\pi}{4}$`, id: 'sp10'}]}],
          R`$(1 + i)^{10} = (\sqrt2)^{10}e^{10i\pi/4} = 32e^{i\pi/2} = 32i$.`, 1.4),
        B("So the answer is thirty-two i. No brackets multiplied at all.", [{draw: [{vector: [[0, 0], [0, 3.3]], color: 'green', id: 'a32'}, {label: [0.15, 3.1], text: R`towards $32i$`, anchor: 'e', color: 'green'}]}, {highlight: 'a32', at: 0.8}]),
        B("Let's do another. Find root three plus i, to the power seven, in the form a plus b i.",
          [{clear: 'all'}, {title: 'Example'}, {text: R`Find $(\sqrt3 + i)^7$ in the form $a + bi$.`, id: 'q'}, {draw: [{vector: [[0, 0], [r3, 1]], color: 'blue'}, {point: [r3, 1], color: 'blue', label: R`$\sqrt3 + i$`, anchor: 'ne'}]}], R`Find $(\sqrt3 + i)^7$ in the form $a + bi$.`),
        B("First the modulus and argument. The modulus is the square root of three plus one, two. The argument is pi over six.",
          [{math: R`\sqrt3 + i = 2\left(\cos\tfrac\pi6 + i\sin\tfrac\pi6\right)`, id: 'w1'}, {draw: [{angle: [[1, 0], [0, 0], [r3, 1]], label: R`$\frac\pi6$`}, {label: [0.55, 0.75], text: '$2$', anchor: 'nw', color: 'blue'}]}], R`$\sqrt3 + i = 2\left(\cos\frac\pi6 + i\sin\frac\pi6\right)$.`),
        B("Raise the modulus to the seventh power: a hundred and twenty-eight. Multiply the argument by seven: seven pi over six.",
          [{math: R`(\sqrt3 + i)^7 = 128\left(\cos\tfrac{7\pi}6 + i\sin\tfrac{7\pi}6\right)`, id: 'w2'}, {draw: [{arc: [[0, 0], 0.6, 0, 210], color: 'yellow', label: R`$\frac{7\pi}6$`, anchor: 'n'}, {vector: [[0, 0], P(3.3, 210)], color: 'green', dashed: true, id: 'd7'}]}], R`$(\sqrt3 + i)^7 = 128\left(\cos\frac{7\pi}6 + i\sin\frac{7\pi}6\right)$.`),
        B("Cos seven pi over six is minus root three over two, and sine seven pi over six is minus a half. So the answer is minus sixty-four root three, minus sixty-four i.",
          [{math: R`= 128\left(-\tfrac{\sqrt3}2 - \tfrac12i\right) = -64\sqrt3 - 64i`, id: 'w3'}, {box: 'w3'}, {draw: {label: [-0.3, -2.4], text: R`towards $-64\sqrt3 - 64i$`, anchor: 's', color: 'green'}}], R`$= 128\left(-\frac{\sqrt3}2 - \frac12i\right) = -64\sqrt3 - 64i$.`, 1.4),
        B("Your turn. Find one minus i, to the power ten.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: find $(1 - i)^{10}$.`, seconds: 25}, {draw: [{vector: [[0, 0], [1, -1]], color: 'blue'}, {point: [1, -1], color: 'blue', label: '$1 - i$', anchor: 'se'}]}], R`Find $(1 - i)^{10}$.`),
        B("One minus i has modulus root two and argument minus pi over four. So the modulus becomes thirty-two, and the argument minus ten pi over four, which is minus pi over two after adding two pi. The answer is minus thirty-two i.",
          [{answer: R`$32e^{-i\pi/2} = -32i$`}, {draw: [{param: ['(0.35 + 0.05*t)*cos(t)', '-(0.35 + 0.05*t)*sin(t)'], t: [0, 2.5 * Math.PI], color: 'yellow', label: R`$-\frac{10\pi}{4}$`}, {vector: [[0, 0], [0, -3.3]], color: 'green'}, {label: [0.15, -3.1], text: R`towards $-32i$`, anchor: 'e', color: 'green'}]}], R`$(\sqrt2)^{10}e^{-10i\pi/4} = 32e^{-i\pi/2} = -32i$.`, 1.4),
        B("Here's the slip. People multiply the angle by n, and forget to raise the modulus to the n. Two, times cos theta plus i sine theta, all cubed, is eight times cos three theta plus i sine three theta, not two.",
          [{math: R`\big[2(\cos\theta + i\sin\theta)\big]^3 = 2(\cos3\theta + i\sin3\theta)`, id: 'bad'}, {strike: 'bad'}, {math: R`= 8(\cos3\theta + i\sin3\theta)`, id: 'ok'}, {clear: 'figure'},
            {draw: [{vector: [[0, 0], P(2, 30)], color: 'blue', label: R`$2e^{i\theta}$`, anchor: 'e'}, {vector: [[0, 0], [0, 3.3]], color: 'green', label: R`$8e^{3i\theta}$, length 8`, labelAt: 0.85, anchor: 'w'}, {vector: [[0, 0], [0, 2]], color: 'pink', dashed: true, label: R`$2e^{3i\theta}$?`, labelAt: 0.5, anchor: 'e'}]}],
          R`Not $2(\cos3\theta + i\sin3\theta)$: it is $8(\cos3\theta + i\sin3\theta)$.`),
        B("So the line to keep: to raise to the n, raise the modulus to the n, and multiply the argument by n.",
          [{text: 'Powers: modulus to the $n$, argument times $n$.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 3 */
    {part: 'Multiple angles from de Moivre', k: [3], layout: 'split', figure: {view: [-3.3, 3.3, -1.6, 2.6], axes: true},
      beats: [
        B("So where do formulas like cos three theta equals four cos cubed theta minus three cos theta come from? De Moivre gives them to you in a few lines.",
          [{title: 'Multiple angles'}, {math: R`\cos3\theta = 4\cos^3\theta - 3\cos\theta`, id: 'c3'}, {draw: [{fn: 'cos(3*x)', color: 'blue', id: 'pa', label: R`$\cos3\theta$`, labelAt: 2.9, anchor: 'n'}, {fn: '4*cos(x)^3 - 3*cos(x)', color: 'yellow', dashed: true, id: 'pb'}]}]),
        B("Here's the trick. Work out cos theta plus i sine theta, to the n, in two different ways. Then compare the answers.",
          [{text: 'Expand $(\\cos\\theta + i\\sin\\theta)^n$ two ways, then compare.', tone: 'accent'}, {fade: 'pa'}, {fade: 'pb'}, {draw: [{fn: 'cos(x)', color: 'blue', id: 'gc', label: R`$c = \cos\theta$`, labelAt: -0.3, anchor: 'n'}, {fn: 'sin(x)', color: 'pink', id: 'gs', label: R`$s = \sin\theta$`, labelAt: 1.9, anchor: 'n'}]}]),
        B("Let's find cos four theta. Way one is de Moivre: it's cos four theta plus i sine four theta.",
          [{math: R`(c + is)^4 = \cos4\theta + i\sin4\theta`, id: 'w1'}],
          R`With $c = \cos\theta$, $s = \sin\theta$: $(c + is)^4 = \cos4\theta + i\sin4\theta$.`),
        B("Way two is the binomial theorem. Write c for cos theta and s for sine theta, to keep it short. The coefficients are one, four, six, four, one.",
          [{math: R`(c + is)^4 = c^4 + 4c^3(is) + 6c^2(is)^2 + 4c(is)^3 + (is)^4`, id: 'w2'}],
          R`$(c + is)^4 = c^4 + 4c^3(is) + 6c^2(is)^2 + 4c(is)^3 + (is)^4$`),
        B("Now the powers of i. i squared is minus one, i cubed is minus i, and i to the four is one.",
          [{replace: 'w2', math: R`(c + is)^4 = c^4 + 4ic^3s - 6c^2s^2 - 4ics^3 + s^4`}], R`$= c^4 + 4ic^3s - 6c^2s^2 - 4ics^3 + s^4$`),
        B("Compare the real parts. Cos four theta is c to the four, minus six c squared s squared, plus s to the four.",
          [{math: R`\cos4\theta = c^4 - 6c^2s^2 + s^4`, id: 'w3'}, {fade: 'gc'}, {fade: 'gs'}], R`$\cos4\theta = c^4 - 6c^2s^2 + s^4$.`),
        B("We want it all in cos, so replace s squared with one minus c squared.",
          [{replace: 'w3', math: R`\cos4\theta = c^4 - 6c^2(1 - c^2) + (1 - c^2)^2`}], R`$\cos4\theta = c^4 - 6c^2(1 - c^2) + (1 - c^2)^2$`),
        B("Expand and collect. You get eight c to the four, minus eight c squared, plus one.",
          [{math: R`\cos4\theta = 8\cos^4\theta - 8\cos^2\theta + 1`, id: 'w4'}, {box: 'w4'}], R`$\cos4\theta = 8\cos^4\theta - 8\cos^2\theta + 1$.`, 1.4),
        B("Let's check it with a picture. The blue curve is cos four theta. Now draw eight cos to the four, minus eight cos squared, plus one, dashed. It lands exactly on top.",
          [{draw: [{fn: 'cos(4*x)', id: 'g1', color: 'blue', label: R`$\cos4\theta$`}, {fn: '8*cos(x)^4 - 8*cos(x)^2 + 1', id: 'g2', color: 'yellow', dashed: true}]}]),
        B("And the imaginary parts give you sine four theta for free: four c cubed s, minus four c s cubed.",
          [{math: R`\sin4\theta = 4c^3s - 4cs^3`, id: 'w5'}, {fade: 'g1'}, {fade: 'g2'}, {draw: [{fn: 'sin(4*x)', id: 'g3', color: 'pink', label: R`$\sin4\theta$`, labelAt: 2.75, anchor: 'n'}, {fn: '4*cos(x)^3*sin(x) - 4*cos(x)*sin(x)^3', id: 'g4', color: 'yellow', dashed: true}]}], R`$\sin4\theta = 4c^3s - 4cs^3$.`),
        B("Divide one by the other, then divide top and bottom by c to the four. With t for tan theta, tan four theta is four t minus four t cubed, over one minus six t squared plus t to the four.",
          [{math: R`\tan4\theta = \frac{4t - 4t^3}{1 - 6t^2 + t^4}`, id: 'w6'}], R`$\tan4\theta = \frac{4t - 4t^3}{1 - 6t^2 + t^4}$, where $t = \tan\theta$.`, 1.2),
        B("Your turn. Use de Moivre to show that sine three theta equals three sine theta minus four sine cubed theta.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: show that $\sin3\theta = 3\sin\theta - 4\sin^3\theta$.`, seconds: 40}],
          R`Show that $\sin3\theta = 3\sin\theta - 4\sin^3\theta$.`),
        B("Cube c plus i s. The imaginary part is three c squared s, minus s cubed. Replace c squared with one minus s squared: three s minus three s cubed, minus s cubed. That's three s minus four s cubed.",
          [{answer: R`$\sin3\theta = 3c^2s - s^3 = 3s(1 - s^2) - s^3 = 3s - 4s^3$`}, {draw: [{fn: 'sin(3*x)', color: 'pink', label: R`$\sin3\theta$`, labelAt: 2.6, anchor: 'n'}, {fn: '3*sin(x) - 4*sin(x)^3', color: 'yellow', dashed: true}]}], R`$\sin3\theta = 3c^2s - s^3 = 3s - 4s^3$.`, 1.4),
        B("Here's the slip. Forgetting that i squared is minus one, and keeping every sign positive. Then cos four theta would be c to the four plus six c squared s squared plus s to the four. That's too big.",
          [{math: R`\cos4\theta = c^4 + 6c^2s^2 + s^4`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'}, {draw: [{fn: 'cos(4*x)', color: 'blue', label: R`$\cos4\theta$`, labelAt: -2.35, anchor: 's'}, {fn: 'cos(x)^4 + 6*cos(x)^2*sin(x)^2 + sin(x)^4', color: 'pink', dashed: true}, {label: [0, 2.2], text: 'all signs +: never below 1', anchor: 'n', color: 'pink'}]}],
          R`Not $c^4 + 6c^2s^2 + s^4$: $(is)^2 = -s^2$.`),
        B("So the line to keep: expand cos theta plus i sine theta to the n with the binomial theorem. The real part is cos n theta, the imaginary part is sine n theta.",
          [{text: R`Real part: $\cos n\theta$. Imaginary part: $\sin n\theta$.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 4 */
    {part: 'Powers of cos and sin as multiple angles', k: [4, 5], layout: 'split', figure: {view: [-1.6, 2.3, -1.6, 1.6], axes: true, equal: true},
      beats: [
        B("Now go the other way, and turn a power of cos into multiple angles. Why would you want to? Because you can't integrate sine cubed theta directly. But sine three theta is easy.",
          [{title: 'Powers into multiple angles'}, {math: R`\sin^3\theta \;\to\; \sin\theta,\ \sin3\theta`, id: 'pq'}, {draw: [{fn: 'sin(x)^3', color: 'blue', id: 'pv', label: R`$\sin^3\theta$`, labelAt: 1.9, anchor: 'n'}]}]),
        B("Let z be cos theta plus i sine theta. So the modulus of z is one, and one over z is cos theta minus i sine theta.",
          [{math: R`z = \cos\theta + i\sin\theta, \quad \tfrac1z = \cos\theta - i\sin\theta`, id: 'z'}, {fade: 'pv'}, {draw: {circle: [[0, 0], 1], color: 'muted', dashed: true}}],
          R`$z = \cos\theta + i\sin\theta$ and $\frac1z = \cos\theta - i\sin\theta$.`),
        B("Have a look. z and one over z are mirror images in the real axis.",
          [{draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true}, {vector: [[0, 0], P(1, 50)], color: 'blue', label: '$z$'}, {vector: [[0, 0], P(1, -50)], color: 'pink', label: R`$\frac1z$`}]}]),
        B("Add them, tip to tail. The ups and downs cancel, and you land on the real axis at two cos theta.",
          [{draw: [{vector: [P(1, 50), [2 * Math.cos(50 * D), 0]], color: 'pink', dashed: true}, {point: [2 * Math.cos(50 * D), 0], label: R`$2\cos\theta$`, color: 'yellow'}]}]),
        B("So z plus one over z is two cos theta. And z minus one over z is two i sine theta: the across parts cancel instead.",
          [{math: R`z + \tfrac1z = 2\cos\theta, \quad z - \tfrac1z = 2i\sin\theta`, id: 'p1'}, {draw: {seg: [P(1, -50), P(1, 50)], color: 'green', label: R`$2i\sin\theta$`, labelAt: 0.3, anchor: 'w'}}], R`$z + \frac1z = 2\cos\theta$ and $z - \frac1z = 2i\sin\theta$.`),
        B("By de Moivre, z to the n is cos n theta plus i sine n theta. So the same works for every power.",
          [{math: R`z^n + z^{-n} = 2\cos n\theta, \quad z^n - z^{-n} = 2i\sin n\theta`, id: 'p2'}, {box: 'p2'}, {draw: [{vector: [[0, 0], P(1, 100)], color: 'blue', dashed: true, label: '$z^2$', anchor: 'n'}, {vector: [[0, 0], P(1, -100)], color: 'pink', dashed: true, label: '$z^{-2}$', anchor: 's'}]}],
          R`$z^n + z^{-n} = 2\cos n\theta$ and $z^n - z^{-n} = 2i\sin n\theta$.`, 1.4),
        B("Let's write sine cubed theta using multiple angles. Start with z minus one over z, which is two i sine theta, and cube it. Two i, cubed, is minus eight i.",
          [{clear: 'all'}, {title: 'Example'}, {math: R`\left(z - \tfrac1z\right)^3 = (2i\sin\theta)^3 = -8i\sin^3\theta`, id: 'e1'}, {draw: {fn: 'sin(x)^3', color: 'blue', id: 's3', label: R`$\sin^3\theta$`, labelAt: 1.9, anchor: 'n'}}],
          R`$\left(z - \frac1z\right)^3 = (2i\sin\theta)^3 = -8i\sin^3\theta$.`),
        B("Expand the left with the binomial theorem: z cubed, minus three z, plus three over z, minus one over z cubed.",
          [{math: R`z^3 - 3z + \tfrac3z - \tfrac{1}{z^3}`, id: 'e2'}], R`$z^3 - 3z + \frac3z - \frac{1}{z^3}$`),
        B("Now pair the terms that belong together. z cubed with minus z to the minus three. And minus three z with three over z.",
          [{replace: 'e2', math: R`\left(z^3 - z^{-3}\right) - 3\left(z - z^{-1}\right) = 2i\sin3\theta - 6i\sin\theta`}],
          R`$(z^3 - z^{-3}) - 3(z - z^{-1}) = 2i\sin3\theta - 6i\sin\theta$`),
        B("So minus eight i sine cubed theta equals two i sine three theta, minus six i sine theta. Divide by minus eight i.",
          [{math: R`\sin^3\theta = \tfrac14\left(3\sin\theta - \sin3\theta\right)`, id: 'e3'}, {box: 'e3'}, {draw: {fn: '(3*sin(x) - sin(3*x))/4', color: 'yellow', dashed: true}}], R`$\sin^3\theta = \frac14(3\sin\theta - \sin3\theta)$.`, 1.4),
        B("And here's the payoff. The integral of sine cubed theta, from nought to pi over two, is three quarters of the integral of sine theta, minus a quarter of the integral of sine three theta. That's three quarters minus a twelfth: two thirds.",
          [{math: R`\int_0^{\pi/2}\sin^3\theta\,d\theta = \tfrac34(1) - \tfrac14\left(\tfrac13\right) = \tfrac23`, id: 'e4'}, {draw: [{shade: {fn: 'sin(x)^3', from: 0, to: Math.PI / 2}, color: 'green'}, {label: [1.1, 0.3], text: R`$\frac23$`, anchor: 'c', color: 'green'}]}],
          R`$\int_0^{\pi/2}\sin^3\theta\,d\theta = \frac34 - \frac1{12} = \frac23$.`, 1.2),
        B("For higher powers, it's the same method. Cos to the five theta comes from z plus one over z, to the five. The binomial coefficients pair up from the outside in.",
          [{math: R`32\cos^5\theta = 2\cos5\theta + 10\cos3\theta + 20\cos\theta`, id: 'e5'}, {clear: 'figure'}, {draw: [{fn: 'cos(x)^5', color: 'blue', label: R`$\cos^5\theta$`, labelAt: -0.6, anchor: 'n'}, {fn: '(2*cos(5*x) + 10*cos(3*x) + 20*cos(x))/32', color: 'yellow', dashed: true}]}], R`$32\cos^5\theta = 2\cos5\theta + 10\cos3\theta + 20\cos\theta$.`),
        B("Your turn. Show that cos cubed theta is a quarter of cos three theta plus three cos theta.",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: show that $\cos^3\theta = \frac14(\cos3\theta + 3\cos\theta)$.`, seconds: 40}, {clear: 'figure'}],
          R`Show that $\cos^3\theta = \frac14(\cos3\theta + 3\cos\theta)$.`),
        B("Cube z plus one over z: z cubed plus three z plus three over z plus one over z cubed. That's two cos three theta plus six cos theta. And it equals eight cos cubed theta. Divide by eight.",
          [{answer: R`$8\cos^3\theta = 2\cos3\theta + 6\cos\theta$`}, {draw: [{fn: 'cos(x)^3', color: 'blue', label: R`$\cos^3\theta$`, labelAt: -0.6, anchor: 'n'}, {fn: '(cos(3*x) + 3*cos(x))/4', color: 'yellow', dashed: true}]}], R`$8\cos^3\theta = (z^3 + z^{-3}) + 3(z + z^{-1}) = 2\cos3\theta + 6\cos\theta$.`, 1.4),
        B("Here's the slip. Writing z to the n minus z to the minus n as two sine n theta. You lose the i, and then the signs and factors go wrong.",
          [{math: R`z^n - z^{-n} = 2\sin n\theta`, id: 'bad'}, {strike: 'bad'}, {math: R`z^n - z^{-n} = 2i\sin n\theta`, id: 'ok'}, {clear: 'figure'},
            {draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true}, {vector: [[0, 0], [2 * Math.sin(50 * D), 0]], color: 'pink', dashed: true, label: R`$2\sin\theta$?`, anchor: 's'}, {vector: [[0, 0], [0, 2 * Math.sin(50 * D)]], color: 'green', label: R`$2i\sin\theta$`, anchor: 'w'}]}],
          R`Not $2\sin n\theta$: $z^n - z^{-n} = 2i\sin n\theta$.`),
        B("So the line to keep: raise z plus or minus one over z to the power, expand, and pair the terms into twos of cos n theta or sine n theta.",
          [{text: R`Expand $\left(z \pm \frac1z\right)^n$ and pair $z^k$ with $z^{-k}$.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 5 */
    {part: 'Sums of series', k: [6], layout: 'split', figure: {view: [-0.1, 1.5, -0.15, 0.9], axes: true, equal: true},
      beats: [
        B("Here's a surprising use of all this: adding up trig series. Say you want one, plus a half cos theta, plus a quarter cos two theta, plus an eighth cos three theta, and so on for ever.",
          [{title: 'Sums of series'}, {math: R`C = 1 + \tfrac12\cos\theta + \tfrac14\cos2\theta + \tfrac18\cos3\theta + \cdots`, id: 'C'}, {draw: chain[0]}],
          R`$C = 1 + \frac12\cos\theta + \frac14\cos2\theta + \frac18\cos3\theta + \cdots$`),
        B("On its own, that looks hopeless. So make it a partner: S, the same sum with sines.",
          [{math: R`S = \tfrac12\sin\theta + \tfrac14\sin2\theta + \tfrac18\sin3\theta + \cdots`, id: 'S'}, {draw: [{seg: [[1, 0], [1.4, 0]], color: 'muted', dashed: true}, {angle: [[1.4, 0], [1, 0], add([1, 0], P(0.45, 50))], label: R`$\theta$`}]}], R`$S = \frac12\sin\theta + \frac14\sin2\theta + \cdots$`),
        B("Now form C plus i S. Each cos k theta pairs with its i sine k theta to make e to the i k theta.",
          [{math: R`C + iS = 1 + \tfrac12e^{i\theta} + \tfrac14e^{2i\theta} + \tfrac18e^{3i\theta} + \cdots`, id: 'CS'}, {draw: chain[1]}],
          R`$C + iS = 1 + \frac12e^{i\theta} + \frac14e^{2i\theta} + \cdots$`),
        B("Look at that. It's a geometric series. The first term is one, and the common ratio is a half e to the i theta.",
          [{highlight: 'CS'}, {draw: chain[2]}]),
        B("Have a look at it on the diagram. Each term is an arrow half as long as the last, turned by theta more. Put them tip to tail, and they spiral in towards one point.",
          [{draw: chain.slice(3)}]),
        B("That point is C plus i S. Its across coordinate is C, and its up coordinate is S. So find the point, and you've found both sums.",
          [{draw: {point: lim, color: 'white', label: '$C + iS$'}}]),
        B("The ratio has modulus a half, which is less than one, so the sum to infinity is the first term over one minus the ratio.",
          [{clear: 'board'}, {title: 'Sum it'}, {math: R`C + iS = \frac{1}{1 - \frac12e^{i\theta}} = \frac{2}{2 - e^{i\theta}}`, id: 's1'}],
          R`$C + iS = \frac{1}{1 - \frac12e^{i\theta}} = \frac{2}{2 - e^{i\theta}}$`),
        B("To split it into real and imaginary parts, make the denominator real. Multiply top and bottom by its conjugate, two minus e to the minus i theta.",
          [{math: R`\frac{2\left(2 - e^{-i\theta}\right)}{\left(2 - e^{i\theta}\right)\left(2 - e^{-i\theta}\right)}`, id: 's2'}]),
        B("The bottom is four, minus two e to the i theta, minus two e to the minus i theta, plus one. The middle two make four cos theta. So it's five minus four cos theta.",
          [{math: R`\text{bottom} = 5 - 2\left(e^{i\theta} + e^{-i\theta}\right) = 5 - 4\cos\theta`, id: 's3'}], R`The bottom is $5 - 4\cos\theta$.`),
        B("The top is two, times two minus cos theta plus i sine theta. Now read off the parts.",
          [{math: R`C = \frac{4 - 2\cos\theta}{5 - 4\cos\theta}, \quad S = \frac{2\sin\theta}{5 - 4\cos\theta}`, id: 's4'}, {box: 's4'}, {draw: [{seg: [lim, [lim[0], 0]], color: 'white', dashed: true, label: '$S$', labelAt: 0.5, anchor: 'e'}, {point: [lim[0], 0], color: 'white', label: '$C$', anchor: 's'}]}],
          R`$C = \frac{4 - 2\cos\theta}{5 - 4\cos\theta}$ and $S = \frac{2\sin\theta}{5 - 4\cos\theta}$.`, 1.4),
        B("Check with theta equals nought. C becomes one plus a half plus a quarter, and so on, which is two. The formula gives two over one. Good.", [{math: R`\theta = 0: \ C = 1 + \tfrac12 + \tfrac14 + \cdots = 2, \quad \frac{4 - 2}{5 - 4} = 2`, id: 'chk'}, {box: 'chk'}]),
        B("For a finite sum, the method is the same. Use a, times one minus r to the n, over one minus r, then take the real and imaginary parts.",
          [{math: R`\sum_{k=0}^{n-1} ar^k = \frac{a(1 - r^n)}{1 - r}`, id: 'fin', note: 'then take the real and imaginary parts'}, {draw: chain.slice(0, 3).map(function (v) { return Object.assign({}, v, {color: 'white'}); })}]),
        B("Your turn. Find C, the sum of cos k theta over three to the k, for k from nought to infinity.",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: find $C = \sum_{k=0}^{\infty}\frac{\cos k\theta}{3^k}$.`, seconds: 45}, {clear: 'figure'}, {draw: chain3.slice(0, 2)}],
          R`Find $C = \sum_{k=0}^{\infty}\frac{\cos k\theta}{3^k}$.`),
        B("C plus i S is three over three minus e to the i theta. Times the conjugate, the bottom is ten minus six cos theta. So C is nine minus three cos theta, over ten minus six cos theta.",
          [{answer: R`$C = \dfrac{9 - 3\cos\theta}{10 - 6\cos\theta}$`}, {draw: chain3.slice(2).concat([{point: lim3, color: 'white', label: '$C + iS$', anchor: 'n'}, {seg: [lim3, [lim3[0], 0]], color: 'white', dashed: true}, {point: [lim3[0], 0], color: 'white', label: '$C$', anchor: 's'}])}], R`$C + iS = \frac{3}{3 - e^{i\theta}}$, so $C = \frac{9 - 3\cos\theta}{10 - 6\cos\theta}$.`, 1.4),
        B("Here's the slip. Taking the real part too early. The real part of one over one minus w is not one over one minus the real part of w. Make the denominator real first.",
          [{math: R`C = \frac{1}{1 - \frac12\cos\theta}`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
            {draw: chain.concat([{point: lim, color: 'white', label: '$C + iS$', anchor: 'n'}, {seg: [lim, [lim[0], 0]], color: 'green', dashed: true}, {point: [lim[0], 0], color: 'green', label: '$C$', anchor: 'sw'}, {point: [1 / (1 - c50 / 2), 0], color: 'pink', label: 'wrong', anchor: 's'}])}], R`Not $\frac{1}{1 - \frac12\cos\theta}$: make the denominator real first.`),
        B("So the line to keep: pair C with S, turn C plus i S into a geometric series in e to the i theta, sum it, make the bottom real, then read off the parts.",
          [{text: R`$C + iS$, sum the geometric series, make the bottom real, read off the parts.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 6 */
    {part: 'Roots of unity and nth roots', k: [7, 8], layout: 'split', figure: {view: [-3.5, 4.3, -3.4, 3.4], axes: true, equal: true},
      beats: [
        B("How many solutions does z to the five equals one have? In real numbers, just one. But in complex numbers there are five. Let's find them all.",
          [{title: 'Roots of unity'}, {math: R`z^5 = 1`, id: 'z5'}, {draw: [{circle: [[0, 0], 1.6], color: 'muted', dashed: true, id: 'c16'}, {vector: [[0, 0], [1.6, 0]], color: 'blue', id: 'tv'}, {point: [1.6, 0], color: 'blue', label: R`$z = 1$`, anchor: 'se', id: 'r1'}]}]),
        B("Here's the key. One isn't just e to the nought. Turn any whole number of full turns, and you're back at one. So one is e to the two k pi i, for any whole number k.",
          [{math: R`1 = e^{2k\pi i}, \quad k \in \mathbb Z`, id: 'one'}, {fade: 'r1'}].concat(turn('tv', 1.6, 0, 360, 0.8, 12), turn('tv', 1.6, 360, 720, 4.6, 12)), R`$1 = e^{2k\pi i}$ for any whole number $k$.`),
        B("So z is e to the two k pi i over n. k equals nought, one, and so on up to n minus one each give a different root. After that, they repeat.",
          [{math: R`z^n = 1 \Rightarrow z = e^{2k\pi i/n}, \quad k = 0, 1, \ldots, n - 1`, id: 'roots'}, {box: 'roots'}],
          R`$z = e^{2k\pi i/n}$ for $k = 0, 1, \ldots, n - 1$.`, 1.2),
        B("Have a look at the fifth roots of unity. They sit on the unit circle, equally spaced, two pi over five apart. They're the corners of a regular pentagon.",
          [{fade: 'tv'}, {draw: roots.concat([{arc: [[0, 0], 0.5, 0, 72], color: 'yellow', label: R`$\frac{2\pi}5$`, anchor: 'ne'}])}]),
        B("And here's a surprise. They add up to nought. Put the arrows tip to tail, and you walk right round a pentagon, back to where you started.",
          walk),
        B("Why? With omega equal to e to the two pi i over five, the roots are one, omega, omega squared, up to omega to the four. That's a geometric series. Its sum is one minus omega to the five, over one minus omega. And omega to the five is one, so the top is nought.",
          [{math: R`1 + \omega + \omega^2 + \omega^3 + \omega^4 = \frac{1 - \omega^5}{1 - \omega} = 0`, id: 'sum'}],
          R`$1 + \omega + \cdots + \omega^4 = \frac{1 - \omega^5}{1 - \omega} = 0$.`, 1.2),
        B("Now any right-hand side. Solve z to the four equals minus eight plus eight root three i.",
          [{clear: 'all'}, {title: 'Example'}, {text: R`Solve $z^4 = -8 + 8\sqrt3\,i$.`, id: 'q'}, {draw: [{vector: [[0, 0], P(3.3, 120)], color: 'blue', dashed: true}, {label: P(3.3, 120), text: R`towards $-8 + 8\sqrt3\,i$`, anchor: 'e', color: 'blue'}]}], R`Solve $z^4 = -8 + 8\sqrt3\,i$.`),
        B("First, exponential form. The modulus is the square root of sixty-four plus a hundred and ninety-two, which is sixteen. It's in the second quadrant, and the argument is two pi over three.",
          [{math: R`-8 + 8\sqrt3\,i = 16e^{2\pi i/3}`, id: 'w1'}, {draw: {arc: [[0, 0], 0.5, 0, 120], color: 'yellow', label: R`$\frac{2\pi}3$`, anchor: 'ne'}}], R`$-8 + 8\sqrt3\,i = 16e^{2\pi i/3}$.`),
        B("Now add two k pi to the argument, before you take the root. The modulus is the fourth root of sixteen, which is two. The argument is two pi over three plus two k pi, all over four.",
          [{math: R`z = 2e^{i(2\pi/3 + 2k\pi)/4} = 2e^{i(\pi/6 + k\pi/2)}`, id: 'w2'}, {draw: [{circle: [[0, 0], 2], color: 'muted', dashed: true}, {point: P(2, 30), color: 'yellow'}, {angle: [[1, 0], [0, 0], P(2, 30)], label: R`$\frac\pi6$`}]}], R`$z = 2e^{i(2\pi/3 + 2k\pi)/4} = 2e^{i(\pi/6 + k\pi/2)}$.`),
        B("k equals nought, one, two and three give arguments pi over six, two pi over three, seven pi over six and five pi over three. The last two come back into range as minus five pi over six and minus pi over three.",
          [{math: R`\arg z = \tfrac\pi6,\ \tfrac{2\pi}3,\ -\tfrac{5\pi}6,\ -\tfrac\pi3`, id: 'w3'}, {draw: [{point: P(2, 120), color: 'yellow'}, {point: P(2, 210), color: 'yellow'}, {point: P(2, 300), color: 'yellow'}]}], R`$\arg z = \frac\pi6, \frac{2\pi}3, -\frac{5\pi}6, -\frac\pi3$.`),
        B("So the roots are root three plus i, minus one plus root three i, minus root three minus i, and one minus root three i. And see: they're the corners of a square, a quarter turn apart.",
          [{math: R`z = \pm(\sqrt3 + i),\ \pm(-1 + \sqrt3\,i)`, id: 'w4'}, {box: 'w4'},
            {draw: [{circle: [[0, 0], 2], color: 'muted', dashed: true}, {poly: [P(2, 30), P(2, 120), P(2, 210), P(2, 300)], color: 'yellow'}, {point: P(2, 30), label: R`$\sqrt3 + i$`, anchor: 'e'}, {point: P(2, 120), label: R`$-1 + \sqrt3 i$`, anchor: 'nw'}, {point: P(2, 210), label: R`$-\sqrt3 - i$`, anchor: 'sw'}, {point: P(2, 300), label: R`$1 - \sqrt3 i$`, anchor: 'se'}]}],
          R`$z = \sqrt3 + i,\ -1 + \sqrt3\,i,\ -\sqrt3 - i,\ 1 - \sqrt3\,i$.`, 1.4),
        B("Your turn. Solve z cubed equals minus twenty-seven.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: solve $z^3 = -27$.`, seconds: 30}, {draw: [{vector: [[0, 0], [-3.4, 0]], color: 'blue', dashed: true}, {label: [-3.4, 0.2], text: R`towards $-27$`, anchor: 'ne', color: 'blue'}]}], R`Solve $z^3 = -27$.`),
        B("Minus twenty-seven is twenty-seven e to the i pi. The roots have modulus three, and arguments pi over three, pi, and minus pi over three. So z is minus three, or three halves plus or minus three root three over two i.",
          [{answer: R`$z = -3,\ \tfrac32 \pm \tfrac{3\sqrt3}{2}i$`}, {draw: [{circle: [[0, 0], 3], color: 'muted', dashed: true}, {poly: [P(3, 60), [-3, 0], P(3, -60)], color: 'yellow'}, {point: P(3, 60), label: R`$\frac32 + \frac{3\sqrt3}2 i$`, anchor: 'e'}, {point: [-3, 0], label: '$-3$', anchor: 'sw'}, {point: P(3, -60), label: R`$\frac32 - \frac{3\sqrt3}2 i$`, anchor: 'e'}]}], R`$z = 3e^{i\pi/3}, -3, 3e^{-i\pi/3}$: $z = -3$ or $\frac32 \pm \frac{3\sqrt3}2i$.`, 1.4),
        B("Here's the slip. Dividing the argument by n first, and then adding two pi each time. That just gives the same root again and again. Add two k pi first, then divide, so the roots are two pi over n apart.",
          [{math: R`\arg z = \tfrac{\pi}{6} + 2k\pi`, id: 'bad'}, {strike: 'bad'}, {math: R`\arg z = \tfrac{\pi}{6} + \tfrac{2k\pi}{4}`, id: 'ok'}, {clear: 'figure'},
            {draw: [{circle: [[0, 0], 2], color: 'muted', dashed: true}, {point: P(2, 30), color: 'pink', label: R`one point`, anchor: 'ne'}, {point: P(2, 120), color: 'green'}, {point: P(2, 210), color: 'green'}, {point: P(2, 300), color: 'green', label: R`$\frac{2\pi}4$ apart`, anchor: 'se'}]}],
          R`Not $\frac\pi6 + 2k\pi$: the roots are $\frac{2\pi}{4}$ apart.`),
        B("So the line to keep: there are n distinct n th roots, on a circle, two pi over n apart. Find one, then keep turning.",
          [{text: 'There are $n$ roots, equally spaced, $\\frac{2\\pi}{n}$ apart. Find one, then keep turning.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 7 */
    {part: 'Regular polygons', k: [9], layout: 'split', figure: {view: [-3.8, 3.8, -3.8, 3.8], axes: true, equal: true},
      beats: [
        B("Last part. Roots of unity are perfect for geometry. Multiplying by omega, e to the two pi i over n, keeps the modulus the same and turns through two pi over n about the origin.",
          [{title: 'Regular polygons'}, {math: R`\omega = e^{2\pi i/n}: \text{ a turn of } \tfrac{2\pi}n`, id: 'om'}, {draw: [{vector: [[0, 0], P(2.6, 20)], color: 'blue', label: '$z_1$', anchor: 'e', id: 'h0'}, {vector: [[0, 0], P(2.6, 80)], color: 'orange', label: R`$z_1\omega$`, anchor: 'ne', id: 'h1'}, {arc: [[0, 0], 0.8, 20, 80], color: 'yellow', label: R`$\frac{2\pi}6$`, anchor: 'ne', id: 'h2'}]}], R`$\omega = e^{2\pi i/n}$ is a turn of $\frac{2\pi}n$.`),
        B("So if you know one corner of a regular polygon centred at the origin, you know them all. Just keep multiplying by omega.",
          [{math: R`z_1,\ z_1\omega,\ z_1\omega^2,\ \ldots,\ z_1\omega^{n-1}`, id: 'vs'}, {draw: [{poly: [0, 1, 2, 3, 4, 5].map(function (k) { return P(2.6, 20 + 60 * k); }), color: 'muted', id: 'hx'}]}]),
        B("Let's try it. A square is centred at the origin, and one corner is three plus i. Find the others.",
          [{clear: 'all'}, {title: 'Example'}, {text: R`A square centred at $O$ has a vertex at $3 + i$. Find the others.`, id: 'q'},
            {draw: [{point: [3, 1], label: '$3 + i$'}, {vector: [[0, 0], [3, 1]], id: 'arm', color: 'orange'}]}],
          R`A square centred at $O$ has a vertex at $3 + i$. Find the others.`),
        B("For a square, omega is e to the i pi over two, which is just i. So multiply by i.",
          [{math: R`\omega = e^{i\pi/2} = i`, id: 'w1'}, {draw: {angle: [[1, 0], [0, 0], [0, 1]], right: true, label: R`$\frac\pi2$`, anchor: 'ne'}}]),
        B("Three plus i, times i, is three i plus i squared, which is minus one plus three i. A quarter turn.",
          [{math: R`(3 + i)i = -1 + 3i`, id: 'w2'}, {animate: {id: 'arm', to: {vector: [[0, 0], [-1, 3]]}, dur: 1.2}}, {draw: {point: [-1, 3], label: '$-1 + 3i$'}, at: 1.4}]),
        B("Times i again is minus three minus i. And once more, one minus three i.",
          [{math: R`-3 - i, \quad 1 - 3i`, id: 'w3'}, {animate: {id: 'arm', to: {vector: [[0, 0], [-3, -1]]}, dur: 1.2}}, {draw: {point: [-3, -1], label: '$-3 - i$'}, at: 1.4},
            {animate: {id: 'arm', to: {vector: [[0, 0], [1, -3]]}, dur: 1.2}, at: 2.4}, {draw: [{point: [1, -3], label: '$1 - 3i$'}, {poly: [[3, 1], [-1, 3], [-3, -1], [1, -3]], color: 'yellow'}], at: 3.8}]),
        B("So the corners are three plus i, minus one plus three i, minus three minus i, and one minus three i.",
          [{box: 'w3'}], null, 1.4),
        B("What if the centre isn't the origin? Then move the centre to the origin, turn, and move back. Each corner is c, plus z one minus c, times omega to the k.",
          [{clear: 'all'}, {math: R`z = c + (z_1 - c)\,\omega^k`, id: 'off'}, {box: 'off'}, {draw: [{point: [1, 1], label: '$c$', color: 'white', anchor: 'sw'}, {point: [3, 2], label: '$z_1$', anchor: 'e'}, {vector: [[1, 1], [3, 2]], color: 'muted', dashed: true, label: R`$z_1 - c$`, labelAt: 0.5, anchor: 's'}]}], R`$z = c + (z_1 - c)\omega^k$.`, 1.2),
        B("For example, a square centred at one plus i, with a corner at three plus two i. Take off the centre: two plus i. Turn by i: minus one plus two i. Add the centre back: three i.",
          [{math: R`c = 1 + i: \ (2 + i)i = -1 + 2i \ \Rightarrow \ 3i`, id: 'e1'},
            {draw: [{point: [1, 1], label: '$c$', color: 'white'}, {point: [3, 2], label: '$3 + 2i$'}, {vector: [[1, 1], [3, 2]], id: 'arm2', color: 'orange'}]},
            {animate: {id: 'arm2', to: {vector: [[1, 1], [0, 3]]}, dur: 1.2}, at: 2.5}, {draw: {point: [0, 3], label: '$3i$'}, at: 3.8}],
          R`$c = 1 + i$: $(2 + i)i = -1 + 2i$, so the next vertex is $3i$.`),
        B("Keep going, and the other corners are minus one, and two minus i. So the square is three plus two i, three i, minus one, two minus i.",
          [{math: R`3 + 2i,\ 3i,\ -1,\ 2 - i`, id: 'e2'}, {draw: [{point: [-1, 0], label: '$-1$'}, {point: [2, -1], label: '$2 - i$'}, {poly: [[3, 2], [0, 3], [-1, 0], [2, -1]], color: 'yellow'}]}],
          R`The vertices are $3 + 2i$, $3i$, $-1$, $2 - i$.`, 1.2),
        B("Here's another way to see it. The corners are exactly the solutions of z minus c, to the n, equals z one minus c, to the n. They're n th roots, shifted to the centre.",
          [{math: R`(z - c)^n = (z_1 - c)^n`, id: 'eq'}], R`The vertices solve $(z - c)^n = (z_1 - c)^n$.`),
        B("Your turn. An equilateral triangle is centred at the origin, and one corner is four i. Find the other two corners.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: an equilateral triangle centred at $O$ has a vertex at $4i$. Find the others.`, seconds: 35}, {draw: [{vector: [[0, 0], [0, 3.6]], color: 'orange', dashed: true}, {label: [0.15, 3.5], text: R`$4i$ (just above)`, anchor: 'e'}]}],
          R`An equilateral triangle centred at $O$ has a vertex at $4i$. Find the other two.`),
        B("Multiply four i by e to the plus and minus two pi i over three, which are minus a half plus or minus root three over two i. You get minus two root three minus two i, and two root three minus two i.",
          [{answer: R`$-2\sqrt3 - 2i$ and $2\sqrt3 - 2i$`}, {draw: [{poly: [[0, 4], [-2 * r3, -2], [2 * r3, -2]], color: 'yellow'}, {point: [-2 * r3, -2], label: R`$-2\sqrt3 - 2i$`, anchor: 's'}, {point: [2 * r3, -2], label: R`$2\sqrt3 - 2i$`, anchor: 's'}]}],
          R`$4i\,e^{\pm 2\pi i/3} = -2\sqrt3 - 2i$ and $2\sqrt3 - 2i$.`, 1.4),
        B("Here's the slip. With the centre at one plus i, turning the corner itself about the origin. Three plus two i, times i, is minus two plus three i. That's not a corner of this square.",
          [{math: R`(3 + 2i)i = -2 + 3i`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
            {draw: [{poly: [[3, 2], [0, 3], [-1, 0], [2, -1]], color: 'green'}, {point: [1, 1], label: '$c$', color: 'white', anchor: 'e'}, {point: [3, 2], label: '$3 + 2i$', anchor: 'n'}, {vector: [[0, 0], [-2, 3]], color: 'pink', dashed: true}, {point: [-2, 3], color: 'pink', label: R`$-2 + 3i$, off the square`, anchor: 'n'}]}], R`Not $(3 + 2i)i$: turn about the centre, not the origin.`),
        B("So the line to keep: to turn about the centre, take the centre off, multiply by omega, and put it back.",
          [{text: R`Corners: $c + (z_1 - c)\omega^k$, with $\omega = e^{2\pi i/n}$.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]}
  ]};
})();
