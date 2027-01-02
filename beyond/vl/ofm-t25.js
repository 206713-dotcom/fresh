// OFM Physics topic 25 · Quantum physics (one lesson for the whole topic)
// Colours: electrons blue, photons in their own colour (red, violet), energies lime, results and waves gold, traps rose.
(function () {
  'use strict';
  const PI = Math.PI, R = PI / 180, f3 = v => +(+v).toFixed(3), OUT = 'rgba(140,200,255,.14)';
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 20 }, o);
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, at, Object.assign({ dash: [6, 6], w: 1.8 }, o));
  const A = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at, w: 2.8 }, o);
  const seg = (x1, y1, x2, y2, col, w, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: w || 2.6, hs: 0.01 }, o);
  const curve = (x0, x1, n, y, col, o) => Array.from({ length: n }, (_, i) => { const a = f3(x0 + (x1 - x0) * i / n), b = f3(x0 + (x1 - x0) * (i + 1) / n); return seg(a, y(a), b, y(b), col, 3.2, Object.assign({ dur: .5 }, o)); });
  const mod = P => `(t-${P}*floor(t/${P}))`, pos = e => `((abs(${e})+(${e}))/2)`, on = (e, a, b) => `((1+sign((${e})-${a}))*(1+sign(${b}-(${e})))/4)`;
  const elec = (x, y, at, o) => Object.assign({ t: 'charge', x, y, q: -1, r: 10, at }, o);
  // a photon: a short wriggle with a head, flying along +x before it is turned
  const squig = (lam, col, n, a) => { n = n || 4; a = a || 9; const p = []; for (let i = 0; i <= n * 16; i++) { const x = -lam * n + lam * i / 16, e = Math.sin(PI * i / (n * 16)) ** .6; p.push(`${f3(x)} ${f3(-a * e * Math.sin(i * PI / 8))}`); } return [{ d: 'M' + p.join('L'), col, w: 3 }, { d: 'M0 -6L13 0L0 6Z', fill: col, col, w: 1 }]; };
  const photon = (x, y, rot, lam, col, at, o) => { o = o || {}; const n = o.n, a = o.a; delete o.n; delete o.a; return Object.assign({ t: 'art', x, y, rot, paths: squig(lam, col, n, a), at, dur: .3 }, o); };

  // the electroscope: leaf hinged at (X, 330), held out by its charge
  const scope = X => [{ t: 'rect', x: X - 90, y: 176, w: 180, h: 16, col: 'dim', fill: 'rgba(200,215,225,.55)', at: 0 }, L(X, 192, X, 455, 'ink', 0, { w: 7 }), { t: 'rect', x: X - 85, y: 270, w: 170, h: 220, col: 'dim', lw: 2, at: 0 }, { t: 'rect', x: X - 14, y: 258, w: 28, h: 24, col: 'dim', fill: '#3c5a50', at: 0 }, T(X + 100, 184, 'zinc', 'ink', 0), T(X - 98, 380, 'gold leaf', 'gold', 0, { al: 'r' })];

  // the two wells: an electron at the bottom, an exit fee of 4.3 eV, 50 px for each eV
  const T2 = mod(2.2), UP = pos(`${T2}-1`), T3 = mod(2.8), UU = pos(`${T3}-1`);

  // electrons turned back by a reverse voltage: each reaches X px and returns
  const turn = (X, y, d) => { const P = f3(3.2 * Math.sqrt(X / 535)); return elec(`182+${X}*(1-(2*((t+${d})/${P}-floor((t+${d})/${P}))-1)^2)`, y, 2); };

  // graph of stopping voltage: f in 10^14 Hz, V from -5 to 3.5
  const GX = f => 130 + 660 * f / 15, GY = v => 500 - 380 * (v + 5) / 8.5;

  // the rings from graphite, with the voltage swinging between 2 and 5 kV
  const KV = '(3.5-1.5*cos(0.6*t))', RK = k => `(${k}*sqrt(2/${KV}))`;

  // Compton: a photon arrives, hits, and leaves at right angles with a longer wavelength
  const TC = mod(4.6), HIT = [400, 340];

  // a wave packet and its momentum: squeezing one spreads the other
  const SG = '(50+26*cos(0.7*t))', packet = x => `300-92*exp(-((${x}-250)/${SG})^2/2)*cos(${f3((x - 250) * .23)})`, bell = x => `420-${f3(1)}*230*(${SG}/76)^0.5*exp(-((${x}-720)*${SG}/1700)^2/2)`;

  // de Broglie waves round an orbit
  const wrap = (cx, n, w) => Array.from({ length: 84 }, (_, i) => { const a = 2 * PI * i / 84, b = 2 * PI * (i + 1) / 84, q = u => [`${cx}+(120+24*${f3(Math.cos(n * u))}*cos(2.4*t))*${f3(Math.cos(u))}`, `300-(120+24*${f3(Math.cos(n * u))}*cos(2.4*t))*${f3(Math.sin(u))}`]; const p = q(a), r = q(b); return seg(p[0], p[1], r[0], r[1], w, 3.4, { dur: .5 }); });

  // hydrogen's ladder, 26 px for each eV
  const EY = n => 490 - 26 * 13.6 * (1 - 1 / n / n), SPEC = l => 640 + (l - 390) * 280 / 300;
  const TL = mod(3);

  // X-ray spectrum from molybdenum: braking radiation with its cut-off, and the two lines
  const xr = (kv, k) => { const l0 = 1243 / kv; return `${k}*4*${f3(l0 * l0)}*((abs(x/${f3(l0)}-1)+(x/${f3(l0)}-1))/2)/(x*x)+${f3(k * .95)}*exp(-((x-71)/1.1)^2)+${f3(k * .32)}*exp(-((x-63)/1.1)^2)`; };

  // the laser: one photon sets off three atoms, one after another
  const TZ = mod(5.5), HX = `(150+125*${TZ})`, AT = [[290, 210], [440, 300], [590, 390]];

  BVL.add('ofm-t25', {
    title: 'Quantum physics',
    intro: 'A huge red lamp cannot do what a tiny ultraviolet one does at once. That one fact leads to photons, electron waves, the colours of hydrogen, X-rays and the laser.',
    chapters: [
      { t: 'The lamp that does nothing', sub: 'Brighter is not stronger', s: [
        { k: 'draw', h: 'A zinc plate, and two lamps',
          n: "Put some extra electrons on a clean zinc plate. The gold leaf stands out, pushed away by its own charge. Now point a huge red lamp at it. An hour later, nothing. Swap it for a feeble ultraviolet lamp. The leaf drops at once. If light is a wave, a big enough wave should shake anything loose. So why does the giant fail?",
          items: [ ...scope(600),
            ...[-60, -20, 20, 60].map((d, i) => T(600 + d, 166, '$-$', 'blue', .4, { al: 'c', until: 5.2 + i * .25, px: 24 })), ...[215, 300, 420].map(y => T(588, y, '$-$', 'blue', .6, { al: 'r', until: 5.6 })),
            seg(603, 330, 682, 420, 'gold', 5, { at: 1, until: 5 }), seg(603, 330, '603+120*sin(0.72*exp(-1.1*t))', '330+120*cos(0.72*exp(-1.1*t))', 'gold', 5, { at: 5, dur: .1 }),
            { t: 'art', x: 200, y: 230, rot: -14, paths: [{ d: 'M-90 -60H-10L50 -95V95L-10 60H-90Z', fill: 'rgba(255,110,95,.35)', col: 'red', w: 3 }], at: 2, until: 4 }, { t: 'path', pts: [[250, 130], [505, 172], [690, 172], [262, 310]], close: true, col: 'rgba(0,0,0,0)', fill: 'rgba(255,110,95,.34)', at: 2, until: 4, dur: .6 }, T(190, 360, 'huge, and red', 'red', 2, { al: 'c', until: 4 }), T(190, 392, 'after an hour: nothing', 'red', 3, { al: 'c', until: 4 }),
            { t: 'art', x: 270, y: 160, rot: 2, paths: [{ d: 'M-36 -14H-6L14 -24V24L-6 14H-36Z', fill: 'rgba(201,180,255,.4)', col: 'violet', w: 3 }], at: 4 }, { t: 'path', pts: [[286, 150], [520, 172], [680, 172], [286, 172]], close: true, col: 'rgba(0,0,0,0)', fill: 'rgba(201,180,255,.28)', at: 4, dur: .6 }, T(230, 225, 'feeble, and ultraviolet', 'violet', 4, { al: 'c' }),
            ...[0, 1, 2, 3].map(i => elec(`${560 + i * 30}+${(i - 1) * 26}*t`, `160-${40 + 12 * (i % 2)}*t`, 5 + i * .15, { r: 8 })),
            T(720, 420, 'drops at once', 'violet', 5) ] },
        { k: 'draw', h: 'Light comes in lumps',
          n: "Einstein's answer, in 1905: light comes in lumps, called photons. Each one carries an energy of h times the frequency. A brighter lamp sends more lumps, not bigger ones. And an electron takes one whole lump, or none. Getting out of zinc costs four point three electronvolts. A red lump brings under two, so the electron hops, and falls back. A million red lumps are a million failures. One ultraviolet lump pays the whole bill.",
          items: [
            ...[[80, 'red', '$hf = 1.9\\,\\text{eV}$', 5], [520, 'violet', '$hf = 5.0\\,\\text{eV}$', 7]].flatMap(([x, c, s, at]) => [{ t: 'path', pts: [[x, 470], [x + 190, 470], [x + 190, 255], [x + 370, 255]], col: 'ink', w: 5, at: 4 }, T(x + 285, 130, s, c, at, { al: 'c', px: 23 })]),
            dash(80, 255, 262, 255, 'dim', 4), { t: 'brace', x1: 300, y1: 257, x2: 300, y2: 470, col: 'lime', at: 4 }, T(312, 345, 'way out:', 'lime', 4), T(312, 375, '$\\phi = 4.3\\,\\text{eV}$', 'lime', 4), T(370, 285, 'free', 'dim', 4, { al: 'c' }), T(810, 285, 'free', 'dim', 4, { al: 'c' }),
            T(170, 502, 'inside the zinc', 'dim', 4, { al: 'c' }), T(610, 502, 'inside the zinc', 'dim', 4, { al: 'c' }),
            elec(170, 456, 3, { until: 5 }), elec(610, 456, 3, { until: 7 }),
            elec(170, `456-95*sin(3.1416*${UP}/1.2)`, 5, { dur: .2 }), photon(`(95+75*${T2})-900*(1-${on(T2, 0, 1)})`, `150+300*${T2}`, 76, 15, 'red', 5),
            elec(`610+170*${UU}^2`, `456-250*(1-exp(-6*${UU}))`, 7, { dur: .2 }), photon(`(535+75*${T3})-1900*(1-${on(T3, 0, 1)})`, `150+300*${T3}`, 76, 8, 'violet', 7),
            T(480, 130, '$E = hf$', 'gold', 1, { al: 'c', px: 27, until: 4.6 }), T(480, 175, 'brighter: more of them', 'ink', 2, { al: 'c', until: 4.6 }) ] },
      ] },

      { t: 'One photon, one electron', sub: 'And how to weigh the lump', s: [
        { k: 'eq', h: 'The bill',
          lines: ['hf = \\phi + K_{\\max}', 'E\\,[\\text{eV}] \\approx \\frac{1243}{\\lambda\\,[\\text{nm}]}', 'f_0 = \\frac{\\phi}{h}'], box: 0, at: [0, 2, 3],
          note: '$\\phi$: the work function, the least energy to leave that metal. $h = 6.63\\times10^{-34}\\,\\text{J s}$.',
          n: "The photon's energy is the work function, phi, plus the most kinetic energy an electron can leave with. What you bring is what you pay, plus what you keep. To get that energy in electronvolts, divide twelve hundred and forty three by its wavelength in nanometres. And if h f is less than phi, nobody leaves." },
        { k: 'draw', h: 'How fast are they? Push back',
          n: "To find how fast they leave, put the metal in an empty tube. Electrons fly across, and make a current. Now turn the battery round, so the far plate pushes them back. The slow ones turn first. Turn it up until even the fastest just fails to arrive. The current is zero. That's the stopping voltage. If it's two volts, the fastest had two electronvolts.",
          items: [
            { t: 'art', x: 455, y: 265, paths: [{ d: 'M-340 -140H340Q375 -140 375 -105V105Q375 140 340 140H-340Q-375 140 -375 105V-105Q-375 -140 -340 -140Z', col: 'dim', fill: 'rgba(140,200,255,.06)', w: 2.4 }], at: 0 },
            L(170, 165, 170, 365, 'ink', 0, { w: 9 }), L(740, 165, 740, 365, 'ink', 0, { w: 9 }), T(184, 384, 'metal', 'ink', 0), T(726, 384, 'far plate', 'ink', 0, { al: 'r' }),
            ...[0, 1, 2].map(i => photon(`420-235*((t+${i * .55})/1.65-floor((t+${i * .55})/1.65))`, `${120 + 40 * i}+${45 - 10 * i}*((t+${i * .55})/1.65-floor((t+${i * .55})/1.65))`, 170, 9, 'violet', .3, { n: 4, a: 7 })), T(440, 150, 'light', 'violet', .3),
            { t: 'circuit', parts: [{ t: 'wire', a: [170, 365], b: [170, 470] }, { t: 'wire', a: [170, 470], b: [300, 470] }, { t: 'A', a: [300, 470], b: [400, 470] }, { t: 'wire', a: [400, 470], b: [520, 470] }, { t: 'wire', a: [620, 470], b: [740, 470] }, { t: 'wire', a: [740, 470], b: [740, 365] }], col: 'dim', at: .5 }, { t: 'circuit', parts: [{ t: 'battery', a: [620, 470], b: [520, 470] }], col: 'dim', at: .5, until: 2 }, { t: 'circuit', parts: [{ t: 'battery', a: [520, 470], b: [620, 470] }], col: 'rose', at: 2 },
            ...[[210, 2.2, 0], [265, 3, .9], [320, 1.8, 1.3]].map(([y, P, d]) => elec(`182+545*((t+${d})/${P}-floor((t+${d})/${P}))`, y, 1, { until: 2 })), T(360, 510, 'a current', 'lime', 1, { al: 'c', until: 5 }),
            turn(190, 320, 0), turn(340, 265, .7), turn(545, 210, 1.2), A(700, 340, 590, 340, 'rose', 2, { w: 4 }), T(582, 340, 'pushes back', 'rose', 2, { al: 'r' }), ...[200, 265, 330].map(y => T(768, y, '$-$', 'blue', 2, { al: 'c', px: 24 })),
            T(360, 510, 'current zero', 'rose', 5, { al: 'c' }), T(570, 510, '$V_s$', 'gold', 6, { al: 'c', px: 23 }), T(900, 510, '$eV_s = K_{\\max}$', 'gold', 7, { al: 'r', px: 25 }) ] },
        { k: 'draw', h: 'The same slope for every metal',
          n: "Now change the colour of the light, and plot the stopping voltage. Below some frequency, nothing. Above it, a straight line. Try zinc instead. The line shifts along, because zinc charges more to leave. But the slope is the same. It is for every metal there is. It's h over e. Trace the line back to the axis, and it crosses at minus phi, in volts.",
          items: [
            { t: 'graph', x: 130, y: 120, w: 660, h: 380, xr: [0, 15], yr: [-5, 3.5], fns: [{ f: '0.414*x-2.3', a: 5.56, b: 13.6, col: 'gold', w: 4 }], trace: { f: 0, x: '9.6-4*cos(0.7*t)' }, at: 0, dur: 1.6 },
            T(880, GY(0) + 24, '$f$ ($10^{14}$ Hz)', 'ink', 0, { al: 'r' }), T(146, 112, '$V_s$ (volts)', 'ink', 0),
            T(GX(11.3), GY(3.05), 'sodium', 'gold', 2, { al: 'r' }), T(GX(5.56), GY(0) + 24, '$5.6$', 'gold', 1, { al: 'c' }),
            { t: 'graph', x: 130, y: 120, w: 660, h: 380, xr: [0, 15], yr: [-5, 3.5], acol: 'rgba(0,0,0,0)', fns: [{ f: '0.414*x-4.3', a: 10.39, b: 15, col: 'blue', w: 4 }], at: 3, dur: 1.4 }, T(GX(14.1), GY(.7), 'zinc', 'blue', 3), T(GX(10.39), GY(0) + 24, '$10.4$', 'blue', 4, { al: 'c' }),
            T(GX(9.2), GY(-2.4), 'slope $= h/e$', 'lime', 7, { px: 27 }), T(GX(9.2), GY(-3.5), '$4.14\\times10^{-15}\\,\\text{V s}$', 'lime', 7),
            dash(GX(0), GY(-2.3), GX(5.56), GY(0), 'gold', 8), dash(GX(0), GY(-4.3), GX(10.39), GY(0), 'blue', 8), T(118, GY(-2.3), '$-2.3$', 'gold', 8, { al: 'r' }), T(118, GY(-4.3), '$-4.3$', 'blue', 8, { al: 'r' }) ] },
        { k: 'q', q: 'Violet light frees electrons from a metal. The lamp is moved closer, so the same light is twice as intense. Now',
          qn: 'Violet light frees electrons from a metal. Move the lamp closer, so the same light is twice as intense. What changes?',
          o: ['$K_{\\max}$ doubles, the current stays the same', '$K_{\\max}$ and the current both double', 'the current doubles, $K_{\\max}$ stays the same', 'nothing: only frequency matters'], c: 2, a: 'Twice the current, same $K_{\\max}$ and same $V_s$',
          w: ['Twice as many photons each second, so twice as many electrons', 'Each photon is the same size, so each electron leaves with the same energy', 'A and B treat light as a wave that shakes harder'],
          an: "The current doubles, and the top speed stays put. Twice as many lumps, twice as many electrons. Each lump is the same size as before. Intensity sets how many. Frequency sets how fast." },
        { k: 'calc', h: 'Find Planck\'s constant with two lamps', q: 'Light of $300\\,\\text{nm}$ on a metal needs a stopping voltage of $1.84\\,\\text{V}$. Light of $450\\,\\text{nm}$ needs $0.46\\,\\text{V}$. Find $h$ and the work function. ($c = 3.00\\times10^8\\,\\text{m s}^{-1}$, $e = 1.60\\times10^{-19}\\,\\text{C}$)',
          qn: 'Light of three hundred nanometres on a metal needs a stopping voltage of one point eight four volts. Light of four hundred and fifty nanometres needs zero point four six. Find Planck\'s constant, and the work function.',
          steps: [
            { s: '$f = \\dfrac c\\lambda$: $\\ 1.00\\times10^{15}$ and $6.67\\times10^{14}\\,\\text{Hz}$', why: 'the line needs $f$, not $\\lambda$', n: 'The straight line is against frequency, so turn the wavelengths into frequencies first.' },
            { s: 'Slope $= \\dfrac{1.84 - 0.46}{3.33\\times10^{14}} = 4.14\\times10^{-15}\\,\\text{V s}$', why: 'change in $V_s$ over change in $f$', n: 'The slope is one point three eight volts, over three point three three times ten to the fourteen hertz.' },
            { s: '$h = e \\times \\text{slope} = 6.62\\times10^{-34}\\,\\text{J s}$', why: 'the slope is $h/e$, not $h$', n: 'Multiply by e, or you lose the mark. Six point six two times ten to the minus thirty four.' },
            { s: '$\\phi = hf - eV_s = 4.14 - 1.84 = 2.30\\,\\text{eV}$', why: '$1243/300 = 4.14\\,\\text{eV}$', n: 'A three hundred nanometre photon brings four point one four electronvolts, and the electron keeps one point eight four. So leaving cost two point three. ' } ] },
        { k: 'tip', warn: true, h: 'Double the frequency', wrong: 'Double $f$, and $K_{\\max}$ doubles.', strikeAt: 1,
          p: '$K_{\\max} = hf - \\phi$, and $\\phi$ does not double. With $\\phi = 2\\,\\text{eV}$: $hf = 3$ keeps $1\\,\\text{eV}$, $hf = 6$ keeps $4\\,\\text{eV}$.',
          n: "Double the frequency, and the kinetic energy doubles? No. The price of leaving hasn't changed. With a work function of two, a photon of three leaves you one. A photon of six leaves you four." },
      ] },

      { t: 'Light pushes, electrons ripple', sub: 'Momentum is h over lambda, for both', s: [
        { k: 'draw', h: 'A photon hits like a ball',
          n: "A photon has no mass, but it does have momentum: h over lambda. In 1923 Compton fired X-rays at electrons. Watch one collision. The photon bounces off, and the electron recoils. The photon has given some momentum away, so its wavelength comes out longer. At right angles, longer by two point four picometres, whatever you start with. So bouncing light pushes: that's how a solar sail works.",
          items: [
            dash(60, HIT[1], 900, HIT[1], 'dim', 1, { w: 1.2 }), elec(HIT[0], HIT[1], 1, { r: 14, until: 2 }),
            photon(`(90+170*${TC})-900*(1-${on(TC, 0, 1.75)})`, HIT[1], 0, 22, 'gold2', 2, { n: 4, a: 13 }), photon(`${HIT[0]}-900*(1-${on(TC, 1.75, 3.7)})`, `${HIT[1]}-20-95*(${TC}-1.75)`, -90, 27.3, 'rose', 2, { n: 4, a: 13 }),
            elec(`${HIT[0]}+125*${pos(TC + '-1.75')}`, `${HIT[1]}+100*${pos(TC + '-1.75')}`, 2, { r: 14, dur: .1 }),
            T(80, 290, 'in: $\\lambda$', 'gold2', 2, { px: 23 }), T(440, 140, 'out: $\\lambda\'$, longer', 'rose', 4, { px: 23 }), T(650, 425, 'electron recoils', 'blue', 3),
            T(640, 195, '$p = h/\\lambda$', 'gold', .5, { px: 29 }), T(640, 285, '$\\Delta\\lambda = \\dfrac{h}{m_e c}(1 - \\cos\\theta)$', 'lime', 5, { px: 21 }), T(80, 485, 'mirror, beam of power $P$: $F = 2P/c$', 'gold', 6) ] },
        { k: 'draw', h: 'Now fire electrons at graphite',
          n: "In 1924 de Broglie turned that round. If a wave can have momentum, maybe a thing with momentum has a wave. So try it. Shoot electrons through thin graphite, onto a screen. You'd expect a smudge. You get rings! That's diffraction, and only waves do that. Turn the voltage up, and the rings shrink. Faster electrons have more momentum, and a shorter wavelength.",
          items: [
            { t: 'rect', x: 60, y: 270, w: 90, h: 70, col: 'ink', fill: 'rgba(200,215,225,.16)', at: 2 }, T(105, 370, 'electron gun', 'ink', 2, { al: 'c' }), L(290, 235, 290, 375, 'dim', 3, { w: 8 }), T(290, 400, 'graphite', 'dim', 3, { al: 'c' }), L(500, 130, 500, 480, 'lime', 3, { w: 5 }),
            { t: 'flow', pts: [[150, 305], [290, 305]], speed: 190, n: 5, r: 5, col: 'blue', at: 3 }, { t: 'flow', pts: [[290, 305], [500, 305]], speed: 190, n: 7, r: 4, col: 'blue', at: 3 },
            ...[[92, 1], [92, -1], [160, 1], [160, -1]].map(([k, s]) => seg(290, 305, 500, `305+${s}*${RK(k)}`, 'blue', 2, { at: 4 })),
            { t: 'circle', x: 715, y: 305, r: 182, col: 'dim', fill: 'rgba(10,30,20,.7)', w: 2, at: 3 }, { t: 'circle', x: 715, y: 305, r: 9, fill: 'lime', col: 'lime', at: 3.5 }, T(715, 510, 'the screen, face on', 'lime', 3, { al: 'c' }),
            ...[[92, 7], [160, 7]].flatMap(([k, w]) => [{ t: 'circle', x: 715, y: 305, r: RK(k), col: 'rgba(200,245,170,.28)', w: 17, at: 4 }, { t: 'circle', x: 715, y: 305, r: RK(k), col: 'rgba(215,250,190,.9)', w, at: 4 }]),
            { t: 'meter', x: 220, y: 185, r: 44, f: `(${KV}-3.5)/1.9`, label: 'V', at: 7 }, T(290, 470, '$\\lambda = h/p$', 'gold', 1, { px: 29, al: 'r' }) ] },
        { k: 'eq', h: 'The wavelength of an electron',
          lines: ['eV = \\frac{p^2}{2m} \\;\\Rightarrow\\; p = \\sqrt{2meV}', '\\lambda = \\frac{h}{\\sqrt{2meV}} \\approx \\frac{1.23\\,\\text{nm}}{\\sqrt V}'], box: 1, at: [0, 1],
          note: 'For electrons well below the speed of light. $V$ in volts.',
          n: "A voltage V gives an electron an energy e V, so its momentum is the root of two m e V. Divide that into h. For electrons it comes to one point two three nanometres, over the root of V. At a hundred volts, that's about the size of an atom." },
        { k: 'calc', h: 'Electrons on a crystal', q: 'Electrons accelerated through $200\\,\\text{V}$ strike a crystal whose surface rows are $0.20\\,\\text{nm}$ apart. At what angle is the first strong beam, $d\\sin\\theta = \\lambda$? Where does it go at $800\\,\\text{V}$?',
          qn: 'Electrons accelerated through two hundred volts strike a crystal, whose surface rows are zero point two nanometres apart. At what angle is the first strong beam? And where does it go at eight hundred volts?',
          steps: [
            { s: '$\\lambda = \\dfrac{1.228}{\\sqrt{200}} = 0.0868\\,\\text{nm}$', why: 'do not use $hc/E$: that is for photons', n: 'One point two two eight over the root of two hundred: zero point zero eight six eight nanometres. Not h c over E. That one is only for photons.' },
            { s: '$\\sin\\theta = \\dfrac{0.0868}{0.20} = 0.434$, so $\\theta = 25.7^\\circ$', why: 'a grating made of atoms', n: 'Over zero point two, that is a sine of zero point four three four. Twenty five point seven degrees.' },
            { s: '$V \\times 4$ means $\\lambda \\div 2 = 0.0434\\,\\text{nm}$', why: '$\\lambda \\propto 1/\\sqrt V$', n: 'Four times the voltage is only half the wavelength, because of the root.' },
            { s: '$\\sin\\theta = 0.217$, so $\\theta = 12.5^\\circ$', why: 'halve the sine, not the angle', n: 'So the sine halves: twelve point five degrees.' } ] },
        { k: 'q', q: 'An electron and a proton have the same kinetic energy. Take $m_p/m_e = 1836$. The electron\'s wavelength is',
          qn: 'An electron and a proton have the same kinetic energy. The proton is eighteen hundred and thirty six times heavier. How do their wavelengths compare?',
          o: ['the same', '$43$ times longer', '$1836$ times longer', '$43$ times shorter'], c: 1, a: '$\\lambda = \\dfrac{h}{\\sqrt{2mK}}$, so $\\dfrac{\\lambda_e}{\\lambda_p} = \\sqrt{1836} = 43$',
          w: ['Same $K$: momentum is $\\sqrt{2mK}$, smaller for the lighter one', 'Smaller momentum, longer wavelength', '$1836$ would be right for equal speeds; the same, for equal momenta'],
          an: "The electron's is forty three times longer. At the same energy, momentum goes as the root of the mass, so it's the root of eighteen hundred and thirty six. The full ratio is for equal speeds." },
      ] },

      { t: 'One at a time', sub: 'What is waving?', s: [
        { k: 'draw', h: 'Two slits, one electron at a time',
          n: "Here's the strangest one. Send electrons at two slits, one at a time, so they can't bump into each other. Each lands as one dot, in one place, like a pellet. Where? You can't say. But wait. After a thousand, the dots have drawn stripes. So each electron went through as a wave, and landed as a particle. The wave tells you the chance of finding it. Watch which slit it uses, and the stripes vanish.",
          items: [ { t: 'slits', cx: 490, cy: 300, w: 820, hh: 350, n: 1400, at: 0, go: 2.6, lam: 21 }, T(330, 508, 'the wave goes through both', 'blue', 5, { al: 'c' }) ] },
        { k: 'draw', h: 'Pin it down, and it gets away',
          n: "A wave has one more rule. On the left, where the electron might be. On the right, the momentum it might have. Squeeze the packet. A short burst of wave has no clear wavelength, so the momentum spreads out. Let it spread, and the momentum sharpens. You can never have both narrow. That's Heisenberg. Better equipment won't help. It's what being a wave means.",
          items: [
            L(70, 300, 430, 300, 'dim', 0, { w: 1.4 }), L(540, 420, 900, 420, 'dim', 0, { w: 1.8 }), ...curve(70, 430, 160, packet, 'gold', { at: 1 }), ...curve(540, 900, 64, bell, 'blue', { at: 2 }),
            A('250', 432, `250+1.4*${SG}`, 432, 'gold', 1), A('250', 432, `250-1.4*${SG}`, 432, 'gold', 1), A('720', 452, `720+2380/${SG}`, 452, 'blue', 2), A('720', 452, `720-2380/${SG}`, 452, 'blue', 2), T(250, 458, '$\\Delta x$', 'gold', 1, { al: 'c', px: 24 }), T(720, 478, '$\\Delta p$', 'blue', 2, { al: 'c', px: 24 }),
            T(250, 140, 'where it is', 'gold', 1, { al: 'c' }), T(720, 140, 'its momentum', 'blue', 2, { al: 'c' }), T(480, 502, '$\\Delta x\\,\\Delta p \\ge h/4\\pi$', 'lime', 7, { al: 'c', px: 27 }) ] },
      ] },

      { t: 'Waves in a cage', sub: 'Why atoms have levels', s: [
        { k: 'draw', h: 'A box only fits some waves',
          n: "Now trap the electron between two walls. Its wave must be zero at both, like a guitar string. So only whole numbers of half waves fit. One, two, three. But a wavelength is a momentum, and a momentum is an energy. So only certain energies are allowed. They go up as n squared. And the lowest isn't zero. A trapped electron can never sit still.",
          items: [ { t: 'qbox', lev: 4, cx: 290, cy: 305, w: 400, hh: 370, at: 0 },
            T(600, 160, '$L = n\\,\\dfrac\\lambda2$', 'gold', 2, { px: 27 }), T(600, 255, '$p = \\dfrac{h}{\\lambda} = \\dfrac{nh}{2L}$', 'gold', 4, { px: 25 }), T(600, 358, '$E_n = \\dfrac{n^2h^2}{8mL^2}$', 'lime', 6, { px: 27 }), T(600, 450, '$E_1$ is not zero', 'rose', 7, { px: 22 }) ] },
        { k: 'q', q: 'An electron is in the lowest level of a box. The box is squeezed to half its length. The lowest energy is now',
          qn: 'An electron is in the lowest level of a box. Squeeze the box to half its length. What happens to the lowest energy?',
          o: ['half as big', 'the same', 'twice as big', 'four times as big'], c: 3, a: '$E_1 = \\dfrac{h^2}{8mL^2}$: half of $L$, four times $E$',
          w: ['Half the box, half the wavelength', 'Half the wavelength, twice the momentum', 'Energy goes as momentum squared: four times. "Twice" stops at the momentum'],
          an: "Four times. Half the length means half the wavelength, so twice the momentum, and energy goes as momentum squared. That cost is what stops atoms collapsing." },
        { k: 'draw', h: 'Wrap the wave round a proton',
          n: "An atom is a round cage. Wrap the electron's wave around the nucleus. On the left, four waves fit, and the end meets the beginning. On the right, four and a third. The ends don't match, and the wave fights itself. That orbit isn't allowed. So two pi r is n lambda. That was Bohr's rule for hydrogen. Put it with the pull of the proton, and out come the energies.",
          items: [
            { t: 'circle', x: 250, y: 300, r: 10, fill: 'rose', col: 'rose', at: 0 }, { t: 'circle', x: 250, y: 300, r: 120, col: 'dim', dash: [5, 6], w: 1.4, at: 1 }, ...wrap(250, 4, 'gold').map(q => Object.assign(q, { at: 2 })), T(250, 490, '$4$ waves: fits', 'gold', 2, { al: 'c', px: 22 }),
            { t: 'circle', x: 690, y: 300, r: 10, fill: 'rose', col: 'rose', at: 4 }, { t: 'circle', x: 690, y: 300, r: 120, col: 'dim', dash: [5, 6], w: 1.4, at: 4 }, ...wrap(690, 4.3333, 'blue').map(q => Object.assign(q, { at: 4 })), { t: 'circle', x: 810, y: 300, r: 36, col: 'rose', w: 3, at: 5 }, T(690, 490, '$4\\tfrac13$ waves: no', 'rose', 5, { al: 'c', px: 22 }),
            T(470, 300, '$2\\pi r = n\\lambda$', 'lime', 7, { al: 'c', px: 26 }) ] },
      ] },

      { t: 'The ladder in hydrogen', sub: 'Colours, X-rays and lasers', s: [
        { k: 'draw', h: 'Every colour is a fall',
          n: "Here they are: minus thirteen point six electronvolts, over n squared. Minus, because the electron is stuck. Zero means free. When it falls from one rung to another, one photon carries off exactly the difference. Falls to rung two make the colours you can see: red, blue green, violet. Falls to rung one are bigger, so those are ultraviolet. No rung between, no colour between. So each element has its own set of lines.",
          items: [
            ...[1, 2, 3, 4, 5].map(n => L(150, EY(n), 560, EY(n), 'lime', 0, { w: n < 4 ? 3 : 2 })), dash(150, 490 - 353.6, 560, 490 - 353.6, 'dim', 2),
            T(138, EY(1), '$n = 1$', 'lime', 0, { al: 'r' }), T(138, EY(2), '$2$', 'lime', 0, { al: 'r' }), T(138, EY(3) + 4, '$3$', 'lime', 0, { al: 'r' }), T(138, 126, '$0$: free', 'dim', 2, { al: 'r' }), T(165, EY(1) - 18, '$-13.6\\,\\text{eV}$', 'lime', 0), T(165, EY(2) + 20, '$-3.4\\,\\text{eV}$', 'lime', 0),
            ...[[3, 656.3, 310], [4, 486.1, 360], [5, 434, 410]].map(([n, l, x], i) => A(x, EY(n), x, EY(2) - 2, ['red', 'blue', 'violet'][i], 4, { w: 4 })), ...[[2, 460], [3, 510]].map(([n, x]) => A(x, EY(n), x, EY(1) - 2, 'dim', 5, { w: 4 })), T(600, 370, 'to rung $1$: ultraviolet', 'dim', 5),
            elec(310, `${f3(EY(3))}+${f3(EY(2) - EY(3))}*(${pos(TL + '-0.8')}-${pos(TL + '-1.3')})/0.5`, 4, { r: 8 }), photon(`(330+190*(${TL}-1.3))-1500*(1-${on(TL, 1.3, 3)})`, 205, 0, 17, 'red', 4),
            { t: 'rect', x: 636, y: 240, w: 290, h: 62, col: 'dim', fill: '#050908', lw: 1.6, at: 4 }, ...[[656.3, '#ff5a4a'], [486.1, '#4fd3e8'], [434, '#7a6bff'], [410.2, '#a45cf0']].map(([l, c], i) => L(SPEC(l), 244, SPEC(l), 298, c, 4 + i * .2, { w: 4 })), T(SPEC(656.3), 324, '$656$', 'red', 4, { al: 'c' }), T(SPEC(486.1) + 8, 324, '$486$', 'blue', 4.2, { al: 'c' }), T(SPEC(434) - 12, 324, '$434$', 'violet', 4.4, { al: 'c' }),
            T(640, 150, '$E_n = -\\dfrac{13.6\\,\\text{eV}}{n^2}$', 'gold', 0, { px: 27 }) ] },
        { k: 'calc', h: 'All the ways down', q: 'A hydrogen atom is in level $n = 4$. Find the wavelength it gives out when it falls to $n = 2$. How many different lines can a gas of such atoms give out on the way down, and which has the longest wavelength?',
          qn: 'A hydrogen atom is in level four. What wavelength does it give out when it falls to level two? How many different lines can a gas of such atoms give out on the way down, and which has the longest wavelength?',
          steps: [
            { s: '$E_4 - E_2 = 13.6\\left(\\dfrac14 - \\dfrac1{16}\\right) = 2.55\\,\\text{eV}$', why: 'big bracket first: it must come out positive', n: 'The difference is thirteen point six, times a quarter minus a sixteenth. Two point five five electronvolts.' },
            { s: '$\\lambda = \\dfrac{1243}{2.55} = 487\\,\\text{nm}$', why: 'blue-green', n: 'Twelve forty three over that is four hundred and eighty seven nanometres: blue green.' },
            { s: 'Pairs of levels from $4$: $\\dfrac{4 \\times 3}{2} = 6$ lines', why: '$4\\to3, 4\\to2, 4\\to1, 3\\to2, 3\\to1, 2\\to1$', n: 'Every pair of rungs is a possible fall. Four rungs make six pairs, so six lines.' },
            { s: 'Smallest gap, $4 \\to 3$: $0.661\\,\\text{eV}$, $\\lambda = 1880\\,\\text{nm}$', why: 'longest wavelength, smallest energy', n: 'The longest wavelength is the smallest gap. Not two to one, but four to three: infrared, near nineteen hundred nanometres.' } ] },
        { k: 'q', q: 'Hydrogen atoms in the lowest level are hit first by photons of $11.0\\,\\text{eV}$, then by electrons of $11.0\\,\\text{eV}$. The first jump needs $10.2\\,\\text{eV}$. Which can excite the atoms?',
          qn: 'Hydrogen atoms in the lowest level are hit first by photons of eleven electronvolts, then by electrons of eleven electronvolts. The first jump needs ten point two. Which of them can excite the atoms?',
          o: ['both', 'only the photons', 'only the electrons', 'neither'], c: 2, a: 'Only the electrons',
          w: ['A photon is all or nothing: $11.0$ matches no gap ($10.2$, $12.1$, $12.75\\ldots$)', 'An electron can pay $10.2$ and keep $0.8\\,\\text{eV}$', 'Above $13.6\\,\\text{eV}$ any photon works: the freed electron takes the change'],
          an: "Only the electrons. A photon is all or nothing, and eleven matches no gap, so it sails through. An electron can pay ten point two, and leave with the change." },
        { k: 'draw', h: 'Run the photoelectric effect backwards',
          n: "Fire electrons at metal, and light comes out: X-rays. An electron brakes, and can give all its energy to one photon, but never more. So the spectrum stops dead, at h c over e V. Raise the voltage, and that edge moves to shorter wavelengths. But these two spikes don't move. They're falls inside the metal's own atoms.",
          items: [
            { t: 'graph', x: 110, y: 130, w: 760, h: 330, xr: [0, 140], yr: [0, 1.05], fns: [{ f: xr(30, .3), a: 20, col: 'gold', w: 3.4 }], at: 1, dur: 2 }, { t: 'graph', x: 110, y: 130, w: 760, h: 330, xr: [0, 140], yr: [0, 1.05], acol: 'rgba(0,0,0,0)', fns: [{ f: xr(50, .56), a: 12, col: 'blue', w: 3.4 }], at: 3, dur: 2 },
            T(884, 484, 'wavelength (pm)', 'ink', 1, { al: 'r' }), T(124, 124, 'how much', 'ink', 1),
            A(110 + 760 * 41.4 / 140, 498, 110 + 760 * 41.4 / 140, 466, 'gold', 2), T(110 + 760 * 41.4 / 140 + 12, 502, '$41$', 'gold', 2), T(600, 400, '$30\\,\\text{kV}$', 'gold', 2), A(110 + 760 * 24.9 / 140, 498, 110 + 760 * 24.9 / 140, 466, 'blue', 3), T(110 + 760 * 24.9 / 140 - 12, 502, '$25$', 'blue', 3, { al: 'r' }), T(640, 300, '$50\\,\\text{kV}$', 'blue', 3),
            T(520, 180, 'spikes: the metal\'s own', 'rose', 5), T(600, 240, '$\\lambda_{\\min} = \\dfrac{hc}{eV}$', 'lime', 2.5, { px: 25 }) ] },
        { k: 'q', q: 'The voltage of an X-ray tube is doubled. The metal target stays the same. Then',
          qn: 'Double the voltage of an X-ray tube, and keep the same metal target. What happens to the spectrum?',
          o: ['the edge and the spikes both move to half the wavelength', 'the edge moves to half the wavelength, the spikes stay', 'the spikes move, the edge stays', 'nothing moves, it only gets brighter'], c: 1, a: 'The edge halves, the spikes stay put',
          w: ['$\\lambda_{\\min} = \\dfrac{hc}{eV}$: twice $V$, half $\\lambda_{\\min}$', 'Spikes come from levels in the target atoms, which do not know the voltage', 'Only brighter is what more current does'],
          an: "The edge halves, and the spikes stay. The edge is h c over e V. The spikes belong to the atoms, and the atoms don't know what voltage you chose. Only brighter is what you get from more current." },
        { k: 'draw', h: 'One photon becomes two',
          n: "Last one. Pump atoms up to a high rung where they can wait. Now a photon of exactly the right energy comes by. It doesn't get absorbed. It knocks an atom down, and out comes a copy: same colour, same direction, in step. Two become three, then four. Put mirrors at both ends, and the crowd runs up and down, growing. That's a laser. It only works if more atoms are up than down.",
          items: [
            { t: 'rect', x: 110, y: 130, w: 14, h: 330, col: 'ink', fill: 'rgba(200,215,225,.6)', at: 6 }, { t: 'rect', x: 836, y: 130, w: 10, h: 330, col: 'ink', fill: 'rgba(200,215,225,.25)', at: 6 }, T(117, 484, 'mirror', 'dim', 6, { al: 'c' }), T(840, 484, 'lets a little out', 'dim', 6, { al: 'c' }),
            ...[[200, 400], [290, 210], [330, 420], [440, 300], [500, 180], [590, 390], [700, 230], [740, 410]].flatMap(([x, y]) => { const k = AT.findIndex(a => a[0] === x); return [{ t: 'circle', x, y, r: 21, col: 'dim', w: 2, at: 0 }, k < 0 ? { t: 'circle', x, y, r: 12, fill: 'lime', col: 'lime', at: .5 } : { t: 'circle', x, y, r: 12, fill: 'lime', col: 'lime', at: .5, until: 1.5 }, ...(k < 0 ? [] : [{ t: 'circle', x, y, r: `12*${on(HX, -999, x)}+0.01`, fill: 'lime', col: 'lime', at: 1.5, dur: .1 }])]; }),
            photon(HX, 255, 0, 20, 'red', 1.5), ...AT.map(([x, y], i) => photon(`${HX}-2000*(1-${on(HX, x, 2000)})`, y, 0, 20, 'red', 1.5)),
            T(480, 506, 'perfect copies, in step', 'red', 4, { al: 'c', px: 22 }), T(480, 118, 'green: waiting up high', 'lime', .5, { al: 'c' }) ] },
      ] },

      { t: 'Exam practice', sub: 'The lamp again, with numbers', s: [
        { k: 'tip', oly: true, h: 'Why atoms are the size they are',
          p: 'Squeezed to size $r$, an electron needs $p \\approx \\dfrac{\\hbar}{r}$. Then $E \\approx \\dfrac{\\hbar^2}{2mr^2} - \\dfrac{ke^2}{r}$, least at $r = \\dfrac{\\hbar^2}{mke^2} = 0.053\\,\\text{nm}$. An estimate that lands on Bohr\'s radius by luck in the constant.',
          n: "Olympiad corner: guess the size of an atom. Squeeze an electron to a radius r, and its momentum is about h bar over r. Its kinetic energy grows as one over r squared, faster than the pull of the proton can pay for. Find the minimum, and you get zero point zero five three nanometres. Hitting Bohr's radius exactly is luck. The rough size isn't." },
        { k: 'tip', h: 'Words that earn marks',
          p: 'Say "one photon is absorbed by one electron". Intensity: photons per second per square metre. Keep electronvolts and joules apart. The slope of $V_s$ against $f$ is $h/e$.',
          n: "For the marks, write this sentence: one photon is absorbed by one electron. Keep electronvolts and joules apart. And say which graph you mean before you call its slope h." },
        { k: 'xq', ctx: 'A $2.0\\,\\text{mW}$ beam of ultraviolet light, $\\lambda = 330\\,\\text{nm}$, falls on potassium, which has a work function of $2.25\\,\\text{eV}$. One photon in a hundred frees an electron. ($hc/e = 1243\\,\\text{eV nm}$)',
          ctxn: 'A two milliwatt beam of ultraviolet light, three hundred and thirty nanometres, falls on potassium. Its work function is two point two five electronvolts. One photon in a hundred frees an electron.',
          parts: [
            { q: 'Explain why a red lamp, however bright, frees no electrons from potassium.', qn: 'Explain why a red lamp, however bright, frees no electrons from potassium.', m: 2,
              a: ['B1 One photon is absorbed by one electron, and a red photon has less energy than $\\phi$', 'B1 A brighter lamp only sends more photons, each with the same energy $hf$'],
              an: 'One mark for one photon, one electron, and a red photon having less than the work function. One for saying that brighter means more photons, not bigger ones.' },
            { q: 'Find the stopping voltage.', qn: 'Find the stopping voltage.', m: 2,
              a: ['M1 $hf = \\dfrac{1243}{330} = 3.77\\,\\text{eV}$', 'A1 $K_{\\max} = 3.77 - 2.25 = 1.52\\,\\text{eV}$, so $V_s = 1.52\\,\\text{V}$'],
              an: 'The photon brings three point seven seven electronvolts. Take away two point two five, and one point five two is left. So the stopping voltage is one point five two volts.' },
            { q: 'Find the largest current.', qn: 'Find the largest current.', m: 3,
              a: ['M1 Photons each second $= \\dfrac{P}{hf} = \\dfrac{2.0\\times10^{-3}}{3.77 \\times 1.60\\times10^{-19}} = 3.3\\times10^{15}$', 'M1 Electrons: $1\\%$ of that, each carrying $e$', 'A1 $I = 5.3\\times10^{-6}\\,\\text{A}$'], w: 'Joules here: change eV first.',
              an: 'Divide the power by the photon energy, in joules: three point three times ten to the fifteen photons a second. One in a hundred gives an electron. Times e, that is five point three microamps.' },
            { q: 'Find the de Broglie wavelength of the fastest electrons.', qn: 'Find the de Broglie wavelength of the fastest electrons.', m: 2,
              a: ['M1 $\\lambda = \\dfrac{h}{\\sqrt{2mK}} = \\dfrac{1.228}{\\sqrt{1.52}}\\,\\text{nm}$', 'A1 $\\lambda = 1.0\\,\\text{nm}$'],
              an: 'One point two two eight over the root of one point five two: one nanometre. Light went in as a lump, and what came out was a wave.' } ] },
        { k: 'sum', p: ['$E = hf$: brightness is how many, frequency is how big', '$hf = \\phi + K_{\\max}$; slope of $V_s$ against $f$ is $h/e$', '$p = h/\\lambda$ for light and for matter; electrons: $1.23\\,\\text{nm}/\\sqrt V$', 'A wave in a cage has levels: $\\dfrac{n^2h^2}{8mL^2}$, and $-\\dfrac{13.6\\,\\text{eV}}{n^2}$', 'One fall, one photon. X-rays stop at $hc/eV$'],
          n: "So, the red lamp. It was feeding small change to a machine that takes one coin at a time. Light waves come in lumps. Lumps of matter make waves. And a wave in a cage has levels, which is why hydrogen glows red. All of it hangs on one tiny number, h, and you can measure it with two lamps." },
      ] },
    ],
  });
})();
