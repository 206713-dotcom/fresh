// OFM Physics topic 31 · Thermodynamics and statistical physics (one lesson for the whole topic)
// Colours: hot and heat rose, cold blue, work and molecules gold, entropy lime, light gold2, infrared violet.
(function () {
  'use strict';
  const PI = Math.PI;
  const mod = (e, P) => `((${e})-${P}*floor((${e})/${P}))`;
  const A = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at, w: 2.6 }, o);
  const S = (x1, y1, x2, y2, col, at, o) => A(x1, y1, x2, y2, col, at, Object.assign({ hs: 0.01 }, o));          // a line whose ends may move
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 20 }, o);
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at, w: 2 }, o);
  const D = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, at, Object.assign({ dash: [6, 6], w: 1.8 }, o));
  const Re = (x, y, w, h, col, fill, at, o) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, o);
  const M = (x, y, r, col, at, o) => Object.assign({ t: 'mover', x, y, r, col, at }, o);
  const rnd = k => { const v = Math.sin(k * 127.1 + 31.7) * 43758.5453; return v - Math.floor(v); };

  // two films of one gas: 16 molecules set off from the left half and bounce about for 10 s; the second film runs the clock down
  const TAU = mod('t', 10), BACK = `(10-${TAU})`, bounce = (lo, w, u, v, tau) => `${lo}+abs(${mod(`${(u + w).toFixed(1)}+${v.toFixed(2)}*${tau}`, 2 * w)}-${w})`;
  // each one's speed is chosen so that after 10 s the gas fills the box evenly, some having bounced off a wall on the way
  const film = (x0, tau, at) => Array.from({ length: 16 }, (_, i) => { const u = 8 + 148 * ((i * .618 + .3) % 1), e = 340 * (((i * 7) % 16) + .5) / 16, w = 8 + 224 * ((i * .7549 + .1) % 1), f = 240 * (((i * 11) % 16) + .5) / 16, X = [e, -e, 680 - e][i % 3], Y = [480 - f, f, -f][(i >> 1) % 3]; return M(bounce(x0 + 10, 340, u, (X - u) / 10, tau), bounce(150, 240, w, (Y - w) / 10, tau), 8, i === 3 ? 'rose' : 'gold', at); });

  // going round a Carnot cycle in four steps, in time with the words: s runs 0 to 1 and back, T drops from 600 K to 300 K and back
  const ST = mod('0.23*t', 4), cl = u => `((abs(${u})-abs(${u}-1)+1)/2)`, SX = `(${cl(ST)}-${cl(`(${ST}-2)`)})`, TD = `(${cl(`(${ST}-1)`)}-${cl(`(${ST}-3)`)})`;
  const HH = `(55*exp(0.6*${SX})*(600/(600-300*${TD}))^1.5)`, hotOn = `(900*(1+sign(${ST}-1))/2)`, coldOn = `(900*(1-(1+sign(${ST}-2))*(1+sign(3-${ST}))/4))`;
  const gas = Array.from({ length: 12 }, (_, i) => M(`${(655 + 170 * rnd(i + 3)).toFixed(0)}+9*sin(${(2 + 2 * rnd(i + 40)).toFixed(2)}*t+${i})`, `462-${HH}*${(0.08 + 0.78 * (i + .5) / 12).toFixed(3)}`, 6, 'gold', 2));

  // an atmosphere drawn to its law: 70 molecules, scale height 8.7 km, 12.5 px to the kilometre
  const sky = Array.from({ length: 70 }, (_, i) => { const h = -109 * Math.log(1 - (i + .5) / 70), x = 90 + 310 * ((i * 0.6180) % 1); return M(`${x.toFixed(0)}+8*sin(${(1 + rnd(i)).toFixed(2)}*t+${i})`, `${(486 - Math.min(h, 372)).toFixed(0)}+3*cos(${(1.3 + rnd(i + 9)).toFixed(2)}*t+${i})`, 4.6, 'gold', 1); });

  // steps in the heat capacity of hydrogen against log10 T (a smoothed sketch)
  const CV = '1.5+1/(1+exp(-9*(x-2.05)))+1/(1+exp(-9*(x-3.3)))', GX = l => 120 + (l - 1) / 2.8 * 740;
  const ball = (x, y, at) => ({ t: 'circle', x, y, r: 12, col: 'gold', fill: 'gold', at });

  // black-body curves, scaled to the top of the 5000 K one (x in micrometres)
  const planck = K => `${(1 / 0.10746).toFixed(4)}*x^(0-5)/(exp(14.388/(x*${K / 1000}))-1)`;

  const rad = (x, y, r0, r1, n, col, at) => Array.from({ length: n }, (_, i) => { const a = (i + .5) * 2 * PI / n; return A(x + r0 * Math.cos(a), y - r0 * Math.sin(a), x + r1 * Math.cos(a), y - r1 * Math.sin(a), col, at, { w: 3 }); });

  // a broad arrow, its width standing for an amount
  const BA = (x1, y1, x2, y2, w, col, at, o) => { const l = Math.hypot(x2 - x1, y2 - y1), h = w * 1.1 + 8, W = w / 2, V = W + 8; return Object.assign({ t: 'art', x: x1, y: y1, rot: Math.atan2(y2 - y1, x2 - x1) * 180 / PI, paths: [{ d: `M0 ${-W} L${l - h} ${-W} L${l - h} ${-V} L${l} 0 L${l - h} ${V} L${l - h} ${W} L0 ${W} Z`, fill: col, col, w: 1 }], at }, o); };
  const bottle = (x, y, col, fill, o) => Object.assign({ t: 'art', x, y, paths: [{ d: 'M-46 0 L46 0 L46 78 L-46 78 Z', fill }, { d: 'M-26 -72 L26 -72 L26 -56 Q46 -46 46 -24 L46 78 L-46 78 L-46 -24 Q-46 -46 -26 -56 Z', col, w: 3 }] }, o);
  const WARM = 'rgba(246,165,138,.35)', COOL = 'rgba(140,200,255,.3)', two = [bottle(650, 250, 'rose', WARM), bottle(850, 250, 'blue', COOL), { t: 'text', x: 650, y: 352, s: '$90^\\circ\\text{C}$', col: 'rose', al: 'c', px: 21 }, { t: 'text', x: 850, y: 352, s: '$10^\\circ\\text{C}$', col: 'blue', al: 'c', px: 21 }];

  BVL.add('ofm-t31', {
    title: 'Thermodynamics and statistical physics',
    intro: 'Why does a gas never gather itself back into a corner? Count, and you have entropy. Entropy caps every engine, thins the air with height, decides how long milk keeps, and, with a little radiation, sets the temperature of a planet.',
    chapters: [
      { t: 'The film that runs backwards', sub: 'Which one is wrong?', s: [
        { k: 'draw', h: 'Two films of the same gas',
          n: "Here are two films of the same gas. One of them is running backwards. You can tell which in a second. Gas spreads out. It doesn't gather itself into half of a box. But now watch just the rose molecule. It flies straight and it bounces, and backwards that looks just as good. Every collision in both films obeys every law of motion. So which law does the second film break?",
          items: [
            Re(70, 140, 360, 260, 'ink', 'rgba(232,189,98,.06)', 0), Re(530, 140, 360, 260, 'ink', 'rgba(232,189,98,.06)', 0), D(250, 140, 250, 400, 'dim', 0), D(710, 140, 710, 400, 'dim', 0), ...film(70, TAU, 0), ...film(530, BACK, 0),
            T(250, 430, 'film A', 'ink', 1, { al: 'c' }), T(710, 430, 'film B', 'ink', 1, { al: 'c' }), T(250, 465, 'forwards', 'lime', 3, { al: 'c' }), T(710, 465, 'backwards', 'rose', 4, { al: 'c' }), T(480, 505, 'each bounce is fine both ways', 'gold', 6, { al: 'c' }) ] },
        { k: 'draw', h: 'Count the ways',
          n: "None of them. It's just outnumbered. Take four molecules. There's one way to have all of them on the left. There are six ways to split them two and two. Now take a hundred. One way to be all on the left, out of two to the hundred. Shuffle them a billion times a second, and you'd wait about forty trillion years. Real gas has ten to the twenty three. That's the whole second law: the mixed-up states win because there are so many of them.",
          items: [
            { t: 'chart', x: 70, y: 150, w: 400, h: 290, vals: [1, 4, 6, 4, 1], labels: ['4 left', '3 left', '2 left', '1 left', '0 left'], cols: ['rose', 'gold', 'lime', 'gold', 'gold'], max: 6.6, at: 2 }, T(270, 490, 'four molecules: $16$ ways', 'ink', 2, { al: 'c' }),
            { t: 'graph', x: 560, y: 160, w: 330, h: 280, xr: [0, 1], yr: [0, 1.1], xt: [[0, 'none'], [0.5, 'half'], [1, 'all']], fns: [{ f: 'exp(-8*(x-0.5)^2)', col: 'dim' }, { f: 'exp(-200*(x-0.5)^2)', col: 'gold', fill: 'rgba(232,189,98,.2)' }], seq: true, at: 5, dur: 3 }, T(725, 490, 'share of them on the left', 'ink', 5, { al: 'c' }),
            T(590, 205, 'four', 'dim', 5.4), T(800, 180, 'a hundred', 'gold', 5.6), T(700, 125, 'all on the left: $2^{-100} \\approx 10^{-30}$', 'rose', 6, { al: 'c' }) ] },
      ] },

      { t: 'Entropy', sub: 'Counting, and heat over temperature', s: [
        { k: 'eq', h: 'From counting to a number you can measure', lines: ['S = k_B\\ln\\Omega', '\\Omega \\to 2^N\\,\\Omega \\;\\Rightarrow\\; \\Delta S = Nk_B\\ln2 = nR\\ln2', 'dS = \\frac{dQ_{\\text{rev}}}{T}', '\\Delta S_{\\text{total}} \\ge 0'], box: 3, at: [0, 2, 4, 6],
          note: '$\\Omega$: the number of ways. Equality only for a reversible change.',
          n: "Call the number of ways omega. Entropy is its logarithm, times Boltzmann's constant. Let a gas double its volume: each molecule has twice as many places, so entropy grows by N k log two. That's the same as n R log two. You can also get it from heat: a little heat, over the temperature it comes in at, along a reversible path. Same number. And the law is: the total never goes down." },
        { k: 'draw', h: 'Why heat runs downhill',
          n: "Let twelve hundred joules flow from a block at four hundred kelvin to one at three hundred. The hot block loses twelve hundred over four hundred: three joules per kelvin. The cold one gains twelve hundred over three hundred: four. The heat is the same, but it counts for more where it's cold. So entropy goes up by one. Run it backwards, and you'd lose one. That's why it never happens.",
          items: [
            Re(80, 150, 250, 180, 'rose', 'rgba(246,165,138,.22)', 0), Re(630, 150, 250, 180, 'blue', 'rgba(140,200,255,.18)', 0), T(205, 240, '$400\\,\\text{K}$', 'rose', 0, { al: 'c', px: 26 }), T(755, 240, '$300\\,\\text{K}$', 'blue', 0, { al: 'c', px: 26 }),
            A(345, 220, 615, 220, 'gold', 0, { w: 5, hs: 16 }), { t: 'flow', pts: [[345, 250], [615, 250]], speed: 70, n: 7, r: 6, at: 0 }, T(480, 190, '$Q = 1200\\,\\text{J}$', 'gold', 0, { al: 'c' }),
            T(205, 380, '$-\\dfrac{1200}{400} = -3.0\\,\\text{J K}^{-1}$', 'rose', 1, { al: 'c', px: 23 }), T(755, 380, '$+\\dfrac{1200}{300} = +4.0\\,\\text{J K}^{-1}$', 'blue', 2, { al: 'c', px: 23 }), T(480, 460, 'total: $+1.0\\,\\text{J K}^{-1}$', 'lime', 4, { al: 'c', px: 26 }),
            A(615, 300, 345, 300, 'dim', 5, { w: 4 }), { t: 'strike', x1: 440, y1: 275, x2: 520, y2: 325, at: 6 } ] },
        { k: 'tip', warn: true, h: 'No heat does not mean no entropy', wrong: 'A gas bursts into a vacuum: $Q = 0$, so $\\Delta S = 0$.', strikeAt: 1,
          p: '$dQ/T$ works only along a reversible path. Entropy depends only on the state, so invent a slow path between the same two states: $\\Delta S = nR\\ln\\dfrac{V_2}{V_1}$.',
          n: "Gas bursts into an empty box. No heat, so no entropy change? Wrong. Heat over temperature only works along a reversible path, and this was anything but. Entropy depends only on where you end up. So invent a slow path to the same place, and use that." },
        { k: 'calc', h: 'Mixing hot and cold', q: '$0.50\\,\\text{kg}$ of water at $90^\\circ\\text{C}$ is mixed with $0.50\\,\\text{kg}$ at $10^\\circ\\text{C}$ in a flask. Find the change in total entropy. ($c = 4180\\,\\text{J kg}^{-1}\\text{K}^{-1}$)',
          qn: 'Half a kilogram of water at ninety degrees is mixed with half a kilogram at ten degrees, in a flask. Find the change in total entropy.',
          fig: [...two, { t: 'text', x: 750, y: 430, s: 'mixed: $50^\\circ\\text{C}$, and $+32\\,\\text{J K}^{-1}$', col: 'lime', al: 'c', step: 4 }],
          steps: [
            { s: '$T_f = 50^\\circ\\text{C} = 323.15\\,\\text{K}$; each half: $C = mc = 2090\\,\\text{J K}^{-1}$', why: 'equal masses meet in the middle; kelvin from here on', n: 'Equal masses meet in the middle, at fifty. Turn that into kelvin now, before you forget.' },
            { s: '$\\Delta S = \\displaystyle\\int\\frac{C\\,dT}{T} = C\\ln\\frac{T_f}{T_i}$', why: 'T changes as the heat goes in, so add it up', n: 'The temperature changes as the heat goes in, so add up C d T over T. That makes a logarithm.' },
            { s: 'Hot: $2090\\ln\\dfrac{323.15}{363.15} = -243.9$', why: 'it cools: a loss', n: 'The hot half loses two hundred and forty four joules per kelvin.' },
            { s: 'Cold: $2090\\ln\\dfrac{323.15}{283.15} = +276.2$', why: 'same heat, at a lower temperature', n: 'The cold half gains two hundred and seventy six.' },
            { s: '$\\Delta S = +32\\,\\text{J K}^{-1}$', why: 'positive: it will not unmix', n: 'The total is up thirty two. Positive, as it must be. Remember these two bottles. We could have done something better with them.' } ] },
        { k: 'q', q: 'Water in a freezer turns to ice, and its entropy falls. Which is true?',
          qn: 'Water in a freezer turns to ice, and its entropy falls. What does that say about the second law?',
          o: ['It breaks the second law', 'Nothing: the kitchen gains more entropy than the water loses', 'Nothing: the law is only for gases', 'The entropy of the water does not really fall'], c: 1, a: 'The law is about the total',
          w: ['The water does lose entropy: it gives out heat', 'But the freezer pushes that heat, and its own work as well, into the kitchen', '$\\Delta S \\ge 0$ is for an isolated system, and the water is not one'],
          an: "Nothing at all. The water loses entropy, really. But the freezer pumps that heat out of the back, with its own electrical work on top, and the kitchen gains more. The law is about the total." },
      ] },

      { t: 'The ceiling on every engine', sub: 'Carnot, in one line of counting', s: [
        { k: 'draw', h: 'An engine has to pay the cold side',
          n: "An engine takes heat from something hot, and turns it into work. Why not all of it? Count entropy. Take in twelve hundred joules at six hundred kelvin, and the hot side loses two joules per kelvin. Work carries no entropy at all. The engine is back where it began, so it can't hide any. So the cold side must gain at least two. At three hundred kelvin, that costs six hundred joules. Half your heat, gone, before any friction.",
          items: [
            Re(250, 112, 380, 56, 'rose', 'rgba(246,165,138,.25)', 0), T(440, 140, 'hot: $600\\,\\text{K}$', 'rose', 0, { al: 'c', px: 23 }), Re(250, 450, 380, 56, 'blue', 'rgba(140,200,255,.2)', 0), T(440, 478, 'cold: $300\\,\\text{K}$', 'blue', 0, { al: 'c', px: 23 }),
            { t: 'circle', x: 440, y: 305, r: 52, col: 'ink', fill: 'rgba(10,25,20,.8)', w: 3, at: 0 }, T(440, 305, 'engine', 'ink', 0, { al: 'c' }),
            BA(440, 171, 440, 250, 32, 'rose', 0), BA(496, 305, 622, 305, 16, 'gold', 0), T(636, 305, 'work $= 600\\,\\text{J}$ at best', 'gold', 7), T(470, 205, '$1200\\,\\text{J}$', 'rose', 3),
            T(225, 140, '$-\\dfrac{1200}{600} = -2.0$', 'rose', 3, { al: 'r', px: 21 }), T(225, 478, 'gain $\\ge 2.0$', 'blue', 6, { al: 'r', px: 21 }), BA(440, 361, 440, 447, 16, 'blue', 6), T(470, 395, '$2.0 \\times 300 = 600\\,\\text{J}$', 'blue', 7), T(636, 345, 'no entropy in work', 'lime', 4) ] },
        { k: 'eq', h: 'The Carnot limit', lines: ['-\\frac{Q_h}{T_h} + \\frac{Q_c}{T_c} \\ge 0 \\;\\Rightarrow\\; \\frac{Q_c}{Q_h} \\ge \\frac{T_c}{T_h}', '\\eta = 1 - \\frac{Q_c}{Q_h} \\le 1 - \\frac{T_c}{T_h}', '\\text{heat pump: } \\frac{Q_h}{W} \\le \\frac{T_h}{T_h - T_c}'], box: 1, at: [0, 1, 3],
          note: 'Any engine, any fuel, any working substance. Kelvin only.',
          n: "With letters: the cold side's share of the heat is at least T cold over T hot. So the efficiency is at most one minus T cold over T hot. Notice what isn't there: the fuel, the gas, the design. Run it backwards and you have a heat pump, which can give you many times the work you put in." },
        { k: 'draw', h: 'The best engine is a rectangle',
          n: "What does the best one look like? Plot temperature against entropy, and it's just a box. Take heat in slowly, on the hot plate, and the gas expands. Then lag the cylinder: it goes on expanding, and cools. Then squeeze it on the cold plate, and heat leaves. Lag it again, squeeze, and it's hot again. The area under the top is the heat in. The area under the bottom is the heat out. The box itself is the work.",
          items: [
            A(80, 460, 530, 460, 'dim', 0, { w: 2 }), A(80, 460, 80, 120, 'dim', 0, { w: 2 }), T(520, 485, 'entropy', 'ink', 0, { al: 'r' }), T(92, 118, 'temperature', 'ink', 0),
            Re(150, 170, 300, 145, 'rgba(0,0,0,0)', 'rgba(232,189,98,.28)', 8), Re(150, 315, 300, 145, 'rgba(0,0,0,0)', 'rgba(140,200,255,.16)', 7), T(300, 245, 'work', 'gold', 8, { al: 'c', px: 24 }), T(300, 390, 'heat out', 'blue', 7, { al: 'c', px: 24 }),
            A(150, 170, 450, 170, 'rose', 1, { w: 4 }), A(450, 170, 450, 315, 'ink', 1, { w: 3 }), A(450, 315, 150, 315, 'blue', 1, { w: 4 }), A(150, 315, 150, 170, 'ink', 1, { w: 3 }), T(70, 170, '$T_h$', 'rose', 1, { al: 'r' }), T(70, 315, '$T_c$', 'blue', 1, { al: 'r' }),
            M(`150+300*${SX}`, `170+145*${TD}`, 10, 'ink', 2), L(630, 150, 630, 472, 'ink', 1, { w: 5 }), L(850, 150, 850, 472, 'ink', 1, { w: 5 }), L(630, 472, 850, 472, 'ink', 1, { w: 5 }),
            S(638, `462-${HH}`, 842, `462-${HH}`, 'ink', 2, { w: 12 }), S(740, `456-${HH}`, 740, `400-${HH}`, 'dim', 2, { w: 8 }), ...gas, S(`640+${hotOn}`, 494, `840+${hotOn}`, 494, 'rose', 2, { w: 16 }), S(`640+${coldOn}`, 494, `840+${coldOn}`, 494, 'blue', 2, { w: 16 }) ] },
        { k: 'calc', h: 'The same two bottles', q: 'Take the same water: $0.50\\,\\text{kg}$ at $90^\\circ\\text{C}$ and $0.50\\,\\text{kg}$ at $10^\\circ\\text{C}$. Instead of mixing them, run an engine between them until they are equally warm. What is the most work you can get?',
          qn: 'Take the same two bottles, at ninety degrees and ten degrees. Instead of mixing them, run an engine between them until they are equally warm. What is the most work you can get?',
          fig: [...two, BA(700, 262, 722, 262, 10, 'rose'), { t: 'circle', x: 750, y: 262, r: 25, col: 'ink', w: 3 }, BA(778, 262, 801, 262, 8, 'blue'), Object.assign(BA(750, 291, 750, 400, 12, 'gold'), { step: 2 }), { t: 'text', x: 750, y: 430, s: '$10.4\\,\\text{kJ}$ of work', col: 'gold', al: 'c', step: 3 }, { t: 'text', x: 750, y: 465, s: 'both end at $47.5^\\circ\\text{C}$', col: 'dim', al: 'c', step: 1 }],
          steps: [
            { s: 'Most work: reversible, so $\\Delta S = C\\ln\\dfrac{T_f}{T_1} + C\\ln\\dfrac{T_f}{T_2} = 0$', why: 'any entropy made is work thrown away', n: 'The most work means no entropy made. So the two changes add to nought.' },
            { s: '$T_f^2 = T_1T_2$, so $T_f = \\sqrt{363.15\\times283.15} = 320.66\\,\\text{K}$', why: 'not the average: $47.5^\\circ\\text{C}$', n: 'The logs combine, and T final is the root of the product. Forty seven point five degrees, not fifty.' },
            { s: '$W = C(T_1 + T_2 - 2T_f)$', why: 'energy that left the water, as work', n: 'Energy is missing from the water. Where did it go? It left as work: C times T one plus T two, minus two T final.' },
            { s: '$W = 2090(646.30 - 641.33) = 1.04\\times10^4\\,\\text{J}$', why: 'keep five figures: two close numbers are subtracted', n: "That's ten point four kilojoules. Keep your figures, because you're subtracting two close numbers. Enough to lift you about fifteen metres off the ground. Mixing threw all of it away." } ] },
        { k: 'q', q: 'An engine runs between $327^\\circ\\text{C}$ and $27^\\circ\\text{C}$. Its greatest possible efficiency is',
          qn: 'An engine runs between three hundred and twenty seven degrees Celsius, and twenty seven. What is its greatest possible efficiency?',
          o: ['$8\\%$', '$50\\%$', '$92\\%$', '$100\\%$, without friction'], c: 1, a: '$1 - \\dfrac{300}{600} = 50\\%$',
          w: ['In kelvin: $600$ and $300$', '$92\\%$ puts Celsius into the formula; $8\\%$ is that mistake without the $1 -$', 'Friction is not the limit here: entropy is'],
          an: "Fifty percent. In kelvin that's six hundred and three hundred. Ninety two percent is what you get from Celsius, and if you believed it, you'd be rich. A hundred percent forgets that the cold side has to be paid, even with no friction." },
        { k: 'tip', oly: true, h: 'The best engine is useless', p: 'At the Carnot limit heat crosses no temperature gap, so it takes for ever: zero power. Let heat flow in and out through equal resistances, ask for the most power instead, and $\\eta = 1 - \\sqrt{\\dfrac{T_c}{T_h}}$.',
          n: "One catch. At the Carnot limit, heat crosses no temperature gap, so it never gets anywhere. Perfect efficiency, no power. Ask for the most power instead, and the answer has a square root in it. For our engine, twenty nine percent, and real power stations sit closer to that." },
      ] },

      { t: 'The Boltzmann factor', sub: 'How rare is it to have a lot of energy?', s: [
        { k: 'draw', h: 'Why the air thins out',
          n: "Climb, and there's less air. Here's a column of it, each dot a molecule. Gravity would pile them all on the floor. Jostling would spread them evenly. The truce is this curve: every eight point seven kilometres, the density falls by the same factor, e. At the top of Everest you have a bit over a third. The fraction is e to the minus m g h over k T: energy, over k T.",
          items: [
            L(70, 496, 430, 496, 'ink', 1, { w: 4 }), ...sky, L(70, 110, 70, 496, 'dim', 1, { w: 1.6 }), D(70, 376, 430, 376, 'lime', 5), T(446, 376, '$8.8\\,\\text{km}$', 'lime', 5), T(446, 490, 'sea level', 'dim', 1),
            { t: 'graph', x: 600, y: 150, w: 290, h: 280, xr: [0, 30], yr: [0, 1.1], xt: [[8.7, '8.7 km'], [17.4, '17.4'], [26.1, '26.1']], yt: [[0.37, '37%'], [1, '1']], fns: [{ f: 'exp(-x/8.7)', col: 'gold' }], guides: [{ x: 8.7, y1: 0.368 }, { y: 0.368, x1: 8.7 }], trace: { f: 0, x: '15-15*cos(0.6*t)' }, at: 4 },
            T(615, 128, 'density', 'gold', 4), T(890, 478, 'height', 'ink', 4, { al: 'r' }), T(700, 215, '$e^{-mgh/k_BT}$', 'gold', 6, { px: 27 }) ] },
        { k: 'draw', h: 'One factor for everything',
          n: "And it isn't only air. For any energy at all, from the height of a molecule to an electron in an atom, the chance of a state falls off as e to the minus E over k T. Here are a thousand molecules on a ladder of levels. When it's cold, nearly all sit at the bottom. Warm it up, and they spread upwards. But a higher level never holds more than a lower one. Not at any temperature.",
          items: [
            { t: 'chart', x: 70, y: 150, w: 530, h: 310, vals: [636, 234, 86, 32, 12], to: [381, 256, 171, 115, 77], toAt: 4, labels: ['bottom', 'level 1', 'level 2', 'level 3', 'level 4'], cols: ['blue', 'blue', 'gold', 'rose', 'rose'], max: 700, at: 2 },
            T(630, 180, '$P \\propto e^{-E/k_BT}$', 'gold', 1, { px: 27 }), T(630, 260, 'cold: $k_BT =$ one step', 'blue', 3, { until: 4 }), T(630, 260, 'warm: $k_BT = 2.5$ steps', 'rose', 4), T(630, 340, 'always falling', 'lime', 5) ] },
        { k: 'calc', h: 'How long does milk keep?', q: 'Suppose milk turns sour in $12$ hours at $25^\\circ\\text{C}$, but keeps $7$ days at $4^\\circ\\text{C}$. How long will it keep in a tired fridge at $10^\\circ\\text{C}$? (rate $\\propto e^{-E_a/k_BT}$)',
          qn: 'Suppose milk turns sour in twelve hours at twenty five degrees, but keeps for seven days at four degrees. How long will it keep in a tired fridge, at ten degrees? The rate goes as e to the minus the barrier over k T.',
          steps: [
            { s: 'Ratio of rates: $\\dfrac{7\\times24}{12} = 14$', why: 'the time is one over the rate', n: 'Seven days against twelve hours. The warm milk goes fourteen times as fast.' },
            { s: '$\\ln14 = \\dfrac{E_a}{k_B}\\left(\\dfrac1{277.15} - \\dfrac1{298.15}\\right)$, so $\\dfrac{E_a}{k_B} = 1.04\\times10^4\\,\\text{K}$', why: 'divide the two rates and take logs', n: 'Divide the two rates, and take logs. The barrier over k is ten thousand four hundred kelvin. Never mind what the barrier is. We only need that number.' },
            { s: '$\\dfrac{\\text{rate}_{10}}{\\text{rate}_{4}} = e^{\\,10384\\left(\\frac1{277.15} - \\frac1{283.15}\\right)} = 2.2$', why: 'the same formula, from $4$ to $10^\\circ\\text{C}$', n: 'Now go from four degrees to ten. The rate goes up by two point two.' },
            { s: 'It keeps $\\dfrac{7}{2.2} = 3.2$ days', why: 'six degrees cost more than half the time', n: 'So it keeps three point two days. Six degrees warmer, and more than half the time is gone.' } ] },
        { k: 'q', q: 'Atoms have two levels, with one state each. The gas is made hotter and hotter. The fraction in the upper level tends to',
          qn: 'Atoms have just two levels, with one state each. You make the gas hotter and hotter. What does the fraction in the upper level tend to?',
          o: ['$0$', '$\\tfrac12$', '$1$', 'It depends on the gap'], c: 1, a: '$\\tfrac12$: $\\dfrac{N_2}{N_1} = e^{-\\Delta E/k_BT} \\to 1$',
          w: ['As $T \\to \\infty$ the exponent goes to $0$, so the two levels fill equally', '$1$ would need more above than below: the factor is never more than $1$', 'The gap decides how hot is hot, not where it ends'],
          an: "A half. The factor climbs towards one, so the levels fill equally, and it stops there. All of them in the top is the tempting one, but heat alone never puts more above than below. Lasers have to cheat." },
      ] },

      { t: 'Frozen motion', sub: 'Why hydrogen forgets how to spin', s: [
        { k: 'draw', h: 'Half k T for each way to move',
          n: "Now warm some hydrogen, from very cold. At first its molecules only fly about: three directions, half k T each, so a heat capacity of three halves R. Near a hundred kelvin, something wakes up. They start to spin, about two axes, and you get five halves. In the thousands, they begin to vibrate, and there's seven halves. Why the steps? Spin comes in rungs, like our ladder. When k T is smaller than the first rung, hardly anyone gets on.",
          items: [
            { t: 'graph', x: 120, y: 285, w: 740, h: 185, xr: [1, 3.8], yr: [0, 4], xt: [[1, '10 K'], [2, '100 K'], [3, '1000 K']], yt: [[1.5, '3/2'], [2.5, '5/2'], [3.5, '7/2']], fns: [{ f: CV, col: 'lime' }], trace: { f: 0, x: '2.4-1.4*cos(0.35*t)' }, grid: true, at: 1 },
            T(46, 268, '$C_V / R$', 'lime', 1), T(860, 508, 'temperature', 'ink', 1, { al: 'r' }),
            ...[-16, 16].map(d => M(`${GX(1.45).toFixed(0)}+60*sin(0.9*t)+${d}`, '175+22*sin(1.4*t)', 12, 'gold', 1)), S(`${GX(1.45).toFixed(0)}+60*sin(0.9*t)-16`, '175+22*sin(1.4*t)', `${GX(1.45).toFixed(0)}+60*sin(0.9*t)+16`, '175+22*sin(1.4*t)', 'gold', 1, { w: 5 }), T(GX(1.45), 238, 'flies: $3\\times\\tfrac12$', 'ink', 1, { al: 'c' }),
            { t: 'art', x: GX(2.65), y: 170, rot: '110*t', paths: [{ d: 'M-26 0 L26 0', col: 'gold', w: 5 }, { d: 'M-38 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 Z', fill: 'gold' }, { d: 'M14 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 Z', fill: 'gold' }], at: 3 }, T(GX(2.65), 238, 'spins: $+\\,2\\times\\tfrac12$', 'ink', 3, { al: 'c' }),
            M(`${GX(3.57).toFixed(0)}-28-10*sin(7*t)`, 170, 12, 'gold', 4), M(`${GX(3.57).toFixed(0)}+28+10*sin(7*t)`, 170, 12, 'gold', 4), S(`${GX(3.57).toFixed(0)}-28-10*sin(7*t)`, 170, `${GX(3.57).toFixed(0)}+28+10*sin(7*t)`, 170, 'dim', 4, { w: 3 }), T(GX(3.57), 238, 'vibrates: $+\\,2\\times\\tfrac12$', 'ink', 4, { al: 'c' }) ] },
        { k: 'q', q: 'You heat nitrogen at room temperature in a sealed steel bottle. What fraction of the heat goes into spinning the molecules?',
          qn: 'You heat nitrogen, at room temperature, in a sealed steel bottle. What fraction of the heat goes into spinning its molecules?',
          o: ['$\\tfrac13$', '$\\tfrac25$', '$\\tfrac27$', '$\\tfrac35$'], c: 1, a: '$\\tfrac25$',
          w: ['Flying takes $3$ shares, spinning takes $2$: five in all, each $\\tfrac12k_BT$', '$\\tfrac27$ counts vibration, which is still frozen; $\\tfrac13$ gives spin one axis too many', '$\\tfrac35$ is the share that goes into flying'],
          an: "Two fifths. Three shares for flying, two for spinning, and they're all equal. Two sevenths is for people who let it vibrate, and at room temperature that's still frozen." },
      ] },

      { t: 'Glowing things', sub: 'From a star to a planet', s: [
        { k: 'draw', h: 'Hotter: bluer, and far brighter',
          n: "Everything warm glows. Here's the light from a body at three thousand kelvin, by wavelength. Most of it is infrared. At four thousand, the peak slides left. At five thousand, it's in the visible. Peak wavelength times temperature never changes: that's Wien's law. But look at the areas. The total power goes as the fourth power of T. Stefan and Boltzmann.",
          items: [
            Re(90 + (0.4 - 0) / 2.6 * 560, 130, 0.3 / 2.6 * 560, 320, 'rgba(0,0,0,0)', 'rgba(245,220,162,.13)', 1), T(90 + 0.55 / 2.6 * 560, 478, 'visible', 'gold2', 1, { al: 'c', px: 18 }),
            { t: 'graph', x: 90, y: 130, w: 560, h: 320, xr: [0, 2.6], yr: [0, 1.08], xt: [[1, '1'], [2, '2']], fns: [{ f: planck(3000), a: .15, col: 'rose', fill: 'rgba(246,165,138,.25)' }], at: 1 }, T(650, 500, 'wavelength, micrometres', 'ink', 1, { al: 'r' }),
            { t: 'graph', x: 90, y: 130, w: 560, h: 320, xr: [0, 2.6], yr: [0, 1.08], fns: [{ f: planck(4000), a: .15, col: 'gold' }], at: 3 }, { t: 'graph', x: 90, y: 130, w: 560, h: 320, xr: [0, 2.6], yr: [0, 1.08], fns: [{ f: planck(5000), a: .15, col: 'blue' }], at: 4 },
            T(700, 200, '$3000\\,\\text{K}$', 'rose', 1, { px: 22 }), T(700, 165, '$4000\\,\\text{K}$', 'gold', 3, { px: 22 }), T(700, 130, '$5000\\,\\text{K}$', 'blue', 4, { px: 22 }), T(660, 280, '$\\lambda_{\\max}T = 2.90\\,\\text{mm K}$', 'lime', 5, { px: 21 }), T(660, 360, '$P = \\varepsilon\\sigma AT^4$', 'gold', 7, { px: 26 }), T(660, 420, '$\\sigma = 5.67\\times10^{-8}$', 'dim', 7, { px: 19 }) ] },
        { k: 'draw', h: 'A planet catches with its shadow',
          n: "So how warm is a planet? Sunlight comes in on one side. What it catches is what would have hit its shadow: a flat disc, pi R squared. But it glows from its whole skin, four pi R squared. Set the two equal. The planet's size cancels, and the four stays. For the Earth, which reflects thirty percent, you get two hundred and fifty five kelvin. That's minus eighteen Celsius. We're clearly not that cold.",
          items: [
            { t: 'circle', x: 440, y: 290, r: 85, col: 'blue', fill: 'rgba(140,200,255,.28)', w: 3, at: 0 }, ...[-68, -34, 0, 34, 68].map(d => A(70, 290 + d, 440 - Math.sqrt(85 * 85 - d * d) - 8, 290 + d, 'gold', 1, { w: 2.6 })), ...[-68, -34, 0, 34, 68].map(d => ({ t: 'flow', pts: [[70, 290 + d], [440 - Math.sqrt(85 * 85 - d * d), 290 + d]], speed: 90, n: 5, col: 'gold2', at: 1 })),
            { t: 'path', pts: [[440, 205], [900, 205], [900, 375], [440, 375]], col: 'dim', dash: [6, 6], w: 1.8, at: 2 }, T(690, 180, 'the shadow: $\\pi R^2$', 'gold', 2, { al: 'c' }), ...rad(440, 290, 94, 134, 12, 'violet', 3), T(440, 458, 'the whole skin: $4\\pi R^2$', 'violet', 3, { al: 'c' }),
            T(480, 502, '$(1-a)\\,S\\,\\pi R^2 = 4\\pi R^2\\,\\sigma T^4$', 'lime', 4, { px: 23, al: 'c' }), T(720, 270, '$T = 255\\,\\text{K}$', 'ink', 6, { al: 'c', px: 28 }), T(720, 325, '$S = 1370\\,\\text{W m}^{-2}$, $a = 0.30$', 'dim', 6, { px: 18, al: 'c' }) ] },
        { k: 'draw', h: 'A blanket that glows both ways',
          n: "Add air. Sunlight passes straight through: two hundred and forty watts on each square metre. But suppose the air soaks up all the infrared from the ground. Space must still get two hundred and forty, and only the air can send it. A layer glows both ways, so the same comes down. Now the ground receives double, and must give out double. Its temperature goes up by the fourth root of two: three hundred and three kelvin. Real air leaks a bit, so we sit at two eighty eight.",
          items: [
            Re(60, 440, 840, 60, 'green', 'rgba(159,224,182,.16)', 0), Re(60, 245, 840, 46, 'blue', 'rgba(140,200,255,.18)', 0), T(884, 268, 'one layer of air', 'blue', 0, { al: 'r' }), T(884, 470, 'ground', 'green', 0, { al: 'r' }), T(884, 125, 'space', 'dim', 0, { al: 'r' }),
            BA(150, 110, 150, 437, 14, 'gold', 1), T(168, 180, '$240$ sunlight', 'gold', 1), BA(560, 437, 560, 294, 28, 'violet', 2), BA(350, 242, 350, 112, 14, 'violet', 3), T(368, 180, '$240$ to space', 'violet', 3), BA(350, 294, 350, 437, 14, 'violet', 4), T(368, 365, '$240$ down', 'violet', 4), T(584, 365, '$480$ up', 'violet', 5),
            T(690, 365, '$T = 2^{1/4}\\times255$', 'lime', 6, { px: 22 }), T(690, 405, '$= 303\\,\\text{K}$', 'lime', 6, { px: 22 }), T(620, 180, 'layer: $255\\,\\text{K}$', 'blue', 4) ] },
        { k: 'q', q: 'A planet is moved to twice its distance from its star. Nothing else changes. Its temperature in kelvin is multiplied by',
          qn: 'Move a planet to twice its distance from its star, and change nothing else. What happens to its temperature, in kelvin?',
          o: ['$\\tfrac14$', '$\\tfrac12$', '$\\tfrac{1}{\\sqrt2}$', '$\\tfrac{1}{2^{1/4}}$'], c: 2, a: '$\\times\\dfrac{1}{\\sqrt2} = 0.71$',
          w: ['The light it gets falls to $\\tfrac14$', '$T^4 \\propto \\tfrac14$, so $T \\propto \\left(\\tfrac14\\right)^{1/4} = \\tfrac{1}{\\sqrt2}$', '$\\tfrac14$ forgets the fourth root; $2^{-1/4}$ forgets that light falls as $1/d^2$'],
          an: "Over root two. The light falls to a quarter, and the fourth root of a quarter is one over root two. A quarter forgets the fourth root. The last one forgets that light spreads out as one over d squared." },
      ] },

      { t: 'Put it together', sub: 'A planet of your own', s: [
        { k: 'xq', ctx: 'A star has surface temperature $4000\\,\\text{K}$ and radius $5.0\\times10^8\\,\\text{m}$. A planet $5.0\\times10^{10}\\,\\text{m}$ away reflects $20\\%$ of the light. Its air is nitrogen, $m = 4.65\\times10^{-26}\\,\\text{kg}$, and $g = 9.0\\,\\text{m s}^{-2}$. ($k_B = 1.38\\times10^{-23}\\,\\text{J K}^{-1}$)',
          ctxn: 'A star is at four thousand kelvin, with a radius of five times ten to the eight metres. A planet five times ten to the ten metres away reflects twenty percent of the light. It has nitrogen air, and g is nine.',
          parts: [
            { q: 'Ignoring its air, find the temperature of the planet.', qn: 'Ignoring its air, find the temperature of the planet.', m: 4,
              a: ['B1 Light at the planet: $S = \\sigma T_*^4\\dfrac{R_*^2}{d^2}$', 'M1 $(1-a)S\\,\\pi R_p^2 = 4\\pi R_p^2\\,\\sigma T^4$', 'M1 $T = T_*\\sqrt{\\dfrac{R_*}{2d}}\\,(1-a)^{1/4}$', 'A1 $T = 4000\\times0.0707\\times0.946 = 267\\,\\text{K}$'],
              w: 'Work with $T_*$ throughout: $\\sigma$ cancels.', an: 'A mark for the light spreading from the star to the planet. A mark for shadow against skin. A mark for the formula, where sigma and the size of the planet cancel. And two hundred and sixty seven kelvin.' },
            { q: 'Its air acts as one layer that soaks up all infrared. Find the temperature of the ground.', qn: 'Its air acts as one layer that soaks up all infrared. Find the temperature of the ground.', m: 2,
              a: ['M1 The ground receives double: $T_g^4 = 2T^4$', 'A1 $T_g = 1.189\\times267.5 = 318\\,\\text{K}$'],
              an: 'The ground receives double, so multiply by the fourth root of two. Three hundred and eighteen kelvin.' },
            { q: 'Taking the air to be at $318\\,\\text{K}$ throughout, at what height is it half as dense?', qn: 'Take the air to be at three hundred and eighteen kelvin throughout. At what height is it half as dense?', m: 3,
              a: ['M1 $\\dfrac{n}{n_0} = e^{-mgh/k_BT} = \\tfrac12$', 'M1 $h = \\dfrac{k_BT}{mg}\\ln2$', 'A1 $h = 1.05\\times10^4\\times0.693 = 7.3\\times10^3\\,\\text{m}$'],
              an: 'Set the Boltzmann factor to a half, and take logs. The height is k T over m g, ten and a half kilometres, times log two. Seven point three kilometres.' } ] },
        { k: 'sum', p: ['$S = k_B\\ln\\Omega$: mixed-up states win by numbers', '$dS = dQ_{\\text{rev}}/T$, and the total never falls', '$\\eta \\le 1 - T_c/T_h$, in kelvin; most work means no entropy made', 'A state of energy $E$: $e^{-E/k_BT}$', 'A planet: caught on $\\pi R^2$, given out from $4\\pi R^2$, as $T^4$'],
          n: "So film B breaks no law of motion. It's just one way, against more ways than there are atoms to count them with. That one fact gave you the direction of heat, the ceiling on engines, the thinning of the air and the milk in your fridge. The lecture adds the Otto engine, radiation shields and mixing gases. Oh, and check your fridge." },
      ] },
    ],
  });
})();
