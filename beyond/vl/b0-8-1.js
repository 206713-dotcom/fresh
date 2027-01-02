// BPhO Round 0, 8.1: Photons, electrons and energy levels. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: red light red, violet and ultraviolet light violet, electrons blue, work function rose, what the electron keeps lime, photon energy gold.
(function () {
  const PI = Math.PI, N = (v, d = 3) => String(+v.toFixed(d));
  // a packet of light: a short wave in an envelope, lam the spacing of its waves (px); x and y may be expressions
  const pack = lam => { let d = ''; for (let i = 0; i <= 60; i++) { const x = -30 + i, y = -12 * Math.exp(-((x / 14) ** 2)) * Math.sin(2 * PI * x / lam); d += (i ? 'L' : 'M') + N(x, 1) + ' ' + N(y, 1); } return d; };
  const ph = (x, y, col, lam, o) => Object.assign({ t: 'art', x, y, paths: [{ d: pack(lam), col, w: 2.6, len: 300 }], dur: .3 }, o);
  const U = (T, s = 0) => `(t/${T}+${s}-floor(t/${T}+${s}))`;                                     // runs from 0 to 1 every T seconds
  const el = (x, y, o) => Object.assign({ t: 'mover', x, y, r: 8, col: 'blue' }, o);
  const star = (fill, col, o) => { const P = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 36 : 86, a = -PI / 2 + i * PI / 5; return N(r * Math.cos(a), 1) + ' ' + N(r * Math.sin(a), 1); }); return Object.assign({ t: 'art', x: 690, y: 290, paths: [{ d: 'M' + P.join('L') + 'Z', fill, col, w: 3, len: 900 }] }, o); };
  const lamp = (x, y, s, col, o) => Object.assign({ t: 'art', x, y, s, paths: [{ d: 'M-60 -14H0L22 -32V32L0 14H-60Z', fill: 'rgba(150,160,150,.25)', col: 'dim', w: 2.4 }, { d: 'M22 -32V32', col, w: 6 }] }, o);
  const E = e => 128 - 35 * e;                                                                      // the made-up atom: height of a level, e in eV (0 at y 128)
  const LV = [[-10, '$-10$'], [-6, '$-6$'], [-3, '$-3$'], [-1, '$-1$']];
  const levels = (x0, x1, lx, o) => LV.flatMap(([e, s]) => [Object.assign({ t: 'line', x1: x0, y1: E(e), x2: x1, y2: E(e), col: 'ink', w: 3 }, o), Object.assign({ t: 'text', x: lx, y: E(e), s, al: 'r', px: 19 }, o)]);
  const e2 = e => 150 - 29 * e, lv2 = (x0, x1, lx) => LV.flatMap(([e, s]) => [{ t: 'line', x1: x0, y1: e2(e), x2: x1, y2: e2(e), col: 'ink', w: 3 }, { t: 'text', x: lx, y: e2(e), s, al: 'r', px: 18 }]);
  const IV = (I, x0, x1, xs, base) => Array.from({ length: 100 }, (_, i) => { const x = xs + (x1 - xs) * i / 99; return [x, base - I * (1 - Math.exp(-(x - xs) / 75))]; });
  const kx = f => 120 + 54 * f, ky = k => 290 - 52 * k;                                             // the graph: f in units of 10^14 Hz, k in eV
  const ring = (cx, cy, r, o) => Object.assign({ t: 'circle', x: cx, y: cy, r, col: 'lime', w: 7 }, o);

  BVL.add('b0-8-1', {
    title: 'Photons, electrons and energy levels',
    intro: 'A glow-in-the-dark star that ignores an hour of bright red light and answers one second of weak violet. From it come the photon, the photoelectric effect, the ladder inside atoms, and electrons that behave as waves.',
    chapters: [
      { t: 'The star that ignores red', sub: 'An hour of red, a second of violet', s: [
        { k: 'draw', h: 'A star for your ceiling',
          n: "Here's a plastic star, the kind that glows in the dark. Flood it with bright red light for an hour. Then switch the lamp off. Nothing. Black. Now take a tiny violet torch, the sort you get on a key ring. One second. And the star glows! The red lamp gave it far more energy, and it took no notice. So the total isn't what counts. What is?",
          items: [
            star('rgba(150,170,150,.12)', 'dim', { at: 0 }),
            lamp(190, 200, 1.5, 'red', { at: 1, until: 4 }), ...Array.from({ length: 7 }, (_, j) => [0, .5].map(s => ph(`260+330*${U(1.5, s + j * .137)}`, 150 + 46 * j, 'red', 17, { at: 1, until: 2 }))).flat(),
            { t: 'text', x: 150, y: 290, s: 'one hour', al: 'c', col: 'red', at: 1, until: 4 }, { t: 'text', x: 690, y: 420, s: 'still black', al: 'c', col: 'dim', px: 22, at: 3, until: 5 },
            lamp(190, 300, .7, 'violet', { at: 4 }), ...[0, .5].map(s => ph(`220+380*${U(1.5, s)}`, 300, 'violet', 8, { at: 5, until: 6.6 })), { t: 'text', x: 170, y: 350, s: 'one second', al: 'c', col: 'violet', at: 5 },
            star('#b8f58a', 'lime', { at: 6 }), { t: 'circle', x: 690, y: 290, r: '100+5*sin(3*t)', col: 'rgba(184,245,138,.45)', w: 3, at: 6 },
            { t: 'text', x: 480, y: 490, s: 'not how much energy. So what?', al: 'c', col: 'gold', px: 23, at: 8 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Do photon sums in your head, with one number: 1240', 'Say what brightness does, and what frequency does', 'Count the lines an atom can send out', 'Tell a photon hit from an electron hit', 'Explain the star'],
          n: "By the end, that star will be obvious. You'll learn one number that does every photon sum in your head, and the trap that catches most people in this topic." } ] },

      { t: 'Light comes in packets', sub: 'E = hf, and the number 1240', s: [
        { k: 'draw', h: 'Small packets and big ones',
          n: "Light arrives in packets, called photons. Red light: slow wobble, small packets. Green: bigger. Violet: bigger again. Ultraviolet: bigger still. The energy of a packet is h times f, so it goes with the frequency. Now here's the part people mix up. Make the red lamp brighter. You get more packets. Each one's just as small as before.",
          items: [
            ...[[150, 'red', 19, 'red', 2.0, 1, '620 nm', 2.3], [225, 'lime', 14, 'green', 2.5, 2, '496 nm', 2.3], [300, 'violet', 10, 'violet', 3.1, 3, '400 nm', 2.3], [375, '#d9b3ff', 7, 'ultraviolet', 4.0, 4, '310 nm', 2.3]].flatMap(([y, c, lam, name, e, at, nm, T]) => [
              { t: 'text', x: 60, y: y - 11, s: name, col: c, px: 19, at }, { t: 'text', x: 60, y: y + 13, s: nm, col: 'dim', px: 17, at }, ph(`200+330*${U(T)}`, y, c, lam, name === 'red' ? { at, until: 7 } : { at }), { t: 'rect', x: 600, y: y - 15, w: 58 * e, h: 30, col: c, fill: c, at }, { t: 'text', x: 612 + 58 * e, y, s: e.toFixed(1) + ' eV', col: c, px: 19, at }]),
            ...[0, .2, .4, .6, .8].map(s => ph(`200+330*${U(2.3, s)}`, 150, 'red', 19, { at: 7 })),
            { t: 'text', x: 600, y: 112, s: 'energy of one packet', col: 'dim', px: 18, at: 5 },
            { t: 'text', x: 480, y: 440, s: '$E = hf$', al: 'c', col: 'gold', px: 32, at: 5 }, { t: 'text', x: 480, y: 496, s: 'brighter: more packets, same size', al: 'c', px: 22, at: 8 } ] },
        { k: 'eq', h: 'One number to learn',
          lines: ['E = hf = \\frac{hc}{\\lambda}', '1\\,\\text{eV} = 1.6\\times10^{-19}\\,\\text{J}', 'E\\,(\\text{eV}) = \\frac{1240}{\\lambda\\,(\\text{nm})}'], box: 2, at: [0, 1, 3], note: 'Visible light: about 1.8 eV (red) to 3.1 eV (violet).',
          n: "Since c is f times lambda, E is h c over lambda. In joules the numbers are horrid, so we use the electronvolt: what one electron gains from one volt. Work out h c in these units, once in your life. It's twelve hundred and forty. So divide twelve forty by the wavelength in nanometres. Six hundred and twenty gives two. Three hundred and ten gives four. Done." },
        { k: 'calc', h: 'How many photons?', q: 'A red laser gives $1.0\\,\\text{mW}$ at $620\\,\\text{nm}$. How many photons leave it each second?',
          qn: 'A red laser gives one milliwatt, at six hundred and twenty nanometres. How many photons leave it each second?',
          fig: [lamp(640, 300, 1, 'red'), ...[0, .25, .5, .75].map(s => ph(`690+210*${U(1.6, s)}`, 300, 'red', 17, { at: 0 })), { t: 'text', x: 760, y: 230, s: '$1.0\\times10^{-3}$ J each second', al: 'c', px: 18 }, { t: 'text', x: 790, y: 375, s: 'each: $3.2\\times10^{-19}$ J', al: 'c', col: 'gold', px: 18, step: 1 } ],
          steps: [
            { s: '$E = \\dfrac{1240}{620} = 2.0\\,\\text{eV}$', why: 'one photon', n: 'One photon first. Twelve forty over six twenty: two electronvolts.' },
            { s: '$2.0\\times1.6\\times10^{-19} = 3.2\\times10^{-19}\\,\\text{J}$', why: 'power is in joules', n: 'The power is in joules, so change over. Three point two times ten to the minus nineteen joules.' },
            { s: '$\\dfrac{1.0\\times10^{-3}}{3.2\\times10^{-19}}\\approx3\\times10^{15}$', why: 'energy per second over energy per photon', n: 'Energy each second, over energy each. About three times ten to the fifteen. Three million billion, every second. That is why a beam looks smooth.' } ] } ] },

      { t: 'One photon, one electron', sub: 'The photoelectric effect', s: [
        { k: 'draw', h: 'Red fails, ultraviolet works',
          n: "Here's a clean metal plate, with electrons in it. Shine red light on it, as bright as you like. Nothing comes out. Not after an hour. Now weak ultraviolet. Electrons fly off, at once. Make the ultraviolet brighter, and more come out, but no faster. A wave can't do that. With a wave, an electron could save up. It doesn't. It's like a machine that takes one coin and forgets it. A hundred small coins get you nothing.",
          items: [
            { t: 'rect', x: 200, y: 440, w: 560, h: 60, col: 'dim', fill: 'rgba(150,170,165,.22)', at: 0 }, { t: 'text', x: 180, y: 470, s: 'metal', al: 'r', col: 'dim', at: 0 }, ...[250, 320, 390, 460, 530, 600, 670, 725].map(x => ({ t: 'charge', x, y: 470, q: -1, r: 11, at: 0 })),
            ...Array.from({ length: 8 }, (_, j) => ph(`${100 + 62 * j}+150*${U(1.2, j * .31)}`, `130+300*${U(1.2, j * .31)}`, 'red', 17, { at: 1, until: 4 })), { t: 'text', x: 740, y: 200, s: 'bright red: nothing', col: 'red', at: 2, until: 4 },
            ph(`150+150*${U(1.6)}`, `130+300*${U(1.6)}`, 'violet', 8, { at: 4 }), ph(`330+150*${U(1.6, .5)}`, `130+300*${U(1.6, .5)}`, 'violet', 8, { at: 4 }),
            el(`300+150*${U(1.6, .02)}`, `436-330*${U(1.6, .02)}`, { at: 5 }), el(`480+110*${U(1.6, .52)}`, `436-330*${U(1.6, .52)}`, { at: 5 }),
            ...[[210, .25], [270, .75], [400, .1], [460, .65]].flatMap(([x, s]) => [ph(`${x}+150*${U(1.6, s)}`, `130+300*${U(1.6, s)}`, 'violet', 8, { at: 6 }), el(`${x + 150}+130*${U(1.6, s + .02)}`, `436-330*${U(1.6, s + .02)}`, { at: 6 })]),
            { t: 'text', x: 740, y: 200, s: 'weak ultraviolet: some', col: 'violet', px: 19, at: 5, until: 6 }, { t: 'text', x: 740, y: 200, s: 'brighter: more,', col: 'violet', at: 6 }, { t: 'text', x: 740, y: 230, s: 'but no faster', col: 'violet', at: 6 },
            { t: 'text', x: 740, y: 320, s: 'one photon,', col: 'gold', at: 10 }, { t: 'text', x: 740, y: 350, s: 'one electron', col: 'gold', at: 10 } ] },
        { k: 'draw', h: 'The budget of one electron',
          n: "Let's do the accounts. This electron sits in the metal. Getting out costs at least this much: the work function, phi. A photon pays h f, all at once. Take away the cost. What's left is kinetic energy. So the fastest electrons have h f minus phi. And if h f is less than phi, the electron never leaves. That's the threshold.",
          items: [
            { t: 'rect', x: 110, y: 290, w: 440, h: 190, col: 'dim', fill: 'rgba(150,170,165,.14)', at: 1 }, { t: 'text', x: 130, y: 460, s: 'in the metal', col: 'dim', px: 18, at: 1 }, { t: 'line', x1: 110, y1: 290, x2: 640, y2: 290, col: 'ink', w: 3, at: 2 }, { t: 'text', x: 655, y: 290, s: 'just free', px: 18, at: 2 },
            { t: 'circle', x: 250, y: 420, r: 11, col: 'blue', fill: 'blue', at: 1 },
            { t: 'line', x1: 262, y1: 420, x2: 430, y2: 420, col: 'dim', w: 1.6, dash: [5, 6], at: 2 }, { t: 'arrow', x1: 400, y1: 420, x2: 400, y2: 294, col: 'rose', w: 4, at: 2 }, { t: 'text', x: 416, y: 356, s: '$\\phi$', col: 'rose', px: 26, at: 2 },
            { t: 'arrow', x1: 250, y1: 406, x2: 250, y2: 150, col: 'gold', w: 4.5, at: 3 }, { t: 'text', x: 234, y: 230, s: '$hf$', al: 'r', col: 'gold', px: 26, at: 3 }, { t: 'line', x1: 250, y1: 148, x2: 430, y2: 148, col: 'dim', w: 1.6, dash: [5, 6], at: 3 },
            { t: 'arrow', x1: 400, y1: 288, x2: 400, y2: 152, col: 'lime', w: 4, at: 5 }, { t: 'text', x: 416, y: 218, s: '$E_{\\max}$', col: 'lime', px: 24, at: 5 },
            el(325, '420-270*(1-exp(0-1.5*(t-4*floor(t/4))))', { at: 5, r: 10 }),
            { t: 'text', x: 800, y: 180, s: '$E_{\\max} = hf - \\phi$', al: 'c', col: 'gold', px: 28, at: 6 }, { t: 'text', x: 800, y: 400, s: 'threshold: $hf_0 = \\phi$', al: 'c', px: 22, at: 8 } ] },
        { k: 'calc', h: 'A budget', q: 'Light of $310\\,\\text{nm}$ falls on a metal with $\\phi = 2.5\\,\\text{eV}$. Find $E_{\\max}$, and the longest wavelength that still works.',
          qn: 'Light of three hundred and ten nanometres falls on a metal whose work function is two point five electronvolts. Find the greatest kinetic energy, and the longest wavelength that still works.',
          fig: [
            { t: 'line', x1: 590, y1: 300, x2: 920, y2: 300, col: 'ink', w: 3 }, { t: 'text', x: 905, y: 282, s: 'free', al: 'r', px: 17 }, { t: 'circle', x: 650, y: 440, r: 10, col: 'blue', fill: 'blue' }, { t: 'arrow', x1: 800, y1: 440, x2: 800, y2: 304, col: 'rose' }, { t: 'text', x: 814, y: 372, s: '2.5', col: 'rose' }, { t: 'line', x1: 660, y1: 440, x2: 830, y2: 440, col: 'dim', w: 1.6, dash: [5, 6] },
            { t: 'arrow', x1: 650, y1: 428, x2: 650, y2: 216, col: 'gold', step: 0 }, { t: 'text', x: 636, y: 330, s: '4.0', al: 'r', col: 'gold', step: 0 }, { t: 'line', x1: 650, y1: 214, x2: 830, y2: 214, col: 'dim', w: 1.6, dash: [5, 6], step: 1 }, { t: 'arrow', x1: 800, y1: 298, x2: 800, y2: 218, col: 'lime', step: 1 }, { t: 'text', x: 814, y: 255, s: '1.5', col: 'lime', step: 1 } ],
          steps: [
            { s: 'Photon: $\\dfrac{1240}{310} = 4.0\\,\\text{eV}$', why: 'the magic number', n: 'Twelve forty over three ten: four electronvolts.' },
            { s: '$E_{\\max} = 4.0 - 2.5 = 1.5\\,\\text{eV}$', why: 'pay the work function', n: 'Two point five to get out. One point five to keep.' },
            { s: '$\\lambda_{\\max} = \\dfrac{1240}{2.5} = 496\\,\\text{nm}$', why: 'the photon just pays $\\phi$', n: 'At the limit the photon pays two point five and nothing is left. Twelve forty over two point five is four ninety six. Anything longer fails, for ever.' } ] },
        { k: 'tip', warn: true, h: 'Bright is not fast', wrong: 'Brighter light gives faster electrons.', strikeAt: 1, p: 'Brightness sets how many electrons. Frequency sets how fast the fastest are.',
          n: "The favourite wrong answer: brighter light gives faster electrons. No. Brighter light is more photons, so more electrons. Each one still gets one photon. How many is brightness. How fast is frequency. Say that twice before you go to bed." } ] },

      { t: 'The graph and the hill', sub: 'Planck\'s constant, and stopping electrons', s: [
        { k: 'draw', h: 'A graph with h in it',
          n: "Plot that greatest energy against the frequency. Below the threshold, nothing. Then a straight line. Its gradient is h. Run it back to zero frequency, and it hits minus phi. Now a second metal, with a bigger work function. Same gradient, as h belongs to light and not to the metal. So the lines are parallel. An option with two different slopes is dead.",
          items: [
            { t: 'arrow', x1: 120, y1: 290, x2: 880, y2: 290, col: 'dim', w: 2, at: 0 }, { t: 'arrow', x1: 120, y1: 500, x2: 120, y2: 112, col: 'dim', w: 2, at: 0 }, { t: 'text', x: 136, y: 116, s: '$E_{\\max}$', px: 20, at: 0 }, { t: 'text', x: 880, y: 314, s: 'frequency', al: 'r', col: 'dim', px: 18, at: 0 },
            { t: 'line', x1: kx(5), y1: ky(0), x2: kx(12.5), y2: ky(3.075), col: 'gold', w: 4, at: 2 }, { t: 'circle', x: kx(5), y: 290, r: 6, col: 'gold', fill: 'gold', at: 1 }, { t: 'text', x: kx(5) - 4, y: 266, s: '$f_0$', al: 'r', col: 'gold', at: 1 },
            { t: 'mover', x: `${kx(5)}+${N(54 * 7.5)}*(0.5-0.5*cos(0.8*t))`, y: `290-${N(52 * 3.075)}*(0.5-0.5*cos(0.8*t))`, r: 9, col: 'lime', at: 2, until: 5 },
            { t: 'line', x1: kx(8.5), y1: ky(1.435), x2: kx(10.5), y2: ky(1.435), col: 'lime', w: 2, at: 3 }, { t: 'line', x1: kx(10.5), y1: ky(1.435), x2: kx(10.5), y2: ky(2.255), col: 'lime', w: 2, at: 3 }, { t: 'text', x: 588, y: 176, s: 'gradient $h$', al: 'r', col: 'lime', at: 3 },
            { t: 'line', x1: kx(5), y1: ky(0), x2: kx(0), y2: ky(-2.05), col: 'gold', w: 2.4, dash: [7, 7], at: 4 }, { t: 'text', x: 106, y: ky(-2.05), s: '$-\\phi$', al: 'r', col: 'gold', at: 4 },
            { t: 'line', x1: kx(8), y1: ky(0), x2: kx(13.5), y2: ky(2.255), col: 'rose', w: 4, at: 5 }, { t: 'line', x1: kx(8), y1: ky(0), x2: kx(0), y2: ky(-3.28), col: 'rose', w: 2.4, dash: [7, 7], at: 5 }, { t: 'text', x: 600, y: 420, s: 'same slope for every metal', al: 'c', col: 'rose', px: 22, at: 6 } ] },
        { k: 'draw', h: 'Make them climb',
          n: "How do you measure the energy of something you can't see? Make it climb. Put a second plate opposite, and make it negative. To an electron, that's a hill. One volt costs one electronvolt. A low hill, and the fast ones get over. Turn the voltage up, and at some point even the fastest rolls back. That's the stopping voltage. Stopped by one and a half volts? Then it had one and a half electronvolts. No sum at all.",
          items: [
            { t: 'line', x1: 150, y1: 440, x2: 700, y2: 350, col: 'ink', w: 4, at: 3, until: 6 }, { t: 'text', x: 715, y: 350, s: '0.5 V', col: 'gold', px: 22, at: 4, until: 6 },
            el(`150+600*${U(2.2)}`, `428-98*${U(2.2)}`, { r: 11, at: 5, until: 6 }),
            { t: 'line', x1: 150, y1: 440, x2: 700, y2: 190, col: 'ink', w: 4, at: 6 }, { t: 'text', x: 715, y: 190, s: '1.5 V', col: 'gold', px: 22, at: 7 },
            el(`146+536*4*${U(4)}*(1-${U(4)})`, `428-244*4*${U(4)}*(1-${U(4)})`, { r: 11, at: 6 }),
            { t: 'line', x1: 150, y1: 130, x2: 150, y2: 470, col: 'blue', w: 6, at: 2 }, { t: 'text', x: 150, y: 496, s: 'metal', al: 'c', col: 'blue', px: 18, at: 2 }, { t: 'line', x1: 700, y1: 130, x2: 700, y2: 470, col: 'rose', w: 6, at: 2 }, { t: 'text', x: 700, y: 496, s: 'negative plate', al: 'c', col: 'rose', px: 18, at: 2 },
            { t: 'text', x: 420, y: 150, s: '$eV_s = E_{\\max}$', al: 'c', col: 'lime', px: 28, at: 7 } ] },
        { k: 'q', q: 'Light of frequency $f$ gives electrons of at most $1.0\\,\\text{eV}$ from a metal with $\\phi = 2.0\\,\\text{eV}$. Light of frequency $2f$ gives at most',
          qn: 'Light of frequency f gives electrons of at most one electronvolt, from a metal with a work function of two. What does light of twice the frequency give?',
          o: ['$2.0\\,\\text{eV}$', '$3.0\\,\\text{eV}$', '$4.0\\,\\text{eV}$', '$6.0\\,\\text{eV}$'], c: 2, a: '$4.0\\,\\text{eV}$',
          fig: [{ t: 'line', x1: 590, y1: 340, x2: 920, y2: 340, col: 'ink', w: 3 }, { t: 'text', x: 905, y: 360, s: 'free', al: 'r', px: 17 }, { t: 'arrow', x1: 660, y1: 430, x2: 660, y2: 297, col: 'gold' }, { t: 'text', x: 660, y: 455, s: '$hf$', al: 'c', col: 'gold' }, { t: 'text', x: 660, y: 278, s: '1.0 over', al: 'c', col: 'lime', px: 18 }, { t: 'arrow', x1: 800, y1: 430, x2: 800, y2: 166, col: 'gold' }, { t: 'text', x: 800, y: 455, s: '$2hf$', al: 'c', col: 'gold' }, { t: 'text', x: 816, y: 250, s: '?', col: 'lime', px: 26 } ],
          w: ['First photon: $1.0 + 2.0 = 3.0\\,\\text{eV}$', 'Second: $6.0\\,\\text{eV}$, minus $2.0$', '$2.0$ doubles the wrong thing; $6.0$ forgets $\\phi$'],
          an: "Four. The first photon has one plus two, three electronvolts. Double that is six, and two goes on getting out. It's the photon that doubles. You only pay to leave once." },
        { k: 'draw', h: 'Current against voltage',
          n: "Here's the current as the voltage changes. On the left, the hill is too high. Nothing. At minus V s it starts. On the right, every electron gets across, so it goes flat. Now halve the brightness, same colour. Half the electrons, so half the height. But look where it starts. The same place, as the fastest are as fast as before.",
          items: [
            { t: 'arrow', x1: 120, y1: 450, x2: 880, y2: 450, col: 'dim', w: 2, at: 0 }, { t: 'arrow', x1: 400, y1: 450, x2: 400, y2: 112, col: 'dim', w: 2, at: 0 }, { t: 'text', x: 414, y: 116, s: 'current', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 880, y: 478, s: 'voltage', al: 'r', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 400, y: 474, s: '0', al: 'c', col: 'dim', px: 18, at: 0 },
            { t: 'line', x1: 130, y1: 450, x2: 260, y2: 450, col: 'violet', w: 5, at: 1 }, { t: 'circle', x: 260, y: 450, r: 8, col: 'gold', fill: 'gold', at: 3 }, { t: 'text', x: 260, y: 482, s: '$-V_s$', al: 'c', col: 'gold', px: 22, at: 3 },
            { t: 'path', pts: IV(270, 130, 850, 260, 450), col: 'violet', w: 4, at: 4, dur: 2 }, { t: 'text', x: 850, y: 160, s: 'bright', al: 'r', col: 'violet', at: 4 }, { t: 'path', pts: IV(135, 130, 850, 260, 450), col: 'blue', w: 4, at: 5, dur: 2 }, { t: 'text', x: 850, y: 295, s: 'half as bright', al: 'r', col: 'blue', at: 5 } ] },
        { k: 'q', q: 'The light on a metal is changed from $400\\,\\text{nm}$ to $200\\,\\text{nm}$, with the same power. Each photon is as likely as before to free an electron. Each second there are',
          qn: 'Light of four hundred nanometres is swapped for two hundred, with the same power. Each photon is as likely as before to free an electron. What changes?',
          o: ['twice as many electrons, faster', 'as many electrons, just as fast', 'half as many electrons, slower', 'half as many electrons, faster'], c: 3, a: 'Half as many, and faster',
          fig: [...[0, .25, .5, .75].map(u => ph(`590+320*${U(2.4, u)}`, 230, 'violet', 12, { at: 0 })), { t: 'text', x: 750, y: 275, s: '400 nm: many small ones', al: 'c', col: 'violet', px: 18 }, ...[0, .5].map(u => ph(`590+320*${U(2.4, u)}`, 360, '#d9b3ff', 6, { at: 0 })), { t: 'text', x: 750, y: 405, s: '200 nm: fewer, bigger', al: 'c', col: '#d9b3ff', px: 18 } ],
          w: ['Half the wavelength: each photon has twice the energy', 'Same power: half as many photons, so half as many electrons', 'Each electron gets a bigger packet'],
          an: 'Half as many, and faster. Each packet is twice as big, so the same power buys half as many. But each electron gets a bigger one.' } ] },

      { t: 'The ladder in the atom', sub: 'Levels, lines and two ways up', s: [
        { k: 'draw', h: 'Only these rungs',
          n: "Inside an atom, an electron can only have certain energies. Think of a ladder, with no standing between the rungs. Here's one I made up, in electronvolts. They're negative, because you'd have to pay to get out. Now a photon comes in with exactly four. Up it goes. A moment later it drops, and out comes a photon of four. A photon with three point nine goes straight past. Exactly, or not at all.",
          items: [
            ...levels(330, 640, 316, { at: 2 }), { t: 'line', x1: 330, y1: E(0), x2: 640, y2: E(0), col: 'dim', w: 2, dash: [7, 7], at: 3 }, { t: 'text', x: 316, y: E(0), s: '0, free', al: 'r', col: 'dim', px: 18, at: 3 },
            { t: 'text', x: 655, y: E(-10), s: 'eV', col: 'dim', px: 18, at: 2 },
            el(480, `${E(-10)}`, { at: 2, until: 4, r: 11 }),
            el(480, `${E(-10)}-70*(sign(5*${U(5)}-1.3)-sign(5*${U(5)}-3.2))`, { at: 4, r: 11 }),
            ph(`110+270*5*${U(5)}+2000*(1+sign(5*${U(5)}-1.3))`, 420, 'violet', 9, { at: 4 }), ph(`500+190*(5*${U(5)}-3.2)-2000*(1-sign(5*${U(5)}-3.2))`, 420, 'violet', 9, { at: 4 }),
            { t: 'text', x: 200, y: 375, s: '4 eV in', al: 'c', col: 'violet', px: 19, at: 4 }, { t: 'text', x: 760, y: 375, s: '4 eV out', al: 'c', col: 'violet', px: 19, at: 6 }, { t: 'arrow', x1: 600, y1: E(-10) - 3, x2: 600, y2: E(-6) + 3, col: 'gold', w: 3, at: 5 }, { t: 'text', x: 588, y: 390, s: '4', al: 'r', col: 'gold', px: 22, at: 5 },
            ph(`110+800*${U(3.2)}`, 285, 'dim', 10, { at: 7 }), { t: 'text', x: 60, y: 250, s: '3.9 eV: goes past', col: 'dim', px: 17, at: 7 } ] },
        { k: 'draw', h: 'Every pair gives a line',
          n: "How many colours can this atom send out? From the top rung there are three ways to drop. From the next, two. From the next, one. Three, two, one: six. It's the same as handshakes at a party. Everybody with everybody, once. So for n levels, it's n times n minus one, over two. Long arrow, big energy, short wavelength. Short arrow, long wavelength. Don't mix those up.",
          items: [
            ...levels(170, 560, 155, { at: 0 }),
            ...[[-1, -10, 210, '9', 'blue'], [-1, -6, 265, '5', 'blue'], [-1, -3, 320, '2', 'red']].flatMap(([a, b, x, s, col]) => [{ t: 'arrow', x1: x, y1: E(a) + 2, x2: x, y2: E(b) - 2, col, w: 3, at: 1 }, { t: 'text', x: x + 12, y: (E(a) + E(Math.max(b, a === -1 && b === -10 ? -3 : b))) / 2, s, col, px: 20, at: 1 }]),
            ...[[-3, -10, 385, '7'], [-3, -6, 440, '3']].flatMap(([a, b, x, s]) => [{ t: 'arrow', x1: x, y1: E(a) + 2, x2: x, y2: E(b) - 2, col: 'violet', w: 3, at: 2 }, { t: 'text', x: x + 12, y: E(-4.5), s, col: 'violet', px: 20, at: 2 }]),
            { t: 'arrow', x1: 510, y1: E(-6) + 2, x2: 510, y2: E(-10) - 2, col: 'lime', w: 3, at: 3 }, { t: 'text', x: 522, y: E(-8), s: '4', col: 'lime', px: 20, at: 3 },
            { t: 'text', x: 760, y: 170, s: '$3 + 2 + 1 = 6$', al: 'c', col: 'gold', px: 28, at: 4 }, { t: 'text', x: 760, y: 265, s: '$\\dfrac{n(n-1)}{2}$', al: 'c', col: 'gold', px: 32, at: 7 }, { t: 'text', x: 760, y: 370, s: 'long arrow: short $\\lambda$', al: 'c', col: 'blue', px: 21, at: 8 }, { t: 'text', x: 760, y: 410, s: 'short arrow: long $\\lambda$', al: 'c', col: 'red', px: 21, at: 9 } ] },
        { k: 'q', q: 'A gas is lifted to its fifth level. How many different lines can it send out on the way down, by all routes?',
          qn: 'Another gas is lifted to its fifth level. How many different lines can it send out on the way down?',
          o: ['4', '10', '5', '20'], c: 1, a: '10',
          fig: [...[440, 360, 300, 260, 235].map((y, i) => ({ t: 'line', x1: 620, y1: y, x2: 890, y2: y, col: 'ink', w: 3 })), ...[440, 360, 300, 260, 235].map((y, i) => ({ t: 'text', x: 604, y: y + (i === 4 ? -5 : i === 3 ? 4 : 0), s: String(i + 1), al: 'r', col: 'dim', px: 17 })), el(755, '235', { r: 9 }) ],
          w: ['$\\dfrac{5\\times4}{2} = 10$, or $4+3+2+1$', '$20$ counts each pair twice', '$4$ counts only the jumps from the top'],
          an: 'Ten. Four, plus three, plus two, plus one. Twenty counts every handshake twice.' },
        { k: 'calc', h: 'What would you see?', q: 'The atom has levels at $-10$, $-6$, $-3$ and $-1\\,\\text{eV}$. Find its longest wavelength. You see light from $1.8$ to $3.1\\,\\text{eV}$: how many of its six lines is that?',
          qn: "Same atom: minus ten, minus six, minus three, minus one. What's its longest wavelength? And how many of its six lines can you see? Visible light runs from one point eight to three point one electronvolts.",
          fig: [...lv2(640, 920, 628), { t: 'text', x: 780, y: 125, s: 'energies in eV', al: 'c', col: 'dim', px: 17 }, { t: 'arrow', x1: 700, y1: e2(-1) + 2, x2: 700, y2: e2(-3) - 2, col: 'red', step: 0 }, { t: 'text', x: 714, y: e2(-2), s: '2', col: 'red', step: 0 }, { t: 'arrow', x1: 820, y1: e2(-3) + 2, x2: 820, y2: e2(-6) - 2, col: 'violet', step: 2 }, { t: 'text', x: 834, y: e2(-4.5), s: '3', col: 'violet', step: 2 } ],
          steps: [
            { s: 'Smallest gap: $-1$ to $-3$, $2\\,\\text{eV}$', why: 'longest $\\lambda$, smallest energy', n: 'Longest wavelength means smallest energy. The smallest gap is two.' },
            { s: '$\\lambda = \\dfrac{1240}{2} = 620\\,\\text{nm}$', why: 'red', n: 'Twelve forty over two is six hundred and twenty. Red.' },
            { s: '2, 3, 4, 5, 7, 9: only 2 and 3', why: 'two visible lines', n: 'List all six. Only two and three fall in the window. So you see a red line and a violet one, and the other four are ultraviolet.' } ] },
        { k: 'draw', h: 'Two visitors, both with eight',
          n: "Here's the trap I promised. Hit this atom with a photon of eight electronvolts. The gaps from the bottom are four, seven and nine. No eight, so it sails past. A photon can't pay in part. Now an electron with eight. An electron can give change! It hands over seven, and walks off with one. Or hands over four, and keeps four. Same number, different answer. So ask first: what hit it?",
          items: [
            ...levels(130, 330, 116, { at: 0 }), ...levels(590, 745, 576, { at: 0 }), { t: 'line', x1: 470, y1: 115, x2: 470, y2: 500, col: 'dim', w: 1.4, dash: [4, 8], at: 0 },
            { t: 'text', x: 230, y: 128, s: 'photon, 8 eV', al: 'c', col: 'violet', at: 1 }, { t: 'text', x: 668, y: 128, s: 'electron, 8 eV', al: 'c', col: 'blue', at: 5 },
            { t: 'circle', x: 200, y: E(-10), r: 10, col: 'blue', fill: 'blue', at: 0 }, ph(`40+390*${U(2.6)}`, 420, 'violet', 7, { at: 1 }),
            { t: 'arrow', x1: 275, y1: E(-10) - 2, x2: 275, y2: E(-2), col: 'violet', w: 3, at: 3 }, { t: 'text', x: 290, y: E(-2) + 2, s: 'no rung here', col: 'violet', px: 17, at: 3 },
            el(660, `${E(-10)}-122.5*(1+sign(5*${U(5)}-1.5))`, { r: 10, at: 7 }), { t: 'circle', x: 660, y: E(-10), r: 10, col: 'blue', fill: 'blue', at: 0, until: 7 },
            { t: 'mover', x: `500+100*5*${U(5)}-64*(1+sign(5*${U(5)}-1.5))*(5*${U(5)}-1.5)/2`, y: 508, r: 9, col: 'gold', at: 5 },
            { t: 'arrow', x1: 712, y1: E(-10) - 2, x2: 712, y2: E(-3) + 2, col: 'gold', w: 3, at: 7 }, { t: 'text', x: 724, y: 400, s: '7', col: 'gold', px: 22, at: 7 }, { t: 'text', x: 762, y: 235, s: 'leaves with', col: 'lime', px: 18, at: 7 }, { t: 'text', x: 762, y: 262, s: '$8-7 = 1$ eV', col: 'lime', px: 20, at: 7 }, { t: 'text', x: 762, y: 325, s: 'or $8-4 = 4$', col: 'lime', px: 19, at: 8 } ] },
        { k: 'q', q: 'The same atom, in its lowest level, is hit by an electron of $5.0\\,\\text{eV}$. It goes up. The electron leaves with',
          qn: 'The same atom, on its bottom rung, is hit by an electron of five electronvolts, and goes up. What does the electron leave with?',
          o: ['$1.0\\,\\text{eV}$', '$4.0\\,\\text{eV}$', '$2.0\\,\\text{eV}$', '$0$'], c: 0, a: '$1.0\\,\\text{eV}$',
          fig: [...lv2(640, 920, 628), { t: 'circle', x: 690, y: e2(-10), r: 9, col: 'blue', fill: 'blue' }, { t: 'mover', x: `600+150*${U(1.8)}`, y: 478, r: 9, col: 'gold' }, { t: 'text', x: 780, y: 480, s: '5.0 eV', col: 'gold', px: 19 } ],
          w: ['From the bottom the gaps are 4, 7 and 9', 'Only 4 is affordable: $5.0 - 4.0 = 1.0$', 'A photon of $5.0\\,\\text{eV}$ would do nothing at all'],
          an: 'One electronvolt. It can only afford the gap of four, and keeps the change. Four is what it gives, not what it keeps.' } ] },

      { t: 'Electrons are waves too', sub: 'De Broglie, and rings on a screen', s: [
        { k: 'draw', h: 'Rings from a beam of particles',
          n: "Light is a wave, and it comes in packets. So are electrons, which come in packets, also waves? Fire them through a very thin layer of graphite. On the screen: rings. Only waves do that. The wavelength is h over momentum. Now turn up the voltage. The electrons go faster, the wavelength gets shorter, and the rings shrink. Turn it down, and they grow.",
          items: [
            { t: 'rect', x: 70, y: 275, w: 90, h: 50, col: 'dim', fill: 'rgba(150,160,150,.18)', at: 2 }, { t: 'text', x: 115, y: 350, s: 'electron gun', al: 'c', px: 17, at: 2 }, { t: 'flow', pts: [[165, 300], [330, 300]], speed: 150, n: 6, col: 'blue', r: 6, at: 2 }, { t: 'line', x1: 340, y1: 230, x2: 340, y2: 370, col: 'ink', w: 5, at: 2 }, { t: 'text', x: 340, y: 395, s: 'graphite', al: 'c', px: 17, at: 2 },
            { t: 'circle', x: 690, y: 305, r: 180, col: 'dim', fill: 'rgba(20,50,40,.9)', w: 3, at: 3 }, { t: 'circle', x: 690, y: 305, r: 9, col: 'lime', fill: 'lime', at: 3 },
            ring(690, 305, 70, { at: 3, until: 6 }), ring(690, 305, 121, { at: 3, until: 6, w: 5 }), ring(690, 305, '70-18*(1-cos(0.9*t))', { at: 6, dur: .2 }), ring(690, 305, '121-31*(1-cos(0.9*t))', { at: 6, w: 5, dur: .2 }),
            { t: 'line', x1: 345, y1: 300, x2: 505, y2: 300, col: 'blue', w: 1.6, dash: [5, 6], at: 3 }, { t: 'text', x: 240, y: 160, s: '$\\lambda = \\dfrac hp$', al: 'c', col: 'gold', px: 30, at: 5 }, { t: 'text', x: 240, y: 460, s: 'more volts, smaller rings', al: 'c', col: 'lime', px: 22, at: 7 } ] },
        { k: 'eq', h: 'Voltage to wavelength',
          lines: ['eV = \\frac{p^2}{2m}', 'p = \\sqrt{2meV}', '\\lambda = \\frac{h}{\\sqrt{2meV}} \\;\\propto\\; \\frac{1}{\\sqrt V}'], box: 2, note: '150 V gives about 0.10 nm, the size of an atom.',
          n: "The voltage gives kinetic energy, and that's p squared over two m. So momentum goes as the root of the voltage, and wavelength as one over the root. A hundred and fifty volts gives a tenth of a nanometre, about one atom. And you? Walking, yours is around ten to the minus thirty five metres. So you don't diffract through doors. You just bump into them." },
        { k: 'q', q: 'Electrons that have gone through $150\\,\\text{V}$ have a wavelength of $0.10\\,\\text{nm}$. What voltage gives $0.05\\,\\text{nm}$?',
          qn: 'After a hundred and fifty volts, electrons have a wavelength of nought point one nanometres. What voltage gives half of that?',
          o: ['$75\\,\\text{V}$', '$300\\,\\text{V}$', '$212\\,\\text{V}$', '$600\\,\\text{V}$'], c: 3, a: '$600\\,\\text{V}$',
          fig: [{ t: 'path', pts: Array.from({ length: 121 }, (_, i) => [590 + i * 2.7, 220 - 34 * Math.sin(2 * PI * i * 2.7 / 108)]), col: 'blue', w: 3.4 }, { t: 'text', x: 750, y: 282, s: '150 V', al: 'c', col: 'blue' }, { t: 'path', pts: Array.from({ length: 121 }, (_, i) => [590 + i * 2.7, 360 - 34 * Math.sin(2 * PI * i * 2.7 / 54)]), col: 'gold', w: 3.4 }, { t: 'text', x: 750, y: 422, s: '? V', al: 'c', col: 'gold' } ],
          w: ['Half the wavelength: twice the momentum', 'Energy goes as $p^2$: four times the voltage', '$300$ forgets the square; $75$ goes the wrong way'],
          an: 'Six hundred. Half the wavelength means twice the momentum. Energy goes as momentum squared, so four times the voltage. Three hundred forgets the square.' } ] },

      { t: 'The star explained', sub: 'And a question to finish', s: [
        { k: 'draw', h: 'The ladder inside the star',
          n: "So, the star. It has a ladder too. A violet photon brings three point one electronvolts. Enough to reach the top. A little goes as heat, and the electron gets stuck on a ledge. Minutes later it drops, and gives out green, with two point four. Now red. One point nine. It can't reach. And a million red photons can't club together. That's why an hour did nothing.",
          items: [
            { t: 'line', x1: 130, y1: 470, x2: 800, y2: 470, col: 'ink', w: 4, at: 1 }, { t: 'line', x1: 130, y1: 160, x2: 430, y2: 160, col: 'ink', w: 4, at: 1 }, { t: 'line', x1: 480, y1: 230, x2: 800, y2: 230, col: 'ink', w: 4, at: 4 },
            { t: 'arrow', x1: 200, y1: 467, x2: 200, y2: 164, col: 'violet', w: 4.5, at: 2 }, { t: 'text', x: 216, y: 300, s: '3.1 eV', col: 'violet', px: 22, at: 2 }, ph(`60+125*${U(1.6)}`, 400, 'violet', 8, { at: 2, until: 7 }),
            { t: 'arrow', x1: 430, y1: 160, x2: 484, y2: 226, col: 'dim', w: 2.6, at: 4 }, { t: 'text', x: 475, y: 165, s: 'a little heat', col: 'dim', px: 18, at: 4 }, { t: 'text', x: 800, y: 205, s: 'stuck for a while', al: 'r', px: 18, at: 4 },
            { t: 'arrow', x1: 640, y1: 233, x2: 640, y2: 466, col: 'lime', w: 4.5, at: 5 }, { t: 'text', x: 656, y: 350, s: '2.4 eV, green', col: 'lime', px: 22, at: 5 }, ph(`660+240*${U(2)}`, 410, 'lime', 13, { at: 5 }),
            { t: 'arrow', x1: 360, y1: 467, x2: 360, y2: 280, col: 'red', w: 4.5, at: 7 }, { t: 'text', x: 376, y: 380, s: '1.9 eV', col: 'red', px: 22, at: 7 }, { t: 'text', x: 360, y: 258, s: 'no rung', al: 'c', col: 'red', px: 18, at: 8 }, { t: 'text', x: 480, y: 508, s: 'one photon, one electron, no saving up', al: 'c', col: 'gold', px: 21, at: 9 } ] },
        { k: 'tip', h: 'Round 0: what hit it, and how many?', p: 'Photon or electron? How many, or how fast? Put everything in eV with $1240$. Then an answer with brightness changing the speed is dead, and so is one with two different gradients.',
          n: "Exam tip for Round nought. Ask two things before you touch a number. Photon or electron? And does it ask how many, or how fast? That kills half the options. Then put everything in electronvolts, and never carry ten to the minus nineteen through a sum." },
        { k: 'tip', oly: true, h: 'A metal ball alone in space', p: 'Light of $4.0\\,\\text{eV}$, $\\phi = 2.5\\,\\text{eV}$. Electrons leave, so the ball turns positive and pulls them back. The fastest have $1.5\\,\\text{eV}$. At $+1.5\\,\\text{V}$ it all stops, for any size and any brightness.',
          n: "An Olympiad one. A metal ball floats alone in space, and light keeps knocking electrons out. Does it go on for ever? No. Each electron that leaves makes the ball more positive, and a positive ball pulls them back. The fastest have one and a half electronvolts to spend. So at plus one and a half volts, even they fall home. The ball has made its own stopping voltage. Spacecraft in sunlight really do this." },
        { k: 'xq', ctx: 'In the style of Round 0. Light of $248\\,\\text{nm}$ falls on a metal with $\\phi = 3.1\\,\\text{eV}$. ($hc = 1240\\,\\text{eV nm}$)',
          ctxn: 'One to finish, in the style of Round nought. Light of two hundred and forty eight nanometres falls on a metal with a work function of three point one electronvolts.',
          fig: [{ t: 'rect', x: 610, y: 440, w: 300, h: 46, col: 'dim', fill: 'rgba(150,170,165,.22)' }, { t: 'text', x: 760, y: 464, s: '$\\phi = 3.1$ eV', al: 'c', px: 18 }, ph(`590+120*${U(1.6)}`, `330+100*${U(1.6)}`, 'violet', 7, { at: 0 }), el(`720+130*${U(1.6, .02)}`, `432-100*${U(1.6, .02)}`, { at: 0 }) ],
          parts: [
            { q: 'Find the stopping voltage.', m: 2, a: ['M1 photon: $1240/248 = 5.0\\,\\text{eV}$', 'A1 $5.0 - 3.1 = 1.9\\,\\text{eV}$, so $1.9\\,\\text{V}$'], an: 'The photon has five electronvolts. Take away three point one. That leaves one point nine, so one point nine volts stops them.' },
            { q: 'The light is made half as bright. What happens to that voltage, and to the greatest current?', m: 2, a: ['B1 the voltage is unchanged', 'B1 the greatest current is halved'], an: 'The voltage stays, as each photon is the same. The current is halved, as half as many arrive.' },
            { q: 'What is the longest wavelength that works?', m: 1, a: ['B1 $1240/3.1 = 400\\,\\text{nm}$'], an: 'Twelve forty over three point one: four hundred nanometres. Just violet.' } ] },
        { k: 'sum', h: 'What to keep',
          p: ['$E = hf$: in eV, $1240$ over nanometres', '$E_{\\max} = hf - \\phi$; gradient $h$ for every metal', 'Brightness: how many. Frequency: how fast', '$n$ levels give $\\tfrac12n(n-1)$ lines', 'Photons pay exactly; electrons give change', '$\\lambda = h/p$, so $\\lambda\\propto1/\\sqrt V$'],
          n: "So: a photon's energy is twelve forty over its wavelength in nanometres. One photon, one electron. Brightness says how many, and frequency says how fast. Atoms have ladders, and every pair of rungs gives a line. Photons pay exactly, and electrons give change. And electrons are waves. Tonight, look up at that star, and be a bit smug. Now try the questions." } ] },
    ],
  });
})();
