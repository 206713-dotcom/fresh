// Quantum Mechanics, topic 3: Real systems. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: energies and what we keep gold, a push or a wall rose, the other state or the other kind blue, electrons lime, measured truth violet.
(function () {
  const PI = Math.PI, NONE = 'rgba(0,0,0,0)';
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, kx, ky, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.6 }, o);
  const dash = (x1, y1, x2, y2, col, o) => seg(x1, y1, x2, y2, col, Object.assign({ w: 2, dash: [7, 6] }, o));
  const arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3.2 }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  const rect = (x, y, w, h, col, o) => Object.assign({ t: 'rect', x, y, w, h, col }, o);
  const path = (pts, col, o) => Object.assign({ t: 'path', pts, col, w: 3 }, o);
  const list = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const saw = (T, p) => `((t+${p || 0})/${T}-floor((t+${p || 0})/${T}))`;
  const up = (a, d) => `((abs((t-${a})/${d})-abs((t-${a})/${d}-1)+1)/2)`;                     // 0 to 1 between a and a + d seconds
  const r1 = v => +v.toFixed(1), r3 = v => +v.toFixed(3);

  // a nucleus as a heap of protons (rose) and neutrons
  const heap = (x, y, n, s, at) => list(n, i => { const a = i * 2.4, r = s * Math.sqrt(i + 0.5); return dot(r1(x + r * Math.cos(a)), r1(y + r * Math.sin(a)), i % 5 < 2 ? 'rose' : 'dim', { r: 9, at, dur: 0.3 }); });
  const alpha = (x, y, o) => [[-7, -5], [7, -6], [-5, 7], [8, 6]].map(([a, b], i) => dot(`${x}+${a}`, `${y}+${b}`, i < 2 ? 'gold' : 'gold2', Object.assign({ r: 8 }, o)));

  // two levels, 0 and 1, with a coupling v that goes to and fro
  const lv = box(120, 130, 430, 330, [0, 1], [-1, 2]), V = '(0.45-0.45*cos(0.75*t))', EX = s => `(${lv.Y(0.5)}${s}${lv.ky}*sqrt(0.25+${V}^2))`;

  // a bump that slides along the floor of a box
  const BX = 130, BW = 440, sl = '(0.5+0.44*sin(0.8*t))', hump = (n, y) => path(list(91, i => [BX + BW * i / 90, y - 95 * Math.sin(n * PI * i / 90) ** 2]), n === 1 ? 'gold' : 'blue', { at: 0, w: 3.4 });
  const shift = (n, y, pos, o) => { const h = `95*sin(${n}*pi*${pos})^2`; return [dot(`${BX}+${BW}*${pos}`, `${y}-${h}`, 'rose', Object.assign({ r: 8, dur: 0.3 }, o)), seg(680, `${y - 20}-0.72*${h}`, 860, `${y - 20}-0.72*${h}`, n === 1 ? 'gold' : 'blue', Object.assign({ w: 5, dur: 0.3 }, o))]; };
  const bump = (pos, o) => [275, 475].map(y => seg(`${BX}+${BW}*${pos}`, y, `${BX}+${BW}*${pos}`, y - 30, 'rose', Object.assign({ w: 26, dur: 0.3 }, o)));

  // helium: one knob
  const he = box(560, 130, 320, 300, [1.1, 2.3], [0, 13]), ZK = '(1.6875+0.5*cos(0.95*t)*exp(-0.09*t))';

  // a wave over a hill: shorter and lower where it is fast, longer and taller where it is slow
  const N5 = 150, hs = x => 0.8 * Math.exp(-(((x - 480) / 125) ** 2)), wv = (() => { const P = []; let ph = 0; for (let i = 0; i <= N5; i++) { const x = 90 + 780 * i / N5, p = Math.sqrt(1 - hs(x)); P.push([x, ph, 32 / Math.sqrt(p)]); ph += 2 * PI / 66 * p * 780 / N5; } return P; })();
  const wave5 = o => list(N5, i => { const [a, p, A] = wv[i], [b, q, B] = wv[i + 1]; return seg(r1(a), `215-${r1(A)}*cos(${r3(p)}-2.4*t)`, r1(b), `215-${r1(B)}*cos(${r3(q)}-2.4*t)`, 'gold', Object.assign({ w: 3.2, dur: 0.3 }, o)); });

  // the electric wall of two nuclei, in MeV and femtometres
  const nu = box(110, 125, 740, 350, [0, 72], [-8, 32]), CU = 2 * 90 * 1.44, CP = 2 * 82 * 1.44, RU = 9.3, RP = 9.0;
  const wall = (C, R, col, o) => path([[nu.X(0), nu.Y(-6)], [nu.X(R), nu.Y(-6)], [nu.X(R), nu.Y(C / R)], ...list(100, i => { const r = R + (72 - R) * ((i + 1) / 100) ** 1.5; return [nu.X(r), nu.Y(C / r)]; })], col, o);
  const under = (C, R, E, col, o) => path([[nu.X(R), nu.Y(E)], ...list(61, i => { const r = R + (C / E - R) * i / 60; return [nu.X(r), nu.Y(C / r)]; })], NONE, Object.assign({ fill: col, close: true, dur: 0.6 }, o));
  const knock = (E, R, w, col, o) => dot(`${nu.X(R / 2)}+${r1(nu.kx * R / 2 - 10)}*sin(${w}*t)`, nu.Y(E), col, Object.assign({ r: 9 }, o));

  // two particles in a box: how likely each pair of places is (states 1 and 2)
  const S = (n, x) => Math.SQRT2 * Math.sin(n * PI * x), M = 20, both = (s, c) => { const P = list(M, i => list(M, j => { const a = (j + 0.5) / M, b = (M - i - 0.5) / M; return (S(1, a) * S(2, b) + s * S(2, a) * S(1, b)) ** 2 / 2; })); return P.map(r => r.map(v => `rgba(${c},${Math.min(1, Math.pow(v / 4.75, 0.75)).toFixed(3)})`)); };
  const blank = list(M, () => list(M, () => ''));

  // electrons in a box whose wall comes in
  const L9 = `(1-0.28*${up(0.4, 5)})`, sea = (L, o) => [seg(140, 470, `140+330*${L}`, 470, 'dim', Object.assign({ w: 4 }, o)), ...[1, 2, 3, 4].map(n => seg(140, `470-${10.5 * n * n}/${L}^2`, `140+330*${L}`, `470-${10.5 * n * n}/${L}^2`, 'gold', Object.assign({ w: 3 }, o))), seg(`140+330*${L}`, 470, `140+330*${L}`, 110, 'rose', Object.assign({ w: 7 }, o)), ...[1, 2, 3, 4].flatMap(n => [0.38, 0.62].map(f => dot(`140+${r1(330 * f)}*${L}`, `470-${10.5 * n * n}/${L}^2`, 'lime', Object.assign({ r: 9 }, o))))];

  // ten atoms come together (q from 0 to 1), and one level becomes a band
  const chain = (q, o) => [...list(10, i => dot(`320+${r1((i - 4.5) * 44)}*(1.4-0.6*${q})`, 165, 'blue', Object.assign({ r: 12 }, o))), ...list(10, i => ({ t: 'circle', x: `320+${r1((i - 4.5) * 44)}*(1.4-0.6*${q})`, y: 165, r: 22, col: 'rgba(228,238,178,.45)', w: 1.6, fill: 'rgba(228,238,178,.10)', ...o })), ...list(10, i => { const y = `365+(2+92*${q}^2)*${r3(Math.cos((i + 1) * PI / 11))}`; return seg(170, y, 470, y, 'gold', Object.assign({ w: 2.8 }, o)); })];

  // light that gets a companion at every atom
  const AT = [290, 480, 670], FREE = [6.5, 15.5, 17], amp = x => AT.reduce((e, a, i) => x > a ? `${e}+${r1(17 * (Math.sqrt(i + 2) - Math.sqrt(i + 1)))}*${up(FREE[i], 0.8)}` : e, '(17') + ')', light = list(150, i => { const x = 70 + i * 5.5, y = (u, w) => `215-${amp(w)}*cos(${r3(u * 2 * PI / 55)}-4*t)`; return seg(r1(x), y(x, x + 2), r1(x + 5.5), y(x + 5.5, x + 2), 'gold', { w: 3, at: 1, dur: 0.3 }); });

  BVL.add('qm-t3', {
    title: 'Real systems',
    intro: 'Almost nothing in nature can be solved exactly. Three ways to be nearly right, a clock that runs from 0.3 microseconds to 4.5 billion years, and then one sign that decides why floors hold, why glass is clear and how a laser works.',
    chapters: [
      { t: 'Two clocks', sub: 'Twice the energy, and a one with twenty three noughts', s: [
        { k: 'draw', h: 'Both of these are falling apart',
          n: 'Here is a nucleus of uranium. Now and then one spits out an alpha particle. Half of any lump is gone after four and a half billion years. This is polonium. It does exactly the same. Half is gone in nought point three millionths of a second. So it must have enormously more energy, right? It has twice as much. Twice the energy, and a clock ten to the twenty three times faster. What sort of law does that?',
          items: [
            ...heap(270, 270, 70, 9.6, 0), ...alpha('(270+55*sin(2.1*t))', '(270+38*sin(3.3*t))', { at: 0 }), say(270, 385, 'uranium-238', { al: 'c', px: 23, at: 0 }), say(270, 420, '$4.5$ billion years', { al: 'c', px: 23, col: 'gold', at: 2 }),
            ...heap(690, 270, 64, 9.6, 3), ...alpha(`(690+360*${saw(2.4)}*${up(0.5, 0.1)})`, `(270-70*${saw(2.4)})`, { at: 4 }), say(690, 385, 'polonium-212', { al: 'c', px: 23, at: 3 }), say(690, 420, '$0.3\\ \\mu$s', { al: 'c', px: 23, col: 'gold', at: 5 }),
            say(270, 458, 'alpha: $4.3$ MeV', { al: 'c', col: 'rose', at: 7 }), say(690, 458, 'alpha: $9.0$ MeV', { al: 'c', col: 'rose', at: 7 }), say(480, 508, 'energy $\\times\\,2$, time $\\div\\,10^{23}$', { al: 'c', px: 27, col: 'violet', at: 8 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3], p: ['Shift an energy level with a small push', 'Find helium’s energy by guessing', 'Work out how long uranium lasts', 'Say why floors hold, glass is clear and lasers need a pump'],
          n: 'First, a small push. Then, a guess that cannot go too low. Then the uranium. And then, what holds up the floor.' },
      ] },

      { t: 'A small push', sub: 'Start from something you can solve', s: [
        { k: 'draw', h: 'Ask the old state',
          n: 'Take a problem you have solved: a particle in a box. Now put a small bump on the floor. How far do the levels move? To first order, take the average of the bump, in the old state. So what counts is how often the particle is there. In the middle, state one is there a lot, and its level goes up. State two is never there, and does not notice. Slide the bump along, and they take turns.',
          items: [
            seg(BX, 275, BX + BW, 275, 'dim', { at: 0 }), seg(BX, 475, BX + BW, 475, 'dim', { at: 0 }), ...[[BX, 1], [BX + BW, 1]].flatMap(([x]) => [seg(x, 140, x, 275, 'dim', { at: 0 }), seg(x, 340, x, 475, 'dim', { at: 0 })]), hump(1, 275), hump(2, 475), say(BX - 14, 210, '$|\\psi_1|^2$', { al: 'r', col: 'gold', px: 22, at: 0 }), say(BX - 14, 410, '$|\\psi_2|^2$', { al: 'r', col: 'blue', px: 22, at: 0 }),
            ...bump('0.5', { at: 1, until: 7 }), ...bump(sl, { at: 7 }), dash(680, 255, 860, 255, 'dim', { at: 2 }), dash(680, 455, 860, 455, 'dim', { at: 2 }), say(770, 278, 'old level $1$', { al: 'c', px: 18, col: 'dim', at: 2 }), say(770, 478, 'old level $2$', { al: 'c', px: 18, col: 'dim', at: 2 }), ...shift(1, 275, '0.5', { at: 5, until: 7 }), ...shift(2, 475, '0.5', { at: 6, until: 7 }), ...shift(1, 275, sl, { at: 7 }), ...shift(2, 475, sl, { at: 7 }), say(345, 516, '$E^{(1)}=\\langle n|\\hat V|n\\rangle$', { al: 'c', px: 25, col: 'rose', at: 3 }) ] },
        { k: 'draw', h: 'Levels push each other away',
          n: 'Sometimes that average is nought, and the push still does something. Here are two levels, and a coupling v that mixes them. Turn it up and down, and watch. The lower one goes down, the upper one goes up, always. Second order says how far: v squared, over the gap. That is the dashed curve. Very good while v is small, and too eager when it is not.',
          items: [
            lv.ax({ at: 1, xt: [[0.5, '0.5'], [1, '1']], yt: [[1, '1'], [2, '2']] }), say(lv.X(1) + 20, lv.Y(0) - 20, 'coupling $v$', { al: 'r', px: 19, col: 'dim', at: 1 }), say(lv.X(0) + 14, 112, 'energy (gap $=1$)', { px: 19, col: 'dim', at: 1 }), lv.ax({ at: 2.2, acol: NONE, fns: [{ f: '0.5-sqrt(0.25+x^2)', col: 'gold', w: 4 }, { f: '0.5+sqrt(0.25+x^2)', col: 'blue', w: 4 }] }), lv.ax({ at: 5, acol: NONE, fns: [{ f: '-x^2', col: 'rose', dash: [8, 7] }, { f: '1+x^2', col: 'rose', dash: [8, 7] }] }),
            dot(`${lv.X(0)}+${lv.kx}*${V}`, EX('+'), 'gold', { r: 9, at: 2.2, dur: 0.3 }), dot(`${lv.X(0)}+${lv.kx}*${V}`, EX('-'), 'blue', { r: 9, at: 2.2, dur: 0.3 }), seg(650, EX('+'), 860, EX('+'), 'gold', { w: 5, at: 2.2, dur: 0.3 }), seg(650, EX('-'), 860, EX('-'), 'blue', { w: 5, at: 2.2, dur: 0.3 }), dash(650, lv.Y(0), 860, lv.Y(0), 'dim', { at: 1 }), dash(650, lv.Y(1), 860, lv.Y(1), 'dim', { at: 1 }), arr(755, lv.Y(0) - 4, 755, lv.Y(1) + 6, 'rose', { at: 1 }), say(770, lv.Y(0.5), '$v$', { col: 'rose', px: 24, at: 1 }), say(755, 490, '$\\Delta E=\\mp\\,v^2/\\text{gap}$', { al: 'c', px: 26, col: 'rose', at: 4 }) ] },
        { k: 'calc', h: 'How good is nearly?', q: 'Two levels, $0$ and $2.0$ eV. A push couples them with $v=0.50$ eV and does nothing else. Find the new lowest energy, nearly and exactly.', qn: 'Two levels, nought and two electronvolts. A push couples them with v equal to a half, and does nothing else. Find the new lowest energy, nearly and exactly.',
          fig: [seg(620, 380, 790, 380, 'gold', { w: 4 }), seg(620, 200, 790, 200, 'blue', { w: 4 }), say(805, 380, '$0$', { px: 22, col: 'gold' }), say(805, 200, '$2.0$ eV', { px: 22, col: 'blue' }), arr(705, 376, 705, 207, 'rose'), say(720, 290, '$v=0.50$ eV', { px: 22, col: 'rose' }), seg(620, 391, 790, 391, 'violet', { w: 4, step: 1 }), say(705, 420, '$-0.125$ eV', { al: 'c', px: 22, col: 'violet', step: 1 })],
          steps: [
            { s: '$E^{(1)}=\\langle1|\\hat V|1\\rangle=0$', why: 'it only couples, so its average is zero', n: 'First order is the average. This push only couples, so that is nought.' },
            { s: '$E^{(2)}=\\dfrac{v^2}{0-2.0}=\\dfrac{0.25}{-2.0}=-0.125$ eV', why: 'old energy minus the other one', n: 'Second order: v squared, over this energy minus the other one. Minus nought point one two five.' },
            { s: '$E=1-\\sqrt{1^2+0.50^2}=-0.118$ eV', why: 'eigenvalue of a $2\\times2$ matrix', n: 'Exactly, it is the eigenvalue of a two by two matrix: minus nought point one one eight. We are six percent off, with a push a quarter of the gap.' },
            { s: 'Equal levels: $\\dfrac{v^2}0$ fails. Exact: $E=\\pm v$', why: 'then mix the two first', n: 'But if the levels were equal, we would divide by nought. Then you must mix the two first, and they split by plus and minus v.' } ] },
        { k: 'q', q: 'You turn a magnet’s field up. Two levels approach, come to $4$ meV from each other, and part again. How strong is the coupling $v$ between them?', qn: 'You turn up a magnetic field. Two levels approach, come to four millielectronvolts from each other, and part again. How strong is the coupling?',
          o: ['$0$: they did not cross', '$2$ meV', '$4$ meV', '$16$ meV'], c: 1, a: '$E_\\pm=\\pm v$ at the crossing, so $2v=4$ meV', w: ['Without coupling they would cross', '$4$ meV is the distance, and that is $v$ up plus $v$ down', 'Squares belong to levels that are far apart'],
          fig: (() => { const b = box(600, 150, 300, 270, [-6, 6], [-7, 7]); return [b.ax({ acol: NONE, fns: [{ f: 'sqrt(x^2+4)', col: 'blue' }, { f: '-sqrt(x^2+4)', col: 'gold' }, { f: 'x', col: 'dim', dash: [6, 7], w: 1.6 }, { f: '-x', col: 'dim', dash: [6, 7], w: 1.6 }] }), { t: 'brace', x1: b.X(0), y1: b.Y(2), x2: b.X(0), y2: b.Y(-2), col: 'rose' }, say(b.X(0) + 30, b.Y(0), '$4$ meV', { col: 'rose', px: 21 }), say(b.X(0), 450, 'magnetic field', { al: 'c', col: 'dim', px: 19 }), say(600, 132, 'energy', { col: 'dim', px: 19 })]; })(),
          an: 'Two. Where they would have crossed, they split by plus v and minus v. The distance is two v. And that they did not cross is the proof that something couples them.' },
      ] },

      { t: 'A good guess', sub: 'With a knob on it', s: [
        { k: 'eq', h: 'You cannot guess too low', at: [2, 3, 3.5], box: 2,
          lines: ['|\\phi\\rangle=c_0|0\\rangle+c_1|1\\rangle+c_2|2\\rangle+\\dots', '\\langle\\phi|\\hat H|\\phi\\rangle=|c_0|^2E_0+|c_1|^2E_1+|c_2|^2E_2+\\dots', '\\langle\\phi|\\hat H|\\phi\\rangle\\ \\ge\\ E_0'], note: 'An average can never be below the smallest number in it.',
          n: 'What if the push is not small? Then guess. Any guess is some mixture of the true states, even if you do not know them. So its energy is an average of the true energies, and never below the smallest. So put a knob on your guess, and turn the energy down as far as it goes.' },
        { k: 'draw', h: 'Helium, with one knob',
          n: 'Helium has two electrons that repel each other, and nobody can solve it exactly. The guess: each sits in a hydrogen cloud, with a charge Z that we may choose. Turn Z up, and the cloud shrinks. Now look at the energy. It is lowest at one point six nine, not two: each electron hides a third of a proton from the other. That gives minus seventy seven point five electronvolts. Measured: minus seventy nine.',
          items: [
            { t: 'circle', x: 250, y: 290, r: `232/${ZK}`, col: NONE, fill: 'rgba(228,238,178,.10)', at: 1 }, { t: 'circle', x: 250, y: 290, r: `160/${ZK}`, col: NONE, fill: 'rgba(228,238,178,.14)', at: 1 }, { t: 'circle', x: 250, y: 290, r: `90/${ZK}`, col: 'rgba(228,238,178,.3)', w: 1.5, fill: 'rgba(228,238,178,.22)', at: 1 }, dot(244, 290, 'rose', { r: 8, at: 0 }), dot(257, 290, 'rose', { r: 8, at: 0 }), { t: 'mover', x: `250+150/${ZK}*cos(1.9*t)`, y: `290+118/${ZK}*sin(1.9*t)`, r: 7, col: 'lime', at: 0 }, { t: 'mover', x: `250+120/${ZK}*cos(-1.5*t+2.5)`, y: `290+155/${ZK}*sin(-1.5*t+2.5)`, r: 7, col: 'lime', at: 0 }, say(250, 480, 'helium: charge $2$, two electrons', { al: 'c', col: 'dim', at: 0 }),
            he.ax({ at: 3, xt: [[1.4, '1.4'], [1.6875, '1.69'], [2, '2.0']], yt: [[2.52, '−77.5'], [5, '−75'], [10, '−70']] }), he.ax({ at: 3, acol: NONE, fns: [{ f: '13.6*(2*x^2-6.75*x)+80', col: 'gold', w: 4 }] }), say(he.X(2.3), he.Y(0) + 48, 'the knob $Z$', { al: 'r', px: 19, col: 'dim', at: 3 }), say(he.X(1.1) + 14, 112, 'energy in eV', { px: 19, col: 'dim', at: 3 }), dot(`${he.X(1.1)}+${r1(he.kx)}*(${ZK}-1.1)`, `${he.Y(0)}-${r3(he.ky)}*(13.6*(2*${ZK}^2-6.75*${ZK})+80)`, 'gold2', { r: 9, at: 1, dur: 0.3 }), dash(he.X(1.6875), he.Y(0), he.X(1.6875), he.Y(2.54), 'gold', { at: 4 }), dash(he.X(1.1), he.Y(1), he.X(2.3), he.Y(1), 'violet', { at: 6 }), say(he.X(2.3) + 4, he.Y(1) - 16, 'measured $-79.0$', { al: 'r', px: 19, col: 'violet', at: 6 }), say(he.X(1.6875), 200, '$Z=\\dfrac{27}{16}$', { al: 'c', px: 25, col: 'gold', at: 4 }) ] },
        { k: 'calc', h: 'The same for lithium', q: 'Li$^+$ is a charge $3$ with two electrons. The same guess gives $E(Z)=\\left(2Z^2-12Z+\\tfrac54Z\\right)\\cdot13.6$ eV. Find the best $Z$ and the energy.', qn: 'A lithium ion has charge three, and two electrons. The same guess gives two Z squared for the motion, minus twelve Z for the pull, plus five quarters Z for the repulsion, times thirteen point six. Find the best Z, and the energy.',
          fig: [{ t: 'circle', x: 750, y: 280, r: 120, col: NONE, fill: 'rgba(228,238,178,.12)' }, { t: 'circle', x: 750, y: 280, r: 62, col: NONE, fill: 'rgba(228,238,178,.2)' }, ...[[-9, 4], [9, 4], [0, -10]].map(([a, b]) => dot(750 + a, 280 + b, 'rose', { r: 8 })), { t: 'mover', x: '750+88*cos(2.2*t)', y: '280+70*sin(2.2*t)', r: 7, col: 'lime' }, { t: 'mover', x: '750+70*cos(2.5-1.8*t)', y: '280+92*sin(2.5-1.8*t)', r: 7, col: 'lime' }, say(750, 435, 'Li$^+$', { al: 'c', px: 24 })],
          steps: [
            { s: '$4Z-\\tfrac{43}4=0\\ \\Rightarrow\\ Z=\\tfrac{43}{16}=2.69$', why: 'lowest point: slope zero', n: 'At the lowest point the slope is nought. So Z is forty three sixteenths: two point six nine.' },
            { s: '$E=-2Z^2\\cdot13.6=-196.5$ eV', why: 'put it back in', n: 'Put it back: minus one hundred and ninety six point five electronvolts.' },
            { s: 'Measured: $-198.1$ eV. And $3-2.69=\\tfrac5{16}$ again', why: 'the same hiding as in helium', n: 'Measured: minus one hundred and ninety eight point one. Under one percent off. And each electron hides five sixteenths of a proton, just as in helium.' } ] },
        { k: 'q', q: 'Three students guess states for helium (measured: $-79.0$ eV). Ann gets $-77.5$, Ben $-78.7$, Cem $-79.6$ eV. Whose guess do you trust most?', qn: 'Three students guess states for helium, measured at minus seventy nine point nought. Ann gets minus seventy seven point five, Ben minus seventy eight point seven, Cem minus seventy nine point six. Whose do you trust most?',
          o: ['Ann’s', 'Ben’s', 'Cem’s, it is the lowest', 'Cem’s and Ben’s are equally far off'], c: 1, a: 'Ben’s. Cem has made a mistake', w: ['Lower is better, but only down to the truth', 'No state can have an average below $E_0$: Cem’s sum is wrong', 'Distance does not count once you are below'],
          an: 'Ben. Lower is better, so he beats Ann. But no state can have an energy below the true lowest one. So Cem has not found a better guess. He has a slip in his algebra.' },
      ] },

      { t: 'A short wave', sub: 'And a wall in an exponent', s: [
        { k: 'draw', h: 'Let the wave change as it goes',
          n: 'Third tool. Here is a hill, lower than the energy of the particle. On the hill it is slower. Slower means a longer wave, and a taller one, because it stays there longer. If the hill changes slowly, that is the whole answer: at every place, use the wavelength that belongs there. And if the hill is higher than the energy? Then the wave stops waving, and fades.',
          items: [
            path(list(100, i => { const x = 90 + 780 * i / 99; return [x, 455 - 110 * hs(x)]; }), 'rose', { at: 0 }), dash(90, 345, 870, 345, 'blue', { at: 0 }), say(870, 325, 'energy $E$', { al: 'r', col: 'blue', at: 0 }), say(480, 425, '$V(x)$', { al: 'c', col: 'rose', px: 23, at: 0 }), ...wave5({ at: 0.6 }), say(160, 272, 'fast: short', { al: 'c', col: 'dim', at: 2 }), say(480, 280, 'slow: long and tall', { al: 'c', col: 'gold', at: 3 }), say(480, 496, '$\\lambda(x)=h\\,/\\sqrt{2m(E-V(x))}$', { al: 'c', px: 24, col: 'gold', at: 4 }) ] },
        { k: 'eq', h: 'Through a wall', at: [0, 2], box: 1,
          lines: ['\\psi\\ \\text{shrinks by}\\ e^{-\\kappa\\,dx},\\qquad\\kappa=\\frac{\\sqrt{2m(V-E)}}{\\hbar}', 'T\\approx\\exp\\left(-2\\int\\kappa\\,dx\\right)'], note: 'The $2$ is there because a chance is the square of the wave.',
          n: 'Inside a wall, every slice multiplies the wave by some factor less than one. Multiply, and the exponents add. So the chance to get through is e to the minus two times kappa, added up over the whole wall. Height and thickness both sit in the exponent. Now back to the uranium.' },
        { k: 'draw', h: 'The wall round a nucleus',
          n: 'Inside, the strong force holds the alpha. Outside, electric repulsion makes this wall. Uranium’s alpha has four point three. It meets a wall six times higher, and would come out only at sixty femtometres. Polonium’s has nine. Its wall is not much lower, but look how thin: it ends at twenty six. This area sets the exponent, and more than half of it is gone. George Gamow saw that in nineteen twenty eight.',
          items: [
            nu.ax({ at: 0, xt: [20, 40, 60], yt: [10, 20, 30] }), say(nu.X(72), nu.Y(0) + 42, 'distance in fm', { al: 'r', px: 19, col: 'dim', at: 0 }), say(nu.X(0) + 14, 112, 'energy in MeV', { px: 19, col: 'dim', at: 0 }), wall(CU, RU, 'rose', { at: 1, dur: 2, w: 3.6 }), say(nu.X(13.5), nu.Y(23), 'electric wall: $V=\\dfrac{2Ze^2}{4\\pi\\varepsilon_0r}$', { px: 22, col: 'rose', at: 1 }),
            under(CU, RU, 4.27, 'rgba(232,189,98,.30)', { at: 3 }), dash(nu.X(0), nu.Y(4.27), nu.X(60.7), nu.Y(4.27), 'gold', { at: 2 }), knock(4.27, RU, 5, 'gold', { at: 2 }), say(nu.X(60.7), nu.Y(4.27) - 26, 'uranium $4.3$', { al: 'c', col: 'gold', at: 3 }),
            under(CP, RP, 8.95, 'rgba(140,200,255,.42)', { at: 5.6 }), dash(nu.X(0), nu.Y(8.95), nu.X(26.4), nu.Y(8.95), 'blue', { at: 4 }), knock(8.95, RP, 7, 'blue', { at: 4 }), say(nu.X(27.5), nu.Y(8.95) - 18, 'polonium $9.0$', { col: 'blue', at: 5 }), say(nu.X(36), nu.Y(14.2), 'shaded: what sets the exponent', { px: 20, col: 'violet', at: 6 }) ] },
        { k: 'calc', h: 'Winding the clock', q: 'Added up over the wall, the exponent is $88.0$ for uranium and $32.3$ for polonium. The alpha hits the wall about $10^{21}$ times a second. Find both half-lives.', qn: 'Added up over the wall, the exponent is eighty eight for uranium, and thirty two point three for polonium. The alpha hits the wall about ten to the twenty one times a second. Find both half-lives.',
          fig: [rect(610, 180, 150, 210, 'dim'), seg(760, 180, 760, 390, 'rose', { w: 12 }), dot('685+62*sin(6*t)', '285+20*sin(1.7*t)', 'gold', { r: 11 }), say(690, 420, '$10^{21}$ knocks a second', { al: 'c', col: 'gold' }), arr(780, 285, 870, 285, 'violet', { step: 1 }), say(825, 258, '$e^{-88}$', { al: 'c', px: 23, col: 'violet', step: 0 })],
          steps: [
            { s: '$T=e^{-88.0}=6.1\\times10^{-39}$', why: 'the chance for one knock', n: 'The chance at each knock is e to the minus eighty eight: six times ten to the minus thirty nine.' },
            { s: '$10^{21}\\times6.1\\times10^{-39}=6.1\\times10^{-18}$ per second', why: 'knocks per second, times the chance', n: 'Times ten to the twenty one knocks. That makes six times ten to the minus eighteen, every second.' },
            { s: '$t_{1/2}=\\dfrac{0.693}{6.1\\times10^{-18}}=1.1\\times10^{17}$ s $=3.6$ billion years', why: 'half-life $=\\ln2$ over the rate', n: 'Half-life is the logarithm of two, over the rate: three point six billion years. The truth is four point five. Not bad.' },
            { s: 'Po: $T=e^{-32.3}$, $t_{1/2}=7\\times10^{-8}$ s $\\approx0.1\\ \\mu$s', why: '$55.7$ less in the exponent: $10^{24}$ times faster', n: 'For polonium, the same lines give a tenth of a microsecond. Measured, nought point three. All that changed was the exponent.' } ] },
        { k: 'q', q: 'An electron gets through a wall with the chance $10^{-6}$. The wall is made twice as thick. The chance is now', qn: 'An electron gets through a wall with a chance of one in a million. The wall is made twice as thick. What now?',
          o: ['$5\\times10^{-7}$', '$2.5\\times10^{-7}$', '$10^{-12}$', '$10^{-24}$'], c: 2, a: '$10^{-6}\\times10^{-6}=10^{-12}$', w: ['Two walls, one behind the other: multiply the chances', 'Halving is for things that are shared out, not for things that fade', '$10^{-24}$ squares twice: the $2$ in $e^{-2\\kappa d}$ is already in the $10^{-6}$'],
          an: 'Ten to the minus twelve. Think of two walls, one behind the other: luck of one in a million, twice. Halving is the natural mistake. Ten to the minus twenty four uses the two in the formula a second time.' },
      ] },

      { t: 'No two to tell apart', sub: 'One sign, and everything hangs on it', s: [
        { k: 'draw', h: 'Swap them',
          n: 'Here are two electrons. Shut your eyes, and I may or may not swap them. Could you tell? No scratch, no number, nothing. So the square of the wave must stay the same. Then the wave itself can do only two things: stay, or change its sign. Photons stay. They are bosons. Electrons, protons and neutrons change sign. They are fermions.',
          items: [
            dot(`250+110*cos(pi*${up(3, 2.5)}+pi*${up(10, 2.5)})`, `275-95*sin(pi*${up(3, 2.5)}+pi*${up(10, 2.5)})`, 'lime', { r: 24, at: 0 }), dot(`250-110*cos(pi*${up(3, 2.5)}+pi*${up(10, 2.5)})`, `275+95*sin(pi*${up(3, 2.5)}+pi*${up(10, 2.5)})`, 'lime', { r: 24, at: 0 }), { t: 'circle', x: 250, y: 275, r: 148, col: 'dim', dash: [6, 8], w: 1.6, at: 1 }, say(250, 462, 'same?', { al: 'c', px: 24, col: 'dim', at: 2 }),
            say(500, 160, '$|\\psi(2,1)|^2=|\\psi(1,2)|^2$', { px: 27, at: 4 }), say(500, 240, '$\\psi(2,1)=\\pm\\,\\psi(1,2)$', { px: 32, col: 'gold', at: 5 }), say(500, 325, '$+$ bosons: photons, helium-4', { px: 23, col: 'blue', at: 7 }), say(500, 380, '$-$ fermions: electrons,', { px: 23, col: 'rose', at: 9 }), say(528, 414, 'protons, neutrons', { px: 23, col: 'rose', at: 9 }), say(500, 468, 'whole spin $+$, half spin $-$', { px: 20, col: 'dim', at: 8 }) ] },
        { k: 'draw', h: 'Where are the two?',
          n: 'What does a sign do? Put two particles in a box, in the states a and b. Across is the place of the first, up is the place of the second. On this line, both are at the same place. With the minus, the two halves cancel all along it. With the plus they add, and the two crowd. Nothing pushes here. And if a and b are the same state, the minus leaves nothing at all. That is Pauli’s principle.',
          items: [
            { t: 'cells', x: 120, y: 140, cell: 15, px: 1, rows: blank, cols: both(-1, '246,165,138'), at: 4 }, { t: 'cells', x: 540, y: 140, cell: 15, px: 1, rows: blank, cols: both(1, '140,200,255'), at: 6 }, rect(120, 140, 300, 300, 'dim', { at: 1 }), rect(540, 140, 300, 300, 'dim', { at: 1 }), dash(120, 440, 420, 140, 'ink', { at: 3, w: 2.4 }), dash(540, 440, 840, 140, 'ink', { at: 3, w: 2.4 }), say(270, 458, 'place of the first', { al: 'c', px: 18, col: 'dim', at: 1 }), say(690, 458, 'place of the first', { al: 'c', px: 18, col: 'dim', at: 1 }), say(480, 276, 'place of', { al: 'c', px: 18, col: 'dim', at: 2 }), say(480, 310, 'the second', { al: 'c', px: 18, col: 'dim', at: 2 }),
            say(270, 498, '$a(1)b(2)-b(1)a(2)$', { al: 'c', px: 24, col: 'rose', at: 4 }), say(690, 498, '$a(1)b(2)+b(1)a(2)$', { al: 'c', px: 24, col: 'blue', at: 5 }), say(270, 122, 'fermions: apart', { al: 'c', col: 'rose', at: 4.5 }), say(690, 122, 'bosons: together', { al: 'c', col: 'blue', at: 5.5 }) ] },
        { k: 'tip', warn: true, h: 'Not a new force', wrong: 'Pauli’s principle is a force that pushes electrons apart.', strikeAt: 1, p: 'It is a rule about which states exist. What it does is change how often electrons are near each other, and so how much their charges repel. In helium that is worth $0.80$ eV.',
          n: 'Does Pauli push electrons apart? There is no such force. It is a rule about which states exist. But it decides how often two electrons are near each other, and so how much their charges repel. In iron, that lines up the spins. It is why a fridge magnet holds.' },
        { k: 'q', q: 'A box has levels $1, 4, 9, 16, 25$ (units $E_1$). Five electrons go in, and the box is cold. Their total energy is', qn: 'A box has levels one, four, nine, sixteen and twenty five. It is cold, and five electrons go in. What is their total energy?',
          o: ['$5$', '$14$', '$19$', '$55$'], c: 2, a: '$2\\cdot1+2\\cdot4+1\\cdot9=19$', w: ['Each level takes two: spin up and spin down', '$5$ would be right for bosons, $55$ puts one in each level and forgets spin', '$14$ adds the levels and forgets how many are in each'],
          fig: [1, 4, 9, 16].map((e, i) => seg(620, 440 - 17 * e, 830, 440 - 17 * e, 'gold', { w: 3 })).concat([1, 4, 9, 16].map(e => say(848, 440 - 17 * e, '$' + e + '$', { px: 20, col: 'gold' }))),
          an: 'Nineteen. Two in the first level, two in the second, one in the third, because spin gives every level two places. Fifty five forgets that. And five is what bosons would do: all at the bottom.' },
      ] },

      { t: 'A sea of electrons', sub: 'Floors, metals and glass', s: [
        { k: 'draw', h: 'Why you do not fall through the floor',
          n: 'Fill a box with electrons, two to a level. The top ones are fast, even at absolute zero, because everything below is taken. Now squeeze. The waves get shorter, and every level goes up. That costs energy, so the box pushes back. In copper, the top level is at seven electronvolts, as if at eighty two thousand degrees. And the sea pushes back with thirty eight billion pascals. Mostly that, and not electric repulsion, is why you do not fall through the floor.',
          items: [
            seg(140, 470, 140, 110, 'dim', { w: 4, at: 0 }), ...sea('1', { at: 0, until: 2.02 }), ...sea(L9, { at: 2, dur: 0.15 }), arr(`236+330*${L9}`, 200, `154+330*${L9}`, 200, 'rose', { w: 5, at: 2, dur: 0.3 }), say(290, 500, '$E_n\\propto n^2/L^2$', { al: 'c', px: 24, col: 'gold', at: 3 }),
            say(560, 222, 'top level', { px: 24, col: 'rose', at: 5 }), say(560, 290, '$E_F=\\dfrac{\\hbar^2}{2m}\\left(3\\pi^2n\\right)^{2/3}$', { px: 24, col: 'gold', at: 5 }), say(560, 360, 'copper: $7.05$ eV', { px: 23, col: 'gold', at: 5 }), say(560, 408, '$E_F/k=82\\,000$ K', { px: 23, at: 5.5 }), say(560, 456, '$p=\\frac25nE_F=38$ GPa', { px: 23, col: 'rose', at: 6 }) ] },
        { k: 'draw', h: 'One level becomes a band',
          n: 'Now a solid. Here are ten atoms, far apart, with ten equal levels in one line. You know what happens when equal levels are coupled. Bring the atoms together. An electron can hop to its neighbour, and the ten levels push each other apart. In a real crystal there are so many that they melt into a band, four t wide, where t is the strength of the hop. Each level in it has room for two electrons.',
          items: [
            ...chain('0', { at: 0, until: 2.02 }), ...chain(up(0.4, 7), { at: 2, dur: 0.15 }),
            say(490, 365, '$10$ equal levels', { col: 'gold', at: 0.5, until: 2 }), { t: 'brace', x1: 496, y1: 275, x2: 496, y2: 455, col: 'rose', at: 3.5 }, say(514, 365, '$4t$', { px: 24, col: 'rose', at: 4 }), say(320, 498, '$10$ atoms, $10$ levels, $20$ places', { al: 'c', px: 21, at: 5 }), say(570, 240, '$E(k)=E_0-2t\\cos kd$', { px: 25, col: 'gold', at: 4 }), say(570, 300, '$k$: the wave along the chain', { px: 19, col: 'dim', at: 4 }), say(570, 336, '$d$: from atom to atom', { px: 19, col: 'dim', at: 4 }) ] },
        { k: 'draw', h: 'Metal or glass',
          n: 'Sodium gives one electron for each atom, so its band is half full. Right above the last one there are empty places. A tiny push moves it: sodium conducts. Diamond’s band is full. The next is five and a half electronvolts higher, and in between there is nothing. Now send in green light, with two point three. In the metal somebody takes it at once. In diamond it reaches nobody, so it goes straight through. That is what clear means.',
          items: [
            rect(130, 180, 220, 130, 'gold', { at: 0 }), rect(130, 310, 220, 130, 'gold', { fill: 'rgba(228,238,178,.34)', at: 0.6 }), say(240, 375, 'full', { al: 'c', col: 'ink', at: 0.6 }), say(240, 215, 'empty', { al: 'c', col: 'dim', at: 1 }), say(240, 480, 'sodium: a metal', { al: 'c', px: 23, col: 'gold', at: 0 }), ...[165, 205, 285, 325].map((x, i) => dot(x, `304-26*abs(sin(${1.7 + 0.2 * i}*t+${i}))`, 'lime', { r: 7, at: 2 })),
            rect(570, 120, 220, 70, 'gold', { at: 3 }), rect(570, 370, 220, 70, 'gold', { fill: 'rgba(228,238,178,.34)', at: 3 }), say(680, 155, 'empty', { al: 'c', col: 'dim', at: 4 }), say(680, 405, 'full', { al: 'c', at: 3 }), { t: 'brace', x1: 815, y1: 370, x2: 815, y2: 190, col: 'rose', at: 4 }, say(830, 280, '$5.5$ eV', { px: 22, col: 'rose', at: 4 }), say(680, 480, 'diamond: clear', { al: 'c', px: 23, col: 'gold', at: 3 }),
            arr(270, 306, 270, `306-75*${up(0, 1)}`, 'green', { w: 4.5, at: 6 }), say(284, 246, '$2.3$ eV', { col: 'green', at: 6 }), arr(640, 366, 640, 291, 'green', { w: 4.5, at: 7 }), say(655, 306, '$2.3$ eV', { col: 'green', at: 7 }), say(655, 262, 'nobody', { px: 19, col: 'dim', at: 7 }) ] },
        { k: 'q', q: 'Warm a piece of silicon (gap $1.1$ eV) and it conducts better. Warm copper and it conducts worse. Why?', qn: 'Warm a piece of silicon, and it conducts better. Warm copper, and it conducts worse. Why?',
          o: ['Heat makes electrons faster in silicon only', 'In silicon more electrons get over the gap; copper has plenty already, and they get disturbed more', 'Copper’s band fills up', 'Silicon’s gap closes'], c: 1, a: 'Number against disturbance', w: ['At room temperature $e^{-E_g/2kT}\\approx10^{-9}$: hardly anyone is up there, and warmth changes that number fast', 'Copper has no gap to beat: its atoms just shake more', 'No new electrons come in, so the band cannot fill'],
          an: 'Numbers against disturbance. In silicon about one electron in a billion is over the gap, and a little warmth multiplies that. Copper has plenty already, and shaking atoms get in their way.' },
      ] },

      { t: 'One more of the same', sub: 'What bosons do with light', s: [
        { k: 'draw', h: 'Light that brings a friend',
          n: 'Bosons do the opposite. Here comes one photon, and three atoms, each holding energy. The photon passes, and the atom lets go. And the new photon joins the old one: same colour, same direction, in step. Then there are two, then three, then four. The chance to join n photons is n plus one. The n is the crowd. The one is an atom that lets go on its own.',
          items: [
            ...light, ...AT.flatMap((x, i) => [seg(x - 42, 340, x + 42, 340, 'blue', { w: 4, at: 1 }), seg(x - 42, 430, x + 42, 430, 'blue', { w: 4, at: 1 }), dot(x, `340+90*${up(FREE[i], 0.5)}`, 'lime', { r: 10, at: 1 })]), ...[[180, 1], [385, 2], [575, 3], [790, 4]].map(([x, n], i) => say(x, 130, n === 1 ? 'one photon' : ['', '', 'two', 'three', 'four'][n], { al: 'c', px: 21, col: 'gold', at: [1, 2.6, 4, 4.6][i] })), say(480, 492, 'chance to emit $\\ \\propto\\ n+1$', { al: 'c', px: 28, col: 'violet', at: 5 }) ] },
        { k: 'draw', h: 'Why a laser needs a pump',
          n: 'But atoms at the bottom swallow photons just as happily. So light grows only if more atoms are up than down. Can heat do that? Never: the lower level always holds more. So cheat, with a third level. Pump atoms up to the top. They drop quickly into the middle one, and wait there. A crowd builds up. Now one photon sets off an avalanche, and that is a laser.',
          items: [
            seg(260, 450, 720, 450, 'blue', { w: 4, at: 0 }), seg(400, 230, 720, 230, 'blue', { w: 4, at: 0 }), say(735, 450, 'bottom', { at: 0, col: 'blue' }), say(735, 230, 'slow to leave', { at: 0, col: 'blue' }), say(150, 200, 'heat alone:', { al: 'c', px: 20, col: 'dim', at: 3 }), say(150, 240, '$N_2<N_1$', { al: 'c', px: 26, col: 'rose', at: 3 }), seg(260, 140, 480, 140, 'blue', { w: 4, at: 4 }), say(495, 140, 'quick to leave', { col: 'blue', at: 4 }), arr(290, 445, 290, 147, 'violet', { w: 4, at: 5 }), say(276, 340, 'pump', { al: 'r', col: 'violet', px: 22, at: 5 }),
            ...list(6, i => { const x = 440 + 46 * i, T = `((abs((t-${r1(0.5 + 1.1 * i)})/0.5)-abs((t-${r1(0.5 + 1.1 * i)})/0.5-1)+1)/2)`, U = `((abs((t-${r1(1.3 + 1.1 * i)})/0.6)-abs((t-${r1(1.3 + 1.1 * i)})/0.6-1)+1)/2)`; return dot(`${310 + 14 * i}+${x - 310 - 14 * i}*${U}`, `450-310*${T}+90*${U}`, 'lime', { r: 10, at: 5, until: 8 }); }), ...list(6, i => dot(440 + 46 * i, `230+220*${up(0.3 + 0.25 * i, 0.4)}`, 'lime', { r: 10, at: 8, dur: 0.2 })), ...[310, 340, 370].map(x => dot(x, 450, 'lime', { r: 10, at: 0 })), ...list(4, i => arr(690 + 0, 290 + 32 * i, 850, 290 + 32 * i, 'gold', { at: 8 + 0.15 * i, w: 4 })), ] },
        { k: 'tip', more: true, h: 'A letter from Dacca', p: 'In $1924$ Satyendra Nath Bose counted photons as if they had no names, and Planck’s law fell out. Einstein saw the next step: cold atoms should gather in one single state. In $1995$ two thousand rubidium atoms did, below two ten-millionths of a degree.',
          n: 'Going further. In nineteen twenty four, a stranger in Dacca sent Einstein a rejected paper. Satyendra Nath Bose had counted photons as if nothing told them apart. Einstein saw that cold atoms should then pile into one single state. It took seventy years to see it happen.' },
      ] },

      { t: 'Put it all together', sub: 'An exam question, then the topic on one board', s: [
        { k: 'xq', ctx: 'A long dye molecule is a box for its electrons, with the levels $E_n=n^2\\cdot1.0$ eV. It holds four of them, and it is cold.', ctxn: 'A long dye molecule is a box for its electrons. The levels are n squared, times one electronvolt. It holds four electrons, and it is cold.',
          parts: [
            { q: 'Find the total energy of the four electrons.', qn: 'Find the total energy of the four electrons.', m: 2, a: ['M1 two electrons in each level', 'A1 $2\\cdot1+2\\cdot4=10$ eV'], an: 'Two in each level: two times one, plus two times four. Ten electronvolts.' },
            { q: 'The floor of its left half is raised by $0.20$ eV. Estimate the change of the total.', qn: 'The floor of the left half is raised by nought point two. Estimate the change of the total.', m: 2, a: ['M1 first order: average of $V$; each electron is on the left half the time', 'A1 $4\\times0.10=+0.40$ eV'], w: 'Do not stop at one electron.', an: 'First order is the average in the old state. Every electron is on the left half of the time, so each gains nought point one. Four of them, nought point four.' },
            { q: 'Visible light has $1.6$ to $3.1$ eV. Does the molecule absorb it by lifting its top electron?', qn: 'Visible light has one point six to three point one electronvolts. Does the molecule absorb it, by lifting its top electron?', m: 2, a: ['M1 the lowest free level is $n=3$: $9-4=5$ eV', 'A1 no: too much for visible light, so it is clear'], an: 'The next free level is three, so the jump is nine minus four: five electronvolts. No visible photon has that. So it is colourless, just like glass.' } ] },
        { k: 'sum', h: 'The whole topic', at: [0, 1, 2, 3, 4],
          p: ['Small push: average it in the old state, then $\\dfrac{v^2}{\\text{gap}}$, and levels repel', 'Guess: $\\langle\\phi|\\hat H|\\phi\\rangle\\ge E_0$, so turn the knob down', 'Wall: $T\\approx e^{-2\\int\\kappa\\,dx}$. Small changes, huge effects', 'Swap: $+$ bosons crowd, $-$ fermions never share', 'Fermions make floors, metals and glass. Bosons make lasers'],
          n: 'Small push: average it, and let the levels repel. Big push: guess, and turn the knob down. A wall goes in the exponent, and uranium outlasts the Earth. Then one sign. Minus holds up the floor. Plus makes a laser.' },
      ] },
    ],
  });
})();
