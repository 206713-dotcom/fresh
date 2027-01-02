// BPhO Round 2, 4.2: Engines, fridges and cycles. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: hot rose, cold blue, work gold, the loop and answers lime, metal ink, labels dim.
(function () {
  const f1 = x => +x.toFixed(2), f4 = x => +x.toFixed(4);
  // a straight-line table as one expression in u
  const table = (ts, xs, u) => {
    const s = ts.slice(1).map((t, i) => (xs[i + 1] - xs[i]) / (t - ts[i])), n = s.length, c = s.slice(1).map((v, i) => (v - s[i]) / 2), b = (s[0] + s[n - 1]) / 2;
    const a = xs[0] - b * ts[0] - c.reduce((q, v, i) => q + v * Math.abs(ts[0] - ts[i + 1]), 0);
    return `(${f4(a)}+(${f4(b)})*${u}` + c.map((v, i) => `+(${f4(v)})*abs(${u}-${f4(ts[i + 1])})`).join('') + ')';
  };
  const loop = T => `(t-${f4(T)}*floor(t/${f4(T)}))`;
  const tri = (v, p) => `abs(${f4(v)}*t+${f4(p)}-2*floor((${f4(v)}*t+${f4(p)})/2)-1)`;
  const rnd = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
  const gas = (n, x0, y0, w, h, o = {}, v = .6, seed = 1) => Array.from({ length: n }, (_, i) => ({ t: 'circle', x: `${x0}+(${w})*${tri(v * (.6 + .8 * rnd(i, seed)), 2 * rnd(i, seed + 1))}`, y: `${y0}+(${h})*${tri(v * (.6 + .8 * rnd(i, seed + 2)), 2 * rnd(i, seed + 3))}`, r: 5, fill: 'blue', col: 'blue', dur: .1, ...o }));
  // a graph of pressure against volume in pixels, and a cycle going round it: legs [[seconds, V from, V to, p as a function of V (or [p from, p to])], …]
  const box = (x, y, w, h, Vm, Pm) => ({ X: V => f1(x + w * V / Vm), Y: p => f1(y + h - h * p / Pm), x, y, w, h });
  const cycle = (B, legs) => { let t = 0; const ts = [], xs = [], ys = [], vs = []; for (const [d, a, b, f] of legs) { const n = Array.isArray(f) ? 1 : 12; for (let i = 0; i <= n; i++) { if (i === 0 && ts.length) continue; const u = i / n, V = a + (b - a) * u, p = Array.isArray(f) ? f[0] + (f[1] - f[0]) * u : f(V); ts.push(t + d * u); xs.push(B.X(V)); ys.push(B.Y(p)); vs.push(V); } t += d; } return { T: t, ts, xs, ys, vs, leg: legs.map(([, a, b, f]) => Array.isArray(f) ? [[B.X(a), B.Y(f[0])], [B.X(b), B.Y(f[1])]] : Array.from({ length: 41 }, (_, i) => { const V = a + (b - a) * i / 40; return [B.X(V), B.Y(f(V))]; })) }; };
  const axes = (B, o = {}) => [{ t: 'arrow', x1: B.x, y1: B.y + B.h, x2: B.x + B.w, y2: B.y + B.h, col: 'dim', w: 2.2, hs: 10, ...o }, { t: 'arrow', x1: B.x, y1: B.y + B.h, x2: B.x, y2: B.y - 6, col: 'dim', w: 2.2, hs: 10, ...o }, { t: 'text', x: B.x + B.w, y: B.y + B.h + 26, s: 'volume', al: 'r', px: 18, ...o }, { t: 'text', x: B.x + 12, y: B.y - 6, s: 'pressure', px: 18, ...o }];
  const runner = (C, o = {}) => ({ t: 'circle', x: table(C.ts, C.xs, loop(C.T)), y: table(C.ts, C.ys, loop(C.T)), r: 9, fill: 'gold', col: 'gold', dur: .1, ...o });

  // the engine with no squeeze: pressure times 3, then expansion to 2.19 volumes
  const LV = 3 ** (1 / 1.4), legsL = [[1.3, 1, 1, [1, 3]], [2.6, 1, LV, V => 3 / V ** 1.4], [2.1, LV, 1, [1, 1]]];
  const B1 = box(110, 140, 420, 320, 2.7, 3.4), C1 = cycle(B1, legsL), B1b = box(600, 170, 310, 250, 2.7, 3.4), C1b = cycle(B1b, legsL);
  const BK = cycle(B1b, [[2.1, 1, LV, [1, 1]], [2.6, LV, 1, V => 3 / V ** 1.4], [1.3, 1, 1, [3, 1]]]);
  // Otto with a squeeze of 4, so that the loop can be seen
  const k4 = 4 ** 1.4, legsO = [[1.5, 4, 1, V => k4 / V ** 1.4], [.35, 1, 1, [k4, 12]], [1.6, 1, 4, V => 12 / V ** 1.4], [.75, 4, 4, [12 / k4, 1]]];
  const B2 = box(100, 140, 450, 320, 4.5, 13), C2 = cycle(B2, legsO), PV = (C, y0, k) => table(C.ts, C.vs.map(V => y0 + k * V), loop(C.T));
  // a thin loop: boiling and condensing
  const B3 = box(110, 150, 560, 300, 10, 8), thin = [[2.4, 2, 8.4, [5.6, 5.6]], [.5, 8.4, 8.8, [5.6, 4]], [2.6, 8.8, 1.8, [4, 4]], [.5, 1.8, 2, [4, 5.6]]], C3 = cycle(B3, thin);
  // the kettle cools from 373 to 293 K in 9 s; the graph runs from 285 to 385 K
  const KU = loop(12), KT = q => table([0, 1, 10, 12.1], [q(373), q(373), q(293), q(293)], KU), KX = T => f1(560 + 340 * (T - 285) / 100), KY = e => f1(440 - 1160 * e), eff = T => 1 - 293 / T;
  const KTS = [0, 1, ...Array.from({ length: 9 }, (_, i) => 2 + i), 12.1], KTT = KTS.map(s => s <= 1 ? 373 : s >= 10 ? 293 : 373 - 80 * (s - 1) / 9);
  const shade = [[KX(293), 440], ...Array.from({ length: 17 }, (_, i) => [KX(293 + 5 * i), KY(eff(293 + 5 * i))]), [KX(373), 440]];
  // the three buckets: temperatures in kelvin against time
  const TY = T => f1(470 - 2.6 * (T - 273)), bucket = (x, T0, T1, col, o) => [{ t: 'path', pts: [[x - 62, 372], [x - 46, 490], [x + 46, 490], [x + 62, 372]], col: 'ink', w: 4, ...o }, { t: 'path', pts: [[x - 57, 396], [x - 45, 486], [x + 45, 486], [x + 57, 396]], close: true, fill: 'rgba(140,200,255,.18)', col: 'blue', w: 2, ...o }, { t: 'rect', x: x - 9, y: TY(383), w: 18, h: TY(273) - TY(383), col: 'dim', ...o }, { t: 'line', x1: x, y1: 466, x2: x, y2: table([0, 1, 9, 400], [TY(T0), TY(T0), TY(T1), TY(T1)], 't'), col, w: 11, dur: .1, ...o }];
  const blocks = (x, y, w, h, s, col, o = {}) => [{ t: 'rect', x, y, w, h, col, fill: col === 'rose' ? 'rgba(246,165,138,.16)' : 'rgba(140,200,255,.16)', lw: 3, ...o }, { t: 'text', x: x + w / 2, y: y + h / 2, s, al: 'c', px: 21, col, ...o }];
  const rows = (ys, x1, x2, col, o) => ys.map(y => ({ t: 'flow', pts: [[x1, y], [x2, y]], speed: 62, n: Math.max(2, Math.round(Math.abs(x2 - x1) / 44)), col, ...o }));

  BVL.add('b2-4-2', {
    title: 'Engines, fridges and cycles',
    intro: 'A box on the wall takes one joule from the socket and puts four into the room, and no law is broken. One rule about temperature explains it, sets the limit for every engine, and even tells you why water boils early on a mountain.',
    chapters: [
      { t: 'Four for the price of one', sub: 'A box on the wall', s: [
        { k: 'draw', h: 'One joule in, four joules out',
          n: "This box hangs on the wall of a house. It takes one joule from the socket. And it puts four joules of heat into the room. Four! Is the meter broken? No. The other three came in from outside, out of the cold air. So here's what should bother you. Heat never goes from cold to hot by itself. Somebody has to pay. So why is one joule enough?",
          items: [
            { t: 'line', x1: 400, y1: 110, x2: 400, y2: 500, col: 'ink', w: 6, at: 0 }, { t: 'line', x1: 560, y1: 110, x2: 560, y2: 200, col: 'ink', w: 6, at: 0 }, { t: 'line', x1: 560, y1: 410, x2: 560, y2: 500, col: 'ink', w: 6, at: 0 },
            { t: 'rect', x: 385, y: 200, w: 190, h: 210, col: 'ink', fill: '#16332a', lw: 4, at: 0 }, { t: 'text', x: 480, y: 305, s: 'heat pump', al: 'c', px: 22, at: 0 },
            { t: 'text', x: 200, y: 140, s: 'outside, $0{}^\\circ\\text{C}$', al: 'c', px: 21, col: 'blue', at: 0 }, { t: 'text', x: 770, y: 140, s: 'the room, $20{}^\\circ\\text{C}$', al: 'c', px: 21, col: 'rose', at: 0 },
            { t: 'flow', pts: [[480, 520], [480, 412]], speed: 62, n: 3, col: 'gold', at: 1 }, { t: 'text', x: 500, y: 470, s: '$1\\,\\text{J}$', px: 26, col: 'gold', at: 1 },
            ...rows([230, 280, 330, 380], 577, 850, 'rose', { at: 2 }), { t: 'text', x: 900, y: 305, s: '$4\\,\\text{J}$', al: 'c', px: 34, col: 'rose', at: 2 },
            ...rows([250, 305, 360], 120, 383, 'blue', { at: 6 }), { t: 'text', x: 75, y: 305, s: '$3\\,\\text{J}$', al: 'c', px: 34, col: 'blue', at: 6 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', at: [0, .5, 1, 1.3, 1.6],
          p: ['Find the efficiency of any loop', 'Say what limits every engine', 'Work out the least power for a fridge or a heat pump', 'Get the most work from things that cool down', 'Predict where water boils on a mountain'],
          n: "A heat pump is an engine run backwards. So first, engines. Then the limit, and everything it gives you." } ] },

      { t: 'Once round the loop', sub: 'An engine with no squeeze', s: [
        { k: 'draw', h: 'Heat, push, cool, repeat',
          n: "An engine takes some gas round a loop. This was one of the first that sold, in the eighteen sixties. Light the gas, and the pressure jumps. Now it pushes the piston out. Then cool it, and let it back in. At the end of a loop the gas is just what it was. So its energy hasn't changed, and the work you get is the heat in, minus the heat out. On the graph, it's the area inside.",
          items: [
            ...axes(B1, { at: 0 }), runner(C1, { at: 0 }),
            { t: 'path', pts: C1.leg[0], col: 'rose', w: 4, at: 2 }, { t: 'path', pts: C1.leg[1], col: 'lime', w: 4, at: 3 }, { t: 'path', pts: C1.leg[2], col: 'blue', w: 4, at: 4 },
            { t: 'text', x: B1.X(1) - 12, y: B1.Y(2), s: 'heat in', al: 'r', px: 19, col: 'rose', at: 2 }, { t: 'text', x: B1.X(1.6), y: B1.Y(2.1), s: 'push', px: 19, col: 'lime', at: 3 }, { t: 'text', x: B1.X(1.6), y: B1.Y(1) + 24, s: 'heat out', al: 'c', px: 19, col: 'blue', at: 4 },
            { t: 'path', pts: C1.leg.flat(), close: true, fill: 'rgba(200,225,120,.22)', col: 'lime', w: 2, at: 7 }, { t: 'text', x: B1.X(1.33), y: B1.Y(1.4), s: 'work', al: 'c', px: 20, at: 7 },
            { t: 'path', pts: [[910, 210], [610, 210], [610, 370], [910, 370]], col: 'ink', w: 5, at: 0 }, ...gas(12, 622, 222, `${PV(C1, 0, 115)}-34`, 136, { at: 0 }, .7, 5),
            { t: 'line', x1: PV(C1, 606, 115), y1: 217, x2: PV(C1, 606, 115), y2: 363, col: 'gold2', w: 14, at: 0, dur: .1 },
            { t: 'text', x: 760, y: 440, s: '$W = Q_h - Q_c$', al: 'c', px: 26, col: 'gold', at: 6 } ] },
        { k: 'calc', h: 'How good was it?', q: 'Air is heated at constant volume until its pressure is $3$ times as large. It expands with no heat back to the first pressure, and is cooled at constant pressure. Find the efficiency. ($\\gamma = 1.4$)',
          qn: 'Air is heated at constant volume until its pressure triples. It expands with no heat, back to the first pressure, then cools at constant pressure. Find the efficiency: work, divided by heat in.',
          fig: [ ...axes(B1b), { t: 'path', pts: C1b.leg.flat(), close: true, col: 'lime', w: 3, fill: 'rgba(200,225,120,.14)' }, runner(C1b), { t: 'text', x: B1b.X(1) - 10, y: B1b.Y(2), s: '$5.00$', al: 'r', px: 20, col: 'rose', step: 0 }, { t: 'text', x: B1b.X(LV), y: B1b.Y(1) - 20, s: '$2.19V$', px: 19, step: 1 }, { t: 'text', x: B1b.X(1.6), y: B1b.Y(1) + 24, s: '$4.17$', al: 'c', px: 20, col: 'blue', step: 2 } ],
          steps: [
            { s: '$Q_h = \\dfrac{\\Delta(pV)}{\\gamma-1} = \\dfrac{3-1}{0.4} = 5.00$', why: 'in units of $pV$; constant volume, so $Q = \\Delta U$', n: 'Work in units of p V. At constant volume, the heat is just the change in U. Two over nought point four is five.' },
            { s: "$V' = 3^{1/1.4}\\,V = 2.19\\,V$", why: '$pV^\\gamma$ is constant', n: 'No heat on the way out, so p V to the gamma. The volume grows to two point one nine.' },
            { s: '$Q_c = 3.5\\,(2.19 - 1) = 4.17$', why: 'constant pressure: $C_p = 3.5R$', n: 'The heat out is at constant pressure, so three and a half times one point one nine. Four point one seven.' },
            { s: '$\\eta = 1 - \\dfrac{4.17}{5.00} = 17\\%$', why: '$W = Q_h - Q_c$', n: 'So seventeen per cent, on paper. Real ones managed about four. People bought them anyway, because there was no boiler to look after.' } ] },
        { k: 'q', q: 'A gas goes once round a loop, anticlockwise. In all, it',
          qn: 'Now send the gas round the loop the other way, anticlockwise. Over the whole loop, what has happened?',
          o: ['lost energy', 'did work', 'gave out net heat', 'took in net heat'], c: 2, a: 'It gave out more heat than it took in',
          fig: [ ...axes(B1b), { t: 'path', pts: BK.leg.flat(), close: true, col: 'blue', w: 3, fill: 'rgba(140,200,255,.12)' }, runner(BK) ],
          w: ['Back at the start: $\\Delta U = 0$', 'Anticlockwise, the work is done on the gas', 'That work must leave as heat: this is a fridge'],
          an: 'It gave out more heat than it took in. You did work on it, and that leaves as heat. That is your fridge.' } ] },

      { t: 'Squeeze first', sub: 'Inside a petrol engine', s: [
        { k: 'draw', h: 'The trick in every petrol engine',
          n: "What was wrong with the first one? It threw the gas away while it was still very hot. So give it more room to push: squeeze it before you light it. Up comes the piston. Squeeze. Then the spark. Then the long push, all the way down. That's the Otto cycle, and you've sat behind it many times.",
          items: [
            ...axes(B2, { at: 0 }), runner(C2, { at: 3 }),
            { t: 'path', pts: C2.leg[0], col: 'blue', w: 4, at: 4 }, { t: 'path', pts: C2.leg[1], col: 'rose', w: 4, at: 5 }, { t: 'path', pts: C2.leg[2], col: 'lime', w: 4, at: 6 }, { t: 'path', pts: C2.leg[3], col: 'dim', w: 4, at: 6 },
            { t: 'text', x: B2.X(1.25), y: B2.Y(2.6), s: 'squeeze', al: 'c', px: 19, col: 'blue', at: 4 }, { t: 'text', x: B2.X(1) - 12, y: B2.Y(9.4), s: 'spark', al: 'r', px: 19, col: 'rose', at: 5 }, { t: 'text', x: B2.X(2.1), y: B2.Y(5.6), s: 'push', px: 19, col: 'lime', at: 6 }, { t: 'text', x: B2.X(4) + 10, y: B2.Y(2.9), s: 'cool', px: 18, al: 'c', at: 6 },
            { t: 'path', pts: [[680, 500], [680, 150], [860, 150], [860, 500]], col: 'ink', w: 5, at: 0 }, ...gas(13, 694, 162, 152, `${PV(C2, 0, 70)}-26`, { at: 3 }, .8, 3),
            { t: 'line', x1: 690, y1: PV(C2, 160, 70), x2: 850, y2: PV(C2, 160, 70), col: 'gold2', w: 16, at: 3, dur: .1 }, { t: 'line', x1: 770, y1: PV(C2, 168, 70), x2: 770, y2: PV(C2, 260, 70), col: 'gold2', w: 9, at: 3, dur: .1 },
            { t: 'circle', x: 770, y: 164, r: table([0, 1.4, 1.5, 1.95, 2.3, 4.3], [.1, .1, 24, 24, .1, .1], loop(C2.T)), fill: 'rose', col: 'rose', at: 3, dur: .1 } ] },
        { k: 'eq', h: 'Only the squeeze counts', lines: ['\\eta = 1 - \\frac{T_4 - T_1}{T_3 - T_2}', 'T_2 = r^{\\gamma-1}T_1, \\qquad T_3 = r^{\\gamma-1}T_4', '\\eta = 1 - \\frac{1}{r^{\\gamma-1}}'], box: 2, note: '1 to 2 squeeze, 2 to 3 burn, 3 to 4 push, 4 to 1 cool. With $r = 10$ and air, $\\eta = 60\\%$.',
          n: "Call the squeeze r, the large volume over the small one. Both heats are at constant volume, so their ratio is a ratio of temperature changes. On the two curves, temperature changes by the same factor, r to the gamma minus one. So that's all that's left. More fuel gives more work, but not a better engine. Only the squeeze does. For ten to one, sixty per cent. Why not fifty to one? Because petrol would catch fire before the spark." },
        { k: 'q', q: 'An ideal engine of this kind has $r = 8$ and runs on air: $\\eta = 56\\%$. Its air is replaced by argon, a gas of single atoms. Now $\\eta$ is',
          qn: 'With a squeeze of eight, air gives fifty six per cent. Fill the engine with argon instead, a gas of single atoms. What now?',
          o: ['$75\\%$', '$44\\%$', '$56\\%$', '$88\\%$'], c: 0, a: '$75\\%$',
          w: ['$\\gamma - 1 = \\tfrac23$ for single atoms', '$8^{2/3} = 4$, so $\\eta = 1 - \\tfrac14$', '$88\\%$ is $1 - \\tfrac18$, which forgets the power'],
          an: 'Seventy five per cent. Gamma minus one is two thirds, and eight to the two thirds is four. Single atoms have nowhere to hide energy, so the same squeeze changes the temperature more.' } ] },

      { t: 'The limit nobody can beat', sub: 'Carnot, with two machines', s: [
        { k: 'draw', h: 'Sell me a better engine',
          n: "Is there a best engine? Take one that can run backwards perfectly. It's forty per cent efficient. A salesman offers you one with fifty. Fine. Let his engine drive yours, in reverse. His takes a hundred joules from the hot side, and makes fifty of work. Yours uses that fifty to put a hundred and twenty five back. Add it up. No work from anyone, and twenty five joules have climbed from cold to hot. That never happens. So his engine doesn't exist. The reversible one is the best there is.",
          items: [
            ...blocks(140, 112, 680, 58, 'hot', 'rose', { at: 0 }), ...blocks(140, 440, 680, 58, 'cold', 'blue', { at: 0 }),
            { t: 'circle', x: 640, y: 315, r: 62, col: 'ink', fill: '#16332a', w: 4, at: 1 }, { t: 'text', x: 640, y: 304, s: 'yours', al: 'c', px: 20, at: 1 }, { t: 'text', x: 640, y: 332, s: '$40\\%$', al: 'c', px: 20, at: 2 },
            { t: 'circle', x: 320, y: 315, r: 62, col: 'gold', fill: '#16332a', w: 4, at: 3 }, { t: 'text', x: 320, y: 304, s: 'his', al: 'c', px: 20, col: 'gold', at: 3 }, { t: 'text', x: 320, y: 332, s: '$50\\%$', al: 'c', px: 20, col: 'gold', at: 3 },
            { t: 'flow', pts: [[320, 172], [320, 252]], speed: 60, n: 4, col: 'rose', at: 6 }, { t: 'text', x: 300, y: 212, s: '$100$', al: 'r', px: 23, col: 'rose', at: 6 }, { t: 'flow', pts: [[384, 315], [576, 315]], speed: 60, n: 5, col: 'gold', at: 6 }, { t: 'text', x: 480, y: 288, s: 'work $50$', al: 'c', px: 22, col: 'gold', at: 6.4 }, { t: 'flow', pts: [[320, 378], [320, 438]], speed: 60, n: 2, col: 'blue', at: 6 }, { t: 'text', x: 300, y: 408, s: '$50$', al: 'r', px: 23, col: 'blue', at: 6.4 },
            { t: 'flow', pts: [[640, 252], [640, 172]], speed: 60, n: 5, col: 'rose', at: 7 }, { t: 'text', x: 662, y: 212, s: '$125$', px: 23, col: 'rose', at: 7 }, { t: 'flow', pts: [[640, 438], [640, 378]], speed: 60, n: 3, col: 'blue', at: 7 }, { t: 'text', x: 662, y: 408, s: '$75$', px: 23, col: 'blue', at: 7.5 },
            { t: 'arrow', x1: 880, y1: 440, x2: 880, y2: 180, col: 'red', w: 5, at: 9 }, { t: 'text', x: 866, y: 315, s: '$25$', al: 'r', px: 26, col: 'red', at: 9 }, { t: 'strike', x1: 850, y1: 270, x2: 910, y2: 360, at: 10 } ] },
        { k: 'eq', h: 'And how good is the best?', lines: ['\\frac{Q_h}{T_h} = \\frac{Q_c}{T_c}', '\\eta_{\\max} = 1 - \\frac{T_c}{T_h}', '\\delta S = \\frac{\\delta Q}{T}'], box: 1, note: 'Kelvin only. From an ideal gas between two lines of steady temperature and two with no heat.',
          n: "All reversible engines are equally good, so use the easiest, an ideal gas. The notes do it in four lines. The heats are in the same ratio as the temperatures. So the best efficiency is one, minus cold over hot, in kelvin. Look at the first line again. Heat isn't the same at the top and the bottom. But heat over temperature is. That thing has a name: entropy." },
        { k: 'draw', h: 'What gets lost',
          n: "Now be careless. Join hot straight to cold, and let twelve hundred joules leak across. No energy is lost. But the entropy! The hot side, at six hundred kelvin, loses two. The cold side, at three hundred, gains four. Two joules per kelvin, from nowhere, and nothing will ever remove them. With a perfect engine in between, you'd have had six hundred joules of work. Entropy made is work thrown away. That's what the brick cost us last time.",
          items: [
            ...blocks(90, 210, 220, 180, '$600\\,\\text{K}$', 'rose', { at: 0 }), ...blocks(650, 210, 220, 180, '$300\\,\\text{K}$', 'blue', { at: 0 }),
            { t: 'line', x1: 312, y1: 300, x2: 648, y2: 300, col: 'dim', w: 26, at: 1 }, { t: 'flow', pts: [[316, 300], [644, 300]], speed: 70, n: 9, col: 'rose', at: 1 }, { t: 'text', x: 480, y: 258, s: '$1200\\,\\text{J}$', al: 'c', px: 24, at: 1 },
            { t: 'text', x: 200, y: 430, s: '$-\\dfrac{1200}{600} = -2$', al: 'c', px: 23, col: 'rose', at: 4 }, { t: 'text', x: 760, y: 430, s: '$+\\dfrac{1200}{300} = +4$', al: 'c', px: 23, col: 'blue', at: 5 }, { t: 'text', x: 480, y: 420, s: '$\\Delta S = +2\\,\\text{J K}^{-1}$', al: 'c', px: 25, col: 'lime', at: 6 },
            { t: 'text', x: 480, y: 150, s: 'work you could have had: $600\\,\\text{J} = T_c\\,\\Delta S$', al: 'c', px: 22, col: 'gold', at: 7 } ] },
        { k: 'tip', warn: true, h: 'Kelvin, before anything else', wrong: 'Steam at $200{}^\\circ\\text{C}$, river at $20{}^\\circ\\text{C}$: $\\;\\eta = 1 - \\dfrac{20}{200} = 90\\%$.', strikeAt: 1,
          p: '$1 - \\dfrac{293}{473} = 38\\%$. Ratios of temperature need kelvin. And the limit holds for heat that comes in at $T_h$: an engine that warms up as it burns does worse.',
          n: "Steam at two hundred degrees, a river at twenty: one minus twenty over two hundred, ninety per cent? No. Turn to kelvin first. It's thirty eight. That's why a steam power station warms the river more than it lights the town." },
        { k: 'q', q: 'A perfect engine works between $600\\,\\text{K}$ and $300\\,\\text{K}$. Which helps it more?',
          qn: 'A perfect engine works between six hundred and three hundred kelvin. You may change one side by fifty. Which helps more?',
          o: ['hot side $50\\,\\text{K}$ hotter', 'cold side $50\\,\\text{K}$ colder', 'both the same', 'neither'], c: 1, a: 'cold side $50\\,\\text{K}$ colder',
          w: ['$1 - \\tfrac{250}{600} = 58\\%$', '$1 - \\tfrac{300}{650} = 54\\%$', 'The same difference, but it is the ratio that counts'],
          an: 'The cold side. Fifty eight per cent against fifty four. Fifty degrees is a larger part of three hundred than of six hundred.' } ] },

      { t: 'Run it backwards', sub: 'Fridges and heat pumps', s: [
        { k: 'draw', h: 'A small lift is cheap',
          n: "Now turn it round. Heat over temperature is still the same top and bottom. So to lift heat from cold to hot, the work is the small gap between them. That's why one joule can move three. But look at a house in winter. The colder it gets, the more heat leaks out. And each joule has to be lifted further. So the power goes up as the square of the difference. Compare a plain heater, which just pays for every joule.",
          items: [
            { t: 'path', pts: [[90, 470], [90, 300], [230, 200], [370, 300], [370, 470]], close: true, col: 'ink', w: 5, at: 0 }, { t: 'text', x: 230, y: 360, s: '$T_h$', al: 'c', px: 28, col: 'rose', at: 1 }, { t: 'text', x: 430, y: 480, s: '$T_c$', al: 'c', px: 28, col: 'blue', at: 1 },
            { t: 'text', x: 230, y: 136, s: '$W = Q_h\\,(T_h - T_c)/T_h$', al: 'c', px: 24, col: 'gold', at: 2 },
            { t: 'arrow', x1: 374, y1: 330, x2: '400+36*(1-cos(0.8*t))', y2: 330, col: 'rose', at: 5, dur: .1 }, { t: 'arrow', x1: 374, y1: 390, x2: '400+36*(1-cos(0.8*t))', y2: 390, col: 'rose', at: 5, dur: .1 },
            { t: 'graph', x: 560, y: 150, w: 340, h: 300, xr: [0, 44], yr: [0, 11], fns: [{ f: '0.25*x^2/293', col: 'lime' }], at: 7 }, { t: 'graph', x: 560, y: 150, w: 340, h: 300, xr: [0, 44], yr: [0, 11], fns: [{ f: '0.25*x', col: 'dim', dash: [7, 6] }], at: 8 },
            { t: 'text', x: 900, y: 500, s: 'difference / K', al: 'r', px: 18, at: 7 }, { t: 'text', x: 550, y: 132, s: 'power / kW', px: 18, at: 7 }, ...[10, 20, 30, 40].map(x => ({ t: 'text', x: f1(560 + 340 * x / 44), y: 470, s: String(x), al: 'c', px: 17, at: 7 })), { t: 'text', x: 550, y: f1(450 - 300 * 5 / 11), s: '5', al: 'r', px: 17, at: 7 }, { t: 'text', x: 550, y: f1(450 - 300 * 10 / 11), s: '10', al: 'r', px: 17, at: 7 },
            { t: 'text', x: 820, y: 395, s: 'heat pump', al: 'c', px: 20, col: 'lime', at: 7 }, { t: 'text', x: 690, y: 250, s: 'plain heater', al: 'c', px: 20, at: 8 },
            { t: 'circle', x: `${560}+${f4(340 / 44)}*(20-18*cos(0.8*t))`, y: `450-${f4(300 / 11 * .25 / 293)}*(20-18*cos(0.8*t))^2`, r: 8, fill: 'gold', col: 'gold', at: 7, dur: .1 } ] },
        { k: 'calc', h: 'What does a warm house need?', q: 'A house at $20{}^\\circ\\text{C}$ loses $250\\,\\text{W}$ for each degree of difference. Find the least electrical power at $0{}^\\circ\\text{C}$ outside, and at $-10{}^\\circ\\text{C}$.',
          qn: 'A house at twenty degrees loses two hundred and fifty watts for each degree of difference. Find the least electrical power when it is nought degrees outside, and when it is minus ten.',
          fig: [ { t: 'path', pts: [[640, 440], [640, 300], [750, 210], [860, 300], [860, 440]], close: true, col: 'ink', w: 5 }, { t: 'text', x: 750, y: 350, s: '$293\\,\\text{K}$', al: 'c', px: 23, col: 'rose' }, { t: 'flow', pts: [[864, 340], [940, 340]], speed: 50, n: 3, col: 'rose' }, { t: 'flow', pts: [[864, 390], [940, 390]], speed: 50, n: 3, col: 'rose' }, { t: 'text', x: 750, y: 478, s: 'outside: $273\\,\\text{K}$, then $263\\,\\text{K}$', al: 'c', px: 20, col: 'blue' } ],
          steps: [
            { s: '$Q_h = 250\\times20 = 5.0\\,\\text{kW}$', why: 'what leaks out must be put back', n: 'At nought degrees it leaks five kilowatts, and the pump has to put that back.' },
            { s: '$W = 5000\\times\\dfrac{20}{293} = 340\\,\\text{W}$', why: 'the least work, with a perfect pump', n: 'Times twenty over two hundred and ninety three. Three hundred and forty watts: a few old light bulbs, for a whole house.' },
            { s: '$-10{}^\\circ\\text{C}$: $\\;7500\\times\\dfrac{30}{293} = 770\\,\\text{W}$', why: '$1.5^2 = 2.25$ times as much', n: 'At minus ten, more heat and a longer lift. Seven hundred and seventy. Two and a quarter times as much.' },
            { s: 'Radiators at $45{}^\\circ\\text{C}$: $5000\\times\\dfrac{45}{318} = 710\\,\\text{W}$', why: 'the hot side is the radiator, not the room', n: "But be fair. The heat comes out of radiators, and if they're at forty five degrees, that's the hot side. At nought outside, the least power has doubled. Big, cooler radiators beat a clever pump." } ] },
        { k: 'q', q: 'A $200\\,\\text{W}$ fridge runs with its door open in a closed, insulated kitchen. The air',
          qn: 'It is hot, so you leave the fridge open, in a closed kitchen. The motor takes two hundred watts. What happens to the air?',
          o: ['cools', 'no change', 'gains over $200\\,\\text{W}$', 'gains $200\\,\\text{W}$'], c: 3, a: 'It gains $200\\,\\text{W}$',
          fig: [ { t: 'rect', x: 590, y: 150, w: 340, h: 320, col: 'ink', lw: 4 }, { t: 'rect', x: 720, y: 250, w: 90, h: 216, col: 'ink', fill: '#16332a', lw: 4 }, { t: 'line', x1: 720, y1: 250, x2: 660, y2: 222, col: 'ink', w: 4 }, { t: 'line', x1: 660, y1: 222, x2: 660, y2: 438, col: 'ink', w: 4 }, { t: 'line', x1: 660, y1: 438, x2: 720, y2: 466, col: 'ink', w: 4 }, { t: 'flow', pts: [[610, 340], [716, 340]], speed: 45, n: 4, col: 'blue' }, ...[300, 340, 380].map(y => ({ t: 'flow', pts: [[814, y], [912, y]], speed: 45, n: 4, col: 'rose' })), { t: 'text', x: 765, y: 200, s: '$200\\,\\text{W}$', al: 'c', px: 21, col: 'gold' }, { t: 'arrow', x1: 765, y1: 218, x2: 765, y2: 248, col: 'gold' } ],
          w: ['Heat taken at the front comes back out at the rear', 'The work comes out there too: $Q_h = Q_c + W$', 'The only energy entering the kitchen is $200\\,\\text{W}$ from the socket'],
          an: 'It warms, by two hundred watts. Heat taken at the front comes out at the back, together with the work. You have bought a very expensive heater.' } ] },

      { t: 'When the hot thing cools', sub: 'How much work is in a kettle?', s: [
        { k: 'draw', h: 'Each joule is worth less than the last',
          n: "How much work could you get from a boiling kettle? One minus cold over hot? No, because the kettle cools as you use it. The first joule leaves at three hundred and seventy three kelvin, and a fifth of it can become work. Later ones leave cooler, and give less. The last gives nothing. So you add up slices, all the way down. The shaded area is your answer.",
          items: [
            { t: 'path', pts: [[130, 470], [110, 280], [150, 230], [310, 230], [350, 280], [330, 470]], close: true, col: 'ink', w: 5, at: 0 }, { t: 'path', pts: [[345, 300], [410, 240], [426, 254], [348, 350]], col: 'ink', w: 5, at: 0 }, { t: 'path', pts: [[170, 228], [190, 170], [270, 170], [290, 228]], col: 'ink', w: 5, at: 0 },
            { t: 'rect', x: 218, y: 262, w: 24, h: 190, col: 'dim', at: 2 }, { t: 'line', x1: 230, y1: 446, x2: 230, y2: KT(T => f1(450 - 2.1 * (T - 285))), col: 'rose', w: 15, at: 2, dur: .1 },
            { t: 'line', x1: 560, y1: 440, x2: 905, y2: 440, col: 'dim', w: 2.4, at: 3 }, { t: 'line', x1: 560, y1: 440, x2: 560, y2: 150, col: 'dim', w: 2.4, at: 3 }, { t: 'text', x: 905, y: 496, s: 'temperature / K', al: 'r', px: 18, at: 3 }, { t: 'text', x: 550, y: 132, s: 'part that can be work', px: 18, at: 3 }, { t: 'text', x: KX(293), y: 462, s: '293', al: 'c', px: 17, at: 3 }, { t: 'text', x: KX(373), y: 462, s: '373', al: 'c', px: 17, at: 3 }, { t: 'text', x: 550, y: KY(.2), s: '$20\\%$', al: 'r', px: 17, at: 3 }, { t: 'text', x: 550, y: KY(.1), s: '$10\\%$', al: 'r', px: 17, at: 3 },
            { t: 'path', pts: shade.slice(1, -1), col: 'lime', w: 4, at: 3 }, { t: 'path', pts: shade, close: true, fill: 'rgba(200,225,120,.22)', col: 'lime', w: 1.5, at: 6 },
            { t: 'circle', x: KT(KX), y: table(KTS, KTT.map(T => KY(eff(T))), KU), r: 9, fill: 'gold', col: 'gold', at: 2, dur: .1 } ] },
        { k: 'calc', h: 'The kettle, by entropy', q: 'One kilogram of water at $373\\,\\text{K}$ stands in a room at $293\\,\\text{K}$. Find the greatest work an engine could get from it. Take $c = 4200\\,\\text{J kg}^{-1}\\text{K}^{-1}$.',
          qn: 'One kilogram of water at three seventy three kelvin, in a room at two ninety three. Find the greatest work you could get from it.',
          fig: [ { t: 'boxes', list: [{ x: 760, y: 150, w: 160, h: 62, s: 'kettle', col: 'rose' }, { x: 760, y: 430, w: 160, h: 62, s: 'the room', col: 'blue' }] }, { t: 'circle', x: 760, y: 296, r: 42, col: 'gold', w: 4 }, { t: 'flow', pts: [[760, 184], [760, 252]], speed: 40, n: 3, col: 'rose' }, { t: 'flow', pts: [[760, 340], [760, 398]], speed: 40, n: 3, col: 'blue' }, { t: 'text', x: 776, y: 218, s: '$336\\,\\text{kJ}$', px: 20, col: 'rose', step: 0 }, { t: 'text', x: 776, y: 370, s: '$297\\,\\text{kJ}$', px: 20, col: 'blue', step: 2 }, { t: 'arrow', x1: 804, y1: 296, x2: 850, y2: 296, col: 'gold', step: 3 }, { t: 'text', x: 860, y: 296, s: '$39\\,\\text{kJ}$', px: 21, col: 'gold', step: 3 } ],
          steps: [
            { s: '$Q = 4200\\times80 = 336\\,\\text{kJ}$', why: 'all the heat the water gives out', n: 'The water gives out three hundred and thirty six kilojoules as it cools to the room.' },
            { s: '$S = mc\\ln\\dfrac{373}{293} = 1014\\,\\text{J K}^{-1}$', why: 'add up $\\dfrac{mc\\,dT}{T}$', n: 'And it gives out entropy. Add up m c d T over T, and you get a logarithm. About a thousand joules per kelvin.' },
            { s: '$Q_{\\text{room}} = 293\\times1014 = 297\\,\\text{kJ}$', why: 'the room must take that entropy', n: 'That entropy has to go somewhere. The room takes it as heat, at two ninety three kelvin: two hundred and ninety seven kilojoules.' },
            { s: '$W = 336 - 297 = 39\\,\\text{kJ}$', why: 'what is left over', n: "What's left is work. Thirty nine. Just twelve per cent. Two lines, energy and entropy, and we never said what kind of engine it was." } ] } ] },

      { t: 'A tiny engine made of steam', sub: 'Why water boils early on a mountain', s: [
        { k: 'draw', h: 'A loop that is nearly a line',
          n: "One more engine. Put a kilogram of water in a cylinder. Boil it all, at a slightly higher pressure. Cool it a touch, then condense it all at the lower one. And back. It's a Carnot engine, so thin it's almost a line. Its area is the small step in pressure, times the growth in volume. Its heat is the latent heat. And its efficiency? The small step in temperature, over the temperature. Put those together.",
          items: [
            ...axes(B3, { at: 0 }), runner(C3, { at: 2 }),
            { t: 'path', pts: C3.leg[0], col: 'rose', w: 4, at: 2 }, { t: 'path', pts: C3.leg[1], col: 'dim', w: 4, at: 3 }, { t: 'path', pts: C3.leg[2], col: 'blue', w: 4, at: 3.5 }, { t: 'path', pts: C3.leg[3], col: 'dim', w: 4, at: 4 },
            { t: 'text', x: B3.X(5.2), y: B3.Y(5.6) - 24, s: 'boil at $T + \\delta T$, take in $L$', al: 'c', px: 20, col: 'rose', at: 2 }, { t: 'text', x: B3.X(5.2), y: B3.Y(4) + 24, s: 'condense at $T$', al: 'c', px: 20, col: 'blue', at: 3.5 },
            { t: 'path', pts: C3.leg.flat(), close: true, fill: 'rgba(200,225,120,.2)', col: 'lime', w: 1.5, at: 6 }, { t: 'brace', x1: B3.X(1) + 8, y1: B3.Y(5.6), x2: B3.X(1) + 8, y2: B3.Y(4), at: 6 }, { t: 'text', x: B3.X(1) - 6, y: B3.Y(4.8), s: '$\\delta p$', al: 'r', px: 21, at: 6 }, { t: 'brace', x1: B3.X(2), y1: B3.Y(2.3), x2: B3.X(8.4), y2: B3.Y(2.3), at: 6 }, { t: 'text', x: B3.X(5.2), y: B3.Y(2.3) + 22, s: '$\\Delta V$', al: 'c', px: 21, at: 6 },
            { t: 'text', x: 815, y: 230, s: '$W = \\delta p\\,\\Delta V$', al: 'c', px: 25, col: 'lime', at: 6 }, { t: 'text', x: 815, y: 290, s: '$Q_h = L$', al: 'c', px: 25, col: 'rose', at: 7 }, { t: 'text', x: 815, y: 360, s: '$\\eta = \\dfrac{\\delta T}{T}$', al: 'c', px: 25, col: 'gold', at: 9 } ] },
        { k: 'eq', h: 'Pressure and boiling point', lines: ['\\frac{\\delta p\\,\\Delta V}{L} = \\frac{\\delta T}{T}', '\\frac{dp}{dT} = \\frac{L}{T\\,\\Delta V}', '\\ln\\frac{p_2}{p_1} = \\frac{LM}{R}\\left(\\frac1{T_1} - \\frac1{T_2}\\right)'], box: 1, note: 'Last line: steam is nearly ideal and much bigger than the water. At $3000\\,\\text{m}$, $p = 70\\,\\text{kPa}$ gives $90{}^\\circ\\text{C}$.',
          n: "So the slope, pressure against temperature, is the latent heat over T delta V. It holds for boiling, melting, anything that changes state. For steam you can add up the steps. At three thousand metres the air is at seventy kilopascals, and water boils at ninety degrees. Weak tea, and potatoes that take for ever. All from an engine nobody has ever built." },
        { k: 'q', q: 'Ice takes up less room when it melts. Put it under high pressure, and its melting point',
          qn: 'Ice is odd. It shrinks when it melts. Put it under high pressure. What happens to its melting point?',
          o: ['rises', 'falls', 'is fixed', 'depends on $L$'], c: 1, a: 'It falls',
          fig: [ { t: 'rect', x: 680, y: 260, w: 140, h: 140, col: 'blue', fill: 'rgba(140,200,255,.2)', lw: 4 }, { t: 'text', x: 750, y: 330, s: 'ice', al: 'c', px: 24, col: 'blue' }, { t: 'arrow', x1: 750, y1: 180, x2: 750, y2: 252, col: 'gold' }, { t: 'arrow', x1: 750, y1: 480, x2: 750, y2: 408, col: 'gold' }, { t: 'arrow', x1: 600, y1: 330, x2: 672, y2: 330, col: 'gold' }, { t: 'arrow', x1: 900, y1: 330, x2: 828, y2: 330, col: 'gold' } ],
          w: ['$\\Delta V$ is negative, and $L$ and $T$ are positive', 'So $\\dfrac{dp}{dT}$ is negative', 'Size: $135$ atmospheres for one degree'],
          an: 'It falls, because delta V is negative. But only by one degree for a hundred and thirty five atmospheres. So skates do not work by melting ice with pressure.' } ] },

      { t: 'Boil a bucket with warm water', sub: 'Olympiad corner and exam practice', s: [
        { k: 'draw', h: 'No fire, no socket',
          n: "Three equal buckets of water. Two at seventy seven degrees, and one at seven. Nothing else. No fire, no socket. Can you boil one of them? Nothing here is hotter than seventy seven! And yet, yes. Run an engine between a warm bucket and the cold one. Use its work to pump heat into the other warm one. It climbs, and climbs, to a hundred and three. The other two meet at twenty nine.",
          items: [
            ...bucket(200, 350, 350, 'rose', { at: 0, until: 7 }), ...bucket(480, 280, 280, 'blue', { at: 0, until: 7 }), ...bucket(760, 350, 350, 'rose', { at: 0, until: 7 }), ...bucket(200, 350, 302.16, 'rose', { at: 7 }), ...bucket(480, 280, 302.16, 'blue', { at: 7 }), ...bucket(760, 350, 375.67, 'rose', { at: 7 }),
            { t: 'text', x: 230, y: TY(350), s: '$77{}^\\circ\\text{C}$', px: 21, at: 1, until: 7 }, { t: 'text', x: 510, y: 352, s: '$7{}^\\circ\\text{C}$', px: 21, at: 1, until: 7 }, { t: 'text', x: 790, y: TY(350), s: '$77{}^\\circ\\text{C}$', px: 21, at: 1, until: 7 },
            { t: 'text', x: 340, y: 220, s: 'engine', al: 'c', px: 20, col: 'gold', at: 7 }, { t: 'arrow', x1: 250, y1: 250, x2: 430, y2: 250, col: 'rose', at: 7 }, { t: 'text', x: 620, y: 220, s: 'heat pump', al: 'c', px: 20, col: 'gold', at: 8 }, { t: 'arrow', x1: 530, y1: 250, x2: 710, y2: 250, col: 'rose', at: 8 },
            { t: 'text', x: 790, y: TY(375.67), s: '$103{}^\\circ\\text{C}$', px: 27, col: 'lime', at: 9 }, { t: 'text', x: 226, y: 340, s: '$29{}^\\circ\\text{C}$', px: 22, at: 10 }, { t: 'text', x: 506, y: 340, s: '$29{}^\\circ\\text{C}$', px: 22, at: 10 } ] },
        { k: 'tip', oly: true, h: 'Two lines, and no machine',
          p: 'Energy: the sum of the temperatures is fixed, $350+350+280 = 980$. Entropy, at best: the product is fixed, $350\\times350\\times280$. Use up every difference between the two you do not want: $(980-2x)\\,x^2 = 350^2\\times280$, so $x = 302\\,\\text{K}$ and $T = 376\\,\\text{K}$.',
          n: "Don't design anything. Energy is fixed, so the three temperatures have a fixed sum. Entropy is fixed at best, and adding logarithms means multiplying, so they have a fixed product. Let the two you don't want end up equal. That's one equation, and you know one root already: the start. Out comes three hundred and two, and three hundred and seventy six kelvin." },
        { k: 'tip', h: 'Round 2: "greatest" means reversible', p: 'If a question says "greatest possible", "least work" or "ideal", do not invent a machine. Write two lines: energy in = energy out, and total entropy unchanged. Temperatures in kelvin from the first line.',
          n: "When a Round 2 question says greatest possible, or least work, don't invent a machine. Write two lines. Energy balances, and total entropy doesn't change. Then it's algebra." },
        { k: 'xq', ctx: 'A tank holds $150\\,\\text{kg}$ of water at $15{}^\\circ\\text{C}$. A heat pump warms it to $55{}^\\circ\\text{C}$, taking heat from air at $5{}^\\circ\\text{C}$. ($c = 4200\\,\\text{J kg}^{-1}\\text{K}^{-1}$)',
          ctxn: 'In the style of Round 2. A tank holds a hundred and fifty kilograms of water at fifteen degrees. A heat pump warms it to fifty five degrees, taking its heat from air at five degrees.',
          fig: [ { t: 'rect', x: 790, y: 300, w: 130, h: 150, col: 'ink', lw: 4 }, { t: 'rect', x: 794, y: 322, w: 122, h: 124, col: 'rose', fill: 'rgba(246,165,138,.16)' }, { t: 'text', x: 855, y: 384, s: '$150\\,\\text{kg}$', al: 'c', px: 20 }, { t: 'circle', x: 700, y: 384, r: 34, col: 'gold', w: 4 }, { t: 'flow', pts: [[600, 384], [664, 384]], speed: 40, n: 3, col: 'blue' }, { t: 'flow', pts: [[736, 384], [788, 384]], speed: 40, n: 3, col: 'rose' }, { t: 'flow', pts: [[700, 480], [700, 420]], speed: 40, n: 3, col: 'gold' }, { t: 'text', x: 715, y: 465, s: '$W$', px: 20, col: 'gold' }, { t: 'text', x: 620, y: 352, s: '$5{}^\\circ\\text{C}$', al: 'c', px: 19, col: 'blue' } ],
          parts: [
            { q: 'Find the heat the water needs.', m: 1, a: ['B1 $150\\times4200\\times40 = 25.2\\,\\text{MJ}$'], an: 'Mass, times c, times forty degrees. Twenty five point two megajoules.' },
            { q: 'Find the least electrical energy.', m: 4, a: ['M1 water gains entropy $mc\\ln\\dfrac{328}{288}$', 'M1 at best the air loses the same, at $278\\,\\text{K}$', 'A1 heat from the air $= 22.8\\,\\text{MJ}$', 'A1 $W = 25.2 - 22.8 = 2.4\\,\\text{MJ}$'], w: 'Kelvin in the logarithm.', an: 'The water gains entropy, m c times the log of three twenty eight over two eighty eight. At best, the air loses just as much, at two seventy eight kelvin. That is twenty two point eight megajoules of free heat. The rest is work: two point four.' },
            { q: 'Find it for a perfect pump with its hot side always at $55{}^\\circ\\text{C}$.', qn: 'A simpler perfect pump always gives its heat out at fifty five degrees. What does it need?', m: 2, a: ['M1 $W = Q\\,\\dfrac{328 - 278}{328}$', 'A1 $3.8\\,\\text{MJ}$'], an: 'Now it is fifty over three twenty eight, all the way. Three point eight megajoules. It lifts the heat too high, then lets it fall into cool water, and that makes entropy.' } ] },
        { k: 'sum', p: ['One loop: $\\Delta U = 0$, $W = Q_h - Q_c = $ area', 'Squeeze first: $\\eta = 1 - \\dfrac1{r^{\\gamma-1}}$', 'Best of all: $\\dfrac{Q_h}{T_h} = \\dfrac{Q_c}{T_c}$, so $\\eta = 1 - \\dfrac{T_c}{T_h}$', 'Backwards: a small lift is cheap', 'Things that cool: one energy line, one entropy line', 'Change of state: $\\dfrac{dp}{dT} = \\dfrac{L}{T\\,\\Delta V}$'],
          n: "So, that box on the wall. One joule pays for the lift, and the lift is small. Energy and entropy, two lines, and you can handle engines, fridges, kettles, steam and three odd buckets. Now try the questions. The jet engine is a good one." } ] },
    ],
  });
})();
