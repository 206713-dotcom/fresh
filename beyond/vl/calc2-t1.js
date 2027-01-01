// Calculus 2, topic 1: Techniques of integration. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the curve being integrated gold, the two pieces it is made of blue and rose, the answer lime, a helper violet.
(function () {
  const r1 = v => Math.round(v * 10) / 10, list = (n, f) => Array.from({ length: n }, (_, i) => f(i)), PI = Math.PI;
  // a plot box: numbers to pixels (X, Y), and expressions in t to pixels (sx, sy)
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { kx, ky, X: v => r1(x + (v - xr[0]) * kx), Y: v => r1(y + h - (v - yr[0]) * ky), sx: e => `(${x}+${kx.toFixed(4)}*((${e})-(${xr[0]})))`, sy: e => `(${y + h}-${ky.toFixed(4)}*((${e})-(${yr[0]})))`, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const pts = (b, f, a, c, n) => list((n || 120) + 1, i => { const x = a + (c - a) * i / (n || 120); return [b.X(x), b.Y(f(x))]; });
  const curve = (b, f, a, c, o, n) => Object.assign({ t: 'path', pts: pts(b, f, a, c, n), col: 'gold', w: 3.4 }, o);
  const under = (b, f, a, c, fill, o) => Object.assign({ t: 'path', pts: [[b.X(a), b.Y(0)], ...pts(b, f, a, c), [b.X(c), b.Y(0)]], close: true, fill, col: fill, w: 0.1 }, o);
  const ln = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, o) => ln(x1, y1, x2, y2, col, Object.assign({ w: 1.8, dash: [7, 6] }, o));
  const say = (x, y, s, o) => Object.assign({ t: 'text', x: r1(x), y: r1(y), s, px: 20 }, o);
  const tx = (b, v, s, o) => say(b.X(v), b.Y(0) + 24, `$${s}$`, Object.assign({ al: 'c', px: 21 }, o)), ty = (b, v, s, o) => say(b.X(0) - 14, b.Y(v), `$${s}$`, Object.assign({ al: 'r', px: 21 }, o));
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  const mv = (x, y, col, o) => Object.assign({ t: 'mover', x, y, r: 8, col, dur: 0.01 }, o);
  // a smooth 0 to 1 between a and a + d seconds
  const go = (a, d) => { const u = `((t-${a})/${d})`, s = `((abs(${u})-abs(${u}-1)+1)/2)`; return `(${s}^2*(3-2*${s}))`; };
  const GOLD = 'rgba(232,189,98,.26)', BLUE = 'rgba(140,200,255,.34)', ROSE = 'rgba(246,165,138,.34)', LIME = 'rgba(190,230,120,.3)';
  const E = Math.E, g2 = x => Math.exp(x * x);

  const h1 = box(85, 170, 330, 270, [0, 1.12], [0, 3]), h2 = box(545, 170, 330, 270, [0, 1.12], [0, 3]);
  // x e^x from 0 to 1: across e^x, up x. Both sets of strips grow as the point climbs
  const rc = box(90, 130, 480, 330, [0, 3], [0, 1.16]), NS = 24;
  const piece = (P, fill, at, o) => Object.assign({ t: 'path', pts: P, close: true, fill, col: fill, w: 0.6, at, dur: 0.15 }, o);
  const tall = at => list(NS, i => { const a = i / NS, c = (i + 1) / NS; return piece([[rc.X(Math.exp(a)), rc.Y(0)], ...list(4, j => { const u = a + (c - a) * j / 3; return [rc.X(Math.exp(u)), rc.Y(u)]; }), [rc.X(Math.exp(c)), rc.Y(0)]], BLUE, at + i / NS * 1.9); });
  const wide = at => list(NS, i => { const a = i / NS, c = (i + 1) / NS; return piece([[rc.X(0), rc.Y(a)], ...list(4, j => { const u = a + (c - a) * j / 3; return [rc.X(Math.exp(u)), rc.Y(u)]; }), [rc.X(0), rc.Y(c)]], ROSE, at + i / NS * 1.9); });
  const UP = go(0.2, 5), ROW = [176, 249, 322, 395, 468];
  const ex = box(590, 150, 310, 262, [0, 3.5], [0, 8.4]);
  // sin^2 over 0 to pi: each half of the cap turns over about the point where the wave crosses 1/2
  const sq = box(130, 150, 700, 250, [0, PI], [0, 1.12]), s2 = x => Math.sin(x) ** 2;
  const cap = (p, q) => 'M' + list(41, i => { const x = p + (q - p) * i / 40; return [r1((x - p) * sq.kx), r1(-(s2(x) - 0.5) * sq.ky)].join(' '); }).join('L') + `L${r1((q - p) * sq.kx)} 0Z`;
  // the circle of radius 3
  const CX = 90, CY = 470, R = 330, TH = '(0.87+0.38*sin(0.8*t))', PX = `(${CX}+${R}*sin${TH})`, PY = `(${CY}-${R}*cos${TH})`;
  const pz = { x: 745, y: 300, r: 150 };
  const sp = box(70, 120, 530, 380, [-5, 6.5], [-7.5, 7.5]), f1 = x => 3 / (x - 2), f2 = x => 2 / (x + 1), f12 = x => f1(x) + f2(x);
  const card = (x, at, until) => ({ t: 'art', x, y: `(286+230*(1-${go(0, 0.9)}))`, paths: [{ d: 'M-62 -30L62 -30L62 30L-62 30Z', fill: '#3b5a4b', col: 'lime', w: 2.6, len: 400 }], at, until, dur: 0.01 });
  const UC = { x: 270, y: 305, r: 165 }, SL = '(0.62+0.5*sin(0.8*t))', ux = e => `(${UC.x}+${UC.r}*(1-${e}^2)/(1+${e}^2))`, uy = e => `(${UC.y}-${UC.r}*2*${e}/(1+${e}^2))`;
  const jt = box(600, 125, 300, 120, [0, 2 * PI], [0, 1.15]), jb = box(600, 315, 300, 150, [0, 2 * PI], [-2.1, 2.1]), F = x => 2 / Math.sqrt(3) * Math.atan(Math.tan(x / 2) / Math.sqrt(3));
  const a1 = box(85, 130, 350, 330, [0, 1.12], [0, 3]), a2 = box(550, 130, 350, 330, [0, 1.12], [0, 1.9]), erfi = x => { let s = 0, k = x; for (let n = 0; n < 30; n++) { s += k / (2 * n + 1); k *= x * x / (n + 1); } return s; }, SW = go(0.2, 6), ERF = `(${SW}+${SW}^3/3+${SW}^5/10+${SW}^7/42+${SW}^9/216+${SW}^11/1320+${SW}^13/9360)`;
  const tp = box(85, 120, 520, 355, [0, 1.06], [0, 2.95]), trap = (a, c) => [[tp.X(a), tp.Y(0)], [tp.X(a), tp.Y(g2(a))], [tp.X(c), tp.Y(g2(c))], [tp.X(c), tp.Y(0)]];
  const tilt = (m, at) => { const s = 2 * m * g2(m), k = go(1, 2.2); return ln(tp.X(m - 0.25), tp.sy(`${g2(m).toFixed(5)}-${(s / 4).toFixed(5)}*${k}`), tp.X(m + 0.25), tp.sy(`${g2(m).toFixed(5)}+${(s / 4).toFixed(5)}*${k}`), 'blue', { w: 4, at, dur: 0.01 }); };
  const T2 = 0.25 * (1 + 2 * g2(0.5) + E), M2 = 0.5 * (g2(0.25) + g2(0.75)), TRUE = erfi(1), S4 = (T2 + 2 * M2) / 3, nl = box(110, 250, 740, 10, [1.395, 1.585], [0, 1]);
  const flow = [['a function and its derivative', 'substitute', 2], ['a product', 'by parts', 4], ['powers of sine and cosine', 'peel one, or double the angle', 6], ['root of a quadratic', 'draw the triangle', 8], ['polynomial over polynomial', 'split it', 10], ['roots or sines in a fraction', 'make it rational', 12]];

  BVL.add('calc2-t1', {
    title: 'Techniques of integration',
    intro: 'Two integrals, one letter apart. The first takes a line, and for the second no formula exists. This lesson is how to tell what you are holding, what to turn it into, and how to get a number when nothing works.',
    chapters: [
      { t: 'One letter apart', sub: 'Which is the easy one?', s: [
        { k: 'draw', h: 'Two areas',
          n: "Two areas. The first is under x, times e to the x squared. For the second, rub out the x. Which one is easier? You'd say the second. But the first takes one line: half of e minus one. And for the second, nobody has a formula. Nobody ever will. It has been proved that there isn't one. So how do you tell which kind you've got? And what do you do with the second kind?",
          items: [
            h1.ax({ at: 1 }), under(h1, x => x * g2(x), 0, 1, GOLD, { at: 1.3 }), curve(h1, x => x * g2(x), 0, 1, { at: 1 }), say(250, 135, '$x\\,e^{x^2}$', { al: 'c', px: 32, at: 1 }),
            h2.ax({ at: 2 }), under(h2, g2, 0, 1, ROSE, { at: 2.6 }), curve(h2, g2, 0, 1, { at: 2.3, col: 'rose' }), say(710, 135, '$x\\,e^{x^2}$', { al: 'c', px: 32, at: 2 }), { t: 'strike', x1: 668, y1: 153, x2: 692, y2: 122, at: 2.5 },
            ...[h1, h2].flatMap((b, i) => [say(b.X(1), 462, '$1$', { al: 'c', at: 1 + i }), say(b.X(0), 462, '$0$', { al: 'c', at: 1 + i }), say(b.X(1.12) + 20, 440, '$x$', { at: 1 + i, col: 'dim' })]),
            say(250, 497, '$=\\frac12(e-1)$', { al: 'c', px: 27, col: 'lime', at: 5 }), say(710, 497, 'no formula', { al: 'c', px: 25, col: 'red', at: 6 }) ] },
        { k: 'pts', h: 'By the end you can', at: [1, 2, 3, 4],
          p: ['Trade an integral for an easier one, by parts', 'Turn waves, circles and big fractions into pieces you know', 'Catch a right-looking formula that gives a wrong area', 'Get a number you can trust when there is no formula'],
          n: "Differentiating is a recipe. Integrating is a choice: what could I turn this into? You'll have a handful of good answers. You'll meet a formula that lies. And with no formula at all, you'll still get the number." },
      ] },

      { t: 'The trade', sub: 'Integration by parts', s: [
        { k: 'draw', h: 'One rectangle, cut in two',
          n: "Take x times e to the x, from nought to one. Draw it. Go e to the x across, and x up. As x grows, this point climbs. Under it stand strips: x tall, and a small step of e to the x wide. They add up to our integral. To the left, strips e to the x long, and d x thick. Those add up to e minus one. Together they fill a rectangle, e by one. So ours is e, take away e minus one. Exactly one.",
          items: [
            rc.ax({ at: 2 }), tx(rc, 1, '1', { at: 2 }), tx(rc, E, 'e', { at: 2 }), ty(rc, 1, '1', { at: 2 }), say(rc.X(3) + 18, rc.Y(0) - 4, '$e^x$', { px: 23, col: 'dim', at: 2 }), say(rc.X(0) + 12, 122, '$x$', { px: 23, col: 'dim', at: 2 }),
            ...tall(4), ...wide(6), curve(rc, v => Math.log(v), 1, E, { at: 3, dur: 2, w: 3.8 }), mv(rc.sx(`exp(${UP})`), rc.sy(UP), 'gold', { at: 3, until: 8 }),
            say(rc.X(2.05), rc.Y(0.3), '$\\int x\\,e^x\\,dx$', { al: 'c', px: 24, at: 5 }), say(rc.X(0.75), rc.Y(0.66), '$\\int e^x\\,dx$', { al: 'c', px: 24, at: 7 }),
            { t: 'hl', x: rc.X(0), y: rc.Y(1), w: rc.X(E) - rc.X(0), h: rc.Y(0) - rc.Y(1), at: 8 },
            say(640, 190, '$\\int_0^1 x\\,e^x\\,dx$', { px: 29, at: 0 }), say(640, 275, 'whole: $e\\times1$', { px: 24, at: 8 }), say(640, 330, 'left: $e-1$', { px: 24, col: 'rose', at: 7 }), say(640, 400, '$e-(e-1)=1$', { px: 29, col: 'lime', at: 9 }) ] },
        { k: 'eq', h: 'The trade, as a rule', lines: ['(uv)\'=u\'v+uv\'', '\\int u\\,dv=uv-\\int v\\,du'], box: 1, at: [1, 3], note: 'With limits: $\\int_a^b u\\,dv=\\big[uv\\big]_a^b-\\int_a^b v\\,du$',
          n: "That picture is the product rule, added up. The whole thing u v grows in two ways. Move one of them over, and you get this. The integral of u, d v, is u v, minus the integral of v, d u. It's a trade. Differentiate one, integrate the other. So differentiate the one that gets simpler, and check you can integrate what's left." },
        { k: 'q', q: 'To find $\\int\\sqrt x\\,\\ln x\\,dx$ by parts, take', qn: 'To integrate root x times log x by parts, what should u be?',
          o: ['$u=\\sqrt x,\\ \\ dv=\\ln x\\,dx$', '$u=\\ln x,\\ \\ dv=\\sqrt x\\,dx$', '$u=\\sqrt x\\,\\ln x,\\ \\ dv=dx$', '$u=\\ln x,\\ \\ dv=dx$'], c: 1, a: '$u=\\ln x$ and $dv=\\sqrt x\\,dx$',
          w: ['$du=\\frac1x\\,dx$: the log has gone', 'Answer: $\\frac23x^{3/2}\\ln x-\\frac49x^{3/2}+C$', 'A needs $\\int\\ln x\\,dx$ first. C differentiates a product', 'D has lost $\\sqrt x$'],
          an: "Differentiate the log. It turns into one over x, and what's left is a plain power. Inverse tan works the same way. And for log x on its own, let d v be just d x." },
        { k: 'draw', h: 'Three trades at once',
          n: "x cubed times cos x takes three trades, and one lost minus sign ruins it. So keep a table. On the left, differentiate until you hit nought. On the right, integrate, once for every row. Signs go plus, minus, plus, minus. Now multiply down each slope. First, x cubed sine x. Three x squared cos x, and two minuses make a plus. Minus six x sine x. Minus six cos x. Finished.",
          items: [
            say(175, 124, 'differentiate', { al: 'c', col: 'blue', at: 2 }), say(405, 124, 'integrate', { al: 'c', col: 'rose', at: 3 }),
            ...['x^3', '3x^2', '6x', '6', '0'].map((s, i) => say(175, ROW[i], `$${s}$`, { al: 'c', px: 27, col: 'blue', at: i ? 2 + i * 0.18 : 1 })),
            ...['\\cos x', '\\sin x', '-\\cos x', '-\\sin x', '\\cos x'].map((s, i) => say(405, ROW[i], `$${s}$`, { al: 'c', px: 27, col: 'rose', at: i ? 3 + i * 0.18 : 1.3 })),
            ...['+', '-', '+', '-'].map((s, i) => say(85, ROW[i], `$${s}$`, { al: 'c', px: 28, at: 4 + i * 0.2 })),
            ...[6, 7, 8, 9].map((at, i) => ({ t: 'arrow', x1: 222, y1: ROW[i] + 8, x2: 340, y2: ROW[i + 1] - 8, col: 'gold', w: 3, at })),
            ...['x^3\\sin x', '+\\,3x^2\\cos x', '-\\,6x\\sin x', '-\\,6\\cos x'].map((s, i) => say(585, 190 + i * 68, `$${s}$`, { px: 28, col: 'lime', at: 6 + i })), say(585, 470, '$+\\,C$', { px: 28, col: 'lime', at: 9.6 }) ] },
        { k: 'calc', h: 'Round in a circle', q: 'Find $I=\\displaystyle\\int_0^{\\pi}e^x\\sin x\\,dx$.', qn: 'Find the area under e to the x times sine x, from nought to pi. Call it I.',
          fig: [ex.ax({}), tx(ex, PI, '\\pi'), say(ex.X(3.5) + 16, ex.Y(0) - 18, '$x$', { px: 20, col: 'dim' }), under(ex, x => Math.exp(x) * Math.sin(x), 0, PI, GOLD, {}), curve(ex, x => Math.exp(x) * Math.sin(x), 0, PI, {}), say(600, 132, '$e^x\\sin x$', { col: 'gold', px: 22 }), say(ex.X(2.15), ex.Y(2.1), '$12.07$', { al: 'c', px: 24, col: 'lime', step: 3 })],
          steps: [
            { s: '$I=\\big[e^x\\sin x\\big]_0^{\\pi}-\\int_0^{\\pi}e^x\\cos x\\,dx$', why: 'the bracket is $0$ at both ends', n: 'Neither factor gets simpler. Differentiate the sine anyway. The bracket is nought at both ends, and we have a cosine.' },
            { s: '$\\int_0^{\\pi}e^x\\cos x\\,dx=\\big[e^x\\cos x\\big]_0^{\\pi}+I$', why: 'differentiate the trig again, or you undo step 1', n: "Again, and differentiate the trig again. Swap now, and you'd only undo yourself. And look what comes back: I." },
            { s: '$I=-(-e^{\\pi}-1)-I$', why: '$\\cos\\pi=-1$ and $\\cos0=1$', n: 'It looks like going round in a circle. But it comes back with a minus sign. So this is an equation.' },
            { s: '$I=\\frac12(e^{\\pi}+1)\\approx12.07$', why: 'add $I$ to both sides: solved, not integrated', n: 'Two I is e to the pi plus one. So I is about twelve point oh seven. You never integrated it. You solved for it.' } ] },
        { k: 'tip', more: true, h: 'A right recipe with a wrong answer', p: '$I_n=\\int_0^1x^ne^x\\,dx$ gives $I_n=e-nI_{n-1}$, from $I_0=e-1$. Each step multiplies the rounding error by $n$, so by $I_{20}$ it has grown $20!$ times. Run it backwards, $I_{n-1}=\\frac{e-I_n}{n}$, and the error shrinks.',
          n: "Let the power stay a letter, and one trade gives a recipe for all of them. But on a computer, every step multiplies the rounding error. By step twenty, the answer can be out by hundreds, when the truth is under a seventh. Run it backwards, and it's superb." },
      ] },

      { t: 'Squash the wave', sub: 'Powers of sine and cosine', s: [
        { k: 'draw', h: 'Cut off the top',
          n: "Sine squared, from nought to pi. Draw a line across at a half. See the piece above it? Split it down the middle. Now turn each half over, about the point where the wave crosses the line. They fit the hollows perfectly. So the area is a rectangle, pi wide and a half tall. Pi over two. In symbols: sine squared is a half, minus a half of cos two x. The square has gone, and the angle has doubled.",
          items: [
            sq.ax({ at: 0 }), tx(sq, PI, '\\pi', { at: 0 }), ty(sq, 0.5, '\\frac12', { at: 1 }), ty(sq, 1, '1', { at: 0 }), say(sq.X(PI) + 34, sq.Y(0), '$x$', { px: 21, col: 'dim', at: 0 }), under(sq, x => Math.min(s2(x), 0.5), 0, PI, GOLD, { at: 0.3 }), curve(sq, s2, 0, PI, { at: 0 }), say(sq.X(0.95) - 14, 155, '$\\sin^2x$', { al: 'r', px: 25, col: 'gold', at: 0.4 }),
            dash(sq.X(0), sq.Y(0.5), sq.X(PI), sq.Y(0.5), 'ink', { at: 1, w: 2.2 }), ln(sq.X(PI / 2), sq.Y(1) - 8, sq.X(PI / 2), sq.Y(0.5), 'ink', { at: 3, until: 4, w: 2.4 }),
            { t: 'art', x: sq.X(PI / 4), y: sq.Y(0.5), rot: `(-180*${go(0.3, 2.8)})`, paths: [{ d: cap(PI / 4, PI / 2), fill: 'rgba(140,200,255,.62)', col: 'blue', w: 2 }], at: 4, dur: 0.01 },
            { t: 'art', x: sq.X(3 * PI / 4), y: sq.Y(0.5), rot: `(180*${go(0.3, 2.8)})`, paths: [{ d: cap(3 * PI / 4, PI / 2), fill: 'rgba(246,165,138,.62)', col: 'rose', w: 2 }], at: 4, dur: 0.01 },
            { t: 'path', pts: [[sq.X(PI / 4), sq.Y(0.5)], ...pts(sq, s2, PI / 4, 3 * PI / 4, 60)], close: true, fill: 'rgba(232,189,98,.5)', col: 'gold', w: 1, at: 2, until: 4 },
            { t: 'hl', x: sq.X(0), y: sq.Y(0.5), w: sq.X(PI) - sq.X(0), h: sq.Y(0) - sq.Y(0.5), at: 6 }, say(sq.X(PI / 2), sq.Y(0.24), '$\\pi\\times\\frac12$', { al: 'c', px: 27, col: 'lime', at: 7 }),
            say(480, 470, '$\\sin^2x=\\frac12-\\frac12\\cos2x$', { al: 'c', px: 30, at: 8 }) ] },
        { k: 'eq', h: 'An odd power: peel one off', lines: ['\\int\\sin^3x\\,dx=\\int(1-\\cos^2x)\\,\\sin x\\,dx', '=-\\int(1-u^2)\\,du\\qquad(u=\\cos x)', '=\\tfrac13\\cos^3x-\\cos x+C'], box: 2, at: [1, 4, 5],
          n: "An odd power is easier. Peel off one sine, and turn the rest into cosines. Why? Because that spare sine is the derivative of cosine, give or take a sign. So let u be cos x. It's a polynomial. Mind the minus." },
        { k: 'q', q: 'What is the quickest plan for $\\int\\sin^2x\\cos^3x\\,dx$?', qn: 'What is the quickest plan for sine squared x, cos cubed x?',
          o: ['Save a $\\sin x$, put $u=\\cos x$', 'Save a $\\cos x$, put $u=\\sin x$', 'Double the angle twice', 'Parts, with $u=\\sin^2x$'], c: 1, a: 'Save a $\\cos x$, put $u=\\sin x$',
          w: ['The odd power is on the cosine: $\\cos^3x=(1-\\sin^2x)\\cos x$', '$\\int u^2(1-u^2)\\,du=\\frac13\\sin^3x-\\frac15\\sin^5x+C$', 'A leaves one $\\sin x$ that will not turn into cosines', 'The same trick: $\\sec^2x$ is the spare factor for $u=\\tan x$'],
          an: "Look for the odd one. It's the cosine, so save a cosine, and the rest turns into sines. Save a sine instead, and there's an odd sine left over. Only when both are even do you double the angle." },
      ] },

      { t: 'Find the triangle', sub: 'Roots of quadratics', s: [
        { k: 'draw', h: 'That root is a side',
          n: "The root of nine minus x squared. That's Pythagoras. Three is the long side, and x is a short side. So the root is simply the other side. Now let the angle do the moving, instead of x. So x is three sine theta. The root is three cos theta. And the root sign has gone. If it's nine plus x squared, then the root is the long side, and x is three tan theta. If it's x squared minus nine, x is the long side: three sec theta.",
          items: [
            { t: 'path', pts: list(61, i => { const a = PI / 2 * i / 60; return [r1(CX + R * Math.sin(a)), r1(CY - R * Math.cos(a))]; }), col: 'dim', w: 2, dash: [6, 7], at: 1 }, ln(CX, CY, CX + R + 25, CY, 'dim', { at: 0.5, w: 1.6 }), ln(CX, CY, CX, CY - R - 10, 'dim', { at: 0.5, w: 1.6 }),
            ...[[2, 4, '(0.87+0*t)'], [4, undefined, TH]].flatMap(([at, until, a]) => { const q = { until, dur: 0.01 }, x = `(${CX}+${R}*sin${a})`, y = `(${CY}-${R}*cos${a})`; return [ln(CX, CY, x, CY, 'blue', { w: 5, at, ...q }), ln(x, CY, x, y, 'rose', { w: 5, at: at === 2 ? 3 : at, ...q }), ln(CX, CY, x, y, 'gold', { w: 5, at, ...q }), ...list(7, i => ln(`(${CX}+64*sin(${a}*${(i / 7).toFixed(4)}))`, `(${CY}-64*cos(${a}*${(i / 7).toFixed(4)}))`, `(${CX}+64*sin(${a}*${((i + 1) / 7).toFixed(4)}))`, `(${CY}-64*cos(${a}*${((i + 1) / 7).toFixed(4)}))`, 'violet', { w: 3, at, ...q }))]; }),
            say(CX + 14, CY - 84, '$\\theta$', { px: 24, col: 'violet', at: 4 }),
            say(490, 130, '$\\sqrt{9-x^2}$', { px: 30, at: 0 }), say(490, 195, 'long side $3$', { px: 23, col: 'gold', at: 2 }), say(490, 243, '$x=3\\sin\\theta$', { px: 25, col: 'blue', at: 5 }), say(490, 291, '$\\sqrt{9-x^2}=3\\cos\\theta$', { px: 25, col: 'rose', at: 6 }),
            ln(490, 335, 900, 335, 'dim', { at: 8, w: 1.4 }), say(490, 380, '$\\sqrt{9+x^2}:\\ \\ x=3\\tan\\theta$', { px: 25, at: 8 }), say(490, 435, '$\\sqrt{x^2-9}:\\ \\ x=3\\sec\\theta$', { px: 25, at: 9 }) ] },
        { k: 'calc', h: 'The unfair slice', q: 'A pizza has radius $2$. One straight cut passes $1$ from the centre. Find the area of the smaller piece.', qn: 'A pizza has radius two. One straight cut passes one away from the centre. Find the area of the smaller piece.',
          fig: [{ t: 'circle', x: pz.x, y: pz.y, r: pz.r, col: 'gold', w: 3.4 }, { t: 'path', pts: list(61, i => { const a = -PI / 3 + 2 * PI / 3 * i / 60; return [r1(pz.x + pz.r * Math.cos(a)), r1(pz.y - pz.r * Math.sin(a))]; }), close: true, fill: 'rgba(232,189,98,.42)', col: 'gold', w: 3 }, dot(pz.x, pz.y, 'ink', { r: 4 }), ln(pz.x, pz.y, pz.x + 75, pz.y, 'blue', { w: 3 }), say(pz.x + 37, pz.y + 20, '$1$', { al: 'c', px: 22, col: 'blue' }), ln(pz.x, pz.y, pz.x + 75, r1(pz.y - pz.r * Math.sin(PI / 3)), 'dim', { w: 2.4 }), say(pz.x + 18, pz.y - 76, '$2$', { al: 'c', px: 22 }), say(pz.x, 495, 'about a fifth of the pizza', { al: 'c', px: 20, col: 'lime', step: 3 })],
          steps: [
            { s: '$A=2\\int_1^2\\sqrt{4-x^2}\\,dx$', why: 'top half and bottom half are the same', n: 'The edge is the root of four minus x squared. We want it from one to two, and the same again underneath.' },
            { s: '$x=2\\sin\\theta,\\ \\ dx=2\\cos\\theta\\,d\\theta$', why: '$x=1$ is $\\theta=\\frac{\\pi}6$, and $x=2$ is $\\theta=\\frac{\\pi}2$', n: 'x is two sine theta. So d x is two cos theta, d theta. And change the ends: one becomes pi over six, two becomes pi over two.' },
            { s: '$A=\\int_{\\pi/6}^{\\pi/2}8\\cos^2\\theta\\,d\\theta=4\\big[\\theta+\\sin\\theta\\cos\\theta\\big]$', why: '$\\cos^2\\theta=\\frac12+\\frac12\\cos2\\theta$', n: 'Two cosines, multiplied. So double the angle, just as before. The ends are in theta, so stay in theta.' },
            { s: '$A=\\frac{4\\pi}3-\\sqrt3\\approx2.46$', why: 'out of $4\\pi\\approx12.57$', n: 'Put them in. Four pi over three, minus root three. About a fifth of the pizza. Be careful who cuts.' } ] },
        { k: 'tip', warn: true, h: 'The width changes too', wrong: '$\\int\\sqrt{4-x^2}\\,dx=\\int2\\cos\\theta\\,d\\theta$', strikeAt: 1, p: 'With $x=2\\sin\\theta$, each strip has width $dx=2\\cos\\theta\\,d\\theta$, not $d\\theta$. The right line is $\\int4\\cos^2\\theta\\,d\\theta$.',
          n: "Here's an expensive slip. The root was changed, and d x was not. Equal steps in theta are not equal steps in x." },
      ] },

      { t: 'Split the fraction', sub: 'Partial fractions', s: [
        { k: 'draw', h: 'Two curves pretending to be one',
          n: "Five x minus one, over x minus two times x plus one. Its graph has two cliffs. And that gives it away. It's two simple curves added together, with one cliff each. Three over x minus two. And two over x plus one. Slide along, and stack one height on the other. You land on the big curve, every time. And each piece alone is just a logarithm.",
          items: [
            sp.ax({ at: 0 }), ...[[-5, -1.31], [-0.71, 1.63], [2.44, 6.5]].map(([a, c]) => curve(sp, f12, a, c, { at: 1, w: 4 })), dash(sp.X(-1), 120, sp.X(-1), 500, 'dim', { at: 1.5 }), dash(sp.X(2), 120, sp.X(2), 500, 'dim', { at: 1.5 }), say(sp.X(-1) - 24, sp.Y(0) - 20, '$-1$', { al: 'c', px: 21, at: 1.5 }), say(sp.X(2) + 16, sp.Y(0) + 20, '$2$', { al: 'c', px: 21, at: 1.5 }), say(sp.X(6.5) + 16, sp.Y(0) + 20, '$x$', { al: 'c', px: 21, col: 'dim', at: 0 }),
            ...[[-5, 1.6], [2.4, 6.5]].map(([a, c]) => curve(sp, f1, a, c, { at: 4, col: 'blue', w: 2.8 })), ...[[-5, -1.27], [-0.73, 6.5]].map(([a, c]) => curve(sp, f2, a, c, { at: 5, col: 'rose', w: 2.8 })),
            ...[['(4.1+1.5*cos(0.9*t))', 6, 7], ['(-2.55-1.15*cos(0.9*t))', 7, undefined]].flatMap(([X, at, until]) => [ln(sp.sx(X), sp.Y(0), sp.sx(X), sp.sy(`3/(${X}-2)`), 'blue', { at, until, w: 7, dur: 0.01 }), ln(sp.sx(X), sp.sy(`3/(${X}-2)`), sp.sx(X), sp.sy(`3/(${X}-2)+2/(${X}+1)`), 'rose', { at, until, w: 7, dur: 0.01 }), mv(sp.sx(X), sp.sy(`3/(${X}-2)+2/(${X}+1)`), 'gold', { at, until, r: 6 })]),
            say(665, 145, '$\\dfrac{5x-1}{(x-2)(x+1)}$', { px: 24, col: 'gold', at: 0 }), say(665, 240, '$=\\dfrac{3}{x-2}$', { px: 24, col: 'blue', at: 4 }), say(665, 335, '$+\\ \\dfrac{2}{x+1}$', { px: 24, col: 'rose', at: 5 }),
            say(665, 427, '$3\\ln|x-2|$', { px: 24, col: 'blue', at: 8 }), say(665, 472, '$+\\,2\\ln|x+1|+C$', { px: 24, col: 'rose', at: 8.3 }) ] },
        { k: 'draw', h: 'Cover it up',
          n: "But where did the three come from? It sits over x minus two. So cover x minus two, and put x equals two in what you can still see. Nine over three. Three. Now cover x plus one, and put in minus one. Minus six over minus three. Two. Why is that allowed? Multiply everything by x minus two, then let x be two. The other piece is multiplied by nought, and the three is left alone.",
          items: [
            say(255, 190, '$5x-1$', { al: 'c', px: 34, at: 0 }), ln(110, 236, 400, 236, 'ink', { at: 0, w: 2.6 }), say(180, 286, '$(x-2)$', { al: 'c', px: 34, at: 0 }), say(330, 286, '$(x+1)$', { al: 'c', px: 34, at: 0 }),
            say(470, 236, '$=\\dfrac{A}{x-2}+\\dfrac{B}{x+1}$', { px: 32, at: 0 }), card(180, 2, 5), card(330, 5, 8),
            say(490, 350, '$x=2:\\ \\ A=\\dfrac{9}{3}=3$', { px: 26, col: 'blue', at: 3 }), say(490, 440, '$x=-1:\\ \\ B=\\dfrac{-6}{-3}=2$', { px: 26, col: 'rose', at: 6 }),
            say(245, 430, '$\\dfrac{5x-1}{x+1}=A+(x-2)\\dfrac{B}{x+1}$', { al: 'c', px: 20, at: 9 }), { t: 'strike', x1: 254, y1: 442, x2: 388, y2: 417, at: 10 } ] },
        { k: 'q', q: 'If $\\dfrac{4x+1}{(x-1)(x+4)}=\\dfrac{A}{x-1}+\\dfrac{B}{x+4}$, then', qn: 'Split four x plus one, over x minus one times x plus four. What are A and B?',
          o: ['$A=1,\\ B=3$', '$A=3,\\ B=1$', '$A=1,\\ B=-3$', '$A=5,\\ B=-15$'], c: 0, a: '$A=1$ and $B=3$',
          w: ['$x=1$: $\\dfrac{5}{5}=1$, and $x=-4$: $\\dfrac{-15}{-5}=3$', 'B has them the wrong way round', 'C lost a sign: $-4-1=-5$', 'D forgot to divide. Check: $A+B$ must be $4$, the number on $x$'],
          an: "One and three. Cover x minus one, put in one: five over five. Cover x plus four, put in minus four: minus fifteen over minus five. Quick check: A plus B has to match the four x on top. It does." },
        { k: 'eq', h: 'When the bottom will not split', lines: ['x^2+2x+5=(x+1)^2+4', '\\frac{x+5}{x^2+2x+5}=\\frac{\\frac12(2x+2)}{x^2+2x+5}+\\frac{4}{(x+1)^2+4}', '\\tfrac12\\ln(x^2+2x+5)+2\\arctan\\tfrac{x+1}2+C'], box: 2, at: [1, 2, 4], note: 'Top as big as the bottom? Divide first. A squared factor needs two pieces: $\\frac{A}{x-1}+\\frac{B}{(x-1)^2}$',
          n: "Some quadratics have no real roots, so there's nothing to split. Complete the square. Then build the top from the derivative of the bottom, plus a number left over. The first part gives a log. The second gives an inverse tan. And that's everything. Any polynomial over any polynomial comes out as powers, logs and inverse tans." },
      ] },

      { t: 'Make it a fraction', sub: 'And watch for the jump', s: [
        { k: 'draw', h: 'One slope for sine and cosine',
          n: "So fractions are safe. Then turn other things into fractions. Take a circle of radius one, and a line through its left end. Tilt the line, and it meets the circle at one more point. Call the slope t. Work out that point, and both coordinates are fractions in t. But they're also cos x and sine x. And t is tan of half x. Try a slope of a half. You get three fifths, four fifths. Your old friend, the three, four, five triangle.",
          items: [
            { t: 'circle', x: UC.x, y: UC.y, r: UC.r, col: 'dim', w: 2.6, at: 2 }, ln(UC.x - UC.r - 30, UC.y, UC.x + UC.r + 30, UC.y, 'dim', { at: 2, w: 1.6 }), dot(UC.x - UC.r, UC.y, 'gold', { at: 2 }), say(UC.x - UC.r - 14, UC.y + 26, '$-1$', { al: 'r', px: 21, at: 2 }),
            ln(UC.x - UC.r, UC.y, ux(SL), uy(SL), 'gold', { w: 3.6, at: 3, until: 8, dur: 0.01 }), mv(ux(SL), uy(SL), 'lime', { at: 3, until: 8 }), ln(UC.x, UC.y, ux(SL), uy(SL), 'violet', { w: 2.4, at: 6, until: 8, dur: 0.01 }),
            ln(UC.x - UC.r, UC.y, UC.x + UC.r * 0.6, UC.y - UC.r * 0.8, 'gold', { w: 3.6, at: 8 }), dot(UC.x + UC.r * 0.6, UC.y - UC.r * 0.8, 'lime', { at: 8.4 }), ln(UC.x, UC.y, UC.x + UC.r * 0.6, UC.y, 'blue', { w: 4, at: 9 }), ln(UC.x + UC.r * 0.6, UC.y, UC.x + UC.r * 0.6, UC.y - UC.r * 0.8, 'rose', { w: 4, at: 9 }), ln(UC.x, UC.y, UC.x + UC.r * 0.6, UC.y - UC.r * 0.8, 'violet', { w: 2.4, at: 9 }), say(UC.x + UC.r * 0.3, UC.y + 24, '$\\frac35$', { al: 'c', px: 24, col: 'blue', at: 9 }), say(UC.x + UC.r * 0.6 + 10, UC.y - UC.r * 0.4, '$\\frac45$', { px: 24, col: 'rose', at: 9 }),
            say(UC.x - UC.r + 98, UC.y - 23, '$\\frac x2$', { px: 26, col: 'gold', at: 7 }), say(UC.x + 34, UC.y - 14, '$x$', { px: 20, col: 'violet', at: 6, until: 9 }),
            say(540, 140, '$t=\\tan\\dfrac x2$', { px: 24, col: 'gold', at: 7 }), say(540, 236, '$\\cos x=\\dfrac{1-t^2}{1+t^2}$', { px: 24, at: 5 }), say(540, 332, '$\\sin x=\\dfrac{2t}{1+t^2}$', { px: 24, at: 5.4 }), say(540, 428, '$dx=\\dfrac{2\\,dt}{1+t^2}$', { px: 24, at: 7.5 }) ] },
        { k: 'q', q: 'Which substitution turns $\\displaystyle\\int\\frac{dx}{\\sqrt x+\\sqrt[3]x}$ into a plain fraction?', qn: 'One over root x plus cube root x. Which substitution turns it into a plain fraction?',
          o: ['$x=u^2$', '$x=u^3$', '$x=u^5$', '$x=u^6$'], c: 3, a: '$x=u^6$',
          w: ['$\\sqrt x=u^3$ and $\\sqrt[3]x=u^2$: both whole powers', 'The integral becomes $\\displaystyle\\int\\frac{6u^3}{u+1}\\,du$', 'A leaves $\\sqrt[3]{u^2}$, and B leaves $\\sqrt{u^3}$', 'C added the $2$ and the $3$. You need their lowest common multiple'],
          an: 'x is u to the six. Six is the first number that two and three both divide, so both roots turn into whole powers. With a single root, call the whole root u.' },
        { k: 'calc', h: 'The area that came out nought', q: 'Find $\\displaystyle\\int_0^{2\\pi}\\frac{dx}{2+\\cos x}$.', qn: 'Find the integral of one over two plus cos x, from nought to two pi.',
          fig: [jt.ax({}), tx(jt, PI, '\\pi'), tx(jt, 2 * PI, '2\\pi'), under(jt, x => 1 / (2 + Math.cos(x)), 0, 2 * PI, GOLD, {}), curve(jt, x => 1 / (2 + Math.cos(x)), 0, 2 * PI, {}), say(610, 112, '$\\frac{1}{2+\\cos x}$', { col: 'gold', px: 21 }),
            Object.assign(jb.ax({}), { step: 1 }), tx(jb, 2 * PI, '2\\pi', { step: 1 }), curve(jb, F, 0, PI - 0.0001, { col: 'rose', step: 1 }), curve(jb, F, PI + 0.0001, 2 * PI, { col: 'rose', step: 1 }), say(618, 335, '$F(x)$', { col: 'rose', px: 21, step: 1 }), dash(jb.X(PI), jb.Y(1.9), jb.X(PI), jb.Y(-1.9), 'red', { step: 3, w: 2.6 }), say(jb.X(PI) + 12, jb.Y(1.45), 'jump', { px: 20, col: 'red', step: 3 })],
          steps: [
            { s: '$t=\\tan\\frac x2$ gives $\\displaystyle\\int\\frac{2\\,dt}{t^2+3}$', why: '$2+\\cos x=\\dfrac{3+t^2}{1+t^2}$', n: 'Use t. The one plus t squared cancels, and we have two, over t squared plus three.' },
            { s: '$F(x)=\\dfrac2{\\sqrt3}\\arctan\\dfrac{\\tan\\frac x2}{\\sqrt3}$', why: 'differentiate it: correct', n: 'That is an inverse tan. Differentiate it, and you get the right thing back. Good.' },
            { s: '$F(2\\pi)-F(0)=0-0=0$', why: 'but the curve is never below $\\frac13$', n: 'Put in the ends. Nought minus nought. Nought! But the curve is never lower than a third. It has plenty of area.' },
            { s: '$2\\displaystyle\\int_0^{\\pi}\\frac{dx}{2+\\cos x}=2\\cdot\\frac{\\pi}{\\sqrt3}\\approx3.63$', why: '$F$ jumps at $\\pi$: stop there, and double', n: 'Look at the formula half way. Tan shoots off to infinity at pi, and F falls off a cliff. You may not subtract across a jump. So stop at pi, and double it.' } ] },
      ] },

      { t: 'When nothing works', sub: 'A plan, and then a number', s: [
        { k: 'draw', h: 'What do you see?',
          n: "Here's the order I'd try. First tidy it up: expand, cancel. Then, is some function sitting next to its own derivative? Substitute. A product? By parts. Powers of sine and cosine? Peel one off, or double the angle. The root of a quadratic? Draw the triangle. Polynomial over polynomial? Split it. Some other root, or sines in a fraction? Make it rational first. And always differentiate your answer.",
          items: [
            { t: 'boxes', px: 19, list: flow.flatMap(([a, b, at], i) => [{ x: 265, y: 130 + i * 64, w: 370, h: 50, s: a, col: 'gold', at }, { x: 725, y: 130 + i * 64, w: 390, h: 50, s: b, col: 'lime', at: at + 1 }]), links: flow.map(([, , at], i) => ({ a: 2 * i, b: 2 * i + 1, at: at + 0.8, col: 'ink' })), at: 1 },
            say(480, 515, 'then differentiate your answer', { al: 'c', px: 21, col: 'rose', at: 14 }) ] },
        { k: 'draw', h: 'It exists. You just cannot write it',
          n: "Now, e to the x squared, without the x. Nothing on that list touches it. But watch. Sweep along, and keep track of the area so far. Plot that total, and you get a perfectly good curve. Its slope is e to the x squared. So an antiderivative does exist. It just can't be written with powers, roots, exponentials, logs and trig. That follows from a theorem of Joseph Liouville, from the eighteen thirties. So stop looking for the formula. Ask for the number.",
          items: [
            a1.ax({ at: 0 }), tx(a1, 1, '1', { at: 0 }), say(a1.X(1.12) + 18, a1.Y(0), '$x$', { px: 21, col: 'dim', at: 0 }), curve(a1, g2, 0, 1, { at: 0 }), say(200, 200, '$e^{x^2}$', { al: 'c', px: 29, col: 'gold', at: 0 }),
            ...list(25, i => { const x = i / 25, c = x + 0.04; return piece([[a1.X(x), a1.Y(0)], ...list(4, j => [a1.X(x + 0.04 * j / 3), a1.Y(g2(x + 0.04 * j / 3))]), [a1.X(c), a1.Y(0)]], BLUE, 3 + 1.5 * x); }),
            ln(a1.X(1), a1.Y(0), a1.X(1), a1.Y(E), 'blue', { at: 4.5, w: 2.4 }), say(245, 506, 'area so far', { al: 'c', px: 22, col: 'blue', at: 3 }),
            a2.ax({ at: 4 }), tx(a2, 1, '1', { at: 4 }), say(a2.X(1.12) + 18, a2.Y(0), '$x$', { px: 21, col: 'dim', at: 4 }), curve(a2, erfi, 0, 1, { at: 4, col: 'blue', dur: 4 }), mv(a2.sx(SW), a2.sy(ERF), 'lime', { at: 4 }), ln(a2.sx(`${SW}-0.16`), a2.sy(`${ERF}-0.16*exp(${SW}^2)`), a2.sx(`${SW}+0.16`), a2.sy(`${ERF}+0.16*exp(${SW}^2)`), 'lime', { at: 4, w: 3, dur: 0.01 }),
            say(685, 506, 'its slope is $e^{x^2}$', { al: 'c', px: 22, col: 'blue', at: 5 }), dash(a2.X(0), a2.Y(TRUE), a2.X(1), a2.Y(TRUE), 'dim', { at: 10 }), say(a2.X(0) + 14, a2.Y(TRUE) - 20, '$?$', { px: 27, col: 'lime', at: 10 }) ] },
        { k: 'draw', h: 'Too big, and too small',
          n: "Cut it into two strips, and join the tops with straight lines. This curve bends upwards, so those lines sit above it. Too big: one point five seven. Now put a flat top on each strip, at the height in its middle. Tilt that top about its middle, and the area stays the same. Keep going until it just touches. Now it's a tangent, and it's under the curve. Too small: one point four one. The answer is trapped.",
          items: [
            tp.ax({ at: 0 }), tx(tp, 0.5, '\\frac12', { at: 0 }), tx(tp, 1, '1', { at: 0 }), say(tp.X(1.06) + 18, tp.Y(0), '$x$', { px: 21, col: 'dim', at: 0 }), ...[0, 0.5].map(a => ({ t: 'path', pts: trap(a, a + 0.5), close: true, fill: ROSE, col: 'rose', w: 3, at: 0.4 + a, until: 3, dim: false })), curve(tp, g2, 0, 1, { at: 0, w: 4 }),
            ...[0, 0.5].map(a => ({ t: 'rect', x: tp.X(a), y: tp.Y(g2(a + 0.25)), w: r1(tp.kx / 2), h: r1(tp.Y(0) - tp.Y(g2(a + 0.25))), col: 'blue', fill: 'rgba(140,200,255,.2)', at: 3, until: 4 })), ...[0.25, 0.75].map(m => tilt(m, 4)), ...[0.25, 0.75].map(m => dot(tp.X(m), tp.Y(g2(m)), 'blue', { at: 3.4 })), ...[0, 0.5, 1].map(x => ln(tp.X(x), tp.Y(0), tp.X(x), tp.Y(x ? (x === 1 ? 1.7551 + 0.25 * 2 * 0.75 * 1.7551 : 1.7551 - 0.25 * 2 * 0.75 * 1.7551) : 1.0645 - 0.25 * 0.5 * 1.0645), 'blue', { at: 6, w: 1.8 })),
            say(650, 165, 'trapezium', { px: 22, col: 'rose', at: 2 }), say(650, 203, `$${T2.toFixed(4)}$`, { px: 28, col: 'rose', at: 2 }), say(650, 375, 'midpoint', { px: 22, col: 'blue', at: 7 }), say(650, 413, `$${M2.toFixed(4)}$`, { px: 28, col: 'blue', at: 7 }), ...[0, 0.5].map(a => ln(tp.X(a), tp.Y(g2(a)), tp.X(a + 0.5), tp.Y(g2(a + 0.5)), 'rose', { at: 8, w: 3.4 })), say(650, 290, 'truth in between', { px: 22, col: 'lime', at: 8 }) ] },
        { k: 'draw', h: 'Let the mistakes cancel',
          n: "Now look how they miss. The trapezium is out one way. The midpoint is out the other way, by about half as much. So don't meet in the middle. Go a third of the way. That's two midpoints and one trapezium, over three. One point four six three seven. The truth is one point four six two seven. This is Simpson's rule. It's the same as laying parabolas on the curve, with weights one, four, two, four, one. Double the strips, and the trapezium error drops about four times. Simpson's drops about sixteen.",
          items: [
            ln(80, 255, 880, 255, 'dim', { at: 0, w: 2.4 }), dot(nl.X(T2), 255, 'rose', { at: 1, r: 9 }), dot(nl.X(M2), 255, 'blue', { at: 2, r: 9 }), ln(nl.X(TRUE), 215, nl.X(TRUE), 295, 'lime', { at: 0, w: 3 }),
            say(nl.X(T2), 297, `trapezium $${T2.toFixed(4)}$`, { al: 'c', px: 20, col: 'rose', at: 1 }), say(nl.X(M2) - 20, 297, `midpoint $${M2.toFixed(4)}$`, { al: 'c', px: 20, col: 'blue', at: 2 }), say(nl.X(TRUE) + 12, 325, `true $${TRUE.toFixed(4)}$`, { al: 'l', px: 20, col: 'lime', at: 7 }),
            { t: 'arrow', x1: nl.X(T2), y1: 190, x2: nl.X(TRUE) + 4, y2: 190, col: 'rose', at: 1 }, { t: 'arrow', x1: nl.X(M2), y1: 190, x2: nl.X(TRUE) - 4, y2: 190, col: 'blue', at: 2 }, say((nl.X(T2) + nl.X(TRUE)) / 2, 160, `$${(T2 - TRUE).toFixed(3)}$`, { al: 'c', px: 21, col: 'rose', at: 1 }), say((nl.X(M2) + nl.X(TRUE)) / 2, 160, `$${(TRUE - M2).toFixed(3)}$`, { al: 'c', px: 21, col: 'blue', at: 2 }),
            mv(nl.sx(`${M2.toFixed(5)}+${((T2 - M2) / 3).toFixed(5)}*${go(0.1, 1.8)}`), 255, 'gold', { at: 4, r: 10 }),
            say(90, 388, `$S=\\dfrac{T+2M}{3}=${S4.toFixed(4)}$`, { px: 25, col: 'gold', at: 5 }), say(90, 474, '$\\frac h3\\,(1,\\,4,\\,2,\\,4,\\,1)$', { px: 25, at: 9 }),
            say(560, 385, 'twice the strips:', { px: 22, col: 'dim', at: 10 }), say(560, 425, 'trapezium error $\\div\\,4$', { px: 23, col: 'rose', at: 10 }), say(560, 465, 'Simpson error $\\div\\,16$', { px: 23, col: 'gold', at: 11 }) ] },
        { k: 'q', q: 'The trapezium rule with $10$ strips is out by $0.08$. With $40$ strips, for a smooth curve, it is out by about', qn: 'With ten strips, the trapezium rule is out by nought point nought eight. Roughly how far out is it with forty?',
          o: ['$0.02$', '$0.005$', '$0.0003$', '$0.04$'], c: 1, a: 'about $0.005$',
          w: ['Strips doubled twice, so the error is divided by $4$ twice', '$0.08\\div16=0.005$', 'A divides by $4$ once: that is $20$ strips', 'C is how fast Simpson would improve: $\\div\\,256$'],
          an: 'About five thousandths. Ten to forty is doubling twice, so divide by four, twice. That law does need a smooth curve.' },
        { k: 'xq', ctx: 'Work exactly, unless an estimate is asked for.', ctxn: 'Three integrals. Work exactly, unless an estimate is asked for.',
          parts: [
            { q: 'Find $\\displaystyle\\int_0^1\\frac{5x+7}{(x+1)(x+2)}\\,dx$ as a single logarithm.', qn: 'Integrate five x plus seven, over x plus one times x plus two, from nought to one. Give a single logarithm.', m: 4, a: ['M1 $\\dfrac{A}{x+1}+\\dfrac{B}{x+2}$, with a method for $A$ and $B$', 'A1 $A=2,\\ B=3$', 'M1 $\\big[2\\ln(x+1)+3\\ln(x+2)\\big]_0^1$', 'A1 $2\\ln2+3\\ln\\frac32=\\ln\\frac{27}2$'], an: 'Cover up, and you get two and three. Two logs. Put in the limits, and gather them: log of four, times twenty seven eighths. That is log of thirteen and a half.' },
            { q: 'Find $\\displaystyle\\int_1^2x^2\\ln x\\,dx$.', qn: 'Integrate x squared log x, from one to two.', m: 3, a: ['M1 Parts with $u=\\ln x,\\ dv=x^2\\,dx$', 'A1 $\\big[\\frac13x^3\\ln x\\big]_1^2-\\int_1^2\\frac13x^2\\,dx$', 'A1 $\\frac83\\ln2-\\frac79$'], an: 'Differentiate the log. That leaves a third of x squared. You get eight thirds log two, minus seven ninths.' },
            { q: 'Estimate $\\displaystyle\\int_0^2\\sqrt{1+x^3}\\,dx$ by Simpson\'s rule with $2$ strips.', qn: 'Estimate the integral of root one plus x cubed, from nought to two, by Simpson with two strips.', m: 3, a: ['B1 Heights $1,\\ \\sqrt2,\\ 3$, with $h=1$', 'M1 $\\frac13\\,(1+4\\sqrt2+3)$', 'A1 $3.22$'], w: 'The weights are $1,4,1$. Simpson needs an even number of strips.', an: 'This one has no formula, so go straight to heights. One, root two, three. Weights one, four, one, times a third. Three point two two.' } ] },
        { k: 'sum', h: 'The whole topic', at: [0, 1, 2, 3, 4],
          p: ['By parts: differentiate what gets simpler', 'Even powers: double the angle. Odd: peel one off', 'Root of a quadratic: triangle. Big fraction: split it', 'A formula that jumps inside the limits gives a wrong area', 'No formula: trap it, then Simpson'],
          n: "Trade by parts, and differentiate what gets simpler. Waves: double the angle, or peel one off. Roots want a triangle, and fractions want splitting. Before you put in limits, ask if the formula jumps between them. And if nothing works, maybe nothing can. So rub out one letter, lose the formula, and still know the answer: one point four six." },
      ] },
    ],
  });
})();
