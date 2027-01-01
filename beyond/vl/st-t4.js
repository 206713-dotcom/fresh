// Stars and the Universe, topic 4: The big picture. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: what shines gold, dark matter violet, what was expected and dark energy blue, redshift and heat rose or red, us and results lime.
(function () {
  const PI = Math.PI, DARK = '#0b1d17', NONE = 'rgba(0,0,0,0)';
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.6 }, o);
  const dash = (x1, y1, x2, y2, col, o) => seg(x1, y1, x2, y2, col, Object.assign({ w: 2, dash: [7, 6] }, o));
  const arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3.2 }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o), mid = (x, y, s, o) => say(x, y, s, Object.assign({ al: 'c' }, o));
  const dot = (x, y, r, col, o) => Object.assign({ t: 'circle', x, y, r, fill: col, col }, o);
  const ring = (x, y, r, col, o) => Object.assign({ t: 'circle', x, y, r, col, w: 2.2 }, o);
  const path = (pts, col, o) => Object.assign({ t: 'path', pts, col, w: 3 }, o);
  const mov = (x, y, r, col, o) => Object.assign({ t: 'mover', x, y, r, col }, o);
  const rect = (x, y, w, h, col, o) => Object.assign({ t: 'rect', x, y, w, h, col }, o);
  const art = (x, y, s, paths, o) => Object.assign({ t: 'art', x, y, s, paths }, o);
  const brace = (x1, y1, x2, y2, o) => Object.assign({ t: 'brace', x1, y1, x2, y2 }, o);
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const saw = (T, p) => `((t+${p || 0})/${T}-floor((t+${p || 0})/${T}))`;
  const ramp = (e, a, d) => `((abs((${e}-${a})/${d})-abs((${e}-${a})/${d}-1)+1)/2)`;          // 0 to 1 while e goes from a to a + d
  const run = (x1, y1, x2, y2, col, n, T, o) => range(n, i => mov(`${x1}+(${x2 - x1})*${saw(T, i * T / n)}`, `${y1}+(${y2 - y1})*${saw(T, i * T / n)}`, 4.5, col, o));

  // running through stops [[when, value], …] as e grows; points along a curve a, b, c
  const via = (e, P) => P.slice(1).reduce((s, p, i) => p[1] === P[i][1] ? s : s + `+(${p[1] - P[i][1]})*${ramp(e, P[i][0], +(p[0] - P[i][0]).toFixed(3))}`, String(P[0][1]));
  const bez = (a, b, c, s) => [0, 1].map(k => (1 - s) ** 2 * a[k] + 2 * (1 - s) * s * b[k] + s * s * c[k]), along = (a, b, c, T, p) => { const s = saw(T, p); return [0, 1].map(k => `(1-${s})^2*${a[k]}+2*(1-${s})*${s}*${b[k]}+${s}^2*${c[k]}`); };
  const rnd = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
  // a galaxy of dots, two arms, turning once in 2 pi / w seconds
  const galaxy = (x, y, R, w, o) => [dot(x, y, R * 1.02, 'rgba(245,220,162,.08)', { ...o, col: NONE }), dot(x, y, R * 0.13, 'gold2', o), ...range(2, j => range(24, i => { const u = (i + 1.5) / 25, a = (j * PI + 4.3 * Math.pow(u, 0.62) + (rnd(i + 50 * j) - 0.5) * 0.3).toFixed(3), r = (R * (0.14 + 0.84 * u)).toFixed(1); return mov(`${x}+${r}*cos(${w}*t-${a})`, `${y}-${r}*sin(${w}*t-${a})`, (3 + 2.4 * rnd(i + 9 + 31 * j)) * Math.min(1, 0.55 + R / 300), rnd(i + 70 + j) > 0.7 ? 'blue' : 'gold2', o); })).flat(), ...range(30, i => { const r = (R * Math.sqrt((i + 3) / 33)).toFixed(1), a = (i * 2.39996).toFixed(3); return mov(`${x}+${r}*cos(${w}*t-${a})`, `${y}-${r}*sin(${w}*t-${a})`, 1.9, 'dim', o); })];
  // a model galaxy, speeds in km/s, distance in thousands of light years: what the stars explain, and what is measured
  const SEEN = '1176*sqrt((1-(1+x/9)*exp(-x/9))/(x+0.01))', REAL = '200*x/sqrt(x^2+35^2)', BOTH = `sqrt((${SEEN})^2+(${REAL})^2)`, vs = x => 1176 * Math.sqrt((1 - (1 + x / 9) * Math.exp(-x / 9)) / x), vb = x => Math.hypot(vs(x), 200 * x / Math.hypot(x, 35));
  const gr = { x: 120, y: 130, w: 700, h: 330 }, GX = v => 120 + v * 7, GY = v => 460 - v * 330 / 280;
  const RACE = [[48, 20], [125, 54], [205, 88]];                        // px, thousands of light years
  const SIZE = '0.7539*((exp(0.08986*(x+13.46))-exp(-0.08986*(x+13.46)))/2)^0.6667', SLOW = '(1+0.1074*x)^0.6667';
  const S4 = '(1-exp(-t/1.6))', CX = 480, CY = 265;
  // the lens: a light path over and one under the group
  const SRC = [90, 320], US = [850, 320], over = [470, 50], under = [470, 590];
  const FOG = [[0, 60, 300], [0.08, 130, 190], [0.17, 200, 350], [0.25, 110, 420], [0.34, 235, 250], [0.42, 310, 410], [0.5, 365, 200], [0.58, 430, 300], [1, 860, 300]], fe = saw(8);
  // a wave drawn in short lines, so it can be stretched: from w0 wide to w1 wide
  const wave = (x0, y, w0, w1, col, o) => range(72, i => { const X = k => `${x0}+${(k / 72 * w0).toFixed(1)}+${(k / 72 * (w1 - w0)).toFixed(1)}*${ramp('t', 1, 5)}`, Y = k => +(y - 26 * Math.sin(k / 72 * 12 * PI)).toFixed(1); return { t: 'line', x1: X(i), y1: Y(i), x2: X(i + 1), y2: Y(i + 1), col, w: 3, dur: 0.05, ...o }; });

  BVL.add('st-t4', {
    challenge: true,
    title: 'The big picture',
    intro: 'Stars that circle too fast, galaxies that all run away, and a hiss that would not go. Three odd things people noticed, and what they say about everything there is.',
    chapters: [
      { t: 'A star that should fly away', sub: 'Something is holding it, and nobody can see what', s: [
        { k: 'draw', h: 'What is holding this star?',
          n: "This is a galaxy, a few hundred billion stars going round together. Now look at this one, far out. At every moment it wants to fly straight on, like a stone from a sling. Only a pull towards the middle can keep it on its circle. So add up every star you can see, and work out the pull. It isn't nearly enough. This star should have left long ago. It's still there.",
          items: [
            ...galaxy(300, 312, 150, 0.34, { at: 0 }), ring(300, 312, 180, 'rgba(228,238,178,.3)', { dash: [5, 7], at: 1, w: 1.6 }),
            mov('300+180*cos(0.34*t)', '312-180*sin(0.34*t)', 11, 'lime', { at: 0 }),
            { t: 'arrow', x1: '300+180*cos(0.34*t)', y1: '312-180*sin(0.34*t)', x2: '300+180*cos(0.34*t)-72*sin(0.34*t)', y2: '312-180*sin(0.34*t)-72*cos(0.34*t)', col: 'gold', w: 3.4, at: 0, dur: 0.1, hs: 14 },
            { t: 'arrow', x1: '300+166*cos(0.34*t)', y1: '312-166*sin(0.34*t)', x2: '300+104*cos(0.34*t)', y2: '312-104*sin(0.34*t)', col: 'rose', w: 4, at: 0, dur: 0.1, hs: 14 },
            dot(600, 176, 10, 'lime', { at: 1 }), say(624, 176, 'a star far out', { col: 'lime', at: 1 }),
            arr(580, 236, 614, 236, 'gold', { at: 2 }), say(624, 236, 'where it wants to go', { col: 'gold', at: 2 }),
            arr(614, 296, 580, 296, 'rose', { at: 3 }), say(624, 296, 'the pull that holds it', { col: 'rose', at: 3 }),
            rect(590, 372, 96, 26, 'gold', { fill: 'rgba(232,189,98,.8)', at: 4 }), say(700, 385, 'pull of all you see', { px: 17, col: 'gold', at: 4 }),
            rect(590, 424, 320, 26, 'rose', { fill: 'rgba(246,165,138,.3)', at: 5 }), say(590, 476, 'pull it would take', { px: 18, col: 'rose', at: 5 }) ] },
        { k: 'pts', h: 'Three odd things', at: [1, 2, 3],
          p: ['Stars far out circle much too fast', 'Galaxies all move away from us', 'A faint hiss comes from every direction'],
          n: "We'll follow three odd things people noticed. Stars that circle too fast. Galaxies that all run away from us. And a hiss in an antenna that wouldn't stop. Each looks like a mistake. Together they tell you what the universe is made of, and how it began." },
      ] },

      { t: 'Weighing with a stopwatch', sub: 'Speed tells you how much is inside', s: [
        { k: 'draw', h: 'Far out, slow',
          n: "Start at home, with the Sun and its planets. Nearly all the mass sits in the middle, so the pull gets weaker further out. The Earth does thirty kilometres a second. Jupiter does thirteen. Neptune, thirty times as far out as we are, only five and a half. It has to be slow. A faster Neptune would simply leave.",
          items: [
            dot(210, 320, 22, 'gold2', { at: 0 }), ring(210, 320, 50, 'rgba(228,238,178,.3)', { w: 1.5, at: 0 }), ring(210, 320, 104, 'rgba(228,238,178,.3)', { w: 1.5, at: 0 }), ring(210, 320, 168, 'rgba(228,238,178,.3)', { w: 1.5, at: 0 }),
            mov('210+50*cos(2*t)', '320-50*sin(2*t)', 7, 'blue', { at: 0 }), mov('210+104*cos(0.4*t+1)', '320-104*sin(0.4*t+1)', 11, 'rose', { at: 0 }), mov('210+168*cos(0.11*t+2)', '320-168*sin(0.11*t+2)', 9, 'violet', { at: 0 }), mid(210, 130, 'distances squeezed', { px: 17, col: 'dim', at: 0 }),
            { t: 'graph', x: 500, y: 140, w: 390, h: 310, xr: [0, 32], yr: [0, 34], xt: [10, 20, 30], yt: [10, 20, 30], fns: [{ f: '29.8/sqrt(x)', col: 'dim', a: 0.8 }], at: 1 }, say(514, 122, 'speed, km/s', { px: 17, col: 'dim', at: 1 }), say(906, 496, 'times the Earth\'s distance', { px: 17, col: 'dim', al: 'r', at: 1 }),
            dot(500 + 390 / 32, 450 - 29.8 * 310 / 34, 8, 'blue', { at: 2 }), say(530, 176, 'Earth 30', { col: 'blue', at: 2 }), dot(500 + 5.2 * 390 / 32, 450 - 13.1 * 310 / 34, 9, 'rose', { at: 3 }), say(580, 314, 'Jupiter 13', { col: 'rose', at: 3 }), dot(500 + 30 * 390 / 32, 450 - 5.4 * 310 / 34, 8, 'violet', { at: 4 }), say(905, 372, 'Neptune 5.4', { col: 'violet', al: 'r', at: 4 }) ] },
        { k: 'eq', h: 'Turn it round, and you can weigh', at: [1, 3],
          lines: ['v=\\sqrt{\\dfrac{GM}{r}}', 'M=\\dfrac{v^2\\,r}{G}'], box: 1, note: '$M$: all the mass inside the path. Twice as fast: $4$ times the mass. Twice as far at the same speed: $2$ times the mass.',
          n: "Now turn that round. The speed depends on the mass inside the path, and on how far out you are. So measure the speed and the distance, and you've weighed whatever is in the middle. The mass grows with the speed squared, and with the distance. It doesn't matter whether the stuff shines. It only has to pull." },
        { k: 'draw', h: 'What Vera Rubin measured',
          n: "In the nineteen seventies, Vera Rubin and Kent Ford did this for whole galaxies. Most of the stars sit near the middle, so further out the speed should drop, as it does for Neptune. Here's that curve. And here's what came out. It doesn't drop. However far out they looked, the stars were just as fast. So there has to be more and more mass out there, where there's almost nothing to see.",
          items: [
            { t: 'graph', ...gr, xr: [0, 100], yr: [0, 280], xt: [[20, '20,000'], [40, '40,000'], [60, '60,000'], [80, '80,000'], [100, '100,000']], yt: [100, 200], fns: [{ f: SEEN, col: 'blue', dash: [9, 7], a: 0.3 }], at: 1 }, say(134, 112, 'speed, km/s', { px: 17, col: 'dim', at: 1 }), say(850, 504, 'light years from the middle', { px: 17, col: 'dim', al: 'r', at: 1 }), say(134, 504, 'a typical galaxy, drawn from a model', { px: 15, col: 'dim', at: 4 }),
            say(GX(66), GY(vs(66)) + 42, 'expected', { col: 'blue', at: 2 }),
            ...[12, 20, 28, 36, 44, 52, 60, 68, 76, 84, 92].map((x, i) => dot(GX(x), GY(vb(x) + (rnd(i + 4) - 0.5) * 12), 7, 'gold2', { at: 3 + i * 0.09 })), { t: 'graph', ...gr, xr: [0, 100], yr: [0, 280], acol: NONE, fns: [{ f: BOTH, col: 'gold', a: 0.3 }], at: 4, trace: { f: 0, x: `4+92*${saw(9)}` } },
            say(GX(58), GY(vb(58)) - 34, 'measured', { col: 'gold', px: 22, at: 4 }), brace(GX(94), GY(vb(94)) + 12, GX(94), GY(vs(94)) - 6, { at: 6 }), say(GX(94) - 14, 262, 'something extra', { al: 'r', col: 'rose', px: 18, at: 6 }) ] },
        { k: 'draw', h: 'The race you can watch',
          n: "Let's race them. At each distance, a blue dot goes as fast as the stars we see can explain. A gold dot goes as fast as the real ones. Close in, they stay together for a while. Far out, gold simply runs away. And it never flies off. So the pull out there must be real, whatever makes it.",
          items: [
            dot(300, 318, 34, 'rgba(245,220,162,.14)', { at: 0, col: NONE }), dot(300, 318, 18, 'gold2', { at: 0 }), ...RACE.map(([r]) => ring(300, 318, r, 'rgba(228,238,178,.28)', { w: 1.5, at: 0 })), dash(300, 318, 515, 318, 'dim', { at: 0, w: 1.4 }),
            ...RACE.flatMap(([r, x]) => [[vs(x), 'blue', 8], [vb(x), 'gold', 9]].map(([v, c, s]) => { const w = (v / 225 * 0.5 * 205 / r).toFixed(4); return mov(`300+${r}*cos(${w}*t)`, `318-${r}*sin(${w}*t)`, s, c, { at: 1, trail: 1.2 }); })),
            dot(610, 200, 9, 'blue', { at: 1 }), say(634, 200, 'what the stars explain', { col: 'blue', at: 1 }), dot(610, 250, 9, 'gold', { at: 2 }), say(634, 250, 'what they really do', { col: 'gold', at: 2 }),
            say(600, 340, 'close in: a small lead', { px: 20, at: 3 }), say(600, 384, 'far out: gold runs away', { px: 20, at: 4 }), say(600, 428, 'and yet it stays', { px: 20, col: 'rose', at: 5 }) ] },
        { k: 'calc', h: 'How much is missing?', q: 'Stars at $20\\,000$ and at $60\\,000$ light years circle equally fast. Inside the wide path you see only $1.2$ times as much as inside the narrow one, where nothing is missing. How much is unseen?',
          qn: 'In a galaxy, stars twenty thousand and sixty thousand light years out circle equally fast. Inside the wide path you can see only one point two times as much as inside the narrow one. Say nothing is missing further in. What share of the mass inside the wide path is unseen?',
          fig: [ring(750, 250, 45, 'gold', { w: 2.4 }), ring(750, 250, 135, 'gold', { w: 2.4 }), dot(750, 250, 20, 'gold2', {}), mov('750+45*cos(1.5*t)', '250-45*sin(1.5*t)', 8, 'lime', {}), mov('750+135*cos(0.5*t)', '250-135*sin(0.5*t)', 8, 'lime', {}), mid(750, 320, '20,000', { px: 17, col: 'dim' }), mid(750, 410, '60,000', { px: 17, col: 'dim' }),
            rect(600, 446, 300, 26, 'violet', { fill: 'rgba(201,180,255,.25)', step: 0 }), rect(600, 446, 120, 26, 'gold', { fill: 'rgba(232,189,98,.85)', step: 1 }), mid(660, 496, 'seen 1.2', { px: 17, col: 'gold', step: 1 }), mid(810, 496, 'unseen 1.8', { px: 17, col: 'violet', step: 2 })],
          steps: [
            { s: '$v$ the same, $r$ three times: $M$ is $3$ times as large', why: '$M=v^2r/G$', n: 'Same speed, three times the distance. So there must be three times the mass inside.' },
            { s: 'seen: $1.2$', why: 'stars and gas', n: 'But all you can see is one point two.' },
            { s: 'unseen: $\\dfrac{3-1.2}{3}=0.6$', why: '60% of it', n: 'One point eight out of three is missing. Sixty percent of everything inside that path, and nobody can see it.' } ] },
        { k: 'q', q: 'A star circles twice as fast as the visible mass can explain. How many times as much mass must be inside its path?', qn: 'A star circles twice as fast as the visible mass can explain. How many times as much mass must be inside its path?',
          o: ['$2$ times', '$4$ times', '$\\sqrt2$ times', '$8$ times'], c: 1, a: '$4$ times',
          w: ['$M$ grows with $v^2$, and $2^2=4$', '$2$ forgets the square', '$\\sqrt2$ turns it round: four times the mass gives twice the speed'],
          an: 'Four times. The mass grows with the speed squared. Two forgets the square, and root two turns it the wrong way round. And three of those four parts are unseen.' },
      ] },

      { t: 'Something dark', sub: 'Different methods, the same answer', s: [
        { k: 'draw', h: 'A galaxy inside something bigger',
          n: "So picture a galaxy sitting in a huge round cloud of something else. We call it dark matter. It has mass and it pulls, and that's all it does. It gives off no light, and it doesn't block any either. You could look straight through it. Transparent matter would be a better name. In the whole universe there's about five times as much of it as of everything you've ever touched or seen.",
          items: [
            dot(290, 330, 192, 'rgba(201,180,255,.10)', { at: 0, col: NONE }), dot(290, 330, 136, 'rgba(201,180,255,.10)', { at: 0, col: NONE }), ...range(80, i => { const r = 182 * Math.pow((i + 1) / 80, 0.7), a = i * 2.39996; return mov(`${(290 + r * Math.cos(a)).toFixed(1)}+5*sin(0.8*t+${i})`, `${(330 + r * Math.sin(a)).toFixed(1)}+5*cos(0.7*t+${i})`, 2.6, 'violet', { at: 0.5 }); }),
            ...galaxy(290, 330, 84, 0.5, { at: 0 }), mid(290, 118, 'dark matter', { col: 'violet', at: 1 }), mid(290, 436, 'stars and gas', { col: 'gold2', px: 18, at: 0 }),
            say(560, 150, 'it pulls', { col: 'lime', at: 2 }), say(560, 190, 'no light, no shadow', { col: 'dim', at: 3 }),
            ...range(6, i => rect(560 + 58 * i, 300, 50, 50, i ? 'violet' : 'gold', { fill: i ? 'rgba(201,180,255,.3)' : 'rgba(232,189,98,.85)', at: i ? 6 + i * 0.1 : 6 })), mid(585, 376, 'us', { col: 'gold', px: 18, at: 6.2 }), mid(764, 376, 'dark matter', { col: 'violet', px: 18, at: 6.6 }), say(560, 276, '1 to 5', { px: 22, at: 6 }) ] },
        { k: 'draw', h: 'Two more clues',
          n: "One strange measurement could be a mistake. So look elsewhere. In nineteen thirty three, Fritz Zwicky saw galaxies in a group move so fast that the group should have burst. Here's another. Mass bends light. So light from behind a group comes round it on both sides, and we see the same galaxy twice, or smeared into arcs. It's bent far more than the stars in there could manage. Again, something heavy is missing.",
          items: [
            dot(470, 320, 88, 'rgba(201,180,255,.22)', { at: 2, col: NONE }), ...range(9, i => { const a = i * 0.7, b = 24 + 44 * rnd(i + 3), c = 20 + 40 * rnd(i + 13), w = (1 + rnd(i + 31)).toFixed(2); return mov(`470+${b.toFixed(0)}*cos(${w}*t+${a.toFixed(1)})`, `320+${c.toFixed(0)}*sin(${w}*t+${(a * 2).toFixed(1)})`, 7, 'gold2', { at: 2, trail: 0.4 }); }), mid(470, 428, 'a group', { px: 18, col: 'gold2', at: 2 }),
            dot(SRC[0], SRC[1], 13, 'blue', { at: 4.6 }), mid(SRC[0], 362, 'far galaxy', { px: 18, col: 'blue', at: 5 }), dot(US[0], US[1], 11, 'green', { at: 4.6 }), mid(US[0], 358, 'us', { px: 18, col: 'green', at: 5 }),
            ...[over, under].flatMap(c => [path(range(41, i => bez(SRC, c, US, i / 40)), 'rgba(140,200,255,.6)', { at: 5, w: 2.4 }), ...[0, 1.5, 3, 4.5].map(p => { const [X, Y] = along(SRC, c, US, 6, p); return mov(X, Y, 5, 'blue', { at: 5 }); })]),
            dash(850, 320, 590, 320 - 270 * 260 / 380, 'rose', { at: 5.4 }), dash(850, 320, 590, 320 + 270 * 260 / 380, 'rose', { at: 5.4 }), say(580, 128, 'it seems to be here', { al: 'r', col: 'rose', px: 18, at: 5.5 }), say(580, 514, 'and here', { al: 'r', col: 'rose', px: 18, at: 5.8 }) ] },
        { k: 'tip', more: true, h: 'So what is it?', p: 'Not dust, not dark planets, not old black holes: people have looked, and there are too few. Perhaps an unknown particle. Tanks deep underground wait for one: nothing so far. Or the law of gravity needs changing. That works for many galaxies, but not well for the groups.',
          n: "So what is it? Not dust, not dark planets, not black holes from old stars. All of those have been searched for, and there aren't enough. Perhaps it's a particle nobody has caught. Tanks deep underground are waiting for one. Or perhaps the law of gravity is a little wrong. That works for many galaxies, but has trouble with the groups." },
        { k: 'q', q: 'Nobody has ever caught any dark matter. Why do most scientists still think it is there?', qn: 'Nobody has ever caught any dark matter. Why do most scientists still think it is there?',
          o: ['it explains everything we do not know', 'several quite different measurements ask for it', 'it was seen through a telescope', 'famous people said so'], c: 1, a: 'Several quite different measurements ask for it',
          w: ['Spinning galaxies, fast groups, bent light, and the oldest light all need about the same amount', 'One clue can be an error, four that agree are hard to explain away', 'A better idea that explains all of them would change minds'],
          an: "Because quite different measurements ask for the same amount. One clue can be an error. Several that agree are hard to explain away. If somebody finds a better idea that covers all of them, minds will change. That's how it should be." },
      ] },

      { t: 'Everybody runs from everybody', sub: 'Space itself is growing', s: [
        { k: 'draw', h: 'Stretched light',
          n: "The second odd thing. Light from a galaxy sets out like this, a short blue wave, say. While it's on its way, space grows, and the wave is stretched with it. When it gets here, it's longer, and longer waves are redder. That's the redshift. So the colour tells you how fast a galaxy is moving away. And nearly all of them are redder than they should be.",
          items: [
            ...galaxy(90, 200, 44, 0.5, { at: 0 }), ...wave(160, 200, 260, 260, 'blue', { at: 1 }), say(440, 200, 'as it set out', { col: 'blue', at: 1 }),
            arr(160, 274, 880, 274, 'dim', { at: 2, w: 2 }), mid(520, 254, 'space grows', { px: 18, col: 'dim', at: 2 }), ...wave(160, 340, 260, 640, 'gold2', { at: 2 }),
            ...wave(160, 450, 640, 640, 'red', { at: 3 }), say(830, 450, 'redder', { col: 'red', at: 3 }), dot(880, 340, 13, 'green', { at: 3 }), mid(880, 376, 'us', { px: 18, col: 'green', at: 3 }),
            mid(480, 510, 'longer wave: it moves away faster', { col: 'gold', at: 5 }) ] },
        { k: 'draw', h: 'A cake with raisins',
          n: "Does that make us the middle? Think of a cake with raisins. You sit on this one. The others are one, two and three steps away. Now the dough doubles. They're at two, four and six. So they moved by one, two and three: the furthest went fastest. But nobody flew anywhere. The dough grew. And if you'd sat on that one instead, you'd have seen exactly the same. Every raisin thinks it's in the middle.",
          items: [
            say(60, 116, 'before', { col: 'dim', px: 18, at: 2 }), seg(90, 158, 430, 158, 'rgba(232,189,98,.3)', { w: 40, at: 2 }), ...range(4, i => dot(100 + 105 * i, 158, 13, i ? '#7a4a6a' : 'lime', { at: i ? 3 : 2, col: i ? 'violet' : 'lime' })), ...[1, 2, 3].map(i => mid(100 + 105 * i, 194, String(i), { px: 18, at: 3 })),
            say(60, 264, 'after', { col: 'dim', px: 18, at: 4 }), { t: 'line', x1: 90, y1: 314, x2: `430+320*${ramp('t', 0.5, 3)}`, y2: 314, col: 'rgba(232,189,98,.3)', w: 40, at: 4, dur: 0.1 }, mov(100, 314, 13, 'lime', { at: 4 }), ...[1, 2, 3].map(i => mov(`${100 + 105 * i}+${105 * i}*${ramp('t', 0.5, 3)}`, 314, 13, 'violet', { at: 4 })), ...[1, 2, 3].map(i => mid(100 + 210 * i, 350, String(2 * i), { px: 18, at: 5 })),
            ...[1, 2, 3].map(i => arr(100 + 105 * i, 292 - 22 * i, 100 + 210 * i - 4, 292 - 22 * i, 'gold', { at: 6, w: 3 })), ...[1, 2, 3].map(i => say(104 + 210 * i, 292 - 22 * i, '+' + i, { col: 'gold', px: 19, at: 6 })),
            say(60, 404, 'from that one', { col: 'dim', px: 18, at: 9 }), { t: 'line', x1: `410-320*${ramp('t', 0.5, 3)}`, y1: 454, x2: 740, y2: 454, col: 'rgba(232,189,98,.3)', w: 40, at: 9, dur: 0.1 }, mov(730, 454, 13, 'lime', { at: 9 }), ...[1, 2, 3].map(i => mov(`${730 - 105 * i}-${105 * i}*${ramp('t', 0.5, 3)}`, 454, 13, 'violet', { at: 9 })), ...[1, 2, 3].map(i => mid(730 - 210 * i, 490, String(2 * i), { px: 18, at: 9.6 })), say(775, 454, 'the same', { col: 'lime', at: 9.6 }) ] },
        { k: 'draw', h: 'Twice as far, twice as fast',
          n: "Edwin Hubble found this in nineteen twenty nine. Put the distance along here, and the speed up there. The galaxies fall on a straight line. Twice as far, twice as fast. The steepness is called H, and it's about seventy kilometres a second for each megaparsec. A megaparsec is three point two six million light years. So measure the redshift, and you can tell how far away a galaxy is.",
          items: [
            { t: 'graph', x: 130, y: 130, w: 660, h: 320, xr: [0, 120], yr: [0, 8800], xt: [20, 40, 60, 80, 100, 120], yt: [[2000, '2,000'], [4000, '4,000'], [6000, '6,000'], [8000, '8,000']], fns: [{ f: '70*x', col: 'gold' }], at: 1, dur: 4, trace: { f: 0, x: `8+108*${saw(7)}` } }, say(146, 114, 'speed, km/s', { px: 17, col: 'dim', at: 1 }), say(830, 494, 'distance, megaparsecs', { px: 17, col: 'dim', al: 'r', at: 1 }),
            ...[[16, 1100, 'Virgo group', 14, 20], [73, 5350, 'Perseus group', 16, 22], [100, 6950, 'Coma group', 16, 22]].flatMap(([d, v, s, dx, dy]) => [dot(130 + d * 5.5, 450 - v * 320 / 8800, 8, 'blue', { at: 2 }), say(130 + d * 5.5 + dx, 450 - v * 320 / 8800 + dy, s, { px: 18, col: 'blue', at: 2.3 })]),
            say(190, 180, '$v=H\\times d$', { col: 'gold', px: 30, at: 4 }), say(190, 226, '$H\\approx70$ km/s per megaparsec', { px: 19, at: 4.6 }) ] },
        { k: 'calc', h: 'When did this light set out?', q: 'The light of a galaxy says it moves away at $2100$ km/s. How far away is it, and what was happening on Earth when its light set out?',
          qn: 'The light of a galaxy says it moves away at two thousand one hundred kilometres a second. How far away is it? And what was going on on Earth when that light set out?',
          fig: [...galaxy(840, 190, 52, 0.5, {}), dot(600, 190, 12, 'green', {}), mid(600, 222, 'us', { px: 18, col: 'green' }), ...run(780, 190, 620, 190, 'red', 3, 3, {}), mid(700, 222, '30 megaparsecs', { px: 17, col: 'gold', step: 0 }),
            art(740, 400, 1.15, [{ d: 'M-92 22C-60 -8 -46 -34 -14 -34C22 -34 30 -8 46 -22C58 -34 60 -62 84 -62C102 -62 108 -50 96 -44L76 -40C74 -14 56 14 34 20L34 56H22L18 24H-14L-20 56H-32L-34 22C-52 12 -70 18 -92 22Z', fill: '#6f9a5e', col: 'green', w: 2 }], { step: 2 })],
          steps: [
            { s: '$d=\\dfrac{v}{H}=\\dfrac{2100}{70}=30$ megaparsecs', why: 'turn $v=Hd$ round', n: 'Divide the speed by H. Two thousand one hundred over seventy: thirty megaparsecs.' },
            { s: '$30\\times3.26=98$ million light years', why: 'in light years', n: 'Times three point two six: ninety eight million light years.' },
            { s: 'The light set out about $98$ million years ago', why: 'one light year a year', n: "So it's been travelling for about ninety eight million years. When it set out, there were dinosaurs here." } ] },
        { k: 'q', q: 'Astronomers in that galaxy point a telescope at the Milky Way. What do they see?', qn: 'Astronomers in that galaxy point a telescope at our Milky Way. What do they see?',
          o: ['we come towards them', 'we stand still', 'we move away from them, at $2100$ km/s', 'we move away, but more slowly'], c: 2, a: 'We move away from them, at $2100$ km/s',
          w: ['Like two raisins: the dough between them grows for both', '"Towards them" would need one true middle', 'So everybody running away from you does not make you the middle'],
          an: "We move away from them, just as fast. It's the same dough between the same two raisins. So seeing everybody run away doesn't make you the middle of anything." },
      ] },

      { t: 'Run the film backwards', sub: 'Hot, tight, and everywhere', s: [
        { k: 'draw', h: 'Back to the start',
          n: "If everything is moving apart, it was closer together before. So run the film backwards. The galaxies crowd in. Further back they melt into hot gas. Go back thirteen point eight billion years, and all we can see was packed into something tiny and unbelievably hot. That's the Big Bang.",
          items: [
            { t: 'circle', x: CX, y: CY, r: `30+16*sin(3*t)*(1-${ramp('t', 1, 4)})`, fill: 'rgba(0,0,0,0)', col: NONE, at: 1 },
            ...range(56, i => { const gx = (i % 11 - 5) * 76 + (rnd(i) - 0.5) * 46, gy = (Math.floor(i / 11) - 2) * 62 + (rnd(i + 99) - 0.5) * 30, A = `(0.04+0.96*(1-${ramp('t', 1.5, 9)})^1.3)`; return mov(`${CX}+${gx.toFixed(0)}*${A}`, `${CY}+${gy.toFixed(0)}*${A}`, 5.5, ['gold2', 'blue', 'gold2', 'rose'][i % 4], { at: 1.5 }); }),
            dot(CX, CY, 130, 'rgba(246,165,138,.10)', { at: 3, col: NONE }), dot(CX, CY, 82, 'rgba(246,165,138,.16)', { at: 3.5, col: NONE }), arr(660, 200, 524, 250, 'dim', { at: 4.2, w: 2.2 }), say(670, 190, 'all we can see, in here', { px: 19, at: 4.2 }), dot(CX, CY, 42, 'rgba(246,165,138,.45)', { at: 4, col: NONE }), dot(CX, CY, 24, 'rgba(245,220,162,.9)', { at: 4, col: NONE }),
            arr(880, 470, 90, 470, 'dim', { at: 1, w: 2.4 }), mid(850, 496, 'today', { px: 18, at: 1 }), mid(165, 496, '13.8 billion years ago', { px: 18, col: 'rose', at: 4 }), mov(`850-700*${ramp('t', 1.5, 9)}`, 470, 9, 'lime', { at: 1.5 }) ] },
        { k: 'calc', h: 'How long ago?', q: 'A galaxy is $326$ million light years away and leaves at $7000$ km/s. Light does $300\\,000$ km/s. If its speed never changed, when was it right here?',
          qn: 'You can work that out yourself. A galaxy is three hundred and twenty six million light years away, and leaves at seven thousand kilometres a second. Light does three hundred thousand. If its speed never changed, when was it right here?',
          fig: [dot(610, 220, 13, 'green', {}), mid(610, 254, 'us', { px: 18, col: 'green' }), ...galaxy(850, 220, 46, 0.5, {}), { t: 'brace', x1: 628, y1: 290, x2: 850, y2: 290 }, mid(740, 316, '326 million ly', { px: 18 }), mov(`625+180*${saw(1)}`, 196, 5, 'gold2', { step: 0 }), mid(715, 168, 'light', { px: 18, col: 'gold2', step: 0 }), mov('625+4*t', 236, 7, 'rose', { step: 0 }), mid(715, 262, '43 times slower', { px: 17, col: 'rose', step: 0 }), mid(745, 410, '14 billion years', { px: 28, col: 'lime', step: 2 })],
          steps: [
            { s: '$\\dfrac{300\\,000}{7000}=43$', why: 'how much slower than light', n: 'Light is about forty three times as fast as this galaxy.' },
            { s: 'light needs $326$ million years', why: 'that is what a light year means', n: 'Light would need three hundred and twenty six million years for the trip.' },
            { s: '$43\\times326$ million $=14$ billion years', why: 'the galaxy needs 43 times as long', n: 'The galaxy needs forty three times as long: fourteen billion years. A galaxy twice as far is twice as fast, so you get the same answer. The careful value is thirteen point eight, because the speed did change a bit.' } ] },
        { k: 'tip', warn: true, h: 'It was not a bomb', wrong: 'The Big Bang was an explosion at one place in empty space.', strikeAt: 1, p: 'There was no empty space around it, and no place where it happened. All of space was hot and tight at once. Your chair is where the Big Bang was. So is the far side of the galaxy.',
          n: "People picture a bomb going off somewhere in the dark. That's wrong. There was no outside for the pieces to fly into, and no spot where it happened. It happened everywhere at once. The place where you're sitting was there too." },
        { k: 'draw', h: 'The fog lifts',
          n: "Can you see it? Almost. At first the universe was like glowing fog. Light kept bumping into loose electrons and got nowhere. After three hundred and eighty thousand years it had cooled enough for atoms to form, and the fog lifted. From then on, light could go straight ahead. Some of it has been travelling ever since. On the way it's been stretched one thousand one hundred times, from a glow into microwaves.",
          items: [
            rect(40, 120, 400, 350, NONE, { fill: 'rgba(246,165,138,.16)', at: 1 }), ...range(34, i => mov(`${(60 + 360 * rnd(i + 500)).toFixed(0)}+7*sin(2*t+${i})`, `${(140 + 310 * rnd(i + 600)).toFixed(0)}+7*cos(1.7*t+${i})`, 5, 'blue', { at: 1 })), say(56, 496, 'fog: light gets nowhere', { px: 18, col: 'rose', at: 2 }),
            path(FOG.slice(0, 8).map(p => [p[1], p[2]]), 'rgba(245,220,162,.55)', { at: 2, w: 2, dash: [5, 6] }),
            ...range(9, i => art(484 + 46 * i, [170, 380, 240, 440, 190, 350, 230, 420, 180][i], 1, [{ d: 'M-12 0A12 12 0 1 0 12 0A12 12 0 1 0 -12 0Z', col: 'dim', w: 1.4 }, { d: 'M-4 0A4 4 0 1 0 4 0A4 4 0 1 0 -4 0Z', fill: 'rose', col: NONE }], { at: 3 })), dash(440, 110, 440, 480, 'ink', { at: 3 }), say(456, 124, 'after 380,000 years: atoms', { px: 19, col: 'lime', at: 3 }),
            arr(430, 300, 880, 300, 'gold', { at: 4, w: 2.4 }), say(900, 496, 'clear: straight on', { al: 'r', px: 18, col: 'gold', at: 4 }),
            mov(via(fe, FOG.map(p => [p[0], p[1]])), via(fe, FOG.map(p => [p[0], p[2]])), 9, 'gold2', { at: 2, trail: 0.5 }) ] },
        { k: 'draw', h: 'The hiss that would not go',
          n: "And that's the third odd thing. In nineteen sixty four, Arno Penzias and Robert Wilson had a faint hiss in this big antenna. Wherever they pointed it, day or night, it was the same. They suspected the pigeons living inside, and cleaned out the droppings. The hiss stayed. It was the oldest light there is, coming from every direction. It won them a Nobel prize. The pigeons got nothing.",
          items: [
            art(470, 350, 1.25, [{ d: 'M-110 20L60 -78L96 34L-90 52Z', fill: 'rgba(200,212,205,.85)', col: 'ink', w: 2.4 }, { d: 'M60 -78C92 -74 112 0 96 34C72 20 56 -40 60 -78Z', fill: '#33463d', col: 'ink', w: 2.4 }, { d: 'M-142 12H-92V66H-142Z', fill: '#7d8f84', col: 'ink', w: 2 }, { d: 'M-60 50L-84 120M40 42L70 120M-96 120H84', col: 'ink', w: 4 }], { at: 1 }),
            ...[[150, 150], [480, 118], [800, 150], [880, 330], [820, 490], [100, 470], [70, 290]].map(([x, y], i) => { const dx = 545 - x, dy = 320 - y, L = Math.hypot(dx, dy), a = x < 300 ? L - 290 : L - 130; return [arr(x, y, x + dx / L * 64, y + dy / L * 64, 'violet', { at: 2, w: 2.6 }), ...range(2, j => mov(`${x}+${(dx / L * a).toFixed(0)}*${saw(3, j * 1.5 + i * 0.4)}`, `${y}+${(dy / L * a).toFixed(0)}*${saw(3, j * 1.5 + i * 0.4)}`, 5, 'violet', { at: 2 }))]; }).flat(),
            ...[[418, 276, 1], [372, 302, 1]].map(([x, y]) => art(x, y, 1, [{ d: 'M-18 4C-10 -10 4 -12 10 -8C12 -18 24 -18 24 -8L31 -5L23 -2C20 10 4 14 -6 8L-24 12Z', fill: '#aab4c8', col: 'ink', w: 1.6 }], { at: 3 })), say(300, 250, 'suspects', { px: 18, col: 'rose', at: 3.4, al: 'r' }),
            mid(480, 522, 'the same from everywhere: the oldest light', { col: 'violet', at: 5 }) ] },
        { k: 'q', q: 'Why does this light come from everywhere, and not from one spot in the sky?', qn: 'Why does this light come from everywhere, and not from one spot in the sky?',
          o: ['the antenna turned too fast', 'the hot start happened everywhere', 'we are in the middle of it', 'dust scatters it about'], c: 1, a: 'The hot start happened everywhere',
          w: ['All of space glowed, so in every direction some of that glow is only now arriving', 'A bomb at one place would leave one bright spot', 'Anybody in any galaxy gets it from all sides too, so it does not make us the middle'],
          an: "Because all of space was glowing. Whichever way you look, there's a place so far off that its glow is only now arriving. And it's the same for anybody in any other galaxy, so it doesn't make us the middle." },
      ] },

      { t: 'Faster and faster', sub: 'The part nobody ordered', s: [
        { k: 'draw', h: 'It should slow down',
          n: "One more surprise. Galaxies pull on each other, so the growth should be slowing, like a ball you throw up. In nineteen ninety eight, two teams measured by how much, using exploding stars far away. Here's what everyone expected. And here's what they found. It's speeding up. Whatever does that is called dark energy. That's a name, not an explanation.",
          items: [
            { t: 'graph', x: 110, y: 130, w: 720, h: 330, xr: [-14, 13], yr: [0, 2.3], xt: [[-10, '10 ago'], [0, 'today'], [10, 'in 10']], fns: [{ f: SLOW, col: 'blue', dash: [9, 7], a: -9.3 }], at: 1 }, { t: 'graph', x: 110, y: 130, w: 720, h: 330, xr: [-14, 13], yr: [0, 2.3], acol: NONE, fns: [{ f: SIZE, col: 'gold', a: -13.4, w: 4 }], at: 4, trace: { f: 0, x: `-13+25*${saw(8)}` } },
            say(496, 116, 'size of the universe', { px: 18, col: 'dim', at: 1 }), say(850, 506, 'billions of years', { px: 17, col: 'dim', al: 'r', at: 1 }), dot(110 + 14 * 720 / 27, 460 - 330 / 2.3, 8, 'lime', { at: 2 }),
            say(840, 352, 'expected: slowing', { col: 'blue', al: 'r', at: 3 }), say(500, 166, 'found: faster', { col: 'gold', px: 20, at: 5 }) ] },
        { k: 'draw', h: 'What everything is made of',
          n: "So here's the whole universe, in a hundred tiles. Dark energy takes sixty eight. Dark matter takes twenty seven. What's left is five. Those five are every star, every planet, all the gas, and you. People once thought that was everything. Don't mix up the two dark ones. Dark matter pulls things together. Dark energy drives them apart.",
          items: [
            { t: 'cells', x: 90, y: 118, cell: 39, rows: range(10, () => range(10, () => '')), cols: range(10, r => range(10, c => { const n = r * 10 + c; return n < 68 ? 'rgba(140,200,255,.55)' : n < 95 ? 'rgba(201,180,255,.75)' : 'gold'; })), at: 0, marks: [{ r: 9, c: 5, cs: 5, col: 'lime', at: 3 }] },
            say(540, 190, '68 dark energy', { col: 'blue', px: 24, at: 1 }), say(540, 222, 'drives apart', { px: 18, col: 'dim', at: 7 }), arr(740, 222, 708, 222, 'blue', { at: 7 }), arr(790, 222, 822, 222, 'blue', { at: 7 }),
            say(540, 320, '27 dark matter', { col: 'violet', px: 24, at: 2 }), say(540, 352, 'pulls together', { px: 18, col: 'dim', at: 6 }), arr(716, 352, 748, 352, 'violet', { at: 6 }), arr(822, 352, 790, 352, 'violet', { at: 6 }),
            say(540, 450, '5 everything you know', { col: 'gold', px: 24, at: 3 }), say(540, 482, 'stars, gas, planets, you', { px: 18, col: 'dim', at: 4 }) ] },
        { k: 'q', q: 'Space is growing. Why does your own body not grow with it?', qn: 'Space is growing. Why does your own body not grow with it?',
          o: ['it does, but the ruler grows too', 'much stronger forces hold it together', 'you are too young', 'space grows only inside galaxies'], c: 1, a: 'Much stronger forces hold it together',
          w: ['The forces between your atoms win easily, and so does gravity for the Earth and for the whole Milky Way', 'If rulers grew too, nobody could ever have noticed a redshift', 'Growth wins only where nothing holds on: between groups of galaxies'],
          an: "Much stronger forces hold you together. The same goes for the Earth, and for the whole Milky Way. Growth wins only where nothing holds on, out between the groups of galaxies. It isn't an excuse after lunch." },
      ] },

      { t: 'Your turn', sub: 'Weigh it, and say how far', s: [
        { k: 'xq', ctx: 'A galaxy moves away at $7000$ km/s ($H=70$ km/s per megaparsec). Its outermost stars circle twice as fast as its visible mass can explain.', ctxn: 'A galaxy moves away at seven thousand kilometres a second. Take seventy for H. Its outermost stars circle twice as fast as its visible mass can explain.',
          fig: [...galaxy(770, 320, 96, 0.5, {}), ring(770, 320, 122, 'rgba(228,238,178,.35)', { dash: [5, 7], w: 1.6 }), mov('770+122*cos(0.9*t)', '320-122*sin(0.9*t)', 9, 'lime', {}), arr(850, 470, 920, 470, 'red', { w: 4 }), mid(770, 470, '7000 km/s', { px: 18, col: 'red' })],
          parts: [
            { q: 'How far away is it?', qn: 'How far away is it?', m: 2, a: ['M1 $d=\\dfrac{v}{H}=\\dfrac{7000}{70}$', 'A1 $100$ megaparsecs (326 million light years)'], an: 'Seven thousand over seventy: a hundred megaparsecs.' },
            { q: 'What share of its mass is unseen?', qn: 'What share of the mass inside the path of those stars is unseen?', m: 3, a: ['M1 $M$ grows with $v^2$: $2^2=4$', 'M1 seen $1$ of $4$', 'A1 unseen $\\dfrac34$, or $75\\%$'], w: '$50\\%$ comes from forgetting the square.', an: 'Twice as fast means four times the mass. You see one part of the four, so three quarters is unseen. Half would mean you forgot the square.' },
            { q: '"So we are the middle." Reply.', qn: 'Somebody says: they all run away from us, so we are the middle. What do you reply?', m: 2, a: ['B1 Space grows everywhere, like dough between raisins', 'B1 So every galaxy sees the others move away'], an: 'Space grows everywhere, like dough between raisins. So every galaxy sees all the others move away. There are a lot of middles, or none.' } ] },
        { k: 'sum', h: 'The big picture', at: [0, 2, 4, 6, 8], p: ['Speed weighs a galaxy: $M=\\dfrac{v^2r}{G}$', 'Far out, stars are too fast: dark matter, five times what we know', 'Space grows: $v=H\\times d$, and nobody is in the middle', 'Backwards: hot and tight $13.8$ billion years ago, and its glow is still here', 'The growth speeds up: dark energy, only a name so far'],
          n: "Speed tells you how much mass is inside. That's how you weigh a galaxy. Far out, the stars are too fast. So there's something that pulls and doesn't shine. Galaxies all run from each other, because space grows. Nobody is in the middle. Run it back, and you get a hot start. Its glow still hisses in our antennas. And the growth is speeding up, nobody knows why. Ninety five tiles out of a hundred are still waiting for somebody. You've got time." },
      ] },
    ],
  });
})();
