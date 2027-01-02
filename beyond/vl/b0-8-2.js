// BPhO Round 0, 8.2, Nuclei and decay. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: protons rose, neutrons and beta blue, alpha and helium gold, gamma and the background lime, results green.
(function () {
  const PI = Math.PI, N = v => String(+v.toFixed(3));
  const loop = (T, p = 0) => `(t+${p}-${T}*floor((t+${p})/${T}))`, cl = u => `((abs(${u})-abs((${u})-1)+1)/2)`;
  // a small nucleus: p protons and n neutrons packed round (x, y)
  const nuc = (x, y, p, n, r, o = {}) => { const T = p + n, L = []; let used = 0; for (let i = 0; i < T; i++) { const red = Math.round((i + 1) * p / T) > used; if (red) used++; const R = r * 1.02 * Math.sqrt(i + .35), a = i * 2.39996 + (o.a || 0); L.push({ t: 'circle', x: x + R * Math.cos(a), y: y + R * Math.sin(a), r, fill: red ? 'rose' : 'blue', col: '#0a1914', w: 1.2, dur: .4, ...o.i }); } return L; };
  // the road from uranium to Pb-206: eight alphas, six betas
  const road = [[92, 238], [90, 234], [91, 234], [92, 234], [90, 230], [88, 226], [86, 222], [84, 218], [82, 214], [83, 214], [84, 214], [82, 210], [83, 210], [84, 210], [82, 206]];
  const RX = Z => 130 + (Z - 80.5) / 12.5 * 740, RY = A => 460 - (A - 203) / 38 * 340, RU = loop(10);
  const along = f => N(f(road[0])) + road.slice(1).map((q, i) => `${f(q) - f(road[i]) < 0 ? '-' : '+'}${N(Math.abs(f(q) - f(road[i])))}*${cl(`(${RU}/0.55-${i})`)}`).join('');
  // 64 nuclei in the order in which they go
  const order = Array.from({ length: 64 }, (_, i) => (i * 37 + 11) % 64), goes = i => { const k = order.indexOf(i); return k < 32 ? 1.1 + k / 32 * 1.8 : k < 48 ? 3.4 + (k - 32) / 16 * .7 : k < 56 ? 4.4 + (k - 48) / 8 * .6 : k < 60 ? 5.4 + (k - 56) / 4 * .6 : null; };
  // tiles at 1, 2 and 3 steps from a small source at (110, 300)
  const Q = (d, y, z) => [110 + d + .8 * z, 300 - y - .34 * z], tile = (n, at) => { const d = 205 * n, h = .17 * d, L = [{ t: 'path', pts: [Q(d, h, -h), Q(d, h, h), Q(d, -h, h), Q(d, -h, -h)], close: true, fill: 'rgba(120,170,230,.22)', col: 'blue', w: 2.4, at }]; for (let k = 1; k < n; k++) { const q = -h + 2 * h * k / n, a = Q(d, h, q), b = Q(d, -h, q), c = Q(d, q, -h), e = Q(d, q, h); L.push({ t: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col: 'blue', w: 2, at }, { t: 'line', x1: c[0], y1: c[1], x2: e[0], y2: e[1], col: 'blue', w: 2, at }); } return L; };
  const ray = (y, z, p) => { const e = Q(700, 700 * y, 700 * z), u = `(${loop(3.6, p)}/3.6)`; return { t: 'mover', x: `110+${N(e[0] - 110)}*${u}`, y: `300${e[1] < 300 ? '-' : '+'}${N(Math.abs(e[1] - 300))}*${u}`, r: 6, col: 'lime', at: 0 }; };
  const sc = (p, x0, y0, c) => `${x0}+${p[0]}*${c}`;
  const U = [[130, 375, -2.6], [250, 440, 0.4], [390, 380, 2.5], [490, 450, -1.2]];
  const rc = loop(5);
  const pow = ['1', '2', '4', '8', '16', '32', '64'];

  BVL.add('b0-8-2', {
    title: 'Nuclei and decay',
    intro: 'The gas in a party balloon is old radiation. Follow it back to uranium, and do decay chains, half-lives, background, mixtures, distance and missing mass without a calculator.',
    chapters: [
      { t: 'The gas in the balloon', sub: 'Where helium comes from', s: [
        { k: 'draw', h: 'Where did this gas come from?',
          n: "Here's a party balloon. The helium inside it came out of the ground. And before that, nearly every atom of it was shot out of a nucleus. Deep in the rock there's a little uranium. Now and then, one of those nuclei throws out an alpha particle. It slows down, picks up two electrons, and now it's a helium atom. So at every party you've been to, there was old radiation tied to a string. Here's the puzzle. How many helium atoms does one uranium atom make before it's finished?",
          items: [
            { t: 'rect', x: 60, y: 310, w: 520, h: 190, col: 'dim', fill: 'rgba(150,130,100,.20)', at: 1 }, { t: 'text', x: 70, y: 288, s: 'rock, far down', col: 'dim', px: 18, at: 1 },
            ...U.map(u => ({ t: 'circle', x: u[0], y: u[1], r: 17, col: 'violet', fill: 'violet', at: 3 })), { t: 'text', x: 158, y: 362, s: 'uranium', col: 'violet', px: 18, at: 3 },
            ...U.map((u, i) => ({ t: 'mover', x: `${u[0]}+${N(74 * Math.cos(u[2]))}*${cl(`(${loop(5, i * 1.3)}/1.1)`)}`, y: `${u[1]}${Math.sin(u[2]) < 0 ? '-' : '+'}${N(Math.abs(58 * Math.sin(u[2])))}*${cl(`(${loop(5, i * 1.3)}/1.1)`)}`, r: 7, col: 'gold', at: 4 })),
            { t: 'text', x: 330, y: 335, s: 'alpha particles', col: 'gold', px: 18, al: 'l', at: 4 },
            { t: 'art', x: 760, y: 235, paths: [{ d: 'M0 -125C75 -125 108 -70 108 -15C108 55 40 112 0 128C-40 112 -108 55 -108 -15C-108 -70 -75 -125 0 -125Z', fill: 'rgba(230,110,130,.28)', col: 'rose', w: 3 }, { d: 'M0 128L-10 142H10Z', fill: 'rose', col: 'rose' }, { d: 'M0 142C-22 190 24 215 2 275', col: 'ink', w: 2, len: 200 }], at: 0 },
            ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ t: 'mover', x: `760+62*sin(${[1, 1.37, .83, 1.52, 1.17, .71, 1.29, .93][i]}*t+${[0, 2.1, 4.4, 1.2, 5.6, 3.3, .7, 4.9][i]})`, y: `222+70*sin(${[1.21, .77, 1.43, 1.05, .88, 1.31, .69, 1.57][i]}*t+${[1.1, 5.2, .4, 3.6, 2.5, 4.6, 6, 1.9][i]})`, r: 6, col: 'gold', at: 1 })),
            { t: 'text', x: 610, y: 135, s: 'helium', col: 'gold', al: 'c', at: 1 },
            { t: 'text', x: 100, y: 150, s: 'one uranium atom:', px: 24, at: 7 }, { t: 'text', x: 100, y: 200, s: 'how many helium atoms?', px: 24, col: 'gold', at: 8 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Count alphas and betas in a long chain with two subtractions', 'Halve without a calculator, and take the background off', 'Pull apart two isotopes in one pot', 'Handle gamma rays, distance and missing mass'],
          n: "You'll answer that in half a minute, with two subtractions. Then half-life with no calculator, two isotopes in one pot, and some mass that goes missing." },
      ] },

      { t: 'Two small numbers', sub: 'Charge below, mass above', s: [
        { k: 'draw', h: 'Carbon, twice',
          n: "Every nucleus carries two numbers. This is carbon twelve. The bottom one counts the protons, six. It sets the charge, and it decides the element. The top one counts protons and neutrons together, twelve. That sets the mass. Now slip in two more neutrons. It still has six protons, so it's still carbon. But it's carbon fourteen, an isotope: same chemistry, more mass.",
          items: [
            ...nuc(240, 250, 6, 6, 21, { i: { at: 0 } }), { t: 'text', x: 240, y: 400, s: '$^{12}_{\\ 6}\\text{C}$', al: 'c', px: 46, at: 1 },
            { t: 'arrow', x1: 120, y1: 440, x2: 196, y2: 416, col: 'rose', at: 2 }, { t: 'text', x: 60, y: 465, s: '6 protons: the charge', col: 'rose', px: 19, at: 2 },
            { t: 'arrow', x1: 120, y1: 352, x2: 190, y2: 378, col: 'gold', at: 4 }, { t: 'text', x: 60, y: 335, s: '12 in all', col: 'gold', px: 19, at: 4 },
            ...nuc(660, 250, 6, 6, 21, { i: { at: 6 } }), ...[12, 13].map(i => { const a = i * 2.39996, R = N(21.42 * Math.sqrt(i + .35)); return { t: 'circle', x: `660+(${R}+70*exp(-2*t))*${N(Math.cos(a))}`, y: `250+(${R}+70*exp(-2*t))*${N(Math.sin(a))}`, r: 21, fill: 'blue', col: '#0a1914', w: 1.2, dur: .3, at: 6.2 + (i - 12) * .4 }; }),
            { t: 'text', x: 660, y: 400, s: '$^{14}_{\\ 6}\\text{C}$', al: 'c', px: 46, at: 8 }, { t: 'text', x: 660, y: 475, s: 'same $Z$, two more neutrons: an isotope', al: 'c', px: 19, at: 8 },
            { t: 'text', x: 400, y: 130, s: 'proton', col: 'rose', px: 18, al: 'c', at: 2 }, { t: 'text', x: 500, y: 130, s: 'neutron', col: 'blue', px: 18, al: 'c', at: 4 } ] },
        { k: 'draw', h: 'Charge per mass',
          n: "A favourite question is charge divided by mass, which is called specific charge. In a ratio the constants cancel, so just compare charge with nucleons. A proton: one over one. An alpha: two over four, a half. Carbon twelve: six over twelve, a half again. Uranium: ninety two over two hundred and thirty eight, under a half, because heavy nuclei carry spare neutrons. So the proton beats every other nucleus. And an electron? About eighteen hundred times the proton. Its bar would go through the roof.",
          items: [
            { t: 'line', x1: 110, y1: 430, x2: 860, y2: 430, col: 'dim', w: 2, at: 0 },
            ...[['proton', '$\\tfrac11$', 1, 'rose', 2], ['alpha', '$\\tfrac24$', .5, 'gold', 3], ['carbon-12', '$\\tfrac{6}{12}$', .5, 'blue', 4], ['uranium-238', '$\\tfrac{92}{238}$', .387, 'violet', 5]].flatMap((b, i) => { const x = 140 + i * 145, h = 240 * b[2]; return [{ t: 'rect', x, y: 430 - h, w: 84, h, col: b[3], fill: b[3], at: b[4] }, { t: 'text', x: x + 42, y: 455, s: b[0], al: 'c', px: 18, at: b[4] }, { t: 'text', x: x + 42, y: 400 - h, s: b[1], al: 'c', px: 26, at: b[4] }]; }),
            { t: 'rect', x: 740, y: 100, w: 84, h: 330, col: 'lime', fill: 'lime', at: 7 }, { t: 'text', x: 782, y: 455, s: 'electron', al: 'c', px: 18, at: 7 }, { t: 'text', x: 835, y: 200, s: '$\\times1840$', col: 'lime', at: 8 }, { t: 'arrow', x1: 860, y1: 180, x2: 860, y2: 110, col: 'lime', at: 9 },
            { t: 'text', x: 300, y: 500, s: 'compare $\\dfrac{\\text{units of charge}}{\\text{nucleons}}$', px: 21, at: 1 } ] },
        { k: 'q', q: 'The ion $^{4}\\text{He}^{+}$ has lost one electron. Its specific charge, as a fraction of the proton\'s, is', qn: "A helium four atom has lost just one electron. What is the specific charge of this ion, as a fraction of the proton's?",
          o: ['$1$', '$\\tfrac12$', '$\\tfrac14$', '$\\tfrac18$'], c: 2, a: 'A quarter: one charge, four nucleons', w: ['One electron gone: one unit of charge', 'Four nucleons: $\\tfrac14$, against $\\tfrac11$ for the proton', '$\\tfrac12$ is the bare nucleus, with both electrons gone'],
          an: "A quarter. It has lost one electron, so it has one unit of charge, on four nucleons. A half is the bare nucleus, and that's the trap. The bottom number counts protons, not the charge on an ion." },
      ] },

      { t: 'Three ways out', sub: 'And the book-keeping', s: [
        { k: 'draw', h: 'Alpha, beta, gamma',
          n: "An unstable nucleus has three common ways to calm down. Alpha: two protons and two neutrons leave as one lump. It's slow and heavy, and a sheet of paper stops it. Beta minus: a neutron turns into a proton, and a fast electron shoots out. That one takes a few millimetres of aluminium. Gamma: a photon, with no charge and no nucleons. Thick metal only thins gamma rays out, and some always get through.",
          items: [
            { t: 'rect', x: 350, y: 150, w: 6, h: 320, col: 'ink', fill: 'ink', at: 2 }, { t: 'text', x: 353, y: 125, s: 'paper', al: 'c', px: 18, at: 2 },
            { t: 'rect', x: 530, y: 150, w: 22, h: 320, col: 'blue', fill: 'rgba(150,180,210,.5)', at: 4 }, { t: 'text', x: 541, y: 125, s: 'aluminium', al: 'c', px: 18, at: 4 },
            { t: 'rect', x: 700, y: 150, w: 90, h: 320, col: 'dim', fill: 'rgba(130,130,150,.45)', at: 6 }, { t: 'text', x: 745, y: 125, s: 'thick metal', al: 'c', px: 18, at: 6 },
            ...[190, 310, 430].map((y, i) => ({ t: 'circle', x: 120, y, r: 22, col: 'violet', fill: 'violet', at: [1, 3, 5][i] })),
            { t: 'text', x: 66, y: 190, s: '$\\alpha$', col: 'gold', px: 30, al: 'c', at: 1 }, { t: 'text', x: 66, y: 310, s: '$\\beta^-$', col: 'blue', px: 30, al: 'c', at: 3 }, { t: 'text', x: 66, y: 430, s: '$\\gamma$', col: 'lime', px: 30, al: 'c', at: 5 },
            ...[[-8, -8, 'rose'], [8, 8, 'rose'], [8, -8, 'blue'], [-8, 8, 'blue']].map(q => ({ t: 'circle', x: `${150 + q[0]}+182*${cl(`(${loop(4)}/2)`)}`, y: 190 + q[1], r: 8, fill: q[2], col: '#0a1914', w: 1, at: 1, dur: .3 })),
            { t: 'mover', x: `150+372*${cl(`(${loop(3.6)}/1.5)`)}`, y: 310, r: 6, col: 'blue', at: 3 }, { t: 'text', x: 240, y: 340, s: 'electron', al: 'c', col: 'blue', px: 17, at: 3 },
            ...[0, 1.2, 2.4].map((p, i) => ({ t: 'mover', x: `150+${i === 1 ? 600 : 750}*${cl(`(${loop(3.6, p)}/${i === 1 ? 1.6 : 2})`)}`, y: 418 + 12 * i, r: 5, col: 'lime', at: 5 })),
            { t: 'text', x: 240, y: 465, s: 'photons', al: 'c', col: 'lime', px: 17, at: 5 }, { t: 'text', x: 240, y: 155, s: 'helium nucleus', al: 'c', col: 'gold', px: 17, at: 1 },
            { t: 'text', x: 480, y: 508, s: 'gamma: both numbers stay the same', al: 'c', col: 'lime', px: 19, at: 5.5 } ] },
        { k: 'eq', h: 'Tops balance, bottoms balance', lines: ['{}^{A}_{Z}\\text{X}\\;\\to\\;{}^{A-4}_{Z-2}\\text{Y}\\;+\\;{}^{4}_{2}\\text{He}', '{}^{A}_{Z}\\text{X}\\;\\to\\;{}^{\\ \\ \\ A}_{Z+1}\\text{Y}\\;+\\;{}^{\\ \\,0}_{-1}\\text{e}'],
          note: 'In beta minus a light neutral particle leaves too. It changes neither number.', at: [1, 2],
          n: "Now the book-keeping, where both lines have to add up. For alpha, the top drops by four and the bottom drops by two. For beta minus, the top stays, and the bottom goes up by one. Up, because the electron counts as minus one. Lose something negative, and you're more positive." },
        { k: 'calc', h: 'Uranium to the end', q: 'Uranium-238 ($Z = 92$) decays step by step until it is $^{206}_{\\ 82}\\text{Pb}$, which is stable. How many $\\alpha$ and how many $\\beta^-$ decays?',
          qn: 'Uranium two hundred and thirty eight has ninety two protons. It decays step by step to a stable nucleus, P b, with two hundred and six nucleons and eighty two protons. How many alphas, and how many betas?',
          fig: [ { t: 'text', x: 750, y: 160, s: '$^{238}_{\\ 92}\\text{U}$', al: 'c', px: 44 }, { t: 'arrow', x1: 750, y1: 205, x2: 750, y2: 375, col: 'dim' }, { t: 'text', x: 750, y: 420, s: '$^{206}_{\\ 82}\\text{Pb}$', al: 'c', px: 44 }, { t: 'text', x: 775, y: 265, s: '$8\\alpha$', col: 'gold', px: 28, step: 0 }, { t: 'text', x: 775, y: 320, s: '$6\\beta^-$', col: 'blue', px: 28, step: 2 } ],
          steps: [
            { s: 'Top line: $238 - 206 = 32 = 8\\times4$', why: 'only $\\alpha$ changes the top, so 8 $\\alpha$', n: 'Start at the top, because only alphas touch it. It falls by thirty two, and that is eight fours. Eight alphas.' },
            { s: 'Bottom line: $92 - 16 = 76$', why: 'eight $\\alpha$ take 2 each', n: 'Those eight alphas pull the bottom down by sixteen, to seventy six.' },
            { s: '$76 + 6 = 82$: 6 $\\beta^-$', why: 'each $\\beta^-$ adds 1', n: "But we have to end at eighty two. So the betas lift it by six, one each. Six betas." } ] },
        { k: 'draw', h: 'The real road',
          n: "And here's the real road. Protons along the bottom, nucleons up the side. Every alpha goes down four and left two. Every beta slides one to the right. Now follow the dot: a zigzag at the top, a long slide down through radon, and a wriggle at the end. Count the gold steps. There are eight. So that's your balloon: eight helium atoms from every uranium atom.",
          items: [
            { t: 'graph', x: 130, y: 120, w: 740, h: 340, xr: [80.5, 93], yr: [203, 241], fns: [], xt: [[82, '82'], [84, '84'], [86, '86'], [88, '88'], [90, '90'], [92, '92']], yt: [[206, '206'], [214, '214'], [222, '222'], [230, '230'], [238, '238']], at: 1 },
            { t: 'text', x: 870, y: 508, s: 'proton number', al: 'r', px: 18, at: 1 }, { t: 'text', x: 142, y: 118, s: 'nucleon number', px: 18, at: 1 },
            ...road.slice(1).map((q, i) => { const a = road[i], al = q[1] !== a[1]; return { t: 'arrow', x1: RX(a[0]), y1: RY(a[1]), x2: RX(q[0]), y2: RY(q[1]), col: al ? 'gold' : 'blue', w: al ? 3 : 2.6, at: 2 + i * .17, dur: .5 }; }),
            { t: 'text', x: RX(92) + 14, y: RY(238) - 8, s: 'U', col: 'violet', px: 22, at: 1 }, { t: 'text', x: RX(86) + 22, y: RY(222) + 14, s: 'radon', px: 18, at: 4 }, { t: 'text', x: RX(82) + 24, y: RY(206) + 4, s: 'Pb-206, stable', px: 18, at: 4 },
            { t: 'text', x: 560, y: 410, s: '$\\alpha$: down 4, left 2', col: 'gold', at: 2 }, { t: 'text', x: 560, y: 440, s: '$\\beta^-$: right 1', col: 'blue', at: 3 },
            { t: 'mover', x: along(q => RX(q[0])), y: along(q => RY(q[1])), r: 9, col: 'ink', at: 4 },
            { t: 'text', x: 250, y: 190, s: '8 gold steps, 8 helium atoms', col: 'gold', px: 22, at: 6 } ] },
        { k: 'q', q: 'A nucleus emits one $\\alpha$ and two $\\beta^-$, in some order. What is left is', qn: 'A nucleus gives out one alpha and two beta minus particles, in some order. What is left?',
          o: ['an isotope of the element you started with', 'exactly the nuclide you started with', 'the element two places further on', 'the element two places back'], c: 0, a: 'An isotope of the starting element',
          w: ['Bottom: down 2, then up 2. The same element', 'Top: down 4. A lighter isotope', 'The order makes no difference'],
          an: "An isotope of the element you started with. The bottom goes down two and back up two, so the element is the same. But the top has dropped by four, so it can't be the same nuclide." },
      ] },

      { t: 'One coin for each nucleus', sub: 'Half-life, and the ladder of twos', s: [
        { k: 'draw', h: 'Sixty-four nuclei',
          n: "Here are sixty four nuclei, and for each one, chance tosses a coin. You can't say which goes next, and nor can anybody else. But you can say how many. After one half-life, thirty two are left. After two, sixteen. After three, eight. After four, four. They don't get tired. A nucleus that has lasted a billion years has the same chance tomorrow as a fresh one.",
          items: [
            ...Array.from({ length: 64 }, (_, i) => { const x = 95 + (i % 8) * 46, y = 145 + Math.floor(i / 8) * 46; return [{ t: 'circle', x, y, r: 15, col: 'dim', w: 1.4, dur: .3, at: 0 }, { t: 'circle', x, y, r: 15, col: 'gold', fill: 'gold', dur: .3, at: 0, ...(goes(i) ? { until: goes(i) } : {}) }]; }).flat(),
            { t: 'graph', x: 560, y: 140, w: 330, h: 310, xr: [0, 4.4], yr: [0, 70], fns: [{ f: '64*2^(-x)', col: 'gold' }], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], yt: [[8, '8'], [16, '16'], [32, '32'], [64, '64']], at: 2 },
            ...[[1, 32, 3], [2, 16, 4], [3, 8, 5], [4, 4, 6]].map(q => ({ t: 'circle', x: 560 + q[0] / 4.4 * 330, y: 450 - q[1] / 70 * 310, r: 7, fill: 'ink', col: 'ink', at: q[2] })),
            { t: 'text', x: 575, y: 128, s: 'nuclei left', px: 18, at: 2 }, { t: 'text', x: 890, y: 498, s: 'time in half-lives', al: 'r', px: 18, at: 2 } ] },
        { k: 'draw', h: 'The ladder of twos',
          n: "So with no calculator, you need the ladder of twos. One, two, four, eight, sixteen, thirty two, sixty four. Say an activity has to fall from five thousand six hundred to one hundred. That's a factor of fifty six. Fifty six lies between thirty two and sixty four. So it takes between five half-lives and six. If the half-life is six hours, that's between thirty and thirty six hours. Only one option will be in there.",
          items: [
            ...pow.flatMap((p, i) => [{ t: 'rect', x: 100 + i * 110, y: 330 - i * 30, w: 92, h: 50, col: 'blue', at: 1 + i * .12 }, { t: 'text', x: 146 + i * 110, y: 356 - i * 30, s: p, al: 'c', px: 26, at: 1 + i * .12 }, { t: 'text', x: 146 + i * 110, y: 402, s: String(i), al: 'c', col: 'dim', px: 20, at: 1 + i * .12 }]),
            { t: 'text', x: 100, y: 432, s: 'number of half-lives', col: 'dim', px: 18, at: 1 },
            { t: 'text', x: 100, y: 145, s: '$\\dfrac{5600}{100} = 56$', px: 26, col: 'gold', at: 2.5 },
            { t: 'hl', x: 642, y: 138, w: 220, h: 104, at: 4 }, { t: 'text', x: 752, y: 118, s: '56 is in here', al: 'c', col: 'gold', at: 4 },
            { t: 'text', x: 480, y: 470, s: '$5\\times6 = 30\\ \\text{h}$', px: 24, al: 'r', at: 6 }, { t: 'text', x: 520, y: 470, s: '$6\\times6 = 36\\ \\text{h}$', px: 24, at: 6.3 }, { t: 'text', x: 500, y: 512, s: 'about 35 h', al: 'c', px: 22, col: 'green', at: 6.8 } ] },
        { k: 'q', q: 'An activity falls from $960\\ \\text{Bq}$ to $60\\ \\text{Bq}$ in 12 hours. The half-life is', qn: 'An activity falls from nine hundred and sixty becquerels to sixty, in twelve hours. What is the half-life?',
          o: ['$0.75\\ \\text{h}$', '$2.4\\ \\text{h}$', '$4\\ \\text{h}$', '$3\\ \\text{h}$'], c: 3, a: '$3\\ \\text{h}$', w: ['$960\\to480\\to240\\to120\\to60$: four arrows', '$12/4 = 3\\ \\text{h}$', '$2.4$ counts the five numbers; $0.75$ is $12/16$'],
          an: "Three hours. Nine sixty, four eighty, two forty, one twenty, sixty. Four steps in twelve hours. Two point four comes from counting the five numbers, and nought point seven five from dividing by sixteen." },
      ] },

      { t: 'What the counter really shows', sub: 'Background, and two isotopes at once', s: [
        { k: 'draw', h: 'It clicks with nothing there',
          n: "Take the sample away, and the counter still clicks. That's the background, from rocks, the air and space, and it doesn't decay with your sample. Put the sample back, and the count falls. But it settles down onto the background, not onto zero. Only the height above that line halves. So subtract first. If the question asks what the counter will show, add it back at the end.",
          items: [
            { t: 'graph', x: 130, y: 130, w: 560, h: 330, xr: [0, 34], yr: [0, 720], fns: [{ f: '20+640*2^(-x/8)', col: 'gold' }], trace: { x: `34*${loop(9)}/9` }, xt: [[8, '8'], [16, '16'], [24, '24'], [32, '32']], yt: [[340, '340'], [660, '660']], at: 2 },
            { t: 'line', x1: 130, y1: 450.8, x2: 690, y2: 450.8, col: 'lime', w: 3, dash: [9, 7], at: 1 }, { t: 'text', x: 705, y: 440, s: 'background: 20', col: 'lime', at: 1 },
            { t: 'text', x: 145, y: 118, s: 'counts per minute', px: 18, at: 0 }, { t: 'text', x: 690, y: 508, s: 'time in hours', al: 'r', px: 18, at: 2 },
            { t: 'line', x1: 130 + 8 / 34 * 560, y1: 450.8, x2: 130 + 8 / 34 * 560, y2: 304, col: 'rose', w: 3, at: 4 }, { t: 'text', x: 274, y: 395, s: '320', col: 'rose', at: 4 },
            { t: 'line', x1: 138, y1: 450.8, x2: 138, y2: 157.5, col: 'rose', w: 3, at: 4 }, { t: 'text', x: 150, y: 395, s: '640', col: 'rose', at: 4 },
            { t: 'line', x1: 130 + 16 / 34 * 560, y1: 450.8, x2: 130 + 16 / 34 * 560, y2: 377.5, col: 'rose', w: 3, at: 4 }, { t: 'text', x: 406, y: 420, s: '160', col: 'rose', at: 4 },
            { t: 'text', x: 560, y: 180, s: '1. subtract', px: 22, at: 5 }, { t: 'text', x: 560, y: 218, s: '2. halve', px: 22, at: 5.3 }, { t: 'text', x: 560, y: 256, s: '3. add it back, if asked', px: 22, at: 6 } ] },
        { k: 'calc', h: 'Subtract, then halve', q: 'A counter beside a sample shows $660$ counts per minute. A day later it shows $100$. The background is $20$. Find the half-life.',
          qn: 'A counter beside a sample shows six hundred and sixty counts per minute. Twenty four hours later, it shows one hundred. The background is twenty. What is the half-life?',
          fig: [ { t: 'text', x: 610, y: 170, s: 'counter: $660\\ \\ \\ldots\\ \\ 100$', px: 21 }, { t: 'text', x: 610, y: 225, s: 'sample: $640\\ \\ \\ldots\\ \\ 80$', col: 'gold', px: 21, step: 0 }, ...['640', '320', '160', '80'].flatMap((s, i) => [{ t: 'text', x: 620 + i * 82, y: 330, s, al: 'c', px: 23, col: 'gold', step: 1 }, ...(i ? [{ t: 'arrow', x1: 563 + i * 82, y1: 330, x2: 595 + i * 82, y2: 330, col: 'rose', w: 2.4, step: 1 }, { t: 'text', x: 579 + i * 82, y: 365, s: String(i), al: 'c', col: 'rose', step: 1 }] : [])]) ],
          steps: [
            { s: '$660 - 20 = 640$ and $100 - 20 = 80$', why: 'the background never halves', n: 'Subtract. Six hundred and forty, and eighty.' },
            { s: '$640\\to320\\to160\\to80$: three halvings', why: 'count the arrows', n: 'Halve your way down. Three twenty, one sixty, eighty. Three steps.' },
            { s: '$24/3 = 8\\ \\text{h}$', why: 'three half-lives fill the day', n: "So three half-lives fit in the day, and one is eight hours. Forget to subtract, and you get nearly nine. That'll be one of the options, too." } ] },
        { k: 'tip', warn: true, h: 'Count the arrows', wrong: '$640,\\ 320,\\ 160,\\ 80$: four numbers, so four half-lives.', p: 'Half-lives are the gaps between the numbers. Four numbers have three gaps.', strikeAt: 1,
          n: "There are four numbers on the page, so people write four half-lives. No. The half-lives are the gaps. Four numbers, three gaps." },
        { k: 'draw', h: 'Two isotopes in one pot',
          n: "Now mix two isotopes. The first halves every hour. The second halves every four hours. Each keeps its own time, and the counter adds them up. So the total drops fast at first. Then it levels off into a long tail, and the tail is nearly all the slow one. So what is the half-life of the mixture? It hasn't got one. And never, ever average the two.",
          items: [
            { t: 'graph', x: 130, y: 130, w: 620, h: 330, xr: [0, 9], yr: [0, 1080], fns: [{ f: '640*2^(-x)', col: 'rose' }], xt: [[1, '1'], [4, '4'], [8, '8']], yt: [[360, '360'], [640, '640'], [1000, '1000']], at: 1 },
            { t: 'graph', x: 130, y: 130, w: 620, h: 330, xr: [0, 9], yr: [0, 1080], fns: [{ f: '360*2^(-x/4)', col: 'blue' }], at: 2 },
            { t: 'graph', x: 130, y: 130, w: 620, h: 330, xr: [0, 9], yr: [0, 1080], fns: [{ f: '640*2^(-x)+360*2^(-x/4)', col: 'gold' }], trace: { x: `9*${loop(8)}/8` }, at: 3 },
            { t: 'text', x: 145, y: 118, s: 'counts per minute, background removed', px: 18, at: 0 }, { t: 'text', x: 750, y: 508, s: 'time in hours', al: 'r', px: 18, at: 1 },
            { t: 'text', x: 290, y: 448, s: 'quick', col: 'rose', al: 'r', px: 19, at: 1 }, { t: 'text', x: 765, y: 436, s: 'slow', col: 'blue', px: 19, at: 2 }, { t: 'text', x: 255, y: 235, s: 'total', col: 'gold', at: 3 },
            { t: 'text', x: 480, y: 180, s: 'no single half-life', px: 24, at: 7 }, { t: 'text', x: 480, y: 225, s: 'never average them', px: 24, col: 'rose', at: 8 } ] },
        { k: 'calc', h: 'Unmixing', q: 'That mixture gives $1000$ counts per minute now and $220$ after 4 hours. Half-lives: 1 h and 4 h. How much of the $1000$ was each?',
          qn: 'That mixture gives one thousand counts per minute now, and two hundred and twenty after four hours. The half-lives are one hour and four hours. How much of the thousand came from each?',
          fig: [ { t: 'graph', x: 620, y: 160, w: 290, h: 250, xr: [0, 5.4], yr: [0, 1080], fns: [{ f: '640*2^(-x)+360*2^(-x/4)', col: 'gold' }], xt: [[4, '4']], yt: [[220, '220'], [1000, '1000']], guides: [{ x: 4, y1: 220 }, { y: 220, x1: 4 }] }, { t: 'text', x: 632, y: 145, s: 'counts per minute', px: 17 }, { t: 'text', x: 910, y: 452, s: 'hours', al: 'r', px: 17 } ],
          steps: [
            { s: 'Now: $p + q = 1000$', why: '$p$ quick, $q$ slow', n: 'Call them p for the quick one and q for the slow one. Now, p plus q is a thousand.' },
            { s: 'Later: $\\dfrac{p}{16} + \\dfrac q2 = 220$', why: 'four half-lives of one, one of the other', n: 'Four hours is four half-lives for p, a sixteenth. But only one for q, a half. Those add up to two hundred and twenty.' },
            { s: '$\\times16$: $\\ p + 8q = 3520$', why: 'clear the fractions', n: 'Times sixteen, and the fractions are gone. p plus eight q is three thousand, five hundred and twenty.' },
            { s: '$7q = 2520$, so $q = 360$, $p = 640$', why: 'subtract the first line', n: "Subtract the first line. Seven q is two thousand, five hundred and twenty. So q is three sixty, and p is six forty. With four options, you could just put one in and see if it works." } ] },
      ] },

      { t: 'Distance, and missing mass', sub: 'Two squares to remember', s: [
        { k: 'draw', h: 'The same rays, more tiles',
          n: "Gamma rays fly off in straight lines. Here's a tiny source, and one tile that catches some rays. Go twice as far, and the same rays cover four tiles. Three times as far, nine tiles. So each tile gets a quarter, and then a ninth. The count goes as one over distance squared. That's for gamma rays in air. Alphas give up after a few centimetres.",
          items: [
            { t: 'circle', x: 110, y: 300, r: 11, fill: 'violet', col: 'violet', at: 0 }, { t: 'text', x: 110, y: 335, s: 'source', al: 'c', col: 'violet', px: 18, at: 1 },
            ...[[.17, .17], [-.17, -.17], [.17, -.17], [-.17, .17]].map(q => { const e = Q(620, 620 * q[0], 620 * q[1]); return { t: 'line', x1: 110, y1: 300, x2: e[0], y2: e[1], col: 'dim', w: 1.4, at: 1 }; }),
            ...tile(1, 1), ...tile(2, 2), ...tile(3, 3),
            ray(0.1, .05, 0), ray(-.1, .08, 1.2), ray(.03, -.1, 2.4), ray(-.04, -.03, .6), ray(.12, .12, 1.8), ray(-.12, -.12, 3),
            { t: 'text', x: 315, y: 470, s: '$d$: all', al: 'c', px: 21, at: 1 }, { t: 'text', x: 520, y: 470, s: '$2d$: $\\tfrac14$ each', al: 'c', px: 21, at: 4 }, { t: 'text', x: 730, y: 470, s: '$3d$: $\\tfrac19$ each', al: 'c', px: 21, at: 4.5 },
            { t: 'text', x: 110, y: 150, s: 'count $\\propto\\dfrac{1}{d^2}$', px: 26, col: 'green', at: 5 } ] },
        { k: 'q', q: 'A counter $30\\ \\text{cm}$ from a small $\\gamma$ source shows $440$ counts per minute. The background is $40$. At $60\\ \\text{cm}$ it shows', qn: 'A counter thirty centimetres from a small gamma source shows four hundred and forty counts per minute. The background is forty. What does it show at sixty centimetres?',
          o: ['$110$', '$140$', '$240$', '$100$'], c: 1, a: '$100 + 40 = 140$', w: ['Source alone: $440 - 40 = 400$', 'Twice as far: $400/4 = 100$, then add $40$ back', '$110$ quarters the background; $240$ uses $1/d$; $100$ forgets to add it back'],
          an: "A hundred and forty. Take off forty: four hundred. Twice as far, a quarter: one hundred. And the background is still there, so put the forty back. One hundred and ten divides the background by four as well, and rocks don't care where you put your source." },
        { k: 'draw', h: 'The bits weigh less',
          n: "Last piece. Weigh a nucleus. Then let it decay, and weigh all the bits once they've stopped. The bits are lighter. Count the nucleons, and not one is missing, yet the mass has gone down. What's missing has left as energy, and the exchange rate is c squared: nine times ten to the sixteen. So one gram is nine times ten to the thirteen joules. A big power station could run its reactor for about eight hours on that one gram.",
          items: [
            { t: 'line', x1: 300, y1: 210, x2: 300, y2: 450, col: 'dim', w: 5, at: 0 }, { t: 'line', x1: 230, y1: 452, x2: 370, y2: 452, col: 'dim', w: 6, at: 0 },
            ...[['0', { at: 0, until: 3 }, { at: 1, until: 3 }, { at: 2, until: 3 }], [`(30*${cl('((t-.5)/1.5)')})`, { at: 3 }, { at: 3 }, { at: 3 }]].flatMap(([tilt, A, B, C]) => [
              { t: 'line', x1: 130, y1: `200+${tilt}`, x2: 470, y2: `200-${tilt}`, col: 'ink', w: 5, dur: .2, ...A },
              ...[[130, '+'], [470, '-']].flatMap(q => [[-52], [52]].map(d => ({ t: 'line', x1: q[0], y1: `200${q[1]}${tilt}`, x2: q[0] + d[0], y2: `340${q[1]}${tilt}`, col: 'dim', w: 2, dur: .2, ...A })).concat([{ t: 'line', x1: q[0] - 62, y1: `340${q[1]}${tilt}`, x2: q[0] + 62, y2: `340${q[1]}${tilt}`, col: 'ink', w: 4, dur: .2, ...A }])),
              { t: 'circle', x: 130, y: `306+${tilt}`, r: 30, fill: 'violet', col: 'violet', dur: .2, ...B }, { t: 'circle', x: 452, y: `310-${tilt}`, r: 27, fill: 'violet', col: 'violet', dur: .2, ...C }, { t: 'circle', x: 500, y: `326-${tilt}`, r: 11, fill: 'gold', col: 'gold', dur: .2, ...C }]),
            { t: 'circle', x: 300, y: 200, r: 8, fill: 'gold', col: 'gold', at: 0 },
            { t: 'text', x: 130, y: 490, s: 'before', al: 'c', px: 19, at: 1 }, { t: 'text', x: 470, y: 490, s: 'after: all the bits', al: 'c', px: 19, at: 2 },
            { t: 'text', x: 610, y: 170, s: '$E = \\Delta m\\,c^2$', px: 32, col: 'green', at: 5 }, { t: 'text', x: 610, y: 245, s: '$c^2 = 9\\times10^{16}\\ \\text{m}^2\\,\\text{s}^{-2}$', px: 22, at: 5.5 },
            { t: 'text', x: 610, y: 320, s: '$10^{-3}\\ \\text{kg}\\times c^2$', px: 22, at: 6 }, { t: 'text', x: 610, y: 365, s: '$= 9\\times10^{13}\\ \\text{J}$', px: 24, col: 'gold', at: 6.4 }, { t: 'text', x: 610, y: 430, s: '$\\div\\ 3\\ \\text{GW}\\approx 8\\ \\text{hours}$', px: 22, at: 7 } ] },
        { k: 'q', q: 'A fuel rod releases $1.8\\times10^{14}\\ \\text{J}$. Take $c = 3\\times10^8\\ \\text{m s}^{-1}$. By how much does its mass fall?', qn: 'A fuel rod releases one point eight times ten to the fourteen joules. By how much does its mass fall?',
          o: ['$2\\ \\text{g}$', '$2\\ \\text{mg}$', '$2\\ \\text{kg}$', '$600$ tonnes'], c: 0, a: '$2\\times10^{-3}\\ \\text{kg} = 2\\ \\text{g}$', w: ['$\\dfrac{1.8\\times10^{14}}{9\\times10^{16}} = 2\\times10^{-3}\\ \\text{kg}$', '$600$ tonnes divides by $c$, not $c^2$', 'Or: twice the energy of one gram'],
          an: "Two grams. Divide by nine times ten to the sixteen, and you get two times ten to the minus three, in kilograms. Six hundred tonnes divides by c only once, and would be quite a fuel rod." },
      ] },

      { t: 'Olympiad corner and a full question', sub: 'Who gets the energy, and where is the source?', s: [
        { k: 'draw', h: 'The light one runs off with the energy',
          n: "A nucleus sits still, then splits. The momentum was zero, so it stays zero, and the two pieces go off with equal and opposite p. Kinetic energy is p squared over two m. Same p, so less mass means more energy. Here it's two hundred and eight nucleons against four. So the alpha gets fifty two times as much. The daughter just shuffles backwards.",
          items: [
            { t: 'line', x1: 80, y1: 270, x2: 880, y2: 270, col: 'dim', w: 1.4, dash: [5, 7], at: 0 },
            { t: 'circle', x: `400-9*${cl(`((${rc}-1)/3)`)}`, y: 210, r: 38, fill: 'violet', col: 'violet', at: 0 }, { t: 'circle', x: `432+440*${cl(`((${rc}-1)/3)`)}`, y: 210, r: 12, fill: 'gold', col: 'gold', at: 0 },
            { t: 'text', x: 400, y: 150, s: '208', al: 'c', col: 'violet', at: 1 }, { t: 'text', x: 470, y: 150, s: '4', al: 'c', col: 'gold', at: 1 },
            { t: 'arrow', x1: 400, y1: 300, x2: 270, y2: 300, col: 'violet', at: 1.5 }, { t: 'arrow', x1: 440, y1: 300, x2: 570, y2: 300, col: 'gold', at: 1.5 }, { t: 'text', x: 335, y: 328, s: '$p$', al: 'c', col: 'violet', at: 1.5 }, { t: 'text', x: 505, y: 328, s: '$p$', al: 'c', col: 'gold', at: 1.5 },
            { t: 'text', x: 90, y: 400, s: '$E_k = \\dfrac{p^2}{2m}$', px: 26, at: 2 },
            { t: 'rect', x: 340, y: 385, w: 468, h: 34, col: 'gold', fill: 'gold', at: 5 }, { t: 'text', x: 340, y: 438, s: 'alpha: 52 parts', col: 'gold', px: 19, at: 5 }, { t: 'rect', x: 340, y: 465, w: 9, h: 34, col: 'violet', fill: 'violet', at: 6 }, { t: 'text', x: 362, y: 482, s: 'daughter: 1 part', col: 'violet', px: 19, at: 6 } ] },
        { k: 'tip', oly: true, h: 'A source you cannot see', p: 'A grain sits at depth $x$ inside a case. Then $C = \\dfrac{k}{(d+x)^2}$, so $\\dfrac{1}{\\sqrt C} = \\dfrac{d+x}{\\sqrt k}$. Plot $\\dfrac{1}{\\sqrt C}$ against $d$. It is straight, and it reaches zero at $d = -x$.',
          n: "Your source is a grain somewhere inside a metal case, and you can only measure from the front. So the true distance is d plus x, and you don't know x. Plot one over the square root of the count, against d. You get a straight line, and it hits the distance axis at minus x. You've measured how deep the grain is, without opening the case." },
        { k: 'tip', h: 'Round 0: write the factors side by side', p: 'Time gives $\\tfrac12$, $\\tfrac14$, $\\tfrac18$. Distance gives $\\tfrac14$, $\\tfrac19$. Background: off first, on last. Most wrong options are the same sum with one factor left out.',
          n: "For Round Zero, write your factors side by side before you multiply. One for time, one for distance, and the background off first and on last. Most of the wrong options are your own sum with one piece missing." },
        { k: 'xq', ctx: 'In the style of Round 0. A counter $10\\ \\text{cm}$ from a small $\\gamma$ source shows $1620$ counts per minute. Six hours later the counter is at $20\\ \\text{cm}$ and shows $120$. The background is $20$. What is the half-life?',
          ctxn: 'In the style of Round Zero. A counter ten centimetres from a small gamma source shows one thousand, six hundred and twenty counts per minute. Six hours later the counter is at twenty centimetres, and it shows one hundred and twenty. The background is twenty. What is the half-life?',
          fig: [ { t: 'circle', x: 600, y: 350, r: 10, fill: 'violet', col: 'violet' }, { t: 'rect', x: 690, y: 332, w: 60, h: 36, col: 'gold' }, { t: 'rect', x: 820, y: 332, w: 60, h: 36, col: 'gold2' }, { t: 'mover', x: `610+80*${loop(2)}/2`, y: 350, r: 4, col: 'lime' }, { t: 'text', x: 720, y: 390, s: '1620', al: 'c', col: 'gold' }, { t: 'text', x: 850, y: 390, s: '120, later', al: 'c', col: 'gold2', px: 18 }, { t: 'text', x: 720, y: 312, s: '10 cm', al: 'c', px: 18 }, { t: 'text', x: 850, y: 312, s: '20 cm', al: 'c', px: 18 },
            ...['A}\\quad 1.5\\ \\text{h}', 'B}\\quad 2\\ \\text{h}', 'C}\\quad 3\\ \\text{h}', 'D}\\quad 6\\ \\text{h}'].map((o, i) => ({ t: 'text', x: 640 + (i % 2) * 150, y: 440 + 48 * Math.floor(i / 2), s: `$\\text{${o}$`, px: 22 })) ],
          parts: [
            { q: 'What would the source alone have given at $20\\ \\text{cm}$ if it had not decayed?', qn: 'First: what would the source alone have given at twenty centimetres, if it had not decayed?', m: 3, a: ['M1 Background off: $1620 - 20 = 1600$', 'M1 Twice as far: divide by $4$', 'A1 $400$ counts per minute'],
              an: 'Background off gives sixteen hundred. Twice as far means a quarter. So four hundred, if nothing had decayed.' },
            { q: 'So what is the half-life? Which slip gives A?', qn: 'Then choose the half-life, and say which slip gives option A.', m: 3, a: ['M1 It gives $120 - 20 = 100$, and $400\\to200\\to100$ is two half-lives', 'A1 $6/2 = 3\\ \\text{h}$: option C', 'B1 A is $1600\\to100$, four halvings: the distance was forgotten'],
              w: 'B is $1600\\to800$ for the distance, as if the count went as $1/d$.',
              an: "It really gives one hundred. Four hundred, two hundred, one hundred: two half-lives in six hours. So three hours, option C. Option A goes from sixteen hundred to one hundred, and blames time for what distance did." } ] },
        { k: 'sum', p: ['Top line first: only $\\alpha$ changes it. Then fix the bottom with $\\beta^-$', 'Background off, halve, background back on', 'Count gaps, and trap the answer on the ladder of twos', 'Mixtures: each isotope by its own clock, then add', '$\\gamma$ goes as $1/d^2$; missing mass gives $\\Delta m\\,c^2$'],
          n: "So, top line first for the alphas, then fix the bottom with betas. Background off, halve, background on. Count gaps. Let each isotope keep its own time. And about that balloon. A lump of uranium smaller than a golf ball will make enough helium for seven of them. You only have to wait four and a half billion years. So do the questions while you're waiting." },
      ] },
    ],
  });
})();
