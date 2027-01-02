// BPhO Round 2, 5.1: fields, flux and stored energy. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: field lines lime, metal and skins blue, positive charge and pulls rose, energy gold, chosen surfaces violet.
(function () {
  const L = n => `(t-${n}*floor(t/${n}))`, mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, mx = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), ring = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, at }, o), dot = (x, y, r, col, at, o) => ring(x, y, r, col, at, Object.assign({ fill: col }, o)), box = (x, y, w, h, col, at, o) => Object.assign({ t: 'rect', x, y, w, h, col, at }, o), q1 = (x, y, q, r, at, o) => Object.assign({ t: 'charge', x, y, q, r, at }, o), go = (x, y, r, col, at, o) => Object.assign({ t: 'mover', x, y, r, col, at }, o);
  const BLUE = 'rgba(140,200,255,.20)', GOLD = 'rgba(232,189,98,.30)', N = (n, f) => Array.from({ length: n }, (_, i) => f(i)).flat(), C = Math.cos, S = Math.sin, f1 = v => +v.toFixed(2);
  // field lines from a skin of radius r (may be an expression) to a fixed radius
  const rays = (x, y, r, r2, n, at, o) => N(n, i => { const a = (i + .5) * 2 * Math.PI / n, c = f1(C(a)), s = f1(S(a)); return arrow(`${x}+${c}*(${r})`, `${y}-(${s})*(${r})`, x + c * r2, y - s * r2, (o && o.col) || 'lime', at, Object.assign({ w: 2.2, hs: 10 }, o)); });
  // the balloon: 70 to 150 in five seconds, rest, and again
  const R0 = `(70+16*${mn(mx(`${L(8)}-1`, 0), 5)})`, RB = (at => `(70+16*${mn(mx(`${L(8)}-1`, 0), 5)})`)();
  // a closed surface of no particular shape
  const pot = Array.from({ length: 73 }, (_, i) => { const a = i / 72 * 2 * Math.PI, r = 150 + 16 * S(2 * a + .6) + 13 * C(3 * a + 1); return [290 + r * C(a), 315 - r * S(a)]; });
  // the bead goes round in its hole, and the charge on the wall follows
  const PH = '(0.7*t)', hole = [-150, -95, -52, -22, 0, 22, 52, 95, 150].map(d => f1(d * Math.PI / 180));
  // the liquid climbs 110 pixels and stays
  const UP = `(110*(1-exp(0-0.9*${mx('t-1', 0)})))`;

  BVL.add('b2-5-1', {
    title: 'Fields, flux and stored energy',
    intro: 'Blow up a charged balloon and a field meter outside does not notice. Find out who paid for the push, and you find energy sitting in empty space.',
    chapters: [
      { t: 'The balloon that hides its growth', sub: 'And a bill that somebody paid', s: [
        { k: 'draw', h: 'Two meters and a balloon',
          n: "Here's a charged balloon, with field lines coming out of its skin. Put one field meter far out, and one near the skin. Now blow the balloon up. Watch the far meter. Nothing! Out there, the field doesn't care how big the balloon is. But when the skin passes the near meter, its reading drops to zero. Inside, there's no field at all. So the field has gone from all the space that the skin swept through. And all that way, the charge was pushing its own skin outwards. Who paid for that push?",
          items: [
            ring(290, 320, 70, 'blue', 0, { fill: BLUE, until: 2 }), ...rays(290, 320, 70, 195, 14, 0, { until: 2 }), ring(290, 320, R0, 'blue', 2, { fill: BLUE, dur: .1 }), ...rays(290, 320, R0, 195, 14, 2, { dur: .1 }),
            dot(520, 320, 8, 'gold', 1), dot(290, 210, 8, 'violet', 1), line(520, 320, 655, 262, 'dim', 1, { w: 1.6, dash: [5, 6] }), line(290, 210, 655, 440, 'dim', 1, { w: 1.6, dash: [5, 6], until: 2 }),
            { t: 'meter', x: 730, y: 262, r: 66, f: '-0.55', label: 'E', at: 1 }, { t: 'meter', x: 730, y: 440, r: 66, f: `(0-0.1+0.9*sign(110-${R0}))`, label: 'E', at: 2, dur: .2 }, { t: 'meter', x: 730, y: 440, r: 66, f: '0.8', label: 'E', at: 1, until: 2 },
            text(812, 240, 'far out', 'gold', 1), text(812, 418, 'near in', 'violet', 1), text(812, 272, 'no change', 'gold', 4), text(812, 450, 'drops to $0$', 'violet', 6.7), text(290, 330, 'inside: $E = 0$', 'blue', 7, { al: 'c' }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Get a field by counting lines, with no integral', 'Say where charge sits on metal, holes included', 'Find the pull on any charged surface in one line', 'Find the energy in a cubic metre of nothing', 'Make a liquid climb with a voltage'],
          n: "By the end, you can answer that. And you can make a liquid climb with a voltage, and work out the energy in a cubic metre of nothing." },
      ] },

      { t: 'Count the lines', sub: 'Flux', s: [
        { k: 'draw', h: 'They all have to get out',
          n: "Take one charge. Say it sends out a fixed number of lines, and lines never stop in empty space. Put a small sphere round it. All the lines cross it. A bigger sphere. The same lines cross that one too. Now a surface with no shape at all. They still have to get out. So the count depends only on the charge inside. And a charge outside? Its lines come in on one side, and leave on the other. Net count, nothing.",
          items: [
            q1(290, 315, 1, 17, 0), ...rays(290, 315, 20, 205, 12, 1, { w: 1.8 }), ...N(12, i => { const a = (i + .5) * Math.PI / 6; return go(`290+${f1(C(a))}*(22+60*${L(3)})`, `315-(${f1(S(a))})*(22+60*${L(3)})`, 4.5, 'gold2', 1); }),
            ring(290, 315, 55, 'violet', 2, { w: 3 }), ring(290, 315, 105, 'violet', 4, { w: 3, until: 6 }), { t: 'path', pts: pot, close: true, col: 'violet', w: 3.4, at: 6, dur: 1.6 },
            text(540, 150, 'every line crosses each surface', 'ink', 5), text(540, 205, 'count $\\propto$ charge inside', 'gold', 8, { px: 24 }),
            ring(800, 380, 72, 'violet', 9, { w: 3 }), q1(590, 380, 1, 14, 9), ...[-14, -5, 5, 14].map(d => arrow(590 + 18 * C(d * Math.PI / 180), 380 + 18 * S(d * Math.PI / 180), 590 + 312 * C(d * Math.PI / 180), 380 + 312 * S(d * Math.PI / 180), 'lime', 10, { w: 1.8 })), text(760, 490, 'charge outside: $4$ in, $4$ out', 'ink', 11, { al: 'c', px: 19 }) ] },
        { k: 'eq', h: 'The size of the count', lines: ['\\text{flux} = E\\times\\text{area, at right angles}', '\\frac{q}{4\\pi\\varepsilon_0r^2}\\times4\\pi r^2 = \\frac{q}{\\varepsilon_0}', '\\text{flux out} = \\frac{\\text{charge inside}}{\\varepsilon_0}'], box: 2, at: [0, 1, 3],
          note: 'The count is always true. It gives $E$ only if symmetry makes $E$ the same all over your surface.',
          n: "Flux is field times area, when they meet at right angles. For a sphere, that's q over four pi epsilon nought r squared, times four pi r squared. The r cancels. So the flux out of any closed surface is the charge inside, over epsilon nought. One warning. This is always true, but it only gives you the field if symmetry makes the field the same all over your surface." },
        { k: 'draw', h: 'Three shapes where it works',
          n: "There are three good shapes. A ball. Lines spread over a sphere, so the field falls as one over r squared. A long wire. Now lines spread over a tube, and its area grows only as r. So the field falls as one over r. And a wide flat sheet. The lines go straight out on both sides. They can't spread, so the field doesn't fall at all.",
          items: [
            line(330, 130, 330, 500, 'dim', 0, { w: 1.2, dash: [4, 7] }), line(635, 130, 635, 500, 'dim', 0, { w: 1.2, dash: [4, 7] }),
            ring(180, 260, 26, 'rose', 1, { fill: 'rgba(246,165,138,.3)' }), ...rays(180, 260, 28, 112, 10, 2, { w: 2 }), ring(180, 260, 78, 'violet', 2, { dash: [6, 6], w: 2.2 }), text(180, 410, 'area $4\\pi r^2$', 'violet', 2, { al: 'c' }), text(180, 465, '$E = \\dfrac{Q}{4\\pi\\varepsilon_0r^2}$', 'ink', 2.5, { al: 'c', px: 24 }),
            line(360, 260, 606, 260, 'rose', 3, { w: 9 }), ...[385, 433, 481, 529, 577].flatMap(x => [arrow(x, 250, x, 165, 'lime', 4, { w: 2 }), arrow(x, 270, x, 355, 'lime', 4, { w: 2 })]), { t: 'art', x: 481, y: 260, at: 4, paths: [{ d: 'M-72 -62H72M-72 62H72M-72 -62A16 62 0 1 0 -72 62A16 62 0 1 0 -72 -62M72 -62A16 62 0 0 1 72 62', col: 'violet', w: 2.2 }] }, text(481, 410, 'area $2\\pi rL$', 'violet', 4, { al: 'c' }), text(481, 465, '$E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0r}$', 'ink', 5, { al: 'c', px: 24 }),
            line(790, 150, 790, 370, 'rose', 6, { w: 9 }), ...[175, 217, 259, 301, 343].flatMap(y => [arrow(800, y, 905, y, 'lime', 7, { w: 2 }), arrow(780, y, 675, y, 'lime', 7, { w: 2 })]), text(790, 410, 'area $2A$', 'violet', 7, { al: 'c' }), text(790, 465, '$E = \\dfrac{\\sigma}{2\\varepsilon_0}$', 'ink', 8, { al: 'c', px: 24 }) ] },
        { k: 'calc', h: 'The charge in the air above you', q: 'On a fine day the Earth\'s field points down. It is $120\\,\\text{V m}^{-1}$ at the ground and $40\\,\\text{V m}^{-1}$ at $1600\\,\\text{m}$. Find the charge in each cubic metre of the air between. ($\\varepsilon_0 = 8.85\\times10^{-12}\\,\\text{F m}^{-1}$)',
          qn: "On a fine day, the Earth's electric field points down. It's a hundred and twenty volts per metre at the ground, and forty at sixteen hundred metres. What charge is in each cubic metre of air between?",
          fig: [ line(580, 450, 930, 450, 'dim'), { t: 'art', x: 755, y: 300, paths: [{ d: 'M-80 -140H80V150H-80Z', fill: 'rgba(200,170,255,.10)', col: 'violet' }] }, arrow(755, 118, 755, 158, 'lime', undefined, { w: 3 }), arrow(715, 400, 715, 490, 'lime', undefined, { w: 3 }), arrow(755, 400, 755, 490, 'lime', undefined, { w: 3 }), arrow(795, 400, 795, 490, 'lime', undefined, { w: 3 }), text(780, 128, '$40$: goes in', 'lime', undefined, { px: 18 }), text(850, 480, '$120$: out', 'lime', undefined, { px: 18 }), both(645, 160, 645, 448), text(632, 300, '$1600\\,\\text{m}$', 'violet', undefined, { al: 'r', px: 18 }), q1(725, 260, 1, 11, undefined, { step: 2 }), q1(790, 315, 1, 11, undefined, { step: 2 }), q1(740, 350, 1, 11, undefined, { step: 2 }) ],
          steps: [
            { s: 'Upright box, area $A$: nothing crosses the sides', why: 'the field is vertical', n: 'Choose an upright box, from the ground to sixteen hundred metres. The field is vertical, so nothing goes through the sides.' },
            { s: 'Flux out $= (120-40)A = 80A$', why: 'down is out of the floor and into the lid', n: 'At the floor, down means out. At the lid, down means in. So the net flux out is eighty times A.' },
            { s: '$\\rho\\times1600A = \\varepsilon_0\\times80A$', why: 'the charge inside is $\\varepsilon_0\\times$ flux', n: 'That is the charge inside, over epsilon nought. The area cancels.' },
            { s: '$\\rho = +4.4\\times10^{-13}\\,\\text{C m}^{-3}$', why: 'about three million missing electrons', n: 'Four point four times ten to the minus thirteen coulombs, and positive. About three million missing electrons in every cubic metre of air. Found with two meters, and a box that is not there.' } ] },
        { k: 'q', q: 'The field $1\\,\\text{cm}$ from a very wide charged sheet is $E$. At $3\\,\\text{cm}$ from it, the field is',
          qn: "One centimetre from a very wide charged sheet, the field is E. What is it at three centimetres?",
          o: ['$E/9$', '$E/3$', '$E/\\sqrt3$', '$E$'], c: 3, a: '$E$: it has not changed',
          fig: [ line(610, 150, 610, 440, 'rose', undefined, { w: 9 }), ...[175, 235, 295, 355, 415].map(y => arrow(622, y, 920, y, 'lime', undefined, { w: 2.2 })), dot(700, 265, 7, 'gold'), dot(860, 265, 7, 'gold'), text(700, 325, '$1\\,\\text{cm}$', 'gold', undefined, { al: 'c', px: 18 }), text(860, 325, '$3\\,\\text{cm}$', 'gold', undefined, { al: 'c', px: 18 }) ],
          w: ['The lines are parallel: they cannot spread', '$E/9$ is for a point, $E/3$ for a long wire', 'It holds while the distance is small beside the sheet'],
          an: "Still E. The lines run side by side, so they never thin out. A ninth would be right for a point charge, and a third for a long wire." },
      ] },

      { t: 'What metal does', sub: 'And a hole with a secret', s: [
        { k: 'draw', h: 'Move the charge. Who notices?',
          n: "In metal, charge moves until there's no field left. So at rest, the field inside is zero. Now cut a hole in a neutral ball, and put a charge in it. Draw a surface in the metal, round the hole. No field, so no net charge inside. The wall of the hole must hold minus q. That leaves plus q for the outside. Now move the bead about. The wall charge chases it. And outside? Nothing changes.",
          items: [
            ring(290, 320, 165, 'blue', 0, { fill: BLUE, w: 3.4 }), ring(325, 300, 78, 'ink', 2, { fill: '#0d211a', w: 2.6 }), text(200, 400, '$E = 0$', 'blue', 1, { al: 'c', px: 24 }), q1(355, 300, 1, 13, 2.5, { until: 7 }), ring(325, 300, 104, 'violet', 3, { dash: [7, 6], w: 2.4, until: 6.5 }),
            ...hole.map(h => q1(325 + 66 * C(h), 300 - 66 * S(h), -1, 7, 5, { until: 7, dur: .3 })), ...N(12, i => { const a = (i + .5) * Math.PI / 6; return q1(290 + 150 * C(a), 320 - 150 * S(a), 1, 8, 6); }), ...rays(290, 320, 168, 212, 12, 6),
            q1(`325+30*cos(${PH})`, `300-30*sin(${PH})`, 1, 13, 7, { dur: .1 }), ...hole.map(h => q1(`325+66*cos(${PH}+(${h}))`, `300-66*sin(${PH}+(${h}))`, -1, 7, 7, { dur: .1 })),
            text(560, 170, 'metal at rest: no field inside', 'blue', 1), text(560, 240, 'wall of the hole: $-q$', 'blue', 5), text(560, 290, 'outside: $+q$, spread evenly', 'rose', 6), text(560, 370, 'the wall charge follows', 'ink', 8), text(560, 420, 'the outside never notices', 'lime', 10) ] },
        { k: 'q', q: 'A neutral metal ball has two separate holes, with a bead of $+2q$ in one and $+3q$ in the other. The force of one bead on the other, and the charge on the outside of the ball:',
          qn: 'A neutral metal ball has two separate holes. A bead of plus two q hangs in the middle of one, and plus three q in the middle of the other. Do the beads feel a force? And what is on the outside?',
          o: ['no net force; outside $+5q$', 'they repel; outside $+5q$', 'no net force; outside $0$', 'they attract; outside $-5q$'], c: 0, a: 'No net force on either; outside $+5q$',
          fig: [ ring(750, 300, 150, 'blue', undefined, { fill: BLUE, w: 3 }), ring(690, 260, 46, 'ink', undefined, { fill: '#0d211a' }), ring(815, 345, 52, 'ink', undefined, { fill: '#0d211a' }), q1(690, 260, 1, 12), q1(815, 345, 1, 12), text(690, 190, '$+2q$', 'rose', undefined, { al: 'c' }), text(815, 272, '$+3q$', 'rose', undefined, { al: 'c' }) ],
          w: ['Walls hold $-2q$ and $-3q$, spread evenly round centred beads', 'No field crosses the metal between the holes', 'Neutral ball: $+5q$ is left for the outer surface'],
          an: "No net force, and plus five q outside. Each hole is closed off by its own wall charge, so neither bead knows the other exists. And the walls took minus five q, which leaves plus five for the outer skin." },
      ] },

      { t: 'The pull on a charged skin', sub: 'Half the field', s: [
        { k: 'draw', h: 'You cannot push yourself',
          n: "Now, the push on the skin. Zoom in on one patch. By itself, it makes a field of sigma over two epsilon nought, on each side. And all the rest of the charge? Inside, the total is zero, so the rest must cancel the patch: the same size, outwards. And it's the same just outside. Add them up. Nothing inside, and sigma over epsilon nought outside. But the patch can't push itself! It feels only the rest. That's half of the field you'd measure.",
          items: [
            text(170, 130, 'the patch alone', 'rose', 1, { al: 'c' }), line(170, 160, 170, 380, 'rose', 1, { w: 8 }), ...[190, 250, 310, 360].flatMap(y => [arrow(162, y, 92, y, 'rose', 2, { w: 2.6 }), arrow(178, y, 248, y, 'rose', 2, { w: 2.6 })]),
            text(480, 130, 'all the rest', 'lime', 3, { al: 'c' }), line(480, 160, 480, 380, 'dim', 3, { w: 2, dash: [6, 6] }), ...[190, 250, 310, 360].map(y => arrow(402, y, 472, y, 'lime', 4, { w: 2.6 })), ...[190, 250, 310, 360].map(y => arrow(488, y, 558, y, 'lime', 5, { w: 2.6 })),
            text(790, 130, 'together', 'gold', 6, { al: 'c' }), line(790, 160, 790, 380, 'rose', 6, { w: 8 }), ...[190, 250, 310, 360].map(y => arrow(798, y, 920, y, 'gold', 7, { w: 2.6 })),
            text(325, 270, '$+$', 'ink', 3, { al: 'c', px: 34 }), text(635, 270, '$=$', 'ink', 6, { al: 'c', px: 34 }), text(170, 415, '$\\sigma/2\\varepsilon_0$ each way', 'rose', 2, { al: 'c' }), text(480, 415, '$\\sigma/2\\varepsilon_0$ outwards', 'lime', 4.5, { al: 'c' }), text(725, 415, '$0$', 'gold', 7, { al: 'c' }), text(860, 415, '$\\sigma/\\varepsilon_0$', 'gold', 7, { al: 'c' }), text(480, 485, 'pull on a square metre: $P = \\sigma\\times\\dfrac{\\sigma}{2\\varepsilon_0} = \\tfrac12\\varepsilon_0E^2$', 'ink', 9.5, { al: 'c', px: 24 }) ] },
        { k: 'tip', warn: true, h: 'Twice too much', wrong: 'Force on a charged surface $=$ charge $\\times$ the field just outside it.',
          p: 'Half of that field is made by the surface itself. Use $\\dfrac{\\sigma^2}{2\\varepsilon_0}$. Two capacitor plates: $F = \\tfrac12QE$, not $QE$.',
          n: "So here's the classic slip. Charge, times the field just outside. Half of that field is the patch's own, and nobody lifts himself by his own hair. The same half turns up between the plates of a capacitor.", strikeAt: 2 },
        { k: 'calc', h: 'The ball that wants to split', q: 'A metal ball of radius $0.15\\,\\text{m}$ is made of two halves that touch. It is brought to $240\\,\\text{kV}$. Find the force that holds the halves together.',
          qn: 'A metal ball of radius zero point one five metres is made of two halves. You charge it to two hundred and forty kilovolts. What force do you need to hold the halves together?',
          fig: [ { t: 'art', x: 750, y: 300, paths: [{ d: 'M-6 -110A110 110 0 0 0 -6 110Z', fill: BLUE, col: 'blue' }, { d: 'M6 -110A110 110 0 0 1 6 110Z', fill: BLUE, col: 'blue' }] }, ...rays(750, 300, 116, 158, 12, undefined, { col: 'rose', step: 1 }), line(750, 190, 750, 410, 'violet', undefined, { w: 6, step: 2 }), text(750, 492, 'push on the flat circle', 'violet', undefined, { al: 'c', step: 2, px: 18 }) ],
          steps: [
            { s: '$E = \\dfrac VR = 1.6\\times10^6\\,\\text{V m}^{-1}$', why: 'ball: $V = Q/4\\pi\\varepsilon_0R$ and $E = Q/4\\pi\\varepsilon_0R^2$', n: 'For a ball, the field at the surface is V over R. One point six million volts per metre. Air can just about take that.' },
            { s: '$P = \\tfrac12\\varepsilon_0E^2 = 11.3\\,\\text{Pa}$', why: 'outwards, all over the surface', n: 'The pull on each square metre is a half epsilon nought E squared. Eleven point three pascals.' },
            { s: '$F = P\\times\\pi R^2$', why: 'same as an even pressure on the flat cut', n: 'The sideways parts cancel. What is left is the pressure, times the flat circle.' },
            { s: '$F = 11.3\\times0.0707 = 0.80\\,\\text{N}$', why: 'the weight of a small apple', n: 'Zero point eight newtons. A quarter of a million volts, and you can hold it with one finger.' } ] },
        { k: 'q', q: 'A second ball, twice as big, also in two halves, is brought to the same voltage. Compared with the first, the force between its halves is',
          qn: 'Now a ball twice as big, at the same voltage. Compared with the first, the force between its halves is what?',
          o: ['a quarter', 'the same', 'twice', 'four times'], c: 1, a: 'The same',
          fig: [ ring(640, 340, 55, 'blue', undefined, { fill: BLUE }), line(640, 285, 640, 395, 'ink'), ring(810, 300, 110, 'blue', undefined, { fill: BLUE }), line(810, 190, 810, 410, 'ink'), text(725, 460, 'both at $V$', 'ink', undefined, { al: 'c' }) ],
          w: ['$E = V/R$ halves, so $P$ falls to a quarter', 'The flat circle is four times as large', '$F = \\tfrac12\\pi\\varepsilon_0V^2$: no $R$ in it at all'],
          an: "The same! The field halves, so the pull per square metre is a quarter. But there are four times as many square metres. The radius cancels, and only the voltage matters." },
      ] },

      { t: 'Energy in empty space', sub: 'Who paid for the push', s: [
        { k: 'draw', h: 'The layer that lost its field',
          n: "Back to the balloon, and the bill. The skin moves out by a small d r. It pushed with P on its whole area, so the field did work: P, times four pi r squared, times d r. Now, what has changed? Outside, nothing. Inside, still nothing. Only this thin layer. It had a field, and now it has none. And its volume is four pi r squared, times d r. So the energy came out of it. Each cubic metre of field held exactly P. A half, epsilon nought, E squared.",
          items: [
            ring(280, 320, 110, 'blue', 0, { fill: BLUE, w: 3.4 }), ring(280, 320, 148, 'gold', 6, { w: 2.6 }), ring(280, 320, 129, GOLD, 6, { w: 36, dur: .8 }), ...rays(280, 320, 110, 205, 14, 0, { until: 1 }), ...rays(280, 320, '(110+38*(1-cos(0.9*t))/2)', 205, 14, 1, { dur: .1 }), ring(280, 320, '(110+38*(1-cos(0.9*t))/2)', 'rose', 1, { w: 3, dur: .1 }),
            text(280, 320, '$E = 0$', 'blue', 5, { al: 'c' }),
            text(550, 160, 'work done by the field:', 'dim', 2), text(550, 200, '$P\\times4\\pi r^2\\,dr$', 'rose', 2, { px: 24 }), text(550, 265, 'volume that lost its field:', 'dim', 7.5), text(550, 305, '$4\\pi r^2\\,dr$', 'gold', 8, { px: 24 }), text(550, 375, 'so each cubic metre held', 'dim', 10), text(550, 425, '$u = P = \\tfrac12\\varepsilon_0E^2$', 'ink', 11, { px: 32 }) ] },
        { k: 'calc', h: 'What is in a storm?', q: 'Under a storm cloud the field is $4.0\\times10^4\\,\\text{V m}^{-1}$ over $15\\,\\text{km}^2$ and up to $1.5\\,\\text{km}$. Estimate the energy of the field. An electric car\'s battery holds about $60\\,\\text{kW h}$. Compare.',
          qn: "Under a storm cloud, the field is about forty thousand volts per metre, over fifteen square kilometres, and up to one and a half kilometres. Estimate its energy. Then compare it with an electric car's battery, which holds about sixty kilowatt hours.",
          fig: [ { t: 'art', x: 750, y: 170, paths: [{ d: 'M-150 30Q-175 -5 -135 -22Q-125 -62 -75 -50Q-40 -85 5 -58Q60 -80 85 -42Q145 -45 145 0Q165 30 130 32Z', fill: 'rgba(159,179,164,.35)', col: 'dim' }] }, line(580, 450, 930, 450, 'dim', undefined, { w: 4 }), ...[630, 690, 750, 810, 870].map(x => arrow(x, 440, x, 215, 'lime', undefined, { w: 2.4 })), ...N(6, i => go(600 + 52 * i, `445-40*(t+${i}-6*floor((t+${i})/6))`, 3.6, 'gold2', undefined, { step: 0 })), text(750, 486, 'every cubic metre holds a little', 'gold', undefined, { al: 'c', step: 0, px: 18 }) ],
          steps: [
            { s: '$u = \\tfrac12\\varepsilon_0E^2 = 7.1\\times10^{-3}\\,\\text{J m}^{-3}$', why: 'next to nothing', n: 'A half epsilon nought E squared is seven millijoules in each cubic metre. Next to nothing.' },
            { s: 'Volume $= 1.5\\times10^7\\times1500 = 2.25\\times10^{10}\\,\\text{m}^3$', why: '$1\\,\\text{km}^2 = 10^6\\,\\text{m}^2$', n: 'But there are a lot of cubic metres. Twenty two billion of them.' },
            { s: '$U = 1.6\\times10^8\\,\\text{J}$', why: 'energy per volume $\\times$ volume', n: 'Multiply. A hundred and sixty million joules.' },
            { s: '$\\dfrac{1.6\\times10^8}{3.6\\times10^6} = 44\\,\\text{kW h}$', why: '$1\\,\\text{kW h} = 3.6\\,\\text{MJ}$', n: 'In kilowatt hours, that is forty four. All that noise and terror holds less than one parked electric car. It just lets go of it faster.' } ] },
        { k: 'q', q: 'A charged metal ball has radius $R$. How far from its centre must you go to take in half of the energy of its field?',
          qn: 'A charged metal ball has radius R. How far from its centre do you have to go, to take in half of the energy of its field?',
          o: ['$\\sqrt2\\,R$', '$4R$', '$2R$', 'no such distance'], c: 2, a: '$2R$',
          fig: [ ring(750, 310, 52, 'blue', undefined, { fill: BLUE, w: 3 }), ring(750, 310, 104, 'gold', undefined, { dash: [7, 6] }), ...rays(750, 310, 54, 160, 14, undefined, { w: 1.8 }), text(750, 310, '$R$', 'blue', undefined, { al: 'c' }), text(750, 500, 'dashed: $2R$', 'gold', undefined, { al: 'c', px: 18 }) ],
          w: ['A ball of radius $r$ with this $Q$ has $\\dfrac{Q^2}{8\\pi\\varepsilon_0r}$', 'So that is also the energy beyond $r$', 'At $r = 2R$ it is half'],
          an: "Two R. Use the balloon again. Blow the ball up to two R. Its energy goes as one over the radius, so half is left, and that half is all outside." },
      ] },

      { t: 'Filling the gap', sub: 'Insulators, and a liquid that climbs', s: [
        { k: 'draw', h: 'Atoms that stretch',
          n: "Put an insulator between two charged plates. Its electrons can't leave home, but they can lean. Every atom stretches a little, and has a plus end and a minus end. In the middle, the ends cancel. At the two faces they don't. A layer of minus sits next to the plus plate, and plus next to the minus plate. Their field is against yours. So with the same charge on the plates, the field gets weaker, by a factor called epsilon r.",
          items: [
            line(150, 130, 150, 480, 'rose', 0, { w: 7 }), line(610, 130, 610, 480, 'blue', 0, { w: 7 }), ...[165, 235, 305, 375, 445].flatMap(y => [text(124, y, '$+$', 'rose', 0, { al: 'c' }), text(636, y, '$-$', 'blue', 0, { al: 'c' })]),
            box(186, 130, 388, 350, 'dim', 0, { fill: 'rgba(240,244,232,.05)' }), ...N(4, j => N(5, i => { const x = 232 + i * 74, y = 175 + j * 86, D = '(11*(1-exp(0-0.5*t)))'; return [ring(x, y, 26, 'dim', 2, { w: 1.4, dur: .2 }), dot(`${x}+${D}`, y, 6, 'rose', 2, { dur: .2 }), dot(`${x}-${D}`, y, 6, 'blue', 2, { dur: .2 })]; })),
            { t: 'hl', x: 190, y: 134, w: 30, h: 342, col: 'blue', at: 5 }, { t: 'hl', x: 540, y: 134, w: 30, h: 342, col: 'rose', at: 5 }, arrow(230, 508, 530, 508, 'lime', 0.5, { w: 4 }), text(215, 508, 'plates', 'lime', .5, { al: 'r', px: 18 }), arrow(460, 117, 300, 117, 'gold', 6, { w: 4 }), text(470, 118, 'their field', 'gold', 6, { px: 18 }),
            text(690, 200, 'same charge', 'dim', 7), text(690, 260, '$E\\to\\dfrac{E}{\\varepsilon_r}$', 'ink', 7, { px: 26 }), text(690, 350, 'so everywhere', 'dim', 7), text(690, 400, '$\\varepsilon_0\\to\\varepsilon_r\\varepsilon_0$', 'ink', 7, { px: 26 }) ] },
        { k: 'draw', h: 'A liquid that climbs by itself',
          n: "Dip two plates in oil, with a battery on them. The oil climbs up between them, and stays there. Why? More oil in the gap means more capacitance. At a fixed voltage, the battery pays V squared, d C. The field keeps half. The other half does work, and here it lifts oil. So the force is a half V squared, times d C by d x, towards more capacitance. It lifts until the weight balances it.",
          items: [
            { t: 'art', x: 0, y: 400, at: 0, paths: [{ d: 'M90 10V110H450V10', col: 'ink' }, { d: 'M92 40H448V108H92Z', fill: 'rgba(232,189,98,.35)', col: 'gold' }] }, line(235, 130, 235, 490, 'rose', 0, { w: 6 }), line(305, 130, 305, 490, 'blue', 0, { w: 6 }),
            ...[242, 250, 258, 266, 274, 282, 290, 298].map(x => line(x, 444, x, `444-${UP}`, '#7d6c3d', 1, { w: 9, dur: .1 })), ...[165, 205, 245, 285].map(y => arrow(242, y, 298, y, 'lime', .5, { w: 2, hs: 9 })),
            text(215, 150, '$+V$', 'rose', .5, { al: 'r' }), text(340, 150, '$0$', 'blue', .5), both(345, 440, 345, 330, 2), text(360, 385, '$h$', 'violet', 2),
            text(520, 160, 'battery pays: $V^2\\,dC$', 'ink', 4), text(520, 210, 'field keeps: $\\tfrac12V^2\\,dC$', 'gold', 5), text(520, 260, 'left for work: $\\tfrac12V^2\\,dC$', 'rose', 6), text(520, 335, '$F = \\tfrac12V^2\\dfrac{dC}{dx}$', 'ink', 7, { px: 28 }), text(520, 430, '$\\rho gh = \\tfrac12(\\varepsilon_r-1)\\varepsilon_0E^2$', 'gold', 8, { px: 26 }) ] },
        { k: 'q', q: 'A charged capacitor is full of oil with $\\varepsilon_r = 2$. It is cut off from its battery. Then the oil runs out. The stored energy',
          qn: 'A capacitor full of oil, with epsilon r equal to two, is charged, and then cut off from its battery. Now the oil runs out. What happens to the stored energy?',
          o: ['halves', 'stays the same', 'falls to a quarter', 'doubles'], c: 3, a: 'It doubles',
          fig: [ line(650, 150, 650, 350, 'rose', undefined, { w: 6 }), line(850, 150, 850, 350, 'blue', undefined, { w: 6 }), box(656, 250, 188, 100, 'gold', undefined, { fill: 'rgba(232,189,98,.3)' }), ...[170, 205, 240].map(y => arrow(662, y, 838, y, 'lime', undefined, { w: 2 })), go(750, `360+60*${L(2)}`, 6, 'gold'), go(720, `360+60*(t+1-2*floor((t+1)/2))`, 6, 'gold') ],
          w: ['$Q$ is fixed, and $U = Q^2/2C$', '$C$ halves, so $U$ doubles', 'Gravity pays: it pulls the oil out against the field'],
          an: "It doubles. The charge can't change, so use Q squared over two C. The capacitance halves. And who pays? Gravity does. The field holds on to the oil, and its weight has to drag it out." },
      ] },

      { t: 'Round 2 in practice', sub: 'A mirror, a wire and a tube', s: [
        { k: 'tip', h: 'Round 2: say why the field is even',
          p: '"Take a tube of radius $r$ and length $L$ on the axis. By symmetry $E$ points outwards and is the same all over its side. No lines cross the ends." Only then write $E\\times2\\pi rL$.',
          n: "A habit for Round two. Name your surface, and say why the field is the same all over it. Round two uses flux without the heavy mathematics, so those two sentences are the physics." },
        { k: 'draw', h: 'Going further: charge in a mirror',
          n: "One beautiful thing that you won't be asked to know. Hold a charge near a big metal wall. It's pulled towards the wall. How hard? Take a plus and a minus. Halfway between them lies a flat plane at zero volts. Slide the metal wall in there. It fits, and nothing on the left can tell. So the wall acts like a mirror, with a minus charge behind it.",
          items: [
            line(480, 120, 480, 500, 'blue', 2, { w: 8, until: 4, dur: .6 }), q1(300, 310, 1, 18, 2), arrow(322, 310, 390, 310, 'rose', 2.5, { w: 5, until: 4 }), q1(660, 310, -1, 18, 4), { t: 'field', charges: [{ x: 300, y: 310, q: 1 }, { x: 660, y: 310, q: -1 }], lines: 14, region: [60, 110, 900, 500], at: 4, dur: 2 }, line(480, 120, 480, 500, 'violet', 5, { w: 2.6, dash: [7, 6], until: 6 }), text(494, 108, '$0\\,\\text{V}$', 'violet', 5, { until: 6 }),
            box(480, 112, 440, 396, 'blue', 6, { fill: 'rgba(38,66,92,.93)', lw: 4 }), text(700, 200, 'metal', 'blue', 6, { al: 'c' }), q1(660, 310, -1, 18, 8, { dur: .8 }), text(660, 352, 'image', 'dim', 8, { al: 'c', px: 18 }), text(700, 430, '$F = \\dfrac{q^2}{4\\pi\\varepsilon_0(2d)^2}$', 'ink', 8, { al: 'c', px: 24 }), both(300, 470, 476, 470, 8), text(388, 492, '$d$', 'violet', 8, { al: 'c' }) ] },
        { k: 'tip', oly: true, h: 'Half the energy, with a mirror',
          p: 'Two real charges: energy $\\dfrac{q^2}{4\\pi\\varepsilon_0(2d)}$ to part them. A charge and a wall: only half. Behind the wall there is no field, so half of the field energy is missing.',
          n: "And a trap to go with it. To pull the charge away from the wall takes only half the energy of pulling apart two real charges. Why? Energy lives in the field. Behind the wall there isn't any, so half the picture is missing." },
        { k: 'xq', ctx: 'A radiation counter is a metal tube of inner radius $10\\,\\text{mm}$ with a wire of radius $0.050\\,\\text{mm}$ along its axis. The wire is at $+1500\\,\\text{V}$ and the tube at $0$. In this gas, electrons start an avalanche where the field is above $3.0\\times10^6\\,\\text{V m}^{-1}$. ($\\varepsilon_0 = 8.85\\times10^{-12}\\,\\text{F m}^{-1}$)',
          ctxn: 'In the style of Round two. A radiation counter is a metal tube, ten millimetres in radius, with a wire along its axis. The wire has a radius of zero point zero five millimetres, and is at fifteen hundred volts. Where the field is above three million volts per metre, one electron starts an avalanche.',
          fig: [ ring(860, 446, 66, 'blue', undefined, { w: 5 }), dot(860, 446, 5, 'rose'), ring(860, 446, 24, 'gold', undefined, { dash: [5, 5], w: 2 }), ...rays(860, 446, 8, 60, 12, undefined, { w: 1.6, hs: 8 }), text(780, 500, 'end view', 'dim', undefined, { al: 'r', px: 17 }) ],
          parts: [
            { q: 'The wire has charge $\\lambda$ per metre. Find the field at distance $r$.', qn: 'With a charge lambda on each metre of wire, find the field at a distance r.', m: 3,
              a: ['B1 Tube of radius $r$, length $L$: by symmetry $E$ is outwards and even; no flux at the ends', 'M1 $E\\times2\\pi rL = \\lambda L/\\varepsilon_0$', 'A1 $E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0r}$'],
              an: 'One mark for the surface and its symmetry. One for field times two pi r L equals lambda L over epsilon nought. One for the answer.' },
            { q: 'Find the field at the surface of the wire.', qn: 'Find the field at the surface of the wire.', m: 4,
              a: ['M1 $V = \\int_a^bE\\,dr$', 'A1 $V = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\ln\\dfrac ba$', 'M1 $E = \\dfrac{V}{r\\ln(b/a)}$, with $\\ln200 = 5.30$', 'A1 $5.7\\times10^6\\,\\text{V m}^{-1}$'],
              an: 'Add up E d r from the wire to the tube. That gives a logarithm, of two hundred: five point three. Put lambda back, and the field is V over r times the log. At the wire, five point seven million volts per metre.' },
            { q: 'How far from the axis do avalanches start? Why a thin wire?', qn: 'Within what distance of the axis do avalanches start? And why use a thin wire?', m: 3,
              a: ['M1 $r = \\dfrac{1500}{5.30\\times3.0\\times10^6}$', 'A1 $0.094\\,\\text{mm}$', 'B1 Thin wire: lines crowd at it, a strong field from a modest voltage'],
              an: 'Zero point zero nine four millimetres, just off the wire. A thin wire crowds the lines together, so you get a fierce field from a modest voltage.' },
            { q: 'Find the field energy in one metre of tube.', qn: 'Find the energy of the field in one metre of tube.', m: 2,
              a: ['M1 $\\tfrac12\\lambda V$ with $\\lambda = \\dfrac{2\\pi\\varepsilon_0V}{\\ln(b/a)} = 1.57\\times10^{-8}\\,\\text{C m}^{-1}$', 'A1 $1.2\\times10^{-5}\\,\\text{J}$'],
              an: 'A half lambda V. Twelve millionths of a joule.' } ] },
        { k: 'sum', p: ['Flux out of a closed surface $=$ charge inside $/\\varepsilon_0$', 'Metal at rest: no field in it; a hole with $q$ puts $-q$ on its wall', 'Pull on a surface $= \\tfrac12\\varepsilon_0E^2$, as it feels half the field', 'Energy in a cubic metre of field $= \\tfrac12\\varepsilon_0E^2$: the same number', 'Force at fixed $V$: $\\tfrac12V^2\\,dC/dx$, towards more capacitance'],
          n: "So, who paid for the push? The field did. It gave up a layer of itself, and turned it into work. Count lines to get a field. Square it, times a half epsilon nought, and you have the pull on a surface, and the energy in space. One number, two jobs. Now go and try the questions. And think about this one. If you let the air out of a charged balloon, who pays then?" },
      ] },
    ],
  });
})();
