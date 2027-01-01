// Fluids and Flight, topic 2 — Sticky flow: one long lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the fluid blue, speed gold, friction and drag rose, whirls violet, the sticky layer lime.
(function () {
  const PI = Math.PI, cos = Math.cos, sin = Math.sin, sq = Math.sqrt, R = v => +v.toFixed(4);
  const W = 'rgba(140,200,255,.17)', STEEL = 'rgba(159,179,164,.3)', HONEY = 'rgba(232,189,98,.2)';
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 19 }, o);
  const ln = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const ar = (x1, y1, x2, y2, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col: 'rose', w: 3, hs: 11 }, o);
  const circ = (x, y, r, o) => Object.assign({ t: 'circle', x, y, r }, o);
  const mv = (x, y, o) => Object.assign({ t: 'mover', x, y, r: 4.5, col: 'blue', dur: .3 }, o);
  const art = (x, y, paths, o) => Object.assign({ t: 'art', x, y, paths }, o);
  const arc = (n, X, Y) => Array.from({ length: n + 1 }, (_, i) => [R(X(i / n)), R(Y(i / n))]);
  const range = n => Array.from({ length: n }, (_, i) => i);
  const d = P => 'M' + P.map(p => `${R(p[0])} ${R(p[1])}`).join('L');
  const clock = (T0, ph) => `(t+${R(ph)}-${R(T0)}*floor((t+${R(ph)})/${R(T0)}))`;
  // straight lines through the knots [[time, value]…], in the clock u
  const pl = (K, u) => { let s = `${R(K[0][1])}`, m0 = 0; for (let i = 0; i < K.length - 1; i++) { const m = (K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]); if (Math.abs(m - m0) > 1e-4) s += `+(${R(i ? (m - m0) / 2 : m)})*${i ? `(abs(${u}-${R(K[i][0])})+${u}-${R(K[i][0])})` : `(${u}-${R(K[0][0])})`}`; m0 = m; } return s; };
  // drops that follow a path [[x, y]…] at the speed v(x, y): n of them, evenly spaced in time
  const along = (P, v, n, o, ph = 0) => { const X = [[0, P[0][0]]], Y = [[0, P[0][1]]]; let t = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let dt = 0; for (let j = 0; j < 20; j++) { const k = (j + .5) / 20; dt += L / 20 / v(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k); } t += dt; X.push([t, b[0]]); Y.push([t, b[1]]); } return range(n).map(i => { const u = clock(t, t * ((i + ph) % n) / n); return mv(pl(X, u), pl(Y, u), o); }); };

  // half the thickness of a wing shape at u (0 nose … 1 tail), thickness th, length c
  const wing = (u, th) => 5 * th * (.2969 * sq(u) - .126 * u - .3516 * u * u + .2843 * u ** 3 - .1036 * u ** 4);
  const wingPath = (x, y, c, th) => { const U = range(41).map(i => (1 - cos(PI * i / 40)) / 2); return d(U.map(u => [x + c * u, y - c * wing(u, th)]).concat(U.slice().reverse().map(u => [x + c * u, y + c * wing(u, th)]))) + 'Z'; };
  // a stream that passes the wing shape at the distance g
  const past = (x, y, c, th, g, s, x0, x1) => { const P = []; for (let i = 0; i <= 14; i++) { const X = x0 + (x1 - x0) * i / 14, u = (X - x) / c, h = u < 0 ? c * th * .5 * Math.exp(u * 7) * .55 : u > 1 ? 0 : c * wing(u, th); P.push([X, y + s * (g + h * Math.exp(-g / 90))]); } return P; };
  const hookAir = [19, 46, 80].flatMap((g, j) => [-1, 1].flatMap(s => along(past(300, 300, 600, .3, g, s, 205, 940), () => 150, 7, { at: 2, r: 4 }, j * .33 + (s > 0 ? .5 : 0)))).concat([12, 44, 80].flatMap((g, j) => [-1, 1].flatMap(s => along([[50, 300 + s * g], [120, 300 + s * g], [190, 300 + s * g]], () => 150, 2, { at: 2, r: 4 }, j * .33))));

  // honey between two plates: y = 440 stands still, y = 190 moves at 110 px/s
  const layers = range(7).flatMap(i => { const y = 430 - i * 38.5, v = 110 * (440 - y) / 250; return range(6).map(j => mv(`80+430*((${R(v / 430)}*t+${R(j / 6 + .05 * i)})-floor(${R(v / 430)}*t+${R(j / 6 + .05 * i)}))`, y, { col: 'gold', r: 5, at: 1 })); });

  // a line of dye in a pipe: half width 140, 125 px/s in the middle
  const dye = range(19).map(i => { const r = (i - 9) / 9, v = 125 * (1 - r * r); return mv(`100+${R(v)}*${clock(4, 0)}`, 305 + 136 * r, { col: 'rose', r: 5.5, at: 2, dur: .2 }); });
  const pipeWater = range(9).flatMap(i => { const r = (i - 4) / 4.5, v = 125 * (1 - r * r); return range(5).map(j => mv(`80+520*((${R(v / 520)}*t+${R(j / 5 + .07 * i)})-floor(${R(v / 520)}*t+${R(j / 5 + .07 * i)}))`, 305 + 136 * r, { r: 3.2, at: 0 })); });

  // Reynolds's thread: straight, and torn
  const th1 = range(44).map(i => { const u = clock(9, 9 * i / 44); return mv(`150+80*${u}`, 170, { col: 'rose', r: 4, at: 1 }); });
  const th2 = range(110).map(i => { const T0 = 4.4, u = clock(T0, T0 * i / 110), a = `(11*(abs(${u}-1.3)+${u}-1.3)/2)`; return mv(`150+164*${u}+0.5*${a}*sin(${R(i * 2.4)}+3*t)`, `335+${a}*(0.75*sin(${R(i * .5)}+1.5*t)+0.65*sin(${R(i * 1.7)}-2.3*t))`, { col: 'rose', r: 4, at: 2 }); });

  // the line of Reynolds numbers: 10^-5 … 10^9
  const re = L => 70 + 820 * (L + 5) / 14;
  const screw = range(30).map(i => mv(250 + i * 5, `240+${R(14 * Math.min(1, i / 8))}*sin(${R(i * .55)}-7*t)`, { col: 'gold', r: 3.4, at: 4 }));

  // the sticky layer: the plate at y = 455 from x = 130, 5.4·sqrt(x) thick, the stream at 130 px/s
  const DL = x => x <= 130 ? .01 : 5.4 * sq(x - 130), LU = (x, y) => { const q = Math.min(1, (455 - y) / DL(x)); return 130 * Math.max(.06, 1.5 * q - .5 * q ** 3); };
  const layerAir = [447, 434, 416, 392, 360, 320, 275, 225, 175].flatMap((y, i) => along(range(15).map(j => [60 + 830 * (j / 14) ** 1.25, y]), LU, [30, 20, 15, 12, 11, 11, 11, 11, 11][i], { at: 0, r: 3.8 }, i * .4));
  const prof = x => range(7).map(i => { const y = 455 - DL(x) * (i + .6) / 5.6, L = 75 * Math.min(1, 1.5 * (i + .6) / 5.6 - .5 * ((i + .6) / 5.6) ** 3); return ar(x, y, x + (i > 4 ? 75 : L), y, { col: 'gold', w: 2.4, hs: 8, at: 5 }); });

  // round a wire, radius 62 at (210, 300): hugging it in front, torn off behind
  const wire = (c, s) => range(15).map(j => { const x = 50 + 390 * j / 14, X = Math.min(0, x - 210); let y = Math.abs(c) + 62; for (let k = 0; k < 60; k++) y = .5 * y + .5 * (c + 62 * 62 * y / (X * X + y * y)); return [x, 300 + s * (y + (x > 210 ? 8 * sin(Math.min(1, (x - 210) / 150) * PI / 2) : 0))]; });
  const wireAir = [5, 26, 52].flatMap((c, i) => [-1, 1].flatMap(s => along(wire(c, s), () => 110, 8, { at: 0, r: 4 }, i * .3)));
  const whirl = (x, y, r, w, n, o) => range(n).map(i => mv(`${x}+${r}*cos(${w}*t+${R(2 * PI * i / n)})`, `${y}+${r * .8}*sin(${w}*t+${R(2 * PI * i / n)})`, { col: 'violet', r: 4, ...o }));
  const tailAir = [9, 30, 56].flatMap((g, i) => [-1, 1].flatMap(s => along(past(560, 300, 340, .365, g, s, 500, 930), () => 110, 8, { at: 7, r: 4 }, i * .3)));

  // the street of whirls: 56 px/s, one every 170 px on each side
  const street = range(8).flatMap(i => { const top = i % 2 === 0, u = clock(12.143, 12.143 * i / 8), x = `(185+56*${u})`, r = `(9+2.3*${u}-0.07*${u}^2)`, w = top ? 3.2 : -3.2, y = top ? 272 : 334; return range(7).map(j => mv(`${x}+${r}*cos(${w}*t+${R(2 * PI * j / 7)})`, `${y}+${r}*sin(${w}*t+${R(2 * PI * j / 7)})`, { col: top ? 'violet' : 'lime', r: 4, at: top ? 1 : 1.5 })).concat(mv(x, y, { col: top ? 'violet' : 'lime', r: 3, at: top ? 1 : 1.5 })); });

  // air drifting into a whirl: r² falls evenly from 180² to 45², speed × radius the same all the way
  const spiral = range(44).map(i => { const u = clock(9, 9 * i / 44), q = `(32400-3375*${u})`, a = `(5.7*ln(32400/${q})+${R(i * 2.4)})`; return mv(`250+sqrt(${q})*cos(${a})`, `312-0.97*sqrt(${q})*sin(${a})`, { r: 4.5, at: 4 }); });
  const rings = [170, 120, 80, 48].flatMap((r, j) => range([9, 7, 5, 3][j]).map(i => mv(`250+${r}*cos(${R(19200 / r / r)}*t+${R(2 * PI * i / [9, 7, 5, 3][j])})`, `312-${r}*sin(${R(19200 / r / r)}*t+${R(2 * PI * i / [9, 7, 5, 3][j])})`, { r: 4.5, at: 0, until: 4 })));

  // whirls inside whirls
  const casc = [[130, [300], 88, 1.1, 0], [330, [225, 375], 46, 2, 1], [475, [180, 260, 340, 420], 24, 3.4, 1.5], [590, [160, 200, 240, 280, 320, 360, 400, 440], 12, 5.5, 2]].flatMap(([x, ys, r, w, at], k) => ys.flatMap((y, i) => range([14, 9, 6, 3][k]).map(j => { const s = i % 2 ? -1 : 1; return mv(`${x}+${r}*cos(${s * w}*t+${R(2 * PI * j / [14, 9, 6, 3][k])})`, `${y}+${r}*sin(${s * w}*t+${R(2 * PI * j / [14, 9, 6, 3][k])})`, { col: 'violet', r: [5, 4.5, 4, 3.2][k], at }); })));

  BVL.add('fl-t2', {
    title: 'Sticky flow',
    intro: 'Why a wire as thick as your finger holds an aeroplane back as much as a wing as thick as your thigh. Every fluid sticks to every wall; one number says how much that matters, and a layer thinner than a coin decides the rest.',
    chapters: [
      { t: 'Wire against wing', sub: 'Which one is harder to hold?', s: [
        { k: 'draw', h: 'Drawn to the same scale',
          n: "On the left, a wire as thick as your finger, seen end on. On the right, a wing as thick as your thigh. Now blow air past both. Which one is harder to hold? Neither. Metre for metre, the drag is the same. Around nineteen twenty, aeroplanes were strung together with wires like that. To see what they cost, you need one fact about fluids. They stick.",
          items: [
            circ(120, 300, 4.1, { fill: 'ink', col: 'ink', w: 2, at: 0 }), T(120, 400, 'wire, 1 cm', { al: 'c', at: 0 }), ln(120, 385, 120, 312, { col: 'dim', w: 1.6, dash: [4, 5], at: 0 }),
            art(0, 0, [{ d: wingPath(300, 300, 600, .3), fill: '#21443a', col: 'ink', w: 4 }], { at: 1 }), { t: 'brace', x1: 478, y1: 213, x2: 478, y2: 387, col: 'ink', at: 1 }, T(492, 300, '22 cm', { at: 1 }), ...hookAir,
            ar(132, 300, 192, 300, { w: 7, hs: 18, at: 5 }), ar(880, 300, 940, 300, { w: 7, hs: 18, at: 5 }), T(480, 470, 'the same drag', { al: 'c', px: 28, col: 'rose', at: 5 }), T(92, 150, 'air', { al: 'r', col: 'blue', at: 2 }), ar(102, 150, 190, 150, { col: 'blue', w: 3, at: 2 }) ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Work out the flow through a pipe or a needle', 'Use the Reynolds number to pick the right law', 'Find how fast fog, rain and sand fall', 'Say where a flow lets go, and why tails matter', 'Explain humming wires, tornadoes and the end of the weather forecast'],
          n: 'First we look at the sticking itself. Then at one number that says how much it matters. Then back to the wire.' } ] },

      { t: 'Friction inside', sub: 'Layers that drag on layers', s: [
        { k: 'draw', h: 'Honey between two plates',
          n: "Put honey between two plates, and pull the top one along. The honey that touches it goes with it. The honey that touches the bottom doesn't move at all. In between, each layer slides over the one below, and drags on it. That's friction inside the fluid. The force on each square metre is eta, the viscosity, times how steeply the speed changes. Air has hardly any. Honey has about ten thousand times as much as water.",
          items: [
            art(0, 0, [{ d: 'M70 190H520V440H70Z', fill: HONEY }, { d: 'M56 440H534V458H56Z', fill: STEEL, col: 'ink', w: 3 }], { at: 0 }), art(70, 0, [{ d: 'M-14 172H464V190H-14Z', fill: STEEL, col: 'ink', w: 3 }], { at: 0 }), { t: 'flow', pts: [[62, 181], [528, 181]], speed: 110, n: 7, r: 4, col: 'ink', at: 0 }, ar(440, 145, 530, 145, { col: 'gold', w: 5, hs: 14, at: 0 }), T(420, 145, 'pull', { al: 'r', col: 'gold', at: 0 }),
            ...layers, T(295, 485, 'stuck: speed 0', { al: 'c', col: 'dim', at: 2 }), ...range(6).map(i => ar(300, 430 - i * 44, 300 + 20 * (i + .25), 430 - i * 44, { col: 'ink', w: 3, hs: 8, at: 5 })),
            T(590, 190, '$\\tau=\\eta\\,\\dfrac{dv}{dy}$', { px: 30, at: 5 }), T(590, 275, 'air: $\\;\\;\\eta=1.8\\times10^{-5}\\,\\text{Pa s}$', { px: 20, at: 6 }), T(590, 320, 'water: $\\;1.0\\times10^{-3}$', { px: 20, col: 'blue', at: 6.5 }), T(590, 365, 'blood: $\\;3.5\\times10^{-3}$', { px: 20, col: 'rose', at: 6.7 }), T(590, 410, 'honey: $\\;$about $10$', { px: 20, col: 'gold', at: 7 }) ] },
        { k: 'draw', h: 'A line of dye in a pipe',
          n: "Now push a fluid through a pipe. At the wall it sticks, so there the speed is nought. Watch a line of dye, laid straight across. It bulges. Each ring is held back by the one outside it, so the middle, furthest from any wall, runs fastest. And the shape of that bulge is exactly a parabola.",
          items: [
            art(0, 0, [{ d: 'M70 165H620V445H70Z', fill: W }, { d: 'M70 163H620M70 447H620', col: 'ink', w: 6 }], { at: 0 }), ...pipeWater, T(345, 138, 'stuck', { al: 'c', col: 'dim', at: 1 }), T(345, 474, 'stuck', { al: 'c', col: 'dim', at: 1 }), ...dye,
            ar(680, 450, 680, 150, { col: 'axis', w: 2, at: 4 }), ar(680, 305, 930, 305, { col: 'axis', w: 2, at: 4 }), { t: 'path', pts: arc(50, u => 680 + 200 * (1 - (2 * u - 1) ** 2), u => 165 + 280 * u), col: 'gold', w: 4, at: 5 }, T(940, 347, 'speed', { al: 'r', col: 'gold', at: 4 }), T(694, 150, 'across the pipe', { px: 17, col: 'dim', at: 4 }), ...[-.75, -.4, .4, .75].map(r => ar(680, 305 + 140 * r, 680 + 200 * (1 - r * r) - 3, 305 + 140 * r, { col: 'gold', w: 2, hs: 8, at: 5 })) ] },
        { k: 'eq', h: 'How much gets through?',
          lines: ['\\Delta p\\,\\pi r^2=-\\eta\\,\\frac{dv}{dr}\\,2\\pi rL', 'v=\\frac{\\Delta p}{4\\eta L}\\,(R^2-r^2)', 'Q=\\int_0^Rv\\,2\\pi r\\,dr=\\frac{\\pi R^4\\,\\Delta p}{8\\eta L}'], box: 2, at: [1, 2, 3],
          note: 'Poiseuille\'s law: $R$ the radius, $L$ the length, $\\Delta p$ the pressure lost on the way.',
          n: "Cut out a cylinder of fluid, radius r. The push on its end balances the drag along its side. Add up from the wall, where v is nought, and there's the parabola. Add up all the rings, and you have the flow. Look at that power of R. Fourth! Half as wide, and only a sixteenth gets through." },
        { k: 'q', q: 'Fat narrows an artery by $20\\%$ in width. At the same pressure, how much of the blood still gets through?',
          qn: 'Fat narrows an artery by twenty per cent in width. At the same pressure, how much of the blood still gets through?',
          o: ['$80\\%$', '$64\\%$', '$41\\%$', '$20\\%$'], c: 2, a: '$0.8^4=0.41$',
          fig: [ art(0, 0, [{ d: 'M590 200H920V400H590Z', fill: 'rgba(246,165,138,.16)' }, { d: 'M590 200H665C700 200 705 220 740 220H780C815 220 820 200 855 200H920M590 400H665C700 400 705 380 740 380H780C815 380 820 400 855 400H920', col: 'rose', w: 5 }, { d: 'M668 200C700 200 705 220 740 220H780C815 220 820 200 852 200ZM668 400C700 400 705 380 740 380H780C815 380 820 400 852 400Z', fill: 'gold2' }]), { t: 'brace', x1: 620, y1: 204, x2: 620, y2: 396 }, T(634, 300, '$1$'), { t: 'brace', x1: 760, y1: 224, x2: 760, y2: 376 }, T(774, 300, '$0.8$') ],
          w: ['The flow goes as the fourth power of the width', 'To keep the flow up, the heart must push $1/0.41=2.4$ times as hard', 'A forgets the power; B counts the area and forgets that the blood is slower too'],
          an: "Forty one per cent. Nought point eight, to the fourth. B counts the lost area, and forgets that what's left also runs slower, because the walls are closer. To keep the flow up, the heart needs two point four times the pressure." },
        { k: 'calc', h: 'The accident needle', q: 'Blood ($\\eta=3.5\\times10^{-3}\\,\\text{Pa s}$) runs through a needle $4.0\\,\\text{cm}$ long and $0.40\\,\\text{mm}$ in inner radius, driven by $9.4\\,\\text{kPa}$. How long does half a litre take? And through a needle twice as wide?',
          qn: 'Blood runs through a needle four centimetres long, with an inner radius of nought point four millimetres. Nine point four kilopascals drive it. How long does half a litre take? And with a needle twice as wide?',
          fig: [ art(0, 0, [{ d: 'M700 110H800C812 110 816 120 814 132L804 236C802 250 796 254 786 254H714C704 254 698 250 696 236L686 132C684 120 688 110 700 110Z', fill: 'rgba(246,165,138,.45)', col: 'rose', w: 3 }, { d: 'M750 254V330', col: 'rose', w: 5 }, { d: 'M736 330H764V366H736Z', fill: STEEL, col: 'ink', w: 3 }, { d: 'M745 366V470M755 366V470', col: 'ink', w: 2 }]), T(750, 180, '500 ml', { al: 'c' }), { t: 'brace', x1: 790, y1: 366, x2: 790, y2: 470 }, T(804, 418, '4.0 cm'), ...range(4).map(i => mv(750, `368+104*${clock(1.2, .3 * i)}`, { col: 'rose', r: 3.6 })) ],
          steps: [
            { s: '$Q=\\dfrac{\\pi(4.0\\times10^{-4})^4(9400)}{8(3.5\\times10^{-3})(0.040)}=0.675\\,\\text{cm}^3\\,\\text{s}^{-1}$', why: 'radius in metres, to the fourth', n: 'Poiseuille, with the radius in metres, to the fourth. That makes about two thirds of a cubic centimetre a second.' },
            { s: '$t=\\dfrac{500}{0.675}=740\\,\\text{s}\\approx12\\,\\text{min}$', why: 'half a litre $=500\\,\\text{cm}^3$', n: 'Half a litre takes seven hundred and forty seconds, over twelve minutes. Too slow, if somebody is bleeding.' },
            { s: 'Twice as wide: $t=\\dfrac{740}{2^4}=46\\,\\text{s}$', why: 'the same pressure, the same length', n: 'Twice as wide means sixteen times the flow. Forty six seconds. Same bag, same height.' } ] } ] },

      { t: 'One number', sub: 'Who wins, motion or friction?', s: [
        { k: 'draw', h: 'Reynolds and the thread of dye',
          n: "Osborne Reynolds let a thread of dye into a glass pipe. While the water ran slowly, the thread stayed a thread. He opened the tap further, and all at once it tore into whirls. What decides? It's a tug of war. Motion wants to carry on. Friction wants to smooth everything out. Divide one by the other, and you get the Reynolds number: rho v L over eta. In a pipe, below about two thousand three hundred, friction wins.",
          items: [
            ...[[170, 0], [335, 2]].flatMap(([y, at]) => [art(0, 0, [{ d: `M70 ${y - 55}H900V${y + 55}H70Z`, fill: W }, { d: `M70 ${y - 55}H900M70 ${y + 55}H900`, col: 'ink', w: 4 }, { d: `M62 ${y - 7}H128L148 ${y}L128 ${y + 7}H62`, fill: STEEL, col: 'ink', w: 2 }], { at })]), ...th1, ...th2,
            T(890, 246, 'slow: laminar', { al: 'r', px: 21, col: 'gold', at: 1 }), T(890, 411, 'fast: turbulent', { al: 'r', px: 21, col: 'gold', at: 2.3 }), T(150, 468, '$Re=\\dfrac{\\rho vL}{\\eta}$', { px: 27, at: 7 }), T(350, 468, 'smooth below $2300$, wild above $4000$', { px: 21, at: 8 }) ] },
        { k: 'draw', h: 'Swimmers on one line',
          n: "Put some swimmers on that line. A goldfish: ten thousand. You: nearly two million. A whale: two hundred million. And a bacterium sits far down here, at nought point nought nought nought nought six. To it, water is like tar. When it stops its motor, it glides for less than the width of an atom. Rowing is no use either. Down there a stroke played backwards takes you straight back to where you were. So it turns a screw.",
          items: [
            ar(60, 400, 925, 400, { col: 'axis', w: 3, at: 0 }), ...[-4, -2, 0, 2, 4, 6, 8].flatMap(L => [ln(re(L), 393, re(L), 407, { col: 'dim', w: 2, at: 0 }), T(re(L), 426, L ? `$10^{${L}}$` : '$1$', { al: 'c', px: 17, col: 'dim', at: 0 })]), T(480, 470, 'Reynolds number', { al: 'c', px: 20, at: 0 }), T(200, 500, 'friction rules', { al: 'c', px: 20, col: 'rose', at: 5 }), T(760, 500, 'motion rules', { al: 'c', px: 20, col: 'gold', at: 3 }),
            art('596+4*sin(2*t)', 350, [{ d: 'M-30 0C-16 -20 10 -18 24 -3L42 -16V16L24 3C10 18 -16 20 -30 0Z', fill: 'rgba(246,165,80,.75)', col: 'gold', w: 2.4 }, { d: 'M-18 -3V-2', col: 'ink', w: 5 }], { at: 1 }), T(596, 312, 'goldfish', { al: 'c', px: 17, col: 'gold', at: 1 }),
            { t: 'person', x: 728, y: 338, s: .62, col: 'lime', at: 2 }, T(728, 290, 'you', { al: 'c', px: 17, col: 'lime', at: 2 }), art('856+4*sin(1.2*t)', 340, [{ d: 'M-62 6C-58 -26 -6 -34 30 -12L52 -22C56 -30 68 -32 74 -26C66 -22 62 -14 56 -8C44 20 -20 32 -62 6Z', fill: 'rgba(140,200,255,.45)', col: 'blue', w: 2.6 }, { d: 'M-44 0V1', col: 'ink', w: 5 }], { at: 3 }), T(852, 290, 'whale', { al: 'c', px: 17, col: 'blue', at: 3 }),
            circ(re(-4.22), 400, 8, { fill: 'rose', col: 'rose', at: 4 }), ln(re(-4.22), 390, 180, 285, { col: 'rose', w: 1.6, dash: [5, 5], at: 4 }), art(200, 240, [{ d: 'M-50 0C-50 -38 50 -38 50 0C50 38 -50 38 -50 0Z', fill: 'rgba(246,165,138,.4)', col: 'rose', w: 3.4 }], { at: 4 }), T(200, 180, 'bacterium', { al: 'c', px: 19, col: 'rose', at: 4 }), ...screw, T(425, 240, 'a screw', { col: 'gold', at: 9 }) ] },
        { k: 'q', q: 'A car $4\\,\\text{m}$ long drives at $30\\,\\text{m s}^{-1}$. You test a model a quarter of the size in the same air. How fast must the tunnel blow, for the flow to look the same?',
          qn: 'A car four metres long drives at thirty metres per second. You test a model a quarter of that size, in the same air. How fast must the tunnel blow, for the flow to look the same?',
          o: ['$7.5\\,\\text{m s}^{-1}$', '$30\\,\\text{m s}^{-1}$', '$120\\,\\text{m s}^{-1}$', '$480\\,\\text{m s}^{-1}$'], c: 2, a: '$v\\times1=30\\times4$, so $120\\,\\text{m s}^{-1}$',
          w: ['Same shape, same $Re$: the same pattern of flow', 'Same air, so $vL$ must stay the same', 'A scales the speed down with the car; D divides by four twice', 'In water, whose $\\eta/\\rho$ is 15 times smaller, $8\\,\\text{m s}^{-1}$ is enough'],
          an: "A hundred and twenty. The same shape at the same Reynolds number gives the same flow. In the same air, speed times length has to stay, so a quarter of the length needs four times the speed. Most people go the other way, to A. And D has done it twice." } ] },

      { t: 'Falling', sub: 'The number picks the law', s: [
        { k: 'tbl', h: 'Two laws of drag',
          rows: [['', 'small and slow: $Re<1$', 'big and fast'], ['drag', '$6\\pi\\eta rv$', '$\\tfrac12C_D\\rho Av^2$'], ['what resists', 'stickiness $\\eta$', 'the mass pushed aside, $\\rho$'], ['twice the speed', '$2\\times$ the drag', '$4\\times$ the drag'], ['who', 'fog, silt, bacteria', 'rain, you, cars']],
          n: "So there are two laws of drag. Small and slow: Stokes's law, six pi eta r v. Only the stickiness counts. Big and fast: a half C D, rho A v squared. Now it's the mass of air you shove aside. C D belongs to the shape, A to the size. Use the wrong one, and you get nonsense. Let me show you." },
        { k: 'calc', h: 'How fast does rain fall?', q: 'Find the falling speed of a fog drop, $r=10\\,\\mu\\text{m}$, and of a raindrop, $r=1.0\\,\\text{mm}$. (Air: $\\eta=1.8\\times10^{-5}\\,\\text{Pa s}$, $\\rho=1.2\\,\\text{kg m}^{-3}$; for the raindrop $C_D=0.5$.)',
          qn: 'How fast does a fog drop fall, ten micrometres in radius? And a raindrop, of one millimetre?',
          fig: [ circ(755, 285, 62, { fill: 'rgba(140,200,255,.4)', col: 'blue', w: 4 }), ar(755, 290, 755, 430, { col: 'violet', w: 5, hs: 14 }), T(770, 425, 'weight', { col: 'violet' }), ar(755, 280, 755, 140, { w: 5, hs: 14, step: 0 }), T(770, 150, 'drag', { col: 'rose', step: 0 }), ...[-120, -92, 92, 120].flatMap(x => range(3).map(i => mv(755 + x, `450-225*${clock(1.5, .5 * i + Math.abs(x) * .01)}`, { r: 3.6 }))), T(755, 485, 'steady speed: they balance', { al: 'c', px: 18, step: 0 }) ],
          steps: [
            { s: 'Fog: $6\\pi\\eta rv=\\tfrac43\\pi r^3\\rho_wg\\;\\Rightarrow\\;v=\\dfrac{2r^2\\rho_wg}{9\\eta}=1.2\\,\\text{cm s}^{-1}$', why: 'at a steady speed, drag $=$ weight', n: 'It falls at a steady speed, so drag equals weight. Stokes gives one point two centimetres per second. Fog floats.' },
            { s: 'Rain, same formula: $v=121\\,\\text{m s}^{-1}$', why: '$r$ is 100 times as large, so $v$ is $10^4$ times', n: 'Now rain. A hundred times the radius, so ten thousand times the speed: a hundred and twenty one metres per second? That would hurt.' },
            { s: '$Re=\\dfrac{1.2\\times121\\times0.0020}{1.8\\times10^{-5}}=16\\,000$', why: 'far above 1: Stokes may not be used', n: 'So check the Reynolds number. Sixteen thousand, not less than one. Stokes never applied.' },
            { s: '$\\tfrac12C_D\\rho\\pi r^2v^2=\\tfrac43\\pi r^3\\rho_wg\\;\\Rightarrow\\;v=\\sqrt{\\dfrac{8r\\rho_wg}{3C_D\\rho}}=6.6\\,\\text{m s}^{-1}$', why: 'the other law; now $Re=880$, as it should be', n: 'Take the other law. Six point six metres per second. And the number, worked out again, is nearly nine hundred. Consistent. Always check with the speed you found.' } ] },
        { k: 'q', q: 'Two tiny grains of the same sand sink in still water, both with $Re<1$. One is twice as wide. It sinks',
          qn: 'Two tiny grains of the same sand sink in water, both at a Reynolds number below one. One is twice as wide. How much faster does it sink?',
          o: ['at the same speed', '$2$ times as fast', '$4$ times as fast', '$8$ times as fast'], c: 2, a: '$v=\\dfrac{2r^2g(\\rho_b-\\rho)}{9\\eta}\\propto r^2$: $4$ times',
          w: ['Its weight in water is $8$ times as large, its drag only $2$ times at the same speed', 'So the speed must be $8/2=4$ times', 'D forgets that the bigger grain has more drag', 'This is how rivers sort gravel, sand and mud'],
          an: "Four times. The weight goes up eight times, and the drag, at the same speed, only twice. So the speed has to make up the other four. D forgets the extra drag. That's how a river sorts its bed: gravel drops first, mud last." } ] },

      { t: 'A layer thinner than a coin', sub: 'Prandtl, 1904', s: [
        { k: 'draw', h: 'Where the air meets the wing',
          n: "Now we can go back to aeroplanes. In seventeen fifty two, Jean d'Alembert proved that without friction there is no drag at all. And air has hardly any friction. So put your hand out of a car window. What did he miss? Ludwig Prandtl saw it. However thin the fluid, at the wall it still sticks. So there's a layer where the speed climbs from nothing to full. In there, friction rules. On a wing it's under a millimetre thick.",
          items: [
            ...layerAir, art(0, 0, [{ d: 'M130 457H890V476H130Z', fill: STEEL, col: 'ink', w: 3 }], { at: 0 }), T(700, 500, 'the wing', { al: 'c', at: 0 }), T(70, 130, 'air, full speed', { col: 'blue', at: 0 }),
            { t: 'path', pts: arc(50, u => 130 + 760 * u, u => 455 - DL(130 + 760 * u)), col: 'lime', w: 4, dash: [9, 7], at: 6 }, ...prof(330).map(o => ({ ...o, at: 6 })), ...prof(640).map(o => ({ ...o, at: 6 })), ln(330, 455, 330, 375, { col: 'gold', w: 2, at: 6 }), ln(640, 455, 640, 325, { col: 'gold', w: 2, at: 6 }),
            T(880, 250, 'boundary layer', { al: 'r', px: 22, col: 'lime', at: 7 }), T(300, 500, 'here it sticks', { al: 'c', px: 20, col: 'rose', at: 5 }), T(880, 130, 'no friction, no drag?', { al: 'r', col: 'dim', at: 1, until: 5 }) ] },
        { k: 'eq', h: 'How thick is it?',
          lines: ['\\delta\\approx\\sqrt{\\frac{\\eta}{\\rho}\\,t},\\qquad t=\\frac xv', '\\delta\\approx5\\sqrt{\\frac{\\eta x}{\\rho v}}=\\frac{5x}{\\sqrt{Re_x}}'], box: 1, at: [0, 3],
          note: 'The 5 comes from the exact sum. At $Re_x\\approx5\\times10^5$ the layer itself turns turbulent: on a wing at $60\\,\\text{m s}^{-1}$, $12.5\\,\\text{cm}$ from the front.',
          n: "How thick? News of the wall spreads outwards the way heat does, as the root of the time. And the air has only the time x over v to hear it. Put those together. An exact calculation adds a five in front. Ten centimetres along a wing, at sixty metres per second, it comes to nought point eight of a millimetre." },
        { k: 'q', q: 'On a smooth plate, the layer is $1\\,\\text{mm}$ thick at $10\\,\\text{cm}$ from the front. How thick is it at $40\\,\\text{cm}$, if it stays laminar?',
          qn: 'On a smooth plate the layer is one millimetre thick, ten centimetres from the front. How thick is it at forty, if it stays laminar?',
          o: ['$1\\,\\text{mm}$', '$2\\,\\text{mm}$', '$4\\,\\text{mm}$', '$16\\,\\text{mm}$'], c: 1, a: '$\\sqrt4\\times1\\,\\text{mm}=2\\,\\text{mm}$',
          w: ['$\\delta\\propto\\sqrt x$: it grows, but ever more slowly', 'C makes it grow evenly with the distance', 'D squares where it should take the root'],
          an: "Two millimetres. It spreads like heat, as the square root. Four times as far, twice as thick. C is the straight line guess." } ] },

      { t: 'Letting go', sub: 'It is the tail that matters', s: [
        { k: 'draw', h: 'Round a wire, and round a wing',
          n: "Follow the air round our wire. Over the front, the pressure falls, and all goes well. Past the middle, it rises again. Fast air can coast up that hill. The tired air in the sticky layer can't. It stops, turns back, and the flow tears off. Now there's a wide wake, full of whirls, at low pressure, and it pulls the wire back. So give the body a long tail. The hill is gentle now. The layer holds on, and the wake nearly vanishes.",
          items: [
            circ(210, 300, 60, { fill: '#21443a', col: 'ink', w: 4, at: 0 }), ...wireAir, T(112, 436, 'pressure falls', { al: 'c', px: 18, col: 'lime', at: 1 }), ar(140, 420, 180, 366, { col: 'lime', w: 2, hs: 8, at: 1 }), T(345, 436, 'pressure rises', { al: 'c', px: 18, col: 'rose', at: 2 }), ar(310, 420, 262, 362, { col: 'rose', w: 2, hs: 8, at: 2 }),
            circ(216, 239, 7, { fill: 'gold', col: 'gold', at: 5 }), circ(216, 361, 7, { fill: 'gold', col: 'gold', at: 5 }), T(216, 140, 'tears off', { al: 'c', px: 20, col: 'gold', at: 5 }), ln(216, 154, 216, 230, { col: 'gold', w: 1.8, dash: [4, 5], at: 5 }), ...whirl(322, 268, 25, 3, 7, { at: 6 }), ...whirl(322, 332, 25, -3, 7, { at: 6 }), ...whirl(390, 272, 20, 3, 6, { at: 6 }), ...whirl(390, 328, 20, -3, 6, { at: 6 }), T(440, 300, 'wake', { al: 'c', px: 21, col: 'violet', at: 6 }), ar(216, 485, 320, 485, { w: 7, hs: 18, at: 6.5 }), T(200, 485, 'drag', { al: 'r', col: 'rose', at: 6.5 }),
            ln(484, 120, 484, 500, { col: 'rgba(159,179,164,.35)', w: 1.6, at: 7 }), art(0, 0, [{ d: wingPath(560, 300, 340, .365), fill: '#21443a', col: 'ink', w: 4 }], { at: 7 }), ...tailAir, T(765, 436, 'a gentle rise', { al: 'c', px: 18, col: 'lime', at: 8 }), ar(700, 485, 722, 485, { w: 7, hs: 14, at: 9 }), T(685, 485, 'drag', { al: 'r', col: 'rose', at: 9 }) ] },
        { k: 'tip', warn: true, h: 'Pointed where?', wrong: 'Streamlined means pointed in front.', strikeAt: 1,
          p: 'Round in front, long and pointed behind. The front looks after itself: there the pressure falls. It is the rear that decides whether the flow holds on.',
          n: 'Ask anyone to draw something streamlined, and they point the front. Wrong end. In front the pressure falls, and the air follows almost anything. The long taper belongs at the back. Look at a fish: blunt nose, long tail.' },
        { k: 'calc', h: 'What the wires cost', q: 'A round wire $1.0\\,\\text{cm}$ thick has $C_D=1.1$; a wing shape has $C_D=0.05$, both by frontal area. How thick a wing has the same drag? An old biplane carries $50\\,\\text{m}$ of such wire at $40\\,\\text{m s}^{-1}$ ($\\rho=1.2\\,\\text{kg m}^{-3}$). What power do the wires eat?',
          qn: 'A round wire, one centimetre thick, has a C D of one point one. For a wing shape, it is nought point nought five. How thick a wing has the same drag? And what power do fifty metres of that wire eat, at forty metres per second?',
          fig: [ art(0, 0, [{ d: 'M590 190H920M590 400H920', col: 'gold', w: 11 }, { d: 'M640 190V400M755 190V400M870 190V400', col: 'dim', w: 5 }, { d: 'M640 194L755 396M755 194L640 396M755 194L870 396M870 194L755 396', col: 'rose', w: 2.4 }]), T(755, 155, 'upper wing', { al: 'c', px: 18, col: 'gold' }), T(755, 435, 'lower wing', { al: 'c', px: 18, col: 'gold' }), T(755, 470, 'wires: $21\\,\\text{kW}$', { al: 'c', px: 21, col: 'rose', step: 2 }) ],
          steps: [
            { s: 'For each metre: $F=\\tfrac12C_D\\,\\rho\\,D\\,v^2$', why: 'frontal area of one metre $=D\\times1$', n: 'Take one metre of each. Its frontal area is just its thickness, D. So at one speed, the drag goes as C D times D.' },
            { s: '$1.1\\times1.0=0.05\\times D\\;\\Rightarrow\\;D=22\\,\\text{cm}$', why: 'same air, same speed', n: 'Set them equal. One point one over nought point nought five: twenty two centimetres. There is our wing.' },
            { s: '$F=\\tfrac12(1.1)(1.2)(0.010\\times50)(40)^2=528\\,\\text{N}$', why: 'all $50\\,\\text{m}$ of wire', n: 'Now all fifty metres, at forty metres per second. Five hundred and twenty eight newtons.' },
            { s: '$P=Fv=528\\times40=21\\,\\text{kW}$', why: '$P\\propto v^3$: it only gets worse', n: 'Times the speed: twenty one kilowatts, thrown away on string. Taking the wires off did more than a stronger engine.' } ] },
        { k: 'q', q: 'Why does a golf ball have dimples?',
          o: ['they make it lighter', 'they make the layer turbulent, so it holds on longer', 'they remove friction at the surface', 'they stop the air from sticking'], c: 1, a: 'A turbulent layer holds on longer, so the wake is narrower',
          w: ['Whirls stir fast air down into the tired layer, and it gets further round the back', 'Friction at the surface goes up, the wake shrinks, and about half the drag is gone', 'C and D: every fluid sticks, dimples or not'],
          an: "B. The dimples trip the layer into turbulence. That stirs fast air down to the surface, so the layer climbs further round the back before it lets go. A narrower wake. Friction goes up a little, and still about half the drag disappears." } ] },

      { t: 'Whirls', sub: 'What the sticking leaves behind', s: [
        { k: 'draw', h: 'Wires that sing',
          n: "The wake has a beat. A whirl leaves from the top, then one from below, then the top again. The beat is about nought point two times the speed over the width. For a power line two centimetres thick, in a breeze of five metres per second, that's fifty a second. You hear it hum. If a chimney's own sway matches the beat, it starts to swing. That's why tall chimneys wear a metal spiral. It spoils the rhythm.",
          items: [
            circ(110, 303, 34, { fill: '#21443a', col: 'ink', w: 4, at: 0 }), ...[190, 240, 366, 416].map(y => ar(40, y, 92, y, { col: 'blue', w: 2.4, hs: 9, at: 0 })), T(66, 150, '$v$', { al: 'c', px: 22, col: 'blue', at: 0 }), { t: 'brace', x1: 58, y1: 269, x2: 58, y2: 337, at: 2 }, T(40, 303, '$D$', { al: 'c', px: 20, at: 2 }), ...street,
            T(480, 145, '$f\\approx0.2\\,\\dfrac{v}{D}$', { al: 'c', px: 29, at: 2 }), T(480, 440, '$0.2\\times\\dfrac{5}{0.02}=50\\,\\text{Hz}$: a hum', { al: 'c', px: 23, col: 'gold', at: 3 }), T(480, 495, 'the spiral on a chimney breaks the beat', { al: 'c', px: 18, col: 'dim', at: 6 }) ] },
        { k: 'q', q: 'A chimney $4.0\\,\\text{m}$ wide sways by itself at $0.50\\,\\text{Hz}$. At which wind speed is it in danger?',
          qn: 'A chimney four metres wide sways by itself, once every two seconds. Which speed of the air is dangerous?',
          o: ['$0.4\\,\\text{m s}^{-1}$', '$2\\,\\text{m s}^{-1}$', '$10\\,\\text{m s}^{-1}$', 'the strongest storm'], c: 2, a: '$v=\\dfrac{fD}{0.2}=\\dfrac{0.50\\times4.0}{0.2}=10\\,\\text{m s}^{-1}$',
          w: ['The whirls must leave at the chimney\'s own beat', 'B forgets the $0.2$; A multiplies by it', 'D: a storm beats too fast. This is about rhythm, not strength'],
          an: "Ten metres per second. A fresh breeze, nothing more. Turn the formula round: frequency times width, over nought point two. D is the natural guess, but in a storm the beat is too quick. It's rhythm that does it, not strength." },
        { k: 'draw', h: 'Pull a whirl together',
          n: "A whirl keeps one thing: speed times radius. Without friction it can't just stop, and it can't end in mid air either. It ends on the ground, or it closes into a ring, like a smoke ring. Now let the air drift inwards. Closer in, it has to go faster. That's a tornado. Half a kilometre out, a lazy five metres per second. Drawn in to forty metres, over sixty. Your bath tub does it too, and which way it turns is chance, not the equator.",
          items: [
            circ(250, 312, 182, { col: 'dim', w: 2, dash: [6, 8], at: 0 }), ...rings, ...spiral, circ(250, 312, 42, { col: 'rose', w: 3, at: 7 }),
            ar(590, 440, 920, 440, { col: 'axis', w: 2, at: 0.5 }), ar(590, 440, 590, 190, { col: 'axis', w: 2, at: 0.5 }), { t: 'path', pts: arc(60, u => 590 + 24 + 286 * u, u => 440 - 24 * 220 / (24 + 286 * u)), col: 'gold', w: 4, at: 0.7 }, T(576, 200, 'speed', { al: 'r', col: 'gold', px: 18, at: 0.5 }), T(920, 466, 'distance from the middle', { al: 'r', px: 18, at: 0.5 }), T(660, 145, '$v\\,r=\\text{constant}$', { px: 27, at: 0.7 }),
            circ(890, 422.4, 7, { fill: 'ink', col: 'ink', at: 6 }), T(930, 396, '500 m: 5 m/s', { al: 'r', px: 18, at: 6 }), circ(614, 220, 7, { fill: 'rose', col: 'rose', at: 7 }), T(632, 222, '40 m: 62.5 m/s', { px: 20, col: 'rose', at: 7 }) ] },
        { k: 'draw', h: 'Big whirls feed little whirls',
          n: "One last habit. Big whirls break up into smaller ones, and those into smaller ones again. The energy goes down the ladder with hardly any loss. Only at the bottom are the whirls so small that friction catches them, and turns it all into heat. Stir your tea, and the smallest are about a twenty fifth of a millimetre. So milk mixes in seconds. Left to itself it would need a day.",
          items: [ ...casc, circ(130, 300, 88, { col: 'rgba(184,164,255,.35)', w: 2, at: 0 }), ...[225, 375].map(y => circ(330, y, 46, { col: 'rgba(184,164,255,.35)', w: 2, at: 1 })), ...[180, 260, 340, 420].map(y => circ(475, y, 24, { col: 'rgba(184,164,255,.35)', w: 1.6, at: 1.5 })), ...[160, 200, 240, 280, 320, 360, 400, 440].map(y => circ(590, y, 12, { col: 'rgba(184,164,255,.35)', w: 1.4, at: 2 })),
            ar(90, 490, 600, 490, { col: 'gold', w: 5, hs: 15, at: 2 }), T(345, 515, 'energy, passed down', { al: 'c', col: 'gold', at: 2 }), ...range(7).map(i => ar(630, 180 + i * 40, 690, 180 + i * 40, { w: 2.4, hs: 9, at: 3 })), T(710, 300, 'heat', { px: 28, col: 'rose', at: 3 }), T(710, 375, 'in stirred tea:', { px: 19, at: 4 }), T(710, 405, '$0.04\\,\\text{mm}$', { px: 24, col: 'violet', at: 4 }), T(130, 190, 'the spoon', { al: 'c', px: 18, at: 0 }) ] },
        { k: 'tip', more: true, h: 'Why the forecast ends',
          p: 'The ladder also works upwards. An error in whirls too small to measure doubles every day or two and climbs: doubling every $1.5$ days, after $12$ days it is $2^{8}=256$ times as large. After about two weeks nothing of the forecast is left.',
          n: "And mistakes climb that ladder the other way. An error in whirls too small to measure doubles every day or two. In twelve days it has grown two hundred and fifty six times. So after about two weeks the forecast is worth nothing. A bigger computer won't change that." } ] },

      { t: 'Put it to work', sub: 'How sticky is glycerine?', s: [
        { k: 'xq', ctx: 'A steel ball of radius $2.0\\,\\text{mm}$ ($7800\\,\\text{kg m}^{-3}$) is dropped into a tall jar of glycerine ($1260\\,\\text{kg m}^{-3}$). It soon falls at a steady $4.0\\,\\text{cm s}^{-1}$. ($g=9.81\\,\\text{m s}^{-2}$)',
          ctxn: 'A steel ball, two millimetres in radius, is dropped into a tall jar of glycerine. It soon falls at a steady four centimetres per second.',
          fig: [ art(0, 0, [{ d: 'M680 290H840V500H680Z', fill: 'rgba(232,189,98,.16)' }, { d: 'M680 265V500H840V265', col: 'ink', w: 4 }, { d: 'M680 290H840', col: 'gold', w: 3 }]), circ(760, `310+45*${clock(3.8, 0)}`, 11, { fill: '#9fb3a4', col: 'ink', w: 3 }), { t: 'brace', x1: 870, y1: 310, x2: 870, y2: 480 }, T(884, 395, '$v$', { col: 'gold', px: 22 }) ],
          parts: [
            { q: 'Name the forces on the ball. Why does its speed become steady?', qn: 'Name the forces on the ball, and say why its speed becomes steady.', m: 3,
              a: ['B1 Weight down; buoyancy and drag up', 'B1 Drag grows with the speed', 'B1 Until the three balance: no resultant force, no acceleration'],
              an: 'Weight pulls down. Buoyancy and drag push up. One mark. Drag grows with speed, one mark, until the three balance and nothing is left to accelerate it.' },
            { q: 'Find the viscosity of the glycerine.', qn: 'Find the viscosity of the glycerine.', m: 3,
              a: ['M1 $\\tfrac43\\pi r^3(\\rho_b-\\rho)g=6\\pi\\eta rv$', 'M1 $\\eta=\\dfrac{2r^2g(\\rho_b-\\rho)}{9v}$', 'A1 $\\eta=\\dfrac{2(2.0\\times10^{-3})^2(9.81)(6540)}{9(0.040)}=1.4\\,\\text{Pa s}$'],
              w: 'Leaving out the buoyancy gives $1.7$ and loses the A1.',
              an: 'Weight minus buoyancy equals Stokes. So the density that counts is the difference, six thousand five hundred and forty. It comes to one point four pascal seconds. Forget the buoyancy, and you get one point seven.' },
            { q: 'Show that Stokes\'s law was allowed.', qn: 'Show that Stokes\'s law was allowed.', m: 2,
              a: ['M1 $Re=\\dfrac{\\rho v(2r)}{\\eta}=\\dfrac{1260\\times0.040\\times0.0040}{1.4}$', 'A1 $Re=0.14<1$'],
              an: 'Work out the Reynolds number with the speed and viscosity you have. Nought point one four. Below one, so yes.' } ] },
        { k: 'sum', p: ['At a wall, every fluid sticks: $\\tau=\\eta\\,dv/dy$, $\\;Q\\propto R^4$', '$Re=\\rho vL/\\eta$ first; it picks the law', 'Small: $6\\pi\\eta rv$. Big: $\\tfrac12C_D\\rho Av^2$', 'Drag at speed is the wake: look after the tail', 'Whirls: $vr$ stays, $f\\approx0.2v/D$, energy runs down to heat'],
          n: "So that's what the wire does. Its air lets go and leaves a wide wake. The wing's air holds on. Everything came from the sticking, and the Reynolds number told us which law to trust. The lectures add the equation behind all of it, known since eighteen forty five. Nobody can prove that its solutions always stay smooth. There's a million dollars waiting if you can." } ] },
    ],
  });
})();
