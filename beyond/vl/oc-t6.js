// Organic Chemistry, topic 6: orbitals that decide, and metals that help (one long lesson, FORMAT.md section 7).
// Colours: wave up gold, wave down blue, bonds that form green, heat and clashes rose, light and bromine violet, second ring lime.
(function () {
  'use strict';
  const PI = Math.PI, min = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`;
  const text = (x, y, s, col, px, al, at, more) => Object.assign({ t: 'text', x, y, s, col, px: px || 19, al: al || 'c', at }, more || {});
  const art = (x, y, paths, at, more) => Object.assign({ t: 'art', x, y, paths, at }, more || {});
  const line = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, more || {});
  const arrow = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, more || {});

  // a p orbital: one lobe up, one down; sign 1 is gold on top
  const UP = 'M0 0C-20 -14 -17 -42 0 -42C17 -42 20 -14 0 0Z', DOWN = 'M0 0C-20 14 -17 42 0 42C17 42 20 14 0 0Z';
  const lobes = s => [{ d: UP, fill: s > 0 ? 'gold' : 'blue' }, { d: DOWN, fill: s > 0 ? 'blue' : 'gold' }];
  const orb = (x, y, s, at, k, more) => art(x, y, lobes(s), at, Object.assign({ s: k || 1.25 }, more || {}));

  // the four waves of butadiene, plucked and then settling; carbons 1 to 4 stand at 210, 310, 410, 510
  const PLUCK = '(cos(2.2*t)*exp(-0.22*t)+1-exp(-0.22*t))', rowY = j => 570 - 105 * j;
  const wave = (j, at) => [...Array.from({ length: 25 }, (_, i) => { const a = Math.sin(j * PI * i / 25), b = Math.sin(j * PI * (i + 1) / 25), y = rowY(j); return { t: 'line', x1: 110 + 20 * i, x2: 130 + 20 * i, y1: `${y}-${(40 * a).toFixed(2)}*${PLUCK}`, y2: `${y}-${(40 * b).toFixed(2)}*${PLUCK}`, col: 'ink', w: 2.2, at, dur: .2 }; }),
    ...[1, 2, 3, 4].map(r => art(110 + 100 * r, rowY(j), lobes(1), at, { s: `${Math.sin(j * r * PI / 5).toFixed(4)}*${PLUCK}` }))];
  const level = (j, at) => [line(660, rowY(j), 780, rowY(j), 'ink', at, { w: 3 }), text(800, rowY(j), ['', '$\\alpha+1.618\\beta$', '$\\alpha+0.618\\beta$', '$\\alpha-0.618\\beta$', '$\\alpha-1.618\\beta$'][j], 'dim', 17, 'l', at)];
  const pair = (x, y, at) => [arrow(x - 12, y + 18, x - 12, y - 18, 'lime', at, { w: 2.6, hs: 9 }), arrow(x + 12, y - 18, x + 12, y + 18, 'lime', at, { w: 2.6, hs: 9 })];

  // the end of a chain seen end on: its p orbital, its methyl (out: to the left) and its hydrogen; side -1 left, 1 right
  const end = (x, y, side, sign, meOut, turn, at, more) => { const m = side * (meOut ? 1 : -1); return art(x, y, [{ d: `M0 0H${m * 50}`, col: 'green', w: 5 }, { d: `M${m * 50 - 10} 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0`, fill: 'green', col: 'green' }, { d: `M0 0H${-m * 38}`, col: 'dim', w: 3 }, ...lobes(sign)], at, Object.assign({ s: 1.3, rot: turn }, more || {})); };
  const TURN = `(45*(1-cos(pi*${min('t', '3')}/3)))`;

  // flat molecules
  const HEXR = (cx, cy, r) => [-90, -30, 30, 90, 150, 210].map(a => [cx + r * Math.cos(a * PI / 180), cy + r * Math.sin(a * PI / 180)]);
  const H = HEXR(230, 320, 105);   // 0 top, 1 and 2 right, 3 bottom, 4 and 5 left
  const bond = (a, b, col, at, more) => line(a[0], a[1], b[0], b[1], col, at, Object.assign({ w: 4 }, more || {}));
  const inner = (a, b, c, d) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = Math.hypot(c[0] - mx, c[1] - my), ux = (c[0] - mx) / L * d, uy = (c[1] - my) / L * d, t = .14; return [[a[0] + (b[0] - a[0]) * t + ux, a[1] + (b[1] - a[1]) * t + uy], [b[0] + (a[0] - b[0]) * t + ux, b[1] + (a[1] - b[1]) * t + uy]]; };
  const dbl = (a, b, at, more) => { const i = inner(a, b, [230, 320], 13); return bond(i[0], i[1], 'ink', at, more); };
  const SLIDE = '(95*exp(-1.1*t))';

  // pieces of the palladium cycle
  const disc = r => `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0`;
  const hexd = (x, y, r) => 'M' + HEXR(x, y, r).map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
  const ring = (x, y, col) => [{ d: hexd(x, y, 26), col, w: 3.6, fill: '#11302a' }, { d: `M${x - 14} ${y}a14 14 0 1 0 28 0a14 14 0 1 0 -28 0`, col, w: 2.2 }];
  const ball = (x, y, r, col) => ({ d: `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, fill: col, col });
  const BR = (x, y) => [ball(x, y, 17, 'violet'), { d: `M${x - 9} ${y + 7}V${y - 7}h5a3.4 3.4 0 0 1 0 6.8h-5m5 0a3.6 3.6 0 0 1 0 7.2h-5M${x + 5} ${y + 7}v-9m0 3a4 4 0 0 1 5 -3`, col: '#0a1914', w: 2.2 }];
  const BO = (x, y) => [ball(x, y, 17, 'rose'), { d: `M${x - 5} ${y + 7}V${y - 7}h5a3.4 3.4 0 0 1 0 6.8h-5m5 0a3.6 3.6 0 0 1 0 7.2h-5`, col: '#0a1914', w: 2.2 }];
  const PD = [{ d: 'M0 0V-46M0 0H-46', col: 'dim', w: 3 }, ball(0, -48, 9, 'dim'), ball(-48, 0, 9, 'dim'), ball(0, 0, 24, '#d9dfd2'), { d: 'M-13 9V-9H-7a5 5 0 0 1 0 10H-13M12 -10V9M12 4A5.4 5.4 0 1 0 12 4.2', col: '#0a1914', w: 3 }];
  const stick = (x, y) => ({ d: `M0 0L${x} ${y}`, col: 'ink', w: 4 });
  const E = '(1-exp(-1.5*t))', go = (a, b) => `${a}+${b - a}*${E}`;
  const arc = (a0, a1) => Array.from({ length: 25 }, (_, i) => { const a = (a0 + (a1 - a0) * i / 24) * PI / 180; return [480 + 150 * Math.cos(a), 330 + 150 * Math.sin(a)]; });
  const tip = a => { const q = a * PI / 180, p = (a - 5) * PI / 180; return [480 + 150 * Math.cos(p), 330 + 150 * Math.sin(p), 480 + 150 * Math.cos(q), 330 + 150 * Math.sin(q)]; };
  const sweep = (a0, a1, at) => { const q = tip(a1); return [{ t: 'path', pts: arc(a0, a1), col: 'dim', w: 3, at }, arrow(q[0], q[1], q[2], q[3], 'dim', at + .3, { w: 3 })]; };

  const METAL = (x, y) => [ball(x, y, 22, '#d9dfd2'), { d: `M${x - 9} ${y + 8}V${y - 8}L${x} ${y + 3}L${x + 9} ${y - 8}V${y + 8}`, col: '#0a1914', w: 3 }];
  // looking along a carbon carbon bond: the front carbon (palladium, R, hydrogen) and the back one (hydrogen, ring, hydrogen)
  const HY = (x, y) => [ball(x, y, 13, 'ink'), { d: `M${x - 5} ${y - 6}V${y + 6}M${x + 5} ${y - 6}V${y + 6}M${x - 5} ${y}H${x + 5}`, col: '#0a1914', w: 2.2 }];
  const FRONT = [{ d: 'M0 0V-122M0 0L96 56M0 0L-96 56', col: 'ink', w: 5 }, ball(0, -126, 24, '#d9dfd2'), { d: 'M-13 -117V-135H-7a5 5 0 0 1 0 10H-13M12 -136V-117M12 -122A5.4 5.4 0 1 0 12 -121.8', col: '#0a1914', w: 3 }, ball(100, 58, 17, 'lime'), { d: 'M95 66V51h6a4 4 0 0 1 0 8h-6M101 59L107 66', col: '#0a1914', w: 2.4 }, ...HY(-96, 56)];
  const BACK = [{ d: 'M0 -34V-150M29 17L128 74M-29 17L-122 70', col: 'dim', w: 5 }, ...HY(0, -156), ...HY(134, 77), ...ring(-138, 80, 'gold')];

  // stacked thymines, seen nearly edge on
  const plate = (y, at) => art(430, y, [{ d: 'M-150 0L-70 -38H60L120 0L40 40H-90Z', fill: 'rgba(240,244,232,.1)', col: 'ink', w: 3 }, { d: 'M120 0L40 40', col: 'gold', w: 6 }, { d: 'M100 -3L34 29', col: 'gold', w: 4 }], at);

  BVL.add('oc-t6', {
    title: 'Orbitals that decide, and metals that help',
    intro: 'Why some rings close only in the dark and others only in the light, how to predict it by counting, and how one palladium atom joins fifty thousand pairs of molecules that would never join alone.',
    chapters: [
      { t: 'A reaction that waits for the light', sub: 'What sunburn does to DNA', s: [
        { k: 'draw', h: 'Two letters welded together',
          n: "These are two letters of your DNA, both thymine, stacked like plates. Each has a carbon carbon double bond at its edge. In the dark nothing happens, even at two hundred degrees. Now one photon of ultraviolet. Two new bonds shut, and the letters are welded by a ring of four carbons. No reagent and no catalyst. Only the light was new.",
          items: [
            plate(210, 0), plate(385, 0), { t: 'path', pts: [[280, 210], [215, 235], [200, 297], [215, 360], [280, 385]], col: 'dim', w: 5, at: 0 }, text(188, 297, 'backbone', 'dim', 18, 'r', 0), text(430, 145, 'thymine', 'ink', 19, 'c', 0), text(430, 455, 'thymine', 'ink', 19, 'c', 0),
            text(575, 188, '$\\mathrm{C{=}C}$', 'gold', 21, 'l', 1), text(575, 375, '$\\mathrm{C{=}C}$', 'gold', 21, 'l', 1),
            text(610, 455, 'dark, $200^{\\circ}\\mathrm{C}$: nothing', 'rose', 20, 'l', 2),
            art('860-300*(1-exp(-1.2*t))', 290, [{ d: 'M0 0q10 -18 20 0t20 0t20 0t20 0t20 0', col: 'violet', w: 4.5 }], 3), text(770, 245, 'ultraviolet', 'violet', 21, 'c', 3),
            line(550, 212, 550, 383, 'green', 4, { w: 6 }), line(472, 252, 472, 423, 'green', 4, { w: 6 }), text(610, 492, 'light: a ring of four', 'green', 20, 'l', 4) ] },
        { k: 'pts', h: 'By the end you can', p: ['Say whether a ring reaction needs heat or light, by counting electrons', 'Predict which way the ends of a chain turn', 'Follow a palladium atom round its cycle', 'Work out how little metal is enough'], at: [0, .5, 1.5, 2],
          n: "What decides it is the shape of a wave. We'll learn to see that wave. Then we'll meet the other way to push two carbons together: hire a metal." } ] },

      { t: 'All at once, round a ring', sub: 'Reactions with nothing in between', s: [
        { k: 'draw', h: 'Six electrons go round',
          n: "Start with a reaction that does like heat. On the left, butadiene, with two double bonds. Ethene slides in, with one. Now six electrons shift round the ring, and every bond changes at the same moment. Two new single bonds appear, and one double bond is left, where there wasn't one. On an energy graph that's one hill, with no valley on top. So there's nothing to trap halfway.",
          items: [
            bond(H[3], H[4], 'ink', 1), bond(H[4], H[5], 'ink', 1), bond(H[5], H[0], 'ink', 1), dbl(H[3], H[4], 1, { until: 4 }), dbl(H[5], H[0], 1, { until: 4 }), text(85, 320, 'diene', 'ink', 19, 'c', 1),
            { t: 'line', x1: `${H[1][0]}+${SLIDE}`, y1: H[1][1], x2: `${H[2][0]}+${SLIDE}`, y2: H[2][1], col: 'ink', w: 4, at: 2 }, { t: 'line', x1: `${H[1][0] - 13}+${SLIDE}`, y1: H[1][1] + 15, x2: `${H[2][0] - 13}+${SLIDE}`, y2: H[2][1] - 15, col: 'ink', w: 4, at: 2, until: 4 }, text(375, 320, 'ethene', 'ink', 19, 'l', 2),
            { t: 'flow', pts: H, close: true, n: 6, speed: 60, col: 'lime', r: 7, at: 3 }, text(230, 478, 'six electrons, one ring', 'lime', 20, 'c', 3),
            bond(H[0], H[1], 'green', 4, { w: 5 }), bond(H[2], H[3], 'green', 4, { w: 5 }), dbl(H[4], H[5], 4),
            { t: 'graph', x: 570, y: 175, w: 320, h: 260, xr: [0, 10], yr: [0, 10], fns: [{ f: '4.2-1.6*(1+tanh(1.1*(x-5)))+4.6*exp(-((x-4.6)^2)/2.2)', col: 'rose' }], at: 5, dur: 2, trace: { f: 0, x: '5-5*cos(0.8*t)' } }, text(590, 150, 'energy', 'dim', 17, 'l', 5), text(890, 462, 'progress', 'dim', 17, 'r', 5), text(735, 495, 'one hill: no intermediate', 'rose', 20, 'c', 6) ] },
        { k: 'def', term: 'Pericyclic reaction', text: 'Bonds are made and broken together, round a single ring of atoms, in one step. No ion, no radical, no intermediate. This one, a diene plus an alkene, is the Diels-Alder reaction.',
          n: 'Reactions like this are called pericyclic. Bonds made and broken together, round one ring of atoms, in one step. This one is the Diels-Alder reaction. To predict any of them, count the electrons that move.' },
        { k: 'q', q: 'Cyclopentadiene, which has two double bonds, joins a second molecule of itself in a Diels-Alder reaction. How many electrons move round the ring?', qn: 'Cyclopentadiene has two double bonds. It joins a second molecule of itself in a Diels-Alder reaction. How many electrons move round the ring?',
          o: ['4', '6', '8', '10'], c: 1, a: '6: four from one molecule, two from the other',
          w: ['One molecule is the diene: two double bonds, 4 electrons', 'The other lends only one of its double bonds: 2 electrons', '8 counts all four double bonds, but one is only watching', '4 forgets the partner; 10 adds a sigma bond that stays as it is'],
          an: 'Six. One molecule is the diene and gives four. The other lends one double bond: two. Eight counts a double bond that is only watching. Count what moves, not what is there.' },
        { k: 'draw', h: 'A bottle that will not keep still',
          n: "That really happens, in the bottle, at room temperature. Two molecules must meet, so the rate falls as they run out. Half is gone in three point nine hours. A day later, about a seventh is left. To get it back, heat the dimer to a hundred and eighty degrees. The same six electrons run backwards, and the two halves distil off.",
          items: [
            { t: 'graph', x: 110, y: 135, w: 560, h: 330, xr: [0, 24], yr: [0, 1.05], xt: [[3.86, '3.9'], [12, '12'], [24, '24']], yt: [[0.5, '½'], [1, '1']], fns: [{ f: '1/(1+x/3.858)', col: 'gold' }], at: 0, dur: 2.5, trace: { f: 0, x: '12-12*cos(0.45*t)' } },
            text(125, 118, 'fraction still monomer', 'gold', 18, 'l', 0), text(670, 500, 'hours on the bench', 'dim', 18, 'r', 0), line(200, 308, 110, 308, 'rose', 2, { dash: [6, 6], w: 2 }), line(200, 308, 200, 465, 'rose', 2, { dash: [6, 6], w: 2 }), text(215, 285, 'half gone: 3.9 h', 'rose', 19, 'l', 2), text(655, 385, '$\\tfrac17$ left', 'gold', 19, 'r', 3),
            art(800, 200, [{ d: 'M-22 -60H22V-34L44 0V110H-44V0L-22 -34Z', col: 'ink', w: 3 }, { d: 'M-41 25H41V107H-41Z', fill: 'rgba(232,189,98,.55)' }], 0), text(800, 342, 'sold as the dimer', 'dim', 18, 'c', 3), arrow(725, 420, 875, 420, 'rose', 4), text(800, 393, '$180^{\\circ}\\mathrm{C}$', 'rose', 20, 'c', 4), text(800, 455, 'back in two halves', 'green', 19, 'c', 5) ] } ] },

      { t: 'The rule is in the wave', sub: 'Which ends match', s: [
        { k: 'draw', h: 'Four carbons, four waves',
          n: "Here's the wave. The four pi electrons of butadiene live on a chain of four carbons, like notes on a string. The lowest note has one hump. The next has two, then three, then four. At each carbon, gold means the wave is up on top, and blue means down. Two electrons fit in each, so the lowest two are full. The highest full one is called the HOMO. Look at its ends. They're opposite.",
          items: [
            ...[110, 610].map(x => line(x, 130, x, 490, 'dim', 1, { w: 2, dash: [3, 7] })), ...wave(1, 2), ...wave(2, 3), ...wave(3, 3.3), ...wave(4, 3.6), ...[1, 2, 3, 4].flatMap(j => level(j, 2 + [0, 0, 1, 1.3, 1.6][j])),
            ...pair(720, rowY(1), 5), ...pair(720, rowY(2), 5), text(800, rowY(2) + 30, 'HOMO', 'gold', 22, 'l', 6), text(800, rowY(3) + 30, 'LUMO', 'blue', 22, 'l', 6), { t: 'hl', x: 182, y: rowY(2) - 48, w: 56, h: 96, at: 7 }, { t: 'hl', x: 482, y: rowY(2) - 48, w: 56, h: 96, at: 7 } ] },
        { k: 'draw', h: 'Where the two molecules meet',
          n: "Now bring up ethene from below. Its empty wave, the LUMO, also has opposite ends. The full wave of one pours into the empty wave of the other, and a bond forms where like meets like. On the left, blue meets blue. On the right, gold meets gold. Both ends bond at once, so the ring can close in one step. This is why Diels-Alder reactions run on nothing but warmth.",
          items: [
            { t: 'path', pts: [[330, 250], [410, 175], [570, 175], [650, 250]], col: 'ink', w: 4, at: 0 }, orb(410, 175, 1, 0, 1.05), orb(570, 175, -1, 0, 1.05), orb(330, 250, 1, 0, 1.35), orb(650, 250, -1, 0, 1.35), text(215, 215, 'butadiene', 'ink', 20, 'c', 0), text(215, 243, 'HOMO, full', 'dim', 18, 'c', 0),
            { t: 'line', x1: 330, x2: 650, y1: '400+70*exp(-1*t)', y2: '400+70*exp(-1*t)', col: 'ink', w: 4, at: 0 }, orb(330, '400+70*exp(-1*t)', -1, 0, 1.35), orb(650, '400+70*exp(-1*t)', 1, 0, 1.35), text(215, 385, 'ethene', 'ink', 20, 'c', 0.3), text(215, 413, 'LUMO, empty', 'dim', 18, 'c', 1),
            line(330, 308, 330, 342, 'green', 3, { w: 7 }), text(352, 312, 'blue on blue', 'green', 19, 'l', 3), line(650, 308, 650, 342, 'green', 4, { w: 7 }), text(630, 340, 'gold on gold', 'green', 19, 'r', 4), text(790, 310, 'both ends bond', 'green', 21, 'c', 5), text(790, 340, 'heat is enough', 'rose', 21, 'c', 6) ] },
        { k: 'calc', h: 'The gap', q: 'In a chain of $N$ carbons, wave $j$ has energy $\\alpha+2\\beta\\cos\\frac{j\\pi}{N+1}$. Find the gap from butadiene\'s HOMO to ethene\'s LUMO. One dienophile reacts $10^5$ times faster than another at $298\\,\\mathrm{K}$: how much lower is its barrier?',
          qn: "The formula on the board gives the energy of each wave. Find the gap from butadiene's HOMO to ethene's LUMO. And if one partner reacts a hundred thousand times faster than another, how much lower is its barrier?",
          fig: [
            ...[[1.618, 1], [.618, 1], [-.618, 0], [-1.618, 0]].flatMap(([c, f]) => [line(600, 300 + 85 * c, 690, 300 + 85 * c, 'ink', undefined, { w: 3.4 }), ...(f ? [line(636, 300 + 85 * c - 13, 636, 300 + 85 * c + 13, 'lime', undefined), line(654, 300 + 85 * c - 13, 654, 300 + 85 * c + 13, 'lime', undefined)] : [])]), line(810, 385, 900, 385, 'ink', undefined, { w: 3.4 }), line(846, 372, 846, 398, 'lime'), line(864, 372, 864, 398, 'lime'), line(810, 215, 900, 215, 'ink', undefined, { w: 3.4 }), text(645, 128, 'butadiene', 'dim', 18), text(855, 128, 'ethene', 'dim', 18),
            text(645, 388, '$0.618$', 'gold', 18, 'c', undefined, { step: 0 }), text(855, 190, '$-1$', 'gold', 18, 'c', undefined, { step: 1 }), arrow(698, 352, 803, 218, 'gold', undefined, { step: 2, w: 3.4 }), text(742, 265, '$1.62$', 'gold', 20, 'r', undefined, { step: 2 }), line(810, 262, 900, 262, 'rose', undefined, { step: 3, w: 3.4, dash: [8, 5] }), text(855, 288, 'with $\\mathrm{C{=}O}$', 'rose', 18, 'c', undefined, { step: 3 }) ],
          steps: [
            { s: 'HOMO: $N=4$, $j=2$: $2\\cos 72^\\circ = 0.618$', why: 'four electrons fill waves 1 and 2', n: 'Butadiene has four carbons and four electrons, so the HOMO is wave two. Two cosine seventy two degrees is zero point six one eight, in units of beta.' },
            { s: 'LUMO: $N=2$, $j=2$: $2\\cos 120^\\circ = -1$', why: 'ethene fills only wave 1', n: 'Ethene has two carbons. Its empty wave is also number two, and two cosine a hundred and twenty degrees is minus one.' },
            { s: 'Gap $= 0.618-(-1) = 1.62\\,|\\beta|$', why: 'a smaller gap means a lower barrier', n: 'So the gap is one point six two beta. The smaller the gap, the lower the barrier.' },
            { s: '$RT\\ln 10^5 = 28.5\\,\\mathrm{kJ\\,mol^{-1}}$', why: '$8.314\\times 298\\times 11.5$', n: 'Hang a carbonyl on ethene and its empty wave drops, so the gap shrinks. A hundred thousand times faster costs only R T times the log of that: twenty eight point five kilojoules per mole.' } ] },
        { k: 'q', q: 'Which partner reacts fastest with butadiene on warming?', o: ['$\\mathrm{CH_2{=}CH_2}$', '$\\mathrm{CH_2{=}CH{-}OCH_3}$', '$\\mathrm{CH_2{=}CH{-}CHO}$', '$\\mathrm{CH_3{-}CH{=}CH{-}CH_3}$'], c: 2, a: 'The one with $\\mathrm{CHO}$', qn: 'Which of these four partners reacts fastest with butadiene on warming?',
          w: ['The aldehyde pulls electron density out, so the LUMO drops and the gap shrinks', 'Methoxy pushes electrons in: the LUMO rises', 'Methyl groups push in a little too, and they get in the way', 'Plain ethene works, but sluggishly'],
          an: 'The one with the aldehyde. It pulls electrons out of the double bond, so the empty wave drops and the gap shrinks. Methoxy does the reverse: it pushes electrons in. So do methyl groups, a little, and they crowd the ends.' } ] },

      { t: 'What light really does', sub: 'One electron, one step up', s: [
        { k: 'draw', h: 'Two ethenes, twice',
          n: "Back to the sunburn, with two plain ethenes. The top one offers its full wave, and both its ends are alike. The empty wave below has opposite ends. So the left matches, but the right clashes, and heat only makes them collide harder. Now a photon lifts one electron up a step. The highest occupied wave is suddenly the old LUMO, with opposite ends. Left matches, and right matches too. That's how the ring in your DNA shuts.",
          items: [
            line(140, 205, 320, 205, 'ink', 1, { w: 4 }), orb(140, 205, 1, 1, 1.3), orb(320, 205, 1, 1, 1.3), line(140, 378, 320, 378, 'ink', 2, { w: 4 }), orb(140, 378, -1, 2, 1.3), orb(320, 378, 1, 2, 1.3), text(230, 180, 'full', 'dim', 18, 'c', 1), text(230, 405, 'empty', 'dim', 18, 'c', 2), text(230, 128, 'heat', 'rose', 24, 'c', 1),
            line(140, 263, 140, 320, 'green', 3, { w: 6 }), { t: 'strike', x1: 300, y1: 272, x2: 340, y2: 312, at: 3 }, { t: 'strike', x1: 340, y1: 272, x2: 300, y2: 312, at: 3 }, text(230, 470, 'one end clashes: no ring', 'rose', 20, 'c', 3),
            line(435, 370, 525, 370, 'ink', 4, { w: 3.4 }), line(435, 215, 525, 215, 'ink', 4, { w: 3.4 }), line(465, 388, 465, 352, 'lime', 4, { w: 3.4 }), { t: 'line', x1: 495, x2: 495, y1: '388-155*(1-exp(-1.4*t))', y2: '352-155*(1-exp(-1.4*t))', col: 'lime', w: 3.4, at: 4 }, art('380+70*(1-exp(-1.5*t))', 295, [{ d: 'M0 0q7 -14 14 0t14 0t14 0t14 0', col: 'violet', w: 4 }], 4, { until: 6 }), text(480, 410, 'wave 1', 'dim', 17, 'c', 4), text(480, 180, 'wave 2', 'dim', 17, 'c', 4),
            text(730, 128, 'light', 'violet', 24, 'c', 5), line(640, 205, 820, 205, 'ink', 5, { w: 4 }), orb(640, 205, 1, 5, 1.3), orb(820, 205, -1, 5, 1.3), line(640, 378, 820, 378, 'ink', 5, { w: 4 }), orb(640, 378, -1, 5, 1.3), orb(820, 378, 1, 5, 1.3), line(640, 263, 640, 320, 'green', 6, { w: 6 }), line(820, 263, 820, 320, 'green', 6, { w: 6 }), text(730, 470, 'both ends match: a ring', 'green', 20, 'c', 6) ] },
        { k: 'tbl', h: 'Count, then say heat or light', rows: [['Electrons in the ring', 'Heat', 'Light', 'Example'], ['$4n+2$: 2, 6, 10', 'goes', 'barred', 'Diels-Alder (6)'], ['$4n$: 4, 8, 12', 'barred', 'goes', 'two alkenes (4)'], ['bond walks along: 6', 'goes', 'barred', 'Cope shift (6)']],
          n: 'In nineteen sixty five, Woodward and Hoffmann turned this into counting. When every piece reacts on one face, six electrons, or two, or ten, go with heat. Four or eight go with light. It even covers the Cope shift, where a single bond walks along a chain: six electrons, so heat.' },
        { k: 'tip', warn: true, h: 'What forbidden means', wrong: 'Forbidden: that product can never form.', p: 'Forbidden means: not in one step, with both bonds at once. A slower route through a diradical is still open. It gives itself away: the middle can spin, so the geometry of the alkene is scrambled.', strikeAt: 1,
          n: "People hear forbidden, and think impossible. It isn't. The rule bars only the single step where both bonds form together. The slow way, one bond at a time, is still open. You can tell, because halfway through the molecule can spin, so you get a mixture of shapes." },
        { k: 'q', q: 'Two dienes join end to end, both pairs of ends at once, to make an eight-membered ring. What does it need?', o: ['Heat: more electrons, more heat', 'Light', 'Either will do', 'A catalyst: neither works'], c: 1, a: 'Light: $4+4 = 8 = 4n$',
          w: ['Each diene gives 4, so 8 electrons go round', '8 is $4\\times2$: barred with heat, open with light', 'The number of electrons matters, not how hard you heat', 'If either worked, the rule would be no rule'],
          an: "Light. Four and four make eight, which is a multiple of four, so heat is barred and light is open. Heating harder makes faster collisions. It can't change the sign of a wave." } ] },

      { t: 'Ends that turn', sub: 'The same count decides the shape', s: [
        { k: 'draw', h: 'A chain closes its own ring',
          n: "Six carbons in a chain, three double bonds, and a methyl in green on each end. We look straight at the two ends. To bond, each end has to roll over. With heat, the HOMO has gold on top at both ends. To bring gold to gold, they roll towards each other, and both methyls swing up. That's cis. With light, the next wave is in charge, and its ends differ. Now gold meets gold only if both roll the same way. One methyl goes up, one goes down. That's trans.",
          items: [
            { t: 'path', pts: Array.from({ length: 21 }, (_, i) => [255 - 62 * Math.cos(i / 20 * PI), 300 + 105 * Math.sin(i / 20 * PI)]), col: 'dim', w: 3, at: 0 }, end(193, 300, -1, 1, true, TURN, 4, { }), end(317, 300, 1, 1, true, `-${TURN}`, 4), end(193, 300, -1, 1, true, 0, 0, { until: 4 }), end(317, 300, 1, 1, true, 0, 0, { until: 4 }),
            text(255, 128, 'heat: ends alike', 'rose', 23, 'c', 3), text(255, 158, '6 electrons', 'dim', 18, 'c', 3), text(255, 450, 'roll towards each other', 'ink', 20, 'c', 4), text(255, 485, 'both methyls up: cis', 'green', 21, 'c', 5),
            line(480, 120, 480, 500, 'dim', 6, { w: 1.6, dash: [5, 7] }), { t: 'path', pts: Array.from({ length: 21 }, (_, i) => [705 - 62 * Math.cos(i / 20 * PI), 300 + 105 * Math.sin(i / 20 * PI)]), col: 'dim', w: 3, at: 6 }, end(643, 300, -1, 1, true, 0, 6, { until: 7 }), end(767, 300, 1, -1, true, 0, 6, { until: 7 }), end(643, 300, -1, 1, true, TURN, 7), end(767, 300, 1, -1, true, TURN, 7),
            text(705, 128, 'light: ends unlike', 'violet', 23, 'c', 6), text(705, 158, 'one wave higher', 'dim', 18, 'c', 6), text(705, 450, 'roll the same way', 'ink', 20, 'c', 7), text(705, 485, 'one up, one down: trans', 'green', 21, 'c', 8) ] },
        { k: 'tip', more: true, h: 'Why the ends take turns', p: 'In wave $j$ of $N$ carbons, carbon $r$ has height $\\sin\\frac{jr\\pi}{N+1}$. Put in the last carbon, $r=N$: $\\sin\\!\\left(j\\pi-\\frac{j\\pi}{N+1}\\right) = (-1)^{j+1}\\sin\\frac{j\\pi}{N+1}$. So odd waves have ends alike, even waves ends unlike. Each pair of electrons moves the HOMO up by one, and the answer flips.',
          n: "Why do the answers alternate? One hump, and both ends are up. Two humps, one up and one down. Three, and they agree again. Every extra pair of electrons moves the HOMO up by one wave. Chemists say disrotatory for rolling towards each other, and conrotatory for the same way." },
        { k: 'calc', h: 'The awkward methyl', q: '(2E,4Z,6Z)-Octatriene is heated. One methyl points outwards at its end of the chain, the other is tucked inwards. Are they cis or trans on the new six-membered ring? And with light?', qn: 'This octatriene has one methyl pointing outwards, and the other tucked inwards. Heat it. Are the methyls cis or trans on the new ring? And with light?',
          fig: [ text(750, 118, 'before', 'dim', 18), end(688, 205, -1, 1, true, 0), end(812, 205, 1, 1, false, 0), end(688, 400, -1, 1, true, 90, undefined, { step: 2 }), end(812, 400, 1, 1, false, -90, undefined, { step: 2 }), text(750, 306, 'after heating', 'rose', 18, 'c', undefined, { step: 2 }) ],
          steps: [
            { s: 'Three double bonds: 6 electrons', why: 'count what moves round the ring', n: 'First the count. Three double bonds, so six electrons.' },
            { s: 'HOMO is wave 3: ends alike, so they roll towards each other', why: 'same colour must meet', n: "Six electrons fill three waves. Wave three has ends alike, so they roll towards each other, as before." },
            { s: 'Outer methyl up, inner methyl down: trans', why: 'the inner one starts on the other side', n: 'Now watch the methyls. The left one starts outside and swings up. The right one starts inside, so the same roll carries it down. They end on opposite faces: trans.' },
            { s: 'With light both ends roll the same way: cis', why: 'flip one thing, flip the answer', n: 'With light, one of the rolls is reversed, so they come out cis. The count tells you how the ends turn. The starting shape tells you where the groups land. You need both.' } ] },
        { k: 'q', q: '(2E,4E)-Hexadiene has a methyl pointing outwards at each end. It is heated and closes to a cyclobutene. What happens?', qn: 'Hexadiene, with two double bonds and a methyl pointing outwards at each end, is heated and closes to a four membered ring. What happens?', o: ['Ends roll towards each other: cis', 'Ends roll towards each other: trans', 'Ends roll the same way: cis', 'Ends roll the same way: trans'], c: 3, a: 'The same way, and trans',
          w: ['4 electrons: the HOMO is wave 2, ends unlike', 'Unlike ends must roll the same way', 'Both methyls start outside: one goes up, one down, so trans', 'A is the answer for six electrons, or for four with light'],
          an: 'The same way, and trans. Four electrons fill two waves, and wave two has unlike ends. They roll the same way, so one methyl goes up and the other down. Cis is what six electrons would do.' } ] },

      { t: 'Hire a metal', sub: 'Three steps in a circle', s: [
        { k: 'draw', h: 'One lap of palladium',
          n: "Two benzene rings won't join by themselves, hot or lit. So hire a palladium atom, holding two phosphines. Step one is oxidative addition: it pushes in between a carbon and its bromine. Step two is transmetalation: boron hands over the second ring, and leaves with the bromine. Step three is reductive elimination: the two rings let go of the metal and join. And the palladium is back where it started, ready for the next pair.",
          items: [
            ...sweep(-62, 2, 2), ...sweep(60, 118, 3), ...sweep(178, 240, 4),
            art(480, 180, PD, 1, { until: 2 }), text(518, 146, 'Pd(0)', 'ink', 21, 'l', 1),
            art(go(820, 664), go(190, 405), [stick(0, 54), ...ring(0, 0, 'gold'), ...BR(0, 54)], 2, { until: 3, dim: true }), art(go(480, 610), go(180, 405), PD, 2, { until: 3, dim: true }), text(640, 250, '1  oxidative addition', 'gold', 20, 'l', 2), text(740, 405, 'Pd(II)', 'ink', 21, 'l', 2),
            art(go(610, 350), 405, [stick(54, 0), ...ring(54, 0, 'gold'), stick(0, 54), ...ring(0, 54, 'lime'), ...PD], 3, { until: 4, dim: true }), art(go(664, 830), go(459, 490), [stick(44, 0), ...BR(0, 0), ...BO(44, 0)], 3, { until: 5 }), text(520, 522, '2  transmetalation', 'lime', 20, 'c', 3), text(205, 405, 'Pd(II)', 'ink', 21, 'r', 3),
            art(go(350, 480), go(405, 180), PD, 4), art(go(404, 130), go(405, 172), [stick(60, 0), ...ring(0, 0, 'gold'), ...ring(60, 0, 'lime')], 4), text(318, 250, '3  reductive elimination', 'green', 20, 'r', 4), text(160, 120, 'biphenyl', 'green', 20, 'c', 4), text(480, 335, 'same atom,', 'dim', 19, 'c', 5), text(480, 361, 'next pair', 'dim', 19, 'c', 5) ] },
        { k: 'tbl', h: 'Counting electrons at the metal', rows: [['Species', 'From the metal', 'From what it holds', 'Total'], ['Pd(0) with 2 phosphines', '$d^{10}$: 10', '$2\\times 2$', '14: hungry'], ['after step 1, Pd(II)', '$d^{8}$: 8', '$4+2+2$', '16: settled'], ['after step 2, Pd(II)', '$d^{8}$: 8', '$4+2+2$', '16: settled'], ['after step 3, Pd(0)', '$d^{10}$: 10', '$4$', '14: hungry again']],
          n: 'Why does it go round? Count electrons. Palladium zero brings ten, and each phosphine two: fourteen, so it is hungry. After step one it is palladium two, with eight of its own. Four from the phosphines, two each from the ring and the bromide, and that makes sixteen. Swap the bromide for the second ring, and the two rings sit side by side. They leave together, and it is hungry again.' },
        { k: 'q', q: 'The boron partner is a boronic acid, $\\mathrm{ArB(OH)_2}$. The Suzuki coupling stalls if you leave out the base. What was the base for?', qn: 'The boron partner is a boronic acid. This coupling, named after Suzuki, stalls if you leave out the base. What was the base for?', o: ['To neutralise the acid, for safety', 'To turn boron into a boronate that can hand over its ring', 'To change Pd(II) into Pd(0)', 'To dry the solvent'], c: 1, a: 'It makes the boronate, with four groups on boron',
          w: ['A boronic acid holds its ring too tightly to give it away', 'Base adds a fourth group: boron turns negative and lets go of the ring', 'Reductive elimination makes Pd(0) again, not the base', 'These couplings often run in water, so drying is not the point'],
          an: 'It makes the boronate. Base puts a fourth group on boron, which makes it negative, and now it gives its ring away. Without that, step two never happens. And the metal gets back to zero by itself, in step three.' },
        { k: 'calc', h: 'How little is enough?', q: 'A coupling uses 20 palladium atoms for every million molecules of starting material, and finishes in 4 hours. How many laps does each atom make, and how fast? How much palladium ($106.4\\,\\mathrm{g\\,mol^{-1}}$) makes 1000 tonnes of biphenyl ($154.2\\,\\mathrm{g\\,mol^{-1}}$)?', qn: 'A coupling uses twenty palladium atoms for every million molecules, and finishes in four hours. How many laps does each atom make, and how fast? And how much palladium makes a thousand tonnes of biphenyl?',
          steps: [
            { s: 'Laps: $\\dfrac{1}{20\\times10^{-6}} = 50\\,000$', why: 'the turnover number: product molecules per metal atom', n: 'A million molecules shared between twenty atoms is fifty thousand laps each. That is the turnover number.' },
            { s: 'Speed: $\\dfrac{50\\,000}{4\\times3600} = 3.5$ laps a second', why: 'the turnover frequency', n: 'Over four hours, that is three and a half laps every second, with three reactions in each.' },
            { s: 'Biphenyl: $\\dfrac{10^9\\,\\mathrm{g}}{154.2} = 6.49\\times10^{6}\\,\\mathrm{mol}$', why: 'a tonne is a million grams', n: 'A thousand tonnes is ten to the nine grams, or six point four nine million moles.' },
            { s: 'Pd: $6.49\\times10^{6}\\times20\\times10^{-6} = 130\\,\\mathrm{mol} = 13.8\\,\\mathrm{kg}$', why: '$130\\times106.4\\,\\mathrm{g}$', n: 'Twenty millionths of that is a hundred and thirty moles of palladium: thirteen point eight kilograms. You could carry it in a rucksack. And then you must get it out again: a medicine may hold only a few parts per million.' } ] } ] },

      { t: 'Where the circle can jam', sub: 'Two more cycles worth knowing', s: [
        { k: 'draw', h: 'Heck: the hydrogen has to come round',
          n: "The Heck reaction needs no boron. The ring jumps from palladium onto an alkene, and the metal ends up on the next carbon. Look along the bond between those two carbons. The ring and the palladium landed on the same side. To leave, the metal must take a hydrogen with it, and only from its own side. So the back carbon turns, until a hydrogen stands beside the palladium. They leave together, and a double bond is left, with the two big groups apart. No hydrogen there? Then the cycle is jammed.",
          items: [
            bond([620, 205], [690, 165], 'ink', 1, { w: 4 }), bond([690, 165], [770, 205], 'ink', 1, { w: 4 }), bond([770, 205], [840, 165], 'ink', 1, { w: 4 }), art(590, 222, ring(0, 0, 'gold'), 1), bond([770, 205], [770, 255], 'dim', 1), art(770, 262, [ball(0, 0, 24, '#d9dfd2'), PD[4]], 1), text(858, 160, 'R', 'lime', 21, 'l', 1), { t: 'mover', x: '690+80*(1-abs(1-t+2*floor(t/2)))', y: '185+20*(1-abs(1-t+2*floor(t/2)))', r: 5, col: 'gold2', at: 2, until: 3 },
            art(310, 310, BACK, 2, { rot: 136, until: 5 }), art(310, 310, BACK, 5, { rot: `136-60*(1-cos(pi*${min('t', '3')}/3))` }), { t: 'circle', x: 310, y: 310, r: 34, col: 'ink', fill: '#11302a', at: 2 }, art(310, 310, FRONT, 2),
            text(310, 510, 'looking along the bond', 'dim', 18, 'c', 2), text(150, 130, 'same side', 'gold', 20, 'c', 3, { until: 5 }), arrow(200, 140, 268, 165, 'gold', 3, { until: 5, w: 2.4 }), { t: 'hl', x: 268, y: 132, w: 124, h: 84, col: 'green', at: 5.7 }, text(400, 150, 'H beside Pd', 'green', 20, 'l', 5.7),
            text(735, 345, 'H and Pd leave together', 'green', 20, 'c', 6), art(615, 428, ring(0, 0, 'gold'), 6), bond([642, 417], [700, 385], 'ink', 6, { w: 4 }), bond([700, 385], [770, 425], 'ink', 6, { w: 4 }), bond([705, 401], [762, 434], 'ink', 6, { w: 4 }), bond([770, 425], [840, 385], 'ink', 6, { w: 4 }), text(852, 382, 'R', 'lime', 21, 'l', 6), text(735, 490, 'big groups apart: E', 'green', 20, 'c', 6) ] },
        { k: 'draw', h: 'Metathesis: split it the other way',
          n: "One last circle: metathesis, where double bonds swap partners. The metal holds one carbon by a double bond, and an ordinary alkene comes up below it. They close into a square, with metal at one corner. Then the square splits the other way. The two gold carbons have found each other, and the metal walks off with a new one. Every step here runs both ways. So if what's left over is ethene, let it bubble away, and there's no road back.",
          items: [
            art(300, 200, [{ d: 'M-75 -6H75M-75 7H75', col: 'ink', w: 4 }, ...METAL(-75, 0), ball(75, 0, 18, 'gold')], 1, { until: 2 }), art(300, '480-60*(1-exp(-1.2*t))', [{ d: 'M-75 -6H75M-75 7H75', col: 'ink', w: 4 }, ball(-75, 0, 18, 'dim'), ball(75, 0, 18, 'gold')], 1, { until: 2 }), text(300, 148, 'metal = carbon', 'ink', 19, 'c', 1, { until: 2 }),
            art(300, '200+35*(1-exp(-2*t))', [{ d: 'M-75 0H75', col: 'ink', w: 4 }, ...METAL(-75, 0), ball(75, 0, 18, 'gold')], 2, { until: 3 }), art(300, '420-35*(1-exp(-2*t))', [{ d: 'M-75 0H75', col: 'ink', w: 4 }, ball(-75, 0, 18, 'dim'), ball(75, 0, 18, 'gold')], 2, { until: 3 }), line(225, 262, 225, 362, 'green', 2.3, { w: 5, until: 3 }), line(375, 258, 375, 362, 'green', 2.3, { w: 5, until: 3 }),
            art('225-65*(1-exp(-1.5*t))', 310, [{ d: 'M-6 -75V75M7 -75V75', col: 'green', w: 4 }, ...METAL(0, -75), ball(0, 75, 18, 'dim')], 3), art('375+65*(1-exp(-1.5*t))', 310, [{ d: 'M-6 -75V75M7 -75V75', col: 'green', w: 4 }, ball(0, -75, 18, 'gold'), ball(0, 75, 18, 'gold')], 3), text(160, 445, 'new metal = carbon', 'ink', 19, 'c', 4), text(440, 445, 'new alkene', 'gold', 19, 'c', 4), arrow(215, 490, 385, 490, 'dim', 5), arrow(385, 506, 215, 506, 'dim', 5),
            art(750, 300, [{ d: 'M-26 -130V-40L-110 130H110L26 -40V-130', col: 'ink', w: 3.4 }, { d: 'M-66 42H66L108 128H-108Z', fill: 'rgba(232,189,98,.35)' }], 5), ...[0, 1, 2, 3, 4, 5].map(i => ({ t: 'circle', x: `${750 + [-30, 12, -8, 26, -18, 4][i]}*(1)+5*sin(3*t+${i})`, y: `410-300*((0.28*t+${(i / 6).toFixed(3)})-floor(0.28*t+${(i / 6).toFixed(3)}))`, r: 7, col: 'violet', w: 2.4, at: 6 })), text(800, 130, 'ethene out', 'violet', 21, 'l', 6), text(750, 470, 'so it can only go forward', 'green', 20, 'c', 6) ] },
        { k: 'tip', h: 'Marks that get left behind', p: 'Ring reaction: write the electron count first, then heat or light, then which way the ends turn. Catalytic cycle: name all three steps, give the oxidation state after each (0, +2, +2, 0), and say what the base and the second metal are for.',
          n: "Write the electron count before you draw anything. For a cycle, name the three steps, with the oxidation state after each. And say what the base is for. That's the mark people leave behind." } ] },

      { t: 'Put it to work', sub: 'One question, both halves', s: [
        { k: 'xq', ctx: 'A student wants a four-membered ring from two alkenes, and then wants to join that ring, as its aryl bromide, to an arylboronic acid. ($h c N_A = 0.1196\\,\\mathrm{J\\,m\\,mol^{-1}}$, $M(\\mathrm{Pd}) = 106.4\\,\\mathrm{g\\,mol^{-1}}$)',
          ctxn: 'A student wants a four membered ring from two alkenes. Then she will join it, as an aryl bromide, to a boronic acid.',
          parts: [
            { q: 'Explain why heating the two alkenes does not close the ring in one step, and why light does.', m: 4,
              a: ['B1 Four electrons move round the ring, $4n$ with $n=1$', 'B1 Heated: full wave has ends alike, empty wave has ends unlike, so one end clashes', 'B1 Light lifts one electron to the next wave', 'B1 Its ends are unlike, so both ends now match'], w: '"Light gives more energy" earns nothing by itself.',
              an: 'One mark for four electrons. One for the clash at one end. One for light lifting an electron to the next wave, and one for both ends matching now. Just saying light gives energy earns nothing.' },
            { q: 'Find the energy of light of wavelength $300\\,\\mathrm{nm}$, in $\\mathrm{kJ\\,mol^{-1}}$.', qn: 'Find the energy of light of three hundred nanometres, in kilojoules per mole.', m: 2,
              a: ['M1 $E = \\dfrac{0.1196}{300\\times10^{-9}}$', 'A1 $= 399\\,\\mathrm{kJ\\,mol^{-1}}$'], an: 'Divide by the wavelength in metres, for the method. Three hundred and ninety nine kilojoules per mole. That is more than a typical carbon carbon single bond is worth.' },
            { q: 'The coupling makes $500\\,\\mathrm{mol}$ with palladium at 50 parts per million. Find the turnover number and the mass of palladium.', qn: 'The coupling makes five hundred moles with fifty palladium atoms per million molecules. Find the turnover number, and the mass of palladium.', m: 3,
              a: ['B1 $\\dfrac{1}{50\\times10^{-6}} = 20\\,000$', 'M1 $500\\times50\\times10^{-6} = 0.025\\,\\mathrm{mol}$', 'A1 $0.025\\times106.4 = 2.66\\,\\mathrm{g}$'], an: 'The turnover number is twenty thousand. The palladium is five hundred times fifty millionths, or zero point zero two five moles. That is two point six six grams.' } ] },
        { k: 'sum', p: ['Count the electrons moving round the ring: 2, 6, 10 with heat, 4, 8 with light', 'A bond forms where the full wave and the empty wave match, and both ends must match', 'Odd waves have ends alike and roll towards each other; even waves roll the same way', 'Palladium: add, swap, let go. Oxidation state 0, +2, +2, 0', 'Turnover number is one over the loading'],
          n: "So, count the electrons in the ring. Six goes with heat, four with light, because both ends of two waves have to match, and light changes which wave is on top. Where no wave will help, a metal can. It adds, it swaps, it lets go, fifty thousand times. Next time your skin burns, you'll know which orbital did it." } ] },
    ],
  });
})();
