// BPhO Round 2, 4.1: The first law and gas processes. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: the gas blue, heat and temperature rose, pushes and work gold, answers lime, walls ink, distances dim.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(2), f4 = x => +x.toFixed(4);
  // a straight-line table as one expression in u
  const table = (ts, xs, u) => {
    const s = ts.slice(1).map((t, i) => (xs[i + 1] - xs[i]) / (t - ts[i])), n = s.length, c = s.slice(1).map((v, i) => (v - s[i]) / 2), b = (s[0] + s[n - 1]) / 2;
    const a = xs[0] - b * ts[0] - c.reduce((q, v, i) => q + v * Math.abs(ts[0] - ts[i + 1]), 0);
    return `(${f4(a)}+(${f4(b)})*${u}` + c.map((v, i) => `+(${f4(v)})*abs(${u}-${f4(ts[i + 1])})`).join('') + ')';
  };
  const loop = T => `(t-${f4(T)}*floor(t/${f4(T)}))`;
  const pos = z => `((${z}+abs(${z}))/2)`;
  // a number that runs to and fro between 0 and 1: v crossings a second, starting at p
  const tri = (v, p) => `abs(${f4(v)}*t+${f4(p)}-2*floor((${f4(v)}*t+${f4(p)})/2)-1)`;
  const rnd = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
  const dot = (x, y, o = {}) => ({ t: 'circle', x, y, r: 5, fill: 'blue', col: 'blue', dur: .1, ...o });
  // n molecules in a box whose walls may be expressions
  const gas = (n, x0, y0, w, h, o = {}, v = .5, seed = 1) => Array.from({ length: n }, (_, i) => dot(`${x0}+(${w})*${tri(v * (.6 + .8 * rnd(i, seed)), 2 * rnd(i, seed + 1))}`, `${y0}+(${h})*${tri(v * (.6 + .8 * rnd(i, seed + 2)), 2 * rnd(i, seed + 3))}`, o));
  const thermo = (x, y, h, ex, o = {}) => [{ t: 'rect', x: x - 11, y, w: 22, h, col: 'dim', ...o }, { t: 'line', x1: x, y1: y + h - 3, x2: x, y2: ex, col: 'rose', w: 14, dur: .1, ...o }];

  // the empty bottle fills: each molecule falls from outside, through the neck, and then flies about
  const BT = 13, BU = loop(BT), fillers = (n, o) => Array.from({ length: n }, (_, i) => {
    const t0 = 1.2 + i * .13, x0 = 250 + 300 * rnd(i, 5), y0 = 118 + 66 * rnd(i, 6), ts = [0, t0, t0 + .5, t0 + .8], xs = [x0, x0, 385 + 30 * rnd(i, 7), 385 + 30 * rnd(i, 8)], ys = [y0, y0, 205, 262];
    for (let k = 0, t = t0 + .8; t < BT; k++) { t += .55 + .3 * rnd(i, 20 + k); ts.push(t); xs.push(275 + 250 * rnd(i, 40 + k)); ys.push(282 + 206 * rnd(i, 60 + k)); }
    return dot(table(ts, xs, BU), table(ts, ys, BU), o);
  });
  const bottle = (o = {}) => [{ t: 'path', pts: [[375, 200], [375, 265], [262, 265], [262, 500], [538, 500], [538, 265], [425, 265], [425, 200]], col: 'ink', w: 5, ...o }];

  // the lump of air outside is pushed in through the neck (the lump's far side moves at 30 px a second)
  const LT = 13, LU = loop(LT), LS = 30, lump = (n, o, u = LU) => Array.from({ length: n }, (_, i) => {
    const d = 12 + 268 * (i + .5) / n, x0 = 560 + d, y0 = 200 + 220 * rnd(i, 11), t1 = d / LS, ts = [0, Math.max(.05, t1 - .5), t1 + .1, t1 + .6], yn = 300 + 26 * rnd(i, 12), xs = [x0, 560 + Math.max(4, d - LS * Math.max(.05, t1 - .5)), 556, 480], ys = [y0, y0, yn, yn];
    for (let k = 0, t = t1 + .6; t < LT; k++) { t += .6 + .4 * rnd(i, 80 + k); ts.push(t); xs.push(150 + 300 * rnd(i, 100 + k)); ys.push(214 + 196 * rnd(i, 120 + k)); }
    return dot(table(ts, xs, u), table(ts, ys, u), o);
  });
  const LX = `(840-${LS}*${table([0, 9, 9.4, LT], [0, 9, 9.33, 9.33], LU)})`;

  // sound: a piston starts to move at U; the squeeze runs ahead at V. Every slice of gas moves only when the news arrives
  const U = 13, V = 78, SU = loop(9.4), slices = (o, u = SU) => Array.from({ length: 52 }, (_, i) => { const x0 = 126 + i * 14.6, x = `${f1(x0)}+${U}*${pos(`(${u}-${f4((x0 - 120) / V)})`)}`; return { t: 'line', x1: x, y1: 224, x2: x, y2: 376, col: 'blue', w: 2.2, dur: .1, ...o }; });

  // two cylinders: sand poured slowly, and a brick dropped (heights from the sums: 0.610 and 0.643 of the start)
  const BL = 490, H0 = 250, brickT = loop(9), bh = (() => { const ts = [0], hs = [H0]; for (let t = .7; t < 6; t += .16) { const q = t - .7; ts.push(t); hs.push(H0 * (.643 + .357 * Math.exp(-.95 * q) * Math.cos(4.2 * q))); } ts.push(6.2, 9.1); hs.push(H0 * .643, H0 * .643); return table(ts, hs, brickT); })();
  const sh = table([0, .7, 6, 9.1], [H0, H0, H0 * .61, H0 * .61], brickT);
  const cyl = (x, h, o) => [{ t: 'path', pts: [[x - 85, 200], [x - 85, BL + 4], [x + 85, BL + 4], [x + 85, 200]], col: 'ink', w: 4, ...o }, ...gas(12, x - 74, `${BL - 8}-(${h})+20`, 148, `(${h})-26`, o, .6, x), { t: 'line', x1: x - 78, y1: `${BL}-${h}`, x2: x + 78, y2: `${BL}-${h}`, col: 'gold2', w: 14, dur: .1, ...o }];

  // the mountain: a lump of air climbs the left slope and grows
  const MU = loop(11), mx = table([0, 1, 9, 11.1], [110, 110, 345, 345], MU), my = table([0, 1, 9, 11.1], [440, 440, 168, 168], MU), mr = table([0, 1, 9, 11.1], [19, 19, 37, 37], MU);
  const MY = z => 480 - 128 * z, MX = T => 625 + 9 * T;   // the graph: height in km, temperature in degrees

  BVL.add('b2-4-1', {
    title: 'The first law and gas processes',
    intro: 'An empty bottle, filled with ordinary room air, gets hotter than boiling water. One energy account explains it, and the same account gives a ball that bounces on air, the speed of sound, and the cold at the top of a mountain.',
    chapters: [
      { t: 'The bottle that heats itself', sub: 'Nobody lit a flame', s: [
        { k: 'draw', h: 'Fill an empty bottle with room air',
          n: "Here's a strong bottle with nothing in it. Not even air. The room is at twenty degrees. Open the tap, and the air rushes in. Look at the thermometer. A hundred and thirty seven degrees! Hot enough to boil water, and all we did was let room air in. So where did the heat come from?",
          items: [
            ...bottle({ at: 0 }), { t: 'text', x: 400, y: 385, s: 'nothing', al: 'c', px: 22, col: 'dim', at: .4, until: 2.9 },
            ...fillers(26, { at: 2.9 }),
            { t: 'text', x: 150, y: 150, s: 'room air', al: 'c', px: 19, col: 'blue', at: 2 }, { t: 'text', x: 150, y: 178, s: '$20{}^\\circ\\text{C}$', al: 'c', px: 22, at: 2 },
            ...thermo(690, 180, 320, table([0, 1.2, 5, BT + .1], [452, 452, 226, 226], BU), { at: 2.9 }),
            { t: 'text', x: 716, y: 452, s: '$20{}^\\circ\\text{C}$', px: 20, at: 3 }, { t: 'text', x: 716, y: 292, s: '$100{}^\\circ\\text{C}$', px: 20, col: 'dim', at: 4 }, { t: 'text', x: 716, y: 226, s: '$137{}^\\circ\\text{C}$', px: 28, col: 'rose', at: 5 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', at: [0, .5, 1, 1.5, 2],
          p: ['Keep an energy account for a gas: heat, work, internal energy', 'Handle a change with no heat', 'Explain the bottle', 'Find the period of a ball on air, and the speed of sound', 'Say how cold it is up a mountain'],
          n: "It takes one law, and one habit: draw a line round some gas, and keep an account of what crosses it." } ] },

      { t: 'One account', sub: 'Heat in, work out, and what stays', s: [
        { k: 'draw', h: 'Two ways in',
          n: "How do you give energy to a gas? Put something hot against it, and heat flows in. Or move a wall. Watch the piston come in. The molecules hit a wall that's coming towards them, and bounce off faster, like a ball off a racket. The gas gets hotter, with no heat at all. When it backs away, they come off slower, and the gas cools.",
          items: [
            { t: 'path', pts: [[640, 200], [90, 200], [90, 430], [640, 430]], col: 'ink', w: 5, at: 0 },
            ...gas(20, 102, 212, '(390+110*cos(0.8*t))', 206, { at: 0 }, .55, 3),
            { t: 'line', x1: '510+110*cos(0.8*t)', y1: 206, x2: '510+110*cos(0.8*t)', y2: 424, col: 'gold2', w: 18, at: 0, dur: .1 }, { t: 'line', x1: '520+110*cos(0.8*t)', y1: 315, x2: '640+110*cos(0.8*t)', y2: 315, col: 'gold2', w: 7, at: 0, dur: .1 },
            { t: 'arrow', x1: 200, y1: 500, x2: 200, y2: 440, col: 'rose', at: 1 }, { t: 'text', x: 220, y: 488, s: 'heat in, $Q$', px: 22, col: 'rose', at: 1 },
            { t: 'text', x: 470, y: 488, s: 'work, $W$', px: 22, col: 'gold', at: 2 }, { t: 'text', x: 410, y: 150, s: 'a wall that comes towards you sends you back faster', al: 'c', px: 20, at: 3.5 },
            { t: 'text', x: 800, y: 480, s: 'slower: it cools', al: 'c', px: 20, col: 'blue', at: 6 } ] },
        { k: 'eq', h: 'The first law', lines: ['Q = \\Delta U + W', 'W = \\int p\\,dV', 'U = nC_VT = \\frac{pV}{\\gamma - 1}'], box: 2, note: '$W$: work done by the gas. $\\gamma = \\tfrac75$ for air (two atoms), $\\tfrac53$ for helium (one).',
          n: "So here's the account. The heat you put in goes two ways. Some stays, as internal energy. Some leaves, as work done by the gas. Work is the area under a graph of pressure against volume. And internal energy has a short form: p V, over gamma minus one. For air, that's two and a half times p V. No temperature needed, and no moles." },
        { k: 'q', q: 'For a sample of air, $pV$ goes from $300\\,\\text{J}$ to $500\\,\\text{J}$. Its internal energy rises by',
          qn: 'For a sample of air, p V goes from three hundred joules to five hundred. By how much does its internal energy rise?',
          o: ['$80\\,\\text{J}$', '$200\\,\\text{J}$', '$500\\,\\text{J}$', '$700\\,\\text{J}$'], c: 2, a: '$500\\,\\text{J}$',
          w: ['$\\Delta U = \\dfrac{\\Delta(pV)}{\\gamma-1} = \\dfrac{200}{0.4}$', '$700\\,\\text{J}$ would be the heat needed at constant pressure', '$80\\,\\text{J}$ multiplies by $0.4$'],
          an: 'Five hundred joules. The change in p V is two hundred, and dividing by nought point four gives two and a half times as much.' } ] },

      { t: 'Too quick for heat', sub: 'The adiabatic change', s: [
        { k: 'draw', h: 'Two ways to expand',
          n: "Let a gas expand. First slowly, in a metal can, so heat leaks in and the temperature stays put. The pressure falls like one over V. Now do it quickly, or with insulated walls. No heat gets in. The gas still does work, so it pays from its own energy, and cools. Its pressure falls faster. That's called an adiabatic change, and its line is steeper, by a factor gamma.",
          items: [
            { t: 'graph', x: 130, y: 130, w: 520, h: 340, xr: [0, 4.4], yr: [0, 2.5], fns: [{ f: '2/x', col: 'blue', from: .8 }], at: 1 }, ...[[248, '$V$'], [366, '$2V$'], [603, '$4V$']].map(([x, q]) => ({ t: 'text', x, y: 490, s: q, al: 'c', px: 18, at: 1 })), { t: 'text', x: 118, y: 198, s: '$2p$', al: 'r', px: 18, at: 1 }, { t: 'text', x: 118, y: 334, s: '$p$', al: 'r', px: 18, at: 1 },
            { t: 'text', x: 690, y: 490, s: 'volume', al: 'c', px: 19, at: 1 }, { t: 'text', x: 116, y: 118, s: 'pressure', px: 19, at: 1 },
            { t: 'graph', x: 130, y: 130, w: 520, h: 340, xr: [0, 4.4], yr: [0, 2.5], fns: [{ f: '2/x^1.4', col: 'rose', from: .86 }], at: 3 },
            { t: 'text', x: 390, y: 296, s: 'steady temperature', px: 20, col: 'blue', at: 2 }, { t: 'text', x: 246, y: 424, s: 'no heat', px: 20, col: 'rose', al: 'c', at: 4 },
            { t: 'circle', x: `130+520/4.4*(1+2.9*(1-cos(0.9*t))/2)`, y: `470-340/2.5*2/(1+2.9*(1-cos(0.9*t))/2)`, r: 9, fill: 'blue', col: 'blue', at: 2, until: 5 }, { t: 'circle', x: `130+520/4.4*(1+2.9*(1-cos(0.9*t))/2)`, y: `470-340/2.5*2/(1+2.9*(1-cos(0.9*t))/2)`, r: 9, fill: 'blue', col: 'blue', at: 5 },
            { t: 'circle', x: `130+520/4.4*(1+2.9*(1-cos(0.9*t))/2)`, y: `470-340/2.5*2*exp(-1.4*ln(1+2.9*(1-cos(0.9*t))/2))`, r: 9, fill: 'rose', col: 'rose', at: 5 },
            { t: 'text', x: 805, y: 210, s: 'slow: heat leaks in', al: 'c', px: 20, col: 'blue', at: 1 }, { t: 'text', x: 805, y: 250, s: '$pV = $ constant', al: 'c', px: 24, at: 2 },
            { t: 'text', x: 805, y: 350, s: 'quick: $Q = 0$', al: 'c', px: 20, col: 'rose', at: 3 }, { t: 'text', x: 805, y: 390, s: '$pV^\\gamma = $ constant', al: 'c', px: 24, at: 7 } ] },
        { k: 'eq', h: 'Where the power gamma comes from', lines: ['dU = -p\\,dV', '\\frac{p\\,dV + V\\,dp}{\\gamma-1} = -p\\,dV', '\\frac{dp}{p} = -\\gamma\\,\\frac{dV}{V}', 'pV^\\gamma = \\text{const.}, \\qquad TV^{\\gamma-1} = \\text{const.}'], box: 2, note: 'Needs: no heat, and slow enough for the gas to have one pressure.',
          n: "No heat, so the rise in U is minus p d V. Write U as p V over gamma minus one, and tidy up. Squeeze the volume by one per cent, and the pressure goes up by gamma per cent. Remember that line. It does the rest of the lesson. Add up the small changes, and you get p V to the gamma." },
        { k: 'calc', h: 'The fire piston', q: 'Air in a narrow tube is at $295\\,\\text{K}$, $1.0\\times10^5\\,\\text{Pa}$, volume $4.0\\,\\text{cm}^3$. A plunger is slammed in, to one twentieth of the volume. Find the temperature, and the work done on the air.',
          qn: 'Slam a plunger into a tube of room air, to one twentieth of the volume. How hot does it get, and how much work does it take?',
          fig: [ { t: 'path', pts: [[690, 130], [690, 480], [770, 480], [770, 130]], col: 'ink', w: 5 }, { t: 'art', x: 730, y: `140+315*${table([0, 2, 2.35, 6, 7, 8.1], [0, 0, 1, 1, 0, 0], loop(8))}`, paths: [{ d: 'M-36 0 L36 0 L36 -24 L6 -24 L6 -110 L-6 -110 L-6 -24 L-36 -24 Z', fill: 'gold2', col: 'gold' }], dur: .1 }, { t: 'circle', x: 730, y: 470, r: 7, fill: 'rose', col: 'rose' }, { t: 'text', x: 790, y: 470, s: 'cotton', px: 19, col: 'rose' }, { t: 'text', x: 790, y: 300, s: '$295\\,\\text{K}$', px: 21 }, { t: 'text', x: 790, y: 340, s: '$978\\,\\text{K}$', px: 25, col: 'rose', step: 1 } ],
          steps: [
            { s: 'Quick, so $Q = 0$: $\\;TV^{\\gamma-1}$ is constant', why: 'no time for heat to leave', n: 'Slammed means quick, so no heat. Then T times V to the gamma minus one stays constant.' },
            { s: '$T = 295\\times20^{0.4} = 978\\,\\text{K}$', why: '$\\gamma - 1 = 0.4$', n: 'Twenty to the power nought point four is three point three. That gives nine hundred and seventy eight kelvin.' },
            { s: '$p_1V_1 = 10^5\\times4.0\\times10^{-6} = 0.40\\,\\text{J}$', why: 'the short form of $U$ needs only $pV$', n: 'For the work, start with p V. It is nought point four of a joule.' },
            { s: '$W_{\\text{on}} = \\Delta U = 2.5\\times0.40\\times2.31 = 2.3\\,\\text{J}$', why: '$pV \\propto T$, so it rises by $3.31 - 1$ times', n: 'And p V goes up with temperature. So the work is two point three joules. Cotton in the tube bursts into flame, for about the energy it takes to lift an apple over your head.' } ] } ] },

      { t: 'Back to the bottle', sub: 'Who did the work?', s: [
        { k: 'draw', h: 'Draw the line round the right air',
          n: "Now, the bottle. The gas in it keeps changing. So draw the line round all the air that's going to end up inside. At first it sits out in the room. Then it goes in. But look what's behind it. The rest of the atmosphere, following it all the way, and pushing. That's a piston. It does work on our air, and nothing inside pushes back.",
          items: [
            { t: 'path', pts: [[560, 292], [480, 292], [480, 200], [130, 200], [130, 426], [480, 426], [480, 334], [560, 334]], col: 'ink', w: 5, at: 0 },
            ...lump(26, { at: 2, until: 4 }, '0'), { t: 'line', x1: 840, y1: 188, x2: 840, y2: 438, col: 'gold', w: 3, at: 2, until: 4 }, { t: 'line', x1: 560, y1: 188, x2: 840, y2: 188, col: 'gold', w: 3, at: 2, until: 4 }, { t: 'line', x1: 560, y1: 438, x2: 840, y2: 438, col: 'gold', w: 3, at: 2, until: 4 },
            ...lump(26, { at: 4 }),
            { t: 'line', x1: 560, y1: 188, x2: LX, y2: 188, col: 'gold', w: 3, dur: .1, at: 4 }, { t: 'line', x1: 560, y1: 438, x2: LX, y2: 438, col: 'gold', w: 3, dur: .1, at: 4 }, { t: 'line', x1: LX, y1: 188, x2: LX, y2: 438, col: 'gold', w: 3, dur: .1, at: 4 }, { t: 'line', x1: 560, y1: 188, x2: 560, y2: 292, col: 'gold', w: 3, at: 2 }, { t: 'line', x1: 560, y1: 334, x2: 560, y2: 438, col: 'gold', w: 3, at: 2 },
            { t: 'text', x: 700, y: 150, s: 'the air that will end up inside', al: 'c', px: 20, col: 'gold', at: 2 },
            ...[230, 313, 396].map(y => ({ t: 'arrow', x1: `${LX}+84`, y1: y, x2: `${LX}+8`, y2: y, col: 'rose', at: 4, dur: .1 })), { t: 'text', x: 760, y: 490, s: 'the atmosphere pushes: $p_0$', al: 'c', px: 21, col: 'rose', at: 6 },
            { t: 'text', x: 305, y: 490, s: 'vacuum: no push back', al: 'c', px: 20, at: 7.5 } ] },
        { k: 'eq', h: 'The account for that air', lines: ['W_{\\text{on}} = p_0V_{\\text{out}} = nRT_0', 'nC_V(T - T_0) = nRT_0', 'T = \\frac{C_V + R}{C_V}\\,T_0 = \\gamma T_0', '1.4\\times293\\,\\text{K} = 410\\,\\text{K} = 137{}^\\circ\\text{C}'], box: 2, note: 'No size of bottle in it, and no pressure. Real walls soon take the heat away.',
          n: "The atmosphere pushes with pressure p nought, through the volume our air had outside. That's p V, so it's n R T nought. No heat, no work on a vacuum. So all of it becomes internal energy. And out comes gamma times the room temperature. Four hundred and ten kelvin. The size of the bottle doesn't matter. Real glass soaks that heat up within seconds, so you have to be quick to catch it." },
        { k: 'tip', warn: true, h: 'Is it not a free expansion?', wrong: 'Air rushing into a vacuum does no work, so its temperature stays the same.', strikeAt: 1,
          p: 'In a free expansion, a fixed amount of gas spreads inside a closed box. Nothing outside moves, so $W = 0$ and $Q = 0$. Here the atmosphere comes in behind the gas and does work $nRT_0$ on it.',
          n: "Air rushing into a vacuum does no work, so the temperature can't change. Wrong account. That's gas spreading inside a closed box, where nothing outside moves. Here the whole sky is pushing from behind." },
        { k: 'q', q: 'The same bottle is filled inside a tent full of helium at $300\\,\\text{K}$. The helium in the bottle is at',
          qn: 'Do it again, in a tent full of helium at three hundred kelvin. How hot is the helium in the bottle?',
          o: ['$420\\,\\text{K}$', '$500\\,\\text{K}$', '$300\\,\\text{K}$', '$750\\,\\text{K}$'], c: 1, a: '$500\\,\\text{K}$',
          fig: [ { t: 'path', pts: [[590, 480], [750, 170], [910, 480]], close: true, fill: 'rgba(232,189,98,.08)', col: 'gold', w: 4 }, { t: 'path', pts: [[738, 330], [738, 360], [690, 360], [690, 466], [810, 466], [810, 360], [762, 360], [762, 330]], col: 'ink', w: 4 }, ...gas(9, 696, 366, 108, 94, {}, .5, 4), { t: 'text', x: 750, y: 290, s: 'helium', al: 'c', px: 20, col: 'blue' } ],
          w: ['One atom: $\\gamma = \\tfrac53$, so $T = \\tfrac53\\times300$', 'The same work per mole, but fewer ways to hold energy, so it gets hotter', '$420\\,\\text{K}$ uses the $\\gamma$ of air'],
          an: 'Five hundred kelvin. Gamma is five thirds for single atoms. Same work per mole, but no spinning to share it with.' } ] },

      { t: 'A spring made of air', sub: 'Measure gamma with a clock', s: [
        { k: 'draw', h: 'A ball that bounces on air',
          n: "Take a big jar of air, with a glass tube in its neck. Drop in a steel ball that just fits. It bobs up and down, slowly, on the air. Push it down, and the air is squeezed, so the pressure goes up and throws it back. Too high, and the pressure drops, so it falls again. The air is a spring. And we already know how pressure answers a small squeeze.",
          items: [
            { t: 'path', pts: [[300, 112], [300, 290], [180, 290], [180, 500], [470, 500], [470, 290], [350, 290], [350, 112]], col: 'ink', w: 5, at: 0 }, ...gas(20, 194, 304, 262, 182, { at: 0 }, .4, 9),
            { t: 'circle', x: 325, y: '205+42*cos(1.9*t)', r: 23, fill: 'gold2', col: 'gold', at: 1, until: 3, dur: .1 }, { t: 'circle', x: 325, y: '205+42*cos(1.9*t)', r: 23, fill: 'gold2', col: 'gold', at: 3, dur: .1 },
            { t: 'line', x1: 372, y1: 205, x2: 450, y2: 205, col: 'dim', dash: [6, 6], w: 2, at: 3 }, { t: 'arrow', x1: 410, y1: 205, x2: 410, y2: '205+42*cos(1.9*t)', col: 'lime', hs: 9, at: 3, dur: .1 }, { t: 'text', x: 426, y: 230, s: '$x$', px: 22, col: 'lime', at: 3 },
            { t: 'text', x: 145, y: 400, s: '$V$', al: 'c', px: 26, col: 'blue', at: 3 }, { t: 'text', x: 280, y: 128, s: 'area $A$', al: 'r', px: 19, at: 3 },
            { t: 'text', x: 720, y: 220, s: 'pushed down by $x$', al: 'c', px: 21, at: 3 }, { t: 'text', x: 720, y: 262, s: 'volume falls by $Ax$', al: 'c', px: 21, at: 3.5 },
            { t: 'text', x: 720, y: 340, s: '$\\dfrac{\\delta p}{p} = \\gamma\\,\\dfrac{Ax}{V}$', al: 'c', px: 28, col: 'gold', at: 6 } ] },
        { k: 'eq', h: 'The stiffness of air', lines: ['p = p_0 + \\frac{mg}{A} \\quad\\text{(at rest)}', 'F = A\\,\\delta p = \\frac{\\gamma pA^2}{V}\\,x', 'T = 2\\pi\\sqrt{\\frac mk} = 2\\pi\\sqrt{\\frac{mV}{\\gamma pA^2}}'], box: 2, note: 'A force proportional to $x$ and back towards the middle: simple harmonic motion.',
          n: "At rest, the air holds up the atmosphere, and the ball. Move by x, and the extra force is the area times the change in pressure. It's proportional to x, and it pushes back. Simple harmonic motion, with gamma p A squared over V as the spring constant. So a clock can measure gamma." },
        { k: 'calc', h: 'Gamma from ten swings', q: 'Jar $6.0$ litres, tube $16\\,\\text{mm}$ across, ball $16.6\\,\\text{g}$, $p_0 = 1.01\\times10^5\\,\\text{Pa}$. Ten swings take $8.3\\,\\text{s}$. Find $\\gamma$.',
          qn: 'A six litre jar, a tube sixteen millimetres across, and a ball of sixteen point six grams. Ten swings take eight point three seconds. Find gamma.',
          fig: [ { t: 'path', pts: [[725, 130], [725, 270], [640, 270], [640, 460], [860, 460], [860, 270], [775, 270], [775, 130]], col: 'ink', w: 4 }, { t: 'circle', x: 750, y: `200+30*cos(${f4(2 * PI / .83)}*t)`, r: 22, fill: 'gold2', col: 'gold', dur: .1 }, { t: 'text', x: 750, y: 370, s: '$6.0$ litres', al: 'c', px: 20, col: 'blue' }, { t: 'text', x: 800, y: 200, s: '$0.83\\,\\text{s}$', px: 20, col: 'lime' } ],
          steps: [
            { s: '$A = \\pi(0.0080)^2 = 2.01\\times10^{-4}\\,\\text{m}^2$', why: 'half the diameter, in metres', n: 'The area first. Two point nought one times ten to the minus four square metres.' },
            { s: '$p = p_0 + \\dfrac{mg}{A} = 1.018\\times10^5\\,\\text{Pa}$', why: 'the ball adds less than one per cent', n: 'The pressure at rest. The ball adds under one per cent.' },
            { s: '$\\gamma = \\dfrac{4\\pi^2mV}{pA^2T^2}$', why: 'square the period and turn it round', n: 'Square the period, and turn it round for gamma.' },
            { s: '$\\gamma = 1.39$', why: '$T = 0.83\\,\\text{s}$; air should give $1.40$', n: 'One point three nine. The area is squared, so the diameter comes in to the fourth power. Measure that best.' } ] },
        { k: 'q', q: 'The same mass of ball, a jar of four times the volume, a tube twice as wide. The period becomes',
          qn: 'Use a jar four times as big, and a tube twice as wide, with the same mass of ball. What happens to the period?',
          o: ['half', 'the same', 'double', '4 times'], c: 0, a: 'half as long',
          fig: [ { t: 'path', pts: [[624, 260], [624, 370], [597, 370], [597, 446], [673, 446], [673, 370], [646, 370], [646, 260]], col: 'ink', w: 4 }, { t: 'circle', x: 635, y: '315+28*cos(3*t)', r: 8, fill: 'gold2', col: 'gold', dur: .1 }, { t: 'path', pts: [[788, 180], [788, 290], [732, 290], [732, 446], [888, 446], [888, 290], [832, 290], [832, 180]], col: 'ink', w: 4 }, { t: 'circle', x: 810, y: '235+28*cos(6*t)', r: 19, fill: 'gold2', col: 'gold', dur: .1 }, { t: 'text', x: 635, y: 480, s: '$V$', al: 'c', px: 21, col: 'blue' }, { t: 'text', x: 810, y: 480, s: '$4V$', al: 'c', px: 21, col: 'blue' } ],
          w: ['$T \\propto \\dfrac{\\sqrt V}{A}$', '$\\sqrt4 = 2$, and the area is $4$ times as large', '$2\\div4 = \\tfrac12$'],
          an: 'Half as long. Root four gives two. But twice as wide is four times the area, and the area wins.' } ] },

      { t: 'How fast does a push travel?', sub: "Newton's wrong answer", s: [
        { k: 'draw', h: 'Push one end of a tube of air',
          n: "Here's air in a tube, marked in slices. Start pushing the piston, gently. Does all the air move at once? No. The far end hasn't heard yet. The squeeze runs along the tube, and each slice moves only when it arrives. So there are two speeds. The piston, and the air behind the front, move slowly, at u. The front runs at v. And v is the speed of sound.",
          items: [
            { t: 'line', x1: 80, y1: 218, x2: 900, y2: 218, col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 80, y1: 382, x2: 900, y2: 382, col: 'ink', w: 4, at: 0 },
            ...slices({ at: 0, until: 1 }, '0'), { t: 'line', x1: 112, y1: 226, x2: 112, y2: 374, col: 'gold2', w: 14, at: 0, until: 1 },
            ...slices({ at: 1, until: 5 }), { t: 'line', x1: `112+${U}*${SU}`, y1: 226, x2: `112+${U}*${SU}`, y2: 374, col: 'gold2', w: 14, at: 1, until: 5, dur: .1 },
            ...slices({ at: 5 }), { t: 'line', x1: `112+${U}*${SU}`, y1: 226, x2: `112+${U}*${SU}`, y2: 374, col: 'gold2', w: 14, at: 5, dur: .1 },
            { t: 'line', x1: `120+${V}*${SU}`, y1: 200, x2: `120+${V}*${SU}`, y2: 400, col: 'rose', w: 4, at: 5, dur: .1 },
            { t: 'arrow', x1: 120, y1: 430, x2: 180, y2: 430, col: 'gold', at: 7 }, { t: 'text', x: 196, y: 430, s: 'piston and squeezed air: $u$', px: 21, col: 'gold', at: 7 },
            { t: 'arrow', x1: 560, y1: 165, x2: 720, y2: 165, col: 'rose', at: 8 }, { t: 'text', x: 740, y: 165, s: 'the front: $v$', px: 21, col: 'rose', at: 8 },
            { t: 'text', x: 480, y: 490, s: '$v$ is the speed of sound', al: 'c', px: 24, col: 'lime', at: 9 } ] },
        { k: 'eq', h: 'Two views of one push', lines: ['A\\,\\delta p\\;t = (\\rho Avt)\\,u \\;\\Rightarrow\\; \\delta p = \\rho vu', '\\delta p = \\gamma p\\,\\frac uv', 'v = \\sqrt{\\frac{\\gamma p}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M}}'], box: 2, note: 'First line: impulse is momentum. Second: in a time $t$ the gas in a length $vt$ loses $ut$.',
          n: "First, momentum. In a time t, all the air up to v t is set moving at u, so the extra pressure is rho v u. Second, the squeeze. Air that filled v t has lost u t of it, so its volume fell by the fraction u over v. And pressure answers with gamma. Set them equal, and the speed of the piston cancels." },
        { k: 'draw', h: 'What Newton missed',
          n: "Newton got there first, but without the gamma. He thought the temperature stays the same. His answer for cold air was two hundred and eighty metres per second. The true one is three hundred and thirty one. In a sound wave, squeezed air is warm and stretched air is cool. But they're far apart, and they swap places hundreds of times a second. Heat has no time to cross.",
          items: [
            { t: 'line', x1: 80, y1: 268, x2: 880, y2: 268, col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 80, y1: 412, x2: 880, y2: 412, col: 'ink', w: 4, at: 0 },
            ...Array.from({ length: 50 }, (_, i) => { const x0 = 92 + i * 15.8, x = `${f1(x0)}+22*sin(${f4(2 * PI * x0 / 264)}-1.5*t)`; return { t: 'line', x1: x, y1: 276, x2: x, y2: 404, col: 'blue', w: 2.4, at: 0, dur: .1 }; }),
            { t: 'text', x: 270, y: 150, s: "Newton: $\\sqrt{p/\\rho} = 280\\,\\text{m s}^{-1}$", al: 'c', px: 23, at: 2 }, { t: 'strike', x1: 110, y1: 152, x2: 430, y2: 146, at: 3 }, { t: 'text', x: 690, y: 150, s: '$\\sqrt{\\gamma p/\\rho} = 331\\,\\text{m s}^{-1}$', al: 'c', px: 25, col: 'lime', at: 3 },
            { t: 'circle', x: `132+264*(${loop(4.18879)}/4.18879)`, y: 448, r: 8, fill: 'rose', col: 'rose', at: 0, dur: .1 }, { t: 'circle', x: `396+264*(${loop(4.18879)}/4.18879)`, y: 448, r: 8, fill: 'rose', col: 'rose', at: 0, dur: .1 }, { t: 'circle', x: `264+264*(${loop(4.18879)}/4.18879)`, y: 448, r: 8, col: 'blue', at: 0, dur: .1 }, { t: 'circle', x: `528+264*(${loop(4.18879)}/4.18879)`, y: 448, r: 8, col: 'blue', at: 0, dur: .1 },
            { t: 'text', x: 300, y: 494, s: 'squeezed: warm', al: 'c', px: 20, col: 'rose', at: 4 }, { t: 'text', x: 640, y: 494, s: 'stretched: cool', al: 'c', px: 20, col: 'blue', at: 4.5 } ] },
        { k: 'q', q: 'Half the air is pumped out of a tank, at constant temperature. The speed of sound in it is',
          qn: 'Pump half the air out of a tank, and keep the temperature the same. What happens to the speed of sound in it?',
          o: ['halved', '$\\div\\sqrt2$', '$\\times\\sqrt2$', 'unchanged'], c: 3, a: 'unchanged',
          fig: [ { t: 'rect', x: 590, y: 200, w: 150, h: 220, col: 'ink', lw: 4 }, { t: 'rect', x: 780, y: 200, w: 150, h: 220, col: 'ink', lw: 4 }, ...gas(20, 600, 210, 130, 200, {}, .4, 2), ...gas(10, 790, 210, 130, 200, {}, .4, 7), { t: 'text', x: 665, y: 450, s: 'before', al: 'c', px: 20 }, { t: 'text', x: 855, y: 450, s: 'after', al: 'c', px: 20 } ],
          w: ['$p$ halves and $\\rho$ halves, so $\\dfrac p\\rho$ is the same', '$\\dfrac p\\rho = \\dfrac{RT}{M}$: only the temperature and the gas matter'],
          an: 'Unchanged. Pressure and density both halve, and only their ratio counts. On a high mountain sound is slower, but that is because it is cold.' } ] },

      { t: 'Cold at the top', sub: 'Air pays for height', s: [
        { k: 'draw', h: 'Follow one lump of air',
          n: "Why is it cold up there? The top is nearer the Sun, after all. Follow one lump of air as it's blown up the slope. The pressure round it falls. So it swells, and pushes its neighbours out of the way. That's work. Who pays? Air hardly conducts, so nobody outside. It pays from its own energy, and it cools. By how much? Nine point eight degrees for every kilometre.",
          items: [
            { t: 'path', pts: [[40, 500], [130, 478], [240, 352], [330, 232], [380, 214], [430, 260], [500, 400], [560, 500]], close: true, fill: 'rgba(160,180,160,.16)', col: 'ink', w: 3, at: 0 },
            { t: 'path', pts: [[322, 242], [380, 214], [424, 254], [392, 268], [366, 252], [344, 266]], close: true, fill: 'rgba(240,244,250,.75)', col: 'ink', w: 1.5, at: 0 },
            { t: 'circle', x: mx, y: my, r: mr, fill: 'rgba(140,200,255,.35)', col: 'blue', w: 3, at: 2, until: 8, dur: .1 }, { t: 'circle', x: mx, y: my, r: mr, fill: 'rgba(140,200,255,.35)', col: 'blue', w: 3, at: 8, dur: .1 },
            { t: 'line', x1: 625, y1: 480, x2: 890, y2: 480, col: 'dim', w: 2.4, at: 8 }, { t: 'line', x1: 625, y1: 480, x2: 625, y2: 140, col: 'dim', w: 2.4, at: 8 },
            { t: 'text', x: 890, y: 522, s: 'temperature / °C', al: 'r', px: 18, at: 8 }, { t: 'text', x: 612, y: 122, s: 'height / km', px: 18, at: 8 },
            ...[0, 10, 20].map(T => ({ t: 'text', x: MX(T), y: 500, s: String(T), al: 'c', px: 17, at: 8 })), ...[1, 2].map(z => ({ t: 'text', x: 612, y: MY(z), s: String(z), al: 'r', px: 17, at: 8 })),
            { t: 'line', x1: MX(20), y1: MY(0), x2: f1(MX(0.4)), y2: MY(2), col: 'rose', w: 4, at: 8 }, { t: 'circle', x: table([0, 1, 9, 11.1], [MX(20), MX(20), MX(.4), MX(.4)], MU), y: table([0, 1, 9, 11.1], [MY(0), MY(0), MY(2), MY(2)], MU), r: 9, fill: 'blue', col: 'blue', at: 8, dur: .1 },
            { t: 'text', x: 935, y: 300, s: '$-9.8\\,\\text{K per km}$', al: 'r', px: 22, col: 'rose', at: 9 } ] },
        { k: 'eq', h: 'How much per kilometre', lines: ['dp = -\\rho g\\,dz', 'c_p\\,dT = \\frac{dp}{\\rho} \\quad\\text{(no heat, one kilogram)}', '\\frac{dT}{dz} = -\\frac{g}{c_p} = -\\frac{9.81}{1005}\\,\\text{K m}^{-1}'], box: 2, note: 'Same as $c_p\\,dT + g\\,dz = 0$: warmth is traded for height.',
          n: "Pressure falls with height, because each layer holds up the one above. And for a kilogram of air with no heat, c p times the change in temperature is the change in pressure over density. The density cancels, and the slope is g over c p. Air trades warmth for height." },
        { k: 'calc', h: 'The warm side of the mountain', q: 'Air at $20{}^\\circ\\text{C}$ blows from the sea up a $2500\\,\\text{m}$ mountain. Above $500\\,\\text{m}$ cloud forms, and there it cools at only $5.0\\,\\text{K}$ per km. All the rain falls. Find the temperature at sea level on the far side.',
          qn: 'Sea air at twenty degrees blows over a mountain two and a half kilometres high. Above five hundred metres it makes cloud, and cools at only five degrees per kilometre. The rain all falls. How warm is the far side, at sea level?',
          fig: [ { t: 'path', pts: [[580, 470], [750, 190], [920, 470]], close: true, fill: 'rgba(160,180,160,.14)', col: 'ink', w: 3 }, { t: 'line', x1: 590, y1: 414, x2: 640, y2: 414, col: 'dim', dash: [5, 5], w: 2 }, { t: 'text', x: 584, y: 500, s: '$20{}^\\circ\\text{C}$', px: 20, al: 'c' }, { t: 'text', x: 750, y: 400, s: '$2500\\,\\text{m}$', al: 'c', px: 19, col: 'dim' }, { t: 'text', x: 596, y: 392, s: '$15.1$', px: 20, al: 'c', col: 'blue', step: 0 }, { t: 'text', x: 750, y: 164, s: '$5.1{}^\\circ\\text{C}$', px: 21, al: 'c', col: 'blue', step: 1 }, { t: 'text', x: 896, y: 500, s: '$29.6{}^\\circ\\text{C}$', px: 23, al: 'c', col: 'rose', step: 2 } ],
          steps: [
            { s: 'Dry, up $0.5\\,\\text{km}$: $\\;20 - 4.9 = 15.1{}^\\circ\\text{C}$', why: '$9.8\\,\\text{K}$ per km', n: 'The first half kilometre is dry, so it loses four point nine degrees.' },
            { s: 'Cloud, up $2.0\\,\\text{km}$: $\\;15.1 - 10.0 = 5.1{}^\\circ\\text{C}$', why: 'condensing water gives back latent heat', n: 'Then two kilometres in cloud. Water condenses and gives out its latent heat, so it loses only ten.' },
            { s: 'Dry, down $2.5\\,\\text{km}$: $\\;5.1 + 24.5 = 29.6{}^\\circ\\text{C}$', why: 'squeezed again, with the water gone', n: 'Down the far side the air is dry all the way, and squeezed again. It gains twenty four and a half degrees. Nearly thirty! The far side keeps the heat from rain that fell on somebody else.' } ] } ] },

      { t: 'Gently, or all at once?', sub: 'Olympiad corner and exam practice', s: [
        { k: 'draw', h: 'Sand or a brick',
          n: "Two insulated cylinders, the same air in each. Let's double the pressure. On the left, pour sand, grain by grain. On the right, drop a brick of the same weight. It crashes down, bounces, and settles. Same final pressure. But is it the same final gas? No. The brick's gas is hotter, and stands a little higher.",
          items: [
            ...cyl(250, String(H0), { at: 0, until: 2 }), ...cyl(640, String(H0), { at: 0, until: 2 }), ...cyl(250, sh, { at: 2 }), ...cyl(640, bh, { at: 2 }),
            { t: 'art', x: 250, y: `${BL - 7}-${sh}`, s: table([0, .7, 6, 9.1], [.02, .02, 1, 1], brickT), paths: [{ d: 'M-62 0 L62 0 L38 -26 L14 -44 L-10 -46 L-36 -28 Z', fill: 'gold', col: 'gold' }], at: 2, dur: .1 },
            { t: 'art', x: 640, y: `${BL - 7}-${bh}-${table([0, .5, .7, 9.1], [110, 110, 0, 0], brickT)}`, paths: [{ d: 'M-46 0 L46 0 L46 -40 L-46 -40 Z M-46 -20 L46 -20 M0 0 L0 -20 M-20 -20 L-20 -40 M24 -20 L24 -40', fill: '#a8503c', col: 'rose', w: 2 }], at: 2, dur: .1 },
            { t: 'text', x: 250, y: 522, s: 'slowly: sand', al: 'c', px: 20, at: 2 }, { t: 'text', x: 640, y: 522, s: 'all at once: a brick', al: 'c', px: 20, at: 3 },
            { t: 'text', x: 448, y: 330, s: '$T = 1.22\\,T_1$', al: 'c', px: 22, col: 'gold', at: 7 }, { t: 'text', x: 448, y: 370, s: '$V = 0.61\\,V_1$', al: 'c', px: 22, col: 'gold', at: 7 }, { t: 'text', x: 840, y: 330, s: '$T = 1.29\\,T_1$', al: 'c', px: 22, col: 'rose', at: 7 }, { t: 'text', x: 840, y: 370, s: '$V = 0.64\\,V_1$', al: 'c', px: 22, col: 'rose', at: 7 } ] },
        { k: 'tip', oly: true, h: 'When it is sudden, drop the power law',
          p: 'Nothing is steady inside, so $pV^\\gamma$ fails. The outside push is steady: $\\;\\tfrac52nR(T_2 - T_1) = 2p_1(V_1 - V_2) = 2nRT_1 - nRT_2$, so $T_2 = \\tfrac97T_1$. Take the brick off as suddenly: $T_3 = \\tfrac67T_2 = \\tfrac{54}{49}T_1$. Same pressure as at first, but $10\\%$ hotter.',
          n: "While the brick crashes down, the gas has no single pressure, so p V to the gamma is no use. But the account still holds. The outside pushes with a steady two p one, all the way. That gives nine sevenths. Now whip the brick off. The gas doesn't come back: it's ten per cent hotter than when we began. With sand, it would come back exactly. Something's been lost for good, and it isn't energy. That's the next lesson." },
        { k: 'q', q: 'A weight that doubles the pressure is dropped on a gas in an insulated cylinder. To find the final temperature, use',
          qn: 'A dropped weight doubles the pressure of a gas. Which line gives the final temperature?',
          o: ['$pV^\\gamma$ is constant', '$pV$ is constant', '$\\Delta U = 0$', '$\\Delta U = -2p_1\\,\\Delta V$'], c: 3, a: '$\\Delta U = -2p_1\\,\\Delta V$',
          w: ['Sudden: only the outside pressure is known all the way', '$pV^\\gamma$ needs a slow change', 'The gas heats up, so $pV$ and $U$ are not constant'],
          an: 'The last one. Outside pressure times change in volume. The power law needs a slow change.' },
        { k: 'tip', h: 'Round 2: three short answers first', p: 'For each stage write: what is my system? Is $Q$ zero, and why? What does $W$ push on? Then the equations. "Quick, so adiabatic" in words can earn a mark of its own.',
          n: "In a long Round 2 question, answer three things for each stage. What is my system? Is the heat zero, and why? What does the work push on?" },
        { k: 'xq', ctx: 'An insulated cylinder is cut in two by an insulating piston that slides freely. Each side holds $1.0$ litre of air at $1.0\\times10^5\\,\\text{Pa}$ and $300\\,\\text{K}$. A heater warms the left side slowly until the right side has half its volume. ($\\gamma = 1.40$)',
          ctxn: 'In the style of Round 2. An insulated cylinder is cut in two by a free insulating piston. Each side holds one litre of air, at ten to the five pascals and three hundred kelvin. A heater slowly warms the left side, until the right side has half its volume.',
          fig: [ { t: 'rect', x: 590, y: 340, w: 330, h: 130, col: 'ink', lw: 4 }, { t: 'line', x1: 837, y1: 348, x2: 837, y2: 462, col: 'gold2', w: 13 }, { t: 'line', x1: 755, y1: 348, x2: 755, y2: 462, col: 'dim', w: 3, dash: [6, 6] }, { t: 'path', pts: [[610, 442], [625, 424], [640, 442], [655, 424], [670, 442], [685, 424]], col: 'rose', w: 4 }, { t: 'text', x: 700, y: 380, s: 'left', al: 'c', px: 20, col: 'blue' }, { t: 'text', x: 878, y: 405, s: 'right', al: 'c', px: 18, col: 'blue' } ],
          parts: [
            { q: 'Find the final pressure and temperature on the right.', qn: 'Find the pressure and temperature on the right.', m: 3, a: ['M1 no heat reaches it: $pV^\\gamma$ constant', 'A1 $p = 2^{1.4}p_1 = 2.64\\times10^5\\,\\text{Pa}$', 'A1 $T = 2^{0.4}\\times300 = 396\\,\\text{K}$'], an: 'No heat, and slow, so p V to the gamma. The pressure goes up two point six four times, and the temperature is three hundred and ninety six kelvin.' },
            { q: 'Find the temperature on the left.', m: 2, a: ['M1 free piston, same pressure; volume $1.5$ litres', 'A1 $T = 300\\times2.64\\times1.5 = 1190\\,\\text{K}$'], an: 'The piston is free, so the pressures match. One and a half litres gives about eleven hundred and ninety kelvin.' },
            { q: 'Find the heat supplied.', m: 2, a: ['M1 both sides as one system: $W = 0$, so $Q = \\Delta U$', 'A1 $Q = \\dfrac{\\Delta p\\times2V}{0.4} = 820\\,\\text{J}$'], w: 'With the left side alone you would first need the work on the piston.', an: 'Draw the line round both sides. The outer walls never move, so there is no work, and the heat is the change in U. Eight hundred and twenty joules, in one line.' } ] },
        { k: 'sum', p: ['$Q = \\Delta U + W$, with $U = \\dfrac{pV}{\\gamma-1}$', 'No heat, slowly: $\\dfrac{dp}{p} = -\\gamma\\dfrac{dV}{V}$, so $pV^\\gamma$ is constant', 'Empty bottle: the atmosphere pushes, $T = \\gamma T_0$', 'Ball on air: $k = \\gamma pA^2/V$. Sound: $v = \\sqrt{\\gamma p/\\rho}$', 'Dry air cools by $g/c_p = 9.8\\,\\text{K}$ per km', 'Sudden: use the outside pressure'],
          n: "So, that bottle. The heat came from the sky, pushing its way in. Draw a line round the right gas, and keep the account. When something's sudden, trust the outside pressure. Now try the questions, and then find out what that brick really cost us." } ] },
    ],
  });
})();
