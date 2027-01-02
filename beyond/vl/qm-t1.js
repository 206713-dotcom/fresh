// Quantum Mechanics, topic 1: The rules. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the state gold, answer 1 blue, answer 2 rose, the turned question violet and lime, energies and rungs blue, a step up lime, a step down rose.
(function () {
  const PI = Math.PI, D = PI / 180, R2 = Math.SQRT1_2;
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.6 }, o);
  const dash = (x1, y1, x2, y2, col, o) => seg(x1, y1, x2, y2, col, Object.assign({ w: 2, dash: [7, 6] }, o));
  const arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3.4 }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, kx, ky, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const curve = (B, f, a, b, col, o) => Object.assign({ t: 'path', pts: Array.from({ length: 121 }, (_, i) => { const x = a + (b - a) * i / 120; return [B.X(x), B.Y(f(x))]; }), col, w: 3 }, o);
  const n1 = v => v.toFixed(2);

  // the state of worked example 1: an arrow with tan = 2/3, so that the chances are 9/13 and 4/13
  const TH = Math.atan2(2, 3), ca = Math.cos(TH), sa = Math.sin(TH);
  const A = { x: 110, y: 480, L: 350 }, P = (o, r, a) => [o.x + o.L * r * Math.cos(a), o.y - o.L * r * Math.sin(a)], T = P(A, 1, TH);
  // the same arrow swinging to and fro: everything is an expression in the seconds since it set off
  const th = '(0.785+0.76*sin(0.8*t-0.262))', ax = n1(A.x), L = A.L;

  // ammonia, seen edge on: nitrogen passes through the ring of three hydrogens
  const NX = '(265+92*cos(2.1*t))', HX = d => `(${265 + d}-16*cos(2.1*t))`, HY = [[0, 190], [-34, 385], [34, 350]];
  const bonds = HY.map(([d, y]) => seg(NX, 300, HX(d), y, 'dim', { w: 4 }));
  // a hollow with a hill in the middle, and the chance of finding the nitrogen in each half
  const WB = box(50, 130, 420, 330, [-1.75, 1.75], [0, 2.3]), hill = x => 1.15 * (x * x - 1) ** 2;
  const gs = (x, c) => Math.exp(-((x - c) ** 2) / 0.085);
  const bars = Array.from({ length: 37 }, (_, i) => -1.62 + i * 0.09).filter(x => gs(x, -1) + gs(x, 1) > 0.02).map(x => { const left = x < 0, h = 250 * gs(x, left ? -1 : 1); return { t: 'line', x1: WB.X(x), y1: 470, x2: WB.X(x), y2: `470-${h.toFixed(1)}*${left ? 'cos' : 'sin'}(0.45*t)^2`, col: left ? 'blue' : 'rose', w: 8 }; });
  const PB = box(560, 150, 350, 270, [0, 6.6], [0, 1.08]);

  // the oscillator: hollow and rungs
  const OB = box(70, 110, 420, 400, [-3.3, 3.3], [0, 5.2]), par = x => x * x / 2, tp = n => Math.sqrt(2 * n + 1);
  const rung = (B, n, o) => seg(B.X(-tp(n)), B.Y(n + .5), B.X(tp(n)), B.Y(n + .5), 'blue', Object.assign({ w: 3 }, o));
  const PSI = [x => .7511 * Math.exp(-x * x / 2), x => 1.0622 * x * Math.exp(-x * x / 2), x => .5311 * (2 * x * x - 1) * Math.exp(-x * x / 2), x => .4337 * (2 * x ** 3 - 3 * x) * Math.exp(-x * x / 2)];
  const QB = box(60, 110, 520, 405, [-3.6, 3.6], [0, 4.5]);
  // a carbon and an oxygen on a spring
  const CX = '(632-9*sin(4*t))', OX = '(868+7*sin(4*t))', spring = Array.from({ length: 12 }, (_, i) => { const at = j => `(${CX}+(${OX}-${CX})*${(j / 12).toFixed(4)})`, y = j => j === 0 || j === 12 ? 250 : 250 + (j % 2 ? 17 : -17); return seg(at(i), y(i), at(i + 1), y(i + 1), 'dim', { w: 3 }); });
  // the state that swings: a Gaussian whose middle goes to and fro
  const SB = box(50, 130, 500, 350, [-4.6, 4.6], [0, 10]), swing = Array.from({ length: 47 }, (_, i) => -4.6 + .2 * i).map(x => ({ t: 'line', x1: SB.X(x), y1: SB.Y(4.5), x2: SB.X(x), y2: `${SB.Y(4.5).toFixed(1)}-170*exp(-(${x.toFixed(2)}-2.83*cos(1.3*t))^2)`, col: 'gold', w: 7 }));
  // waves between two plates: n half waves, nought at both ends
  const wave = (x0, x1, y0, n, am, w, col, o) => { const N = Math.max(10, n * 9), y = i => `${y0}-${(am * Math.sin(n * PI * i / N)).toFixed(2)}*cos(${w}*t)`; return Array.from({ length: N }, (_, i) => seg(x0 + (x1 - x0) * i / N, y(i), x0 + (x1 - x0) * (i + 1) / N, y(i + 1), col, Object.assign({ w: 3 }, o))); };

  // two panels for "order matters"
  const O1 = { x: 70, y: 470, L: 330 }, O2 = { x: 540, y: 470, L: 330 }, pt = (o, r, a) => P(o, r, a);
  const axes2 = (o, at) => [seg(o.x, o.y, o.x + 350, o.y, 'blue', { at }), seg(o.x, o.y, ...P(o, 1.02, 45 * D), 'violet', { at }), say(o.x + 362, o.y, '$1$', { col: 'blue', px: 22, at }), say(P(o, 1.02, 45 * D)[0] + 10, P(o, 1.02, 45 * D)[1] - 8, '$+$', { col: 'violet', px: 24, at }), arr(o.x, o.y, ...P(o, 1, TH), 'gold', { at, w: 4 })];

  BVL.add('qm-t1', {
    title: 'The rules',
    intro: 'A state is an arrow, a question is a pair of axes, and time is a set of clocks. From one small rule about order come the uncertainty relation, a molecule that turns inside out and the whole ladder of the oscillator.',
    chapters: [
      { t: 'A molecule that turns inside out', sub: 'And what it takes to explain it', s: [
        { k: 'draw', h: 'Inside out, and back again',
          n: 'This is ammonia, seen from the side. Three hydrogens in a ring, and a nitrogen next to them. Watch the nitrogen. It goes through the ring to the other side, and back, twenty four thousand million times a second. Here is the odd part. There is a hill in between, and the nitrogen does not have the energy to get over it.',
          items: [
            { t: 'circle', x: 265, y: 300, r: 1, col: 'dim', at: 0, until: 0.1 }, ...bonds.map(b => Object.assign({ at: 0 }, b)), ...HY.map(([d, y]) => dot(HX(d), y, 'ink', { r: 17, at: 0 })), dot(NX, 300, 'blue', { r: 30, at: 0 }),
            say(265, 148, 'three hydrogens', { al: 'c', col: 'ink', at: 1 }), say(265, 478, 'nitrogen', { al: 'c', col: 'blue', px: 22, at: 1.5 }),
            curve(box(540, 150, 380, 300, [-1.75, 1.75], [0, 2.3]), hill, -1.5, 1.5, 'dim', { w: 4, at: 4 }), seg(592, 393, 663, 393, 'blue', { w: 4, at: 5 }), seg(797, 393, 868, 393, 'blue', { w: 4, at: 5 }), dash(663, 393, 797, 393, 'blue', { at: 5 }), say(730, 270, 'the hill', { al: 'c', col: 'dim', at: 4 }), say(730, 424, 'its energy', { al: 'c', col: 'blue', at: 5 }), say(622, 480, 'left', { al: 'c', col: 'dim', at: 4 }), say(838, 480, 'right', { al: 'c', col: 'dim', at: 4 }) ] },
        { k: 'pts', h: 'By the end you can', at: [1, 2, 3, 3.5],
          p: ['Turn a state into chances, for any question', 'Say what a question does to the answers before it', 'Put a state in motion: why ammonia swings', 'Climb the oscillator’s ladder without one integral'],
          n: 'No new force is needed, just a few rules. First we turn arrows into chances. Then we ask questions in different orders. Then we make a state move, and use all of it on anything that shakes.' },
      ] },

      { t: 'A state is an arrow', sub: 'Amplitudes, chances, and where the square comes from', s: [
        { k: 'draw', h: 'Two answers, two directions',
          n: 'Take a system with just two answers, one and two. Draw them as directions at right angles. The state is an arrow of length one. Its reach along direction one is the amplitude for one. Its height is the amplitude for two. A chance is an amplitude squared. And why do the chances add up to one? Pythagoras.',
          items: [
            seg(A.x, A.y, 500, A.y, 'blue', { at: 1 }), seg(A.x, A.y, A.x, 110, 'rose', { at: 1 }), say(512, A.y, '$|1\\rangle$', { col: 'blue', px: 25, at: 1 }), say(A.x + 14, 118, '$|2\\rangle$', { col: 'rose', px: 25, at: 1 }),
            arr(A.x, A.y, ...T, 'gold', { w: 6, at: 2 }), say(T[0] + 14, T[1] - 14, '$|\\psi\\rangle$', { col: 'gold', px: 27, at: 2 }),
            dash(T[0], T[1], T[0], A.y, 'blue', { at: 3 }), seg(A.x, A.y, T[0], A.y, 'blue', { w: 7, at: 3 }), say((A.x + T[0]) / 2, A.y + 27, '$c_1$', { al: 'c', col: 'blue', px: 24, at: 3 }),
            dash(T[0], T[1], A.x, T[1], 'rose', { at: 4 }), seg(A.x, A.y, A.x, T[1], 'rose', { w: 7, at: 4 }), say(A.x - 18, (A.y + T[1]) / 2, '$c_2$', { al: 'r', col: 'rose', px: 24, at: 4 }),
            say(600, 200, '$P_1=|c_1|^2$', { col: 'blue', px: 27, at: 5 }), say(600, 260, '$P_2=|c_2|^2$', { col: 'rose', px: 27, at: 5.3 }), say(600, 345, '$|c_1|^2+|c_2|^2=1$', { col: 'gold', px: 27, at: 6.2 }) ] },
        { k: 'draw', h: 'Where is the square in the picture?',
          n: 'You can see those squares. Drop a line from the tip onto direction one. Now go back, at right angles onto the arrow. That is a cosine twice over. It cuts the arrow in two, and the pieces are the chances. Now let the arrow turn. Near direction one it is nearly all blue. Near direction two, all rose.',
          items: [
            seg(A.x, A.y, 500, A.y, 'dim', { at: 0 }), seg(A.x, A.y, A.x, 110, 'dim', { at: 0 }), say(512, A.y, '$|1\\rangle$', { col: 'blue', px: 25, at: 0 }), say(A.x + 14, 118, '$|2\\rangle$', { col: 'rose', px: 25, at: 0 }),
            seg(A.x, A.y, ...T, 'gold', { w: 6, at: 0, until: 5 }), dash(T[0], T[1], T[0], A.y, 'dim', { at: 1, until: 5 }), dash(T[0], A.y, ...P(A, ca * ca, TH), 'ink', { at: 2, until: 5 }), seg(A.x, A.y, ...P(A, ca * ca, TH), 'blue', { w: 9, at: 4, until: 5 }), seg(...P(A, ca * ca, TH), ...T, 'rose', { w: 9, at: 4, until: 5 }),
            dash(`${ax}+${L}*cos${th}`, `${A.y}-${L}*sin${th}`, `${ax}+${L}*cos${th}`, A.y, 'dim', { at: 5, dur: .1 }), dash(`${ax}+${L}*cos${th}`, A.y, `${ax}+${L}*cos${th}^3`, `${A.y}-${L}*cos${th}^2*sin${th}`, 'ink', { at: 5, dur: .1 }),
            seg(A.x, A.y, `${ax}+${L}*cos${th}^3`, `${A.y}-${L}*cos${th}^2*sin${th}`, 'blue', { w: 9, at: 5, dur: .1 }), seg(`${ax}+${L}*cos${th}^3`, `${A.y}-${L}*cos${th}^2*sin${th}`, `${ax}+${L}*cos${th}`, `${A.y}-${L}*sin${th}`, 'rose', { w: 9, at: 5, dur: .1 }),
            say(600, 190, 'blue: $\\cos^2\\theta=P_1$', { col: 'blue', px: 25, at: 4 }), say(600, 245, 'rose: $\\sin^2\\theta=P_2$', { col: 'rose', px: 25, at: 4.4 }), say(600, 320, 'together: length 1', { col: 'gold', px: 23, at: 4.8 }) ] },
        { k: 'eq', h: 'The same, in symbols', at: [0, 1, 2, 3], box: 1,
          lines: ['|\\psi\\rangle=c_1|1\\rangle+c_2|2\\rangle', 'P(n)=|\\langle n|\\psi\\rangle|^2', '\\langle\\phi|\\psi\\rangle=\\phi_1^{*}\\psi_1+\\phi_2^{*}\\psi_2', '\\hat A|n\\rangle=a_n|n\\rangle,\\qquad \\hat A^\\dagger=\\hat A'],
          note: 'Afterwards the state is $|n\\rangle$: the arrow has jumped onto the answer.',
          n: 'In symbols, the state is so much of ket one, plus so much of ket two. The amplitude for an answer is its bra times the state. Amplitudes may be complex, and then the bra flips the sign of every i. The question itself is an operator. Its eigenvalues are the possible answers, and because it is Hermitian, they are real and their directions are at right angles.' },
        { k: 'q', q: '$|\\phi\\rangle=\\frac{1}{\\sqrt2}(|1\\rangle+i|2\\rangle)$ and $|\\psi\\rangle=\\frac15(3|1\\rangle+4i|2\\rangle)$. The chance that $|\\psi\\rangle$ answers “$\\phi$” is', qn: 'Phi is one plus i times two, over root two. Psi is three times one plus four i times two, over five. What is the chance that psi gives the answer phi?',
          o: ['$\\frac{1}{50}$', '$\\frac12$', '$\\frac{49}{50}$', '$\\frac{7}{5\\sqrt2}$'], c: 2, a: '$\\left|\\dfrac{3+(-i)(4i)}{5\\sqrt2}\\right|^2=\\dfrac{49}{50}$',
          w: ['In the bra $i$ becomes $-i$, and $(-i)(4i)=+4$', '$\\frac1{50}$ forgets to flip it: $3-4=-1$', '$\\frac{7}{5\\sqrt2}$ is the amplitude, not yet squared', '$\\frac12$ squares each part first and then adds'],
          an: 'Forty nine fiftieths. In the bra, i turns into minus i, and minus i times four i is plus four. So three plus four, over five root two, squared. Forget the flip and you get one fiftieth: nearly certain becomes nearly impossible.' },
      ] },

      { t: 'Ask something else', sub: 'Turn the axes, keep the arrow', s: [
        { k: 'draw', h: 'A new question is a new pair of axes',
          n: 'Now ask a different question, with the answers plus and minus. That is another pair of axes, turned by forty five degrees. The arrow has not moved. Only its shadows are new. It lies close to plus, so plus is very likely. And once the answer is plus, the arrow jumps onto that axis. What it knew about one and two is gone.',
          items: (() => { const o = { x: 150, y: 335, L: 250 }, t0 = P(o, 1, TH), pl = a => P(o, 1.08, a), f1 = P(o, Math.cos(45 * D - TH), 45 * D), f2 = P(o, Math.sin(45 * D - TH), -45 * D); return [
            seg(o.x, o.y, o.x + 275, o.y, 'blue', { at: 0 }), seg(o.x, o.y, o.x, o.y - 225, 'rose', { at: 0 }), say(o.x + 285, o.y, '$|1\\rangle$', { col: 'blue', px: 24, at: 0 }), say(o.x - 12, o.y - 212, '$|2\\rangle$', { al: 'r', col: 'rose', px: 24, at: 0 }),
            seg(o.x, o.y, ...pl(45 * D), 'violet', { at: 1 }), seg(o.x, o.y, ...pl(-45 * D), 'lime', { at: 1 }), say(pl(45 * D)[0] + 10, pl(45 * D)[1], '$|+\\rangle$', { col: 'violet', px: 24, at: 1 }), say(pl(-45 * D)[0] + 10, pl(-45 * D)[1] - 4, '$|-\\rangle$', { col: 'lime', px: 24, at: 1 }),
            arr(o.x, o.y, ...t0, 'gold', { w: 6, at: 0, until: 5 }), dash(...t0, ...f1, 'violet', { at: 3, until: 5 }), dash(...t0, ...f2, 'lime', { at: 3, until: 5 }), seg(o.x, o.y, ...f2, 'lime', { w: 7, at: 3, until: 5 }), arr(o.x, o.y, ...P(o, 1, 45 * D), 'gold', { w: 6, at: 5 }),
            say(560, 165, '$|\\pm\\rangle=\\dfrac{|1\\rangle\\pm|2\\rangle}{\\sqrt2}$', { px: 26, col: 'violet', at: 1 }), say(560, 265, '$|\\psi\\rangle=\\dfrac{3|1\\rangle+2|2\\rangle}{\\sqrt{13}}$', { px: 26, col: 'gold', at: 2 }), say(560, 365, '$P_+=\\dfrac{(3+2)^2}{26}=\\dfrac{25}{26}$', { px: 26, col: 'violet', at: 4 }), say(560, 455, 'afterwards: $P_1=P_2=\\frac12$', { px: 23, at: 6 }) ]; })() },
        { k: 'calc', h: 'A system with two energies', q: '$|\\psi\\rangle=\\dfrac{3|1\\rangle+2i|2\\rangle}{\\sqrt{13}}$, with $E_1=1$ eV and $E_2=4$ eV. Find the chances, the mean energy and its spread. Then find the chance of the answer $|+\\rangle$.', qn: 'A state is three times one plus two i times two, over root thirteen. The energies are one and four electronvolts. Find the chances, the mean energy and its spread. Then find the chance of the answer plus.',
          fig: [arr(590, 290, 925, 290, 'dim', { w: 2 }), say(925, 318, '$E$ / eV', { al: 'r', col: 'dim', px: 17 }), seg(660, 290, 660, 290 - 150 * 9 / 13, 'blue', { w: 22, step: 0 }), seg(840, 290, 840, 290 - 150 * 4 / 13, 'rose', { w: 22, step: 0 }), say(660, 318, '$1$', { al: 'c', col: 'blue' }), say(840, 318, '$4$', { al: 'c', col: 'rose' }), say(660, 150, '$\\frac{9}{13}$', { al: 'c', px: 23, col: 'blue', step: 0 }), say(840, 204, '$\\frac{4}{13}$', { al: 'c', px: 23, col: 'rose', step: 0 }),
            dash(715.4, 290, 715.4, 130, 'gold', { step: 1 }), say(722, 128, '$1.92$', { col: 'gold', px: 21, step: 1 }), { t: 'brace', x1: 632.3, y1: 345, x2: 798.5, y2: 345, col: 'gold', step: 2 }, say(725, 368, '$\\pm1.38$', { al: 'c', col: 'gold', step: 2 }),
            arr(640, 500, 760, 500, 'blue', { step: 3, w: 4 }), arr(760, 500, 760, 420, 'rose', { step: 3, w: 4 }), arr(640, 500, 760, 420, 'gold', { step: 3, w: 4 }), say(700, 520, '$3$', { al: 'c', col: 'blue', step: 3 }), say(772, 462, '$2i$', { col: 'rose', step: 3 }), say(690, 440, '$\\sqrt{13}$', { al: 'r', col: 'gold', step: 3 }) ],
          steps: [
            { s: '$P_1=\\frac{9}{13},\\quad P_2=\\frac{|2i|^2}{13}=\\frac{4}{13}$', why: 'the size of $2i$ is $2$', n: 'Square the sizes. Nine thirteenths and four thirteenths. The i makes no difference here.' },
            { s: '$\\langle E\\rangle=\\frac{9\\cdot1+4\\cdot4}{13}=1.92$ eV', why: 'weigh each energy by its chance', n: 'Weigh each energy by its chance. The mean is one point nine two.' },
            { s: '$\\Delta E=\\sqrt{\\frac{9+64}{13}-1.92^2}=1.38$ eV', why: 'mean of the squares minus square of the mean', n: 'The spread: mean of the squares, minus square of the mean, and the root. One point three eight.' },
            { s: '$P_+=\\frac{|3+2i|^2}{26}=\\frac{13}{26}=\\frac12$', why: 'with a plain $2$ it was $\\frac{25}{26}$', n: 'Now plus. Add three and two i: they stand at right angles. Thirteen over twenty six, a half. Without the i it was twenty five over twenty six. So the i does matter, for another question.' } ] },
        { k: 'tip', warn: true, h: 'The mean is not an answer', wrong: 'Measure this energy, and you get about $1.92$ eV.', strikeAt: 2, pAt: 3, p: 'One measurement gives $1$ eV or $4$ eV, nothing else. Only the average over many equal systems is $1.92$ eV.',
          n: 'A slip to avoid. The mean is one point nine two, so you measure about that? No. You get one, or you get four. The mean belongs to a crowd, not to one system.' },
      ] },

      { t: 'Order matters', sub: 'One small rule, and everything that follows from it', s: [
        { k: 'draw', h: 'The same two steps, in two orders',
          n: 'Take two simple operators. One keeps only the part along direction one. The other keeps only the part along plus. On the left, first one, then plus. On the right, first plus, then one. Same arrow, same two steps, and we end at two different places. Operators like these do not commute.',
          items: [...axes2(O1, 0), ...axes2(O2, 0), dash(...P(O1, 1, TH), ...P(O1, ca, 0), 'blue', { at: 3 }), arr(O1.x, O1.y, ...P(O1, ca, 0), 'blue', { w: 6, at: 3.2 }), dash(...P(O1, ca, 0), ...P(O1, ca * R2, 45 * D), 'violet', { at: 3.6 }), arr(O1.x, O1.y, ...P(O1, ca * R2, 45 * D), 'violet', { w: 7, at: 3.8 }),
            dash(...P(O2, 1, TH), ...P(O2, Math.cos(45 * D - TH), 45 * D), 'violet', { at: 4 }), arr(O2.x, O2.y, ...P(O2, Math.cos(45 * D - TH), 45 * D), 'violet', { w: 6, at: 4.2 }), dash(...P(O2, Math.cos(45 * D - TH), 45 * D), ...P(O2, Math.cos(45 * D - TH) * R2, 0), 'blue', { at: 4.6 }), arr(O2.x, O2.y, ...P(O2, Math.cos(45 * D - TH) * R2, 0), 'blue', { w: 7, at: 4.8 }),
            say(70, 128, 'first 1, then $+$', { px: 22, at: 3 }), say(540, 128, 'first $+$, then 1', { px: 22, at: 4 }), say(480, 516, '$\\hat A\\hat B\\neq\\hat B\\hat A$', { al: 'c', px: 26, col: 'gold', at: 6 }) ] },
        { k: 'eq', h: 'The most important pair: place and momentum', at: [2, 3, 4], box: 2,
          lines: ['\\hat x\\,\\hat p\\,\\psi=-i\\hbar\\,x\\,\\psi\'', '\\hat p\\,\\hat x\\,\\psi=-i\\hbar\\,(x\\psi)\'=-i\\hbar\\,\\psi-i\\hbar\\,x\\,\\psi\'', '[\\hat x,\\hat p]=\\hat x\\hat p-\\hat p\\hat x=i\\hbar'],
          note: '$\\hat p=-i\\hbar\\frac{d}{dx}$. Always let operators act on some $\\psi$, or you lose a term.',
          n: 'For a particle the two questions are: where, and with what momentum? The momentum operator is minus i h bar times the slope. First the slope, then times x. In the other order the slope acts on x as well, and the product rule gives one term more. Subtract, and only that term is left: i h bar.' },
        { k: 'eq', h: 'Out of it falls the uncertainty relation', at: [1, 2, 4], box: 2,
          lines: ['\\Delta A\\,\\Delta B=\\|f\\|\\,\\|g\\|\\;\\ge\\;|\\langle f|g\\rangle|', '|\\langle f|g\\rangle|\\;\\ge\\;|\\text{its imaginary part}|=\\tfrac12\\left|\\langle[\\hat A,\\hat B]\\rangle\\right|', '\\Delta x\\,\\Delta p\\;\\ge\\;\\frac{\\hbar}{2}'],
          note: '$|f\\rangle=(\\hat A-\\langle A\\rangle)|\\psi\\rangle$ and $|g\\rangle=(\\hat B-\\langle B\\rangle)|\\psi\\rangle$.',
          n: 'One short step to something famous. Each spread is the length of an arrow, and two lengths multiplied are at least as big as their overlap. The overlap is a complex number, at least as big as its imaginary part. That part is half the commutator. So for x and p: h bar over two.' },
        { k: 'calc', h: 'Look, or don’t look', q: 'A system is in $|1\\rangle$. At the end you ask “1 or 2?”. What is the chance of finding 2 (a) if somebody asks “$+$ or $-$?” in between, (b) if nobody does?', qn: 'A system is in state one. At the end you ask: one or two? What is the chance of finding two, if somebody asks plus or minus in between? And what if nobody does?',
          fig: [{ t: 'boxes', list: [{ x: 620, y: 290, w: 76, h: 62, s: '1', col: 'blue', px: 24 }, { x: 750, y: 190, w: 76, h: 62, s: '+', col: 'violet', px: 26 }, { x: 750, y: 390, w: 76, h: 62, s: '−', col: 'lime', px: 26 }, { x: 880, y: 290, w: 76, h: 62, s: '2', col: 'rose', px: 24 }], links: [{ a: 0, b: 1, col: 'violet', w: 3 }, { a: 1, b: 3, col: 'violet', w: 3 }, { a: 0, b: 2, col: 'lime', w: 3 }, { a: 2, b: 3, col: 'lime', w: 3 }] },
            say(668, 218, '$\\frac{1}{\\sqrt2}$', { al: 'r', px: 23, col: 'violet', step: 0 }), say(832, 218, '$\\frac{1}{\\sqrt2}$', { px: 23, col: 'violet', step: 0 }), say(668, 366, '$\\frac{1}{\\sqrt2}$', { al: 'r', px: 23, col: 'lime', step: 0 }), say(832, 366, '$-\\frac{1}{\\sqrt2}$', { px: 23, col: 'lime', step: 0 }), say(750, 244, '$+\\frac12$', { al: 'c', px: 24, col: 'violet', step: 2 }), say(750, 334, '$-\\frac12$', { al: 'c', px: 24, col: 'lime', step: 2 }) ],
          steps: [
            { s: 'Four amplitudes, each $\\pm\\frac{1}{\\sqrt2}$', why: '$|-\\rangle=\\frac{1}{\\sqrt2}(|1\\rangle-|2\\rangle)$: one minus sign', n: 'There are two ways from one to two: through plus, and through minus. Each step has amplitude one over root two, and one of them has a minus sign.' },
            { s: '(a) $\\frac12\\cdot\\frac12+\\frac12\\cdot\\frac12=\\frac12$', why: 'somebody knows the way: add chances', n: 'If somebody looks, the system really went one way. Square first, then add the chances. A half.' },
            { s: '(b) $\\left|\\frac12-\\frac12\\right|^2=0$', why: 'nobody knows the way: add amplitudes, then square', n: 'If nobody looks, add the amplitudes first. A half minus a half is nought. You never find two. Of course not: nothing happened to it.' } ] },
        { k: 'q', q: 'A system is in an eigenstate of $\\hat A$, and $[\\hat A,\\hat B]\\neq0$. Measure $\\hat B$, and then $\\hat A$ again. In general, the second $\\hat A$ result', qn: 'A system is in an eigenstate of A, and A does not commute with B. You measure B, and then A again. What can you say, in general, about the new result for A?',
          o: ['is the same as before', 'can be any result with some chance', 'is the mean value of $\\hat A$', 'does not exist'], c: 1, a: 'Any result, each with its chance',
          w: ['Measuring $\\hat B$ puts the arrow on an axis of $\\hat B$', 'Seen from $\\hat A$, that is a mixture again', '“The same” is right only if nothing was asked in between, or if they commute', 'A mean value is not a result'],
          an: 'Any result, each with its chance. Measuring B puts the arrow on an axis of B, and seen from A that is a mixture.' },
      ] },

      { t: 'States with a clock inside', sub: 'Why some things move and others never do', s: [
        { k: 'draw', h: 'Every energy turns its own hand',
          n: 'How does a state change while nobody asks? Write it in states of fixed energy. Each part turns like the hand of a clock, and more energy turns faster. On the left is a single energy. The hand turns, but its length stays, so no chance ever changes. On the right are two energies, tip to tail. They turn against each other, and the gold sum grows and shrinks. That is all motion is.',
          items: [
            say(480, 116, 'each part turns as $e^{-iE_nt/\\hbar}$', { al: 'c', px: 25, col: 'gold', at: 2 }),
            { t: 'circle', x: 210, y: 315, r: 120, col: 'dim', w: 1.6, at: 3 }, arr(210, 315, '210+120*cos(1.1*t)', '315+120*sin(1.1*t)', 'blue', { w: 6, at: 3, dur: .1 }), say(210, 480, 'one energy: nothing to see', { al: 'c', px: 21, col: 'blue', at: 4 }),
            { t: 'circle', x: 680, y: 315, r: 150, col: 'dim', w: 1.6, dash: [5, 7], at: 5 }, arr(680, 315, '680+75*cos(0.7*t)', '315+75*sin(0.7*t)', 'blue', { w: 5, at: 5, dur: .1 }), arr('680+75*cos(0.7*t)', '315+75*sin(0.7*t)', '680+75*cos(0.7*t)+75*cos(1.5*t)', '315+75*sin(0.7*t)+75*sin(1.5*t)', 'rose', { w: 5, at: 5, dur: .1 }), arr(680, 315, '680+75*cos(0.7*t)+75*cos(1.5*t)', '315+75*sin(0.7*t)+75*sin(1.5*t)', 'gold', { w: 4, at: 5, dur: .1 }), say(680, 500, 'two energies: the sum swings', { al: 'c', px: 21, col: 'gold', at: 6 }) ] },
        { k: 'eq', h: 'Ammonia, in four lines', at: [2, 3, 4, 5], box: 2,
          lines: ['|L\\rangle=\\tfrac{1}{\\sqrt2}\\left(|a\\rangle+|b\\rangle\\right)\\qquad E_b-E_a=\\Delta E=9.8\\times10^{-5}\\text{ eV}', '|\\psi(t)\\rangle\\;\\propto\\;\\tfrac{1}{\\sqrt2}\\left(|a\\rangle+e^{-i\\Delta E\\,t/\\hbar}|b\\rangle\\right)', 'P_L=\\cos^2\\frac{\\Delta E\\,t}{2\\hbar},\\qquad P_R=\\sin^2\\frac{\\Delta E\\,t}{2\\hbar}', '\\nu=\\frac{\\Delta E}{h}=23.7\\text{ GHz}'],
          n: 'Back to ammonia. Nitrogen on the left is not a state of fixed energy. It is an equal mixture of two, with a tiny gap between them. Let both hands turn. The chance of left becomes a cosine squared, and only the gap is in it. One full swing per h over the gap: twenty three point seven gigahertz.' },
        { k: 'draw', h: 'Through the hill, not over it',
          n: 'So watch the chances. They start in the left hollow, drain away, and turn up on the right. A quarter of the way through, it is half and half. On the hill itself there is next to nothing, at any moment. Nothing climbs. Two standing waves drift out of step. In nineteen fifty four, this swing drove the first maser.',
          items: [
            curve(WB, x => hill(x), -1.5, 1.5, 'dim', { w: 4, at: 0 }), ...bars.map(b => Object.assign({ at: 1, dur: .1 }, b)), seg(70, 470, 450, 470, 'dim', { w: 8, at: 0 }), say(WB.X(-1), 498, 'left', { al: 'c', col: 'blue', px: 22, at: 1 }), say(WB.X(1), 498, 'right', { al: 'c', col: 'rose', px: 22, at: 1 }),
            PB.ax({ fns: [{ f: 'cos(x/2)^2', col: 'blue' }, { f: 'sin(x/2)^2', col: 'rose' }], xt: [[PI, '½ T'], [2 * PI, 'T']], yt: [[.5, '½'], [1, '1']], trace: { f: 0, x: '0.9*t-6.283*floor(0.9*t/6.283)' }, at: 1, dur: .1 }), say(PB.X(6.6), PB.Y(0) + 46, 'time: $T=42$ ps', { al: 'r', px: 19, col: 'dim', at: 1 }), say(PB.X(0) + 12, 122, 'chance', { px: 19, col: 'dim', at: 1 }), dot(PB.X(PI / 2), PB.Y(.5), 'gold', { at: 2 }) ] },
        { k: 'q', q: 'Two levels lie $1.0$ meV apart. An equal mixture of them swings with the frequency ($h=4.14\\times10^{-15}$ eV s)', qn: 'Two levels are one milli electronvolt apart. With what frequency does an equal mixture of them swing? The value of h is on the board.',
          o: ['$121$ GHz', '$242$ GHz', '$1520$ GHz', 'it does not swing'], c: 1, a: '$\\nu=\\dfrac{\\Delta E}{h}=\\dfrac{1.0\\times10^{-3}}{4.14\\times10^{-15}}=242$ GHz',
          w: ['Only the difference of the energies counts', '$121$ halves it, because of the $\\frac12$ in $\\cos\\frac{\\Delta E\\,t}{2\\hbar}$; but the square doubles the rate again', '$1520$ is $\\omega=2\\pi\\nu$', 'It stands still only with a single energy'],
          an: 'Two hundred and forty two gigahertz: the gap over h. Half of that forgets that squaring a cosine doubles its rate. The big one is the angular frequency.' },
      ] },

      { t: 'A ladder instead of an equation', sub: 'The oscillator, with algebra only', s: [
        { k: 'draw', h: 'Two operators that climb',
          n: 'Anything in a hollow that shakes is an oscillator: an atom in a crystal, a molecule, light in a box. Dirac built two operators from x and p. One lifts a state by one rung, h bar omega. The other takes it down by one. But energy is made of squares, never below nought. So there is a lowest rung, and a step down from there gives nothing at all.',
          items: [
            curve(OB, par, -3.2, 3.2, 'dim', { w: 4, at: 0 }), ...[0, 1, 2, 3, 4].map(n => rung(OB, n, { at: 2 + n * .15 })), ...[0, 1, 2, 3].map(n => arr(OB.X(.55), OB.Y(n + .5) - 2, OB.X(.55), OB.Y(n + 1.5) + 4, 'lime', { at: 2 + n * .2 })), ...[3, 2, 1, 0].map((n, i) => arr(OB.X(-.55), OB.Y(n + 1.5) + 2, OB.X(-.55), OB.Y(n + .5) - 4, 'rose', { at: 3 + i * .2 })),
            dot(OB.X(0), `${OB.Y(.5).toFixed(1)}-${OB.ky.toFixed(2)}*floor(4.999*abs(sin(0.5*t)))`, 'gold', { r: 11, at: 3.9 }),
            say(560, 138, '$\\hat a^\\dagger$ up, $\\;\\hat a$ down', { px: 27, at: 1 }), say(560, 218, '$=\\sqrt{\\dfrac{m\\omega}{2\\hbar}}\\left(\\hat x\\mp\\dfrac{i\\hat p}{m\\omega}\\right)$', { px: 24, col: 'dim', at: 1.4 }), say(560, 300, 'each step: $\\hbar\\omega$', { px: 25, col: 'lime', at: 2.5 }), say(560, 380, '$\\hat H=\\dfrac{\\hat p^2}{2m}+\\dfrac{m\\omega^2\\hat x^2}{2}\\ge0$', { px: 24, col: 'blue', at: 4 }), say(560, 465, '$\\hat a\\,|0\\rangle=0$', { px: 30, col: 'rose', at: 5 }) ] },
        { k: 'eq', h: 'Why it is a ladder', at: [1, 2, 3, 4], box: 3,
          lines: ['\\hat a^\\dagger\\hat a=\\frac{\\hat H}{\\hbar\\omega}+\\frac{i}{2\\hbar}[\\hat x,\\hat p]=\\frac{\\hat H}{\\hbar\\omega}-\\frac12', '[\\hat a,\\hat a^\\dagger]=1,\\qquad [\\hat H,\\hat a^\\dagger]=\\hbar\\omega\\,\\hat a^\\dagger', '\\hat H\\,\\hat a^\\dagger|E\\rangle=\\hat a^\\dagger\\hat H|E\\rangle+\\hbar\\omega\\,\\hat a^\\dagger|E\\rangle=(E+\\hbar\\omega)\\,\\hat a^\\dagger|E\\rangle', 'E_n=\\left(n+\\tfrac12\\right)\\hbar\\omega,\\qquad n=0,1,2,\\dots'],
          n: 'Here is the proof. Multiply down and up, and you get the energy back, less a half. That half is the commutator of x and p. Now move the energy past the step up, and it picks up one h bar omega. On the lowest rung, down then up gives nought, so its energy is one half.' },
        { k: 'draw', h: 'It cannot lie still',
          n: 'Here are the rungs, with their waves. The lowest is a single hump, and its energy is a half, not nought. Lying still at the bottom would fix place and momentum at once. That is why helium never freezes at normal pressure. Its atoms are light and hold each other weakly, and this last trembling keeps them loose.',
          items: [
            curve(QB, par, -3, 3, 'dim', { w: 3.4, at: 0 }), ...[0, 1, 2, 3].flatMap(n => [dash(QB.X(-3.5), QB.Y(n + .5), QB.X(3.5), QB.Y(n + .5), 'blue', { w: 1.6, at: n ? .3 : 0 }), curve(QB, x => n + .5 + .62 * PSI[n](x), -3.5, 3.5, n ? 'blue' : 'gold', { w: n ? 3 : 4.6, at: n ? .3 + n * .15 : 1 }), say(600, QB.Y(n + .5), `$${['\\frac12', '\\frac32', '\\frac52', '\\frac72'][n]}\\,\\hbar\\omega$`, { px: n ? 22 : 27, col: n ? 'blue' : 'gold', at: n ? .3 + n * .15 : 1 })]),
            say(725, 190, '$\\Delta x\\,\\Delta p=\\dfrac{\\hbar}{2}$', { px: 26, col: 'gold', at: 2 }), say(715, 245, 'in the lowest state:', { px: 19, col: 'dim', at: 2 }), say(715, 272, 'as sharp as it gets', { px: 19, col: 'dim', at: 2 }), ...[0, 1, 2, 3, 4, 5].map(i => { const x = 745 + (i % 3) * 68, y = 385 + Math.floor(i / 3) * 68; return dot(`${x}+9*sin(${(5.1 + i * .7).toFixed(1)}*t+${i})`, `${y}+9*cos(${(6.3 - i * .5).toFixed(1)}*t+${2 * i})`, 'gold2', { r: 15, at: 3 }); }), say(812, 510, 'helium, at the coldest', { al: 'c', px: 19, col: 'dim', at: 3 }) ] },
        { k: 'q', q: 'A hydrogen atom shakes against a very heavy partner. Swap it for deuterium, twice the mass, with the same bond. The zero point energy', qn: 'A hydrogen atom shakes against a very heavy partner. Swap it for deuterium, with twice the mass and the same bond. What happens to the zero point energy?',
          o: ['stays the same', 'halves', 'falls by a factor $\\sqrt2$', 'grows by a factor $\\sqrt2$'], c: 2, a: '$\\frac12\\hbar\\omega$ with $\\omega=\\sqrt{k/m}$: smaller by $\\sqrt2$',
          w: ['Same bond: the same $k$', 'Twice the mass: $\\omega$ falls by $\\sqrt2$, and so does $\\frac12\\hbar\\omega$', 'Halving forgets the root', 'So bonds with deuterium are a little harder to break'],
          an: 'It falls by root two. The bond, so the spring constant, is the same, and omega is the root of k over m. Halving forgets the root. So bonds with deuterium are harder to break.' },
      ] },

      { t: 'Using the rungs', sub: 'Molecules, light, and the energy of nothing', s: [
        { k: 'draw', h: 'Which jumps give light?',
          n: 'How big is a step? Going up from rung n multiplies by the root of n plus one, and going down by the root of n. Now the trick. Position is a step up plus a step down. Light takes hold of position, so it moves a state by one rung, never two. And since all the gaps are equal, every jump has the same colour: one single line.',
          items: (() => { const Y = n => 480 - n * 82; return [
            ...[0, 1, 2, 3, 4].flatMap(n => [seg(90, Y(n), 450, Y(n), 'blue', { w: 3.4, at: 0 }), say(74, Y(n), `$${n}$`, { al: 'r', px: 22, col: 'blue', at: 0 })]), ...[0, 1, 2, 3].flatMap(n => [arr(150, Y(n) - 3, 150, Y(n + 1) + 4, 'lime', { at: 1 }), say(162, (Y(n) + Y(n + 1)) / 2, `$\\sqrt{${n + 1}}$`, { px: 20, col: 'lime', at: 1 }), arr(250, Y(n + 1) + 3, 250, Y(n) - 4, 'rose', { at: 1.5 }), say(262, (Y(n) + Y(n + 1)) / 2, `$\\sqrt{${n + 1}}$`, { px: 20, col: 'rose', at: 1.5 })]),
            arr(380, Y(1) - 3, 380, Y(3) + 4, 'dim', { at: 4.6, w: 3 }), { t: 'strike', x1: 358, y1: Y(2) - 22, x2: 402, y2: Y(2) + 22, at: 4.8 }, { t: 'strike', x1: 402, y1: Y(2) - 22, x2: 358, y2: Y(2) + 22, at: 4.8 },
            say(530, 160, '$\\hat a^\\dagger|n\\rangle=\\sqrt{n+1}\\,|n+1\\rangle$', { px: 25, col: 'lime', at: 1 }), say(530, 212, '$\\hat a\\,|n\\rangle=\\sqrt{n}\\,|n-1\\rangle$', { px: 25, col: 'rose', at: 1.5 }), say(530, 300, '$\\hat x=\\sqrt{\\dfrac{\\hbar}{2m\\omega}}\\left(\\hat a+\\hat a^\\dagger\\right)$', { px: 26, col: 'gold', at: 3 }), say(530, 385, 'light: $n\\to n\\pm1$ only', { px: 25, at: 4 }), ...wave(540, 880, 455, 7, 20, 5, 'gold', { at: 5, dur: .2 }), say(710, 502, 'one line, at $\\hbar\\omega$', { al: 'c', px: 21, col: 'gold', at: 5 }) ]; })() },
        { k: 'q', q: 'What is $\\langle2|(\\hat a+\\hat a^\\dagger)^2|2\\rangle$?', qn: 'Take rung two. What is the mean of up plus down, squared?',
          o: ['$0$', '$2$', '$4$', '$5$'], c: 3, a: '$\\langle2|\\hat a\\hat a^\\dagger+\\hat a^\\dagger\\hat a|2\\rangle=3+2=5$',
          w: ['$\\hat a\\hat a$ and $\\hat a^\\dagger\\hat a^\\dagger$ end on another rung: $0$', 'Up then down: $(\\sqrt3)^2=3$. Down then up: $(\\sqrt2)^2=2$', '$4$ takes $\\hat a\\hat a^\\dagger=\\hat a^\\dagger\\hat a$, but they differ by $1$'],
          an: 'Five. Up twice or down twice ends on another rung. Up then down gives three, down then up gives two. Four forgets that the two orders differ by one.' },
        { k: 'calc', h: 'How much does a molecule shake?', q: 'Carbon monoxide absorbs infrared light of $4.67\\ \\mu$m. Its reduced mass is $1.14\\times10^{-26}$ kg. How stiff is the bond, and how far does it shake at absolute zero?', qn: 'Carbon monoxide absorbs infrared light of four point six seven micrometres. Its reduced mass is one point one four times ten to the minus twenty six kilograms. How stiff is the bond? And how far does the molecule shake at absolute zero?',
          fig: [...spring, dot(CX, 250, 'dim', { r: 32 }), dot(OX, 250, 'rose', { r: 36 }), say(632, 320, 'C', { al: 'c', px: 24, col: 'dim' }), say(868, 320, 'O', { al: 'c', px: 24, col: 'rose' }), say(750, 205, '$k=1850$ N/m', { al: 'c', px: 21, col: 'gold', step: 1 }), { t: 'brace', x1: 632, y1: 380, x2: 868, y2: 380, step: 3 }, say(750, 406, 'bond: $113$ pm', { al: 'c', col: 'dim', step: 3 }), say(750, 150, '$\\Delta x=3.4$ pm', { al: 'c', px: 23, col: 'gold', step: 3 }) ],
          steps: [
            { s: '$\\omega=\\dfrac{2\\pi c}{\\lambda}=4.03\\times10^{14}\\text{ s}^{-1}$', why: 'the line sits at the rung distance', n: 'The line gives us the distance of the rungs. So omega is two pi c over lambda: four times ten to the fourteen per second.' },
            { s: '$k=\\mu\\omega^2=1850$ N/m', why: '$\\omega=\\sqrt{k/\\mu}$', n: 'The spring constant is the mass times omega squared. Eighteen hundred and fifty newtons per metre, like a good steel spring.' },
            { s: '$\\langle x^2\\rangle=\\dfrac{\\hbar}{2\\mu\\omega}\\langle0|(\\hat a+\\hat a^\\dagger)^2|0\\rangle=\\dfrac{\\hbar}{2\\mu\\omega}$', why: 'only up, then down leads back to $|0\\rangle$', n: 'Now square up plus down. Only up and then down leads back to the lowest rung, and it gives exactly one. No integral.' },
            { s: '$\\Delta x=\\sqrt{\\dfrac{\\hbar}{2\\mu\\omega}}=3.4$ pm', why: '$3\\%$ of the bond', n: 'Three point four picometres, three percent of the bond. Even at absolute zero, it never holds still.' } ] },
        { k: 'draw', h: 'A state that swings like a pendulum',
          n: 'None of those rungs moves. Each has a single energy. So what about a real pendulum? Mix many rungs in the right way, and a hump swings to and fro and keeps its shape: a coherent state. Laser light is one. Ask it how many photons it has, and you get a different number each time, spread like this.',
          items: [
            curve(SB, x => x * x / 2, -4.4, 4.4, 'dim', { w: 3.4, at: 0 }), ...swing.map(q => Object.assign({ at: 3, dur: .1 }, q)), seg(SB.X(-4.6), SB.Y(4.5), SB.X(4.6), SB.Y(4.5), 'gold', { w: 7, at: 3 }), say(300, 510, '$\\hat a|\\alpha\\rangle=\\alpha|\\alpha\\rangle$', { al: 'c', px: 25, col: 'gold', at: 3.5 }),
            { t: 'chart', x: 590, y: 190, w: 330, h: 240, vals: [.018, .073, .147, .195, .195, .156, .104, .060, .030], labels: ['0', '1', '2', '3', '4', '5', '6', '7', '8'], col: 'gold', show: false, max: .2, at: 5 }, say(755, 478, 'number of photons, mean $4$', { al: 'c', px: 20, col: 'dim', at: 5 }), say(596, 160, 'chance', { px: 20, col: 'dim', at: 5 }) ] },
        { k: 'draw', h: 'Empty space pushes',
          n: 'Every wave of light in a box is an oscillator, and its rung counts the photons. With no photons, each wave still has its half. Hold two metal plates close together, and only waves that fit are allowed between them. Outside, every wave is. So the plates are pushed together, by nothing. Hendrik Casimir saw it in nineteen forty eight. It has been measured.',
          items: [
            seg(390, 120, 390, 428, 'ink', { w: 9, at: 2 }), seg(570, 120, 570, 428, 'ink', { w: 9, at: 2 }), ...[1, 2, 3].flatMap((n, i) => wave(396, 564, 175 + i * 100, n, 26, 2 + n, 'gold', { at: 2.4, dur: .2 })),
            ...[[1, 165], [2, 240], [3, 315], [5, 390]].flatMap(([n, y]) => [...wave(60, 320, y, n, 22, 1.5 + n * .6, 'dim', { at: 3, dur: .2 }), ...wave(640, 900, y, n, 22, 1.5 + n * .6, 'dim', { at: 3, dur: .2 })]), arr(322, 280, 380, 280, 'rose', { w: 7, hs: 26, at: 4 }), arr(638, 280, 580, 280, 'rose', { w: 7, hs: 26, at: 4 }),
            say(480, 496, '$\\dfrac{F}{A}=\\dfrac{\\pi^2\\hbar c}{240\\,d^4}$', { al: 'c', px: 26, col: 'gold', at: 5 }), say(620, 496, 'at $10$ nm: $1.3$ bar', { px: 20, at: 5.5 }), say(190, 440, 'outside: all waves', { al: 'c', px: 19, col: 'dim', at: 3 }) ] },
        { k: 'tip', more: true, h: 'The worst prediction in physics', p: 'Add up $\\frac12\\hbar\\omega$ for every wave in empty space, stop at the smallest length we trust, and weigh the result. It is too heavy by about $120$ powers of ten. Nobody knows why.',
          n: 'And how much should empty space weigh? We get it wrong by about a hundred and twenty powers of ten. Nobody knows why. There is work left.' },
      ] },

      { t: 'All of it at once', sub: 'One question that needs every rule', s: [
        { k: 'xq', ctx: 'An oscillator with $\\omega=5.0\\times10^{14}\\text{ s}^{-1}$ and mass $1.6\\times10^{-27}$ kg starts in $|\\psi(0)\\rangle=\\frac{1}{\\sqrt2}\\left(|0\\rangle+|1\\rangle\\right)$. ($\\hbar=1.055\\times10^{-34}$ J s $=6.58\\times10^{-16}$ eV s)',
          ctxn: 'An oscillator starts in an equal mixture of its two lowest rungs. Omega and the mass are on the board.',
          parts: [
            { q: 'Find the mean energy in eV. Can a measurement give this value?', qn: 'Find the mean energy. Can a measurement give it?', m: 3,
              a: ['M1 $\\langle E\\rangle=\\frac12\\cdot\\frac12\\hbar\\omega+\\frac12\\cdot\\frac32\\hbar\\omega=\\hbar\\omega$', 'A1 $=0.33$ eV', 'B1 No: only $\\frac12\\hbar\\omega=0.16$ eV or $\\frac32\\hbar\\omega=0.49$ eV'],
              an: 'Half of one half plus half of three halves is one h bar omega, nought point three three electronvolts. No measurement gives that. You find one of the two rungs.' },
            { q: 'Show that $\\langle x\\rangle=\\sqrt{\\dfrac{\\hbar}{2m\\omega}}\\,\\cos\\omega t$.', qn: 'Show that the mean position goes like the cosine of omega t.', m: 4,
              a: ['M1 $|\\psi(t)\\rangle\\propto\\frac{1}{\\sqrt2}\\left(|0\\rangle+e^{-i\\omega t}|1\\rangle\\right)$', 'M1 $\\hat x=\\sqrt{\\frac{\\hbar}{2m\\omega}}(\\hat a+\\hat a^\\dagger)$: only $\\langle0|\\hat a|1\\rangle=\\langle1|\\hat a^\\dagger|0\\rangle=1$ survive', 'M1 $\\langle\\hat a+\\hat a^\\dagger\\rangle=\\frac12\\left(e^{-i\\omega t}+e^{i\\omega t}\\right)$', 'A1 $=\\cos\\omega t$'],
              w: 'No clock factor, no marks for the cosine.',
              an: 'Give rung one its clock. Write x as down plus up. Each links the two rungs once. The two clock factors add up to twice a cosine, and the half takes care of the two.' },
            { q: 'How far does $\\langle x\\rangle$ swing? And how far in the state $|1\\rangle$ alone?', qn: 'How far does it swing? And in rung one alone?', m: 2,
              a: ['B1 $\\sqrt{\\dfrac{1.055\\times10^{-34}}{2(1.6\\times10^{-27})(5.0\\times10^{14})}}=8.1$ pm', 'B1 Not at all: a single energy, and $\\langle1|\\hat a+\\hat a^\\dagger|1\\rangle=0$'],
              an: 'Eight point one picometres to each side. Rung one alone does not swing at all. One energy, one clock.' } ] },
        { k: 'sum', at: [0, 1, 2, 3, 4], p: ['$P(n)=|\\langle n|\\psi\\rangle|^2$; the bra flips every $i$', 'Ways nobody looked at: add amplitudes, then square', '$[\\hat x,\\hat p]=i\\hbar$, so $\\Delta x\\,\\Delta p\\ge\\frac{\\hbar}{2}$', 'Motion needs two energies: $\\nu=\\frac{\\Delta E}{h}$', '$E_n=(n+\\frac12)\\hbar\\omega$, and $\\hat x\\propto\\hat a+\\hat a^\\dagger$'],
          n: 'A state is an arrow, and its shadow squared is a chance. If nobody looked, add amplitudes before you square. Place and momentum do not commute, and that costs half an h bar. To move, you need two energies, and only their gap counts. And the oscillator is a ladder whose lowest rung still trembles.' },
      ] },
    ],
  });
})();
