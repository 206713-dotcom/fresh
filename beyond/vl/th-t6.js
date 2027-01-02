// Thermal Physics, topic 6 — Crowds of identical particles. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: fermions blue, bosons gold, heat and warm things rose, pressure lime, gravity violet.
(function () {
  const PI = Math.PI, TR = 'rgba(0,0,0,0)', n3 = v => (+v.toFixed(3)).toString(), R = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;                                  // t, but never more than T
  const back = (x0, w, v, ph) => `${n3(x0)}+${n3(w)}*abs(2*(${v}*t+${ph}-floor(${v}*t+${ph}))-1)`;          // to and fro between two walls
  const dot = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, fill: col, col: TR, w: 0.1, at, dur: 0.3 }, o || {});
  const txt = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, al: 'c', px: 20 }, o || {});
  const disc = (x, y, r) => `M${n3(x - r)} ${n3(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  // a curve given by numbers, as a cosine series in the time (0 to T), so a point can run along it
  const ser = (f, T, n = 24) => { const M = 400; let o = ''; for (let k = 0; k <= n; k++) { let u = 0; for (let i = 0; i <= M; i++) u += f(T * i / M) * Math.cos(PI * k * i / M) * (i === 0 || i === M ? 0.5 : 1); u *= (k ? 2 : 1) / M; if (Math.abs(u) > 2e-4) o += `${u < 0 ? '-' : '+'}${n3(Math.abs(u) * 1000)}*cos(${(PI * k / T).toFixed(5)}*t)`; } return `((${o.replace(/^\+/, '')})/1000)`; };
  // heat capacity of a Debye solid in units of 3R, x = T over the Debye temperature
  const debye = x => { if (x < 0.02) return 77.93 * x ** 3; const n = 400, u = 1 / x; let s = 0; for (let i = 0; i < n; i++) { const y = (i + 0.5) * u / n; s += y ** 4 * Math.exp(-y) / (1 - Math.exp(-y)) ** 2; } return 3 * x ** 3 * s * u / n; };

  // a block of copper going cold: atoms settle, electrons do not
  const ATOMS = R(0, 5).flatMap(i => R(0, 4).map(j => [140 + i * 95, 165 + j * 90, i * 1.7 + j * 2.9]));
  const ELEC = [[0.31, 0.1, 0.23, 0.4], [0.27, 0.7, 0.33, 0.1], [0.36, 0.45, 0.19, 0.8], [0.29, 0.9, 0.37, 0.3], [0.33, 0.25, 0.28, 0.6], [0.38, 0.6, 0.21, 0.95], [0.25, 0.05, 0.35, 0.5], [0.34, 0.8, 0.26, 0.2]];
  // one ladder for fermions, one for bosons
  const RUNG = [470, 405, 340, 275, 210], FER = [[0, -1], [0, 1], [1, -1], [1, 1], [2, -1], [2, 1], [3, -1]];
  // allowed momenta as dots: a slice through the ball
  const MOM = [0, 1, 2, 3, 4, 5].map(g => { let d = ''; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const r = Math.hypot(i, j); if (r <= 6 && Math.min(5, Math.floor(Math.max(0, r - 0.01))) === g) d += disc(i * 30, j * 30, 7); } return d; });
  const GRID = (() => { let d = ''; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) d += disc(i * 30, j * 30, 2.5); return d; })();
  // three electron waves in a box that is being squeezed
  const LB = '(0.85+0.15*cos(0.7*t))', wave = (n, y, at) => R(0, 12 * n).map(i => { const q = k => [`95+380*${LB}*${n3(k / (12 * n))}`, n3(y - 34 * Math.sin(PI * k / 12))], a = q(i), b = q(i + 1); return { t: 'line', x1: a[0], y1: +a[1], x2: b[0], y2: +b[1], col: 'blue', w: 3.4, at, dur: 0.05 }; });
  // radius of a white dwarf in km against its mass in suns (Nauenberg's fit)
  const WD = m => `(7827*sqrt(abs((1.44/(${m}))^0.66667-((${m})/1.44)^0.66667)))`, MASS = `(0.3+0.0567*${upTo(20)})`;
  // a row of atoms on springs
  const chain = (y, amp, k, w, col, at) => R(0, 13).map(i => dot(110 + i * 61, `${y}-${amp}*${n3(Math.cos(k * i))}*cos(${w}*t)`, 12, col, at)).concat(R(0, 12).map(i => ({ t: 'line', x1: 110 + i * 61, y1: `${y}-${amp}*${n3(Math.cos(k * i))}*cos(${w}*t)`, x2: 171 + i * 61, y2: `${y}-${amp}*${n3(Math.cos(k * i + k))}*cos(${w}*t)`, col: 'dim', w: 2, at, dur: 0.1 })));
  // the crowd that falls into one state: thirty atoms, T over Tc runs from 1.3 to 0.05
  const BEC = (() => { const N = 30, lv = [392, 334, 276, 218, 160], tt = i => (1.3 - ((N - i - 0.5) / N) ** (2 / 3)) / 0.06; return R(0, N).map(i => { const j = (i * 7) % N, L = lv[j % 5], x0 = 108 + Math.floor(j / 5) * 60 + (j % 5) * 7, x1 = 100 + i * 11.6, s = `(1/(1+exp(-7*(t-${n3(tt(i))}))))`; return dot(`${x0}+${n3(x1 - x0)}*${s}`, `${L - 11}+${469 - L + 11}*${s}`, 7, 'gold', 0.5); }); })();
  const TC = `(1.3-0.06*${upTo(20.8)})`;
  const SINE = (y, ph) => R(0, 40).map(i => ({ t: 'line', x1: 545 + i * 9, y1: `${y}-16*sin(${n3(i * 0.42 + ph)}-3*t)`, x2: 554 + i * 9, y2: `${y}-16*sin(${n3(i * 0.42 + 0.42 + ph)}-3*t)`, col: 'gold', w: 3, at: 4, dur: 0.1 }));

  BVL.add('th-t6', {
    title: 'Crowds of identical particles',
    intro: 'Electrons refuse to share a state. Photons and some atoms love to. That one difference explains why cold metals push back, why dead stars have a heaviest weight, why solids forget how to hold heat, and how a laser beats the Sun.',
    chapters: [
      { t: 'Cold, and still flying', sub: 'A block of copper at absolute zero', s: [
        { k: 'draw', h: 'What is still moving?',
          n: "Take a block of copper, and cool it all the way to absolute zero. Its atoms settle down, just as you'd expect. But look at the loose electrons. The fastest are still doing one thousand five hundred and seventy kilometres a second. That's London to Rome in under a second, in the coldest metal there could ever be. They aren't warm. They simply have nowhere slower to go.",
          items: [
            { t: 'rect', x: 90, y: 120, w: 480, h: 360, col: 'gold', fill: 'rgba(200,120,60,.16)', at: 0 },
            ...ATOMS.map(([x, y, p]) => dot(`${x}+13*exp(-0.42*t)*sin(9*t+${n3(p)})`, `${y}+13*exp(-0.42*t)*cos(8*t+${n3(2 * p)})`, 15, 'rgba(232,189,98,.5)', 0)),
            ...ELEC.map(([v, p, u, q]) => ({ t: 'mover', x: back(102, 456, v, p), y: back(132, 336, u, q), r: 7, col: 'blue', trail: 0.35, at: 0 })),
            { t: 'rect', x: 690, y: 130, w: 34, h: 290, col: 'ink', at: 0 }, { t: 'line', x1: 707, y1: 412, x2: 707, y2: '410-250*exp(-0.5*t)', col: 'rose', w: 20, at: 0, dur: 0.1 },
            txt(740, 412, '$0\\ \\text{K}$', 'rose', 1, { al: 'l', px: 24 }), txt(740, 150, 'temperature', 'dim', 0, { al: 'l' }),
            txt(740, 250, 'top electrons', 'blue', 3, { al: 'l', px: 21 }), txt(740, 290, '$1570\\ \\text{km/s}$', 'blue', 3, { al: 'l', px: 28 }),
            txt(330, 508, 'atoms: gold. loose electrons: blue', 'dim', 2, { px: 18 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say how electrons fill a metal, and how deep the sea goes', 'Explain the push that holds up a dead star, and why it can fail', 'Say why a cold solid takes almost no heat', 'Explain what a condensate and a laser have in common'],
          n: "One rule does that: no two electrons in one state. It holds up dead stars too. The opposite rule gives us lasers, and the coldest stuff ever made." },
      ] },

      { t: 'One to a seat', sub: 'Fermions and the edge of the sea', s: [
        { k: 'draw', h: 'Two kinds of particle',
          n: "Every particle is one of two kinds. Fermions have half a unit of spin: electrons, protons, neutrons. They go one to a state. An electron can spin up or down, so each rung of this ladder takes two, and the next pair has to go higher. Bosons have a whole spin: light, packets of sound, helium atoms. They may all sit in the same state, and given the chance they do.",
          items: [
            txt(250, 130, 'fermions', 'blue', 1, { px: 24 }), txt(710, 130, 'bosons', 'gold', 4, { px: 24 }),
            ...RUNG.map(y => ({ t: 'line', x1: 110, y1: y, x2: 390, y2: y, col: 'dim', w: 3, at: 0 })), ...RUNG.map(y => ({ t: 'line', x1: 570, y1: y, x2: 850, y2: y, col: 'dim', w: 3, at: 0 })),
            { t: 'arrow', x1: 480, y1: 480, x2: 480, y2: 200, col: 'dim', w: 2, at: 0 }, txt(480, 180, 'energy', 'dim', 0, { px: 18 }),
            ...FER.flatMap(([l, s], i) => { const at = [2, 2.4, 3.1, 3.3, 3.5, 3.65, 3.8][i], x = 250 + s * 45, y = `${RUNG[l] - 20}-300*exp(-4*t)`; return [dot(x, y, 14, 'blue', at, { dur: 0.1 }), { t: 'arrow', x1: x + 24, y1: `${RUNG[l] - 20 - s * 14}-300*exp(-4*t)`, x2: x + 24, y2: `${RUNG[l] - 20 + s * 14}-300*exp(-4*t)`, col: 'ink', w: 2.4, at, dur: 0.1 }]; }),
            ...R(0, 7).map(i => dot(596 + i * 38, `450-320*exp(-4*t)`, 14, 'gold', 5 + i * 0.1, { dur: 0.1 })),
            txt(250, 505, 'two to a rung: spin up, spin down', 'blue', 3, { px: 18 }), txt(710, 505, 'no limit', 'gold', 5, { px: 18 }) ] },
        { k: 'draw', h: 'The edge, cold and warm',
          n: "Now ask a state how likely it is to be full. At absolute zero the answer is a cliff. Everything below the edge is full, everything above it is empty, and the edge is called the Fermi energy. Now warm the metal. The edge goes soft, over a width of about k T, and nowhere else. An electron deep down can't take a little energy, because all the seats just above it are taken.",
          items: [
            { t: 'graph', x: 110, y: 140, w: 740, h: 210, xr: [0, 2], yr: [0, 1.15], yt: [[0.5, 'half'], [1, '1']], fns: [], at: 0 },
            { t: 'path', pts: [[110, 167.4], [480, 167.4], [480, 350], [850, 350]], col: 'blue', w: 3.6, at: 1, until: 3.5 },
            { t: 'path', pts: R(0, 121).map(i => [110 + i * 740 / 120, 350 - 182.6 / (Math.exp((i / 60 - 1) / 0.05) + 1)]), col: 'rose', w: 3.6, at: 3.5 },
            txt(126, 120, 'chance the state is full', 'dim', 0, { al: 'l', px: 18 }), txt(850, 378, 'energy', 'dim', 0, { al: 'r', px: 18 }),
            { t: 'line', x1: 480, y1: 160, x2: 480, y2: 480, col: 'gold', w: 2, dash: [6, 6], at: 2 }, txt(480, 505, '$E_F$', 'gold', 2, { px: 24 }),
            ...R(0, 30).filter(i => i < 12 || i > 17).map(i => i < 15 ? dot(122 + i * 24.6, 440, 9, 'blue', 0.3) : { t: 'circle', x: 122 + i * 24.6, y: 440, r: 9, col: 'dim', w: 1.6, at: 0.3 }),
            ...[12, 13, 14, 15, 16, 17].map(i => ({ t: 'circle', x: 122 + i * 24.6, y: 440, r: 9, col: 'dim', w: 1.6, at: 0.3 })),
            ...[12, 13, 14].map(i => dot(122 + i * 24.6, 440, 9, 'blue', 0.3, { until: 3.5 })),
            ...[[12, 1, 0.9], [13, 3, 1.3], [14, 3, 1.1]].map(([i, d, w]) => dot(`${n3(122 + i * 24.6)}+${n3(d * 24.6)}*sin(${w}*t)^2`, `440-30*abs(sin(${2 * w}*t))`, 9, 'rose', 3.5, { dur: 0.05 })),
            { t: 'brace', x1: 420, y1: 392, x2: 540, y2: 392, col: 'rose', at: 4 }, txt(556, 392, 'about $k_BT$', 'rose', 4, { al: 'l', px: 20 }), txt(230, 475, 'locked in', 'blue', 5, { px: 19 }) ] },
        { k: 'eq', h: 'Where the curve comes from',
          lines: ['\\text{one state:}\\quad n=0\\ \\text{or}\\ 1', '\\text{weights:}\\quad 1\\ \\text{and}\\ x,\\qquad x=e^{-(E-\\mu)/k_BT}', '\\langle n\\rangle=\\frac{0\\cdot1+1\\cdot x}{1+x}=\\frac{x}{1+x}', 'f(E)=\\frac{1}{e^{(E-\\mu)/k_BT}+1}'], box: 3, at: [0, 1, 3, 4],
          note: '$\\mu$ is the chemical potential. At absolute zero it is the Fermi energy $E_F$.',
          n: "The whole curve comes from one seat. It's either empty, with weight one, or full, with a Boltzmann weight x. In there, mu is fixed by how many particles you have. The average is x over one plus x. Divide through by x, and there's the Fermi Dirac formula. Keep an eye on that plus one." },
        { k: 'tip', warn: true, h: 'Fast does not mean hot', wrong: 'The electrons are fast because the metal is warm.',
          p: 'They are just as fast at $0\\ \\text{K}$. The low states are full, so the last electrons in must go high. And no force between them is needed.',
          n: "So don't say the electrons are fast because the metal is warm. At absolute zero they're just as fast. They were the last ones in, and the slow seats were gone. No force between them is needed.", strikeAt: 1 },
        { k: 'q', q: 'A copper wire warms from $0\\ \\text{K}$ to $300\\ \\text{K}$. Which of its free electrons take up heat?',
          qn: 'A copper wire warms from absolute zero to three hundred kelvin. Which of its free electrons take up heat?',
          o: ['All of them, equally', 'Only the slowest ones', 'Only those within about $k_BT$ of the top', 'None at all'], c: 2, a: 'Only those within about $k_BT$ of the top',
          w: ['To take energy an electron needs an empty state just above it', 'Only near $E_F$ are there any', 'Sharing equally is the classical gas; the slowest are the most firmly locked in'],
          an: "Only the ones near the top. Taking energy means moving to an empty state, and only they have one close by. Equal shares is the classical gas, and the slowest are buried under everyone else." },
      ] },

      { t: 'How deep is the sea?', sub: 'Counting seats', s: [
        { k: 'draw', h: 'A ball of momenta',
          n: "So how high is the top? We count. In a box only certain momenta are allowed, so draw each one as a dot. The slow ones are near the middle. Now pour in electrons, two to a dot, slowest first. They fill a ball, and the ball grows. When the last one is in, its surface sits at p F, the Fermi momentum.",
          items: [
            { t: 'art', x: 310, y: 312, paths: [{ d: GRID, fill: 'dim', col: TR }], at: 2 },
            { t: 'arrow', x1: 90, y1: 312, x2: 545, y2: 312, col: 'dim', w: 1.8, at: 2 }, { t: 'arrow', x1: 310, y1: 525, x2: 310, y2: 108, col: 'dim', w: 1.8, at: 2 },
            txt(555, 312, '$p_x$', 'dim', 2, { al: 'l' }), txt(324, 112, '$p_y$', 'dim', 2, { al: 'l' }),
            { t: 'art', x: 310, y: 312, paths: MOM.map((d, i) => ({ d, fill: 'blue', col: TR, at: 4 + i * 0.3 })), at: 4, dur: 0.1 },
            { t: 'circle', x: 310, y: 312, r: `20+172*(1-exp(-0.75*t))`, col: 'gold', w: 3, at: 4, dur: 0.1 },
            { t: 'arrow', x1: 310, y1: 312, x2: 446, y2: 176, col: 'rose', w: 4, at: 6 }, txt(462, 166, '$p_F$', 'rose', 6, { al: 'l', px: 26 }),
            txt(630, 200, 'each dot: one allowed', 'ink', 2, { al: 'l' }), txt(630, 228, 'momentum', 'ink', 2, { al: 'l' }), txt(630, 300, 'two electrons to a dot', 'blue', 4, { al: 'l' }), txt(630, 372, 'volume of the ball', 'gold', 5, { al: 'l' }), txt(630, 406, '$=\\tfrac43\\pi p_F^{\\,3}$', 'gold', 5, { al: 'l', px: 24 }) ] },
        { k: 'eq', h: 'The Fermi energy',
          lines: ['N=2\\times\\frac{V}{h^3}\\times\\tfrac43\\pi p_F^{\\,3}', 'p_F=\\hbar\\,(3\\pi^2 n)^{1/3},\\qquad n=\\frac NV', 'E_F=\\frac{p_F^{\\,2}}{2m}=\\frac{\\hbar^2}{2m}\\,(3\\pi^2 n)^{2/3}'], box: 2,
          note: 'Only $n$, the number per cubic metre, and the mass $m$ matter.',
          n: "Two spins, times the number of dots, times the ball. Each dot takes up h cubed over V, so that's the count. Solve for p F, then p squared over two m gives the energy. Look what's in it: how crowded they are, and their mass. No temperature." },
        { k: 'calc', h: 'The sea inside copper', q: 'Copper has $n=8.49\\times10^{28}$ free electrons per m³. Find $E_F$, the speed at the top, and the temperature $T_F=E_F/k_B$. ($\\hbar=1.055\\times10^{-34}$, $m_e=9.11\\times10^{-31}$, SI units)',
          qn: 'Copper has eight point four nine times ten to the twenty eight free electrons per cubic metre. Find the Fermi energy, the top speed, and the Fermi temperature.',
          fig: [
            { t: 'rect', x: 640, y: 150, w: 190, h: 330, col: 'blue', fill: 'rgba(110,170,240,.28)' }, { t: 'line', x1: 640, y1: 150, x2: 830, y2: 150, col: 'rose', w: 3, step: 2 },
            txt(735, 320, '$7.04\\ \\text{eV}$', 'ink', undefined, { px: 26, step: 0 }), txt(735, 498, 'slowest', 'dim', undefined, { px: 17 }), txt(735, 128, '$k_BT$ at 300 K: this thin line', 'rose', undefined, { px: 18, step: 2 }),
            { t: 'arrow', x1: 870, y1: 480, x2: 870, y2: 154, col: 'dim', w: 2 }, txt(884, 320, '$E$', 'dim', undefined, { al: 'l' }) ],
          steps: [
            { s: '$(3\\pi^2n)^{1/3}=1.36\\times10^{10}\\ \\text{m}^{-1}$, so $E_F=\\dfrac{\\hbar^2(1.36\\times10^{10})^2}{2m_e}=7.04\\ \\text{eV}$', why: 'divide joules by $1.602\\times10^{-19}$', n: 'The cube root is one point three six times ten to the ten per metre. That gives seven point zero four electronvolts.' },
            { s: '$v_F=\\sqrt{2E_F/m_e}=1.57\\times10^{6}\\ \\text{m/s}$', why: 'slow next to light, so ordinary mechanics will do', n: 'From that energy, the speed is one point five seven million metres a second. There are our fifteen hundred and seventy kilometres.' },
            { s: '$T_F=\\dfrac{E_F}{k_B}=81\\,700\\ \\text{K}$', why: 'so 300 K is $0.37\\%$ of $T_F$', n: 'And as a temperature, eighty one thousand seven hundred kelvin. To its electrons, a hot summer day is practically absolute zero.' } ] },
        { k: 'draw', h: 'The heat that went missing',
          n: "That clears up an old embarrassment. Classical physics hands every free electron its share of heat, twelve and a half joules per kelvin for a mole. Copper's electrons take about zero point two. Well, only the top layer can move, a share T over T F. Counted carefully, that gives zero point one five, and it grows in step with T. The rest is the crystal, which makes its electrons act heavier.",
          items: [
            ...R(0, 7).flatMap(j => R(0, 8).map(i => dot(110 + i * 38, 480 - j * 34, 11, 'blue', 0))), { t: 'line', x1: 88, y1: 500, x2: 398, y2: 500, col: 'dim', w: 3, at: 0 }, { t: 'line', x1: 88, y1: 500, x2: 88, y2: 180, col: 'dim', w: 3, at: 0 }, { t: 'line', x1: 398, y1: 500, x2: 398, y2: 180, col: 'dim', w: 3, at: 0 },
            ...R(0, 8).map(i => dot(110 + i * 38, 242, 11, 'blue', 0, { until: 3 })), ...R(0, 8).map(i => dot(110 + i * 38, `242-46*sin(${n3(1.1 + 0.17 * (i * 3 % 8))}*t)^2`, 11, 'rose', 3, { dur: 0.05 })),
            txt(243, 150, 'share that can move: $\\dfrac{T}{T_F}$', 'rose', 3, { px: 21 }),
            { t: 'chart', x: 490, y: 170, w: 400, h: 245, vals: [12.5, 0.15, 0.21], labels: ['classical', 'our count', 'measured'], cols: ['dim', 'rose', 'lime'], max: 13, dp: 2, px: 18, at: 1 },
            txt(690, 130, 'heat per mole, $\\text{J/(mol K)}$', 'dim', 1, { px: 19 }), txt(690, 492, '$C=\\dfrac{\\pi^2}{2}Nk_B\\dfrac{T}{T_F}$', 'rose', 4, { px: 22 }) ] },
        { k: 'q', q: 'At $300\\ \\text{K}$ the free electrons of a metal take $0.15\\ \\text{J/(mol K)}$. At $3\\ \\text{K}$ they take',
          qn: 'At three hundred kelvin the electrons of a metal take zero point one five joules per mole per kelvin. What do they take at three kelvin?',
          o: ['$0.15$', '$0.0015$', '$1.5\\times10^{-5}$', '$1.5\\times10^{-7}$'], c: 1, a: '$0.0015\\ \\text{J/(mol K)}$',
          w: ['$C\\propto T$: a hundredth of the temperature, a hundredth of the heat', '$0.15$ treats heat capacity as a fixed property', 'The others use $T^2$ and $T^3$; the cube belongs to the vibrations of the atoms'],
          an: "Zero point zero zero one five. The layer that can move is a hundred times thinner. No change is the classical answer. T cubed is a real law, but it belongs to the atoms." },
      ] },

      { t: 'A star held up by seating', sub: 'Pressure with no heat in it', s: [
        { k: 'draw', h: 'Squeeze the box',
          n: "Locked electrons push back. Here are three electron states in a box, drawn as waves. Now squeeze. Every wave gets shorter, so its momentum goes up, and its energy climbs. Nobody can escape by dropping lower, because lower is full. So squeezing costs energy, and that is a pressure, even at absolute zero. In copper it's thirty eight gigapascals: nearly four hundred thousand atmospheres, in any bit of wire.",
          items: [
            { t: 'line', x1: 95, y1: 130, x2: 95, y2: 490, col: 'ink', w: 6, at: 0 }, { t: 'line', x1: `95+380*${LB}`, y1: 130, x2: `95+380*${LB}`, y2: 490, col: 'lime', w: 6, at: 1, dur: 0.1 },
            ...wave(1, 440, 1), ...wave(2, 315, 1), ...wave(3, 190, 1), { t: 'arrow', x1: `185+380*${LB}`, y1: 315, x2: `103+380*${LB}`, y2: 315, col: 'lime', w: 4, at: 2, dur: 0.3 },
            { t: 'line', x1: 590, y1: 490, x2: 880, y2: 490, col: 'dim', w: 2, at: 1 }, { t: 'arrow', x1: 590, y1: 490, x2: 590, y2: 130, col: 'dim', w: 2, at: 1 }, txt(606, 126, 'energy', 'dim', 1, { al: 'l', px: 18 }),
            ...[1, 2, 3].flatMap(n => [{ t: 'line', x1: 640, y1: `490-${18 * n * n}/${LB}^2`, x2: 850, y2: `490-${18 * n * n}/${LB}^2`, col: 'ink', w: 3, at: 1, dur: 0.1 }, ...[710, 780].map(x => dot(x, `490-${18 * n * n}/${LB}^2`, 11, 'blue', 1))]),
            txt(715, 518, '$P=\\tfrac25\\,nE_F$: in copper, $38\\ \\text{GPa}$', 'lime', 6, { px: 21 }) ] },
        { k: 'draw', h: 'Sirius B, to scale',
          n: "On the left, the Earth. On the right, to the same scale, Sirius B, a star that has burned out. It's smaller than our planet, and heavier than the Sun. One teaspoon of it is twelve tonnes. There's no fire left to hold it up. Gravity pulls in, and all that pushes back is electrons that won't share a seat.",
          items: [
            { t: 'circle', x: 240, y: 300, r: 153, col: 'blue', fill: 'rgba(90,150,210,.3)', at: 0 }, { t: 'art', x: 240, y: 300, paths: [{ d: 'M-90 -75C-60 -115 -10 -100 0 -70C14 -46 -24 -30 -30 0C-36 34 -62 20 -74 -8C-84 -30 -104 -44 -90 -75Z', fill: 'rgba(120,190,120,.55)', col: TR }, { d: 'M30 -20C66 -42 110 -20 104 20C98 58 66 92 46 84C28 74 44 44 30 24C20 8 14 -8 30 -20Z', fill: 'rgba(120,190,120,.55)', col: TR }], at: 0.5 },
            txt(240, 506, 'the Earth: $6371\\ \\text{km}$', 'blue', 0.5, { px: 21 }), { t: 'circle', x: 660, y: 300, r: 140, col: 'ink', fill: 'rgba(225,236,255,.34)', at: 1.5 }, txt(578, 506, 'Sirius B: $5840\\ \\text{km}$', 'ink', 1.5, { px: 21 }), txt(808, 506, '$1.02$ Suns', 'violet', 2.5, { px: 21 }),
            txt(448, 130, 'a teaspoon', 'dim', 3, { px: 19 }), txt(448, 160, '12 tonnes', 'gold', 3, { px: 24 }),
            ...R(0, 8).map(i => { const a = i * PI / 4 + PI / 8, c = Math.cos(a), s = Math.sin(a); return { t: 'arrow', x1: 660 + 190 * c, y1: 300 - 190 * s, x2: 660 + 144 * c, y2: 300 - 144 * s, col: 'violet', w: 4, at: 5 }; }),
            ...R(0, 8).map(i => { const a = i * PI / 4 + PI / 8, c = n3(Math.cos(a)), s = n3(Math.sin(a)); return { t: 'arrow', x1: `660+70*${c}`, y1: `300-70*${s}`, x2: `660+(116+9*sin(3*t))*${c}`, y2: `300-(116+9*sin(3*t))*${s}`, col: 'lime', w: 4, at: 5.5 }; }),
            txt(660, 300, 'electrons', 'lime', 5.5, { px: 19 }), txt(850, 300, 'gravity', 'violet', 5, { px: 19, al: 'l' }) ] },
        { k: 'draw', h: 'More mass, smaller star',
          n: "Now pile on mass, and watch its size. It shrinks. More weight squeezes it tighter. But a tighter squeeze means faster electrons, and by one solar mass the top ones are close to the speed of light. From there their push grows too slowly. The curve dives, and at one point four four suns it hits the floor. That's the Chandrasekhar limit.",
          items: [
            { t: 'graph', x: 100, y: 140, w: 440, h: 340, xr: [0, 1.6], yr: [0, 14000], xt: [[0.5, '0.5'], [1, '1'], [1.44, '1.44']], yt: [[5000, '5000'], [10000, '10 000']], fns: [{ f: WD('x'), a: 0.25, b: 1.44, col: 'blue' }], guides: [{ y: 6371, x1: 1.6, col: 'lime' }], trace: { f: 0, x: MASS }, at: 0 },
            txt(540, 515, 'mass, in Suns', 'dim', 0, { al: 'r', px: 18 }), txt(114, 122, 'radius, km', 'dim', 0, { al: 'l', px: 18 }), txt(112, 342, 'the Earth', 'lime', 0, { px: 16, al: 'l' }),
            { t: 'circle', x: 755, y: 300, r: `${WD(MASS)}/70`, col: 'ink', fill: 'rgba(225,236,255,.34)', at: 0, dur: 0.3 }, { t: 'circle', x: 755, y: 300, r: 91, col: 'lime', w: 1.8, dash: [6, 7], at: 0 },
            txt(755, 502, 'the same star, drawn to scale', 'dim', 1, { px: 18 }), txt(755, 120, 'limit: $1.44$ Suns', 'gold', 4, { px: 24 }) ] },
        { k: 'calc', h: 'Why there has to be a limit', q: 'A star has $N$ electrons, all moving at nearly the speed of light, and two nucleons of mass $m_u$ for each electron. Estimate the largest mass the electrons can hold up. ($m_u=1.66\\times10^{-27}\\ \\text{kg}$, Sun $1.99\\times10^{30}\\ \\text{kg}$)',
          qn: "Estimate the heaviest star that fast electrons can hold up, with two nucleons for each electron.",
          fig: [
            { t: 'graph', x: 620, y: 150, w: 290, h: 320, xr: [0, 4], yr: [-4, 4], fns: [{ f: '1/x', a: 0.25, b: 4, col: 'lime' }, { f: '-1/x', a: 0.25, b: 4, col: 'violet' }], step: 2 },
            txt(910, 335, 'radius $R$', 'dim', undefined, { al: 'r', px: 18, step: 2 }), txt(634, 130, 'total energy', 'dim', undefined, { al: 'l', px: 18, step: 2 }), txt(770, 210, 'light: it swells', 'lime', undefined, { px: 19, step: 2 }), txt(780, 420, 'heavy: it falls in', 'violet', undefined, { px: 19, step: 2 }) ],
          steps: [
            { s: '$p\\approx\\dfrac{\\hbar N^{1/3}}{R}$, so $E_{\\text{kin}}\\approx N\\,pc=\\dfrac{\\hbar cN^{4/3}}{R}$', why: 'each electron has a space $R/N^{1/3}$ to itself', n: 'Each electron has a space of R over the cube root of N, which sets its momentum. Times c, times N, gives the energy.' },
            { s: '$E_{\\text{grav}}\\approx-\\dfrac{GM^2}{R}$, with $M=2m_uN$', why: 'the nucleons carry the weight', n: 'Gravity gives minus G M squared over R, and the mass is two nucleons for each electron.' },
            { s: 'Both go as $\\dfrac1R$', why: 'so shrinking changes neither winner nor loser', n: "And here's the trap. Both go as one over R. Whichever is bigger, is bigger at every size." },
            { s: '$\\hbar cN^{4/3}=G(2m_uN)^2\\ \\Rightarrow\\ N=\\left(\\dfrac{\\hbar c}{4Gm_u^2}\\right)^{3/2}=2.8\\times10^{56}$', why: 'the two are equal at the limit', n: 'Set them equal, and R drops out. N comes to two point eight times ten to the fifty six.' },
            { s: '$M=2m_uN\\approx0.47$ Suns; done properly, $1.44$', why: 'the rough sum ignores how density varies inside', n: "That's about half a Sun. Done properly, with the real density inside, it's one point four four." } ] },
        { k: 'q', q: 'Past the limit, electrons and protons merge and neutrons take over. For such a star $R\\propto\\dfrac{1}{m\\,\\mu^{5/3}}$: $m$ is the mass of the particle that pushes, $\\mu$ the nucleons per pusher (2, then 1). $m_n=1839\\,m_e$. A dwarf of $5840\\ \\text{km}$ would become about',
          qn: 'Past the limit, neutrons take over. The radius goes as one over the mass of the pusher, and one over mu to the five thirds. What does a dwarf of five thousand eight hundred and forty kilometres become?',
          o: ['$3\\ \\text{km}$', '$10\\ \\text{km}$', '$140\\ \\text{km}$', '$5840\\ \\text{km}$'], c: 1, a: '$5840\\times\\dfrac{2^{5/3}}{1839}=10\\ \\text{km}$',
          w: ['$2^{5/3}=3.17$ and $\\tfrac{1}{1839}$ give a factor of $0.0017$', '$3\\ \\text{km}$ forgets the $2^{5/3}$', '$140\\ \\text{km}$ takes a square root of the mass ratio', 'Measured neutron stars: 11 to 13 km'],
          an: "About ten kilometres. The neutron is eighteen hundred times heavier, which shrinks the star, and the change in mu gives back a factor of three. Leave that out, and you get three kilometres. Real ones measure eleven to thirteen: a star the size of a city." },
      ] },

      { t: 'The crowd that likes company', sub: 'One sign changes everything', s: [
        { k: 'eq', h: 'The same sum, with no limit',
          lines: ['\\text{weights:}\\quad 1,\\ x,\\ x^2,\\ x^3,\\ \\dots', '\\langle n\\rangle=\\frac{x+2x^2+3x^3+\\cdots}{1+x+x^2+\\cdots}=\\frac{x}{1-x}', '\\langle n\\rangle=\\frac{1}{e^{(E-\\mu)/k_BT}-1}'], box: 2,
          note: 'The sums only work for $x<1$: so $\\mu$ must stay below the lowest energy.',
          n: "Back to our one seat, but for bosons. Now it can hold as many as you like, so the weights are powers of x. Average them, and you get x over one minus x. The plus has turned into a minus. That's Bose Einstein, and that one sign is the whole difference." },
        { k: 'draw', h: 'Three rules on one graph',
          n: "Put both on a graph, with the plain Boltzmann factor between them. Three dots, all at the same energy. Out on the right, states are nearly empty, and all three agree. If nobody's sharing, the rule about sharing doesn't matter. Now slide left, into the crowd. The fermions level off and never reach one. The bosons take off.",
          items: [
            { t: 'graph', x: 120, y: 140, w: 720, h: 330, xr: [0, 4], yr: [0, 3], xt: [[1, '1'], [2, '2'], [3, '3']], yt: [[1, '1'], [2, '2'], [3, '3']], guides: [{ y: 1, x1: 4 }], fns: [{ f: '1/(exp(x)-1)', a: 0.28, col: 'gold' }, { f: 'exp(-x)', col: 'dim', dash: [7, 7] }, { f: '1/(exp(x)+1)', col: 'blue' }], at: 0 },
            txt(840, 512, '$(E-\\mu)/k_BT$', 'dim', 0, { al: 'r', px: 20 }), txt(136, 120, 'average number in the state', 'dim', 0, { al: 'l', px: 18 }),
            txt(270, 200, 'bosons', 'gold', 0.5, { al: 'l', px: 22 }), txt(350, 385, 'Boltzmann', 'dim', 0.5, { al: 'l', px: 20 }), txt(150, 450, 'fermions', 'blue', 0.5, { al: 'l', px: 22 }),
            ...[['-1', 'gold'], ['', 'ink'], ['+1', 'blue']].map(([s, c]) => { const u = '(2.06+1.7*cos(0.29*t))'; return dot(`120+180*${u}`, `470-110/(exp(${u})${s})`, 8, c, 1); }) ] },
        { k: 'q', q: 'A boson state lies $k_BT$ above $\\mu$. On average it holds how many particles?', qn: 'A boson state lies exactly k T above mu. How many particles does it hold, on average?',
          o: ['$0.27$', '$0.37$', '$0.58$', '$1.58$'], c: 2, a: '$\\dfrac{1}{e-1}=0.58$',
          w: ['$e^1=2.718$, take away 1, turn it over', '$0.27$ has the plus sign: that is a fermion', '$0.37$ is the plain Boltzmann factor $1/e$', '$1.58$ is $e/(e-1)$: one too many'],
          an: "Zero point five eight: one over e minus one. Zero point two seven has the plus sign, so that's a fermion. Zero point three seven is plain Boltzmann." },
      ] },

      { t: 'Sound in packets', sub: 'Why cold solids forget about heat', s: [
        { k: 'draw', h: 'The notes a crystal can play',
          n: "First, bosons made of sound. A crystal is a lot of atoms on springs, and it can only ring with certain waves. Here's a low note. And here's the highest one there is, each atom moving against its neighbour. In copper that's seven million million swings a second. Its energy comes in packets of h f, called phonons. If a packet costs far more than k T, that wave stays silent. It's frozen, and takes no heat.",
          items: [
            ...chain(210, 46, PI / 6, 1.3, 'gold', 2), ...chain(390, 30, PI, 6, 'rose', 3),
            txt(110, 130, 'a low note: small packets', 'gold', 2, { al: 'l', px: 21 }), txt(110, 320, 'the highest note: big packets', 'rose', 3, { al: 'l', px: 21 }), txt(842, 320, '$7.1\\times10^{12}\\ \\text{Hz}$ in copper', 'rose', 4, { al: 'r', px: 20 }),
            txt(480, 470, 'one packet (a phonon): $E=hf$', 'ink', 5, { px: 22 }), txt(480, 506, 'frozen when $hf\\gg k_BT$', 'blue', 6, { px: 22 }) ] },
        { k: 'draw', h: 'Waking the waves',
          n: "So count the waves that are awake. Each dot is one wave, with low notes in the middle. The awake ones fill a ball, and its radius grows in step with the temperature. Twice as warm, eight times as many waves. So the heat capacity goes as T cubed. But a crystal runs out of waves, at the dashed line. There's nobody left to wake, and the curve goes flat.",
          items: [
            { t: 'art', x: 260, y: 315, paths: [{ d: R(-6, 7).flatMap(i => R(-6, 7).filter(j => Math.hypot(i, j) <= 6).map(j => disc(i * 29, j * 29, 4))).join(''), fill: 'dim', col: TR }], at: 0.5 },
            { t: 'circle', x: 260, y: 315, r: 184, col: 'ink', w: 2, dash: [7, 7], at: 0.5 }, { t: 'circle', x: 260, y: 315, r: `184*${upTo(18, '(t+1)').replace(/^/, '(') + '/18)'}`, col: 'gold', fill: 'rgba(232,189,98,.34)', w: 3, at: 1.5, dur: 0.3 },
            { t: 'graph', x: 560, y: 150, w: 330, h: 300, xr: [0, 1.3], yr: [0, 1.1], xt: [[0.5, '0.5'], [1, '1']], yt: [[0.5, 'half'], [1, '3R']], guides: [{ y: 1, x1: 1.3 }], fns: [], at: 1.5 },
            { t: 'path', pts: R(0, 66).map(i => [560 + i / 65 * 330, 450 - debye(Math.max(0.001, i / 50)) * 300 / 1.1]), col: 'gold', w: 3.4, at: 1.5, dur: 2 }, dot(`560+330/1.3*${upTo(23)}/18+14.1`.replace('+14.1', `+${n3(330 / 1.3 / 18)}`), `450-272.7*${ser(t => debye(Math.min(24, t + 1) / 18), 30)}`, 8, 'ink', 1.5),
            txt(890, 485, '$T/\\theta_D$', 'dim', 1.5, { al: 'r', px: 20 }), txt(576, 130, 'heat capacity', 'dim', 1.5, { al: 'l', px: 18 }), txt(650, 420, '$C\\propto T^3$', 'gold', 4, { al: 'l', px: 24 }), txt(325, 520, 'last wave: the Debye temperature $\\theta_D$', 'ink', 5, { px: 19 }) ] },
        { k: 'calc', h: 'A coin and a diamond', q: 'Debye temperatures: copper $343\\ \\text{K}$, diamond $2230\\ \\text{K}$. Compare their heat capacities per atom at $30\\ \\text{K}$. Then find copper\'s at $300\\ \\text{K}$. (Cold: $C=\\tfrac{12\\pi^4}{5}R(T/\\theta_D)^3$)',
          qn: 'The Debye temperature of copper is three hundred and forty three kelvin. For diamond it is two thousand two hundred and thirty. Compare their heat capacities at thirty kelvin, then find copper at three hundred.',
          fig: [
            { t: 'circle', x: 680, y: 290, r: 104, col: 'gold', w: 2, dash: [6, 6] }, { t: 'circle', x: 860, y: 290, r: 104, col: 'blue', w: 2, dash: [6, 6] },
            { t: 'circle', x: 680, y: 290, r: 9.1, col: 'gold', fill: 'gold', step: 0 }, { t: 'circle', x: 860, y: 290, r: 1.4, col: 'blue', fill: 'blue', step: 0 },
            txt(680, 160, 'copper', 'gold'), txt(860, 160, 'diamond', 'blue'), txt(770, 425, 'awake at 30 K, out of all', 'dim', undefined, { px: 18, step: 0 }), txt(680, 455, '$0.087$', 'gold', undefined, { step: 0 }), txt(860, 455, '$0.013$', 'blue', undefined, { step: 0 }) ].map(o => o.x === 680 || o.x === 860 ? Object.assign(o, { x: o.x === 680 ? 690 : 850 }, o.r === 104 ? { r: 78 } : o.r === 9.1 ? { r: 6.8 } : {}) : o),
          steps: [
            { s: '$T/\\theta_D=0.087$ and $0.013$: both below $0.1$', why: 'only then is the cube law allowed', n: 'Test first. T over the Debye temperature is under a tenth for both, so the cube law holds.' },
            { s: '$\\dfrac{C_{\\text{Cu}}}{C_{\\text{dia}}}=\\left(\\dfrac{2230}{343}\\right)^3=275$', why: 'the constants and $T$ cancel', n: "Everything cancels but the Debye temperatures, cubed. Copper takes two hundred and seventy five times more. Diamond's stiff bonds make its packets too big." },
            { s: 'At $300\\ \\text{K}$ the cube law says $1300\\ \\text{J/(mol K)}$', why: 'nonsense: $T/\\theta_D=0.87$', n: 'Now put three hundred kelvin into it, and out comes thirteen hundred. Nonsense: the waves have nearly run out.' },
            { s: '$C\\approx3R=24.9$; the full curve gives $23.4\\ \\text{J/(mol K)}$', why: 'the old rule of Dulong and Petit', n: 'Up there it is close to three R, twenty four point nine. The full Debye curve gives twenty three point four.' } ] },
      ] },

      { t: 'When they pile in', sub: 'Condensates and lasers', s: [
        { k: 'draw', h: 'Nowhere else to go',
          n: "Now bosons you can't make or destroy: real atoms. Cool the gas. All the upper states together can hold only so many, and that number falls as T to the three halves. At the critical temperature they're full. From then on, each atom squeezed out has one place left: the lowest state. It never fills up. Millions of atoms, one single state: a Bose Einstein condensate. It's pure counting.",
          items: [
            ...[392, 334, 276, 218, 160].map(y => ({ t: 'line', x1: 90, y1: y, x2: 460, y2: y, col: 'dim', w: 2.4, at: 0 })), { t: 'line', x1: 90, y1: 480, x2: 460, y2: 480, col: 'gold', w: 5, at: 0 },
            ...BEC.map(o => Object.assign(o, { at: 1 })), txt(275, 506, 'the lowest state', 'gold', 4, { px: 20 }), txt(90, 126, 'upper states', 'dim', 2, { al: 'l', px: 19 }),
            { t: 'graph', x: 560, y: 160, w: 320, h: 280, xr: [0, 1.4], yr: [0, 1.1], xt: [[0.5, '0.5'], [1, '1']], yt: [[0.5, 'half'], [1, 'all']], fns: [{ f: '(1-x^1.5+abs(1-x^1.5))/2', col: 'gold' }], trace: { f: 0, x: TC }, at: 1 },
            txt(880, 478, '$T/T_c$', 'dim', 1, { al: 'r', px: 20 }), txt(576, 138, 'share in the lowest state', 'dim', 1, { al: 'l', px: 18 }), txt(740, 230, '$1-\\left(\\dfrac{T}{T_c}\\right)^{3/2}$', 'gold', 5, { al: 'l', px: 22 }) ] },
        { k: 'tbl', h: 'Does the count work? $\\;k_BT_c=\\frac{2\\pi\\hbar^2}{m}\\left(\\frac{n}{2.612}\\right)^{2/3}$',
          rows: [['Crowd', 'The formula says', 'What was found'], ['Rubidium gas, $2.8\\times10^{19}$ per m³', '$170\\ \\text{nK}$', 'a condensate, Boulder, June 1995'], ['Liquid helium-4, $145\\ \\text{kg/m}^3$', '$3.13\\ \\text{K}$', 'flows without friction below $2.17\\ \\text{K}$']],
          n: "Does it work? For a thin gas of rubidium, counting says a hundred and seventy billionths of a kelvin. In nineteen ninety five, in Boulder, they got there. Liquid helium ought to turn at three point one kelvin. It does at two point one seven, then creeps up the wall of its cup and out." },
        { k: 'draw', h: 'How a laser beats the Sun',
          n: "Light plays the same game. Look at one state of green sunlight. Picture a hundred and forty five of them, and on average one holds a photon. Hot as it is, the Sun spreads its light thin. Now a laser pointer. It puts three thousand million photons into one state, all in step. It isn't hotter. It just shares, and electrons never could.",
          items: [
            txt(255, 130, 'sunlight: one photon in 145 states', 'rose', 1, { px: 18 }), ...R(0, 145).map(i => ({ t: 'circle', x: 105 + (i % 15) * 21.5, y: 175 + Math.floor(i / 15) * 31, r: 7, col: 'dim', w: 1.4, at: 2, dur: 0.3 })), dot(105 + 8 * 21.5, 175 + 4 * 31, 8, 'rose', 2.6),
            txt(725, 130, 'laser: $3\\times10^{9}$ photons in one state', 'gold', 5, { px: 18 }), ...[200, 265, 330, 395].flatMap(y => SINE(y, 0)), { t: 'line', x1: 500, y1: 120, x2: 500, y2: 480, col: 'dim', w: 1.6, dash: [6, 7], at: 4 },
            txt(725, 465, 'all in step', 'gold', 5, { px: 21 }), txt(480, 515, 'one milliwatt of red light, in step for a microsecond', 'dim', 5, { px: 17 }) ] },
        { k: 'q', q: 'A gas of bosons is cooled below $T_c$. Why do so many atoms end up in the lowest state?', qn: 'A gas of bosons is cooled below its critical temperature. Why do so many atoms end up in the lowest state?',
          o: ['They attract one another and stick', 'The upper states can hold no more', 'The gas turns into a liquid', 'Each atom has stopped'], c: 1, a: 'The upper states can hold no more',
          w: ['What the upper states can hold falls as $T^{3/2}$; the surplus has one place to go', 'It would happen with no attraction at all', 'Nothing becomes a liquid: it is one shared state, and even the lowest state has some motion'],
          an: "The upper states are full up. The leftover atoms have only the lowest state. They needn't attract, it isn't a liquid, and even the lowest state keeps a little motion." },
        { k: 'tip', h: 'Compare before you calculate',
          p: 'Write the ratio first. $T\\ll T_F$: degenerate, so no $\\tfrac32Nk_B$. $T<\\tfrac{\\theta_D}{10}$: cube law. $T\\gg\\theta_D$: $3R$. $T<T_c$: condensate.',
          n: "Exam habit: before any formula, compare T with the Fermi temperature, the Debye temperature or the critical temperature. That ratio picks the formula for you." },
        { k: 'tip', more: true, h: 'Nineteen, on a boat',
          p: 'Chandrasekhar worked out the limit on the voyage from India to England in 1930. In 1935 Eddington ridiculed it in public. Nobel Prize: 1983.',
          n: "The star limit was found by a nineteen year old on a boat: Chandrasekhar, sailing from India to Cambridge in nineteen thirty. Five years later Arthur Eddington mocked it in public, and the room believed him. The Nobel Prize came in nineteen eighty three." },
      ] },

      { t: 'Your turn: sodium', sub: 'An exam question, and the whole story', s: [
        { k: 'xq', ctx: 'Sodium has $2.54\\times10^{28}$ free electrons per m³. ($\\hbar=1.055\\times10^{-34}\\ \\text{J s}$, $m_e=9.11\\times10^{-31}\\ \\text{kg}$, $k_B=1.38\\times10^{-23}\\ \\text{J/K}$, $1\\ \\text{eV}=1.60\\times10^{-19}\\ \\text{J}$)',
          ctxn: 'Sodium has two point five four times ten to the twenty eight free electrons per cubic metre.',
          parts: [
            { q: 'Find its Fermi energy in eV.', qn: 'Find its Fermi energy in electronvolts.', m: 2, a: ['M1 $E_F=\\dfrac{\\hbar^2}{2m_e}(3\\pi^2n)^{2/3}$ with $(3\\pi^2n)^{1/3}=9.09\\times10^{9}\\ \\text{m}^{-1}$', 'A1 $E_F=3.15\\ \\text{eV}$'], an: 'The method mark is for the formula with numbers in. The answer is three point one five electronvolts.' },
            { q: 'Show that at $300\\ \\text{K}$ the electron gas is degenerate.', qn: 'Show that at three hundred kelvin the gas is degenerate.', m: 2, a: ['M1 $T_F=E_F/k_B=3.66\\times10^{4}\\ \\text{K}$', 'A1 $300\\ \\text{K}$ is $0.8\\%$ of $T_F$, so $T\\ll T_F$'], w: 'You need the comparison, not just the number.', an: 'The Fermi temperature is thirty six thousand six hundred kelvin. Then say that three hundred is far below it.' },
            { q: 'Explain why its electrons add so little to the heat capacity.', qn: 'Explain why its electrons add so little to the heat capacity.', m: 3, a: ['B1 To take energy an electron needs an empty state above it', 'B1 Below $E_F$ the states are full', 'B1 So only a share of about $T/T_F$, near the top, can take heat'], an: 'One mark each: an electron needs an empty state, the ones below are full, so only a share T over T F near the top can take heat.' } ] },
        { k: 'sum', p: ['Fermions: one to a state. $f=\\dfrac{1}{e^{(E-\\mu)/k_BT}+1}$', '$E_F=\\dfrac{\\hbar^2}{2m}(3\\pi^2n)^{2/3}$; only the top layer can take heat', '$P=\\tfrac25nE_F$ holds up white dwarfs, up to $1.44$ Suns', 'Bosons: no limit. The $+1$ becomes $-1$', 'Cold solids: $C\\propto T^3$; then flat at $3R$', 'Below $T_c$ the surplus piles into one state'],
          n: "So, one question: may they share? Fermions say no. They fill up from the bottom, take almost no heat, and can hold up a star, up to a point. Bosons say yes. Sound wakes as T cubed in a cold crystal, and atoms with nowhere to go all take the same state." },
      ] },
    ],
  });
})();
