// Structures and Materials, topic 3 — Failure and design. One lesson for the topic (format: beyond/FORMAT.md §7).
// Colours: cracks and failure red, loads and stress rose, strength and toughness blue, energy set free lime, answers and choices gold.
(function () {
  const PI = Math.PI;
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s }, o), A = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col }, o), L = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const O = (x, y, r, c, o) => Object.assign({ t: 'circle', x, y, r, col: c, fill: c }, o), P = (pts, o) => Object.assign({ t: 'path', pts }, o), R = (x, y, w, h, o) => Object.assign({ t: 'rect', x, y, w, h }, o);
  const pos = a => `((abs(${a})+(${a}))/2)`, cap = (a, m) => `(${m}-${pos(m + '-' + a)})`, loop = n => `(t-${n}*floor(t/${n}))`, n2 = v => +v.toFixed(3);
  const ramp = (t0, d) => `((1-cos(${n2(PI)}*${cap(pos('t-' + t0) + '/' + d, 1)}))/2)`;      // 0 to 1, smoothly, from t0 on, in d seconds
  const span = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  const curve = (n, X, Y, o) => Array.from({ length: n }, (_, i) => L(X(i / n), Y(i / n), X((i + 1) / n), Y((i + 1) / n), { dur: .3, ...o }));   // a curve that moves, in short lines
  const GREY = 'rgba(159,179,164,.22)', HULL = 'rgba(120,140,150,.55)';

  // the tanker: two halves, hinged at the keel, drawn about the break
  const half = d => `M0 0L6 -26L-5 -52L5 -82L0 -108L${d * 318} -108L${d * 300} -20Q${d * 292} 0 ${d * 262} 0Z`;
  const ship = (d, rot, y, o) => ({ t: 'art', x: 450, y, rot, paths: [{ d: d < 0 ? 'M-150 -108V-158H-80V-108Z' : 'M190 -108V-166H270V-108Z', fill: HULL, col: 'ink', w: 2.4 }, ...(d > 0 ? [{ d: 'M218 -166V-196H242V-166Z', fill: 'rgba(246,165,138,.4)', col: 'ink', w: 2.4 }] : []), { d: half(d), fill: HULL, col: 'ink', w: 3 }], ...o });
  const brk = ramp(.2, 1.6);

  // lines of pull in a sheet with an elliptical hole (half width a, half height b): flow round an ellipse
  const pull = (cx, cy, a, b, x0) => { const r = (a + b) / 2, c2 = r * (a - b) / 2, pts = []; for (let i = 0; i <= 400; i++) { const th = -PI / 2 + PI * i / 400, co = Math.max(Math.cos(th), 1e-4), q = Math.abs(x0) / co, ro = (q + Math.sqrt(q * q + 4 * r * r)) / 2, x = (ro + c2 / ro) * Math.cos(th), y = (ro - c2 / ro) * Math.sin(th); if (Math.abs(y) <= 142) pts.push([cx + Math.sign(x0) * x, cy - y]); } return pts; };
  const lines = (cx, a, b, o) => [14, 42, 70, 98, 126].flatMap(x => [x, -x]).map(x => P(pull(cx, 305, a, b, x), { col: 'rose', w: 2.2, dur: 2, ...o }));

  // the hole that turns into a crack: half width 95, half height b(t) from 95 down to 6.4
  const bt = '(95*exp(-1.35*(1-cos(0.6*t))))', hole = curve(36, s => n2(240 + 95 * Math.cos(2 * PI * s)), s => `310+${n2(Math.sin(2 * PI * s))}*${bt}`, { col: 'ink', w: 3.4, at: 0 }), fac = `(1+190/${bt})`;

  // Griffith: the crack creeps up to the critical length, then runs (x = 1 is critical)
  const u9 = loop(9), xc = `(0.12+0.88*(1-cos(${n2(PI)}*${cap(u9 + '/5', 1)}))/2+1.25*${cap(pos(u9 + '-5') + '/1.5', 1)}^2)`;

  // the Comet: length in mm after x thousand flights, 1/(10 - 0.8x)
  const NF = `(12.38*${cap('t/11', 1)})`, aF = `(1/(10-0.8*${NF}))`;

  // Ashby's chart: log density from 0.3 to 10, log E from 1 to 1000
  const X0 = -.523, AX = v => 110 + (v - X0) / 1.523 * 500, AY = v => 470 - v / 3 * 330, M = `(0.04+0.71*${ramp(.3, 8.5)})`, lg = Math.log10;
  const lx1 = `(${X0}+${pos(`${-X0}-${M}`)})`, lx2 = cap(`(1.5-${M})`, 1), PXX = e => `(110+(${e}+0.523)*${n2(500 / 1.523)})`, PYY = e => `(470-110*(${e}))`;
  const mats = [['steel', 210, 7.85, 'rose', -14, -26, 'r'], ['titanium', 115, 4.5, 'blue', 18, 20, 'l'], ['aluminium', 70, 2.7, 'blue', 18, 20, 'l'], ['concrete', 30, 2.4, 'dim', 18, 16, 'l'], ['nylon', 3, 1.1, 'dim', 18, 8, 'l'], ['spruce', 10, .45, 'gold', 4, -28, 'c'], ['carbon fibre', 144, 1.6, 'lime', -18, -28, 'c']];

  // bell curves: load 100 (spread 15); strength from 200 (30) to 170 (10)
  const BXx = v => 70 + (v - 40) * 2.9, bell = (mu, sg, o) => curve(36, s => `${typeof mu === 'number' ? n2(BXx(mu + (-3.4 + 6.8 * s) * sg)) : `70+2.9*(${mu}+${n2(-3.4 + 6.8 * s)}*${sg}-40)`}`, s => typeof sg === 'number' ? n2(450 - 2500 / sg * Math.exp(-((-3.4 + 6.8 * s) ** 2) / 2)) : `450-${n2(2500 * Math.exp(-((-3.4 + 6.8 * s) ** 2) / 2))}/${sg}`, { w: 4, ...o });
  const mb = ramp(.5, 2.5);

  const link = 'M-11 -20A11 11 0 0 1 11 -20V20A11 11 0 0 1 -11 20Z', man = 'M0 -350m-21 0a21 25 0 1 0 42 0a21 25 0 1 0 -42 0M-14 -318Q-52 -314 -54 -280L-62 -170L-46 -168L-36 -262L-34 -160L-40 0H-14L-4 -150H4L14 0H40L34 -160L36 -262L46 -168L62 -170L54 -280Q52 -314 14 -318Z';

  BVL.add('se-t3', {
    title: 'Failure and design',
    intro: 'A brand new ship lies in calm water and snaps in two, at a third of the stress her steel could carry. Find out why: cracks, energy, and loads that come again and again. Then choose materials, and decide how safe is safe.',
    chapters: [
      { t: 'Broken at the dock', sub: 'Strength is not the whole story', s: [
        { k: 'draw', h: 'The Schenectady, January 1943',
          n: "A brand new tanker lies at the dock, in calm water, on a cold January night. Then, with a bang people hear a mile away, she breaks in two. Her steel was under a third of the stress it could carry. So strength wasn't the problem. And more than a thousand ships built that way, in a hurry, had cracks.",
          items: [
            ship(-1, 0, 340, { at: 0, until: 1.7 }), ship(1, 0, 340, { at: 0, until: 1.7 }), ship(-1, `0-7*${brk}`, `340-22*${brk}`, { at: 1.7, dur: .1 }), ship(1, `7*${brk}`, `340-22*${brk}`, { at: 1.7, dur: .1 }),
            L(40, 312, 920, 312, { col: 'blue', w: 3, at: 0 }), P([[40, 312], [920, 312], [920, 392], [40, 392]], { close: true, col: 'rgba(0,0,0,0)', fill: 'rgba(70,130,180,.38)', w: .1, at: 0 }), T(812, 340, 'calm water', { px: 18, col: 'blue', at: 0 }), P([[450, 210], [456, 240], [445, 268], [456, 292], [450, 318]], { col: 'red', w: 6, at: 1.2, dur: .5, until: 1.7 }),
            L(330, 440, 860, 440, { col: 'blue', w: 16, at: 2 }), T(308, 440, 'her steel could carry', { px: 20, col: 'blue', al: 'r', at: 2 }), L(330, 482, 507, 482, { col: 'rose', w: 16, at: 2.4 }), T(308, 482, 'stress that night', { px: 20, col: 'rose', al: 'r', at: 2.4 })] },
        { k: 'pts', h: 'What you will be able to do', p: ['Say when a crack will run', 'Work out how many loads a part will last', 'Choose the lightest material for a job', 'Say how safe a design really is'],
          n: "By the end you'll know what broke her, how planes fly safely with cracks in them, and how an engineer decides what to build with, and how much is enough." },
      ] },

      { t: 'The trouble with corners', sub: 'Where the lines crowd', s: [
        { k: 'draw', h: 'Follow the lines of pull',
          n: "Pull on a sheet of metal, and picture the pull as lines running through it. Cut a round hole. The lines must go round, so they crowd together at its sides. There the stress is three times as high, and that's true for any size of hole. Now cut a thin slit instead, just as wide. The lines have to swing round its sharp tip, and nearly all the crowding happens at one point.",
          items: [240, 680].flatMap((x, i) => [R(x - 150, 160, 300, 290, { col: 'ink', fill: GREY, at: i * 4 }), ...[-90, 0, 90].flatMap(d => [A(x + d, 152, x + d, 112, 'gold', { w: 4, at: i * 4 }), A(x + d, 458, x + d, 498, 'gold', { w: 4, at: i * 4 })])]).concat([
            ...[14, 42, 70, 98, 126].flatMap(d => [d, -d]).map(d => L(240 + d, 163, 240 + d, 447, { col: 'rose', w: 2.2, at: 0.4, until: 1 })), ...lines(240, 58, 58, { at: 1.1 }), { t: 'circle', x: 240, y: 305, r: 58, col: 'ink', w: 3, at: 1 }, ...[-58, 58].map(d => O(240 + d, 305, 7, 'red', { at: 3 })), T(412, 305, '$\\times3$', { px: 30, col: 'red', at: 3 }),
            ...lines(680, 58, 3, { at: 5 }), L(622, 305, 738, 305, { col: 'ink', w: 6, at: 4.2 }), ...[-60, 60].map(d => O(680 + d, 305, 7, 'red', { at: 5 })), T(852, 305, '$\\times\\,?$', { px: 30, col: 'red', at: 5 })]) },
        { k: 'draw', h: 'Squash the hole flat',
          n: "Take the round hole and squash it. The stress at its tips climbs, slowly at first, then wildly. In nineteen thirteen Inglis worked it out: one, plus two times the root of a over r. Here a is the depth, and r is how round the tip is. Now try a scratch one millimetre deep, with a tip a thousandth of a millimetre round. Sixty four times. A corner you can't even see.",
          items: [
            ...hole, ...[-1, 1].map(d => O(240 + 95 * d, 310, 8, 'red', { at: 0 })), ...[-70, 0, 70].flatMap(d => [A(240 + d, 190, 240 + d, 136, 'gold', { w: 4, at: 0 }), A(240 + d, 446, 240 + d, 496, 'gold', { w: 4, at: 0 })]), { t: 'brace', x1: 240, y1: 424, x2: 335, y2: 424, at: 3 }, T(226, 424, '$a$', { px: 23, al: 'r', at: 3 }), T(352, 292, '$r$', { px: 23, col: 'red', at: 3 }),
            A(500, 480, 500, 122, 'axis', { w: 2, hs: 10, at: 1 }), L(500, 480, 640, 480, { col: 'axis', w: 2, at: 1 }), ...[10, 20, 30].map(v => T(490, 480 - 10.5 * v, `$${v}$`, { px: 18, col: 'dim', al: 'r', at: 1 })), T(514, 124, 'times the stress', { px: 19, col: 'dim', at: 1 }),
            ...span(0, 1, 15, q => L(n2(535 + 56 * q), 480, n2(535 + 56 * q), `480-10.5*${fac}`, { col: 'red', w: 5, at: 0, dur: .2 })),
            T(670, 250, '$\\sigma\\left(1 + 2\\sqrt{\\dfrac ar}\\right)$', { px: 24, at: 2 }), T(670, 340, '$a = 1\\,\\text{mm}$', { px: 20, col: 'dim', at: 4 }), T(670, 372, '$r = 0.001\\,\\text{mm}$', { px: 20, col: 'dim', at: 4.4 }), T(670, 420, '$1 + 2\\sqrt{1000} = 64$', { px: 24, col: 'red', at: 5 })] },
        { k: 'q', q: 'A thin crack is found in the window of a plane. What is a real way to stop it?', qn: "A thin crack is found in the window of a plane. Which of these is a real way to stop it?",
          o: ['drill a round hole at its end', 'polish the whole window', 'pump the cabin up harder', 'nothing can stop a crack'], c: 0, a: 'Drill a hole at its end: a round tip',
          fig: [R(610, 170, 300, 260, { col: 'ink', fill: GREY }), P([[610, 300], [650, 294], [690, 304], [735, 298], [770, 302]], { col: 'red', w: 4 }), ...[680, 760, 840].flatMap(x => [A(x, 162, x, 126, 'gold', { w: 3.4, hs: 10 }), A(x, 438, x, 474, 'gold', { w: 3.4, hs: 10 })])],
          w: ['A $5\\,\\text{mm}$ hole makes $r = 2.5\\,\\text{mm}$ in place of a thousandth', 'For that scratch: about $3.4$ times the stress in place of $64$', 'Polish removes scratches, not a crack; more pressure pulls harder'],
          an: "Drill a hole at its end. You've made the crack longer, and it's safer, because the tip is now round. About three times the stress in place of sixty four. Polishing helps before there's a crack. After, it's too late." },
      ] },

      { t: 'Energy decides', sub: 'Why some cracks stand still', s: [
        { k: 'draw', h: 'Griffith\'s account book',
          n: "But that can't be the whole truth. A perfectly sharp crack would mean endless stress, and every scratched window would fall apart. So in nineteen twenty A. A. Griffith asked about energy. A crack of half length a lets the metal round it relax, and that sets energy free: it grows with a squared. But new surface costs energy, in step with a. Put them together. At first the crack has to climb: it needs help. Past the top it's downhill, and it runs by itself.",
          items: [
            R(70, 140, 340, 330, { col: 'ink', fill: GREY, at: 0 }), ...[130, 240, 350].flatMap(x => [A(x, 134, x, 106, 'gold', { w: 3.4, hs: 10, at: 0 }), A(x, 476, x, 504, 'gold', { w: 3.4, hs: 10, at: 0 })]), ...[[0, 5], [5, 99]].flatMap(([at, until]) => [{ t: 'circle', x: 240, y: 305, r: `58*${xc}`, col: 'lime', fill: 'rgba(228,238,178,.16)', dash: [6, 6], w: 2, at, until, dur: .1 }, L(`240-58*${xc}`, 305, `240+58*${xc}`, 305, { col: 'red', w: 6, at, until, dur: .1 })]), T(240, 453, 'relaxed metal', { px: 19, col: 'lime', al: 'c', at: 3 }),
            { t: 'graph', x: 520, y: 140, w: 380, h: 330, xr: [0, 2.6], yr: [-1.4, 2.6], xt: [], fns: [], at: 3 }, T(534, 122, 'energy', { px: 19, col: 'dim', at: 3 }), T(905, 376, '$a$', { px: 22, col: 'dim', at: 3 }),
            ...[['-(x^2)', 1.18, 'lime', 3.3], ['2*x', 1.3, 'blue', 4], ['2*x-x^2', 2.55, 'gold', 5]].map(([f, b, col, at]) => ({ t: 'graph', x: 520, y: 140, w: 380, h: 330, xr: [0, 2.6], yr: [-1.4, 2.6], acol: 'rgba(0,0,0,0)', fns: [{ f, a: 0, b, col, w: 4 }], at })),
            T(712, 448, 'set free: $a^2$', { px: 20, col: 'lime', at: 3.4 }), T(716, 150, 'new surface: $a$', { px: 20, col: 'blue', at: 4 }), L(666.2, 272, 666.2, 355, { col: 'dim', w: 2, dash: [5, 5], at: 7 }), T(666, 376, 'critical', { px: 19, al: 'c', at: 7 }), T(790, 260, 'both', { px: 20, col: 'gold', at: 5 }),
            O(`520+146.15*${xc}`, `354.5-82.5*(2*${xc}-${xc}^2)`, 10, 'red', { at: 5, dur: .1 })] },
        { k: 'eq', h: 'The rule for running', lines: ['U = 2a\\,G_c - \\frac{\\pi\\sigma^2a^2}E', '\\frac{dU}{da} = 0 \\;\\Rightarrow\\; \\pi\\sigma^2a = EG_c', '\\sigma\\sqrt{\\pi a} = K_c'], box: 2, at: [0, 1, 2],
          note: '$K_c$: fracture toughness, in $\\text{MPa}\\sqrt{\\text m}$. $a$: half the length of a crack inside a plate.',
          n: "Write it for a plate. The cost goes with a, the gain with sigma squared a squared. At the top the slope is zero. And that gives one tidy rule: a crack runs when sigma, times the root of pi a, reaches K c. That's the fracture toughness. It belongs to the material, and it isn't the same thing as strength." },
        { k: 'calc', h: 'How long a crack can you live with?', q: 'Three plates each carry $100\\,\\text{MPa}$: glass ($K_c = 0.75$), aluminium ($30$) and tough steel ($120\\,\\text{MPa}\\sqrt{\\text m}$). How long may a crack inside each be?',
          qn: 'Three plates each carry a hundred megapascals: one of glass, one of aluminium, one of tough steel. Their toughness is on the board. How long may a crack inside each one be?',
          fig: [[150, 'glass', 2, 0, 'hardly visible'], [270, 'aluminium', 19, 1, '$57\\,\\text{mm}$'], [390, 'steel', 300, 2, '$92\\,\\text{cm}$']].flatMap(([y, s, w, step, t]) => [T(600, y, s, { px: 20, col: 'dim' }), R(600, y + 18, 320, 50, { col: 'dim', fill: GREY, lw: 2 }), L(760 - w / 2, y + 43, 760 + w / 2, y + 43, { col: 'red', w: 6, step: step + 1 }), T(920, y, t, { px: 20, col: 'red', al: 'r', step: step + 1 })]),
          steps: [
            { s: '$a = \\dfrac1\\pi\\left(\\dfrac{K_c}\\sigma\\right)^2$', why: 'square $\\sigma\\sqrt{\\pi a} = K_c$; the whole crack is $2a$', n: 'Square the rule, and solve for a. The whole crack is two a.' },
            { s: 'Glass: $a = \\dfrac1\\pi(0.0075)^2 = 18\\,\\mu\\text{m}$, $\\;2a = 0.036\\,\\text{mm}$', why: 'metres, because $K_c$ is in $\\text{MPa}\\sqrt{\\text m}$', n: 'Glass: thirty six thousandths of a millimetre. You would never see it coming.' },
            { s: 'Aluminium: $2a = \\dfrac2\\pi(0.30)^2 = 57\\,\\text{mm}$', why: '$K_c$ is $40$ times glass, so the crack is $1600$ times as long', n: 'Aluminium: fifty seven millimetres. That you can find, if you look.' },
            { s: 'Steel: $2a = \\dfrac2\\pi(1.2)^2 = 0.92\\,\\text{m}$', why: 'toughness counts squared', n: 'Tough steel: ninety two centimetres. You could trip over it. That is what toughness buys you: time to notice.' } ] },
        { k: 'pts', h: 'So what broke the ship?', p: ['A sharp corner, where the crack began', 'Poor steel, which loses its toughness in the cold: it was $-3\\,{}^\\circ\\text{C}$', 'A welded hull: one piece of steel, with no seam to stop the crack'], at: [1, 2, 4],
          n: "So, back to the dock. There was a sharp corner, where the crack could start. There was poor steel, and many steels lose their toughness within a few degrees when they get cold. It was three below zero. And the hull was welded. In a riveted ship a crack reaches the edge of a plate and stops. Here it just kept going." },
        { k: 'tip', warn: true, h: 'Strong is not tough', wrong: 'To be safe from cracks, use a stronger steel.',
          p: 'Stronger steels are usually less tough. And if you then load them more, the critical crack $\\dfrac1\\pi\\left(\\dfrac{K_c}\\sigma\\right)^2$ shrinks twice over.', strikeAt: 1,
          n: "People say: worried about cracks? Use stronger steel. That usually makes it worse. Stronger steels tend to be less tough. And because they're stronger, you load them more." },
        { k: 'q', q: 'A plate with a crack breaks at $200\\,\\text{MPa}$. The same plate with a crack four times as long breaks at', qn: 'A plate with a crack in it breaks at two hundred megapascals. The same plate, with a crack four times as long, breaks at what stress?',
          o: ['$12.5\\,\\text{MPa}$', '$50\\,\\text{MPa}$', '$100\\,\\text{MPa}$', '$200\\,\\text{MPa}$'], c: 2, a: '$\\sigma\\propto\\dfrac1{\\sqrt a}$: half, $100\\,\\text{MPa}$',
          w: ['$K_c$ is fixed, so $\\sigma\\sqrt a$ is fixed', '$50$ forgets the root; $12.5$ squares where it should root', '$200$ treats strength as if the crack did not matter'],
          an: "A hundred. K c is fixed, so sigma times root a is fixed. Four times the length, half the stress. Fifty forgets the root. Two hundred says that cracks don't matter, and we've met that ship." },
      ] },

      { t: 'Again and again', sub: 'Fatigue', s: [
        { k: 'draw', h: 'A little further every flight',
          n: "Bend a paper clip once, and it's fine. Do it twenty times, and it snaps. That's fatigue: a load far too small to break it, repeated, and each time the crack grows a little. A plane's cabin is pumped up on every flight, and let down again. Here's the length of a crack against the number of flights. For thousands of flights, next to nothing. Then it turns the corner, and it's all over in a few days.",
          items: [
            R(90, 170, 250, 270, { col: 'ink', fill: GREY, at: 0 }), ...[130, 215, 300].flatMap(x => [A(x, 162, x, `148-22*(1+sin(5*t))/2`, 'gold', { w: 4, hs: 10, at: 0, dur: .3 }), A(x, 448, x, `462+22*(1+sin(5*t))/2`, 'gold', { w: 4, hs: 10, at: 0, dur: .3 })]),
            L(90, 305, 98, 305, { col: 'red', w: 5, at: 0, until: 4 }), L(90, 305, `97+14*${aF}`, `305`, { col: 'red', w: 5, at: 4, dur: .1 }), T(250, 508, 'pumped up, let down', { px: 19, col: 'dim', al: 'c', at: 3 }),
            { t: 'graph', x: 470, y: 150, w: 420, h: 310, xr: [0, 13], yr: [0, 12], xt: [[4, '4000'], [8, '8000'], [12, '12 000']], yt: [[5, '5'], [10, '10']], fns: [{ f: '1/(10-0.8*x)', a: 0, b: 12.39, col: 'red', w: 4 }], at: 4, dur: 11.2 }, T(484, 134, 'crack, mm', { px: 19, col: 'dim', at: 4 }), T(892, 504, 'flights', { px: 19, col: 'dim', al: 'r', at: 4 }), O(`470+32.31*${NF}`, `460-25.83*${aF}`, 9, 'gold2', { at: 4, dur: .1 }), T(560, 410, 'nothing to see', { px: 20, col: 'dim', at: 5 })] },
        { k: 'calc', h: 'The Comet, roughly', q: 'Near a cabin window the stress swings by $\\Delta\\sigma = 300\\,\\text{MPa}$ every flight. A crack grows by $\\dfrac{da}{dN} = C(\\Delta\\sigma\\sqrt{\\pi a})^4$ per flight, with $C = 10^{-11}$ (metres, MPa). It starts at $a_0 = 0.1\\,\\text{mm}$. How many flights does the plane have?',
          qn: 'Near a cabin window the stress swings by three hundred megapascals on every flight. The law on the board, named after Paul Paris, says how far a crack grows each time. It starts at a tenth of a millimetre. How many flights does the plane have?',
          fig: [{ t: 'path', pts: [[620, 210], [640, 190], [860, 190], [880, 210], [880, 390], [860, 410], [640, 410], [620, 390]], close: true, col: 'ink', fill: 'rgba(140,200,255,.12)', w: 4 }, P([[880, 205], [894, 190], [900, 172], [914, 158]], { col: 'red', w: 5 }), { t: 'circle', x: 898, y: 180, r: 34, col: 'gold', dash: [5, 5], w: 2 }, T(750, 300, 'window', { px: 20, col: 'dim', al: 'c' }), T(750, 446, '$1/a_0 = 10\\,000\\,\\text{m}^{-1}$', { px: 20, col: 'gold', al: 'c', step: 2 })],
          steps: [
            { s: '$\\dfrac{da}{dN} = C\\,\\Delta\\sigma^4\\pi^2\\,a^2$', why: 'the fourth power of a square root is a square', n: 'The fourth power of the root of pi a is pi squared a squared.' },
            { s: '$C\\,\\Delta\\sigma^4\\pi^2 = 10^{-11}(300)^4\\pi^2 = 0.80$', why: '$300^4 = 8.1\\times10^9$', n: 'The constants come to zero point eight.' },
            { s: '$\\displaystyle\\int_{a_0}^{a_c}\\dfrac{da}{a^2} = 0.80N \\;\\Rightarrow\\; N = \\dfrac1{0.80}\\left(\\dfrac1{a_0} - \\dfrac1{a_c}\\right)$', why: 'separate $a$ from $N$', n: 'Separate, and integrate. You get one over the first length, minus one over the last.' },
            { s: '$N \\approx \\dfrac{10\\,000}{0.80} = 12\\,500$ flights', why: '$1/a_c$ is tiny beside $1/a_0$', n: 'The last length hardly matters. About twelve and a half thousand flights. The real Comets broke up after thirteen hundred, and nine hundred. Real windows were worse than this sum.' } ] },
        { k: 'q', q: 'In that sum, halve the stress swing. The plane now lasts', qn: 'In that sum, halve the swing in the stress. How much longer does the plane last?',
          o: ['twice as long', 'four times as long', '$16$ times as long', 'for ever'], c: 2, a: '$N\\propto\\dfrac1{\\Delta\\sigma^4}$: $\\;2^4 = 16$ times',
          w: ['The power in the growth law is $4$', 'Twice would need the power $1$, four times the power $2$', '“For ever” can be true of steel under a low enough stress. Aluminium has no such limit'],
          an: "Sixteen times. The stress comes in to the fourth power. That's why a rounded corner is worth so much: it takes a little stress off, and gives you years. For ever? Steel does have a safe limit. Aluminium has none." },
        { k: 'draw', h: 'Fly with cracks, safely',
          n: "So how do planes stay up? Not by having no cracks. At a gentler stress, eighty megapascals, say you can find a crack from five millimetres, and it gets dangerous at sixty. Our law says forty five thousand flights lie between. So look every fifteen thousand. You have three chances to find it before it matters.",
          items: [
            { t: 'graph', x: 120, y: 140, w: 740, h: 320, xr: [0, 60], yr: [0, 66], xt: [[10, '10 000'], [25, '25 000'], [40, '40 000'], [55, '55 000']], yt: [[5, '5'], [60, '60']], fns: [{ f: '1000/(240.4-4.0426*x)', a: 0, b: 55.35, col: 'red', w: 4 }], trace: { f: 0, x: '55.3*(1-cos(0.5*t))/2' }, at: 0, dur: 2 }, T(134, 124, 'crack, mm', { px: 19, col: 'dim', at: 0 }), T(862, 504, 'flights', { px: 19, col: 'dim', al: 'r', at: 0 }),
            L(120, 435.8, 860, 435.8, { col: 'gold', w: 2, dash: [7, 6], at: 2 }), T(140, 414, 'you can find it', { px: 20, col: 'gold', at: 2 }), L(120, 169, 860, 169, { col: 'red', w: 2, dash: [7, 6], at: 2.5 }), T(140, 190, 'dangerous', { px: 20, col: 'red', at: 2.5 }),
            { t: 'brace', x1: 243, y1: 250, x2: 803, y2: 250, at: 3 }, T(523, 226, '$45\\,000$ flights', { px: 22, al: 'c', at: 3 }), ...[20, 35, 50].flatMap((v, i) => [L(120 + v * 12.333, 290, 120 + v * 12.333, 460, { col: 'blue', w: 3, dash: [4, 5], at: 4 + .3 * i }), T(120 + v * 12.333, 274, 'look', { px: 21, col: 'blue', al: 'c', at: 4 + .3 * i })])] },
      ] },

      { t: 'Choosing well', sub: 'One number for each job', s: [
        { k: 'eq', h: 'The lightest stiff beam', lines: ['m = \\rho AL', '\\text{stiffness} \\propto EI \\propto EA^2 \\;\\Rightarrow\\; A \\propto \\frac1{\\sqrt E}', 'm \\propto \\frac\\rho{\\sqrt E} \\qquad\\text{so make}\\quad \\frac{\\sqrt E}\\rho \\quad\\text{large}'], box: 2, at: [1, 3, 5],
          note: 'Square beam, $I = \\frac{A^2}{12}$. For a rod that is pulled: $\\frac E\\rho$. For a flat plate: $\\frac{\\sqrt[3]E}\\rho$.',
          n: "Now, what should you build it from? Say a beam must be stiff, and as light as possible. Its mass is rho A L. You may choose A, the cross section. But the stiffness is fixed, and it goes as E times A squared. So throw A out. What's left of the material is one number: the root of E, over rho. That's Ashby's recipe, and it works for any job." },
        { k: 'draw', h: 'All the materials at once',
          n: "Here are materials by stiffness and by density, and each step is a factor. Every beam along this line weighs the same. Now slide the line up, towards lighter beams, and see who drops out. Nylon, then steel. Concrete, titanium, aluminium. And still standing at the end: carbon fibre, and wood. So for a light stiff beam, a tree beats every metal. That's why the first planes were wooden. Count the price as well, and carbon comes last.",
          items: [
            A(110, 470, 636, 470, 'axis', { w: 2, hs: 10, at: 0 }), A(110, 470, 110, 122, 'axis', { w: 2, hs: 10, at: 0 }), T(124, 122, '$E$, GPa', { px: 19, col: 'dim', at: 0 }), T(634, 512, 'density, t/m$^3$', { px: 19, col: 'dim', al: 'r', at: 0 }), ...[.5, 1, 2, 4, 8].map(v => T(AX(lg(v)), 490, `$${v}$`, { px: 17, col: 'dim', al: 'c', at: 0 })), ...[1, 10, 100, 1000].map(v => T(100, AY(lg(v)), `$${v}$`, { px: 17, col: 'dim', al: 'r', at: 0 })),
            ...mats.flatMap(([s, E, r, col, dx, dy, al]) => { const m = n2(lg(Math.sqrt(E) / r)); return [O(n2(AX(lg(r))), n2(AY(lg(E))), 11, col, { at: 0.3, until: 2, fill: col }), O(n2(AX(lg(r))), n2(AY(lg(E))), `4+7*(1+(${m}-${M})/(abs(${m}-${M})+0.01))/2`, col, { at: 2, dur: .1 }), T(AX(lg(r)) + dx, AY(lg(E)) + dy, s, { px: 19, col, al, at: 0.3 })]; }),
            L(AX(-.04), AY(0), AX(1), AY(2.08), { col: 'gold2', w: 3, dash: [8, 6], at: 1, until: 2 }), L(PXX(lx1), PYY(`2*(${lx1}+${M})`), PXX(lx2), PYY(`2*(${lx2}+${M})`), { col: 'gold2', w: 3, dash: [8, 6], at: 2, dur: .2 }),
            T(700, 168, '$\\sqrt E/\\rho$', { px: 24, col: 'gold2', at: 3 }), ...[['steel', '1.9', 'rose', 3.3], ['titanium', '2.4', 'blue', 4], ['aluminium', '3.1', 'blue', 4.3], ['spruce', '7.0', 'gold', 5], ['carbon fibre', '7.5', 'lime', 5]].flatMap(([s, v, col, at], i) => [T(700, 222 + 42 * i, s, { px: 20, col, at }), T(930, 222 + 42 * i, `$${v}$`, { px: 21, col, al: 'r', at })]), T(700, 452, 'by price: wood wins,', { px: 18, col: 'dim', at: 8 }), T(700, 478, 'carbon comes last', { px: 18, col: 'dim', at: 8 })] },
        { k: 'q', q: 'A steel beam weighs $10\\,\\text{kg}$. You replace it by a spruce beam that is just as stiff. With $\\frac{\\sqrt E}\\rho = 1.85$ and $7.03$, the spruce beam weighs', qn: 'A steel beam weighs ten kilograms. You replace it with a spruce beam, a thicker one, just as stiff. The two index numbers are on the board. What does the wooden one weigh?',
          o: ['$2.6\\,\\text{kg}$', '$10\\,\\text{kg}$', '$38\\,\\text{kg}$', '$210\\,\\text{kg}$'], c: 0, a: '$m\\propto\\dfrac\\rho{\\sqrt E}$: $\\;10\\times\\dfrac{1.85}{7.03} = 2.6\\,\\text{kg}$',
          w: ['$38$ has the ratio upside down', '$210$ compares $E$ alone, and forgets that wood is light and the beam is thicker', 'Equally stiff does not mean equally heavy'],
          an: "Two point six. A bigger index means a lighter beam. Thirty eight has it upside down. Two hundred and ten looks at E alone: steel is twenty one times as stiff, but not by the kilogram." },
      ] },

      { t: 'How safe is safe?', sub: 'Spread matters more than you think', s: [
        { k: 'draw', h: 'Which bridge would you stand on?',
          n: "The safety factor is strength over load: two or three for a bridge, one and a half for a plane. But look closer. Loads vary from day to day. Strength varies too, from one piece to the next. Bridge A has a mean strength of two hundred, twice the load, but its quality is all over the place. Bridge B is weaker, only a hundred and seventy, but each one is made alike. Which is safer?",
          items: [
            A(70, 450, 920, 450, 'axis', { w: 2, hs: 10, at: 0 }), ...[100, 170, 200].map(v => T(BXx(v), 474, `$${v}$`, { px: 19, col: 'dim', al: 'c', at: v === 170 ? 5 : 2 })), T(918, 500, 'force', { px: 19, col: 'dim', al: 'r', at: 0 }), ...bell(100, 15, { col: 'rose', at: 2 }), T(BXx(100), 254, 'load', { px: 22, col: 'rose', al: 'c', at: 2 }),
            ...bell(200, 30, { col: 'blue', at: 3, until: 5 }), T(BXx(214), 342, 'strength, A', { px: 22, col: 'blue', at: 4 }), ...bell(200, 30, { col: 'blue', w: 2, dash: [5, 6], at: 5 }), ...bell(`(200-30*${mb})`, `(30-20*${mb})`, { col: 'gold', at: 5 }), T(BXx(182), 210, 'strength, B', { px: 22, col: 'gold', at: 5.6 }), P(span(112, 128, 2, v => [BXx(v), 440]), { col: 'red', w: 7, at: 6 }), T(BXx(120), 418, '?', { px: 27, col: 'red', al: 'c', at: 6 })] },
        { k: 'calc', h: 'A or B?', q: 'The load is $100$ with a spread of $15$. Bridge A has strength $200$, spread $30$. Bridge B has $170$, spread $10$. All are normal and independent. Which is safer?',
          qn: 'The load is a hundred, with a standard deviation of fifteen. Bridge A has strength two hundred, give or take thirty. Bridge B has a hundred and seventy, give or take ten. Which is safer?',
          fig: [...[['load', 100, 15, 'rose', 130], ['A', 200, 30, 'blue', 176], ['B', 170, 10, 'gold', 222]].flatMap(([t, m, d, col, y]) => [L(600 + (m - d - 70) * 1.9, y, 600 + (m + d - 70) * 1.9, y, { col, w: 5 }), O(600 + (m - 70) * 1.9, y, 7, col), T(600 + (m + d - 70) * 1.9 + 14, y, t, { px: 20, col })]),
            { t: 'chart', x: 640, y: 300, w: 240, h: 130, vals: [1.43, 0.05], labels: ['A', 'B'], cols: ['blue', 'gold'], show: false, px: 19, step: 3 }, T(760, 480, 'failures in a thousand', { px: 19, col: 'dim', al: 'c', step: 3 }), T(700, 280, '$1.4$', { px: 20, col: 'blue', al: 'c', step: 3 }), T(820, 404, '$0.05$', { px: 20, col: 'gold', al: 'c', step: 3 })],
          steps: [
            { s: 'It fails when $R - S < 0$', why: '$R$: strength, $S$: load', n: 'It fails when strength minus load drops below zero.' },
            { s: '$\\beta = \\dfrac{\\mu_R - \\mu_S}{\\sqrt{\\sigma_R^2 + \\sigma_S^2}}$', why: 'the variances add, even for a difference', n: 'So ask how many standard deviations the gap is. The variances add, and we call the answer beta.' },
            { s: 'A: $\\dfrac{100}{\\sqrt{1125}} = 2.98$, B: $\\dfrac{70}{\\sqrt{325}} = 3.88$', why: '$30^2 + 15^2 = 1125$ and $10^2 + 15^2 = 325$; a bigger $\\beta$ is safer', n: 'A is two point nine eight away from failure. B is three point eight eight.' },
            { s: 'A fails with $0.14\\%$, B with $0.005\\%$', why: '$\\Phi(-2.98)$ and $\\Phi(-3.88)$', n: 'From the normal table, A fails about once in seven hundred, B once in nineteen thousand. So B, with the smaller safety factor, is twenty eight times safer. Even quality beats a high average.' } ] },
        { k: 'draw', h: 'Ropes, not chains',
          n: "Now hang something from a chain. One bad link, and it's gone. Hang it from a cable of many wires, and when one snaps, the others take over. So always give the load a second way. In nineteen sixty seven the bridge at Point Pleasant, West Virginia, hung on chains with just two bars side by side. One bar broke, from a crack three millimetres long. Forty six people died.",
          items: [
            L(150, 118, 350, 118, { col: 'dim', w: 7, at: 0 }), { t: 'art', x: 250, y: 150, paths: [{ d: link, col: 'ink', w: 5 }], at: 0 }, L(250, 172, 250, 220, { col: 'ink', w: 9, at: 0 }), { t: 'art', x: 250, y: 242, paths: [{ d: link, col: 'red', w: 5 }], at: 0, until: 1.4 }, { t: 'art', x: 250, y: 242, paths: [{ d: 'M-11 -2V-20A11 11 0 0 1 11 -20V-8', col: 'red', w: 5 }], at: 1.4, dur: .1 },
            ...[[0, 1.4, 366], [1.4, 99, `366+${cap('300*t^2', 94)}`]].map(([at, until, y]) => ({ t: 'art', x: 250, y, paths: [{ d: 'M0 -102V-54', col: 'ink', w: 9 }, { d: 'M-11 -52A11 11 0 0 1 11 -52V-12A11 11 0 0 1 -11 -12Z', col: 'ink', w: 5 }, { d: 'M-50 0H50V70H-50Z', fill: 'rgba(232,189,98,.3)', col: 'gold', w: 2.4 }], at, until, dur: at ? .1 : 1 })), L(170, 532, 330, 532, { col: 'dim', w: 3, at: 0 }), T(330, 232, 'one link', { px: 21, col: 'red', at: 1 }), T(330, 262, 'is enough', { px: 21, col: 'red', at: 1 }),
            L(540, 118, 800, 118, { col: 'dim', w: 7, at: 2 }), ...[-36, -24, -12, 0, 12, 24].map(d => L(670 + d, 120, 670 + d, 366, { col: 'ink', w: 5, at: 2 })), L(706, 120, 706, 366, { col: 'ink', w: 5, at: 2, until: 2.5 }), P([[706, 120], [706, 200], [712, 226], [726, 238]], { col: 'red', w: 5, at: 2.5, dur: .2 }), P([[706, 366], [706, 300], [714, 278], [728, 270]], { col: 'red', w: 5, at: 2.5, dur: .2 }),
            R(620, 366, 100, 70, { col: 'gold', fill: 'rgba(232,189,98,.3)', at: 2 }), T(760, 320, 'six still hold', { px: 21, col: 'lime', at: 2.7 })] },
        { k: 'q', q: 'A chain has $100$ links. Each one fails under a certain load with a chance of $0.1\\%$. The chain fails with a chance of about', qn: 'A chain has a hundred links. Under a certain load, each one fails with a chance of one in a thousand. What is the chance that the chain fails?',
          o: ['$0.001\\%$', '$0.1\\%$', '$1\\%$', '$9.5\\%$'], c: 3, a: '$1 - 0.999^{100} = 9.5\\%$',
          w: ['Every link must hold: $0.999^{100} = 0.905$', '$0.1\\%$ is one link alone', '$0.001\\%$ divides by $100$, as if more links helped'],
          an: "Nine and a half percent. Every single link has to hold, so multiply zero point nine nine nine by itself a hundred times. Dividing by a hundred would mean that more links make it safer. In a chain, each one is another chance to fail." },
      ] },

      { t: 'Why you can\'t just scale it up', sub: 'Galileo, a tower and an exam', s: [
        { k: 'draw', h: 'Ten times as tall',
          n: "One last trap. Make a person ten times as tall, in the same shape. The bones are ten times as wide both ways, so a hundred times as strong. But the weight goes with volume: a thousand times. So the stress is ten times as big, and that's about what breaks a thigh bone. The giant falls at the first step. And a model bridge that holds proves nothing about the real one.",
          items: [
            { t: 'art', x: 110, y: 500, s: .1, paths: [{ d: man, fill: 'gold2', col: 'gold2', w: 2 }], at: 0 }, T(110, 448, '$1.75\\,\\text{m}$', { px: 18, al: 'c', at: 0 }), { t: 'art', x: 300, y: 500, s: `0.1+0.92*${ramp(.2, 3)}`, paths: [{ d: man, fill: 'rgba(245,220,162,.3)', col: 'gold2', w: 3 }], at: 1, dur: .2 }, L(50, 502, 420, 502, { col: 'dim', w: 3, at: 0 }), T(385, 130, '$17.5\\,\\text{m}$', { px: 20, at: 1.6 }),
            { t: 'chart', x: 520, y: 150, w: 380, h: 300, max: 1000, vals: [100, 1000], labels: ['strength', 'weight'], cols: ['blue', 'rose'], px: 19, pre: '× ', at: 3 }, T(520, 200, 'stress $\\times\\,10$', { px: 25, col: 'red', at: 4 })] },
        { k: 'tip', more: true, h: 'The tower with a secret', p: 'New York, 1978: William LeMessurier found that joints of his new Citicorp tower had been bolted, not welded, and that slanting winds pulled $40\\%$ harder than planned. He told the owners. Welders covered two hundred joints by night. The public learned of it in 1995.',
          n: "In nineteen seventy eight an engineer, William LeMessurier, found that his new New York tower could fall in a storm that comes about every sixteen years. He could have kept quiet. He told the owners, and welders fixed two hundred joints by night. But the people in the streets weren't told until nineteen ninety five." },
        { k: 'tip', h: 'Two questions, two formulas', p: 'Will it break now? Compare $\\sigma\\sqrt{\\pi a}$ with $K_c$. When will it break? Integrate the growth law. Use metres. Inside a plate, $a$ is half the crack.',
          n: 'In an exam, ask which question it is. Will it break now? Then compare with K c. When will it break? Then integrate. Use metres, and remember that a is half the crack.' },
        { k: 'xq', ctx: 'An aluminium panel ($K_c = 30\\,\\text{MPa}\\sqrt{\\text m}$) is pulled from $0$ to $120\\,\\text{MPa}$ on every flight. Inside it is a crack of half length $a$, and $\\dfrac{da}{dN} = 10^{-11}(\\Delta\\sigma\\sqrt{\\pi a})^4$ in metres and MPa.',
          ctxn: 'An aluminium panel is pulled from nothing to a hundred and twenty megapascals on every flight. It has a crack inside, which grows by the law on the board.',
          fig: [R(690, 430, 220, 72, { col: 'ink', fill: GREY }), L(765, 458, 835, 458, { col: 'red', w: 6 }), { t: 'brace', x1: 800, y1: 480, x2: 835, y2: 480 }, T(788, 482, '$a$', { px: 20, al: 'r' }), ...[720, 800, 880].flatMap(x => [A(x, 425, x, 404, 'gold', { w: 3, hs: 8 }), A(x, 507, x, 528, 'gold', { w: 3, hs: 8 })])],
          parts: [
            { q: 'Find the critical $a$.', qn: 'Find the critical half length.', m: 2, a: ['M1 $a_c = \\dfrac1\\pi\\left(\\dfrac{30}{120}\\right)^2$', 'A1 $0.0199\\,\\text{m} = 20\\,\\text{mm}$'], an: 'A quarter, squared, over pi. Twenty millimetres.' },
            { q: 'Flights from $a = 1\\,\\text{mm}$?', qn: 'The crack starts at one millimetre. How many flights are left?', m: 3, a: ['M1 $\\dfrac{da}{dN} = ka^2$, $\\;k = 10^{-11}(120)^4\\pi^2 = 0.0205$', 'M1 $N = \\dfrac1k\\left(\\dfrac1{a_0} - \\dfrac1{a_c}\\right)$', 'A1 $\\dfrac{1000 - 50.3}{0.0205} = 46\\,400$'], an: 'The constant is zero point zero two zero five. One over the start, minus one over the end, divided by that. Forty six thousand four hundred.' },
            { q: 'How many of them go by before $2\\,\\text{mm}$?', qn: 'How many of those go by before the crack reaches two millimetres?', m: 2, a: ['M1 $\\dfrac{1000 - 500}{0.0205}$', 'A1 $24\\,400$: more than half'], an: 'Twenty four thousand four hundred. More than half its life has gone, and it has grown one millimetre.' },
            { q: 'Visible from $5\\,\\text{mm}$. How often to look, for $3$ chances?', qn: 'You can see it from five millimetres. How often must you look, to get three chances?', m: 3, a: ['M1 $\\dfrac{200 - 50.3}{0.0205}$', 'A1 $7300$ flights', 'B1 Divide by $3$: every $2400$'], w: 'Count only the flights in which it can be seen and is not yet critical.', an: 'From five millimetres to critical there are only seven thousand three hundred flights. Divide by three: every two thousand four hundred.' } ] },
        { k: 'sum', p: ['Sharp tips multiply stress: $1 + 2\\sqrt{a/r}$', 'A crack runs when $\\sigma\\sqrt{\\pi a} = K_c$', 'Fatigue: nearly all the life is spent while the crack is tiny', 'Light and stiff beam: make $\\dfrac{\\sqrt E}\\rho$ large', 'Even quality beats a high average; give the load a second way', 'Twice as big means twice the stress'],
          n: "So, that ship had steel that was strong enough, and nobody had asked the other question: how long a crack can it live with? Round the corners. Choose tough. Count the loads, and go and look. And when you can, give the load a second way home." },
      ] },
    ],
  });
})();
