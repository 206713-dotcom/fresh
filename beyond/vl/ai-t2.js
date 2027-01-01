// How AI Works, topic 2: networks (one long lesson, FORMAT.md section 7)
// Colours: "yes", the right answer and bright edges gold, the other dots blue, mistakes and blame rose; the three neurons green, rose and violet.
(function () {
  'use strict';
  const PI = Math.PI;
  const text = (x, y, s, col, px, al, at, more) => Object.assign({ t: 'text', x, y, s, col, px: px || 19, al: al || 'c', at }, more || {});
  const art = (x, y, paths, at, more) => Object.assign({ t: 'art', x, y, paths, at }, more || {});
  const line = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, more || {});
  const arrow = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, more || {});
  const rect = (x, y, w, h, col, fill, at, more) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, more || {});
  const circle = (x, y, r, col, fill, at, more) => Object.assign({ t: 'circle', x, y, r, col, fill, at }, more || {});
  const cells = (x, y, cell, rows, at, more) => Object.assign({ t: 'cells', x, y, cell, rows, at }, more || {});
  const path = (pts, col, at, more) => Object.assign({ t: 'path', pts, col, at }, more || {});
  const S = (c, sp) => `(0.5+0.5*tanh(${sp || 4}*(t-${(+c).toFixed(2)})))`;
  const rad = a => a * PI / 180;

  // forty dots in a dish: 14 gold in the middle, 26 blue round them (x, y, gold?)
  const DOTS = [[-.078, .243, 1], [.242, -.02, 1], [-.266, -.049, 1], [.265, -.156, 1], [.09, -.002, 1], [.053, .142, 1], [.306, .119, 1], [-.041, -.079, 1], [.116, -.295, 1], [-.02, -.279, 1], [-.033, .053, 1], [-.215, .127, 1], [.097, -.152, 1], [.085, .277, 1], [.388, -.532, 0], [-.601, -.548, 0], [.008, .918, 0], [-.349, -.744, 0], [.247, .649, 0], [.818, .002, 0], [-.788, .358, 0], [-.736, -.043, 0], [-.184, .677, 0], [-.182, .871, 0], [.756, .293, 0], [-.57, .655, 0], [.654, -.039, 0], [-.63, -.326, 0], [.651, -.481, 0], [.84, -.136, 0], [.102, .695, 0], [-.871, -.036, 0], [.166, -.907, 0], [-.879, .212, 0], [.638, -.645, 0], [-.35, -.564, 0], [.614, .57, 0], [-.447, .762, 0], [.726, -.331, 0], [.432, .707, 0]];
  const R = 195, CX = 265, CY = 318;
  const dish = at => [circle(CX, CY, R + 8, 'dim', '#11302a', at, { w: 2.4 }), ...DOTS.map((d, i) => circle(CX + R * d[0], CY - R * d[1], 7.5, d[2] ? 'gold' : 'blue', d[2] ? 'gold' : 'blue', at + .012 * i, { w: 1, dur: .5 }))];
  // the line with the points p where p . (cos a, sin a) = d, from rim to rim; a in radians and d may be expressions in t
  const chord = (a, d, col, at, more, cx = CX, cy = CY, r = R + 8) => { const h = `sqrt(1-(${d})^2)`; return line(`${cx}+${r}*((${d})*cos(${a})-${h}*sin(${a}))`, `${cy}-${r}*((${d})*sin(${a})+${h}*cos(${a}))`, `${cx}+${r}*((${d})*cos(${a})+${h}*sin(${a}))`, `${cy}-${r}*((${d})*sin(${a})-${h}*cos(${a}))`, col, at, Object.assign({ w: 4.5 }, more || {})); };
  const BEST = [294, -.26], isBad = d => (d[0] * Math.cos(rad(BEST[0])) + d[1] * Math.sin(rad(BEST[0])) > BEST[1]) !== !!d[2];

  // three neurons that fence the middle in, and a dot that walks about: how far inside each line it is, in pixels
  const N3 = [90, 210, 330].map(rad), D3 = .42, NC = ['green', 'rose', 'violet'];
  const WR = '(88+66*cos(0.62*t))', WX = `(${WR}*sin(0.9*t))`, WY = `(${WR}*cos(0.9*t))`;
  const IN = N3.map(a => `(${(D3 * (R + 8)).toFixed(1)}-(${WX}*${Math.cos(a).toFixed(4)}+${WY}*${Math.sin(a).toFixed(4)}))`), YES = IN.map(f => `(0.5+0.5*tanh(${f}/5))`);
  const tri = (cx, cy, r, d = D3) => [30, 150, 270].map(a => [cx + 2 * d * r * Math.cos(rad(a)), cy - 2 * d * r * Math.sin(rad(a))]);

  // a real run: three sigmoid neurons and a judge on the forty dots, after 0, 20, 60, 65, 70 and 100 rounds (direction in degrees, distance)
  const RUN = [[[172.31, .01], [236.48, -.25], [90.54, -.18]], [[169.06, .81], [231.2, .83], [92.87, .61]], [[172.83, .45], [271.23, .31], [56.92, .32]], [[172.19, .49], [275.43, .49], [53.63, .48]], [[171.49, .41], [280.52, .38], [49.52, .35]], [[170.13, .37], [285.13, .4], [46.61, .37]]];
  const leg = (k, a, b, at, more) => chord(`(${rad(RUN[a][k][0]).toFixed(4)}+${rad(RUN[b][k][0] - RUN[a][k][0]).toFixed(4)}*${S(1, 2.4)})`, `(${RUN[a][k][1]}+${(RUN[b][k][1] - RUN[a][k][1]).toFixed(3)}*${S(1, 2.4)})`, NC[k], at, Object.assign({ dur: .05 }, more || {}));

  // a letter T, and what the upright window and the one turned by a quarter make of it
  const TEE = Array.from({ length: 9 }, (_, r) => Array.from({ length: 9 }, (_, c) => ((r >= 1 && r <= 2 && c >= 1 && c <= 7) || (r >= 3 && r <= 7 && c >= 3 && c <= 5) ? 1 : 0)));
  const slide = f => Array.from({ length: 7 }, (_, r) => Array.from({ length: 7 }, (_, c) => [0, 1, 2].reduce((a, i) => a + [0, 1, 2].reduce((b, j) => b + TEE[r + i][c + j] * f(i, j), 0), 0)));
  const UP = slide((i, j) => j - 1), LEV = slide((i, j) => i - 1), STEP = .24, U = `floor(t/${STEP})`, UU = `(${U}-49*floor(${U}/49))`;
  const mapDots = (M, x, y, c, at) => M.flatMap((r, i) => r.map((v, j) => (v ? circle(x + c * (j + .5), y + c * (i + .5), `${(Math.abs(v) * 2.6 + 2).toFixed(1)}*${S((i * 7 + j) * STEP + .2, 9)}`, v > 0 ? 'gold' : 'blue', v > 0 ? 'gold' : 'blue', at, { w: 1, dur: .1 }) : null))).filter(Boolean);

  // the maze: walls between squares, and the distance of every square from the cheese
  const MW = 8, MH = 4, CELL = 70, MX = 45, MY = 135, GOAL = [7, 0], START = [0, 3];
  const WALL = [[1, 3, 'r'], [1, 2, 'r'], [0, 1, 'b'], [3, 0, 'r'], [3, 1, 'r'], [3, 2, 'b'], [4, 2, 'r'], [5, 1, 'r'], [5, 2, 'r'], [6, 0, 'b'], [2, 1, 'b'], [5, 0, 'b']];
  const shut = (x, y, dx, dy) => WALL.some(([a, b, s]) => (dx === 1 && a === x && b === y && s === 'r') || (dx === -1 && a === x - 1 && b === y && s === 'r') || (dy === 1 && a === x && b === y && s === 'b') || (dy === -1 && a === x && b === y - 1 && s === 'b'));
  const DIST = Array.from({ length: MH }, () => Array(MW).fill(99)); DIST[GOAL[1]][GOAL[0]] = 0;
  for (let n = 0, more = true; more; n++) { more = false; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (DIST[y][x] === n) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < MW && b < MH && !shut(x, y, dx, dy) && DIST[b][a] > n + 1) { DIST[b][a] = n + 1; more = true; } }); }
  const WALK = [START]; while (DIST[WALK.at(-1)[1]][WALK.at(-1)[0]]) { const [x, y] = WALK.at(-1); WALK.push([[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [x + dx, y + dy, dx, dy]).filter(([a, b, dx, dy]) => a >= 0 && b >= 0 && a < MW && b < MH && !shut(x, y, dx, dy)).sort((p, q) => DIST[p[1]][p[0]] - DIST[q[1]][q[0]])[0].slice(0, 2)); }
  const ROAM = [START, [1, 3], START, ...WALK.slice(1)];
  const go = (P, i, x0, sc, dt, T) => { const u = T ? `(t-${T}*floor(t/${T}))` : 't'; return `${x0 + sc * P[0][i]}` + P.slice(1).map((p, k) => (p[i] === P[k][i] ? '' : `+${sc * (p[i] - P[k][i])}*(0.5+0.5*tanh(9*(${u}-${(dt * (k + .8)).toFixed(2)})))`)).join(''); };
  const LONG = [[0, 3], [0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3]], SHORT = [0, 1, 2, 3, 4].map(x => [x, 3]);

  const MOUSE = [{ d: 'M-22 8Q-22 -14 0 -14Q20 -12 28 4Q24 12 -14 12Q-22 12 -22 8Z', fill: '#b9c4bf', col: 'ink', w: 2 }, { d: 'M4 -12a8 8 0 1 0 .1 0M-22 6Q-36 8 -40 -4', fill: '#e6a9a0', col: 'ink', w: 2 }, { d: 'M17 -3a2.4 2.4 0 1 0 .1 0M28 4a2 2 0 1 0 .1 0', fill: '#16241e', col: '#16241e', w: 1 }];
  const CHEESE = [{ d: 'M-22 14V0L20 -14Q24 -4 22 14Z', fill: '#f0c04f', col: 'ink', w: 2.2 }, { d: 'M-10 6a4 4 0 1 0 .1 0M6 -3a4 4 0 1 0 .1 0M12 7a3 3 0 1 0 .1 0', fill: '#b98426', col: '#b98426', w: 1 }];
  const CAT = [{ d: 'M-40 -14L-38 -58L-14 -38Q0 -42 14 -38L38 -58L40 -14Q44 34 0 38Q-44 34 -40 -14Z', fill: '#c98f4e', col: 'ink', w: 2.6 }, { d: 'M-16 -14a5 6 0 1 0 .1 0M16 -14a5 6 0 1 0 .1 0', fill: '#16241e', col: '#16241e', w: 1 }, { d: 'M-5 6H5L0 12ZM0 12Q-6 22 -13 18M0 12Q6 22 13 18M-20 8L-46 2M-20 13L-46 16M20 8L46 2M20 13L46 16', fill: '#f0b0a0', col: 'ink', w: 2 }];
  const ROBOT = [{ d: 'M-46 20Q-46 -22 0 -24Q46 -22 46 20Z', fill: '#8fb6c9', col: 'ink', w: 2.6 }, { d: 'M-50 20H50V30H-50Z', fill: '#3d5a66', col: 'ink', w: 2.4 }, { d: 'M-16 -6a5 5 0 1 0 .1 0M16 -6a5 5 0 1 0 .1 0', fill: '#16241e', col: '#16241e', w: 1 }, { d: 'M-10 10Q0 17 10 10', col: '#16241e', w: 2.6 }];

  // the picture of "Be the network": one unit is 36 px
  const GX = x => 612 + 36 * x, GY = y => 478 - 36 * y;

  BVL.add('ai-t2', {
    title: 'Networks', challenge: true,
    intro: 'One neuron draws one straight line. Three of them and a judge can fence in a spot, learn where to stand by sharing out the blame, and find edges in a photo. And when nobody knows the right answer, a piece of cheese will do.',
    chapters: [
      { t: 'The spot no line can find', sub: 'What one neuron buys you', s: [
        { k: 'draw', h: 'Gold in the middle, blue all round',
          n: "Forty dots in a dish. Gold in the middle, blue all round. One neuron may draw one straight line, and call one side gold. So let it try. Turn it, slide it, whatever you like. We had a computer check every possible line, and this is the best there is. It still gets thirteen dots wrong. Just calling everything blue gets fourteen wrong! So one neuron, working as hard as it can, buys you a single dot.",
          items: [
            ...dish(0), chord('(0.8*t)', '(0.35*sin(1.3*t))', 'ink', 2, { until: 5, w: 5 }), text(510, 180, 'one neuron, one line', 'ink', 24, 'l', 2),
            chord(String(rad(BEST[0]).toFixed(4)), String(BEST[1]), 'green', 5, { w: 5 }), text(510, 250, 'the best line there is', 'green', 24, 'l', 5), ...DOTS.filter(isBad).map((d, i) => circle(CX + R * d[0], CY - R * d[1], 14, 'rose', null, 6 + .04 * i, { w: 3.4, dur: .4 })), text(510, 290, '13 wrong', 'rose', 34, 'l', 6),
            text(510, 370, 'no line, everything blue', 'blue', 24, 'l', 7), text(510, 410, '14 wrong', 'rose', 34, 'l', 7.4) ] },
        { k: 'pts', h: 'By the end you can', p: ['Fence in that spot, with four neurons', 'Do one step of learning by hand', 'Find an edge in a table of numbers', 'Say what a mouse learns from cheese, and where that goes wrong'], at: [1, 2, 3, 4],
          n: "One neuron is hopeless, then. Four of them will fence in that spot. You'll do a step of their learning by hand. Then we let them look at a picture. And at the end there's a mouse, and a cheese." } ] },

      { t: 'Three lines and a judge', sub: 'Neurons in rows', s: [
        { k: 'draw', h: 'Four neurons at work',
          n: "Three neurons, three lines. Each one asks: is the dot on my good side? If it is, it lights up. Behind them sits a fourth, the judge. It never sees the dot. It only hears the other three, and it says gold when all of them say yes. Now follow the white dot. Out here, somebody always says no. In the middle, nobody does. That first row is called a hidden layer, and nobody will tell it where to draw.",
          items: [
            circle(CX, CY, R + 8, 'dim', '#11302a', 0, { w: 2.4 }), ...N3.map((a, i) => chord(a.toFixed(4), String(D3), NC[i], .1 + .25 * i, { w: 5 })), path(tri(CX, CY, R + 8), 'gold', 8.5, { close: true, fill: 'rgba(232,189,98,.3)', w: 1 }),
            circle(`${CX}+${WX}`, `${CY}-${WY}`, 11, '#ffffff', '#ffffff', 1, { w: 2, dur: .3 }),
            ...[190, 318, 446].flatMap((y, i) => [line(560, 318, 656, y, 'dim', 1.3, { w: 2 }), circle(680, y, 27, NC[i], '#10231d', 1, { w: 3.4 }), circle(680, y, `24*${YES[i]}`, NC[i], NC[i], 1, { w: 1, dur: .1 }), line(707, y, 813, 318, NC[i], 3.4, { w: 2.6 })]),
            circle(545, 318, 15, '#ffffff', '#ffffff', 1, { w: 2 }), text(545, 352, 'the dot', 'ink', 18, 'c', 1), circle(848, 318, 36, 'gold', '#10231d', 1, { w: 4 }), circle(848, 318, `32*${YES.join('*')}`, 'gold', 'gold', 1, { w: 1, dur: .1 }), text(848, 378, 'the judge', 'gold', 20, 'c', 3), text(848, 406, 'all three?', 'dim', 18, 'c', 5),
            text(680, 140, 'on my good side?', 'dim', 18, 'c', 1.4), text(680, 502, 'hidden layer', 'ink', 22, 'c', 9) ] },
        { k: 'calc', h: 'Be the network', q: 'Place $(x,y)$: $x$ across, $y$ up. The first row works out<br>A: $x-1\\quad$ B: $y-1\\quad$ C: $8-x-y$<br>A neuron says yes when its number is above 0. The judge takes the number of yeses $-\\,2.5$, and says gold above 0. What about $(3,2)$ and $(6,4)$?'.replace(/<br>/g, ' '),
          qn: 'Neuron A works out x minus one. B, y minus one. C, eight minus x minus y. Above zero means yes. The judge counts the yeses and takes away two and a half. If anything is left, it says gold. Try the place three two, then six four.',
          fig: [
            arrow(602, 478, 926, 478, 'axis', 0, { w: 1.8 }), arrow(612, 490, 612, 160, 'axis', 0, { w: 1.8 }), text(924, 500, 'x', 'dim', 18, 'c'), text(630, 166, 'y', 'dim', 18, 'c'), ...[2, 4, 6].flatMap(v => [text(GX(v), 496, `${v}`, 'dim', 17, 'c'), text(598, GY(v), `${v}`, 'dim', 17, 'c')]),
            line(GX(1), GY(-.2), GX(1), GY(8), 'green', 0, { w: 4 }), line(GX(0), GY(1), GX(8.4), GY(1), 'rose', 0, { w: 4 }), line(GX(0), GY(8), GX(8), GY(0), 'violet', 0, { w: 4 }), text(GX(1) + 12, GY(8.1), 'A', 'green', 22, 'l'), text(GX(8.3), GY(1) - 18, 'B', 'rose', 22, 'c'), text(GX(5.4) + 10, GY(2.6) - 16, 'C', 'violet', 22, 'l'),
            circle(GX(3), GY(2), 8, 'ink', 'ink'), text(GX(3), GY(2) - 20, '$(3,2)$', 'ink', 18, 'c'), circle(GX(6), GY(4), 8, 'ink', 'ink'), text(GX(6) + 4, GY(4) - 20, '$(6,4)$', 'ink', 18, 'c'),
            circle(GX(3), GY(2), 11, 'gold', 'gold', 0, { step: 1 }), circle(GX(6), GY(4), 11, 'blue', 'blue', 0, { step: 2 }) ],
          steps: [
            { s: '$(3,2)$: A $=2$, B $=1$, C $=3$. Three yeses.', why: 'put 3 for $x$ and 2 for $y$', n: 'At three two: A gives two, B gives one, and C gives eight minus five, three. All above zero. Three yeses.' },
            { s: 'Judge: $3-2.5 = 0.5$. Gold', why: 'above 0', n: "Three, take away two and a half. Something is left, so: gold." },
            { s: '$(6,4)$: $5,\\;3,\\;-2$. Judge: $2-2.5=-0.5$. Not gold.', why: 'C says no: the place is past its line', n: "At six four: five, three, and then eight minus ten, minus two. C says no. Two yeses aren't enough, by half a vote." },
            { s: 'To be learned: $3\\times3+4 = 13$ numbers', why: 'each neuron: one weight for each input, and one number to add', n: "How many numbers sit in this brain? Two weights and one number to add, three times. Three weights and one to add, for the judge. Thirteen. A chat program has billions, learned in the same way." } ] },
        { k: 'q', q: 'The judge gets lazy: two yeses are now enough. Which places does it call gold?', qn: 'The judge gets lazy. Now two yeses are enough. Which places does it call gold?', o: ['A smaller triangle', 'The triangle, and what lies just past each side', 'Only the three corners', 'The whole dish'], c: 1, a: 'The triangle and the strips past its sides',
          fig: [circle(752, 300, 165, 'dim', '#11302a', 0), ...N3.map((a, i) => chord(a.toFixed(4), String(D3), NC[i], 0, { w: 4.5 }, 752, 300, 165)), text(752, 300, '3 yes', 'gold', 21, 'c')],
          w: ['Step over one side and only that neuron says no: two yeses are left', 'Past a corner you are over two lines at once: one yes, not gold', 'Asking for less can only make the spot bigger, never smaller', 'One number in the judge, and the whole shape changes'],
          an: "The triangle, and it leaks out past each side. Step over one line, and only that neuron says no. Past a corner, you've crossed two. And asking for less never makes the spot smaller." } ] },

      { t: 'A very silly bend', sub: 'Why rows are worth having', s: [
        { k: 'draw', h: 'Ramps make bumps',
          n: "Lines are fine. But what about curves? That takes a bend, and the usual one is almost silly. If the sum is below zero, say zero. So one neuron draws a floor, and then a ramp. Start a second ramp later on, count it minus two, and the line comes down. Add a third, and it's flat again. Three ramps, one bump. Now put bumps side by side, tall ones, small ones, and you can copy any curve you like.",
          items: [
            arrow(60, 300, 560, 300, 'axis', 2, { w: 2 }), text(556, 322, 'goes in', 'dim', 17, 'r', 2), text(66, 122, 'comes out', 'dim', 17, 'l', 2),
            line(70, 298, 180, 298, 'gold', 4, { w: 5 }), line(180, 298, 466, 142, 'gold', 4.5, { w: 5, until: 5 }),
            line(180, 298, 290, 238, 'gold', 5, { w: 5, dur: .05 }), line(290, 238, 466, `142+192*${S(1.3, 2)}`, 'gold', 5, { w: 5, until: 6, dur: .05 }),
            line(290, 238, 400, 298, 'gold', 6, { w: 5, dur: .05 }), line(400, 298, 540, `374-76*${S(1, 2.4)}`, 'gold', 6, { w: 5, dur: .05 }),
            ...[[180, 'start'], [290, '2nd'], [400, '3rd']].map(([x, s], i) => circle(x, [298, 238, 298][i], 7, NC[i], NC[i], [4.5, 5, 6][i])),
            text(620, 140, '$\\max(0,\\ \\text{sum})$', 'ink', 26, 'l', 3), text(620, 190, '$+1\\times$ first ramp', 'green', 22, 'l', 4.5), text(620, 225, '$-2\\times$ second ramp', 'rose', 22, 'l', 5), text(620, 260, '$+1\\times$ third ramp', 'violet', 22, 'l', 6), text(620, 300, '= one bump', 'gold', 23, 'l', 7),
            line(60, 496, 900, 496, 'axis', 8, { w: 2 }),
            ...[[0, 30], [1, 84], [2, 118], [3, 96], [4, 42], [5, 22], [6, 66], [7, 104], [8, 60]].map(([i, h]) => path([[90 + 84 * (i - 1) + 84, 496], [90 + 84 * i + 42, 496 - h], [90 + 84 * i + 84, 496]].map(([x, y], k) => [[90 + 84 * i - 42, 90 + 84 * i + 42, 90 + 84 * i + 126][k], y]), 'dim', 8 + .05 * i, { w: 1.8, fill: 'rgba(232,189,98,.1)', dur: .6 })),
            path([[90 - 42, 496], ...[30, 84, 118, 96, 42, 22, 66, 104, 60].map((h, i) => [132 + 84 * i, 496 - h]), [132 + 84 * 9, 496]], 'gold', 8.6, { w: 4.5, dur: 2.5 }), text(760, 372, 'all added up', 'gold', 20, 'c', 8.8) ] },
        { k: 'tip', warn: true, h: 'Rows without the bend', wrong: 'No bend needed. Just add more rows.', p: 'Double it, then triple it: that is only $\\times6$. One neuron could do that alone. A hundred rows of plain sums are still one sum.', strikeAt: 1,
          n: "No bend needed, just add more rows? It won't work. One neuron doubles. The next one triples. Together that's times six, and one neuron could have done it alone. A hundred rows of plain sums are still one sum." },
        { k: 'q', q: 'One neuron gives $\\max(0,\\,x-2)$, another $\\max(0,\\,2-x)$. The last one adds the two. What does this network work out?', qn: 'One neuron works out x minus two, but never below zero. Another, two minus x, never below zero. The last one adds them up. What does this little network tell you?', o: ['Always 0: the two cancel', '$x-2$', 'How far $x$ is from 2', 'The larger of $x$ and 2'], c: 2, a: 'How far $x$ is from 2',
          w: ['Try $x=5$: $3+0=3$. Try $x=-1$: $0+3=3$. Both are 3 away from 2', 'They would cancel without the bend: $(x-2)+(2-x)=0$', '$x-2$ gives $-3$ for $x=-1$, and nothing here can be negative', 'The larger of 5 and 2 would be 5'],
          an: "How far x is from two. Put in five: three plus zero. Put in minus one: zero plus three. Take the bends away, and the two would cancel, every time." } ] },

      { t: 'Who is to blame?', sub: 'How a network learns', s: [
        { k: 'draw', h: 'The answer was 6. It should be 10.',
          n: "Say the answer is wrong. Now what? This neuron gets four, one and zero. It says six. It should have said ten. Which weight is to blame? The first one multiplies a four, so turning it moves the answer a lot. The second moves it a quarter as much. The third multiplies a zero. Turn it all you like, nothing happens, so it gets no blame. In a big network the blame goes back like this, row by row. That's backpropagation.",
          items: [
            ...[[170, '4', '\\times 1', 'green'], [310, '1', '\\times 2', 'green'], [450, '0', '\\times 5', 'green']].flatMap(([y, v, w], i) => [circle(130, y, 34, 'ink', '#10231d', 2 + .2 * i, { w: 3 }), text(130, y, `$${v}$`, 'ink', 30, 'c', 2 + .2 * i), line(168, y, 522, 310 + (i - 1) * 14, 'dim', 2.3, { w: 2.4 }), text([352, 300, 300][i], [196, 290, 418][i], `$${w}$`, 'ink', 23, 'c', 2.5)]),
            circle(570, 310, 46, 'gold', '#10231d', 2.5, { w: 4 }), text(570, 310, '$6$', 'gold', 36, 'c', 3), text(570, 385, 'says', 'dim', 18, 'c', 3), text(740, 310, '$10$', 'green', 40, 'c', 4), text(740, 360, 'should say', 'dim', 18, 'c', 4), text(655, 250, '4 missing', 'rose', 22, 'c', 4.4),
            line(522, 296, 168, 170, 'rose', 6, { w: 14 }), line(522, 310, 168, 310, 'rose', 7, { w: 4.5 }), text(210, 134, 'lots of blame', 'rose', 22, 'l', 6), text(210, 336, 'a quarter of that', 'rose', 22, 'l', 7), text(210, 478, 'none', 'dim', 22, 'l', 9),
            ...[0, 1, 2].map(i => ({ t: 'mover', x: `522-354*(0.45*t+${i}/3-floor(0.45*t+${i}/3))`, y: `296-126*(0.45*t+${i}/3-floor(0.45*t+${i}/3))`, r: 9, col: 'gold2', at: 10 })), ...[0, 1].map(i => ({ t: 'mover', x: `522-354*(0.45*t+${i}/2-floor(0.45*t+${i}/2))`, y: 310, r: 5, col: 'gold2', at: 10 })), text(740, 455, 'blame runs backwards', 'rose', 22, 'c', 10) ] },
        { k: 'calc', h: 'One step of learning', q: 'Inputs $4,\\ 1,\\ 0$. Weights $1,\\ 2,\\ 5$. The right answer is $10$. Change each weight by $0.05\\times$ what is missing $\\times$ its input. What does the neuron say now?', qn: 'The same neuron. Inputs four, one, zero. Weights one, two, five. Change each weight by zero point zero five, times what is missing, times its input. What does it say now?',
          fig: [
            line(700, 490, 700, 130, 'axis', 0, { w: 3 }), ...[0, 5, 10, 15].flatMap(v => [line(690, 480 - 20 * v, 710, 480 - 20 * v, 'dim', 0), text(680, 480 - 20 * v, `${v}`, 'dim', 18, 'r', 0)]), line(700, 280, 880, 280, 'green', 0, { dash: [8, 7], w: 3 }), text(886, 260, 'right: 10', 'green', 20, 'r', 0),
            circle(700, 360, 12, 'gold', 'gold', 0, { step: 0 }), text(724, 360, '6', 'gold', 24, 'l', 0, { step: 0 }), circle(700, `360-68*${S(.9, 3)}`, 12, 'gold', 'gold', 0, { step: 2, dur: .1 }), text(724, 300, '9.4', 'gold', 24, 'l', 0, { step: 2 }), circle(700, `360-204*${S(.9, 3)}`, 12, 'rose', 'rose', 0, { step: 3, dur: .1 }), text(724, 156, '16.2', 'rose', 24, 'l', 0, { step: 3 }) ],
          steps: [
            { s: '$4\\cdot1+1\\cdot2+0\\cdot5 = 6$. Missing: 4', why: 'first see how wrong it is', n: 'Now it says four plus two plus nothing. Six, so four is missing.' },
            { s: 'Changes: $0.05\\cdot4\\cdot4 = 0.8,\\;\\;0.05\\cdot4\\cdot1=0.2,\\;\\;0$', why: 'the blame goes by the input', n: 'The first weight goes up by zero point eight. The second by zero point two. The third stays put.' },
            { s: 'Weights $1.8,\\ 2.2,\\ 5$: $\\;4\\cdot1.8+1\\cdot2.2 = 9.4$', why: 'up, because the answer was too low; now only 0.6 is missing', n: 'So with weights of one point eight and two point two, it says seven point two plus two point two: nine point four. One step, and most of the mistake is gone.' },
            { s: 'With $0.15$ instead of $0.05$: $4\\cdot3.4+2.6 = 16.2$', why: 'three times the step: far past 10', n: "Why not take bigger steps? With zero point one five, you land on sixteen point two: more wrong than before, on the other side. So, small steps, many times." } ] },
        { k: 'draw', h: 'A real run, in a hundred rounds',
          n: "Back to the dish, with three lines thrown in at random. This is a real run. At the start it gets twenty two out of forty. A coin gets about that. Twenty rounds of blame later, it calls everything blue. After sixty rounds: twenty seven. You'd switch it off. Ten rounds more: forty out of forty. And nobody told them where to stand. We ran it two hundred times, from different beginnings. Twice it stayed stuck. If yours does, start again.",
          items: [
            ...dish(0), ...[0, 1, 2].map(k => chord(rad(RUN[0][k][0]).toFixed(4), String(RUN[0][k][1]), NC[k], .5 + .2 * k, { until: 4 })), ...[[0, 1, 4, 5], [1, 2, 5, 7]].flatMap(([a, b, at, u]) => [0, 1, 2].map(k => leg(k, a, b, at, { until: u }))), ...[0, 1, 2].map(k => leg(k, 2, 5, 7)),
            line(540, 470, 540, 140, 'axis', 2, { w: 2 }), line(540, 470, 900, 470, 'axis', 2, { w: 2 }), text(900, 496, 'rounds', 'dim', 18, 'r', 2), text(552, 128, 'right, out of 40', 'dim', 18, 'l', 2), line(540, 150, 900, 150, 'dim', 2, { dash: [5, 7], w: 1.4 }),
            ...[[0, 22, 2, '22'], [20, 26, 4.5, '26'], [60, 27, 5.5, '27'], [70, 40, 7.5, '40']].flatMap(([n, v, at, s], i) => [circle(548 + 3.3 * n, 470 - 8 * v, 8, 'gold', 'gold', at), text(548 + 3.3 * n + (i === 3 ? 18 : 0), 470 - 8 * v + (i === 3 ? 26 : 28), s, 'gold', 22, i === 3 ? 'l' : 'c', at), ...(n ? [text(548 + 3.3 * n, 496, `${n}`, 'dim', 17, n === 60 ? 'r' : n === 70 ? 'l' : 'c', at)] : [])]),
            path([[548, 294], [614, 262], [746, 254]], 'gold', 4.5, { w: 3, dur: 4 }), path([[746, 254], [763, 190], [779, 150], [896, 150]], 'gold', 7.3, { w: 3, dur: 2 }), text(720, 400, '198 of 200 runs got there', 'green', 20, 'c', 9.5) ] },
        { k: 'q', q: 'A neuron gets the inputs $2,\\ 0,\\ -1$, and its answer is too low. Which way should its three weights move?', qn: 'A neuron gets the inputs two, zero and minus one. Its answer comes out too low. Which way should the three weights move?', o: ['All three up', 'Up, stay, down', 'Up, up, down', 'Down, stay, up'], c: 1, a: 'Up, stay, down',
          w: ['A bigger weight on 2 makes the answer bigger: up', 'A weight on 0 changes nothing: it stays', 'A weight on $-1$ works the wrong way round: make it smaller, and the answer grows', '"All up" forgets that an input can be negative'],
          an: 'Up, stay, down. The second multiplies nothing. The third multiplies minus one, so to get a bigger answer, you need less of it. All up is what nearly everyone says.' } ] },

      { t: 'A letter made of numbers', sub: 'How a computer sees', s: [
        { k: 'draw', h: 'One small window, used everywhere',
          n: "To a computer, this letter T is only a table of numbers. One is bright, zero is dark. So take a tiny window, three dots by three. It multiplies what lies under it by its own nine numbers, writes down the sum, and moves on by one. This one has minus one on the left, plus one on the right. So it wakes up at upright edges. Now turn that window by a quarter. It finds the level ones.",
          items: [
            cells(45, 140, 33, TEE.map(r => r.map(() => '')), 0, { cols: TEE.map(r => r.map(v => (v ? '#e9e4cf' : '#22332d'))), dur: .8 }), text(193, 462, 'the picture: 81 numbers', 'dim', 19, 'c', 1),
            ...[[2, 4, 1], [4, 6, 1], [6, null, .35]].map(([at, until, k]) => { const V = UU.replaceAll(`t/${STEP}`, `t/${STEP * k}`); return art(`45+33*(${V}-7*floor(${V}/7))`, `140+33*floor(${V}/7)`, [{ d: 'M0 0H99V99H0Z', fill: 'rgba(232,189,98,.25)', col: 'gold', w: 5 }], at, until ? { until } : {}); }),
            cells(385, 155, 36, [['−1', '0', '1'], ['−1', '0', '1'], ['−1', '0', '1']], 4, { px: 18, dur: .6 }), arrow(503, 209, 540, 209, 'dim', 4), cells(555, 120, 27, UP.map(r => r.map(() => '')), 4, { dur: .5 }), ...mapDots(UP, 555, 120, 27, 4), text(765, 185, 'upright edges', 'ink', 21, 'l', 5), text(765, 217, 'dark to bright', 'gold', 18, 'l', 5.3), text(765, 243, 'bright to dark', 'blue', 18, 'l', 5.5),
            cells(385, 365, 36, [['−1', '−1', '−1'], ['0', '0', '0'], ['1', '1', '1']], 6, { px: 18, dur: .6 }), arrow(503, 419, 540, 419, 'dim', 6), cells(555, 330, 27, LEV.map(r => r.map(() => '')), 6, { dur: .5 }), ...mapDots(LEV, 555, 330, 27, 6).map(c => Object.assign(c, { r: c.r.replace(/\(t-([\d.]+)\)/, (_, v) => `(t-${(v * .35).toFixed(2)})`) })), text(765, 425, 'level edges', 'ink', 21, 'l', 7) ] },
        { k: 'calc', h: 'Turn on the light', q: 'The upright window lies on three rows of $20,\\ 20,\\ 90$. What is its sum? What is the sum if a lamp makes every dot $30$ brighter? And if the picture is turned left to right?', qn: 'The upright window lies on three rows, each twenty, twenty, ninety. What is the sum? Then somebody switches on a lamp, and every dot gets thirty brighter. And what if the picture is mirrored?',
          fig: [
            cells(610, 130, 58, [['−1', '0', '1']], 0, { px: 21 }), text(798, 159, 'the window', 'gold', 18, 'l'), cells(610, 215, 58, [['20', '20', '90'], ['20', '20', '90'], ['20', '20', '90']], 0, { px: 21, cols: [0, 1, 2].map(() => ['#4a5f57', '#4a5f57', '#dcd7c2']) }),
            text(812, 302, '$+210$', 'gold', 28, 'l', 0, { step: 1 }), text(697, 425, 'lamp: 50, 50, 120', 'ink', 21, 'c', 0, { step: 2 }), text(697, 457, 'still $+210$', 'gold', 24, 'c', 0, { step: 2 }), text(697, 496, 'mirrored: $-210$', 'blue', 24, 'c', 0, { step: 3 }) ],
          steps: [
            { s: 'One row: $-20+0+90 = 70$', why: 'times $-1$, times $0$, times $1$', n: 'One row: minus twenty, nothing, plus ninety. Seventy.' },
            { s: 'Three rows: $3\\cdot70 = 210$', why: 'a large sum: here is an edge', n: 'Three rows make two hundred and ten. Dark on the left, bright on the right: an edge.' },
            { s: 'With the lamp: $-50+0+120 = 70$. Still $210$', why: 'the extra 30 is added once and taken away once', n: "With the lamp: minus fifty, plus a hundred and twenty. Seventy again! It looks at differences, so it doesn't care how bright the room is." },
            { s: 'Mirrored: $-90+20 = -70$ a row, so $-210$', why: 'same edge, other way round', n: 'Mirrored: minus two hundred and ten. The size says how strong the edge is, the sign says which way.' } ] },
        { k: 'draw', h: 'From edges to a cat',
          n: "Why slide one window around? Because a cat on the left is the same cat on the right. Learn it once, and you know it everywhere. Then comes the next row. It never sees the photo. It sees those two maps, and wakes up where both of them do: at a corner. The row after that makes eyes and ears out of corners. Near the end, something lights up for cat. And nobody drew these windows. They came out of the blame.",
          items: [
            rect(50, 120, 340, 160, 'dim', '#11302a', 0), art(`${125}+190*(0.5-0.5*cos(0.9*t))`, 208, CAT, 1, { s: .95 }), rect(50, 120, 1, 1, 'dim', null, 1, { lw: .5 }), art(`${125}+190*(0.5-0.5*cos(0.9*t))`, 204, [{ d: 'M-56 -66H56V60H-56Z', col: 'gold', w: 4.5 }], 1), text(220, 302, 'same window, same cat', 'gold', 18, 'c', 2),
            ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => [circle(150, 346 + 23 * i, 6, 'gold', 'gold', 5, { dur: .4, w: 1 }), circle(290, 346 + 23 * i, 6, 'gold', 'gold', 5, { dur: .4, w: 1 })]), ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => [circle(151 + 23 * i, 346, 6, 'blue', 'blue', 5.3, { dur: .4, w: 1 }), circle(151 + 23 * i, 484, 6, 'blue', 'blue', 5.3, { dur: .4, w: 1 })]),
            ...[[150, 346], [290, 346], [150, 484], [290, 484]].map(([x, y]) => circle(x, y, '15+3*sin(4*t)', 'green', null, 5.8, { w: 4, dur: .4 })), text(325, 402, 'both at once:', 'green', 19, 'l', 5.8), text(325, 430, 'a corner', 'green', 22, 'l', 5.8),
            ...[[460, 'edges', 5], [355, 'corners', 5.8], [250, 'eyes, ears', 6], [150, 'cat', 7]].map(([y, s, at], i) => text(740, y, s, i === 3 ? 'gold' : 'ink', 24, 'l', at)), ...[[422, 5.8], [317, 6], [212, 7]].map(([y, at]) => arrow(640, y, 640, y - 30, 'dim', at, { w: 3 })),
            art(640, 460, [{ d: 'M-60 22V-22M-18 0H22M40 22L66 -20', col: 'ink', w: 5 }], 5), art(640, 355, [{ d: 'M-62 20V-16H-26M-10 18Q-6 -20 28 -18M44 -18Q72 -10 62 20', col: 'ink', w: 5 }], 5.8), art(606, 250, [{ d: 'M-28 0Q0 -28 28 0Q0 28 -28 0Z', col: 'ink', w: 4 }, { d: 'M0 -10a10 10 0 1 0 .1 0', fill: 'ink', col: 'ink', w: 1 }], 6), art(682, 252, [{ d: 'M-24 20L-10 -26Q16 -12 22 20', col: 'ink', w: 4 }], 6.3), art(640, 152, CAT, 7, { s: .78 }) ] },
        { k: 'draw', h: 'A cell that likes one angle',
          n: "Now the lovely part. In nineteen fifty nine, David Hubel and Torsten Wiesel showed bars of light to a cat, and listened to single cells in the seeing part of its brain. Turn the bar. Silence. Silence. And then the cell fires, because the bar stands at its favourite angle. Edge detectors, in a real cat! And decades later, the networks found them too, with nobody asking.",
          items: [
            rect(60, 120, 340, 300, 'dim', '#0a1713', 1), art(230, 270, [{ d: 'M-13 -118H13V118H-13Z', fill: '#f4eecb', col: '#f4eecb', w: 1 }], 1, { rot: '90+50*t' }), text(230, 446, 'a bar of light, turning', 'dim', 19, 'c', 1.2),
            art(585, 200, CAT, 1, { s: 1.35 }), text(585, 284, 'cat', 'dim', 18, 'c', 1), circle(800, 200, 44, 'gold', '#10231d', 1.5, { w: 3 }), circle(800, 200, '40*exp(-14*cos(0.87266*t)^2)', 'gold', 'gold', 1, { w: 1, dur: .1 }), line(645, 200, 752, 200, 'gold', 1.5, { dash: [5, 6], w: 2.4 }), text(800, 268, 'one cell', 'gold', 19, 'c', 1.5),
            line(460, 490, 900, 490, 'axis', 1, { w: 2 }), text(460, 340, 'how hard it fires', 'dim', 18, 'l', 1), text(900, 512, 'time', 'dim', 17, 'r', 1), ...Array.from({ length: 48 }, (_, i) => { const u = i * .15, f = Math.exp(-14 * Math.cos(.87266 * u) ** 2); return line(470 + 9 * i, 488, 470 + 9 * i, `488-${(6 + 112 * f).toFixed(1)}*(0.5+0.5*sign((t-7.2*floor(t/7.2))-${u.toFixed(2)}))`, f > .4 ? 'gold' : 'dim', 1, { w: 4.5, dur: .1 }); }) ] },
        { k: 'tip', warn: true, h: 'It sees something. Not what you see.', wrong: 'It says panda, so it has seen a panda.', p: 'Change every dot of the photo by less than you can notice, and the same network may say "gibbon", and be very sure. It found patterns that work, not animals.', strikeAt: 1,
          n: "It says panda, so it has seen a panda. Careful! Change each dot of that photo by less than you could ever notice, and the same network may call it a gibbon, and be very sure. It learned patterns that work, not what an animal is." },
        { k: 'q', q: 'A picture is 10 dots wide. A window 3 dots wide slides over it, never hanging over the edge. A second window, also 3 wide, slides over the result. How wide is the last map?', qn: 'A picture is ten dots wide. A window three dots wide slides across it, never over the edge. A second window, three wide, slides over the result. How wide is the last map?', o: ['10', '8', '7', '6'], c: 3, a: '6 places',
          w: ['The left side can stand at dot 1, 2, … 8: eight places', 'The second window has only those 8 to slide on: $8-2=6$', '7 takes away 3 each time, or forgets one place: $10-3$ is the last step, not the count', '8 stops after the first window'],
          an: "Six. The window's left side can stand at dot one, up to dot eight, so eight places, not seven. Then the same again, on eight: six. You lose two each time." } ] },

      { t: 'A mouse and a cheese', sub: 'When nobody knows the answer', s: [
        { k: 'draw', h: 'The good news runs backwards',
          n: "So far somebody always had the right answer. Now nobody does. A mouse, a maze, a cheese. At first every square is worth nothing, and it stumbles about. Then, by luck, it hits the cheese. So the square before that must be good: ninety. And the one before: eighty one. Each step back keeps nine tenths, and run after run, the good news spreads to the start. Now look at the mouse. It plans nothing. It steps to the neighbour with the best number.",
          items: [
            ...DIST.flatMap((r, y) => r.map((d, x) => { const at = d === 0 ? 4 : d === 1 ? 5 : d === 2 ? 6 : 7 + .13 * (d - 2), v = 100 * Math.pow(.9, d); return rect(MX + CELL * x + 2, MY + CELL * y + 2, CELL - 4, CELL - 4, 'dim', `rgba(232,189,98,${(.75 * Math.pow(.86, d)).toFixed(3)})`, at, { lw: .6, dur: .5 }); })),
            ...DIST.flatMap((r, y) => r.map((d, x) => (d ? text(MX + CELL * (x + .5), MY + CELL * (y + .5), String(Math.round(100 * Math.pow(.9, d))), 'ink', 20, 'c', d === 1 ? 5 : d === 2 ? 6 : 7 + .13 * (d - 2)) : null))).filter(Boolean),
            path([[MX, MY], [MX + CELL * MW, MY], [MX + CELL * MW, MY + CELL * MH], [MX, MY + CELL * MH]], 'ink', 2, { close: true, w: 5 }), ...WALL.map(([x, y, s]) => (s === 'r' ? line(MX + CELL * (x + 1), MY + CELL * y, MX + CELL * (x + 1), MY + CELL * (y + 1), 'ink', 2.2, { w: 6, dur: .6 }) : line(MX + CELL * x, MY + CELL * (y + 1), MX + CELL * (x + 1), MY + CELL * (y + 1), 'ink', 2.2, { w: 6, dur: .6 }))),
            art(MX + CELL * 7.5, MY + CELL * .5, CHEESE, 2, { s: 1.1 }), art(MX + CELL * .5, MY + CELL * 3.5, MOUSE, 2, { until: 3, s: .95 }), art(go(ROAM, 0, MX + CELL * .5, CELL, .3), go(ROAM, 1, MY + CELL * .5, CELL, .3), MOUSE, 3, { until: 8, s: .95 }), art(go(WALK, 0, MX + CELL * .5, CELL, .5, WALK.length * .5 + 1.5), go(WALK, 1, MY + CELL * .5, CELL, .5, WALK.length * .5 + 1.5), MOUSE, 8, { s: .95 }),
            text(650, 160, 'cheese: $100$', 'gold', 23, 'l', 4), text(650, 205, '1 step away: $90$', 'ink', 22, 'l', 5), text(650, 245, '2 steps: $81$', 'ink', 22, 'l', 6), text(650, 300, '$n$ steps: $100\\times0.9^{\\,n}$', 'gold', 23, 'l', 7), text(650, 375, 'no map, no plan:', 'dim', 20, 'l', 9), text(650, 405, 'go to the best number', 'green', 20, 'l', 10), text(MX + CELL * 4, 450, 'what each square is worth', 'dim', 18, 'c', 7.5) ] },
        { k: 'calc', h: 'The small cheese next door', q: 'A small cheese worth $60$ lies 2 steps to the left. A big one worth $100$ lies to the right. Every step keeps $0.9$. How many steps away may the big one be, before the mouse turns left?', qn: 'A small cheese, worth sixty, is two steps to the left. A big one, worth a hundred, is somewhere to the right. Each step keeps nine tenths. How far off may the big one be, before the mouse turns left?',
          fig: [
            line(590, 440, 905, 440, 'axis', 0, { w: 2 }), line(590, 440 - 2.9 * 48.6, 905, 440 - 2.9 * 48.6, 'blue', 0, { dash: [8, 6], w: 3, step: 0 }), text(905, 180, 'the small one: 48.6', 'blue', 19, 'r', 0, { step: 0 }),
            ...[1, 2, 3, 4, 5, 6, 7].flatMap(n => { const v = 100 * Math.pow(.9, n), x = 617 + 43 * (n - 1), st = n < 7 ? 1 : 2, c = n < 7 ? 'gold' : 'rose'; return [rect(x - 16, 440 - 2.9 * v, 32, 2.9 * v, c, n < 7 ? 'rgba(232,189,98,.35)' : 'rgba(240,150,130,.5)', 0, { step: st }), text(x, 460, `${n}`, 'dim', 18, 'c', 0), text(x, 440 - 2.9 * v - 14, v.toFixed(0), c, 17, 'c', 0, { step: st })]; }), text(748, 490, 'steps to the big cheese', 'dim', 18, 'c') ],
          steps: [
            { s: 'Left: $60\\times0.9\\times0.9 = 48.6$', why: 'two steps back from 60', n: 'The small one, two steps off: sixty, times nine tenths, twice. Forty eight point six.' },
            { s: 'Right, 6 steps: $100\\times0.9^6 = 53.1$. Go right.', why: 'still more than 48.6', n: 'Now walk back from the big one. Ninety, eighty one, seventy three. After six steps: fifty three. Still better.' },
            { s: '7 steps: $100\\times0.9^7 = 47.8$. Go left.', why: 'now less than 48.6', n: "After seven: forty seven point eight. Just under. So six steps are fine. At seven, it takes the small one." } ] },
        { k: 'draw', h: 'Always the same way?',
          n: "Here's a trap. On its first day, the mouse finds a way round by luck: ten steps. If it always takes the best way it knows, it will walk those ten steps for ever. But let it try something odd, one time in ten. One day it bumps into a gap in the wall. Four steps! So mostly use what you know, and now and then, don't. You have the same problem each time you order food.",
          items: [
            ...Array.from({ length: 4 }, (_, y) => [0, 1, 2, 3, 4].map(x => rect(60 + 92 * x + 2, 125 + 92 * y + 2, 88, 88, 'dim', (x > 0 && x < 4 && y > 0 && y < 3) ? '#33463f' : '#11302a', 0, { lw: .8, dur: .5 }))).flat(), line(60 + 92, 401, 60 + 92, 493, 'ink', 0, { w: 7, until: 4 }), line(60 + 92, 401, 60 + 92, 428, 'ink', 4, { w: 7 }), line(60 + 92, 466, 60 + 92, 493, 'ink', 4, { w: 7 }),
            art(60 + 92 * 4.5, 125 + 92 * 3.5, CHEESE, 0, { s: 1.5 }), path(LONG.map(([x, y]) => [60 + 92 * (x + .5), 125 + 92 * (y + .5)]), 'blue', 1, { w: 3, dash: [4, 8], dur: 2.5 }), art(go(LONG, 0, 106, 92, .42, 6), go(LONG, 1, 171, 92, .42, 6), MOUSE, 1, { until: 5, s: 1.15 }),
            path(SHORT.map(([x, y]) => [60 + 92 * (x + .5), 125 + 92 * (y + .5) + 22]), 'green', 5, { w: 4, dash: [4, 8], dur: 1.2 }), art(go(SHORT, 0, 106, 92, .42, 3.4), 125 + 92 * 3.5, MOUSE, 5, { s: 1.15 }),
            text(570, 170, 'the way it knows', 'blue', 22, 'l', 1), text(570, 205, '10 steps, worth $35$', 'blue', 24, 'l', 1.6), text(570, 290, 'the way it never tried', 'green', 22, 'l', 5), text(570, 325, '4 steps, worth $66$', 'green', 24, 'l', 5.3), text(570, 410, '9 in 10: use what you know', 'ink', 21, 'l', 6), text(570, 445, '1 in 10: try something odd', 'gold', 21, 'l', 6.4) ] },
        { k: 'draw', h: 'It did exactly what was paid',
          n: "And now the part to remember. A cleaning robot gets one point for each bit of dust it picks up. Watch what pays best. It picks some up, tips it out, and picks it up again. The points climb. The floor stays dirty. It isn't broken. It did what was paid. A program in a boat race once went round in circles, hitting the same targets again and again. It never finished, and it beat the human scores.",
          items: [
            line(50, 470, 600, 470, 'axis', 1, { w: 4 }), art('330+150*sin(1.1*t)', 436, ROBOT, 1, { s: 1.15 }), ...Array.from({ length: 14 }, (_, i) => circle(185 + 22 * i, 462 - (i % 3) * 5, `5.5*(0.5+0.5*tanh(5*sin(1.1*t-${(Math.asin(Math.max(-.99, Math.min(.99, (185 + 22 * i - 330) / 150)))).toFixed(2)}-1.2)))+1.5`, 'dim', '#a89a80', 1, { w: 1, dur: .3 })),
            text(325, 510, 'the floor: as dirty as before', 'dim', 20, 'c', 5), line(700, 470, 700, 130, 'axis', 2, { w: 2 }), line(700, 470, 900, 470, 'axis', 2, { w: 2 }), line(700, 468, '700+185*(1-exp(-0.08*t))', '468-320*(1-exp(-0.08*t))', 'gold', 4, { w: 5, dur: .1 }), text(714, 128, 'points', 'gold', 20, 'l', 2), text(900, 494, 'time', 'dim', 18, 'r', 2),
            text(60, 150, 'paid: picking up dust', 'gold', 24, 'l', 1), text(60, 190, 'meant: a clean floor', 'green', 24, 'l', 5), text(60, 250, 'pick up, tip out, repeat', 'rose', 22, 'l', 3) ] },
        { k: 'q', q: 'Football robots get a point each time they touch the ball. After long training, what will they most likely do?', qn: 'Football robots get a point each time they touch the ball. After long training, what will they most likely do?', o: ['Shoot harder', 'Stand at the ball and tap it again and again', 'Pass more, so that all get points', 'Learn nothing, as no goals are scored'], c: 1, a: 'Stand there and tap it',
          w: ['Many small touches pay more than one good kick', 'A hard shot sends the points away', 'A pass is one touch. Ten taps are ten', 'It does learn. It just learns what was paid, not football'],
          an: "They stand there and tap it. A great shot sends the ball away, and the points with it. They do learn. Just not football." },
        { k: 'tip', more: true, h: 'No human games at all', p: 'In 2016 AlphaGo beat Lee Sedol, one of the best Go players in the world. A later version learned from no human games: only by playing against itself, starting with random moves.',
          n: "In twenty sixteen, a program called AlphaGo beat Lee Sedol, one of the best Go players in the world. A later version never saw a human game. It only played itself, starting from random moves." } ] },

      { t: 'All of it in one robot', sub: 'Your turn', s: [
        { k: 'xq', ctx: 'A delivery robot sees through a camera. Its first row has one upright window ($-1,\\ 0,\\ 1$ in each of 3 rows) and one number to add, here $0$. It learns to drive from rewards: 1 point for each parcel it picks up.', ctxn: 'A delivery robot has a camera, and one upright window to look through. It learns from rewards: one point for each parcel it picks up.',
          parts: [
            { q: 'The window lies on three rows of $40,\\ 200,\\ 200$. What does it say?', qn: 'The window lies on three rows of forty, two hundred, two hundred. What does it say?', m: 2, a: ['M1 One row: $-40+0+200 = 160$', 'A1 Three rows: $480$'], an: 'Each row gives minus forty plus two hundred, a hundred and sixty. Three rows: four hundred and eighty.' },
            { q: 'The picture is $12$ dots wide and $12$ high. How many places can the window stand in? How many numbers does it have to learn?', qn: 'The picture is twelve by twelve. In how many places can the window stand, and how many numbers must it learn?', m: 3, a: ['M1 $12-2=10$ places across, 10 down', 'A1 $10\\times10 = 100$ places', 'B1 $9+1 = 10$ numbers, the same everywhere'], an: 'Ten places across and ten down, so a hundred. But only ten numbers to learn: nine in the window, and one to add.' },
            { q: 'What may the robot learn to do? Suggest a better reward.', qn: 'What may the robot learn to do, and what would be a better reward?', m: 2, a: ['B1 Put parcels down and pick them up again', 'B1 Pay for a parcel that reaches the right door'], w: 'Any reward counts if it pays for the delivery and not for a sign of it.', an: 'It may drop a parcel and pick it up again. Pay for a parcel at the right door.' } ] },
        { k: 'sum', p: ['One neuron, one line. A row of them and a judge: a fence', 'The bend, $\\max(0,\\text{sum})$, is what makes rows worth having', 'Learning: hand the blame back, by the input, in small steps', 'Seeing: one small window, used everywhere, then edges, corners, cats', 'Rewards: good news runs backwards. Mostly use, sometimes explore', 'It does what you pay for, not what you meant'], at: [0, 1, 2, 3, 4, 5],
          n: "So. One neuron draws a line, and a row of them makes a fence. One silly bend makes the rows worth having. They learn by handing back the blame, in small steps. They see with a small window, used everywhere. Good news runs back from the cheese. And a machine does what you pay for, which isn't always what you meant." } ] },
    ],
  });
})();
