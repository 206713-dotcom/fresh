// Probability, topic 3: Curves. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: a density lime, the chance under it gold, the place asked about and the result rose, a second variable blue, the distribution function violet.
(function () {
  const PI = Math.PI;
  // a plot box: numbers to pixels (X, Y), and expressions in t to pixels (sx, sy)
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, sx: e => `(${x}+${kx}*((${e})-(${xr[0]})))`, sy: e => `(${y + h}-${ky}*((${e})-(${yr[0]})))`, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const ring = n => Array.from({ length: n }, (_, i) => i);
  const curve = (b, f, a, c, o) => Object.assign({ t: 'path', pts: ring(121).map(i => { const x = a + (c - a) * i / 120; return [b.X(x), b.Y(f(x))]; }), col: 'lime', w: 3.4 }, o);
  const area = (b, f, a, c, fill, o) => Object.assign({ t: 'path', pts: [[b.X(a), b.Y(0)], ...ring(81).map(i => { const x = a + (c - a) * i / 80; return [b.X(x), b.Y(f(x))]; }), [b.X(c), b.Y(0)]], close: true, fill, col: 'rgba(0,0,0,0)', w: 0.1 }, o);
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2, dash: [7, 6] }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const ticks = (b, L, o) => L.map(v => { const [x, s] = Array.isArray(v) ? v : [v, String(v)]; return say(b.X(x), b.Y(0) + 20, s, Object.assign({ al: 'c', px: /frac/.test(s) ? 25 : 18, col: 'dim' }, o)); });
  const go = (a, d) => { const u = `((t-${a})/${d})`, s = `((abs(${u})-abs(${u}-1)+1)/2)`; return `(${s}^2*(3-2*${s}))`; };
  const GOLD = 'rgba(232,189,98,.5)', ROSE = 'rgba(246,165,138,.5)';
  const rng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let z = Math.imul(a ^ a >>> 15, 1 | a); z = z + Math.imul(z ^ z >>> 7, 61 | z) ^ z; return ((z ^ z >>> 14) >>> 0) / 4294967296; }; };
  const normal = (m, s) => x => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * PI));

  // heights, mean 172 and standard deviation 8: the same people in thinner and thinner bars
  const hb = box(100, 130, 760, 320, [148, 196], [0, 0.056]), ht = normal(172, 8), mass = (a, b) => { let s = 0; for (let i = 0; i < 40; i++) s += ht(a + (b - a) * (i + 0.5) / 40) * (b - a) / 40; return s; };
  const bars = (w, o) => { const L = []; for (let c = 170 - w * Math.floor((170 - w / 2 - 148) / w); c + w / 2 <= 196.01; c += w) L.push(c); return L.map(c => { const h = mass(c - w / 2, c + w / 2) / w, me = Math.abs(c - 170) < 1e-9; return Object.assign({ t: 'rect', x: hb.X(c - w / 2), y: hb.Y(h), w: w * 760 / 48, h: hb.Y(0) - hb.Y(h), fill: me ? 'rgba(246,165,138,.8)' : 'rgba(228,238,178,.32)', col: me ? 'rose' : 'rgba(228,238,178,.65)', lw: w < 1.5 ? 1 : 2, dur: 0.5 }, o); }); };

  // the hump 6x(1 - x), and the chance collected from the left
  const hump = x => 6 * x * (1 - x), Fh = x => 3 * x * x - 2 * x ** 3, b1 = box(80, 140, 360, 300, [0, 1.05], [0, 1.7]), b2 = box(550, 140, 350, 300, [0, 1.05], [0, 1.1]), W = '(0.5-0.49*cos(0.5*t))';
  const d1 = box(70, 140, 470, 290, [0, 1.06], [0, 1.7]), d2 = box(660, 140, 230, 290, [0, 1.06], [0, 3.3]), q1 = box(600, 160, 310, 270, [0, 1.06], [0, 2.1]);
  const sq = box(110, 0, 740, 100, [0, 1], [0, 1]), SQ = ring(41).map(i => i / 40);
  const m3 = box(600, 190, 310, 240, [0, 1.06], [0, 3.2]);

  // waiting for a call: rate a half a minute
  const eb = box(90, 130, 780, 320, [0, 10], [0, 0.55]), ex = x => 0.5 * Math.exp(-0.5 * x), K = Math.exp(1.5), XS = ring(70).map(i => 3.05 + 0.1 * i), G1 = go(0.4, 1.8), G2 = go(0.3, 2);
  const bolt = box(600, 285, 310, 145, [-0.05, 0.25], [0, 10.2]), bn = normal(0.1, 0.0424), tall = box(600, 150, 310, 270, [146, 198], [0, 0.054]);

  // a stick broken at two places: one point of the square is one broken stick
  const S0 = 110, S1 = 470, SS = 330, PX = '(0.5+0.43*sin(0.83*t+0.6))', PY = '(0.5+0.43*sin(0.57*t+2.2))', LO = `((${PX}+${PY}-abs(${PX}-${PY}))/2)`, HI = `((${PX}+${PY}+abs(${PX}-${PY}))/2)`, TX = 530, TW = 380;
  const piece = (y, e, col, o) => Object.assign({ t: 'line', x1: TX, y1: y, x2: `${TX}+${TW}*(${e})`, y2: y, col, w: 14, dur: 0.01 }, o);

  // one box sliding over another
  const s1 = box(70, 160, 420, 240, [-1, 2.05], [0, 1.3]), s2 = box(570, 160, 330, 240, [0, 2.1], [0, 1.3]), SUM = '(1-cos(0.55*t))', LE = `((${SUM}-1+abs(${SUM}-1))/2)`, OV = `(1-abs(${SUM}-1))`;
  const q4 = [620, 130, 290];   // left, top, side of a unit square

  // a cloud whose correlation slides, and a cloud with none that still has a pattern
  const gauss = (() => { const R = rng(12); return () => { const r = Math.sqrt(-2 * Math.log(1 - R())), a = 2 * PI * R(); return [r * Math.cos(a), r * Math.sin(a)]; }; })();
  const PTS = []; while (PTS.length < 90) { const p = gauss(); if (Math.hypot(p[0], p[1]) < 2.3) PTS.push(p); }
  const cloud = (r, o) => PTS.map(([a, b]) => Object.assign({ t: 'mover', x: 270 + 72 * a, y: `315-72*(${a.toFixed(3)}*(${r})+${b.toFixed(3)}*sqrt(abs(1-(${r})^2)))`, r: 4.5, col: 'gold', dur: 0.01 }, o));
  const SMILE = (() => { const R = rng(3), L = []; for (let i = 0; i < 45; i++) { const x = 0.08 + 1.9 * (i + 0.5) / 45, e = 0.28 * (R() - 0.5), y = x * x - 1.45 + e; L.push([x, y], [-x, y]); } return L; })();

  BVL.add('prob-t3', {
    title: 'Curves',
    intro: 'Nobody is exactly 170 cm tall, and that is not a joke. This lesson spreads probability out under a curve: areas, the wait that forgets, the bell and the circle hidden in it, a broken stick, and how much one number tells you about another.',
    chapters: [
      { t: 'Nobody is exactly that tall', sub: 'Where did the chance go?', s: [
        { k: 'draw', h: 'How many people are 170 cm?',
          n: "Pick somebody at random. What's the chance they are exactly a hundred and seventy centimetres tall? Sort people into bars, eight centimetres wide. Nearly four in ten land in this one. Bars of four centimetres: about two in ten. One centimetre: one in twenty. One millimetre: one in two hundred. And exactly, to every decimal place? Nought. Yet everybody has a height. So where did the chance go?",
          items: [
            hb.ax({ at: 0 }), ...ticks(hb, [150, 160, 170, 180, 190], { at: 0 }), say(hb.X(196) + 12, hb.Y(0) + 20, 'cm', { col: 'dim', px: 18, at: 0 }), say(hb.X(148) + 14, 118, 'how thickly people lie', { col: 'dim', px: 18, at: 2 }),
            ...bars(8, { at: 2, until: 4 }), ...bars(4, { at: 4, until: 5 }), ...bars(1, { at: 5, until: 7 }), curve(hb, ht, 148, 196, { at: 7 }), seg(hb.X(170), hb.Y(0), hb.X(170), hb.Y(ht(170)), 'rose', { w: 1.6, at: 7 }),
            ...[['8 cm: $0.37$', 3, 4], ['4 cm: $0.19$', 4, 5], ['1 cm: $0.048$', 5, 6], ['1 mm: $0.0048$', 6, 7]].map(([s, at, until]) => say(200, 175, s, { al: 'c', px: 27, col: 'rose', at, until })), say(200, 175, 'exactly: $0$', { al: 'c', px: 30, col: 'rose', at: 7 }), say(480, 505, 'heights of people, mean $172$, $\\sigma=8$', { al: 'c', col: 'dim', at: 2 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3],
          p: ['Find chances as areas, and change variables safely', 'Use the two great curves: exponential and normal', 'Break a stick, and say when it makes a triangle', 'Measure how well two numbers go together'],
          n: "Today you'll find out where it went. We'll meet the two curves that turn up everywhere. We'll break a stick at random, and see if it makes a triangle. Then we'll put a number on how well two things go together." },
      ] },

      { t: 'Chance is an area', sub: 'Densities', s: [
        { k: 'draw', h: 'Spread like butter',
          n: "It spread out. The chance doesn't sit on points any more. It lies under a curve, like butter on bread. The chance of landing between two places is the area between them. And the whole area is one. What about the height? That's only how thick the butter is. So it can be more than one. Spread it all over one third, and it must be three high.",
          items: [
            d1.ax({ at: 0 }), ...ticks(d1, [0.2, 0.5, 1], { at: 0.5 }), say(d1.X(1.06) + 16, d1.Y(0) + 20, '$x$', { col: 'dim', at: 0.5 }), curve(d1, hump, 0, 1, { at: 1 }), say(d1.X(0.5), d1.Y(1.63), '$f(x)=6x(1-x)$', { al: 'c', px: 22, col: 'lime', at: 1.3 }),
            area(d1, hump, 0, 1, 'rgba(228,238,178,.13)', { at: 2, dur: 0.4 }), ...ring(38).map(i => { const x = 0.2039 + 0.3 * i / 38; return seg(d1.X(x), d1.Y(0), d1.X(x), `${d1.Y(0)}-${d1.Y(0) - d1.Y(hump(x))}*${go(0.04 * i, 0.4)}`, 'rgba(232,189,98,.85)', { w: 3.6, at: 3, dur: 0.01 }); }),
            say(d1.X(0.37), d1.Y(0.5), '$0.396$', { al: 'c', px: 24, at: 3.6 }), say(305, 490, '$P(a\\le X\\le b)=\\int_a^b f(x)\\,dx$', { al: 'c', px: 25, col: 'gold', at: 3.8 }),
            d2.ax({ at: 6 }), ...ticks(d2, [[1 / 3, '$\\frac13$'], 1], { at: 6 }), { t: 'rect', x: d2.X(0), y: d2.Y(3), w: d2.X(1 / 3) - d2.X(0), h: d2.Y(0) - d2.Y(3), fill: GOLD, col: 'lime', lw: 3, at: 8 }, say(d2.X(0) - 10, d2.Y(3), '$3$', { al: 'r', px: 22, col: 'lime', at: 8 }), say(d2.X(0.42), d2.Y(1.7), '$3\\times\\frac13=1$', { px: 24, col: 'gold', at: 8.5 }) ] },
        { k: 'def', term: 'Density', text: 'A function $f\\ge0$ with total area $1$, so that $P(a\\le X\\le b)=\\displaystyle\\int_a^bf(x)\\,dx$. A single point has no width, so $P(X=a)=0$. The mean is $E(X)=\\displaystyle\\int x\\,f(x)\\,dx$.',
          n: "So that's a density: never negative, and its total area is one. A single point has no width, so no area, so no chance. That's the puzzle solved. For the mean, the old sum turns into an integral, and nothing else changes." },
        { k: 'q', q: '$X$ has density $f(x)=2x$ for $0\\le x\\le1$. Then $P(X>\\frac12)$ is', qn: 'X has density two x, from nought to one. What is the chance that X is more than a half?',
          o: ['$\\frac12$', '$1$', '$\\frac34$', '$\\frac14$'], c: 2, a: '$\\displaystyle\\int_{1/2}^12x\\,dx=1-\\frac14=\\frac34$',
          fig: [q1.ax({}), ...ticks(q1, [[0.5, '$\\frac12$'], 1]), curve(q1, x => 2 * x, 0, 1, {}), say(q1.X(0.5), q1.Y(1.5), '$f(x)=2x$', { al: 'r', px: 22, col: 'lime' }), dash(q1.X(0.5), q1.Y(0), q1.X(0.5), q1.Y(1), 'rose'), seg(q1.X(1), q1.Y(0), q1.X(1), q1.Y(2), 'dim')],
          w: ['Two heights, $1$ and $2$, half a unit wide: average $1.5$, area $\\frac34$', 'B is the height at $\\frac12$, not an area', 'A would be right for a flat density; D is the other side'],
          an: "Three quarters. The strip is half a unit wide, and one and a half high on average. If you said one, you gave the height at a half, and a height is not a chance. A half would be right if the curve were flat." },
      ] },

      { t: 'Collect from the left', sub: 'The distribution function, and a trap', s: [
        { k: 'draw', h: 'A wall slides across',
          n: "Here's the safest tool in the topic. Slide a wall in from the left, and collect the chance behind it. Call the total so far F of x. It starts at nought and ends at one. Where the curve is thick, F climbs fast, so the slope of F is the density. And F is a real chance, so you can argue about it in plain words.",
          items: [
            b1.ax({ at: 0 }), b2.ax({ at: 1 }), ...ticks(b1, [0.5, 1], { at: 0 }), ...ticks(b2, [0.5, 1], { at: 1 }), curve(b1, hump, 0, 1, { at: 0 }), say(b1.X(0.5), b1.Y(1.63), 'density $f$', { al: 'c', px: 22, col: 'lime', at: 0.3 }),
            ...ring(60).map(i => (i + 0.5) / 60).map(x => seg(b1.X(x), b1.Y(0), b1.X(x), `${b1.Y(0)}-${b1.Y(0) - b1.Y(hump(x))}*(1+sign(${W}-${x.toFixed(4)}))/2`, 'rgba(232,189,98,.6)', { w: 5.4, at: 1, dur: 0.01 })), seg(b1.sx(W), b1.Y(0), b1.sx(W), b1.Y(1.5), 'rose', { w: 3, at: 1, dur: 0.01 }),
            curve(b2, Fh, 0, 1, { col: 'violet', at: 2 }), say(925, b2.Y(0.22), '$F(x)=P(X\\le x)$', { al: 'r', px: 22, col: 'violet', at: 2 }), dash(b2.X(0), b2.Y(1), b2.X(1.04), b2.Y(1), 'rgba(228,238,178,.3)', { at: 3 }), say(b2.X(0) - 10, b2.Y(1), '1', { al: 'r', px: 18, col: 'dim', at: 3 }),
            { t: 'mover', x: b2.sx(W), y: b2.sy(`3*${W}^2-2*${W}^3`), r: 9, col: 'rose', at: 1, dur: 0.01 }, say(480, 505, "$F'(x)=f(x)$", { al: 'c', px: 28, col: 'gold', at: 4 }) ] },
        { k: 'draw', h: 'Square every number',
          n: "Now the trap. Take random numbers between nought and one, spread out evenly. Square them all. Nought stays, one stays, and everything between slides left. They bunch up near nought. By a quarter of the way along, half of them are already behind you. So the density of the square is not flat.",
          items: [
            seg(110, 180, 850, 180, 'dim', { at: 1 }), seg(110, 400, 850, 400, 'dim', { at: 2 }), ...[[0, '0'], [0.5, '$\\frac12$'], [1, '1']].map(([v, s]) => say(sq.X(v), 148, s, { al: 'c', col: 'lime', at: 1 })), ...[[0, '0'], [0.25, '$\\frac14$'], [1, '1']].map(([v, s]) => say(sq.X(v), 436, s, { al: 'c', col: 'gold', at: 2 })), say(872, 180, '$X$', { px: 24, col: 'lime', at: 1 }), say(872, 400, '$X^2$', { px: 24, col: 'gold', at: 2 }),
            ...SQ.map(x => ({ t: 'circle', x: sq.X(x), y: 180, r: 5, fill: 'lime', col: 'lime', w: 0.5, at: 1, dur: 0.4 })), ...SQ.map(x => ({ t: 'mover', x: `${sq.X(x).toFixed(1)}+${(740 * (x * x - x)).toFixed(1)}*${go((0.3 + 0.02 * x * 40).toFixed(2), 1.8)}`, y: `180+220*${go((0.3 + 0.02 * x * 40).toFixed(2), 1.8)}`, r: 6, col: 'gold', at: 2, dur: 0.01 })),
            ...SQ.filter((x, i) => i % 5 === 0).map(x => seg(sq.X(x), 188, sq.X(x * x), 392, 'rgba(228,238,178,.22)', { w: 1.5, at: 3 })), seg(sq.X(0.5), 188, sq.X(0.25), 392, 'rose', { w: 3, at: 5 }), { t: 'brace', x1: sq.X(0), y1: 470, x2: sq.X(0.25), y2: 470, col: 'rose', at: 5 }, say(sq.X(0.27), 470, 'half of the numbers', { px: 22, col: 'rose', at: 5 }) ] },
        { k: 'tip', warn: true, h: 'Never swap letters in a density', wrong: '$f_X(x)=1$, so for $Y=X^2$: $\\;f_Y(y)=f_X(\\sqrt y)=1$', strikeAt: 1, p: 'Go through $F$: $\\;F_Y(y)=P(X^2\\le y)=P(X\\le\\sqrt y)=\\sqrt y$. Now differentiate: $f_Y(y)=\\dfrac1{2\\sqrt y}$.',
          n: "So don't just put root y into the old density. That gives one, which is flat, and wrong. Go through F. Y is at most y exactly when X is at most root y, and that has chance root y. Differentiate: one over two root y. Tall near nought, just as we saw." },
        { k: 'calc', h: 'The best of three', q: 'Three numbers are chosen at random from $[0,1]$, independently. $M$ is the largest. Find $E(M)$.', qn: 'Three numbers are chosen at random between nought and one, independently. Find the mean of the largest.',
          fig: [seg(600, 140, 910, 140, 'dim'), ...[0.31, 0.58].map(v => ({ t: 'circle', x: 600 + 310 * v, y: 140, r: 8, fill: 'lime', col: 'lime' })), { t: 'circle', x: 600 + 310 * 0.83, y: 140, r: 10, fill: 'rose', col: 'rose' }, say(600 + 310 * 0.83, 112, '$M$', { al: 'c', col: 'rose' }), m3.ax({ step: 1 }), ...ticks(m3, [[0.75, '$\\frac34$'], 1], { step: 1 }), curve(m3, x => 3 * x * x, 0, 1, { step: 1 }), say(m3.X(0.32), m3.Y(1.5), '$3x^2$', { px: 24, al: 'c', col: 'lime', step: 1 }), dash(m3.X(0.75), m3.Y(0), m3.X(0.75), m3.Y(3), 'rose', { step: 2 })],
          steps: [
            { s: '$F(x)=P(M\\le x)=x\\cdot x\\cdot x=x^3$', why: '$M\\le x$ means all three are at most $x$', n: 'Say it in words first. The largest is at most x exactly when all three are. They are independent, so multiply: x cubed.' },
            { s: '$f(x)=F\'(x)=3x^2$', why: 'the slope of $F$', n: 'Differentiate for the density: three x squared. It leans hard towards one, as the best of three should.' },
            { s: '$E(M)=\\displaystyle\\int_0^1x\\cdot3x^2\\,dx=\\frac34$', why: 'each value times its density', n: 'And the mean is the integral of x times that: three quarters. Three points cut the line into four pieces, equal on average.' } ] },
      ] },

      { t: 'The wait that forgets', sub: 'The exponential distribution', s: [
        { k: 'draw', h: 'Waiting for the phone',
          n: "Calls come at random, one every two minutes on average. How long until the next one? This curve tells you. Short waits are thickest, and sixty three percent of waits are shorter than the mean. Now suppose three minutes go by, and nothing. That part is gone. What's left has to have area one again, so scale it up. Then start the clock again from now. It's the same curve. However long you've waited, you're back at the beginning.",
          items: [
            eb.ax({ at: 0 }), ...ticks(eb, [2, 3, 4, 6, 8, 10], { at: 0 }), say(480, 500, 'minutes until the next call', { al: 'c', col: 'dim', at: 0 }), curve(eb, ex, 0, 10, { at: 2 }), say(eb.X(0.7), eb.Y(0.48), '$f(x)=\\frac12e^{-x/2}$', { px: 25, col: 'lime', at: 2 }),
            area(eb, ex, 0, 2, GOLD, { at: 3, until: 5 }), say(eb.X(0.85), eb.Y(0.12), '$63\\%$', { al: 'c', px: 26, at: 3.3, until: 5 }), dash(eb.X(2), eb.Y(0), eb.X(2), eb.Y(0.36), 'gold', { at: 3, until: 5 }), say(eb.X(2) + 10, eb.Y(0.34), 'mean $2$', { px: 21, col: 'gold', at: 3, until: 5 }),
            dash(eb.X(3), eb.Y(0), eb.X(3), eb.Y(0.5), 'rose', { at: 4, until: 7 }), say(eb.X(3) + 12, eb.Y(0.36), 'nothing yet', { px: 22, col: 'rose', at: 4, until: 6 }),
            ...XS.map(x => seg(eb.X(x), eb.Y(0), eb.X(x), eb.Y(ex(x)), 'rgba(246,165,138,.6)', { w: 6, at: 5, until: 6, dur: 0.01 })), ...XS.map(x => seg(eb.X(x), eb.Y(0), eb.X(x), `${eb.Y(0)}-${(eb.Y(0) - eb.Y(ex(x))).toFixed(2)}*(1+${K - 1}*${G1})`, 'rgba(246,165,138,.6)', { w: 6, at: 6, until: 7, dur: 0.01 })),
            ...ring(100).map(i => 3.05 + 0.1 * i).map(x => seg(`${eb.X(x).toFixed(1)}-${3 * 78}*${G2}`, eb.Y(0), `${eb.X(x).toFixed(1)}-${3 * 78}*${G2}`, `${eb.Y(0) - (eb.Y(0) - eb.Y(ex(x))) * K}`, 'rgba(246,165,138,.6)', { w: 6, at: 7, dur: 0.01 })), say(eb.X(4.6), eb.Y(0.4), '$\\times e^{3/2}$', { px: 26, col: 'rose', at: 6, until: 7 }), say(eb.X(4.2), eb.Y(0.36), 'same curve: no memory', { px: 25, col: 'rose', at: 8 }) ] },
        { k: 'eq', h: 'The exponential distribution', at: [0, 1, 2, 3],
          lines: ['P(X>x)=P(\\text{no event in time }x)=e^{-\\lambda x}', 'f(x)=\\lambda e^{-\\lambda x}', 'E(X)=\\frac1\\lambda,\\qquad\\sigma=\\frac1\\lambda', 'P(X>s+t\\mid X>s)=\\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}}=e^{-\\lambda t}'], box: 0,
          note: 'Right for atoms and phone calls. Wrong for people and shoes.',
          n: "Where does it come from? Poisson. No call for a time x has chance e to the minus lambda x. Differentiate the rest, and there's the density. The mean is one over the rate. And for the memory, divide: the time already waited cancels. It is right for atoms. It is wrong for people, who do wear out." },
        { k: 'q', q: 'Two machines run independently. Their lifetimes are exponential, with means $2$ years and $6$ years. The mean time until the **first** failure is', qn: 'Two machines run side by side. Their times to failure are exponential, with means of two years and six years. What is the mean time until the first failure?',
          o: ['$4$ years', '$2$ years', '$8$ years', '$1.5$ years'], c: 3, a: 'Rates add: $\\frac12+\\frac16=\\frac23$, so the mean is $\\frac32$ years',
          fig: [seg(600, 220, '600+150*((t/6-floor(t/6))+0.35-abs((t/6-floor(t/6))-0.35))', 220, 'gold', { w: 12 }), seg(600, 320, '600+150*((t/6-floor(t/6))+0.85-abs((t/6-floor(t/6))-0.85))', 320, 'blue', { w: 12 }), dash(712, 205, 712, 380, 'rose'), say(712, 404, 'first failure', { al: 'c', col: 'rose', px: 18 }), say(600, 185, 'machine 1: mean 2', { col: 'gold' }), say(600, 285, 'machine 2: mean 6', { col: 'blue' }), seg(600, 380, 910, 380, 'dim'), say(910, 404, 'years', { al: 'r', col: 'dim', px: 18 })],
          w: ['Both alive at $x$: $\\;e^{-x/2}\\cdot e^{-x/6}=e^{-2x/3}$', 'Two things that can go wrong must fail sooner than either alone', 'A averaged the means; B ignored the second machine'],
          an: "One and a half years. Both still going at time x means you multiply the two chances, so the rates add: a half and a sixth is two thirds. Turn it over. And check it: with two things to go wrong, the first failure has to come sooner than two years." },
      ] },

      { t: 'The bell', sub: 'The normal distribution', s: [
        { k: 'draw', h: 'Two numbers say it all',
          n: "Now the famous one. Add up many small influences, and you get the bell: heights, errors, the hiss in your headphones. Two numbers fix it. Mu is the middle. Sigma is how far out the curve stops bending down, and starts to bend out. One sigma either side holds sixty eight percent. Two sigmas, ninety five. Three, ninety nine point seven.",
          items: [
            { t: 'pdf', cx: 480, cy: 295, w: 780, hh: 320, f: ['normal', 0, 1], x: [-3.6, 3.6], ticks: [[-3, 'μ − 3σ'], [-2, 'μ − 2σ'], [-1, 'μ − σ'], [0, 'μ'], [1, 'μ + σ'], [2, 'μ + 2σ'], [3, 'μ + 3σ']], runs: [{ a: [0, -3], b: [0, 3], col: 'violet', at: 7 }, { a: [0, -2], b: [0, 2], col: 'blue', at: 6 }, { a: [0, -1], b: [0, 1], col: 'gold', at: 5 }], at: 1, dur: 2 },
            dash(480, 455, 480, 160, 'rose', { at: 3, until: 5 }), ...[-1, 1].map(s => ({ t: 'circle', x: 480 + s * 780 / 7.2, y: 455 - 320 * Math.exp(-0.5) / 1.1, r: 8, fill: 'rose', col: 'rose', at: 4 })), { t: 'brace', x1: 480, y1: 455 - 320 * Math.exp(-0.5) / 1.1, x2: 480 + 780 / 7.2 - 9, y2: 455 - 320 * Math.exp(-0.5) / 1.1, col: 'ink', at: 4 }, say(534, 455 - 320 * Math.exp(-0.5) / 1.1 - 20, '$\\sigma$', { al: 'c', px: 26, at: 4 }), say(620, 250, 'the bend changes here', { col: 'rose', at: 4 }),
            say(480, 395, '$68\\%$', { al: 'c', px: 28, at: 5.4 }), say(700, 335, 'within $2\\sigma$: $95\\%$', { px: 22, col: 'blue', at: 6 }), say(700, 375, 'within $3\\sigma$: $99.7\\%$', { px: 22, col: 'violet', at: 7 }) ] },
        { k: 'eq', h: 'One table for every bell', at: [1, 2, 3],
          lines: ['f(x)=\\frac1{\\sigma\\sqrt{2\\pi}}\\,e^{-(x-\\mu)^2/2\\sigma^2}', 'z=\\frac{x-\\mu}\\sigma,\\qquad P(X\\le x)=\\Phi(z)', '\\Phi(-z)=1-\\Phi(z)'], box: 1,
          note: '$\\Phi(1)=0.8413$, $\\;\\Phi(1.5)=0.9332$, $\\;\\Phi(2)=0.9772$',
          n: "There's no formula for that area. Here's the curve itself, and its integral can't be written down. So everybody uses one table. Count how many sigmas you are from the middle, call it z, and look up phi of z, the area to the left. For minus z, use the mirror." },
        { k: 'q', q: 'Heights are normal, with mean $172$ cm and standard deviation $8$ cm. What share of people are taller than $184$ cm?', qn: 'Heights are normal, with mean a hundred and seventy two, and standard deviation eight. What share of people are taller than a hundred and eighty four?',
          o: ['$0.93$', '$0.067$', '$0.43$', '$0.13$'], c: 1, a: '$z=\\frac{12}8=1.5$: $\\;1-0.9332=0.067$',
          fig: [tall.ax({}), ...ticks(tall, [156, 172, 188]), area(tall, ht, 184, 198, ROSE), curve(tall, ht, 146, 198), dash(tall.X(184), tall.Y(0), tall.X(184), tall.Y(0.03), 'rose'), say(tall.X(184), tall.Y(0.034), '$184$', { al: 'c', col: 'rose' })],
          w: ['$\\Phi$ is the area to the **left**; you want the right', 'A forgot to take it from $1$', 'C divided by the variance, $64$; D counted both tails'],
          an: "About seven percent. Twelve centimetres is one and a half sigmas, and the table gives the area to the left. You want the right, so take it from one. Ninety three percent is the classic answer, and a quick sketch would have told you it can't be." },
        { k: 'calc', h: 'The bolt that does not fit', q: 'Bolts: mean $9.90$ mm. Holes: mean $10.00$ mm. Both normal, both with $\\sigma=0.03$ mm, independent. What share of bolts are too big for their hole?', qn: 'Bolts have a mean width of nine point nine millimetres. Holes have a mean of ten. Both are normal, with standard deviation nought point nought three, and independent. How often is the bolt too big for its hole?',
          fig: [{ t: 'rect', x: 610, y: 170, w: 88, h: 70, fill: '#2c5648', col: 'dim' }, { t: 'rect', x: 802, y: 170, w: 88, h: 70, fill: '#2c5648', col: 'dim' }, { t: 'art', x: 750, y: '150-18*cos(1.3*t)', paths: [{ d: 'M-80 -30 L80 -30 L80 -8 L49 -8 L49 62 L-49 62 L-49 -8 L-80 -8Z', fill: 'rgba(232,189,98,.85)', col: 'gold2' }] }, say(590, 205, 'hole', { al: 'r', px: 19 }), say(848, 128, 'bolt', { px: 19, col: 'gold' }), bolt.ax({ step: 0 }), ...ticks(bolt, [[0, '0'], [0.1, '0.10'], [0.2, '0.20']], { step: 0 }), curve(bolt, bn, -0.05, 0.25, { step: 1 }), area(bolt, bn, -0.05, 0, 'rgba(246,165,138,.9)', { step: 2 }), dash(bolt.X(0), bolt.Y(0), bolt.X(0), bolt.Y(6), 'rose', { step: 2 }), say(bolt.X(0) + 8, bolt.Y(7.4), 'stuck', { al: 'r', col: 'rose', step: 2 }), say(755, 482, '$D=$ hole $-$ bolt (mm)', { al: 'c', col: 'dim', px: 19, step: 0 })],
          steps: [
            { s: '$D=\\text{hole}-\\text{bolt}$, stuck when $D<0$', why: 'one variable instead of two', n: 'Two random numbers, so make them one. Take D, the gap: hole minus bolt. It is stuck when D is negative.' },
            { s: '$E(D)=0.10$, $\\;\\sigma_D=\\sqrt{0.03^2+0.03^2}=0.0424$', why: 'variances add, even for a difference', n: 'Subtracting normals gives a normal. The mean gap is nought point one. The variances add, even for a difference, so sigma is nought point nought four two.' },
            { s: '$z=\\dfrac{0-0.10}{0.0424}=-2.36$, $\\;P=\\Phi(-2.36)\\approx0.009$', why: 'how many sigmas is zero below the mean?', n: 'Nought is two point three six sigmas below the mean. Nine bolts in a thousand get stuck. The means were more than three sigmas apart, and it still happens.' } ] },
        { k: 'draw', h: 'Why is there a pi in it?',
          n: "One thing should bother you. That formula has pi in it. Where's the circle? Throw darts. The miss sideways is a bell, and the miss up and down is another. Independent, so multiply the two curves. And only the distance from the middle is left. So the cloud is round. The volume under that round hill is two pi. So one bell has area root two pi, and we divide by it.",
          items: [
            { t: 'darts', cx: 260, cy: 315, r: 195, n: 420, seed: 8, dur: 13, at: 3 }, { t: 'brace', x1: 260, y1: 315, x2: 398, y2: 218, col: 'rose', at: 6 }, say(408, 208, '$r$', { al: 'l', px: 28, col: 'rose', at: 6 }),
            say(510, 160, '$f(x)=\\dfrac1{\\sqrt{2\\pi}}\\,e^{-x^2/2}$', { px: 24, at: 1 }), say(510, 250, '$e^{-x^2/2}\\cdot e^{-y^2/2}=e^{-r^2/2}$', { px: 26, col: 'gold', at: 5 }), say(510, 345, '$\\int_0^\\infty e^{-r^2/2}\\;2\\pi r\\,dr=2\\pi$', { px: 26, at: 8 }), say(510, 440, 'one bell: area $\\sqrt{2\\pi}$', { px: 27, col: 'lime', at: 9 }) ] },
      ] },

      { t: 'Two at once', sub: 'A broken stick, and the shape of a sum', s: [
        { k: 'draw', h: 'Every broken stick is a point',
          n: "Break a stick in two random places. Can the three pieces make a triangle? Let the first break run along, and the second run up. Then every broken stick is one point in this square. Watch the point wander, and the pieces change. A triangle needs every piece shorter than half the stick. Otherwise the other two can't reach. That only happens in the gold. And all points are equally likely, so the chance is an area.",
          items: [
            { t: 'square', cx: S0 + SS / 2, cy: 140 + SS / 2, w: SS, rule: 'stick', region: { at: 7 }, at: 2 }, say(S0 + SS / 2, 496, 'first break', { al: 'c', col: 'gold', at: 2 }), say(S0 - 12, 128, 'second break', { col: 'blue', at: 2 }),
            dash(`${S0}+${SS}*${PX}`, S1, `${S0}+${SS}*${PX}`, `${S1}-${SS}*${PY}`, 'gold', { at: 3, dur: 0.01 }), dash(S0, `${S1}-${SS}*${PY}`, `${S0}+${SS}*${PX}`, `${S1}-${SS}*${PY}`, 'blue', { at: 3, dur: 0.01 }), { t: 'mover', x: `${S0}+${SS}*${PX}`, y: `${S1}-${SS}*${PY}`, r: 10, col: 'rose', at: 3, dur: 0.01 },
            seg(TX, 180, TX + TW, 180, '#a8804a', { w: 18, at: 0, until: 3 }), { t: 'line', x1: TX, y1: 180, x2: `${TX}+${TW}*${LO}`, y2: 180, col: 'lime', w: 18, at: 3, dur: 0.01 }, { t: 'line', x1: `${TX}+${TW}*${LO}`, y1: 180, x2: `${TX}+${TW}*${HI}`, y2: 180, col: 'violet', w: 18, at: 3, dur: 0.01 }, { t: 'line', x1: `${TX}+${TW}*${HI}`, y1: 180, x2: TX + TW, y2: 180, col: 'green', w: 18, at: 3, dur: 0.01 },
            piece(290, LO, 'lime', { at: 3 }), piece(340, `${HI}-${LO}`, 'violet', { at: 3 }), piece(390, `1-${HI}`, 'green', { at: 3 }), dash(TX + TW / 2, 262, TX + TW / 2, 420, 'rose', { at: 5, w: 3 }), say(TX + TW / 2, 440, 'half the stick', { al: 'c', col: 'rose', at: 5 }), say(TX + TW / 2, 490, 'all three short: triangle', { al: 'c', px: 23, col: 'gold', at: 7 }) ] },
        { k: 'calc', h: 'Broken stick', q: 'A stick of length $1$ is broken at two independent random places. Find the probability that the three pieces can form a triangle.', qn: 'A stick of length one is broken at two independent random places. Find the chance that the pieces can form a triangle.',
          fig: [{ t: 'square', cx: 750, cy: 290, w: 290, rule: 'stick', dots: 300, seed: 5, dur: 9, step: 2 }, { t: 'rect', x: 605, y: 145, w: 290, h: 290, col: 'dim' }, dash(605, 435, 895, 145, 'rgba(228,238,178,.5)'), { t: 'path', pts: [[605, 290], [750, 290], [750, 145]], close: true, col: 'rose', w: 4, step: 0 }, { t: 'path', pts: [[750, 435], [750, 290], [895, 290]], close: true, col: 'rose', w: 4, step: 2 }, say(750, 468, '$x$', { al: 'c', col: 'gold' }), say(590, 290, '$y$', { al: 'r', col: 'blue' })],
          steps: [
            { s: 'Say $x<y$. Pieces: $x,\\;\\;y-x,\\;\\;1-y$. Need $x<\\frac12,\\;y-x<\\frac12,\\;y>\\frac12$', why: 'every piece under a half', n: 'Say the first break is the lower one. The pieces are x, y minus x, and one minus y, and each must be under a half. That gives three lines on the square.' },
            { s: 'A right triangle with legs $\\frac12$: area $\\frac12\\cdot\\frac12\\cdot\\frac12=\\frac18$', why: 'corners $(0,\\frac12)$, $(\\frac12,\\frac12)$, $(\\frac12,1)$', n: 'They fence off a small triangle, half by half, so its area is one eighth.' },
            { s: 'The same again for $y<x$: $\\;P=\\frac18+\\frac18=\\frac14$', why: 'the picture is symmetric', n: "And there's a twin below the diagonal, for the breaks in the other order. One in four. Not one integral, just a drawing." } ] },
        { k: 'eq', h: 'When the square is not flat', at: [0, 1, 2],
          lines: ['P\\big((X,Y)\\in A\\big)=\\iint_Af(x,y)\\,dx\\,dy', 'f_X(x)=\\int f(x,y)\\,dy', '\\text{independent}\\iff f(x,y)=f_X(x)\\,f_Y(y)'], box: 2,
          note: 'If the value of $X$ limits what $Y$ can be, they are not independent.',
          n: "In general the chance is a hill over the plane, and you want a volume. If you only care about X, add up over all y: that's its shadow on the wall. And independent means the hill is one shadow times the other, exactly what we did with the darts." },
        { k: 'draw', h: 'Add two flat numbers',
          n: "Now add two random numbers, each between nought and one. What shape is the sum? If the sum is s and the first is x, the second must be s minus x. Both have to fit between nought and one. So slide one box over the other, and measure the overlap. It grows, then it shrinks. That's a tent. Sums in the middle can happen in more ways, just like seven with two dice.",
          items: [
            s1.ax({ at: 0 }), ...ticks(s1, [0, 1], { at: 0 }), { t: 'rect', x: s1.X(0), y: s1.Y(1), w: s1.X(1) - s1.X(0), h: s1.Y(0) - s1.Y(1), col: 'blue', lw: 3, at: 0 }, say(s1.X(1) + 8, s1.Y(1.1), 'first number', { col: 'blue', at: 0 }),
            ...ring(20).map(i => s1.Y(0) - 7 - i * 9.1).map(y => seg(`${s1.sx(LE)}+4`, y, `${s1.sx(LE)}+${s1.X(1) - s1.X(0) - 4}*${OV}+4`, y, 'rgba(232,189,98,.55)', { w: 8, at: 4, dur: 0.01 })),
            ...[[`${SUM}-1`, `${SUM}-1`, 0, 1], [SUM, SUM, 0, 1], [`${SUM}-1`, SUM, 1, 1]].map(([a, c, h0, h1]) => seg(s1.sx(a), s1.Y(h0), s1.sx(c), s1.Y(h1), 'rose', { w: 3.4, at: 4, dur: 0.01 })), say(s1.X(-0.08), s1.Y(1.14), 'second: $s-x$', { al: 'r', col: 'rose', at: 3 }),
            s2.ax({ at: 4 }), ...ticks(s2, [1, 2], { at: 4 }), say(s2.X(2.1) + 14, s2.Y(0) + 20, '$s$', { col: 'dim', at: 4 }), { t: 'path', pts: [[s2.X(0), s2.Y(0)], [s2.X(1), s2.Y(1)], [s2.X(2), s2.Y(0)]], col: 'lime', w: 3.6, at: 5, dur: 2 }, { t: 'mover', x: s2.sx(SUM), y: s2.sy(OV), r: 9, col: 'gold', at: 4, dur: 0.01 }, say(s2.X(1), s2.Y(1.14), 'density of the sum', { al: 'c', col: 'lime', at: 6 }),
            say(480, 475, '$f_{X+Y}(s)=\\int f_X(x)\\,f_Y(s-x)\\,dx$', { al: 'c', px: 26, col: 'gold', at: 6 }) ] },
        { k: 'q', q: '$X$ and $Y$ are independent and uniform on $[0,1]$. Then $P(X+Y<1.5)$ is', qn: 'X and Y are independent, each spread evenly between nought and one. What is the chance that their sum is less than one point five?',
          o: ['$\\frac34$', '$\\frac12$', '$\\frac78$', '$\\frac18$'], c: 2, a: '$1-\\frac12\\cdot\\frac12\\cdot\\frac12=\\frac78$',
          fig: [{ t: 'rect', x: q4[0], y: q4[1], w: q4[2], h: q4[2], col: 'lime' }, { t: 'path', pts: [[q4[0] + q4[2] / 2, q4[1]], [q4[0] + q4[2], q4[1] + q4[2] / 2], [q4[0] + q4[2], q4[1]]], close: true, fill: ROSE, col: 'rose' }, say(q4[0] + 60, q4[1] + 200, '$x+y<1.5$', { px: 24 }), say(q4[0] + q4[2] / 2, 448, '$x$', { al: 'c', col: 'gold' }), say(q4[0] - 14, q4[1] + q4[2] / 2, '$y$', { al: 'r', col: 'blue' })],
          w: ['The corner left out has legs $\\frac12$, so area $\\frac18$', 'A is $1.5\\div2$: the sum is not spread evenly', 'B stops at the middle of the tent, D is the corner itself'],
          an: "Seven eighths. Only the top corner is left out, and it's half by half, over two. Three quarters treats the sum as if it were flat from nought to two. It isn't. It's a tent, with thin ends." },
      ] },

      { t: 'Do they go together?', sub: 'Correlation', s: [
        { k: 'draw', h: 'Sliding the correlation',
          n: "Does one number tell you about the other? Covariance answers that, but in awkward units. Divide by both sigmas, and you get the correlation, rho. This cloud has rho nought. Push it up to one, and every point sits on a rising line. Down to minus one, and the line falls. But look at this one. Rho is nought, and yet X nearly tells you Y. Rho only sees straight lines.",
          items: [
            seg(90, 490, 450, 490, 'dim', { at: 0 }), seg(90, 490, 90, 140, 'dim', { at: 0 }), say(456, 490, '$X$', { px: 22, at: 0 }), say(90, 122, '$Y$', { al: 'c', px: 22, at: 0 }),
            ...cloud('0', { at: 0, until: 4 }), ...cloud(go(0.2, 2.4), { at: 4, until: 5 }), ...cloud(`(1-2*${go(0.2, 3)})`, { at: 5 }),
            say(590, 155, '$\\rho=\\dfrac{\\operatorname{Cov}(X,Y)}{\\sigma_X\\,\\sigma_Y}$', { px: 26, col: 'gold', at: 2 }), seg(540, 235, 880, 235, 'dim', { at: 3 }), ...[[-1, '$-1$'], [0, '$0$'], [1, '$1$']].map(([v, s]) => say(710 + 170 * v, 264, s, { al: 'c', col: 'dim', at: 3 })),
            { t: 'mover', x: 710, y: 235, r: 10, col: 'rose', at: 3, until: 4 }, { t: 'mover', x: `710+170*${go(0.2, 2.4)}`, y: 235, r: 10, col: 'rose', at: 4, until: 5, dur: 0.01 }, { t: 'mover', x: `880-340*${go(0.2, 3)}`, y: 235, r: 10, col: 'rose', at: 5, dur: 0.01 },
            ...SMILE.map(([x, y]) => ({ t: 'circle', x: 710 + 72 * x, y: 418 - 38 * y, r: 4, fill: 'blue', col: 'blue', w: 0.5, at: 6, dur: 0.5 })), say(710, 505, '$\\rho=0$, but not independent', { al: 'c', px: 22, col: 'blue', at: 7 }) ] },
        { k: 'q', q: 'Which of these can change the correlation of $X$ and $Y$?', qn: 'Which of these can change the correlation of X and Y?',
          o: ['measuring $X$ in metres, not cm', 'adding $5$ to every $Y$', 'swapping $X$ and $Y$', 'squaring every $X$'], c: 3, a: 'Squaring every $X$',
          fig: [...PTS.slice(0, 60).map(([a, b]) => ({ t: 'circle', x: 750 + 50 * a, y: 290 - 50 * (0.8 * a + 0.6 * b), r: 4, fill: 'gold', col: 'gold', w: 0.5 })), seg(620, 430, 890, 430, 'dim'), seg(620, 430, 620, 140, 'dim'), say(896, 430, '$X$'), say(620, 122, '$Y$', { al: 'c' })],
          w: ['Stretching by $100$ multiplies the covariance and $\\sigma_X$ alike', 'Moving changes neither', 'Squaring bends the cloud, and $\\rho$ only measures straightness'],
          an: "Squaring. Change the units, and the covariance and the sigma both stretch, so it cancels. Shifts and swaps do nothing at all. But squaring bends the cloud, and rho is all about how straight it is." },
        { k: 'tip', more: true, h: 'One machine makes every distribution', p: 'Let $U$ be uniform on $[0,1]$. Then $X=F^{-1}(U)$ has distribution function $F$, because $P(F^{-1}(U)\\le x)=P(U\\le F(x))=F(x)$. For waiting times: $X=-\\dfrac{\\ln(1-U)}\\lambda$.',
          n: "Here's how a computer fakes any of these curves. It only makes random numbers spread evenly between nought and one. Feed them backwards through F, and out comes the distribution you wanted. Every simulation in this course works like that." },
      ] },

      { t: 'The challenge', sub: 'A triangle of chances', s: [
        { k: 'tip', h: 'Draw it first', p: 'One variable: sketch the curve and shade the area. Two variables: sketch the region, then read the limits off the drawing. Say where the density is **zero**.',
          n: 'Before you integrate anything, draw it. One variable, shade the area. Two, sketch the region, and take the limits from the picture. Most lost marks are lost at the edges.' },
        { k: 'xq', ctx: '$X$ and $Y$ have joint density $f(x,y)=2$ on the triangle $0<y<x<1$, and $0$ elsewhere.', ctxn: 'X and Y have joint density two, on the triangle where y is between nought and x, and x is less than one.',
          fig: [{ t: 'square', cx: 765, cy: 397, w: 176, rule: 'less', d: 1, dots: 240, seed: 6, count: 0, dur: 6 }, say(765, 510, '$x$', { al: 'c', col: 'gold' }), say(664, 397, '$y$', { al: 'r', col: 'blue' })],
          parts: [
            { q: 'Find the density of $X$, and $E(X)$.', qn: 'Find the density of X, and its mean.', m: 3, a: ['M1 $f_X(x)=\\int_0^x2\\,dy$', 'A1 $=2x$ for $0<x<1$', 'A1 $E(X)=\\int_0^12x^2\\,dx=\\frac23$'],
              an: 'For a fixed x, y runs from nought up to x, so the density is two x. The mean is the integral of two x squared: two thirds.' },
            { q: 'Are $X$ and $Y$ independent? Give a reason.', qn: 'Are X and Y independent? Give a reason.', m: 2, a: ['B1 No', 'B1 If $X=0.1$ then $Y<0.1$: the region is not a rectangle'],
              an: 'No. If X is nought point one, then Y must be smaller still. You can see it: the region is not a rectangle. No calculation needed.' },
            { q: 'You are told $E(Y)=\\frac13$ and $\\operatorname{Var}(X)=\\operatorname{Var}(Y)=\\frac1{18}$. Find $\\rho$.', qn: 'You are told that the mean of Y is a third, and both variances are one eighteenth. Find the correlation.', m: 4, a: ['M1 $E(XY)=\\int_0^1\\!\\int_0^x2xy\\,dy\\,dx$', 'A1 $=\\int_0^1x^3\\,dx=\\frac14$', 'M1 $\\operatorname{Cov}=\\frac14-\\frac23\\cdot\\frac13=\\frac1{36}$', 'A1 $\\rho=\\frac{1/36}{1/18}=\\frac12$'], w: 'Limits $0$ to $1$ for both would count the whole square.',
              an: 'Integrate x y times two over the triangle, and you get a quarter. Take away two ninths, and the covariance is one thirty sixth. Divide by one eighteenth: a half. They do go together, half way.' } ] },
        { k: 'sum', h: 'Curves', at: [0, 1, 2, 3, 4],
          p: ['Chance is **area**; a height is only thickness', 'Stuck? Go through $F(x)=P(X\\le x)$, then differentiate', 'Exponential: $P(X>x)=e^{-\\lambda x}$, no memory', 'Normal: $z=\\frac{x-\\mu}\\sigma$; independent variances add', 'Two variables: draw the region. $\\rho$ sees only straight lines'],
          n: "So the chance never went anywhere. It's an area, and points have none. When you're stuck, go through F. The exponential forgets, and the bell counts sigmas. With two variables, draw the region before you do anything. And rho sees only straight lines. Next time, we add up thousands of random numbers, whatever their shape, and the bell appears every time." },
      ] },
    ],
  });
})();
