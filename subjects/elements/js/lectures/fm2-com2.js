/* Elements lecture: Further centres of mass (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-com2",
 "viz": [
  "plot",
  {
   "f": [
    "x^2"
   ],
   "x": [
    -0.3,
    2.4
   ],
   "y": [
    -0.3,
    4.4
   ],
   "sx": 0.5,
   "sy": 1,
   "shade": [
    0,
    0,
    2
   ],
   "pts": [
    [
     1.5,
     1.2,
     "G (1.5, 1.2)"
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "solid",
   {
    "kind": "cone",
    "h": true
   }
  ],
  "3": [
   "solid",
   {
    "kind": "sphere"
   }
  ],
  "6": [
   "force",
   {
    "kind": "incline",
    "a": 18
   }
  ]
 },
 "hook": "So today, we're going to find centres of mass of curved shapes and solids, using calculus. And by the end, you'll be able to find them by integration, for uniform and non-uniform bodies, and decide whether a body on a slope will slide or topple first. The Leaning Tower of Pisa has been tilting for over eight hundred years. So why hasn't it fallen over? Because its centre of mass is still above its base. That one idea is what this lesson is built on.",
 "ideas": [
  "So how do we find the centre of mass of a curved lamina? Chop it into thin vertical strips. Each strip is like a particle. Add them up with integrals: x bar is the integral of x y, over the integral of y. And y bar is a half the integral of y squared, over the integral of y, because each strip's own centre is halfway up.",
  "But what if the body isn't uniform, so its density changes along it? Then the density goes inside each integral. For a rod with density rho of x, x bar is the integral of x rho, over the integral of rho. It's the same weighted average as before, just with a smooth spread of mass.",
  "Now solids of revolution. Spin a curve about the x-axis, and slice the solid into thin discs. Each disc has volume pi y squared d x. So x bar is the integral of pi x y squared, over the integral of pi y squared. The pi cancels, but leave it in until the end so you don't lose track.",
  "Some standard results you can quote. A solid hemisphere has its centre of mass three eighths of r from its flat face. And a solid cone has it a quarter of the height from the base. Have a look at the cone: the wide base pulls the centre of mass down towards it.",
  "What about a body made of two solids, like a cone stuck on a cylinder? Treat each part as a particle at its own centre of mass. For a uniform body, mass is proportional to volume, so use the volumes as the masses. Then it's sum of m x over sum of m, just like before.",
  "And when you hang a solid from a point? Just like a lamina, it hangs with its centre of mass directly below the point of suspension. So draw the line from the point to the centre of mass, make it vertical, and find the angle with trigonometry. Find the centre of mass first, because everything else depends on it.",
  "Now toppling. Put a body on a slope and tilt it more and more. It topples when the vertical line through its centre of mass passes outside the edge of its base. Have a look at the diagram: at the moment of toppling, the centre of mass is directly above the lowest edge.",
  "But it might slide before it topples. A body on a rough slope at angle alpha is about to slide when tan alpha equals mu. So work out both angles: the sliding angle and the toppling angle. Whichever is smaller happens first. That's the classic exam question."
 ],
 "examples": [
  {
   "q": "Find the centre of mass of the uniform lamina under $y = x^2$ from $x = 0$ to $x = 2$.",
   "steps": [
    "\\int_0^2 x^2\\,dx = \\tfrac83",
    "\\bar x = \\dfrac{\\int_0^2 x^3\\,dx}{8/3} = \\dfrac{4}{8/3} = 1.5",
    "\\bar y = \\dfrac{\\frac12\\int_0^2 x^4\\,dx}{8/3} = \\dfrac{16/5}{8/3} = 1.2"
   ],
   "a": "(1.5, 1.2)",
   "say": [
    "First the area: the integral of x squared from nought to two is eight thirds.",
    "x bar is the integral of x cubed, four, divided by eight thirds, which is one point five.",
    "y bar is half the integral of x to the power four, which is sixteen fifths, divided by eight thirds: one point two."
   ]
  },
  {
   "q": "A uniform solid cone has height $12$ cm. How far is its centre of mass from the base?",
   "steps": [
    "\\tfrac14 h \\text{ from the base}",
    "= 3 \\text{ cm}"
   ],
   "a": "3\\text{ cm}",
   "say": [
    "For a solid cone, the centre of mass is a quarter of the height up from the base.",
    "A quarter of twelve is three centimetres."
   ]
  },
  {
   "q": "A uniform cuboid with a $2$ m by $2$ m base and height $6$ m stands on a rough slope. At what angle would it topple, if it does not slide first?",
   "steps": [
    "\\text{It topples when its centre of mass is above the lower edge}",
    "\\tan\\alpha = \\dfrac{1}{3}",
    "\\alpha = 18.4^\\circ"
   ],
   "a": "18.4^\\circ",
   "say": [
    "It topples when the centre of mass is directly above the lower edge of the base.",
    "The centre of mass is three metres up and one metre in from the edge, so tan alpha is one third.",
    "So it topples at about eighteen point four degrees."
   ]
  },
  {
   "q": "A rod of length $2$ m has density $\\rho = 1 + x$ kg m$^{-1}$ at distance $x$ from one end. Find the distance of its centre of mass from that end.",
   "steps": [
    "\\int_0^2 (1 + x)\\,dx = 2 + 2 = 4",
    "\\int_0^2 x(1 + x)\\,dx = 2 + \\tfrac83 = \\tfrac{14}3",
    "\\bar x = \\dfrac{14/3}{4} = \\tfrac76 = 1.17 \\text{ m}"
   ],
   "a": "1.17\\text{ m}",
   "say": [
    "The total mass is the integral of the density: x plus a half x squared from nought to two, which is four.",
    "The moment is the integral of x times the density: a half x squared plus a third x cubed, which is fourteen thirds.",
    "Divide: fourteen thirds over four is seven sixths, about one point one seven metres. That's past the middle, towards the heavier end."
   ]
  },
  {
   "q": "A uniform solid hemisphere of radius $3$ cm is joined by its flat face to a uniform solid cylinder of radius $3$ cm and height $4$ cm, made of the same material. Find the distance of the centre of mass from the joining face.",
   "steps": [
    "\\text{hemisphere: } V = \\tfrac23\\pi(27) = 18\\pi,\\ \\tfrac38(3) = \\tfrac98 \\text{ cm on its side}",
    "\\text{cylinder: } V = \\pi(9)(4) = 36\\pi,\\ 2 \\text{ cm on its side}",
    "\\bar x = \\dfrac{36\\pi(2) - 18\\pi\\left(\\tfrac98\\right)}{54\\pi} = \\dfrac{51.75}{54}",
    "= 0.958 \\text{ cm, inside the cylinder}"
   ],
   "a": "0.958\\text{ cm}",
   "say": [
    "The hemisphere's volume is eighteen pi, and its centre of mass is three eighths of three, nine eighths of a centimetre, on its side of the face.",
    "The cylinder's volume is thirty-six pi, with its centre of mass two centimetres on the other side.",
    "Take the cylinder's side as positive: thirty-six pi times two, minus eighteen pi times nine eighths, over fifty-four pi.",
    "That's about nought point nine five eight centimetres from the face, inside the cylinder."
   ]
  },
  {
   "q": "A uniform solid cone of height $12$ cm and base radius $4$ cm hangs freely from a point on the rim of its base. Find the angle between its axis and the vertical.",
   "steps": [
    "G \\text{ is on the axis, } 3 \\text{ cm from the base}",
    "\\text{The rim point is } 4 \\text{ cm from the axis}",
    "\\tan\\theta = \\tfrac43 \\Rightarrow \\theta = 53.1^\\circ"
   ],
   "a": "53.1^\\circ",
   "say": [
    "The centre of mass is on the axis, a quarter of twelve, three centimetres up from the base.",
    "The point it hangs from is four centimetres out from the axis, on the base.",
    "The line from that point to the centre of mass is vertical, so tan theta is four over three, and theta is about fifty-three point one degrees."
   ]
  },
  {
   "q": "The cuboid that topples at $18.4^\\circ$ stands on a plane whose angle is slowly increased, with $\\mu = 0.3$. Does it slide or topple first?",
   "steps": [
    "\\text{slides when } \\tan\\alpha = 0.3 \\Rightarrow \\alpha = 16.7^\\circ",
    "\\text{topples at } 18.4^\\circ",
    "16.7^\\circ < 18.4^\\circ:\\ \\text{it slides first}"
   ],
   "a": "\\text{slides first}",
   "say": [
    "It's on the point of sliding when tan alpha equals mu, nought point three, which is about sixteen point seven degrees.",
    "It would topple at eighteen point four degrees.",
    "Sixteen point seven comes first, so it slides before it can topple."
   ]
  }
 ]
});

/* The video, written by hand in short parts (one syllabus point each), read by js/vx/build.js. */
(function () {
  const R = String.raw;
  const b = (say, d, o) => Object.assign({say, do: d || []}, o || {});
  const r2 = x => Math.round(x * 100) / 100;
  const turn = (pts, C, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => [r2(C[0] + (x - C[0]) * c - (y - C[1]) * s), r2(C[1] + (x - C[0]) * s + (y - C[1]) * c)]); };
  /* strips under y = sqrt(x) */
  const strip = (x, w) => ({rect: [[r2(x - w / 2), 0], w, r2(Math.sqrt(x))]});
  /* the toy: a hemisphere (radius 3, centre O) and a cone (radius 3, height 8) joined at their plane faces */
  const TOY = [];
  for (let k = 0; k <= 18; k++) { const a = (90 + 10 * k) * Math.PI / 180; TOY.push([r2(3 * Math.cos(a)), r2(3 * Math.sin(a))]); }
  TOY.push([8, 0]);
  const TA = [0, 3], TG = [0.66, 0], TW = -12.42;
  /* a block (base w along the slope, height h) on a slope at deg degrees, its lower corner s along it; G and the vertical through G */
  const blockAt = (deg, s, w, h) => {
    const a = deg * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], n = [-Math.sin(a), Math.cos(a)];
    const P = [s * u[0], s * u[1]], pt = (x, y) => [r2(P[0] + x * u[0] + y * n[0]), r2(P[1] + x * u[1] + y * n[1])];
    const G = pt(w / 2, h / 2);
    return {poly: [pt(0, 0), pt(w, 0), pt(w, h), pt(0, h)], G, down: [G, [G[0], r2(G[0] * Math.tan(a))]], slope: [[0, 0], [r2(8 * u[0]), r2(8 * u[1])]]};
  };
  const BL = d => blockAt(d, 3.2, 1.6, 4);
  /* a point given in the block's own frame (x along the slope from its lower corner, y up from the slope) */
  const onBlock = (deg, s, x, y) => { const a = deg * Math.PI / 180; return [r2((s + x) * Math.cos(a) - y * Math.sin(a)), r2((s + x) * Math.sin(a) + y * Math.cos(a))]; };
  const slopeAt = deg => ({seg: [[0, 0], [r2(8 * Math.cos(deg * Math.PI / 180)), r2(8 * Math.sin(deg * Math.PI / 180))]]});
  /* the cone of the your-turn, scaled by a half (base 3, height 4), on the slope */
  const coneAt = (deg, s) => ({poly: [onBlock(deg, s, 0, 0), onBlock(deg, s, 3, 0), onBlock(deg, s, 1.5, 4)]});
  /* a filled region under y = f(x) as a polygon */
  const under = (f, a, b2) => { const P = [[a, 0]]; for (let i = 0; i <= 40; i++) { const x = a + (b2 - a) * i / 40; P.push([r2(x), r2(f(x))]); } P.push([b2, 0]); return P; };
  /* the toy's two parts, and the toy hung from A */
  const HEMI = TOY.slice(0, 19), CONE = [[0, 3], [8, 0], [0, -3]];
  const hung = pts => turn(pts, TA, TW), HO = turn([[0, 0]], TA, TW)[0], HG = turn([TG], TA, TW)[0], HT = turn([[8, 0]], TA, TW)[0];
  /* the hemisphere of radius 4 of the your-turn, hung from A(0, 4): it turns 20.56 degrees */
  const H4 = []; for (let k = 0; k <= 18; k++) { const a = (90 - 10 * k) * Math.PI / 180; H4.push([r2(4 * Math.cos(a)), r2(4 * Math.sin(a))]); }
  const A4 = [0, 4], T4 = -20.56;
  EL.lec.specs['fm2-com2'].video = { asks: 2, scenes: [

    /* Part 1: a lamina under a curve, x bar */
    { part: 'A lamina under a curve', k: [0], layout: 'split',
      figure: { view: [-0.4, 4.4, -0.3, 4.2], axes: true, grid: false, equal: true },
      beats: [
        b("So today, we're going to find centres of mass with calculus: curved laminas, rods that get heavier along their length, and solids like cones and hemispheres. And by the end, you'll be able to decide whether a body on a slope will topple or slide.",
          [{title: 'A lamina under a curve'}, {draw: [{poly: under(Math.sqrt, 0, 4), color: 'blue', fill: true, id: 'pv'}, {point: [2.4, 0.75], color: 'yellow', label: '$G$?', anchor: 'n', id: 'pg'}]}]),
        b("Here's a problem the last lesson can't solve. A lamina is the region under y equals root x, from x equals nought to four. It's not a triangle, rectangle or semicircle. So where's its centre of mass?",
          [{fade: 'pv'}, {fade: 'pg'}, {draw: [{fn: 'sqrt(x)', domain: [0, 4], color: 'blue', label: R`$y = \sqrt x$`, labelAt: 1.2, anchor: 'nw'}, {shade: {fn: 'sqrt(x)', to2: '0', from: 0, to: 4}, color: 'blue'}]}]),
        b("Calculus gives the answer. Slice the lamina into thin vertical strips. Each strip is almost a rectangle: width delta x, height y.",
          [{draw: [strip(1, 0.3), strip(2, 0.3), strip(3, 0.3)].map((s, i) => Object.assign(s, {color: 'yellow', fill: true, id: 'y' + i}))}]),
        b("Take its density as one per unit area, so the mass of a strip is its area, y delta x. And a strip at position x is like a particle at x.",
          [{draw: Object.assign(strip(2.4, 0.3), {id: 'st', color: 'pink', fill: true})}, {animate: {id: 'st', to: strip(3.6, 0.3), dur: 2.5}, at: 1.5}, {draw: {label: [3.6, 2.05], text: R`$y\,\delta x$`, color: 'pink', anchor: 'n', id: 'stl'}, at: 4.2},
           {text: 'A strip at $x$: mass $y\\,\\delta x$', tone: 'accent'}], {t: 'A strip at $x$ has mass $y\\,\\delta x$.'}),
        b("Now use the particle formula, x bar equals the sum of m x over the sum of m. The sum of x times y delta x, over the sum of y delta x. As the strips get thinner, the sums become integrals.",
          [{math: R`\bar x = \frac{\sum x\,y\,\delta x}{\sum y\,\delta x} \;\to\; \frac{\int xy\,dx}{\int y\,dx}`, id: 'f'}, {box: 'f'}], {pause: 1.5, t: '$\\bar x = \\dfrac{\\sum xy\\,\\delta x}{\\sum y\\,\\delta x} \\to \\dfrac{\\int xy\\,dx}{\\int y\\,dx}$.'}),
        b("The bottom is just the area. The top is the moment about the y axis. So x bar is moment over area, exactly as before.",
          [{text: 'Top: moment about the $y$-axis. Bottom: the area.', tone: 'muted'}, {draw: {seg: [[0, 2.6], [3.6, 2.6]], color: 'pink', label: '$x$', anchor: 'n', id: 'arm'}}]),
        b("Let's do our lamina. The area is the integral of root x from nought to four: two thirds x to the three halves, which is two thirds of eight, sixteen thirds.",
          [{clear: 'board'}, {math: R`\int_0^4 x^{1/2}\,dx = \left[\tfrac23x^{3/2}\right]_0^4 = \tfrac{16}{3}`, id: 's1'}], {t: 'Area: $\\int_0^4 x^{1/2}\\,dx = \\left[\\tfrac23x^{3/2}\\right]_0^4 = \\tfrac{16}{3}$.'}),
        b("The moment is the integral of x times root x, which is x to the three halves. That integrates to two fifths x to the five halves: two fifths of thirty-two, sixty-four fifths.",
          [{math: R`\int_0^4 x^{3/2}\,dx = \left[\tfrac25x^{5/2}\right]_0^4 = \tfrac{64}{5}`, id: 's2'}], {t: 'Moment: $\\int_0^4 x^{3/2}\\,dx = \\left[\\tfrac25x^{5/2}\\right]_0^4 = \\tfrac{64}{5}$.'}),
        b("So x bar is sixty-four fifths divided by sixteen thirds. That's sixty-four times three, over five times sixteen: twelve fifths, two point four.",
          [{math: R`\bar x = \frac{64/5}{16/3} = \frac{12}{5} = 2.4`, id: 's3'}, {box: 's3'}, {fade: 'y0'}, {fade: 'y1'}, {fade: 'y2'}, {fade: 'st'}, {fade: 'stl'}, {fade: 'arm'}, {draw: {seg: [[2.4, 0], [2.4, 2.4]], color: 'yellow', dashed: true, label: R`$\bar x = 2.4$`, labelAt: 1, anchor: 'n'}}], {pause: 1.5, t: '$\\bar x = \\dfrac{64/5}{16/3} = \\dfrac{12}{5} = 2.4$.'}),
        b("Does that look right? More of the area is on the right, where the curve is higher, so x bar should be past the middle, two. It is.",
          [{text: 'Check: more area on the right, so $\\bar x > 2$', tone: 'good'}, {draw: [{shade: {fn: 'sqrt(x)', to2: '0', from: 2, to: 4}, color: 'green'}, {seg: [[2, 0], [2, 1.41]], color: 'muted'}]}], {pause: 1}),
        b("Your turn. A uniform lamina is the region under y equals four minus x squared, from x equals nought to two. Find x bar.",
          [{clear: 'all'}, {try: 'Pause the video and try: the region under y = 4 − x² from x = 0 to 2. Find x̄.', seconds: 30},
           {draw: [{fn: '4-x^2', domain: [0, 2], color: 'blue', label: R`$y = 4 - x^2$`, labelAt: 1.4, anchor: 'ne'}, {shade: {fn: '4-x^2', to2: '0', from: 0, to: 2}, color: 'blue'}]}]),
        b("The area is four x minus x cubed over three, from nought to two: eight minus eight thirds, sixteen thirds. The moment is the integral of four x minus x cubed: eight minus four, which is four. So x bar is four over sixteen thirds: three quarters.",
          [{answer: R`A = \tfrac{16}{3},\ \int_0^2 (4x - x^3)\,dx = 4,\ \bar x = \tfrac34`}, {draw: {seg: [[0.75, 0], [0.75, 3.44]], color: 'yellow', dashed: true, label: R`$\bar x = \tfrac34$`, labelAt: 0.5, anchor: 'e'}}], {pause: 1.4}),
        b("The slip to avoid: forgetting to divide by the area. The integral of x y on its own is a moment, not a position. Sixty-four fifths is way off the lamina.",
          [{clear: 'figure'}, {math: R`\bar x = \int_0^4 x\sqrt x\,dx = 12.8`, id: 'bad'}, {strike: 'bad'},
           {draw: [{fn: 'sqrt(x)', domain: [0, 4], color: 'blue'}, {shade: {fn: 'sqrt(x)', to2: '0', from: 0, to: 4}, color: 'blue'}, {seg: [[2.4, 0], [2.4, 2.4]], color: 'yellow', dashed: true, label: '$2.4$', labelAt: 1, anchor: 'n'},
             {vector: [[2.8, 3.4], [4.3, 3.4]], color: 'pink', label: R`$x = 12.8$`, anchor: 'n'}]}]),
        b("So: x bar is the integral of x y, over the integral of y.",
          [{text: '$\\bar x = \\dfrac{\\int xy\\,dx}{\\int y\\,dx}$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 2: y bar for a lamina */
    { part: 'The y-coordinate of a lamina', k: [0], layout: 'split',
      figure: { view: [-0.4, 4.4, -0.3, 4.2], axes: true, grid: false, equal: true },
      beats: [
        b("We've found how far across the balance point is. But how high up is it? The strips are vertical, so they don't seem to help. Or do they?",
          [{title: 'The $y$-coordinate'}, {draw: [{fn: 'sqrt(x)', domain: [0, 4], color: 'blue'}, {shade: {fn: 'sqrt(x)', to2: '0', from: 0, to: 4}, color: 'blue'}]}]),
        b("They do. Each strip is a thin uniform rectangle, so its own centre of mass is halfway up it, at height y over two.",
          [{draw: [Object.assign(strip(3, 0.3), {id: 'st', color: 'pink', fill: true}), {point: [3, r2(Math.sqrt(3) / 2)], id: 'mid', color: 'yellow'},
            {seg: [[2.7, 0], [2.7, 1.73]], color: 'pink', label: '$y$', anchor: 'w', id: 'hy'}, {seg: [[3.3, 0], [3.3, 0.87]], color: 'yellow', label: R`$\tfrac y2$`, anchor: 'e', id: 'hh'}]}]),
        b("So the strip acts like a particle of mass y delta x, at height a half y. Its moment about the x axis is a half y times y delta x: a half y squared delta x.",
          [{math: R`\text{moment} = \tfrac12y \times y\,\delta x = \tfrac12y^2\,\delta x`, id: 'm'}, {highlight: 'hh'}, {highlight: 'st'}], {t: 'Its moment about the $x$-axis: $\\tfrac12y \\times y\\,\\delta x = \\tfrac12y^2\\,\\delta x$.'}),
        b("Add them up, divide by the area, and let the strips get thin. Y bar is a half the integral of y squared, over the integral of y.",
          [{math: R`\bar y = \frac{\frac12\int y^2\,dx}{\int y\,dx}`, id: 'f'}, {box: 'f'}], {pause: 1.5, t: '$\\bar y = \\dfrac{\\frac12\\int y^2\\,dx}{\\int y\\,dx}$.'}),
        b("Watch out: that's y squared, not x y. And the half is there because each strip balances at half its height.",
          [{text: 'Half of $y^2$: each strip balances at half its height', tone: 'muted'}, {highlight: 'f'}, {highlight: 'mid'}]),
        b("Back to y equals root x from nought to four. Then y squared is just x. So a half the integral of x, from nought to four, is a half of eight, which is four.",
          [{clear: 'board'}, {math: R`\tfrac12\int_0^4 x\,dx = \tfrac12 \times 8 = 4`, id: 's1'}], {t: '$\\tfrac12\\int_0^4 (\\sqrt x)^2\\,dx = \\tfrac12\\int_0^4 x\\,dx = 4$.'}),
        b("The area is sixteen thirds, as before. So y bar is four over sixteen thirds: twelve sixteenths, which is three quarters.",
          [{math: R`\bar y = \frac{4}{16/3} = \frac34`, id: 's2'}, {box: 's2'}, {fade: 'hy'}, {fade: 'hh'}, {draw: {point: [2.4, 0.75], color: 'yellow', label: '$G$', anchor: 'ne'}}], {pause: 1.5, t: '$\\bar y = \\dfrac{4}{16/3} = \\dfrac34$, so $G$ is $(2.4, 0.75)$.'}),
        b("So the centre of mass is at two point four, nought point seven five. Low down and to the right, where most of the material is.",
          [{fade: 'st'}, {fade: 'mid'}, {draw: [{seg: [[2.4, 0], [2.4, 0.75], [0, 0.75]], color: 'yellow', dashed: true}, {label: [2.4, 0], text: '$2.4$', color: 'yellow', anchor: 's'}, {label: [0, 0.75], text: '$0.75$', color: 'yellow', anchor: 'w'}]}], {pause: 1}),
        b("Your turn. For the region under y equals four minus x squared, from nought to two, find y bar. The area is sixteen thirds.",
          [{clear: 'all'}, {try: 'Pause the video and try: the region under y = 4 − x², 0 ≤ x ≤ 2 (area 16/3). Find ȳ.', seconds: 35},
           {draw: [{fn: '4-x^2', domain: [0, 2], color: 'blue', label: R`$y = 4 - x^2$`, labelAt: 1.4, anchor: 'ne'}, {shade: {fn: '4-x^2', to2: '0', from: 0, to: 2}, color: 'blue'}]}]),
        b("Y squared is sixteen minus eight x squared plus x to the fourth. Its integral from nought to two is thirty-two minus sixty-four thirds plus thirty-two fifths: two five six over fifteen. Half of that is one two eight over fifteen. Divide by sixteen thirds: y bar is one point six.",
          [{answer: R`\tfrac12\int_0^2 (4 - x^2)^2\,dx = \tfrac{128}{15},\ \bar y = \tfrac{128/15}{16/3} = 1.6`}, {draw: {point: [0.75, 1.6], color: 'yellow', label: R`$(0.75, 1.6)$`, anchor: 'n'}}], {pause: 1.4}),
        b("The common slip: forgetting the half, and getting y bar equals one point five. That's twice the right answer.",
          [{clear: 'figure'}, {math: R`\bar y = \frac{\int y^2\,dx}{\int y\,dx} = 1.5`, id: 'bad'}, {strike: 'bad'},
           {draw: [{fn: 'sqrt(x)', domain: [0, 4], color: 'blue'}, {shade: {fn: 'sqrt(x)', to2: '0', from: 0, to: 4}, color: 'blue'}, {point: [2.4, 1.5], color: 'pink', label: '$1.5$', anchor: 'nw'}, {point: [2.4, 0.75], color: 'yellow', label: '$0.75$', anchor: 'se'}]}]),
        b("So: y bar is a half the integral of y squared, over the integral of y.",
          [{text: '$\\bar y = \\dfrac{\\frac12\\int y^2\\,dx}{\\int y\\,dx}$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 3: non-uniform rods */
    { part: 'Non-uniform bodies', k: [1], layout: 'split',
      figure: { view: [-0.4, 8.4, -1.2, 3.6], axes: false, equal: true },
      beats: [
        b("A baseball bat is thin at the handle and thick at the end. So its balance point isn't in the middle. How do we find it?",
          [{title: 'Non-uniform bodies'}, {draw: [{poly: [[0, -0.12], [0, 0.12], [5, 0.3], [8, 0.62], [8, -0.62], [5, -0.3]], color: 'blue', fill: true}, {label: [0.4, 0.2], text: 'handle', anchor: 'n'}, {label: [7.4, 0.7], text: 'heavy end', anchor: 'n'}, {point: [5.6, 0], color: 'yellow', label: '$G$?', anchor: 's'}]}]),
        b("A non-uniform body has a density that changes from place to place. For a rod along the x axis, we write the density, the mass per unit length, as rho of x.",
          [{text: 'Density $\\rho(x)$: mass per unit length', tone: 'accent'}, {clear: 'figure'},
           {draw: [{seg: [[0, 0], [8, 0]], color: 'white'}, {bars: {values: [1.125, 1.375, 1.625, 1.875, 2.125, 2.375, 2.625, 2.875], x0: 0.5, width: 0.92}, color: 'blue', id: 'rho'}, {label: [0.2, 3.1], text: R`$\rho(x)$`, color: 'blue', anchor: 'e'}, {label: [0, -0.7], text: '$0$'}, {label: [8, -0.7], text: '$2$ m'}]}],
          {t: 'For a rod along the $x$-axis, the density (mass per unit length) is $\\rho(x)$.'}),
        b("Cut the rod into tiny pieces of length delta x. A piece at x has mass rho of x delta x. It's a particle at x.",
          [{math: R`\delta m = \rho(x)\,\delta x`, id: 'dm'}, {draw: {rect: [[5.04, 0], 0.92, 2.375], color: 'pink', fill: true, label: R`$\rho\,\delta x$`, id: 'pc'}}], {t: 'A piece at $x$ has mass $\\delta m = \\rho(x)\\,\\delta x$.'}),
        b("So the particle formula becomes integrals again: x bar is the integral of x rho of x, over the integral of rho of x. The density goes in both.",
          [{math: R`\bar x = \frac{\int x\rho(x)\,dx}{\int \rho(x)\,dx}`, id: 'f'}, {box: 'f'}], {pause: 1.5, t: '$\\bar x = \\dfrac{\\int x\\rho(x)\\,dx}{\\int \\rho(x)\\,dx}$.'}),
        b("The bottom integral is the total mass. The top is the total moment. And for a uniform rod, rho is a constant, it cancels, and x bar comes out as the midpoint. Good.",
          [{text: 'Uniform: $\\rho$ cancels and $\\bar x$ is the midpoint', tone: 'muted'}, {fade: 'pc'}, {animate: {id: 'rho', to: {bars: {values: [2, 2, 2, 2, 2, 2, 2, 2]}}, dur: 1.5}},
           {draw: {poly: [[3.8, -0.05], [4.2, -0.05], [4, -0.75]], color: 'muted', fill: true, id: 'mp'}}]),
        b("Here's one. A rod of length two metres has density one plus x kilograms per metre, at x metres from the end. Find its mass and its centre of mass.",
          [{clear: 'board'}, {text: 'A rod of length $2$ m has $\\rho = 1 + x$ kg m$^{-1}$. Find its mass and $\\bar x$.', id: 'q'}, {fade: 'mp'}, {animate: {id: 'rho', to: {bars: {values: [1.125, 1.375, 1.625, 1.875, 2.125, 2.375, 2.625, 2.875]}}, dur: 1.5}}], {t: 'A rod of length $2$ m has density $\\rho = 1 + x$ kg m$^{-1}$. Find its mass and centre of mass.'}),
        b("The mass is the integral of one plus x from nought to two: x plus a half x squared, which is two plus two, four kilograms.",
          [{math: R`M = \int_0^2 (1 + x)\,dx = 2 + 2 = 4\ \text{kg}`, id: 's1'}, {highlight: 'rho'}, {draw: {label: [4, 3.1], text: R`$M = 4$ kg`, color: 'white', anchor: 'n', id: 'ml'}}], {t: '$M = \\int_0^2 (1 + x)\\,dx = 4$ kg.'}),
        b("The moment is the integral of x plus x squared: a half x squared plus a third x cubed. That's two plus eight thirds, fourteen thirds.",
          [{math: R`\int_0^2 (x + x^2)\,dx = 2 + \tfrac83 = \tfrac{14}{3}`, id: 's2'}, {fade: 'ml'}, {draw: {seg: [[0, 3.2], [6.5, 3.2]], color: 'pink', label: '$x$', anchor: 'n', id: 'arm'}}], {t: '$\\int_0^2 (x + x^2)\\,dx = 2 + \\tfrac83 = \\tfrac{14}{3}$.'}),
        b("So x bar is fourteen thirds over four, which is seven sixths: about one point one seven metres. Past the middle, towards the heavy end.",
          [{math: R`\bar x = \frac{14/3}{4} = \frac76 \approx 1.17\ \text{m}`, id: 's3'}, {box: 's3'}, {fade: 'arm'}, {draw: {poly: [[4.47, -0.05], [4.87, -0.05], [4.67, -0.75]], color: 'yellow', fill: true, label: R`$\tfrac76$ m`, anchor: 's'}}], {pause: 1.5, t: '$\\bar x = \\dfrac{14/3}{4} = \\dfrac76 \\approx 1.17$ m.'}),
        b("The same idea works for a lamina whose density changes: put the density into every integral, as a weight on each strip.",
          [{text: 'Density goes inside every integral', tone: 'good'}]),
        b("Your turn. A rod of length three metres has density k x squared at distance x from one end. Find its centre of mass.",
          [{clear: 'all'}, {try: 'Pause the video and try: a rod of length 3 m with density kx². Find x̄.', seconds: 25},
           {draw: [{seg: [[0, 0], [8, 0]], color: 'white'}, {bars: {values: [0, 1, 2, 3, 4, 5, 6, 7].map(i => r2(((i + 0.5) * 3 / 8) ** 2 / 3)), x0: 0.5, width: 0.92}, color: 'blue'}, {label: [0, -0.7], text: '$0$'}, {label: [8, -0.7], text: '$3$ m'}, {label: [0.2, 2.9], text: R`$\rho = kx^2$`, color: 'blue', anchor: 'e'}]}]),
        b("The k cancels. The integral of x cubed from nought to three is eighty-one quarters, and of x squared is nine. So x bar is eighty-one quarters over nine, which is nine quarters: two point two five metres.",
          [{answer: R`\bar x = \frac{\int_0^3 x^3\,dx}{\int_0^3 x^2\,dx} = \frac{81/4}{9} = 2.25\ \text{m}`}, {draw: {poly: [[5.8, -0.05], [6.2, -0.05], [6, -0.75]], color: 'yellow', fill: true, label: '$2.25$ m', anchor: 's'}}], {pause: 1.4}),
        b("The mistake to avoid: dividing by the length instead of the mass. Fourteen thirds over two gives two point three three, which is past the end of the rod. Divide by the integral of rho.",
          [{clear: 'figure'}, {math: R`\bar x = \frac{14/3}{2}`, id: 'bad'}, {strike: 'bad'},
           {draw: [{seg: [[0, 0], [8, 0]], color: 'white'}, {bars: {values: [1.125, 1.375, 1.625, 1.875, 2.125, 2.375, 2.625, 2.875], x0: 0.5, width: 0.92}, color: 'blue'}, {label: [8, -0.7], text: '$2$ m'},
             {vector: [[6.6, 3.3], [8.3, 3.3]], color: 'pink', label: R`$2.33$ m`, anchor: 'n'}, {poly: [[4.47, -0.05], [4.87, -0.05], [4.67, -0.75]], color: 'yellow', fill: true}]}]),
        b("So: for a non-uniform body, put the density inside the integrals.",
          [{text: '$\\bar x = \\dfrac{\\int x\\rho\\,dx}{\\int \\rho\\,dx}$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 4: solids of revolution */
    { part: 'Solids of revolution', k: [2, 3], layout: 'split',
      figure: { view: [-0.6, 3.6, -3.4, 3.4], axes: true, grid: false, equal: true },
      beats: [
        b("Why does a wobbly toy with a round bottom always stand back up? Its centre of mass is low, inside the heavy hemisphere. To find it, we need the centre of mass of a solid.",
          [{title: 'Solids of revolution'}, {draw: [{poly: [[0, -3], ...Array.from({length: 19}, (_, k) => [r2(3 * Math.cos((-90 + 10 * k) * Math.PI / 180)), r2(3 * Math.sin((-90 + 10 * k) * Math.PI / 180))]), [0, 3]], color: 'blue', fill: true, id: 'h0'},
            {point: [1.125, 0], color: 'yellow', label: '$G$?', anchor: 'n', id: 'g0'}]}]),
        b("A solid of revolution is made by turning a curve y equals f of x through a full turn about the x axis. Turn a quarter circle, and you get a hemisphere.",
          [{fade: 'h0'}, {fade: 'g0'}, {draw: [{fn: 'sqrt(9-x^2)', domain: [0, 3], color: 'blue', label: R`$y = \sqrt{r^2 - x^2}$`}, {fn: '-sqrt(9-x^2)', domain: [0, 3], color: 'blue', dashed: true},
            {param: ['0.22*3*cos(t)', '3*sin(t)'], t: [0, 6.283], color: 'muted', dashed: true}]}]),
        b("Slice it into thin discs at right angles to the axis. A disc at x has radius y and thickness delta x, so its volume is pi y squared delta x.",
          [{draw: {param: ['a+0.22*sqrt(9-a^2)*cos(t)', 'sqrt(9-a^2)*sin(t)'], t: [0, 6.283], params: {a: 0.3}, id: 'disc', color: 'yellow'}},
           {animate: {id: 'disc', to: {params: {a: 1.6}}, dur: 3}, at: 1.5}, {math: R`\delta V = \pi y^2\,\delta x`, id: 'dv'},
           {draw: {seg: [[1.6, 0], [1.6, 2.54]], color: 'pink', label: '$y$', anchor: 'w', id: 'rad'}, at: 4.8}], {t: 'A disc at $x$ has volume $\\delta V = \\pi y^2\\,\\delta x$.'}),
        b("By symmetry, each disc's centre of mass is on the axis, at x. So x bar is the integral of pi x y squared, over the integral of pi y squared.",
          [{math: R`\bar x = \frac{\int \pi xy^2\,dx}{\int \pi y^2\,dx}`, id: 'f'}, {box: 'f'}, {draw: {point: [1.6, 0], color: 'yellow', label: '$x$', anchor: 'se', id: 'dx'}}], {pause: 1.5, t: '$\\bar x = \\dfrac{\\int \\pi xy^2\\,dx}{\\int \\pi y^2\\,dx}$.'}),
        b("Now let's prove the hemisphere result. For radius r, y squared is r squared minus x squared, from nought to r. The pis cancel.",
          [{clear: 'board'}, {math: R`y^2 = r^2 - x^2,\quad 0 \le x \le r`, id: 'h0'}], {t: 'For the hemisphere: $y^2 = r^2 - x^2$, $0 \\le x \\le r$.'}),
        b("The bottom: the integral of r squared minus x squared is r cubed minus a third r cubed, two thirds r cubed.",
          [{math: R`\int_0^r (r^2 - x^2)\,dx = \tfrac23r^3`, id: 'h1'}], {t: '$\\int_0^r (r^2 - x^2)\\,dx = \\tfrac23r^3$.'}),
        b("The top: the integral of r squared x minus x cubed is a half r to the fourth minus a quarter r to the fourth, so a quarter r to the fourth.",
          [{math: R`\int_0^r (r^2x - x^3)\,dx = \tfrac14r^4`, id: 'h2'}], {t: '$\\int_0^r (r^2x - x^3)\\,dx = \\tfrac14r^4$.'}),
        b("Divide: a quarter r to the fourth over two thirds r cubed is three eighths r. So a solid hemisphere has its centre of mass three eighths of r from the flat face.",
          [{math: R`\bar x = \frac{\frac14r^4}{\frac23r^3} = \frac38r`, id: 'h3'}, {box: 'h3'}, {fade: 'disc'}, {fade: 'rad'}, {fade: 'dx'}, {draw: {point: [1.125, 0], color: 'yellow', label: R`$\tfrac38r$`, anchor: 'n'}}], {pause: 1.5, t: '$\\bar x = \\dfrac{\\frac14r^4}{\\frac23r^3} = \\dfrac38r$.'}),
        b("The same method on a cone, made by turning y equals r x over h, gives three quarters of h from the vertex. That's a quarter of h from the base. Both of these are in the formula book.",
          [{math: R`\text{cone: } \tfrac34h \text{ from the vertex} = \tfrac14h \text{ from the base}`, id: 'cone'}, {clear: 'figure'},
           {draw: [{fn: '2*x/3', domain: [0, 3], color: 'green', label: R`$y = \tfrac{r}{h}x$`, labelAt: 1.5, anchor: 'nw'}, {fn: '-2*x/3', domain: [0, 3], color: 'green', dashed: true}, {seg: [[3, -2], [3, 2]], color: 'green'},
             {point: [2.25, 0], color: 'yellow', label: R`$\tfrac34h$`, anchor: 'n'}, {label: [0, 0], text: 'vertex', anchor: 'nw'}]}], {pause: 1.3, t: 'A solid cone: $\\tfrac34h$ from the vertex, so $\\tfrac14h$ from the base.'}),
        b("Your turn. The region under y equals x squared, from nought to one, is turned through a full turn about the x axis. Find x bar for the uniform solid.",
          [{clear: 'all'}, {try: 'Pause the video and try: y = x², 0 ≤ x ≤ 1, turned about the x-axis. Find x̄ for the solid.', seconds: 30},
           {draw: [{fn: 'x^2', domain: [0, 1], color: 'blue', label: R`$y = x^2$`, anchor: 'ne'}, {fn: '-x^2', domain: [0, 1], color: 'blue', dashed: true}, {param: ['1+0.22*cos(t)', 'sin(t)'], t: [0, 6.283], color: 'muted', dashed: true}]}]),
        b("Y squared is x to the fourth. The top is the integral of x to the fifth, a sixth. The bottom is the integral of x to the fourth, a fifth. So x bar is a sixth over a fifth: five sixths.",
          [{answer: R`\bar x = \frac{\int_0^1 x^5\,dx}{\int_0^1 x^4\,dx} = \frac{1/6}{1/5} = \frac56`}, {draw: {seg: [[0.833, 0], [0.833, -1.8]], color: 'yellow', dashed: true, label: R`$\bar x = \tfrac56$`, labelAt: 1, anchor: 's', id: 'g56'}}], {pause: 1.4}),
        b("The mistake to avoid: using y instead of y squared, as if it were a lamina. That gives the lamina's x bar, three quarters, not the solid's.",
          [{math: R`\bar x = \frac{\int x^3\,dx}{\int x^2\,dx} = \tfrac34`, id: 'bad'}, {strike: 'bad'}, {draw: {seg: [[0.75, 0], [0.75, 1.8]], color: 'pink', dashed: true, label: R`$\tfrac34$`, labelAt: 1, anchor: 'n'}}]),
        b("So: for a solid of revolution, use pi y squared as the mass of each slice. A hemisphere balances at three eighths r, a cone at a quarter h from its base.",
          [{text: 'Solid: $\\bar x = \\dfrac{\\int xy^2\\,dx}{\\int y^2\\,dx}$; hemisphere $\\frac38r$, cone $\\frac14h$ from the base', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 5: composite bodies */
    { part: 'Composite bodies', k: [4], layout: 'split',
      figure: { view: [-3.6, 8.6, -4, 4], axes: false, equal: true },
      beats: [
        b("Here's that toy: a solid hemisphere with a solid cone stuck on top, the same material all through. Where's its centre of mass?",
          [{title: 'Composite bodies'}, {draw: [{poly: TOY, id: 'toy', color: 'blue', fill: true}, {seg: [[0, -3], [0, 3]], color: 'muted', dashed: true}, {seg: [[-3.4, 0], [8.4, 0]], color: 'muted', dashed: true}]}]),
        b("Same method as for laminas. Treat each part as a particle at its own centre of mass. For solids of the same density, the masses are proportional to the volumes.",
          [{text: 'Each part: a particle at its own $G$, mass $\\propto$ volume', tone: 'accent'}, {draw: [{poly: HEMI, color: 'pink', id: 'ph'}, {poly: CONE, color: 'green', id: 'pc'}]}]),
        b("Say the hemisphere has radius three centimetres, and the cone has radius three and height eight, joined at their flat faces. Measure x from the centre of the flat face, positive into the cone.",
          [{text: 'Hemisphere: $r = 3$. Cone: $r = 3$, $h = 8$. $x$ from the common face, into the cone.', id: 'q'},
           {draw: [{seg: [[-1.9, 2.33], [0, 0]], color: 'pink', label: '$3$', anchor: 'sw', id: 'r3'}, {seg: [[0, -3.5], [8, -3.5]], color: 'green', label: '$8$', anchor: 's', id: 'h8'}, {vector: [[0, 3.5], [1.6, 3.5]], color: 'white', label: '$x$', anchor: 'n', id: 'xd'}]}], {t: 'Hemisphere of radius $3$ cm; cone of radius $3$ cm and height $8$ cm; $x$ measured from the common face, into the cone.'}),
        b("The hemisphere's volume is two thirds pi r cubed: eighteen pi. Its centre of mass is three eighths of three behind the face: minus nine eighths.",
          [{fade: 'r3'}, {fade: 'h8'}, {draw: {point: [-1.125, 0], color: 'pink', label: R`$-\tfrac98$`, anchor: 's'}},
           {table: [['', 'volume', R`$\bar x$`], ['hemisphere', R`$18\pi$`, R`$-\tfrac98$`], ['cone', R`$24\pi$`, '$2$'], ['toy', R`$42\pi$`, R`$\bar x$`]]}], {t: 'Hemisphere: volume $\\tfrac23\\pi(3^3) = 18\\pi$, at $-\\tfrac38(3) = -\\tfrac98$.'}),
        b("The cone's volume is a third pi r squared h: a third of pi times nine times eight, twenty-four pi. Its centre of mass is a quarter of eight from the base: two.",
          [{draw: {point: [2, 0], color: 'green', label: '$2$', anchor: 's'}}], {t: 'Cone: volume $\\tfrac13\\pi(3^2)(8) = 24\\pi$, at $\\tfrac14(8) = 2$.'}),
        b("Moments: eighteen pi times minus nine eighths, plus twenty-four pi times two, equals forty-two pi times x bar. The pis cancel.",
          [{math: R`18\left(-\tfrac98\right) + 24(2) = 42\bar x`, id: 's1'}, {draw: [{label: [-1.6, 1.4], text: R`$18\pi$`, color: 'pink', anchor: 'c'}, {label: [3, 1.2], text: R`$24\pi$`, color: 'green', anchor: 'c'}]}], {t: '$18\\pi\\left(-\\tfrac98\\right) + 24\\pi(2) = 42\\pi\\,\\bar x$.'}),
        b("That's minus twenty point two five plus forty-eight, twenty-seven point seven five. Over forty-two, x bar is about nought point six six one centimetres, just inside the cone.",
          [{math: R`\bar x = \frac{27.75}{42} \approx 0.661\ \text{cm}`, id: 's2'}, {box: 's2'}, {draw: {point: [0.661, 0], color: 'yellow', label: '$G$', anchor: 'n'}}], {pause: 1.5, t: '$\\bar x = \\dfrac{27.75}{42} \\approx 0.661$ cm into the cone.'}),
        b("Your turn. A solid is a cylinder of radius two and height six, with a solid hemisphere of radius two on top, same material. Find the distance of its centre of mass from the flat base of the cylinder.",
          [{clear: 'all'}, {try: 'Pause the video and try: cylinder (r = 2, h = 6) with a hemisphere (r = 2) on top. Find the distance of G from the flat base.', seconds: 35},
           {draw: [{rect: [[0, -2], 6, 4], color: 'blue', fill: true}, {arc: [[6, 0], 2, -90, 90], color: 'blue'}, {seg: [[-0.5, 0], [8.4, 0]], color: 'muted', dashed: true}, {label: [0, -2], text: 'base', anchor: 'sw'}, {seg: [[0, -2.6], [6, -2.6]], color: 'muted', label: '$6$', anchor: 's'}]}]),
        b("The cylinder has volume twenty-four pi, at three. The hemisphere has volume sixteen thirds pi, at six plus three eighths of two, which is six point seven five. So x bar is seventy-two plus thirty-six, over twenty-four plus sixteen thirds: about three point six eight.",
          [{answer: R`\bar x = \frac{24(3) + \frac{16}{3}(6.75)}{24 + \frac{16}{3}} = \frac{108}{88/3} \approx 3.68`},
           {draw: [{point: [3, 0], color: 'blue', label: '$3$', anchor: 's'}, {point: [6.75, 0], color: 'pink', label: '$6.75$', anchor: 's'}, {point: [3.68, 0], color: 'yellow', label: '$3.68$', anchor: 'n'}]}], {pause: 1.4}),
        b("The mistake to avoid: putting the cone's centre of mass a quarter of h from the vertex. It's a quarter from the base, three quarters from the vertex. With the wrong one, the answer moves well into the cone.",
          [{clear: 'figure'}, {math: R`\text{cone at } \tfrac14h \text{ from the vertex: } x = 6`, id: 'bad'}, {strike: 'bad'},
           {draw: [{poly: TOY, color: 'blue', fill: true}, {seg: [[-3.4, 0], [8.4, 0]], color: 'muted', dashed: true}, {point: [6, 0], color: 'pink', label: '$6$', anchor: 'n'}, {point: [2, 0], color: 'green', label: '$2$', anchor: 's'}]}]),
        b("So: a composite body is a table of parts, with volumes as masses and each part at its own centre of mass.",
          [{text: 'Composite solid: volumes as masses, $\\bar x = \\dfrac{\\sum mx}{\\sum m}$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 6: hanging freely */
    { part: 'Bodies hanging freely', k: [5], layout: 'split',
      figure: { view: [-3.6, 8.6, -4.2, 4.6], axes: false, equal: true },
      beats: [
        b("Hang the toy from a point on the rim of its flat face. It swings round and settles at a tilt. At what angle?",
          [{title: 'Bodies hanging freely'}, {draw: [{poly: TOY, id: 'toy', color: 'blue', fill: true}, {seg: [[0, -3], [0, 3]], id: 'face', color: 'white'}, {point: TA, color: 'white', label: '$A$'}, {point: TG, id: 'G', color: 'yellow', label: '$G$'}]}]),
        b("Just like a lamina: a body hanging freely from a point settles with its centre of mass vertically below that point. The weight then passes through the pivot and has no turning effect.",
          [{text: 'Hanging freely: $G$ vertically below the point of suspension', tone: 'accent', id: 'r'}, {box: 'r'},
           {animate: {id: 'toy', to: {poly: turn(TOY, TA, TW)}, dur: 2.5}, at: 1.5}, {animate: {id: 'face', to: {seg: turn([[0, -3], [0, 3]], TA, TW)}, dur: 2.5}, at: 1.5}, {animate: {id: 'G', to: {point: turn([TG], TA, TW)[0]}, dur: 2.5}, at: 1.5},
           {draw: {seg: [TA, [0, -4]], color: 'muted', dashed: true}, at: 4.2}], {pause: 1}),
        b("So draw the right angled triangle. A is on the rim, three from the centre O of the face. G is on the axis, nought point six six one from O. The angle at O is a right angle.",
          [{math: R`OA = 3,\quad OG = 0.661`, id: 's1'}, {draw: [{seg: [HO, HG], color: 'green'}, {angle: [TA, HO, HG], right: true, color: 'green'}, {point: HO, color: 'white', label: '$O$', anchor: 'w'}]}], {t: '$OA = 3$ (the radius), $OG = 0.661$, and the angle $AOG$ is a right angle.'}),
        b("The line A G is vertical. So the angle between the flat face and the vertical is the angle O A G. Its tan is O G over O A: nought point six six one over three.",
          [{math: R`\tan\theta = \frac{0.661}{3},\quad \theta \approx 12.4^\circ`, id: 's2'}, {box: 's2'}, {draw: {angle: [HO, TA, HG], label: R`$\theta$`, id: 'th'}}], {pause: 1.5, t: '$\\tan\\theta = \\dfrac{OG}{OA} = \\dfrac{0.661}{3}$, so $\\theta \\approx 12.4^\\circ$.'}),
        b("So the flat face hangs at about twelve point four degrees to the vertical. Small, because G is close to the face.",
          [{text: 'The face is $12.4^\\circ$ from the vertical', tone: 'good'}, {highlight: 'th'}, {draw: {label: [-0.9, 1.6], text: R`$12.4^\circ$`, color: 'yellow', anchor: 'w'}}]),
        b("If the question asks for the angle between the axis and the vertical instead, it's the other angle in the triangle: ninety minus twelve point four, about seventy-seven point six degrees. Read the question carefully.",
          [{math: R`\text{axis: } 90^\circ - 12.4^\circ \approx 77.6^\circ`, id: 's3'}, {draw: [{seg: [HO, HT], color: 'pink', dashed: true}, {angle: [TA, HG, HT], color: 'pink', label: R`$77.6^\circ$`}]}], {pause: 1.2}),
        b("Your turn. A solid hemisphere of radius four centimetres hangs freely from a point on the rim of its flat face. Find the angle between the flat face and the vertical.",
          [{clear: 'all'}, {try: 'Pause the video and try: a solid hemisphere of radius 4 cm hangs from a point on the rim of its flat face. Find the angle between the face and the vertical.', seconds: 25},
           {draw: [{poly: H4, color: 'blue', fill: true, id: 'h4'}, {point: A4, color: 'white', label: '$A$', anchor: 'n'}, {point: [1.5, 0], color: 'yellow', label: '$G$', anchor: 'e', id: 'g4'}]}]),
        b("G is three eighths of four, one point five, from the centre of the face. So tan theta is one point five over four, and theta is about twenty point six degrees.",
          [{answer: R`\tan\theta = \frac{1.5}{4},\ \theta \approx 20.6^\circ`}, {animate: {id: 'h4', to: {poly: turn(H4, A4, T4)}, dur: 2}, at: 0.5}, {animate: {id: 'g4', to: {point: turn([[1.5, 0]], A4, T4)[0]}, dur: 2}, at: 0.5},
           {draw: [{seg: [A4, [0, -4]], color: 'muted', dashed: true}, {angle: [turn([[0, 0]], A4, T4)[0], A4, [0, 0]], label: R`$20.6^\circ$`}], at: 2.7}], {pause: 1.4}),
        b("The mistake to avoid: inverting the tan, three over nought point six six one, which gives seventy-seven point six degrees for the face. That's the axis. A sketch prevents it.",
          [{clear: 'figure'}, {math: R`\tan\theta = \frac{3}{0.661}`, id: 'bad'}, {strike: 'bad'},
           {draw: [{poly: hung(TOY), color: 'blue', fill: true}, {seg: [TA, [0, -4]], color: 'muted', dashed: true}, {seg: hung([[0, -3], [0, 3]]), color: 'white'}, {angle: [HO, TA, HG], label: R`$12.4^\circ$`}, {angle: [TA, HG, HT], color: 'pink', label: R`$77.6^\circ$`}]}]),
        b("So: hanging freely, G is directly below the pivot; a right angled triangle gives the angle.",
          [{text: 'Hanging: $G$ below the pivot; $\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$ from a sketch', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 7: toppling or sliding */
    { part: 'Toppling or sliding', k: [6, 7], layout: 'split',
      figure: { view: [-0.4, 8.4, -0.4, 7.4], axes: false, equal: true },
      beats: [
        b("Put a tall box on a plank and slowly lift one end. Either it slides down, or it tips over. Which happens first? It depends on its shape and on friction.",
          [{title: 'Toppling or sliding'}, {draw: [{seg: [[0, 0], [8, 0]], color: 'muted'}, {seg: BL(0).slope, id: 'sl', color: 'white'}, {poly: BL(0).poly, id: 'box', color: 'blue', fill: true},
            {point: BL(0).G, id: 'G', color: 'yellow', label: '$G$'}, {seg: BL(0).down, id: 'dn', color: 'yellow', dashed: true}]}]),
        b("First, toppling. The box tips about its lower corner when its weight, acting down through G, passes outside the base. On the point of toppling, G is vertically above that corner.",
          [{animate: {id: 'sl', to: {seg: BL(12).slope}, dur: 2}, at: 1}, {animate: {id: 'box', to: {poly: BL(12).poly}, dur: 2}, at: 1}, {animate: {id: 'G', to: {point: BL(12).G}, dur: 2}, at: 1}, {animate: {id: 'dn', to: {seg: BL(12).down}, dur: 2}, at: 1},
           {animate: {id: 'sl', to: {seg: BL(21.8).slope}, dur: 2}, at: 3.4}, {animate: {id: 'box', to: {poly: BL(21.8).poly}, dur: 2}, at: 3.4}, {animate: {id: 'G', to: {point: BL(21.8).G}, dur: 2}, at: 3.4}, {animate: {id: 'dn', to: {seg: BL(21.8).down}, dur: 2}, at: 3.4},
           {text: 'Topples when the vertical through $G$ passes the lower edge', tone: 'accent'}]),
        b("Look at the right angled triangle. Its sides are half the base width, along the slope, and the height of G, at right angles to it. The angle at G equals the slope angle. So on the point of toppling, tan alpha is the half width over the height of G.",
          [{math: R`\tan\alpha = \frac{\text{half width}}{\text{height of } G}`, id: 'top'}, {box: 'top'},
           {draw: [{seg: [onBlock(21.8, 3.2, 0, 0), onBlock(21.8, 3.2, 0.8, 0)], color: 'green', id: 'hw'}, {seg: [onBlock(21.8, 3.2, 0.8, 0), BL(21.8).G], color: 'pink', id: 'hg'},
             {angle: [onBlock(21.8, 3.2, 0, 0), BL(21.8).G, onBlock(21.8, 3.2, 0.8, 0)], label: R`$\alpha$`, id: 'aG'}, {angle: [[8, 0], [0, 0], [7.43, 2.97]], label: R`$\alpha$`, id: 'aS'}]}], {pause: 1.5, t: 'On the point of toppling: $\\tan\\alpha = \\dfrac{\\text{half width}}{\\text{height of } G}$.'}),
        b("Now sliding. On the slope, the weight's component down the slope is m g sin alpha, and the normal reaction is m g cos alpha. Friction can be at most mu m g cos alpha.",
          [{math: R`mg\sin\alpha \le \mu mg\cos\alpha`, id: 'sl1'}, {fade: 'hw'}, {fade: 'hg'}, {fade: 'aG'},
           {draw: [{vector: [BL(21.8).G, [BL(21.8).G[0], r2(BL(21.8).G[1] - 2)]], color: 'white', label: '$mg$', anchor: 'e', id: 'W'}, {vector: [onBlock(21.8, 3.2, 1.6, 0), onBlock(21.8, 3.2, 3, 0)], color: 'pink', label: '$F$', anchor: 'se', id: 'Fr'},
             {vector: [onBlock(21.8, 3.2, 0.3, 0), onBlock(21.8, 3.2, 0.3, 1.5)], color: 'green', label: '$R$', anchor: 'w', id: 'Rn'}]}], {t: 'No sliding while $mg\\sin\\alpha \\le \\mu mg\\cos\\alpha$.'}),
        b("So it's on the point of sliding when tan alpha equals mu. Notice: the shape doesn't matter at all, just the friction.",
          [{math: R`\tan\alpha = \mu`, id: 'sl2'}, {box: 'sl2'}], {pause: 1.5, t: 'On the point of sliding: $\\tan\\alpha = \\mu$.'}),
        b("So work out both angles. Whichever is smaller is reached first, as the slope gets steeper. That's what happens.",
          [{text: 'Find both angles; the smaller one happens first', tone: 'good', id: 'cmp'}, {box: 'cmp'}, {fade: 'W'}, {fade: 'Fr'}, {fade: 'Rn'},
           {draw: [{...slopeAt(21.8), color: 'yellow', dashed: true, label: 'topple', labelAt: 0.95, anchor: 'se', id: 'l1'}, {...slopeAt(35), color: 'pink', dashed: true, label: 'slide', labelAt: 0.95, anchor: 'nw', id: 'l2'}]}], {pause: 1.3}),
        b("Here's an example. A uniform cuboid has a base four centimetres wide, along the slope, and height ten centimetres. Mu is nought point five. Does it slide or topple first?",
          [{clear: 'all'}, {text: 'Cuboid: base $4$ cm (along the slope), height $10$ cm, $\\mu = 0.5$. Slide or topple first?', id: 'q'},
           {draw: [{seg: [[0, 0], [8, 0]], color: 'muted'}, {seg: BL(0).slope, id: 'sl', color: 'white'}, {poly: BL(0).poly, id: 'box', color: 'blue', fill: true}, {point: BL(0).G, id: 'G', color: 'yellow'},
             {label: [4, 0], text: '$4$', anchor: 's', id: 'w4'}, {label: [4.8, 2], text: '$10$', anchor: 'e', id: 'h10'}]}], {t: 'A uniform cuboid, base $4$ cm along the slope, height $10$ cm, $\\mu = 0.5$. Does it slide or topple first?'}),
        b("Toppling: half the width is two, and G is five up. Tan alpha is two fifths, so alpha is about twenty-one point eight degrees.",
          [{math: R`\tan\alpha = \tfrac25,\quad \alpha \approx 21.8^\circ`, id: 's1'}, {fade: 'w4'}, {fade: 'h10'},
           {animate: {id: 'sl', to: {seg: BL(21.8).slope}, dur: 2}}, {animate: {id: 'box', to: {poly: BL(21.8).poly}, dur: 2}}, {animate: {id: 'G', to: {point: BL(21.8).G}, dur: 2}},
           {draw: [{seg: BL(21.8).down, color: 'yellow', dashed: true}, {angle: [[8, 0], [0, 0], [7.43, 2.97]], label: R`$21.8^\circ$`}], at: 2.6}], {t: 'Toppling: $\\tan\\alpha = \\tfrac25$, $\\alpha \\approx 21.8^\\circ$.'}),
        b("Sliding: tan alpha is nought point five, so alpha is about twenty-six point six degrees.",
          [{math: R`\tan\alpha = 0.5,\quad \alpha \approx 26.6^\circ`, id: 's2'}, {draw: {...slopeAt(26.6), color: 'pink', dashed: true, label: R`$26.6^\circ$`, labelAt: 0.95, anchor: 'nw'}}], {t: 'Sliding: $\\tan\\alpha = 0.5$, $\\alpha \\approx 26.6^\\circ$.'}),
        b("Twenty-one point eight comes first. So the cuboid topples before it slides, at about twenty-one point eight degrees.",
          [{math: R`21.8^\circ < 26.6^\circ \Rightarrow \text{topples first}`, id: 's3'}, {box: 's3'}, {animate: {id: 'box', to: {poly: turn(BL(21.8).poly, BL(21.8).poly[0], 25)}, dur: 1.6}, at: 1}, {animate: {id: 'G', to: {point: turn([BL(21.8).G], BL(21.8).poly[0], 25)[0]}, dur: 1.6}, at: 1}], {pause: 1.5}),
        b("Your turn. A uniform solid cone, of base radius three centimetres and height eight centimetres, stands on its base on a rough slope with mu equal to nought point six. As the slope gets steeper, does it slide or topple first?",
          [{clear: 'all'}, {try: 'Pause the video and try: a solid cone (r = 3 cm, h = 8 cm) stands on its base on a slope, μ = 0.6. Slide or topple first?', seconds: 30},
           {draw: [{seg: [[0, 0], [8, 0]], color: 'muted'}, {seg: slopeAt(0).seg, id: 'csl', color: 'white'}, {...coneAt(0, 3.5), color: 'blue', fill: true, id: 'cone'}, {point: onBlock(0, 3.5, 1.5, 1), color: 'yellow', id: 'cg'}]}]),
        b("G is a quarter of eight, two centimetres, above the base. Toppling needs tan alpha equal to three over two: about fifty-six point three degrees. Sliding needs tan alpha equal to nought point six: about thirty-one degrees. So it slides first.",
          [{answer: R`\text{topple: } \tan\alpha = \tfrac32\ (56.3^\circ);\ \text{slide: } \tan\alpha = 0.6\ (31.0^\circ);\ \text{slides first}`},
           {animate: {id: 'csl', to: slopeAt(31), dur: 2}, at: 1}, {animate: {id: 'cone', to: coneAt(31, 3.5), dur: 2}, at: 1}, {animate: {id: 'cg', to: {point: onBlock(31, 3.5, 1.5, 1)}, dur: 2}, at: 1},
           {animate: {id: 'cone', to: coneAt(31, 1.2), dur: 2}, at: 3.4}, {animate: {id: 'cg', to: {point: onBlock(31, 1.2, 1.5, 1)}, dur: 2}, at: 3.4}, {draw: {angle: [[8, 0], [0, 0], slopeAt(31).seg[1]], label: R`$31^\circ$`}, at: 3.2}], {pause: 1.4}),
        b("The mistake to avoid: using the height of the whole body instead of the height of G. Two over ten gives about eleven point three degrees, far too small. It's half the width over the height of G.",
          [{clear: 'figure'}, {math: R`\tan\alpha = \tfrac{2}{10}`, id: 'bad'}, {strike: 'bad'},
           {draw: [{seg: [[0, 0], [8, 0]], color: 'muted'}, {seg: BL(21.8).slope, color: 'white'}, {poly: BL(21.8).poly, color: 'blue', fill: true}, {point: BL(21.8).G, color: 'yellow'},
             {seg: [onBlock(21.8, 3.2, 1.75, 0), onBlock(21.8, 3.2, 1.75, 4)], color: 'pink', label: '$10$', anchor: 'e'}, {seg: [onBlock(21.8, 3.2, 0.8, 0), BL(21.8).G], color: 'green', label: '$5$', anchor: 'w'}]}]),
        b("So: compare the toppling angle with the sliding angle; the smaller one is reached first.",
          [{text: 'Topple: $\\tan\\alpha = \\frac{\\text{half width}}{\\text{height of } G}$. Slide: $\\tan\\alpha = \\mu$. Smaller angle first.', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] }
  ] };
})();
