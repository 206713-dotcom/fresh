/* Elements lecture: Centres of mass of plane figures (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-com1",
 "viz": [
  "tri",
  {
   "p": [
    [
     0,
     0
    ],
    [
     6,
     0
    ],
    [
     2,
     4
    ]
   ],
   "l": [
    "A",
    "B",
    "C"
   ],
   "g": true
  }
 ],
 "iv": {
  "1": [
   "circ",
   {
    "kind": "sector"
   }
  ]
 },
 "hook": "So today, we're going to find the balance point of a shape, its centre of mass. And by the end, you'll be able to find it for a set of particles, a lamina, a shape with a hole in it, and a framework of rods, and work out how it hangs when you hang it up. Try balancing a ruler on one finger: there's exactly one point where it works. More than two thousand years ago, Archimedes worked out where that balance point is for triangles and other flat shapes.",
 "ideas": [
  "So where's the centre of mass of a set of particles? It's a weighted average of their positions. x bar is the sum of m x, divided by the total mass. And y bar is the sum of m y over the total mass. Heavier particles pull the centre of mass towards them.",
  "There are some standard results you can quote from the formulae book. A uniform triangle has its centre of mass at its centroid, where the medians meet, two thirds of the way down each one. Have a look at the semicircle: its centre of mass is four r over three pi from the centre. And a circular arc of angle two alpha has it at r sin alpha over alpha.",
  "What about a shape made of several pieces? Treat each piece as a particle, with all its mass at its own centre of mass. For a uniform lamina, mass is proportional to area, so you can use the areas as the masses. And here's the trick for a hole: treat it as a negative mass, and subtract it.",
  "Now frameworks, made of rods instead of sheets. Each uniform rod acts like a particle at its midpoint. But here's the trap: its mass is proportional to its length, not to any area. So a five metre rod counts five times as much as a one metre rod.",
  "What if a lamina is held still by some forces? Then it's in equilibrium, just like a rigid body in A level maths. Resolve the forces, and take moments about a sensible point. The whole weight acts at the centre of mass, which is why you find that first.",
  "And when you hang a lamina freely from a point? It swings until its centre of mass is directly below the point of suspension. So the line from the point to the centre of mass is vertical. Draw that triangle, and the angle comes from trigonometry."
 ],
 "examples": [
  {
   "q": "Masses of $2$ kg, $3$ kg and $5$ kg are at $(1, 2)$, $(4, 0)$ and $(2, 5)$. Find their centre of mass.",
   "steps": [
    "\\bar x = \\dfrac{2(1) + 3(4) + 5(2)}{10} = 2.4",
    "\\bar y = \\dfrac{2(2) + 3(0) + 5(5)}{10} = 2.9"
   ],
   "a": "(2.4, 2.9)",
   "say": [
    "Weight each x by its mass: two times one, plus three times four, plus five times two, makes twenty-four. Divide by the total mass, ten: x bar is two point four.",
    "Same for y: four, plus nought, plus twenty-five, makes twenty-nine, over ten, so y bar is two point nine."
   ]
  },
  {
   "q": "A uniform square lamina $OABC$ of side $4$ has the square of side $2$ at the corner $B(4, 4)$ removed. Find the centre of mass, with $O$ as the origin.",
   "steps": [
    "\\text{whole: area } 16 \\text{ at } (2, 2);\\quad \\text{removed: area } 4 \\text{ at } (3, 3)",
    "\\bar x = \\dfrac{16(2) - 4(3)}{12} = \\tfrac53",
    "\\text{By symmetry } \\bar y = \\tfrac53"
   ],
   "a": "\\left(\\tfrac53, \\tfrac53\\right)",
   "say": [
    "Think of the whole square, area sixteen with its centre at two, two, minus the small square, area four with its centre at three, three.",
    "x bar is sixteen times two, minus four times three, all over the twelve that's left, which is five thirds.",
    "The shape is symmetrical about the diagonal, so y bar is five thirds too."
   ]
  },
  {
   "q": "A uniform semicircular lamina has radius $6$ cm. How far is its centre of mass from the straight edge?",
   "steps": [
    "\\bar y = \\dfrac{4r}{3\\pi} = \\dfrac{24}{3\\pi}",
    "= \\dfrac{8}{\\pi} = 2.55 \\text{ cm}"
   ],
   "a": "2.55\\text{ cm}",
   "say": [
    "Quote the standard result: four r over three pi, with r equal to six.",
    "That's eight over pi, about two point five five centimetres from the straight edge."
   ]
  },
  {
   "q": "A framework is made of uniform rods $OA$, $OB$ and $AB$ of the same material, with $O(0, 0)$, $A(3, 0)$ and $B(0, 4)$. Find its centre of mass.",
   "steps": [
    "\\text{Rods: } OA = 3 \\text{ at } (1.5, 0),\\ OB = 4 \\text{ at } (0, 2),\\ AB = 5 \\text{ at } (1.5, 2)",
    "\\bar x = \\dfrac{3(1.5) + 4(0) + 5(1.5)}{12} = 1",
    "\\bar y = \\dfrac{3(0) + 4(2) + 5(2)}{12} = 1.5"
   ],
   "a": "(1, 1.5)",
   "say": [
    "Each rod is a particle at its midpoint, with mass proportional to its length: three, four and five.",
    "x bar is three times one point five, plus nothing, plus five times one point five, over twelve. That's exactly one.",
    "y bar is nothing, plus four times two, plus five times two, over twelve, which is one point five."
   ]
  },
  {
   "q": "The lamina $OABC$ with a corner removed, centre of mass $\\left(\\frac53, \\frac53\\right)$, is freely suspended from $A(4, 0)$. Find the angle between $AO$ and the vertical.",
   "steps": [
    "AG \\text{ is vertical}",
    "\\text{horizontal distance from } A: 4 - \\tfrac53 = \\tfrac73;\\quad \\text{distance from } AO: \\tfrac53",
    "\\tan\\theta = \\dfrac{5/3}{7/3} = \\dfrac57 \\Rightarrow \\theta = 35.5^\\circ"
   ],
   "a": "35.5^\\circ",
   "say": [
    "When it hangs freely, the line from A to the centre of mass G is vertical.",
    "G is seven thirds along from A, and five thirds away from the line A O.",
    "So the angle between A O and the vertical has tan equal to five sevenths: about thirty-five point five degrees."
   ]
  }
 ]
});

/* The video, written by hand in short parts (one syllabus point each), read by js/vx/build.js. */
(function () {
  const R = String.raw;
  const b = (say, d, o) => Object.assign({say, do: d || []}, o || {});
  const r2 = x => Math.round(x * 100) / 100;
  /* turn points about C through deg degrees */
  const turn = (pts, C, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => [r2(C[0] + (x - C[0]) * c - (y - C[1]) * s), r2(C[1] + (x - C[0]) * s + (y - C[1]) * c)]); };
  /* the square of side 4 with the corner square of side 2 cut away, hung from A(4, 0): it turns 125.5 degrees until G is below A */
  const LAM = [[0, 0], [4, 0], [4, 2], [2, 2], [2, 4], [0, 4]], A = [4, 0], G = [5 / 3, 5 / 3], SW = 125.54;
  const swing = k => ({poly: turn(LAM, A, SW * k)});
  const gAt = k => turn([G], A, SW * k)[0];
  const wAt = k => { const g = gAt(k); return {vector: [g, [g[0], r2(g[1] - 1.3)]]}; };
  /* the rod of part 1: masses 2, 3, 5 kg at 1, 4, 6 m */
  const ROD = [{seg: [[0, 0], [8, 0]], color: 'white'}, {circle: [[1, 0.42], 0.4], color: 'blue', fill: true, label: '$2$'}, {circle: [[4, 0.48], 0.46], color: 'green', fill: true, label: '$3$'},
    {circle: [[6, 0.58], 0.56], color: 'pink', fill: true, label: '$5$'}];
  /* a filled semicircle of radius r about (cx, 0) */
  const semi = (cx, r) => Array.from({length: 41}, (_, i) => [r2(cx + r * Math.cos(Math.PI * i / 40)), r2(r * Math.sin(Math.PI * i / 40))]);
  /* a sector of half-angle al (degrees) about the upward vertical through (3, 0), radius 3 */
  const sEdge = al => ({seg: [[r2(3 + 3 * Math.cos((90 + al) * Math.PI / 180)), r2(3 * Math.sin((90 + al) * Math.PI / 180))], [3, 0], [r2(3 + 3 * Math.cos((90 - al) * Math.PI / 180)), r2(3 * Math.sin((90 - al) * Math.PI / 180))]]});
  /* the triangle of the your-turn, scaled by 3/4, hung from A(4.5, 0): it turns 104.04 degrees until G is below A */
  const TRI = [[0, 0], [4.5, 0], [0, 2.25]], A2 = [4.5, 0], TW = 104.04;
  EL.lec.specs['fm2-com1'].video = { asks: 2, scenes: [

    /* Part 1: particles */
    { part: 'Centre of mass of particles', k: [0], layout: 'split',
      figure: { view: [-0.5, 8.5, -2.5, 3.5], axes: false, equal: true },
      beats: [
        b("So today, we're going to find the balance point of things: rods with weights on, flat shapes, shapes with holes, and frames made of wire. And by the end, you'll be able to find the centre of mass of a lamina or framework, and work out how it hangs or balances.",
          [{title: 'Centre of mass of particles'}, {draw: [{seg: [[0, 0], [8, 0]], color: 'white', id: 'rod0'}, {point: [4, 0], color: 'yellow', label: 'balance point?', id: 'bp0'}]}]),
        b("Here's a puzzle. A light rod has masses of two, three and five kilograms at one, four and six metres from the end. Where should the pivot go so that it balances?",
          [{clear: 'figure'}, {draw: [...ROD, {poly: [[2.6, 0], [3.4, 0], [3, -0.9]], id: 'piv', color: 'yellow', fill: true},
            {label: [0.8, -0.3], text: '$1$', color: 'muted', anchor: 'sw'}, {label: [3.8, -0.3], text: '$4$', color: 'muted', anchor: 'sw'}, {label: [5.8, -0.3], text: '$6$', color: 'muted', anchor: 'sw'}]}]),
        b("Try a guess, like three metres. The heavy masses on the right win, and the rod tips. So the pivot needs to move right, towards the heavy end. But how far?",
          [{animate: {id: 'piv', to: {poly: [[4, 0], [4.8, 0], [4.4, -0.9]]}, dur: 2.5}, at: 1.5}]),
        b("Think about moments about the end of the rod. Each weight, m g, turns the rod with a moment m g x. The balance point, x bar, is where the whole weight could sit and give the same total moment.",
          [{math: R`\textstyle\sum mgx = \left(\sum m\right)g\,\bar x`, id: 'd1'},
           {draw: [{vector: [[1, 0], [1, -0.8]], color: 'blue', label: '$2g$'}, {vector: [[6, 0], [6, -2]], color: 'pink', label: '$5g$'}, {seg: [[0, 1.6], [6, 1.6]], color: 'muted', dashed: true, label: '$x$'}]}], {t: '$\\sum mgx = \\left(\\sum m\\right)g\\,\\bar x$.'}),
        b("Cancel the g, and divide. The centre of mass is the sum of m x, over the total mass. It's a weighted average of the positions, weighted by mass.",
          [{math: R`\bar x = \frac{\sum mx}{\sum m}`, id: 'd2'}, {box: 'd2'}], {pause: 1.5, t: '$\\bar x = \\dfrac{\\sum mx}{\\sum m}$.'}),
        b("So for the rod: the sum of m x is two times one, plus three times four, plus five times six. That's two plus twelve plus thirty, forty-four. The total mass is ten.",
          [{math: R`\bar x = \frac{2(1) + 3(4) + 5(6)}{10} = \frac{44}{10} = 4.4`, id: 'e1'}, {box: 'e1'}], {pause: 1.4, t: '$\\bar x = \\dfrac{2(1) + 3(4) + 5(6)}{10} = \\dfrac{44}{10} = 4.4$ m.'}),
        b("So the pivot goes at four point four metres. Close to the five kilogram mass, as you'd expect.",
          [{draw: {label: [4.4, -1], text: R`$\bar x = 4.4$`, color: 'yellow', anchor: 's'}}]),
        b("In a plane, do the same thing twice. The x coordinate of the centre of mass uses the x coordinates, and the y coordinate uses the y coordinates.",
          [{clear: 'all'}, {math: R`\bar x = \frac{\sum mx}{\sum m},\qquad \bar y = \frac{\sum my}{\sum m}`, id: 'xy'}, {box: 'xy'},
           {draw: [{point: [0.5, -1.5], label: R`$1\,(0, 0)$`, color: 'blue'}, {point: [4.5, -1.5], label: R`$2\,(4, 0)$`, color: 'green'}, {point: [2.5, 1.5], label: R`$3\,(2, 3)$`, color: 'pink'}]}],
          {pause: 1.3, t: '$\\bar x = \\dfrac{\\sum mx}{\\sum m}$ and $\\bar y = \\dfrac{\\sum my}{\\sum m}$.'}),
        b("Masses of one, two and three kilograms sit at the origin, at four nought, and at two three. The x bar is zero plus eight plus six, over six: fourteen over six, which is seven thirds.",
          [{math: R`\bar x = \frac{1(0) + 2(4) + 3(2)}{6} = \frac{7}{3}`, id: 'e2'}], {t: '$\\bar x = \\dfrac{1(0) + 2(4) + 3(2)}{6} = \\dfrac{14}{6} = \\dfrac73$.'}),
        b("And y bar is zero plus zero plus nine, over six, which is one and a half. So the centre of mass is at seven thirds, three halves.",
          [{math: R`\bar y = \frac{0 + 0 + 3(3)}{6} = \frac32`, id: 'e3'}, {draw: {point: [2.5 + 1 / 3 - 0, -1.5 + 1.5], color: 'yellow', label: '$G$'}}], {pause: 1.3, t: '$\\bar y = \\dfrac{3(3)}{6} = \\dfrac32$, so $G$ is $\\left(\\frac73, \\frac32\\right)$.'}),
        b("Your turn. A four kilogram mass is at one two, and a one kilogram mass is at six, minus three. Find their centre of mass.",
          [{clear: 'all'}, {try: 'Pause the video and try: 4 kg at (1, 2) and 1 kg at (6, −3). Find the centre of mass.', seconds: 20},
           {draw: [{point: [1.5, 2.6], color: 'blue', label: R`$4\,(1, 2)$`, id: 'q1'}, {point: [6.5, -2.4], color: 'pink', label: R`$1\,(6, -3)$`, anchor: 'w', id: 'q2'}]}]),
        b("X bar is four plus six, over five, which is two. Y bar is eight minus three, over five, which is one. So the centre of mass is at two one, four times closer to the heavy mass.",
          [{answer: R`\left(\tfrac{4 + 6}{5}, \tfrac{8 - 3}{5}\right) = (2, 1)`}, {draw: [{seg: [[1.5, 2.6], [6.5, -2.4]], color: 'muted', dashed: true}, {point: [2.5, 1.6], color: 'yellow', label: R`$G\,(2, 1)$`, anchor: 'e'}]}], {pause: 1.4}),
        b("The mistake to avoid: just averaging the positions. For the rod, one plus four plus six over three is three point six seven. That ignores the masses, and the rod would tip.",
          [{clear: 'figure'}, {math: R`\bar x = \frac{1 + 4 + 6}{3}`, id: 'bad'}, {strike: 'bad'},
           {draw: [...ROD, {poly: [[3.42, 0], [3.92, 0], [3.67, -0.7]], color: 'pink', fill: true}, {poly: [[4.15, 0], [4.65, 0], [4.4, -0.7]], color: 'yellow', fill: true},
             {label: [3.67, -0.8], text: '$3.67$', color: 'pink', anchor: 'sw'}, {label: [4.4, -0.8], text: '$4.4$', color: 'yellow', anchor: 'se'}]}]),
        b("So: the centre of mass is the mass weighted average of the positions.",
          [{text: '$\\bar x = \\dfrac{\\sum mx}{\\sum m}$, $\\;\\bar y = \\dfrac{\\sum my}{\\sum m}$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 2: standard results */
    { part: 'Uniform laminas: standard results', k: [1], layout: 'split',
      figure: { view: [-0.6, 6.6, -0.6, 4.2], axes: true, grid: true, equal: true },
      beats: [
        b("A lamina is a flat sheet, like a piece of card, so thin we treat it as two dimensional. Uniform means the mass is spread evenly. Where's its centre of mass?",
          [{title: 'Uniform laminas'}, {draw: {rect: [[1, 0.5], 4, 3], color: 'blue', fill: true, id: 'rc'}}]),
        b("Symmetry does a lot of the work. If a uniform lamina has a line of symmetry, the centre of mass lies on it. A rectangle or a circle has it right in the middle.",
          [{text: 'Centre of mass lies on every line of symmetry', tone: 'accent'},
           {draw: [{seg: [[3, 0.1], [3, 3.9]], color: 'green', dashed: true}, {seg: [[0.6, 2], [5.4, 2]], color: 'green', dashed: true}, {point: [3, 2], color: 'yellow', label: '$G$', anchor: 'ne'}]}]),
        b("A triangle has no symmetry in general. So slice it into thin strips parallel to one side. Each strip balances at its own middle, and all those middles lie on the median, the line from a vertex to the middle of the opposite side.",
          [{clear: 'figure'}, {draw: [{poly: [[0, 0], [6, 0], [0, 3]], id: 'tri', color: 'blue'}, {seg: [[0.3, 0.15], [0.3, 2.85]], color: 'muted'}, {seg: [[1.5, 0], [1.5, 2.25]], color: 'muted'}, {seg: [[3, 0], [3, 1.5]], color: 'muted'}, {seg: [[4.5, 0], [4.5, 0.75]], color: 'muted'},
            {seg: [[6, 0], [0, 1.5]], color: 'green', dashed: true}]}]),
        b("So the centre of mass is on that median, and by the same argument on every median. The medians meet at the centroid, two thirds of the way from each vertex. Its coordinates are the average of the three vertices.",
          [{draw: [{seg: [[0, 3], [3, 0]], color: 'green', dashed: true}, {seg: [[0, 0], [3, 1.5]], color: 'green', dashed: true}, {point: [2, 1], id: 'Gt', color: 'yellow', label: '$G$'}]},
           {math: R`G = \left(\frac{x_1 + x_2 + x_3}{3}, \frac{y_1 + y_2 + y_3}{3}\right)`, id: 'tri'}, {box: 'tri'}], {pause: 1.4, t: 'The centroid: $G = \\left(\\dfrac{x_1 + x_2 + x_3}{3}, \\dfrac{y_1 + y_2 + y_3}{3}\\right)$.'}),
        b("For this triangle, with corners at the origin, six nought and nought three, G is at six over three, three over three: that's two one.",
          [{math: R`G = \left(\tfrac{0 + 6 + 0}{3}, \tfrac{0 + 0 + 3}{3}\right) = (2, 1)`, id: 'e1'}], {t: '$G = \\left(\\frac{0 + 6 + 0}{3}, \\frac{0 + 0 + 3}{3}\\right) = (2, 1)$.'}),
        b("Curved shapes have results in the formula book. A semicircular lamina of radius r has its centre of mass on the line of symmetry, four r over three pi from the centre.",
          [{clear: 'all'}, {math: R`\text{semicircle: } \bar x = \frac{4r}{3\pi}`, id: 'semi'}, {box: 'semi'},
           {draw: [{poly: semi(3, 3), color: 'blue', fill: true, id: 'sl'}, {seg: [[3, 0], [3, 3]], color: 'muted', dashed: true}, {point: [3, 1.27], color: 'yellow', label: R`$\tfrac{4r}{3\pi}$`, anchor: 'e', id: 'gl'}]}],
          {pause: 1.3, t: 'A semicircular lamina: $\\bar x = \\dfrac{4r}{3\\pi}$ from the centre.'}),
        b("That's a bit less than half of r, about nought point four two r. Makes sense: there's more area near the straight edge than near the top.",
          [{math: R`\frac{4}{3\pi} \approx 0.424`, id: 'semi2'}, {draw: {seg: [[2.4, 0], [2.4, 1.27]], color: 'yellow', label: '$0.42r$', anchor: 'w'}}], {t: '$\\dfrac{4}{3\\pi} \\approx 0.424$.'}),
        b("Where does it come from? The formula book gives a sector of angle two alpha: two r sin alpha over three alpha. A semicircle is a sector with alpha equal to a half pi, so it's two r over three times a half pi, which is four r over three pi.",
          [{math: R`\text{sector: } \frac{2r\sin\alpha}{3\alpha}\;\xrightarrow{\ \alpha = \frac\pi2\ }\; \frac{2r}{3\pi/2} = \frac{4r}{3\pi}`, id: 'sec'},
           {draw: [{...sEdge(40), color: 'green', id: 'se'}, {arc: [[3, 0], 3, 50, 130], color: 'green', id: 'sa'}, {point: [3, 1.94], color: 'green', id: 'sg'}, {label: [3.5, 0.4], text: R`$2\alpha$`, color: 'green', anchor: 'c', id: 'sl2'}]},
           {animate: {id: 'se', to: sEdge(90), dur: 2}, at: 4}, {animate: {id: 'sa', to: {arc: [[3, 0], 3, 0, 180]}, dur: 2}, at: 4}, {animate: {id: 'sg', to: {point: [3, 1.27]}, dur: 2}, at: 4}], {pause: 1.2, t: 'Sector of angle $2\\alpha$: $\\dfrac{2r\\sin\\alpha}{3\\alpha}$; with $\\alpha = \\frac\\pi2$ this is $\\dfrac{4r}{3\\pi}$.'}),
        b("A wire bent into an arc is different, because all the mass is on the curve. An arc of radius r and angle two alpha has its centre of mass r sin alpha over alpha from the centre.",
          [{math: R`\text{arc: } \bar x = \frac{r\sin\alpha}{\alpha}`, id: 'arc'}, {box: 'arc'},
           {fade: 'se'}, {fade: 'sa'}, {fade: 'sg'}, {fade: 'sl2'}, {draw: [{arc: [[3, 0], 3, 0, 180], color: 'pink', id: 'wire'}, {point: [3, 1.91], color: 'pink', label: R`$\tfrac{2r}{\pi}$`, anchor: 'e'}]}], {pause: 1.3, t: 'An arc of angle $2\\alpha$: $\\bar x = \\dfrac{r\\sin\\alpha}{\\alpha}$ from the centre.'}),
        b("For a semicircular arc, alpha is a half pi, so that's r over a half pi: two r over pi, about nought point six four r. Further out than the lamina, because the mass sits on the rim.",
          [{math: R`\text{semicircular arc: } \frac{2r}{\pi} \approx 0.637r`, id: 'arc2'}, {fade: 'sl'}, {highlight: 'arc2'}], {pause: 1.2, t: 'A semicircular arc: $\\dfrac{r}{\\pi/2} = \\dfrac{2r}{\\pi} \\approx 0.637r$.'}),
        b("Your turn. A wire is bent into a semicircle of radius five centimetres. How far is its centre of mass from the centre of the circle?",
          [{clear: 'board'}, {try: 'Pause the video and try: a wire bent into a semicircle of radius 5 cm. How far is its centre of mass from the centre?', seconds: 20}]),
        b("It's a wire, so use the arc: two r over pi, ten over pi, about three point one eight centimetres.",
          [{answer: R`\frac{2(5)}{\pi} \approx 3.18\ \text{cm}`}], {pause: 1.4}),
        b("The slip to avoid: using the lamina result for a wire. Four times five over three pi gives two point one two, which is the answer for a solid semicircle of card, not a wire.",
          [{math: R`\frac{4(5)}{3\pi} \approx 2.12`, id: 'bad'}, {strike: 'bad'}]),
        b("So: use symmetry, the centroid of a triangle, and the formula book's results for semicircles, sectors and arcs.",
          [{text: 'Triangle: average of vertices. Semicircle: $\\frac{4r}{3\\pi}$. Arc: $\\frac{r\\sin\\alpha}{\\alpha}$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 3: composite laminas */
    { part: 'Composite laminas', k: [2], layout: 'split',
      figure: { view: [-0.6, 6.6, -0.6, 4.6], axes: true, grid: true, equal: true },
      beats: [
        b("A metal plate has a round hole drilled in it. The hole is off centre. Where's the balance point now?",
          [{title: 'Composite laminas'}, {draw: [{rect: [[0, 0], 6, 4], color: 'blue', fill: true}, {circle: [[4, 2], 1], id: 'hole', color: 'pink'}]}]),
        b("Here's the trick. Treat each simple piece as a single particle at its own centre of mass, with mass proportional to its area. Then use the particle formula.",
          [{text: 'Each part acts as a particle at its own centre of mass', tone: 'accent'},
           {draw: [{point: [3, 2], color: 'white', id: 'pr'}, {point: [4, 2], color: 'pink', id: 'ph'}]}]),
        b("And a hole? It's just a piece with negative mass. The whole rectangle, minus the circle, is what's left. So subtract it.",
          [{text: 'A hole: subtract its mass and its moment', tone: 'good', id: 'h'}, {box: 'h'}, {draw: {label: [4, 2.5], text: R`$-\pi$`, color: 'pink', anchor: 'c'}}], {pause: 1.2}),
        b("Let's set it up as a table. The rectangle is six by four, so its area is twenty-four, centred at three two. The hole has radius one, so its area is pi, centred at four two.",
          [{table: [['', 'area', R`$\bar x$`, R`$\bar y$`], ['rectangle', '$24$', '$3$', '$2$'], ['hole', R`$-\pi$`, '$4$', '$2$'], ['lamina', R`$24 - \pi$`, R`$\bar x$`, R`$\bar y$`]]},
           {draw: [{label: [3, 2.2], text: '$24$', color: 'white', anchor: 'nw'}]}], {t: 'Rectangle: area $24$ at $(3, 2)$. Hole: area $\\pi$ at $(4, 2)$. What is left: area $24 - \\pi$.'}),
        b("By symmetry, y bar is still two: the hole sits on the horizontal line of symmetry. So we only need x bar.",
          [{math: R`\bar y = 2`, id: 'yb'}, {draw: {seg: [[-0.3, 2], [6.3, 2]], color: 'green', dashed: true, id: 'sym'}}]),
        b("Moments about the y axis: twenty-four times three, minus pi times four, equals twenty-four minus pi, times x bar.",
          [{math: R`24(3) - \pi(4) = (24 - \pi)\bar x`, id: 's1'}, {fade: 'sym'}, {draw: [{seg: [[0, 1.1], [3, 1.1]], color: 'white', label: '$3$', anchor: 'n', id: 'a3'}, {seg: [[0, 0.55], [4, 0.55]], color: 'pink', label: '$4$', anchor: 's', id: 'a4'}]}], {t: '$24(3) - \\pi(4) = (24 - \\pi)\\bar x$.'}),
        b("So x bar is seventy-two minus four pi, over twenty-four minus pi. That's about two point eight five.",
          [{math: R`\bar x = \frac{72 - 4\pi}{24 - \pi} \approx 2.85`, id: 's2'}, {box: 's2'}, {draw: {point: [2.85, 2], color: 'yellow', label: '$G$', anchor: 'sw'}}], {pause: 1.4, t: '$\\bar x = \\dfrac{72 - 4\\pi}{24 - \\pi} \\approx 2.85$.'}),
        b("And that makes sense. Taking material away from the right pushes the balance point a little to the left, from three to two point eight five.",
          [{text: 'Removing mass on the right moves $G$ left', tone: 'muted'}, {fade: 'a3'}, {fade: 'a4'}, {draw: {vector: [[3.6, 0.9], [2.4, 0.9]], color: 'yellow', label: R`$3 \to 2.85$`, anchor: 's'}}], {pause: 1}),
        b("Your turn. A square lamina of side four has corners at the origin, four nought, four four and nought four. The square of side two in the corner at four four is cut away. Find the centre of mass of what's left.",
          [{clear: 'all'}, {draw: [{poly: [[0, 0], [4, 0], [4, 2], [2, 2], [2, 4], [0, 4]], color: 'blue', fill: true}, {rect: [[2, 2], 2, 2], color: 'pink', dashed: true}]},
           {try: 'Pause the video and try: a square of side 4 (corners (0, 0) to (4, 4)) has the square of side 2 at the corner (4, 4) cut away. Find the centre of mass.', seconds: 30}]),
        b("The big square has area sixteen at two two. The cut piece has area four at three three. So x bar is thirty-two minus twelve, over twelve: five thirds. And by symmetry, y bar is five thirds too.",
          [{answer: R`\bar x = \frac{16(2) - 4(3)}{12} = \frac53,\ \bar y = \frac53`}, {draw: {point: [5 / 3, 5 / 3], color: 'yellow', label: '$G$'}}], {pause: 1.4}),
        b("The common mistake: adding the hole instead of subtracting it. That puts the centre of mass towards the hole, the wrong way.",
          [{clear: 'figure'}, {math: R`\bar x = \frac{72 + 4\pi}{24 + \pi}`, id: 'bad'}, {strike: 'bad'},
           {draw: [{rect: [[0, 0], 6, 4], color: 'blue', fill: true}, {circle: [[4, 2], 1], color: 'pink'}, {point: [3.12, 2], color: 'pink', label: R`$3.12$`, anchor: 'se'}, {point: [2.85, 2], color: 'yellow', label: '$2.85$', anchor: 'sw'}]}]),
        b("So: split into simple pieces, use their areas as masses, and subtract the holes.",
          [{text: 'Composite: a table of parts; holes have negative mass', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 4: frameworks */
    { part: 'Frameworks', k: [3], layout: 'split',
      figure: { view: [-0.6, 6.6, -0.6, 4.2], axes: true, grid: true, equal: true },
      beats: [
        b("Here's a surprise. A triangle cut from card and a triangle bent from wire, the same shape, don't balance at the same point. Why not?",
          [{title: 'Frameworks'}, {draw: [{poly: [[0, 0], [4, 0], [0, 3]], color: 'blue', fill: true, id: 'lam'}]}]),
        b("A framework is made of thin rods or wires. All its mass is in the edges, none in the middle. So we treat each rod as a particle at its midpoint.",
          [{text: 'Each rod acts as a particle at its midpoint', tone: 'accent'}, {fade: 'lam'},
           {draw: [{seg: [[0, 0], [4, 0]], color: 'white'}, {seg: [[0, 0], [0, 3]], color: 'white'}, {seg: [[4, 0], [0, 3]], color: 'white'}, {point: [2, 0], color: 'green', id: 'm1'}, {point: [0, 1.5], color: 'green', id: 'm2'}, {point: [2, 1.5], color: 'green', id: 'm3'}]}]),
        b("And if the rods are uniform and made of the same stuff, each rod's mass is proportional to its length. So we use lengths in place of masses.",
          [{text: 'Mass $\\propto$ length', tone: 'good', id: 'ml'}, {box: 'ml'}, {draw: [{label: [2.9, 0], text: '$4$', color: 'green', anchor: 'n'}, {label: [0, 1.5], text: '$3$', color: 'green', anchor: 'e'}, {label: [2, 1.5], text: '$5$', color: 'green', anchor: 'ne'}]}], {pause: 1.2}),
        b("Take the three four five triangle, with corners at the origin, four nought and nought three. The rods are four, three and five long, with midpoints at two nought, nought one point five, and two one point five.",
          [{highlight: 'm1'}, {highlight: 'm2'}, {highlight: 'm3'},
           {table: [['rod', 'length', 'midpoint'], ['$OA$', '$4$', '$(2, 0)$'], ['$OB$', '$3$', '$(0, 1.5)$'], ['$AB$', '$5$', '$(2, 1.5)$']]}], {t: 'Rods of lengths $4$, $3$ and $5$, with midpoints $(2, 0)$, $(0, 1.5)$ and $(2, 1.5)$.'}),
        b("The total length is twelve. X bar is four times two, plus three times nought, plus five times two, over twelve. That's eighteen over twelve, one point five.",
          [{math: R`\bar x = \frac{4(2) + 3(0) + 5(2)}{12} = 1.5`, id: 's1'}], {t: '$\\bar x = \\dfrac{4(2) + 3(0) + 5(2)}{12} = \\dfrac{18}{12} = 1.5$.'}),
        b("Y bar is four times nought, plus three times one point five, plus five times one point five, over twelve. That's twelve over twelve, so one.",
          [{math: R`\bar y = \frac{0 + 3(1.5) + 5(1.5)}{12} = 1`, id: 's2'}, {draw: {point: [1.5, 1], id: 'Gf', color: 'yellow', label: R`$G_{\text{wire}}$`, anchor: 'se'}}], {pause: 1.3, t: '$\\bar y = \\dfrac{3(1.5) + 5(1.5)}{12} = 1$.'}),
        b("Now compare the card triangle. Its centroid is the average of the corners: four thirds, one. A different point! The long side carries more of the wire's mass, so it pulls the balance point towards it.",
          [{draw: {point: [4 / 3, 1], color: 'blue', label: R`$G_{\text{card}}$`, anchor: 'sw'}}, {math: R`G_{\text{card}} = \left(\tfrac43, 1\right),\quad G_{\text{wire}} = (1.5, 1)`, id: 'cmp'}, {box: 'cmp'}], {pause: 1.4}),
        b("Frameworks can include curved wires too. A semicircular arc of wire acts as a particle of mass proportional to pi r, at two r over pi from the centre.",
          [{clear: 'all'}, {text: 'A semicircular wire: length $\\pi r$, at $\\frac{2r}{\\pi}$ from the centre', tone: 'muted'},
           {draw: [{arc: [[3, 0], 2.5, 0, 180], color: 'white', label: R`$\pi r$`}, {seg: [[3, 0], [3, 2.5]], color: 'muted', dashed: true}, {point: [3, 1.59], color: 'pink', label: R`$\tfrac{2r}{\pi}$`, anchor: 'e'}]}]),
        b("Your turn. A wire is bent into an L: one straight piece of length six along the x axis from the origin, and one of length four up the y axis from the origin. Find its centre of mass.",
          [{clear: 'all'}, {try: 'Pause the video and try: an L of wire, 6 along the x-axis and 4 up the y-axis from O. Find its centre of mass.', seconds: 25},
           {draw: [{seg: [[0, 4], [0, 0], [6, 0]], color: 'white'}, {label: [3, 0], text: '$6$', anchor: 'n'}, {label: [0, 2], text: '$4$', anchor: 'e'}]}]),
        b("The pieces have lengths six and four, with midpoints at three nought and nought two. So x bar is eighteen over ten, one point eight, and y bar is eight over ten, nought point eight.",
          [{answer: R`\bar x = \frac{6(3)}{10} = 1.8,\ \bar y = \frac{4(2)}{10} = 0.8`}, {draw: [{point: [3, 0], color: 'green'}, {point: [0, 2], color: 'green'}, {point: [1.8, 0.8], color: 'yellow', label: R`$(1.8, 0.8)$`, anchor: 'ne'}]}], {pause: 1.4}),
        b("The mistake to avoid: using the card centroid, or the areas, for a framework. The mass is in the rods, so weight each midpoint by the rod's length.",
          [{clear: 'figure'}, {math: R`G_{\text{wire}} = \left(\tfrac43, 1\right)`, id: 'bad'}, {strike: 'bad'},
           {draw: [{seg: [[0, 0], [4, 0], [0, 3], [0, 0]], color: 'white'}, {point: [4 / 3, 1], color: 'pink', label: R`$G_{\text{card}}$`, anchor: 'sw'}, {point: [1.5, 1], color: 'yellow', label: R`$G_{\text{wire}}$`, anchor: 'se'}]}]),
        b("So: in a framework, each rod is a particle at its midpoint, with mass proportional to its length.",
          [{text: 'Framework: rods at their midpoints, mass $\\propto$ length', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 5: freely suspended */
    { part: 'Hanging freely', k: [5], layout: 'split',
      figure: { view: [-0.4, 7, -6, 4.4], axes: false, equal: true },
      beats: [
        b("Hang a piece of card from a pin through one corner, and let it go. It swings, then settles. Which way does it end up hanging?",
          [{title: 'Hanging freely'}, {draw: [{poly: LAM, id: 'lam', color: 'blue', fill: true}, {point: A, color: 'white', label: '$A$'}, {point: [0, 0], id: 'O', color: 'white', label: '$O$'}, {point: G, id: 'G', color: 'yellow', label: '$G$'}]}]),
        b("It settles with its centre of mass directly below the pin. Why? Only two forces act: the weight, at G, and the force from the pin, at A. For no turning, the weight must act along a line through A. So G is vertically below A.",
          [{text: 'Freely suspended: $G$ is vertically below the point of suspension', tone: 'accent', id: 'rule'}, {box: 'rule'},
           {draw: [{...wAt(0), color: 'white', label: '$W$', anchor: 'w', id: 'W'}, {vector: [A, [4, 1.3]], color: 'pink', label: '$R$', anchor: 'e', id: 'R'}]}], {pause: 1.3}),
        b("Watch it swing. This is the square of side four with the corner cut away, from the last part. Its centre of mass is at five thirds, five thirds. We hang it from the corner A, at four nought.",
          [{animate: {id: 'lam', to: swing(0.35), dur: 1.4}, at: 1.2}, {animate: {id: 'lam', to: swing(0.7), dur: 1.4}, at: 2.6}, {animate: {id: 'lam', to: swing(1), dur: 1.4}, at: 4},
           {animate: {id: 'G', to: {point: gAt(0.35)}, dur: 1.4}, at: 1.2}, {animate: {id: 'G', to: {point: gAt(0.7)}, dur: 1.4}, at: 2.6}, {animate: {id: 'G', to: {point: gAt(1)}, dur: 1.4}, at: 4},
           {fade: 'R'}, {animate: {id: 'W', to: wAt(0.35), dur: 1.4}, at: 1.2}, {animate: {id: 'W', to: wAt(0.7), dur: 1.4}, at: 2.6}, {animate: {id: 'W', to: wAt(1), dur: 1.4}, at: 4},
           {animate: {id: 'O', to: {point: turn([[0, 0]], A, SW * 0.35)[0]}, dur: 1.4}, at: 1.2}, {animate: {id: 'O', to: {point: turn([[0, 0]], A, SW * 0.7)[0]}, dur: 1.4}, at: 2.6}, {animate: {id: 'O', to: {point: turn([[0, 0]], A, SW)[0]}, dur: 1.4}, at: 4},
           {draw: {seg: [A, [4, -5.8]], color: 'muted', dashed: true}, at: 5.6}]),
        b("A typical question asks for the angle that the edge A O makes with the vertical. Draw the triangle in the lamina's own coordinates, before it swings.",
          [{text: 'Find the angle between $AO$ and the vertical.', id: 'q'}, {fade: 'W'}, {draw: {seg: [A, turn([[0, 0]], A, SW)[0]], color: 'pink', id: 'AO'}}]),
        b("The line A G is the vertical. From A at four nought to G at five thirds, five thirds: that's seven thirds across and five thirds up. A O runs along the x axis.",
          [{math: R`\overrightarrow{AG} = \left(-\tfrac73, \tfrac53\right)`, id: 's1'}, {draw: {vector: [A, gAt(1)], color: 'green', id: 'AG'}}], {t: '$\\overrightarrow{AG} = \\left(-\\frac73, \\frac53\\right)$, and $AO$ lies along the $x$-axis.'}),
        b("So the angle between A O and A G has tan equal to five thirds over seven thirds, which is five sevenths. The angle is about thirty-five point five degrees.",
          [{math: R`\tan\theta = \frac{5/3}{7/3} = \frac57,\quad \theta \approx 35.5^\circ`, id: 's2'}, {box: 's2'}, {draw: {angle: [[6.32, -3.25], A, [4, -2.87]], label: R`$\theta$`}}], {pause: 1.5, t: '$\\tan\\theta = \\dfrac{5/3}{7/3} = \\dfrac57$, so $\\theta \\approx 35.5^\\circ$.'}),
        b("Always sketch the right angled triangle with A, G, and the foot of the perpendicular from G to the edge. Then you can see which sides are opposite and adjacent.",
          [{text: 'Sketch the right-angled triangle $A$, $G$ and the foot of the perpendicular', tone: 'muted'},
           {draw: [{seg: [gAt(1), turn([[5 / 3, 0]], A, SW)[0]], color: 'green', dashed: true}, {angle: [A, turn([[5 / 3, 0]], A, SW)[0], gAt(1)], right: true, color: 'green'}]}]),
        b("Your turn. A uniform triangular lamina has corners at the origin, A at six nought, and B at nought three. It hangs freely from A. Find the angle between A O and the vertical.",
          [{clear: 'all'}, {try: 'Pause the video and try: a triangular lamina O(0, 0), A(6, 0), B(0, 3) hangs from A. Find the angle between AO and the vertical.', seconds: 30},
           {draw: [{poly: TRI, color: 'blue', fill: true, id: 'tri'}, {point: A2, color: 'white', label: '$A$', anchor: 'ne'}, {point: [0, 0], color: 'white', label: '$O$', anchor: 'sw', id: 'tO'}, {point: [1.5, 0.75], color: 'yellow', label: '$G$', anchor: 'e', id: 'tG'}]}]),
        b("G is the average of the corners: two one. From A, that's four across and one up. So tan theta is one quarter, and theta is about fourteen point oh degrees.",
          [{answer: R`G = (2, 1),\ \tan\theta = \tfrac14,\ \theta \approx 14.0^\circ`},
           {animate: {id: 'tri', to: {poly: turn(TRI, A2, TW)}, dur: 2}, at: 0.5}, {animate: {id: 'tO', to: {point: turn([[0, 0]], A2, TW)[0]}, dur: 2}, at: 0.5}, {animate: {id: 'tG', to: {point: turn([[1.5, 0.75]], A2, TW)[0]}, dur: 2}, at: 0.5},
           {draw: [{seg: [A2, [4.5, -5.6]], color: 'muted', dashed: true}, {angle: [turn([[0, 0]], A2, TW)[0], A2, [4.5, -3]]}, {label: [4.95, -1.1], text: R`$14.0^\circ$`, color: 'yellow', anchor: 'e'}], at: 2.8}], {pause: 1.4}),
        b("The mistake to avoid: getting the triangle upside down, with tan theta equal to seven fifths. That's the angle with the horizontal, not the vertical. Check against your sketch.",
          [{clear: 'figure'}, {math: R`\tan\theta = \tfrac75`, id: 'bad'}, {strike: 'bad'},
           {draw: [{...swing(1), color: 'blue', fill: true}, {seg: [A, [4, -5.8]], color: 'muted', dashed: true}, {seg: [[1.5, 0], [6.8, 0]], color: 'muted', dashed: true},
             {angle: [[6.32, -3.25], A, [4, -2.87]], label: R`$\theta$`}, {angle: [[6.8, 0], A, [6.32, -3.25]], color: 'pink', label: R`$\times$`}]}]),
        b("So: a freely hanging body has its centre of mass vertically below the point it hangs from.",
          [{text: 'Hanging freely: $G$ directly below the pivot; find angles from $\\overrightarrow{AG}$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 6: laminas in equilibrium */
    { part: 'Laminas in equilibrium', k: [4], layout: 'split',
      figure: { view: [-1.4, 7.2, -2, 4.4], axes: false, equal: true },
      beats: [
        b("A shop sign is hinged to a wall and held level by a chain. How hard does the chain pull? The centre of mass tells you.",
          [{title: 'Laminas in equilibrium'}, {draw: [{seg: [[0, -1.6], [0, 4.2]], color: 'muted'}, {rect: [[0, 0], 5, 1.6], color: 'blue', fill: true}, {seg: [[5, 1.6], [0, 3.6]], color: 'white', dashed: true, label: 'chain'},
            {point: [0, 0], color: 'white', label: 'hinge', anchor: 'w'}]}]),
        b("For a lamina held still by several forces, two things are true. The forces balance in every direction. And the moments about any point balance. The weight acts at the centre of mass.",
          [{list: ['Resolve: the forces balance', 'Take moments about a good point', 'The weight acts at $G$']},
           {draw: [{point: [2.5, 0.8], color: 'yellow', label: '$G$', anchor: 'nw'}, {vector: [[2.5, 0.8], [2.5, -1.2]], color: 'white', label: '$W$'}, {vector: [[5, 1.6], [3.6, 2.16]], color: 'green', label: '$T$'}, {vector: [[0, 0], [1.2, 0.6]], color: 'pink', label: '$R$', id: 'Rh'}]}]),
        b("The best point to take moments about is usually one where an unknown force acts, like a hinge. That force then has no moment, so it drops out.",
          [{text: 'Take moments about the hinge: its force drops out', tone: 'good', id: 'h'}, {box: 'h'}, {draw: {circle: [[0, 0], 0.35], color: 'pink'}}, {highlight: 'Rh'}], {pause: 1.2}),
        b("Here's an example. A uniform triangular lamina of mass three kilograms has corners O, A and B, at the origin, six nought and nought three, in metres. It's in a vertical plane, smoothly hinged at O, with OA horizontal, held by a vertical string at A.",
          [{clear: 'all'}, {text: 'Lamina $OAB$, mass $3$ kg: $O(0, 0)$, $A(6, 0)$, $B(0, 3)$. Hinged at $O$, $OA$ horizontal, vertical string at $A$. Find $T$.', id: 'q'},
           {draw: [{poly: [[0, 0], [6, 0], [0, 3]], color: 'blue', fill: true}, {point: [0, 0], color: 'white', label: '$O$', anchor: 'w'}, {point: [2, 1], color: 'yellow', label: '$G$'}]}],
          {t: 'A uniform triangular lamina $OAB$ of mass $3$ kg, $O(0, 0)$, $A(6, 0)$, $B(0, 3)$, hinged at $O$ with $OA$ horizontal and held by a vertical string at $A$. Find the tension.'}),
        b("The forces: tension T up at A, the weight three g down at G, and the hinge force at O. G is the centroid, at two one.",
          [{draw: [{vector: [[6, 0], [6, 1.6]], color: 'green', label: '$T$'}, {vector: [[2, 1], [2, -1.4]], color: 'white', label: '$3g$', anchor: 'e'}, {vector: [[0, 0], [0, 2.4]], color: 'pink', label: '$Y$', dashed: true, anchor: 'w'}]}]),
        b("Moments about O. The tension's line is six metres from O, and the weight's line is two metres from O, because G is at x equals two. So T times six equals three g times two.",
          [{math: R`\circlearrowleft O:\ 6T = 3g(2)`, id: 's1'}, {draw: [{seg: [[0, -0.5], [6, -0.5]], color: 'green', label: '$6$', anchor: 's'}, {seg: [[0, -1.2], [2, -1.2]], color: 'yellow', label: '$2$', anchor: 's'}]}], {t: 'Moments about $O$: $6T = 3g \\times 2$.'}),
        b("So T is g, nine point eight newtons.",
          [{math: R`T = g = 9.8\ \text{N}`, id: 's2'}, {box: 's2'}], {pause: 1.4}),
        b("Now resolve vertically for the hinge. Y plus T equals three g, so Y is two g, nineteen point six newtons upwards.",
          [{math: R`Y + T = 3g \Rightarrow Y = 2g = 19.6\ \text{N}`, id: 's3'}], {pause: 1.2, t: 'Resolving vertically: $Y + T = 3g$, so $Y = 2g = 19.6$ N.'}),
        b("Notice we used only the horizontal distance to G's line of action. For a vertical weight, the moment arm is the horizontal distance, not the straight line distance from O to G.",
          [{text: 'Moment arm: perpendicular distance to the line of action', tone: 'muted'}, {draw: [{seg: [[2, 3.6], [2, -1.6]], color: 'muted', dashed: true}, {seg: [[0, 0], [2, 1]], color: 'pink', dashed: true, label: R`$\sqrt5$`, anchor: 'se'}]}]),
        b("Your turn. The same lamina, hinged at O, is now held with OA horizontal by a horizontal force P applied at B, pulling in the direction from A to O. Find P.",
          [{clear: 'all'}, {try: 'Pause the video and try: the same lamina, hinged at O with OA horizontal, held by a horizontal force P at B, in the direction from A to O. Find P.', seconds: 30},
           {draw: [{poly: [[0, 0], [6, 0], [0, 3]], color: 'blue', fill: true}, {point: [0, 0], color: 'white', label: '$O$', anchor: 'w'}, {point: [2, 1], color: 'yellow'}, {vector: [[2, 1], [2, -1.4]], color: 'white', label: '$3g$', anchor: 'e'}, {vector: [[0, 3], [-1.2, 3]], color: 'green', label: '$P$', anchor: 'n'}]}]),
        b("Moments about O. P acts at B, three metres above O, so its moment is three P. The weight's moment is still three g times two. So three P equals six g, and P is two g, nineteen point six newtons.",
          [{answer: R`3P = 3g(2),\ P = 2g = 19.6\ \text{N}`}, {draw: [{seg: [[-0.4, 0], [-0.4, 3]], color: 'green', label: '$3$', anchor: 'w'}, {seg: [[0, -0.5], [2, -0.5]], color: 'yellow', label: '$2$', anchor: 's'}]}], {pause: 1.4}),
        b("The mistake to avoid: using the distance O G, root five, as the moment arm of the weight. The weight is vertical, so its arm is the horizontal distance, two.",
          [{math: R`6T = 3g\sqrt5`, id: 'bad'}, {strike: 'bad'}, {draw: {seg: [[0, 0], [2, 1]], color: 'pink', dashed: true, label: R`$\sqrt5$`, anchor: 'se'}}]),
        b("So: for a lamina in equilibrium, resolve, and take moments with the weight at the centre of mass.",
          [{text: 'Equilibrium: resolve, and take moments with the weight at $G$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] }
  ] };
})();
