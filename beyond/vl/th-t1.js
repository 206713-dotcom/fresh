// Heat, Entropy and Statistical Physics, topic 1. The laws. Video lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: hot and heat from it rose, cold blue, work gold, the energy inside a gas lime, entropy violet.
(function () {
  const PI = Math.PI, f3 = v => (+v).toFixed(4);
  const RO = 'rgba(246,165,138,.22)', BL = 'rgba(140,200,255,.20)', GO = 'rgba(232,189,98,.25)', LI = 'rgba(228,238,178,.16)', VI = 'rgba(201,180,255,.25)';
  // something that flies to and fro: 0…1 and back, at f rounds a second, starting at phase p
  const tri = (f, p) => `abs(2*((${f3(f)}*t+${f3(p)})-floor(${f3(f)}*t+${f3(p)}))-1)`;
  const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  // n molecules in a box from x0, width L (may be an expression), y0 to y0+H; sp = how fast
  const gas = (n, x0, L, y0, H, sp, o) => Array.from({ length: n }, (_, i) => ({ t: 'circle', x: `${x0}+(${L})*${tri(sp * (0.10 + 0.10 * rnd(i, 1)), rnd(i, 2))}`, y: `${y0}+${H}*${tri(sp * (0.16 + 0.16 * rnd(i, 3)), rnd(i, 4))}`, r: 6, w: 1, dur: 0.3, ...o }));
  const line = (x1, y1, x2, y2, col, w, at, e) => ({ t: 'line', x1, y1, x2, y2, col, w, at, ...e });
  const txt = (x, y, s, col, at, e) => ({ t: 'text', x, y, s, col, at, ...e });

  const FLAME = [{ d: 'M0 34 Q-26 32 -24 8 Q-22 -8 -8 -18 Q-10 -4 0 -2 Q-4 -26 12 -40 Q10 -22 20 -10 Q30 4 24 18 Q20 34 0 34 Z', fill: 'rose', col: 'gold2', w: 2 }, { d: 'M0 32 Q-12 30 -11 16 Q-9 6 0 2 Q10 10 11 18 Q10 31 0 32 Z', fill: 'gold2', col: 'gold2', w: 1 }];

  // p and V on the two-path board: V 0…4 L, p 0…260 kPa
  const pX = v => 130 + 130 * v, pY = p => 470 - 1.3 * p;

  // one mole of helium at 300 K doubling its volume: V in units of the first volume, p in units of the first pressure
  const qX = v => 110 + 170 * v, qY = p => 480 - 310 * p;
  const run = (f, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const v = a + (b - a) * i / n; return [v, f(v)]; });
  const area = (f, a, b) => run(f, a, b, 40).map(([v, p]) => [qX(v), qY(p)]).concat([[qX(b), qY(0)], [qX(a), qY(0)]]);

  // a Carnot loop, T_h / T_c = 2, one-atom gas: V and p = T/V
  const k = 2 ** 1.5, cX = v => 90 + 76 * v, cY = p => 490 - 172 * p;
  const leg = (f, a, b) => run(f, a, b, 30).map(([v, p]) => [cX(v), cY(p)]);
  const hotLeg = leg(v => 2 / v, 1, 2.5), fall = leg(v => 0.8 * (2.5 / v) ** (5 / 3), 2.5, 2.5 * k), coldLeg = leg(v => 1 / v, 2.5 * k, k), rise = leg(v => 2 * (1 / v) ** (5 / 3), k, 1);
  const cycle = hotLeg.concat(fall.slice(1), coldLeg.slice(1), rise.slice(1));

  BVL.add('th-t1', {
    title: 'The laws of heat',
    intro: 'A power station throws more than half of its heat into a river, and the engineers are not to blame. The first law says where every joule went. The second says why some of them had to go there.',
    chapters: [
      { t: 'Eleven hundred megawatts into a river', sub: 'And nobody made a mistake', s: [
        { k: 'draw', h: 'Where the heat of a power station goes',
          n: "This power station burns fuel, and gets nineteen hundred megawatts of heat. It sells eight hundred as electricity. The other eleven hundred warm up a river. More than half, thrown away. So are the engineers asleep? No. Give them perfect machines, with no friction at all, and they'd still have to throw away almost seven hundred. By the end, you can work that out yourself.",
          items: [
            { t: 'art', x: 90, y: 300, s: 1.7, at: 0, paths: FLAME },
            { t: 'path', pts: [[150, 200], [470, 200], [470, 390], [150, 390]], close: true, fill: RO, col: 'rose', w: 2.4, at: 0 }, txt(310, 225, 'heat in: $1905\\,\\text{MW}$', 'rose', 0.6, { al: 'c', px: 22 }),
            { t: 'path', pts: [[470, 200], [800, 130], [800, 210], [470, 280]], close: true, fill: GO, col: 'gold', w: 2.4, at: 1 }, { t: 'art', x: 850, y: 170, s: 1.5, at: 1, paths: [{ d: 'M4 -30 L-14 4 H-1 L-5 30 L14 -6 H1 Z', fill: 'gold', col: 'gold2', w: 2 }] }, txt(640, 120, '$800\\,\\text{MW}$ electricity', 'gold', 1, { al: 'c', px: 22 }),
            { t: 'path', pts: [[470, 280], [800, 380], [800, 490], [470, 390]], close: true, fill: BL, col: 'blue', w: 2.4, at: 2 }, { t: 'art', x: 810, y: 435, at: 2, paths: [{ d: 'M0 -22 Q20 -36 40 -22 T80 -22 T120 -22 M0 4 Q20 -10 40 4 T80 4 T120 4 M0 30 Q20 16 40 30 T80 30 T120 30', col: 'blue', w: 4 }] }, txt(560, 480, '$1105\\,\\text{MW}$ into the river', 'blue', 2, { al: 'c', px: 22 }),
            { t: 'flow', pts: [[160, 255], [470, 255], [800, 170]], speed: 95, n: 6, col: 'gold', r: 5, at: 1 }, ...[300, 335, 370].map((y, i) => ({ t: 'flow', pts: [[160, y], [470, y], [800, 405 + i * 30]], speed: 95, n: 6, col: i ? 'blue' : 'blue', r: 5, at: 2 })) ] },
        { k: 'pts', h: 'Two laws', p: ['First law: every joule is accounted for', 'Second law: not every joule is worth the same', 'Squeeze a gas, run an engine, melt some ice', 'Then run it all backwards, and heat a house'], at: [0, 1, 2, 2.6],
          n: "The first law keeps the accounts. Not a joule goes missing. The second law is stranger. It says that a joule in a fire is worth more than a joule in a river. That station needs both." },
      ] },

      { t: 'The accounts must balance', sub: 'The first law', s: [
        { k: 'draw', h: 'Heat in, work out',
          n: "Here's some gas in a cylinder, with a piston. Put a flame under it, and let in five hundred joules of heat. The molecules fly faster, hit the piston harder, and push it out. That push is work. Say it costs the gas two hundred joules. So how much did the gas keep? Three hundred. That's the first law. Delta U is Q plus W: heat put in, plus work done on the gas. Here W is minus two hundred, because the gas did the pushing.",
          items: [
            line(120, 130, 620, 130, 'ink', 4, 0), line(120, 290, 620, 290, 'ink', 4, 0), line(120, 130, 120, 290, 'ink', 4, 0),
            ...gas(18, 134, '236', 142, 136, 1.3, { col: 'blue', fill: 'blue', at: 0, until: 2 }), { t: 'rect', x: 378, y: 133, w: 18, h: 154, col: 'gold', fill: GO, at: 0, until: 2 },
            ...gas(18, 134, '236+150*(1-exp(-0.45*t))', 142, 136, 2.1, { col: 'rose', fill: 'rose', at: 2 }), ...[0, 6, 12, 18].map(d => line(`${378 + d}+150*(1-exp(-0.45*t))`, 133, `${378 + d}+150*(1-exp(-0.45*t))`, 287, 'gold', 6, 2, { dur: 0.15 })), line('396+150*(1-exp(-0.45*t))', 210, 660, 210, 'gold', 5, 2, { dur: 0.15 }),
            { t: 'art', x: 245, y: 336, at: 1, s: 0.95, paths: FLAME }, txt(290, 338, '$Q=+500\\,\\text{J}$', 'rose', 1, { px: 22 }), txt(676, 210, 'pushes: $200\\,\\text{J}$', 'gold', 4, { px: 22 }),
            { t: 'rect', x: 120, y: 410, w: 500, h: 34, col: 'rose', fill: RO, at: 1.4 }, txt(108, 427, 'in', 'rose', 1.4, { al: 'r', px: 18 }),
            { t: 'rect', x: 120, y: 456, w: 300, h: 34, col: 'lime', fill: LI, at: 6 }, txt(270, 473, 'kept: $300\\,\\text{J}$', 'lime', 6, { al: 'c' }), { t: 'rect', x: 420, y: 456, w: 200, h: 34, col: 'gold', fill: GO, at: 4 }, txt(520, 473, 'work: $200\\,\\text{J}$', 'gold', 4, { al: 'c' }),
            txt(785, 420, '$\\Delta U=Q+W$', 'lime', 8, { al: 'c', px: 26 }), txt(785, 468, '$300=500-200$', 'ink', 9, { al: 'c' }) ] },
        { k: 'draw', h: 'Same start, same end, different work',
          n: "Now go from here to there in two ways. Path A: expand first, then cool. Path B: cool first, then expand. The work the gas does is pressure times the change in volume. That's the area under the path. Under A, four hundred joules. Under B, only two hundred. So nobody can say how much work is in a gas, or how much heat. Those belong to the road. The energy inside depends only on where you stand. For air it goes up by two hundred and fifty, on either road.",
          items: [
            { t: 'arrow', x1: pX(0), y1: pY(0), x2: 640, y2: pY(0), col: 'axis', w: 1.8, at: 0 }, { t: 'arrow', x1: pX(0), y1: pY(0), x2: pX(0), y2: 124, col: 'axis', w: 1.8, at: 0 }, txt(146, 122, '$p$ in kPa', 'dim', 0, { px: 18 }), txt(690, 496, '$V$ in litres', 'dim', 0, { al: 'r', px: 18 }),
            ...[1, 3].map(v => txt(pX(v), 490, `$${v}$`, 'dim', 0, { al: 'c', px: 18 })), ...[100, 200].map(p => txt(118, pY(p), `$${p}$`, 'dim', 0, { al: 'r', px: 18 })),
            { t: 'circle', x: pX(1), y: pY(200), r: 7, col: 'ink', fill: 'ink', at: 0 }, { t: 'circle', x: pX(3), y: pY(100), r: 7, col: 'ink', fill: 'ink', at: 0 }, txt(pX(1) - 12, pY(200) - 20, 'start', 'ink', 0, { al: 'r', px: 18 }), txt(pX(3) + 14, pY(100), 'end', 'ink', 0, { px: 18 }),
            { t: 'rect', x: pX(1), y: pY(200), w: 260, h: 130, col: 'rgba(0,0,0,0)', fill: RO, at: 5 }, { t: 'rect', x: pX(1), y: pY(100), w: 260, h: 130, col: 'rgba(0,0,0,0)', fill: RO, at: 5, until: 6 }, { t: 'rect', x: pX(1), y: pY(100), w: 260, h: 130, col: 'rgba(0,0,0,0)', fill: 'rgba(140,200,255,.28)', at: 6 },
            { t: 'path', pts: [[pX(1), pY(200)], [pX(3), pY(200)], [pX(3), pY(100)]], col: 'rose', w: 4, at: 1, dur: 2 }, { t: 'flow', pts: [[pX(1), pY(200)], [pX(3), pY(200)], [pX(3), pY(100)]], n: 1, speed: 130, r: 8, col: 'rose', at: 1 }, txt(pX(2), pY(200) - 22, '$A$', 'rose', 1, { al: 'c', px: 24 }),
            { t: 'path', pts: [[pX(1), pY(200)], [pX(1), pY(100)], [pX(3), pY(100)]], col: 'blue', w: 4, at: 2, dur: 2 }, { t: 'flow', pts: [[pX(1), pY(200)], [pX(1), pY(100)], [pX(3), pY(100)]], n: 1, speed: 130, r: 8, col: 'blue', at: 2 }, txt(pX(2), pY(100) - 20, '$B$', 'blue', 2, { al: 'c', px: 24 }),
            txt(690, 180, '$A$: $\\;200\\,\\text{kPa}\\times2\\,\\text{L}$', 'rose', 5), txt(690, 214, '$=400\\,\\text{J}$', 'rose', 5, { px: 23 }), txt(690, 280, '$B$: $\\;100\\,\\text{kPa}\\times2\\,\\text{L}$', 'blue', 6), txt(690, 314, '$=200\\,\\text{J}$', 'blue', 6, { px: 23 }), txt(690, 390, '$\\Delta U=250\\,\\text{J}$', 'lime', 10, { px: 24 }), txt(690, 424, 'on both roads', 'lime', 10, { px: 18 }) ] },
        { k: 'q', q: 'Path A: the gas does $400\\,\\text{J}$ of work and its internal energy goes up by $250\\,\\text{J}$. How much heat went in?',
          qn: 'On path A, the gas does four hundred joules of work, and its energy goes up by two hundred and fifty. How much heat went in?',
          o: ['$150\\,\\text{J}$', '$250\\,\\text{J}$', '$400\\,\\text{J}$', '$650\\,\\text{J}$'], c: 3, a: '$Q=\\Delta U-W=250+400=650\\,\\text{J}$',
          w: ['The gas pays for the work and still ends with more', 'A has the sign of $W$ wrong: work done by the gas is $W=-400\\,\\text{J}$', 'B forgets the work, C forgets what stayed inside'],
          an: "Six hundred and fifty. The heat has to pay for the work, and for the energy that stays. A hundred and fifty is the sign mistake, as if somebody had pushed the gas." },
      ] },

      { t: 'Where a gas keeps its energy', sub: 'Places to put it', s: [
        { k: 'draw', h: 'Who gets hotter?',
          n: "One mole of helium, one mole of nitrogen, both in a steel bottle. A thousand joules go into each. Who gets hotter? A helium atom can only fly. Three directions, so three places to put energy. A nitrogen molecule is a little dumb-bell. It flies, and it also tumbles, in two ways. Five places. Every place takes the same share, half k T on average. So in nitrogen the heat is spread thinner. Helium climbs eighty degrees, nitrogen only forty eight.",
          items: [
            { t: 'rect', x: 60, y: 120, w: 250, h: 250, col: 'ink', lw: 3, at: 0 }, { t: 'rect', x: 350, y: 120, w: 250, h: 250, col: 'ink', lw: 3, at: 0 }, txt(185, 398, '$1\\,\\text{mol}$ helium', 'gold', 0, { al: 'c' }), txt(475, 398, '$1\\,\\text{mol}$ nitrogen', 'blue', 0, { al: 'c' }),
            { t: 'circle', x: `80+210*${tri(0.17, 0.1)}`, y: `140+210*${tri(0.11, 0.4)}`, r: 17, col: 'gold', fill: 'gold', at: 0 },
            ...(() => { const X = `(388+174*${tri(0.11, 0.3)})`, Y = `(158+174*${tri(0.14, 0.8)})`; return [line(`${X}-20*cos(2.2*t)`, `${Y}-20*sin(2.2*t)`, `${X}+20*cos(2.2*t)`, `${Y}+20*sin(2.2*t)`, 'blue', 7, 0), { t: 'circle', x: `${X}-20*cos(2.2*t)`, y: `${Y}-20*sin(2.2*t)`, r: 14, col: 'blue', fill: 'blue', at: 0 }, { t: 'circle', x: `${X}+20*cos(2.2*t)`, y: `${Y}+20*sin(2.2*t)`, r: 14, col: 'blue', fill: 'blue', at: 0 }]; })(),
            ...[0, 1, 2].map(i => ({ t: 'rect', x: 102 + i * 58, y: 424, w: 50, h: 34, col: 'gold', fill: GO, at: 4 })), txt(185, 486, '3: fly', 'gold', 4, { al: 'c', px: 18 }),
            ...[0, 1, 2, 3, 4].map(i => ({ t: 'rect', x: 358 + i * 48, y: 424, w: 42, h: 34, col: 'blue', fill: BL, at: i < 3 ? 6 : 6.5 })), txt(475, 486, '5: fly and tumble', 'blue', 7, { al: 'c', px: 18 }),
            txt(790, 126, 'warmer by, in kelvin', 'dim', 10, { al: 'c', px: 18 }), { t: 'chart', x: 670, y: 175, w: 240, h: 245, vals: [80.2, 48.1], labels: ['helium', 'nitrogen'], cols: ['gold', 'blue'], dp: 0, max: 86, px: 19, at: 10 }, txt(790, 486, '$U=\\tfrac f2\\,nRT$', 'lime', 8, { al: 'c', px: 24 }) ] },
        { k: 'eq', h: 'If the gas may also expand', lines: ['C_V=\\tfrac f2R', 'Q=\\Delta U+p\\,\\Delta V=nC_V\\,\\Delta T+nR\\,\\Delta T', 'C_p=C_V+R', '\\gamma=\\frac{C_p}{C_V}\\;=\\;\\tfrac53\\text{ (helium)},\\;\\;\\tfrac75\\text{ (air)}'], box: 2, at: [0, 1, 2, 3],
          n: "In a closed bottle, warming a mole by one kelvin costs f over two times R. Let it expand, and it also has to push the air away. That costs another R. Their ratio is called gamma, and we'll need it in a moment." },
        { k: 'q', q: 'A balloon holds $1\\,\\text{mol}$ of nitrogen and can stretch freely. It gets $1000\\,\\text{J}$. In the steel bottle that gave $48\\,\\text{K}$. In the balloon it gives',
          qn: 'Put that mole of nitrogen in a balloon that stretches freely. In the bottle, a thousand joules gave forty eight degrees. And in the balloon?',
          o: ['$34\\,\\text{K}$', '$48\\,\\text{K}$', '$67\\,\\text{K}$', '$80\\,\\text{K}$'], c: 0, a: '$\\Delta T=\\dfrac{1000}{\\frac72R}=34\\,\\text{K}$',
          w: ['Constant pressure: $C_p=\\tfrac52R+R=\\tfrac72R$', 'B is for a fixed volume', 'C multiplies by $\\gamma$ where it should divide', 'D is helium'],
          an: "Thirty four. Part of the heat goes into pushing the air aside, so less is left for warming. Sixty seven multiplies by gamma when it should divide." },
      ] },

      { t: 'Hot without a flame', sub: 'Squeezing fast and slow', s: [
        { k: 'draw', h: 'A wall that comes towards you',
          n: "Now push the piston in, fast, so that no heat has time to leave. Q is zero. Then all the work has to stay inside. You can see how. A molecule that hits a wall coming towards it bounces off faster, like a ball off a bat. Millions of those, and the gas is hot. That's why your bicycle pump gets warm.",
          items: [
            line(120, 150, 840, 150, 'ink', 4, 0), line(120, 350, 840, 350, 'ink', 4, 0), line(120, 150, 120, 350, 'ink', 4, 0),
            ...gas(20, 134, '640', 164, 172, 0.9, { col: 'blue', fill: 'blue', at: 0, until: 0.5 }), { t: 'rect', x: 782, y: 153, w: 20, h: 194, col: 'gold', fill: GO, at: 0, until: 0.5 },
            ...gas(20, 134, '170+470*exp(-0.9*t)', 164, 172, 2.6, { col: 'rose', fill: 'rose', at: 0.5 }), ...[0, 6, 12, 18].map(d => line(`${312 + d}+470*exp(-0.9*t)`, 153, `${312 + d}+470*exp(-0.9*t)`, 347, 'gold', 6, 0.5, { dur: 0.15 })), line('330+470*exp(-0.9*t)', 250, 900, 250, 'gold', 5, 0.5, { dur: 0.15 }),
            txt(140, 385, '$Q=0$', 'dim', 1, { px: 24 }), txt(260, 385, '$\\Delta U=W$: all of it stays', 'lime', 2, { px: 24 }),
            line(560, 420, 560, 510, 'gold', 8, 4), { t: 'arrow', x1: 556, y1: 410, x2: 500, y2: 410, col: 'gold', w: 3, at: 4 }, { t: 'arrow', x1: 400, y1: 478, x2: 535, y2: 478, col: 'blue', w: 3, at: 4 }, { t: 'arrow', x1: 535, y1: 500, x2: 300, y2: 500, col: 'rose', w: 5, at: 4.5 }, txt(390, 478, 'in', 'blue', 4, { al: 'r', px: 18 }), txt(288, 500, 'out, faster', 'rose', 4.5, { al: 'r', px: 18 }), txt(580, 465, 'the piston, coming closer', 'gold', 4, { px: 18 }) ] },
        { k: 'eq', h: 'The adiabatic rule', lines: ['dQ=0:\\quad nC_V\\,dT=-p\\,dV=-\\frac{nRT}{V}\\,dV', '\\frac{dT}{T}=-\\frac{R}{C_V}\\,\\frac{dV}{V}=-(\\gamma-1)\\,\\frac{dV}{V}', 'TV^{\\gamma-1}=\\text{const}\\qquad pV^{\\gamma}=\\text{const}'], box: 2, at: [0, 1, 2],
          n: "With no heat, the energy gained is exactly the work done. Divide by T, and each small squeeze gives a small rise in temperature. Add them all up: T times V to the gamma minus one never changes." },
        { k: 'calc', h: 'The engine with no spark plug', q: 'A diesel engine squeezes air at $300\\,\\text{K}$ and $100\\,\\text{kPa}$ to $\\tfrac1{18}$ of its volume, fast. How hot does the air get? What is its pressure? Take $\\gamma=1.4$.',
          qn: 'A diesel engine takes air at three hundred kelvin, and squeezes it, fast, to one eighteenth of its volume. Find its temperature, and its pressure.',
          fig: [
            { t: 'graph', x: 620, y: 160, w: 280, h: 270, xr: [0, 20], yr: [0, 1100], fns: [{ f: '300*x^0.4', col: 'rose', a: 1, b: 18 }], xt: [[1, '1'], [6, '6'], [12, '12'], [18, '18']], yt: [[300, '300'], [953, '953']], guides: [{ x: 18, y1: 953 }, { y: 953, x1: 18 }], trace: { x: '9.5-8.5*cos(0.5*t)' }, step: 1 },
            txt(634, 128, '$T$ in kelvin', 'dim', null, { px: 17, step: 1 }), txt(905, 470, 'squeezed how many times', 'dim', null, { px: 17, al: 'r', step: 1 }) ],
          steps: [
            { s: 'Fast: $Q=0$, so $TV^{0.4}$ stays the same', why: 'decide first what is zero', n: "Fast means Q is zero, so it's the adiabatic rule, with gamma minus one equal to nought point four." },
            { s: '$T=300\\times18^{0.4}=300\\times3.18=953\\,\\text{K}$', why: 'volume down by 18, $T$ up by $18^{0.4}$', n: 'Eighteen to the nought point four is three point one eight. Times three hundred: nine hundred and fifty three kelvin.' },
            { s: 'That is $680^\\circ\\text{C}$: the fuel lights by itself', why: 'no spark needed', n: "That's six hundred and eighty degrees Celsius. Spray in the fuel, and it burns by itself." },
            { s: '$p=100\\times18\\times3.18=5.7\\times10^3\\,\\text{kPa}$', why: '$p\\propto T/V$', n: 'The pressure goes up eighteen times for the smaller space, and again for the heat. Fifty seven times what it was.' } ] },
        { k: 'q', q: 'Helium has $\\gamma=\\tfrac53$. At $300\\,\\text{K}$ it is squeezed, fast, to $\\tfrac18$ of its volume. Its temperature becomes',
          qn: 'Your turn. Helium at three hundred kelvin is squeezed, fast, to one eighth of its volume. How hot does it get?',
          o: ['$300\\,\\text{K}$', '$689\\,\\text{K}$', '$1200\\,\\text{K}$', '$2400\\,\\text{K}$'], c: 2, a: '$300\\times8^{2/3}=1200\\,\\text{K}$',
          w: ['$\\gamma-1=\\tfrac23$, and $8^{2/3}=4$', 'A thinks no heat means no change of temperature', 'B uses the $\\gamma$ of air; D multiplies by $8$ itself'],
          an: "Twelve hundred. Gamma minus one is two thirds, and eight to the two thirds is four. Three hundred is the classic slip: no heat does not mean no change of temperature." },
        { k: 'draw', h: 'Out again: slowly, or wrapped up',
          n: "Now let a mole of helium push outwards, to twice its volume. First slowly, in a warm bath. It stays at three hundred kelvin, because heat comes in and pays for the work. That gives seventeen hundred and thirty joules. Now wrap it up, so nothing comes in. It pays from its own pocket, and cools to a hundred and eighty nine. So its pressure drops faster, and it gives less: thirteen hundred and eighty. Before any of these sums, ask what's zero. Delta U, or Q?",
          items: [
            { t: 'arrow', x1: qX(0), y1: qY(0), x2: 510, y2: qY(0), col: 'axis', w: 1.8, at: 0 }, { t: 'arrow', x1: qX(0), y1: qY(0), x2: qX(0), y2: 124, col: 'axis', w: 1.8, at: 0 }, txt(126, 122, '$p$', 'dim', 0), txt(524, 480, '$V$', 'dim', 0), txt(qX(1), 502, '$V_1$', 'dim', 0, { al: 'c' }), txt(qX(2), 502, '$2V_1$', 'dim', 0, { al: 'c' }),
            { t: 'path', pts: area(v => 1 / v, 1, 2), close: true, col: 'rgba(0,0,0,0)', fill: RO, at: 3, dur: 0.2 }, { t: 'path', pts: area(v => v ** (-5 / 3), 1, 2), close: true, col: 'rgba(0,0,0,0)', fill: 'rgba(140,200,255,.34)', at: 6, dur: 0.2 },
            { t: 'path', pts: run(v => 1 / v, 1, 2, 40).map(([v, p]) => [qX(v), qY(p)]), col: 'rose', w: 4, at: 1, dur: 2.4 }, { t: 'path', pts: run(v => v ** (-5 / 3), 1, 2, 40).map(([v, p]) => [qX(v), qY(p)]), col: 'blue', w: 4, at: 4, dur: 2.4 },
            ...[['rose', 1, 'V', 1], ['blue', 4, 'V', 5 / 3]].map(([c, at, , g]) => { const V = '(1.5-0.5*cos(0.7*t))'; return { t: 'circle', x: `110+170*${V}`, y: `480-310*exp(-${f3(g)}*ln(${V}))`, r: 8, col: c, fill: c, at: at + 0.6 }; }),
            txt(565, 170, 'slow, in a bath: $\\Delta U=0$', 'rose', 2), txt(565, 206, '$nRT\\ln2=1730\\,\\text{J}$', 'rose', 3, { px: 22 }), txt(565, 290, 'wrapped up: $Q=0$', 'blue', 5), txt(565, 326, '$T_2=300\\times2^{-2/3}=189\\,\\text{K}$', 'blue', 5, { px: 21 }), txt(565, 362, '$\\tfrac32R(300-189)=1380\\,\\text{J}$', 'blue', 6, { px: 21 }) ] },
      ] },

      { t: 'Why an engine must waste', sub: 'Round the loop, and back', s: [
        { k: 'draw', h: 'The piston has to come back',
          n: "So why throw any heat away? Because an engine has to get back to where it started. Follow the gas. Hot, it pushes the piston out, and takes in heat, Q h. Wrapped up, it pushes on, and cools. Now the piston must come back. Squeeze the gas while it's hot, and you'd pay back everything you won. So do it cold, when the gas pushes back less. But squeezing makes heat, and that heat has to go somewhere. That's Q c, into the river. The area inside the loop is the work you keep.",
          items: [
            { t: 'arrow', x1: cX(0), y1: cY(0), x2: 640, y2: cY(0), col: 'axis', w: 1.8, at: 2 }, { t: 'arrow', x1: cX(0), y1: cY(0), x2: cX(0), y2: 128, col: 'axis', w: 1.8, at: 2 }, txt(106, 126, '$p$', 'dim', 2), txt(654, 490, '$V$', 'dim', 2),
            { t: 'path', pts: cycle, close: true, col: 'rgba(0,0,0,0)', fill: GO, at: 10, dur: 0.2 },
            { t: 'path', pts: hotLeg, col: 'rose', w: 5, at: 3, dur: 1.6 }, txt(250, 262, 'hot: $Q_h$ goes in', 'rose', 3), { t: 'path', pts: fall, col: 'dim', w: 4, at: 4, dur: 1.6 }, txt(410, 385, 'wrapped up, cools', 'dim', 4, { px: 18 }),
            { t: 'path', pts: coldLeg, col: 'blue', w: 5, at: 7, dur: 1.6 }, txt(345, 466, 'cold: $Q_c$ comes out', 'blue', 9, { al: 'r' }), { t: 'path', pts: rise, col: 'dim', w: 4, at: 7.6, dur: 1.4 },
            { t: 'flow', pts: cycle, close: true, n: 1, speed: 120, r: 9, col: 'gold2', at: 8 },
            txt(286, 391, '$W$', 'gold2', 10, { al: 'c', px: 24 }),
            { t: 'boxes', px: 20, list: [{ x: 805, y: 150, w: 210, h: 58, s: 'hot: fire', col: 'rose', at: 3 }, { x: 805, y: 300, w: 150, h: 70, s: 'engine', col: 'gold', at: 3 }, { x: 805, y: 450, w: 210, h: 58, s: 'cold: river', col: 'blue', at: 9 }], at: 3 },
            { t: 'arrow', x1: 805, y1: 182, x2: 805, y2: 260, col: 'rose', w: 6, at: 3 }, txt(822, 220, '$Q_h$', 'rose', 3), { t: 'arrow', x1: 805, y1: 338, x2: 805, y2: 418, col: 'blue', w: 5, at: 9 }, txt(822, 378, '$Q_c$', 'blue', 9), { t: 'arrow', x1: 728, y1: 300, x2: 650, y2: 300, col: 'gold', w: 5, at: 10 }, txt(690, 274, '$W$', 'gold', 10, { al: 'c' }) ] },
        { k: 'def', term: 'Efficiency, and Carnot\'s limit', text: '$\\eta=\\dfrac{W}{Q_h}$, the share of the heat that becomes work. No engine working between $T_h$ and $T_c$ can beat $\\;\\eta_{\\max}=1-\\dfrac{T_c}{T_h}$, in kelvin, whatever it is made of.',
          n: "Efficiency is the work you get over the heat you pay for. Sadi Carnot, a young French engineer, found that it has a ceiling, and only the two temperatures matter: one minus T c over T h." },
        { k: 'calc', h: 'Our power station', q: 'Steam at $550^\\circ\\text{C}$, river at $20^\\circ\\text{C}$. The station is $42\\%$ efficient and sells $800\\,\\text{MW}$. How much heat goes into the river? How much would a perfect one have to throw away?',
          qn: 'Back to our station. Steam at five hundred and fifty Celsius, river at twenty, forty two per cent efficient, eight hundred megawatts sold. How much heat goes into the river? And how much from a perfect one?',
          fig: [txt(755, 128, 'of $1905\\,\\text{MW}$ of heat, in MW', 'dim', null, { al: 'c', px: 18, step: 1 }), { t: 'chart', x: 600, y: 175, w: 310, h: 240, vals: [800, 1105, 1227, 678], labels: ['sold', 'river', 'sold', 'river'], cols: ['gold', 'blue', 'gold2', 'blue'], max: 1300, px: 17, step: 1 }, txt(677, 462, 'our station', 'ink', null, { al: 'c', px: 18, step: 1 }), txt(833, 462, 'a perfect one', 'ink', null, { al: 'c', px: 18, step: 1 })],
          steps: [
            { s: '$Q_h=\\dfrac{800}{0.42}=1905\\,\\text{MW}$', why: 'work is $42\\%$ of the heat', n: 'Eight hundred is forty two per cent of the heat. So the heat is nineteen hundred and five megawatts.' },
            { s: '$Q_c=1905-800=1105\\,\\text{MW}$', why: 'first law: the rest', n: 'First law: the rest goes to the river. Eleven hundred and five.' },
            { s: '$\\eta_{\\max}=1-\\dfrac{293}{823}=0.644$', why: 'second law, in kelvin', n: 'The ceiling, in kelvin: one minus two ninety three over eight twenty three. Sixty four per cent.' },
            { s: 'River at best: $1905\\times\\dfrac{293}{823}=678\\,\\text{MW}$', why: '$Q_c/Q_h=T_c/T_h$ for a perfect engine', n: "So even a perfect engine throws away six hundred and seventy eight. That much is nature's share. The rest is ours to work on." } ] },
        { k: 'tip', warn: true, h: 'Celsius in Carnot\'s formula', wrong: '$\\eta_{\\max}=1-\\dfrac{20}{550}=96\\%$', strikeAt: 1,
          p: 'Zero Celsius is not zero heat. Add $273$ first: $1-\\dfrac{293}{823}=64\\%$. The same goes for $pV=nRT$ and $TV^{\\gamma-1}$.',
          n: "Put in Celsius, and you get ninety six per cent. Lovely, and nonsense. A difference of temperatures is the same in both, but a ratio needs kelvin." },
      ] },

      { t: 'The number that only goes up', sub: 'Entropy and the second law', s: [
        { k: 'draw', h: 'A hundred grams of ice in a warm room',
          n: "Where does that ceiling come from? From a number called entropy. When heat goes in or out, divide it by the temperature there. Put a hundred grams of ice in a warm room. To melt, it takes thirty three thousand four hundred joules. The room gives that up at two ninety three kelvin, and loses a hundred and fourteen. The ice takes it in at two seventy three, and gains a hundred and twenty two. Same heat, but it counts for more in the cold. So the total goes up, by eight.",
          items: [
            { t: 'rect', x: 60, y: 130, w: 440, h: 360, col: 'rose', fill: 'rgba(246,165,138,.10)', lw: 3, at: 3 }, txt(80, 156, 'room, $293\\,\\text{K}$', 'rose', 3),
            { t: 'art', x: 280, y: 385, s: 1.5, at: 3, paths: [{ d: 'M-46 -20 L-10 -38 L44 -24 L46 24 L6 42 L-44 28 Z', fill: 'rgba(140,200,255,.5)', col: 'blue', w: 3 }, { d: 'M-46 -20 L4 -4 L44 -24 M4 -4 L6 42', col: 'blue', w: 2 }] }, txt(280, 472, 'ice, $273\\,\\text{K}$', 'blue', 3, { al: 'c' }),
            ...[[110, 230, 205, 360], [200, 190, 245, 315], [360, 190, 315, 315], [450, 230, 355, 360]].map(p => ({ t: 'flow', pts: [[p[0], p[1]], [p[2], p[3]]], n: 4, speed: 55, r: 5, col: 'gold', at: 4 })), txt(280, 192, '$Q=33\\,400\\,\\text{J}$', 'gold', 4, { al: 'c' }),
            txt(725, 128, '$\\Delta S=\\dfrac QT$', 'violet', 2, { al: 'c', px: 26 }),
            line(545, 320, 910, 320, 'axis', 2, 5), { t: 'rect', x: 565, y: 320, w: 80, h: 120, col: 'rose', fill: RO, at: 5 }, txt(605, 458, '$-114$', 'rose', 5, { al: 'c', px: 22 }), txt(605, 486, 'room', 'rose', 5, { al: 'c', px: 18 }),
            { t: 'rect', x: 685, y: 192, w: 80, h: 128, col: 'blue', fill: BL, at: 6 }, txt(725, 340, 'ice', 'blue', 6, { al: 'c', px: 18 }), txt(780, 206, '$+122$', 'blue', 6, { px: 22 }),
            { t: 'rect', x: 805, y: 311, w: 80, h: 9, col: 'violet', fill: 'violet', at: 8 }, txt(845, 290, '$+8$', 'violet', 8, { al: 'c', px: 24 }), txt(845, 340, 'total, J/K', 'violet', 8, { al: 'c', px: 18 }) ] },
        { k: 'eq', h: 'The second law, and Carnot for free', lines: ['\\Delta S_{\\text{total}}\\ge0', '-\\frac{Q_h}{T_h}+\\frac{Q_c}{T_c}\\ge0', '\\frac{Q_c}{Q_h}\\ge\\frac{T_c}{T_h}', '\\eta=1-\\frac{Q_c}{Q_h}\\le1-\\frac{T_c}{T_h}'], box: 3, at: [1.5, 3, 4, 5],
          n: "Run that film backwards, and the total would fall. That never happens. It's the second law. Now try it on an engine: the fire loses Q h over T h, the river gains Q c over T c. The total mustn't fall, so Q c can't be too small. And there's Carnot's ceiling." },
        { k: 'draw', h: 'Take away the wall',
          n: "The strangest case. Gas on the left, nothing on the right, all well wrapped. Take away the wall. It fills the box. No work, no heat, so the same energy as before. The first law would happily let it go back, but it never does. With only a hundred molecules, the odds of all being on the left at once are one in ten to the thirty. So the entropy rose, although no heat came in. To find by how much, take a slow road between the same two states, and count its heat.",
          items: [
            { t: 'rect', x: 120, y: 125, w: 720, h: 290, col: 'ink', lw: 4, at: 0 }, line(480, 125, 480, 415, 'gold', 7, 0, { until: 2 }),
            ...gas(40, 134, '332', 139, 262, 1.5, { col: 'lime', fill: 'lime', at: 0, until: 2 }), ...gas(40, 134, '332+360*(1-exp(-1.1*t))', 139, 262, 1.5, { col: 'lime', fill: 'lime', at: 2 }),
            txt(660, 270, 'nothing', 'dim', 1, { al: 'c', until: 2 }), line(480, 125, 480, 415, 'dim', 1.6, 3, { dash: [6, 9] }),
            txt(130, 452, '$Q=W=0$: $\\Delta U=0$', 'lime', 4, { px: 22 }), txt(830, 452, 'all left: $\\left(\\tfrac12\\right)^{100}\\approx10^{-30}$', 'dim', 6, { al: 'r', px: 22 }), txt(560, 502, '$\\Delta S=nR\\ln\\frac{V_2}{V_1}=5.8\\,\\text{J/K}$ for one mole', 'violet', 7.5, { al: 'c', px: 22 }) ] },
        { k: 'q', q: '$1000\\,\\text{J}$ of heat flow from a block at $500\\,\\text{K}$ to one at $250\\,\\text{K}$. The total entropy changes by',
          qn: 'A thousand joules flow from a block at five hundred kelvin to one at two hundred and fifty. What happens to the total entropy?',
          o: ['$0$', '$+2\\,\\text{J/K}$', '$-2\\,\\text{J/K}$', '$+6\\,\\text{J/K}$'], c: 1, a: '$-\\dfrac{1000}{500}+\\dfrac{1000}{250}=+2\\,\\text{J/K}$',
          w: ['The hot block loses $2$, the cold one gains $4$', 'A is true of the energy, not of the entropy', 'C is heat flowing uphill; D adds both as gains', 'A perfect engine in between could have made $500\\,\\text{J}$ of work'],
          an: "Plus two. The hot one loses two, the cold one gains four. And something else was lost: a perfect engine between those blocks would have made five hundred joules of work. That chance is gone for good." },
      ] },

      { t: 'Running it backwards', sub: 'The heat pump', s: [
        { k: 'draw', h: 'Heat, uphill',
          n: "Now turn the engine round. Put work in, and it carries heat uphill, from cold to warm. Outside it's freezing. But freezing air is still at two hundred and seventy three kelvin. There's plenty of energy in it. The pump takes three units from out there, and one of electricity. Four arrive in the house. Nothing was created. Three of them were already there, in the wrong place. Your fridge is the same machine, moving heat from the milk into the kitchen.",
          items: [
            { t: 'rect', x: 60, y: 170, w: 230, h: 250, col: 'blue', fill: BL, lw: 3, at: 2 }, txt(175, 200, 'outside, $273\\,\\text{K}$', 'blue', 2, { al: 'c' }), { t: 'art', x: 175, y: 390, at: 2, s: 0.9, paths: [{ d: 'M0 -44 V44 M-38 -22 L38 22 M-38 22 L38 -22 M-10 -38 L0 -28 L10 -38 M-10 38 L0 28 L10 38', col: 'ink', w: 3 }] },
            { t: 'path', pts: [[660, 250], [780, 140], [900, 250], [900, 430], [660, 430]], close: true, fill: RO, col: 'rose', w: 3, at: 1 }, txt(780, 222, 'heating water', 'rose', 1, { al: 'c', px: 18 }), txt(780, 252, '$308\\,\\text{K}$', 'rose', 1, { al: 'c' }),
            { t: 'circle', x: 475, y: 310, r: 56, col: 'gold', fill: GO, w: 4, at: 0 }, txt(475, 310, 'pump', 'gold', 0, { al: 'c' }),
            ...[280, 310, 340].map(y => ({ t: 'flow', pts: [[175, y], [418, y]], n: 4, speed: 70, r: 7, col: 'blue', at: 5 })), { t: 'flow', pts: [[475, 490], [475, 368]], n: 2, speed: 70, r: 7, col: 'gold', at: 5.5 }, ...[276, 299, 322, 345].map((y, i) => ({ t: 'flow', pts: [[532, y], [760, y]], n: 4, speed: 70, r: 7, col: i ? 'blue' : 'gold', at: 6 })),
            txt(354, 250, '$3$', 'blue', 5, { al: 'c', px: 26 }), txt(500, 440, '$1$ electricity', 'gold', 5.5), txt(600, 244, '$4$', 'rose', 6, { al: 'c', px: 26 }) ] },
        { k: 'calc', h: 'How good could it be?', q: 'Outside $0^\\circ\\text{C}$, heating water at $35^\\circ\\text{C}$. What is the most heat $1\\,\\text{kWh}$ of electricity could bring in? And with water at $60^\\circ\\text{C}$?',
          qn: 'It is nought degrees outside, and the heating water is at thirty five. What is the most heat that one kilowatt hour of electricity could bring in? And with water at sixty?',
          fig: [txt(755, 128, 'heat from $1\\,\\text{kWh}$, in kWh', 'dim', null, { al: 'c', px: 18, step: 1 }), { t: 'chart', x: 600, y: 170, w: 310, h: 245, vals: [1, 4, 5.6, 8.8], labels: ['heater', 'pump', '60°', '35°'], cols: ['dim', 'gold', 'rose', 'rose'], dp: 1, max: 9.4, px: 17, step: 1 }, txt(833, 462, 'perfect pump', 'ink', null, { al: 'c', px: 18, step: 1 })],
          steps: [
            { s: 'No entropy to spare: $\\dfrac{Q_h}{T_h}=\\dfrac{Q_c}{T_c}$', why: 'the perfect machine: $\\Delta S_{\\text{total}}=0$', n: 'The best machine makes no entropy at all. So Q over T is the same on both sides.' },
            { s: '$\\dfrac{Q_h}{W}=\\dfrac{T_h}{T_h-T_c}=\\dfrac{308}{35}=8.8$', why: '$W=Q_h-Q_c$', n: 'That gives T h over the difference. Three hundred and eight over thirty five: eight point eight kilowatt hours.' },
            { s: 'At $60^\\circ\\text{C}$: $\\dfrac{333}{60}=5.6$', why: 'a higher hill', n: "At sixty degrees it's only five point six. The hill is higher. That's why heat pumps like big, lukewarm radiators." },
            { s: 'Gas $\\to$ station $\\to$ pump: $0.42\\times4=1.7$', why: 'more than the $1$ from burning it at home', n: "Real pumps reach three to five. Take four, and our wasteful station. One unit of fuel makes nought point four two of electricity, and that brings in one point seven of heat. Burn it in your own boiler, and you get one." } ] },
        { k: 'q', q: 'It is hot. You close the kitchen and leave the fridge door open all day. The kitchen',
          qn: 'It is a hot day. You close the kitchen, and leave the fridge door open. What happens to the kitchen?',
          o: ['cools down', 'stays the same', 'gets warmer', 'cools, then warms back to where it was'], c: 2, a: 'It gets warmer',
          w: ['The fridge gives out at the back all it took in at the front, plus the electricity', 'B would need a fridge that runs on nothing', 'A looks only at the front'],
          an: "It gets warmer. Whatever heat goes in at the front comes out at the back, with the electricity on top. You've bought a heater with a cold door." },
        { k: 'tip', more: true, h: 'Maxwell\'s demon pays for its notebook',
          p: 'A tiny being at a door lets fast molecules go right and slow ones left: one side heats up, for no work. The catch, found from 1961 on: to wipe one bit of its memory costs at least $k_BT\\ln2$ of heat, as much as it had won.',
          n: "Maxwell imagined a tiny demon at a door between two boxes. Fast molecules to the right, slow ones to the left. One side gets hot, for no work at all. The catch took almost a hundred years. The demon has to remember what it saw, and wiping its memory costs at least what it won." },
      ] },

      { t: 'Put it together', sub: 'Fire from a push', s: [
        { k: 'xq', ctx: 'A fire piston lights tinder with one push. It holds $10\\,\\text{cm}^3$ of air at $290\\,\\text{K}$ and $1.0\\times10^5\\,\\text{Pa}$, with $C_V=\\tfrac52R$ and $\\gamma=1.4$, and squeezes it to $\\tfrac1{20}$ of its volume without loss. Then it is held still until it is back at $290\\,\\text{K}$, the temperature of the room. ($R=8.314\\,\\text{J/(mol K)}$)',
          ctxn: 'A fire piston lights tinder with one push. It holds ten cubic centimetres of air at two hundred and ninety kelvin and ordinary pressure, and squeezes it, without loss, to one twentieth. Then you hold it still until it is back at room temperature.',
          parts: [
            { q: 'Find the highest temperature of the air.', m: 2,
              a: ['M1 $Q=0$: $T_2=290\\times20^{0.4}$', 'A1 $T_2=961\\,\\text{K}$'],
              an: 'The method mark is for two hundred and ninety times twenty to the nought point four. That makes nine hundred and sixty one kelvin.' },
            { q: 'Find the work done on the air.', m: 3,
              a: ['M1 $n=\\dfrac{pV}{RT}=4.15\\times10^{-4}\\,\\text{mol}$', 'M1 $W=\\Delta U=n\\cdot\\tfrac52R\\,(961-290)$', 'A1 $W=5.8\\,\\text{J}$'],
              w: '$p\\,\\Delta V$ with the starting pressure gives under $1\\,\\text{J}$: the pressure is not constant.',
              an: 'First the amount of gas, from p V over R T. With no heat, the work is the change in energy: five point eight joules. Pressure times change of volume scores nothing, because the pressure keeps climbing.' },
            { q: 'While it cools, the entropy of the air falls by $0.0103\\,\\text{J/K}$. Show that the second law still holds.', qn: 'While it cools, the entropy of the air falls by nought point nought one nought three joules per kelvin. Show that the second law still holds.', m: 3,
              a: ['B1 All $5.8\\,\\text{J}$ go into the room as heat', 'M1 $\\Delta S_{\\text{room}}=\\dfrac{5.8}{290}=+0.0200\\,\\text{J/K}$', 'A1 Total $\\approx+0.010\\,\\text{J/K}>0$'],
              an: 'All five point eight joules end up in the room. Divide by two hundred and ninety, and the room gains nought point nought two. That is more than the air lost, so the total goes up.' } ] },
        { k: 'sum', p: ['First law: $\\Delta U=Q+W$. $U$ belongs to the state, $Q$ and $W$ to the road', 'Fast: $Q=0$ and $TV^{\\gamma-1}$ stays. Slow in a bath: $\\Delta U=0$', 'Entropy: $\\Delta S=\\dfrac QT$, and the total never falls', 'So $\\eta\\le1-\\dfrac{T_c}{T_h}$, always in kelvin', 'Backwards: $\\dfrac{Q_h}{W}\\le\\dfrac{T_h}{T_h-T_c}$'], at: [1, 2, 4, 5, 6],
          n: "So, back to the river. The first law counts the joules. Squeeze a gas fast, and it's hot with no flame. But the count alone would let ice grow in a warm room. The second law forbids it, because the total entropy never falls. That's why every engine pays its share to the cold. Turn it round, and you heat a house with four units for the price of one. The lectures add why mountains are cold, and what you lose by mixing hot water with cold." },
      ] },
    ],
  });
})();
