// Relativity and Quantum Physics, topic 3 — The quantum wave. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the wave and the chance it gives gold, one way alone blue and lime, walls and what is cancelled rose.
(function () {
  const TR = 'rgba(0,0,0,0)', PI = Math.PI, n = (v, d) => (+v.toFixed(d == null ? 3 : d)).toString();
  // 0 to 1 while t runs from a to b (no min or max in the kit's expressions)
  const go = (a, b, t) => `((abs(${t || 't'}-${a})-abs(${t || 't'}-${b})+${n(b - a)})/${n(2 * (b - a))})`;
  // straight pieces through the knots [[t, v], …], resting before the first and after the last
  const pl = K => `(${n((K[0][1] + K[K.length - 1][1]) / 2)}` + K.slice(1).map((q, i) => { const p = K[i], m = (q[1] - p[1]) / (q[0] - p[0]) / 2; return m ? `${m < 0 ? '-' : '+'}${n(Math.abs(m), 4)}*(abs(t-${n(p[0])})-abs(t-${n(q[0])}))` : ''; }).join('') + ')';
  const axes = (x0, y0, x1, y1, lx, ly, at) => [{ t: 'arrow', x1: x0, y1: y0, x2: x1, y2: y0, col: 'axis', w: 2, at }, { t: 'arrow', x1: x0, y1: y0, x2: x0, y2: y1, col: 'axis', w: 2, at }, { t: 'text', x: x1, y: y0 + 24, s: lx, al: 'r', px: 18, col: 'dim', at }, { t: 'text', x: x0 + 12, y: y1, s: ly, px: 18, col: 'dim', at }];

  // the screen behind two slits: one slit alone is a broad hill, both together four times as high with cos² stripes in it
  const PX = x => 370 + 105 * x, PY = v => 470 - 76 * v, sc = x => Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x, one = x => sc(1.15 * x) ** 2, both = x => 4 * one(x) * Math.cos(4.8 * x) ** 2, curve = (f, N) => Array.from({ length: N + 1 }, (_, i) => { const x = -2.65 + 5.3 * i / N; return [PX(x), PY(f(x))]; }), DARK = PX(-PI / 9.6);

  // two arrows, 0.4 and 0.3 long (420 px for 1), the second one turning
  const TH = '(0.75*t)', AX = `(308+126*cos${TH})`, AY = `(330-126*sin${TH})`, PP = `(0.25+0.24*cos${TH})`, bar = (y2, at, off) => Array.from({ length: 11 }, (_, i) => ({ t: 'line', x1: 630 + 6 * i, y1: 467, x2: 630 + 6 * i, y2, col: 'gold', w: 7, at, until: off, dur: 0.3 }));

  // the two ways from the slits to a place on the screen, 470 px away; the slits are 100 px apart and the stripes 80 px
  const SY = '(310+150*sin(0.45*t))', R1 = `sqrt(220900+(${SY}-260)^2)`, R2 = `sqrt(220900+(${SY}-360)^2)`, more = (a, b) => `((${a}-${b}+abs(${a}-${b}))/2)`;

  // a wave shut in a box: N half waves, swept, resting where it fits
  const NN = pl([[0, 0.45], [2.2, 1], [3.6, 1], [5, 2], [6.4, 2], [7.8, 3], [20, 3]]), boxed = Array.from({ length: 72 }, (_, i) => { const u = i / 72, v = (i + 1) / 72; return { t: 'line', x1: 110 + 480 * u, y1: `300-100*sin(${n(PI * u, 5)}*${NN})`, x2: 110 + 480 * v, y2: `300-100*sin(${n(PI * v, 5)}*${NN})`, col: 'gold', w: 4, at: 2, dur: 0.05 }; });

  // waves that agree at one place: k spread round 11 with the width sk
  const pack = (y, A, list, w) => { const S = list.reduce((s, q) => s + q[1], 0); return Array.from({ length: 421 }, (_, i) => { const x = -3.4 + 6.8 * i / 420; return [90 + 88 * (x + 3.4), y - A * list.reduce((s, [k, c]) => s + c * Math.cos(k * x), 0) / S]; }); };
  const many = Array.from({ length: 41 }, (_, i) => { const d = (i - 20) * 0.35; return [11 + d, Math.exp(-d * d / (2 * 1.9 * 1.9))]; });

  // the exact wave that meets a wall with V = 2.5, E = 2, width 1.5 (hbar = m = 1): k = 2, kappa = 1
  const W = (() => { const k = 2, K = 1, a = 1.5, ins = x => [Math.cosh(K * (x - a)), k / K * Math.sinh(K * (x - a))], d0 = [K * Math.sinh(-K * a), k * Math.cosh(-K * a)], p0 = ins(0), I = [(p0[0] + d0[1] / k) / 2, (p0[1] - d0[0] / k) / 2], R = [p0[0] - I[0], p0[1] - I[1]], m = I[0] ** 2 + I[1] ** 2, div = ([x, y]) => [(x * I[0] + y * I[1]) / m, (y * I[0] - x * I[1]) / m];
    return { T: 1 / m, f: x => x > a ? div([Math.cos(k * (x - a)), Math.sin(k * (x - a))]) : x > 0 ? div(ins(x)) : div([I[0] * Math.cos(k * x) - I[1] * Math.sin(k * x) + R[0] * Math.cos(k * x) + R[1] * Math.sin(k * x), I[0] * Math.sin(k * x) + I[1] * Math.cos(k * x) - R[0] * Math.sin(k * x) + R[1] * Math.cos(k * x)]) }; })();
  const wx = x => 440 + 62 * x, wy = ([u, v]) => `300-52*(${n(u, 4)}*cos(1.6*t)+${n(v, 4)}*sin(1.6*t))`, meet = Array.from({ length: 110 }, (_, i) => { const a = -5.6 + 13.2 * i / 110, b = -5.6 + 13.2 * (i + 1) / 110; return { t: 'line', x1: wx(a), y1: wy(W.f(a)), x2: wx(b), y2: wy(W.f(b)), col: 'gold', w: 4, at: 0, dur: 0.1 }; });

  // a needle over atoms, one atom every 80 px
  const TX = `(120+500*${go(0, 11)})`, TY = `(318-15*cos(0.07854*(${TX}-130)))`, upTo = a => `((${a}+${TX}-abs(${a}-${TX}))/2)`, drawn = Array.from({ length: 100 }, (_, i) => { const a = upTo(120 + 5 * i), b = upTo(125 + 5 * i), y = u => `318-15*cos(0.07854*(${u}-130))`; return { t: 'line', x1: a, y1: y(a), x2: b, y2: y(b), col: 'gold2', w: 2.6, at: 4, dur: 0.1 }; });
  // two protons: the hill of the repulsion, and the deep place behind it
  const hillY = x => 470 - 320 * 70 / (x - 160), hill = [[130, 502], [226, 502], [230, 150]].concat(Array.from({ length: 80 }, (_, i) => { const x = 232 + 8.5 * i; return [x, hillY(x)]; }));

  BVL.add('rq-t3', {
    title: 'The quantum wave',
    challenge: true,
    intro: 'Open a second door, and fewer electrons arrive. One rule explains it: add first, square afterwards. From it follow the stripes, the steps of energy, the size of atoms, and the way through a wall that keeps the Sun shining.',
    chapters: [
      { t: 'The door that keeps them out', sub: 'One dot at a time', s: [
        { k: 'draw', h: 'Electrons, one by one',
          n: "Fire electrons at a wall with two slits. One at a time, with minutes in between. Each makes a single dot on the screen. One here, one there. Pure chance. But wait, and let the dots pile up. Stripes. And each electron was alone in there.",
          items: [
            { t: 'slits', cx: 560, cy: 305, w: 700, hh: 350, wave: 0, n: 1600, at: 1, go: 2 },
            { t: 'circle', x: 120, y: 305, r: 24, col: 'ink', w: 3, at: 0 }, { t: 'path', pts: [[140, 292], [182, 292], [182, 318], [140, 318]], col: 'ink', w: 3, at: 0 }, { t: 'text', x: 120, y: 360, s: 'electrons', al: 'c', px: 18, col: 'dim', at: 0.3 },
            { t: 'mover', x: '186+100*(t/1.5-floor(t/1.5))', y: 305, r: 5, col: 'gold2', at: 1 }, { t: 'text', x: 500, y: 305, s: '?', al: 'c', px: 62, col: 'gold', at: 2 }, { t: 'text', x: 294, y: 508, s: 'two slits', al: 'c', px: 18, col: 'lime', at: 1 }] },
        { k: 'draw', h: 'A place nobody reaches',
          n: "Now pick a dark stripe, a place where no electron ever arrives. Cover one of the two slits. You get a broad, dull hill. Suddenly electrons land on your dark place. Uncover the slit, and they stop. So opening a second door keeps them out. Little balls could never do that. But one rule explains it, and today the same rule gives you atoms and the Sun.",
          items: [
            ...axes(90, 470, 665, 130, 'place on the screen', 'how many arrive', 0),
            { t: 'path', pts: curve(both, 400), col: 'gold', w: 3.6, at: 0, dur: 2 }, { t: 'text', x: 470, y: 190, s: 'both open', px: 20, col: 'gold', at: 0.5 },
            { t: 'line', x1: DARK, y1: 150, x2: DARK, y2: 470, col: 'rose', w: 2, dash: [6, 7], at: 0.5 }, { t: 'circle', x: DARK, y: 470, r: 8, fill: 'rose', col: 'rose', at: 0.5 },
            { t: 'path', pts: curve(one, 120), col: 'blue', w: 4, at: 2 }, { t: 'text', x: 560, y: 400, s: 'one open', px: 20, col: 'blue', at: 2 },
            ...[0, 1, 2].map(i => ({ t: 'mover', x: n(DARK + [-3, 3, 0][i]), y: `120+345*((t+${i * 0.5})/1.5-floor((t+${i * 0.5})/1.5))`, r: 5, col: 'blue', at: 3, until: 4 })),
            { t: 'text', x: 700, y: 210, s: 'at the dark place', px: 20, col: 'rose', at: 1 }, { t: 'text', x: 700, y: 262, s: 'one slit: some', px: 21, col: 'blue', at: 3 }, { t: 'text', x: 700, y: 304, s: 'two slits: none', px: 21, col: 'gold', at: 4 }] },
      ] },

      { t: 'Add first, then square', sub: 'The one rule', s: [
        { k: 'draw', h: 'Every way is an arrow',
          n: "Here's the rule. Every way something can happen gets an arrow: a complex number, called its amplitude. Here one way has zero point four, the other zero point three. Put them tip to tail. The chance is the square of the whole length. In step, that's zero point seven squared: nearly a half. Now turn one arrow. The sum shrinks. Pointing against each other, they leave one in a hundred. Two good ways, and hardly any chance.",
          items: [
            { t: 'arrow', x1: 140, y1: 330, x2: 308, y2: 330, col: 'blue', w: 6, hs: 15, at: 2 }, { t: 'text', x: 246, y: 358, s: '$\\psi_1$: $0.4$', al: 'c', px: 21, col: 'blue', at: 2 },
            { t: 'arrow', x1: 308, y1: 330, x2: 434, y2: 330, col: 'lime', w: 6, hs: 15, at: 2.4, until: 6 }, { t: 'arrow', x1: 140, y1: 306, x2: 434, y2: 306, col: 'gold', w: 6, hs: 15, at: 3, until: 6 }, { t: 'text', x: 290, y: 280, s: '$\\psi_1+\\psi_2$', al: 'c', px: 21, col: 'gold', at: 3, until: 6 },
            { t: 'circle', x: 308, y: 330, r: 126, col: 'dim', w: 1.6, dash: [4, 8], at: 5.6 },
            { t: 'arrow', x1: 308, y1: 330, x2: AX, y2: AY, col: 'lime', w: 6, hs: 15, at: 6, dur: 0.1 }, { t: 'arrow', x1: 140, y1: 330, x2: AX, y2: AY, col: 'gold', w: 6, hs: 15, at: 6, dur: 0.1 }, { t: 'text', x: 308, y: 488, s: '$\\psi_2$: $0.3$, turning', al: 'c', px: 21, col: 'lime', at: 2.4 },
            { t: 'line', x1: 590, y1: 470, x2: 800, y2: 470, col: 'axis', w: 2, at: 4 }, ...bar('176', 5, 6), ...bar(`470-600*${PP}`, 6),
            { t: 'text', x: 660, y: 504, s: '$P = |\\psi_1+\\psi_2|^2$', al: 'c', px: 21, col: 'gold', at: 4 }, { t: 'line', x1: 600, y1: 320, x2: 800, y2: 320, col: 'dim', w: 2, dash: [6, 7], at: 5 }, { t: 'text', x: 808, y: 320, s: '$0.25$', px: 20, col: 'dim', at: 5 }, { t: 'text', x: 808, y: 176, s: '$0.49$', px: 20, at: 5 }, { t: 'text', x: 808, y: 458, s: '$0.01$', px: 20, col: 'rose', at: 8 }] },
        { k: 'eq', h: 'Where the stripes come from',
          lines: ['|\\psi_1+\\psi_2|^2 = (\\psi_1+\\psi_2)^*(\\psi_1+\\psi_2)', '= |\\psi_1|^2+|\\psi_2|^2+2\\,\\text{Re}(\\psi_1^*\\psi_2)'], box: 1, at: [0, 1],
          note: 'The last term is interference: plus, minus, plus, minus along the screen.',
          n: 'Write out the square. You get the chance of each way alone, plus one more term. That one changes its sign along the screen. Bright where it adds, dark where it takes away.' },
        { k: 'draw', h: 'Leave a trace, and they are gone',
          n: 'Put a tiny lamp at the slits, so you can tell which one each electron took. You always find it at one slit, whole. And the stripes are gone. Now the two ways end in two different worlds, so there is no common arrow. You square each one first, and then add the chances.',
          items: [
            { t: 'slits', cx: 340, cy: 305, w: 600, hh: 340, which: 1, n: 1100, at: 0 },
            { t: 'text', x: 690, y: 170, s: 'no trace:', px: 20, col: 'dim', at: 3 }, { t: 'text', x: 690, y: 208, s: '$P = |\\psi_1+\\psi_2|^2$', px: 22, col: 'gold', at: 3 }, { t: 'text', x: 690, y: 290, s: 'a trace:', px: 20, col: 'dim', at: 4 }, { t: 'text', x: 690, y: 328, s: '$P = |\\psi_1|^2+|\\psi_2|^2$', px: 22, col: 'rose', at: 4 }] },
        { k: 'tip', warn: true, h: 'Not a secret choice', wrong: 'It went through one slit. We just do not know which.',
          p: 'Then each electron would do what it does with the other slit covered, and two open slits would give the sum of two hills. No dark stripes at all.',
          n: "It went through one slit, we just don't know which. So reasonable, and so wrong. Then you would just see two hills added up, one from each slit. And there would be no dark places.", strikeAt: 1 },
        { k: 'q', q: 'At one slit, a photon scatters off the electron and flies away into space. Nobody ever sees it. The stripes',
          qn: 'At one slit, a photon scatters off the electron, and flies away into space. Nobody ever sees it. What about the stripes?',
          o: ['stay: nobody looked', 'are gone', 'stay, but shifted', 'are there until somebody finds the photon'], c: 1, a: 'They are gone',
          w: ['The photon carries a trace of the way. That is enough', 'The rule asks what the world has noted, not what a person knows', 'Finding it later changes nothing on the screen'],
          an: 'Gone. The photon carries the trace, and that is enough. The rule never asks whether a person looked. It asks whether anything in the world could tell.' },
        { k: 'q', q: 'At some place, slit 1 alone gives the amplitude $0.5$ and slit 2 alone gives $-0.3$. Nothing tells the ways apart. The chance there is',
          qn: 'At some place, slit one alone gives the amplitude zero point five, and slit two gives minus zero point three. Nothing tells the ways apart. What is the chance?',
          o: ['$0.04$', '$0.20$', '$0.34$', '$0.64$'], c: 0, a: '$P = (0.5-0.3)^2 = 0.04$',
          w: ['Add first: $0.5-0.3 = 0.2$. Then square', '$0.34 = 0.25+0.09$ squares first: right only if there is a trace', '$0.20$ forgets to square; $0.64$ loses the minus sign'],
          an: 'Zero point zero four. Add first: zero point two. Then square. Zero point three four squares first, which is right only with a trace. Zero point six four loses the minus sign.' },
      ] },

      { t: 'How long is the wave?', sub: 'Momentum and wavelength', s: [
        { k: 'draw', h: 'One way is a little longer',
          n: "What turns the arrows? Distance. For each wavelength of way, an arrow goes round once. Take a place on the screen. The two ways aren't equally long: the red bit is the difference. Move along, and it grows. At one whole wavelength the arrows are in step again: the next bright stripe. So the stripes are lambda L over d apart.",
          items: [
            { t: 'line', x1: 150, y1: 130, x2: 150, y2: 252, col: 'lime', w: 7, at: 0 }, { t: 'line', x1: 150, y1: 268, x2: 150, y2: 352, col: 'lime', w: 7, at: 0 }, { t: 'line', x1: 150, y1: 368, x2: 150, y2: 474, col: 'lime', w: 7, at: 0 }, { t: 'line', x1: 620, y1: 130, x2: 620, y2: 474, col: 'lime', w: 4, at: 0 },
            { t: 'line', x1: 150, y1: 260, x2: 620, y2: SY, col: 'blue', w: 3, at: 3.5, dur: 0.5 }, { t: 'line', x1: 150, y1: 360, x2: 620, y2: SY, col: 'blue', w: 3, at: 3.5, dur: 0.5 }, { t: 'mover', x: 620, y: SY, r: 9, col: 'gold2', at: 3.5 },
            { t: 'line', x1: 150, y1: 360, x2: `150+470*${more(R2, R1)}/${R2}`, y2: `360+(${SY}-360)*${more(R2, R1)}/${R2}`, col: 'rose', w: 9, at: 3.5 }, { t: 'line', x1: 150, y1: 260, x2: `150+470*${more(R1, R2)}/${R1}`, y2: `260+(${SY}-260)*${more(R1, R2)}/${R1}`, col: 'rose', w: 9, at: 3.5 },
            { t: 'path', pts: Array.from({ length: 172 }, (_, i) => { const y = 130 + 2 * i; return [632 + 90 * Math.cos(PI * (y - 310) / 80) ** 2, y]; }), col: 'gold', w: 3.4, at: 5, dur: 2 },
            { t: 'brace', x1: 110, y1: 260, x2: 110, y2: 360, at: 2 }, { t: 'text', x: 96, y: 310, s: '$d$', al: 'r', px: 21, at: 2 }, { t: 'brace', x1: 150, y1: 494, x2: 620, y2: 494, at: 2.4 }, { t: 'text', x: 385, y: 515, s: '$L$', al: 'c', px: 21, at: 2.4 },
            { t: 'text', x: 752, y: 190, s: 'difference', px: 20, col: 'rose', at: 4 }, { t: 'text', x: 752, y: 235, s: '$\\approx\\dfrac{y\\,d}L$', px: 22, col: 'rose', at: 4 }, { t: 'text', x: 752, y: 330, s: 'stripes apart', px: 20, col: 'gold', at: 7 }, { t: 'text', x: 752, y: 378, s: '$\\Delta y = \\dfrac{\\lambda L}d$', px: 22, col: 'gold', at: 7 }] },
        { k: 'calc', h: 'An electron and a tennis ball', q: 'An electron runs through $100\\,$V, then meets two slits $0.50\\,\\mu$m apart, $1.0\\,$m from a screen. How far apart are the stripes? And for a $0.060\\,$kg ball at $30\\,$m/s, how long is the wave? ($\\lambda = h/p$, $\\;h = 6.63\\times10^{-34}\\,$J s)',
          qn: 'De Broglie said: the wavelength is h over the momentum. An electron runs through a hundred volts, then meets two slits half a micrometre apart, one metre from a screen. How far apart are the stripes? And how long is the wave of a tennis ball?',
          fig: [
            { t: 'circle', x: 750, y: 200, r: 9, fill: 'gold', col: 'gold' }, { t: 'path', pts: Array.from({ length: 201 }, (_, i) => [600 + 1.5 * i, 200 - 42 * Math.exp(-(((i - 100) / 46) ** 2)) * Math.cos(i * 0.42)]), col: 'gold', w: 3 }, { t: 'text', x: 750, y: 272, s: '$\\lambda = 0.12\\,$nm: an atom', al: 'c', px: 20, col: 'gold', step: 1 },
            { t: 'circle', x: 750, y: 385, r: 46, fill: 'rgba(228,238,178,.3)', col: 'lime', w: 3 }, { t: 'path', pts: [[716, 354], [728, 372], [731, 392], [722, 420]], col: 'lime', w: 3 }, { t: 'path', pts: [[784, 354], [772, 372], [769, 392], [778, 420]], col: 'lime', w: 3 }, { t: 'text', x: 750, y: 458, s: '$\\lambda\\approx4\\times10^{-34}\\,$m', al: 'c', px: 20, col: 'lime', step: 3 }],
          steps: [
            { s: '$p = \\sqrt{2m\\,eV} = 5.4\\times10^{-24}\\,\\text{kg m/s}$', why: 'the volts give $\\dfrac{p^2}{2m}$', n: 'The volts give the energy, p squared over two m. So p is the root of two m e V.' },
            { s: '$\\lambda = \\dfrac hp = 0.123\\,\\text{nm}$', why: 'about the size of an atom', n: 'Lambda is h over p: zero point one two three nanometres, about the size of an atom.' },
            { s: '$\\Delta y = \\dfrac{\\lambda L}d = \\dfrac{1.23\\times10^{-10}\\times1.0}{5.0\\times10^{-7}} = 0.25\\,\\text{mm}$', why: 'waves in step again one $\\lambda$ later', n: 'Lambda L over d gives a quarter of a millimetre. Small, but you can measure it.' },
            { s: 'Ball: $\\lambda = \\dfrac{6.63\\times10^{-34}}{0.060\\times30} = 3.7\\times10^{-34}\\,\\text{m}$', why: 'no slit is that narrow', n: "The ball: about four times ten to the minus thirty four metres. No slit is that narrow. That's why tennis makes sense." }] },
        { k: 'eq', h: 'What makes the wave move?',
          lines: ['\\psi = e^{i(px-Et)/\\hbar}', 'i\\hbar\\,\\psi_t = E\\psi, \\qquad -\\frac{\\hbar^2}{2m}\\,\\psi_{xx} = \\frac{p^2}{2m}\\,\\psi', 'i\\hbar\\,\\frac{\\partial\\psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2\\psi}{\\partial x^2}+V\\psi'], box: 2, at: [0, 1, 3],
          note: '$|\\psi|^2dx$: the chance to find it between $x$ and $x+dx$.',
          n: "Write a free electron as a wave. Differentiate by time, and out comes its energy. Differentiate twice by place, and out comes p squared over two m. Energy is motion plus potential: that's the Schrödinger equation. It's a guess, from Christmas nineteen twenty five. It has been right ever since." },
      ] },

      { t: 'Shut the wave in', sub: 'Why energy comes in steps', s: [
        { k: 'draw', h: 'Only some waves fit',
          n: "Now put the electron in a box with hard walls. Outside, the wave is zero, so it has to be zero at both walls. Start with a long wave and shorten it. It misses the wall, misses, and now it fits. One half wave. Shorter again: no, no, two half waves. Then three. Nothing in between is allowed. It's the string of a guitar. But here every note is an energy.",
          items: [
            { t: 'line', x1: 110, y1: 150, x2: 110, y2: 460, col: 'lime', w: 7, at: 0 }, { t: 'line', x1: 590, y1: 150, x2: 590, y2: 460, col: 'lime', w: 7, at: 0 }, { t: 'line', x1: 110, y1: 300, x2: 590, y2: 300, col: 'dim', w: 1.6, dash: [5, 8], at: 1 }, { t: 'text', x: 110, y: 486, s: '$0$', al: 'c', px: 20, col: 'dim', at: 0 }, { t: 'text', x: 590, y: 486, s: '$L$', al: 'c', px: 20, col: 'dim', at: 0 },
            ...boxed, { t: 'circle', x: 110, y: 300, r: 8, fill: 'gold2', col: 'gold2', at: 1 }, { t: 'circle', x: 590, y: 300, r: 12, col: 'rose', w: 3, at: 1 }, { t: 'mover', x: 590, y: `300-100*sin(3.14159*${NN})`, r: 8, col: 'rose', at: 2 },
            { t: 'text', x: 660, y: 190, s: '$\\psi(0) = \\psi(L) = 0$', px: 21, at: 1 }, { t: 'text', x: 660, y: 250, s: '$kL = n\\pi$', px: 24, col: 'gold', at: 4 }, { t: 'text', x: 660, y: 300, s: '$n = 1, 2, 3, \\dots$', px: 21, col: 'gold', at: 6 }, { t: 'text', x: 660, y: 370, s: '$E = \\dfrac{\\hbar^2k^2}{2m}$', px: 22, col: 'dim', at: 8 }] },
        { k: 'draw', h: 'The ladder in a box',
          n: 'Shorter waves mean more momentum, and energy goes with its square. So the steps are one, four, nine, sixteen times the lowest. And the lowest is not zero. A wave that is zero at both walls has to bend in between, and bending costs energy. That is all there is to the word quantum: something is shut in, and only some waves fit.',
          items: [
            { t: 'qbox', cx: 310, cy: 305, w: 420, hh: 360, lev: 4, at: 0 },
            { t: 'text', x: 640, y: 210, s: '$E_n = \\dfrac{n^2h^2}{8mL^2}$', px: 25, col: 'gold', at: 1 }, { t: 'text', x: 640, y: 300, s: 'smaller box,', px: 21, at: 1.5 }, { t: 'text', x: 640, y: 332, s: 'bigger steps', px: 21, at: 1.5 }, { t: 'text', x: 640, y: 420, s: '$E = 0$: impossible', px: 21, col: 'rose', at: 2 }] },
        { k: 'q', q: 'In the state $n = 2$, how often is the particle found exactly in the middle of the box?',
          qn: 'In the state n equals two, how often is the particle found exactly in the middle of the box?',
          o: ['most often', 'as often as anywhere else', 'never'], c: 2, a: 'Never: $\\sin\\pi = 0$',
          w: ['Two half waves: the one zero is in the middle, and $|\\psi|^2 = 0$ there', 'Most often is right for $n = 1$', '“Then how does it cross?” Only a ball has to cross. The wave is on both sides at once'],
          an: 'Never. Two half waves meet in the middle, and there the wave is zero. Then how does it get across? Only a ball would have to. The wave is on both sides at once.' },
        { k: 'calc', h: 'The colour of a box', q: 'An electron sits in a box of $1.0\\,$nm. Which wavelength does it give out when it drops from $n = 2$ to $n = 1$? And from a box half as long? ($E_1 = \\dfrac{h^2}{8mL^2} = 0.376\\,$eV, $\\;hc = 1240\\,$eV nm)',
          qn: 'An electron sits in a box one nanometre long, with a lowest energy of zero point three seven six electronvolts. What light does it give out when it drops from step two to step one? And in a box half as long?',
          fig: [
            { t: 'line', x1: 610, y1: 440, x2: 740, y2: 440, col: 'lime', w: 3 }, { t: 'line', x1: 610, y1: 380, x2: 740, y2: 380, col: 'lime', w: 3 }, { t: 'text', x: 675, y: 466, s: '$1.0\\,$nm', al: 'c', px: 19, col: 'dim' }, { t: 'arrow', x1: 675, y1: 382, x2: 675, y2: 436, col: 'rose', step: 1 }, { t: 'text', x: 686, y: 410, s: '$1.13\\,$eV', px: 18, col: 'rose', step: 1 },
            { t: 'line', x1: 800, y1: 380, x2: 870, y2: 380, col: 'lime', w: 3, step: 3 }, { t: 'line', x1: 800, y1: 140, x2: 870, y2: 140, col: 'lime', w: 3, step: 3 }, { t: 'arrow', x1: 835, y1: 144, x2: 835, y2: 376, col: 'violet', step: 3 }, { t: 'text', x: 835, y: 466, s: '$0.5\\,$nm', al: 'c', px: 19, col: 'dim', step: 3 }, { t: 'text', x: 850, y: 262, s: '$4.5\\,$eV', px: 18, col: 'violet', step: 3 }],
          steps: [
            { s: '$E_2 = 4E_1$', why: '$E_n\\propto n^2$', n: 'Step two is four times the lowest.' },
            { s: '$E_2-E_1 = 3E_1 = 1.13\\,\\text{eV}$', why: 'the photon takes the difference', n: 'The photon carries off the difference, three times the lowest: one point one three electronvolts.' },
            { s: '$\\lambda = \\dfrac{1240}{1.13} = 1100\\,\\text{nm}$: infrared', why: '$\\lambda = hc/E$', n: 'Twelve hundred and forty over that is eleven hundred nanometres. Infrared.' },
            { s: 'Half the length: $4\\times$ the energy, $\\lambda = 275\\,\\text{nm}$', why: '$E\\propto1/L^2$', n: 'Half the length, four times the energy, a quarter of the wavelength. Ultraviolet. So size makes colour. In some screens, tiny crystals do just that: large ones red, small ones blue, from the same stuff.' }] },
      ] },

      { t: 'Add two, and it moves', sub: 'Mixtures and measurements', s: [
        { k: 'draw', h: 'Still, and then not',
          n: 'In one pure state, the phase turns, but psi squared stands still. Nothing seems to happen. Now mix two of them in equal parts. They turn at different speeds, so sometimes they agree on the left, sometimes on the right. And the hill swings to and fro. How often? The difference of the energies, over h. That is the frequency of the light in the jump. An atom that shines is a tiny aerial.',
          items: [
            { t: 'qbox', cx: 340, cy: 305, w: 480, hh: 320, mix: [[1, 1]], at: 0, until: 2 }, { t: 'text', x: 340, y: 495, s: 'one state: $|\\psi|^2$ stands still', al: 'c', px: 20, col: 'dim', at: 1, until: 2 },
            { t: 'qbox', cx: 340, cy: 305, w: 480, hh: 320, mix: [[1, 1], [2, 1]], mean: 1, speed: 0.7, at: 2 }, { t: 'text', x: 340, y: 495, s: 'two states: it swings', al: 'c', px: 20, col: 'gold', at: 2.5 },
            { t: 'text', x: 650, y: 210, s: '$\\psi = \\dfrac{\\varphi_1+\\varphi_2}{\\sqrt2}$', px: 22, at: 2 }, { t: 'text', x: 650, y: 310, s: '$f = \\dfrac{E_2-E_1}h$', px: 24, col: 'gold', at: 6 }, { t: 'text', x: 650, y: 400, s: 'red: the average place', px: 18, col: 'rose', at: 4 }] },
        { k: 'q', q: 'A particle is in the state $\\psi = 0.6\\,\\varphi_1+0.8\\,\\varphi_2$, with $E_1 = 1\\,$eV and $E_2 = 4\\,$eV. You measure its energy once. You find',
          qn: 'A particle is in a mixture: zero point six of state one, zero point eight of state two. The energies are one and four electronvolts. You measure the energy once. What do you find?',
          o: ['$2.92\\,$eV, the average', '$1\\,$eV or $4\\,$eV, at $60\\%$ and $80\\%$', '$1\\,$eV or $4\\,$eV, at $36\\%$ and $64\\%$', '$3.8\\,$eV'], c: 2, a: '$1\\,$eV with $36\\%$, $4\\,$eV with $64\\%$',
          w: ['You always find one of the steps, with the chance $|c_n|^2$', '$2.92\\,$eV is the average of many measurements. No single one ever shows it', '$60\\%$ and $80\\%$ make $140\\%$: the amplitudes were not squared'],
          an: "One or four, with thirty six and sixty four percent. You square the amplitudes. Sixty and eighty would make a hundred and forty percent, which should worry you. And two point nine two is only the average of many." },
      ] },

      { t: 'Here, or that fast', sub: 'Uncertainty, and why atoms have a size', s: [
        { k: 'draw', h: 'How to say: about here',
          n: 'Where is an electron with one sharp wavelength? Anywhere. The wave is the same all along. To say about here, add waves of slightly different lengths. Three of them agree in the middle, drift apart, and agree again. A whole crowd agrees in one place only: a wave packet. But now its momentum is a crowd too. The narrower the packet, the bigger the crowd. That is the uncertainty relation.',
          items: [
            { t: 'path', pts: pack(165, 34, [[11, 1]]), col: 'blue', w: 3, at: 1, dur: 1.5 }, { t: 'text', x: 720, y: 165, s: 'one: anywhere', px: 20, col: 'blue', at: 1 },
            { t: 'path', pts: pack(290, 46, [[9, 0.6], [11, 1], [13, 0.6]]), col: 'lime', w: 3, at: 4, dur: 1.5 }, { t: 'text', x: 720, y: 290, s: 'three', px: 20, col: 'lime', at: 4 },
            { t: 'path', pts: pack(420, 62, many), col: 'gold', w: 3.4, at: 5, dur: 1.5 }, { t: 'text', x: 720, y: 405, s: 'a crowd: here', px: 20, col: 'gold', at: 5 }, { t: 'brace', x1: 340, y1: 500, x2: 438, y2: 500, at: 7 }, { t: 'text', x: 389, y: 522, s: '$\\Delta x$', al: 'c', px: 20, at: 7 },
            { t: 'text', x: 720, y: 480, s: '$\\Delta x\\,\\Delta p\\ge\\dfrac\\hbar2$', px: 24, col: 'gold2', at: 8 }] },
        { k: 'draw', h: 'Hold it tight, and it runs',
          n: "Two packets with the same average speed. The lower one starts narrower, so it holds more speeds, and the fast parts get ahead. Look how it spreads. That's no fault of your instruments. There is no state with a sharp place and a sharp speed.",
          items: [
            { t: 'packet', cx: 400, cy: 205, w: 680, hh: 150, V: 0, E: 2, s: 2.4, x0: -18, T: 11, x: [-30, 34], max: 0.18, N: 1000, at: 0, go: 1 }, { t: 'text', x: 745, y: 170, s: 'starts wide', px: 20, col: 'dim', at: 0.5 },
            { t: 'packet', cx: 400, cy: 400, w: 680, hh: 150, V: 0, E: 2, s: 0.8, x0: -18, T: 11, x: [-30, 34], max: 0.52, N: 1000, at: 0.6, go: 1 }, { t: 'text', x: 745, y: 365, s: 'starts narrow', px: 20, col: 'gold', at: 1 }, { t: 'text', x: 745, y: 400, s: 'spreads fast', px: 20, col: 'rose', at: 2 }, { t: 'text', x: 400, y: 508, s: 'place', al: 'c', px: 18, col: 'dim', at: 0.5 }] },
        { k: 'draw', h: 'Why an atom has a size',
          n: "Here's the prize. Why doesn't the electron just fall into the nucleus? Draw its energy against its distance. The pull goes like minus one over r: closer is cheaper. But held within r, its momentum is about h bar over r, and that costs one over r squared. Closer in, that wins. So there is a best distance, and the electron settles there. A twentieth of a nanometre. Your size comes from that one valley.",
          items: [
            { t: 'graph', x: 100, y: 140, w: 480, h: 350, xr: [0, 6], yr: [-20, 30], fns: [], at: 2, dur: 0.6 }, { t: 'text', x: 114, y: 128, s: 'energy (eV)', px: 18, col: 'dim', at: 2 }, { t: 'text', x: 606, y: 350, s: 'distance $r$', px: 18, col: 'dim', at: 2 },
            { t: 'graph', x: 100, y: 140, w: 480, h: 350, xr: [0, 6], yr: [-20, 30], acol: TR, fns: [{ f: '-27.2/x', a: 1.25, col: 'blue', dash: [8, 7] }], at: 3, dur: 1.2 }, { t: 'text', x: 262, y: 478, s: 'pull', px: 19, col: 'blue', at: 3 },
            { t: 'graph', x: 100, y: 140, w: 480, h: 350, xr: [0, 6], yr: [-20, 30], acol: TR, fns: [{ f: '13.6/x^2', a: 0.68, col: 'rose', dash: [8, 7] }], at: 4, dur: 1.2 }, { t: 'text', x: 205, y: 222, s: 'restlessness: $\\dfrac{\\hbar^2}{2mr^2}$', px: 19, col: 'rose', at: 4 },
            { t: 'graph', x: 100, y: 140, w: 480, h: 350, xr: [0, 6], yr: [-20, 30], acol: TR, fns: [{ f: '13.6/x^2-27.2/x', a: 0.382, col: 'gold' }], at: 5, dur: 1.2 }, { t: 'text', x: 400, y: 440, s: 'together', px: 19, col: 'gold', at: 5 },
            { t: 'mover', x: '100+80*(1+3.6*exp(-0.9*t)*cos(1.1*t)^2)', y: '350-7*(13.6/(1+3.6*exp(-0.9*t)*cos(1.1*t)^2)^2-27.2/(1+3.6*exp(-0.9*t)*cos(1.1*t)^2))', r: 11, col: 'gold2', at: 6 },
            { t: 'circle', x: 800, y: 270, r: '62*(1+1.3*exp(-0.9*t)*cos(1.1*t)^2)', fill: 'rgba(232,189,98,.2)', col: 'gold', w: 2, at: 6, dur: 0.3 }, { t: 'circle', x: 800, y: 270, r: 6, fill: 'rose', col: 'rose', at: 1 }, { t: 'text', x: 800, y: 425, s: '$r = 0.053\\,$nm', al: 'c', px: 22, col: 'gold', at: 7 }] },
        { k: 'calc', h: 'The atom on one line', q: 'Take $\\;E(r) = \\dfrac{\\hbar^2}{2mr^2}-\\dfrac{ke^2}r$. Find the best distance $r$ and the energy there. ($\\dfrac{\\hbar^2}{m} = 0.0762\\,$eV nm$^2$, $\\;ke^2 = 1.44\\,$eV nm)',
          qn: 'Take the energy from the picture: h bar squared over two m r squared, minus k e squared over r. Find the best distance, and the energy there.',
          fig: [{ t: 'orbital', cx: 750, cy: 290, w: 330, n: 1, l: 0, R: 5, lab: 0 }, { t: 'text', x: 750, y: 480, s: 'hydrogen', al: 'c', px: 20, col: 'gold' }],
          steps: [
            { s: '$E\'(r) = -\\dfrac{\\hbar^2}{mr^3}+\\dfrac{ke^2}{r^2} = 0$', why: 'the bottom of the valley', n: 'At the bottom the slope is zero. Differentiate both parts.' },
            { s: '$r = \\dfrac{\\hbar^2}{m\\,ke^2} = \\dfrac{0.0762}{1.44} = 0.053\\,\\text{nm}$', why: 'multiply by $r^3$', n: 'Multiply by r cubed, and solve: zero point zero five three nanometres.' },
            { s: '$E = \\dfrac{ke^2}{2r}-\\dfrac{ke^2}r = -\\dfrac{ke^2}{2r}$', why: 'there $\\dfrac{\\hbar^2}{2mr^2} = \\dfrac{ke^2}{2r}$', n: 'Put it back. The first part is half the size of the second, so minus one half is left.' },
            { s: '$E = -\\dfrac{1.44}{2\\times0.0529} = -13.6\\,\\text{eV}$', why: 'exactly the measured value', n: 'Minus thirteen point six electronvolts. Exactly what it takes to pull the electron out. We only estimated, so hitting it exactly is a bit of luck. The reason is right, though.' }] },
      ] },

      { t: 'Through the wall', sub: 'Tunnelling', s: [
        { k: 'draw', h: 'Too high for a ball',
          n: 'Now build a wall that is higher than the energy of the electron. A ball would come back. Every time. Here is the packet, straight from the Schrödinger equation. It arrives, it piles up, most of it turns round. But look on the other side. About a third got through, with the same energy as before.',
          items: [
            { t: 'packet', cx: 400, cy: 300, w: 700, hh: 320, E: 2, V: 2.5, a: 1, cnt: 1, max: 0.52, at: 0, go: 3.4 }, { t: 'text', x: 424, y: 262, s: 'the wall', px: 20, col: 'rose', at: 0.3 },
            { t: 'text', x: 780, y: 230, s: 'gold: where', px: 19, col: 'gold', at: 3 }, { t: 'text', x: 780, y: 258, s: 'it may be', px: 19, col: 'gold', at: 3 }] },
        { k: 'draw', h: 'It fades, but it does not stop',
          n: "What happens inside? Look at the wave itself. In front of the wall it waves. Inside, there isn't enough energy to wave, so it fades, like e to the minus kappa x. If the wall ends before the wave is gone, something is left. And from there, it simply waves on. The chance is the square of the wave, so in the exponent you get two kappa a. Don't forget that two.",
          items: [
            { t: 'rect', x: 440, y: 140, w: 93, h: 320, col: 'rose', fill: 'rgba(246,165,138,.22)', at: 0 }, { t: 'line', x1: 90, y1: 300, x2: 915, y2: 300, col: 'dim', w: 1.5, dash: [5, 8], at: 0 }, ...meet,
            { t: 'text', x: 250, y: 165, s: 'waves', al: 'c', px: 21, col: 'gold', at: 2 }, { t: 'text', x: 487, y: 122, s: 'fades: $e^{-\\kappa x}$', al: 'c', px: 21, col: 'rose', at: 3 }, { t: 'text', x: 730, y: 210, s: 'waves on', al: 'c', px: 21, col: 'gold', at: 5 }, { t: 'brace', x1: 440, y1: 482, x2: 533, y2: 482, at: 4 }, { t: 'text', x: 487, y: 508, s: '$a$', al: 'c', px: 20, at: 4 },
            { t: 'text', x: 90, y: 480, s: '$\\kappa = \\dfrac{\\sqrt{2m(V-E)}}\\hbar$', px: 22, at: 3.5 }, { t: 'text', x: 640, y: 480, s: '$T\\approx e^{-2\\kappa a}$', px: 26, col: 'gold', at: 6 }] },
        { k: 'q', q: 'A thick wall lets one electron in a hundred through. You make it twice as thick. About how many get through now?',
          qn: 'A thick wall lets one electron in a hundred through. You make it twice as thick. About how many get through now?',
          o: ['$1$ in $200$', '$1$ in $400$', '$1$ in $10\\,000$', 'none at all'], c: 2, a: '$1$ in $10\\,000$',
          w: ['$e^{-2\\kappa\\cdot2a} = (e^{-2\\kappa a})^2 = \\Big(\\dfrac1{100}\\Big)^2$', 'A second wall: of the hundredth that gets that far, a hundredth goes on', '$200$ and $400$ treat the exponent like a fraction'],
          an: 'One in ten thousand. The thickness is in the exponent, so doubling it squares the chance. Think of two walls: a hundredth gets through the first, and a hundredth of those through the second.' },
        { k: 'draw', h: 'Feeling atoms with a needle',
          n: 'In an exponent, small changes are big. Hold a sharp needle just above a metal. Electrons tunnel through the gap. Make it a tenth of a nanometre wider, and the current falls by a factor of eight. So move the needle along, and keep the current steady. It has to go up and down over every atom. That is how we first saw atoms one by one.',
          items: [
            ...Array.from({ length: 8 }, (_, i) => ({ t: 'circle', x: 130 + 80 * i, y: 430, r: 39, fill: 'rgba(140,200,255,.25)', col: 'blue', w: 3, at: 0.5 + i * 0.05 })),
            { t: 'art', x: '120', y: '303', paths: [{ d: 'M0 0L-26 -130L26 -130Z', fill: 'lime', col: 'lime', w: 1 }], at: 1, until: 4, dur: 0.5 }, { t: 'line', x1: 120, y1: 308, x2: 120, y2: 388, col: 'gold', w: 3, dash: [5, 7], at: 2, until: 4 },
            { t: 'art', x: TX, y: TY, paths: [{ d: 'M0 0L-26 -130L26 -130Z', fill: 'lime', col: 'lime', w: 1 }], at: 4, dur: 0.1 }, { t: 'line', x1: TX, y1: `${TY}+6`, x2: TX, y2: `${TY}+74`, col: 'gold', w: 3, dash: [5, 7], at: 4, dur: 0.1 }, { t: 'mover', x: TX, y: TY, r: 5, col: 'gold2', at: 4 }, ...drawn,
            { t: 'text', x: 722, y: 210, s: '$0.1\\,$nm wider:', px: 21, at: 3 }, { t: 'text', x: 722, y: 250, s: 'current $\\div\\,8$', px: 23, col: 'gold', at: 3.4 }, { t: 'text', x: 722, y: 340, s: 'the line it draws:', px: 20, col: 'dim', at: 5 }, { t: 'text', x: 722, y: 372, s: 'atoms', px: 23, col: 'gold2', at: 5 }] },
        { k: 'draw', h: 'Why the Sun shines',
          n: 'One more wall. In the Sun, protons should join. But they repel each other, and that makes a hill. Even at fifteen million degrees, almost none can get over it. So they come in, slow down, and turn back. But now and then, one is simply on the other side. Without that, the Sun would not shine.',
          items: [
            { t: 'arrow', x1: 120, y1: 470, x2: 915, y2: 470, col: 'axis', w: 2, at: 1 }, { t: 'text', x: 912, y: 496, s: 'distance between the protons', al: 'r', px: 18, col: 'dim', at: 1 },
            { t: 'path', pts: hill, col: 'rose', w: 4, at: 2, dur: 2 }, { t: 'text', x: 285, y: 190, s: 'they repel: a hill', px: 21, col: 'rose', at: 2 }, { t: 'text', x: 178, y: 440, s: 'joined', al: 'c', px: 19, col: 'gold', at: 2.5 },
            { t: 'line', x1: 130, y1: 408, x2: 905, y2: 408, col: 'blue', w: 2, dash: [8, 7], at: 3 }, { t: 'text', x: 905, y: 384, s: 'their energy', al: 'r', px: 19, col: 'blue', at: 3 },
            { t: 'mover', x: pl([[0, 890], [3.6, 532], [7, 890]]), y: 408, r: 12, col: 'gold2', at: 4, until: 5 }, { t: 'mover', x: pl([[0, 890], [2.8, 532], [3.3, 180], [30, 180]]), y: 408, r: 12, col: 'gold', at: 5, trail: 0.5 }] },
        { k: 'tip', more: true, h: 'All ways at once',
          p: 'Put in more walls with more slits, until only slits are left. Then the electron has every possible path. Each gets an arrow of the same length, turned by $\\dfrac S\\hbar$, where $S$ is the action. For a ball $S\\gg\\hbar$: neighbouring arrows cancel, except round Newton’s path.',
          n: "Going further. Add more walls with more slits, until there's no wall left. Then every path gets an arrow, and Feynman showed that the rule still works. For a ball, neighbouring arrows point all over the place and cancel. Except near one path, where they agree: Newton's. Ordinary life is what's left after everything else has cancelled." },
      ] },

      { t: 'Challenge', sub: 'A gap of half a nanometre', s: [
        { k: 'xq', ctx: 'A needle hangs $0.50\\,$nm above a metal. The wall is $V-E = 4\\,$eV high, and for an electron $\\kappa = 10.2$ per nm. Use $T\\approx e^{-2\\kappa a}$.',
          ctxn: 'A needle hangs half a nanometre above a metal. For an electron in that gap, kappa is ten point two per nanometre. Use T is about e to the minus two kappa a.',
          parts: [
            { q: 'What is the chance to get across?', qn: 'What is the chance to get across?', m: 2,
              a: ['M1 $2\\kappa a = 2\\times10.2\\times0.50 = 10.2$', 'A1 $T\\approx e^{-10.2} = 3.7\\times10^{-5}$'],
              an: 'Two kappa a is ten point two. E to the minus that is about four in a hundred thousand.' },
            { q: 'The needle comes $0.10\\,$nm closer. By which factor does the current grow?', qn: 'The needle comes a tenth of a nanometre closer. By which factor does the current grow?', m: 2,
              a: ['M1 only the change counts: $2\\times10.2\\times0.10 = 2.04$', 'A1 $e^{2.04} = 7.7$'],
              an: 'Only the change of the exponent matters: two point zero four. So the factor is seven point seven.' },
            { q: 'A proton has $1836$ times the mass of an electron. Could protons tunnel across the same gap?', qn: 'A proton has about eighteen hundred times the mass. Could it cross the same gap?', m: 3,
              a: ['M1 $\\kappa\\propto\\sqrt m$: $\\;\\kappa = \\sqrt{1836}\\times10.2 = 437$ per nm', 'M1 $2\\kappa a = 437$', 'A1 $T\\approx e^{-437}\\approx10^{-190}$: never'],
              w: 'Multiplying by $1836$ instead of its root loses the first mark.',
              an: "Kappa goes with the root of the mass, so it is forty three times as large. The exponent becomes four hundred and thirty seven. That's a zero point and about a hundred and ninety zeros. Never. In the Sun they manage only because the wall is thousands of times thinner." }] },
        { k: 'sum', p: ['No trace: add the amplitudes, then square. A trace: square, then add', '$\\lambda = \\dfrac hp$, stripes $\\dfrac{\\lambda L}d$ apart', 'Shut in, only some waves fit: $E_n = \\dfrac{n^2h^2}{8mL^2}$, never zero', 'Mixtures swing. One measurement finds one step, with $|c_n|^2$', '$\\Delta x\\,\\Delta p\\ge\\dfrac\\hbar2$: that gives atoms their size', 'In a wall the wave fades: $T\\approx e^{-2\\kappa a}$'],
          n: "So, all together. If nothing in the world shows the way, add first, then square. The wavelength is h over p. Shut the wave in, and energy comes in steps. Squeeze it, and it gets restless, which is why atoms have a size. And where a ball turns back, the wave fades, and a little of it goes on. You're warm because of that little." },
      ] },
    ],
  });
})();
