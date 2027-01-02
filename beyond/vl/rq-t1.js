// Relativity and Quantum Physics, topic 1: Space and time. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: light and its paths gold, the one at rest lime, the one who moves blue, the other event or what goes wrong rose, mass green.
(function () {
  const PI = Math.PI, f1 = v => +v.toFixed(1), f4 = v => +v.toFixed(4), NO = 'rgba(0,0,0,0)';
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;            // time that stops at T
  // muons from ten kilometres up (33 px are one kilometre): each one falls until it dies. lam = how far they get on average
  const muons = (x0, w, lam, n, at, col) => Array.from({ length: n }, (_, i) => { const q = ((i * 7) % n + .5) / n, d = -lam * Math.log(1 - q) * 33, p = (i * .381966) % 1, y = `(132+360*(0.28*t+${f4(p)}-floor(0.28*t+${f4(p)})))`; return { t: 'circle', x: f1(x0 + w * (i + .5) / n), y, r: `2.6*(1-sign(${y}-${f1(132 + Math.min(d, 400))}))+0.01`, col, fill: col, w: .5, dur: .1, at }; });
  // the light clock at rest, before the other one flies past
  const TRI = `(1-abs(2*(0.275*t-floor(0.275*t))-1))`;
  // gamma and the flashes at the station
  const LAMP = 'M-9 0L9 0L6 -16L-6 -16ZM-4 0L4 0L4 34L-4 34Z';
  const flash = (x, at, until) => ({ t: 'circle', x, y: 300, r: '10+70*t/(0.35+t)', col: 'gold2', w: 2, dur: .1, at, until: until });
  const beams = (T, v, at, until) => [[130, 1], [830, -1]].flatMap(([x, d]) => [{ t: 'line', x1: x, y1: 300, x2: `${x}+${d * v}*${upTo(T)}`, y2: 300, col: 'gold', w: 4, dur: .1, at, ...(until ? { until } : {}) }, { t: 'mover', x: `${x}+${d * v}*${upTo(T)}`, y: 300, r: 8, col: 'gold2', at, ...(until ? { until } : {}) }]);
  // flashes sent home -> traveller: one each birthday, 4 light-years away at 0.8c
  const sig = Array.from({ length: 10 }, (_, i) => { const n = i + 1, t = n === 1 ? 5 : (8 + n) / 1.8; return { p: [[0, n], [f4(t - n), f4(t)]], col: n === 1 ? 'rose' : 'gold2', at: n === 1 ? 2 : 3 + (n - 2) * .1, dur: 1.2 }; });
  // the triangle of energy: m fixed, p grows
  const PP = `(3.4*${upTo(9)}/9)`, EE = `sqrt(1+${PP}^2)`;

  BVL.add('rq-t1', {
    title: 'Space and time',
    intro: 'Light has one speed for everybody. From that one sentence you get slow clocks, short rulers, two people who cannot agree on now, a twin who comes home younger, and E = mc². It all hangs on one minus sign.',
    chapters: [
      { t: 'The muon in your hand', sub: 'Two millionths of a second, ten kilometres', s: [
        { k: 'draw', h: 'It should have died up there',
          n: "Hold out your hand. About once a second, a muon flies straight through it. Muons are born some ten kilometres up, where cosmic rays hit the air. On average they last two point two millionths of a second. Even at ninety nine and a half per cent of light speed, that's good for six hundred and sixty metres. So they should all die up there. But here's what we find: plenty of them reach the ground. So who gave them the extra time?",
          items: [
            { t: 'line', x1: 110, y1: 462, x2: 900, y2: 462, col: 'green', w: 4, at: 0 }, { t: 'text', x: 98, y: 462, s: '$0$', al: 'r', col: 'dim', px: 20, at: 2 }, { t: 'line', x1: 110, y1: 132, x2: 900, y2: 132, col: 'dim', w: 1.8, dash: [7, 6], at: 2 }, { t: 'text', x: 98, y: 132, s: '$10$ km', al: 'r', col: 'dim', px: 20, at: 2 },
            ...[[740, 440, 740, 530, 34], [722, 446, 758, 446, 46], [722, 440, 714, 388, 13], [734, 436, 732, 374, 13], [747, 436, 750, 376, 13], [760, 440, 767, 392, 12], [718, 456, 690, 418, 13]].map(([x1, y1, x2, y2, w]) => ({ t: 'line', x1, y1, x2, y2, col: '#e6bd98', w, at: 0, dur: .8 })),
            { t: 'mover', x: 742, y: '190+420*(0.9*t-floor(0.9*t))', r: 6, col: 'rose', trail: .25, at: 1, until: 2 },
            ...muons(150, 290, .66, 90, 4, 'blue'), { t: 'line', x1: 130, y1: 153.8, x2: 460, y2: 153.8, col: 'rose', w: 2.4, dash: [6, 5], at: 4 }, { t: 'text', x: 295, y: 182, s: '$660$ m', al: 'c', col: 'rose', px: 22, at: 4 }, { t: 'text', x: 295, y: 300, s: 'what you would expect', al: 'c', col: 'dim', px: 20, at: 5 },
            ...muons(590, 290, 6.6, 26, 6, 'gold2'), { t: 'line', x1: 520, y1: 132, x2: 520, y2: 462, col: 'dim', w: 1.4, at: 6 }, { t: 'text', x: 295, y: 430, s: 'nothing left down here', al: 'c', col: 'rose', px: 20, at: 5 }, { t: 'text', x: 536, y: 350, s: 'what we find', col: 'gold2', px: 20, at: 6 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say how slow a moving clock is', 'Explain why there is no common "now"', 'Work out who comes home younger', 'Find out what mass really is'],
          n: "One sentence does all of this: light has the same speed for everybody. We'll take it seriously, and see where it ends." },
      ] },

      { t: 'A clock made of light', sub: 'Same speed, longer way', s: [
        { k: 'draw', h: 'One tick, two paths',
          n: "Light has the same speed for you and for somebody who races past you. It's been measured again and again. So let's build a clock from it: a flash that bounces between two mirrors. Every hit at the bottom is a tick. Now let the same clock fly past you. Its light runs on a slant, so it has further to go. Same speed, longer way: each tick takes more time. Just count them. The moving clock falls behind.",
          items: [
            { t: 'line', x1: 86, y1: 195, x2: 154, y2: 195, col: 'lime', w: 6, at: 2, until: 4 }, { t: 'line', x1: 86, y1: 395, x2: 154, y2: 395, col: 'lime', w: 6, at: 2, until: 4 }, { t: 'mover', x: 120, y: `389-188*${TRI}`, r: 9, col: 'gold2', at: 2, until: 4 }, { t: 'text', x: 180, y: 295, s: 'a flash of light', col: 'gold2', px: 22, at: 2, until: 4 }, { t: 'text', x: 180, y: 395, s: 'tick', col: 'lime', px: 22, at: 3, until: 4 },
            { t: 'lclock', cx: 490, cy: 295, w: 820, hh: 200, b: .6, speed: .62, at: 4, go: 4 }, { t: 'text', x: 480, y: 492, s: 'same speed $c$, longer way: fewer ticks', al: 'c', col: 'gold', px: 23, at: 6 } ] },
        { k: 'draw', h: 'Pythagoras does the rest',
          n: "Look at one crossing. For the clock itself the light goes straight across, so this side is c times its own time, tau. For you, the clock has moved on by v t. And the light took the long side, c t. Pythagoras gives you one line, and you solve it for t. It's tau times a number called gamma. At six tenths of light speed, gamma is one and a quarter. For a long time it's hardly more than one, and then it runs away.",
          items: [
            { t: 'line', x1: 130, y1: 370, x2: 130, y2: 170, col: 'lime', w: 5, at: 1 }, { t: 'text', x: 116, y: 270, s: '$c\\,\\tau$', al: 'r', col: 'lime', px: 26, at: 1 }, { t: 'line', x1: 130, y1: 370, x2: 280, y2: 370, col: 'blue', w: 5, at: 2 }, { t: 'text', x: 205, y: 396, s: '$v\\,t$', al: 'c', col: 'blue', px: 26, at: 2 }, { t: 'line', x1: 280, y1: 370, x2: 130, y2: 170, col: 'gold', w: 5, at: 3 }, { t: 'text', x: 226, y: 252, s: '$c\\,t$', col: 'gold', px: 26, at: 3 }, { t: 'path', pts: [[130, 350], [150, 350], [150, 370]], col: 'dim', w: 2, at: 2 },
            { t: 'text', x: 290, y: 150, s: '$(ct)^2 = (c\\tau)^2 + (vt)^2$', col: 'ink', px: 23, at: 4 }, { t: 'text', x: 75, y: 472, s: '$t = \\gamma\\,\\tau, \\qquad \\gamma = \\dfrac{1}{\\sqrt{1 - v^2/c^2}}$', col: 'gold2', px: 26, at: 5 },
            { t: 'graph', x: 580, y: 210, w: 310, h: 240, xr: [0, 1.02], yr: [0, 7], fns: [{ f: '1/sqrt(1-x^2)', b: .99, col: 'gold' }], trace: { f: 0, x: `0.6+0.385*((t-5)+abs(t-5))/2/5-0.385*((t-10)+abs(t-10))/2/5` }, at: 6 }, { t: 'text', x: 594, y: 192, s: '$\\gamma$', col: 'dim', px: 23, at: 6 }, { t: 'text', x: 890, y: 478, s: 'speed $v/c$', al: 'r', col: 'dim', px: 19, at: 6 }, { t: 'text', x: 568, y: 416, s: '$1$', al: 'r', col: 'dim', px: 20, at: 6 }, { t: 'line', x1: 880, y1: 210, x2: 880, y2: 450, col: 'rose', w: 1.8, dash: [6, 6], at: 7 }, { t: 'text', x: 700, y: 375, s: '$1.25$ at $0.6c$', al: 'c', col: 'gold2', px: 20, at: 6, until: 7 } ] },
        { k: 'calc', h: 'The muon, solved', q: 'A muon lasts $2.2\\,\\mu\\text{s}$ on its own clock and flies at $0.995c$. How far does it get for us? And how thick are $10$ km of air for the muon? ($c = 3.0\\times10^5$ km/s)',
          qn: 'A muon lasts two point two microseconds on its own clock, and flies at zero point nine nine five times light speed. How far does it get for us? And how thick are ten kilometres of air for the muon?',
          fig: [
            { t: 'line', x1: 590, y1: 450, x2: 900, y2: 450, col: 'green', w: 4 }, { t: 'rect', x: 620, y: 150, w: 90, h: 300, fill: 'rgba(140,200,255,.16)', col: 'blue' }, { t: 'text', x: 665, y: 130, s: '$10$ km of air', al: 'c', col: 'blue', px: 19 }, { t: 'text', x: 665, y: 474, s: 'for us', al: 'c', col: 'dim', px: 20 },
            { t: 'arrow', x1: 665, y1: 150, x2: 665, y2: 347, col: 'gold', w: 5, step: 2 }, { t: 'text', x: 665, y: 375, s: '$6.6$ km', al: 'c', col: 'gold', px: 20, step: 2 },
            { t: 'rect', x: 790, y: 420, w: 90, h: 30, fill: 'rgba(140,200,255,.16)', col: 'blue', step: 3 }, { t: 'text', x: 835, y: 398, s: '$1$ km', al: 'c', col: 'blue', px: 20, step: 3 }, { t: 'arrow', x1: 835, y1: 420, x2: 835, y2: 440, col: 'gold', w: 5, hs: 8, step: 3 }, { t: 'text', x: 835, y: 474, s: 'for the muon', al: 'c', col: 'dim', px: 20, step: 3 } ],
          steps: [
            { s: '$\\gamma = \\dfrac{1}{\\sqrt{1 - 0.995^2}} = 10.0$', why: 'only the speed counts', n: 'Gamma first. One minus zero point nine nine five squared is about a hundredth, so gamma is ten.' },
            { s: '$t = \\gamma\\,\\tau = 22\\,\\mu\\text{s}$', why: 'its clock is slow, so for us it lasts longer', n: 'So for us it lasts ten times as long: twenty two microseconds.' },
            { s: '$0.995 \\times 3.0\\times10^5 \\times 22\\times10^{-6} = 6.6$ km', why: 'on average: many reach the ground', n: "In that time it covers six point six kilometres. That's the average, so a good share of them get all the way down." },
            { s: '$L = \\dfrac{L_0}{\\gamma} = \\dfrac{10}{10.0} = 1.0$ km', why: 'lengths along the motion shrink', n: "And the muon? It says its clock is perfectly fine. But the air rushes past, and it's only one kilometre thick. Both agree on who reaches the ground. That's how it has to be." } ] },
        { k: 'q', q: 'A spaceship is $100$ m long and $20$ m wide when it stands still. It passes you at $0.8c$ ($\\gamma = \\tfrac53$). For you it is',
          qn: 'A spaceship is a hundred metres long and twenty metres wide when it stands still. It passes you at eight tenths of light speed, where gamma is five thirds. How big is it for you?',
          o: ['$60$ m long, $12$ m wide', '$60$ m long, $20$ m wide', '$167$ m long, $20$ m wide', '$100$ m long, $20$ m wide'], c: 1, a: '$60$ m long, $20$ m wide',
          w: ['$L = \\dfrac{100}{5/3} = 60$ m, along the motion only', 'If widths shrank too, two equal rings that meet would each have to slip through the other', '$167$ m uses $\\gamma$ the wrong way round'],
          an: "Sixty metres long, and still twenty wide. Only the length along the motion shrinks. If widths shrank as well, two equal rings flying at each other would each have to slip through the other. And a hundred and sixty seven is gamma the wrong way round." },
      ] },

      { t: 'Whose now?', sub: 'Together for you, not for her', s: [
        { k: 'draw', h: 'Two lamps and a passenger',
          n: "You stand in the middle between two lamps. They flash. Both flashes reach you at the same moment, so you say they flashed together. Once more, but now a friend rides past, and she's right beside you as they flash. In your picture she runs towards the right hand flash, and meets it first. Nobody argues about that. But for her, light has the same speed from both sides, and both lamps were equally far away. So she must say that the right one flashed first. And she's as right as you are.",
          items: [
            { t: 'line', x1: 90, y1: 400, x2: 870, y2: 400, col: 'dim', w: 3, at: 0 }, ...[130, 830].flatMap(x => [{ t: 'line', x1: x, y1: 400, x2: x, y2: 318, col: 'dim', w: 5, at: 0 }, { t: 'circle', x, y: 300, r: 15, fill: '#11302a', col: 'gold', w: 3, at: 0 }]), { t: 'person', x: 480, y: 352, s: .78, col: 'lime', s1: 'you', at: 0 },
            flash(130, 1, 2.6), flash(830, 1, 2.6), ...beams(5, 70, 1, 3),
            { t: 'text', x: 480, y: 262, s: 'together!', al: 'c', col: 'lime', px: 23, at: 2, until: 3 },
            { t: 'line', x1: 90, y1: 236, x2: 870, y2: 236, col: 'dim', w: 2, at: 3 }, { t: 'person', x: 480, y: 172, s: .95, col: 'blue', hair: '#7a4a20', at: 3, until: 3.5 }, { t: 'person', x: `480+30*${upTo(11.667)}`, y: 172, s: .95, col: 'blue', hair: '#7a4a20', at: 3.5 }, { t: 'line', x1: `480+30*${upTo(11.667)}`, y1: 236, x2: `480+30*${upTo(11.667)}`, y2: 300, col: 'blue', w: 1.8, dash: [5, 5], dur: .2, at: 3.5 },
            flash(130, 3.5, 5), flash(830, 3.5, 5), ...beams(11.667, 60, 3.5),
            { t: 'circle', x: 596.7, y: 300, r: 15, col: 'rose', w: 4, at: 4.7 }, { t: 'text', x: 552, y: 340, s: 'she meets it here', col: 'rose', px: 20, at: 4.7 },
            { t: 'text', x: 130, y: 470, s: 'equally far, same speed', col: 'blue', px: 20, at: 6, al: 'l' }, { t: 'text', x: 870, y: 470, s: 'so the right one came first', al: 'r', col: 'blue', px: 20, at: 7 } ] },
        { k: 'draw', h: 'The same thing on a map',
          n: "Let's draw a map: place across, time upwards. Measure time in seconds and place in light seconds, and light runs at forty five degrees. Anything that happens is a point. Here are the two flashes, A and B. Your now is this level line, and both are on it. Now change to her view, at half the speed of light. Watch. B slides down and A climbs. So B was first. But look at the light lines. They haven't moved at all.",
          items: [
            { t: 'st', cx: 380, cy: 318, w: 620, hh: 330, x: [-4, 4], ct: [0, 4.258], boost: 1, vlab: 1, cone: [0, 0], lx: ' ', ly: ' ', seq: [{ b: 0 }, { b: .5, at: 6, dur: 5 }], pts: [{ x: -1.5, t: 2.5, lab: 'A', col: 'rose', flash: 1, at: 3 }, { x: 1.5, t: 2.5, lab: 'B', col: 'lime', flash: 1, at: 3.4 }], at: 0 },
            { t: 'text', x: 690, y: 500, s: 'place', al: 'r', col: 'dim', px: 19, at: 0 }, { t: 'text', x: 394, y: 128, s: 'time', col: 'dim', px: 19, at: 0 }, { t: 'text', x: 720, y: 190, s: 'light: $45^\\circ$', col: 'gold', px: 21, at: 1 },
            { t: 'text', x: 720, y: 270, s: 'you: together', col: 'ink', px: 21, at: 4 }, { t: 'text', x: 720, y: 330, s: 'she: B first', col: 'blue', px: 21, at: 8 }, { t: 'text', x: 720, y: 400, s: '$\\Delta t\' = -\\gamma\\,\\dfrac{v\\,\\Delta x}{c^2}$', col: 'gold2', px: 23, at: 9 } ] },
        { k: 'q', q: 'A happens here. B happens $3$ minutes later, $5$ light-minutes away. Which is true?',
          qn: 'A happens here. B happens three minutes later, five light minutes away. Which of these is true?',
          o: ['A may be the cause of B', 'For some people B happens first', 'Everybody says A came first', 'B happened before A for everybody'], c: 1, a: 'For some people B happens first',
          w: ['$5 > 3$: not even light gets from A to B in time', 'So A cannot cause B, and the order depends on who looks', 'With $5$ minutes and $3$ light-minutes it would be the other way: a cause is possible, and everybody agrees on the order'],
          an: "For some people B comes first. Light needs five minutes, and there were only three, so A can't have caused B. That's why it does no harm if people disagree about the order. Whenever a signal could get there, everybody agrees. Nobody ever sees the glass break before it falls." },
      ] },

      { t: 'The minus sign', sub: 'What nobody can change', s: [
        { k: 'eq', h: 'From your map to hers',
          lines: ["x' = \\gamma\\,(x - vt), \\qquad t' = \\gamma\\,(t - vx)", "t'^2 - x'^2 = \\gamma^2(1-v^2)\\,(t^2 - x^2) = t^2 - x^2", '\\tau^2 = t^2 - x^2'], box: 2, at: [0, 3, 4], note: 'Units with $c = 1$: seconds and light-seconds, years and light-years.',
          n: "This is the change of view, in units where c is one. Place and time get mixed. But is there anything that stays? Square both, subtract, and the gammas cancel. So t squared minus x squared is the same for everybody. And it has a meaning: it's the time, squared, on a clock that flies straight from one event to the other. It's Pythagoras, with a minus." },
        { k: 'draw', h: 'Three clocks',
          n: "On paper, all points one centimetre from here make a circle. With the minus sign they make this curve instead. Send off three clocks at different speeds. Every dot is one second on that clock. All the first ticks lie on the first curve, and all the second ticks on the second. Now climb into the blue clock. It stands still, and the others fly. But every tick only slides along its curve. Nobody can push it off.",
          items: [
            { t: 'st', cx: 400, cy: 316, w: 640, hh: 340, x: [-4, 4], ct: [0, 4.25], boost: 1, cone: [0, 0], lx: ' ', ly: ' ', hyper: [1, 2, 3], seq: [{ b: 0 }, { b: .5, at: 5, dur: 4 }, { b: -.6, at: 7, dur: 6 }], lines: [{ p: [[0, 0], [0, 3.6]], tick: 1, col: 'lime', at: 2, dur: 2.5 }, { p: [[0, 0], [2, 4]], tick: 1, col: 'blue', at: 2, dur: 2.5 }, { p: [[0, 0], [-2.4, 4]], tick: 1, col: 'rose', at: 2, dur: 2.5 }], at: 0 },
            { t: 'text', x: 745, y: 480, s: 'place', col: 'dim', px: 19, at: 0 }, { t: 'text', x: 414, y: 128, s: 'time', col: 'dim', px: 19, at: 0 }, { t: 'text', x: 745, y: 210, s: '$t^2 - x^2 = 3^2$', col: 'lime', px: 21, at: 1 }, { t: 'text', x: 745, y: 260, s: '$t^2 - x^2 = 2^2$', col: 'lime', px: 21, at: 1.3 }, { t: 'text', x: 745, y: 310, s: '$t^2 - x^2 = 1^2$', col: 'lime', px: 21, at: 1.6 }, { t: 'text', x: 745, y: 385, s: 'each dot: $1$ s', col: 'gold2', px: 21, at: 3 } ] },
        { k: 'calc', h: 'One flash, two people', q: 'For you a lamp flashes $3$ light-seconds away, at $t = 9$ s. Where and when is that for somebody who passes you at $t = 0$ with $v = 0.8$ towards the lamp?',
          qn: 'For you, a lamp flashes three light seconds away, after nine seconds. Somebody passed you at time zero, at eight tenths of light speed, towards the lamp. Where and when is the flash for them?',
          fig: [
            { t: 'st', cx: 745, cy: 305, w: 270, hh: 300, x: [-1, 8], ct: [0, 10], frame: .8, cone: [0, 0], net: 0, lab2: 0, lx: 'x', ly: 't', pts: [{ x: 3, t: 9, lab: 'flash', col: 'rose', dx: 40, dy: 4 }], lines: [{ p: [[0, 0], [8, 10]], col: 'blue', t: .5 }] }, { t: 'text', x: 745, y: 482, s: 'blue: the one who passes you', al: 'c', col: 'blue', px: 19 } ],
          steps: [
            { s: '$\\gamma = \\dfrac{1}{\\sqrt{1 - 0.64}} = \\dfrac53$', why: '$\\sqrt{0.36} = 0.6$', n: 'Gamma is one over the root of zero point three six: five thirds.' },
            { s: "$x' = \\tfrac53\\,(3 - 0.8\\cdot 9) = -7$", why: 'minus: behind them', n: 'For x, three minus seven point two is minus four point two. Times five thirds, minus seven. They had passed the lamp long before.' },
            { s: "$t' = \\tfrac53\\,(9 - 0.8\\cdot 3) = 11$", why: 'the term $vx$ is the whole point', n: 'For t, nine minus two point four is six point six. Times five thirds, eleven seconds.' },
            { s: '$9^2 - 3^2 = 72 = 11^2 - 7^2$', why: 'always check like this', n: 'And the check. Eighty one minus nine is seventy two. A hundred and twenty one minus forty nine is seventy two. Different people, same number.' } ] },
        { k: 'q', q: 'A ship passes you at $0.5c$ and fires a probe forwards, at $0.8c$ as seen from the ship. How fast is the probe for you?',
          qn: 'A ship passes you at half the speed of light, and fires a probe forwards, at eight tenths as seen from the ship. How fast is the probe for you?',
          o: ['$1.3c$', '$0.93c$', '$c$', '$0.89c$'], c: 1, a: '$0.93c$',
          w: ["Divide $x = \\gamma(x'+vt')$ by $t = \\gamma(t'+vx')$: $\\ w = \\dfrac{u+v}{1+uv}$", '$\\dfrac{1.3}{1.4} = 0.93$', '$1.3$ just adds. And for $u = 1$ the formula gives $1$: light stays light'],
          an: "Zero point nine three. Go back to your own map, divide place by time, and you get u plus v, over one plus u v. That's one point three over one point four. Just adding gives more than light speed. And put in light itself, u equals one: out comes one. So we're back where we started." },
      ] },

      { t: 'The twins', sub: 'A corner costs you years', s: [
        { k: 'draw', h: 'Ten candles or six',
          n: "One twin stays at home. The other flies to a star, four light years away, at eight tenths of light speed, and comes straight back. At home that takes ten years. Each leg goes four across and five up. Five squared minus four squared is nine, so it's three years on board. There and back: six. The one at home blows out ten candles, and the traveller six. The longer line has the shorter time. That's the minus sign again.",
          items: [
            { t: 'st', cx: 260, cy: 312, w: 238, hh: 357, x: [-1, 6], ct: [0, 10.5], lx: ' ', ly: ' ', lines: [{ p: [[0, 0], [0, 10]], tick: 1, col: 'lime', at: 2, dur: 3 }, { p: [[0, 0], [4, 5], [0, 10]], tick: 1, col: 'blue', at: 3, dur: 6 }], at: 0 }, { t: 'text', x: 150, y: 146, s: 'years', al: 'r', col: 'dim', px: 19, at: 0 }, { t: 'text', x: 385, y: 478, s: 'light-years', col: 'dim', px: 19, at: 0 }, { t: 'text', x: 124, y: 320, s: 'home', al: 'r', col: 'lime', px: 20, at: 2 }, { t: 'text', x: 312, y: 262, s: '$4$ across, $5$ up', col: 'blue', px: 20, at: 3 },
            { t: 'text', x: 560, y: 150, s: '$\\sqrt{5^2 - 4^2} = 3$ each way', col: 'gold2', px: 23, at: 4 },
            ...[[240, 10, 'lime', 'at home: 10', 6], [380, 6, 'blue', 'on board: 6', 6.5]].flatMap(([y, n, col, s, at]) => [{ t: 'person', x: 550, y: y - 10, s: .8, col, hair: '#5a3a20', at: col === 'lime' ? 0 : .9 }, ...Array.from({ length: n }, (_, i) => ({ t: 'line', x1: 610 + 29 * i, y1: y + 36, x2: 610 + 29 * i, y2: y - 2, col, w: 7, at: at + i * .04, dur: .4 })), ...Array.from({ length: n }, (_, i) => ({ t: 'circle', x: 610 + 29 * i, y: `${y - 15}+1.5*sin(9*t+${i})`, r: 4.5, fill: 'gold2', col: 'gold', w: 1.5, at: at + .1 + i * .04, dur: .3 })), { t: 'text', x: 610, y: y - 42, s, col, px: 21, at }]) ] },
        { k: 'tip', warn: true, h: 'But who was moving?', wrong: 'For the traveller it was the Earth that flew away and came back, so the twin at home must be younger.',
          p: 'Steady motion is relative. A corner is not. One of the two lines is straight, the other one bends, and only the traveller is pressed into the seat at the turn.',
          n: "Can't the traveller say the same thing? It was the Earth that flew off and came back? No. Steady motion is relative, but a corner isn't. At the turn everything slides off the traveller's table. At home, not a drop is spilled." },
        { k: 'draw', h: 'What the traveller sees',
          n: "Let's check it. The twin at home sends a flash on every birthday. Flashes run at forty five degrees. In the three years on the way out, exactly one of them catches up. On the way back they come thick and fast: nine of them, in three years. One and nine make ten. So the traveller, too, counts ten birthdays at home, and only six on board. No contradiction anywhere.",
          items: [
            { t: 'st', cx: 300, cy: 312, w: 238, hh: 357, x: [-1, 6], ct: [0, 10.5], lx: ' ', ly: ' ', lines: [{ p: [[0, 0], [0, 10]], tick: 1, col: 'lime', t: .2, dur: .6 }, { p: [[0, 0], [4, 5], [0, 10]], tick: 1, col: 'blue', t: .4, dur: .8 }, ...sig], at: 0 }, { t: 'text', x: 164, y: 320, s: 'home', al: 'r', col: 'lime', px: 20, at: 0 }, { t: 'text', x: 424, y: 312, s: 'turn', col: 'blue', px: 20, at: 0 },
            { t: 'text', x: 560, y: 180, s: 'way out: $3$ years on board', col: 'blue', px: 22, at: 2 }, { t: 'text', x: 560, y: 218, s: '$1$ birthday seen', col: 'rose', px: 24, at: 2.5 }, { t: 'text', x: 560, y: 290, s: 'way back: $3$ years on board', col: 'blue', px: 22, at: 3 }, { t: 'text', x: 560, y: 328, s: '$9$ birthdays seen', col: 'gold2', px: 24, at: 3.6 }, { t: 'text', x: 560, y: 410, s: '$1 + 9 = 10$', col: 'gold', px: 30, at: 4 } ] },
        { k: 'q', q: 'A star is $12$ light-years away. You fly there and straight back at $0.6c$. By how much are you younger than your twin?',
          qn: 'A star is twelve light years away. You fly there and straight back, at six tenths of light speed. By how many years are you younger than your twin?',
          o: ['$4$ years', '$8$ years', '$10$ years', '$32$ years'], c: 1, a: '$8$ years',
          w: ['At home: $2\\cdot\\dfrac{12}{0.6} = 40$ years', 'On board: $2\\sqrt{20^2 - 12^2} = 2\\cdot16 = 32$ years', '$4$ counts one way only; $32$ is how much you aged; $10$ multiplies by $\\gamma$ instead of dividing'],
          an: "Eight years. At home it takes forty. Each leg is twelve across and twenty up, so sixteen years on board, and thirty two altogether. Four is only one way. Thirty two is how much you have aged, not the difference." },
      ] },

      { t: 'What mass really is', sub: 'The same minus sign, once more', s: [
        { k: 'draw', h: 'The triangle of energy',
          n: "Take something that moves, and divide its path by its own time instead of yours. Out come two things that belong together: momentum p and energy E. And there's that minus again: E squared minus p squared is m squared. That's a right angled triangle, and the mass is the side that never changes. Push harder, and p and E both grow. The speed, p over E, creeps towards one and never gets there. And at rest? Then p is zero, and E is m. Put the units back: m c squared.",
          items: [
            { t: 'text', x: 560, y: 140, s: '$E^2 - p^2 = m^2$', col: 'gold2', px: 28, at: 2 },
            { t: 'text', x: 86, y: 310, s: '$m$', al: 'r', col: 'green', px: 27, at: 3.5 },
            { t: 'line', x1: 100, y1: 370, x2: 160, y2: 370, col: 'blue', w: 5, at: 3, until: 4 }, { t: 'line', x1: 100, y1: 250, x2: 160, y2: 370, col: 'gold', w: 5, at: 3, until: 4 }, { t: 'line', x1: 100, y1: 370, x2: `160+340*${upTo(8)}/8`, y2: 370, col: 'blue', w: 5, dur: .1, at: 4, until: 6 }, { t: 'line', x1: 100, y1: 250, x2: `160+340*${upTo(8)}/8`, y2: 370, col: 'gold', w: 5, dur: .1, at: 4, until: 6 },
            { t: 'text', x: 130, y: 396, s: '$p$', al: 'c', col: 'blue', px: 26, at: 3, until: 6 }, { t: 'text', x: 166, y: 238, s: '$E$', col: 'gold', px: 26, at: 3, until: 6 },
            { t: 'line', x1: 100, y1: 370, x2: `500-400*${upTo(2)}/2`, y2: 370, col: 'blue', w: 5, dur: .1, at: 6 }, { t: 'line', x1: 100, y1: 250, x2: `500-400*${upTo(2)}/2`, y2: 370, col: 'gold', w: 5, dur: .1, at: 6 },
            { t: 'line', x1: 560, y1: 300, x2: 860, y2: 300, col: 'dim', w: 4, at: 4 }, { t: 'line', x1: 860, y1: 280, x2: 860, y2: 320, col: 'rose', w: 4, at: 4 }, { t: 'text', x: 860, y: 345, s: '$c$', al: 'c', col: 'rose', px: 24, at: 4 }, { t: 'text', x: 560, y: 345, s: '$0$', al: 'c', col: 'dim', px: 21, at: 4 }, { t: 'text', x: 560, y: 245, s: 'speed $v = \\dfrac pE$', col: 'ink', px: 23, at: 4 },
            { t: 'mover', x: `560+300*(160+340*${upTo(8)}/8-100)/sqrt((160+340*${upTo(8)}/8-100)^2+14400)`, y: 300, r: 10, col: 'gold2', at: 4, until: 6 }, { t: 'mover', x: `560+300*(400-400*${upTo(2)}/2)/sqrt((400-400*${upTo(2)}/2)^2+14400)`, y: 300, r: 10, col: 'gold2', at: 6 },
            { t: 'line', x1: 100, y1: 370, x2: 100, y2: 250, col: 'green', w: 7, at: 3 }, { t: 'text', x: 122, y: 312, s: '$E = m$', col: 'gold', px: 27, at: 7 },
            { t: 'text', x: 480, y: 470, s: '$E_0 = mc^2$', al: 'c', col: 'gold2', px: 36, at: 8 } ] },
        { k: 'draw', h: 'You can always push harder',
          n: "Here's how that looks in a real machine. Across: the energy you give an electron. Up: the speed you get. Newton says the dashed line, straight past light speed and on. Nature says the gold one. Give an electron one million volts. Newton promises almost twice the speed of light. In nineteen sixty four William Bertozzi measured it, with a beam and a clock. Zero point nine four, and no voltage in the world lifts it above one.",
          items: [
            { t: 'graph', x: 110, y: 160, w: 700, h: 290, xr: [0, 5], yr: [0, 2.3], fns: [], at: 0 }, { t: 'text', x: 810, y: 480, s: 'energy given, in units of $mc^2$', al: 'r', col: 'dim', px: 19, at: 1 }, { t: 'text', x: 124, y: 142, s: 'speed $v/c$', col: 'dim', px: 19, at: 2 },
            { t: 'line', x1: 110, y1: f1(450 - 290 / 2.3), x2: 860, y2: f1(450 - 290 / 2.3), col: 'rose', w: 2, dash: [7, 6], at: 2 }, { t: 'text', x: 870, y: f1(450 - 290 / 2.3), s: '$1$', col: 'rose', px: 22, at: 2 },
            { t: 'graph', x: 110, y: 160, w: 700, h: 290, xr: [0, 5], yr: [0, 2.3], acol: NO, fns: [{ f: 'sqrt(2*x)', b: 2.6, col: 'blue', dash: [10, 8] }], at: 3, dur: 2 }, { t: 'text', x: 500, y: 180, s: "Newton", col: 'blue', px: 21, at: 3 },
            { t: 'graph', x: 110, y: 160, w: 700, h: 290, xr: [0, 5], yr: [0, 2.3], acol: NO, fns: [{ f: 'sqrt(1-1/(1+x)^2)', col: 'gold', w: 4 }], trace: { f: 0, x: `4.9*${upTo(9)}/9` }, at: 4, dur: 2 }, { t: 'text', x: 700, y: 352, s: 'nature', col: 'gold', px: 21, at: 4 },
            { t: 'line', x1: f1(110 + 140 * 1.957), y1: 450, x2: f1(110 + 140 * 1.957), y2: f1(450 - 126.087 * 1.978), col: 'dim', w: 1.8, dash: [5, 5], at: 5 }, { t: 'circle', x: f1(110 + 140 * 1.957), y: f1(450 - 126.087 * 1.978), r: 7, fill: 'blue', col: 'blue', at: 6 }, { t: 'text', x: f1(96 + 140 * 1.957), y: 190, s: '$1.98$?', al: 'r', col: 'blue', px: 22, at: 6 }, { t: 'circle', x: f1(110 + 140 * 1.957), y: f1(450 - 126.087 * .941), r: 8, fill: 'gold2', col: 'gold2', at: 8 }, { t: 'text', x: f1(122 + 140 * 1.957), y: 358, s: '$0.94$', col: 'gold2', px: 22, at: 8 }, { t: 'text', x: f1(110 + 140 * 1.957), y: 474, s: '$1$ MeV', al: 'c', col: 'ink', px: 19, at: 5 } ] },
        { k: 'calc', h: 'Five and two make nine', q: 'A lump of mass $5$ with momentum $12$ hits a lump of mass $2$ at rest. They stick. With $c = 1$, what is the mass of the new lump?',
          qn: 'A lump of mass five, with momentum twelve, hits a lump of mass two that is at rest. They stick. In units with c equal to one, what is the mass of the new lump?',
          fig: [
            { t: 'line', x1: 590, y1: 210, x2: 900, y2: 210, col: 'dim', w: 1.6 }, { t: 'circle', x: 640, y: 210, r: 30, fill: 'rgba(159,224,182,.35)', col: 'green' }, { t: 'text', x: 640, y: 210, s: '$5$', al: 'c', px: 24 }, { t: 'arrow', x1: 676, y1: 210, x2: 770, y2: 210, col: 'blue', w: 4 }, { t: 'text', x: 722, y: 186, s: '$p = 12$', al: 'c', col: 'blue', px: 20 }, { t: 'circle', x: 850, y: 210, r: 19, fill: 'rgba(159,224,182,.35)', col: 'green' }, { t: 'text', x: 850, y: 210, s: '$2$', al: 'c', px: 22 }, { t: 'text', x: 600, y: 145, s: 'before', col: 'dim', px: 19 },
            { t: 'line', x1: 590, y1: 390, x2: 900, y2: 390, col: 'dim', w: 1.6, step: 3 }, { t: 'circle', x: `690+14*${upTo(6)}`, y: 390, r: 40, fill: 'rgba(246,165,138,.4)', col: 'rose', dur: .3, step: 3 }, { t: 'text', x: 600, y: 320, s: 'after: mass $9$, and hot', col: 'rose', px: 20, step: 3 } ],
          steps: [
            { s: '$E_1 = \\sqrt{5^2 + 12^2} = 13$', why: '$E^2 = p^2 + m^2$', n: 'The energy of the moving lump is the long side of the triangle. Five, twelve, thirteen.' },
            { s: '$E = 13 + 2 = 15$', why: 'the lump at rest has energy too', n: "The one at rest has energy as well: its mass, two. That's what people forget. Fifteen in all." },
            { s: '$p = 12$', why: 'conserved', n: 'The momentum is still twelve.' },
            { s: '$M = \\sqrt{15^2 - 12^2} = 9$', why: 'not $5 + 2 = 7$', n: "So the mass is the root of two hundred and twenty five minus a hundred and forty four: nine. Not seven! The extra two came out of the motion, and now it sits in the lump as heat. And heat weighs something." } ] },
        { k: 'q', q: 'You heat a cup of tea, and not a drop evaporates. Its mass',
          qn: 'You heat a cup of tea, and not a drop evaporates. What happens to its mass?',
          o: ['stays exactly the same', 'grows a little', 'shrinks a little', 'grows only if it moves'], c: 1, a: 'grows a little',
          w: ['Mass is the energy a thing has when it is at rest as a whole', 'About $60\\,000$ J more: $m = \\dfrac{E}{c^2} \\approx 7\\times10^{-10}$ g', 'The cup need not move: its molecules do'],
          an: 'It grows, a little. Mass is all the energy of a thing that is at rest as a whole, and hot molecules have more. For a cup of tea that makes less than a billionth of a gram. Your kitchen scales will not complain.' },
      ] },

      { t: 'Exam practice', sub: 'One ship, one interval', s: [
        { k: 'tip', h: 'Whose clock is there both times?',
          p: 'Ask first which clock is present at both events. That one shows the proper time $\\tau$, the shortest. Everybody else gets $\\gamma\\tau$. Often $\\tau^2 = t^2 - x^2$ does it in one line, with no $\\gamma$ at all.',
          n: "Exam tip: ask first whose clock is there at both events. That one shows the shortest time, and everybody else gets gamma times more. And try the interval before you reach for gamma. Often it's one line." },
        { k: 'tip', more: true, h: 'Why the Sun shines, and gets lighter',
          p: 'Four hydrogen nuclei become one of helium, and $0.7\\%$ of the mass leaves as light. The Sun sends out $3.8\\times10^{26}$ W: $\\dfrac{3.8\\times10^{26}}{(3\\times10^8)^2} = 4.2\\times10^9$ kg every second.',
          n: "Four hydrogen nuclei weigh a little more than the helium they turn into: nought point seven per cent. The rest leaves as light. Divide the Sun's power by c squared, and it gets four million tonnes lighter, every second. Don't worry. In four and a half billion years, that has cost it about three parts in ten thousand." },
        { k: 'xq', ctx: 'A ship of mass $2.0\\times10^4$ kg flies from the Earth to a station $6.0$ light-years away, which is at rest relative to the Earth. Its speed is $0.60c$. ($c = 3.0\\times10^8\\,\\text{m s}^{-1}$)',
          ctxn: 'A ship of twenty tonnes flies from the Earth to a station six light years away. The station is at rest relative to the Earth. The ship flies at six tenths of light speed.',
          parts: [
            { q: 'How long does the trip take on Earth clocks?', m: 1, a: ['B1 $\\dfrac{6.0}{0.60} = 10$ years'], an: 'Distance over speed: ten years.' },
            { q: 'How long does it take on the ship\'s clock? Use the interval.', qn: "How long does it take on the ship's clock? Use the interval.", m: 2, a: ['M1 $\\tau = \\sqrt{10^2 - 6.0^2}$', 'A1 $\\tau = 8.0$ years'], w: 'The ship\'s clock is present at both events.',
              an: 'The root of a hundred minus thirty six: eight years. The ship was there at both events, so its clock shows the shortest time.' },
            { q: 'How far apart are Earth and station for the crew?', m: 2, a: ['M1 $L = \\dfrac{6.0}{\\gamma}$ with $\\gamma = 1.25$', 'A1 $L = 4.8$ light-years'], w: 'Check: $0.60 \\times 8.0 = 4.8$.',
              an: 'Six over one point two five: four point eight light years. And it fits: eight years at six tenths is four point eight.' },
            { q: 'Find the kinetic energy of the ship.', m: 3, a: ['M1 $K = (\\gamma - 1)\\,mc^2$', 'M1 $K = 0.25 \\times 2.0\\times10^4 \\times 9.0\\times10^{16}$', 'A1 $K = 4.5\\times10^{20}$ J'], w: '$\\tfrac12mv^2$ gives $3.2\\times10^{20}$ J, and no marks.',
              an: "Gamma minus one, times m c squared: four point five times ten to the twenty joules. Half m v squared gives less, and no marks. That's about three quarters of what all of humanity uses in a year. So don't pack yet." } ] },
        { k: 'sum', h: 'What to take with you',
          p: ['Moving clocks are slow: $t = \\gamma\\,\\tau$. Lengths along the motion shrink: $L = L_0/\\gamma$', '"At the same time" depends on who looks', 'For everybody: $\\tau^2 = t^2 - x^2$', 'The bent path has the shorter time', 'For everybody: $m^2 = E^2 - p^2$, and at rest $E = mc^2$'],
          n: "So: one speed for light, and everything else has to give way. Clocks, lengths, even the word now. What stays is a minus sign: time squared minus place squared, energy squared minus momentum squared. And in the time it took me to say that, a few more muons went through your hand. By their clocks, they'd only just been born." },
      ] },
    ],
  });
})();
