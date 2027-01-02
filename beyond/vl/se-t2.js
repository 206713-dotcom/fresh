// Structures and Materials, topic 2 — Bending. One lesson for the topic (format: beyond/FORMAT.md §7).
// Colours: pressed material blue, pulled material rose, loads gold, moments violet, the neutral line lime, the material itself ink.
(function () {
  const PI = Math.PI;
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s }, o), A = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col }, o), L = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const O = (x, y, r, c, o) => Object.assign({ t: 'circle', x, y, r, col: c, fill: c }, o), P = (pts, o) => Object.assign({ t: 'path', pts }, o), R = (x, y, w, h, o) => Object.assign({ t: 'rect', x, y, w, h }, o);
  const pos = a => `((abs(${a})+(${a}))/2)`, cap = (a, m) => `(${m}-${pos(m + '-' + a)})`, loop = n => `(t-${n}*floor(t/${n}))`, n2 = v => +v.toFixed(3);
  const ramp = (t0, d) => `((1-cos(${n2(PI)}*${cap(pos('t-' + t0) + '/' + d, 1)}))/2)`;      // 0 to 1, smoothly, from t0 on, in d seconds
  const span = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  const curve = (n, X, Y, o) => Array.from({ length: n }, (_, i) => L(X(i / n), Y(i / n), X((i + 1) / n), Y((i + 1) / n), { dur: .3, ...o }));   // a curve that moves, in short lines
  const prop = (x, y, o) => P([[x, y], [x - 15, y + 26], [x + 15, y + 26]], { close: true, col: 'dim', fill: 'rgba(159,179,164,.25)', w: 2, ...o });
  const wall = (x, y0, y1, o) => [L(x, y0, x, y1, { col: 'dim', w: 4, ...o }), ...Array.from({ length: Math.floor((y1 - y0) / 18) }, (_, i) => L(x, y0 + 18 * i, x - 14, y0 + 18 * i + 14, { col: 'dim', w: 1.6, ...o }))];
  const settle = '(1-exp(-1.1*t)*cos(3.6*t))';      // a load comes on: a little bounce, then rest
  const BLUE = 'rgba(140,200,255,.3)', ROSE = 'rgba(246,165,138,.3)', GREY = 'rgba(159,179,164,.28)';

  // shapes of sagging beams, 1 at the largest sag: load in the middle, even load, held at the left end with the load at the tip
  const mid = s => { const z = s > .5 ? 1 - s : s; return n2(3 * z - 4 * z ** 3); }, even = s => n2(16 / 5 * (s - 2 * s ** 3 + s ** 4)), canti = s => n2((3 * s * s - s ** 3) / 2);

  // a bent beam: 13 lines drawn across it, curvature c (1/pixel) breathing between nearly flat and sharply bent
  const c = `(0.0003+0.0017*(1-cos(0.9*${pos('t-3.2')}))/2)`, H = 62, BX = 290, BY = 330, fibre = (i, h) => { const a = `(${(i - 6) * 38}*${c})`; return [`${BX}+sin(${a})/${c}-${h}*sin(${a})`, `${BY}+${n2(0)}-(1-cos(${a}))/${c}-${h}*cos(${a})`]; };
  const along = (h, o) => Array.from({ length: 12 }, (_, i) => { const a = fibre(i, h), b = fibre(i + 1, h); return L(a[0], a[1], b[0], b[1], { dur: .3, ...o }); });
  const across = o => Array.from({ length: 13 }, (_, i) => { const a = fibre(i, H), b = fibre(i, -H); return L(a[0], a[1], b[0], b[1], { col: 'dim', w: 2, dur: .3, ...o }); });

  // sixteen strips of steel, 50 by 5 mm, from a solid bar to the letter I (1.3 pixels to a millimetre)
  const K = 1.3, CX = 290, CY = 315, strips = Array.from({ length: 16 }, (_, i) => {
    const y = (i - 7.5) * 5, a = [[-25, y], [25, y]];
    if (i > 5 && i < 10) { const w = (i - 7.5) * 50; return [a, [[0, w - 25], [0, w + 25]]]; }
    const j = i < 6 ? i : 15 - i, x = (j % 3 - 1) * 50, v = (i < 6 ? -1 : 1) * (j < 3 ? 107.5 : 102.5); return [a, [[x - 25, v], [x + 25, v]]];
  }), pc = i => i > 5 && i < 10 ? 'dim' : 'ink';
  const stripe = (s, o) => strips.map(([a, b], i) => { const q = (k, j) => s ? `${n2((k ? CY : CX) + K * a[j][k])}+(${n2(K * (b[j][k] - a[j][k]))})*${s}` : (k ? CY : CX) + K * a[j][k]; return L(q(0, 0), q(1, 0), q(0, 1), q(1, 1), { col: pc(i), w: 5.4, dur: .2, ...o }); });
  const go = ramp(.3, 3.2);

  // the two buckling bars
  const u6 = loop(6.5), calm = `(46*exp(-0.55*${u6})*cos(3.4*${u6}))`, wild = cap(`4*exp(0.85*${u6})`, 92), colm = (x, a, o) => curve(16, s => `${x}+${n2(Math.sin(PI * s))}*${a}`, s => 160 + 300 * s, { w: 6, ...o });
  const sway = '(36*sin(1.3*t))', col3 = (x, f, o) => curve(16, s => `${x}+${n2(f(s))}*${sway}`, s => 160 + 260 * s, { w: 6, col: 'ink', ...o });

  // a twisted shaft: lines drawn along it turn into screws
  const tw = '(0.35*(1-cos(0.9*t)))', shaft = [-70, -42, -14, 14, 42].flatMap(d => Array.from({ length: 9 }, (_, i) => { const p = k => `(${n2(d * PI / 180)}+${n2(k / 9)}*${tw})`; return L(120 + 420 * i / 9, `220-76*sin(${p(i)})`, 120 + 420 * (i + 1) / 9, `220-76*sin(${p(i + 1)})`, { col: 'gold2', w: 2.6, dur: .3, at: 1 }); }));
  const ell = (x, y, a, b, o) => P(span(0, 2 * PI, 48, q => [x + a * Math.cos(q), y + b * Math.sin(q)]), { close: true, ...o });
  const split = '(13*(1-cos(1.5*t))/2)';

  BVL.add('se-t2', {
    title: 'Bending',
    intro: 'A ruler sags when it lies flat, hardly moves on its edge, and pops out sideways when you stand it on end. Three puzzles, one piece of plastic: and behind them lie girders, floors, reinforced concrete, columns, drive shafts and burst sausages.',
    chapters: [
      { t: 'One ruler, three surprises', sub: 'Nothing changes but the way up', s: [
        { k: 'draw', h: 'Same plastic, same push',
          n: "Lay a plastic ruler flat across a gap, and press the middle with the weight of an apple. It sags nearly two centimetres. Now turn it on its edge, and press again. Less than a tenth of a millimetre. Two hundred and twenty five times stiffer, and all you did was turn it. Now stand it on end, and push. Long before the plastic is crushed, it pops out sideways.",
          items: [
            prop(80, 196, { at: 0 }), prop(580, 196, { at: 0 }), ...curve(20, s => 80 + 500 * s, s => `192+${mid(s)}*31*${settle}`, { col: 'ink', w: 4, at: 0 }),
            A(330, `122+31*${settle}`, 330, `184+31*${settle}`, 'gold', { at: 0, w: 5, dur: .3 }), T(348, 138, '$2\\,\\text{N}$', { col: 'gold', px: 21, at: 0.5 }), T(330, 262, 'flat: sags $19\\,\\text{mm}$', { px: 22, al: 'c', at: 1 }),
            prop(80, 424, { at: 2 }), prop(580, 424, { at: 2 }), R(80, 374, 500, 50, { col: 'ink', fill: GREY, at: 2 }), A(330, 306, 330, 368, 'gold', { at: 2, w: 5 }), T(348, 322, '$2\\,\\text{N}$', { col: 'gold', px: 21, at: 2 }), T(330, 478, 'on edge: sags $0.08\\,\\text{mm}$', { px: 22, al: 'c', at: 3 }),
            L(790, 170, 790, 470, { col: 'dim', w: 1.6, dash: [5, 6], at: 5 }), ...curve(16, s => `790+${n2(Math.sin(PI * s))}*70*${ramp(2, 1.6)}`, s => 170 + 300 * s, { col: 'ink', w: 4, at: 5 }), A(790, 104, 790, 162, 'gold', { w: 5, at: 5 }), L(750, 474, 830, 474, { col: 'dim', w: 4, at: 5 }), T(790, 505, 'on end: pops out', { px: 22, al: 'c', at: 6 })] },
        { k: 'pts', h: 'What you will be able to do', p: ['Find the bending moment in a beam', 'Turn it into a stress and a sag', 'Say why girders look like the letter I', 'Say when a column buckles', 'Handle twisted shafts and round walls'],
          n: "By the end you'll have a number for each of those, and for floors, columns and the skin of a plane." },
      ] },

      { t: 'What a load does inside', sub: 'Cut it, and look', s: [
        { k: 'draw', h: 'Cut the beam in your head',
          n: "Here's a beam with a load P in the middle. Each support pushes up with half of it. Cut the beam in your head, a distance x from the left. Look at the left piece alone. It would fly up, so the cut must push it down, with a force V. It would turn, so the cut must also twist it, with a moment M. That's the bending moment. To balance, M is P over two, times x. Slide the cut along, and M grows, peaks under the load, and falls again.",
          items: [
            prop(90, 176, { at: 0 }), prop(590, 176, { at: 0 }), L(90, 168, 590, 168, { col: 'ink', w: 12, at: 0 }), A(340, 104, 340, 158, 'gold', { w: 5, at: 0 }), T(356, 118, '$P$', { px: 24, col: 'gold', at: 0 }),
            A(60, 222, 60, 170, 'gold', { w: 4, at: 1 }), T(48, 196, '$\\tfrac P2$', { px: 23, col: 'gold', al: 'r', at: 1 }), A(620, 222, 620, 170, 'gold', { w: 4, at: 1 }), T(632, 196, '$\\tfrac P2$', { px: 23, col: 'gold', at: 1 }),
            ...[['0', 2, 8], ['(125*(1-cos(0.9*t))/2)', 8, 99]].flatMap(([m, at, until]) => { const X = `(215+${m})`, o = { at, until, dur: at > 2 ? .2 : .8 }; return [
              L(X, 146, X, 190, { col: 'red', w: 3, ...o }), L(90, 292, X, 292, { col: 'ink', w: 12, ...o, at: at > 2 ? at : 3 }), A(90, 352, 90, 302, 'gold', { w: 4, ...o, at: at > 2 ? at : 3 }),
              A(`${X}+9`, 276, `${X}+9`, 336, 'rose', { w: 4, ...o, at: at > 2 ? at : 4 }), { t: 'art', x: `${X}+14`, y: 292, paths: [{ d: 'M8 26A30 30 0 0 0 8 -28M8 -28l14 -2M8 -28l9 11', col: 'violet', w: 4 }], ...o, at: at > 2 ? at : 5 }]; }),
            T(152, 262, '$x$', { px: 22, col: 'dim', al: 'c', at: 2.5 }), T(104, 346, '$\\tfrac P2$', { px: 21, col: 'gold', at: 3 }),
            A(90, 490, 612, 490, 'axis', { w: 2, hs: 9, at: 7 }), A(90, 490, 90, 374, 'axis', { w: 2, hs: 9, at: 7 }), T(102, 378, 'moment $M$', { px: 18, col: 'dim', at: 7 }), P([[90, 490], [340, 396], [590, 490]], { col: 'violet', w: 4, at: 8, dur: 3 }), L('215+125*(1-cos(0.9*t))/2', 490, '215+125*(1-cos(0.9*t))/2', '443-47*(1-cos(0.9*t))/2', { col: 'violet', w: 2, dash: [4, 4], at: 8, dur: .2 }), O('215+125*(1-cos(0.9*t))/2', '443-47*(1-cos(0.9*t))/2', 8, 'violet', { at: 8, dur: .2 }),
            T(690, 262, '$V = \\dfrac P2$', { px: 25, col: 'rose', at: 4.5 }), T(690, 352, '$M = \\dfrac P2\\,x$', { px: 25, col: 'violet', at: 7 }), T(690, 440, '$M_{\\max} = \\dfrac{PL}4$', { px: 25, col: 'violet', at: 8.6 })] },
        { k: 'eq', h: 'Worth knowing by heart', lines: ['\\text{two supports: } M_{\\max} = \\frac{PL}4 \\;\\text{ or }\\; \\frac{qL^2}8', '\\text{held at one end: } M_{\\max} = PL \\;\\text{ or }\\; \\frac{qL^2}2', '\\frac{dM}{dx} = V, \\qquad \\frac{dV}{dx} = -q'], at: [0, 2, 3],
          note: '$q$ is the load on each metre. $M$ is largest where $V$ passes through zero, or at a wall.',
          n: "So P L over four. Spread the load evenly, q on every metre, and it's q L squared over eight. Hold the beam at one end only, and the worst place is the wall: P L, or q L squared over two. And since the slope of M is V, look for the worst moment where V passes through zero." },
        { k: 'q', q: 'A $1.2\\,\\text{m}$ shelf carries $300\\,\\text{N}$ of books per metre. On two supports its largest moment is $54\\,\\text{N m}$. Held in the wall at one end only, it is',
          qn: "A shelf of books on two supports has a largest moment of fifty four newton metres. Now hold it in the wall at one end only. What's the largest moment?",
          o: ['$54\\,\\text{N m}$', '$108\\,\\text{N m}$', '$216\\,\\text{N m}$', '$432\\,\\text{N m}$'], c: 2, a: '$\\dfrac{qL^2}2 = \\dfrac{300(1.2)^2}2 = 216\\,\\text{N m}$, at the wall',
          fig: [...wall(620, 200, 360), R(620, 290, 280, 12, { col: 'ink', fill: GREY }), ...Array.from({ length: 9 }, (_, i) => R(632 + 29 * i, 290 - [70, 84, 62, 78, 90, 66, 74, 86, 60][i], 25, [70, 84, 62, 78, 90, 66, 74, 86, 60][i], { col: ['gold', 'blue', 'rose', 'violet', 'lime'][i % 5], lw: 2 })), { t: 'brace', x1: 620, y1: 330, x2: 900, y2: 330 }, T(760, 352, '$1.2\\,\\text{m}$', { px: 19, al: 'c' })],
          w: ['$\\frac{qL^2}2$ against $\\frac{qL^2}8$: four times as much', '$54$ thinks only the load matters, not the supports', '$108$ just halves the number of supports; $432$ leaves out the $\\tfrac12$'],
          an: "Two hundred and sixteen. Q L squared over two, instead of over eight: four times as much. One hundred and eight thinks that half the supports means double. A second bracket is worth a lot." },
      ] },

      { t: 'Pressed on top, pulled below', sub: 'From moment to stress', s: [
        { k: 'draw', h: 'Draw lines on a rubber, and bend it',
          n: "Draw straight lines across a rubber. Now bend it. The lines stay straight, but they fan out. Along the top they've closed up: that side is pressed. Along the bottom they've spread: it's pulled. In between, one layer has kept its length. That's the neutral line. The stress is nothing there, and grows evenly to its greatest at the two faces.",
          items: [
            ...across({ at: 0 }), ...along(H, { col: 'blue', w: 6, at: 0 }), ...along(-H, { col: 'rose', w: 6, at: 0 }), ...along(0, { col: 'lime', w: 3, at: 0 }),
            T(290, 205, 'pressed', { px: 22, col: 'blue', al: 'c', at: 3 }), T(290, 430, 'pulled', { px: 22, col: 'rose', al: 'c', at: 4 }), T(290, 480, 'the green layer keeps its length', { px: 20, col: 'lime', al: 'c', at: 5 })].concat([
            L(760, 170, 760, 450, { col: 'ink', w: 3, at: 7 }), P([[760, 310], [760, 170], [890, 170]], { close: true, col: 'blue', fill: BLUE, w: 2, at: 7 }), P([[760, 310], [760, 450], [890, 450]], { close: true, col: 'rose', fill: ROSE, w: 2, at: 7 }),
            ...[0, 1, 2].map(i => A(890 - 42 * i, 186 + 40 * i, 766, 186 + 40 * i, 'blue', { w: 3, at: 7.2, hs: 10 })), ...[0, 1, 2].map(i => A(764, 434 - 40 * i, 878 - 38 * i, 434 - 40 * i, 'rose', { w: 3, at: 7.2, hs: 10 })),
            L(690, 310, 890, 310, { col: 'lime', w: 2.4, dash: [7, 6], at: 7 }), T(900, 310, '$0$', { px: 20, col: 'lime', at: 7 }), T(810, 140, 'stress on the cut', { px: 19, col: 'dim', al: 'c', at: 7 }), { t: 'brace', x1: 730, y1: 310, x2: 730, y2: 170, at: 7.5 }, T(718, 240, '$y$', { px: 22, al: 'r', at: 7.5 })]) },
        { k: 'eq', h: 'The number that belongs to the shape', lines: ['\\varepsilon = \\frac yR, \\qquad \\sigma = \\frac{Ey}R', 'M = \\int\\sigma y\\,dA = \\frac ER\\int y^2\\,dA = \\frac{EI}R', '\\sigma = \\frac{My}I', 'I = \\frac{bh^3}{12} \\quad\\text{(a rectangle)}'], box: 2, at: [0, 1, 3, 4],
          note: '$y$: distance from the neutral line. $h$: the side in the direction of the load.',
          n: "Say the beam bends to a circle of radius R. A layer at distance y stretches by y over R, so its stress is E y over R. That stress turns with a lever arm y, so the whole section adds up y squared times area. Call that sum I. It belongs to the shape alone. Then the stress is M y over I. And for a rectangle, I is b h cubed over twelve." },
        { k: 'q', q: 'You make a beam twice as high. Same width, same load. The greatest stress in it becomes', qn: 'You make a beam twice as high, with the same width and the same load. What happens to the greatest stress?',
          o: ['half', 'a quarter', 'an eighth', 'the same'], c: 1, a: '$\\sigma_{\\max} = \\dfrac{M(h/2)}{bh^3/12} = \\dfrac{6M}{bh^2}$: a quarter',
          w: ['$I$ is $8$ times as big, but the face is $2$ times as far out', 'An eighth is what happens to the sag, which needs only $I$', 'Half is for a beam twice as wide'],
          an: "A quarter. I goes up eight times, but the face is now twice as far from the neutral line, so stress falls by four. An eighth is true for the sag. Half is what you'd get for twice the width." },
      ] },

      { t: 'Why girders look like an I', sub: 'The lazy middle', s: [
        { k: 'draw', h: 'Send the steel where the work is',
          n: "Here's a solid steel bar, seen end on, cut into sixteen strips. Near the neutral line there's hardly any stress, and hardly any lever arm. That steel is lazy. So send it out to the top and the bottom, and keep a thin web to hold them apart. Same steel, same weight. Watch what I does.",
          items: [
            ...stripe(null, { at: 0, until: 3 }), ...stripe(go, { at: 3 }), L(120, CY, 460, CY, { col: 'lime', w: 2, dash: [7, 6], at: 1 }), T(110, CY - 22, 'neutral', { px: 18, col: 'lime', at: 1 }),
            T(290, 490, '$40\\,\\text{cm}^2$ of steel, before and after', { px: 20, col: 'dim', al: 'c', at: 4 }),
            A(600, 480, 600, 120, 'axis', { w: 2, hs: 10, at: 1 }), L(600, 480, 820, 480, { col: 'axis', w: 2, at: 1 }), T(614, 118, '$I$', { px: 24, col: 'gold', at: 1 }),
            ...span(0, 1, 29, q => L(n2(667 + 86 * q), 480, n2(667 + 86 * q), 462.5, { col: 'gold', w: 5, at: 1, until: 3 })), ...(Y => span(0, 1, 29, q => L(n2(667 + 86 * q), 480, n2(667 + 86 * q), Y, { col: 'gold', w: 5, at: 3, dur: .1 })))((() => { const f = 300 / 36.433e6, Is = s => strips.reduce((v, [a, b]) => { const y = [0, 1].map(j => a[j][1] + (b[j][1] - a[j][1]) * s); return v + 250 * ((y[0] + y[1]) ** 2 / 4 + (y[1] - y[0]) ** 2 / 12); }, 0) + 16 * 50 * 125 / 12, a0 = Is(0), a1 = Is(1), am = Is(.5), q = 2 * (a1 + a0 - 2 * am), b = a1 - a0 - q; return `480-${n2(a0 * f)}-${n2(b * f)}*${go}-${n2(q * f)}*${go}^2`; })()),
            T(740, 148, 'how many times?', { px: 21, col: 'gold', al: 'c', at: 5.3 })] },
        { k: 'calc', h: 'The bar and the I', q: 'A solid bar $50\\,\\text{mm}$ wide and $80\\,\\text{mm}$ high is rolled into an I: two flanges $150\\times10\\,\\text{mm}$ and a web $5\\times200\\,\\text{mm}$. How many times as stiff is it? What moment can each take at $235\\,\\text{MPa}$?',
          qn: 'Here are the sizes of the bar and the I. How many times as stiff is the I, and what moment can each one take at two hundred and thirty five megapascals?',
          fig: [R(600, 262, 65, 104, { col: 'ink', fill: GREY }), T(632, 392, '$50\\times80$', { px: 18, al: 'c', col: 'dim' }), R(725, 171, 195, 13, { col: 'ink', fill: GREY }), R(725, 444, 195, 13, { col: 'ink', fill: GREY }), R(819, 184, 7, 260, { col: 'ink', fill: GREY }), L(580, 314, 935, 314, { col: 'lime', w: 2, dash: [7, 6] }), { t: 'brace', x1: 880, y1: 314, x2: 880, y2: 178, col: 'violet', step: 1 }, T(868, 250, '$105$', { px: 19, col: 'violet', al: 'r', step: 1 })],
          steps: [
            { s: 'Bar: $I = \\dfrac{50(80)^3}{12} = 2.13\\times10^6\\,\\text{mm}^4$', why: '$h$ is the side in the direction of the load', n: 'The bar is a plain rectangle: two point one three million.' },
            { s: 'Flanges: $2\\left(1500(105)^2 + \\dfrac{150(10)^3}{12}\\right) = 33.1\\times10^6$', why: 'a part away from the neutral line adds area $\\times$ distance$^2$', n: 'Each flange is far from the neutral line, so its area times the distance squared is what counts. Thirty three point one million for the two.' },
            { s: 'Web: $\\dfrac{5(200)^3}{12} = 3.3\\times10^6$. Total $36.4\\times10^6$', why: 'add the parts about the same neutral line', n: 'The web adds three point three. Thirty six point four million in all.' },
            { s: 'Stiffness: $\\dfrac{36.4}{2.13} = 17$ times', why: 'stiffness is $EI$, and $E$ is the same', n: 'Seventeen times as stiff, with the same steel.' },
            { s: '$M = \\dfrac{\\sigma I}{y}$: bar $12.5$, I-beam $77.8\\,\\text{kN m}$', why: '$y$ is $40\\,\\text{mm}$ for the bar and $110\\,\\text{mm}$ for the I', n: 'For strength, divide by the distance to the face. Twelve and a half, against seventy eight kilonewton metres. Six times as strong.' } ] },
      ] },

      { t: 'How far does it sag?', sub: 'Floors, and things that bounce', s: [
        { k: 'draw', h: 'Now double the span',
          n: "The curve of a beam is one over R, and that's M over E I. Integrate twice, and you have its shape. For an even load, the sag is five q L to the fourth, over three hundred and eighty four E I. Look at that fourth power. Here's a floor beam, and here's the same one with twice the span. Same load on every metre. Sixteen times the sag. The stress goes with L squared, so only four times.",
          items: [
            T(700, 144, '$\\dfrac1R = \\dfrac{M}{EI}$', { px: 24, at: 0 }), T(700, 240, '$y_{\\max} = \\dfrac{5q\\textcolor{#f6a58a}{L^4}}{384EI}$', { px: 26, col: 'gold', at: 2 }),
            prop(100, 186, { at: 4 }), prop(360, 186, { at: 4 }), ...curve(12, s => 100 + 260 * s, s => `180+${even(s)}*7.5*${settle}`, { col: 'ink', w: 9, at: 4 }), ...span(0, 1, 6, s => s).map(s => A(100 + 260 * s, 128, 100 + 260 * s, `172+${even(s)}*7.5*${settle}`, 'gold', { w: 2.4, hs: 9, at: 4, dur: .4 })), T(376, 152, '$L$: sag $1$', { px: 21, at: 4.4 }),
            prop(100, 336, { at: 4.6 }), prop(620, 336, { at: 4.6 }), ...curve(20, s => 100 + 520 * s, s => `330+${even(s)}*120*${settle}`, { col: 'ink', w: 9, at: 4.6 }), ...span(0, 1, 12, s => s).map(s => A(100 + 520 * s, `278+${even(s)}*120*${settle}`, 100 + 520 * s, `322+${even(s)}*120*${settle}`, 'gold', { w: 2.4, hs: 9, at: 4.6, dur: .3 })),
            L(100, 330, 620, 330, { col: 'dim', w: 1.4, dash: [5, 6], at: 4.6 }), T(360, 498, '$2L$: sag $2^4 = 16$', { px: 23, al: 'c', at: 6 }), T(700, 440, 'stress: $2^2 = 4$', { px: 22, col: 'rose', at: 7 })] },
        { k: 'calc', h: 'Is this floor good enough?', q: 'Wooden joists, $70\\,\\text{mm}$ wide and $220\\,\\text{mm}$ high ($E = 11\\,\\text{GPa}$), span $4.5\\,\\text{m}$, one every $0.60\\,\\text{m}$. The floor carries $2.5\\,\\text{kN}$ per square metre. Wood takes $24\\,\\text{MPa}$, and the sag must stay under $\\tfrac{L}{300}$. Check both.',
          qn: 'Wooden joists span four and a half metres, one every sixty centimetres. The floor carries two and a half kilonewtons per square metre. Is it strong enough, and is it stiff enough?',
          fig: [L(590, 200, 930, 200, { col: 'gold2', w: 9 }), ...[0, 1, 2].map(i => R(614 + 125 * i, 206, 30, 94, { col: 'ink', fill: GREY })), { t: 'brace', x1: 629, y1: 322, x2: 754, y2: 322 }, T(692, 344, '$0.60\\,\\text{m}$', { px: 18, al: 'c' }), ...span(0, 1, 8, s => s).map(s => A(600 + 320 * s, 152, 600 + 320 * s, 190, 'gold', { w: 2.2, hs: 8 })), R(692, 142, 124, 168, { col: 'violet', dash: [6, 6], lw: 2, step: 0 }), ...curve(14, s => 610 + 300 * s, s => 400 + even(s) * 26, { col: 'ink', w: 7, step: 3 }), prop(610, 406, { step: 3 }), prop(910, 406, { step: 3 }), T(760, 460, '$11.7\\,\\text{mm}$', { px: 20, al: 'c', col: 'gold', step: 3 })],
          steps: [
            { s: '$q = 2.5(0.60) = 1.5\\,\\text{kN/m}$ on each joist', why: 'each joist carries a strip of floor as wide as the spacing', n: 'Each joist looks after a strip sixty centimetres wide. So one and a half kilonewtons on every metre.' },
            { s: '$M = \\dfrac{qL^2}8 = \\dfrac{1.5(4.5)^2}8 = 3.80\\,\\text{kN m}$', why: 'even load on two supports', n: 'Then M, q L squared over eight, three point eight.' },
            { s: '$\\sigma = \\dfrac{6M}{bh^2} = \\dfrac{6(3.80\\times10^6)}{70(220)^2} = 6.7\\,\\text{MPa}$', why: 'newtons and millimetres all the way', n: 'The stress is six M over b h squared. Six point seven megapascals, barely a quarter of what the wood can take.' },
            { s: '$y = \\dfrac{5(1.5)(4500)^4}{384(11\\,000)(6.21\\times10^7)} = 11.7\\,\\text{mm}$', why: '$I = \\frac{70(220)^3}{12} = 6.21\\times10^7$; and $1.5\\,\\text{kN/m} = 1.5\\,\\text{N/mm}$', n: 'Now the sag: eleven point seven millimetres. The limit is fifteen. It passes, but only just. With floors it is nearly always the sag that decides.' } ] },
        { k: 'q', q: 'A steel floor beam is strong enough, but it sags too much. Someone offers a steel twice as strong, same shape. The sag will', qn: 'A steel floor beam is strong enough, but it sags too much. Someone offers you a steel twice as strong, in the same shape. What will the sag do?',
          o: ['halve', 'fall to a quarter', 'stay the same', 'vanish'], c: 2, a: 'Stay the same: only $E$, $I$, $q$ and $L$ are in the formula',
          w: ['All steels have nearly the same $E$, about $210\\,\\text{GPa}$', 'Strength says when it gives way, not how far it bends before that', 'Cure: more height, or a shorter span'],
          an: "It stays the same. The sag depends on E and I, and every steel has nearly the same E. Strength tells you when it gives way, not how far it bends first. Make the beam higher." },
      ] },

      { t: 'Concrete under a trick', sub: 'Strong one way only', s: [
        { k: 'draw', h: 'A beam that hates being pulled',
          n: "Concrete takes a push of forty megapascals, and breaks under a pull of three. You know where the pull is: along the bottom. So a plain concrete beam cracks there under hardly more than its own weight. In eighteen sixty seven a French gardener, Joseph Monier, tired of broken flower tubs, put iron wire into the cement. Now the iron takes the pull, and the concrete takes the push.",
          items: [
            T(700, 158, 'push: $40\\,\\text{MPa}$', { px: 22, col: 'blue', at: 0 }), T(700, 196, 'pull: $3\\,\\text{MPa}$', { px: 22, col: 'rose', at: 0.5 }),
            R(90, 150, 540, 90, { col: 'ink', fill: GREY, at: 0 }), prop(110, 242, { at: 0 }), prop(610, 242, { at: 0 }), L(94, 236, 626, 236, { col: 'rose', w: 6, at: 1 }), T(200, 212, 'pulled', { px: 20, col: 'rose', at: 1 }),
            P([[360, 240], [354, 222], [364, 205], [356, 188], [362, 170], [357, 158]], { col: 'red', w: 5, at: 2, dur: 2 }), P([[300, 240], [304, 222], [298, 208]], { col: 'red', w: 3, at: 2.4 }), P([[420, 240], [416, 224], [422, 210]], { col: 'red', w: 3, at: 2.4 }),
            R(90, 340, 540, 90, { col: 'ink', fill: GREY, at: 3 }), prop(110, 432, { at: 3 }), prop(610, 432, { at: 3 }), L(104, 414, 616, 414, { col: 'gold', w: 7, at: 3.6 }), T(700, 414, 'iron: pull', { px: 21, col: 'gold', at: 4 }), L(94, 345, 626, 345, { col: 'blue', w: 7, at: 4.5 }), T(700, 348, 'concrete: push', { px: 21, col: 'blue', at: 4.5 }),
            ...[240, 480].map(x => A(x, 288, x, 332, 'gold', { w: 4, at: 4.5 }))] },
        { k: 'q', q: 'A concrete balcony sticks out from a wall, held only at the wall. Where must its steel bars go?', qn: 'Now a concrete balcony sticks out from a wall, held only at the wall. Where must its steel bars go?',
          o: ['near the bottom', 'near the top', 'in the middle', 'anywhere, it makes no difference'], c: 1, a: 'Near the top: a balcony bends the other way, so its top is pulled',
          fig: [...wall(630, 180, 420), R(630, 270, 260, 44, { col: 'ink', fill: GREY }), ...[0, 1, 2, 3].map(i => A(670 + 62 * i, 210, 670 + 62 * i, 260, 'gold', { w: 3, hs: 10 }))],
          w: ['Loaded, it droops: the top is stretched, the bottom is pressed', '“Near the bottom” is right for a beam on two supports, and wrong here', 'In the middle lies the neutral line, where steel does next to nothing'],
          an: "Near the top. A balcony droops, so its top is stretched and its bottom pressed. Near the bottom is right for a beam on two supports, and here it would be a disaster. In the middle it would sit on the neutral line, doing nothing." },
        { k: 'draw', h: 'Carry a row of books',
          n: "In nineteen twenty eight Eugène Freyssinet went further. Press hard on both ends of a row of books, and you can lift it like a plank. He did that to concrete. Pull steel cables tight, let the concrete set round them, then let go. The cables want to shrink, and squeeze the beam. Now add a load. Push on top, pull below. Add the squeeze, and there's no pull left anywhere.",
          items: [
            ...[44, 52, 40, 48, 54, 42, 50, 46, 53, 41, 49].map((h, i) => ({ t: 'art', x: 122 + 27 * i, y: '350-34*sin(1.1*t)', paths: [{ d: `M-13 0V${-h - 50}H13V0Z`, fill: 'rgba(10,25,20,.7)', col: ['gold2', 'blue', 'rose', 'violet', 'lime'][i % 5], w: 2.4 }, { d: `M-13 ${-h - 34}H13M-13 ${-h - 26}H13`, col: ['gold2', 'blue', 'rose', 'violet', 'lime'][i % 5], w: 2 }], at: 1 })),
            A(40, '306-34*sin(1.1*t)', 104, '306-34*sin(1.1*t)', 'gold', { w: 7, at: 1, dur: .4 }), A(474, '306-34*sin(1.1*t)', 410, '306-34*sin(1.1*t)', 'gold', { w: 7, at: 1, dur: .4 }), T(257, 440, 'squeezed, a row of books is a beam', { px: 20, col: 'dim', al: 'c', at: 1.5 }),
            ...[[560, 'squeeze', 4, [[0, 0], [44, 0], [44, 180], [0, 180]], 'blue', BLUE]].map(([x, s, at, p, c, f]) => P(p.map(q => [x + q[0], 190 + q[1]]), { close: true, col: c, fill: f, at })), T(582, 400, 'squeeze', { px: 19, al: 'c', at: 4 }), T(650, 280, '$+$', { px: 30, al: 'c', at: 6 }),
            P([[710, 280], [710, 190], [754, 190]], { close: true, col: 'blue', fill: BLUE, at: 6 }), P([[710, 280], [710, 370], [666, 370]], { close: true, col: 'rose', fill: ROSE, at: 6 }), T(710, 400, 'load', { px: 19, al: 'c', at: 6 }), T(788, 280, '$=$', { px: 30, al: 'c', at: 7 }),
            P([[830, 190], [918, 190], [830, 370]], { close: true, col: 'blue', fill: BLUE, at: 7 }), T(870, 400, 'no pull', { px: 21, col: 'gold', al: 'c', at: 7 }), T(740, 155, 'stress, top to bottom', { px: 18, col: 'dim', al: 'c', at: 4 })] },
      ] },

      { t: 'Pushed until it jumps', sub: 'Buckling', s: [
        { k: 'draw', h: 'A race between push and stiffness',
          n: "In nineteen hundred and seven a great bridge at Quebec fell, and seventy five men died. Plates in a pushed bar had bent. Why so sudden? Say a bar under a push P has bowed out a little, by y. Now the push misses its middle by y, so it bends it, with a moment P y. More bow, more moment. The bar's stiffness fights back. Under a small push, stiffness wins. Above a certain push, every bit of bow makes more bow.",
          items: [
            L(150, 160, 150, 460, { col: 'dim', w: 1.8, dash: [6, 6], at: 3 }), ...curve(16, s => n2(150 + 46 * Math.sin(PI * s)), s => 160 + 300 * s, { col: 'ink', w: 6, at: 3 }), A(150, 104, 150, 154, 'gold', { w: 5, at: 3 }), T(166, 118, '$P$', { px: 23, col: 'gold', at: 3 }), A(150, 516, 150, 466, 'gold', { w: 5, at: 3 }),
            A(150, 310, 194, 310, 'violet', { w: 3, hs: 9, at: 3.6 }), T(172, 334, '$y$', { px: 22, col: 'violet', al: 'c', at: 3.6 }), T(222, 310, '$M = P\\,y$', { px: 24, col: 'violet', at: 4.3 }),
            L(480, 160, 480, 460, { col: 'dim', w: 1.8, dash: [6, 6], at: 7 }), ...colm(480, calm, { col: 'green', at: 7 }), A(480, 118, 480, 154, 'gold', { w: 4, at: 7 }), A(480, 502, 480, 466, 'gold', { w: 4, at: 7 }), T(538, 200, 'small push:', { px: 20, col: 'green', at: 7 }), T(538, 230, 'springs back', { px: 20, col: 'green', at: 7 }),
            L(800, 160, 800, 460, { col: 'dim', w: 1.8, dash: [6, 6], at: 8 }), ...colm(800, wild, { col: 'red', at: 8 }), A(800, 104, 800, 154, 'gold', { w: 7, at: 8 }), A(800, 516, 800, 466, 'gold', { w: 7, at: 8 }), T(786, 390, 'big push:', { px: 20, col: 'red', al: 'r', at: 8 }), T(786, 420, 'runs away', { px: 20, col: 'red', al: 'r', at: 8 })] },
        { k: 'eq', h: 'Euler\'s load', lines: ['EI\\,y\'\' = -Py', 'y = a\\sin\\left(\\sqrt{\\tfrac P{EI}}\\;x\\right)', '\\sqrt{\\tfrac P{EI}}\\;L = \\pi', 'P_{cr} = \\frac{\\pi^2EI}{L^2}'], box: 3, at: [0, 1, 2, 3],
          note: 'Hinged at both ends. Use the smaller $I$: a bar bends over its thin side.',
          n: "Put P y into the beam equation. Something that turns into minus itself when you differentiate twice is a sine. It must be zero again at the far end, so the root times L is pi. Solve for P, and that's Euler's load. Look for the strength of the material. It isn't there." },
        { k: 'draw', h: 'How you hold the ends',
          n: "The ends matter. Hinged at both, the bar makes half a wave. Clamp both, and that half wave has to fit into half the length, so it carries four times as much. Leave the top free, like a flagpole, and it's half of a bar twice as long. Only a quarter.",
          items: [
            ...col3(180, s => Math.sin(PI * s), { at: 1 }), O(180, 160, 7, 'gold', { at: 1 }), O(180, 420, 7, 'gold', { at: 1 }), T(180, 462, '$1$', { px: 28, al: 'c', at: 1 }), T(180, 496, 'hinged, hinged', { px: 19, col: 'dim', al: 'c', at: 1 }),
            ...col3(480, s => (1 - Math.cos(2 * PI * s)) / 2, { at: 2 }), L(436, 158, 524, 158, { col: 'gold', w: 8, at: 2 }), L(436, 422, 524, 422, { col: 'gold', w: 8, at: 2 }), T(480, 462, '$4$', { px: 28, col: 'lime', al: 'c', at: 2.6 }), T(480, 496, 'clamped, clamped', { px: 19, col: 'dim', al: 'c', at: 2 }), { t: 'brace', x1: 560, y1: 225, x2: 560, y2: 355, at: 2.4 }, T(574, 290, '$\\tfrac L2$', { px: 24, at: 2.4 }),
            ...col3(780, s => 1 - Math.sin(PI * s / 2), { at: 3 }), L(736, 422, 824, 422, { col: 'gold', w: 8, at: 3 }), T(780, 462, '$1/4$', { px: 27, col: 'rose', al: 'c', at: 4 }), T(780, 496, 'free, clamped', { px: 19, col: 'dim', al: 'c', at: 3 }),
            A(180, 106, 180, 148, 'gold', { w: 4, at: 1 }), A(480, 106, 480, 148, 'gold', { w: 4, at: 2 }), A(`780+${sway}`, 106, `780+${sway}`, 148, 'gold', { w: 4, at: 3, dur: .4 })] },
        { k: 'tip', warn: true, h: 'The bar chooses the easy way', wrong: '$I = \\dfrac{2(30)^3}{12} = 4500\\,\\text{mm}^4$ for our ruler on end',
          p: 'It bends over its thin side: $I = \\dfrac{30(2)^3}{12} = 20\\,\\text{mm}^4$. With $E = 3\\,\\text{GPa}$ and $L = 300\\,\\text{mm}$, $P_{cr} = 6.6\\,\\text{N}$. Crushing it would take $3600\\,\\text{N}$.', strikeAt: 1,
          n: "Back to our ruler, two by thirty millimetres. The mistake is to put thirty in the cube. But it bends over its thin side, where I is only twenty. So it buckles at six point six newtons. To crush it, you'd need three thousand six hundred." },
        { k: 'calc', h: 'A steel column', q: 'A steel tube, $100\\,\\text{mm}$ across outside and $90\\,\\text{mm}$ inside, stands $4.0\\,\\text{m}$ high, hinged at both ends. $E = 210\\,\\text{GPa}$, yield at $235\\,\\text{MPa}$. What load can it take? And a solid rod of the same steel?',
          qn: 'A steel tube, a hundred millimetres across, stands four metres high, hinged at both ends. What load can it take? And what about a solid rod with the same amount of steel?',
          fig: [{ t: 'circle', x: 670, y: 250, r: 80, col: 'ink', w: 3 }, { t: 'circle', x: 670, y: 250, r: 72, col: 'ink', w: 3 }, { t: 'circle', x: 670, y: 250, r: 76, col: 'rgba(240,244,232,.3)', w: 7 }, T(670, 355, '$100/90$', { px: 19, al: 'c', col: 'dim' }), { t: 'circle', x: 860, y: 250, r: 35, col: 'ink', fill: GREY, w: 3, step: 3 }, T(860, 355, '$43.6$', { px: 19, al: 'c', col: 'dim', step: 3 }), T(670, 405, '$219\\,\\text{kN}$', { px: 22, al: 'c', col: 'gold', step: 2 }), T(860, 405, '$23\\,\\text{kN}$', { px: 22, al: 'c', col: 'rose', step: 3 })],
          steps: [
            { s: '$I = \\dfrac{\\pi}{64}(100^4 - 90^4) = 1.69\\times10^6\\,\\text{mm}^4$, $\\;A = 1490\\,\\text{mm}^2$', why: 'outside minus inside', n: 'I and the area are both outside minus inside.' },
            { s: 'Yield: $\\sigma_yA = 235(1490) = 351\\,\\text{kN}$', why: 'a short piece would squash at this load', n: 'If it were short, it would squash at three hundred and fifty one kilonewtons.' },
            { s: 'Buckling: $\\dfrac{\\pi^2(210\\,000)(1.69\\times10^6)}{4000^2} = 219\\,\\text{kN}$', why: 'the smaller of the two decides', n: 'But it buckles at two hundred and nineteen. That comes first, so that is the answer. Always check both.' },
            { s: 'Solid rod: $I = 1.77\\times10^5$, $\\;P_{cr} = 23\\,\\text{kN}$', why: 'same area: $43.6\\,\\text{mm}$ thick', n: 'The solid rod keeps the same steel close to its middle. Twenty three kilonewtons, about a tenth. The lazy middle again. So scaffolding is tubes, and so is bamboo.' } ] },
      ] },

      { t: 'Twisted, and blown up', sub: 'Shafts and round walls', s: [
        { k: 'draw', h: 'Lines become screws',
          n: "Hold a round shaft at one end, and twist the other. Lines drawn along it turn into screws. The outside is dragged furthest, and the axis not at all. So the stress is T r over J: nothing in the middle again. That's why a drive shaft may be a tube. Now twist a piece of chalk until it snaps. The crack runs as a screw, at forty five degrees, straight across the greatest pull.",
          items: [
            ...wall(120, 120, 320, { at: 0 }), L(120, 144, 540, 144, { col: 'ink', w: 3, at: 0 }), L(120, 296, 540, 296, { col: 'ink', w: 3, at: 0 }), ell(540, 220, 20, 76, { col: 'ink', fill: GREY, w: 3, at: 0 }), ...shaft, { t: 'art', x: 585, y: 220, paths: [{ d: 'M-10 62A26 74 0 0 0 -10 -62M-10 -62l17 1M-10 -62l5 16', col: 'gold', w: 5 }], at: 0.5 }, T(618, 168, '$T$', { px: 24, col: 'gold', at: 0.5 }),
            { t: 'circle', x: 790, y: 220, r: 94, col: 'ink', w: 3, at: 2 }, ...[0, 90, 180, 270].flatMap(d => [30, 60, 88].map(r => { const a = d * PI / 180, x = 790 + r * Math.cos(a), y = 220 - r * Math.sin(a), l = r * .62; return A(x, y, x + l * Math.sin(a), y + l * Math.cos(a), 'rose', { w: 3, hs: 8, at: 2.4 }); })), O(790, 220, 4, 'lime', { at: 2.4 }), T(790, 362, '$\\tau = \\dfrac{Tr}J$', { px: 23, col: 'rose', al: 'c', at: 3 }),
            L(120, 410, 540, 410, { col: 'ink', w: 3, at: 5 }), L(120, 480, 540, 480, { col: 'ink', w: 3, at: 5 }), ell(120, 445, 9, 35, { col: 'ink', w: 3, at: 5 }), ell(540, 445, 9, 35, { col: 'ink', fill: GREY, w: 3, at: 5 }), P(span(-PI / 2, PI / 2, 40, q => [330 + 35 * q, 445 + 35 * Math.sin(q)]), { col: 'red', w: 5, at: 6, dur: 2 }), A(342, 433, 374, 401, 'gold', { w: 3, hs: 10, at: 6.5 }), A(318, 457, 286, 489, 'gold', { w: 3, hs: 10, at: 6.5 }), T(590, 432, 'chalk: a crack at $45^\\circ$', { px: 20, col: 'red', at: 6 }), T(590, 464, 'across the pull', { px: 20, col: 'gold', at: 6.5 })] },
        { k: 'draw', h: 'Why a sausage splits along its length',
          n: "Last, a round wall with pressure p inside: a sausage, a boiler, a plane. Cut it lengthwise in your head. The pressure pushes the halves apart over a width of two r. Only two thin walls hold on, each of thickness t. So the stress round about is p r over t. Now cut it across. The pressure acts on a disc, and the whole rim holds it. Half as much. So the skin splits along its length. Try it at breakfast.",
          items: [
            P(span(0, PI, 40, q => [190 + 110 * Math.cos(q), 300 - 110 * Math.sin(q)]), { col: 'ink', w: 9, at: 1 }), P(span(PI, 2 * PI, 40, q => [190 + 110 * Math.cos(q), 300 - 110 * Math.sin(q)]), { col: 'dim', w: 3, dash: [6, 6], at: 1 }),
            ...[-75, -45, -15, 15, 45, 75].map(d => A(190 + d, 300, 190 + d, '258+5*sin(3*t)', 'blue', { w: 3, hs: 10, at: 2, dur: .5 })), T(190, 226, '$p$', { px: 24, col: 'blue', al: 'c', at: 2 }), { t: 'brace', x1: 80, y1: 326, x2: 300, y2: 326, at: 2 }, T(190, 350, '$2r$', { px: 21, al: 'c', at: 2 }), A(80, 306, 80, 380, 'rose', { w: 5, at: 3 }), A(300, 306, 300, 380, 'rose', { w: 5, at: 3 }), T(190, 462, '$\\sigma = \\dfrac{p\\,2r}{2t} = \\dfrac{pr}t$', { px: 25, col: 'rose', al: 'c', at: 4 }),
            { t: 'circle', x: 500, y: 300, r: 110, col: 'rose', w: 8, at: 5 }, ...[[-60, 0], [-30, 50], [30, 50], [60, 0], [30, -50], [-30, -50], [0, 0]].map(([a, b]) => ({ t: 'sym', x: 500 + a, y: 300 + b, s: 'out', r: 11, col: 'blue', at: 6 })), T(500, 462, '$\\sigma = \\dfrac{p\\,\\pi r^2}{2\\pi r\\,t} = \\dfrac{pr}{2t}$', { px: 25, col: 'rose', al: 'c', at: 7 }),
            P([[700, 250], ...span(PI / 2, -PI / 2, 16, q => [880 + 30 * Math.cos(q), 300 - 50 * Math.sin(q)]), ...span(3 * PI / 2, PI / 2, 16, q => [700 + 30 * Math.cos(q), 300 - 50 * Math.sin(q)])], { close: true, col: 'gold2', fill: 'rgba(246,165,138,.35)', w: 4, at: 8 }), ...[-1, 1].flatMap(d => curve(10, s => 715 + 150 * s, s => `296+${d * n2(Math.sin(PI * s))}*${split}`, { col: 'red', w: 4, at: 8 })), T(790, 385, 'it splits along', { px: 20, col: 'red', al: 'c', at: 8 })] },
        { k: 'q', q: 'The cabin of a plane has radius $2.0\\,\\text{m}$ and a skin $1.6\\,\\text{mm}$ thick. Inside, the pressure is higher by $0.55\\,\\text{bar}$. The greatest stress in the skin is', qn: "A plane's cabin has a radius of two metres, and a skin one point six millimetres thick. Inside, the pressure is higher by fifty five thousand pascals. What's the greatest stress in the skin?",
          o: ['$34\\,\\text{MPa}$', '$69\\,\\text{MPa}$', '$138\\,\\text{MPa}$', '$450\\,\\text{MPa}$'], c: 1, a: '$\\dfrac{pr}t = \\dfrac{55\\,000(2.0)}{0.0016} = 69\\,\\text{MPa}$',
          w: ['$34$ is the lengthwise stress, the smaller one', '$138$ puts the diameter where the radius belongs', '$450$ is what the aluminium can take'],
          an: "Sixty nine. Thirty four is the lengthwise stress. A hundred and thirty eight used the diameter. The aluminium can take four hundred and fifty. So why did two Comet airliners come apart in the air in nineteen fifty four? That's the next topic." },
      ] },

      { t: 'Putting it to work', sub: 'A can, an exam, and the whole idea', s: [
        { k: 'tip', more: true, h: 'The can and the two pencils', p: 'An empty drinks can holds you if you stand on it gently. Touch its wall with two pencils and it collapses at once. Thin shells buckle too, and the smallest dent takes away most of their strength: tubes tested in the 1930s failed at a quarter of what theory promised.',
          n: "Stand gently on an empty drinks can, and it holds you. Now let a friend touch the wall with two pencils. Bang. Thin shells buckle too, and the smallest dent robs them of most of their strength." },
        { k: 'tip', h: 'The order that never fails', p: 'First $M$, then $I$, then stress and sag. Newtons and millimetres all the way: $1\\,\\text{kN m} = 10^6\\,\\text{N mm}$, $1\\,\\text{kN/m} = 1\\,\\text{N/mm}$. For a pushed bar write down both yield and buckling, and say which is smaller.',
          n: 'In an exam, find M, then I, then stress and sag, in newtons and millimetres. For a pushed bar, write down both loads, and say which is smaller.' },
        { k: 'xq', ctx: 'A wooden beam $60\\,\\text{mm}$ wide and $180\\,\\text{mm}$ high lies on two supports $4.0\\,\\text{m}$ apart. It carries $2.0\\,\\text{kN}$ on every metre. $E = 11\\,\\text{GPa}$.',
          ctxn: 'A wooden beam, sixty millimetres wide and a hundred and eighty high, lies on two supports four metres apart. It carries two kilonewtons on every metre.',
          fig: [prop(610, 396), prop(910, 396), R(600, 366, 320, 30, { col: 'ink', fill: GREY }), ...span(0, 1, 9, s => s).map(s => A(608 + 304 * s, 316, 608 + 304 * s, 358, 'gold', { w: 2.4, hs: 9 })), T(760, 296, '$2.0\\,\\text{kN/m}$', { px: 20, col: 'gold', al: 'c' }), { t: 'brace', x1: 610, y1: 442, x2: 910, y2: 442 }, T(760, 464, '$4.0\\,\\text{m}$', { px: 20, al: 'c' })],
          parts: [
            { q: 'Find the greatest bending moment.', m: 2, a: ['M1 $M = \\dfrac{qL^2}8$', 'A1 $= \\dfrac{2.0(4.0)^2}8 = 4.0\\,\\text{kN m}$'], an: 'q L squared over eight: four kilonewton metres.' },
            { q: 'Find $I$ and the greatest stress.', qn: 'Find I, and the greatest stress.', m: 3, a: ['B1 $I = \\dfrac{60(180)^3}{12} = 2.92\\times10^7\\,\\text{mm}^4$', 'M1 $\\sigma = \\dfrac{My}I$ with $y = 90\\,\\text{mm}$', 'A1 $12.3\\,\\text{MPa}$'], an: 'I has the height cubed. Then M y over I, with y ninety, not a hundred and eighty. Twelve point three megapascals.' },
            { q: 'Find the sag in the middle.', m: 2, a: ['M1 $\\dfrac{5qL^4}{384EI}$ with $q = 2.0\\,\\text{N/mm}$', 'A1 $20.8\\,\\text{mm}$'], an: 'Two kilonewtons a metre is two newtons a millimetre. Twenty point eight.' },
            { q: 'For a sag of $L/300$, what height?', qn: 'The sag may be at most the span over three hundred. Keeping the width, what height is needed?', m: 3, a: ['B1 Limit $\\dfrac{4000}{300} = 13.3\\,\\text{mm}$', 'M1 Sag $\\propto\\dfrac1{h^3}$: $\\;h = 180\\left(\\dfrac{20.8}{13.3}\\right)^{1/3}$', 'A1 $h = 209\\,\\text{mm}$, so take $210\\,\\text{mm}$'], w: 'No need to start again: use the cube.',
              an: "The limit is thirteen point three. The sag goes as one over the height cubed, so take the cube root of the ratio. Two hundred and nine. Three centimetres more wood, and it passes." } ] },
        { k: 'sum', p: ['Cut it: $M_{\\max} = \\frac{PL}4$ or $\\frac{qL^2}8$', '$\\sigma = \\dfrac{My}I$: the middle is lazy', 'Sag goes with $\\dfrac{L^4}{EI}$, and $E$ is the same for all steels', 'Concrete: put steel where the pull is', '$P_{cr} = \\dfrac{\\pi^2EI}{(KL)^2}$, with the smaller $I$', 'Round walls: $\\dfrac{pr}t$ round about, half lengthwise'],
          n: "So, back to the ruler. Flat, all its plastic is near the neutral line, and lazy. On edge it's fifteen times as high, and fifteen squared is two hundred and twenty five. On end, strength has no say, only stiffness and length. Next time you pass a girder or a balcony, ask where the pull is." },
      ] },
    ],
  });
})();
