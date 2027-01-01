// OFM Physics topic 22 · Sound waves (one lesson for the whole topic)
// Colours: displacement and the source gold, pressure and crests blue, speeds lime, one marked layer or a trap rose, listener green, lengths violet.
(function () {
  'use strict';
  const PI = Math.PI, f2 = v => (+v).toFixed(2), f4 = v => (+v).toFixed(5);
  const mod = (e, P) => `((${e})-${P}*floor((${e})/${P}))`, pos = e => `((abs(${e})+(${e}))/2)`;
  const seg = (x1, y1, x2, y2, col, w, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: w || 2.6, hs: 0.01 }, o);
  // a curve that moves: y(x) is an expression in t
  const curve = (a, b, n, y, col, w, o) => Array.from({ length: n }, (_, i) => { const p = a + (b - a) * i / n, q = a + (b - a) * (i + 1) / n; return seg(p, y(p), q, y(q), col, w, Object.assign({ dur: .5 }, o)); });
  const still = (a, b, n, y) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, y(x)]; });
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 18 }, o);

  // a graph drawn from paths: axes, tick labels, curves (JS functions)
  const plot = o => {
    const X = x => o.x + (x - o.xr[0]) / (o.xr[1] - o.xr[0]) * o.w, Y = y => o.y + o.h - (y - o.yr[0]) / (o.yr[1] - o.yr[0]) * o.h, x0 = X(Math.max(o.xr[0], 0)), y0 = Y(Math.max(o.yr[0], 0)), at = o.at, ax = 'rgba(228,238,178,.5)';
    return [{ t: 'arrow', x1: o.x, y1: y0, x2: o.x + o.w + 18, y2: y0, col: ax, w: 1.8, hs: 9, at, dur: .6 }, { t: 'arrow', x1: x0, y1: o.y + o.h, x2: x0, y2: o.y - 14, col: ax, w: 1.8, hs: 9, at, dur: .6 }]
      .concat((o.xt || []).map(v => T(X(v), y0 + 20, String(v).replace('-', '−'), 'dim', at, { al: 'c', px: 17 })), (o.yt || []).flatMap(v => [T(o.x - 10, Y(v), String(v), 'dim', at, { al: 'r', px: 17 }), { t: 'line', x1: o.x, y1: Y(v), x2: o.x + o.w, y2: Y(v), col: 'rgba(228,238,178,.22)', w: 1.3, dash: [5, 6], at }]),
        o.fns.map(F => ({ t: 'path', pts: still(o.xr[0], o.xr[1], F.n || 200, x => x).map(([x]) => [X(x), Y(F.f(x))]), col: F.col, w: F.w || 3, dash: F.dash, at: F.at != null ? F.at : at, dur: F.dur || o.dur || 1.5 })));
  };

  // the travelling wave of air layers: 2 s a cycle, 220 px a wavelength
  const layers = [];
  for (let i = 0; i < 33; i++) for (let j = 0; j < 5; j++) { const x0 = 160 + i * 21; layers.push({ t: 'mover', x: `${x0}+19*sin(3.1416*t-${f4(2 * PI * (x0 - 160) / 220)})`, y: 205 + j * 42 + (i * 7 + j * 5) % 9, r: 3.6, col: 'dim', at: 0 }); }
  const squeeze = [0, 1, 2].map(n => { const x = `170+${mod(`110*t+${220 * n}`, 660)}`; return { t: 'arrow', x1: x, y1: 140, x2: x, y2: 185, col: 'blue', w: 3.4, at: 0 }; });
  // the same wave, frozen
  const fro = []; for (let i = 0; i <= 48; i++) for (let j = 0; j < 3; j++) { const x0 = 140 + i * 15; fro.push({ t: 'circle', x: x0 + 20 * Math.sin(2 * PI * (x0 - 140) / 288), y: 122 + j * 22, r: 2.6, col: 'dim', fill: 'dim', w: 1, at: 0 }); }

  // the piston: pushed in at 32 px/s, the squeeze runs ahead at 150 px/s, again every 4.6 s
  const PT = mod('t', 4.6), gas = Array.from({ length: 30 }, (_, i) => { const X = 166 + i * 23, x = `${X}+32*${pos(`${PT}-${f4((X - 150) / 150)}`)}`; return seg(x, 190, x, 318, 'dim', 2, { at: 1, dur: .4 }); });

  // crests from a moving source, which starts again every P seconds; each crest is dropped once it is R wide
  const crests = (x0, y, us, v, Tc, P, R, at) => Array.from({ length: Math.floor(P / Tc) }, (_, i) => { const r = pos(`${f2(v)}*(${mod('t', P)}-${f4(i * Tc)})`); return { t: 'circle', x: x0 + us * i * Tc, y, r: `${r}*(1-sign(${r}-${R}))/2`, col: 'blue', w: 2, at, dur: .3 }; });

  const pipe = (x1, x2, y, h, closed, at) => [seg(x1, y - h, x2, y - h, 'ink', 3, { at }), seg(x1, y + h, x2, y + h, 'ink', 3, { at })].concat(closed ? [seg(x1, y - h, x1, y + h, 'ink', 6, { at })] : []);
  const env = (x1, x2, f, y, A, at) => [1, -1].map(s => ({ t: 'path', pts: still(x1, x2, 40, x => y + s * A * f((x - x1) / (x2 - x1))), col: 'dim', w: 1.4, dash: [4, 5], at }));
  const mode = (x1, x2, f, y, A, w, at, n) => env(x1, x2, f, y, A, at).concat(curve(x1, x2, n || 24, x => `${y}-${f4(A * f((x - x1) / (x2 - x1)))}*cos(${w}*t)`, 'gold', 3, { at }));
  // layers of air swinging in a pipe
  const swing = (x1, L, y, f, A, w, at) => { const o = []; for (let i = 0; i <= 26; i++) for (let j = -1; j <= 1; j++) { const u = (i + .0) / 26; o.push({ t: 'mover', x: `${f2(x1 + u * L)}+${f4(A * f(u))}*cos(${w}*t)`, y: y + j * 14, r: 3.2, col: 'gold', at }); } return o; };
  const open1 = u => Math.cos(PI * u), shut1 = u => Math.sin(PI * u / 2);

  // a resonance tube: top at y = 150, antinode 14 px above it, resonances at 96 and 316 px (a quarter wave is 110 px)
  const level = '(96+220*(1-cos(0.5*t))/2+60*sin(0.5*t)^2)';
  const tube = (x, at) => [seg(x - 34, 150, x - 34, 535, 'ink', 3, { at }), seg(x + 34, 150, x + 34, 535, 'ink', 3, { at })];
  const water = (x, L, at) => ({ t: 'rect', x: x - 32, y: 150 + L, w: 64, h: 388 - L, col: 'blue', fill: 'rgba(140,200,255,.28)', at });
  const column = (x, L, at) => [1, -1].map(s => ({ t: 'path', pts: Array.from({ length: 51 }, (_, i) => { const d = (L + 14) * i / 50; return [x + s * 26 * Math.cos(2 * PI * d / 440), 136 + d]; }), col: 'gold', w: 2.6, at }));

  // the ambulance: 700 Hz, 25 m/s, 12 m from the kerb, at x seconds from the nearest point
  const heard = x => 700 * 340 / (340 + 625 * x / Math.sqrt(625 * x * x + 144));
  const AT = mod('t', 9);

  const MT = mod('t', 3.9), MA = `((${MT}+2.564-abs(${MT}-2.564))/2)`;   // the age of the oldest crest still drawn

  BVL.add('ofm-t22', {
    title: 'Sound waves',
    intro: 'Who decides the speed, the wavelength and the frequency of a sound? Answer that and the speed formula, strings and pipes, the resonance tube, beats and the Doppler effect all fall out of v = fλ.',
    chapters: [
      { t: 'Two pipes of the same length', sub: 'So why is one so much lower?', s: [
        { k: 'draw', h: 'A flute and a clarinet',
          n: "Here's a flute, sixty seven centimetres long. Here's a clarinet, sixty six. Play the lowest note on each. The flute gives two hundred and sixty two hertz. The clarinet gives a hundred and forty seven, nearly an octave lower. Same air, same length. What does the clarinet know that the flute doesn't?",
          items: [
            ...pipe(145, 815, 195, 30, false, 0), ...swing(145, 670, 195, open1, 20, 4.4, 0),
            T(145, 142, 'flute, $67\\,\\text{cm}$', 'ink', 0),
            ...pipe(145, 805, 375, 30, true, 1), ...swing(150, 650, 375, shut1, 20, 2.47, 1),
            { t: 'path', pts: [[805, 345], [842, 328]], col: 'ink', w: 3, at: 1 }, { t: 'path', pts: [[805, 405], [842, 422]], col: 'ink', w: 3, at: 1 },
            { t: 'path', pts: [[145, 347], [70, 366], [70, 384], [145, 403]], col: 'ink', w: 3, at: 1 },
            T(145, 322, 'clarinet, $66\\,\\text{cm}$', 'ink', 1),
            T(815, 256, 'lowest note $262\\,\\text{Hz}$', 'gold', 3, { al: 'r', px: 22 }),
            T(815, 452, 'lowest note $147\\,\\text{Hz}$', 'gold', 4, { al: 'r', px: 22 }),
            T(145, 500, 'same length, same air: why not the same note?', 'rose', 5, { px: 21 }) ] },
        { k: 'draw', h: 'Ask who sets each one',
          n: "Everything today hangs on one equation, v equals f lambda, and one habit: ask who sets each part. The air sets the speed. A fork or a siren sets its own frequency. A pipe or a string sets the wavelength, and the frequency follows. And if somebody moves, you get the Doppler effect.",
          items: [
            { t: 'tex', x: 480, y: 175, s: 'v \\;=\\; f\\,\\lambda', px: 62, at: 0 },
            { t: 'arrow', x1: 385, y1: 222, x2: 215, y2: 312, col: 'lime', at: 1 }, { t: 'arrow', x1: 520, y1: 222, x2: 486, y2: 312, col: 'gold', at: 2 }, { t: 'arrow', x1: 590, y1: 222, x2: 750, y2: 312, col: 'violet', at: 3 },
            { t: 'boxes', px: 20, list: [{ x: 180, y: 360, w: 250, h: 84, s: 'the air\nsets the speed', col: 'lime', at: 1 }, { x: 480, y: 360, w: 250, h: 84, s: 'a fork or a siren\nsets its frequency', col: 'gold', at: 2 }, { x: 780, y: 360, w: 250, h: 84, s: 'a pipe or a string\nsets its wavelength', col: 'violet', at: 3 }], at: 1 },
            T(480, 470, 'if the source or the listener moves: Doppler', 'rose', 4, { al: 'c', px: 21 }) ] },
      ] },

      { t: 'Air that only jiggles', sub: 'What a sound wave is', s: [
        { k: 'draw', h: 'The squeeze travels, the air stays',
          n: "A loudspeaker, and the air in front of it drawn in layers. The cone pushes, and the layers crowd together: a compression. It pulls back, and they thin out: a rarefaction. Now watch the rose dot. It jiggles on the spot, along the line of travel, while the squeeze under each blue arrow runs off to the right.",
          items: [
            { t: 'art', x: '118+19*sin(3.1416*t)', y: 295, paths: [{ d: 'M-62 -34 L-36 -34 L14 -96 L14 96 L-36 34 L-62 34 Z', fill: '#2c4a41', col: 'ink', w: 2.6 }], at: 0 },
            ...layers, ...squeeze,
            { t: 'mover', x: `496+19*sin(3.1416*t-${f4(2 * PI * 336 / 220)})`, y: 291, r: 9, col: 'rose', at: 0 },
            T(480, 118, 'blue arrows: compressions, all moving right at $v$', 'blue', 1, { al: 'c' }),
            { t: 'brace', x1: 470, y1: 420, x2: 522, y2: 420, col: 'rose', at: 4 },
            T(496, 450, 'this layer only goes back and forth: a longitudinal wave', 'rose', 4, { al: 'c' }),
            T(480, 495, 'no air, no sound: it needs a medium', 'dim', 4.5, { al: 'c' }) ] },
        { k: 'draw', h: 'Where the air is squeezed most',
          n: "Freeze it. Plot how far each layer has moved: the displacement. Now look here, where the displacement is zero. Layers on the left have moved right, and layers on the right have moved left. They've piled up, so the pressure is greatest. Plot the pressure, and where one curve is zero, the other peaks.",
          items: [
            ...fro,
            ...plot({ x: 140, y: 215, w: 720, h: 110, xr: [0, 5], yr: [-1.25, 1.25], fns: [{ f: x => Math.sin(PI * x), col: 'gold' }], at: 1 }),
            T(885, 202, 'displacement', 'gold', 1, { al: 'r' }),
            { t: 'line', x1: 284, y1: 108, x2: 284, y2: 500, col: 'rose', dash: [5, 6], w: 2, at: 2 }, { t: 'line', x1: 572, y1: 108, x2: 572, y2: 500, col: 'rose', dash: [5, 6], w: 2, at: 2 },
            { t: 'arrow', x1: 212, y1: 193, x2: 268, y2: 193, col: 'gold', w: 3, at: 3 }, { t: 'arrow', x1: 356, y1: 193, x2: 300, y2: 193, col: 'gold', w: 3, at: 3.5 },
            ...plot({ x: 140, y: 372, w: 720, h: 110, xr: [0, 5], yr: [-1.25, 1.25], fns: [{ f: x => -Math.cos(PI * x), col: 'blue' }], at: 5 }),
            T(885, 357, 'excess pressure', 'blue', 5, { al: 'r' }),
            T(298, 516, 'displacement node = pressure antinode', 'rose', 5.5, { px: 19 }) ] },
      ] },

      { t: 'The air sets the speed', sub: 'And Newton gets it wrong', s: [
        { k: 'draw', h: 'Push a piston and time the squeeze',
          n: "How fast does the squeeze run? Take a long tube of gas, and push a piston in at a small steady speed u. Each layer waits, until the squeeze reaches it, then joins in at speed u. In time t the piston goes u t, and the squeeze v t. So gas that filled v t is now packed shorter.",
          items: [
            { t: 'line', x1: 110, y1: 180, x2: 880, y2: 180, col: 'ink', w: 3, at: 0 }, { t: 'line', x1: 110, y1: 328, x2: 880, y2: 328, col: 'ink', w: 3, at: 0 },
            ...gas,
            seg(`150+32*${PT}`, 188, `150+32*${PT}`, 320, 'gold', 15, { at: 1, dur: .4 }), seg(70, 254, `143+32*${PT}`, 254, 'gold', 7, { at: 1, dur: .4 }),
            seg(`150+150*${PT}`, 168, `150+150*${PT}`, 340, 'blue', 3, { at: 1, dur: .4 }),
            T(150, 148, 'piston, speed $u$', 'gold', 1, { al: 'c' }), T(620, 148, 'the squeeze runs ahead at $v$', 'blue', 2, { al: 'c' }),
            { t: 'arrow', x1: 150, y1: 372, x2: `150+32*${PT}`, y2: 372, col: 'gold', at: 1, dur: .4 }, { t: 'arrow', x1: 150, y1: 418, x2: `150+150*${PT}`, y2: 418, col: 'blue', at: 1, dur: .4 },
            T(136, 372, '$ut$', 'gold', 3, { al: 'r', px: 21 }), T(136, 418, '$vt$', 'blue', 3, { al: 'r', px: 21 }),
            T(480, 480, 'gas of length $vt$ now fills $(v-u)t$: squeezed by the fraction $\\dfrac{u}{v}$', 'rose', 4, { al: 'c', px: 20 }) ] },
        { k: 'eq', h: 'Two ways to write the extra pressure',
          lines: ['\\Delta p\\,S\\,t = (\\rho S v t)\\,u \\;\\Rightarrow\\; \\Delta p = \\rho v u', '\\Delta p = K\\,\\frac{u}{v}', '\\rho v u = K\\,\\frac uv', 'v = \\sqrt{\\frac{K}{\\rho}}'], box: 3, at: [0.3, 1, 2, 2.6],
          note: '$K$: how hard the gas is to squeeze (bulk modulus). In a solid rod, use Young\'s modulus: $v = \\sqrt{E/\\rho}$.',
          n: "The extra pressure gives that gas its momentum, so delta p is rho v u. It also squeezes the gas by the fraction u over v, so delta p is the bulk modulus K times u over v. Set them equal, and u cancels. The speed is the root of stiffness over density. Steel is heavy, but so stiff that sound does five kilometres a second in it." },
        { k: 'draw', h: 'Newton\'s missing fifty metres a second',
          n: "Newton assumed the squeezed air stays at the same temperature. That makes K equal to the pressure, and gives two hundred and eighty metres per second at zero Celsius. Measure it, and you get three hundred and thirty one. Laplace found the slip: the squeezes come too fast for heat to escape. So K is gamma times p, and the root of one point four closes the gap.",
          items: [
            { t: 'chart', x: 90, y: 150, w: 370, h: 300, vals: [280, 331], to: [331, 331], toAt: 4, labels: ['theory', 'measured'], cols: ['gold', 'blue'], max: 360, unit: ' m/s', px: 19, at: 1 },
            T(530, 180, 'Newton: temperature steady', 'gold', 0, { px: 20 }), T(530, 222, '$K = p \\;\\Rightarrow\\; v = 280\\,\\text{m s}^{-1}$', 'gold', 1.5, { px: 21 }),
            T(530, 312, 'Laplace: heat can\'t escape', 'lime', 3, { px: 20 }), T(530, 354, '$K = \\gamma p \\;\\Rightarrow\\; \\times\\sqrt{1.40} = 1.18$', 'lime', 4, { px: 21 }),
            T(530, 410, '$280 \\times 1.18 = 331\\,\\text{m s}^{-1}$', 'lime', 4.5, { px: 21 }) ] },
        { k: 'eq', h: 'Speed of sound in a gas',
          lines: ['v = \\sqrt{\\frac{\\gamma p}{\\rho}}', '\\frac{p}{\\rho} = \\frac{RT}{M}', 'v = \\sqrt{\\frac{\\gamma RT}{M}}'], box: 2, at: [0, 1, 2],
          note: '$T$ in kelvin, $M$ in $\\text{kg mol}^{-1}$: for air, $0.0290$, not $29$.',
          n: "That gives the root of gamma p over rho. For an ideal gas, p over rho is R T over M. So v is the root of gamma R T over M. Only the temperature and the kind of gas are left." },
        { k: 'q', q: 'The pressure of the air in a room is doubled, with the temperature kept the same. The speed of sound in it',
          qn: 'The air pressure in a room is doubled, at the same temperature. What happens to the speed of sound?',
          o: ['doubles', 'goes up by a factor $\\sqrt2$', 'stays the same', 'goes down by a factor $\\sqrt2$'], c: 2, a: 'It stays the same',
          w: ['At fixed $T$, doubling $p$ doubles $\\rho$ too: $p/\\rho$ has not changed', '$\\sqrt2$ puts $2p$ into $\\sqrt{\\gamma p/\\rho}$ and forgets that the air got denser', 'The other way, it remembers the density and forgets the pressure'],
          an: "It stays the same. Double the pressure, and the density doubles too, so the ratio doesn't move. Root two up forgets the density. Root two down forgets the pressure." },
        { k: 'calc', h: 'Air and helium', q: 'Find the speed of sound at $27^\\circ\\text{C}$ in air ($\\gamma = 1.40$, $M = 0.0290\\,\\text{kg mol}^{-1}$) and in helium ($\\gamma = 1.67$, $M = 0.00400\\,\\text{kg mol}^{-1}$). $R = 8.31\\,\\text{J mol}^{-1}\\text{K}^{-1}$.',
          qn: 'Find the speed of sound at twenty seven degrees Celsius, first in air, then in helium. The values are on the board.',
          steps: [
            { s: '$T = 27 + 273 = 300\\,\\text{K}$', why: 'the formula counts temperature from absolute zero', n: 'Kelvin first, always: three hundred.' },
            { s: 'Air: $v = \\sqrt{\\dfrac{1.40 \\times 8.31 \\times 300}{0.0290}} = 347\\,\\text{m s}^{-1}$', why: 'molar mass in kilograms', n: 'For air, with the molar mass in kilograms, three hundred and forty seven metres per second.' },
            { s: 'Helium: $v = \\sqrt{\\dfrac{1.67 \\times 8.31 \\times 300}{0.00400}} = 1020\\,\\text{m s}^{-1}$', why: 'small $M$: light atoms, fast sound', n: "For helium, one thousand and twenty. Nearly three times faster. Your throat is a pipe, which is why a helium voice squeaks." } ] },
      ] },

      { t: 'The pipe sets the wavelength', sub: 'Only waves that fit survive', s: [
        { k: 'draw', h: 'A string tied at both ends',
          n: "Start with a string. Both ends are tied, so both ends are nodes. The longest wave that fits is one loop, half a wavelength. Two loops fit as well, at twice the frequency. Three, at three times. Any whole number of halves works, so a string has every harmonic.",
          items: [
            ...[160, 275, 390].map((y, i) => [{ t: 'circle', x: 220, y, r: 6, fill: 'ink', at: i ? i + 2 : 0 }, { t: 'circle', x: 660, y, r: 6, fill: 'ink', at: i ? i + 2 : 0 }, ...mode(220, 660, u => Math.sin((i + 1) * PI * u), y, 40, 2.6 * (i + 1), i ? i + 2 : 0, 30)]).flat(),
            T(200, 160, '$n = 1$', 'dim', 2, { al: 'r' }), T(200, 275, '$n = 2$', 'dim', 3, { al: 'r' }), T(200, 390, '$n = 3$', 'dim', 4, { al: 'r' }),
            T(690, 145, '$L = \\frac{\\lambda}{2}$', 'violet', 2, { px: 21 }), T(690, 180, '$f_1$', 'gold', 2, { px: 21 }),
            T(690, 258, '$L = 2\\cdot\\frac{\\lambda}{2}$', 'violet', 3, { px: 21 }), T(690, 295, '$2f_1$', 'gold', 3, { px: 21 }),
            T(690, 373, '$L = 3\\cdot\\frac{\\lambda}{2}$', 'violet', 4, { px: 21 }), T(690, 410, '$3f_1$', 'gold', 4, { px: 21 }),
            T(440, 484, '$f_n = \\dfrac{nv}{2L}, \\qquad v = \\sqrt{\\dfrac{\\text{tension}}{\\mu}}$', 'lime', 5, { al: 'c', px: 20 }) ] },
        { k: 'draw', h: 'Open pipe, closed pipe',
          n: "Now air in a pipe. The gold curve shows how far it swings. At an open end it swings freely: an antinode. Open both ends, and half a wave fits, then two halves. Close one end, and the air there can't move: a node. Now only a quarter of a wave fits. Next comes three quarters. Two quarters would need a node at the open end, so it never happens.",
          items: [
            T(255, 125, 'open at both ends', 'ink', 2, { al: 'c', px: 20 }), T(705, 125, 'closed at one end', 'ink', 4, { al: 'c', px: 20 }),
            ...pipe(85, 425, 190, 34, false, 0), ...mode(85, 425, open1, 190, 27, 3, 1),
            ...pipe(85, 425, 335, 34, false, 3.4), ...mode(85, 425, u => Math.cos(2 * PI * u), 335, 27, 6, 3.4, 30),
            T(255, 246, '$L = \\frac{\\lambda}{2}, \\quad f_1 = \\frac{v}{2L}$', 'violet', 3, { al: 'c', px: 20 }), T(255, 391, '$L = \\lambda, \\quad 2f_1$', 'violet', 3.6, { al: 'c', px: 20 }),
            ...pipe(535, 875, 190, 34, true, 4), ...mode(535, 875, shut1, 190, 27, 1.5, 5),
            ...pipe(535, 875, 335, 34, true, 6), ...mode(535, 875, u => Math.sin(1.5 * PI * u), 335, 27, 4.5, 6, 30),
            T(705, 246, '$L = \\frac{\\lambda}{4}, \\quad f_1 = \\frac{v}{4L}$', 'violet', 5, { al: 'c', px: 20 }), T(705, 391, '$L = \\frac{3\\lambda}{4}, \\quad 3f_1$', 'violet', 6, { al: 'c', px: 20 }),
            T(255, 465, 'every harmonic: $1, 2, 3, 4 \\ldots$', 'lime', 3.8, { al: 'c', px: 20 }), T(705, 465, 'odd ones only: $1, 3, 5 \\ldots$', 'rose', 7, { al: 'c', px: 20 }) ] },
        { k: 'draw', h: 'What the clarinet knows',
          n: "And that's the clarinet. The player's mouth closes one end, so its wave is four pipes long. The flute is open at both ends, so its wave is only two. Twice the wavelength, half the frequency: an octave, give or take the bell and the holes. And blown harder, the flute jumps to twice its note, the clarinet to three times.",
          items: [
            T(90, 130, 'flute: $\\lambda = 2L$', 'ink', 2, { px: 21 }), ...pipe(90, 290, 185, 22, false, 2), ...env(90, 290, open1, 185, 17, 2),
            { t: 'path', pts: still(90, 490, 80, x => 185 - 17 * Math.cos(2 * PI * (x - 90) / 400)), col: 'gold', w: 3, at: 2, dur: 2 },
            { t: 'brace', x1: 90, y1: 226, x2: 490, y2: 226, col: 'violet', at: 2.4 }, T(290, 250, 'one whole wave', 'violet', 2.4, { al: 'c' }),
            T(90, 310, 'clarinet: $\\lambda = 4L$', 'ink', 1, { px: 21 }), ...pipe(90, 290, 365, 22, true, 1), ...env(90, 290, shut1, 365, 17, 1),
            { t: 'path', pts: still(90, 890, 120, x => 365 - 17 * Math.sin(2 * PI * (x - 90) / 800)), col: 'gold', w: 3, at: 1, dur: 2.6 },
            { t: 'brace', x1: 90, y1: 406, x2: 890, y2: 406, col: 'violet', at: 1.6 }, T(490, 430, 'one whole wave', 'violet', 1.6, { al: 'c' }),
            T(540, 170, '$\\dfrac{343}{2 \\times 0.67} = 256\\,\\text{Hz}$', 'lime', 3, { px: 20 }), T(540, 310, '$\\dfrac{343}{4 \\times 0.66} = 130\\,\\text{Hz}$', 'lime', 3.4, { px: 20 }),
            T(480, 495, 'blown harder: flute $\\times 2$, clarinet $\\times 3$', 'rose', 4, { al: 'c', px: 21 }) ] },
        { k: 'q', q: 'A pipe $0.42\\,\\text{m}$ long is closed at one end. With $v = 343\\,\\text{m s}^{-1}$ and no end correction, its lowest resonance above the fundamental is',
          qn: 'A pipe zero point four two metres long is closed at one end, and sound travels at three hundred and forty three metres per second. What is its next resonance above the fundamental?',
          o: ['$204\\,\\text{Hz}$', '$408\\,\\text{Hz}$', '$613\\,\\text{Hz}$', '$1020\\,\\text{Hz}$'], c: 2, a: '$3f_1 = 3 \\times \\dfrac{343}{4(0.42)} = 613\\,\\text{Hz}$',
          w: ['$f_1 = v/4L = 204\\,\\text{Hz}$: that is the fundamental itself', '$408\\,\\text{Hz}$ is $2f_1$: a closed pipe has no even harmonics', '$1020\\,\\text{Hz}$ is $5f_1$, the one after'],
          an: "Six hundred and thirteen hertz. The fundamental is v over four L, two hundred and four. The next is three times that. Four hundred and eight is twice it, which a closed pipe can't play." },
        { k: 'draw', h: 'The resonance tube',
          n: "You can measure the speed of sound with a tuning fork and some water. Lower the water, and the air column grows. Twice, it suddenly shouts. First when it holds a quarter of a wave, then at three quarters. One catch: the antinode sits above the rim, by the end correction c. Subtract the two lengths, and c is gone.",
          items: [
            ...tube(250, 0), { t: 'art', x: 250, y: `150+${level}`, paths: [{ d: 'M-32 0 L32 0 L32 420 L-32 420 Z', fill: 'rgba(140,200,255,.28)', col: 'blue', w: 2.4 }], at: 1 },
            { t: 'art', x: 250, y: 118, paths: [{ d: 'M-50 -12 L10 -12 M-50 8 L10 8 M-50 -12 C-66 -12 -66 8 -50 8 M-62 -2 L-100 -2', col: 'gold', w: 4 }], at: 0 },
            T(305, 112, 'fork, $f$', 'gold', 0), T(305, 500, 'water', 'blue', 1),
            { t: 'meter', x: 400, y: 300, r: 58, f: `-0.9+1.8*exp(-((${level}-96)/16)^2)+1.8*exp(-((${level}-316)/16)^2)`, label: '', at: 1 }, T(400, 330, 'loudness', 'dim', 1, { al: 'c' }),
            ...tube(600, 3), water(600, 96, 3), ...column(600, 96, 3), ...tube(810, 3.5), water(810, 316, 3.5), ...column(810, 316, 3.5),
            { t: 'brace', x1: 652, y1: 150, x2: 652, y2: 246, col: 'violet', at: 3 }, T(664, 200, '$L_1$', 'violet', 3, { px: 21 }),
            { t: 'brace', x1: 862, y1: 150, x2: 862, y2: 466, col: 'violet', at: 3.5 }, T(874, 308, '$L_2$', 'violet', 3.5, { px: 21 }),
            { t: 'line', x1: 550, y1: 136, x2: 860, y2: 136, col: 'rose', dash: [5, 5], w: 2, at: 4 }, T(705, 118, 'antinode, $c$ above the rim', 'rose', 4, { al: 'c' }),
            T(425, 425, '$L_2 - L_1 = \\dfrac{\\lambda}{2}$', 'lime', 5, { al: 'c', px: 23 }) ] },
        { k: 'calc', h: 'Speed of sound from a tube', q: 'With a $480\\,\\text{Hz}$ fork, a resonance tube is loud at $17.1\\,\\text{cm}$ and next at $52.9\\,\\text{cm}$. Find the speed of sound and the end correction. How far out is the answer if you use only the first length?',
          qn: 'With a four hundred and eighty hertz fork, a resonance tube is loud at seventeen point one centimetres, and next at fifty two point nine. Find the speed of sound, and the end correction. And how far out are you with the first length alone?',
          steps: [
            { s: '$\\lambda = 2(L_2 - L_1) = 2(52.9 - 17.1) = 71.6\\,\\text{cm}$', why: 'neighbouring resonances are half a wave apart', n: "The two lengths differ by half a wave, so the wavelength is twice thirty five point eight: seventy one point six centimetres." },
            { s: '$v = f\\lambda = 480 \\times 0.716 = 344\\,\\text{m s}^{-1}$', why: 'the fork sets $f$', n: 'Times the frequency of the fork: three hundred and forty four metres per second.' },
            { s: '$c = \\dfrac{\\lambda}{4} - L_1 = 17.9 - 17.1 = 0.8\\,\\text{cm}$', why: '$L_1 + c$ is a quarter of a wave', n: 'A quarter wave is seventeen point nine. Take away seventeen point one, and the end correction is zero point eight centimetres.' },
            { s: '$L_1$ alone: $v = 480 \\times 4(0.171) = 328\\,\\text{m s}^{-1}$, too low by $5\\%$', why: 'it takes $L_1$ itself for a quarter of a wave', n: 'The first length alone gives three hundred and twenty eight. Nearly five percent low, from under one centimetre of air.' } ] },
      ] },

      { t: 'Two sources: beats', sub: 'One slowly laps the other', s: [
        { k: 'draw', h: 'In step, out of step',
          n: "Play two notes that are nearly the same. They start in step, and it's loud. But one is faster, so it creeps ahead, until its crest sits on the other's trough. Silence. It keeps gaining. One whole cycle ahead, they're in step and loud again. It gains f one minus f two cycles a second, so that's how many beats you hear.",
          items: [
            ...plot({ x: 120, y: 125, w: 720, h: 120, xr: [0, 2], yr: [-1.2, 1.2], fns: [{ f: x => Math.cos(20 * PI * x), col: 'blue', w: 2.2, n: 500 }, { f: x => Math.cos(16 * PI * x), col: 'rose', w: 2.2, n: 500 }], at: 0, dur: 4 }),
            T(106, 165, '$10\\,\\text{Hz}$', 'blue', 0, { al: 'r' }), T(106, 200, '$8\\,\\text{Hz}$', 'rose', 0, { al: 'r' }),
            ...plot({ x: 120, y: 295, w: 720, h: 170, xr: [0, 2], yr: [-2.3, 2.3], fns: [{ f: x => Math.cos(20 * PI * x) + Math.cos(16 * PI * x), col: 'gold', w: 2.4, n: 500 }, { f: x => 2 * Math.abs(Math.cos(2 * PI * x)), col: 'lime', w: 2, dash: [6, 5] }], at: 1, dur: 3 }),
            { t: 'mover', x: `120+360*${mod('0.16*t', 2)}`, y: `380-${f4(2 * 170 / 4.6)}*abs(cos(6.2832*${mod('0.16*t', 2)}))`, r: 7, col: 'gold2', at: 1 },
            T(106, 380, 'sum', 'gold', 1, { al: 'r' }), T(872, 395, 'time / s', 'dim', 1, { px: 17, al: 'c' }),
            { t: 'meter', x: 895, y: 300, r: 40, f: `-0.9+1.8*abs(cos(6.2832*${mod('0.16*t', 2)}))`, label: '', at: 1 }, T(895, 330, 'loudness', 'dim', 1, { al: 'c', px: 17 }),
            { t: 'line', x1: 210, y1: 118, x2: 210, y2: 470, col: 'dim', dash: [4, 6], w: 1.8, at: 3 }, T(210, 488, 'silent', 'dim', 3, { al: 'c' }),
            { t: 'line', x1: 300, y1: 118, x2: 300, y2: 470, col: 'lime', dash: [4, 6], w: 1.8, at: 5 }, T(300, 488, 'loud', 'lime', 5, { al: 'c' }),
            T(640, 510, '$f_{\\text{beat}} = |f_1 - f_2| = 2$ a second', 'lime', 6, { al: 'c', px: 21 }) ] },
        { k: 'eq', h: 'The same thing in algebra',
          lines: ['y = A\\cos 2\\pi f_1 t + A\\cos 2\\pi f_2 t', 'y = \\underbrace{2A\\cos\\!\\big(\\pi(f_1-f_2)t\\big)}_{\\text{slow: the loudness}}\\;\\underbrace{\\cos\\!\\big(\\pi(f_1+f_2)t\\big)}_{\\text{fast: the pitch}}', 'f_{\\text{beat}} = |f_1 - f_2|, \\qquad f_{\\text{heard}} = \\tfrac12(f_1+f_2)'], box: 2, at: [0, 1, 3],
          note: 'The slow cosine has frequency $\\tfrac12|f_1-f_2|$, but it is loud at $+1$ and again at $-1$: two beats a cycle.',
          n: "Add two cosines, and you get a product. A slow one sets the loudness, and a fast one is the note. The slow one runs at half the difference. But it's loud at plus one and again at minus one, so the beats come at the whole difference." },
        { k: 'q', q: 'A guitar string and a $440\\,\\text{Hz}$ fork give 5 beats a second. The string is loosened a little, and the beats slow to 3 a second. Before it was loosened, the string was at',
          qn: 'A guitar string and a four hundred and forty hertz fork give five beats a second. Loosen the string a little, and the beats slow to three a second. What was the string at before?',
          o: ['$435\\,\\text{Hz}$', '$437\\,\\text{Hz}$', '$443\\,\\text{Hz}$', '$445\\,\\text{Hz}$'], c: 3, a: '$445\\,\\text{Hz}$',
          w: ['5 beats: it was $435$ or $445\\,\\text{Hz}$', 'Loosening lowers the note, and it came closer to $440$: so it was above', 'From $435$ it would have moved away, with more beats; $443$ is where it ended up'],
          an: "Four hundred and forty five. Five beats means four thirty five or four forty five. Loosening lowers the note, and that brought it closer, so it started above. From four thirty five, the beats would have sped up." },
      ] },

      { t: 'When somebody moves', sub: 'The Doppler effect', s: [
        { k: 'draw', h: 'The source moves',
          n: "A siren sends out one crest after another, each a circle spreading from where the siren was. Now drive it to the right. It chases its own crests, so in front they're bunched up. Behind, they're stretched out. Every crest still moves at v, because the air sets that. So ahead, more crests arrive each second: a higher note.",
          items: [
            ...crests(215, 315, 32, 86, .5, 16, 192, 0),
            { t: 'line', x1: 60, y1: 315, x2: 900, y2: 315, col: 'dim', w: 1.2, dash: [3, 7], at: 0 },
            { t: 'mover', x: `215+32*${mod('t', 16)}`, y: 315, r: 11, col: 'gold', at: 0 },
            { t: 'person', x: 905, y: 300, s: .62, col: 'green', at: 2 }, { t: 'person', x: 52, y: 300, s: .62, col: 'green', at: 3 },
            T(930, 130, 'ahead: $\\lambda\' = (v - u_s)T$', 'violet', 2.5, { al: 'r', px: 20 }), T(30, 130, 'behind: $\\lambda\' = (v + u_s)T$', 'violet', 3, { px: 20 }),
            T(905, 375, 'higher', 'gold', 5, { al: 'c', px: 20 }), T(52, 375, 'lower', 'gold', 5, { al: 'c', px: 20 }) ] },
        { k: 'draw', h: 'The listener moves',
          n: "Now park the siren, and walk towards it. The crests keep their spacing: nobody has touched the wavelength. But you meet them faster, at v plus your own speed. A higher note again, for a different reason, so the formula is different too.",
          items: [
            ...Array.from({ length: 10 }, (_, i) => { const x = `150+${mod(`95*t+${i * 72}`, 720)}`; return seg(x, 190, x, 400, 'blue', 2.4, { at: 0, dur: .4 }); }),
            { t: 'circle', x: 110, y: 295, r: 13, fill: 'gold', col: 'gold', at: 0 }, T(110, 340, 'at rest', 'gold', 0, { al: 'c' }),
            { t: 'person', x: `800-34*${mod('t', 12)}`, y: 275, s: 1, col: 'green', at: 0 },
            { t: 'arrow', x1: `765-34*${mod('t', 12)}`, y1: 380, x2: `690-34*${mod('t', 12)}`, y2: 380, col: 'green', at: 0 },
            T(330, 140, 'spacing $\\lambda = \\dfrac{v}{f}$, unchanged', 'violet', 1, { al: 'c', px: 20 }), T(690, 140, 'meets crests at $v + u_o$', 'green', 2, { al: 'c', px: 20 }),
            { t: 'tex', x: 480, y: 470, s: 'f\' = \\dfrac{v+u_o}{\\lambda} = f\\,\\dfrac{v+u_o}{v}', col: 'lime', px: 26, at: 3 } ] },
        { k: 'eq', h: 'The Doppler formula', lines: ['\\text{source moves:}\\quad f\' = \\frac{v}{\\lambda\'} = \\frac{v}{(v-u_s)\\,T} = f\\,\\frac{v}{v-u_s}', '\\text{listener moves:}\\quad f\' = f\\,\\frac{v+u_o}{v}', 'f\' = f\\;\\frac{v+u_o}{v-u_s}'], box: 2, at: [0, 2, 3],
          note: '$u_o$, $u_s$ positive when moving towards the other. Check: coming together must raise $f\'$.',
          n: "With the source moving, the gap is v minus u s, times the period. Divide v by that, and the source's speed lands underneath. The listener's goes on top. Here are both, each positive towards the other. Now check: coming together has to raise the note. If yours went down, you've swapped a sign." },
        { k: 'draw', h: 'What you hear at the roadside',
          n: "An ambulance goes past at twenty five metres a second, with a seven hundred hertz siren. Far off, it's a steady seven fifty six. It slides down as it passes, and stays at six fifty two. What counts is its speed towards you, not its distance.",
          items: [
            { t: 'line', x1: 130, y1: 165, x2: 850, y2: 165, col: 'dim', w: 2, at: 0 },
            { t: 'art', x: `130+80*${AT}`, y: 145, paths: [{ d: 'M-34 16 L-34 -16 L14 -16 L26 -2 L36 2 L36 16 Z', fill: 'ink' }, { d: 'M-16 -8 L-10 -8 L-10 -2 L-4 -2 L-4 4 L-10 4 L-10 10 L-16 10 L-16 4 L-22 4 L-22 -2 L-16 -2 Z', fill: '#c4473a' }, { d: 'M-22 16 a8 8 0 1 0 .1 0 Z M18 16 a8 8 0 1 0 .1 0 Z', fill: '#223' , col: 'ink', w: 2 }], at: 0 },
            { t: 'person', x: 490, y: 205, s: .42, col: 'green', at: 0 },
            ...plot({ x: 130, y: 270, w: 720, h: 200, xr: [-4.5, 4.5], yr: [630, 780], fns: [{ f: heard, col: 'gold' }], xt: [-4, -2, 0, 2, 4], yt: [652, 700, 756], at: 0, dur: 2 }),
            { t: 'mover', x: `130+80*${AT}`, y: `470-1.33333*(700*340/(340+625*(${AT}-4.5)/sqrt(625*(${AT}-4.5)^2+144))-630)`, r: 8, col: 'gold2', at: 0 },
            T(505, 262, 'heard / Hz', 'dim', 0, { px: 17 }), T(898, 448, 'time / s', 'dim', 0, { px: 17, al: 'c' }),
            T(190, 336, 'steady', 'lime', 1, { px: 19 }), T(590, 340, 'falls as it passes', 'rose', 2, { px: 19 }), T(740, 410, 'steady', 'lime', 2.5, { px: 19 }) ] },
        { k: 'tip', warn: true, h: 'Louder is not higher', wrong: 'The pitch of an approaching siren rises steadily as it gets nearer.', strikeAt: 1,
          p: 'At steady speed the pitch is steady and high, then drops as the siren passes. And a steady breeze alone, with nobody moving, gives no shift at all.',
          n: "Yet people swear the note climbs as the siren gets nearer. It doesn't. Steady speed, steady note. Only the loudness climbs." },
        { k: 'q', q: 'You walk towards a loudspeaker that is at rest. Compared with standing still, you measure',
          qn: 'You walk towards a loudspeaker that stays at rest. Compared with standing still, what do you measure?',
          o: ['a higher frequency; the waves in the air are shorter', 'a higher frequency; the waves in the air are unchanged', 'the same frequency; the waves in the air are shorter', 'the same frequency, only louder'], c: 1, a: 'A higher frequency, the same wavelength in the air',
          w: ['The speaker is at rest, so $\\lambda = v/f$ stays as it was', 'You meet crests at $v + u_o$: more of them each second', 'A is what a moving source does; D mixes up loudness and pitch'],
          an: "A higher frequency, with the waves in the air unchanged. Only a moving source can shorten them. You just meet them faster. The first answer has the right note for the wrong reason." },
        { k: 'calc', h: 'An ultrasound speed trap', q: 'A detector at rest sends $40.0\\,\\text{kHz}$ ultrasound at an approaching car and mixes the echo with the original. It measures beats at $6.35\\,\\text{kHz}$. Sound travels at $340\\,\\text{m s}^{-1}$. How fast is the car?',
          qn: 'A detector at rest sends forty kilohertz ultrasound at an approaching car, and mixes the echo with the original. The beats come at six point three five kilohertz. How fast is the car?',
          fig: [
            { t: 'rect', x: 585, y: 265, w: 34, h: 50, col: 'gold', fill: 'rgba(232,189,98,.25)' }, { t: 'text', x: 602, y: 345, s: 'detector', col: 'gold', px: 17, al: 'c' },
            { t: 'art', x: 865, y: 290, paths: [{ d: 'M-50 24 L-50 6 L-26 2 L-12 -18 L24 -18 L38 2 L48 6 L48 24 Z', fill: '#335f8a', col: 'ink', w: 2.4 }, { d: 'M-28 24 a10 10 0 1 0 .1 0 Z M28 24 a10 10 0 1 0 .1 0 Z', fill: '#223', col: 'ink', w: 2 }] },
            { t: 'arrow', x1: 865, y1: 365, x2: 795, y2: 365, col: 'rose' }, { t: 'text', x: 830, y: 390, s: '$u = ?$', col: 'rose', al: 'c' },
            ...[0, 1, 2, 3, 4].map(i => { const x = `630+${mod(`60*t+${i * 34}`, 170)}`; return seg(x, 225, x, 268, 'gold', 3, { at: 0 }); }), { t: 'text', x: 715, y: 200, s: '$f = 40.0\\,\\text{kHz}$', col: 'gold', al: 'c', px: 18 },
            ...[0, 1, 2, 3, 4, 5].map(i => { const x = `800-${mod(`60*t+${i * 170 / 6}`, 170)}`; return seg(x, 295, x, 338, 'blue', 3, { step: 1 }); }), { t: 'text', x: 715, y: 362, s: '$f_2$', col: 'blue', al: 'c', step: 1 } ],
          steps: [
            { s: 'The car hears $f_1 = f\\,\\dfrac{v+u}{v}$', why: 'first it is a moving listener', n: 'Use Doppler twice. First the car is a moving listener, so it receives f times v plus u, over v.' },
            { s: 'It sends back $f_2 = f_1\\,\\dfrac{v}{v-u} = f\\,\\dfrac{v+u}{v-u}$', why: 'then it is a moving source', n: 'Then it reflects that, as a moving source. Another factor, v over v minus u. The plain v cancels.' },
            { s: '$f_2 = 40.0 + 6.35 = 46.35\\,\\text{kHz}$', why: 'approaching, so the echo is higher', n: 'The car is approaching, so the echo is the higher one: forty six point three five.' },
            { s: '$u = v\\,\\dfrac{f_2 - f}{f_2 + f} = 340 \\times \\dfrac{6.35}{86.35} = 25.0\\,\\text{m s}^{-1}$', why: 'cross-multiply and collect $u$', n: 'Solve for u: v times the difference over the sum. Twenty five metres per second. Use Doppler only once, and you would say fifty four.' } ] },
      ] },

      { t: 'Booms, decibels and the exam', sub: 'Past the speed of sound', s: [
        { k: 'draw', h: 'Faster than its own crests',
          n: "What if the source goes faster than sound? It leaves its crests behind. They pile up along two straight edges, really a cone: a shock wave. In one second a circle grows by v, while the source covers u s. So the sine of the half angle is v over u s.",
          items: [
            ...crests(95, 315, 125, 78, .3, 3.9, 200, 0),
            { t: 'mover', x: `95+125*${MT}`, y: 315, r: 10, col: 'gold', at: 0 },
            ...[1, -1].map(s => seg(`95+125*${MT}`, 315, `95+125*${MT}-${f4(125 * (1 - .624 ** 2))}*${MA}`, `315+${s}*${f4(78 * Math.sqrt(1 - .624 ** 2))}*${MA}`, 'rose', 3.4, { at: 0, dur: .3 })),
            T(300, 115, 'shock wave', 'rose', 2, { px: 20 }),
            { t: 'line', x1: 655, y1: 330, x2: 905, y2: 330, col: 'gold', w: 3, at: 3.5 }, T(780, 356, '$u_s t$', 'gold', 3.5, { al: 'c', px: 21 }),
            { t: 'line', x1: 655, y1: 330, x2: 752, y2: 208, col: 'blue', w: 3, at: 3 }, T(684, 256, '$vt$', 'blue', 3, { al: 'r', px: 21 }),
            { t: 'line', x1: 905, y1: 330, x2: 752, y2: 208, col: 'rose', w: 3, at: 4 }, { t: 'path', pts: [[743, 219], [754, 228], [763, 217]], col: 'dim', w: 1.8, at: 4 },
            { t: 'angle', x: 905, y: 330, r: 52, a0: PI - .674, a1: PI, col: 'violet', at: 4 }, T(836, 308, '$\\theta$', 'violet', 4, { al: 'c', px: 20 }),
            { t: 'tex', x: 780, y: 430, s: '\\sin\\theta = \\dfrac{v}{u_s}', col: 'lime', px: 28, at: 4 } ] },
        { k: 'tip', oly: true, h: 'Three shortcuts worth having', pAt: 0,
          p: 'Echo from a slow mover: $\\Delta f/f \\approx 2u/v$. A pipe warming up: $\\Delta f/f \\approx \\Delta T/2T$. Off the line, only $u_s\\cos\\theta$ counts: circling round a listener gives no shift.',
          n: "Three shortcuts. An echo from a slow mover shifts by the fraction two u over v. A warming pipe goes sharp by half the fractional rise in temperature. And only speed along the line between you counts, so circling round you gives no shift." },
        { k: 'q', q: 'One machine gives a sound level of $70\\,\\text{dB}$ where you stand. A second, identical machine is switched on beside it. The level is now about',
          qn: 'One machine gives a level of seventy decibels where you stand. An identical one is switched on beside it. What is the level now?',
          o: ['$70\\,\\text{dB}$', '$73\\,\\text{dB}$', '$80\\,\\text{dB}$', '$140\\,\\text{dB}$'], c: 1, a: '$\\beta = 70 + 10\\log_{10}2 = 73\\,\\text{dB}$',
          w: ['$\\beta = 10\\log_{10}\\dfrac{I}{I_0}$, with $I_0 = 10^{-12}\\,\\text{W m}^{-2}$: add intensities, never decibels', 'Twice $I$ adds $10\\log_{10}2 = 3.0\\,\\text{dB}$', '$80\\,\\text{dB}$ would take ten machines; $140\\,\\text{dB}$ takes ten million'],
          an: "Seventy three. Decibels are ten times a logarithm, so you never add them. Double the intensity, and you add ten log two: three decibels. Eighty needs ten machines. A hundred and forty needs ten million." },
        { k: 'tip', h: 'Words that earn the mark', p: 'Pressure: "at constant temperature $p/\\rho$ is constant". Pipes: say "displacement node" or "displacement antinode". Doppler: write the formula with its signs first, then the numbers.',
          n: "For the exam: say that at constant temperature, p over rho is constant. Say displacement node, not just node. And write the Doppler formula, with its signs, before any numbers." },
        { k: 'xq', ctx: 'An organ pipe $0.850\\,\\text{m}$ long, open at both ends, is in tune with a fork when the hall is at $15^\\circ\\text{C}$. During a concert the hall warms to $27^\\circ\\text{C}$. The fork does not change. Ignore end corrections. Take $\\gamma = 1.40$, $M = 0.0290\\,\\text{kg mol}^{-1}$ and $R = 8.31\\,\\text{J mol}^{-1}\\text{K}^{-1}$.',
          ctxn: 'An organ pipe, zero point eight five metres long and open at both ends, is in tune with a fork when the hall is at fifteen degrees. During a concert the hall warms to twenty seven. The fork stays the same.',
          parts: [
            { q: 'Find the speed of sound at $15^\\circ\\text{C}$ and the frequency of the fork.', qn: 'Find the speed of sound at fifteen degrees, and the frequency of the fork.', m: 3,
              a: ['M1 $v = \\sqrt{\\gamma RT/M}$ with $T = 288\\,\\text{K}$', 'A1 $v = 340\\,\\text{m s}^{-1}$', 'A1 Open pipe: $f = \\dfrac{v}{2L} = \\dfrac{340}{1.70} = 200\\,\\text{Hz}$'], w: '$v/4L$ (a closed pipe) loses the last mark.',
              an: 'The formula, with two hundred and eighty eight kelvin, gives three hundred and forty metres per second. An open pipe holds half a wave, so the frequency is v over two L: two hundred hertz.' },
            { q: 'Explain why the pipe no longer agrees with the fork when the hall is warm.', qn: 'Explain why the pipe no longer agrees with the fork.', m: 2,
              a: ['B1 The speed of sound rises, since $v \\propto \\sqrt T$', 'B1 The pipe\'s length, and so $\\lambda$, is unchanged: $f = v/\\lambda$ rises'],
              an: 'Sound is faster in warm air. The pipe is the same length, so the wavelength is the same, and the frequency goes up.' },
            { q: 'Find the number of beats heard each second at $27^\\circ\\text{C}$.', qn: 'How many beats a second are heard at twenty seven degrees?', m: 2,
              a: ['M1 $f\' = 200\\sqrt{\\dfrac{300}{288}} = 204\\,\\text{Hz}$', 'A1 $f_{\\text{beat}} = 204 - 200 = 4$ beats each second'], w: 'Ratios in Celsius give nonsense: always kelvin.',
              an: 'The frequency scales with the root of the kelvin temperature: two hundred and four. So you hear about four beats a second.' } ] },
        { k: 'sum', p: ['The air sets $v = \\sqrt{\\gamma RT/M}$: temperature and gas, not pressure', 'The ends set $\\lambda$: string or open pipe $nv/2L$; closed pipe $v/4L$, odd harmonics only', 'Resonance tube: $\\lambda = 2(L_2 - L_1)$, and $c$ cancels', 'Two sources: $|f_1 - f_2|$ beats each second', 'Somebody moves: $f\' = f\\,\\dfrac{v+u_o}{v-u_s}$; together means higher'],
          n: "So, who sets what? The air sets the speed, through its temperature, not its pressure. The ends of the pipe set the wavelength, and closing one end costs you an octave and every even harmonic. The source sets the frequency, and two of them beat at the difference. And if somebody moves, it's listener on top, source below." },
      ] },
    ],
  });
})();
