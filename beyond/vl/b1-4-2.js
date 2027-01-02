// BPhO Round 1, 4.2 Heat, expansion and cooling. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: hot rose, cold and water blue, heat flow gold, results lime.
(function () {
  const loop = (T, o) => `(t+${o || 0}-${T}*floor((t+${o || 0})/${T}))`, WATER = 'rgba(120,180,240,.34)', NO = 'rgba(0,0,0,0)';
  const CUP = [{ d: 'M-80 -66L-64 58Q-62 70 -50 70L50 70Q62 70 64 58L80 -66Z', fill: '#e9ece2' }, { d: 'M76 -40Q128 -42 120 4Q112 40 68 36', col: '#e9ece2', w: 11 }], TOP = c => [{ d: 'M-80 -66a80 15 0 1 0 160 0a80 15 0 1 0 -160 0', fill: c, col: '#e9ece2', w: 3 }];
  const steam = (x, y, at, o) => [-34, 0, 34].map((d, i) => Object.assign({ t: 'art', x: `${x + d}+4*sin(1.3*t+${i * 2})`, y: `${y}-6*sin(1.9*t+${i * 1.7})`, paths: [{ d: 'M0 0C12 -14 -12 -28 0 -42C10 -54 -6 -64 2 -74', col: 'dim', w: 3 }], at }, o));
  const PLATE = 'M-130 -130L130 -130L130 130L-130 130Z', HOLE = 'M-56 0a56 56 0 1 0 112 0a56 56 0 1 0 -112 0', GROW = '(1+0.1*(1-cos(0.8*t)))';
  // a two-metal strip 520 px long, clamped on the left, that bends down as it warms: curvature k(t)
  const K = '(0.00005+0.00055*(1-cos(0.75*t)))', strip = (off, col, at) => Array.from({ length: 20 }, (_, i) => { const P = s => [`150+sin(${K}*${s})/${K}-${off}*sin(${K}*${s})*(-1)`, `230+(1-cos(${K}*${s}))/${K}+${off}*cos(${K}*${s})`], a = P(26 * i), b = P(26 * i + 26); return { t: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col, w: 9, at, dur: .2 }; });
  // the ice: thickness 30 sqrt(t) px under the surface at y = 200
  const ice = (x0, x1, at) => Array.from({ length: Math.round((x1 - x0) / 8) }, (_, i) => ({ t: 'line', x1: x0 + 4 + 8 * i, x2: x0 + 4 + 8 * i, y1: 200, y2: '201+30*sqrt(t)', col: '#c6d8e2', w: 10, at, dur: .2 }));
  const arc = (x, y, r, a, b) => Array.from({ length: 41 }, (_, i) => { const q = (a + (b - a) * i / 40) * Math.PI / 180; return [x + r * Math.cos(q), y - r * Math.sin(q)]; });

  BVL.add('b1-4-2', {
    title: 'Heat, expansion and cooling',
    intro: 'Milk in the coffee now, or later? Keep an account of the heat, treat walls as resistors, and watch the excess temperature halve. Then hot plates with holes, a thermostat with no electronics, an igloo, and ice that gets in its own way.',
    chapters: [
      { t: 'Milk now, or milk later?', sub: 'Ten minutes, one cup, one right answer', s: [
        { k: 'draw', h: 'Ten minutes to wait',
          n: "You've got a coffee that's too hot to drink, a splash of cold milk, and ten minutes to wait. You want it as hot as possible at the end. So do you pour the milk in now, or just before you drink? Nearly everyone says later. Why cool it early? But milk now wins, by more than four degrees. We'll work it out properly.",
          items: [
            { t: 'art', x: 260, y: 330, s: 1.15, paths: CUP, at: 0 }, { t: 'art', x: 260, y: 330, s: 1.15, paths: TOP('#3b2416'), at: 0 }, ...steam(260, 226, 0),
            { t: 'art', x: 660, y: 330, s: 1.15, paths: CUP, at: 2 }, { t: 'art', x: 660, y: 330, s: 1.15, paths: TOP('#3b2416'), at: 2 }, ...steam(660, 226, 2),
            { t: 'art', x: 260, y: 330, s: 1.15, paths: TOP('#b98a5e'), at: 2.3 }, { t: 'text', x: 260, y: 446, s: 'milk now', al: 'c', px: 24, col: 'blue', at: 2.2 }, { t: 'text', x: 660, y: 446, s: 'milk at the end', al: 'c', px: 24, col: 'rose', at: 2.6 },
            { t: 'text', x: 460, y: 490, s: 'after 10 min', al: 'c', col: 'dim', at: 5 }, { t: 'art', x: 660, y: 330, s: 1.15, paths: TOP('#b98a5e'), at: 5 }, { t: 'text', x: 260, y: 490, s: '$55.5\\,{}^\\circ\\text{C}$', al: 'c', px: 26, col: 'lime', at: 5 }, { t: 'text', x: 660, y: 490, s: '$51.0\\,{}^\\circ\\text{C}$', al: 'c', px: 26, at: 5 } ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Keep an account of heat, ice included', 'Cancel a heat loss you cannot measure', 'Handle expansion, holes and bending strips', 'Treat walls and windows as resistors', 'Say how things cool, and how ice grows'],
          n: "Two ideas run through everything today. Where does the heat go? And how fast does it get there? We'll take them one at a time." } ] },

      { t: 'Where the heat goes', sub: 'Accounts that have to balance', s: [
        { k: 'draw', h: 'Can the water afford it?',
          n: "A hundred grams of ice, at zero degrees, goes into two hundred grams of water at thirty. What's the final temperature? Don't write an equation yet. First ask what the water can pay. Cooling all the way to zero, it gives twenty five thousand joules. And what would it cost to melt all the ice? Thirty three thousand. So the water goes broke first. Three quarters of the ice melts, and it all stops at zero.",
          items: [
            { t: 'path', pts: [[110, 170], [130, 450], [330, 450], [350, 170]], col: 'ink', w: 4, at: 0 }, { t: 'path', pts: [[117, 250], [131, 448], [329, 448], [343, 250]], col: NO, fill: WATER, close: true, at: 0 },
            ...[[166, 269, 0], [230, 269, 0], [292, 269, 0]].map(([x, y]) => ({ t: 'art', x: `${x}`, y: `${y}+2*sin(1.6*t+${x})`, paths: [{ d: 'M-24 -24L24 -24L24 24L-24 24Z', fill: '#dcecf6', col: 'ink', w: 2 }], at: 0, until: 7 })), { t: 'art', x: 230, y: '267+2*sin(1.6*t)', paths: [{ d: 'M-22 -22L22 -22L22 22L-22 22Z', fill: '#dcecf6', col: 'ink', w: 2 }], at: 7 },
            { t: 'text', x: 230, y: 380, s: '$30\\,{}^\\circ\\text{C}$', al: 'c', px: 24, at: 0, until: 7 }, { t: 'text', x: 230, y: 380, s: '$0\\,{}^\\circ\\text{C}$', al: 'c', px: 24, col: 'lime', at: 7 },
            { t: 'chart', x: 470, y: 125, w: 170, h: 280, vals: [25.2], labels: ['water can pay'], cols: ['blue'], max: 36, show: false, at: 4 }, { t: 'text', x: 555, y: 190, s: '$25.2\\,\\text{kJ}$', al: 'c', col: 'blue', at: 4.4 },
            { t: 'chart', x: 680, y: 125, w: 170, h: 280, vals: [33.4], labels: ['all the ice costs'], cols: ['rose'], max: 36, show: false, at: 6 }, { t: 'text', x: 765, y: 125, s: '$33.4\\,\\text{kJ}$', al: 'c', col: 'rose', at: 6.3 },
            { t: 'text', x: 660, y: 485, s: 'melted: $\\dfrac{25.2}{33.4} = 75\\%$', al: 'c', col: 'lime', at: 8 } ] },
        { k: 'q', q: '$100\\,\\text{g}$ of ice at $0\\,{}^\\circ\\text{C}$ goes into $100\\,\\text{g}$ of water at $80\\,{}^\\circ\\text{C}$. The final temperature is about',
          qn: 'A hundred grams of ice, at zero, goes into a hundred grams of water at eighty degrees. Roughly what is the final temperature?',
          o: ['$0\\,{}^\\circ\\text{C}$', '$20\\,{}^\\circ\\text{C}$', '$40\\,{}^\\circ\\text{C}$', '$60\\,{}^\\circ\\text{C}$'], c: 0,
          fig: [{ t: 'path', pts: [[640, 180], [660, 430], [860, 430], [880, 180]], col: 'ink', w: 4 }, { t: 'path', pts: [[646, 250], [661, 428], [859, 428], [874, 250]], col: NO, fill: 'rgba(240,130,130,.3)', close: true }, ...[700, 760, 820].map(x => ({ t: 'rect', x: x - 22, y: 245, w: 44, h: 44, col: 'ink', fill: '#dcecf6' })), { t: 'text', x: 760, y: 360, s: '$80\\,{}^\\circ\\text{C}$', al: 'c', px: 24, col: 'rose' }], a: 'About $0\\,{}^\\circ\\text{C}$',
          w: ['On offer: $0.100\\times4200\\times80 = 33.6\\,\\text{kJ}$', 'To melt the ice: $0.100\\times3.34\\times10^5 = 33.4\\,\\text{kJ}$', '$40$ averages the two and forgets the melting'],
          an: "About zero. The water has thirty three point six thousand joules to give, and melting takes thirty three point four. It's all spent on melting. Forty is the average, and it forgets that melting costs anything." },
        { k: 'draw', h: 'A leak you cannot measure',
          n: "Now let the water run past a heater, and wait until nothing changes. Each second, the power warms one second's worth of water. The rest leaks out into the room. You can't measure that leak. So do it twice. Change the flow, and turn the power until both thermometers say exactly what they said before. Same temperatures, so the same leak. Subtract, and it's gone.",
          items: [
            { t: 'path', pts: [[60, 260], [590, 260]], col: 'ink', w: 4, at: 0 }, { t: 'path', pts: [[60, 330], [590, 330]], col: 'ink', w: 4, at: 0 },
            { t: 'path', pts: Array.from({ length: 25 }, (_, i) => [220 + 8 * i, i % 2 ? 278 : 312]), col: 'gold', w: 3.4, at: 0 }, { t: 'text', x: 316, y: 362, s: 'heater, power $P$', al: 'c', col: 'gold', at: 0 },
            { t: 'flow', pts: [[64, 274], [300, 274]], speed: 55, n: 5, col: 'blue', r: 5, at: 0 }, { t: 'flow', pts: [[64, 318], [300, 318]], speed: 55, n: 6, col: 'blue', r: 5, at: 0 }, { t: 'flow', pts: [[310, 274], [588, 274]], speed: 55, n: 6, col: 'rose', r: 5, at: 0 }, { t: 'flow', pts: [[310, 318], [588, 318]], speed: 55, n: 7, col: 'rose', r: 5, at: 0 },
            { t: 'line', x1: 110, y1: 294, x2: 110, y2: 170, col: 'blue', w: 6, at: 0 }, { t: 'text', x: 110, y: 146, s: '$T_1$', al: 'c', col: 'blue', at: 0 }, { t: 'line', x1: 520, y1: 294, x2: 520, y2: 170, col: 'rose', w: 6, at: 0 }, { t: 'text', x: 520, y: 146, s: '$T_2$', al: 'c', col: 'rose', at: 0 },
            ...[250, 320, 390].map(x => ({ t: 'arrow', x1: x, y1: 250, x2: x, y2: 196, col: 'dim', at: 2 })), { t: 'text', x: 320, y: 172, s: 'leak $H$', al: 'c', col: 'dim', at: 2 },
            { t: 'text', x: 640, y: 190, s: '$P = r\\,c\\,\\Delta T + H$', px: 22, at: 1 }, { t: 'text', x: 640, y: 222, s: '$r$: kilograms each second', px: 17, col: 'dim', at: 1 },
            { t: 'text', x: 640, y: 290, s: '$P_1 = r_1c\\,\\Delta T + H$', at: 5 }, { t: 'text', x: 640, y: 330, s: '$P_2 = r_2c\\,\\Delta T + H$', at: 5.5 }, { t: 'hl', x: 781, y: 274, w: 32, h: 74, at: 6 },
            { t: 'text', x: 160, y: 440, s: '$P_1 - P_2 = (r_1 - r_2)\\,c\\,\\Delta T$', col: 'lime', px: 24, at: 7 } ] },
        { k: 'calc', h: 'Two runs', q: 'In both runs the water warms by $12.0\\,\\text{K}$. At $1.50\\,\\text{g s}^{-1}$ the heater needs $80.1\\,\\text{W}$; at $1.00\\,\\text{g s}^{-1}$ it needs $54.9\\,\\text{W}$. Find $c$ and the heat lost each second.',
          qn: 'In both runs the water warms by twelve degrees. At one point five grams a second the heater needs eighty point one watts. At one gram a second it needs fifty four point nine. Find the specific heat capacity, and the heat lost each second.',
          fig: [{ t: 'graph', x: 640, y: 160, w: 250, h: 270, xr: [0, 1.8], yr: [0, 95], fns: [{ f: '50.4*x+4.5', a: 0, b: 1.7, col: 'gold' }], xt: [[1, '1.00'], [1.5, '1.50']], yt: [[54.9, '54.9'], [80.1, '80.1']], pts: [{ x: 1, y: 54.9, col: 'rose' }, { x: 1.5, y: 80.1, col: 'rose' }] }, { t: 'text', x: 652, y: 136, s: 'power / W', px: 17, col: 'dim' }, { t: 'text', x: 905, y: 472, s: 'flow / grams a second', px: 17, al: 'r', col: 'dim' }, { t: 'circle', x: 640, y: 417.2, r: 7, col: 'lime', fill: 'lime', step: 2 }, { t: 'text', x: 656, y: 410, s: '$H$', col: 'lime', step: 2 }],
          steps: [
            { s: '$80.1 - 54.9 = 0.50\\times10^{-3}\\times c\\times12.0$', why: 'same temperatures, same loss: it cancels', n: 'Subtract straight away. The difference in power, twenty five point two watts, warms the difference in flow, half a gram a second.' },
            { s: '$c = \\dfrac{25.2}{6.00\\times10^{-3}} = 4200\\,\\text{J kg}^{-1}\\text{K}^{-1}$', why: 'grams to kilograms', n: 'So c is four thousand two hundred joules per kilogram per kelvin.' },
            { s: '$H = 80.1 - 75.6 = 4.5\\,\\text{W}$', why: 'the water takes $1.50\\times10^{-3}\\times4200\\times12.0$', n: 'Put it back into the first run. The water takes seventy five point six watts, so four and a half leak out. On a graph of power against flow, that is where the line meets the axis.' } ] } ] },

      { t: 'Everything grows', sub: 'Holes, tanks and thermostats', s: [
        { k: 'draw', h: 'Does the hole get smaller?',
          n: "Here's a steel plate with a hole in it. Heat it. Does the hole close up? It feels as if the metal should grow into it. But think of a photograph being enlarged. The plate grows, the scratches grow, and the hole grows with them. Every length goes up by alpha times the temperature rise. Areas go up by twice that, and volumes by three times. It's how a steel tyre goes on a railway wheel: on it goes hot, and then it cools and grips.",
          items: [
            { t: 'art', x: 290, y: 312, paths: [{ d: PLATE, fill: '#5b7183', col: 'ink', w: 3 }, { d: HOLE, fill: '#10261f', col: 'ink', w: 3 }], at: 0, until: 1 },
            { t: 'art', x: 290, y: 312, s: GROW, paths: [{ d: PLATE, fill: '#a8655a', col: 'rose', w: 3 }, { d: HOLE, fill: '#10261f', col: 'rose', w: 3 }], at: 1, dur: .2 },
            { t: 'rect', x: 160, y: 182, w: 260, h: 260, col: 'ink', at: 1.3 }, { t: 'circle', x: 290, y: 312, r: 56, col: 'ink', dash: [6, 6], at: 1.3 },
            { t: 'text', x: 560, y: 190, s: 'length: $\\Delta\\ell = \\alpha\\,\\ell\\,\\Delta T$', col: 'lime', px: 22, at: 6 }, { t: 'text', x: 560, y: 250, s: 'area: fraction $2\\alpha\\,\\Delta T$', px: 22, at: 7 }, { t: 'text', x: 560, y: 300, s: 'volume: fraction $3\\alpha\\,\\Delta T$', px: 22, at: 7.5 },
            { t: 'text', x: 560, y: 400, s: 'drawn far too large', col: 'dim', px: 18, at: 2 } ] },
        { k: 'draw', h: 'A thermostat with nothing in it',
          n: "Now fix two metals back to back. Brass on top, which grows a lot, and invar below, which hardly grows at all. Warm them. The brass needs more room, so it takes the outside of a bend. The strip curls down, away from the contact, and the heater goes off. It cools, straightens out, and switches the heater on again. No chip, no battery, no updates.",
          items: [
            { t: 'rect', x: 90, y: 180, w: 60, h: 100, col: 'dim', fill: 'rgba(159,179,164,.35)', at: 0 },
            ...strip(0, 'gold', 0), ...strip(9, 'dim', 0),
            { t: 'text', x: 250, y: 200, s: 'brass', col: 'gold', at: 1 }, { t: 'text', x: 200, y: 268, s: 'invar', col: 'dim', at: 1 },
            { t: 'path', pts: [[660, 130], [660, 212]], col: 'blue', w: 4, at: 0 }, { t: 'circle', x: 660, y: 217, r: 7, col: 'blue', fill: 'blue', at: 0 }, { t: 'text', x: 678, y: 160, s: 'contact', col: 'blue', at: 0 },
            { t: 'text', x: 700, y: 226, s: 'cold: heater on', col: 'blue', at: 4 }, { t: 'text', x: 700, y: 330, s: 'hot: heater off', col: 'rose', at: 4 },
            { t: 'text', x: 160, y: 470, s: 'the longer metal takes the outside of the bend', col: 'lime', px: 22, at: 3 } ] },
        { k: 'eq', h: 'How sharp is the bend?', at: [0, 1, 2, 4],
          lines: ['R\\,\\theta = \\ell\\,(1+\\alpha_2\\Delta T)', '(R+d)\\,\\theta = \\ell\\,(1+\\alpha_1\\Delta T)', 'd\\,\\theta = \\ell\\,(\\alpha_1-\\alpha_2)\\,\\Delta T', 'R = \\frac{d}{(\\alpha_1-\\alpha_2)\\,\\Delta T}'], box: 3,
          note: '$d$: distance between the middles of the strips. A simple model: real strips also squeeze each other.',
          n: "The inner strip is an arc of radius R. The outer one has radius R plus d, where d is the distance between the middles. Subtract, and the one goes. The angle is nearly the length over R. So R is d, over the difference in alphas times the temperature rise. Thin strips and unlike metals bend the most." },
        { k: 'q', q: 'A $1000\\,\\text{ml}$ flask is full to the brim. Liquid and glass are warmed by $20\\,\\text{K}$. For the liquid $\\beta = 5.0\\times10^{-4}\\,\\text{K}^{-1}$; for the glass $\\alpha = 1.0\\times10^{-5}\\,\\text{K}^{-1}$. How much spills?',
          qn: 'A one litre flask is full to the brim. Liquid and glass are both warmed by twenty degrees. Beta for the liquid is five times ten to the minus four, and alpha for the glass is one times ten to the minus five. How much spills?',
          o: ['$10.6\\,\\text{ml}$', '$10.0\\,\\text{ml}$', '$9.4\\,\\text{ml}$', '$9.8\\,\\text{ml}$'], c: 2, a: '$10.0 - 0.6 = 9.4\\,\\text{ml}$',
          fig: [{ t: 'path', pts: [[725, 150], [725, 250], [640, 420], [860, 420], [775, 250], [775, 150]], col: 'ink', w: 4 }, { t: 'path', pts: [[727, 152], [727, 250], [643, 418], [857, 418], [773, 250], [773, 152]], col: NO, fill: 'rgba(240,130,130,.35)', close: true }, { t: 'flow', pts: [[780, 150], [788, 250], [868, 408], [900, 420]], speed: 70, n: 5, col: 'rose', r: 5 }],
          w: ['The liquid grows by $\\beta V\\Delta T = 10.0\\,\\text{ml}$', 'The space inside grows like solid glass: $3\\alpha V\\Delta T = 0.6\\,\\text{ml}$', '$9.8$ uses $\\alpha$ in place of $3\\alpha$; $10.6$ thinks the flask shrinks'],
          an: 'Nine point four. The liquid grows by ten millilitres. But the flask is a hole with glass round it, and holes grow, by three alpha. That makes nought point six of extra room. Nine point eight forgets the three.' } ] },

      { t: 'How fast it gets there', sub: 'Walls are resistors', s: [
        { k: 'draw', h: 'A window is three resistors in a row',
          n: "Heat through a wall behaves like current through a resistor. Temperature difference is the voltage, and heat per second is the current. The resistance is thickness over k A. So build a window: glass, still air, glass. One after the other, so the resistances add. Now follow the temperature. In the glass it hardly drops. Nearly all of the drop is across the air. You paid for the glass, but it's the air that keeps you warm.",
          items: [
            { t: 'text', x: 600, y: 140, s: '$P = \\dfrac{\\Delta T}{R},\\quad R = \\dfrac{L}{kA}$', col: 'lime', px: 22, at: 2 },
            { t: 'rect', x: 340, y: 175, w: 34, h: 270, col: 'blue', fill: WATER, at: 3 }, { t: 'rect', x: 540, y: 175, w: 34, h: 270, col: 'blue', fill: WATER, at: 3 }, { t: 'text', x: 357, y: 155, s: 'glass', al: 'c', col: 'blue', at: 3 }, { t: 'text', x: 557, y: 462, s: 'glass', al: 'c', col: 'blue', at: 3 }, { t: 'text', x: 457, y: 205, s: 'still air', al: 'c', col: 'dim', at: 3 },
            { t: 'text', x: 110, y: 160, s: 'room $20\\,{}^\\circ\\text{C}$', col: 'rose', at: 3 }, { t: 'text', x: 720, y: 400, s: 'street $0\\,{}^\\circ\\text{C}$', col: 'blue', at: 3 },
            { t: 'path', pts: [[100, 185], [290, 185], [340, 234], [374, 236], [540, 413], [574, 415], [610, 430], [860, 430]], col: 'rose', w: 4, at: 5, dur: 3 },
            ...[0, 1, 2, 3, 4, 5].map(i => ({ t: 'mover', x: `100+127*${loop(6, i)}`, y: 495, r: 5, trail: .4, col: 'gold', at: 1 })), { t: 'text', x: 100, y: 468, s: 'heat', col: 'gold', at: 1 } ] },
        { k: 'calc', h: 'Two people in an igloo', q: 'An igloo has snow walls of area $12\\,\\text{m}^2$, $30\\,\\text{cm}$ thick, with $k = 0.20\\,\\text{W m}^{-1}\\text{K}^{-1}$. It is $-30\\,{}^\\circ\\text{C}$ outside. Two people give out $100\\,\\text{W}$ each. How warm is it inside? How many $40\\,\\text{W}$ candles can they add before the walls melt?',
          qn: 'An igloo has snow walls thirty centimetres thick, with an area of twelve square metres, and k is nought point two. Outside it is minus thirty. Two people give out a hundred watts each. How warm is it inside, and how many forty watt candles can they add before the walls melt?',
          fig: [{ t: 'path', pts: arc(750, 430, 150, 0, 180), col: '#e6f0f6', w: 30 }, { t: 'line', x1: 570, y1: 447, x2: 930, y2: 447, col: 'dim', w: 3 }, { t: 'person', x: 712, y: 384, s: .8, col: 'gold' }, { t: 'person', x: 790, y: 384, s: .8, col: 'rose' }, { t: 'text', x: 620, y: 260, s: '$-30\\,{}^\\circ\\text{C}$', col: 'blue', al: 'c' }, { t: 'arrow', x1: 750, y1: 262, x2: 750, y2: 190, col: 'gold', step: 0 }, { t: 'text', x: 764, y: 200, s: '$P$', col: 'gold', step: 0 } ],
          steps: [
            { s: '$R = \\dfrac{L}{kA} = \\dfrac{0.30}{0.20\\times12} = 0.125\\,\\text{K W}^{-1}$', why: 'treat the wall as one flat slab', n: 'Thickness over k A. That comes to an eighth of a kelvin for every watt.' },
            { s: '$\\Delta T = PR = 200\\times0.125 = 25\\,\\text{K}$', why: 'steady: heat in = heat out', n: 'In the steady state, two hundred watts go in and two hundred go out. So the difference is twenty five degrees.' },
            { s: 'Inside: $-30 + 25 = -5\\,{}^\\circ\\text{C}$', why: 'cold, and safe for the walls', n: 'It is minus five inside. Cold, but the walls stay solid.' },
            { s: 'For $0\\,{}^\\circ\\text{C}$: $P = \\dfrac{30}{0.125} = 240\\,\\text{W}$, so one candle', why: '$40\\,\\text{W}$ to spare', n: 'To reach zero you would need two hundred and forty watts. So there is room for exactly one candle. No birthday parties.' } ] },
        { k: 'q', q: 'A foam panel has a thermal resistance of $6\\,\\text{K W}^{-1}$. Steel bolts are put straight through it; between them they have $3\\,\\text{K W}^{-1}$. The resistance is now about',
          qn: 'A foam panel has a thermal resistance of six kelvin per watt. Steel bolts go straight through it, and between them they have a resistance of three. What is the resistance now?',
          o: ['$9\\,\\text{K W}^{-1}$', '$4.5\\,\\text{K W}^{-1}$', '$3\\,\\text{K W}^{-1}$', '$2\\,\\text{K W}^{-1}$'], c: 3, a: '$\\dfrac{6\\times3}{6+3} = 2\\,\\text{K W}^{-1}$',
          fig: [{ t: 'rect', x: 690, y: 130, w: 90, h: 310, col: 'gold', fill: 'rgba(232,189,98,.2)' }, { t: 'rect', x: 670, y: 205, w: 130, h: 14, col: 'ink', fill: 'dim' }, { t: 'rect', x: 670, y: 345, w: 130, h: 14, col: 'ink', fill: 'dim' }, { t: 'flow', pts: [[600, 212], [880, 212]], speed: 90, n: 9, col: 'rose', r: 4 }, { t: 'flow', pts: [[600, 352], [880, 352]], speed: 90, n: 9, col: 'rose', r: 4 }, { t: 'flow', pts: [[600, 282], [880, 282]], speed: 30, n: 5, col: 'rose', r: 4 }, { t: 'text', x: 735, y: 465, s: 'foam', al: 'c', col: 'gold' }],
          w: ['Heat can go through the foam or through the bolts: side by side, so parallel', 'The answer must be below the smaller one, $3$', '$9$ is for layers one after the other'],
          an: 'Two. The heat can go through the foam, or through the bolts. Two ways side by side is parallel, and that is always less than the smaller one. Nine is series.' } ] },

      { t: 'Cooling', sub: 'The excess halves', s: [
        { k: 'draw', h: 'Hot things rush, warm things dawdle',
          n: "Back to the cup. It loses heat in proportion to its excess, which means how far it is above the room. A big excess falls fast, and a small one falls slowly. So the excess halves in equal times. Take a cup at eighty, in a room at twenty. The excess is sixty. Six minutes later, it's thirty. Six more, and it's fifteen. The time constant is its heat capacity over K, and K is the watts it loses for every degree of excess.",
          items: [
            { t: 'graph', x: 110, y: 150, w: 500, h: 310, xr: [0, 20], yr: [0, 90], fns: [{ f: '20+60*exp(-0.115525*x)', col: 'rose' }, { f: '20', col: 'blue', dash: [7, 7], w: 2 }], xt: [[6, '6'], [12, '12'], [18, '18']], yt: [[20, '20'], [35, '35'], [50, '50'], [80, '80']], trace: { f: 0, x: '9.5-9.5*cos(0.45*t)' }, at: 1, dur: 2 },
            { t: 'text', x: 124, y: 126, s: 'temperature / °C', px: 17, col: 'dim', at: 1 }, { t: 'text', x: 630, y: 496, s: 'time / min', px: 17, al: 'r', col: 'dim', at: 1 }, { t: 'text', x: 540, y: 410, s: 'room', col: 'blue', at: 1 },
            { t: 'brace', x1: 118, y1: 391, x2: 118, y2: 185, col: 'gold', at: 5 }, { t: 'text', x: 132, y: 330, s: '60', col: 'gold', at: 5 }, { t: 'brace', x1: 260, y1: 391, x2: 260, y2: 288, col: 'gold', at: 6 }, { t: 'text', x: 274, y: 340, s: '30', col: 'gold', at: 6 }, { t: 'brace', x1: 410, y1: 391, x2: 410, y2: 340, col: 'gold', at: 7 }, { t: 'text', x: 424, y: 365, s: '15', col: 'gold', at: 7 },
            { t: 'text', x: 670, y: 190, s: 'excess $\\propto e^{-t/\\tau}$', px: 22, col: 'lime', at: 3 }, { t: 'text', x: 670, y: 250, s: '$\\tau = \\dfrac{mc}{K}$', px: 24, col: 'lime', at: 8 }, { t: 'text', x: 670, y: 340, s: '$60 \\rightarrow 30 \\rightarrow 15$', px: 22, col: 'gold', at: 7 }, { t: 'text', x: 670, y: 375, s: '6 minutes each time', col: 'dim', at: 7 } ] },
        { k: 'tip', warn: true, h: 'Take the room away first', wrong: 'One half-life: $80\\,{}^\\circ\\text{C} \\rightarrow 40\\,{}^\\circ\\text{C}$', strikeAt: 2,
          p: 'Room at $20\\,{}^\\circ\\text{C}$: excess $60 \\rightarrow 30$, so $80\\,{}^\\circ\\text{C} \\rightarrow 50\\,{}^\\circ\\text{C}$.',
          n: "The usual slip is to halve the temperature. Eighty, then forty, then twenty, then ten. That gives you coffee colder than the kitchen. It's the excess that halves. Take the room away first, do the halving, and put the room back at the end." },
        { k: 'calc', h: 'The milk, properly', q: '$200\\,\\text{g}$ of coffee at $90\\,{}^\\circ\\text{C}$, $50\\,\\text{g}$ of milk at $5\\,{}^\\circ\\text{C}$, a room at $20\\,{}^\\circ\\text{C}$, and $K = 0.70\\,\\text{W K}^{-1}$ for the cup. Find the temperature after $600\\,\\text{s}$ with the milk added at the end, and with the milk added at once.',
          qn: 'Two hundred grams of coffee at ninety degrees, fifty grams of milk at five, and a room at twenty. The cup loses nought point seven watts for each degree of excess. Find the temperature after ten minutes, with the milk at the end, and with the milk at once.',
          fig: [{ t: 'graph', x: 640, y: 170, w: 250, h: 260, xr: [0, 10.5], yr: [40, 95], fns: [{ f: '20+70*exp(-x/20)', a: 0, b: 10, col: 'rose' }, { f: '20+53*exp(-x/25)', a: 0, b: 10, col: 'blue' }], xt: [[10, '10']], yt: [[50, '50'], [90, '90']] }, { t: 'text', x: 652, y: 146, s: 'temperature / °C', px: 17, col: 'dim' }, { t: 'text', x: 905, y: 472, s: 'time / min', px: 17, al: 'r', col: 'dim' }, { t: 'text', x: 745, y: 232, s: 'coffee alone', px: 17, col: 'rose' }, { t: 'text', x: 655, y: 335, s: 'milk in', px: 17, col: 'blue' }, { t: 'line', x1: 878, y1: 323.8, x2: 878, y2: 378.2, col: 'rose', w: 3, step: 1 }, { t: 'circle', x: 878, y: 378.2, r: 6, col: 'rose', fill: 'rose', step: 1 }, { t: 'text', x: 892, y: 384, s: '51', col: 'rose', step: 1 }, { t: 'circle', x: 878, y: 356.6, r: 6, col: 'blue', fill: 'blue', step: 3 }, { t: 'text', x: 892, y: 352, s: '55.5', col: 'blue', step: 3 } ],
          steps: [
            { s: 'Later: $\\tau = \\dfrac{840}{0.70} = 1200\\,\\text{s}$; $70e^{-0.5} = 42.5$', why: 'so $62.5\\,{}^\\circ\\text{C}$ after ten minutes', n: 'Milk at the end. The coffee alone has a time constant of twelve hundred seconds, so ten minutes is half of one. The excess falls from seventy to forty two and a half. Add the room, and it is at sixty two and a half.' },
            { s: 'Mix: $\\dfrac{4\\times62.5 + 5}{5} = 51\\,{}^\\circ\\text{C}$', why: 'four parts coffee, one part milk', n: 'Then in goes the milk. Four parts at sixty two and a half, and one part at five. Fifty one degrees.' },
            { s: 'Now: $\\dfrac{4\\times90 + 5}{5} = 73\\,{}^\\circ\\text{C}$; $\\tau = \\dfrac{1050}{0.70} = 1500\\,\\text{s}$', why: 'cooler at once, and more liquid', n: 'Milk at once. It drops to seventy three, but there is more liquid now, so the time constant is fifteen hundred.' },
            { s: 'Excess $53e^{-0.4} = 35.5$, so $55.5\\,{}^\\circ\\text{C}$', why: 'it lost less heat on the way', n: "The excess falls from fifty three to thirty five and a half. That's fifty five and a half degrees. Milk first wins. A cooler cup leaks less, and a fuller cup has more to lose." } ] },
        { k: 'q', q: 'A $60\\,\\text{W}$ heater holds a beaker at $50\\,{}^\\circ\\text{C}$ in a room at $20\\,{}^\\circ\\text{C}$. What power would hold it at $35\\,{}^\\circ\\text{C}$?',
          qn: 'A sixty watt heater holds a beaker at fifty degrees, in a room at twenty. What power would hold it at thirty five?',
          o: ['$15\\,\\text{W}$', '$30\\,\\text{W}$', '$42\\,\\text{W}$', '$45\\,\\text{W}$'], c: 1,
          fig: [{ t: 'path', pts: [[650, 190], [650, 420], [850, 420], [850, 190]], col: 'ink', w: 4 }, { t: 'path', pts: [[652, 230], [848, 230], [848, 418], [652, 418]], col: NO, fill: WATER, close: true }, { t: 'path', pts: Array.from({ length: 17 }, (_, i) => [690 + 7.5 * i, i % 2 ? 376 : 400]), col: 'gold', w: 3.4 }, { t: 'text', x: 750, y: 446, s: '$60\\,\\text{W}$', al: 'c', col: 'gold' }, { t: 'text', x: 750, y: 300, s: '$50\\,{}^\\circ\\text{C}$', al: 'c', px: 24, col: 'rose' }, { t: 'text', x: 750, y: 150, s: 'room $20\\,{}^\\circ\\text{C}$', al: 'c', col: 'blue' }, ...[620, 880].map(x => ({ t: 'arrow', x1: x < 750 ? 645 : 855, y1: 320, x2: x < 750 ? 585 : 915, y2: 320, col: 'dim' }))], a: '$60\\times\\dfrac{15}{30} = 30\\,\\text{W}$',
          w: ['Steady: power in = power lost, and that goes with the excess', 'The excess falls from $30$ to $15$, so half the power', '$42$ is $60\\times35/50$: it forgets the room'],
          an: 'Thirty watts. When it is steady, the heater just replaces what leaks, and the leak goes with the excess. That goes from thirty to fifteen. Forty two watts forgets the room.' } ] },

      { t: 'Ice that gets in its own way', sub: 'A square root on a pond', s: [
        { k: 'draw', h: 'The only way out is up',
          n: "A pond, at zero. Above it, air that's well below. Ice forms on top. For the water underneath to freeze, its latent heat has to get out. And the only way out is up, through the ice that's there already. So the thicker the ice, the slower it grows. Double the thickness, and you halve the flow. The ice is its own blanket.",
          items: [
            { t: 'rect', x: 120, y: 200, w: 480, h: 310, col: NO, fill: 'rgba(90,150,220,.3)', at: 0 }, { t: 'path', pts: [[120, 180], [120, 510], [600, 510], [600, 180]], col: 'dim', w: 3, at: 0 }, { t: 'text', x: 360, y: 475, s: 'water, $0\\,{}^\\circ\\text{C}$', al: 'c', at: 0 }, { t: 'text', x: 360, y: 130, s: 'air, $-\\theta$', al: 'c', col: 'blue', at: 1 },
            ...ice(122, 598, 2), { t: 'text', x: 640, y: 210, s: 'ice, thickness $x$', col: 'ink', at: 2 },
            ...[190, 360, 530].map((x, i) => ({ t: 'mover', x, y: `345-34*${loop(5.4, i * 1.8)}`, r: 7, trail: 0, col: 'gold', at: 4 })), { t: 'text', x: 640, y: 255, s: 'latent heat, going up', col: 'gold', at: 4 },
            { t: 'text', x: 640, y: 340, s: '$P = \\dfrac{kA\\,\\theta}{x}$', px: 24, col: 'lime', at: 6 } ] },
        { k: 'eq', h: 'Why it is a square root', at: [0, 1, 3],
          lines: ['\\frac{kA\\theta}{x}\\,\\Delta t = \\rho A\\,\\Delta x\\,L', '\\Delta t = \\frac{\\rho L}{k\\theta}\\;x\\,\\Delta x', 't = \\frac{\\rho L}{2k\\theta}\\,x^2'], box: 2,
          note: 'So $x \\propto \\sqrt{t}$: twice as thick takes four times as long.',
          n: "Heat conducted in a short time is the latent heat of one new layer. So the time for a layer is proportional to x, the ice already there. Plot that against x, and it's a straight line through the origin. The total time is the area under it, a triangle, and that's where the half comes from. Time goes as x squared." },
        { k: 'q', q: 'It took $1$ hour for the first $2\\,\\text{cm}$ of ice to form. How much longer until there are $4\\,\\text{cm}$?',
          qn: 'It took one hour for the first two centimetres of ice to form. How much longer does it take until there are four centimetres?',
          o: ['$1$ hour', '$2$ hours', '$3$ hours', '$4$ hours'], c: 2, a: '$4 - 1 = 3$ hours',
          fig: [{ t: 'graph', x: 620, y: 180, w: 270, h: 230, xr: [0, 4.6], yr: [0, 4.8], fns: [{ f: '2*sqrt(x)', a: 0, b: 4.4, col: 'blue' }], xt: [[1, '1'], [4, '4']], yt: [[2, '2'], [4, '4']], guides: [{ x: 1, y1: 2 }, { x: 4, y1: 4 }, { y: 2, x1: 1 }, { y: 4, x1: 4 }] }, { t: 'text', x: 632, y: 154, s: 'ice / cm', px: 17, col: 'dim' }, { t: 'text', x: 905, y: 450, s: 'time / hours', px: 17, al: 'r', col: 'dim' }],
          w: ['Twice as thick: $2^2 = 4$ hours from the start', 'One hour has gone already', '$4$ is the total; $1$ would be steady growth'],
          an: 'Three more. Twice the thickness is four times the time, counted from the start, and one hour has already gone. Four is the total.' } ] },

      { t: 'Olympiad corner and exam practice', sub: 'Snow, and a hot water tank', s: [
        { k: 'draw', h: 'It snows on the pond',
          n: "Put five centimetres of snow on that pond before it freezes. Snow conducts about eleven times worse than ice. So as far as heat can tell, the pond is already wearing fifty five centimetres of ice. At minus eight, the first two centimetres take an hour on a bare pond. Under the snow, they take fifty four hours. The fish are delighted.",
          items: [
            { t: 'rect', x: 120, y: 420, w: 220, h: 90, col: NO, fill: 'rgba(90,150,220,.3)', at: 0 }, { t: 'rect', x: 120, y: 393, w: 220, h: 27, col: 'ink', fill: 'rgba(250,250,250,.75)', at: 0 }, { t: 'text', x: 230, y: 368, s: 'snow, $5\\,\\text{cm}$', al: 'c', at: 0 }, { t: 'text', x: 230, y: 466, s: 'water', al: 'c', at: 0 },
            { t: 'text', x: 405, y: 410, s: '$=$', al: 'c', px: 34, col: 'gold', at: 2 },
            { t: 'rect', x: 470, y: 420, w: 220, h: 90, col: NO, fill: 'rgba(90,150,220,.3)', at: 2 }, { t: 'rect', x: 470, y: 120, w: 220, h: 300, col: 'ink', fill: 'rgba(200,225,245,.5)', at: 2, dur: 2 }, { t: 'text', x: 580, y: 270, s: 'ice, $55\\,\\text{cm}$', al: 'c', at: 2 }, { t: 'text', x: 580, y: 466, s: 'water', al: 'c', at: 2 },
            { t: 'text', x: 730, y: 200, s: 'first $2\\,\\text{cm}$:', at: 3 }, { t: 'text', x: 730, y: 245, s: 'bare: 1 hour', col: 'blue', px: 22, at: 3 }, { t: 'text', x: 730, y: 290, s: 'snow: 54 hours', col: 'lime', px: 22, at: 4 } ] },
        { k: 'tip', oly: true, h: 'Turn a layer into more of the same',
          p: 'Snow of thickness $s$ resists like ice of thickness $s\\,k/k_s$. Start the old law late: $t = \\dfrac{\\rho L}{2k\\theta}\\left[(x+x_0)^2 - x_0^2\\right]$ with $x_0 = 55\\,\\text{cm}$.',
          n: "Here's the trick to keep. Don't solve a new problem. Swap the snow for the thickness of ice that resists as much, and then start the old law from there. The time is the difference of two squares. It works for anything in series." },
        { k: 'tip', h: 'Round 1: write the account in words',
          p: 'Before any symbols: "power in = power lost", or "heat conducted = latent heat". Then the equation, then the numbers with units.',
          n: "For Round 1, write the account in words before you write any symbols. Power in equals power lost. Heat conducted equals latent heat. It shows your method, and a marker can follow it even when your arithmetic has gone wrong." },
        { k: 'xq', ctx: 'A tank holds $120\\,\\text{kg}$ of water at $60\\,{}^\\circ\\text{C}$ in a room at $15\\,{}^\\circ\\text{C}$. It is covered by $1.5\\,\\text{m}^2$ of foam, $3.0\\,\\text{cm}$ thick, with $k = 0.035\\,\\text{W m}^{-1}\\text{K}^{-1}$. Use $c = 4200\\,\\text{J kg}^{-1}\\text{K}^{-1}$; only the foam resists.',
          ctxn: 'One in the style of Round 1. A tank holds a hundred and twenty kilograms of water at sixty degrees, in a room at fifteen. It is covered with one and a half square metres of foam, three centimetres thick, and k is nought point nought three five.',
          fig: [{ t: 'rect', x: 700, y: 300, w: 150, h: 170, col: 'gold', fill: 'rgba(232,189,98,.3)' }, { t: 'rect', x: 718, y: 318, w: 114, h: 134, col: 'rose', fill: '#7c4038' }, { t: 'text', x: 775, y: 385, s: '$60\\,{}^\\circ\\text{C}$', al: 'c' }, { t: 'text', x: 900, y: 320, s: '$15\\,{}^\\circ\\text{C}$', al: 'c', col: 'blue' }, { t: 'arrow', x1: 852, y1: 400, x2: 915, y2: 400, col: 'gold' }, { t: 'text', x: 885, y: 424, s: '$P$', al: 'c', col: 'gold' } ],
          parts: [
            { q: 'Find the rate at which heat is lost.', m: 2, a: ['M1 $P = \\dfrac{kA\\,\\Delta T}{L}$ with $\\Delta T = 45\\,\\text{K}$', 'A1 $P = 79\\,\\text{W}$'],
              an: 'k A delta T over the thickness, with a difference of forty five degrees. Seventy nine watts.' },
            { q: 'The heater is switched off. How fast does it cool at first?', m: 2, a: ['M1 rate $= P/mc$, with $P$ still $79\\,\\text{W}$', 'A1 $1.6\\times10^{-4}\\,\\text{K s}^{-1}$ ($0.56\\,\\text{K}$ an hour)'],
              an: 'At that moment it still loses seventy nine watts. Divide by m c. About half a degree an hour.' },
            { q: 'How long does it take to cool to $50\\,{}^\\circ\\text{C}$?', qn: 'How long does it take to cool to fifty degrees?', m: 3, a: ['M1 excess falls from $45$ to $35$ exponentially', 'M1 $\\tau = \\dfrac{mc\\,L}{kA} = 2.88\\times10^5\\,\\text{s}$', 'A1 $t = \\tau\\ln\\tfrac{45}{35} = 7.2\\times10^4\\,\\text{s}$, about $20$ hours'],
              an: 'One mark for using the excess, forty five down to thirty five. One for the time constant, which is eighty hours. Then eighty times the log of forty five over thirty five is twenty hours.' },
            { q: 'Foam twice as thick: how long? Why?', m: 2, a: ['B1 it doubles', 'B1 twice the resistance, so $\\tau$ is twice as long'],
              an: 'It doubles. Twice the resistance, half the leak, so everything takes twice as long. No new sum is needed.' } ] },
        { k: 'sum', p: ['Ask what the hot side can pay before you melt all the ice', 'Two runs at the same temperatures: the loss cancels', 'Everything grows, holes too: $\\alpha$, $2\\alpha$, $3\\alpha$', 'Walls are resistors: $R = L/kA$', 'The excess halves in equal times; ice grows as $\\sqrt t$'],
          n: "So, pour the milk in now. It makes the excess smaller straight away, and the excess is what drives the heat out. If you remember one sentence from today, take the room away before you halve anything. And drink your coffee." } ] }
    ]
  });
})();
