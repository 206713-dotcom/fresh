/* Elements lecture: Argand diagrams (Pearson Edexcel 9FM0, Core Pure 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-argand",
 "viz": [
  "argand",
  {
   "z": [
    [
     2,
     1.5,
     "z"
    ]
   ],
   "arg": true
  }
 ],
 "iv": {
  "1": [
   "argand",
   {
    "z": [
     [
      2,
      0.7,
      "z₁"
     ],
     [
      1,
      1.8,
      "z₂"
     ],
     [
      3,
      2.5,
      "z₁ + z₂"
     ]
    ]
   }
  ],
  "2": [
   "argand",
   {
    "z": [
     [
      2,
      0.7,
      "z"
     ],
     [
      1,
      1.8,
      "w"
     ]
    ]
   }
  ],
  "3": [
   "argand",
   {
    "z": [
     [
      1.5,
      2.6,
      "z₁"
     ],
     [
      2,
      0.5,
      "z₂"
     ]
    ],
    "arg": true
   }
  ],
  "4": [
   "argand",
   {
    "circ": [
     1,
     1,
     2
    ],
    "z": [
     [
      1,
      1,
      "z₁"
     ]
    ]
   }
  ],
  "5": [
   "argand",
   {
    "z": [
     [
      3,
      2.2,
      "arg(z − z₁) = θ"
     ]
    ],
    "arg": true
   }
  ],
  "6": [
   "argand",
   {
    "circ": [
     1,
     1,
     2
    ],
    "z": [
     [
      1,
      1,
      "a"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to turn complex numbers into pictures. Every complex number becomes a point, with a distance from the origin and a direction. And by the end, you'll be able to look at an equation like the modulus of z minus three equals two, and see a circle straight away. The diagram is named after Jean-Robert Argand, who published the idea in 1806. Once you see complex numbers this way, multiplying them turns into stretching and turning.",
 "ideas": [
  "So how far is a plus b i from the origin? Well, it's Pythagoras: the modulus is the square root of a squared plus b squared. The argument is the angle from the positive real axis, measured anticlockwise, and we keep it bigger than minus pi and no bigger than pi. Here's where people slip. The calculator's inverse tan can't tell which quadrant you're in. So always sketch the point first, then adjust the angle.",
  "Have a look at this diagram. Each complex number is drawn as an arrow from the origin, just like a vector. So adding z one and z two is adding vectors: put them tip to tail, and the sum is the far corner of the parallelogram. Subtracting works the same way. And here's the really useful part. The modulus of z one minus z two is the distance between the two points.",
  "Since a is r cos theta and b is r sine theta, we can write z as r, times cos theta plus i sine theta. That's modulus argument form. So what happens when you multiply two of these? Well, the moduli multiply and the arguments add. It comes straight from the compound angle formulae. So multiplying by a complex number stretches and turns. Multiplying by i, for example, turns everything a quarter turn anticlockwise.",
  "Division undoes multiplication, so it does the opposite. You divide the moduli and subtract the arguments. Have a look at the two arrows: the angle between them is the argument of the quotient. One thing to watch. After adding or subtracting arguments, your answer might fall outside the range from minus pi to pi. If it does, add or take away two pi to bring it back.",
  "Now the payoff. The modulus of z minus z one is the distance from z to z one. So the modulus of z minus z one equals r says: every point exactly r away from z one. That's a circle, centred at z one, with radius r. And the modulus of z minus z one equals the modulus of z minus z two says: equally far from both points. That's the perpendicular bisector of the line joining them. Watch the signs inside: the modulus of z plus three minus two i is the distance from minus three plus two i.",
  "What about an argument? The argument of z minus z one equals theta means the arrow from z one to z points in direction theta. So the locus is a half-line, starting at z one and heading off at angle theta to the horizontal. It only goes one way, so it isn't a whole line. And the starting point itself isn't included, because there z minus z one would be zero, and zero has no argument.",
  "Exam questions often swap the equals sign for an inequality, and then you shade a region. The modulus of z minus a, less than or equal to r, is everything inside the circle, edge included. The modulus of z minus a less than or equal to the modulus of z minus b is the half of the plane nearer to a. And an argument between alpha and beta gives a wedge between two half-lines from a. When there are several conditions, shade where they all overlap. Then test one point, just to make sure it really fits."
 ],
 "trap": "Find the argument from a sketch, never straight from the calculator. Minus one minus i sits in the third quadrant, so its argument is minus three pi over four. The calculator would give pi over four, which points the opposite way.",
 "examples": [
  {
   "q": "Find the modulus and argument of $z = -1 + \\sqrt3\\,i$.",
   "steps": [
    "|z| = \\sqrt{1 + 3} = 2",
    "\\text{second quadrant: } \\arg z = \\pi - \\tfrac\\pi3 = \\tfrac{2\\pi}{3}",
    "z = 2\\left(\\cos\\tfrac{2\\pi}{3} + i\\sin\\tfrac{2\\pi}{3}\\right)"
   ],
   "a": "2,\\ \\tfrac{2\\pi}3"
  },
  {
   "q": "$z_1 = 2\\left(\\cos\\frac\\pi6 + i\\sin\\frac\\pi6\\right)$ and $z_2 = 3\\left(\\cos\\frac\\pi3 + i\\sin\\frac\\pi3\\right)$. Find $z_1z_2$.",
   "steps": [
    "|z_1z_2| = 2 \\times 3 = 6",
    "\\arg(z_1z_2) = \\tfrac\\pi6 + \\tfrac\\pi3 = \\tfrac\\pi2",
    "z_1z_2 = 6\\left(\\cos\\tfrac\\pi2 + i\\sin\\tfrac\\pi2\\right) = 6i"
   ],
   "a": "6i"
  },
  {
   "q": "$z_1 = 4\\left(\\cos\\frac{5\\pi}{6} + i\\sin\\frac{5\\pi}{6}\\right)$ and $z_2 = 2\\left(\\cos\\left(-\\frac\\pi3\\right) + i\\sin\\left(-\\frac\\pi3\\right)\\right)$. Find $\\frac{z_1}{z_2}$ in modulus–argument form.",
   "steps": [
    "\\left|\\tfrac{z_1}{z_2}\\right| = \\tfrac42 = 2",
    "\\arg\\tfrac{z_1}{z_2} = \\tfrac{5\\pi}{6} - \\left(-\\tfrac\\pi3\\right) = \\tfrac{7\\pi}{6}",
    "\\tfrac{7\\pi}{6} - 2\\pi = -\\tfrac{5\\pi}{6}",
    "\\tfrac{z_1}{z_2} = 2\\left(\\cos\\left(-\\tfrac{5\\pi}{6}\\right) + i\\sin\\left(-\\tfrac{5\\pi}{6}\\right)\\right)"
   ],
   "a": "2\\left(\\cos\\left(-\\tfrac{5\\pi}{6}\\right) + i\\sin\\left(-\\tfrac{5\\pi}{6}\\right)\\right)",
   "say": [
    "Divide the moduli: four over two is two.",
    "Subtract the arguments: five pi over six, take away minus pi over three, gives seven pi over six.",
    "That's bigger than pi, so take away two pi to get minus five pi over six.",
    "So the quotient has modulus two and argument minus five pi over six."
   ]
  },
  {
   "q": "Find the Cartesian equation of the locus $|z - 2| = |z + 4i|$.",
   "steps": [
    "(x - 2)^2 + y^2 = x^2 + (y + 4)^2",
    "-4x + 4 = 8y + 16",
    "x + 2y + 3 = 0"
   ],
   "a": "x + 2y + 3 = 0"
  },
  {
   "q": "$z$ lies on the circle $|z - 4i| = 2$. Find the greatest value of $\\arg z$.",
   "steps": [
    "\\text{Centre } 4i, \\text{ radius } 2: \\text{ draw the tangent from } O",
    "\\sin\\alpha = \\tfrac24 \\Rightarrow \\alpha = \\tfrac\\pi6 \\text{ from the imaginary axis}",
    "\\arg z = \\tfrac\\pi2 + \\tfrac\\pi6 = \\tfrac{2\\pi}{3}"
   ],
   "a": "\\tfrac{2\\pi}3",
   "say": [
    "Sketch it: a circle centred at four i with radius two. The greatest argument is along the tangent from the origin on the left.",
    "The radius meets the tangent at a right angle, so sine alpha is two over four, and alpha is pi over six.",
    "That's measured from the imaginary axis, so the argument is pi over two plus pi over six, which is two pi over three."
   ]
  },
  {
   "q": "Describe the locus $|z - 3 + 2i| = 4$.",
   "steps": [
    "|z - (3 - 2i)| = 4",
    "\\text{A circle with centre } (3, -2) \\text{ and radius } 4"
   ],
   "a": "\\text{a circle, centre } 3 - 2i \\text{, radius } 4"
  },
  {
   "q": "$z_1 = 2 + i$ and $z_2 = -1 + 3i$. Find $z_1 + z_2$ and $|z_1 - z_2|$.",
   "steps": [
    "z_1 + z_2 = 1 + 4i",
    "z_1 - z_2 = 3 - 2i",
    "|z_1 - z_2| = \\sqrt{3^2 + 2^2} = \\sqrt{13}"
   ],
   "a": "1 + 4i,\\ \\sqrt{13}",
   "say": [
    "Add the real parts and the imaginary parts: one plus four i.",
    "Subtract the same way: three minus two i.",
    "Its modulus is the square root of nine plus four, root thirteen. That's the distance between the two points."
   ]
  }
 ]
});

/* The lesson's own video, in short parts, one syllabus point each (written by hand; js/vx/build.js plays it). */
(function () {
  var R = String.raw;
  var B = function (say, d, t, pause) { var o = {say: say, do: d || []}; if (t) o.t = t; if (pause != null) o.pause = pause; return o; };
  var r3 = Math.sqrt(3), D = Math.PI / 180;
  /* a vector turning and stretching from (r0, a0) to (r1, a1) about the origin, in small steps, so it turns rather than slides */
  var turn = function (id, r0, a0, r1, a1, at, n) {
    n = n || 8; var out = [];
    for (var i = 1; i <= n; i++) { var k = i / n, r = r0 * Math.pow(r1 / r0, k), a = (a0 + (a1 - a0) * k) * D;
      out.push({animate: {id: id, to: {vector: [[0, 0], [r * Math.cos(a), r * Math.sin(a)]]}, dur: 0.3}, at: at + (i - 1) * 0.3}); }
    return out;
  };
  var P = function (r, a) { return [r * Math.cos(a * D), r * Math.sin(a * D)]; };

  EL.lec.specs['fm-argand'].video = {asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    {part: 'Modulus and argument', k: [0], layout: 'split', figure: {view: [-4.5, 4.5, -4.5, 4.5], axes: true, equal: true},
      beats: [
        B("So today, we're going to start by turning every complex number into a point. And by the end of this part, you'll be able to find how far it is from the origin, and which way it points, in any quadrant.",
          [{title: 'The Argand diagram'}]),
        B("Here's the idea. A complex number has a real part and an imaginary part. That's two numbers. And two numbers are exactly what you need to fix a point on a page."),
        B("So put the real part across, and the imaginary part up. Three plus two i is the point three across and two up.",
          [{draw: [{seg: [[3, 0], [3, 2]], dashed: true, color: 'muted'}, {point: [3, 2], id: 'z', label: '$3 + 2i$'}]}],
          R`$3 + 2i$ is the point three across and two up.`),
        B("Minus two plus i sits over here, and minus one minus three i is down here. This picture is called an Argand diagram.",
          [{draw: [{point: [-2, 1], label: '$-2 + i$', color: 'green'}, {point: [-1, -3], label: '$-1 - 3i$', color: 'pink'}]}],
          R`$-2 + i$ and $-1 - 3i$ on the Argand diagram.`),
        B("Now, there's another way to pin down a point: how far it is from the origin, and which way it points. Draw the arrow from the origin to three plus two i.",
          [{draw: {vector: [[0, 0], [3, 2]], id: 'v', color: 'orange'}}]),
        B("Its length is the modulus. By Pythagoras, the modulus of a plus b i is the square root of a squared plus b squared.",
          [{math: R`|a + bi| = \sqrt{a^2 + b^2}`, id: 'mod'}],
          R`$|a + bi| = \sqrt{a^2 + b^2}$.`),
        B("Its direction is the argument: the angle from the positive real axis, measured anticlockwise. A clockwise angle counts as negative.",
          [{draw: {angle: [[3, 0], [0, 0], [3, 2]], label: R`$\theta$`, id: 'th'}}, {math: R`\arg z = \theta`, id: 'arg'}]),
        B("But any direction has lots of angles. Add two pi, and you face the same way. So we choose one: the principal argument, bigger than minus pi, and up to and including pi.",
          [{math: R`-\pi < \arg z \le \pi`, id: 'rng'}, {box: 'rng'}],
          R`The principal argument: $-\pi < \arg z \le \pi$.`, 1.2),
        B("So why not just use arc tan of b over a? Look at three plus two i, and minus three minus two i. They point in opposite directions. But b over a is two thirds for both. Arc tan can't tell them apart.",
          [{draw: [{vector: [[0, 0], [-3, -2]], color: 'pink', id: 'v2'}, {point: [-3, -2], label: '$-3 - 2i$', color: 'pink'}]}],
          R`$3 + 2i$ and $-3 - 2i$ both have $\frac ba = \frac23$, but opposite directions.`),
        B("So always sketch first. Find the angle inside a right-angled triangle, then adjust it for the quadrant.",
          [{text: 'Sketch, then triangle, then quadrant.', tone: 'accent'}]),
        B("Let's try one. Find the modulus and argument of minus two, minus two root three i.",
          [{clear: 'all'}, {title: 'Example'}, {text: R`Find $|z|$ and $\arg z$ for $z = -2 - 2\sqrt3\,i$.`, id: 'q'}],
          R`Find the modulus and argument of $z = -2 - 2\sqrt3\,i$.`),
        B("Sketch it. Both parts are negative, so it's in the third quadrant: down and to the left.",
          [{draw: [{seg: [[-2, 0], [-2, -2 * r3]], dashed: true, color: 'muted'}, {vector: [[0, 0], [-2, -2 * r3]], id: 'w', color: 'orange'}, {point: [-2, -2 * r3], label: R`$-2 - 2\sqrt3 i$`}]}]),
        B("The modulus is the square root of four plus twelve. That's the square root of sixteen, which is four.",
          [{math: R`|z| = \sqrt{4 + 12} = 4`, id: 's1'}], R`$|z| = \sqrt{4 + 12} = 4$.`),
        B("Now the triangle. The angle between the arrow and the negative real axis has tan equal to two root three over two, which is root three. So that angle is pi over three.",
          [{draw: {angle: [[-3, 0], [0, 0], [-2, -2 * r3]], label: R`$\frac\pi3$`, id: 'al', color: 'green'}}, {math: R`\tan\alpha = \frac{2\sqrt3}{2} = \sqrt3 \Rightarrow \alpha = \frac\pi3`, id: 's2'}],
          R`$\tan\alpha = \frac{2\sqrt3}{2} = \sqrt3$, so $\alpha = \frac\pi3$.`),
        B("We're below the axis, so the argument is negative. Going clockwise from the positive real axis, it's pi minus pi over three, the other way. That's minus two pi over three.",
          [{draw: {angle: [[3, 0], [0, 0], [-2, -2 * r3]], label: R`$-\frac{2\pi}3$`, id: 'th2', color: 'yellow'}}, {math: R`\arg z = -\left(\pi - \frac\pi3\right) = -\frac{2\pi}{3}`, id: 's3'}, {box: 's3'}],
          R`$\arg z = -\left(\pi - \frac\pi3\right) = -\frac{2\pi}{3}$.`, 1.4),
        B("Your turn. Find the modulus and argument of three minus four i. Give the argument in radians to three significant figures.",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: $|z|$ and $\arg z$ for $z = 3 - 4i$.`, seconds: 25}],
          R`Find the modulus and argument of $3 - 4i$.`),
        B("It's in the fourth quadrant. The modulus is five. The angle below the axis has tan four over three, so the argument is minus nought point nine two seven radians.",
          [{answer: R`$|z| = 5$, $\arg z = -\arctan\frac43 = -0.927$`}],
          R`$|z| = 5$ and $\arg z = -\arctan\frac43 = -0.927$.`, 1.4),
        B("Here's the classic slip. For minus one minus i, arc tan of minus one over minus one is arc tan one, pi over four. But minus one minus i is in the third quadrant. Its argument is minus three pi over four.",
          [{math: R`\arg(-1 - i) = \frac\pi4`, id: 'bad'}, {strike: 'bad'}, {math: R`\arg(-1 - i) = -\frac{3\pi}{4}`, id: 'ok'}],
          R`Not $\frac\pi4$: $\arg(-1 - i) = -\frac{3\pi}4$.`),
        B("So the line to keep: the modulus is the length, the argument is the angle from the positive real axis. And for the argument, always sketch first.",
          [{text: 'Modulus: the length. Argument: the angle, between $-\\pi$ and $\\pi$. Sketch first.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 2 */
    {part: 'Adding, and the distance between points', k: [1], layout: 'split', figure: {view: [-1.5, 5.5, -1.2, 5.5], axes: true, equal: true},
      beats: [
        B("Here's something lovely. On an Argand diagram, adding complex numbers is exactly like adding vectors. Let's see why.",
          [{title: 'Adding and subtracting'}]),
        B("Take z one equals three plus i, and z two equals one plus three i. Draw each one as an arrow from the origin.",
          [{draw: [{vector: [[0, 0], [3, 1]], id: 'z1', color: 'blue', label: '$z_1$'}, {vector: [[0, 0], [1, 3]], id: 'z2', color: 'pink', label: '$z_2$'}]}],
          R`$z_1 = 3 + i$ and $z_2 = 1 + 3i$.`),
        B("To add them, add the real parts and add the imaginary parts. That's four plus four i.",
          [{math: R`z_1 + z_2 = (3 + 1) + (1 + 3)i = 4 + 4i`, id: 'sum'}], R`$z_1 + z_2 = 4 + 4i$.`),
        B("And that's exactly how vectors add. Slide z two along, so it starts at the tip of z one. Its new tip is the sum.",
          [{draw: {vector: [[0, 0], [1, 3]], id: 'z2c', color: 'pink', dashed: true}}, {animate: {id: 'z2c', to: {vector: [[3, 1], [4, 4]]}, dur: 1.6}, at: 0.6}]),
        B("Or slide z one onto the tip of z two. You land in the same place. So the sum is the far corner of a parallelogram.",
          [{draw: [{vector: [[1, 3], [4, 4]], color: 'blue', dashed: true}, {vector: [[0, 0], [4, 4]], id: 's', color: 'green', label: '$z_1 + z_2$'}]}]),
        B("Now subtraction, which matters even more. What do you add to z two, to get to z one? The arrow from the tip of z two to the tip of z one.",
          [{clear: 'figure'}, {draw: [{vector: [[0, 0], [3, 1]], color: 'blue', label: '$z_1$'}, {vector: [[0, 0], [1, 3]], color: 'pink', label: '$z_2$'}, {vector: [[1, 3], [3, 1]], id: 'd', color: 'yellow', label: '$z_1 - z_2$'}]}]),
        B("So z one minus z two is that arrow. And its length, the modulus of z one minus z two, is the distance between the two points.",
          [{math: R`|z_1 - z_2| = \text{distance from } z_1 \text{ to } z_2`, id: 'dist'}, {box: 'dist'}],
          R`$|z_1 - z_2|$ is the distance between the points $z_1$ and $z_2$.`, 1.4),
        B("Here, z one minus z two is two minus two i. So the points are the square root of four plus four apart. That's two root two.",
          [{math: R`|z_1 - z_2| = |2 - 2i| = \sqrt{8} = 2\sqrt2`, id: 'w1'}], R`$|z_1 - z_2| = |2 - 2i| = 2\sqrt2$.`),
        B("This idea unlocks the whole of loci, later on. Whenever you see the modulus of something minus something, read it as a distance.",
          [{text: R`Read $|z - w|$ as the distance from $z$ to $w$.`, tone: 'accent'}]),
        B("Your turn. How far apart are the points five minus two i, and minus one plus six i?",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: the distance between $5 - 2i$ and $-1 + 6i$.`, seconds: 20}],
          R`How far apart are $5 - 2i$ and $-1 + 6i$?`),
        B("Subtract: five minus two i, minus minus one plus six i, is six minus eight i. Its modulus is the square root of thirty-six plus sixty-four, which is ten.",
          [{answer: R`$|6 - 8i| = 10$`}], R`$(5 - 2i) - (-1 + 6i) = 6 - 8i$, and $|6 - 8i| = 10$.`, 1.4),
        B("Here's the slip. The modulus of a difference is not the difference of the moduli. Take three plus four i and minus three minus four i. Both have modulus five, so the difference of moduli is nought. But they're ten apart.",
          [{math: R`|z_1 - z_2| = |z_1| - |z_2|`, id: 'bad'}, {strike: 'bad'}],
          R`Not $|z_1| - |z_2|$: $3 + 4i$ and $-3 - 4i$ are 10 apart, though both have modulus 5.`),
        B("So the line to keep: adding is adding arrows, and the modulus of z one minus z two is the distance between them.",
          [{text: R`$z_1 + z_2$: arrows tip to tail. $|z_1 - z_2|$: the distance between them.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 3 */
    {part: 'Modulus–argument form and multiplying', k: [2], layout: 'split', figure: {view: [-3.6, 3.6, -1.2, 4.2], axes: true, equal: true},
      beats: [
        B("Here's a puzzle. What happens to a point when you multiply it by i? Let's try. One times i is i. Then i times i is minus one. Then minus i, then back to one.",
          [{title: 'Modulus–argument form'}, {math: R`1 \to i \to -1 \to -i \to 1`, id: 'i'}], R`$1 \to i \to -1 \to -i \to 1$`),
        B("On the diagram, each multiplication by i turns the point a quarter turn anticlockwise. So multiplying is about turning. Let's see why.",
          [{draw: [{circle: [[0, 0], 1], color: 'muted', dashed: true}, {point: [1, 0], label: '$1$'}, {point: [0, 1], label: '$i$'}, {point: [-1, 0], label: '$-1$'}]}]),
        B("Write a point using its modulus r and argument theta. Across is r cos theta, and up is r sine theta. So z is r times cos theta, plus i sine theta.",
          [{math: R`z = r(\cos\theta + i\sin\theta)`, id: 'mf'}, {box: 'mf'}],
          R`$z = r(\cos\theta + i\sin\theta)$: modulus–argument form.`, 1.2),
        B("Now multiply two of these. The moduli just multiply. Then expand the brackets, remembering i squared is minus one.",
          [{math: R`z_1z_2 = r_1r_2\big[(\cos\theta_1\cos\theta_2 - \sin\theta_1\sin\theta_2) + i(\sin\theta_1\cos\theta_2 + \cos\theta_1\sin\theta_2)\big]`, id: 'ex'}],
          R`$z_1z_2 = r_1r_2[(\cos\theta_1\cos\theta_2 - \sin\theta_1\sin\theta_2) + i(\sin\theta_1\cos\theta_2 + \cos\theta_1\sin\theta_2)]$`),
        B("Do you recognise those brackets? They're the addition formulas. The first is cos of theta one plus theta two. The second is sine of theta one plus theta two.",
          [{replace: 'ex', math: R`z_1z_2 = r_1r_2\big[\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2)\big]`}],
          R`$z_1z_2 = r_1r_2[\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2)]$.`),
        B("So when you multiply, you multiply the moduli and add the arguments. Stretch, and turn.",
          [{math: R`|z_1z_2| = |z_1||z_2|, \quad \arg(z_1z_2) = \arg z_1 + \arg z_2`, id: 'rule'}, {box: 'rule'}],
          R`$|z_1z_2| = |z_1||z_2|$ and $\arg(z_1z_2) = \arg z_1 + \arg z_2$.`, 1.4),
        B("Watch it happen. Here's z, with modulus two and argument pi over six. Multiply by a number with modulus one and a half, and argument pi over four.",
          [{clear: 'figure'}, {draw: [{vector: [[0, 0], P(2, 30)], id: 'zz', color: 'orange', label: '$z$'}, {vector: [[0, 0], P(2, 30)], id: 'zw', color: 'green'}]}]),
        B("It stretches to modulus three, and turns on to pi over six plus pi over four. That's five pi over twelve.",
          [].concat(turn('zw', 2, 30, 3, 75, 0.2), [{draw: {angle: [P(2, 30), [0, 0], P(3, 75)], label: R`$\frac\pi4$`}, at: 2.8}]),
          R`It stretches to modulus 3 and turns to $\frac\pi6 + \frac\pi4 = \frac{5\pi}{12}$.`),
        B("And multiplying by i? i has modulus one and argument pi over two. So it turns through a quarter turn, without stretching. That's our puzzle solved."),
        B("Let's do one. z one is three, cos pi over four plus i sine pi over four. z two is two, cos two pi over three plus i sine two pi over three. Find z one z two.",
          [{clear: 'board'}, {title: 'Example'}, {math: R`z_1 = 3\left(\cos\tfrac\pi4 + i\sin\tfrac\pi4\right),\ z_2 = 2\left(\cos\tfrac{2\pi}3 + i\sin\tfrac{2\pi}3\right)`, id: 'q'}],
          R`$z_1 = 3\left(\cos\frac\pi4 + i\sin\frac\pi4\right)$, $z_2 = 2\left(\cos\frac{2\pi}3 + i\sin\frac{2\pi}3\right)$. Find $z_1z_2$.`),
        B("Multiply the moduli: three times two is six. Add the arguments: pi over four plus two pi over three is eleven pi over twelve.",
          [{math: R`r = 3 \times 2 = 6, \quad \theta = \tfrac\pi4 + \tfrac{2\pi}3 = \tfrac{11\pi}{12}`, id: 'w1'}],
          R`$r = 6$, $\theta = \frac\pi4 + \frac{2\pi}3 = \frac{11\pi}{12}$.`),
        B("Eleven pi over twelve is already between minus pi and pi, so we're done.",
          [{math: R`z_1z_2 = 6\left(\cos\tfrac{11\pi}{12} + i\sin\tfrac{11\pi}{12}\right)`, id: 'w2'}, {box: 'w2'}],
          R`$z_1z_2 = 6\left(\cos\frac{11\pi}{12} + i\sin\frac{11\pi}{12}\right)$.`, 1.4),
        B("Your turn. z one is four, cos three pi over four plus i sine three pi over four. z two is a half, cos two pi over three plus i sine two pi over three. Find z one z two in modulus argument form.",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: $4\left(\cos\frac{3\pi}4 + i\sin\frac{3\pi}4\right) \times \frac12\left(\cos\frac{2\pi}3 + i\sin\frac{2\pi}3\right)$.`, seconds: 30}],
          R`Find $4\left(\cos\frac{3\pi}4 + i\sin\frac{3\pi}4\right) \times \frac12\left(\cos\frac{2\pi}3 + i\sin\frac{2\pi}3\right)$.`),
        B("The modulus is two. The arguments add to seventeen pi over twelve, which is bigger than pi. Take off two pi, and you get minus seven pi over twelve.",
          [{answer: R`$2\left(\cos\left(-\frac{7\pi}{12}\right) + i\sin\left(-\frac{7\pi}{12}\right)\right)$`}],
          R`Modulus 2, argument $\frac{17\pi}{12} - 2\pi = -\frac{7\pi}{12}$.`, 1.4),
        B("Here's the slip. Two times cos pi over three, minus i sine pi over three, looks like modulus argument form. But it isn't: the form needs a plus. Since cos is even and sine is odd, it's two, cos minus pi over three, plus i sine minus pi over three.",
          [{math: R`2\left(\cos\tfrac\pi3 - i\sin\tfrac\pi3\right) \text{ has argument } \tfrac\pi3`, id: 'bad'}, {strike: 'bad'}, {math: R`= 2\left(\cos\left(-\tfrac\pi3\right) + i\sin\left(-\tfrac\pi3\right)\right)`, id: 'ok'}],
          R`$2\left(\cos\frac\pi3 - i\sin\frac\pi3\right) = 2\left(\cos\left(-\frac\pi3\right) + i\sin\left(-\frac\pi3\right)\right)$: its argument is $-\frac\pi3$.`),
        B("So the line to keep: to multiply, multiply the moduli and add the arguments. Then bring the argument back between minus pi and pi.",
          [{text: 'Multiply: multiply the moduli, add the arguments.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 4 */
    {part: 'Dividing', k: [3], layout: 'split', figure: {view: [-6.5, 2, -3.5, 4], axes: true, equal: true},
      beats: [
        B("If multiplying stretches and turns, what does dividing do? Let's think it through rather than learn another rule.",
          [{title: 'Dividing'}]),
        B("Say w is z one over z two. Then w times z two is z one.",
          [{math: R`w = \frac{z_1}{z_2} \iff wz_2 = z_1`, id: 'd1'}], R`$w = \frac{z_1}{z_2}$ means $wz_2 = z_1$.`),
        B("Now use the multiplying rule on w times z two. The moduli multiply, so the modulus of w times the modulus of z two is the modulus of z one.",
          [{math: R`|w||z_2| = |z_1| \Rightarrow |w| = \frac{|z_1|}{|z_2|}`, id: 'd2'}], R`$|w||z_2| = |z_1|$, so $|w| = \frac{|z_1|}{|z_2|}$.`),
        B("And the arguments add. So the argument of w plus the argument of z two is the argument of z one.",
          [{math: R`\arg w + \arg z_2 = \arg z_1 \Rightarrow \arg w = \arg z_1 - \arg z_2`, id: 'd3'}],
          R`$\arg w = \arg z_1 - \arg z_2$.`),
        B("So to divide, you divide the moduli and subtract the arguments. Then add or take off two pi, to bring the argument back between minus pi and pi.",
          [{math: R`\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}, \quad \arg\frac{z_1}{z_2} = \arg z_1 - \arg z_2`, id: 'rule'}, {box: 'rule'}],
          R`$\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$ and $\arg\frac{z_1}{z_2} = \arg z_1 - \arg z_2$.`, 1.4),
        B("Let's see it. z one is six, cos five pi over six plus i sine five pi over six. z two is two, cos minus pi over two plus i sine minus pi over two. Find z one over z two.",
          [{clear: 'board'}, {title: 'Example'}, {math: R`z_1 = 6\left(\cos\tfrac{5\pi}6 + i\sin\tfrac{5\pi}6\right),\ z_2 = 2\left(\cos\left(-\tfrac\pi2\right) + i\sin\left(-\tfrac\pi2\right)\right)`, id: 'q'},
            {draw: [{vector: [[0, 0], P(6, 150)], color: 'blue', label: '$z_1$'}, {vector: [[0, 0], P(2, -90)], color: 'pink', label: '$z_2$'}]}],
          R`$z_1 = 6\left(\cos\frac{5\pi}6 + i\sin\frac{5\pi}6\right)$, $z_2 = 2\left(\cos\left(-\frac\pi2\right) + i\sin\left(-\frac\pi2\right)\right)$. Find $\frac{z_1}{z_2}$.`),
        B("Divide the moduli: six over two is three.",
          [{math: R`\left|\tfrac{z_1}{z_2}\right| = \tfrac62 = 3`, id: 'w1'}]),
        B("Subtract the arguments. Five pi over six, minus minus pi over two, is five pi over six plus three pi over six. That's four pi over three.",
          [{math: R`\tfrac{5\pi}6 - \left(-\tfrac\pi2\right) = \tfrac{4\pi}{3}`, id: 'w2'}], R`$\frac{5\pi}6 - \left(-\frac\pi2\right) = \frac{4\pi}3$.`),
        B("But four pi over three is bigger than pi. So take off two pi, and get minus two pi over three. It's the same direction, named properly.",
          [{math: R`\tfrac{4\pi}3 - 2\pi = -\tfrac{2\pi}3`, id: 'w3'}, {draw: {vector: [[0, 0], P(3, -120)], id: 'q3', color: 'green', label: R`$\frac{z_1}{z_2}$`}}],
          R`$\frac{4\pi}3 - 2\pi = -\frac{2\pi}3$.`),
        B("So z one over z two is three, cos minus two pi over three, plus i sine minus two pi over three.",
          [{math: R`\frac{z_1}{z_2} = 3\left(\cos\left(-\tfrac{2\pi}3\right) + i\sin\left(-\tfrac{2\pi}3\right)\right)`, id: 'w4'}, {box: 'w4'}],
          R`$\frac{z_1}{z_2} = 3\left(\cos\left(-\frac{2\pi}3\right) + i\sin\left(-\frac{2\pi}3\right)\right)$.`, 1.4),
        B("Check with the picture. Turn the answer on by z two's argument, minus pi over two, and stretch it by two. You land on z one. That's multiplying undoing dividing.",
          [].concat(turn('q3', 3, -120, 6, -210, 0.3))),
        B("Your turn. z one is two, cos minus three pi over four, plus i sine minus three pi over four. z two is four, cos pi over two plus i sine pi over two. Find z one over z two.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $\dfrac{2\left(\cos\left(-\frac{3\pi}4\right) + i\sin\left(-\frac{3\pi}4\right)\right)}{4\left(\cos\frac\pi2 + i\sin\frac\pi2\right)}$`, seconds: 30}],
          R`Find $\frac{z_1}{z_2}$ for $z_1 = 2\left(\cos\left(-\frac{3\pi}4\right) + i\sin\left(-\frac{3\pi}4\right)\right)$, $z_2 = 4\left(\cos\frac\pi2 + i\sin\frac\pi2\right)$.`),
        B("The modulus is two over four, a half. The argument is minus three pi over four minus pi over two, which is minus five pi over four. That's below minus pi, so add two pi: three pi over four.",
          [{answer: R`$\frac12\left(\cos\frac{3\pi}4 + i\sin\frac{3\pi}4\right)$`}],
          R`Modulus $\frac12$; argument $-\frac{5\pi}4 + 2\pi = \frac{3\pi}4$.`, 1.4),
        B("Here's the slip. Stopping at four pi over three. It isn't wrong as an angle, but it isn't the principal argument, and it loses the mark.",
          [{math: R`\arg\frac{z_1}{z_2} = \frac{4\pi}{3}`, id: 'bad'}, {strike: 'bad'}],
          R`Not $\frac{4\pi}3$: the principal argument is $-\frac{2\pi}3$.`),
        B("So the line to keep: to divide, divide the moduli, subtract the arguments, and bring the argument back into range.",
          [{text: 'Divide: divide the moduli, subtract the arguments, then bring it into $(-\\pi, \\pi]$.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 5 */
    {part: 'Circles and perpendicular bisectors', k: [4], layout: 'split', figure: {view: [-3, 6, -4.5, 5], axes: true, equal: true},
      beats: [
        B("Now the payoff of reading the modulus as a distance. A locus is the set of points that obey a rule. And in the Argand diagram, the rules make pictures.",
          [{title: 'Loci: circles and bisectors'}]),
        B("Take the modulus of z minus two plus i, equals three. First, write it as z minus something: z minus, two minus i. So it says the distance from z to two minus i is three.",
          [{math: R`|z - 2 + i| = 3 \iff |z - (2 - i)| = 3`, id: 'c1'}],
          R`$|z - 2 + i| = 3$ means $|z - (2 - i)| = 3$: the distance from $z$ to $2 - i$ is 3.`),
        B("Every point exactly three from two minus i. That's a circle, centre two minus i, radius three.",
          [{draw: [{point: [2, -1], label: '$2 - i$', id: 'cen'}, {seg: [[2, -1], [5, -1]], color: 'muted', label: '$3$'}, {circle: [[2, -1], 3], id: 'C', color: 'green'}]}]),
        B("In x and y, the distance formula gives x minus two, squared, plus y plus one, squared, equals nine.",
          [{math: R`(x - 2)^2 + (y + 1)^2 = 9`, id: 'c2'}, {box: 'c2'}], R`$(x - 2)^2 + (y + 1)^2 = 9$.`, 1.2),
        B("Now a different rule. The modulus of z minus one equals the modulus of z minus three i. It says z is the same distance from one as from three i.",
          [{clear: 'all'}, {math: R`|z - 1| = |z - 3i|`, id: 'b1'}, {draw: [{point: [1, 0], label: '$1$', id: 'A'}, {point: [0, 3], label: '$3i$', id: 'Bp'}, {seg: [[1, 0], [0, 3]], dashed: true, color: 'muted'}]}],
          R`$|z - 1| = |z - 3i|$: $z$ is as far from 1 as from $3i$.`),
        B("Which points are equally far from two points? The ones on the perpendicular bisector of the line joining them.",
          [{draw: {line: [[0, 4 / 3], [3, 7 / 3]], id: 'pb', color: 'yellow'}}]),
        B("To find its equation, square both sides and use x and y. x minus one, squared, plus y squared, equals x squared plus y minus three, squared.",
          [{math: R`(x - 1)^2 + y^2 = x^2 + (y - 3)^2`, id: 'b2'}], R`$(x - 1)^2 + y^2 = x^2 + (y - 3)^2$.`),
        B("The x squared and y squared cancel. That leaves minus two x plus one equals minus six y plus nine. So y is a third x, plus four thirds.",
          [{math: R`-2x + 1 = -6y + 9 \Rightarrow y = \tfrac13x + \tfrac43`, id: 'b3'}, {box: 'b3'}],
          R`$-2x + 1 = -6y + 9$, so $y = \frac13x + \frac43$.`, 1.4),
        B("Check it. The midpoint, a half plus one and a half i, should be on it. A third of a half, plus four thirds, is one and a half. It is. And the gradient, a third, times the gradient of the joining line, minus three, is minus one. So they're perpendicular.",
          [{draw: {point: [0.5, 1.5], color: 'green'}}]),
        B("Your turn. Find the Cartesian equation of the locus, the modulus of z plus two i equals the modulus of z minus four.",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: the Cartesian equation of $|z + 2i| = |z - 4|$.`, seconds: 30}],
          R`Find the Cartesian equation of $|z + 2i| = |z - 4|$.`),
        B("z is equally far from minus two i and from four. Squaring gives x squared plus y plus two, squared, equals x minus four, squared, plus y squared. That simplifies to y equals minus two x plus three.",
          [{answer: R`$y = -2x + 3$`}], R`$x^2 + (y + 2)^2 = (x - 4)^2 + y^2$ gives $y = -2x + 3$.`, 1.4),
        B("Here's the slip: the sign of the centre. The modulus of z plus three minus i, equals two, is z minus, minus three plus i. So the centre is minus three plus i, not three minus i.",
          [{math: R`|z + 3 - i| = 2:\ \text{centre } 3 - i`, id: 'bad'}, {strike: 'bad'}, {math: R`|z - (-3 + i)| = 2:\ \text{centre } -3 + i`, id: 'ok'}],
          R`$|z + 3 - i| = 2$ has centre $-3 + i$, not $3 - i$.`),
        B("So the line to keep: write it as the modulus of z minus a point. One distance fixed gives a circle. Two distances equal gives a perpendicular bisector.",
          [{text: R`$|z - z_1| = r$: circle. $|z - z_1| = |z - z_2|$: perpendicular bisector.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 6 */
    {part: 'Half-lines', k: [5], layout: 'split', figure: {view: [-3, 3.5, -1, 4.2], axes: true, equal: true},
      beats: [
        B("Distances give circles and bisectors. What do directions give? Let's look at the argument of z minus a fixed point.",
          [{title: 'Loci: half-lines'}]),
        B("z minus z one is the arrow from z one to z. So the argument of z minus z one is the direction you travel from z one to reach z.",
          [{math: R`\arg(z - z_1) = \text{direction from } z_1 \text{ to } z`, id: 'h0'}],
          R`$\arg(z - z_1)$ is the direction from $z_1$ to $z$.`),
        B("Take the argument of z plus two, equals pi over three. Write it as z minus, minus two. So you start at minus two, and head off at pi over three.",
          [{math: R`\arg(z + 2) = \tfrac\pi3`, id: 'h1'}, {draw: [{point: [-2, 0], label: '$-2$', id: 'st'}, {vector: [[-2, 0], [-1.5, r3 / 2]], id: 'arr', color: 'orange'}]}],
          R`$\arg(z + 2) = \frac\pi3$: start at $-2$, head off at $\frac\pi3$.`),
        B("Slide z further along, and the direction from minus two stays the same. So every point on this ray works.",
          [{animate: {id: 'arr', to: {vector: [[-2, 0], [0, 2 * r3]]}, dur: 1.8}}, {draw: {seg: [[-2, 0], [0.4, 2.4 * r3]], id: 'hl', color: 'yellow'}, at: 2}]),
        B("But only in that direction. A point behind minus two has direction pi over three plus pi, which is the wrong argument. So it's a half-line, not a whole line.",
          [{draw: {seg: [[-2, 0], [-3, -r3]], dashed: true, color: 'muted'}}]),
        B("And minus two itself? There, z minus z one is nought, and nought has no argument at all. So the starting point is left out. Draw it as an open circle.",
          [{draw: {circle: [[-2, 0], 0.12], color: 'white'}}, {text: 'The starting point is not included.', tone: 'muted'}]),
        B("In x and y, the half-line climbs root three for every one across. So y equals root three times x plus two, for x bigger than minus two.",
          [{math: R`y = \sqrt3(x + 2), \quad x > -2`, id: 'h2'}, {box: 'h2'}], R`$y = \sqrt3(x + 2)$ for $x > -2$.`, 1.4),
        B("Now let's mix loci. Where does the half-line, argument of z plus one equals pi over four, meet the circle, modulus of z minus one equals two?",
          [{clear: 'all'}, {title: 'Example'}, {text: R`Where does $\arg(z + 1) = \frac\pi4$ meet $|z - 1| = 2$?`, id: 'q'},
            {draw: [{circle: [[1, 0], 2], color: 'green', id: 'C'}, {seg: [[-1, 0], [2.2, 3.2]], color: 'yellow', id: 'H'}, {circle: [[-1, 0], 0.12], color: 'white'}]}],
          R`Where does $\arg(z + 1) = \frac\pi4$ meet $|z - 1| = 2$?`),
        B("Points on the half-line are minus one plus s, plus s i, with s bigger than nought: equal steps across and up.",
          [{math: R`z = (-1 + s) + si, \quad s > 0`, id: 'e1'}]),
        B("Put that into the circle. x minus one is s minus two. So s minus two, squared, plus s squared, equals four.",
          [{math: R`(s - 2)^2 + s^2 = 4 \Rightarrow 2s^2 - 4s = 0`, id: 'e2'}], R`$(s - 2)^2 + s^2 = 4$, so $2s^2 - 4s = 0$.`),
        B("So s is nought or two. But s equals nought is the starting point, minus one, and that's not on the half-line. So s is two, and z is one plus two i.",
          [{math: R`s = 2 \Rightarrow z = 1 + 2i`, id: 'e3'}, {box: 'e3'}, {draw: {point: [1, 2], label: '$1 + 2i$', color: 'pink'}}],
          R`$s = 0$ is excluded, so $s = 2$ and $z = 1 + 2i$.`, 1.4),
        B("Did you notice? Minus one is on the circle too. Without the open circle, you'd have given two answers."),
        B("Your turn. Find the Cartesian equation of the half-line, argument of z minus i, equals minus pi over four.",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: the half-line $\arg(z - i) = -\frac\pi4$ in Cartesian form.`, seconds: 25}],
          R`Write $\arg(z - i) = -\frac\pi4$ in Cartesian form.`),
        B("It starts at i, the point nought, one, and heads down to the right at forty-five degrees. So y equals minus x plus one, for x bigger than nought.",
          [{answer: R`$y = 1 - x$, $\ x > 0$`}], R`$y = 1 - x$ for $x > 0$.`, 1.4),
        B("Here's the slip. Drawing the whole line, through the starting point and out the other side. The argument fixes one direction only.",
          [{math: R`\arg(z + 2) = \tfrac\pi3:\ y = \sqrt3(x + 2) \text{ for all } x`, id: 'bad'}, {strike: 'bad'}],
          R`Not the whole line: only $x > -2$.`),
        B("So the line to keep: the argument of z minus z one equals theta is a half-line from z one at angle theta, with z one itself left out.",
          [{text: R`$\arg(z - z_1) = \theta$: a half-line from $z_1$, without $z_1$.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 7 */
    {part: 'Regions', k: [6], layout: 'split', figure: {view: [-0.8, 4.8, -2.2, 4.6], axes: true, equal: true},
      beats: [
        B("Last part. Swap the equals sign for an inequality, and a curve becomes a region you shade. Let's see the three kinds.",
          [{title: 'Regions'}]),
        B("The modulus of z minus a, at most r, is every point within r of a. That's the disc inside the circle, edge included.",
          [{list: [R`$|z - a| \le r$: inside the circle`, R`$|z - a| \le |z - b|$: the side of the bisector nearer $a$`, R`$\alpha \le \arg(z - a) \le \beta$: the wedge between two half-lines`]}]),
        B("The modulus of z minus a, at most the modulus of z minus b, means z is nearer to a than to b. So it's the half of the plane on a's side of the bisector."),
        B("And an argument between alpha and beta is a wedge: every direction from a between the two half-lines.",
          [{text: R`Use a solid edge for $\le$, and a dashed edge for $<$.`, tone: 'muted'}]),
        B("Let's shade one. The region where the modulus of z minus two minus two i is at most two, and the argument of z is between nought and pi over four.",
          [{clear: 'board'}, {title: 'Example'}, {text: R`Shade $|z - 2 - 2i| \le 2$ and $0 \le \arg z \le \frac\pi4$, and find its area.`, id: 'q'}],
          R`Shade $|z - 2 - 2i| \le 2$ and $0 \le \arg z \le \frac\pi4$, and find its area.`),
        B("First the disc: centre two plus two i, radius two. Notice it just touches the real axis at two.",
          [{draw: [{point: [2, 2], label: '$2 + 2i$', id: 'cen'}, {circle: [[2, 2], 2], color: 'green', id: 'C'}]}]),
        B("Now the wedge. Argument nought is the positive real axis. Argument pi over four is the half-line y equals x, from the origin.",
          [{draw: [{seg: [[0, 0], [4.6, 0]], color: 'yellow'}, {seg: [[0, 0], [4.4, 4.4]], color: 'yellow', id: 'yx'}]}]),
        B("The region is inside the disc, and between the two half-lines. That's this piece.",
          [{draw: {shade: {fn: 'min(x, 2 + sqrt(4 - (x - 2)^2))', to2: '2 - sqrt(4 - (x - 2)^2)', from: 2 - Math.SQRT2 + 0.001, to: 3.999}, color: 'pink', id: 'reg'}}]),
        B("So how big is it? Here's the neat part. The line y equals x goes straight through the centre, two plus two i. So it cuts the disc exactly in half.",
          [{highlight: 'yx'}]),
        B("And the real axis only touches the circle, so it cuts nothing off. The region is half the disc. Its area is a half, times pi, times two squared. That's two pi.",
          [{math: R`\text{Area} = \tfrac12 \times \pi \times 2^2 = 2\pi`, id: 'a'}, {box: 'a'}], R`Area $= \frac12 \times \pi \times 2^2 = 2\pi$.`, 1.4),
        B("Your turn. Describe the region where the modulus of z minus four is at most the modulus of z, and the modulus of z minus two is at most two. Then find its area.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: describe $|z - 4| \le |z|$ and $|z - 2| \le 2$, and find the area.`, seconds: 35}],
          R`Describe the region $|z - 4| \le |z|$ and $|z - 2| \le 2$, and find its area.`),
        B("The first is the side of the bisector x equals two that's nearer to four: x at least two. The second is the disc, centre two, radius two. Together, the right half of the disc. Its area is two pi.",
          [{answer: R`$x \ge 2$ inside the disc: half the disc, area $2\pi$`},
            {draw: [{circle: [[2, 0], 2], color: 'green'}, {seg: [[2, -0.8], [2, 4.6]], color: 'yellow'}, {shade: {fn: 'sqrt(4 - (x - 2)^2)', to2: '-sqrt(4 - (x - 2)^2)', from: 2, to: 3.999}, color: 'pink'}]}],
          R`$|z - 4| \le |z|$ means $x \ge 2$; with the disc $|z - 2| \le 2$ it is the right half of the disc, area $2\pi$.`, 1.4),
        B("Here's the slip. For the modulus of z minus a, at most the modulus of z minus b, people shade b's side. But a smaller distance to a means nearer to a. Shade a's side.",
          [{text: R`$|z - a| \le |z - b|$: the side nearer $b$`, id: 'bad'}, {strike: 'bad'}, {text: R`$|z - a| \le |z - b|$: the side nearer $a$`, id: 'ok', tone: 'good'}]),
        B("So the line to keep: draw each boundary as if it were an equation, then decide which side each inequality wants, and shade where they all agree.",
          [{text: 'Draw each boundary, pick each side, shade where they all agree.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]}
  ]};
})();
