// BPhO Round 0, 5.2: Springs, wires and stretching. Long video lesson. Format: beyond/FORMAT.md section 7.
// Colours: springs gold, forces rose, extension blue, energy lime, strings and wires ink, second material violet.
(function () {
  // a spring as a zigzag between y0 and y1, either of which may move (an expression in t)
  const spring = (x, y0, y1, o = {}) => {
    const n = o.n || 12, w = o.hw || 13, L = []; let px = x, pf = 0;
    for (let i = 1; i <= n + 1; i++) {
      const f = i > n ? 1 : .07 + .86 * (i - .5) / n, nx = i > n ? x : x + (i % 2 ? w : -w), y = q => typeof y0 === 'number' && typeof y1 === 'number' ? y0 + (y1 - y0) * q : `(${y0})*${(1 - q).toFixed(4)}+(${y1})*${q.toFixed(4)}`;
      L.push(Object.assign({ t: 'line', x1: px, y1: y(pf), x2: nx, y2: y(f), col: 'gold', w: 2.6, dur: .5 }, o.p)); px = nx; pf = f;
    }
    return L;
  };
  const line = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o), arrow = (x1, y1, x2, y2, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2 }, o), text = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 18 }, o);
  // a block whose top middle is at (x, y)
  const block = (x, y, w, h, o) => Object.assign({ t: 'art', x, y, paths: [{ d: `M${-w / 2} 0H${w / 2}V${h}H${-w / 2}Z`, fill: 'rgba(140,200,255,.18)', col: 'ink', w: 2.4 }], dur: .5 }, o);
  const roof = (x1, x2, y, o) => [line(x1, y, x2, y, Object.assign({ w: 5, col: 'ink' }, o))];
  const bow = (a, c, b) => Array.from({ length: 31 }, (_, i) => { const t = i / 30; return [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]]; });

  // the cut-string puzzle: 560 px to the metre, ceiling at y = 115
  const Y = '(434+45*exp(-0.7*t)*cos(4.5*t))';
  const before = (at, until) => [
    ...roof(330, 640, 115, { at }),
    ...spring(480, 115, 283, { p: { at, until } }), line(480, 283, 480, 311, { col: 'red', w: 4, at, until }),
    ...spring(480, 311, 479, { p: { at, until } }), block(480, 479, 110, 36, { at, until })];
  const slack = (at, until) => [
    { t: 'path', pts: bow([570, 115], [690, 260], [480, 311]), col: 'blue', w: 2.4, at, until },
    { t: 'path', pts: bow([480, 283], [310, 330], [440, 479]), col: 'blue', w: 2.4, at, until }];
  const after = at => [
    ...spring(440, 115, `${Y}-207`, { p: { at, dur: .05 } }), line(440, `${Y}-207`, 440, Y, { col: 'blue', w: 2.4, at, dur: .05 }),
    line(520, 115, 520, 322, { col: 'blue', w: 2.4, at, dur: .05 }), ...spring(520, 322, Y, { p: { at, dur: .05 } }), block(480, Y, 110, 36, { at, dur: .05 })];

  // the released load: rest at 250, natural length to 190, lowest 310 (px), starts at the top
  const X0 = 70, DROP = `(210+${X0}*(1-cos(1.6*t)))`;

  // stress-strain curves as drawn points (origin 120, 460)
  const duct = [[120, 460], [170, 290], [184, 268], [215, 256], [300, 238], [400, 222], [500, 214], [590, 216], [660, 226]];
  const part = [[120, 460], [170, 290], [184, 268], [215, 256], [300, 238], [400, 222]];

  BVL.add('b0-5-2', {
    title: 'Springs, wires and stretching',
    intro: 'Cut a string and a load goes up. That puzzle needs three ideas: what springs share, what happens when you cut one, and how the energy grows. With them come wires, the Young modulus and stress-strain graphs, all done without a calculator.',
    chapters: [
      { t: 'Cut the string. Which way does the load go?', sub: 'A puzzle to carry through the lesson', s: [
        { k: 'draw', h: 'A load on two springs',
          n: "Here's a load hanging from two springs, one below the other, joined by a short string in the middle. I add two longer strings at the sides. They're slack, doing nothing. Now I take the scissors to the short red string. Does the load drop, stay, or go up? Make your guess. Snip. It goes up!",
          items: [...before(0, 6), ...slack(1, 6), text(508, 338, 'short string', { col: 'red', at: .6, until: 6 }), text(655, 230, 'slack', { col: 'blue', at: 2, until: 6 }), text(338, 345, 'slack', { col: 'blue', al: 'r', at: 2, until: 6 }),
            text(120, 200, 'down?', { px: 24, col: 'dim', at: 4, until: 6.5 }), text(120, 250, 'nowhere?', { px: 24, col: 'dim', at: 4.3, until: 6.5 }), text(120, 300, 'up?', { px: 24, col: 'dim', at: 4.6, until: 6.5 }),
            ...after(6), line(560, 479, 740, 479, { col: 'dim', dash: [6, 6], w: 2, at: 6 }), text(752, 479, 'where it was', { col: 'dim', at: 6 }), arrow(700, 475, 700, 436, { col: 'lime', at: 7 }), text(715, 452, 'up', { col: 'lime', at: 7 })] },
        { k: 'pts', h: 'By the end you can', p: ['Combine springs in series and in parallel', 'Say what happens when a spring is cut', 'Use energy when a load is let go', 'Treat a wire as a very stiff spring', 'Tell stiff, strong and tough apart on a graph'],
          n: "By the end you'll explain that in two sentences. You'll also handle springs that are cut, loads that are let go, and wires, which are just very stiff springs. This is Round 0, so there's no calculator, and we take g as ten." }] },

      { t: 'The stretch, and only the stretch', sub: 'F = kx', s: [
        { k: 'draw', h: "Hooke's law",
          n: 'Start with one spring and nothing on it. Hang one weight, and it stretches by x. Hang two, and it stretches by two x. So force and extension grow together: F equals k x. Plot it and you get a straight line through the origin, and its slope is k. Notice that x is the stretch, measured from the natural length. It is never the whole length.',
          items: [...roof(70, 440, 120, { at: 0 }), ...spring(120, 120, 230, { p: { at: 0 } }), line(90, 230, 430, 230, { col: 'dim', dash: [6, 6], w: 1.8, at: .5 }),
            ...spring(240, 120, '230+60*(1-exp(-2*t))', { p: { at: 1, dur: .3 } }), block(240, '230+60*(1-exp(-2*t))', 50, 34, { at: 1, dur: .3 }), { t: 'brace', x1: 290, y1: 231, x2: 290, y2: 289, col: 'blue', at: 1.5 }, text(302, 260, '$x$', { col: 'blue', at: 1.5 }),
            ...spring(370, 120, '230+120*(1-exp(-2*t))', { p: { at: 2, dur: .3 } }), block(370, '230+120*(1-exp(-2*t))', 50, 34, { at: 2, dur: .3 }), block(370, '268+120*(1-exp(-2*t))', 50, 34, { at: 2, dur: .3 }), { t: 'brace', x1: 420, y1: 231, x2: 420, y2: 349, col: 'blue', at: 2.5 }, text(432, 290, '$2x$', { col: 'blue', at: 2.5 }),
            { t: 'graph', x: 580, y: 150, w: 290, h: 260, xr: [0, 3], yr: [0, 3], xt: [[1, 'x'], [2, '2x']], yt: [[1, 'F'], [2, '2F']], fns: [{ f: 'x', col: 'gold' }], pts: [{ x: 1, y: 1 }, { x: 2, y: 2 }], at: 4 },
            text(600, 128, 'force', { px: 17, at: 4 }), text(870, 448, 'extension', { px: 17, al: 'r', at: 4 }), text(700, 200, 'slope $k$', { col: 'gold', al: 'r', at: 4.6 }), text(480, 500, '$F = kx$, with $x$ the extension', { px: 24, col: 'gold2', al: 'c', at: 5 })] },
        { k: 'calc', h: 'Two lengths, no natural length', q: 'A spring is $15\\,\\text{cm}$ long with $2.0\\,\\text{N}$ on it and $21\\,\\text{cm}$ long with $5.0\\,\\text{N}$. How long is it with no load, and with $8.0\\,\\text{N}$?',
          qn: 'A spring is fifteen centimetres long with two newtons on it, and twenty one centimetres long with five newtons. How long is it with no load, and how long with eight newtons?',
          fig: [...roof(600, 900, 130), ...spring(660, 130, 300), block(660, 300, 64, 36), text(660, 318, '2 N', { al: 'c', px: 17 }), ...spring(810, 130, 368), block(810, 368, 64, 36), text(810, 386, '5 N', { al: 'c', px: 17 }), text(685, 215, '15 cm', { col: 'blue', px: 17 }), text(835, 250, '21 cm', { col: 'blue', px: 17 })],
          steps: [
            { s: '$3.0\\,\\text{N}$ more gives $6\\,\\text{cm}$ more', why: 'the change in force goes with the change in length', n: "Don't hunt for the natural length. Use the change: three newtons more makes it six centimetres longer." },
            { s: 'So each newton is worth $2\\,\\text{cm}$', why: 'the line is straight', n: 'So every newton is worth two centimetres. That is the whole spring, in one number.' },
            { s: 'Take off $2\\,\\text{N}$: $15 - 4 = 11\\,\\text{cm}$', why: 'natural length', n: 'Take the two newtons off, and it shortens by four, to eleven centimetres.' },
            { s: 'Put on $8\\,\\text{N}$: $11 + 16 = 27\\,\\text{cm}$', why: 'not $4\\times15 = 60\\,\\text{cm}$', n: 'Put eight newtons on, and it stretches sixteen from there: twenty seven centimetres. Scaling the whole length up by four would give sixty, and that option will be waiting for you.' }] }] },

      { t: 'In line, side by side, and scissors', sub: 'What do the springs share?', s: [
        { k: 'draw', h: 'In series: the same force',
          n: 'Two springs in a line, and I hang a load. What does the top spring carry? All of it. What does the lower one carry? Also all of it, because the part below any point still has to be held up. So each spring stretches as if it were alone, and the stretches add. Two springs in a line are softer than one.',
          items: [...roof(180, 340, 115, { at: 0 }), ...spring(260, 115, '195+55*(1-exp(-1.5*t))', { p: { at: 0, dur: .3 } }), ...spring(260, '195+55*(1-exp(-1.5*t))', '275+110*(1-exp(-1.5*t))', { p: { at: 0, dur: .3 } }), block(260, '275+110*(1-exp(-1.5*t))', 80, 44, { at: 0, dur: .3 }), text(260, 407, '$W$', { al: 'c', at: .8 }),
            arrow(330, 250, 330, 190, { col: 'rose', at: 2 }), text(345, 215, 'carries $W$, stretches $W/k_1$', { col: 'rose', at: 2 }), arrow(330, 385, 330, 325, { col: 'rose', at: 4 }), text(345, 352, 'carries $W$, stretches $W/k_2$', { col: 'rose', at: 4 }),
            text(480, 490, '$\\dfrac{1}{k} = \\dfrac{1}{k_1} + \\dfrac{1}{k_2}$', { px: 24, col: 'gold2', at: 5 }), text(715, 490, 'softer than either', { col: 'lime', at: 6 })] },
        { k: 'draw', h: 'In parallel: the same stretch',
          n: 'Now put them side by side, with a bar kept level. This time they must stretch by the same amount, and they split the load between them. So the forces add, and the spring constants simply add. Side by side is stiffer than either one. And yes, that is the opposite way round from resistors.',
          items: [...roof(180, 420, 115, { at: 0 }), ...spring(230, 115, '230+36*(1-exp(-1.5*t))', { p: { at: 0, dur: .3 } }), ...spring(370, 115, '230+36*(1-exp(-1.5*t))', { p: { at: 0, dur: .3 } }), line(205, '230+36*(1-exp(-1.5*t))', 395, '230+36*(1-exp(-1.5*t))', { w: 5, at: 0, dur: .3 }), line(300, '230+36*(1-exp(-1.5*t))', 300, '290+36*(1-exp(-1.5*t))', { at: 0, dur: .3 }), block(300, '290+36*(1-exp(-1.5*t))', 80, 44, { at: 0, dur: .3 }), text(300, 348, '$W$', { al: 'c', at: .8 }),
            line(405, 230, 520, 230, { col: 'dim', dash: [6, 6], w: 1.8, at: 1 }), line(405, 266, 520, 266, { col: 'dim', dash: [6, 6], w: 1.8, at: 1 }), text(530, 248, 'both stretch by $x$', { col: 'blue', at: 1 }), text(530, 310, 'they pull with $k_1x$ and $k_2x$', { col: 'rose', at: 1.6 }),
            text(480, 440, '$k = k_1 + k_2$', { px: 26, col: 'gold2', at: 2 }), text(690, 440, 'stiffer than either', { col: 'lime', at: 3 }), text(480, 495, 'the opposite of resistors', { col: 'dim', at: 4 })] },
        { k: 'draw', h: 'Cut a spring: stiffer or softer?',
          n: "Take a spring of constant k, and mark it in three equal parts. Pull with a force F. Every part feels F, and each does one third of the stretching. Now cut one part off, and pull it with the same F. It still stretches only a third as much. So it's three times as stiff: three k. For pieces of one spring, k times length never changes.",
          items: [...roof(140, 320, 115, { at: 0 }), ...spring(230, 115, 220, { n: 8, p: { at: 0 } }), ...spring(230, 220, 325, { n: 8, p: { at: .3, col: 'blue' } }), ...spring(230, 325, 430, { n: 8, p: { at: .6, col: 'lime' } }),
            ...[[167, 'gold'], [272, 'blue'], [377, 'lime']].map(([y, col]) => text(262, y, '$\\tfrac13$ of the stretch', { col, at: 2 })), arrow(230, 432, 230, 500, { col: 'rose', at: 1 }), text(244, 490, '$F$', { col: 'rose', at: 1 }),
            ...roof(560, 700, 115, { at: 3 }), ...spring(630, 115, '190+30*(1-exp(-2*t))', { n: 8, p: { at: 3, dur: .3 } }), arrow(630, '192+30*(1-exp(-2*t))', 630, '260+30*(1-exp(-2*t))', { col: 'rose', at: 3 }), text(646, 280, '$F$', { col: 'rose', at: 3.3 }),
            text(665, 168, 'the same $\\tfrac13$', { col: 'gold', at: 4 }), text(560, 360, 'one third of the length: $3k$', { px: 22, col: 'gold2', at: 5 }), text(560, 415, '$k \\times \\text{length}$ stays the same', { px: 22, col: 'lime', at: 6 })] },
        { k: 'q', q: 'A spring of constant $k$ is cut into two equal halves, and the halves are used side by side. What is the combined spring constant?', qn: 'A spring of constant k is cut into two equal halves, and the halves are used side by side. What is the combined spring constant?',
          o: ['$4k$', '$2k$', '$k$', '$k/4$'], c: 0, a: '$4k$', fig: [...roof(620, 860, 150), ...spring(680, 150, 280), ...spring(800, 150, 280), line(650, 280, 830, 280, { w: 5 }), arrow(740, 284, 740, 370, { col: 'rose' }), text(755, 355, '$F$', { col: 'rose' })],
          w: ['Each half has constant $2k$', 'Side by side they add: $2k + 2k = 4k$', '$2k$ stops after the cut, or forgets it. $k$ is the two halves end to end again'],
          an: 'Four k. Each half is twice as stiff, two k, and side by side they add. Two k does only one of those two steps. And k itself is what you get by joining the halves end to end again.' }] },

      { t: 'Energy, and the load that is let go', sub: 'Half k x squared', s: [
        { k: 'draw', h: 'Each extra centimetre costs more',
          n: 'How much work does a stretch take? The force starts at nothing and grows, so the work is the area under this line: half F x, or half k x squared. Look at equal steps. The first step costs one triangle. The second costs three. The third costs five. So three steps cost nine, not three.',
          items: [{ t: 'graph', x: 130, y: 130, w: 430, h: 330, xr: [0, 3.3], yr: [0, 3.3], xt: [[1, 'x'], [2, '2x'], [3, '3x']], yt: [[1, 'F'], [2, '2F'], [3, '3F']], fns: [{ f: 'x', col: 'gold' }], trace: { f: 0, x: '1.5-1.5*cos(0.6*t)' }, at: 0 }, text(150, 112, 'force', { px: 17, at: 0 }), text(562, 500, 'extension', { px: 17, al: 'r', at: 0 }),
            text(610, 170, '$E = \\tfrac12Fx = \\tfrac12kx^2$', { px: 26, col: 'lime', at: 1 }),
            { t: 'path', pts: [[130, 460], [260, 460], [260, 360]], close: true, fill: 'rgba(140,200,255,.25)', col: 'blue', w: 1.6, at: 3 }, text(225, 436, '1', { px: 22, al: 'c', at: 3 }),
            { t: 'path', pts: [[260, 460], [391, 460], [391, 260], [260, 360]], close: true, fill: 'rgba(232,189,98,.22)', col: 'gold', w: 1.6, at: 4 }, text(330, 400, '3', { px: 22, al: 'c', at: 4 }),
            { t: 'path', pts: [[391, 460], [521, 460], [521, 160], [391, 260]], close: true, fill: 'rgba(246,165,138,.22)', col: 'rose', w: 1.6, at: 5 }, text(460, 360, '5', { px: 22, al: 'c', at: 5 }),
            text(610, 250, '$1 + 3 + 5 = 9 = 3^2$', { px: 24, col: 'gold2', at: 6 }), text(610, 305, 'three times the stretch,', { at: 6.3 }), text(610, 332, 'nine times the energy', { at: 6.3 })] },
        { k: 'q', q: 'It takes $0.50\\,\\text{J}$ to stretch a spring by $2\\,\\text{cm}$ from its natural length. How much more work takes it to $8\\,\\text{cm}$?', qn: 'It takes half a joule to stretch a spring by two centimetres. How much more work takes it to eight centimetres?',
          o: ['$8.0\\,\\text{J}$', '$1.5\\,\\text{J}$', '$2.0\\,\\text{J}$', '$7.5\\,\\text{J}$'], c: 3, a: '$7.5\\,\\text{J}$',
          w: ['Four times the stretch: $4^2\\times0.50 = 8.0\\,\\text{J}$ in all', '$0.50\\,\\text{J}$ is already in it: $7.5\\,\\text{J}$ more', '$8.0$ misses the word "more"; $2.0$ and $1.5$ scale by 4, not 16'],
          an: 'Seven point five joules. Four times the stretch stores sixteen times the energy, eight joules, and half a joule was there already. Eight is the trap for anyone who skips the word more.' },
        { k: 'draw', h: 'Let it go',
          n: 'Now hold a load on a spring that is not stretched yet, and let go. Watch it. It speeds up, passes the place where it would hang at rest, and carries on. At the bottom it stops for an instant, and all the energy it lost is in the spring. So m g x equals half k x squared. The x that solves that is two m g over k, twice the resting stretch. Then it bounces back up, and round again.',
          items: [...roof(160, 340, 110, { at: 0 }), ...spring(250, 110, DROP, { p: { at: 1, dur: .2 } }), block(250, DROP, 70, 44, { at: 1, dur: .2 }), ...spring(250, 110, 210, { p: { at: 0, until: .95 } }), block(250, 210, 70, 44, { at: 0, until: .95 }),
            line(300, 210, 520, 210, { col: 'dim', dash: [6, 6], w: 1.8, at: .4 }), text(530, 210, 'let go here: spring not stretched', { at: .4 }), line(300, 280, 520, 280, { col: 'blue', dash: [6, 6], w: 1.8, at: 2 }), text(530, 280, '$x_0 = mg/k$: where it would rest', { col: 'blue', at: 2 }),
            line(300, 350, 520, 350, { col: 'rose', dash: [6, 6], w: 1.8, at: 3 }), text(530, 350, 'lowest point: speed zero', { col: 'rose', at: 3 }), text(330, 450, '$mgx = \\tfrac12kx^2$', { px: 26, col: 'lime', at: 4 }), text(570, 450, '$x = \\dfrac{2mg}{k} = 2x_0$', { px: 26, col: 'gold2', at: 5 })] },
        { k: 'calc', h: 'The drop, with numbers', q: 'A $0.40\\,\\text{kg}$ load is fixed to an unstretched spring, $k = 10\\,\\text{N m}^{-1}$, and released. Find the lowest point, the tension there, and the greatest speed. ($g = 10\\,\\text{m s}^{-2}$)',
          qn: 'A load of zero point four kilograms is fixed to an unstretched spring with a constant of ten newtons per metre, and released. Find how far it falls, the tension at the bottom, and its greatest speed.',
          fig: [...roof(640, 840, 120, { at: 0 }), ...spring(740, 120, '200+80*(1-cos(1.4*t))', { p: { at: 0 } }), block(740, '200+80*(1-cos(1.4*t))', 70, 44, { at: 0 }), line(640, 200, 690, 200, { col: 'dim', dash: [5, 5], w: 1.8 }), line(640, 280, 690, 280, { col: 'blue', dash: [5, 5], w: 1.8, step: 0 }), text(632, 280, '$x_0$', { col: 'blue', al: 'r', step: 0 }), line(640, 360, 690, 360, { col: 'rose', dash: [5, 5], w: 1.8, step: 1 }), text(632, 360, '$2x_0$', { col: 'rose', al: 'r', step: 1 })],
          steps: [
            { s: '$x_0 = \\dfrac{mg}{k} = \\dfrac{4.0}{10} = 0.40\\,\\text{m}$', why: 'where it would hang at rest', n: 'First the resting stretch. The weight is four newtons, so four over ten: zero point four metres.' },
            { s: 'Lowest: $2x_0 = 0.80\\,\\text{m}$', why: 'released, not lowered', n: 'It was released, so it falls twice that: zero point eight metres.' },
            { s: 'Tension: $10\\times0.80 = 8.0\\,\\text{N} = 2mg$', why: 'true for every mass and spring', n: 'The tension there is eight newtons, twice the weight. That holds for every load let go like this.' },
            { s: 'At $x_0$: $mgx_0 - \\tfrac12kx_0^2 = 1.6 - 0.8 = 0.8\\,\\text{J}$', why: 'fastest where the forces balance', n: 'It moves fastest where the forces balance, at the resting stretch. It has lost one point six joules, and half of that is in the spring. Zero point eight is left.' },
            { s: '$\\tfrac12(0.40)v^2 = 0.8$, so $v = 2.0\\,\\text{m s}^{-1}$', why: 'the rest is kinetic', n: 'That is kinetic energy, so v squared is four, and v is two metres per second. No calculator needed.' }] },
        { k: 'tip', warn: true, h: 'Stopped is not balanced', wrong: 'At the lowest point the load is at rest, so $kx = mg$.', p: 'At the bottom the tension is $2mg$ and the weight is $mg$. The net force is $mg$ upwards, so the acceleration is $g$ upwards. Use energy, not balance.', strikeAt: 1,
          n: "Here's the slip. The load stops at the bottom, so the forces must balance. No! If they balanced, it would stay there. The spring pulls with twice the weight, so the load accelerates upwards at g." }] },

      { t: 'A wire is a stiff spring', sub: 'Stress, strain and the Young modulus', s: [
        { k: 'draw', h: 'Longer is softer, thicker is stiffer',
          n: 'Picture a wire as a bundle of little springs. Make the wire longer: more springs in a line, so it is softer. Make it thicker: more springs side by side, so it is stiffer. So k goes up with the area and down with the length, and the number in front belongs to the metal. That number is the Young modulus, E.',
          items: [...[0, 1].flatMap(i => spring(150 + 40 * i, 130, 250, { n: 8, hw: 10, p: { at: 0 } })), ...roof(125, 215, 130, { at: 0 }), text(170, 285, 'a wire', { al: 'c', at: 0 }),
            ...roof(365, 455, 130, { at: 1 }), ...[0, 1].flatMap(i => [...spring(390 + 40 * i, 130, 250, { n: 8, hw: 10, p: { at: 1 } }), ...spring(390 + 40 * i, 250, 370, { n: 8, hw: 10, p: { at: 1.4, col: 'blue' } })]), text(410, 405, 'twice as long: $k/2$', { al: 'c', col: 'blue', at: 1.5 }),
            ...roof(625, 795, 130, { at: 2 }), ...[0, 1, 2, 3].flatMap(i => spring(650 + 40 * i, 130, 250, { n: 8, hw: 10, p: { at: 2, col: i > 1 ? 'rose' : 'gold' } })), text(710, 285, 'twice the area: $2k$', { al: 'c', col: 'rose', at: 2.5 }),
            text(480, 480, '$k_{\\text{wire}} = \\dfrac{EA}{L}$', { px: 28, al: 'c', col: 'gold2', at: 4 })] },
        { k: 'eq', h: 'The same thing in exam words', lines: ['\\text{stress } \\sigma = \\frac{F}{A} \\qquad \\text{strain } \\varepsilon = \\frac{x}{L}', 'E = \\frac{\\sigma}{\\varepsilon} = \\frac{FL}{Ax}', 'x = \\frac{FL}{EA} \\;\\propto\\; \\frac{FL}{d^2}'], box: 2, note: 'On the straight part only. Twice the diameter is four times the area.',
          n: 'In exam words, stress is force over area, and strain is extension over length. Their ratio is E. Turn it round and the extension is F L over E A. The area goes as the diameter squared, and forgetting that square is the most popular wrong answer in the whole topic.' },
        { k: 'calc', h: 'Two wires, end to end', q: 'Two wires of the same metal are joined end to end and loaded. The upper is $1.0\\,\\text{m}$ long with diameter $1.0\\,\\text{mm}$. The lower is $3.0\\,\\text{m}$ long with diameter $2.0\\,\\text{mm}$. The total extension is $3.5\\,\\text{mm}$. How much does each stretch?',
          qn: 'Two wires of the same metal are joined end to end and loaded. The upper is one metre long and one millimetre across. The lower is three metres long and two millimetres across. Together they stretch three point five millimetres. How much does each one stretch?',
          fig: [...roof(660, 820, 120), line(740, 120, 740, 210, { col: 'gold', w: 3 }), line(740, 210, 740, 420, { col: 'blue', w: 8 }), block(740, 420, 80, 44), text(760, 165, '$1.0\\,\\text{m}$, $d$', { col: 'gold' }), text(760, 315, '$3.0\\,\\text{m}$, $2d$', { col: 'blue' })],
          steps: [
            { s: 'Same force, same $E$: $x \\propto \\dfrac{L}{d^2}$', why: 'end to end means the same force', n: 'End to end, so the same force. Same metal, so the same E. Only length over diameter squared is left.' },
            { s: 'Upper : lower $= \\dfrac11 : \\dfrac34 = 4:3$', why: 'ratios before numbers', n: 'The upper gives one. The lower gives three over four. So they share the stretch as four to three.' },
            { s: 'Seven parts make $3.5\\,\\text{mm}$: $2.0\\,\\text{mm}$ and $1.5\\,\\text{mm}$', why: 'no $E$, no force, no powers of ten', n: 'Seven parts make three and a half millimetres, so half a millimetre each: two point zero, and one point five.' },
            { s: 'Stress: the upper has four times as much', why: 'the same force on a quarter of the area', n: 'And which one breaks first? The thin one. Same force on a quarter of the area, so four times the stress.' }] },
        { k: 'q', q: 'A metal wire is a spring of constant $k$. It is melted and drawn into a wire three times as long. Its new constant is', qn: 'A metal wire acts as a spring of constant k. The metal is melted and drawn into a wire three times as long. What is its new spring constant?',
          o: ['$k/3$', '$k/9$', '$k/27$', '$k$'], c: 1, a: '$k/9$',
          fig: [{ t: 'rect', x: 600, y: 200, w: 100, h: 42, col: 'gold' }, text(715, 221, 'before', { px: 17 }), { t: 'rect', x: 600, y: 320, w: 300, h: 14, col: 'blue' }, text(600, 360, 'after: same volume', { px: 17, col: 'blue' })],
          w: ['The volume is fixed, so $L\\times3$ means $A\\div3$', '$k = EA/L$ falls by $3\\times3 = 9$', '$k/3$ forgets that the wire gets thinner'],
          an: 'A ninth of k. The volume is fixed, so three times the length means a third of the area. Both of those make it softer. A third is the answer if you forget that the wire got thinner.' }] },

      { t: 'Stiff, strong, tough', sub: 'Four words on one graph', s: [
        { k: 'draw', h: 'Three materials on one graph',
          n: 'Plot stress against strain. Glass goes straight up, and snaps. It is stiff, because the line is steep, and brittle, because it hardly stretches before it breaks. Copper starts straight, bends over, and stretches a long way. It is ductile. Rubber is a different animal: a long lazy curve. So strong means high, stiff means steep, and tough means a big area underneath.',
          items: [line(120, 460, 720, 460, { col: 'dim', w: 2, at: 0 }), line(120, 460, 120, 120, { col: 'dim', w: 2, at: 0 }), text(132, 116, 'stress', { px: 17, at: 0 }), text(720, 485, 'strain', { px: 17, al: 'r', at: 0 }),
            line(120, 460, 165, 145, { col: 'rose', w: 3.4, at: 1 }), { t: 'strike', x1: 156, y1: 136, x2: 174, y2: 154, at: 1.6 }, text(188, 146, 'glass: brittle', { col: 'rose', at: 2 }),
            { t: 'path', pts: duct, col: 'gold', w: 3.4, at: 3 }, text(440, 192, 'copper: ductile', { col: 'gold', at: 4 }), { t: 'path', pts: [[120, 460], [170, 440], [260, 420], [380, 400], [480, 375], [560, 335], [620, 285]], col: 'violet', w: 3.4, at: 5 }, text(430, 425, 'rubber', { col: 'violet', at: 5 }),
            text(740, 200, 'strong: high', { px: 20, at: 6 }), text(740, 250, 'stiff: steep', { px: 20, at: 6.3 }), text(740, 300, 'tough: big area', { px: 20, at: 6.6 })] },
        { k: 'draw', h: 'Pull copper too far, then let go',
          n: 'Follow the dot as we load a copper wire past its elastic limit. Now take the load away. It does not go back the way it came. It comes down a straight line, parallel to the first one, and stops here. This gap is permanent: the wire stays longer. And the area inside is the energy the metal kept, in each cubic metre. It went into moving atoms about and warming the wire.',
          items: [line(120, 460, 720, 460, { col: 'dim', w: 2, at: 0 }), line(120, 460, 120, 120, { col: 'dim', w: 2, at: 0 }), text(132, 116, 'stress', { px: 17, at: 0 }), text(720, 485, 'strain', { px: 17, al: 'r', at: 0 }),
            { t: 'path', pts: part, col: 'gold', w: 3.4, at: 0, dur: 3.5 }, { t: 'mover', x: '400-70*(1-exp(-0.9*t))', y: '222+238*(1-exp(-0.9*t))', r: 8, col: 'gold2', at: 1 },
            line(400, 222, 330, 460, { col: 'blue', w: 3, dash: [8, 6], at: 1, dur: 2.5 }), text(415, 330, 'unloading: parallel to the start', { col: 'blue', at: 3 }), line(120, 460, 330, 460, { col: 'rose', w: 6, at: 4 }), text(225, 485, 'permanent', { col: 'rose', al: 'c', at: 4 }),
            { t: 'path', pts: part.concat([[330, 460]]), close: true, fill: 'rgba(160,230,170,.14)', col: 'rgba(0,0,0,0)', at: 5 }, text(240, 400, 'energy kept', { col: 'lime', al: 'c', at: 5 }), line(330, 460, 400, 460, { col: 'blue', w: 6, at: 4 }), text(330, 485, 'goes back', { col: 'blue', at: 4 }), line(400, 222, 400, 460, { col: 'dim', w: 1.6, dash: [5, 5], at: 4 })] },
        { k: 'q', q: 'P is straight up to $600\\,\\text{MPa}$ at strain $0.003$, then breaks. Q never passes $300\\,\\text{MPa}$ but stretches to strain $0.15$. Which would you choose for the front of a car that must crumple, and why?', qn: 'Material P is straight up to six hundred megapascals at a strain of zero point zero zero three, then breaks. Q never passes three hundred, but stretches to a strain of zero point one five. Which would you choose for the front of a car that must crumple?',
          o: ['P, it is stronger', 'P, it is stiffer', 'Q, it is tougher', 'Q, it is stiffer'], c: 2, a: 'Q, it is tougher',
          fig: [line(600, 430, 900, 430, { col: 'dim', w: 2 }), line(600, 430, 600, 140, { col: 'dim', w: 2 }), text(612, 132, 'stress', { px: 17 }), text(900, 455, 'strain', { px: 17, al: 'r' }), line(600, 430, 612, 180, { col: 'rose', w: 3.4 }), text(624, 180, 'P', { col: 'rose' }), { t: 'path', pts: [[600, 430], [612, 330], [640, 312], [720, 305], [870, 310]], col: 'gold', w: 3.4 }, text(860, 285, 'Q', { col: 'gold' })],
          w: ['Crumpling has to take in energy, so compare areas', 'P: $\\tfrac12\\times600\\times0.003 = 0.9\\,\\text{MJ m}^{-3}$', 'Q: about $300\\times0.15 = 45\\,\\text{MJ m}^{-3}$', 'P is stronger and stiffer, but that is not the job here'],
          an: 'Q, because it is tougher. A crumple zone has to take in energy, and that is the area. P gives less than one megajoule in each cubic metre, and Q gives up to about forty five. P really is stronger and stiffer. It is just the wrong job.' }] },

      { t: 'Against the clock', sub: 'Round 0 habits, and the puzzle solved', s: [
        { k: 'tip', h: 'Round 0: kill two options first', p: '**Series**: softer than the softest. **Side by side**: stiffer than the stiffest. **A cut piece**: stiffer than the whole. **Let go**: twice the gentle stretch. Write one proportion, then look at the options.'.replace(/\*\*/g, ''),
          n: 'You have about two minutes and twenty seconds a question in Round 0. Before any sums, kill options. Springs in a line must come out softer than the softest one. A cut piece must be stiffer than the whole. That usually removes two options, and then one proportion finds the answer. Wrong answers cost nothing, so never leave a blank.' },
        { k: 'q', q: 'A rope breaks under $5\\,\\text{kN}$. A rope of the same material has twice the diameter and three times the length. Ignoring the weight of the ropes, it breaks under', qn: 'A rope breaks under five kilonewtons. Another of the same material has twice the diameter and three times the length. Ignoring the weight of the ropes, what load breaks it?',
          o: ['$10\\,\\text{kN}$', '$20\\,\\text{kN}$', '$60\\,\\text{kN}$', '$6.7\\,\\text{kN}$'], c: 1, a: '$20\\,\\text{kN}$',
          w: ['It breaks at the same stress, so the load goes as the area', 'Twice the diameter: four times the area, $20\\,\\text{kN}$', 'Length changes the stretch, not the strength', '$10$ forgets the square; $60$ and $6.7$ bring in the length'],
          an: 'Twenty kilonewtons. It breaks at a certain stress, so only the area counts, and that is four times bigger. The length changes how far it stretches, not when it breaks.' },
        { k: 'xq', ctx: 'A ball of mass $0.10\\,\\text{kg}$ sits on a light vertical spring, $k = 400\\,\\text{N m}^{-1}$, which is held compressed by $5.0\\,\\text{cm}$. The spring is released. Take $g = 10\\,\\text{m s}^{-2}$ and ignore air resistance.',
          fig: [line(640, 515, 840, 515, { w: 5, at: 0 }), ...spring(740, '470-40*(1-exp(-3*(t-3*floor(t/3))))', 515, { n: 8, hw: 20, p: { at: 0 } }), { t: 'mover', x: 740, y: '455-72*sin(3.14159*(t-3*floor(t/3))/3)', r: 14, col: 'rose', at: 0 }],
          ctxn: 'This is in the style of Round 0, but with the working asked for. A ball of mass zero point one kilograms sits on a light upright spring of four hundred newtons per metre, held compressed by five centimetres. The spring is released.',
          parts: [
            { q: 'How high does the ball rise above its release point?', m: 2, a: ['M1 $\\tfrac12kx^2 = \\tfrac12(400)(0.05)^2 = 0.50\\,\\text{J} = mgh$', 'A1 $h = 0.50/1.0 = 0.50\\,\\text{m}$'], an: 'The spring holds half times four hundred times zero point zero five squared, which is half a joule. Divide by the weight, one newton: half a metre.' },
            { q: 'What is the acceleration of the ball just after release?', m: 2, a: ['M1 Net force $= kx - mg = 20 - 1 = 19\\,\\text{N}$', 'A1 $a = 19/0.10 = 190\\,\\text{m s}^{-2}$ upwards'], w: 'Using $20\\,\\text{N}$ alone gives $200$ and loses the A1.', an: 'The spring pushes up with twenty newtons and the weight is one. So nineteen newtons on zero point one kilograms: a hundred and ninety metres per second squared. Forget the weight and you get two hundred.' },
            { q: 'The spring is cut in half. One half is compressed by the same $5.0\\,\\text{cm}$. How high does the ball rise now?', qn: 'The spring is cut in half, and one half is compressed by the same five centimetres. How high does the ball rise now?', m: 2, a: ['M1 Half the length, so $2k$, and the energy doubles', 'A1 $h = 1.0\\,\\text{m}$'], an: 'Half a spring is twice as stiff, so the same squeeze stores twice the energy. The ball goes twice as high: one metre.' }] },
        { k: 'draw', h: 'Back to the scissors',
          n: "Now the puzzle. Before the cut, the springs are in a line, so each carries the whole load. Twenty newtons on a hundred newtons per metre stretches each by twenty centimetres. Cut the string, and the slack strings go tight. Now there are two chains side by side, and each carries only half. Each spring relaxes to ten centimetres, and pulls the load up.",
          items: [...before(0, 3).map(o => o), ...slack(0, 3), text(120, 200, 'in a line:', { at: 1, until: 3 }), text(120, 232, 'each carries $20\\,\\text{N}$', { col: 'rose', at: 1, until: 3 }), text(120, 264, 'stretch $20\\,\\text{cm}$', { col: 'blue', at: 2, until: 3 }),
            ...after(3), line(560, 479, 740, 479, { col: 'dim', dash: [6, 6], w: 2, at: 3 }), text(670, 200, 'side by side:', { at: 4 }), text(670, 232, 'each carries $10\\,\\text{N}$', { col: 'rose', at: 4 }), text(670, 264, 'stretch $10\\,\\text{cm}$', { col: 'blue', at: 5 }), arrow(700, 475, 700, 436, { col: 'lime', at: 5.5 }), text(715, 456, 'up', { col: 'lime', at: 5.5 })] },
        { k: 'tip', oly: true, h: 'The same puzzle, in numbers', p: 'Natural length $10\\,\\text{cm}$, middle string $5\\,\\text{cm}$, side strings $37\\,\\text{cm}$. Before: $30 + 5 + 30 = 65\\,\\text{cm}$ down. After: $37 + 20 = 57\\,\\text{cm}$ down. The load rises $8\\,\\text{cm}$, paid for by energy the springs had stored.',
          n: 'With numbers: before the cut, thirty, plus five, plus thirty puts the load sixty five centimetres down. After it, a thirty seven centimetre string and a twenty centimetre spring: fifty seven. So it rises eight. Where does the energy come from? The springs had plenty stored. Take a link away, and the whole thing got stiffer. Traffic can do the same when a road is shut.' },
        { k: 'sum', p: ['$F = kx$: $x$ is the stretch, not the length', 'In a line: same force, softer. Side by side: same stretch, stiffer', '$k\\times\\text{length}$ is constant for pieces of one spring', '$E = \\tfrac12kx^2$; a load let go stretches it $2mg/k$', 'Wire: $k = EA/L$, so $x \\propto FL/d^2$', 'Steep is stiff, high is strong, big area is tough'],
          n: "OK, let's put it together. F equals k x, and x is the stretch. In a line, springs share the force and get softer. Side by side, they share the stretch and get stiffer. Half a spring is twice as stiff. Energy goes as the stretch squared, so a load let go falls twice as far. A wire is a spring with k equal to E A over L. Now try the questions, and keep the calculator in the drawer." }] },
    ],
  });
})();
