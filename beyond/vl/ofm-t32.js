// OFM Physics topic 32 · Special relativity (one lesson for the whole topic)
// Colours: light gold, whoever stands still lime, whoever moves blue, proper time violet, momentum rose.
(function () {
  'use strict';
  const PI = Math.PI, T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 20 }, o);
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, at, Object.assign({ dash: [6, 6], w: 1.8 }, o));
  const bar = (x1, y1, x2, y2, col, w, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w, hs: .01, at, dur: .4 }, o);
  const dot = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at, dur: .3 }, o);
  const mod = (e, P) => `((${e})-${P}*floor((${e})/${P}))`, lo = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, hi = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`, on = e => `((1+sign(${e}))/2)`;
  const SKY = 'rgba(140,200,255,.20)';
  // a railway carriage of a given length, its wheels on y = 0
  const train = (x, y, len, col, at, o) => Object.assign({ t: 'art', x, y, at, paths: [
    { d: `M${-len / 2} -16 L${-len / 2} -92 L${len / 2} -92 L${len / 2} -16 Z`, fill: 'rgba(140,200,255,.10)', col, w: 3, len: 2 * len + 200 },
    { d: [-.36, -.12, .12, .36].map(k => `M${k * len - 12} -9 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0`).join(' '), fill: col, col, w: 1 }] }, o);

  // the lamp in the middle of the train: c = 100 px/s, v = 0.6 c; on board the train is 400 px long, from the platform 320
  const U = mod('t', 5.5), TX = `(330+60*${U})`;
  // the pole and the barn: 34 px a metre, c = 100 px/s, v = 0.8 c; the tail goes in at 4.4 s and the near door shuts at 4.8 s
  const P = mod('t', 6.6), near2 = `(330-80*(${P}-4.4))`, shut = s => on(`0.38-abs(${P}-${s})`), door = (x, y, s, at) => bar(x, y - 112, x, `${y}-112+108*${shut(s)}`, 'rose', 6, at);
  const barn = (x, y, w, at) => ({ t: 'art', x, y, at, paths: [{ d: `M-8 -112 L${w / 2} -150 L${w + 8} -112 Z`, fill: 'rgba(221,140,120,.25)', col: 'ink', w: 3 }, { d: `M0 0 L${w} 0`, col: 'ink', w: 3 }, { d: `M0 0 L0 -112 M${w} 0 L${w} -112`, col: 'rgba(240,244,232,.28)', w: 1.6 }] });
  // the twins: 37 px a year, Ana's line at x = 135.5
  const YR = mod('1.1*t', 10);
  // a collision at 2 s: the head-on beams at 0.866 c, the single beam at 0.990 c, its products at 0.866 c
  const Q = mod('t', 5), before = on(`2-${Q}`), after = on(`${Q}-2`), four = (x, y, at) => [[-14, -14], [14, -14], [-14, 14], [14, 14]].map(([a, b], i) => dot(typeof x === 'string' ? `${x}+${a}` : x + a, y + b, `14*${after}`, i === 3 ? 'violet' : 'gold', at));
  // crests from a moving source: c = 40 px/s, v = 0.5 c, one crest a second, each followed for 4.6 s; the run starts again every 24 s
  const D = mod('t', 24), crests = Array.from({ length: 24 }, (_, i) => ({ t: 'circle', x: 240 + 20 * i, y: 315, r: `40*(${D}-${i})*${on(`(${D}-${i})*(${i + 4.6}-${D})`)}`, col: 'gold', w: 2.2, at: 0, dur: .01 }));

  BVL.add('ofm-t32', {
    title: 'Special relativity',
    intro: 'A particle that should die high in the sky goes through your hand instead. Insist that light has one speed for everybody, and its long life, shrinking lengths, mc² and the twins all follow.',
    chapters: [
      { t: 'The particle that lives too long', sub: 'And the one speed nobody can change', s: [
        { k: 'draw', h: 'It should never have reached you',
          n: "Hold out your hand. About once a second, a muon goes straight through it. Muons are made by cosmic rays, some fifteen kilometres up. They come down at almost the speed of light, but on average they live two point two microseconds. That's enough for six hundred and sixty metres. They should die up there. Why don't they?",
          items: [
            { t: 'rect', x: 150, y: 120, w: 760, h: 385, col: 'rgba(0,0,0,0)', fill: 'rgba(140,200,255,.07)', at: 0 }, L(150, 505, 910, 505, 'ink', 0, { w: 4 }),
            { t: 'art', x: 0, y: 0, at: 0, paths: [{ d: 'M910 418 L690 420 Q650 404 600 418 L440 428 Q424 434 440 441 L590 447 Q650 478 720 468 L910 472 Z', fill: '#e6bd98', col: '#b98a63', w: 2 }, { d: 'M640 412 Q590 380 560 388 Q548 396 566 404 Q600 412 628 428', fill: '#e6bd98', col: '#b98a63', w: 2 }] },
            ...[[620, 0], [560, .9], [800, 1.7], [690, 2.3]].map(([x, d], i) => ({ t: 'mover', x, y: `120+385*${mod(`t/2.6+${d / 2.6}`, 1)}`, r: 7, trail: .12, col: 'gold2', at: i ? 2 : 1 })),
            { t: 'brace', x1: 120, y1: 120, x2: 120, y2: 505, at: 2 }, T(106, 312, '$15\\,\\text{km}$', 'ink', 2, { al: 'r' }),
            { t: 'rect', x: 150, y: 120, w: 760, h: 17, col: 'rose', fill: 'rgba(221,140,120,.35)', at: 4 }, T(170, 166, '$2.2\\,\\mu\\text{s}$ at $0.998c$ gets you this far: $660\\,\\text{m}$', 'rose', 4) ] },
        { k: 'draw', h: 'Light will not add up',
          n: "The clue is light. From a train doing thirty, throw a ball forwards at twenty. Somebody on the platform measures fifty. Now switch on the headlight. Common sense says c, plus thirty. Every measurement says c. So something else has to give, and it's time.",
          items: [
            L(50, 290, 670, 290, 'dim', 1), L(50, 500, 760, 500, 'dim', 3), L(770, 500, 940, 500, 'ink', 1, { w: 5 }), { t: 'person', x: 862, y: 436, col: 'lime', at: 2 },
            train(`110+54*${mod('t', 6)}`, 290, 110, 'blue', 1), { t: 'mover', x: `170+90*${mod('t', 6)}`, y: 236, r: 9, col: 'gold2', at: 1 }, T(60, 140, 'train $30\\,\\text{m s}^{-1}$, ball thrown at $20\\,\\text{m s}^{-1}$', 'ink', 1, { px: 21 }),
            { t: 'say', x: 690, y: 270, w: 240, s: 'That ball does 30 + 20 = 50.', tip: 'r', at: 2, until: 5 },
            train(`110+54*${mod('t', 6)}`, 500, 110, 'blue', 3), bar(`170+54*${mod('t', 6)}`, 446, lo(`170+54*${mod('t', 6)}+560*${mod('t', 6)}`, 750), 446, 'gold', 5, 3), T(60, 356, '$c + 30$?', 'rose', 4, { px: 21 }), { t: 'strike', x1: 56, y1: 358, x2: 150, y2: 354, at: 5 }, T(180, 356, 'just $c$, for everybody', 'gold', 5, { px: 21 }),
            { t: 'say', x: 690, y: 270, w: 240, s: 'That light does c. Same as yours.', tip: 'r', at: 5.3 } ] },
        { k: 'def', term: 'Two postulates', text: '1. The laws of physics are the same in every frame that moves steadily. 2. Light in a vacuum travels at $c$ in every such frame, whatever its source is doing.',
          n: "Einstein assumed only two things. One: physics is the same in every frame that moves steadily. Two: light in a vacuum goes at c in all of them, whoever made it." },
      ] },

      { t: 'A clock made of light', sub: 'Why moving clocks run slow', s: [
        { k: 'draw', h: 'Two mirrors and a pulse',
          n: "Here's the simplest clock there is. Two mirrors, with a pulse of light bouncing between them. Each round trip is a tick. Now send an identical clock past you. Its light travels on a slant, which is longer. But light can't hurry, so each tick takes longer. For every five ticks here, the moving clock manages three.",
          items: [{ t: 'lclock', cx: 480, cy: 300, w: 860, hh: 190, b: .8, speed: 1, at: 1 }, T(480, 490, 'a longer path at the same speed takes a longer time', 'gold', 4, { al: 'c', px: 22 })] },
        { k: 'draw', h: 'Freeze one leg',
          n: "Freeze one leg of that zigzag. Upwards is the gap between the mirrors. Light crosses it in half a tick of the clock's own time, tau. Along is how far the clock moves, in half a tick of ours. The slant is c times half our tick. The rest is Pythagoras. Our time is the clock's own time, multiplied by gamma.",
          items: [
            L(90, 470, 490, 470, 'dim', 0, { w: 1.6 }), L(490, 170, 490, 470, 'violet', 1, { w: 4 }), T(506, 320, '$\\dfrac{c\\,\\Delta\\tau}{2}$', 'violet', 2, { px: 22 }),
            { t: 'arrow', x1: 90, y1: 470, x2: 486, y2: 470, col: 'blue', w: 4, at: 3 }, T(290, 505, '$v\\,\\Delta t/2$', 'blue', 3, { al: 'c', px: 22 }),
            { t: 'arrow', x1: 90, y1: 470, x2: 487, y2: 172, col: 'gold', w: 4, at: 4 }, T(270, 290, '$\\dfrac{c\\,\\Delta t}{2}$', 'gold', 4, { al: 'r', px: 22 }), { t: 'mover', x: `90+397*${mod('.5*t', 1)}`, y: `470-298*${mod('.5*t', 1)}`, r: 9, col: 'gold2', at: 4.5 },
            T(585, 190, '$(c\\Delta t)^2 = (v\\Delta t)^2 + (c\\Delta\\tau)^2$', 'ink', 5, { px: 20 }), T(620, 290, '$\\Delta t = \\gamma\\,\\Delta\\tau$', 'lime', 6, { px: 27 }), T(620, 385, '$\\gamma = \\dfrac{1}{\\sqrt{1 - v^2/c^2}}$', 'lime', 6.5, { px: 23 }), { t: 'hl', x: 600, y: 252, w: 240, h: 76, at: 6.3 } ] },
        { k: 'draw', h: 'How much is gamma?',
          n: "How big is gamma? At everyday speeds it is one, near enough. At six tenths of light speed, one and a quarter. At eight tenths, five thirds. Then it takes off. For our muon it's nearly sixteen, and at c there's no answer at all.",
          items: [
            { t: 'graph', x: 130, y: 140, w: 640, h: 340, xr: [0, 1.05], yr: [0, 8], xt: [[.2, '0.2'], [.4, '0.4'], [.6, '0.6'], [.8, '0.8'], [1, '1']], yt: [1, 2, 4, 6, 8], grid: true, fns: [{ f: '1/sqrt(1-x^2)', b: .9924, col: 'lime' }], trace: { f: 0, x: '.495-.495*cos(.35*t)' }, at: 0, dur: 2.5 },
            T(790, 480, '$v/c$', 'ink', 0), T(150, 128, '$\\gamma$', 'lime', 0, { px: 24 }), dash(739.5, 140, 739.5, 480, 'rose', 5, { w: 2.6 }), T(752, 300, 'never $c$', 'rose', 5),
            dot(495.7, 426.9, 7, 'gold', 2), T(486, 398, '$1.25$', 'gold', 2, { al: 'r' }), dot(617.6, 409.2, 7, 'gold', 3), T(606, 380, '$5/3$', 'gold', 3, { al: 'r' }), T(752, 170, 'muon: $15.8$', 'gold', 5), { t: 'arrow', x1: 738, y1: 190, x2: 738, y2: 146, col: 'gold', at: 5 } ] },
        { k: 'calc', h: 'The muons, counted', q: 'Muons are made $15.0\\,\\text{km}$ up and come straight down at $0.998c$ ($\\gamma = 15.8$). At rest their mean life is $2.20\\,\\mu\\text{s}$. What fraction reaches the ground? ($c = 3.00\\times10^8\\,\\text{m s}^{-1}$)',
          qn: 'Muons are made fifteen kilometres up, and come down at nought point nine nine eight c, where gamma is fifteen point eight. Their mean life at rest is two point two microseconds. What fraction reaches the ground?',
          fig: [{ t: 'graph', x: 620, y: 150, w: 280, h: 300, xr: [0, 15], yr: [0, 1], xt: [5, 10, 15], yt: [[.5, '0.5'], [1, '1']], grid: true, fns: [{ f: 'exp(-x/10.42)', col: 'lime' }], step: 2, dur: 2 }, { t: 'graph', x: 620, y: 150, w: 280, h: 300, xr: [0, 15], yr: [0, 1], fns: [{ f: 'exp(-x/0.659)', col: 'rose' }], step: 3, dur: 2 },
            T(900, 490, 'distance fallen / km', 'dim', null, { al: 'r', px: 18, step: 2 }), T(634, 128, 'fraction left', 'dim', null, { px: 18, step: 2 }), T(890, 330, '$24\\%$', 'lime', null, { al: 'r', step: 2 }), T(655, 410, 'without $\\gamma$', 'rose', null, { px: 18, step: 3 })],
          steps: [
            { s: '$\\gamma\\tau = 15.8 \\times 2.20 = 34.8\\,\\mu\\text{s}$', why: 'the muon carries its clock: its life is the proper time', n: "Its life is timed by its own clock. For us it is stretched, to thirty four point eight microseconds." },
            { s: '$t = \\dfrac{15000}{0.998c} = 50.1\\,\\mu\\text{s}$', why: 'our distance, our clocks', n: 'The trip takes fifty point one, on our clocks.' },
            { s: 'Fraction $= e^{-50.1/34.8} = 0.24$', why: 'exponential decay, both times in one frame', n: 'So the fraction left is e to the minus fifty point one over thirty four point eight. About a quarter make it.' },
            { s: 'Without $\\gamma$: $e^{-50.1/2.20} = 1.3\\times10^{-10}$', why: 'almost none would arrive', n: 'Without gamma, about one in eight billion.' } ] },
        { k: 'tip', warn: true, h: 'Which clock gets the gamma?', wrong: 'The muon is the one moving, so the muon ages $\\gamma$ times as much.', strikeAt: 1,
          p: 'The proper time $\\Delta\\tau$ belongs to the one clock that is there at both events. It is always the shortest. Everyone else gets $\\gamma\\Delta\\tau$.',
          n: "Don't put gamma on by feel. The muon does not age more. Ask which single clock is present at both events. That one reads the proper time, and it's always the shortest." },
      ] },

      { t: 'Shorter, and out of step', sub: 'What moving does to length, and to now', s: [
        { k: 'draw', h: 'Ask the muon',
          n: "Now ride along with the muon. Its clock runs normally, so how does it get down? For the muon, you are the one moving. The sky rushes up, and it has shrunk, by gamma, to nine hundred and fifty metres. That takes three point two microseconds. Only lengths along the motion shrink.",
          items: [
            { t: 'rect', x: 180, y: 145, w: 200, h: 335, col: 'rgba(0,0,0,0)', fill: SKY, at: 0 }, L(150, 480, 410, 480, 'lime', 0, { w: 5 }), { t: 'mover', x: 280, y: `145+335*${mod('t/4', 1)}`, r: 9, col: 'gold2', at: 0 }, T(280, 118, 'you watch', 'lime', 0, { al: 'c', px: 22 }), { t: 'brace', x1: 150, y1: 145, x2: 150, y2: 480, at: 0 }, T(136, 312, '$15\\,\\text{km}$', 'ink', 0, { al: 'r' }), T(280, 514, '$50\\,\\mu\\text{s}$ on your clocks', 'lime', 0, { al: 'c' }),
            L(480, 110, 480, 520, 'dim', 0, { w: 1.4 }), T(700, 118, 'the muon watches', 'violet', 0, { al: 'c', px: 22 }), dot(700, 300, 9, 'gold2', 1),
            { t: 'art', x: 700, y: `484-55.8*${mod('t', 3.5)}`, at: 3, paths: [{ d: 'M-130 -21 L130 -21 L130 0 L-130 0 Z', fill: 'rgba(140,200,255,.45)', col: 'blue', w: 1.5 }, { d: 'M-150 2 L150 2', col: 'lime', w: 5 }] },
            T(700, 172, '$\\dfrac{15\\,\\text{km}}{15.8} = 950\\,\\text{m}$', 'blue', 4, { al: 'c', px: 21 }), T(700, 514, '$3.2\\,\\mu\\text{s}$ on its clock', 'violet', 5, { al: 'c' }), T(806, 262, '$L = \\dfrac{L_0}{\\gamma}$', 'lime', 5, { px: 21 }) ] },
        { k: 'draw', h: 'Two doors, one flash',
          n: "Now the one that really bites. A lamp flashes in the exact middle of a train. On board, the light reaches both doors together. Stand on the platform. Light still goes at c both ways, but the back door comes to meet it, and the front door runs away. So the back door gets it first, and nobody has made a mistake. Work it through, and for you the clock in front is always behind, by L v over c squared.",
          items: [
            T(60, 124, 'on board', 'blue', 1, { px: 22 }), train(480, 270, 400, 'blue', 1), dot(480, 200, 6, 'gold2', 1),
            ...[-1, 1].flatMap(s => [{ t: 'mover', x: s < 0 ? hi(`480-100*${U}`, 280) : lo(`480+100*${U}`, 680), y: 216, r: 8, col: 'gold', at: 2 }, dot(480 + s * 200, 216, `17*${on(`${U}-2`)}`, 'gold', 2)]), T(712, 216, 'together', 'gold', 2.5), 
            T(60, 334, 'from the platform', 'lime', 3, { px: 22 }), L(50, 482, 910, 482, 'dim', 3, { w: 3 }), train(TX, 480, 320, 'blue', 3), dash(330, 372, 330, 482, 'dim', 3),
            { t: 'mover', x: hi(`330-100*${U}`, `${TX}-160`), y: 426, r: 8, col: 'gold', at: 3 }, { t: 'mover', x: lo(`330+100*${U}`, `${TX}+160`), y: 426, r: 8, col: 'gold', at: 3 }, dot(`${TX}-160`, 426, `17*${on(`${U}-1`)}`, 'gold', 3), dot(`${TX}+160`, 426, `17*${on(`${U}-4`)}`, 'gold', 3), T(330, 512, 'the flash was here', 'dim', 4, { al: 'c', px: 18 }), T(900, 512, 'back first, then front', 'gold', 5, { al: 'r' }), T(900, 334, 'front clock behind by $\\dfrac{L_0v}{c^2}$', 'lime', 6, { al: 'r', px: 22 }) ] },
        { k: 'q', q: 'The clocks at the two ends of a train, $450\\,\\text{m}$ long on board, agree for its passengers. It passes you at $0.800c$. At one instant for you, the front clock is ($c = 3.00\\times10^8\\,\\text{m s}^{-1}$)',
          qn: 'A train is four hundred and fifty metres long on board, where its end clocks agree. It passes you at nought point eight c. For you, at one instant, how far is the front clock from the back one?',
          o: ['$1.20\\,\\mu\\text{s}$ ahead', '$1.20\\,\\mu\\text{s}$ behind', '$2.00\\,\\mu\\text{s}$ behind', '$0.72\\,\\mu\\text{s}$ behind'], c: 1, a: '$\\dfrac{L_0v}{c^2} = 1.20\\,\\mu\\text{s}$ behind',
          w: ['$\\dfrac{450 \\times 0.800}{3.00\\times10^8} = 1.20\\times10^{-6}\\,\\text{s}$, and the one in front is behind', '$2.00$ keeps the $\\gamma$: that is the gap between the flashes, on your clocks', '$0.72$ uses the shrunken length; the formula wants $L_0$'],
          an: "One point two microseconds behind. Two keeps the gamma: that's the gap between two flashes, on your clocks. Nought point seven two uses the shrunken train, and the formula wants the length on board." },
      ] },

      { t: 'Space and time in one picture', sub: 'The tilt that hides in every paradox', s: [
        { k: 'draw', h: 'Two people slice it differently',
          n: "Draw space across and c times time upwards, so light climbs at forty five degrees. If you stand still, your line goes straight up. Here are two events, A and B, at the same time for you. Somebody moves past. Their line leans over. And their line of now must tip up just as much, or light wouldn't run midway between the two. Along that slope, B comes first.",
          items: [
            { t: 'st', cx: 296, cy: 322, w: 500, hh: 375, x: [-3, 3], ct: [-.5, 4], seq: [{ b: 0 }, { b: .5, at: 4 }], cone: [0, 0], pts: [{ x: -1.5, t: 2, lab: 'A', col: 'rose', at: 2, sim: 1, dy: -22 }, { x: 1.5, t: 2, lab: 'B', col: 'rose', at: 2, sim: 1, dy: -22 }], at: 0 },
            T(620, 175, 'light: always $45^\\circ$', 'gold', .5), T(620, 225, 'you: now is flat', 'ink', 1), T(620, 275, '$A$, $B$ together for you', 'rose', 2), T(620, 345, 'mover: here leans over', 'blue', 4), T(620, 375, 'and now tips up', 'blue', 5), T(620, 435, '$B$ first for them', 'rose', 6, { px: 22 }) ] },
        { k: 'eq', h: 'The Lorentz transformation', lines: ["x' = \\gamma\\,(x - vt)", "t' = \\gamma\\left(t - \\frac{vx}{c^2}\\right)", "(ct')^2 - x'^2 = (ct)^2 - x^2"], box: 2, note: '$(c\\Delta t)^2 > \\Delta x^2$: one event could cause the other. $(c\\Delta t)^2 < \\Delta x^2$: no signal could link them.',
          n: "In symbols, the first line is the old rule, x minus v t, stretched by gamma. In the second, v x over c squared is that tilt, and every paradox hides in it. Now square c t, square x, and subtract. Gamma cancels, and everybody gets the same number: the interval." },
        { k: 'calc', h: 'Two flashes', q: 'Flash $A$ is at $x = 0$, $t = 0$. Flash $B$ is at $x = 900\\,\\text{m}$, $t = 5.00\\,\\mu\\text{s}$. Could $A$ have caused $B$? What does a rocket moving at $+0.600c$ say about them? ($\\gamma = 1.25$)',
          qn: 'Flash A is at the origin, at time zero. Flash B is nine hundred metres along, five microseconds later. Could A have caused B? And what does a rocket say, moving that way at nought point six c?',
          fig: [{ t: 'st', cx: 745, cy: 290, w: 330, hh: 380, x: [-.8, 4.2], ct: [-.2, 5.55], frame: 0, cone: [0, 0], pts: [{ x: 0, t: 0, lab: 'A', col: 'rose', t0: 0, dx: -18, dy: -14 }, { x: 3, t: 5, lab: 'B', col: 'rose', dx: -20, dy: -6 }] }, { t: 'st', cx: 745, cy: 290, w: 330, hh: 380, x: [-.8, 4.2], ct: [-.2, 5.55], lab2: 0, lines: [{ p: [[0, 0], [3, 5]], col: 'blue' }], step: 2 }, T(800, 400, 'rocket', 'blue', null, { step: 2 })],
          steps: [
            { s: '$c\\Delta t = 1500\\,\\text{m} > 900\\,\\text{m}$: yes', why: 'light gets there with time to spare', n: 'In that time light goes fifteen hundred metres. That beats nine hundred, so yes.' },
            { s: "$\\Delta t' = 1.25\\,(5.00 - 1.80) = 4.00\\,\\mu\\text{s}$", why: '$v\\Delta x/c^2 = 0.600 \\times 900/c = 1.80\\,\\mu\\text{s}$', n: 'The tilt, v x over c squared, is one point eight microseconds. Take it off, times gamma, and you get four.' },
            { s: "$\\Delta x' = 1.25\\,(900 - 900) = 0$", why: 'the rocket is at both flashes', n: 'And v t is exactly nine hundred metres, so the distance is zero. The rocket was there for both, and four is the proper time.' },
            { s: '$\\dfrac{\\sqrt{1500^2 - 900^2}}{c} = \\dfrac{1200}{c} = 4.00\\,\\mu\\text{s}$', why: 'the interval checks it', n: 'The interval agrees. Fifteen hundred squared minus nine hundred squared is twelve hundred squared, and that over c is four.' } ] },
        { k: 'draw', h: 'The pole that fits and doesn\'t',
          n: "Here's a famous fight. A ten metre pole flies through an eight metre barn, at nought point eight c. For the barn, the pole is six metres, so for an instant both doors can shut with it inside. But for the pole, the barn is under five. Watch the doors. For the pole they don't shut together. The far one shuts and opens before the pole arrives, and the near one waits until the tail is in.",
          items: [
            T(60, 124, 'barn\'s frame: pole $6.0\\,\\text{m}$, barn $8.0\\,\\text{m}$', 'lime', 2), L(50, 300, 910, 300, 'dim', 1, { w: 1.6 }), barn(520, 300, 272, 1), { t: 'art', x: `520+80*(${P}-4.4)+6`, y: 262, at: 1, paths: [{ d: 'M0 0 L198 0', col: 'gold', w: 9 }] }, door(520, 300, 4.8, 1), door(792, 300, 4.8, 1),
            T(60, 336, 'pole\'s frame: pole $10\\,\\text{m}$, barn $4.8\\,\\text{m}$', 'blue', 3), L(50, 510, 910, 510, 'dim', 3, { w: 1.6 }), { t: 'art', x: near2, y: 510, at: 3, paths: barn(0, 0, 163).paths }, { t: 'art', x: 333, y: 472, at: 3, paths: [{ d: 'M0 0 L334 0', col: 'gold', w: 9 }] }, door(near2, 510, 4.8, 3), door(`${near2}+163`, 510, 1.17, 3) ] },
      ] },

      { t: 'Adding speeds, and the twins', sub: 'Two places where common sense fails', s: [
        { k: 'draw', h: 'Point six plus point eight',
          n: "How do speeds add now? Divide the x rule by the t rule, and the plain sum gets a denominator. A ship at nought point six c fires a probe forwards, at nought point eight. Galileo says one point four. It's really nought point nine five. Fire light instead, and you get exactly c.",
          items: [
            { t: 'graph', x: 110, y: 150, w: 420, h: 330, xr: [0, 1.08], yr: [0, 1.7], xt: [[.5, '0.5'], [.8, '0.8'], [1, '1']], yt: [[.6, '0.6'], [1, '1'], [1.4, '1.4']], grid: true, fns: [{ f: 'x+0.6', b: 1, col: 'rose', dash: [8, 7] }, { f: '(x+0.6)/(1+0.6*x)', b: 1, col: 'gold' }], seq: true, trace: { f: 1, x: '.5-.5*cos(.5*t)' }, at: 1, dur: 3 },
            T(530, 512, 'probe speed from the ship, $/c$', 'dim', 1, { al: 'r', px: 18 }), T(126, 130, 'speed from Earth, $/c$', 'dim', 1, { px: 18 }), dot(421, 208.2, 7, 'rose', 3), T(408, 186, '$1.4c$', 'rose', 3, { al: 'r' }), dot(421, 296.4, 7, 'gold', 4), T(430, 325, '$0.946c$', 'gold', 4),
            T(620, 190, "$u = \\dfrac{u' + v}{1 + u'v/c^2}$", 'ink', 1, { px: 24 }), T(620, 310, '$\\dfrac{0.8 + 0.6}{1 + 0.48}\\,c = 0.946c$', 'gold', 4, { px: 22 }), T(620, 410, '$\\dfrac{c + v}{1 + v/c} = c$', 'lime', 5, { px: 22 }) ] },
        { k: 'q', q: 'Two ships fly straight at each other. From Earth, each one does $0.50c$. How fast does one see the other coming?', qn: 'Two ships fly straight at each other. From Earth, each one does half the speed of light. How fast does one see the other coming?',
          o: ['$1.00c$', '$0.80c$', '$0.67c$', '$0.50c$'], c: 1, a: '$\\dfrac{0.5 + 0.5}{1 + 0.25}\\,c = 0.80c$', w: ['$uv/c^2 = 0.25$ goes underneath', '$1.00c$ is Galileo; it is only the rate at which Earth sees the gap close', '$0.67c$ puts $0.5$ underneath, forgetting to multiply the two speeds'],
          an: "Nought point eight c: one over one point two five. Adding straight gives c, but that's only how quickly Earth sees the gap close. The third forgets to multiply the speeds underneath." },
        { k: 'draw', h: 'Ana stays, Ben goes',
          n: "Now the twins. Ana stays home. Ben flies to a star four light years away, at nought point eight c, and comes straight back. Ana waits ten years. Put a dot for each year of Ben's own clock: three out, three back. He comes home four years younger. Couldn't Ben say that Ana did the moving? No, because his line has a corner. When he turns, his line of now swings across six point four years of her life.",
          items: [
            { t: 'st', cx: 228, cy: 322, w: 222, hh: 370, x: [-.5, 5.5], ct: [0, 10], lab2: 0, lx: ' ', ly: 'years', lines: [{ p: [[0, 0], [0, 10]], col: 'lime', at: 3, dur: 1.5 }, { p: [[0, 0], [4, 5], [0, 10]], col: 'blue', at: 2, tick: 1, dur: 2.5 }, { p: [[4, 5], [0, 1.8]], col: 'violet', dash: 1, at: 7, dur: 1 }, { p: [[4, 5], [0, 8.2]], col: 'violet', dash: 1, at: 7.4, dur: 1 }], at: 0 },
            T(296, 490, 'distance', 'dim', 0, { px: 17 }), T(300, 322, 'star', 'dim', 2, { px: 18 }), { t: 'mover', x: 135.5, y: `507-37*${YR}`, r: 9, col: 'lime', at: 3 }, { t: 'mover', x: `135.5+29.6*(5-abs(${YR}-5))`, y: `507-37*${YR}`, r: 9, col: 'blue', at: 3 }, { t: 'brace', x1: 104, y1: 440.4, x2: 104, y2: 203.6, col: 'violet', at: 7.4 }, T(92, 322, '$6.4$', 'violet', 7.4, { al: 'r' }),
            { t: 'person', x: 560, y: 205, col: 'lime', s1: 'Ana', at: 1 }, { t: 'person', x: 800, y: 205, col: 'blue', s1: 'Ben', at: 2 }, T(560, 330, '$10$ years', 'lime', 3, { al: 'c', px: 23 }), T(800, 330, '$3 + 3 = 6$ years', 'blue', 5, { al: 'c', px: 23 }),
            T(430, 412, 'Ben turns: two different frames.', 'ink', 6), T(430, 450, 'Each leg sees $1.8$ years of Ana; the turn', 'violet', 7), T(430, 480, 'swings over the other $6.4$: still $10$.', 'violet', 7) ] },
      ] },

      { t: 'Energy and momentum', sub: 'The same subtraction, done to matter', s: [
        { k: 'draw', h: 'Where does the work go?',
          n: "Push an electron harder and harder. Newton says the speed keeps climbing, straight past c. Real electrons crowd up against c, and stay there. So where does your work go? Into gamma. Momentum is gamma m v. Energy is gamma m c squared. And at rest there's still m c squared in the account.",
          items: [
            { t: 'graph', x: 110, y: 150, w: 460, h: 330, xr: [0, 4.2], yr: [0, 2], xt: [1, 2, 3, 4], yt: [[.5, '0.5'], [1, '1'], [1.5, '1.5'], [2, '2']], grid: true, fns: [{ f: 'sqrt(2*x)', b: 2, col: 'rose', dash: [8, 7] }, { f: 'sqrt(1-1/(1+x)^2)', b: 4, col: 'gold' }], seq: true, trace: { f: 1, x: '2-2*cos(.4*t)' }, at: 0, dur: 6 },
            T(570, 512, 'kinetic energy $/\\,mc^2$', 'dim', 0, { al: 'r', px: 18 }), T(126, 130, '$v/c$', 'dim', 0), T(338, 190, 'Newton', 'rose', 1), T(440, 345, 'real electrons', 'gold', 2, { al: 'c' }),
            T(640, 200, '$\\vec p = \\gamma m\\vec v$', 'rose', 5, { px: 25 }), T(640, 275, '$E = \\gamma mc^2$', 'gold', 6, { px: 25 }), T(640, 350, 'at rest: $E_0 = mc^2$', 'lime', 7, { px: 23 }), T(640, 425, '$K = (\\gamma - 1)\\,mc^2$', 'ink', 7.6, { px: 23 }) ] },
        { k: 'draw', h: 'The triangle that never lies',
          n: "Now the trick from before. Square the energy, square p c, and subtract. Gamma cancels, and what's left is the mass. So draw a right-angled triangle. The upright is m c squared, and it never changes. Push harder, and only the p c side grows. What the slope has beyond m c squared is the kinetic energy. Light has no upright, so E is just p c.",
          items: (() => { const S = '(300-170*cos(.6*t))', H = `sqrt(${S}^2+32400)`, X = `(110+180*${S}/${H})`, Y = `(200+180*180/${H})`; return [
            T(590, 185, '$E^2 - (pc)^2 = (mc^2)^2$', 'lime', 1, { px: 23 }), { t: 'hl', x: 572, y: 150, w: 336, h: 70, at: 2 },
            bar(110, 380, 110, 200, 'lime', 6, 4), T(96, 290, '$mc^2$', 'lime', 4, { al: 'r', px: 22 }), bar(110, 380, 240, 380, 'rose', 6, 3, { until: 5 }), bar(110, 200, 240, 380, 'gold', 6, 3, { until: 5 }), bar(110, 380, `110+${S}`, 380, 'rose', 6, 5, { dur: .05 }), T(330, 414, '$pc$', 'rose', 3, { al: 'c', px: 23 }), bar(110, 200, `110+${S}`, 380, 'gold', 6, 5, { dur: .05 }), T(330, 232, '$E$', 'gold', 3, { px: 25 }),
            bar(110, 200, X, Y, 'lime', 9, 5, { dur: .05 }), dot(X, Y, 8, 'ink', 5), T(590, 290, 'green: at rest, $mc^2$', 'lime', 6), T(590, 326, 'gold: motion, $K$', 'gold', 6), bar(110, 482, 480, 482, 'gold', 6, 7), bar(110, 490, 480, 490, 'rose', 4, 7), T(590, 484, 'light: $m = 0$, so $E = pc$', 'gold', 7, { px: 22 }) ]; })() },
        { k: 'q', q: 'A proton\'s kinetic energy is twice its rest energy. Its speed is', qn: "A proton's kinetic energy is twice its rest energy. How fast is it going?", o: ['$2.00c$', '$0.943c$', '$0.889c$', '$0.866c$'], c: 1, a: '$\\gamma = 3$, so $v = c\\sqrt{1 - \\tfrac19} = 0.943c$',
          w: ['$K = (\\gamma-1)mc^2 = 2mc^2$, so $\\gamma = 3$', '$2.00c$ comes from $\\tfrac12mv^2$', '$0.889$ is $v^2/c^2$, before the root; $0.866$ takes $\\gamma = 2$'],
          an: "Nought point nine four three c. Gamma minus one is two, so gamma is three. A half m v squared gives twice the speed of light. Nought point eight eight nine forgot the root, and the last one took gamma as two." },
      ] },

      { t: 'What a collision can make', sub: 'Invariant mass, and why machines collide beams', s: [
        { k: 'draw', h: 'Energy you can spend, energy you can\'t',
          n: "Do that subtraction for a whole system: total energy, total momentum. You get the invariant mass, and no collision can change it. It's all you have for making new particles. Beams that meet head on have no total momentum, so everything can be spent. But hit a target that's sitting still, and the debris has to keep moving. That energy is locked up.",
          items: [
            T(480, 128, '$(Mc^2)^2 = E_{\\text{tot}}^2 - (P_{\\text{tot}}\\,c)^2$', 'lime', 1, { al: 'c', px: 24 }), L(60, 350, 900, 350, 'dim', 3, { w: 1.2 }),
            T(60, 190, 'head on', 'ink', 3, { px: 22 }), dot(lo(`480-140*(2-${Q})-12`, 468), 260, `14*${before}`, 'gold', 3), dot(hi(`480+140*(2-${Q})+12`, 492), 260, `14*${before}`, 'gold', 3), ...four(480, 260, 3), T(900, 320, 'made at rest: nothing wasted', 'gold', 3.5, { al: 'r' }),
            T(60, 384, 'still target', 'ink', 4, { px: 22 }), dot(lo(`420-160*(2-${Q})-20`, 400), 445, `14*${before}`, 'gold', 4), dot(420, 445, `14*${before}`, 'dim', 4), ...four(`(420+140*(${Q}-2))`, 445, 4), T(900, 506, 'still moving: most of it locked up', 'rose', 5, { al: 'r' }) ] },
        { k: 'calc', h: 'The price of an antiproton', q: 'Antiprotons are made by $p + p \\to p + p + p + \\bar p$. A beam of protons hits protons at rest. What is the smallest kinetic energy that works? ($m_pc^2 = 0.938\\,\\text{GeV}$; an antiproton has the same mass.)',
          qn: 'A beam of protons hits protons at rest, to make one extra proton and an antiproton. What is the smallest kinetic energy that works?',
          fig: [dot(620, 200, 15, 'gold'), { t: 'arrow', x1: 642, y1: 200, x2: 760, y2: 200, col: 'rose', w: 4 }, dot(840, 200, 15, 'dim'), T(620, 160, '$E,\\ p$', 'gold', null, { al: 'c' }), T(840, 160, 'at rest', 'dim', null, { al: 'c' }), { t: 'arrow', x1: 740, y1: 250, x2: 740, y2: 320, col: 'dim', w: 2 }, ...[[700, 378], [728, 378], [700, 406], [728, 406]].map(([x, y], i) => dot(x, y, 13, i === 3 ? 'violet' : 'gold', null, { step: 0 })), { t: 'arrow', x1: 754, y1: 392, x2: 850, y2: 392, col: 'rose', w: 4, step: 0 }, T(740, 448, 'invariant mass $4m$', 'lime', null, { al: 'c', step: 0 })],
          steps: [
            { s: 'After: $Mc^2 = 4mc^2$', why: 'cheapest: all four move together, no motion between them', n: 'Cheapest is four particles drifting along together. Then the invariant mass is just four m.' },
            { s: 'Before: $(E + mc^2)^2 - p^2c^2$ $= 2(mc^2)^2 + 2E\\,mc^2$', why: '$E^2 - p^2c^2 = (mc^2)^2$', n: 'Before, the energy is E plus m c squared, and all the momentum is in the beam. Square, subtract, and the triangle tidies it up.' },
            { s: 'Equal: $16mc^2 = 2mc^2 + 2E$, $\\ E = 7mc^2$', why: 'divide by $mc^2$', n: 'Set the two equal. In rest energies, sixteen is two plus two E, so E is seven.' },
            { s: '$K = E - mc^2 = 6mc^2 = 5.63\\,\\text{GeV}$', why: 'not $2mc^2$', n: "One of those it had already. So K is six, or five point six three G e V, to make two rest energies' worth of stuff. Head on, each beam would need only one." } ] },
        { k: 'q', q: 'A $5.0\\,\\text{MeV}$ gamma ray crosses empty space. Could it turn into an electron and a positron (total rest energy $1.02\\,\\text{MeV}$) on its own?', qn: 'A five M e V gamma ray crosses empty space. An electron and a positron need only one point nought two. Could it turn into a pair, all on its own?',
          o: ['Yes: $5.0 > 1.02$', 'Yes, if they fly off at equal speeds', 'No: charge would not balance', 'No: a photon has no invariant mass'], c: 3, a: 'No. $E^2 - p^2c^2 = 0$ before, but at least $(1.02\\,\\text{MeV})^2$ after', w: ['Invariant mass cannot change, and the photon\'s is zero', 'Having the energy is not enough: the momentum has to match too', 'Charge is fine: $-e + e = 0$', 'Near a nucleus it works, because the nucleus takes up momentum'],
          an: "No, never. A photon's invariant mass is zero, and a pair's isn't. The energy is there, and the charges balance, but the momentum can't. Next to a nucleus it does happen: the nucleus takes up the difference." },
      ] },

      { t: 'Chasing light, and the exam', sub: 'Doppler, a rocket, and one full question', s: [
        { k: 'draw', h: 'Squashed in front, stretched behind',
          n: "A source of light moves right, sending out crests. Ahead, they're squashed together. Behind, they're stretched. Sound does that too, but this source's clock also runs slow. Put the two together and you get a square root. Even a source passing sideways looks slow, by gamma alone.",
          items: [ ...crests, { t: 'mover', x: `240+20*${D}`, y: 315, r: 9, col: 'blue', at: 0 }, 
            T(40, 128, 'behind it: redder', 'rose', 2, { px: 22 }), T(920, 128, 'ahead of it: bluer', 'blue', 1, { al: 'r', px: 22 }), T(40, 480, '$f = f_0\\sqrt{\\dfrac{1-\\beta}{1+\\beta}}$', 'rose', 4, { px: 21 }), T(920, 480, '$f = f_0\\sqrt{\\dfrac{1+\\beta}{1-\\beta}}$', 'blue', 4, { al: 'r', px: 21 }), T(480, 525, 'sideways: $f = f_0/\\gamma$, with $\\beta = v/c$', 'ink', 5, { al: 'c', px: 19 }) ] },
        { k: 'q', q: 'A source that emits at $400\\,\\text{nm}$ moves directly away from you at $0.800c$. You receive', qn: 'A source that emits at four hundred nanometres moves straight away from you, at nought point eight c. What wavelength do you receive?', o: ['$133\\,\\text{nm}$', '$667\\,\\text{nm}$', '$720\\,\\text{nm}$', '$1200\\,\\text{nm}$'], c: 3, a: '$400\\sqrt{\\dfrac{1.8}{0.2}} = 1200\\,\\text{nm}$',
          w: ['Moving away stretches the wavelength: $\\sqrt{1.8/0.2} = 3$', '$720$ has the stretching but no slow clock', '$667$ has only the slow clock', '$133$ is for a source coming towards you'],
          an: 'Twelve hundred. The root of one point eight over nought point two is three, and moving away stretches. Seven hundred and twenty leaves out the slow clock, and six hundred and sixty seven has nothing else. The first is for a source coming at you.' },
        { k: 'tip', oly: true, h: 'A rocket that burns light', p: 'Start $M_0$ at rest, end $M_1$ at $\\beta c$, light out of the back: $M_0c^2 = \\gamma M_1c^2 + E_\\gamma$ and $\\gamma M_1\\beta c = \\dfrac{E_\\gamma}{c}$. Add: $\\dfrac{M_1}{M_0} = \\sqrt{\\dfrac{1-\\beta}{1+\\beta}}$.',
          n: "A rocket pushes itself along by shining light backwards. Don't integrate anything. Write energy and momentum, once before and once after, and add the two lines. Out comes the Doppler root again. To reach nought point six c, half the ship has to go." },
        { k: 'tip', h: 'Before you write a gamma', p: 'Name the two events. Say which clock is at both: that is $\\Delta\\tau$. For collisions, stay in MeV and use $E^2 - p^2c^2$, not speeds.',
          n: "Before you write a gamma, name the two events, and say whose clock is at both. In collisions, square energies instead of hunting for speeds. Compton's formula, in the lecture, is exactly that trick." },
        { k: 'xq', ctx: 'A charged pion, rest energy $139.6\\,\\text{MeV}$, lives $26.0\\,\\text{ns}$ on average when at rest. One is made with a total energy of $698\\,\\text{MeV}$. ($c = 3.00\\times10^8\\,\\text{m s}^{-1}$)',
          ctxn: 'A charged pion has a rest energy of a hundred and thirty nine point six M e V, and lives twenty six nanoseconds at rest. One is made with a total energy of six hundred and ninety eight.',
          parts: [
            { q: 'Find $\\gamma$ and the speed.', qn: 'Find gamma, and the speed.', m: 2, a: ['B1 $\\gamma = 698/139.6 = 5.00$', 'B1 $v = c\\sqrt{1 - 1/25} = 0.980c$'], an: 'Gamma is total energy over rest energy: five. So the speed is nought point nine eight c.' },
            { q: 'How far does it go on average, in the laboratory?', m: 2, a: ['M1 Life in the laboratory $= 5.00 \\times 26.0 = 130\\,\\text{ns}$', 'A1 $0.980c \\times 130\\,\\text{ns} = 38.2\\,\\text{m}$'], an: 'Twenty six nanoseconds is the proper time, so the laboratory sees a hundred and thirty. That gives thirty eight point two metres.' },
            { q: 'The pion decays into a muon ($105.7\\,\\text{MeV}$) and a massless neutrino. Find the muon\'s total energy in the pion\'s own frame.', qn: "It decays into a muon and a massless neutrino. Find the muon's total energy in the pion's own frame.", m: 3, a: ['M1 $E_\\mu + p c = 139.6$, with equal and opposite momenta', 'M1 $E_\\mu^2 - (139.6 - E_\\mu)^2 = 105.7^2$', 'A1 $E_\\mu = \\dfrac{139.6^2 + 105.7^2}{2 \\times 139.6} = 109.8\\,\\text{MeV}$'], w: 'In the pion\'s frame the total momentum is zero: say so.', an: 'The momenta are equal and opposite, and the neutrino has E equal to p c. Put the rest of the energy into the triangle, and the muon gets a hundred and nine point eight.' } ] },
        { k: 'sum', p: ['One speed of light for everybody; time and length give way', '$\\Delta t = \\gamma\\Delta\\tau$, $L = L_0/\\gamma$; the clock in front is behind by $L_0v/c^2$', "$t' = \\gamma(t - vx/c^2)$: now depends on who is asking", 'Everyone agrees on $(ct)^2 - x^2$ and on $E^2 - p^2c^2 = m^2c^4$', 'Collisions: the same $E^2 - P^2c^2$ before and after'],
          n: "So, back to your hand. You say the muon's clock ran slow. The muon says the sky was thin. You'll never agree on times or lengths, and you don't need to. Find what you both agree on, one square minus another, and do the sum there." },
      ] },
    ],
  });
})();
