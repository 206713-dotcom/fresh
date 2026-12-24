/* Elements lecture: Complex numbers (Pearson Edexcel 9FM0, Further Pure 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp2-complex",
 "viz": [
  "argand",
  {
   "circ": [
    -3,
    0,
    2
   ],
   "z": [
    [
     1,
     0,
     "1"
    ],
    [
     -2,
     0,
     "−2"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "argand",
   {
    "circ": [
     0,
     0,
     2
    ],
    "z": [
     [
      0,
      2,
      "z"
     ]
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "x-1"
    ],
    "x": [
     -1,
     5
    ],
    "y": [
     -1.5,
     3
    ],
    "sx": 1,
    "sy": 1,
    "vl": [
     1,
     3
    ],
    "shade": [
     0,
     1,
     3
    ]
   }
  ],
  "4": [
   "argand",
   {
    "z": [
     [
      1.2,
      0.9,
      "z"
     ],
     [
      0.63,
      2.16,
      "z²"
     ]
    ]
   }
  ],
  "5": [
   "argand",
   {
    "z": [
     [
      1.5,
      1,
      "z"
     ],
     [
      0.46,
      -0.31,
      "1/z"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to draw pictures in the Argand diagram, and then bend them. And by the end, you'll be able to describe tricky loci and regions, and find what happens to a circle or a line when you transform the whole complex plane. Here's the surprise waiting for you. A transformation like w equals one over z takes straight lines and turns them into circles. It's the same maths that aerospace engineers once used to turn a simple circle into the shape of an aircraft wing.",
 "ideas": [
  "Let's start with the locus where the argument of z minus a, over z minus b, equals theta. That's the angle at z between the lines to a and to b. And from circle theorems, angles in the same segment are equal. So z moves round an arc of a circle through a and b. Have a look: when theta is a right angle, it's a semicircle, from the angle in a semicircle. The end points a and b aren't included, because the argument isn't defined there.",
  "Now the modulus of z minus a equals k times the modulus of z minus b. If k is one, z is the same distance from a and b, so it's the perpendicular bisector. But if k isn't one, it's a circle. To find it, write z as x plus i y, square both sides, and complete the square. It's called a circle of Apollonius, after a Greek geometer who studied it.",
  "Regions are just inequalities. The argument of z minus z one, between alpha and beta, is the wedge between two half-lines starting at z one. And p up to the real part of z, up to q, is a vertical strip. Have a look at the shading: the overlap of a wedge and a strip makes a triangle. And always say whether the edges are included. A strict inequality means a dashed edge.",
  "Now transformations. A function w equals f of z sends each point in the z plane to a point in the w plane. So how do you find the image of a locus? Make z the subject, in terms of w. Then substitute into the equation of the locus, and write w as u plus i v. Tidy up, and you've got the locus in the w plane.",
  "Here's a nice one: w equals z squared. Squaring squares the modulus and doubles the argument. Have a look: z is turned round twice as far, and pushed further out. So the circle with radius r maps to a circle with radius r squared. For a line, though, write z as x plus i y, and find the real and imaginary parts of w. Then eliminate the parameter.",
  "What about w equals one over z? It's a remarkable transformation. It turns the modulus upside down, and reflects the argument in the real axis. And here's the twist: it maps circles and lines to circles and lines, but not always to the same kind. A line that doesn't pass through the origin becomes a circle that does.",
  "The general version is w equals a z plus b, over c z plus d. To find an image, make z the subject: z equals b minus d w, over c w minus a. Then substitute into the locus. If the locus is a modulus, split the fraction into two moduli, so you get a circle of Apollonius in the w plane. These transformations always send circles and lines to circles and lines."
 ],
 "trap": "For arg loci, the end points are never included: at z equals a or z equals b, the argument isn't defined.",
 "examples": [
  {
   "q": "$R$ is the region where $0 \\le \\arg(z - 1) \\le \\dfrac\\pi4$ and $1 \\le \\text{Re}(z) \\le 3$. Find the area of $R$.",
   "steps": [
    "\\arg(z - 1) = 0: \\text{ the half-line from } 1 \\text{ along the real axis}",
    "\\arg(z - 1) = \\tfrac\\pi4: \\text{ the half-line } y = x - 1,\\ x > 1",
    "\\text{With } 1 \\le x \\le 3: \\text{ the triangle } 1,\\ 3,\\ 3 + 2i",
    "\\text{Area} = \\tfrac12 \\times 2 \\times 2 = 2"
   ],
   "a": "2",
   "say": [
    "Argument nought is the half-line going right from one.",
    "Argument pi over four is the half-line at forty five degrees from one.",
    "The strip cuts the wedge off at the real part three, leaving a triangle.",
    "Its base and height are both two, so the area is two."
   ]
  },
  {
   "q": "Find the image of $|z| = 1$ under $w = \\dfrac{z + 1}{z - 2}$.",
   "steps": [
    "w(z - 2) = z + 1 \\Rightarrow z = \\dfrac{2w + 1}{w - 1}",
    "|z| = 1 \\Rightarrow |2w + 1| = |w - 1|",
    "(2u + 1)^2 + 4v^2 = (u - 1)^2 + v^2 \\Rightarrow 3u^2 + 6u + 3v^2 = 0",
    "(u + 1)^2 + v^2 = 1"
   ],
   "a": "\\text{the circle centre } -1 \\text{, radius } 1",
   "say": [
    "Make z the subject.",
    "The modulus of a fraction is the modulus of the top over the modulus of the bottom.",
    "Write w as u plus i v, square both sides, and simplify.",
    "Complete the square: a circle with centre minus one and radius one."
   ]
  },
  {
   "q": "Find the image of the line $\\text{Re}(z) = 1$ under $w = z^2$.",
   "steps": [
    "z = 1 + iy: \\ w = 1 - y^2 + 2iy",
    "u = 1 - y^2,\\quad v = 2y",
    "y = \\tfrac v2 \\Rightarrow u = 1 - \\tfrac{v^2}{4}"
   ],
   "a": "\\text{the parabola } v^2 = 4(1 - u)",
   "say": [
    "Write z as one plus i y, and square it.",
    "Read off the real and imaginary parts.",
    "Eliminate y: the image is a parabola."
   ]
  },
  {
   "q": "Show that $|z - 1| = 2|z + 2|$ is a circle, and find its centre and radius.",
   "steps": [
    "(x - 1)^2 + y^2 = 4\\left[(x + 2)^2 + y^2\\right]",
    "3x^2 + 18x + 3y^2 + 15 = 0 \\Rightarrow x^2 + 6x + y^2 + 5 = 0",
    "(x + 3)^2 + y^2 = 4 \\text{: centre } -3 \\text{, radius } 2"
   ],
   "a": "\\text{centre } -3,\\ r = 2"
  },
  {
   "q": "Describe the locus $\\arg\\left(\\dfrac{z - 2}{z + 2}\\right) = \\dfrac\\pi2$.",
   "steps": [
    "\\text{The angle at } z \\text{ between the lines to } 2 \\text{ and } -2 \\text{ is } \\tfrac\\pi2",
    "\\text{An angle in a semicircle, so } z \\text{ lies on } |z| = 2",
    "\\text{The upper semicircle, without the points } \\pm 2"
   ],
   "a": "\\text{the upper half of } |z| = 2"
  },
  {
   "q": "Find the image of the line $\\text{Re}(z) = 1$ under $w = \\dfrac1z$.",
   "steps": [
    "z = \\dfrac1w = \\dfrac{u - iv}{u^2 + v^2}",
    "\\text{Re}(z) = 1 \\Rightarrow \\dfrac{u}{u^2 + v^2} = 1 \\Rightarrow u^2 + v^2 = u",
    "\\left(u - \\tfrac12\\right)^2 + v^2 = \\tfrac14"
   ],
   "a": "\\text{a circle, centre } \\tfrac12 \\text{, radius } \\tfrac12"
  }
 ]
});
/* The video, by hand: short parts, one syllabus point each */
(function () {
  const R = String.raw;
  const r3 = (x) => +x.toFixed(3);
  /* a point on the arc |z - i| = root 2 at angle phi (degrees) */
  const onArc = (deg) => { const t = deg * Math.PI / 180; return [r3(Math.SQRT2 * Math.cos(t)), r3(1 + Math.SQRT2 * Math.sin(t))]; };
  /* move along a curve in short steps, so a point stays on it: f(deg) gives the animations for one step */
  const along = (from, to, dur, f) => { const n = 6, out = []; for (let k = 1; k <= n; k++) f(from + (to - from) * k / n, dur / n).forEach((a) => out.push({...a, at: 0.3 + (k - 1) * dur / n})); return out; };
  const arcStep = (deg, dur) => { const z = onArc(deg); return [{animate: {id: 'z', to: {point: z}, dur}}, {animate: {id: 'za', to: {seg: [[1, 0], z]}, dur}}, {animate: {id: 'zb', to: {seg: [[-1, 0], z]}, dur}}, {animate: {id: 'ang', to: {angle: [[1, 0], z, [-1, 0]]}, dur}}]; };
  const arcTo = (from, to, dur) => along(from, to, dur, arcStep);
  /* a point on |z + 1| = 2, with its distances to 0 and 3 */
  const onAp = (deg) => { const t = deg * Math.PI / 180; return [r3(-1 + 2 * Math.cos(t)), r3(2 * Math.sin(t))]; };
  const apStep = (deg, dur) => { const z = onAp(deg); return [{animate: {id: 'p', to: {point: z}, dur}}, {animate: {id: 'd0', to: {seg: [[0, 0], z]}, dur}}, {animate: {id: 'd3', to: {seg: [[3, 0], z]}, dur}}]; };
  const apTo = (from, to, dur) => along(from, to, dur, apStep);
  /* w = 1/z for z on |z - 1| = 1 */
  const zc = (deg) => { const t = deg * Math.PI / 180; return [r3(1 + Math.cos(t)), r3(Math.sin(t))]; };
  const inv = ([x, y]) => { const m = x * x + y * y; return [r3(x / m), r3(-y / m)]; };
  /* the image under 1/z of the circle with centre (a, b) and radius r, when it misses 0: [centre, radius] */
  const inv2 = (a, b, r) => { const m = a * a + b * b - r * r; return [[r3(a / m), r3(-b / m)], r3(r / Math.abs(m))]; };
  const invTo = (from, to, dur) => along(from, to, dur, (deg, d) => [{animate: {id: 'zz', to: {point: zc(deg)}, dur: d}}, {animate: {id: 'ww', to: {point: inv(zc(deg))}, dur: d}}]);

  EL.lec.specs['fp2-complex'].video = { asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    { part: 'Arcs: the argument of a quotient', k: [0], layout: 'split',
      figure: { view: [-2.4, 2.4, -0.9, 2.9], axes: true, equal: true },
      beats: [
        { say: "So today, we're going to draw sets of complex numbers, and then bend the whole plane with a function. And by the end, you'll be able to sketch arcs, circles and regions in the Argand diagram, and find where a transformation sends them.",
          do: [{title: 'Loci and transformations'}, {draw: [{arc: [[0, 1], 1.414, -45, 225], id: 'pv1', color: 'orange'}, {circle: [[1.6, 2.2], 0.35], id: 'pv2', color: 'blue'}], at: 3},
            {animate: {id: 'pv2', to: {circle: [[-1.6, 2.2], 0.5]}, dur: 2}, at: 6}] },
        { say: "You already know that arg of z minus a equals theta is a half line from a. Now let's make it harder. What points z satisfy arg of z minus one over z plus one equals pi by four?",
          t: R`Which $z$ satisfy $\arg\left(\dfrac{z - 1}{z + 1}\right) = \dfrac{\pi}{4}$?`,
          do: [{fade: 'pv1', at: 0}, {fade: 'pv2', at: 0}, {math: R`\arg\left(\frac{z - 1}{z + 1}\right) = \frac{\pi}{4}`, id: 'q0'}, {draw: [{point: [1, 0], id: 'A', label: '$1$'}, {point: [-1, 0], id: 'B', label: '$-1$'}]}] },
        { say: "Here's the key. The argument of a quotient is the difference of the arguments. So it's arg of z minus one, take away arg of z plus one.",
          t: R`$\arg\left(\frac{z - 1}{z + 1}\right) = \arg(z - 1) - \arg(z + 1)$`,
          do: [{math: R`= \arg(z - 1) - \arg(z + 1)`, id: 'q1'}] },
        { say: "And that difference is the angle at z between the lines to minus one and to one. So we want every point where the segment from minus one to one looks forty five degrees wide.",
          do: [{draw: [{point: onArc(90), id: 'z', color: 'pink', label: '$z$'}, {seg: [[1, 0], onArc(90)], id: 'za', color: 'green'}, {seg: [[-1, 0], onArc(90)], id: 'zb', color: 'blue'}, {angle: [[1, 0], onArc(90), [-1, 0]], id: 'ang', label: R`$\frac\pi4$`}]}] },
        { say: "Remember the circle theorem: angles in the same segment are equal. So slide z along an arc of a circle through minus one and one, and the angle stays the same.",
          do: [{draw: {arc: [[0, 1], 1.414, -45, 225], id: 'arc', color: 'orange'}}, ...arcTo(90, 160, 2.4)], pause: 0.6 },
        { say: "Watch it from the other side too. Still pi by four.", do: arcTo(160, 30, 3), pause: 0.6 },
        { say: "So the locus is an arc of a circle through a and b. Not the whole circle, though. Below the real axis, the angle is measured the other way round, and it comes out as minus three pi by four.",
          do: [{text: R`$\arg\left(\frac{z - a}{z - b}\right) = \theta$: an arc through $a$ and $b$`, id: 'k1', tone: 'good'}, {box: 'k1'}], pause: 1.2 },
        { say: "And the end points, one and minus one, aren't included. At z equals one, z minus one is zero, which has no argument. At minus one, we'd divide by zero.",
          do: [{draw: [{circle: [[1, 0], 0.07], id: 'e1', color: 'white'}, {circle: [[-1, 0], 0.07], id: 'e2', color: 'white'}]}, {text: 'End points excluded', tone: 'muted'}] },
        { say: "Now let's find the circle exactly. The angle at the circumference is pi by four, so the angle at the centre is pi by two. The chord from minus one to one has length two.",
          do: [{clear: 'board'}, {title: 'Example'}, {draw: [{seg: [[1, 0], [0, 1]], id: 'c1', color: 'yellow', dashed: true}, {seg: [[-1, 0], [0, 1]], id: 'c2', color: 'yellow', dashed: true}, {point: [0, 1], id: 'C', label: '$i$'}]}, {text: R`Centre angle $= 2 \times \frac{\pi}{4} = \frac{\pi}{2}$`, id: 'x1'}] },
        { say: "A right angle at the centre, with two radii and a chord of two. So the radius is two over root two, which is root two, and the centre is at i.",
          t: R`$r\sqrt2 = 2$, so $r = \sqrt2$; centre $i$.`, do: [{math: R`r\sqrt2 = 2 \;\Rightarrow\; r = \sqrt2, \ \text{centre } i`, id: 'x2'}] },
        { say: "So the locus is the arc of the circle, mod z minus i equals root two, above the real axis, without the end points.",
          t: R`The arc of $|z - i| = \sqrt2$ with $\text{Im}(z) > 0$.`,
          do: [{math: R`|z - i| = \sqrt2, \ \text{Im}(z) > 0`, id: 'x3'}, {box: 'x3'}], pause: 1.4 },
        { say: "Your turn. Describe the locus of arg of z minus two over z plus two equals pi by two.",
          t: R`Your turn: the locus $\arg\left(\dfrac{z - 2}{z + 2}\right) = \dfrac{\pi}{2}$.`,
          do: [{clear: 'board'}, {try: R`Pause the video and try: describe $\arg\left(\dfrac{z - 2}{z + 2}\right) = \dfrac{\pi}{2}$.`, seconds: 35}] },
        { say: "A right angle in a semicircle. So it's the half of the circle with diameter from minus two to two above the real axis: mod z equals two, with positive imaginary part, and without plus or minus two.",
          t: R`The upper half of $|z| = 2$, excluding $\pm 2$.`, do: [{answer: R`$|z| = 2$ with $\text{Im}(z) > 0$`}], pause: 1.4 },
        { say: "The trap is drawing the whole circle. The argument picks out one arc only. Check a point to see which side.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {text: 'The whole circle', id: 'bad'}, {strike: 'bad'}, {text: 'One arc, end points excluded: test a point', tone: 'good'}] },
        { say: "So the line to keep. Arg of z minus a over z minus b equals theta is an arc through a and b, where the chord from b to a subtends the angle theta, without its end points.",
          do: [{text: R`$\arg\frac{z - a}{z - b} = \theta$: an arc through $a$, $b$ subtending $\theta$; end points excluded.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 2 */
    { part: 'Circles of Apollonius', k: [1], layout: 'split',
      figure: { view: [-3.5, 4, -2.6, 2.6], axes: true, equal: true },
      beats: [
        { say: "If z is the same distance from two points, the locus is the perpendicular bisector. But what if z is twice as far from one as from the other?",
          t: R`$|z - a| = |z - b|$ is a perpendicular bisector. What about $|z - a| = 2|z - b|$?`,
          do: [{title: 'Circles of Apollonius'}, {draw: [{point: [0, 0], id: 'O', label: '$0$'}, {point: [3, 0], id: 'T', label: '$3$'}, {line: [[1.5, 0], [1.5, 1]], id: 'pb', color: 'muted', dashed: true}]}] },
        { say: "Take the locus mod z minus three equals two mod z. The distance to three is twice the distance to nought.",
          t: R`$|z - 3| = 2|z|$`, do: [{math: R`|z - 3| = 2|z|`, id: 'q'}] },
        { say: "Write z as x plus i y, and square both sides to clear the square roots.", t: R`$(x - 3)^2 + y^2 = 4(x^2 + y^2)$`,
          do: [{math: R`(x - 3)^2 + y^2 = 4(x^2 + y^2)`, id: 's1'}] },
        { say: "Expand and collect everything on one side. Three x squared plus three y squared plus six x minus nine equals zero.",
          t: R`$3x^2 + 3y^2 + 6x - 9 = 0$`, do: [{replace: 's1', math: R`3x^2 + 3y^2 + 6x - 9 = 0`}] },
        { say: "Divide by three, and complete the square. x plus one, all squared, plus y squared, equals four.", t: R`$(x + 1)^2 + y^2 = 4$`,
          do: [{replace: 's1', math: R`(x + 1)^2 + y^2 = 4`}, {box: 's1'}], pause: 1.2 },
        { say: "A circle, centre minus one, radius two.", do: [{draw: [{circle: [[-1, 0], 2], id: 'ap', color: 'orange'}, {point: onAp(60), id: 'p', color: 'pink', label: '$z$'}, {seg: [[0, 0], onAp(60)], id: 'd0', color: 'blue'}, {seg: [[3, 0], onAp(60)], id: 'd3', color: 'green'}]}] },
        { say: "Move z around it. The green distance is always exactly twice the blue one.", do: apTo(60, 170, 2.4), pause: 0.4 },
        { say: "Check two easy points. At one, the distances are two and one. At minus three, they're six and three. Twice, both times.",
          t: R`$z = 1$: $2 = 2 \times 1$. $\ z = -3$: $6 = 2 \times 3$.`, do: [...apTo(170, 360, 1.8), {math: R`z = 1: \ 2 = 2(1); \quad z = -3: \ 6 = 2(3)`, id: 'ck'}] },
        { say: "So why a circle every time? When k isn't one, squaring gives x squared and y squared with the same coefficient on both sides, and different coefficients overall. They don't cancel, so you always get a circle. When k is one, they cancel and leave a straight line.",
          do: [{clear: 'board'}, {math: R`|z - a| = k|z - b|, \ k \ne 1: \text{ a circle}`, id: 'k'}, {box: 'k'}], pause: 1.4 },
        { say: "Notice the circle surrounds the point it's closer to. Here z is closer to nought, so nought is inside.",
          do: [{text: 'The circle encloses the point $z$ stays nearer to', tone: 'muted'}, {highlight: 'ap'}, {draw: [{label: [-0.2, -0.6], text: '$0$ inside', color: 'blue', id: 'in0'}, {label: [3, -0.6], text: '$3$ outside', color: 'green', id: 'out3'}], at: 3}] },
        { say: "Your turn. Find the centre and radius of the locus mod z plus one equals three mod z minus one.",
          t: R`Your turn: $|z + 1| = 3|z - 1|$.`, do: [{clear: 'board'}, {try: R`Pause the video and try: the centre and radius of $|z + 1| = 3|z - 1|$.`, seconds: 45}] },
        { say: "Square: x plus one squared plus y squared equals nine lots of x minus one squared plus y squared. That simplifies to x squared plus y squared minus two and a half x plus one equals zero. So the centre is one and a quarter, and the radius is three quarters.",
          t: R`$x^2 + y^2 - \frac52x + 1 = 0$: centre $\frac54$, radius $\frac34$.`, do: [{answer: R`Centre $\tfrac54$, radius $\tfrac34$`}], pause: 1.4 },
        { say: "The slip: squaring only the modulus on one side, or forgetting to square the k. The three becomes nine.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`(x + 1)^2 + y^2 = 3\left[(x - 1)^2 + y^2\right]`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the line to keep. Mod z minus a equals k mod z minus b, with k not one, is a circle. Square, collect, and complete the square.",
          do: [{text: R`$|z - a| = k|z - b|$, $k \ne 1$: a circle. Square, collect, complete the square.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 3 */
    { part: 'Regions', k: [2], layout: 'split',
      figure: { view: [-0.6, 5.4, -0.8, 4], axes: true, equal: true },
      beats: [
        { say: "Swap the equals sign for inequalities, and a locus becomes a region. Let's shade the set where nought is at most arg of z minus one, which is at most pi by four, and the real part is between one and four.",
          t: R`Shade $0 \le \arg(z - 1) \le \frac{\pi}{4}$ and $1 \le \text{Re}(z) \le 4$.`,
          do: [{title: 'Regions'}, {math: R`0 \le \arg(z - 1) \le \tfrac{\pi}{4}, \quad 1 \le \text{Re}(z) \le 4`, id: 'q'}] },
        { say: "Arg of z minus one equals nought is the half line from one, pointing right. And equals pi by four is the half line from one, going up at forty five degrees.",
          do: [{draw: [{seg: [[1, 0], [5.2, 0]], id: 'h1', color: 'blue'}, {seg: [[1, 0], [4.8, 3.8]], id: 'h2', color: 'blue'}, {point: [1, 0], id: 'one', label: '$1$'}]}] },
        { say: "Between them is a wedge. Each point in it sees one at an angle from nought to pi by four.", do: [{draw: {poly: [[1, 0], [5.2, 0], [5.2, 4.2], [1, 0]], id: 'wedge', fill: true, color: 'blue'}}] },
        { say: "The real part between one and four is a vertical strip. Where they overlap is a triangle, with corners one, four, and four plus three i.",
          do: [{draw: [{line: [[4, 0], [4, 1]], id: 'x4', color: 'green'}, {poly: [[1, 0], [4, 0], [4, 3]], id: 'reg', fill: true, color: 'green'}]}] },
        { say: "Now the edges. These inequalities allow equality, so the edges are included, drawn solid. A strict inequality would make an edge dashed.",
          do: [{text: 'Less than or equal: solid edge. Strictly less: dashed.', tone: 'good'},
            {draw: [{seg: [[1, 0], [4, 0]], id: 'ed1', color: 'white'}, {seg: [[4, 0], [4, 3]], id: 'ed2', color: 'white'}, {seg: [[1, 0], [4, 3]], id: 'ed3', color: 'white'}, {label: [2.6, -0.45], text: R`$\le$: solid, included`, id: 'edl'}], at: 0.5},
            {draw: [{seg: [[0, 3.6], [1, 3.6]], id: 'eds', color: 'muted', dashed: true}, {label: [1.15, 3.6], text: R`$<$: dashed`, anchor: 'e', color: 'muted', id: 'edsl'}], at: 5}] },
        { say: "But here's a subtle one. The point one itself isn't in the region. z minus one is nought there, and nought has no argument.",
          do: [{draw: {circle: [[1, 0], 0.08], id: 'hole', color: 'white'}}, {text: R`$z = 1$ is excluded: $\arg 0$ is undefined`, tone: 'muted'}] },
        { say: "Exam questions often ask for the area. This triangle has base three and height three, so the area is four and a half.",
          t: R`Area $= \frac12 \times 3 \times 3 = 4.5$`, do: [{math: R`\text{Area} = \tfrac12 \times 3 \times 3 = 4.5`, id: 'ar'}, {box: 'ar'}], pause: 1.4 },
        { say: "Your turn. Find the area of the region where mod z is at most two, and arg z is between pi by two and pi.",
          t: R`Your turn: the area of $|z| \le 2$, $\frac{\pi}{2} \le \arg z \le \pi$.`,
          do: [{clear: 'board'}, {try: R`Pause the video and try: the area of the region $|z| \le 2$, $\tfrac{\pi}{2} \le \arg z \le \pi$.`, seconds: 30}] },
        { say: "It's a quarter of the disc of radius two, in the second quadrant. A quarter of four pi is pi.", t: R`$\frac14\pi(2)^2 = \pi$`,
          do: [{answer: R`$\tfrac14 \times \pi \times 2^2 = \pi$`}], pause: 1.4 },
        { say: "The slip: shading the wrong side, or the whole line through one instead of the half line. Arg always gives half lines, starting at the point.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {text: R`$\arg(z - 1) = \theta$ is a half line from $1$, not a whole line`, tone: 'accent'},
            {clear: 'figure'}, {draw: [{line: [[1, 0], [2, 1]], id: 'wl', color: 'pink', dashed: true}, {seg: [[1, 0], [4.6, 3.6]], id: 'wh', color: 'blue', label: R`$\arg(z - 1) = \tfrac{\pi}{4}$`, anchor: 'nw', labelAt: 0.6},
              {point: [1, 0], id: 'w1', label: '$1$', anchor: 'se'}, {label: [0.2, -0.55], text: 'not this part', color: 'pink', id: 'wlt'}]}] },
        { say: "So the line to keep. Inequalities in arg give a wedge between half lines; inequalities in the real or imaginary part give strips. Shade the overlap, and say which edges are included.",
          do: [{text: 'Arg: a wedge from the point. Re or Im: a strip. Solid for $\\le$, dashed for $<$.', id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 4 */
    { part: 'Transformations: the method', k: [3], layout: 'split',
      figure: { view: [-3.5, 3, -2.6, 2.6], axes: true, equal: true },
      beats: [
        { say: "Now a function of a complex variable, w equals f of z. It takes each point z of one plane and sends it to a point w in another. So what happens to a whole circle?",
          do: [{title: 'Transformations'}, {math: R`w = f(z)`, id: 'f'}] },
        { say: "Let's start simple: w equals two z minus one. And the circle mod z equals one.", t: R`$w = 2z - 1$; $|z| = 1$.`,
          do: [{math: R`w = 2z - 1, \quad |z| = 1`, id: 'q'}, {draw: {circle: [[0, 0], 1], id: 'cz', color: 'blue', label: R`$|z| = 1$`}}] },
        { say: "Here's the method. We know the condition on z, so write z in terms of w, and substitute. Two z is w plus one, so z is w plus one over two.",
          t: R`$z = \dfrac{w + 1}{2}$`, do: [{math: R`z = \frac{w + 1}{2}`, id: 's1'}] },
        { say: "Put that into mod z equals one. Mod of w plus one over two equals one, so mod w plus one equals two.",
          t: R`$\left|\dfrac{w + 1}{2}\right| = 1 \Rightarrow |w + 1| = 2$`, do: [{math: R`\left|\frac{w + 1}{2}\right| = 1 \;\Rightarrow\; |w + 1| = 2`, id: 's2'}, {box: 's2'}], pause: 1.2 },
        { say: "A circle, centre minus one, radius two. Watch: doubling stretches it, and taking one slides it left.",
          do: [{draw: {circle: [[0, 0], 1], id: 'cw', color: 'orange'}}, {animate: {id: 'cw', to: {circle: [[0, 0], 2]}, dur: 1.4}, at: 0.6}, {animate: {id: 'cw', to: {circle: [[-1, 0], 2]}, dur: 1.4}, at: 2.2}], pause: 0.6 },
        { say: "So why substitute that way round? Because the condition is about z. Every point w on the image comes from a z on the circle, so z in terms of w must satisfy it.",
          do: [{text: R`Make $z$ the subject, then put it into the locus of $z$`, tone: 'good', id: 'm'}, {box: 'm'}], pause: 1.2 },
        { say: "Example. Find the image of the line, real part of z equals one, under w equals i z plus two.",
          t: R`Image of $\text{Re}(z) = 1$ under $w = iz + 2$.`,
          do: [{clear: 'all'}, {title: 'Example'}, {math: R`w = iz + 2, \quad \text{Re}(z) = 1`, id: 'q2'}, {draw: {line: [[1, 0], [1, 1]], id: 'lz', color: 'blue', label: R`$\text{Re}(z) = 1$`}}] },
        { say: "Make z the subject. z is w minus two, over i, which is minus i times w minus two.", t: R`$z = \dfrac{w - 2}{i} = -i(w - 2)$`,
          do: [{math: R`z = \frac{w - 2}{i} = -i(w - 2)`, id: 'e1'}] },
        { say: "Now write w as u plus i v. Then z is minus i times u minus two plus i v. That's v, minus i times u minus two.",
          t: R`$z = -i(u - 2 + iv) = v - i(u - 2)$`, do: [{math: R`z = -i(u - 2 + iv) = v - i(u - 2)`, id: 'e2'}] },
        { say: "Its real part is v. So real part of z equals one becomes v equals one: the line, imaginary part of w equals one.",
          t: R`$\text{Re}(z) = v = 1$: the line $\text{Im}(w) = 1$.`,
          do: [{math: R`v = 1: \ \text{Im}(w) = 1`, id: 'e3'}, {box: 'e3'}, {draw: {line: [[1, 0], [1, 1]], id: 'lw', color: 'orange'}}, {animate: {id: 'lw', to: {line: [[0, 1], [1, 1]]}, dur: 1.6}, at: 1.2}], pause: 1.4 },
        { say: "And that makes sense. Multiplying by i turns the plane a quarter turn, so the vertical line becomes horizontal, and adding two slides it along it.",
          do: [{draw: {arc: [[0, 0], 1, 0, 90], id: 'qt', color: 'white', label: 'quarter turn', anchor: 'sw'}}, {draw: {vector: [[0.3, 1.4], [2.3, 1.4]], id: 'sl', color: 'green', label: '$+2$', anchor: 'n'}, at: 5.5}] },
        { say: "Your turn. Find the image of mod z minus one equals one under w equals three z plus two i.",
          t: R`Your turn: image of $|z - 1| = 1$ under $w = 3z + 2i$.`,
          do: [{clear: 'board'}, {try: R`Pause the video and try: the image of $|z - 1| = 1$ under $w = 3z + 2i$.`, seconds: 40}] },
        { say: "z is w minus two i over three. So mod of w minus two i over three, minus one, equals one. Multiply by three: mod w minus three minus two i equals three. A circle, centre three plus two i, radius three.",
          t: R`$|w - (3 + 2i)| = 3$`, do: [{answer: R`$|w - 3 - 2i| = 3$: centre $3 + 2i$, radius $3$`}], pause: 1.4 },
        { say: "The slip: substituting the wrong way, putting the formula for w into the locus of z. The locus is a fact about z, so it's z you replace.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`|w| = 1 \ \text{with } w = 2z - 1`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the line to keep. To find the image under w equals f of z, make z the subject, substitute into the locus of z, and simplify, writing w as u plus i v if you need to.",
          do: [{text: R`Make $z$ the subject, substitute into the locus of $z$, simplify (with $w = u + iv$ if needed).`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 5 */
    { part: 'The transformation w = z squared', k: [4], layout: 'split',
      figure: { view: [-2.2, 2.2, -2.4, 2.4], axes: true, equal: true },
      beats: [
        { say: "Now a curved transformation, w equals z squared. In modulus argument form, it's easy to see what it does.",
          t: R`$w = z^2$`, do: [{title: R`$w = z^2$`}, {math: R`z = re^{i\theta} \;\Rightarrow\; w = r^2e^{2i\theta}`, id: 'mod'}] },
        { say: "Squaring squares the modulus and doubles the argument. Mod w is mod z squared, and arg w is twice arg z.",
          t: R`$|w| = |z|^2$ and $\arg w = 2\arg z$`, do: [{math: R`|w| = |z|^2, \quad \arg w = 2\arg z`, id: 'm2'}, {box: 'm2'}], pause: 1.2 },
        { say: "So a ray from the origin at thirty degrees turns to sixty degrees.",
          do: [{draw: {seg: [[0, 0], [1.212, 0.7]], id: 'ray', color: 'blue', label: R`$30^\circ$`}}, {draw: {seg: [[0, 0], [1.212, 0.7]], id: 'ray2', color: 'orange'}}, {animate: {id: 'ray2', to: {seg: [[0, 0], [0.7, 1.212]]}, dur: 1.6}, at: 1}] },
        { say: "And the circle mod z equals one point two becomes the circle mod w equals one point four four.",
          t: R`$|z| = 1.2 \to |w| = 1.44$`, do: [{draw: [{circle: [[0, 0], 1.2], id: 'c1', color: 'blue'}, {circle: [[0, 0], 1.2], id: 'c2', color: 'orange'}]}, {animate: {id: 'c2', to: {circle: [[0, 0], 1.44]}, dur: 1.4}, at: 1}] },
        { say: "So a circle mod z equals r goes to the circle mod w equals r squared. Doubling the argument means it's wrapped round twice.", t: R`$|z| = r \to |w| = r^2$`,
          do: [{math: R`|z| = r \;\to\; |w| = r^2`, id: 'm3'}] },
        { say: "Lines aren't so simple. For a line, write z as x plus i y, and find u and v. Let's take the line real part of z equals one.",
          do: [{clear: 'all'}, {title: 'Example'}, {math: R`w = z^2, \quad \text{Re}(z) = 1`, id: 'q'}, {draw: {line: [[1, 0], [1, 1]], id: 'L', color: 'blue'}}] },
        { say: "On it, z is one plus i y. Square it: one plus two i y minus y squared.", t: R`$z = 1 + iy$, $w = 1 - y^2 + 2iy$`,
          do: [{math: R`w = (1 + iy)^2 = 1 - y^2 + 2iy`, id: 'e1'}] },
        { say: "So u is one minus y squared, and v is two y.", t: R`$u = 1 - y^2$, $v = 2y$`, do: [{math: R`u = 1 - y^2, \quad v = 2y`, id: 'e2'}] },
        { say: "Get rid of y. y is v over two, so u is one minus v squared over four.", t: R`$u = 1 - \dfrac{v^2}{4}$`,
          do: [{math: R`u = 1 - \frac{v^2}{4}`, id: 'e3'}, {box: 'e3'}], pause: 1.2 },
        { say: "A parabola, opening to the left. Watch a point move up the line, and its image trace the parabola.",
          do: [{draw: [{param: ['1 - t^2', '2*t'], t: [-1.15, 1.15], id: 'par', color: 'orange'}, {point: [1, -0.8], id: 'zp', color: 'blue', label: '$z$'}, {point: [0.36, -1.6], id: 'wp', color: 'orange', label: '$w$'}]},
            {animate: {id: 'zp', to: {point: [1, 0]}, dur: 1.6}, at: 1.6}, {animate: {id: 'wp', to: {point: [1, 0]}, dur: 1.6}, at: 1.6}, {animate: {id: 'zp', to: {point: [1, 0.8]}, dur: 1.6}, at: 3.3}, {animate: {id: 'wp', to: {point: [0.36, 1.6]}, dur: 1.6}, at: 3.3}], pause: 0.8 },
        { say: "Check one point. z equals one plus i gives w equals two i. And u equals one minus four over four is nought. It's on the parabola.",
          t: R`$z = 1 + i$: $w = 2i$; $1 - \frac{4}{4} = 0$ ✓`, do: [{math: R`(1 + i)^2 = 2i: \ u = 1 - \tfrac44 = 0 \ \checkmark`, id: 'e4'}] },
        { say: "Your turn. Find the image of the line, imaginary part of z equals one, under w equals z squared.",
          t: R`Your turn: the image of $\text{Im}(z) = 1$ under $w = z^2$.`, do: [{clear: 'board'}, {try: R`Pause the video and try: the image of $\text{Im}(z) = 1$ under $w = z^2$.`, seconds: 40}] },
        { say: "z is x plus i. Squared, that's x squared minus one plus two x i. So u is x squared minus one and v is two x. Then u equals v squared over four minus one: a parabola opening to the right.",
          t: R`$u = x^2 - 1$, $v = 2x$, so $u = \frac{v^2}{4} - 1$.`, do: [{answer: R`$u = \dfrac{v^2}{4} - 1$`}], pause: 1.4 },
        { say: "The slip: thinking z squared sends lines to lines. It only does that for lines through the origin. Other lines bend into parabolas.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {text: 'Lines map to lines', id: 'bad'}, {strike: 'bad'}, {text: 'Only lines through $0$; others become parabolas', tone: 'good'}] },
        { say: "So the line to keep. Under w equals z squared, mod w is mod z squared and arg w is twice arg z. For a line, write z as x plus i y and find u and v.",
          do: [{text: R`$w = z^2$: $|w| = |z|^2$, $\arg w = 2\arg z$. Lines: $z = x + iy$, find $u$ and $v$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 6 */
    { part: 'The transformation w = 1 over z', k: [5], layout: 'split',
      figure: { view: [-1.2, 2.4, -2, 2], axes: true, equal: true },
      beats: [
        { say: "Next, w equals one over z. It turns the plane inside out. Points near the origin are thrown far away, and far points come close in.",
          t: R`$w = \dfrac1z$`, do: [{title: R`The map $w = 1/z$`}, {math: R`|w| = \frac{1}{|z|}, \quad \arg w = -\arg z`, id: 'm'}] },
        { say: "Here's its surprising property: it sends circles and lines to circles and lines. Let's see one. Take the circle mod z minus one equals one, which passes through the origin.",
          t: R`Image of $|z - 1| = 1$ under $w = \frac1z$.`,
          do: [{math: R`|z - 1| = 1`, id: 'q'}, {draw: {circle: [[1, 0], 1], id: 'cz', color: 'blue', label: R`$|z - 1| = 1$`}}] },
        { say: "Make z the subject: z is one over w. Substitute: mod of one over w, minus one, equals one.", t: R`$\left|\dfrac1w - 1\right| = 1$`,
          do: [{math: R`\left|\frac1w - 1\right| = 1`, id: 's1'}] },
        { say: "Write it over w: mod one minus w, over mod w, equals one. So mod w minus one equals mod w.", t: R`$\dfrac{|1 - w|}{|w|} = 1 \Rightarrow |w - 1| = |w|$`,
          do: [{replace: 's1', math: R`\frac{|1 - w|}{|w|} = 1 \;\Rightarrow\; |w - 1| = |w|`}] },
        { say: "Equally far from one and from nought. That's the perpendicular bisector: the line, real part of w equals a half.", t: R`$\text{Re}(w) = \frac12$`,
          do: [{math: R`\text{Re}(w) = \tfrac12`, id: 's2'}, {box: 's2'}, {draw: {line: [[0.5, 0], [0.5, 1]], id: 'lw', color: 'orange'}}], pause: 1.2 },
        { say: "Watch a point go round the circle, and its image slide along the line. As z comes near the origin, w races off to infinity.",
          do: [{draw: [{point: zc(60), id: 'zz', color: 'blue', label: '$z$'}, {point: inv(zc(60)), id: 'ww', color: 'orange', label: '$w$'}]}, ...invTo(60, 130, 2.6)], pause: 0.8 },
        { say: "And that's the rule of thumb. A circle through the origin goes to a line. The origin itself has no image, which is why the line goes on forever.",
          do: [{text: 'Circle through $0$ $\\to$ line', tone: 'good', id: 'r1'}, {highlight: 'cz'}, {highlight: 'lw'}, {draw: {point: [0, 0], id: 'o0', color: 'pink', label: 'no image', anchor: 'se'}, at: 4}] },
        { say: "And the other way round. A line not through the origin goes to a circle through the origin. A circle not through the origin goes to another circle. And a line through the origin goes to a line through the origin.",
          do: [{list: ['line not through $0$ $\\to$ circle through $0$', 'circle not through $0$ $\\to$ circle', 'line through $0$ $\\to$ line through $0$']},
            {clear: 'figure'}, {draw: [{line: [[2, 0], [2, 1]], id: 'g1', color: 'green'}, {circle: [[0.25, 0], 0.25], id: 'g1w', color: 'green'}], at: 0.5},
            {draw: [{circle: [[1.5, 1.2], 0.3], id: 'g2', color: 'pink'}, {circle: inv2(1.5, 1.2, 0.3), id: 'g2w', color: 'pink'}], at: 5},
            {draw: [{line: [[0, 0], [1, 1]], id: 'g3', color: 'yellow', dashed: true}, {line: [[0, 0], [1, -1]], id: 'g3w', color: 'yellow'}], at: 9}] },
        { say: "Your turn. Find the image of the line, imaginary part of z equals one, under w equals one over z.",
          t: R`Your turn: the image of $\text{Im}(z) = 1$ under $w = \frac1z$.`,
          do: [{clear: 'board'}, {clear: 'figure'}, {draw: {line: [[0, 1], [1, 1]], id: 'ty', color: 'blue', label: R`$\text{Im}(z) = 1$`}}, {try: R`Pause the video and try: the image of $\text{Im}(z) = 1$ under $w = \dfrac1z$.`, seconds: 50}] },
        { say: "z is one over w, which is u minus i v over u squared plus v squared. Its imaginary part is minus v over u squared plus v squared. Set that to one: u squared plus v squared plus v equals zero. So u squared, plus v plus a half all squared, equals a quarter. A circle, centre minus a half i, radius a half, through the origin, which isn't reached.",
          t: R`$-\dfrac{v}{u^2 + v^2} = 1 \Rightarrow u^2 + \left(v + \tfrac12\right)^2 = \tfrac14$`,
          do: [{draw: {circle: [[0, -0.5], 0.5], id: 'tyw', color: 'orange', label: R`$\left|w + \tfrac12 i\right| = \tfrac12$`}, at: 12}, {answer: R`$\left|w + \tfrac12 i\right| = \tfrac12$, $w \ne 0$`}], pause: 1.4 },
        { say: "The slip: writing one over x plus i y as one over x plus one over i y. Division doesn't split over addition. Multiply by the conjugate instead.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\frac{1}{x + iy} = \frac1x + \frac{1}{iy}`, id: 'bad'}, {strike: 'bad'}, {math: R`\frac{1}{x + iy} = \frac{x - iy}{x^2 + y^2}`, id: 'ok'}, {highlight: 'ok'}] },
        { say: "So the line to keep. w equals one over z sends circles and lines to circles and lines. Anything through the origin becomes a line, and lines not through the origin become circles through it.",
          do: [{text: R`$w = \frac1z$: circles and lines $\to$ circles and lines. Through $0$ $\leftrightarrow$ a line.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 7 */
    { part: 'Transformations w = (az + b)/(cz + d)', k: [6], layout: 'split',
      figure: { view: [-2.6, 3.4, -2.4, 2.4], axes: true, equal: true },
      beats: [
        { say: "The last family, and the one exam questions love: w equals a z plus b, over c z plus d.",
          t: R`$w = \dfrac{az + b}{cz + d}$`, do: [{title: 'Fractional transformations'}, {math: R`w = \frac{az + b}{cz + d}`, id: 'f'}] },
        { say: "Same method. Make z the subject. Multiply up: w times c z plus d equals a z plus b.", t: R`$w(cz + d) = az + b$`,
          do: [{math: R`w(cz + d) = az + b`, id: 'r1'}] },
        { say: "Collect the z terms: c w z minus a z equals b minus d w. Factorise and divide.", t: R`$z(cw - a) = b - dw$`,
          do: [{replace: 'r1', math: R`z(cw - a) = b - dw \;\Rightarrow\; z = \frac{b - dw}{cw - a}`}, {box: 'r1'}], pause: 1.2 },
        { say: "Then put that into the locus of z. If the locus is a modulus, the modulus of a fraction is the modulus of the top over the modulus of the bottom, and that's where it gets tidy.",
          t: R`$\left|\dfrac{p}{q}\right| = \dfrac{|p|}{|q|}$`, do: [{math: R`\left|\frac{p}{q}\right| = \frac{|p|}{|q|}`, id: 'r2'}] },
        { say: "Example. Find the image of the unit circle, mod z equals one, under w equals z plus one over z minus one.",
          t: R`Image of $|z| = 1$ under $w = \dfrac{z + 1}{z - 1}$.`,
          do: [{clear: 'board'}, {title: 'Example'}, {math: R`w = \frac{z + 1}{z - 1}, \quad |z| = 1`, id: 'q'}, {draw: {circle: [[0, 0], 1], id: 'cz', color: 'blue', label: R`$|z| = 1$`}}] },
        { say: "w times z minus one equals z plus one. So w z minus z equals w plus one, and z is w plus one over w minus one.", t: R`$z = \dfrac{w + 1}{w - 1}$`,
          do: [{math: R`z = \frac{w + 1}{w - 1}`, id: 'e1'}] },
        { say: "Mod z equals one gives mod w plus one equals mod w minus one.", t: R`$|w + 1| = |w - 1|$`, do: [{math: R`|w + 1| = |w - 1|`, id: 'e2'}] },
        { say: "Equally far from minus one and one: the perpendicular bisector, the imaginary axis. Real part of w equals nought.",
          t: R`$\text{Re}(w) = 0$`, do: [{math: R`\text{Re}(w) = 0`, id: 'e3'}, {box: 'e3'}, {draw: {line: [[0, 0], [0, 1]], id: 'lw', color: 'orange'}}], pause: 1.2 },
        { say: "Check one point. z equals i gives i plus one over i minus one. Multiply top and bottom by minus i minus one, and it comes to minus i. On the imaginary axis.",
          t: R`$z = i$: $w = \dfrac{1 + i}{-1 + i} = -i$ ✓`, do: [{math: R`z = i: \ w = \frac{1 + i}{-1 + i} = -i \ \checkmark`, id: 'e4'}] },
        { say: "Now the bigger circle, mod z equals two. Then mod w plus one equals two mod w minus one. That's a circle of Apollonius, from part two.",
          t: R`$|z| = 2$: $|w + 1| = 2|w - 1|$.`,
          do: [{clear: 'board'}, {draw: {circle: [[0, 0], 2], id: 'cz2', color: 'blue'}}, {math: R`|z| = 2: \ |w + 1| = 2|w - 1|`, id: 'f1'}] },
        { say: "Square it. u plus one squared plus v squared equals four times u minus one squared plus v squared. That gives three u squared plus three v squared minus ten u plus three equals zero.",
          t: R`$3u^2 + 3v^2 - 10u + 3 = 0$`, do: [{math: R`3u^2 + 3v^2 - 10u + 3 = 0`, id: 'f2'}] },
        { say: "Divide by three and complete the square. u minus five thirds, all squared, plus v squared, equals sixteen ninths. Centre five thirds, radius four thirds.",
          t: R`$\left(u - \frac53\right)^2 + v^2 = \frac{16}{9}$: centre $\frac53$, radius $\frac43$.`,
          do: [{math: R`\left(u - \tfrac53\right)^2 + v^2 = \tfrac{16}{9}`, id: 'f3'}, {box: 'f3'}, {draw: {circle: [[1.667, 0], 1.333], id: 'cw2', color: 'orange'}}], pause: 1.4 },
        { say: "Check: z equals two goes to three, and z equals minus two goes to a third. Both are four thirds from five thirds.", t: R`$z = 2 \to 3$, $z = -2 \to \frac13$.`,
          do: [{draw: [{point: [3, 0], id: 'w3', label: '$3$'}, {point: [0.333, 0], id: 'w13', label: R`$\tfrac13$`}]}] },
        { say: "Your turn. Find the image of the line real part of z equals one under w equals z over z minus two.",
          t: R`Your turn: the image of $\text{Re}(z) = 1$ under $w = \dfrac{z}{z - 2}$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: the image of $\text{Re}(z) = 1$ under $w = \dfrac{z}{z - 2}$.`, seconds: 50}] },
        { say: "z is two w over w minus one. The line real part one is where z is as far from nought as from two: mod z equals mod z minus two. And z minus two is two over w minus one. So mod two w equals mod two, and mod w equals one. The unit circle.",
          t: R`$z = \frac{2w}{w - 1}$, $z - 2 = \frac{2}{w - 1}$; $|z| = |z - 2| \Rightarrow |w| = 1$.`,
          do: [{answer: R`$|w| = 1$`}], pause: 1.4 },
        { say: "The slip: rearranging and losing a sign, so z comes out as b plus d w over c w minus a. Always check the result with one easy point.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`z = \frac{b + dw}{cw - a}`, id: 'bad'}, {strike: 'bad'}, {text: 'Check your image with one easy point', tone: 'good'}] },
        { say: "So the line to keep. For w equals a z plus b over c z plus d, make z the subject, b minus d w over c w minus a, substitute into the locus, and use the modulus of a quotient.",
          do: [{text: R`$z = \dfrac{b - dw}{cw - a}$, substitute into the locus of $z$, and simplify.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] }
  ] };
})();
