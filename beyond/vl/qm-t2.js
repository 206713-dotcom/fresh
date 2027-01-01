// Quantum Mechanics, topic 2: Turning. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: a turning arrow gold, its part along z and the levels blue, spin up (and a step up) lime, spin down (and a step down) rose, a magnetic field violet.
(function () {
  const PI = Math.PI, D = PI / 180;
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.6 }, o);
  const dash = (x1, y1, x2, y2, col, o) => seg(x1, y1, x2, y2, col, Object.assign({ w: 2, dash: [7, 6] }, o));
  const arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3.4 }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  const rect = (x, y, w, h, col, o) => Object.assign({ t: 'rect', x, y, w, h, col }, o);
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, kx, ky, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const ell = (x, y, rx, ry, col, o) => Object.assign({ t: 'path', close: true, pts: Array.from({ length: 60 }, (_, i) => [x + rx * Math.cos(i / 30 * PI), y + ry * Math.sin(i / 30 * PI)]), col, w: 2 }, o);

  // the neutron beam: two ways round, a magnet in the upper one that turns the spins by alpha
  const fly = (t0, s, o) => { const u = `((t+${t0})/3-floor((t+${t0})/3))`; return dot(`120+270*${u}`, `300${s}100*(1-abs(2*${u}-1))`, 'gold2', Object.assign({ r: 6, dur: .2 }, o)); };
  const beam = o => [seg(40, 300, 120, 300, 'dim', o), ...[200, 400].flatMap(y => [seg(120, 300, 255, y, 'dim', o), seg(255, y, 390, 300, 'dim', o)]), seg(390, 300, 450, 300, 'dim', o)];
  const IB = box(590, 160, 330, 250, [0, 4 * PI], [0, 1.08]), AL = '(0.6*t-12.566*floor(0.6*t/12.566))';
  // the arrow of length root 6, leaning: its part along z is 2 (unit 75 px)
  const LZ = 75, LO = { x: 260, y: 335 };
  // ladders of m
  const lad = (x, ms, at, col) => ms.flatMap((m, i) => [seg(x - 48, 325 - 78 * m, x + 48, 325 - 78 * m, col, { w: 4, at: at + i * .08 })]);
  const climb = (x, ms, at, up) => ms.slice(0, -1).map((m, i) => arr(x + (up ? 20 : -20), 325 - 78 * (up ? m : ms[i + 1]) + (up ? -3 : 3), x + (up ? 20 : -20), 325 - 78 * (up ? ms[i + 1] : m) + (up ? 5 : -5), up ? 'lime' : 'rose', { w: 3, at: at + (up ? i : ms.length - i) * .1 }));
  // a molecule turning end over end
  const mol = (x, y, w, o) => [seg(`${x}-64*cos(${w}*t)`, `${y}+22*sin(${w}*t)`, `${x}+48*cos(${w}*t)`, `${y}-17*sin(${w}*t)`, 'dim', Object.assign({ w: 8 }, o)), dot(`${x}-64*cos(${w}*t)`, `${y}+22*sin(${w}*t)`, 'dim', Object.assign({ r: 26 }, o)), dot(`${x}+48*cos(${w}*t)`, `${y}-17*sin(${w}*t)`, 'rose', Object.assign({ r: 29 }, o))];
  const EL = l => 490 - 17.5 * l * (l + 1);
  const VB = box(80, 120, 480, 390, [0, 14], [-.62, .42]), RB = box(70, 130, 560, 340, [0, 13], [0, .22]);
  // spin and state side by side: theta in the room, half of it between the states
  const TH = '(0.85*t)', RO = { x: 210, y: 315, r: 140 }, SO = { x: 640, y: 315, r: 140 };
  // a spin circling round a field, and a pulse that turns it over
  const UB = box(560, 150, 340, 320, [0, 6], [-1.1, 1.1]), PB = box(530, 150, 380, 290, [0, 4 * PI], [0, 1.08]), OT = '(0.8*t-12.566*floor(0.8*t/12.566))';
  const magb = (x, y, a, o) => [rect(x - 42, y - 42, 84, 84, 'violet', Object.assign({ fill: 'rgba(16,46,38,1)' }, o)), arr(x - 28 * Math.sin(a * D), y + 28 * Math.cos(a * D), x + 28 * Math.sin(a * D), y - 28 * Math.cos(a * D), 'violet', Object.assign({ w: 4 }, o)), say(x, y - 60, `$${a}^\\circ$`, Object.assign({ al: 'c', col: 'violet' }, o))];
  const pair = (x, y, a, b, o) => [[x, a], [x + 30, b]].map(([q, up]) => arr(q, y + (up ? 17 : -17), q, y + (up ? -17 : 17), up ? 'lime' : 'rose', Object.assign({ w: 4 }, o)));
  const arm = (x, y, s, turn) => Array.from({ length: 70 }, (_, i) => { const a = i * .085, r = 13 * Math.exp(.4 * a); return [x + s * r * Math.cos(a + turn), y + .62 * s * r * Math.sin(a + turn)]; });
  const wav = (x0, x1, y0, n, am, w, col, o) => { const N = n * 10, y = i => `${y0}-${am}*sin(${(n * 2 * PI * i / N).toFixed(3)}-${w}*t)`; return Array.from({ length: N }, (_, i) => seg(x0 + (x1 - x0) * i / N, y(i), x0 + (x1 - x0) * (i + 1) / N, y(i + 1), col, Object.assign({ w: 3 }, o))); };

  BVL.add('qm-t2', {
    title: 'Turning',
    intro: 'Three components that do not commute, and a ladder with two ends. From that follow the spectrum of a molecule, the states of hydrogen, the electron’s spin, MRI and the 21 centimetre line that maps the galaxy.',
    chapters: [
      { t: 'Once round is not enough', sub: 'A neutron that has to be turned twice', s: [
        { k: 'draw', h: 'Bright, dark, bright',
          n: 'Take a beam of neutrons and split it in two. Bring the halves together again, and the detector is bright. Now put a magnet in the upper path, and turn those neutrons round. A full circle, three hundred and sixty degrees, should change nothing at all. But the detector goes dark! Turn them twice round, and it is bright again. This was seen in nineteen seventy five. So what has to be turned twice before it is the same?',
          items: [
            ...beam({ at: 0 }), fly(0, '-', { at: 0, until: 2 }), fly(0, '+', { at: 0, until: 2 }), fly(1.5, '-', { at: 0, until: 2 }), fly(1.5, '+', { at: 0, until: 2 }), dot(480, 300, 'gold', { r: 24, at: 1, until: 2 }), say(480, 352, 'detector', { al: 'c', col: 'dim', at: 1 }), say(48, 272, 'neutrons', { col: 'dim', px: 19, at: 0 }),
            rect(205, 150, 100, 100, 'violet', { at: 2, fill: 'rgba(16,46,38,1)' }), arr(`255-34*sin(0.6*t)`, `200+34*cos(0.6*t)`, `255+34*sin(0.6*t)`, `200-34*cos(0.6*t)`, 'violet', { w: 5, at: 2, dur: .2 }), say(255, 130, 'magnet', { al: 'c', col: 'violet', at: 2 }),
            fly(0, '+', { at: 2 }), fly(1.5, '+', { at: 2 }), { t: 'circle', x: 480, y: 300, r: 24, col: 'dim', at: 2 }, dot(480, 300, 'gold', { r: '0.5+23*cos(0.15*t)^2', at: 2, dur: .1 }),
            IB.ax({ fns: [{ f: 'cos(x/4)^2', col: 'gold' }], xt: [[2 * PI, '360°'], [4 * PI, '720°']], trace: { f: 0, x: AL }, at: 2, dur: .1 }), say(IB.X(0) + 12, 135, 'brightness', { px: 19, col: 'gold', at: 2 }), say(920, 456, 'turned by', { al: 'r', px: 19, col: 'dim', at: 2 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3],
          p: ['Build the ladder of angular momentum, and see both its ends', 'Use it on molecules and on hydrogen', 'Turn a spin: the half angle, MRI, pulses', 'Add two spins, and find the 21 cm line'],
          n: 'The answer begins with a ladder, like the one for the oscillator. We will try it on a molecule and on hydrogen. Then we come to the thing in that beam: spin. And at the end, two spins map a galaxy.' },
      ] },

      { t: 'A ladder with two ends', sub: 'What a turning thing may do', s: [
        { k: 'draw', h: 'It always leans',
          n: 'A spinning top has an axis you can point along. A turning electron has not. The three components of its angular momentum do not commute: swap two, and the third one appears. So only one component can be sharp, together with the length. Say the part along z is two, in units of h bar. The arrow itself is longer: root six. So it has to lean. And where is it on this ring? That question has no answer.',
          items: [
            arr(LO.x, 500, LO.x, 118, 'dim', { w: 2, at: 0 }), say(LO.x + 14, 122, '$z$', { px: 23, col: 'dim', at: 0 }), say(540, 165, '$[\\hat L_x,\\hat L_y]=i\\hbar\\hat L_z$', { px: 28, at: 2 }), say(540, 210, 'and so on, round the circle', { px: 19, col: 'dim', at: 2.4 }), say(540, 275, '$[\\hat L^2,\\hat L_z]=0$', { px: 28, col: 'lime', at: 3 }),
            ...[-2, -1, 0, 1, 2].flatMap(m => [seg(LO.x - 9, LO.y - LZ * m, LO.x + 9, LO.y - LZ * m, 'blue', { w: 4, at: 4 }), say(LO.x - 22, LO.y - LZ * m, `$${m}$`, { al: 'r', col: 'blue', at: 4 })]), dash(LO.x, LO.y - 2 * LZ, LO.x + 106, LO.y - 2 * LZ, 'blue', { at: 4.5 }),
            arr(LO.x, LO.y, LO.x + 106, LO.y - 2 * LZ, 'gold', { w: 6, at: 5, until: 7 }), say(540, 355, '$L_z=2\\hbar$', { px: 27, col: 'blue', at: 4 }), say(540, 410, '$|\\mathbf L|=\\sqrt6\\,\\hbar=2.45\\,\\hbar$', { px: 27, col: 'gold', at: 5 }),
            ell(LO.x, LO.y - 2 * LZ, 106, 26, 'gold2', { dash: [6, 6], at: 7 }), arr(LO.x, LO.y, `${LO.x}+106*cos(1.1*t)`, `${LO.y - 2 * LZ}+26*sin(1.1*t)`, 'gold', { w: 6, at: 7, dur: .1 }), say(540, 475, '$L_x$, $L_y$: no value', { px: 23, col: 'rose', at: 7.5 }) ] },
        { k: 'draw', h: 'Up by one, down by one, and stop',
          n: 'Now build a ladder. One step up adds one h bar to the part along z, and leaves the length alone. But a part can never be longer than the whole. So this ladder ends at the top, at plus l, and at the bottom, at minus l. From end to end you go in whole steps, so two l is a whole number. That allows nought, one, two. It also allows a half, and one and a half. Keep those halves in mind.',
          items: [
            dash(60, 325, 900, 325, 'dim', { w: 1.6, at: 0 }), say(905, 325, '$0$', { col: 'dim', at: 0 }), say(52, 118, '$L_z/\\hbar$', { col: 'blue', px: 21, at: 0 }),
            ...lad(215, [-2, -1, 0, 1, 2], 1, 'blue'), ...climb(215, [-2, -1, 0, 1, 2], 1, true), ...climb(215, [-2, -1, 0, 1, 2], 1.4, false), say(277, 325 - 156, '$+l$', { col: 'blue', px: 22, at: 3 }), say(277, 325 + 156, '$-l$', { col: 'blue', px: 22, at: 3.5 }), say(215, 516, '$l=2$', { al: 'c', px: 22, at: 3 }), dot(215, '481-78*floor(4.999*abs(sin(0.45*t)))', 'gold', { r: 10, at: 2 }),
            ...lad(400, [-1, 0, 1], 5, 'blue'), say(400, 516, '$l=1$', { al: 'c', px: 22, at: 5 }), ...lad(530, [0], 5, 'blue'), say(530, 516, '$l=0$', { al: 'c', px: 22, at: 5 }),
            ...lad(680, [-1.5, -.5, .5, 1.5], 6, 'gold'), say(680, 516, '$\\frac32$', { al: 'c', px: 25, col: 'gold', at: 6 }), ...lad(820, [-.5, .5], 6, 'gold'), say(820, 516, '$\\frac12$', { al: 'c', px: 25, col: 'gold', at: 6 }) ] },
        { k: 'eq', h: 'The length, from the top rung', at: [0, 1, 2, 3], box: 3,
          lines: ['\\hat L_\\pm=\\hat L_x\\pm i\\hat L_y,\\qquad [\\hat L_z,\\hat L_\\pm]=\\pm\\hbar\\,\\hat L_\\pm', '\\hat L_-\\hat L_+=\\hat L^2-\\hat L_z^2-\\hbar\\hat L_z', '\\text{top: }\\;0=L^2-\\hbar^2l^2-\\hbar^2l', 'L^2=\\hbar^2\\,l(l+1),\\qquad L_z=\\hbar m,\\quad m=-l,\\dots,l'],
          n: 'The steps are L x plus or minus i times L y. Go up and then down again, and what is left is the length squared, minus the part squared, minus one more bit from the commutator. On the top rung, going up gives nought. So the length squared is l times l plus one, and not l squared.' },
        { k: 'tip', warn: true, h: 'The extra one', wrong: '$|\\mathbf L|=\\hbar l$', strikeAt: 1, pAt: 2, p: '$|\\mathbf L|=\\hbar\\sqrt{l(l+1)}$. With length $\\hbar l$ the arrow could lie exactly along $z$. Then $L_x=L_y=0$ would be sharp as well.',
          n: 'Many people write l times h bar for the length. That is wrong. With that length the arrow could stand exactly along z, and then all three components would be known.' },
        { k: 'calc', h: 'How close to the axis?', q: 'What is the smallest angle between $\\mathbf L$ and the $z$ axis for $l=2$? And how large must $l$ be to get within $5^\\circ$?', qn: 'What is the smallest angle between the arrow and the z axis, for l equals two? And how large must l be to come within five degrees?',
          fig: [arr(660, 470, 660, 150, 'dim', { w: 2 }), say(672, 152, '$z$', { px: 22, col: 'dim' }), seg(660, 470, 660, 230, 'blue', { w: 6, step: 0 }), say(645, 350, '$l$', { al: 'r', px: 25, col: 'blue', step: 0 }), arr(660, 470, 830, 230, 'gold', { w: 6, step: 0 }), say(760, 365, '$\\sqrt{l(l+1)}$', { px: 24, col: 'gold', step: 0 }), dash(660, 230, 830, 230, 'ink', { step: 1 }), say(745, 205, '$\\sqrt l$', { al: 'c', px: 24, step: 1 }), { t: 'angle', x: 660, y: 470, r: 70, a0: 54.7 * D, a1: PI / 2, col: 'violet', step: 0 }, say(682, 388, '$\\theta$', { col: 'violet', px: 21, step: 0 }) ],
          steps: [
            { s: 'Smallest angle: $m=l$', why: 'the longest part along $z$', n: 'The arrow is closest to the axis on the top rung, where m equals l.' },
            { s: 'Third side: $\\sqrt{l(l+1)-l^2}=\\sqrt l$', why: 'Pythagoras', n: 'Pythagoras gives the third side: l squared plus l, minus l squared. So the root of l.' },
            { s: '$\\tan\\theta=\\frac{\\sqrt l}{l}=\\frac{1}{\\sqrt l}$: $\\;35.3^\\circ$ for $l=2$', why: '$\\arctan\\frac{1}{\\sqrt2}$', n: 'So the tangent is one over root l. For l equals two: thirty five point three degrees.' },
            { s: '$l\\ge\\frac{1}{\\tan^2 5^\\circ}=130.6$, so $l=131$', why: 'the angle falls only like $\\frac{1}{\\sqrt l}$', n: 'For five degrees we need one over the tangent squared: a hundred and thirty one. Only for huge l does a top look like a top.' } ] },
      ] },

      { t: 'Whole steps', sub: 'A molecule and an atom', s: [
        { k: 'draw', h: 'A molecule that turns in steps',
          n: 'Here is carbon monoxide, turning end over end. Its energy is its angular momentum squared, over twice the moment of inertia. So the levels go like l times l plus one: nought, two, six, twelve. Light moves it up one level at a time. And look at the gaps: two, four, six. They grow evenly. So the lines in the spectrum stand like the teeth of a comb.',
          items: [
            ...mol(210, 200, 1.6, { at: 0, dur: .3 }), say(210, 290, '$E_l=\\dfrac{\\hbar^2\\,l(l+1)}{2I}$', { al: 'c', px: 27, col: 'blue', at: 1 }),
            ...[0, 1, 2, 3, 4].flatMap(l => [seg(600, EL(l), 840, EL(l), 'blue', { w: 4, at: 2 + l * .15 }), say(855, EL(l), `$${l * (l + 1)}$`, { px: 21, col: 'blue', at: 2 + l * .15 }), say(585, EL(l), `$l=${l}$`, { al: 'r', px: 19, col: 'dim', at: 2 + l * .15 })]),
            ...[0, 1, 2, 3].flatMap(l => [arr(640 + 52 * l, EL(l) - 2, 640 + 52 * l, EL(l + 1) + 3, 'gold', { at: 3 + l * .3, w: 4 }), say(650 + 52 * l, (EL(l) + EL(l + 1)) / 2, `$${2 * l + 2}$`, { col: 'gold', at: 4 + l * .1 })]),
            arr(50, 460, 450, 460, 'dim', { w: 2, at: 6 }), ...[1, 2, 3, 4].map(i => seg(50 + 85 * i, 460, 50 + 85 * i, 385, 'gold', { w: 5, at: 6 + i * .12 })), say(450, 488, 'frequency', { al: 'r', px: 19, col: 'dim', at: 6 }) ] },
        { k: 'calc', h: 'Measure a bond from far away', q: 'Carbon monoxide absorbs microwaves of $115.3$ GHz for $l=0\\to1$. Its reduced mass is $1.14\\times10^{-26}$ kg. How long is the bond?', qn: 'Carbon monoxide absorbs microwaves of one hundred and fifteen point three gigahertz, going from l equals nought to one. The reduced mass is on the board. How long is the bond?',
          fig: [...mol(750, 210, 1.2, {}), seg(620, 440, 880, 440, 'blue', { w: 4, step: 0 }), seg(620, 340, 880, 340, 'blue', { w: 4, step: 0 }), arr(750, 438, 750, 344, 'gold', { w: 5, step: 0 }), say(765, 392, '$115.3$ GHz', { col: 'gold', px: 21, step: 0 }), say(605, 440, '$0$', { al: 'r', col: 'blue', step: 0 }), say(605, 340, '$2$', { al: 'r', col: 'blue', step: 0 }), say(750, 130, '$r=113$ pm', { al: 'c', px: 24, col: 'gold', step: 2 }) ],
          steps: [
            { s: '$h\\nu=\\dfrac{\\hbar^2}{2I}(2-0)=\\dfrac{\\hbar^2}{I}$', why: '$l(l+1)$ goes from $0$ to $2$', n: 'The step from nought to two gives h bar squared over the moment of inertia.' },
            { s: '$I=\\dfrac{\\hbar}{2\\pi\\nu}=1.46\\times10^{-46}$ kg m$^2$', why: '$h=2\\pi\\hbar$', n: 'So the moment of inertia is h bar over two pi times the frequency: one point four six times ten to the minus forty six.' },
            { s: '$r=\\sqrt{\\dfrac{I}{\\mu}}=113$ pm', why: '$I=\\mu r^2$', n: 'Divide by the reduced mass and take the root. A hundred and thirteen picometres. Astronomers hear this very line from the cold clouds where stars are born.' } ] },
        { k: 'q', q: 'The line $l=0\\to1$ of carbon monoxide is at $115$ GHz. Where is $l=2\\to3$?', qn: 'The first line of carbon monoxide, from nought to one, is at a hundred and fifteen gigahertz. Where is the line from two to three?',
          o: ['$115$ GHz', '$230$ GHz', '$346$ GHz', '$692$ GHz'], c: 2, a: '$\\dfrac{12-6}{2-0}=3$ times as high: $346$ GHz',
          w: ['$l(l+1)$: $12-6=6$, against $2$ for the first line', '$230$ GHz is the line $1\\to2$', '$692$ takes the whole energy of $l=3$, not the step', '$115$ treats the levels like an oscillator’s'],
          an: 'Three hundred and forty six. Twelve minus six is six, and the first step was two. So three times as high. The biggest answer takes the whole energy instead of the step.' },
        { k: 'eq', h: 'Hydrogen in four lines', at: [1, 2, 3, 4], box: 3,
          lines: ['-\\frac{\\hbar^2}{2m}u\'\'-\\frac{e^2}{4\\pi\\varepsilon_0r}\\,u=E\\,u,\\qquad u=r\\,e^{-r/a}', '\\frac{\\hbar^2}{ma}-\\frac{e^2}{4\\pi\\varepsilon_0}=\\left(E+\\frac{\\hbar^2}{2ma^2}\\right)r\\quad\\text{for every }r', 'a=\\frac{4\\pi\\varepsilon_0\\hbar^2}{me^2}=52.9\\text{ pm}', 'E=-\\frac{\\hbar^2}{2ma^2}=-13.6\\text{ eV},\\qquad E_n=-\\frac{13.6\\text{ eV}}{n^2}'],
          n: 'Now the atom. For an electron that does not turn, the distance r is all that matters, so we guess a wave: r times a falling exponential. Put it in. The left side is constant and the right side grows with r, so both must be nought. The left gives the size of the atom, and the right its energy. There is hydrogen.' },
      ] },

      { t: 'The shapes of hydrogen', sub: 'A wall, a square, and a secret', s: [
        { k: 'draw', h: 'Turning builds a wall',
          n: 'If the electron turns, something is added. Turning costs energy, l times l plus one over r squared, and close to the nucleus that wins. With l equal to nought there is only the pull, all the way in. With l equal to one there is a hollow with a wall. With two, the wall stands further out. So an s electron reaches the nucleus, and the others are kept away.',
          items: [
            VB.ax({ fns: [{ f: '-1/x', a: .8, b: 14, col: 'gold' }], at: 2, dur: 1.4 }), VB.ax({ fns: [{ f: '-1/x+1/x^2', a: .75, b: 14, col: 'blue' }], at: 3, dur: 1.4 }), VB.ax({ fns: [{ f: '-1/x+3/x^2', a: 2, b: 14, col: 'rose' }], at: 4, dur: 1.4 }),
            say(VB.X(14), VB.Y(0) - 20, 'distance $r$', { al: 'r', px: 19, col: 'dim', at: 2 }), say(VB.X(0) + 12, 112, 'energy', { px: 19, col: 'dim', at: 2 }), say(VB.X(2.5), VB.Y(-.52), '$l=0$', { px: 24, col: 'gold', at: 2.5 }), say(VB.X(1.1), VB.Y(.36), '$l=1$', { px: 24, col: 'blue', at: 3.5 }), say(VB.X(2.8), VB.Y(.19), '$l=2$', { px: 24, col: 'rose', at: 4.5 }),
            say(600, 160, '$-\\dfrac{e^2}{4\\pi\\varepsilon_0r}$', { px: 27, col: 'gold', at: .5 }), say(600, 272, '$+\\dfrac{\\hbar^2\\,l(l+1)}{2mr^2}$', { px: 27, col: 'blue', at: 1 }), say(600, 372, 's goes all the way in', { px: 22, col: 'gold', at: 5 }), say(600, 414, 'p and d are kept away', { px: 22, col: 'blue', at: 5.3 }) ] },
        { k: 'draw', h: 'How many states for one energy?',
          n: 'Count the states for one n. The number l goes from nought to n minus one, and each l has two l plus one rungs. For n equal to one, that is one state. For two, add three more. For three, add five. Odd numbers, and each fits round the last as a corner. So there are n squared, and twice that with spin. They all have the same energy, whatever their shape.',
          items: [
            { t: 'orbital', cx: 190, cy: 290, w: 290, seq: [{ n: 1, l: 0, m: 0 }, { n: 2, l: 0, m: 0, at: 3 }, { n: 2, l: 1, m: 0, at: 3.5 }, { n: 3, l: 0, m: 0, at: 4 }, { n: 3, l: 1, m: 0, at: 4.6 }, { n: 3, l: 2, m: 0, at: 5.3 }, { n: 3, l: 2, m: 1, at: 6.2 }], at: 0 },
            ...[[0, 2], [0, 3], [1, 3], [1, 3], [0, 4], [1, 4], [2, 4], [2, 4], [2, 4]].map((q, i) => { const [r, c] = [[0, 0], [0, 1], [1, 1], [1, 0], [0, 2], [1, 2], [2, 2], [2, 1], [2, 0]][i], n = Math.max(r, c), col = ['gold', 'blue', 'rose'][n]; return rect(420 + c * 84, 395 - r * 84, 74, 74, col, { fill: ['rgba(232,189,98,.35)', 'rgba(140,200,255,.28)', 'rgba(246,165,138,.3)'][n], lw: 3, at: 2 + n + .2 }); }),
            say(688, 160, '$l=0,\\dots,n-1$', { px: 22, at: 1 }), say(688, 205, '$2l+1$ each', { px: 22, col: 'dim', at: 1.5 }), say(688, 285, '$1$', { px: 27, col: 'gold', at: 2.2 }), say(722, 285, '$+\\,3$', { px: 27, col: 'blue', at: 3.2 }), say(790, 285, '$+\\,5$', { px: 27, col: 'rose', at: 4.2 }), say(688, 345, '$=n^2$', { px: 32, at: 6 }), say(688, 400, 'with spin: $2n^2$', { px: 23, col: 'dim', at: 6.4 }) ] },
        { k: 'draw', h: 'Two s and two p',
          n: 'Take two states with the same energy, two s and two p, and ask how far out the electron is. On average, much the same. But look close in. Two s has a small extra hump, right at the nucleus. In hydrogen that makes no difference. In a larger atom it does. The inner electrons hide most of the nucleus, and the s electron dives in underneath them.',
          items: [
            rect(RB.X(0), 130, RB.X(1.35) - RB.X(0), 340, 'rgba(0,0,0,0)', { fill: 'rgba(201,180,255,.16)', at: 5 }), RB.ax({ fns: [{ f: 'x^2*(2-x)^2*exp(-x)/8', col: 'gold', w: 4 }, { f: 'x^4*exp(-x)/24', col: 'blue', w: 4 }], xt: [2, 4, 6, 8, 10, 12], at: 0, dur: 2.4 }), say(RB.X(13), RB.Y(0) + 42, 'distance in Bohr radii', { al: 'r', px: 19, col: 'dim', at: 0 }), say(RB.X(0) + 12, 116, 'chance at this distance', { px: 19, col: 'dim', at: 0 }), say(RB.X(7.4), RB.Y(.15), '2s', { px: 25, col: 'gold', at: .4 }), say(RB.X(1.65), RB.Y(.17), '2p', { px: 25, col: 'blue', at: .6 }),
            { t: 'circle', x: RB.X(.76), y: RB.Y(.052) + 6, r: 34, col: 'gold2', dash: [6, 5], at: 3 }, say(700, 145, 'in the circle:', { px: 20, col: 'gold2', at: 3 }), say(700, 190, 'closer than $1\\,a_0$', { px: 22, col: 'dim', at: 3.3 }), say(700, 235, '2s: $3.4\\%$', { px: 25, col: 'gold', at: 3.4 }), say(700, 280, '2p: $0.4\\%$', { px: 25, col: 'blue', at: 3.6 }), say(700, 370, 'shaded: where the', { px: 20, col: 'violet', at: 5 }), say(700, 398, 'inner electrons are', { px: 20, col: 'violet', at: 5 }) ] },
        { k: 'q', q: 'In hydrogen, 3s and 3p have the same energy. In sodium, 3s lies clearly lower. Why?', qn: 'In hydrogen, three s and three p have the same energy. In sodium, three s lies clearly lower. Why?',
          o: ['s electrons have no spin', '3s dives inside the inner electrons and feels more of the nucleus', '3p has a larger $n$', 'the sodium nucleus is heavier'], c: 1, a: '3s gets inside the shield of the inner electrons',
          w: ['No wall for $l=0$: part of the wave is close to the nucleus', 'There it feels nearly all of the charge, not just one unit', 'Both have $n=3$, and both have spin', 'A heavier nucleus alone would move both alike'],
          an: 'Three s has no wall, so part of it sits inside the inner electrons, where it feels nearly the whole nucleus. That pulls it down. Both have n equal to three, both have spin, and a heavy nucleus would move both alike.' },
        { k: 'tip', more: true, h: 'A secret symmetry', p: 'Equal energies for different shapes are never luck. Under an exact $\\frac{1}{r^2}$ force an ellipse keeps its direction for ever: one more conserved arrow. With $\\mathbf L$ it gives the turns of **four** dimensions. Pauli found the hydrogen levels this way in 1926, before Schrödinger.'.replace(/\*\*/g, ''),
          n: 'And why do they agree in hydrogen? Because a planet’s ellipse does not turn. That is one more thing conserved, and together with the angular momentum it makes the turns of four dimensions. Wolfgang Pauli got the energies from that, weeks before Schrödinger.' },
      ] },

      { t: 'Half a step', sub: 'Spin, and why once round is not enough', s: [
        { k: 'eq', h: 'The smallest ladder: two rungs', at: [1, 2, 3], box: 2,
          lines: ['\\hat{\\mathbf S}=\\frac{\\hbar}{2}\\,\\boldsymbol\\sigma,\\qquad S_z=+\\tfrac12\\hbar\\;\\text{ or }\\;-\\tfrac12\\hbar', '\\sigma_x=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix},\\quad\\sigma_y=\\begin{pmatrix}0&-i\\\\i&0\\end{pmatrix},\\quad\\sigma_z=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}', '\\sigma_x\\sigma_y=i\\sigma_z\\;\\Rightarrow\\;[\\hat S_x,\\hat S_y]=i\\hbar\\hat S_z'],
          n: 'Back to those halves. An orbit cannot use them, but electrons, protons and neutrons do. Two rungs, up and down: Stern and Gerlach saw them in nineteen twenty two, as two spots of silver. Two rungs need only two by two matrices, and these three obey exactly the rule of angular momentum. But nothing is spinning round: a little ball would need a surface faster than light.' },
        { k: 'draw', h: 'The room, and the state',
          n: 'Here is the heart of it. On the left is the room, where the spin points. Up and down are opposite, a hundred and eighty degrees apart. On the right are the states. Up and down are two different answers there, so they stand at right angles. Ninety degrees. So the state turns at half the angle. Watch both. When the spin has gone once round, the state is only halfway: it is minus what it was. Twice round, and it is home.',
          items: [
            { t: 'circle', x: RO.x, y: RO.y, r: RO.r, col: 'dim', w: 1.8, at: 1 }, say(RO.x, RO.y - 160, 'up', { al: 'c', px: 22, col: 'lime', at: 2 }), say(RO.x, RO.y + 162, 'down', { al: 'c', px: 22, col: 'rose', at: 2 }), say(RO.x, 515, 'in the room: $\\theta$', { al: 'c', px: 23, col: 'gold', at: 1 }),
            { t: 'circle', x: SO.x, y: SO.y, r: SO.r, col: 'dim', w: 1.8, at: 3 }, seg(SO.x, SO.y, SO.x, SO.y - 140, 'lime', { at: 4 }), seg(SO.x, SO.y, SO.x + 140, SO.y, 'rose', { at: 4 }), say(SO.x, SO.y - 160, '$|{\\uparrow}\\rangle$', { al: 'c', px: 24, col: 'lime', at: 4 }), say(SO.x + 152, SO.y, '$|{\\downarrow}\\rangle$', { px: 24, col: 'rose', at: 4 }), say(SO.x, SO.y + 164, '$-|{\\uparrow}\\rangle$', { al: 'c', px: 24, col: 'violet', at: 8 }), say(SO.x, 515, 'the state: $\\frac\\theta2$', { al: 'c', px: 23, col: 'gold', at: 3 }),
            arr(RO.x, RO.y, RO.x, RO.y - 136, 'gold', { w: 7, at: 1, until: 6 }), arr(SO.x, SO.y, SO.x, SO.y - 136, 'gold', { w: 7, at: 4, until: 6 }), arr(RO.x, RO.y, `${RO.x}+136*sin${TH}`, `${RO.y}-136*cos${TH}`, 'gold', { w: 7, at: 6, dur: .1 }), arr(SO.x, SO.y, `${SO.x}+136*sin(0.425*t)`, `${SO.y}-136*cos(0.425*t)`, 'gold', { w: 7, at: 6, dur: .1 }),
            say(425, 112, '$\\cos\\frac\\theta2\\,|{\\uparrow}\\rangle+\\sin\\frac\\theta2\\,|{\\downarrow}\\rangle$', { al: 'c', px: 26, at: 6 }) ] },
        { k: 'q', q: 'Atoms with spin up enter. What share gets through in the top row, and what share in the bottom row?', qn: 'Atoms with spin up come in, and each magnet lets only its own up through. What share gets through with a magnet at sixty degrees and then one at a hundred and twenty? And what without the first?',
          o: ['$56\\%$ and $25\\%$', '$6\\%$ and $25\\%$', '$25\\%$ and $25\\%$', '$75\\%$ and $50\\%$'], c: 0, a: '$\\left(\\cos^2 30^\\circ\\right)^2=\\frac{9}{16}$, but $\\cos^2 60^\\circ=\\frac14$',
          fig: [seg(570, 210, 648, 210, 'gold', { w: 9 }), ...magb(690, 210, 60, {}), seg(734, 210, 798, 210, 'gold', { w: 7 }), ...magb(840, 210, 120, {}), seg(884, 210, 935, 210, 'gold', { w: 5 }), seg(570, 400, 798, 400, 'gold', { w: 9 }), ...magb(840, 400, 120, {}), seg(884, 400, 935, 400, 'gold', { w: 3 })],
          w: ['Each step of $60^\\circ$: $\\cos^2 30^\\circ=\\frac34$, and $\\frac34\\cdot\\frac34=\\frac9{16}$', 'At once by $120^\\circ$: $\\cos^2 60^\\circ=\\frac14$', '$6\\%$ uses $\\cos^2\\theta$, the full angle: that rule is for light', 'The extra magnet lets more through, because it turns the state'],
          an: 'Fifty six percent, and twenty five. Each turn of sixty degrees passes cosine squared of thirty, three quarters. A turn of a hundred and twenty passes only a quarter. So one filter more lets more through! Six percent comes from using the full angle, which is right for polarised light.' },
      ] },

      { t: 'Spins in a magnet', sub: 'How a scanner looks inside you', s: [
        { k: 'draw', h: 'It circles, and it can be tipped over',
          n: 'A spin is a small magnet. In a field, up and down have different energies, and the gap grows with the field. The spin itself circles round the field, and the frequency of that is the gap over h. Now add a weak field that turns at exactly this rate. Push in step, as with a swing. The spin tips over, all the way down, and comes back up. Stop halfway and you have an equal mixture.',
          items: [
            arr(240, 500, 240, 122, 'violet', { w: 4, at: 1 }), say(256, 126, '$B$', { px: 24, col: 'violet', at: 1 }), ell(240, 205, 100, 24, 'gold2', { dash: [6, 6], at: 2, until: 5 }), arr(240, 330, '240+100*cos(1.8*t)', '205+24*sin(1.8*t)', 'gold', { w: 6, at: 2, dur: .1, until: 5 }),
            UB.ax({ xt: [], at: 1, until: 4.8 }), seg(UB.X(0), UB.Y(0), UB.X(5.6), UB.Y(.95), 'rose', { w: 4, at: 1, until: 4.8 }), seg(UB.X(0), UB.Y(0), UB.X(5.6), UB.Y(-.95), 'lime', { w: 4, at: 1, until: 4.8 }), say(UB.X(6), UB.Y(0) + 24, 'field $B$', { al: 'r', px: 19, col: 'dim', at: 1, until: 4.8 }), say(UB.X(0) + 14, 140, 'energy', { px: 19, col: 'dim', at: 1, until: 4.8 }), arr(UB.X(4.2), UB.Y(-.69), UB.X(4.2), UB.Y(.69), 'gold', { w: 4, at: 2, until: 4.8 }), say(UB.X(4.2) - 14, UB.Y(.2), '$h\\nu=2\\mu B$', { al: 'r', px: 23, col: 'gold', at: 2, until: 4.8 }),
            { t: 'circle', x: 240, y: 330, r: 150, col: 'dim', w: 1.4, dash: [4, 7], at: 5 }, arr(240, 330, '240+150*sin(0.8*t)*cos(5*t)', '330-150*cos(0.8*t)+36*sin(0.8*t)*sin(5*t)', 'gold', { w: 6, at: 5, dur: .1 }),
            PB.ax({ fns: [{ f: 'sin(x/2)^2', col: 'gold' }, { f: 'sin(x*sqrt(2)/2)^2/2', col: 'dim', dash: [7, 6], w: 2.4 }], xt: [[PI, 'π'], [2 * PI, '2π'], [3 * PI, '3π'], [4 * PI, '4π']], yt: [[.5, '½'], [1, '1']], trace: { f: 0, x: OT }, at: 5, dur: .1 }), say(PB.X(0) + 14, 128, 'chance it has flipped: $\\sin^2\\frac{\\Omega t}{2}$', { px: 21, col: 'gold', at: 5 }), say(910, 486, 'length of the pulse, $\\Omega t$', { al: 'r', px: 19, col: 'dim', at: 5 }), say(910, 514, 'dashed: out of tune by $\\Omega$', { al: 'r', px: 18, col: 'dim', at: 5.4 }) ] },
        { k: 'calc', h: 'Inside the scanner', q: 'An MRI scanner has $B=3.0$ T. For a proton $\\mu=1.41\\times10^{-26}$ J/T. Which frequency turns protons over? And how many more of a million lie along the field than against it, at $310$ K?', qn: 'An M R I scanner has a field of three tesla. The magnetic moment of a proton is on the board. Which frequency turns protons over? And of a million protons in your body, how many more lie along the field than against it?',
          fig: [seg(620, 190, 880, 190, 'rose', { w: 5 }), seg(620, 330, 880, 330, 'lime', { w: 5 }), arr(675, 328, 675, 194, 'gold', { w: 5, step: 0 }), say(690, 262, '$2\\mu B$', { px: 24, col: 'gold', step: 0 }), say(750, 160, 'against the field', { al: 'c', col: 'rose' }), say(750, 360, 'along the field', { al: 'c', col: 'lime' }), say(780, 262, '$128$ MHz', { px: 23, col: 'gold', step: 1 }), ...wav(620, 880, 440, 4, 22, 5, 'gold', { step: 1 }), say(750, 500, 'a radio wave', { al: 'c', col: 'dim', step: 1 }) ],
          steps: [
            { s: '$\\Delta E=2\\mu B=8.46\\times10^{-26}$ J', why: 'from $-\\mu B$ to $+\\mu B$', n: 'From along to against is twice mu B.' },
            { s: '$\\nu=\\dfrac{\\Delta E}{h}=128$ MHz', why: 'a radio wave, just above FM', n: 'Divide by h: a hundred and twenty eight megahertz. That is a radio wave.' },
            { s: 'Surplus $\\approx\\dfrac{\\Delta E}{2kT}$', why: 'Boltzmann: $\\frac{N_\\uparrow}{N_\\downarrow}=e^{\\Delta E/kT}$, and $\\Delta E\\ll kT$', n: 'Heat shakes them about. Boltzmann’s rule, for a tiny gap, gives a surplus of the gap over two k T.' },
            { s: '$\\dfrac{8.46\\times10^{-26}}{2(4.28\\times10^{-21})}=9.9\\times10^{-6}$', why: 'ten in a million', n: 'About ten in a million. Every picture from a scanner is made by those ten. It works because there are so very many millions in you.' } ] },
        { k: 'q', q: 'In tune, with $\\frac{\\Omega}{2\\pi}=5$ MHz. How long must the pulse be to turn “up” into an equal mixture of up and down?', qn: 'The pulse is in tune, and omega over two pi is five megahertz. How long must it last to turn up into an equal mixture of up and down?',
          o: ['$25$ ns', '$50$ ns', '$100$ ns', '$200$ ns'], c: 1, a: '$\\sin^2\\frac{\\Omega t}{2}=\\frac12$: $\\;\\Omega t=\\frac\\pi2$, $\\;t=50$ ns',
          w: ['$\\Omega t=\\frac\\pi2$ is a quarter turn in the room', '$t=\\frac{1}{4\\times5\\text{ MHz}}=50$ ns', '$100$ ns is a $\\pi$ pulse: all the way down', '$200$ ns is once round: up again, with a minus sign'],
          an: 'Fifty nanoseconds, a quarter turn. A hundred takes it all the way down. Two hundred brings it back up, with that minus sign. These pulses are also what runs many quantum computers.' },
      ] },

      { t: 'Two spins together', sub: 'And the sound of cold hydrogen', s: [
        { k: 'draw', h: 'Three and one',
          n: 'Put two spins side by side. There are four arrangements. Three of them belong together as total spin one, and one is total spin nought. If the spins feel each other, those two groups have different energies. In hydrogen, the electron and the proton do just that. When an atom drops from one group to the other, it sends out a wave twenty one centimetres long. Dust cannot stop it. With it we have mapped the arms of our own galaxy.',
          items: [
            seg(50, 315, 130, 315, 'dim', { w: 4, at: 1 }), say(90, 345, '4 states', { al: 'c', px: 19, col: 'dim', at: 1 }), dash(132, 315, 178, 235, 'dim', { at: 2 }), dash(132, 315, 178, 470, 'dim', { at: 2.5 }),
            seg(180, 235, 540, 235, 'blue', { w: 4, at: 2 }), seg(180, 470, 540, 470, 'gold', { w: 4, at: 2.5 }), ...pair(205, 190, 1, 1, { at: 2 }), ...pair(310, 190, 1, 0, { at: 2.1 }), say(365, 190, '$+$', { al: 'c', px: 22, at: 2.1 }), ...pair(390, 190, 0, 1, { at: 2.1 }), ...pair(490, 190, 0, 0, { at: 2.2 }), say(180, 135, '$S=1$: three', { px: 23, col: 'blue', at: 2 }),
            ...pair(310, 425, 1, 0, { at: 2.5 }), say(365, 425, '$-$', { al: 'c', px: 22, at: 2.5 }), ...pair(390, 425, 0, 1, { at: 2.5 }), say(180, 503, '$S=0$: one', { px: 23, col: 'gold', at: 2.5 }), arr(500, 240, 500, 464, 'rose', { w: 5, at: 5 }), ...wav(560, 900, 430, 3, 22, 4, 'rose', { at: 5, dur: .2 }), say(730, 480, '$\\lambda=21$ cm', { al: 'c', px: 26, col: 'rose', at: 5 }),
            ...[0, PI].flatMap(a => [{ t: 'path', pts: arm(735, 250, 1, a), col: 'blue', w: 7, at: 7, dur: 2 }, { t: 'path', pts: arm(735, 250, 1, a + 1.2), col: 'dim', w: 3, at: 7, dur: 2 }]), dot(735, 250, 'gold2', { r: 13, at: 7 }) ] },
        { k: 'eq', h: 'Square the sum', at: [1, 2, 3], box: 2,
          lines: ['(\\mathbf S_1+\\mathbf S_2)^2=S_1^2+S_2^2+2\\,\\mathbf S_1\\!\\cdot\\mathbf S_2', '\\mathbf S_1\\!\\cdot\\mathbf S_2=\\frac{\\hbar^2}{2}\\left(S(S+1)-\\tfrac32\\right)=\\begin{cases}+\\frac14\\hbar^2&S=1\\\\[2pt]-\\frac34\\hbar^2&S=0\\end{cases}', '\\hat H=A\\,\\mathbf S_1\\!\\cdot\\mathbf S_2\\;\\Rightarrow\\;\\Delta E=A\\hbar^2'],
          note: '$S_1^2=S_2^2=\\frac12\\cdot\\frac32\\,\\hbar^2=\\frac34\\hbar^2$',
          n: 'How do you get those energies? Never multiply out the components. Square the total instead: the product of the two spins is half of what is left over. Spin one gives plus a quarter, spin nought gives minus three quarters. The gap is exactly one unit.' },
        { k: 'q', q: 'Two spins are in the state $S=0$. You measure both along $x$. The results are', qn: 'Two spins are in the state with total spin nought. You measure both of them along x. What do you find?',
          o: ['always the same', 'always opposite', 'not connected', 'opposite only along $z$'], c: 1, a: 'Always opposite, along any axis you like',
          w: ['Total spin $0$ has no direction, so every axis is alike', 'Along any axis the two parts must add up to $0$', '“Only along $z$” is how it is written, not what it is', 'Each single result is still a fair coin'],
          an: 'Always opposite. Total spin nought has no direction of its own, so what holds along z holds along every axis.' },
        { k: 'xq', ctx: 'In hydrogen the electron and the proton interact with $\\hat H=A\\,\\mathbf S_1\\!\\cdot\\mathbf S_2$, where $A\\hbar^2=5.87\\times10^{-6}$ eV. At $t=0$ the pair is in $|{\\uparrow\\downarrow}\\rangle$. ($h=4.136\\times10^{-15}$ eV s, $c=3.00\\times10^{8}$ m/s)',
          ctxn: 'In hydrogen, the electron and the proton interact, and the gap between total spin one and nought is on the board. At the start the electron is up and the proton is down.',
          parts: [
            { q: 'Write $|{\\uparrow\\downarrow}\\rangle$ with states of definite total spin. What is the chance of $S=0$?', qn: 'Write this state with states of definite total spin. What is the chance of spin nought?', m: 2,
              a: ['B1 $|{\\uparrow\\downarrow}\\rangle=\\frac{1}{\\sqrt2}\\left(|1,0\\rangle+|0,0\\rangle\\right)$', 'B1 Chance $\\frac12$'],
              an: 'It is the sum of the spin one state with m nought and the spin nought state, over root two. So the chance is a half.' },
            { q: 'Find the wavelength of the light sent out from $S=1$ to $S=0$.', qn: 'Find the wavelength of the light sent out from spin one to spin nought.', m: 2,
              a: ['M1 $\\lambda=\\dfrac{hc}{\\Delta E}=\\dfrac{(4.136\\times10^{-15})(3.00\\times10^{8})}{5.87\\times10^{-6}}$', 'A1 $=0.211$ m'],
              an: 'h c over the gap: nought point two one one metres. Twenty one centimetres.' },
            { q: 'Show that the chance of finding $|{\\downarrow\\uparrow}\\rangle$ is $\\sin^2\\frac{\\Delta E\\,t}{2\\hbar}$, and find when it is first $1$.', qn: 'Show that the chance of finding the two spins swapped is a sine squared, and find when it is first one.', m: 5,
              a: ['M1 Each part gets its clock: $\\frac{1}{\\sqrt2}\\left(e^{-i\\Delta E\\,t/\\hbar}|1,0\\rangle+|0,0\\rangle\\right)$', 'M1 $|{\\downarrow\\uparrow}\\rangle=\\frac{1}{\\sqrt2}\\left(|1,0\\rangle-|0,0\\rangle\\right)$', 'A1 $P=\\left|\\frac12\\left(e^{-i\\Delta E\\,t/\\hbar}-1\\right)\\right|^2=\\sin^2\\frac{\\Delta E\\,t}{2\\hbar}$', 'M1 First $1$ at $t=\\dfrac{h}{2\\Delta E}$', 'A1 $=3.5\\times10^{-10}$ s'],
              w: 'The period is $\\frac{h}{\\Delta E}=0.70$ ns; the swap takes half of it.',
              an: 'Two energies, two clocks. Turn spin one by its phase, and multiply by the swapped state, which has a minus sign. You get half of the phase factor minus one, and its square is the sine squared. It is first one after half a period: nought point three five nanoseconds. Ammonia, all over again.' } ] },
        { k: 'sum', at: [0, 1, 2, 3, 4], p: ['$L^2=\\hbar^2l(l+1)$, $\\;L_z=\\hbar m$: a ladder from $-l$ to $l$', 'Rotor: $\\;E_l=\\frac{\\hbar^2l(l+1)}{2I}$, evenly spaced lines', 'Hydrogen: $\\;E_n=-\\frac{13.6\\text{ eV}}{n^2}$, with $n^2$ states', 'Spin $\\frac12$: half the angle, $P=\\cos^2\\frac\\theta2$, and $360^\\circ$ gives $-1$', 'Two spins: square the total, $3+1$ states'],
          n: 'Turning comes in steps, on a ladder with two ends. Molecules show it as a comb of lines. Hydrogen has n squared states for each energy, and for a reason. Spin is the ladder with two rungs, where everything goes by half the angle. Two spins make three and one. And our neutrons? Once round gives minus one, and minus one met plus one in the detector.' },
      ] },
    ],
  });
})();
