// BPhO Round 2, 4.4: heat flow and radiation. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: hot rose, cold blue, heat on the move gold, lagging green, radii and lengths violet.
(function () {
  const PI = Math.PI, L = n => `(t-${n}*floor(t/${n}))`, fr = (p, f) => `(t/${p}+${f}-floor(t/${p}+${f}))`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), art = (x, y, paths, at, o) => Object.assign({ t: 'art', x, y, paths, at }, o), dot = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at }, o), ring = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, at }, o), path = (pts, col, at, o) => Object.assign({ t: 'path', pts, col, at }, o), ball = (x, y, r, col, at, o) => Object.assign({ t: 'mover', x, y, r, col, at }, o), box = (x, y, w, h, col, fill, at, o) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, o);
  const BLUE = 'rgba(140,200,255,.25)', ROSE = 'rgba(246,165,138,.35)', GREEN = 'rgba(159,224,182,.22)', GOLD = 'rgba(232,189,98,.25)', STONE = 'rgba(240,244,232,.14)', HOT = '#d9694c';
  const axes = (x, y, w, h, nx, ny, at, o) => [Object.assign({ t: 'graph', x, y, w, h, at }, o), text(x + w, y + h + 42, nx, 'dim', at, { px: 18, al: 'r' }), text(x + 14, y - 12, ny, 'dim', at, { px: 18 })];
  const rnd = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  // heat running outwards along n spokes, from radius a to b
  const spokes = (x, y, a, b, n, p, at, o) => Array.from({ length: 2 * n }, (_, i) => { const A = 2 * PI * (i >> 1) / n + .2, q = `(${a}+${b - a}*${fr(p, ((i % 2) / 2 + .13 * (i >> 1) % 1).toFixed(2))})`; return ball(`${x}+${q}*${Math.cos(A).toFixed(3)}`, `${y}-${q}*${Math.sin(A).toFixed(3)}`, 4.5, 'gold', at, o); });
  const disc = (x, y, r, col, fill, at, o) => art(x, y, [{ d: `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, col, fill }], at, o);
  // grains of hay that make heat, in a ball of radius r
  const hay = (x, y, r, n, at) => Array.from({ length: n }, (_, i) => { const q = r * .93 * Math.sqrt((i + .5) / n), a = i * 2.39996; return dot((x + q * Math.cos(a)).toFixed(1) * 1, (y + q * Math.sin(a)).toFixed(1) * 1, `4+1.6*sin(${(2 + rnd(i, 1)).toFixed(2)}*t+${i})`, 'gold', at); });
  // light between two mirrors, falling a little at each crossing
  const ZIG = [[132, 160], [468, 205], [132, 250], [468, 295], [132, 340], [468, 385], [132, 430]];
  // shields: bars whose height is sigma T to the fourth
  const sheet = (x, f, at, o) => [line(x, 140, x, 430, 'ink', at, Object.assign({ w: 4 }, o)), box(x - 15, 430 - 250 * f, 30, 250 * f, 'rose', ROSE, at, o)];

  BVL.add('b2-4-4', {
    title: 'Heat flow and radiation',
    intro: 'Wrap a hot wire in plastic and it runs cooler. From that puzzle we go on to burning haystacks, vacuum flasks, the warm ground under a cold sky, and the sum that gave the Earth the wrong age.',
    chapters: [
      { t: 'The coat that cools', sub: 'Wrap it, and it gets colder', s: [
        { k: 'draw', h: 'A hot wire, and the same wire in plastic',
          n: "Here's a hot wire, seen end on. It gives off a steady two watts for every metre, and it runs forty degrees above the room. Now take the same wire, and wrap it in plastic. Plastic is a bad conductor. So it traps the heat, and the wire gets hotter, right? No. It drops to about eleven degrees above the room. You would take that coat back to the shop.",
          items: [ dot(140, 300, 15, HOT, 0), ...spokes(140, 300, 20, 90, 7, 3, 1), text(140, 440, 'bare', 'rose', 0, { al: 'c' }), { t: 'circle', x: 390, y: 300, r: '16+60*(1-exp(-1.5*t))', col: 'green', fill: GREEN, at: 2.4, dur: .2 }, dot(390, 300, 15, HOT, 2), ...spokes(390, 300, 20, 150, 7, 4, 3), text(390, 480, 'in plastic', 'green', 2, { al: 'c' }),
            { t: 'chart', x: 610, y: 130, w: 300, h: 300, vals: [40, 40], to: [40, 11], toAt: 6, labels: ['bare', 'in plastic'], cols: ['rose', 'green'], max: 46, at: 1 }, text(760, 500, 'kelvin above the room', 'dim', 1, { px: 18, al: 'c' }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find the heat through rings and shells', 'Say when lagging helps, and when it does harm', 'Find how hot the middle of a haystack gets', 'Follow light between two mirrors', 'Put an atmosphere on a planet', 'Say how long heat takes, and how old that makes the Earth'],
          n: "One fight explains it: material in the way, against area to get out by. The same fight sets fire to haystacks. And at the end we'll get the age of the Earth wrong, in very good company." },
      ] },

      { t: 'Rings and shells', sub: 'When the area grows', s: [
        { k: 'draw', h: 'The same heat through every ring',
          n: "Look down a pipe with thick lagging on it. Heat runs outwards. Draw a thin ring. In a steady state, whatever goes in comes out. So every ring carries the same heat per second. A small ring has a small area, so it needs a steeper gradient. The temperature falls fast near the pipe, and gently further out.",
          items: [ disc(260, 310, 170, 'green', GREEN, 0), disc(260, 310, 50, 'rose', HOT, 0), text(260, 310, 'hot', 'ink', 0, { al: 'c' }), ...spokes(260, 310, 52, 168, 9, 4.5, 1), ring(260, 310, 98, 'violet', 2, { w: 3 }), ring(260, 310, 108, 'violet', 2, { w: 3 }), text(260, 502, 'lagging', 'green', 0, { al: 'c' }),
            ...axes(600, 190, 290, 210, 'distance $r$', 'temperature', 5, { xr: [1, 3.6], yr: [0, 1.05], fns: [{ f: '1-ln(x)/1.2238', a: 1, b: 3.4, col: 'rose', w: 4 }], trace: { f: 0, x: '2.2+1.15*sin(0.8*t-1.57)' } }), text(600, 136, 'same $P$, area $2\\pi r\\ell$', 'gold', 4), text(600, 424, 'pipe', 'dim', 6, { px: 18, al: 'c' }) ] },
        { k: 'eq', h: 'Add up the rings', lines: ['P = -k\\,(2\\pi r\\ell)\\,\\frac{dT}{dr}', 'T_a-T_b = \\frac{P}{2\\pi k\\ell}\\int_a^b\\frac{dr}{r}', 'R_{\\text{pipe}} = \\frac{\\ln(b/a)}{2\\pi k\\ell}', 'R_{\\text{ball}} = \\frac{1}{4\\pi k}\\left(\\frac1a-\\frac1b\\right)'], box: 2, at: [0, 1, 2, 4],
          note: '$R = \\Delta T/P$. Obstacles in a row: add the resistances.',
          n: "Conduction, with the area of a ring. Move the r across, and add up. One over r gives a logarithm. Delta T over P is the resistance, as in a circuit. A ball has four pi r squared instead. Now let b go to infinity. The pipe's resistance grows for ever. The ball's stops!" },
        { k: 'q', q: 'A hot ball is buried deep in the ground. Its surface is kept at a fixed temperature. Another ball has twice the radius. It loses',
          qn: 'A hot ball is buried deep in the ground, and its surface is kept at a fixed temperature. Another ball has twice the radius. How much heat does that one lose?',
          o: ['the same heat', 'twice the heat', 'four times as much', 'half the heat'], c: 1, a: 'Twice the heat: $P = 4\\pi ka\\,\\Delta T$',
          fig: [ box(590, 210, 330, 250, 'dim', STONE), line(590, 210, 920, 210, 'green', undefined, { w: 6 }), disc(670, 345, 26, 'rose', HOT), disc(820, 345, 52, 'rose', HOT), ...spokes(670, 345, 30, 62, 6, 3), ...spokes(820, 345, 56, 92, 8, 3), text(670, 430, '$a$', 'violet', undefined, { al: 'c' }), text(820, 438, '$2a$', 'violet', undefined, { al: 'c' }) ],
          w: ['$b\\to\\infty$: $R = \\dfrac{1}{4\\pi ka}$', 'Four times the area, but half the gradient', 'Four times would need the same gradient'],
          an: "Twice. Let b go to infinity, and the resistance is one over four pi k a. Four times the area, but half the gradient. So it's the radius that counts." },
      ] },

      { t: 'Two obstacles', sub: 'The critical radius', s: [
        { k: 'draw', h: 'One goes up, one goes down',
          n: "Back to the wire. Heat has two obstacles. First the plastic. Make it thicker, and that resistance goes up, slowly, like a logarithm. Then the surface. A thicker coat has more of it, so that resistance goes down, and for a thin wire it starts enormous. Add them. The total falls first, and only then starts to rise. At the lowest point, the most heat gets out.",
          items: [ ...axes(110, 150, 420, 300, 'outer radius $r$', 'resistance', 0, { xr: [0, 60], yr: [0, 12], fns: [] }), { t: 'graph', x: 110, y: 150, w: 420, h: 300, xr: [0, 60], yr: [0, 12], fns: [{ f: 'ln(x/0.8)/1.2566', a: .8, b: 58, col: 'green', w: 3 }], at: 3 }, { t: 'graph', x: 110, y: 150, w: 420, h: 300, xr: [0, 60], yr: [0, 12], fns: [{ f: '15.915/x', a: 1.33, b: 58, col: 'blue', w: 3 }], at: 5 }, { t: 'graph', x: 110, y: 150, w: 420, h: 300, xr: [0, 60], yr: [0, 12], fns: [{ f: 'ln(x/0.8)/1.2566+15.915/x', a: 1.45, b: 58, col: 'rose', w: 5 }], trace: { f: 0, x: '30-27*cos(0.6*t)' }, at: 6 }, line(250, 366, 250, 450, 'violet', 7, { dash: [6, 6], w: 2 }), text(250, 478, '$r_c$', 'violet', 7, { al: 'c' }),
            text(600, 190, 'plastic: $\\dfrac{\\ln(r/a)}{2\\pi k}$', 'green', 3), text(600, 275, 'surface: $\\dfrac{1}{2\\pi rh}$', 'blue', 5), text(600, 350, 'the two added', 'rose', 6), text(600, 420, 'most heat at $r_c$', 'violet', 8) ] },
        { k: 'eq', h: 'Where is the lowest point?', lines: ['R = \\frac{\\ln(r/a)}{2\\pi k}+\\frac{1}{2\\pi rh}', '\\frac{dR}{dr} = \\frac{1}{2\\pi kr}-\\frac{1}{2\\pi hr^2} = 0', 'r_c = \\frac kh'], box: 2, at: [0, 1, 2],
          note: '$h$: loss per m$^2$ and kelvin. Plastic: $k/h = 0.20/10 = 20\\,$mm.',
          n: "Write it for one metre of wire. Differentiate, and set it to zero. The critical radius is k over h. For plastic in air, that's twenty millimetres. A thin wire is nowhere near it." },
        { k: 'calc', h: 'The cable', q: 'A wire of radius $0.80\\,$mm gives off $2.0\\,\\text{W}$ per metre. Find its temperature above the room, bare, and in plastic out to $4.0\\,$mm. ($k = 0.20$ and $h = 10$, in SI units)',
          qn: 'A wire of radius nought point eight millimetres gives off two watts per metre. How far above the room is it when it is bare? And in plastic, out to a radius of four millimetres?',
          fig: [ disc(750, 290, 120, 'green', GREEN), disc(750, 290, 24, 'rose', HOT), ...spokes(750, 290, 28, 165, 7, 4), line(750, 290, 750, 170, 'violet', undefined, { w: 2.5 }), text(762, 218, '$4.0$', 'violet'), text(750, 330, '$0.80$', 'violet', undefined, { al: 'c' }), text(750, 480, 'radii in mm', 'dim', undefined, { al: 'c', px: 18 }) ],
          steps: [
            { s: 'Bare: $R = \\dfrac{1}{2\\pi\\times0.00080\\times10} = 19.9\\,\\text{K W}^{-1}$', why: 'only the surface is in the way', n: 'Bare first. Only the surface is in the way. Nineteen point nine kelvin per watt.' },
            { s: '$\\Delta T = 2.0\\times19.9 = 40\\,\\text{K}$', why: '$\\Delta T = PR$', n: 'Two watts, so forty kelvin.' },
            { s: 'Plastic: $\\dfrac{\\ln5}{2\\pi\\times0.20}+\\dfrac{1}{2\\pi\\times0.0040\\times10}$', why: 'plastic, then surface', n: 'With the coat, two obstacles in a row. The logarithm of five for the plastic, and a surface five times as big.' },
            { s: '$= 1.28+3.98 = 5.26\\,\\text{K W}^{-1}$', why: 'the plastic hardly matters', n: 'The plastic itself hardly gets in the way.' },
            { s: '$\\Delta T = 2.0\\times5.26 = 10.5\\,\\text{K}$', why: 'the extra surface wins', n: 'Ten and a half kelvin, instead of forty. The plastic is really a cooling fin.' } ] },
        { k: 'tip', warn: true, h: 'Lagging can do harm', wrong: 'An insulator always cuts the loss of heat.',
          p: 'For a flat wall, yes: its area cannot grow. For anything round, compare the radius with $k/h$ first.',
          n: "So an insulator always cuts the loss? No. It does on a flat wall, because the area can't grow. On anything round, compare the radius with k over h first.", strikeAt: 1 },
        { k: 'q', q: 'A heating pipe of radius $30\\,$mm is to be covered in foam with $k = 0.040$. At the surface $h = 8.0$ (SI units). The first few millimetres of foam',
          qn: 'A heating pipe has a radius of thirty millimetres. You cover it in foam, with k nought point nought four, and h is eight. What do the first few millimetres of foam do to the loss?',
          o: ['cut it', 'raise it', 'leave it the same', 'raise it, then cut it'], c: 0, a: 'They cut it: $r_c = 5\\,$mm, and the pipe is larger',
          fig: [ disc(750, 300, 115, 'green', GREEN), disc(750, 300, 96, 'rose', HOT), ring(750, 300, 16, 'violet', undefined, { w: 3, dash: [6, 5] }), text(750, 340, '$r_c = {?}$', 'ink', undefined, { al: 'c' }), text(750, 440, '$30\\,$mm pipe', 'rose', undefined, { al: 'c' }) ],
          w: ['$r_c = k/h = 0.040/8.0 = 5\\,$mm', 'The pipe is already past the lowest point', 'Every layer after that adds resistance'],
          an: 'They cut it. K over h is five millimetres, and this pipe is already much fatter than that. So every layer helps. Your plumber was right.' },
      ] },

      { t: 'Why hay burns', sub: 'Heat made inside', s: [
        { k: 'draw', h: 'A ball that heats itself',
          n: "Damp hay is alive. Bacteria all through it make heat. Say ten watts in every cubic metre. Not much! Yet all of it has to get out through the hay. Draw a sphere inside. Everything made inside it must cross it. A larger sphere has more heat to pass, so the gradient gets steeper, all the way to the surface. In the middle it's flat, and that's the hottest spot.",
          items: [ disc(270, 310, 160, 'green', GREEN, 0), ...hay(270, 310, 160, 46, 1), { t: 'circle', x: 270, y: 310, r: '45+55*(1-cos(0.9*t))', col: 'violet', w: 4, at: 5, dur: .2 }, text(270, 500, '$q = 10\\,$W in each m$^3$', 'gold', 2, { al: 'c' }),
            ...axes(600, 170, 290, 230, 'distance from the centre', 'temperature', 7, { xr: [0, 1.1], yr: [0, 1.15], fns: [{ f: '1-x^2', a: 0, b: 1, col: 'rose', w: 5 }], trace: { f: 0, x: '0.5+0.45*sin(0.8*t-1.57)' } }), text(600, 480, 'steepest at the surface', 'dim', 7, { px: 19 }) ] },
        { k: 'eq', h: 'How hot is the middle?', lines: ['q\\cdot\\tfrac43\\pi r^3 = -k\\,4\\pi r^2\\,\\frac{dT}{dr}', '\\frac{dT}{dr} = -\\frac{qr}{3k}', 'T_{\\text{centre}}-T_{\\text{surface}} = \\frac{qR^2}{6k}'], box: 2, at: [0, 1, 2],
          note: 'Hay: $k = 0.060$, $R = 1.5\\,$m gives $62\\,$K.',
          n: "Heat made inside equals heat conducted across. The pis cancel, and the gradient grows with r. Add up, from the centre to the surface, and you get q R squared over six k. For a stack one and a half metres in radius, that's sixty two degrees." },
        { k: 'q', q: 'In a round haystack the centre is $62\\,$K hotter than the surface. Build one of the same hay with twice the radius. Its centre is hotter than its surface by about',
          qn: 'So that haystack is sixty two degrees hotter in the middle. Now a proud farmer builds one with twice the radius. How much hotter is the middle of that?',
          o: ['$88\\,$K', '$125\\,$K', '$250\\,$K', '$500\\,$K'], c: 2, a: 'About $250\\,$K',
          fig: [ line(590, 440, 930, 440, 'dim'), disc(645, 395, 44, 'green', GREEN), disc(820, 351, 88, 'green', GREEN), ...hay(645, 395, 44, 10), ...hay(820, 351, 88, 40), text(645, 470, '$R$', 'violet', undefined, { al: 'c' }), text(820, 470, '$2R$', 'violet', undefined, { al: 'c' }) ],
          w: ['$\\Delta T = qR^2/6k$: twice $R$, four times $\\Delta T$', 'More heat inside, and a longer way out', '$125\\,$K forgets the square'],
          an: "Two hundred and fifty degrees. It goes as the square. And long before that, the hay chars, and catches fire. No spark. Just size." },
      ] },

      { t: 'Two mirrors', sub: 'The vacuum flask', s: [
        { k: 'draw', h: 'Follow one flash of light',
          n: "Now take away the material. A flask has two walls with a vacuum between, so only radiation can cross. The walls are silvered. They take in only a small fraction, e, of what lands on them, and they send the rest back. So follow the light from the hot wall. It lands, and a little stays. The rest goes back, and some more stays there. In the end the two walls share it, almost equally. So why does silver help? Because a silvered wall gives out so little to begin with.",
          items: [ box(96, 130, 34, 340, 'rose', ROSE, 1), box(470, 130, 34, 340, 'blue', BLUE, 1), text(113, 500, '$T_1$', 'rose', 1, { al: 'c' }), text(487, 500, '$T_2$', 'blue', 1, { al: 'c' }), ...ZIG.slice(1).map((p, i) => line(...ZIG[i], ...p, 'gold', [4.5, 6, 6.4, 6.8, 7.1, 7.4][i], { w: 5.5 - .8 * i })), ball(`132+336*abs(2*(${L(9)}/3-floor(${L(9)}/3+0.5)))`, `160+30*${L(9)}`, 8, 'gold2', 4.5), ...[205, 295, 385].map((y, i) => dot(487, y, 9 - 2 * i, 'gold', 5.5 + .8 * i)),
            text(600, 200, 'absorbs: $e$', 'gold', 3), text(600, 250, 'sends back: $1-e$', 'ink', 3.5), text(600, 330, 'one return trip:', 'dim', 6), text(600, 375, 'times $(1-e)^2$', 'ink', 6.5), text(600, 450, 'gives out only $e\\sigma T_1^4$', 'rose', 9) ] },
        { k: 'eq', h: 'Add up the bounces', lines: ['e\\left[1+(1-e)^2+(1-e)^4+\\dots\\right]', '= \\frac{e}{1-(1-e)^2} = \\frac{1}{2-e}', '\\frac PA = \\frac{\\sigma(T_1^4-T_2^4)}{2/e-1}'], box: 2, at: [0, 1, 2],
          note: 'Silver with $e = 0.03$: divided by $66$.',
          n: "Each return trip multiplies what's left by one minus e, squared. So what the cold wall takes is a geometric series, and its sum is simple. Do the same for light going the other way, and take the difference. That's black walls, divided by two over e, minus one. For good silver that's a factor of sixty six." },
        { k: 'draw', h: 'Hang a sheet in the gap',
          n: "Hang a thin sheet in the gap. Nobody heats it. So it settles where it passes on all it gets. Now there are two gaps in a row, sharing the drop in T to the fourth. Half the drop across each, so half the heat. Hang up three sheets, and there are four gaps. A quarter of the heat. And they can be as thin as you like. That's why spacecraft are wrapped like chocolate.",
          items: [ ...sheet(90, 1, 0), ...sheet(510, .08, 0), text(90, 470, '$T_1$', 'rose', 0, { al: 'c' }), text(510, 470, '$T_2$', 'blue', 0, { al: 'c' }), ...sheet(300, .54, .4, { until: 5 }), ...[[195, .77], [300, .54], [405, .31]].flatMap(([x, f]) => sheet(x, f, 5)), ...[0, 1, 2, 3, 4].map(i => ball(`112+${180}*${fr(3, i / 5)}`, 160 + 54 * i, 5, 'gold', 1, { until: 5 })), ...[0, 1, 2, 3, 4].map(i => ball(`322+${170}*${fr(3, i / 5)}`, 160 + 54 * i, 5, 'gold', 2, { until: 5 })), ...[0, 1, 2, 3].flatMap(k => [0, 1].map(i => ball(`${112 + 105 * k}+${70}*${fr(3, i / 2 + k / 9)}`, 220 + 110 * i, 5, 'gold', 5))), text(300, 502, 'height of each bar: $\\sigma T^4$', 'dim', 3, { al: 'c', px: 18 }),
            text(600, 200, 'one sheet: two gaps', 'ink', 3), text(600, 245, 'half the heat', 'gold', 4), text(600, 320, '$N$ sheets: $N+1$ gaps', 'ink', 5), text(600, 400, '$P = \\dfrac{P_0}{N+1}$', 'gold', 6, { px: 25 }) ] },
        { k: 'q', q: 'Radiation brings $20\\,\\text{W}$ across a vacuum into a tank of liquid helium. Nine sheets with the same kind of surface are hung in the gap. Heat now gets in at',
          qn: 'Twenty watts of radiation reach a tank of liquid helium, across a vacuum. You hang nine thin sheets in the gap, with the same kind of surface. How much gets in now?',
          o: ['$10\\,\\text{W}$', '$4.0\\,\\text{W}$', '$2.2\\,\\text{W}$', '$2.0\\,\\text{W}$'], c: 3, a: '$\\dfrac{20}{10} = 2.0\\,\\text{W}$',
          fig: [ box(590, 190, 24, 240, 'rose', ROSE), box(890, 190, 24, 240, 'blue', BLUE), ...Array.from({ length: 9 }, (_, i) => line(641 + 28 * i, 190, 641 + 28 * i, 430, 'ink', undefined, { w: 3 })), text(752, 465, 'nine sheets', 'dim', undefined, { al: 'c' }), ball(`618+20*${fr(2, 0)}`, 310, 5, 'gold') ],
          w: ['Nine sheets make ten gaps', 'Each takes a tenth of the drop in $\\sigma T^4$', '$2.2\\,\\text{W}$ divides by nine: count the gaps'],
          an: 'Two watts. Nine sheets make ten gaps, and each takes a tenth of the drop. Two point two is what you get if you count the sheets. Always count the gaps.' },
      ] },

      { t: 'A planet with a coat', sub: 'The greenhouse', s: [
        { k: 'draw', h: 'Warmed twice',
          n: "Averaged over day and night, each square metre takes in F from the Sun. The ground warms up, and sends out heat rays. Now add air. It lets the sunlight through, but it catches a fraction epsilon of those heat rays. So the air warms up too, and it radiates from both its sides. Half goes up. And half comes back down. So the ground is warmed twice, and it has to be hotter to get rid of it all.",
          items: [ line(60, 470, 540, 470, 'green', 0, { w: 7 }), arrow(110, 110, 110, 458, 'gold', 0, { w: 5 }), text(126, 150, '$F$', 'gold', 0), ball('110', `110+340*${fr(2.5, 0)}`, 7, 'gold2', 0), arrow(230, 462, 230, 330, 'rose', 1, { w: 7 }), text(246, 400, '$\\sigma T_s^4$', 'rose', 1), box(60, 280, 480, 44, 'blue', BLUE, 2), arrow(230, 274, 230, 130, 'rose', 3, { w: 3 }), text(246, 200, '$1-\\varepsilon$ of it', 'rose', 3, { px: 18 }), ball('230', `460-180*${fr(2.2, .3)}`, 7, 'rose', 1), arrow(430, 274, 430, 150, 'blue', 5, { w: 5 }), arrow(430, 330, 430, 458, 'blue', 6, { w: 5 }), ball('430', `274-120*${fr(2, 0)}`, 7, 'blue', 5), ball('430', `330+125*${fr(2, 0)}`, 7, 'blue', 6), text(446, 212, '$\\varepsilon\\sigma T_a^4$', 'blue', 5), text(446, 400, '$\\varepsilon\\sigma T_a^4$', 'blue', 6),
            text(590, 190, '$F = \\tfrac14S(1-\\alpha)$', 'gold', 0), text(590, 240, 'caught on a disc, $\\pi R^2$,', 'dim', 0, { px: 18 }), text(590, 268, 'spread over $4\\pi R^2$', 'dim', 0, { px: 18 }), text(590, 340, 'air: it loses from two sides', 'blue', 4), text(590, 410, 'ground: $F+\\varepsilon\\sigma T_a^4 = \\sigma T_s^4$', 'ink', 7, { px: 19 }) ] },
        { k: 'calc', h: 'A warmer Earth', q: 'The Earth takes in $F = 238\\,\\text{W m}^{-2}$. Its air absorbs $\\varepsilon = 0.78$ of the heat rays from the ground. Find the mean temperature of the ground without air, and with it.',
          qn: 'The Earth takes in a mean of two hundred and thirty eight watts per square metre. Its air absorbs nought point seven eight of the heat rays from the ground. How warm is the ground without the air? And with it?',
          fig: [ line(600, 440, 920, 440, 'green', undefined, { w: 6 }), box(600, 290, 320, 32, 'blue', BLUE, undefined), arrow(640, 190, 640, 430, 'gold', undefined, { w: 5 }), text(654, 215, '$238$', 'gold'), arrow(740, 434, 740, 328, 'rose', undefined, { w: 6 }), text(754, 385, '$\\sigma T_s^4$', 'rose'), arrow(860, 284, 860, 200, 'blue', undefined, { w: 4, step: 1 }), arrow(860, 328, 860, 432, 'blue', undefined, { w: 4, step: 1 }) ],
          steps: [
            { s: 'No air: $T_e = \\left(\\dfrac{238}{5.67\\times10^{-8}}\\right)^{1/4} = 255\\,\\text{K}$', why: 'in = out', n: 'No air first. What comes in goes out, so T is the fourth root of F over sigma. Two hundred and fifty five kelvin. Ice everywhere.' },
            { s: 'Air: $\\varepsilon\\sigma T_s^4 = 2\\,\\varepsilon\\sigma T_a^4$', why: 'it has two sides', n: 'Now the layer of air. It takes in from one side, and gives out from two. So T to the fourth in the air is half of what it is on the ground.' },
            { s: 'Ground: $F+\\tfrac12\\varepsilon\\sigma T_s^4 = \\sigma T_s^4$', why: 'sunlight, plus what comes back down', n: 'Now the ground. Sunlight, plus what comes back down, equals what it sends out.' },
            { s: '$T_s = T_e\\left(\\dfrac{2}{2-\\varepsilon}\\right)^{1/4} = 288\\,\\text{K}$', why: '$15\\,{}^\\circ\\text{C}$', n: 'Solve it. Two over one point two two, to the power of a quarter. Two hundred and eighty eight kelvin. Fifteen degrees, which is the true average.' } ] },
      ] },

      { t: 'How long does it take?', sub: 'The age of the Earth', s: [
        { k: 'draw', h: 'A cold skin that grows',
          n: "Now, time. Take a huge block of hot rock, and chill its face. At first only a thin skin is cold. Say its temperature runs along a straight line. Heat leaves through the skin, and the skin gets thicker. But a thicker skin is a better blanket. So it slows itself down. Twice as thick takes four times as long. Three times as thick, nine.",
          items: [ ...axes(100, 160, 420, 290, '', 'temperature', 0, { xr: [0, 1], yr: [0, 1.1], fns: [] }), text(500, 476, 'depth', 'dim', 0, { px: 18 }), line(100, 186, 520, 186, 'dim', 0, { dash: [7, 7], w: 2 }), line(100, 450, '100+78*sqrt(t)', 186, 'rose', 1, { w: 5, dur: .1 }), line('100+78*sqrt(t)', 186, 520, 186, 'rose', 1, { w: 5, dur: .1 }), line(100, 462, '100+78*sqrt(t)', 462, 'violet', 1, { w: 4, dur: .1 }), ...[1, 2, 3].map(k => line(100 + 120 * k, 186, 100 + 120 * k, 450, 'violet', 6.6 + .5 * k, { dash: [4, 7], w: 2 })), ...[1, 2, 3].map(k => text(100 + 120 * k, 476, `$${k}x$`, 'violet', 6.6 + .5 * k, { al: 'c', px: 18 })), ...[1, 2, 3].map(k => text(108 + 120 * k, 424, `$${k * k}t$`, 'gold', 6.6 + .5 * k, { px: 19 })),
            text(590, 180, 'lost: $\\tfrac12\\rho c\\,\\Theta\\,x$', 'rose', 3), text(590, 255, 'rate: $\\dfrac{k\\Theta}{x}$', 'gold', 4), text(590, 340, '$x = 2\\sqrt{Dt}$', 'ink', 6, { px: 28 }), text(590, 400, '$D = \\dfrac{k}{\\rho c}$', 'dim', 6) ] },
        { k: 'calc', h: 'Kelvin\'s clock', q: 'Going down a mine, it gets $0.036\\,$K hotter every metre. The Earth began as rock $3900\\,$K above its surface temperature. How old is it? ($D = 1.2\\times10^{-6}\\,\\text{m}^2\\,\\text{s}^{-1}$)',
          qn: 'In a mine it gets hotter as you go down, by nought point nought three six of a degree for each metre. Suppose the Earth began as rock three thousand nine hundred kelvin hotter than its surface. How old is it?',
          fig: [ box(600, 210, 310, 250, 'dim', STONE), line(600, 210, 910, 210, 'green', undefined, { w: 6 }), { t: 'rect', x: 690, y: 212, w: 26, h: 150, col: 'ink', fill: '#0a1914' }, line(640, 214, 870, 455, 'rose', undefined, { w: 5 }), text(780, 300, 'hotter', 'rose'), both(922, 212, 922, 455, undefined, { step: 0 }), text(932, 335, '$x$', 'violet', undefined, { step: 0 }), text(703, 385, 'mine', 'dim', undefined, { al: 'c', px: 18 }) ],
          steps: [
            { s: '$x = \\dfrac{3900}{0.036} = 1.08\\times10^{5}\\,\\text{m}$', why: 'a straight line down to the hot rock', n: 'How thick is the skin today? Follow the gradient down until you have used all of it. A hundred and eight kilometres.' },
            { s: '$t = \\dfrac{x^2}{4D} = \\dfrac{(1.08\\times10^{5})^2}{4\\times1.2\\times10^{-6}}$', why: 'from $x = 2\\sqrt{Dt}$', n: 'Turn the skin law round. T is x squared over four D.' },
            { s: '$= 2.4\\times10^{15}\\,\\text{s} \\approx 77$ million years', why: '$3.16\\times10^{7}\\,$s in a year', n: 'Two point four times ten to the fifteen seconds. Seventy seven million years.' },
            { s: 'True age: $4500$ million years', why: 'the sum is right, the model is not', n: 'And the true age is four and a half thousand million. In eighteen sixty two, William Thomson, later Lord Kelvin, got much the same as we did. He was very sure of it, too.' } ] },
        { k: 'draw', h: 'What went wrong?',
          n: "So where is the mistake? It isn't in the sum. Kelvin took the rock down there to be still. But over millions of years, hot rock flows. It creeps up, cools, and sinks again. So fresh hot rock keeps arriving. The skin stays thin, and the gradient stays steep, for thousands of millions of years. Radioactive heat helps too, but the stirring matters more. So check the model before you polish the sum.",
          items: [ box(60, 205, 500, 275, 'rose', 'rgba(217,105,76,.22)', 0), box(60, 160, 500, 44, 'ink', STONE, 0), text(310, 182, 'skin', 'ink', 0, { al: 'c', px: 18 }), ...[[185, 1], [435, -1]].map(([x, s]) => ({ t: 'flow', close: true, pts: Array.from({ length: 36 }, (_, i) => [x + 95 * Math.cos(i * PI / 18), 340 + s * 105 * Math.sin(i * PI / 18)]), speed: 34, n: 12, r: 7, col: 'gold', at: 4 })), ...[[185, 1], [435, -1]].map(([x]) => ring(x, 340, 30, 'dim', 4, { dash: [5, 6] })), arrow(310, 440, 310, 250, 'gold', 5, { w: 5 }), text(600, 210, 'Kelvin: still rock', 'dim', 2), text(600, 265, 'really: it flows', 'gold', 4), text(600, 340, 'the skin stays thin,', 'ink', 6), text(600, 375, 'the gradient stays steep', 'ink', 6) ] },
        { k: 'q', q: 'In dry ground the change from day to night is felt about $10\\,$cm down. The change from summer to winter is felt down to about',
          qn: 'In dry ground, the change from day to night is felt about ten centimetres down. How far down do you feel the change from summer to winter?',
          o: ['$20\\,$cm', '$70\\,$cm', '$1.9\\,$m', '$37\\,$m'], c: 2, a: '$10\\,\\text{cm}\\times\\sqrt{365} = 1.9\\,$m',
          fig: [ box(600, 200, 310, 250, 'dim', STONE), line(600, 200, 910, 200, 'green', undefined, { w: 6 }), line(600, 216, 910, 216, 'gold', undefined, { w: 3, dash: [7, 6] }), text(750, 240, 'day and night: $10\\,$cm', 'gold', undefined, { al: 'c', px: 19 }), line(600, '400+8*sin(1.2*t)', 910, '400+8*sin(1.2*t)', 'violet', undefined, { w: 3, dash: [7, 6] }), text(750, 364, 'the year: ?', 'violet', undefined, { al: 'c', px: 19 }) ],
          w: ['Depth grows as $\\sqrt t$', 'A year is $365$ days: $\\sqrt{365} = 19$', '$37\\,$m would need a steady speed'],
          an: 'One point nine metres. Depth goes as the square root of the time, and the root of three hundred and sixty five is nineteen. So dig a cellar a few metres down, and it hardly notices the year.' },
      ] },

      { t: 'Round 2 practice', sub: 'Shields and filaments', s: [
        { k: 'tip', oly: true, h: 'Wear the shield tight',
          p: 'A black ball of radius $a$, one black shell of radius $b$: $P\\left(\\dfrac1{a^2}+\\dfrac1{b^2}\\right) = 4\\pi\\sigma(T_1^4-T_2^4)$. Tight, $b = a$: half the loss. Three times as large: only a tenth less.',
          n: "Put one black shell round a hot ball. Tight, or loose? For radiation, a surface resists like one over its area. So a tight shell halves the loss, and one three times as large saves only a tenth. Too much surface does harm, like our wire." },
        { k: 'tip', h: 'Round 2: balance one thing at a time',
          p: 'Name the body. Write: heat in per second = heat out per second. Ask which area receives and which area gives out. Then test the ends: $\\varepsilon = 0$, $\\varepsilon = 1$, $b\\to a$.',
          n: "For Round Two, name one body, and balance that body alone. Ask which area receives, and which gives out. Then test the ends." },
        { k: 'xq', ctx: 'A tungsten filament of radius $20\\,\\mu$m glows at $2400\\,$K in a vacuum. ($e = 0.30$, $\\rho = 19\\,300\\,\\text{kg m}^{-3}$, $c = 150\\,\\text{J kg}^{-1}\\,\\text{K}^{-1}$)',
          ctxn: 'In the style of Round Two. A tungsten filament, twenty micrometres in radius, glows at two thousand four hundred kelvin, in a vacuum. Its emissivity is nought point three.',
          fig: [ line(600, 500, 600, 430, 'ink', undefined, { w: 5 }), line(930, 500, 930, 430, 'ink', undefined, { w: 5 }), path(Array.from({ length: 121 }, (_, i) => [600 + 330 * i / 120, 430 - 16 * Math.sin(i * PI / 5)]), 'gold', undefined, { w: 5 }), ...[0, 1, 2, 3, 4].map(i => ball(640 + 62 * i, `408-28*${fr(1.6, i * .23)}`, 4, 'gold2')) ],
          parts: [
            { q: 'Find the power it needs per metre.', m: 3,
              a: ['M1 Steady: power in = power radiated', 'M1 $P = e\\sigma\\,(2\\pi r)\\,T^4$ per metre', 'A1 $71\\,\\text{W m}^{-1}$'],
              an: 'One mark for the balance. One for the curved surface, two pi r for each metre, and T to the fourth. And one for seventy one watts per metre.' },
            { q: 'It is switched off. How fast does it cool at first?', m: 3,
              a: ['M1 Heat capacity per metre $= \\rho\\pi r^2c$', 'A1 $= 3.6\\times10^{-3}\\,\\text{J K}^{-1}$', 'A1 $71/0.0036 = 1.9\\times10^{4}\\,\\text{K s}^{-1}$'],
              an: 'Now find the heat capacity of one metre. It is tiny, three point six millijoules per kelvin, and it still loses seventy one watts. So it falls at nineteen thousand kelvin a second!' },
            { q: 'Why does a thicker filament flicker less on a.c. mains?', qn: 'And why does a thicker filament flicker less, on mains electricity?', m: 2,
              a: ['M1 Loss $\\propto r$, heat stored $\\propto r^2$', 'A1 Rate of cooling $\\propto 1/r$: it drops less between peaks'],
              an: 'The loss goes as r, the stored heat as r squared. So the rate goes as one over r. A thick one hardly cools between two peaks of the current.' } ] },
        { k: 'sum', p: ['Pipe: $R = \\dfrac{\\ln(b/a)}{2\\pi k\\ell}$. Lagging helps only beyond $r = k/h$', 'Heat made inside: $\\Delta T = qR^2/6k$', 'Mirrors: divide by $2/e-1$. $N$ sheets: divide by $N+1$', 'Air gives back half of what it catches: $T_s = T_e\\left(\\frac{2}{2-\\varepsilon}\\right)^{1/4}$', 'Through a thickness: $t\\propto L^2$', 'Name one body, and balance it'],
          n: "Let's put it all together. Steady means the same heat through every surface. On round things, check k over h. Big heaps cook themselves. Count gaps, not sheets. Air has two sides. And heat takes its time, by the square. Just don't bet the age of the Earth on it." },
      ] },
    ],
  });
})();
