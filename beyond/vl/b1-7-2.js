// BPhO Round 1, 7.2: Atoms, ions and nuclei. Colours: electrons blue, nuclei rose, the odd lines and the answer gold, helium violet, equilibrium lime.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(1), C = { al: 'c' };
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o);
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o);
  const A = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const wl = nm => f1(120 + (nm - 400) * 2.6);
  // the water in a bucket: thin upright lines whose top follows an expression in t
  const water = (x, w, yb, lev, at, col) => Array.from({ length: Math.round(w / 7) }, (_, i) => L(x + 5 + i * 7, yb - 5, x + 5 + i * 7, `${yb - 5}-${lev}`, col || 'blue', at, { w: 8, dur: .1 }));
  const pail = (x, w, yt, yb, at) => ({ t: 'path', pts: [[x - 2, yt], [x - 2, yb], [x + w + 4, yb], [x + w + 4, yt]], col: 'ink', w: 3, at });
  // one layer of salt
  const salt = (x0, y0, d, nx, ny, at) => Array.from({ length: nx * ny }, (_, k) => { const i = k % nx, j = Math.floor(k / nx), na = (i + j) % 2 === 0; return { t: 'circle', x: x0 + i * d, y: y0 + j * d, r: na ? d * .2 : d * .32, fill: na ? 'rose' : 'green', col: na ? 'rose' : 'green', at }; });
  const grid = (x0, y0, d, nx, ny, at) => [...Array.from({ length: nx }, (_, i) => L(x0 + i * d, y0 - 14, x0 + i * d, y0 + (ny - 1) * d + 14, 'dim', at, { w: 1.4 })), ...Array.from({ length: ny }, (_, j) => L(x0 - 14, y0 + j * d, x0 + (nx - 1) * d + 14, y0 + j * d, 'dim', at, { w: 1.4 }))];
  // isochron: the share that has decayed
  const S = '(0.45*(1-exp(-0.22*t)))';

  BVL.add('b1-7-2', {
    title: 'Atoms, ions and nuclei',
    intro: 'A star with lines nobody could explain, a uranium mine that had been used before, the Curies\' tonnes of ore, and the distance between two ions in a grain of salt. Small differences that give away big things.',
    chapters: [
      { t: 'The star with too many lines', sub: 'And a ratio of 4.0016', s: [
        { k: 'draw', h: 'Hydrogen, and something extra',
          n: "Here are the visible lines of hydrogen, photographed in a lab. Red, blue green, and two violets. Now the light of a very hot star, seen in eighteen ninety six. The same lines. And between them, extra ones, that no hydrogen on Earth had ever shown. So people said it was strange hydrogen, found only in stars. Nearly twenty years later a young Dane said no. That's helium, with one electron gone.",
          items: [
            T(120, 128, 'hydrogen, in a lab (wavelengths in nm)', 'dim', 0, { px: 18 }), { t: 'rect', x: 110, y: 148, w: 720, h: 84, col: 'dim', at: 0 },
            L(wl(656.5), 152, wl(656.5), 228, 'rose', 1, { w: 5 }), L(wl(486.3), 152, wl(486.3), 228, 'blue', 1.2, { w: 5 }), L(wl(434.2), 152, wl(434.2), 228, 'violet', 1.5, { w: 5 }), L(wl(410.3), 152, wl(410.3), 228, 'violet', 1.6, { w: 5 }),
            T(wl(656.5), 254, '656', 'dim', 1, { al: 'c', px: 17 }), T(wl(486.3), 254, '486', 'dim', 1.2, { al: 'c', px: 17 }), T(wl(434.2), 254, '434', 'dim', 1.5, { al: 'c', px: 17 }), T(wl(410.3), 254, '410', 'dim', 1.6, { al: 'c', px: 17 }),
            T(120, 298, 'the star', 'dim', 2, { px: 18 }), { t: 'rect', x: 110, y: 318, w: 720, h: 84, col: 'dim', at: 2 },
            ...[[656.2, 'rose'], [486.1, 'blue'], [434, 'violet'], [410.1, 'violet']].map(q => L(wl(q[0]), 322, wl(q[0]), 398, q[1], 3, { w: 5 })),
            ...[541.3, 454.3, 420.1].map(q => L(wl(q), 322, wl(q), 398, 'gold', 4, { w: 5 })), ...[[541.3, '541'], [454.3, '454'], [420.1, '420']].map(q => T(wl(q[0]), 424, q[1], 'gold', 4, { al: 'c', px: 17 })),
            T(480, 480, '$\\text{He}^+$', 'gold', 7, { al: 'c', px: 38 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Use Bohr\'s atom for any nucleus, even one that moves', 'Run two decays side by side, backwards in time', 'Find what an old ore must contain', 'Share out the energy of a decay or a fission', 'Measure an atom with a kitchen scale'],
          n: "So today we do atoms and nuclei the Round One way. You know most of the formulas. The trick is to look hard at small differences." } ] },

      { t: 'One electron, any nucleus', sub: 'Keep the Z', s: [
        { k: 'draw', h: 'Turn up the charge',
          n: "Hydrogen, on the left: one electron round a charge of one. Now take helium, and rip one electron off. What's left is one electron again, but round a charge of two. The bigger charge pulls harder, so the orbit is half the size. And the electron goes twice as fast. Half the way round, at twice the speed: four laps for every one. Every formula you know still works, if you keep the Z.",
          items: [
            { t: 'circle', x: 260, y: 300, r: 140, col: 'dim', dash: [5, 7], w: 1.6, at: 0 }, { t: 'circle', x: 260, y: 300, r: 13, fill: 'rose', col: 'rose', at: 0 }, T(260, 335, '$+e$', 'rose', 0, C), { t: 'mover', x: '260+140*cos(0.9*t)', y: '300-140*sin(0.9*t)', r: 9, col: 'blue', trail: .6, at: 0 }, T(260, 480, 'hydrogen', 'dim', 0, C),
            { t: 'circle', x: 700, y: 300, r: 17, fill: 'rose', col: 'rose', at: 1 }, T(700, 410, '$+2e$', 'rose', 2, C), { t: 'circle', x: 700, y: 300, r: 70, col: 'dim', dash: [5, 7], w: 1.6, at: 2 }, { t: 'mover', x: '700+70*cos(3.6*t)', y: '300-70*sin(3.6*t)', r: 9, col: 'blue', trail: .3, at: 2 }, T(700, 480, 'a helium ion', 'dim', 1, C),
            T(480, 160, '$r \\propto \\dfrac{1}{Z}$', 'gold', 3, { al: 'c', px: 24 }), T(480, 250, '$v \\propto Z$', 'gold', 4, { al: 'c', px: 24 }) ] },
        { k: 'eq', h: 'Bohr, with the Z kept in',
          lines: ['mv^2r = kZe^2 \\qquad mvr = n\\hbar', 'v = \\frac{kZe^2}{n\\hbar}', 'E = \\tfrac12mv^2 - mv^2 = -\\tfrac12mv^2', 'E_n = -13.6\\,\\text{eV}\\;\\frac{Z^2}{n^2}'], box: 3, at: [1, 3, 4, 5],
          note: 'Only for one electron: $\\text{H},\\ \\text{He}^+,\\ \\text{Li}^{2+} \\dots$',
          n: "It takes four lines. The electric force bends the electron into a circle, and the angular momentum comes in lumps of h bar. Now divide one by the other. Out drops the speed, and it goes as Z over n. The potential energy is minus m v squared, so the total is minus a half m v squared. Speed squared gives Z squared over n squared, times thirteen point six electronvolts." },
        { k: 'q', q: 'A $\\text{He}^+$ ion drops from level 2 to level 1. Compared with the photon from the same jump in hydrogen, its photon has',
          qn: 'A helium ion, with one electron, drops from level two to level one. Compare its photon with the one from the same jump in hydrogen.',
          o: ['the same energy', 'twice the energy', 'four times the energy', 'sixteen times the energy'], c: 2, a: 'Four times the energy',
          w: ['Every level is multiplied by $Z^2 = 4$', 'So every gap is too: $4\\times10.2 = 40.8\\,\\text{eV}$', 'Twice is the slip of using $Z$ once'],
          an: "Four times. Every level is multiplied by Z squared, so every gap is as well. If you said twice, you counted the harder pull and forgot that the electron is also closer." } ] },

      { t: 'The nucleus moves too', sub: 'Where 4.0016 comes from', s: [
        { k: 'draw', h: 'Nobody nailed it down',
          n: "The critics did their homework. They measured the ratio of the two sets, and it came out as four point zero zero one six. Bohr had said four. Case closed? No. We drew the nucleus as if it were nailed down. It isn't. The electron pulls it, and both go round the point between them, the centre of mass. I've drawn the small circle far too big. For hydrogen it's about two thousand times smaller than the electron's.",
          items: [
            T(160, 130, 'measured: $4.0016$', 'gold', 1, { px: 24, al: 'c' }), T(160, 172, 'Bohr: $4$', 'dim', 2, { px: 24, al: 'c' }),
            { t: 'circle', x: 440, y: 320, r: 180, col: 'dim', dash: [5, 7], w: 1.6, at: 4 }, { t: 'mover', x: '440+180*cos(1.1*t)', y: '320-180*sin(1.1*t)', r: 9, col: 'blue', trail: .6, at: 4, until: 6 }, { t: 'mover', x: '440+180*cos(1.1*t)', y: '320-180*sin(1.1*t)', r: 9, col: 'blue', trail: .6, at: 6 },
            { t: 'circle', x: 440, y: 320, r: 15, fill: 'rose', col: 'rose', at: 4, until: 6 },
            { t: 'circle', x: 440, y: 320, r: 36, col: 'dim', dash: [4, 5], w: 1.6, at: 6 }, { t: 'mover', x: '440-36*cos(1.1*t+0)', y: '320+36*sin(1.1*t)', r: 15, col: 'rose', at: 6 }, { t: 'circle', x: 440, y: 320, r: 3, fill: 'ink', at: 6 },
            T(800, 230, 'centre of mass', 'ink', 6, { al: 'c', px: 18 }), A(740, 243, 456, 316, 'dim', 6, { w: 1.8 }), T(800, 340, '$\\mu = \\dfrac{mM}{m+M}$', 'gold', 7, { al: 'c', px: 28 }), T(800, 400, 'the reduced mass', 'gold', 7, { al: 'c', px: 18 }) ] },
        { k: 'eq', h: 'One letter changes',
          lines: ['m \\;\\to\\; \\mu = \\frac{m}{1+m/M}', '\\text{energies and } \\tfrac1\\lambda \\text{ shrink by } \\frac{1}{1+m/M}', '4\\times\\frac{1+1/1836}{1+1/7294} = 4.0016'], box: 2, at: [0, 1, 3],
          n: "All the algebra survives, with m replaced by mu, the reduced mass. Every energy shrinks by the same tiny factor. Hydrogen's nucleus weighs eighteen hundred and thirty six electrons, and helium's seven thousand two hundred and ninety four. Helium shrinks less. Put the two corrections together, and there it is: four point zero zero one six. The critics had weighed two nuclei, and didn't know it." },
        { k: 'q', q: 'Helium-3 has a lighter nucleus than helium-4. Compared with the lines of $^4\\text{He}^+$, the lines of $^3\\text{He}^+$ have wavelengths that are',
          qn: "Helium three has a lighter nucleus than helium four. Compare the wavelengths of their ions' lines.",
          o: ['a little longer', 'exactly the same', 'a little shorter', 'three quarters as long'], c: 0, a: 'A little longer',
          w: ['Lighter nucleus, bigger wobble, smaller $\\mu$', 'Smaller energies, so longer wavelengths', '$\\mu$ hardly changes: the electron is the light one'],
          an: "A little longer. A lighter nucleus wobbles more, so mu is smaller, the energies are smaller, and the wavelengths longer. By about five parts in a hundred thousand, and a spectrometer sees that easily." } ] },

      { t: 'Two clocks in one rock', sub: 'The mine that had been used', s: [
        { k: 'draw', h: 'Run uranium backwards',
          n: "Natural uranium is zero point seven two per cent uranium two three five, in every mine on Earth. Except one. In nineteen seventy two, ore from Oklo in Gabon had slightly too little. Somebody had used it. Let's run the clock backwards. Uranium two three five decays faster, so in the past there was more of it. Here's its share, going back in time. Two billion years ago, it was over three per cent. That's what a power station buys today.",
          items: [
            { t: 'graph', x: 150, y: 140, w: 560, h: 320, xr: [0, 2.6], yr: [0, 6], fns: [{ f: '100*(0.007252*exp(0.8295*x))/(1+0.007252*exp(0.8295*x))', col: 'gold' }], xt: [[0, '0'], [1, '1'], [2, '2']], yt: [[1, '1'], [3, '3'], [5, '5']], at: 5, trace: { f: 0, x: '2*(1-exp(-0.3*t))' } },
            T(430, 505, 'billions of years ago', 'ink', 5, { al: 'c', px: 19 }), T(166, 122, '% of uranium-235', 'gold', 5, { px: 19 }),
            L(150, 300, 710, 300, 'lime', 7, { dash: [7, 7], w: 2 }), T(360, 280, 'enough for a water-cooled reactor', 'lime', 7, { al: 'c', px: 17 }),
            T(830, 170, 'everywhere:', 'dim', 0, { al: 'c', px: 18 }), T(830, 202, '$0.720\\%$', 'ink', 0, { al: 'c', px: 26 }), T(830, 262, 'Oklo:', 'dim', 2, { al: 'c', px: 18 }), T(830, 294, '$0.717\\%$', 'rose', 2, { al: 'c', px: 26 }) ] },
        { k: 'calc', h: 'How rich was it?', q: 'Uranium-235 is $0.720\\%$ of natural uranium today. Its half-life is $0.704$ billion years; for uranium-238 it is $4.47$ billion years. What was the percentage $2.0$ billion years ago?',
          qn: 'Uranium two three five is zero point seven two per cent of natural uranium today. Its half life is zero point seven zero four billion years. For uranium two three eight, it is four point four seven billion. What was the percentage two billion years ago?',
          fig: [ { t: 'chart', x: 600, y: 190, w: 300, h: 240, vals: [.72, 3.7], labels: ['today', '2 billion years ago'], cols: ['dim', 'gold'], max: 4.2, show: false, step: 2 }, T(675, 360, '$0.72\\%$', 'ink', undefined, { al: 'c', step: 2 }), T(825, 192, '$3.7\\%$', 'gold', undefined, { al: 'c', step: 3 }) ],
          steps: [
            { s: '$\\lambda = \\dfrac{\\ln2}{t_{1/2}}$: $0.985$ and $0.155$', why: 'both per billion years', n: 'Turn both half-lives into decay constants, per billion years: zero point nine eight five, and zero point one five five.' },
            { s: 'Ratio now: $\\dfrac{0.720}{99.28} = 0.00725$', why: 'a percentage is not a ratio', n: 'We need a ratio, so divide zero point seven two by the rest, ninety nine point two eight.' },
            { s: 'Then: $0.00725\\,e^{(0.985-0.155)(2.0)} = 0.0381$', why: 'only the difference counts', n: 'Going back, each grows with its own constant, so the ratio grows with the difference. Times e to the one point six six, which is five and a quarter.' },
            { s: '$\\dfrac{0.0381}{1.0381} = 3.7\\%$', why: 'back to a percentage', n: 'And back to a percentage: three point seven. At Oklo, ground water ran through a rich seam, and it became a nuclear reactor. All by itself. Nobody was there to sign the forms.' } ] },
        { k: 'q', q: 'A sample starts with equal numbers of two nuclides, with half-lives of $1\\,\\text{h}$ and $3\\,\\text{h}$. After $3\\,\\text{h}$, how many nuclei of the slow one are there for each nucleus of the fast one?',
          qn: 'A sample starts with equal numbers of two nuclides. One has a half life of one hour, the other three hours. After three hours, how many of the slow ones are there for each fast one?',
          o: ['$2$', '$3$', '$4$', '$8$'], c: 2, a: '$\\tfrac12 \\div \\tfrac18 = 4$',
          w: ['Fast: three half-lives, $\\tfrac18$ left', 'Slow: one half-life, $\\tfrac12$ left', '$3$ is only the ratio of the half-lives'],
          an: "Four. The fast one has been halved three times, so an eighth is left. The slow one has been halved once. A half is four eighths. Three is just the ratio of the half-lives, and that answers a different question." } ] },

      { t: 'A chain of leaking buckets', sub: 'What is in old ore?', s: [
        { k: 'draw', h: 'In as fast as out',
          n: "Uranium decays into something, which decays into something else, and so on, down to lead. Think of buckets, each leaking into the next. The fuller a bucket, the faster it leaks. So every bucket fills, until it loses as much as it gets. After that the levels stand still. A slow leaker has to fill up high. A fast leaker never gets beyond a puddle. But the flow is the same all the way down.",
          items: [
            pail(90, 180, 120, 290, 0), ...water(90, 180, 290, '140', 0), T(180, 318, 'uranium: billions of years', 'dim', 0, { al: 'c', px: 17 }),
            pail(370, 130, 250, 400, 1), ...water(370, 130, 400, '95*(1-exp(-0.22*t))', 1), T(436, 428, 'slow leak', 'dim', 5, { al: 'c', px: 17 }),
            pail(610, 130, 340, 490, 1), ...water(610, 130, 490, '17*(1-exp(-0.3*t))', 1.3), T(676, 518, 'fast leak', 'dim', 6, { al: 'c', px: 17 }),
            { t: 'flow', pts: [[276, 282], [330, 288], [384, 300]], speed: 45, n: 4, col: 'lime', at: 1 }, { t: 'flow', pts: [[506, 392], [560, 396], [624, 404]], speed: 45, n: 4, col: 'lime', at: 2 }, { t: 'flow', pts: [[746, 482], [800, 486], [850, 500]], speed: 45, n: 4, col: 'lime', at: 2.5 }, T(868, 502, 'lead', 'dim', 2.5, { px: 18 }),
            T(720, 150, '$\\lambda_1N_1 = \\lambda_2N_2 = \\lambda_3N_3$', 'lime', 7, { al: 'c', px: 27 }), T(720, 200, 'secular equilibrium', 'lime', 7, { al: 'c', px: 19 }) ] },
        { k: 'calc', h: 'What the Curies were up against', q: 'How much radium-226 (half-life $1600$ years) is there in old ore for every tonne of uranium-238 (half-life $4.47\\times10^9$ years)?',
          qn: 'How much radium, with a half life of sixteen hundred years, is there in old ore for every tonne of uranium, with a half life of four point four seven billion years?',
          fig: [ { t: 'rect', x: 610, y: 190, w: 200, h: 200, col: 'dim', fill: 'rgba(120,150,190,.35)' }, T(710, 274, 'one tonne', 'ink', undefined, { al: 'c', px: 18 }), T(710, 302, 'of uranium', 'ink', undefined, { al: 'c', px: 18 }), { t: 'circle', x: 870, y: 384, r: 4, fill: 'lime', col: 'lime', step: 2 }, T(870, 350, '$0.34\\,\\text{g}$', 'lime', undefined, { al: 'c', step: 2 }), T(868, 412, 'radium', 'lime', undefined, { al: 'c', px: 17, step: 2 }) ],
          steps: [
            { s: '$\\lambda_{\\text{Ra}}N_{\\text{Ra}} = \\lambda_{\\text{U}}N_{\\text{U}}$', why: 'old ore: equal activities', n: 'The ore is old, so the activities are equal. Write that down first. It is worth a mark on its own.' },
            { s: '$\\dfrac{N_{\\text{Ra}}}{N_{\\text{U}}} = \\dfrac{1600}{4.47\\times10^9} = 3.58\\times10^{-7}$', why: 'numbers go as half-lives', n: 'So the numbers of nuclei go as the half-lives. Three point five eight times ten to the minus seven.' },
            { s: '$m = 10^6\\,\\text{g}\\times3.58\\times10^{-7}\\times\\dfrac{226}{238} = 0.34\\,\\text{g}$', why: 'from numbers to grams', n: 'Turn numbers into mass, and you get a third of a gram. In a whole tonne of uranium! Marie Curie stirred tonnes of ore in a shed to get a tenth of a gram. Now you know it was not her method.' } ] },
        { k: 'tip', warn: true, h: 'Equal what?', wrong: 'In equilibrium there are equal numbers of each nuclide.', strikeAt: 1,
          p: 'Equal activities, $\\lambda N$. The numbers are in the ratio of the half-lives: a nuclide that lives ten times as long is there ten times over.',
          n: "Here's the slip that costs the most. Equilibrium means equal numbers? No. The buckets have very different levels. What's equal is the flow, lambda times N. So a nuclide that lives ten times as long is there ten times over." },
        { k: 'q', q: 'In sealed old ore, nuclide A has a half-life of 3 days and B, further down the chain, 30 days. There are $10^{6}$ nuclei of A. How many of B?',
          qn: 'In sealed old ore, nuclide A has a half life of three days. B, further down the same chain, has thirty. There are a million nuclei of A. How many of B?',
          o: ['$10^5$', '$10^6$', '$3\\times10^6$', '$10^7$'], c: 3, a: '$N \\propto t_{1/2}$: $10^7$',
          w: ['Same flow through both', 'B leaks ten times more slowly, so its level is ten times higher', 'The order in the chain does not matter'],
          an: 'Ten million. The same flow goes through both, and B leaks ten times more slowly, so it stands ten times higher. Which of them comes first in the chain makes no difference.' } ] },

      { t: 'Where the energy goes', sub: 'Recoil, and what drives fission', s: [
        { k: 'draw', h: 'Split it, and momentum decides',
          n: "A heavy nucleus sits still, and throws out an alpha particle. Nothing was moving before, so the two momenta are equal and opposite. Energy is p squared over two m. Same p, so the small mass gets the big energy. The alpha runs off with about ninety eight per cent. The nucleus keeps the rest, and it's enough to knock it clean out of its place in the crystal.",
          items: [
            { t: 'circle', x: 400, y: 260, r: 48, fill: 'rose', col: 'rose', at: 0, until: 1 },
            { t: 'mover', x: '390-7*t', y: 260, r: 46, col: 'rose', at: 1 }, { t: 'mover', x: '460+(430*(1-exp(-0.55*t)))', y: 260, r: 15, col: 'gold', trail: .4, at: 1 },
            A(400, 360, 250, 360, 'ink', 2, { w: 5 }), A(470, 360, 620, 360, 'ink', 2, { w: 5 }), T(325, 390, '$p$', 'ink', 2, C), T(545, 390, '$p$', 'ink', 2, C),
            T(170, 150, '$E = \\dfrac{p^2}{2m}$', 'gold', 3, { al: 'c', px: 28 }), T(640, 150, '$\\dfrac{E_\\alpha}{E_{\\text{nucleus}}} = \\dfrac{M}{m_\\alpha}$', 'gold', 4, { al: 'c', px: 26 }),
            T(720, 470, 'alpha: $98\\%$', 'gold', 5, { al: 'c', px: 22 }), T(300, 470, 'nucleus: $2\\%$', 'rose', 5, { al: 'c', px: 22 }) ] },
        { k: 'draw', h: 'Fission: what does the pushing?',
          n: "Now split uranium in two. Forty six protons each side. While they touch, the strong force glues them, but it only reaches about as far as the next nucleon. Open a tiny gap, and the glue lets go. What's left? Two big positive charges, twelve femtometres apart. Work out their energy: k, times forty six e squared, over that distance. Two hundred and sixty mega electronvolts. Fission really gives about two hundred. So nuclear energy, in fission, is mostly plain electric repulsion.",
          items: [
            { t: 'circle', x: 480, y: 300, r: 88, fill: 'rose', col: 'rose', at: 0, until: 1 },
            { t: 'mover', x: 411, y: 300, r: 70, q: 1, col: 'rose', at: 1, until: 3 }, { t: 'mover', x: 549, y: 300, r: 70, q: 1, col: 'rose', at: 1, until: 3 },
            { t: 'mover', x: '400-170*(1-exp(-0.25*t))', y: 300, r: 70, q: 1, col: 'rose', at: 3 }, { t: 'mover', x: '560+170*(1-exp(-0.25*t))', y: 300, r: 70, q: 1, col: 'rose', at: 3 },
            A(300, 410, 180, 410, 'gold', 5, { w: 5 }), A(660, 410, 780, 410, 'gold', 5, { w: 5 }),
            T(480, 150, '$\\dfrac{k(46e)^2}{11.8\\,\\text{fm}} = 260\\,\\text{MeV}$', 'gold', 6, { al: 'c', px: 27 }), T(480, 480, 'measured, all together: about $200\\,\\text{MeV}$', 'lime', 8, { al: 'c', px: 20 }) ] },
        { k: 'q', q: 'In most fissions the two fragments are unequal. Compared with the heavy fragment, the light one has',
          qn: 'In most fissions the two fragments are not equal. Compare the light fragment with the heavy one.',
          o: ['the same kinetic energy', 'more energy, equal momentum', 'less energy, equal momentum', 'more energy and more momentum'], c: 1, a: 'More energy, equal momentum',
          w: ['From rest, the momenta must cancel', '$E = p^2/2m$: the smaller mass gets more', 'The same rule as for the alpha particle'],
          an: "More energy, equal momentum. The momenta have to cancel, and p squared over two m favours the small mass." } ] },

      { t: 'Measure an atom with a kitchen scale', sub: 'Ions in a grain of salt', s: [
        { k: 'draw', h: 'One ion, one little cube',
          n: "Here's one layer of a salt crystal. Sodium, chlorine, sodium, chlorine, along every row. Neighbours are a distance d apart. Now give each ion its own little cube, of side d. The cubes fill the crystal, with nothing left over. So if you know how many ions there are in a lump, and how big the lump is, you have d. And counting ions just means weighing.",
          items: [ ...grid(170, 150, 84, 5, 4, 0), ...salt(170, 150, 84, 5, 4, 0.3),
            { t: 'brace', x1: 170, y1: 450, x2: 254, y2: 450, col: 'gold', at: 2 }, T(212, 475, '$d$', 'gold', 2, { al: 'c', px: 24 }),
            { t: 'rect', x: 296, y: 192, w: 84, h: 84, col: 'gold', lw: 4, at: 3 }, { t: 'rect', x: 380, y: 192, w: 84, h: 84, col: 'gold2', lw: 2.4, at: 4 }, { t: 'rect', x: 212, y: 192, w: 84, h: 84, col: 'gold2', lw: 2.4, at: 4.3 },
            T(740, 180, 'sodium', 'rose', 1, { px: 20 }), T(740, 215, 'chlorine', 'green', 1, { px: 20 }), T(740, 310, 'volume $=$ ions $\\times\\,d^3$', 'gold', 5, { al: 'c', px: 24 }) ] },
        { k: 'calc', h: 'The spacing in salt', q: 'Salt has density $2160\\,\\text{kg m}^{-3}$ and molar mass $0.0584\\,\\text{kg}$. Find the distance between neighbouring ions. Take $N_A = 6.02\\times10^{23}\\,\\text{mol}^{-1}$.',
          qn: 'Salt has a density of two thousand one hundred and sixty kilograms per cubic metre, and a molar mass of zero point zero five eight four kilograms. Find the distance between neighbouring ions.',
          fig: [ ...grid(640, 190, 80, 4, 4), ...salt(640, 190, 80, 4, 4), { t: 'brace', x1: 640, y1: 480, x2: 720, y2: 480, col: 'gold' }, T(680, 506, '$d$', 'gold', undefined, C) ],
          steps: [
            { s: 'One mole: volume $\\dfrac{M}{\\rho} = 2.70\\times10^{-5}\\,\\text{m}^3$', why: 'about five teaspoons', n: 'One mole of salt takes up M over rho. Two point seven times ten to the minus five cubic metres, about five teaspoons.' },
            { s: 'It holds $2N_A$ ions: $2N_Ad^3 = \\dfrac{M}{\\rho}$', why: 'one sodium and one chlorine each', n: 'Careful here. Each unit of salt is two ions, so there are two N A little cubes.' },
            { s: '$d = 2.82\\times10^{-10}\\,\\text{m}$', why: 'cube root, last', n: 'Cube root, and d is two point eight two times ten to the minus ten metres. With that number, a crystal is a ruler for X-rays.' } ] } ] },

      { t: 'Olympiad corner and exam practice', sub: 'A rock with many clocks', s: [
        { k: 'draw', h: 'The line that tilts with age',
          n: "One more trick, and it's a beauty. Rubidium turns slowly into strontium. But how much strontium was there at the start? Nobody wrote it down. Luckily, a rock has several minerals. Plot strontium up, and rubidium across. On day one they all lie on a level line. Now wait. Each rubidium lost is one strontium gained, so every point climbs to the left. And they stay on one straight line, which tilts. Its slope is the age, and where it starts is the strontium you didn't know.",
          items: [
            A(140, 470, 640, 470, 'ink', 4, { w: 2.4 }), A(140, 470, 140, 130, 'ink', 4, { w: 2.4 }), T(430, 505, 'rubidium-87', 'blue', 4, { al: 'c', px: 19 }), T(156, 124, 'strontium-87', 'rose', 4, { px: 19 }),
            L(140, 420, 600, 420, 'dim', 5, { dash: [7, 7], w: 2 }), T(620, 420, 'day one', 'dim', 5, { px: 18 }),
            ...[110, 210, 320, 440].map(X => ({ t: 'circle', x: 140 + X, y: 420, r: 8, fill: 'gold', col: 'gold', at: 5, until: 7 })),
            L(140, 420, `140+460*(1-${S})`, `420-460*${S}`, 'gold', 7, { w: 3, dur: .1 }), ...[110, 210, 320, 440].map(X => ({ t: 'mover', x: `140+${X}*(1-${S})`, y: `420-${X}*${S}`, r: 8, col: 'gold', at: 7 })),
            T(800, 230, 'slope $= e^{\\lambda t}-1$', 'gold', 9, { al: 'c', px: 24 }), T(800, 290, 'start: the unknown', 'dim', 9.6, { al: 'c', px: 19 }), T(800, 318, 'first strontium', 'dim', 9.6, { al: 'c', px: 19 }) ] },
        { k: 'tip', oly: true, h: 'One graph, two unknowns',
          p: '$y = y_0+x(e^{\\lambda t}-1)$. Meteorites give a slope of $0.066$. With a half-life of $49$ billion years: $t = \\dfrac{49\\ln1.066}{\\ln2} = 4.5$ billion years.',
          n: "Meteorites give a slope of about zero point zero six six. Take the log of one point zero six six, use the forty nine billion year half life, and you get four and a half billion years. The age of the solar system, off a straight line." },
        { k: 'tip', h: 'Round 1: say the law, then the numbers',
          p: '"Equal activities, so $\\lambda_1N_1 = \\lambda_2N_2$." "Momenta are equal, so $E \\propto 1/m$." One sentence with its equation earns marks, even if the arithmetic goes wrong.',
          n: "For Round One: this topic turns up as short questions, and a bare answer earns nothing. So say the law in one line. Equal activities. Equal momenta. Each ion has a cube. Then the numbers. If your calculator betrays you after that, most of the marks are already yours." },
        { k: 'xq', ctx: 'A rover on the Moon is kept warm at night by polonium-210, which has a half-life of $138$ days. Each decay gives an alpha particle and a nucleus of lead, and releases $5.41\\,\\text{MeV}$. Take $N_A = 6.02\\times10^{23}\\,\\text{mol}^{-1}$ and $1\\,\\text{MeV} = 1.60\\times10^{-13}\\,\\text{J}$.',
          ctxn: 'In the style of Round One. A rover on the Moon is kept warm at night by polonium two one zero, with a half life of one hundred and thirty eight days. Each decay gives an alpha particle and a nucleus of lead, and releases five point four one mega electronvolts.',
          fig: [ { t: 'art', x: 790, y: 440, s: .8, paths: [{ d: 'M-90 -60L90 -60L70 0L-70 0Z', fill: 'dim', col: 'ink', w: 2.4 }, { d: 'M-90 -60L-120 -130L60 -130L90 -60', col: 'ink', w: 2.4 }, { d: 'M-80 22A22 22 0 1 0 -36 22A22 22 0 1 0 -80 22Z', col: 'ink', w: 3 }, { d: 'M-22 22A22 22 0 1 0 22 22A22 22 0 1 0 -22 22Z', col: 'ink', w: 3 }, { d: 'M36 22A22 22 0 1 0 80 22A22 22 0 1 0 36 22Z', col: 'ink', w: 3 }, { d: 'M-16 -44L16 -44L16 -16L-16 -16Z', fill: 'gold' }] }, L(640, 476, 940, 476, 'dim', undefined, { w: 2 }) ],
          parts: [
            { q: 'Find the heat given out each second by $1.0\\,\\text{g}$ of polonium.', qn: 'Find the heat given out each second by one gram of polonium.', m: 4,
              a: ['M1 $\\lambda = \\dfrac{\\ln2}{138\\times86400} = 5.81\\times10^{-8}\\,\\text{s}^{-1}$', 'M1 $N = \\dfrac{6.02\\times10^{23}}{210} = 2.87\\times10^{21}$', 'M1 $P = \\lambda N\\times5.41\\times1.60\\times10^{-13}$', 'A1 $P = 144\\,\\text{W}$'],
              w: 'Half-life in seconds, or nothing here is in watts.',
              an: 'Decay constant, with the half-life in seconds. Number of nuclei in a gram. Multiply them, and multiply by the energy of one decay. A hundred and forty four watts, from one gram.' },
            { q: 'What energy does the lead nucleus take?', qn: 'What energy does the lead nucleus take?', m: 2,
              a: ['M1 equal momenta, so the lead gets $\\dfrac{4}{210}$', 'A1 $0.103\\,\\text{MeV}$'],
              an: 'Equal momenta, so the lead gets four parts in two hundred and ten. Zero point one zero three mega electronvolts.' },
            { q: 'What power is left after $300$ days?', qn: 'What power is left after three hundred days?', m: 2,
              a: ['M1 $2^{-300/138} = 0.222$', 'A1 $144\\times0.222 = 32\\,\\text{W}$'],
              an: 'Two to the minus three hundred over one three eight, which is zero point two two two. So thirty two watts.' } ] },
        { k: 'sum', p: ['One electron: $E_n = -13.6\\,Z^2/n^2$ eV, and $m \\to \\mu$ if the nucleus moves', 'Two decays: the ratio changes with $\\lambda_1-\\lambda_2$', 'Old ore: equal activities, $N \\propto$ half-life', 'From rest: equal momenta, so $E \\propto 1/m$', 'Salt: $2N_Ad^3 = M/\\rho$'],
          n: "Let's gather it up. Keep the Z, and let the nucleus move. Two decays, one difference of constants. Old ore has equal activities, never equal numbers. Pieces from rest share momentum equally and energy unfairly. And a crystal is a box of cubes you can count. And when your answer is nearly right, look again. The difference may be the interesting part." } ] },
    ],
  });
})();
