// Calculus 1, topic 1: Functions and limits. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the function gold, the target (the limit) lime, coming from the left blue, from the right rose, the input strip green, the output band violet.
(function () {
  // a plot box: numbers to pixels (X, Y), and expressions in t to pixels (sx, sy)
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, sx: e => `(${x}+${kx}*((${e})-(${xr[0]})))`, sy: e => `(${y + h}-${ky}*((${e})-(${yr[0]})))`, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const curve = (b, f, a, c, o, n) => Object.assign({ t: 'path', pts: Array.from({ length: (n || 120) + 1 }, (_, i) => { const x = a + (c - a) * i / (n || 120); return [b.X(x), b.Y(f(x))]; }), col: 'gold', w: 3.4 }, o);
  // a curve in sin(1/x), sampled evenly in 1/x so that every swing is drawn
  const wild = (b, f, a, c, o) => { const u0 = 1 / c, u1 = 1 / a, n = 1400; return Object.assign({ t: 'path', pts: Array.from({ length: n + 1 }, (_, i) => { const x = 1 / (u0 + (u1 - u0) * i / n); return [b.X(x), b.Y(f(x))]; }), col: 'gold', w: 2 }, o); };
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 2.4, hs: 0.01 }, o);   // a line whose ends may move
  const dash = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 1.8, dash: [7, 6] }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 19 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  const hole = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: 'bg1', col, w: 2.6 }, o);
  // a smooth 0 to 1 between a and a + d seconds; `again` starts over every p seconds
  const go = (a, d, v) => { const u = `((${v || 't'}-${a})/${d})`, s = `((abs(${u})-abs(${u}-1)+1)/2)`; return `(${s}^2*(3-2*${s}))`; };
  const again = p => `(t-${p}*floor(t/${p}))`;

  // what a computer really answers for (sqrt(x + 9) - 3) / x, worked out here in its usual sixteen digits
  const lie = box(120, 120, 760, 340, [0, 17], [0, 0.5]);
  const lieP = Array.from({ length: 321 }, (_, i) => { const e = 1 + i * 0.05, x = Math.pow(10, -e); return [lie.X(e), lie.Y((Math.sqrt(x + 9) - 3) / x)]; }).map(p => [p[0], Math.max(122, p[1])]);

  const inv = box(390, 110, 440, 410, [-3, 4], [-3, 3.833]);
  const hol = box(130, 115, 640, 385, [-1, 3.4], [0, 8]);
  const f1 = box(60, 195, 250, 250, [-2, 2], [-2, 2]), f2 = box(355, 195, 250, 250, [-2, 2], [0, 8]), f3 = box(650, 195, 250, 250, [0, 0.64], [-1.6, 1.6]);
  const sq = box(130, 115, 700, 390, [-0.5, 0.5], [-0.25, 0.25]);
  const R = 340, OX = 130, OY = 490, TH = 0.76, Cx = OX + R * Math.cos(TH), Cy = OY - R * Math.sin(TH), Ty = OY - R * Math.tan(TH);
  const arc = (r, a0, a1) => Array.from({ length: 41 }, (_, i) => { const a = a0 + (a1 - a0) * i / 40; return [OX + r * Math.cos(a), OY - r * Math.sin(a)]; });
  const inf = box(110, 115, 740, 390, [-8, 8], [-5, 5]);
  const root2 = x => Math.sqrt(4 * x * x + 1) / x;
  const game = box(140, 115, 640, 385, [1, 3], [1, 7]);
  const E = `(1.6-1.25*${go(0.2, 2)})`, D = `((1.6-1.25*${go(0.2, 1.8)})/5)`;   // the band is squeezed, then the strip follows
  const fig1 = box(590, 150, 320, 270, [-9, 9], [0, 0.36]), c1 = x => 1 / (Math.sqrt(x + 9) + 3);
  const fig3 = box(590, 140, 320, 310, [-26, 2], [-7, 1.2]), c3 = x => Math.sqrt(Math.max(0, x * x + 6 * x)) + x;

  BVL.add('calc1-t1', {
    title: 'Functions and limits',
    intro: 'A computer gets one of the simplest limits wrong. This lesson shows what a limit really is, then four ways to find one: cancel, trap it, divide by the biggest term, and prove it exactly.',
    chapters: [
      { t: 'The computer gets it wrong', sub: 'Why nobody can just look at a limit', s: [
        { k: 'draw', h: 'Closer, closer, nonsense',
          n: "Here's a fraction: root x plus nine, minus three, all over x. Put in nought and you get nought over nought. So sneak up on it instead. At a tenth, a computer says zero point one six six two. Smaller, and it settles down nicely. Then it starts to shake. And at ten to the minus sixteen, it says nought. Which of those do you believe?",
          items: [
            lie.ax({ at: 0.5 }),
            say(330, 185, '$\\dfrac{\\sqrt{x+9}-3}{x}$', { col: 'gold', px: 26, at: 0 }),
            say(480, 505, 'smaller and smaller $x$', { al: 'c', col: 'dim', at: 2 }),
            say(lie.X(1), 482, '$10^{-1}$', { al: 'c', px: 18, at: 2 }), say(lie.X(6), 482, '$10^{-6}$', { al: 'c', px: 18, at: 2.5 }), say(lie.X(11), 482, '$10^{-11}$', { al: 'c', px: 18, at: 2.5 }), say(lie.X(16), 482, '$10^{-16}$', { al: 'c', px: 18, at: 2.5 }),
            say(138, 108, 'answer', { col: 'dim', px: 18, at: 2 }),
            say(110, lie.Y(0.1667), '$0.167$', { al: 'r', px: 18, at: 3 }), say(110, lie.Y(0.4), '$0.4$', { al: 'r', px: 18, at: 3 }),
            { t: 'path', pts: lieP.slice(0, 20), col: 'gold', w: 3, at: 3, dur: 1.5 },
            { t: 'path', pts: lieP.slice(19, 241), col: 'gold', w: 3, at: 4, dur: 3 },
            { t: 'path', pts: lieP.slice(240, 300), col: 'rose', w: 3, at: 5, dur: 2 },
            { t: 'path', pts: lieP.slice(299), col: 'red', w: 4, at: 6, dur: 1.2 },
            say(lie.X(14.3), 235, 'rounding noise', { al: 'r', col: 'rose', at: 5.5 }),
            say(lie.X(16.2), 425, '$0$ ?', { al: 'c', col: 'red', px: 22, at: 6.3 }) ] },
        { k: 'pts', h: 'None of them. It is exactly $\\frac16$', at: [0, 1, 2, 2.5, 3],
          p: ['See what a limit is, and when there is none', 'Cancel your way out of $\\frac00$', 'Trap a function that will not sit still', 'Send $x$ to infinity without losing a sign', 'Play the $\\varepsilon$ and $\\delta$ game, and win'],
          n: "None of them. The answer is exactly one sixth, and you'll prove it in a few minutes. First, what a limit is. Then the tools: cancelling, trapping, and infinity. And last, the definition that lets nobody argue." },
      ] },

      { t: 'Machines', sub: 'What a function will and will not accept', s: [
        { k: 'draw', h: 'One number in, one number out',
          n: 'That fraction is built out of machines. A function takes a number in and hands exactly one number back. Put in seven. Add nine: sixteen. Take the root: four. Feeding one machine into the next is called composition. But machines are fussy. Try minus twelve. Adding nine gives minus three, and the root refuses. So the first machine must hand over nought or more, which means x is at least minus nine.',
          items: [
            { t: 'boxes', list: [{ x: 310, y: 230, w: 190, h: 96, s: 'add 9', col: 'blue', px: 24 }, { x: 640, y: 230, w: 190, h: 96, s: 'square root', col: 'gold', px: 24 }], at: 0 },
            { t: 'arrow', x1: 90, y1: 230, x2: 205, y2: 230, col: 'dim', at: 1 }, { t: 'arrow', x1: 412, y1: 230, x2: 536, y2: 230, col: 'dim', at: 1 }, { t: 'arrow', x1: 742, y1: 230, x2: 860, y2: 230, col: 'dim', at: 1 },
            { t: 'mover', x: `90+110*${go(0, 1)}`, y: 230, r: 9, at: 2, until: 3 }, { t: 'mover', x: `412+110*${go(0, 1)}`, y: 230, r: 9, at: 3, until: 4 }, { t: 'mover', x: `742+105*${go(0, 1)}`, y: 230, r: 9, at: 4, until: 5 },
            say(140, 190, '$7$', { al: 'c', px: 28, at: 2 }), say(474, 190, '$16$', { al: 'c', px: 28, at: 3 }), say(805, 190, '$4$', { al: 'c', px: 28, at: 4 }),
            say(475, 130, '$f(g(x))=\\sqrt{x+9}$: the inside goes first', { al: 'c', col: 'gold2', px: 22, at: 5 }),
            say(140, 345, '$-12$', { al: 'c', px: 28, col: 'rose', at: 7 }), { t: 'arrow', x1: 190, y1: 345, x2: 425, y2: 345, col: 'rose', w: 2, at: 7.5 },
            say(474, 345, '$-3$', { al: 'c', px: 28, col: 'rose', at: 8 }),
            { t: 'strike', x1: 560, y1: 320, x2: 610, y2: 370, at: 8.6 }, { t: 'strike', x1: 610, y1: 320, x2: 560, y2: 370, at: 8.8 }, say(630, 345, 'no root of a negative', { col: 'red', at: 8.8 }),
            say(475, 455, 'domain: $x+9\\ge0$, so $x\\ge-9$', { al: 'c', px: 26, col: 'lime', at: 9.5 }), { t: 'hl', x: 300, y: 427, w: 350, h: 58, at: 9.9 } ] },
        { k: 'draw', h: 'Running a machine backwards',
          n: 'Can you run a machine backwards? Only if no two inputs share an output. E to the x never repeats itself, so it can be undone. Take any point on it and swap the two coordinates. You land across the line y equals x. Do that all along the curve, and the mirror image is the natural log. Squaring fails: three and minus three both give nine. So we keep only half of it. Sine repeats for ever, so arcsine keeps one climb.',
          items: [
            inv.ax({ at: 0 }), say(848, inv.Y(0), '$x$', { col: 'dim', at: 0 }), say(inv.X(0) + 14, 112, '$y$', { col: 'dim', at: 0 }),
            curve(inv, Math.exp, -3, Math.log(3.8), { at: 2, dur: 1.6 }), say(inv.X(1.15) + 12, inv.Y(3.3), '$e^x$', { col: 'gold', px: 24, at: 2.5 }),
            dash(inv.X(-3), inv.Y(-3), inv.X(3.8), inv.Y(3.8), 'dim', { at: 4 }), say(inv.X(3.5) + 14, inv.Y(3.1), '$y=x$', { col: 'dim', at: 4 }),
            seg(inv.sx('0.3+1.0*sin(0.9*t)'), inv.sy('exp(0.3+1.0*sin(0.9*t))'), inv.sx('exp(0.3+1.0*sin(0.9*t))'), inv.sy('0.3+1.0*sin(0.9*t)'), 'dim', { w: 1.8, at: 4 }),
            { t: 'mover', x: inv.sx('0.3+1.0*sin(0.9*t)'), y: inv.sy('exp(0.3+1.0*sin(0.9*t))'), r: 8, col: 'gold2', at: 3, until: 3.99 },
            { t: 'mover', x: inv.sx('0.3+1.0*sin(0.9*t)'), y: inv.sy('exp(0.3+1.0*sin(0.9*t))'), r: 8, col: 'gold2', at: 4 },
            { t: 'mover', x: inv.sx('exp(0.3+1.0*sin(0.9*t))'), y: inv.sy('0.3+1.0*sin(0.9*t)'), r: 8, col: 'blue', at: 4 },
            curve(inv, Math.log, Math.exp(-3), 4, { at: 5, dur: 2, col: 'blue' }, 300), say(inv.X(3.3), inv.Y(0.75), '$\\ln x$', { col: 'blue', px: 24, at: 5.6 }),
            say(40, 190, '$(a,b)\\to(b,a)$', { px: 21, at: 3.5 }),
            say(40, 300, '$x^2$: keep $x\\ge0$', { px: 20, col: 'rose', at: 7 }), say(40, 335, 'inverse $\\sqrt{x}$', { px: 20, col: 'rose', at: 7.3 }),
            say(40, 395, '$\\sin x$: keep $-\\frac{\\pi}{2}$ to $\\frac{\\pi}{2}$', { px: 20, col: 'green', at: 8 }), say(40, 430, 'inverse $\\arcsin x$', { px: 20, col: 'green', at: 8.5 }) ] },
        { k: 'q', q: 'What is the domain of $h(x)=\\sqrt{2-\\sqrt{x}}$?', qn: 'What is the domain of root of, two minus root x?',
          o: ['$x\\le4$', '$0\\le x\\le4$', '$x\\ge0$', '$0\\le x\\le2$'], c: 1, a: '$0\\le x\\le4$',
          w: ['Inner root: $x\\ge0$', 'Outer root: $2-\\sqrt x\\ge0$, so $\\sqrt x\\le2$ and $x\\le4$', 'A forgets the inner root, C forgets the outer one, D forgets to square the $2$'],
          an: 'Nought to four. The inner root needs x to be nought or more. The outer one needs root x to be at most two, so x is at most four. The last option forgot to square the two.' },
      ] },

      { t: 'Approach, not arrival', sub: 'What a limit is, and three ways to have none', s: [
        { k: 'draw', h: 'The hole that does not matter',
          n: "Take x squared minus one, over x minus one. At one it's nought over nought, so the graph has a hole. Everywhere else it's just x plus one. Walk in from the left. Walk in from the right. Both are heading for height two, and that target is the limit. Now let me be awkward, and set the value at one to seven. Does the limit change? Not a bit. A limit never looks at the point itself.",
          items: [
            hol.ax({ at: 0 }), say(hol.X(3.4) + 20, hol.Y(0), '$x$', { col: 'dim', at: 0 }), say(hol.X(0) - 16, 110, '$y$', { col: 'dim', al: 'r', at: 0 }),
            say(610, 155, '$y=\\dfrac{x^2-1}{x-1}$', { col: 'gold', px: 25, at: 0 }), say(hol.X(1), hol.Y(0) + 20, '$1$', { al: 'c', at: 0.5 }),
            curve(hol, x => x + 1, -1, 1, { at: 0.4 }), curve(hol, x => x + 1, 1, 3.4, { at: 0.8 }), hole(hol.X(1), hol.Y(2), 'gold', { at: 1, r: 8 }),
            say(640, 225, '$=x+1$ when $x\\ne1$', { col: 'gold2', at: 2 }),
            { t: 'mover', x: hol.sx(`-0.8+1.76*${go(0, 2.6, again(4))}`), y: hol.sy(`0.2+1.76*${go(0, 2.6, again(4))}`), r: 9, col: 'blue', at: 3 },
            { t: 'mover', x: hol.sx(`3-1.96*${go(0, 2.6, again(4))}`), y: hol.sy(`4-1.96*${go(0, 2.6, again(4))}`), r: 9, col: 'rose', at: 4 },
            say(hol.X(-1), hol.Y(1.45), 'from the left', { col: 'blue', at: 3 }), say(hol.X(2.5), hol.Y(2.6), 'from the right', { col: 'rose', at: 4 }),
            dash(hol.X(0), hol.Y(2), hol.X(1) - 9, hol.Y(2), 'lime', { at: 5 }), say(hol.X(0) - 14, hol.Y(2), 'limit $2$', { al: 'r', col: 'lime', at: 5 }),
            dot(hol.X(1), hol.Y(7), 'violet', { at: 6.5 }), say(hol.X(1) + 18, hol.Y(7), '$f(1)=7$', { col: 'violet', at: 6.5 }),
            say(480, 450, '$\\displaystyle\\lim_{x\\to1}f(x)=2$ still', { col: 'lime', px: 24, at: 8 }) ] },
        { k: 'draw', h: 'Three ways to have no limit',
          n: 'So how can a limit fail? One: the two sides disagree. This heads for minus one on the left, and plus one on the right. A jump. Two: it blows up. One over x squared climbs past any height you care to name. Three: it never settles. Sine of one over x swings up and down for ever, faster and faster, before it gets to nought.',
          items: [
            f1.ax({ at: 1 }), f2.ax({ at: 4 }), f3.ax({ at: 6 }),
            say(185, 134, '$|x|/x$', { al: 'c', col: 'gold', px: 24, at: 1 }), say(480, 134, '$1/x^2$', { al: 'c', col: 'gold', px: 24, at: 4.5 }), say(775, 134, '$\\sin(1/x)$', { al: 'c', col: 'gold', px: 24, at: 6.5 }),
            curve(f1, () => -1, -2, 0, { at: 1.3 }, 4), curve(f1, () => 1, 0, 2, { at: 1.6 }, 4), hole(f1.X(0), f1.Y(-1), 'gold', { at: 1.6 }), hole(f1.X(0), f1.Y(1), 'gold', { at: 1.6 }),
            { t: 'mover', x: f1.sx(`-1.8+1.7*${go(0, 2, again(3.2))}`), y: f1.Y(-1), r: 8, col: 'blue', at: 2 }, { t: 'mover', x: f1.sx(`1.8-1.7*${go(0, 2, again(3.2))}`), y: f1.Y(1), r: 8, col: 'rose', at: 2.5 },
            say(185, 480, '1. a jump', { al: 'c', px: 22, col: 'lime', at: 3 }),
            curve(f2, x => 1 / x / x, -2, -0.354, { at: 4 }), curve(f2, x => 1 / x / x, 0.354, 2, { at: 4 }),
            { t: 'mover', x: f2.sx(`2-1.64*${go(0, 2.4, again(3.4))}`), y: f2.sy(`1/(2-1.64*${go(0, 2.4, again(3.4))})^2`), r: 8, col: 'rose', at: 5 }, { t: 'mover', x: f2.sx(`-2+1.64*${go(0, 2.4, again(3.4))}`), y: f2.sy(`1/(2-1.64*${go(0, 2.4, again(3.4))})^2`), r: 8, col: 'blue', at: 5 },
            say(480, 480, '2. a blow-up', { al: 'c', px: 22, col: 'lime', at: 4.5 }),
            wild(f3, x => Math.sin(1 / x), 0.006, 0.64, { at: 7, dur: 3 }), { t: 'mover', x: f3.sx('0.6*exp(-0.42*t)'), y: f3.sy('sin(1/(0.6*exp(-0.42*t)))'), r: 8, col: 'rose', at: 7.6 },
            say(775, 480, '3. it never settles', { al: 'c', px: 22, col: 'lime', at: 6.5 }) ] },
        { k: 'q', q: '$\\displaystyle\\lim_{x\\to3}\\frac{|x-3|}{x^2-9}$ is', qn: 'Find the limit, as x goes to three, of the size of x minus three, over x squared minus nine.',
          o: ['$\\frac16$', '$-\\frac16$', '$0$', 'there is no limit'], c: 3, a: 'There is no limit: a jump',
          w: ['$x^2-9=(x-3)(x+3)$', 'Right of $3$: $\\frac{1}{x+3}\\to\\frac16$. Left of $3$: $|x-3|=-(x-3)$, so $-\\frac{1}{x+3}\\to-\\frac16$', 'The two sides disagree. A and B each saw one side; C took $0$ on top as the answer'],
          an: 'No limit. Factorise the bottom. Just right of three, the fraction goes to one sixth. Just left of it, the size flips the sign, and you get minus one sixth. The sides disagree, so it jumps.' },
      ] },

      { t: 'Nought over nought means keep going', sub: 'The laws, and how to cancel', s: [
        { k: 'eq', h: 'What you may do with limits', lines: ['\\lim\\,(f+g)=L+M', '\\lim\\,(fg)=LM', '\\lim\\,\\dfrac{f}{g}=\\dfrac{L}{M}\\qquad(M\\neq0)'], box: 2, at: [1, 1.5, 2],
          note: 'Only when $f\\to L$ and $g\\to M$ both exist. Polynomials, roots, $\\sin$, $\\cos$, $e^x$: just put the number in.', noteAt: 4,
          n: 'Most limits are easy, because of these laws. If f goes to L and g goes to M, then sums go to sums and products to products. Quotients work too, as long as M is not nought. That is the one that bites. So when putting the number in works, do that and go home.' },
        { k: 'draw', h: 'Two things shrinking: who is faster?',
          n: 'When top and bottom both shrink to nought, the laws go quiet. What matters is the ratio. Here is five x over x. Shrink x. Both bars collapse, but the top stays five times the bottom. So the limit is five. Now x squared over x. Shrink x again, and this time the top dies first. The limit is nought. Same form, different answers.',
          items: [
            { t: 'chart', x: 110, y: 212, w: 300, h: 218, vals: [5, 1], to: [0.5, 0.1], toAt: 3, labels: ['top: 5x', 'bottom: x'], cols: ['gold', 'blue'], max: 5.4, px: 19, dp: 1, at: 2 },
            { t: 'chart', x: 550, y: 212, w: 300, h: 218, vals: [1, 1], to: [0.04, 0.2], toAt: 7, labels: ['top: x²', 'bottom: x'], cols: ['rose', 'blue'], max: 1.15, px: 19, dp: 2, at: 6 },
            say(260, 148, '$\\dfrac{5x}{x}$', { al: 'c', px: 24, col: 'gold', at: 2 }), say(700, 148, '$\\dfrac{x^2}{x}$', { al: 'c', px: 24, col: 'rose', at: 6 }),
            say(260, 495, 'always 5 to 1: limit $5$', { al: 'c', px: 22, col: 'lime', at: 5 }), say(700, 495, 'the top dies first: limit $0$', { al: 'c', px: 22, col: 'lime', at: 8 }) ] },
        { k: 'calc', h: 'The one the computer got wrong', q: 'Find $\\displaystyle\\lim_{x\\to0}\\frac{\\sqrt{x+9}-3}{x}$.', qn: 'Find the limit, as x goes to nought, of root x plus nine, minus three, over x.',
          fig: [fig1.ax({}), say(925, fig1.Y(0) + 20, '$x$', { col: 'dim', al: 'r' }), say(fig1.X(0) + 12, 138, '$y$', { col: 'dim' }), curve(fig1, c1, -9, -0.3, {}), curve(fig1, c1, 0.3, 9, {}), hole(fig1.X(0), fig1.Y(1 / 6), 'gold'), say(fig1.X(0) + 14, fig1.Y(1 / 6) - 24, 'how high is it?', { col: 'gold2', px: 18 }), dot(fig1.X(0), fig1.Y(1 / 6), 'lime', { step: 3 }), say(fig1.X(0) - 16, fig1.Y(1 / 6) + 26, '$\\frac16$', { al: 'r', col: 'lime', px: 26, step: 3 })],
          steps: [
            { s: '$\\dfrac{\\sqrt{x+9}-3}{x}\\cdot\\dfrac{\\sqrt{x+9}+3}{\\sqrt{x+9}+3}$', why: 'the root hides the factor $x$; its partner brings it out', n: 'Nothing to factorise, so multiply top and bottom by the same root, plus three.' },
            { s: '$=\\dfrac{(x+9)-9}{x(\\sqrt{x+9}+3)}=\\dfrac{x}{x(\\sqrt{x+9}+3)}$', why: 'a difference of two squares', n: 'The top is a difference of two squares. The root goes, the nines go, and only x is left.' },
            { s: '$=\\dfrac{1}{\\sqrt{x+9}+3}\\quad(x\\ne0)$', why: '$x$ comes near $0$ but never equals it', n: 'Cancel the x. That is allowed because x never actually is nought. Say so in your answer.' },
            { s: '$\\to\\dfrac{1}{3+3}=\\dfrac16$', why: 'the bottom no longer goes to $0$', n: 'Now put nought in. One over three plus three. One sixth, exactly, and no computer was needed.' } ] },
        { k: 'tip', warn: true, h: 'What $\\frac00$ is telling you', wrong: '"It gives $\\frac00$, so the limit does not exist."', strikeAt: 1,
          p: '$\\frac00$ is not an answer. It means: rewrite it. Factorise, multiply by the partner of a root, or put fractions over one bottom. Then try again.',
          n: "It's tempting to write: nought over nought, so no limit. We just found one. Nought over nought is a note saying, not finished yet. Factorise, or use the partner of a root, and try again." },
        { k: 'q', q: '$\\displaystyle\\lim_{x\\to4}\\frac{x-4}{\\sqrt x-2}$ equals', qn: 'Find the limit, as x goes to four, of x minus four, over root x minus two.',
          o: ['$0$', '$\\frac14$', '$4$', 'there is no limit'], c: 2, a: '$4$',
          w: ['$x-4=(\\sqrt x-2)(\\sqrt x+2)$', 'Cancel: $\\sqrt x+2\\to4$', 'B is the same thing upside down. A looked only at the top; D stopped at $\\frac00$'],
          an: 'Four. You can factorise the top, if you see x as root x squared: root x minus two, times root x plus two. Cancel, and root x plus two goes to four. A quarter is the same working upside down.' },
      ] },

      { t: 'Trap it', sub: 'The squeeze, and the limit behind all of trigonometry', s: [
        { k: 'draw', h: 'Closing jaws',
          n: 'x squared times sine of one over x. The sine has no limit, so the product law is no use. But sine never leaves the gap between minus one and one. So this whole thing is caught: below x squared, and above minus x squared. Now slide in towards nought. The jaws close, and it has nowhere else to go. The limit is nought. That is the squeeze theorem.',
          items: [
            sq.ax({ at: 0 }), say(845, sq.Y(0) + 20, '$x$', { col: 'dim', at: 0 }), say(sq.X(0) + 14, 108, '$y$', { col: 'dim', at: 0 }),
            wild(sq, x => x * x * Math.sin(1 / x), 0.012, 0.5, { at: 0.3, dur: 2.4 }), Object.assign(wild(sq, x => x * x * Math.sin(1 / x), 0.012, 0.5, { at: 0.3, dur: 2.4 }), { pts: wild(sq, x => -x * x * Math.sin(1 / x), 0.012, 0.5).pts.map(p => [2 * sq.X(0) - p[0], p[1]]) }),
            curve(sq, x => x * x, -0.5, 0.5, { at: 3, col: 'blue', w: 3 }), curve(sq, x => -x * x, -0.5, 0.5, { at: 3.5, col: 'rose', w: 3 }),
            say(sq.X(-0.34), sq.Y(0.19), '$x^2$', { col: 'blue', px: 24, at: 3 }), say(sq.X(-0.34), sq.Y(-0.19), '$-x^2$', { col: 'rose', px: 24, at: 3.5 }),
            say(sq.X(0.03), sq.Y(-0.19), '$-x^2\\le x^2\\sin\\frac1x\\le x^2$', { px: 23, at: 3.8 }),
            { t: 'mover', x: sq.sx(`0.5*exp(-0.5*${again(6.5)})`), y: sq.sy(`0.25*exp(-${again(6.5)})`), r: 7, col: 'blue', at: 4 }, { t: 'mover', x: sq.sx(`0.5*exp(-0.5*${again(6.5)})`), y: sq.sy(`-0.25*exp(-${again(6.5)})`), r: 7, col: 'rose', at: 4 },
            seg(sq.sx(`0.5*exp(-0.5*${again(6.5)})`), sq.sy(`0.25*exp(-${again(6.5)})`), sq.sx(`0.5*exp(-0.5*${again(6.5)})`), sq.sy(`-0.25*exp(-${again(6.5)})`), 'lime', { at: 4, w: 3 }),
            dot(sq.X(0), sq.Y(0), 'lime', { at: 6, r: 8 }), say(sq.X(0) - 14, sq.Y(0.045), 'limit $0$', { al: 'r', col: 'lime', px: 22, at: 6 }) ] },
        { k: 'draw', h: 'Three areas, one inside the next',
          n: 'The best squeeze of all is sine x over x, at nought. Draw a circle of radius one, and an angle x, in radians. This triangle has area half sine x. The slice of circle round it is bigger: half x. And this tall triangle is bigger still: half tan x. So sine x is less than x, and x is less than tan x. All from one picture.',
          items: [
            { t: 'path', pts: arc(R, 0, 1.06), col: 'dim', w: 2.4, at: 1 }, { t: 'line', x1: OX, y1: OY, x2: OX + R + 30, y2: OY, col: 'dim', at: 1 }, { t: 'line', x1: OX, y1: OY, x2: Cx, y2: Cy, col: 'ink', at: 1.4 }, { t: 'angle', x: OX, y: OY, r: 54, a0: 0, a1: TH, col: 'gold2', at: 1.6 }, say(OX + 66, OY - 24, '$x$', { col: 'gold2', px: 23, at: 1.6 }), say(OX + R / 2, OY + 24, '$1$', { al: 'c', at: 1.2 }),
            { t: 'path', pts: [[OX, OY], [OX + R, OY], [OX + R, Ty]], close: true, fill: 'rgba(246,165,138,.20)', col: 'rose', w: 2.6, at: 4 },
            { t: 'path', pts: [[OX, OY]].concat(arc(R, 0, TH)), close: true, fill: 'rgba(232,189,98,.28)', col: 'gold', w: 2.8, at: 3 },
            { t: 'path', pts: [[OX, OY], [OX + R, OY], [Cx, Cy]], close: true, fill: 'rgba(140,200,255,.38)', col: 'blue', w: 2.8, at: 2 },
            say(560, 190, 'small triangle: $\\frac12\\sin x$', { px: 23, col: 'blue', at: 2 }), say(560, 255, 'slice of circle: $\\frac12x$', { px: 23, col: 'gold', at: 3 }), say(560, 320, 'tall triangle: $\\frac12\\tan x$', { px: 23, col: 'rose', at: 4 }),
            say(560, 415, '$\\sin x<x<\\tan x$', { px: 28, col: 'lime', at: 5 }), { t: 'hl', x: 542, y: 385, w: 330, h: 60, at: 5.5 } ] },
        { k: 'eq', h: 'The key limit', lines: ['\\sin x<x<\\dfrac{\\sin x}{\\cos x}', '\\cos x<\\dfrac{\\sin x}{x}<1', '\\lim_{x\\to0}\\dfrac{\\sin x}{x}=1'], box: 2, at: [0, 0.6, 2],
          note: 'In radians. In degrees it would be $\\frac{\\pi}{180}$, and every formula in calculus would carry it.', noteAt: 3,
          n: 'Divide through by sine x and turn everything over. Now sine x over x is trapped, between cos x and one. As x goes to nought, cos x goes to one, so the trap shuts at one. In degrees it would shut at pi over one eighty instead, which is why calculus is done in radians.' },
        { k: 'calc', h: 'Hunting for the key limit', q: 'Find $\\displaystyle\\lim_{x\\to0}\\frac{1-\\cos3x}{x\\tan x}$.', qn: 'Find the limit, as x goes to nought, of one minus cos three x, over x tan x.',
          steps: [
            { s: '$1-\\cos3x=2\\sin^2\\!\\frac{3x}{2}$', why: 'from $\\cos2\\theta=1-2\\sin^2\\theta$ with $\\theta=\\frac{3x}{2}$', n: 'We want sines, not a cosine. The double angle formula says one minus cos three x is two sine squared of three x over two.' },
            { s: '$=2\\left(\\dfrac{\\sin\\frac{3x}2}{x}\\right)^{\\!2}\\cdot\\dfrac{x}{\\tan x}$', why: 'share out the $x$ so that each piece is a known one', n: 'Now share the x out. One x goes under each sine, and to make that fair, an x goes on top of the tan.' },
            { s: '$\\dfrac{\\sin\\frac{3x}2}{x}=\\dfrac32\\cdot\\dfrac{\\sin\\frac{3x}2}{\\frac{3x}2}\\to\\dfrac32,\\qquad\\dfrac{x}{\\tan x}\\to1$', why: 'the bottom must match what is inside the sine', n: 'The bottom has to match what is inside the sine, so pull out three over two. That piece goes to three over two. And x over tan x goes to one.' },
            { s: '$2\\cdot\\left(\\dfrac32\\right)^{\\!2}\\cdot1=\\dfrac92$', why: 'the product law, now that every limit exists', n: 'Two, times nine quarters, times one. Nine over two.' } ] },
        { k: 'q', q: '$\\displaystyle\\lim_{x\\to0}x\\sin\\frac1x$ equals', qn: 'Find the limit, as x goes to nought, of x times sine of one over x.',
          o: ['$1$', '$0$', 'there is no limit', '$\\infty$'], c: 1, a: '$0$',
          w: ['$-|x|\\le x\\sin\\frac1x\\le|x|$, and both ends go to $0$', 'A is the key limit in the wrong place: $\\frac1x$ goes to infinity here, not to $0$', 'C is true of $\\sin\\frac1x$ alone; the $x$ in front flattens it'],
          an: 'Nought. The sine is at most one in size, so the whole thing is at most the size of x, and that closes. If you said one, you spotted the key limit, but it needs the inside of the sine to go to nought. Here it goes to infinity.' },
      ] },

      { t: 'Off to infinity', sub: 'Levels, lost signs and a race', s: [
        { k: 'draw', h: 'One formula, two levels',
          n: 'Now let x itself run away. Here is root four x squared plus one, over x. Far to the right, the plus one hardly counts, and the curve levels off at two. Far to the left, it levels off at minus two. Where did the minus come from? Root x squared is not x. It is the size of x. And when x is negative, the size is minus x.',
          items: [
            inf.ax({ at: 0 }), say(866, inf.Y(0) + 22, '$x$', { col: 'dim', at: 0 }), say(inf.X(0) - 14, 110, '$y$', { col: 'dim', al: 'r', at: 0 }),
            say(570, 145, '$y=\\dfrac{\\sqrt{4x^2+1}}{x}$', { col: 'gold', px: 25, at: 1 }),
            curve(inf, root2, 0.22, 8, { at: 1 }), curve(inf, root2, -8, -0.22, { at: 1.3 }),
            dash(inf.X(-8), inf.Y(2), inf.X(8), inf.Y(2), 'lime', { at: 2.5 }), dash(inf.X(-8), inf.Y(-2), inf.X(8), inf.Y(-2), 'lime', { at: 3.5 }),
            { t: 'mover', x: inf.sx(`0.25+7.6*${go(0, 3.4, again(5))}`), y: inf.sy(`sqrt(4*(0.25+7.6*${go(0, 3.4, again(5))})^2+1)/(0.25+7.6*${go(0, 3.4, again(5))})`), r: 9, col: 'rose', at: 2 },
            { t: 'mover', x: inf.sx(`-0.25-7.6*${go(0, 3.4, again(5))}`), y: inf.sy(`-sqrt(4*(0.25+7.6*${go(0, 3.4, again(5))})^2+1)/(0.25+7.6*${go(0, 3.4, again(5))})`), r: 9, col: 'blue', at: 3 },
            say(inf.X(4), inf.Y(1.4), 'level $2$', { col: 'lime', px: 21, al: 'c', at: 2.6 }), say(inf.X(-4), inf.Y(-1.4), 'level $-2$', { col: 'lime', px: 21, al: 'c', at: 3.6 }),
            say(inf.X(-4.2), inf.Y(3.6), '$\\sqrt{x^2}=|x|$', { px: 27, al: 'c', at: 5.5 }), say(inf.X(-4.2), inf.Y(2.6), '$=-x$ when $x<0$', { px: 21, al: 'c', col: 'rose', at: 7 }) ] },
        { k: 'draw', h: 'The race to infinity',
          n: 'If top and bottom both run to infinity, ask who runs faster. Take x to the fifth, against two to the x. At ten, the power is nearly a hundred times ahead. At fifteen, twenty three times. At twenty, three times. By twenty five it has lost, and at thirty it is nowhere. Exponentials beat every power, and every power beats the log.',
          items: [
            { t: 'chart', x: 120, y: 160, w: 700, h: 290, vals: [97.7, 0, 0, 0, 0], to: [97.7, 23.2, 3.05, 0.29, 0.02], toAt: 3, labels: ['x = 10', 'x = 15', 'x = 20', 'x = 25', 'x = 30'], cols: ['gold', 'gold', 'gold', 'rose', 'rose'], max: 105, px: 20, dp: 1, at: 2, show: false },
            say(560, 145, 'height: $\\dfrac{x^5}{2^x}$', { px: 25, col: 'gold', at: 1 }),
            say(190, 150, '$98$', { al: 'c', px: 21, at: 2.4 }), say(330, 365, '$23$', { al: 'c', px: 21, at: 3.6 }), say(470, 418, '$3.1$', { al: 'c', px: 21, at: 4.2 }), say(610, 428, '$0.29$', { al: 'c', px: 21, col: 'rose', at: 5.2 }), say(750, 428, '$0.02$', { al: 'c', px: 21, col: 'rose', at: 5.6 }),
            say(480, 508, '$\\ln x\\;\\ll\\;x^p\\;\\ll\\;b^x\\qquad(p>0,\\ b>1)$', { al: 'c', px: 24, col: 'lime', at: 6 }) ] },
        { k: 'calc', h: 'The answer is not nought', q: 'Find $\\displaystyle\\lim_{x\\to-\\infty}\\left(\\sqrt{x^2+6x}+x\\right)$.', qn: 'Find the limit, as x goes to minus infinity, of root of x squared plus six x, then plus x.',
          fig: [fig3.ax({}), say(fig3.X(-25), fig3.Y(0) - 18, '$x$', { col: 'dim' }), say(fig3.X(0) + 12, 150, '$y$', { col: 'dim' }), curve(fig3, c3, -26, -6, { w: 3.4 }, 300), dot(fig3.X(-6), fig3.Y(-6), 'gold', { r: 5 }), say(fig3.X(-6) - 14, fig3.Y(-6), '$(-6,-6)$', { al: 'r', px: 18 }), dash(fig3.X(-26), fig3.Y(-3), fig3.X(0), fig3.Y(-3), 'lime', { step: 3 }), say(fig3.X(-3), fig3.Y(-3) - 22, '$-3$', { al: 'c', col: 'lime', px: 24, step: 3 })],
          steps: [
            { s: 'form $\\infty-\\infty$: multiply by $\\dfrac{\\sqrt{x^2+6x}-x}{\\sqrt{x^2+6x}-x}$', why: '$x$ is negative, so this is a huge plus and a huge minus', n: 'A huge positive plus a huge negative. That could be anything. Use the partner again, with a minus.' },
            { s: '$=\\dfrac{x^2+6x-x^2}{\\sqrt{x^2+6x}-x}=\\dfrac{6x}{\\sqrt{x^2+6x}-x}$', why: 'the two $x^2$ cancel', n: 'The x squareds cancel, leaving six x on top.' },
            { s: '$\\sqrt{x^2+6x}=-x\\sqrt{1+\\tfrac6x}$', why: '$\\sqrt{x^2}=|x|=-x$, because $x<0$', n: 'Pull x squared out of the root. It comes out as minus x, because x is negative. Here is where most people lose the mark.' },
            { s: '$=\\dfrac{6x}{-x\\left(\\sqrt{1+\\frac6x}+1\\right)}\\to\\dfrac{6}{-2}=-3$', why: '$\\frac6x\\to0$', n: 'Cancel the x. Six, over minus two. So it goes to minus three: not nought, and not plus three.' } ] },
      ] },

      { t: 'Making it exact', sub: 'The epsilon and delta game', s: [
        { k: 'draw', h: 'You name the band, I name the strip',
          n: 'What does near actually mean? Make it a game. Here is x squared, near two. The target is four. You name a tolerance, epsilon: a band around four. I answer with delta: a strip around two. I win if the curve stays in the band all the way across my strip. So you squeeze the band. I narrow the strip, and win again. If I can always answer you, the limit is four.',
          items: [
            game.ax({ at: 2 }), say(800, game.Y(1) + 4, '$x$', { col: 'dim', at: 2 }), say(128, 108, '$y$', { col: 'dim', al: 'r', at: 2 }),
            curve(game, x => x * x, 1, 2.645, { at: 2 }), say(game.X(2.55) + 20, game.Y(6.5), '$y=x^2$', { col: 'gold', px: 23, at: 2.3 }),
            dot(game.X(2), game.Y(4), 'lime', { at: 3 }), say(128, game.Y(4), '$4$', { al: 'r', px: 22, col: 'lime', at: 3 }), say(game.X(2), 522, '$2$', { al: 'c', px: 22, col: 'lime', at: 2.6 }),
            // they stand still until the band is squeezed, then the moving ones take over
            ...[1.6, -1.6].map(e => seg(140, game.Y(4 + e), 780, game.Y(4 + e), 'violet', { at: 4, until: 7, w: 3 })), ...['+', '-'].map(q => seg(140, game.sy(`4${q}${E}`), 780, game.sy(`4${q}${E}`), 'violet', { at: 7, dur: 0.01, w: 3 })),
            ...[0.32, -0.32].map(d => seg(game.X(2 + d), game.Y(1), game.X(2 + d), game.Y(7), 'green', { at: 5, until: 8, w: 3 })), ...['+', '-'].map(q => seg(game.sx(`2${q}${D}`), game.Y(1), game.sx(`2${q}${D}`), game.Y(7), 'green', { at: 8, dur: 0.01, w: 3 })),
            say(128, game.Y(1), '$1$', { al: 'r', col: 'dim', at: 2 }), say(142, 522, '$1$', { al: 'c', col: 'dim', at: 2 }), say(780, 522, '$3$', { al: 'c', col: 'dim', at: 2 }),
            say(796, game.Y(4), 'band: $4\\pm\\varepsilon$', { col: 'violet', px: 20, at: 4 }), say(game.X(2) + 60, 522, 'strip: $2\\pm\\delta$', { col: 'green', px: 20, at: 5 }) ] },
        { k: 'eq', h: 'A winning answer for $x^2$', lines: ['|x^2-4|=|x-2|\\,|x+2|', '|x-2|<1\\;\\Rightarrow\\;|x+2|<5', '\\delta=\\min\\left(1,\\tfrac{\\varepsilon}{5}\\right)', '0<|x-2|<\\delta\\;\\Rightarrow\\;|x^2-4|<5\\cdot\\tfrac{\\varepsilon}{5}=\\varepsilon'], box: 2, at: [1, 2, 4, 5],
          note: '$\\delta$ may depend on $\\varepsilon$ and on the point, never on $x$.', noteAt: 6,
          n: 'How did I know what to answer? The miss factorises: x minus two, times x plus two. Promise to stay within one of two, and x is under three, so x plus two is under five. So the miss is at most five times delta. Choose delta to be epsilon over five, or one if that is smaller. Then the miss is under epsilon, every time. That is the proof. Delta is chosen first, so it can never contain x.' },
        { k: 'q', q: '$\\displaystyle\\lim_{x\\to2}(5x-3)=7$. For $\\varepsilon=0.1$, what is the largest $\\delta$ that works?', qn: 'Five x minus three goes to seven, as x goes to two. For epsilon of zero point one, what is the largest delta that works?',
          o: ['$0.5$', '$0.1$', '$0.02$', '$0.01$'], c: 2, a: '$\\delta=0.02$',
          w: ['$|5x-3-7|=5|x-2|<0.1$ when $|x-2|<0.02$', 'A multiplied by the slope. B forgot the slope', 'D does work, but it is not the largest: any smaller $\\delta$ also wins'],
          an: 'Zero point zero two. The miss is five times the distance from two, so divide the tolerance by five. Zero point five multiplied instead. Zero point zero one does win the game, but it is stricter than it has to be.' },
        { k: 'tip', more: true, h: 'A limit at just one point', p: 'Let $f(x)=x$ when $x$ is rational and $0$ when it is not. Near $0$: $|f(x)|\\le|x|$, so $f(x)\\to0$. Anywhere else, $f$ keeps hopping between $a$ and $0$: no limit. Nobody can draw it. The definition handles it in one line.',
          n: 'Here is why the game is worth it. Let f of x be x when x is rational, and nought when it is not. Nobody can draw that. But near nought it is never bigger than x, so it is squeezed to nought. At every other point it hops between two heights for ever. It has a limit at exactly one place.' },
      ] },

      { t: 'Put it all together', sub: 'An exam question, then the whole topic on one board', s: [
        { k: 'xq', ctx: 'Let $g(x)=\\dfrac{x^2+cx-6}{x-2}$ for $x\\ne2$, where $c$ is a constant. The limit $\\displaystyle\\lim_{x\\to2}g(x)$ exists and is finite.',
          ctxn: 'Let g of x be x squared, plus c x, minus six, all over x minus two. Its limit at two exists, and is finite.',
          parts: [
            { q: 'Show that $c=1$.', qn: 'Show that c is one.', m: 2, a: ['M1 The bottom goes to $0$, so the top must too, or $g$ would blow up', 'A1 $4+2c-6=0$, so $c=1$'], an: 'The bottom goes to nought. If the top went to anything else, g would blow up. So four plus two c minus six is nought, and c is one.' },
            { q: 'Find the limit.', m: 2, a: ['M1 $g(x)=\\dfrac{(x-2)(x+3)}{x-2}=x+3$ for $x\\ne2$', 'A1 The limit is $5$'], w: 'Write "for $x\\ne2$". Without it the cancelling is not justified.', an: 'Factorise and cancel, and write that x is not two. What is left is x plus three, which goes to five.' },
            { q: 'Find $\\displaystyle\\lim_{x\\to2}\\frac{\\sin(x^2+x-6)}{x-2}$.', qn: 'Find the limit, at two, of sine of, x squared plus x minus six, over x minus two.', m: 2, a: ['M1 $\\dfrac{\\sin(x^2+x-6)}{x^2+x-6}\\cdot g(x)$', 'A1 $1\\cdot5=5$'], an: 'The inside of the sine goes to nought, so this is the key limit in disguise. Put the inside underneath, and multiply back by g. One times five is five.' },
            { q: 'Prove your answer to (b) with $\\varepsilon$ and $\\delta$.', qn: 'Prove part b with epsilon and delta.', m: 2, a: ['M1 Given $\\varepsilon>0$, take $\\delta=\\varepsilon$', 'A1 If $0<|x-2|<\\delta$ then $|g(x)-5|=|x+3-5|=|x-2|<\\varepsilon$'], an: 'Take delta equal to epsilon. Then the miss is the size of x minus two, which is under delta, and so under epsilon.' } ] },
        { k: 'sum', h: 'The whole topic', at: [0, 1, 3, 4, 5],
          p: ['A limit is where $f$ is heading, from both sides; $f(a)$ plays no part', '$\\frac00$: factorise, or multiply by the partner, then cancel for $x\\ne a$', 'Trap what wobbles. Key limit: $\\dfrac{\\sin x}{x}\\to1$ in radians', 'At infinity the biggest term decides, and $\\sqrt{x^2}=|x|$', 'Given any $\\varepsilon$, find a $\\delta$'],
          n: 'A limit is where a function is heading, and it never asks about the point itself. Nought over nought means rewrite, then cancel. And check both sides. If it wobbles, trap it. At infinity, the biggest term decides, and watch the sign of that root. And if anyone doubts you, let them name an epsilon, and hand them a delta.' },
      ] },
    ],
  });
})();
