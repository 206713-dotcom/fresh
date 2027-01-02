// BPhO Round 1, 4.3 Gases and molecules. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: cool gas and water blue, hot gas rose, pumps and light molecules gold, results lime.
(function () {
  const WATER = 'rgba(90,150,220,.38)', NO = 'rgba(0,0,0,0)';
  const mod = (T, o) => `(t+${o || 0}-${T}*floor((t+${o || 0})/${T}))`;
  const fr = (T, o) => `((t+${o || 0})/${T}-floor((t+${o || 0})/${T}+0.5))`, tri = (T, o) => `(2*abs${fr(T, o)})`;
  // n molecules bouncing about in a box at v px a second (each a little different, always the same ones)
  const gas = (x, y, w, h, n, v, o, seed = 1) => { let s = seed * 7919; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length: n }, () => { const a = r() * 6.283, c = .35 + .65 * Math.abs(Math.cos(a)), d = .35 + .65 * Math.abs(Math.sin(a)), u = v * (.7 + .6 * r()), A = (2 * w / (u * c)).toFixed(2), B = (2 * h / (u * d)).toFixed(2); return Object.assign({ t: 'mover', x: `${x}+${w}*${tri(A, (r() * A).toFixed(2))}`, y: `${y}+${h}*${tri(B, (r() * B).toFixed(2))}`, r: 5, col: 'blue' }, o); }); };
  const FLAME = [{ d: 'M0 0C-26 -14 -16 -38 0 -58C16 -38 26 -14 0 0Z', fill: '#e8935a', col: '#f6c27a', w: 2 }, { d: 'M0 -4C-10 -12 -7 -24 0 -32C7 -24 10 -12 0 -4Z', fill: '#f8e3a8' }];
  // a smell going nowhere in particular: 420 steps in random directions
  const walk = (() => { let s = 1327, x = 398, y = 434; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, P = [[x, y]]; for (let i = 0; i < 420; i++) { const a = r() * 6.2832; x += 13 * Math.cos(a); y += 13 * Math.sin(a); P.push([x, y]); } return P; })();
  const X = `(150+340*${tri(4)})`, DIR = `sign${fr(4)}`;
  const PIS = '(140+107.5*(1-cos(1.1*t)))', SINK = '(150+125*(1-cos(0.5*t)))';

  BVL.add('b1-4-3', {
    title: 'Gases and molecules',
    intro: 'Heat a room and the energy of its air does not change. Count moles through joined flasks and pumps, then go in among the molecules to see why damp air is light, why a smell crosses a room so slowly, and how a tiny hole can hold up a pressure.',
    chapters: [
      { t: 'The room that will not take the heat', sub: 'A heater with nothing to show for it', s: [
        { k: 'draw', h: 'Turn the heater on',
          n: "It's a cold morning. You turn the heater on, and the room goes from five degrees to twenty five. So the air in the room must have more energy now. It hasn't. It has exactly as much as before, down to the last joule. The air has kept none of what you paid for. So where did it go? And why do you feel warmer?",
          items: [
            { t: 'path', pts: [[500, 440], [500, 150], [100, 150], [100, 480], [500, 480], [500, 466]], col: 'ink', w: 4, at: 0 }, { t: 'text', x: 512, y: 508, s: 'gap under the door', col: 'dim', px: 18, at: 0 },
            ...gas(115, 165, 370, 300, 22, 42, { at: 0, until: 1 }, 3), ...gas(115, 165, 370, 300, 19, 110, { at: 1, col: 'rose' }, 3),
            { t: 'rect', x: 130, y: 410, w: 90, h: 58, col: 'gold', fill: '#7a4a2c', at: 1 }, { t: 'text', x: 175, y: 440, s: 'heater', al: 'c', px: 17, at: 1 },
            { t: 'text', x: 640, y: 180, s: '$5\\,{}^\\circ\\text{C}$', col: 'blue', px: 28, at: 0 }, { t: 'arrow', x1: 720, y1: 180, x2: 780, y2: 180, col: 'dim', at: 1 }, { t: 'text', x: 795, y: 180, s: '$25\\,{}^\\circ\\text{C}$', col: 'rose', px: 28, at: 1 },
            { t: 'chart', x: 620, y: 240, w: 240, h: 150, vals: [12.6, 12.6], labels: ['before', 'after'], cols: ['blue', 'rose'], max: 15, show: false, at: 4 }, { t: 'text', x: 740, y: 440, s: 'energy of the air', al: 'c', col: 'dim', at: 4 }, { t: 'text', x: 740, y: 232, s: '$12.6\\,\\text{MJ}$ both times', al: 'c', col: 'lime', at: 4.3 },
            ...[0, 1, 2].map(i => ({ t: 'mover', x: `495+75*${mod(3, i)}`, y: `474+4*${mod(3, i)}`, r: 5, col: 'rose', at: 6 })) ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Count gas through flasks and pumps', 'Say what pressure and temperature are', 'Explain why damp air is light', 'Estimate how far a molecule gets', 'Handle air trapped under water'],
          n: "We'll look at a gas twice. From outside, where we count it. And from inside, where it's a hailstorm." } ] },

      { t: 'Count the moles', sub: 'Flasks that share', s: [
        { k: 'eq', h: 'Turn the gas law round', at: [0, 1, 4],
          lines: ['pV = nRT', 'n = \\frac{pV}{RT}', '\\frac{p_1V_1}{RT_1} + \\frac{p_2V_2}{RT_2} = \\text{constant}'], box: 2,
          note: 'Pressure is absolute, in pascals. Temperature is in kelvin.',
          n: "You know the gas law. Turn it round, and it's a counter. At school, p V over T is constant, but only for gas nobody lets out. In Round 1, somebody always lets it out. So count each container, add them up, and the total stays put." },
        { k: 'draw', h: 'Two flasks and a flame',
          n: "Two flasks, joined by a thin tube. Heat the one on the right. Its molecules speed up, and the pressure there starts to rise. So gas is pushed along the tube, until the two pressures are equal again. Equal pressures, and not equal amounts. Each flask holds gas in proportion to V over T. So the hot one ends up with less.",
          items: [
            { t: 'circle', x: 250, y: 260, r: 105, col: 'blue', w: 4, at: 0 }, { t: 'circle', x: 650, y: 260, r: 105, col: 'ink', w: 4, at: 0, until: 1 }, { t: 'circle', x: 650, y: 260, r: 105, col: 'rose', w: 4, at: 1 }, { t: 'line', x1: 354, y1: 250, x2: 546, y2: 250, col: 'ink', w: 3, at: 0 }, { t: 'line', x1: 354, y1: 270, x2: 546, y2: 270, col: 'ink', w: 3, at: 0 },
            ...gas(185, 195, 130, 130, 14, 45, { at: 0 }, 5), ...gas(585, 195, 130, 130, 14, 45, { at: 0, until: 1 }, 6), ...gas(585, 195, 130, 130, 9, 110, { at: 1, col: 'rose' }, 6), ...gas(185, 195, 130, 130, 5, 45, { at: 3 }, 9),
            { t: 'art', x: 650, y: 440, s: '1.1+0.07*sin(9*t)', paths: FLAME, at: 1 }, { t: 'flow', pts: [[540, 260], [360, 260]], speed: 70, n: 5, r: 4, col: 'rose', at: 3 }, { t: 'text', x: 450, y: 222, s: 'same $p$', al: 'c', col: 'lime', at: 4 },
            { t: 'text', x: 250, y: 400, s: 'cool: holds more', al: 'c', col: 'blue', at: 6 }, { t: 'text', x: 720, y: 412, s: 'hot: holds less', col: 'rose', at: 6 }, { t: 'text', x: 250, y: 470, s: '$n = \\dfrac{p}{R}\\left(\\dfrac{V_1}{T_1} + \\dfrac{V_2}{T_2}\\right)$', al: 'c', px: 24, at: 5 } ] },
        { k: 'calc', h: 'Doubling one temperature', q: 'Flasks of $1.0$ and $4.0$ litres are joined by a thin tube, at $280\\,\\text{K}$ and $1.00\\times10^5\\,\\text{Pa}$. The small one is heated to $560\\,\\text{K}$; the large one stays at $280\\,\\text{K}$. Find the new pressure, and the fraction of its gas that the small flask keeps.',
          qn: 'Flasks of one litre and four litres are joined by a thin tube. Both start at two hundred and eighty kelvin and one atmosphere. Only the small one is heated, to twice that temperature. Find the new pressure, and the fraction of its gas that the small flask keeps.',
          fig: [{ t: 'circle', x: 640, y: 290, r: 52, col: 'rose', w: 4 }, { t: 'circle', x: 830, y: 290, r: 83, col: 'blue', w: 4 }, { t: 'line', x1: 692, y1: 290, x2: 747, y2: 290, col: 'ink', w: 7 }, { t: 'text', x: 640, y: 290, s: '$1.0$ litre', al: 'c', px: 18 }, { t: 'text', x: 830, y: 290, s: '$4.0$ litres', al: 'c', px: 18 }, { t: 'text', x: 640, y: 215, s: '$560\\,\\text{K}$', al: 'c', col: 'rose' }, { t: 'text', x: 830, y: 185, s: '$280\\,\\text{K}$', al: 'c', col: 'blue' }, { t: 'art', x: 640, y: 420, s: '1+0.07*sin(9*t)', paths: FLAME }],
          steps: [
            { s: 'Total moles unchanged: $p\\left(\\dfrac{V_1}{T_1} + \\dfrac{V_2}{T_2}\\right)$ is constant', why: 'the same $p$ in both flasks', n: 'First, a sentence. The total number of moles does not change. So p, times the sum of V over T, is constant.' },
            { s: 'Before: $\\dfrac{5.0}{280}$. After: $\\dfrac{1.0}{560} + \\dfrac{4.0}{280} = \\dfrac{4.5}{280}$', why: 'the hot litre counts for half', n: 'The hot litre now counts for half. So five litres have become four and a half.' },
            { s: '$p = 1.00\\times10^5\\times\\dfrac{5.0}{4.5} = 1.11\\times10^5\\,\\text{Pa}$', why: 'litres and kelvin both fine: a ratio', n: 'So the pressure goes up by five over four and a half. Only eleven per cent. The big flask acts as a cushion.' },
            { s: 'Small flask: $n \\propto \\dfrac pT$, so $\\dfrac{1.11}{2} = 0.56$ is kept', why: '$44\\%$ has left', n: 'What stays in the small flask goes as p over T. That is one point one one over two, or fifty six per cent.' } ] },
        { k: 'q', q: 'Two equal flasks, joined by a thin tube, hold gas at pressure $p$ and $200\\,\\text{K}$. One is heated to $600\\,\\text{K}$. The new pressure is',
          qn: 'Two equal flasks, joined by a thin tube, are both at two hundred kelvin. One of them is heated to six hundred. What happens to the pressure, p?',
          o: ['$3p$', '$2p$', '$\\tfrac32p$', '$\\tfrac43p$'], c: 2, a: '$\\tfrac32p$',
          fig: [{ t: 'circle', x: 650, y: 290, r: 62, col: 'blue', w: 4 }, { t: 'circle', x: 850, y: 290, r: 62, col: 'rose', w: 4 }, { t: 'line', x1: 712, y1: 290, x2: 788, y2: 290, col: 'ink', w: 7 }, { t: 'text', x: 650, y: 290, s: '$200\\,\\text{K}$', al: 'c', col: 'blue' }, { t: 'text', x: 850, y: 290, s: '$600\\,\\text{K}$', al: 'c', col: 'rose' }, { t: 'art', x: 850, y: 430, s: '1+0.07*sin(9*t)', paths: FLAME }],
          w: ['Before: $1 + 1 = 2$ shares. After: $1 + \\tfrac13 = \\tfrac43$', '$p$ rises by $2 \\div \\tfrac43 = \\tfrac32$', '$2p$ averages the temperatures; $3p$ forgets the other flask'],
          an: "One and a half times. The cold flask counts as one share, and the hot one as a third. Two shares become four thirds, so p goes up by three over two. Double comes from averaging the temperatures." } ] },

      { t: 'Two kinds of pump', sub: 'One adds, the other multiplies', s: [
        { k: 'draw', h: 'Why the last strokes are hard',
          n: "Here's a bicycle pump and a tyre. Each stroke takes in one pumpful of outside air, always the same amount. So each stroke adds the same step of pressure. Now watch the piston. The valve won't open until the air in the pump is squashed as hard as the air in the tyre. At six atmospheres, that's one sixth of the volume left. Most of the stroke goes on just getting in.",
          items: [
            { t: 'path', pts: [[110, 235], [420, 235], [420, 325], [110, 325]], col: 'ink', w: 4, at: 0 }, ...Array.from({ length: 14 }, (_, i) => ({ t: 'line', x1: `${PIS}+8`, y1: 241 + 6 * i, x2: 415, y2: 241 + 6 * i, col: 'rgba(90,150,220,.5)', w: 6, at: 0, dur: .3 })), { t: 'line', x1: PIS, y1: 240, x2: PIS, y2: 320, col: 'gold', w: 13, at: 0, dur: .3 }, { t: 'line', x1: 60, y1: 280, x2: PIS, y2: 280, col: 'gold', w: 5, at: 0, dur: .3 },
            { t: 'line', x1: 422, y1: 280, x2: 585, y2: 280, col: 'ink', w: 7, at: 0 }, { t: 'circle', x: 720, y: 280, r: 132, col: 'ink', w: 5, at: 0 }, { t: 'circle', x: 720, y: 280, r: 88, col: 'ink', w: 5, at: 0 }, { t: 'text', x: 720, y: 258, s: 'tyre', al: 'c', at: 0 }, { t: 'text', x: 720, y: 306, s: '$6p_0$', al: 'c', col: 'rose', at: 5 },
            { t: 'text', x: 200, y: 200, s: 'pump', al: 'c', col: 'gold', at: 0 }, { t: 'line', x1: 370, y1: 222, x2: 370, y2: 338, col: 'rose', dash: [6, 5], at: 4 }, { t: 'text', x: 370, y: 200, s: 'valve opens here', al: 'c', col: 'rose', at: 4 }, { t: 'brace', x1: 120, y1: 352, x2: 368, y2: 352, col: 'dim', at: 6 }, { t: 'text', x: 244, y: 380, s: 'pushing against a shut valve', al: 'c', col: 'dim', px: 18, at: 6 },
            { t: 'text', x: 110, y: 460, s: 'each stroke adds $\\;\\dfrac{p_0\\,v}{V}$', col: 'lime', px: 22, at: 2 } ] },
        { k: 'draw', h: 'Up in steps, down by a factor',
          n: "A vacuum pump does the opposite. Each stroke lets the gas in the flask spread into the pump, and throws that pumpful away. So it removes a fraction of whatever's there. So the pressure falls by the same factor every time. Plot them both. Pumping up is a straight line. Pumping out is exponential decay. It never quite gets to nothing.",
          items: [
            { t: 'graph', x: 130, y: 140, w: 480, h: 330, xr: [0, 12], yr: [0, 3.1], xt: [[4, '4'], [8, '8'], [12, '12']], yt: [[1, '1'], [2, '2'], [3, '3']], fns: [], at: 4 },
            { t: 'text', x: 146, y: 118, s: 'pressure / atmospheres', px: 17, col: 'dim', at: 4 }, { t: 'text', x: 625, y: 508, s: 'strokes', px: 17, al: 'r', col: 'dim', at: 4 },
            ...Array.from({ length: 13 }, (_, i) => ({ t: 'circle', x: 130 + 40 * i, y: 470 - 106.45 * (1 + i / 6), r: 5, col: 'gold', fill: 'gold', at: 5 + i * .06, dur: .3 })), ...Array.from({ length: 13 }, (_, i) => ({ t: 'circle', x: 130 + 40 * i, y: 470 - 106.45 * .8 ** i, r: 5, col: 'blue', fill: 'blue', at: 6 + i * .06, dur: .3 })),
            { t: 'text', x: 650, y: 160, s: 'pumping up:', col: 'gold', at: 5 }, { t: 'text', x: 650, y: 215, s: '$p_0 + N\\,\\dfrac{p_0v}{V}$', col: 'gold', px: 22, at: 5 }, { t: 'text', x: 650, y: 378, s: 'pumping out:', col: 'blue', at: 6 }, { t: 'text', x: 650, y: 442, s: '$p_0\\left(\\dfrac{V}{V+v}\\right)^{N}$', col: 'blue', px: 22, at: 6 } ] },
        { k: 'calc', h: 'How many strokes?', q: 'A $5.0$ litre flask is emptied by a pump of $1.0$ litre, at a steady temperature. What fraction of the gas is left after $10$ strokes? How many strokes leave less than $1\\%$?',
          qn: 'A five litre flask is emptied by a one litre pump, at a steady temperature. What fraction is left after ten strokes? And how many strokes does it take to get below one per cent?',
          fig: [{ t: 'circle', x: 670, y: 290, r: 82, col: 'blue', w: 4 }, { t: 'text', x: 670, y: 290, s: '$5.0$ litres', al: 'c', px: 22 }, { t: 'line', x1: 752, y1: 290, x2: 800, y2: 290, col: 'ink', w: 7 }, { t: 'path', pts: [[800, 262], [915, 262], [915, 318], [800, 318], [800, 262]], col: 'ink', w: 4 }, { t: 'line', x1: '812+48*(1-cos(1.4*t))', y1: 266, x2: '812+48*(1-cos(1.4*t))', y2: 314, col: 'gold', w: 9 }, { t: 'text', x: 857, y: 345, s: '$1.0$ litre', al: 'c', px: 18, col: 'gold' }],
          steps: [
            { s: 'One stroke: $5.0 \\rightarrow 6.0$ litres, so $p \\rightarrow \\dfrac{5}{6}\\,p$', why: 'constant temperature', n: 'On each stroke the gas spreads from five litres into six. So the pressure is multiplied by five sixths.' },
            { s: 'After $10$: $\\left(\\dfrac56\\right)^{10} = 0.16$', why: 'the same factor each time', n: 'Ten strokes, ten factors of five sixths. Sixteen per cent is left. Subtract a fifth each time instead, and you get a perfect vacuum after five strokes, and a Nobel Prize.' },
            { s: '$\\left(\\dfrac56\\right)^{N} < 0.01 \\;\\Rightarrow\\; N > \\dfrac{\\ln 100}{\\ln 1.2} = 25.3$', why: 'take logs', n: 'For one per cent, take logs. N is more than twenty five point three.' },
            { s: '$26$ strokes', why: 'strokes come whole', n: 'Strokes come whole, so round up. Twenty six.' } ] },
        { k: 'q', q: 'A tyre gauge reads $1.0$ atmosphere. You pump until it reads $3.0$. The tyre\'s volume and temperature have not changed. The amount of air in it has been multiplied by',
          qn: 'A tyre gauge says one atmosphere. You pump until it says three. Same volume, same temperature. By what factor has the amount of air in the tyre gone up?',
          o: ['$3$', '$2$', '$1.5$', '$4$'], c: 1, a: '$\\dfrac{4}{2} = 2$',
          fig: [{ t: 'circle', x: 750, y: 290, r: 105, col: 'ink', w: 4 }, ...[0, 1, 2, 3].map(i => { const a = (210 - 80 * i) * Math.PI / 180; return { t: 'text', x: 750 + 78 * Math.cos(a), y: 290 - 78 * Math.sin(a), s: String(i), al: 'c', px: 22 }; }), { t: 'line', x1: 750, y1: 290, x2: '750+55*cos(2.269-1.396*(1-cos(0.9*t)))', y2: '290-55*sin(2.269-1.396*(1-cos(0.9*t)))', col: 'rose', w: 4 }, { t: 'circle', x: 750, y: 290, r: 7, col: 'rose', fill: 'rose' }, { t: 'text', x: 750, y: 425, s: 'above the atmosphere', al: 'c', col: 'dim' }],
          w: ['A gauge shows the pressure above the atmosphere', 'Absolute: from $2$ to $4$ atmospheres, so twice the gas', '$3$ uses the gauge numbers'],
          an: "Twice. A gauge counts from the atmosphere, so a flat tyre says nought. The real pressures are two and four. Three is the trap." } ] },

      { t: 'A hail of molecules', sub: 'Where pressure comes from', s: [
        { k: 'draw', h: 'One molecule, one wall',
          n: "Now let's go inside. One molecule, going back and forth at speed u. At the right-hand wall it turns round, from plus m u to minus m u. So it hands the wall two m u. Then it goes to the other side and back, a trip of two L. So that wall is hit every two L over u seconds. Divide, and the average force is m u squared over L. One u for how hard, one u for how often.",
          items: [
            { t: 'rect', x: 130, y: 170, w: 380, h: 250, col: 'ink', lw: 4, at: 0 }, { t: 'line', x1: 510, y1: 168, x2: 510, y2: 422, col: 'rose', w: 8, at: 2 },
            { t: 'mover', x: X, y: 295, r: 11, trail: .5, col: 'gold2', at: 1 }, { t: 'arrow', x1: `${X}+16*${DIR}`, y1: 295, x2: `${X}+80*${DIR}`, y2: 295, col: 'gold', at: 1, dur: .3 },
            { t: 'brace', x1: 132, y1: 450, x2: 508, y2: 450, col: 'dim', at: 4 }, { t: 'text', x: 320, y: 480, s: '$L$', al: 'c', at: 4 },
            { t: 'text', x: 580, y: 185, s: '$+mu \\;\\rightarrow\\; -mu$', px: 22, at: 2 }, { t: 'text', x: 580, y: 235, s: 'the wall gets $2mu$', col: 'rose', px: 22, at: 3 }, { t: 'text', x: 580, y: 300, s: 'every $\\dfrac{2L}{u}$ seconds', px: 22, at: 5 }, { t: 'text', x: 580, y: 395, s: '$F = \\dfrac{2mu}{2L/u} = \\dfrac{mu^2}{L}$', col: 'lime', px: 24, at: 6 } ] },
        { k: 'eq', h: 'From one to all of them', at: [0, 2, 3, 4],
          lines: ['p = \\frac{N m\\langle u^2\\rangle}{LA} = \\frac{N m\\langle u^2\\rangle}{V}', '\\langle u^2\\rangle = \\tfrac13\\langle c^2\\rangle', 'pV = \\tfrac13Nm\\langle c^2\\rangle = NkT', '\\tfrac12m\\langle c^2\\rangle = \\tfrac32kT'], box: 3,
          note: 'So $c_{\\text{rms}} = \\sqrt{3kT/m} = \\sqrt{3RT/M}$, with $M$ in kilograms per mole.',
          n: "Add up all N of them, and divide by the area. L times A is the volume. There are three directions, none of them special, so each gets a third of c squared. Now put it beside p V equals N k T, and look what falls out. Temperature is the mean kinetic energy of a molecule." },
        { k: 'draw', h: 'Back to the cold room',
          n: "So let's settle the room. Its energy is the number of molecules, times the energy of each. Warm it from five to twenty five. Each molecule's energy goes up by seven per cent. But there's a gap under the door, so the pressure can't rise, and air leaks out. N times T hasn't moved, because N k T is p V. The heat went out with the air, and into the walls. And you feel warm because the hits are faster.",
          items: [
            { t: 'chart', x: 120, y: 170, w: 480, h: 250, vals: [100, 100, 100], to: [107.2, 93.3, 100], toAt: 3, labels: ['energy of each', 'how many', 'total energy'], cols: ['rose', 'blue', 'lime'], max: 115, show: false, at: 1 }, { t: 'line', x1: 110, y1: 202.6, x2: 610, y2: 202.6, col: 'dim', dash: [6, 6], w: 1.8, at: 1 }, { t: 'text', x: 622, y: 202, s: 'at $5\\,{}^\\circ\\text{C}$', col: 'dim', px: 18, at: 1 },
            { t: 'text', x: 200, y: 150, s: '$+7.2\\%$', al: 'c', col: 'rose', at: 3.4 }, { t: 'text', x: 360, y: 150, s: '$-6.7\\%$', al: 'c', col: 'blue', at: 4.3 }, { t: 'text', x: 520, y: 150, s: 'same', al: 'c', col: 'lime', at: 5 },
            { t: 'text', x: 660, y: 290, s: '$U = N\\times\\tfrac52kT$', px: 24, at: 1 }, { t: 'text', x: 660, y: 345, s: '$\\;\\;\\; = \\tfrac52\\,pV$', px: 24, col: 'lime', at: 5 }, { t: 'text', x: 660, y: 395, s: '$p$ and $V$ are both fixed', px: 18, col: 'dim', at: 5 }, { t: 'text', x: 360, y: 490, s: '$\\tfrac52kT$ for air: $\\tfrac32$ for moving, and $1$ for tumbling', al: 'c', px: 18, col: 'dim', at: 1 } ] },
        { k: 'tip', warn: true, h: 'Same temperature is not same speed', wrong: 'Hydrogen and oxygen at $300\\,\\text{K}$ move at the same speed', strikeAt: 2,
          p: 'The same mean $\\tfrac12mc^2$. So $c_{\\text{rms}} \\propto \\dfrac{1}{\\sqrt M}$: the light ones are faster.',
          n: "Here's the mistake to avoid. Two gases at one temperature, so the same speed? No. They have the same kinetic energy, and the light ones have to go faster to have it." },
        { k: 'q', q: 'Hydrogen ($M = 2$) and oxygen ($M = 32$) are at the same temperature. Hydrogen molecules have an rms speed that is larger by a factor of',
          qn: 'Hydrogen has molar mass two, and oxygen thirty two. At one temperature, how many times faster are the hydrogen molecules?',
          o: ['$4$', '$16$', '$8$', '$1$'], c: 0, a: '$\\sqrt{32/2} = 4$',
          fig: [{ t: 'rect', x: 600, y: 150, w: 310, h: 300, col: 'ink', lw: 4 }, ...gas(620, 170, 270, 260, 6, 200, { r: 5, col: 'gold' }, 11), ...gas(620, 170, 270, 260, 6, 50, { r: 12, col: 'blue' }, 12), { t: 'text', x: 680, y: 476, s: 'hydrogen', al: 'c', col: 'gold' }, { t: 'text', x: 830, y: 476, s: 'oxygen', al: 'c', col: 'blue' }],
          w: ['$m\\langle c^2\\rangle$ is the same, and $m$ is $16$ times smaller', 'So $c^2$ is $16$ times larger, and $c$ is $4$ times larger', '$16$ forgets the square root'],
          an: 'Four. The mass is sixteen times smaller, so the square of the speed is sixteen times larger. Then take the root.' } ] },

      { t: 'Is damp air heavy?', sub: 'Count first, weigh second', s: [
        { k: 'q', q: 'Two boxes are at the same temperature and pressure. One holds dry air, the other damp air. The damp air is',
          qn: 'Take a guess first. Two boxes, the same temperature and the same pressure. One holds dry air, the other damp air. Is the damp one heavier?',
          o: ['heavier', 'the same', 'lighter', 'heavier only if it is hot'], c: 2, a: 'Lighter',
          w: ['Same $p$, $V$ and $T$: the same number of molecules', 'Water: $18$. Nitrogen: $28$. Oxygen: $32$', 'Liquid water is heavy; single water molecules are not'],
          an: "Damp air is lighter. It feels wrong, because a muggy day is hard work. So let's see it." },
        { k: 'draw', h: 'One out, one in',
          n: "Same pressure, same volume, same temperature, so both boxes hold the same number of molecules. The gas law doesn't ask what they are. So for every water molecule that comes in, one of the others has to go. Air averages twenty nine. Water is eighteen. So the box gets lighter. On a sticky day at thirty degrees, it's nearly two per cent, enough to help build a thunderstorm.",
          items: [
            { t: 'rect', x: 110, y: 150, w: 330, h: 270, col: 'ink', lw: 4, at: 0 }, { t: 'rect', x: 520, y: 150, w: 330, h: 270, col: 'ink', lw: 4, at: 0 }, { t: 'text', x: 275, y: 126, s: 'dry', al: 'c', at: 0 }, { t: 'text', x: 685, y: 126, s: 'damp', al: 'c', at: 0 },
            ...gas(128, 168, 294, 234, 14, 45, { r: 11, at: 0 }, 21), ...gas(538, 168, 294, 234, 10, 45, { r: 11, at: 0 }, 23), ...gas(538, 168, 294, 234, 4, 45, { r: 11, at: 0, until: 2 }, 24), ...gas(538, 168, 294, 234, 4, 57, { r: 7, col: 'gold', at: 2 }, 24),
            { t: 'circle', x: 130, y: 465, r: 11, col: 'blue', fill: 'blue', at: 3 }, { t: 'text', x: 152, y: 465, s: 'air, average $29$', at: 3 }, { t: 'circle', x: 540, y: 465, r: 7, col: 'gold', fill: 'gold', at: 4 }, { t: 'text', x: 560, y: 465, s: 'water, $18$', at: 4 }, { t: 'text', x: 740, y: 465, s: '$\\rho = \\dfrac{pM}{RT}$', al: 'l', px: 22, col: 'lime', at: 5 } ] } ] },

      { t: 'Who hits whom', sub: 'Fast molecules, slow smells', s: [
        { k: 'draw', h: 'How far before it hits something?',
          n: "How far does a molecule get before it hits another? Think of it as sweeping out a tube. Anyone whose centre is within one diameter gets hit. So the tube has area pi d squared. Go on until it holds one centre, and that's the mean free path. The others are moving as well, and that brings in a root two. In the air around you, it comes to sixty six nanometres. That's seven thousand million hits a second.",
          items: [
            { t: 'line', x1: 90, y1: 160, x2: 640, y2: 160, col: 'blue', dash: [8, 6], w: 2.2, at: 1 }, { t: 'line', x1: 90, y1: 280, x2: 640, y2: 280, col: 'blue', dash: [8, 6], w: 2.2, at: 1 },
            { t: 'circle', x: '110+36*(t-12*floor(t/12))', y: 220, r: 30, col: 'gold', fill: '#8a6a2c', at: 0, dur: .3 }, ...[[300, 120 + 2, 'dim', '#47564e'], [585, 262, 'rose', '#7c4038'], [430, 330, 'dim', '#47564e']].map(([x, y, c, f]) => ({ t: 'circle', x, y, r: 30, col: c, fill: f, at: 2 })), { t: 'circle', x: 585, y: 262, r: 4, col: 'ink', fill: 'ink', at: 2 },
            { t: 'brace', x1: 665, y1: 162, x2: 665, y2: 278, col: 'blue', at: 3 }, { t: 'text', x: 682, y: 220, s: '$2d$', col: 'blue', at: 3 },
            { t: 'text', x: 110, y: 430, s: '$\\lambda = \\dfrac{1}{\\sqrt2\\,\\pi d^2\\,(N/V)}$', px: 26, col: 'lime', at: 5 }, { t: 'text', x: 520, y: 412, s: 'air in this room: $66\\,\\text{nm}$', at: 6 }, { t: 'text', x: 520, y: 450, s: '$7\\times10^{9}$ hits a second', at: 7 } ] },
        { k: 'draw', h: 'Why a smell is so slow',
          n: "Somebody opens a bottle of perfume, five metres away. At five hundred metres a second, it ought to reach you in a hundredth of a second. But look at the path. Hit, turn, hit, turn. After a hundred steps, it's about ten steps from home. The distance goes as the square root of the number. On its own, it would need more than a week to reach you. The smells you notice come on a draught.",
          items: [
            { t: 'circle', x: 398, y: 434, r: 8, col: 'rose', fill: 'rose', at: 0 }, { t: 'path', pts: walk, col: 'gold2', w: 1.7, at: 2, dur: 14 }, { t: 'text', x: 320, y: 116, s: 'one molecule, $420$ steps', al: 'c', px: 18, col: 'dim', at: 2 },
            { t: 'text', x: 650, y: 140, s: 'in a straight line:', at: 1 }, { t: 'text', x: 650, y: 195, s: '$\\dfrac{5\\,\\text{m}}{500\\,\\text{m s}^{-1}} = 0.01\\,\\text{s}$', at: 1 }, { t: 'text', x: 650, y: 280, s: '$j$ random steps:', at: 4 }, { t: 'text', x: 650, y: 320, s: 'distance $\\approx \\lambda\\sqrt j$', px: 24, col: 'lime', at: 5 }, { t: 'text', x: 650, y: 400, s: 'so $5\\,\\text{m}$ takes days', px: 22, at: 6 } ] },
        { k: 'q', q: 'A rigid sealed flask of gas is heated. What happens to the mean free path and to the number of collisions each molecule has in a second?',
          qn: 'A rigid, sealed flask of gas is heated. What happens to the mean free path, and to the number of collisions each molecule has in a second?',
          o: ['$\\lambda$ longer, collisions fewer', '$\\lambda$ shorter, collisions more', 'both stay the same', '$\\lambda$ the same, collisions more'], c: 3, a: '$\\lambda$ the same, collisions more',
          w: ['$\\lambda$ depends on $N/V$, and nothing got in or out', 'The same distance at a higher speed: less time between hits', 'Heating at constant pressure would make $\\lambda$ longer, as $N/V$ falls'],
          an: 'The path stays the same, and the hits come more often. The flask is as crowded as before. The molecules just cover the distance sooner.' } ] },

      { t: 'Air under water', sub: 'A glass, and a bell', s: [
        { k: 'draw', h: 'Push a glass into the sea',
          n: "Push an empty glass into the sea, upside down. The water comes up inside, because the air is being squashed. How deep is it when the glass is half full? Half the volume means twice the pressure. The atmosphere gives you one, so the water has to give another. And ten metres of sea water press as hard as the whole atmosphere. So, ten metres. The next halving takes twenty more.",
          items: [
            { t: 'rect', x: 90, y: 150, w: 430, h: 375, col: NO, fill: 'rgba(90,150,220,.18)', at: 0 }, { t: 'line', x1: 90, y1: 150, x2: 520, y2: 150, col: 'blue', w: 3, at: 0 },
            ...Array.from({ length: 13 }, (_, i) => ({ t: 'line', x1: 264 + 6 * i, y1: `${SINK}+110`, x2: 264 + 6 * i, y2: `${SINK}+3+110/(1+(${SINK}+55-150)/125)`, col: 'rgba(90,150,220,.75)', w: 6, at: 0, dur: .2 })), { t: 'line', x1: 260, y1: SINK, x2: 340, y2: SINK, col: 'ink', w: 4, at: 0, dur: .2 }, { t: 'line', x1: 260, y1: SINK, x2: 260, y2: `${SINK}+112`, col: 'ink', w: 4, at: 0, dur: .2 }, { t: 'line', x1: 340, y1: SINK, x2: 340, y2: `${SINK}+112`, col: 'ink', w: 4, at: 0, dur: .2 },
            { t: 'line', x1: 90, y1: 275, x2: 130, y2: 275, col: 'dim', w: 2, at: 5 }, { t: 'text', x: 138, y: 275, s: '$10\\,\\text{m}$', px: 18, at: 5 }, { t: 'line', x1: 90, y1: 400, x2: 130, y2: 400, col: 'dim', w: 2, at: 7 }, { t: 'text', x: 138, y: 400, s: '$20\\,\\text{m}$', px: 18, at: 7 },
            { t: 'text', x: 580, y: 190, s: '$pV$ is constant', px: 24, at: 1 }, { t: 'text', x: 580, y: 260, s: 'half full: $p = 2p_0$', px: 24, col: 'lime', at: 3 }, { t: 'text', x: 580, y: 330, s: '$p_0 \\;=\\; 10\\,\\text{m}$ of sea water', px: 22, at: 5 }, { t: 'text', x: 580, y: 400, s: 'quarter air: $4p_0$, at $30\\,\\text{m}$', px: 22, at: 7 } ] },
        { k: 'calc', h: 'The diving bell', q: 'A bell $3.0\\,\\text{m}$ tall, open at the bottom and full of air, is lowered until its bottom edge is $6.0\\,\\text{m}$ under the sea. How tall is the air space? ($p_0$ is $10.0\\,\\text{m}$ of sea water.)',
          qn: 'A diving bell is three metres tall, open at the bottom, and full of air. It is lowered until its bottom edge is six metres under the sea. How tall is the air space?',
          fig: [{ t: 'line', x1: 590, y1: 150, x2: 930, y2: 150, col: 'blue', w: 3 }, { t: 'path', pts: [[690, 420], [690, 285], [830, 285], [830, 420]], col: 'ink', w: 5 }, { t: 'path', pts: [[692, 375], [828, 375], [828, 420], [692, 420]], col: NO, fill: WATER, close: true }, { t: 'line', x1: 692, y1: 375, x2: 828, y2: 375, col: 'blue', w: 3 }, { t: 'brace', x1: 650, y1: 152, x2: 650, y2: 418, col: 'dim' }, { t: 'text', x: 638, y: 285, s: '$6.0$', al: 'r' }, { t: 'text', x: 760, y: 330, s: 'air', al: 'c' }, { t: 'brace', x1: 856, y1: 287, x2: 856, y2: 373, col: 'lime', step: 0 }, { t: 'text', x: 870, y: 330, s: '$h$', col: 'lime', step: 0 }, { t: 'brace', x1: 900, y1: 152, x2: 900, y2: 373, col: 'gold', step: 0 }, { t: 'text', x: 890, y: 215, s: '$3.0+h$', al: 'r', col: 'gold', step: 0 }],
          steps: [
            { s: 'Water surface inside: depth $3.0 + h$', why: 'the air meets the water there', n: 'Call the air space h. The air meets the water at a depth of three plus h, and that surface sets the pressure. Not the bottom edge.' },
            { s: 'Air pressure: $13.0 + h$ metres of sea water', why: 'add the atmosphere', n: 'Add the atmosphere, another ten metres. So the air is at thirteen plus h.' },
            { s: '$(13.0 + h)\\,h = 10.0\\times3.0$', why: '$pV$ constant, and the area cancels', n: 'Pressure times volume is what it was at the surface. Ten times three. The area cancels.' },
            { s: '$h^2 + 13h - 30 = 0 \\;\\Rightarrow\\; h = 2.0\\,\\text{m}$', why: 'the other root is negative', n: 'It is a quadratic, and a kind one. h is two metres. And to keep your feet dry, they pump more air down from the ship.' } ] } ] },

      { t: 'Olympiad corner and exam practice', sub: 'A hole that holds up a pressure', s: [
        { k: 'draw', h: 'Hot side, cold side, tiny hole',
          n: "One more, and it's strange. Two boxes of very thin gas. One's at three hundred kelvin, the other at twelve hundred. Join them with a wide tube, and the pressures even out. But through a tiny hole, molecules go one at a time. There's no push, only traffic. It settles when as many cross one way as the other. The hot ones are twice as fast, so the hot side needs only half the crowd. Half the crowd, four times the temperature, twice the pressure.",
          items: [
            { t: 'path', pts: [[470, 290], [470, 160], [130, 160], [130, 440], [470, 440], [470, 308]], col: 'blue', w: 4, at: 1 }, { t: 'path', pts: [[478, 290], [478, 160], [818, 160], [818, 440], [478, 440], [478, 308]], col: 'rose', w: 4, at: 1 },
            ...gas(150, 180, 300, 240, 20, 60, { at: 1 }, 41), ...gas(498, 180, 300, 240, 10, 120, { at: 1, col: 'rose' }, 42),
            { t: 'text', x: 300, y: 130, s: '$300\\,\\text{K}$', al: 'c', col: 'blue', at: 2 }, { t: 'text', x: 648, y: 130, s: '$1200\\,\\text{K}$', al: 'c', col: 'rose', at: 2 },
            { t: 'mover', x: `354+60*${mod(4, 0)}`, y: 299, r: 7, trail: .5, col: 'gold2', at: 6 }, { t: 'mover', x: `714-120*${mod(4, 2)}`, y: 299, r: 7, trail: .5, col: 'gold2', at: 6 },
            { t: 'text', x: 300, y: 478, s: 'pressure $p$', al: 'c', px: 22, col: 'blue', at: 8 }, { t: 'text', x: 648, y: 478, s: 'pressure $2p$', al: 'c', px: 22, col: 'rose', at: 8 } ] },
        { k: 'tip', oly: true, h: 'Balance the traffic',
          p: 'Crossings $\\propto \\dfrac NV\\,\\bar c \\;\\propto\\; \\dfrac pT\\sqrt T$. Equal both ways: $\\dfrac{p_1}{\\sqrt{T_1}} = \\dfrac{p_2}{\\sqrt{T_2}}$.',
          n: "When nothing seems to be happening, ask what's crossing each way, and set the two equal. Here that makes p over root T the same on both sides. The same idea explains evaporation." },
        { k: 'tip', h: 'Round 1: write the sentence first',
          p: '"The total number of moles is unchanged." "The pressures become equal." Then the algebra.',
          n: "For Round 1, begin with the physics in a sentence. The total number of moles is unchanged. The pressures become equal. A bare answer earns nothing, and those sentences are the method." },
        { k: 'xq', ctx: 'A diver\'s cylinder holds $12$ litres of air at $2.00\\times10^7\\,\\text{Pa}$ and $293\\,\\text{K}$. Treat it as ideal, with $M = 0.029\\,\\text{kg mol}^{-1}$. At any depth she breathes $15$ litres a minute, measured at the pressure of the water round her. ($\\rho = 1030\\,\\text{kg m}^{-3}$, $p_0 = 1.01\\times10^5\\,\\text{Pa}$)',
          ctxn: "One in the style of Round 1. A diver's cylinder holds twelve litres of air, at two times ten to the seven pascals and two hundred and ninety three kelvin. At any depth she breathes fifteen litres a minute, measured at the pressure of the water round her.",
          fig: [{ t: 'rect', x: 755, y: 230, w: 90, h: 230, col: 'gold', fill: 'rgba(232,189,98,.3)' }, { t: 'rect', x: 785, y: 200, w: 30, h: 30, col: 'ink' }, { t: 'text', x: 800, y: 330, s: '$12$ litres', al: 'c', px: 18 }, { t: 'text', x: 800, y: 370, s: '$293\\,\\text{K}$', al: 'c', px: 18 }, ...[0, 1, 2].map(i => ({ t: 'circle', x: `888+6*sin(2*t+${i * 2})`, y: `450-60*${mod(3.6, i * 1.2)}`, r: `6+1.5*${mod(3.6, i * 1.2)}`, col: 'blue' }))],
          parts: [
            { q: 'Find the mass of air in the cylinder.', m: 3, a: ['M1 $n = \\dfrac{pV}{RT}$', 'A1 $n = 98.6\\,\\text{mol}$', 'A1 mass $= 2.9\\,\\text{kg}$'],
              an: 'p V over R T is ninety eight point six moles. That is two point nine kilograms. Air is heavy when you carry it.' },
            { q: 'At $20\\,\\text{m}$, how long until $5.0\\times10^6\\,\\text{Pa}$ is left?', qn: 'She stays at twenty metres, and leaves when the cylinder is down to a quarter of its pressure. How long has she had?', m: 4,
              a: ['M1 $p = p_0 + \\rho gh = 3.03\\times10^5\\,\\text{Pa}$', 'M1 $(2.00 - 0.50)\\times10^7\\times12 = 3.03\\times10^5\\times V$', 'A1 $V = 594$ litres', 'A1 $t = 594/15 = 40$ minutes'],
              an: 'One mark for the pressure down there, about three atmospheres. One for saying that p V is the same for the gas she uses. That makes five hundred and ninety four litres, and forty minutes.' },
            { q: 'Explain why she has less time at $40\\,\\text{m}$.', qn: 'Explain why she has less time at forty metres.', m: 2,
              a: ['B1 the air she breathes is at a higher pressure', 'B1 so each litre holds more moles, and they run out sooner'],
              an: 'Each breath has the same volume but a higher pressure, so it holds more moles. It comes to about twenty four minutes.' } ] },
        { k: 'sum', p: ['$n = pV/RT$ counts the gas; the total stays the same', 'Pumping up adds; pumping out multiplies', '$\\tfrac12m\\langle c^2\\rangle = \\tfrac32kT$: temperature is kinetic energy', 'Same $p$, $V$, $T$: same number of molecules', 'Tiny hole: balance the traffic'],
          n: "So that heater never put any extra energy into the air of the room. It bought you faster molecules, and sent some of them outside. When a gas puzzles you, ask two things. How many are there? And how fast are they going?" } ] }
    ]
  });
})();
