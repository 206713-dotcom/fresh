// Calculus 1, topic 7: The real numbers behind the calculus. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the sequence or function gold, the limit or supremum lime, too small blue, too big rose, the thing being tried violet.
(function () {
  const r1 = v => Math.round(v * 10) / 10, list = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  // a plot box: numbers to pixels (X, Y), and expressions in t to pixels (sx, sy)
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { kx, ky, X: v => r1(x + (v - xr[0]) * kx), Y: v => r1(y + h - (v - yr[0]) * ky), sx: e => `(${x}+${kx.toFixed(4)}*((${e})-(${xr[0]})))`, sy: e => `(${y + h}-${ky.toFixed(4)}*((${e})-(${yr[0]})))`, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const curve = (b, f, a, c, o, n) => Object.assign({ t: 'path', pts: list((n || 120) + 1, i => { const x = a + (c - a) * i / (n || 120); return [b.X(x), b.Y(f(x))]; }), col: 'gold', w: 3.4 }, o);
  const ln = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, o) => ln(x1, y1, x2, y2, col, Object.assign({ w: 1.8, dash: [7, 6] }, o));
  const say = (x, y, s, o) => Object.assign({ t: 'text', x: r1(x), y: r1(y), s, px: 20 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  const hole = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 8, fill: 'bg1', col, w: 2.6 }, o);
  const mv = (x, y, col, o) => Object.assign({ t: 'mover', x, y, r: 8, col, dur: 0.01 }, o);
  // a smooth 0 to 1 between a and a + d seconds; `again` starts over every p seconds
  const go = (a, d, v) => { const u = `((${v || 't'}-${a})/${d})`, s = `((abs(${u})-abs(${u}-1)+1)/2)`; return `(${s}^2*(3-2*${s}))`; };
  const again = p => `(t-${p}*floor(t/${p}))`;

  // rectangles of area 2, getting squarer: 1, 3/2, 17/12, 577/408 wide
  const RX = 110, RY = 505, RS = 190, W4 = [1, 1.5, 17 / 12, 577 / 408];
  const rect2 = (w, o) => { const x = `(${RX}+${RS}*${w})`, y = `(${RY}-${2 * RS}/${w})`, q = Object.assign({ w: 3.6, dur: 0.01 }, o); return [ln(RX, RY, x, RY, 'gold', q), ln(RX, y, x, y, 'gold', q), ln(RX, RY, RX, y, 'gold', q), ln(x, RY, x, y, 'gold', q)]; };
  // the best fractions round root 2 (1, 3/2, 7/5, 17/12, 41/29 …): each one's distance from it, worked out exactly enough
  const pell = []; for (let p = 1, q = 1, i = 0; i < 24; i++) { pell.push((p * p - 2 * q * q > 0 ? 1 : -1) / (q * (p + q * Math.SQRT2))); [p, q] = [p + 2 * q, p + q]; }
  const more = []; for (let q = 3; q <= 4e7; q = Math.ceil(q * 1.1)) { const p = Math.round(q * Math.SQRT2), e = Number(BigInt(p) * BigInt(p) - 2n * BigInt(q) * BigInt(q)) / (q * (p + q * Math.SQRT2)); if (!pell.some(x => Math.abs(x - e) < 1e-9 * Math.abs(x))) more.push(e); }
  const near = e => `(480${e < 0 ? '-' : '+'}exp(0.45*t-${(-Math.log(760 * Math.abs(e))).toFixed(5)}))`.replace('--', '+');
  const nl = box(585, 300, 330, 10, [1.406, 1.508], [0, 1]);   // the line between root 2 and 3/2
  const wall = box(90, 330, 780, 10, [-0.08, 1.55], [0, 1]), WALLS = [['1.5', 2, 4], [`(1.5-0.5*${go(0.2, 2.6)})`, 4, 6], [`(1-0.1*${go(0.2, 1.2)})`, 6, 7], [`(0.9+0.1*${go(0.2, 1)})`, 7, undefined]];
  const zig = box(585, 150, 330, 300, [0, 9], [-1.15, 1.15]);
  // a climbing sequence under its supremum L = 3
  const mono = box(110, 120, 735, 370, [0, 24], [0, 3.5]), sq = n => 3 - 2.3 * Math.pow(0.82, n), EPS = `(0.2+0.7*exp(-0.35*t))`, NE = `ceil(ln(${EPS}/2.3)/${Math.log(0.82).toFixed(5)}+0.0001)`;
  const cob = box(590, 130, 320, 330, [0, 2.6], [0, 2.6]), cw = []; for (let x = 1, i = 0; i < 6; i++) { const y = Math.sqrt(2 + x); cw.push([x, y], [y, y]); x = y; }
  const cob6 = box(590, 150, 320, 310, [0, 3.8], [0, 3.8]);
  const bank = [1, 2, 4, 12, 365].map(n => Math.pow(1 + 1 / n, n)), BY = 470, BK = 112;
  const o1 = box(70, 130, 240, 290, [0, 1.2], [0, 1.25]), o2 = box(375, 130, 240, 290, [0, 1.2], [0, 7]), o3 = box(680, 130, 220, 290, [0, 5], [0, 5]);
  // two equally high tops, and points that hop between them while their heights close in on L
  const two = x => 3 - 0.35 * (x - 1.2) ** 2 * (x - 3.8) ** 2, tw = box(90, 120, 780, 270, [0, 5], [0, 3.35]), HOP = list(16, i => { const d = 0.62 / Math.pow(1.32, i); return i % 2 ? 3.8 + d : 1.2 - d * (i % 4 ? -1 : 1); });
  const CAGE = [[0.5, 4.5], [0.5, 2.5], [0.5, 1.5], [1, 1.5], [1, 1.25]];
  const win = box(90, 120, 620, 380, [0, 3.6], [0, 12.6]), D = 0.23;
  const frame = (b, x, f, d, e, o) => { const a = b.sx(`${x}-${d}`), c = b.sx(`${x}+${d}`), lo = b.sy(`${f}-${e}`), hi = b.sy(`${f}+${e}`), q = Object.assign({ w: 3, dur: 0.01 }, o); return [ln(a, lo, c, lo, q.col, q), ln(a, hi, c, hi, q.col, q), ln(a, lo, a, hi, q.col, q), ln(c, lo, c, hi, q.col, q)]; };
  const S1 = `(0.25+1.75*${go(0.1, 4.5)})`, S2 = `(2+1.3*${go(0.1, 4)})`;
  const par = box(600, 130, 300, 340, [0, 3.7], [0, 12.6]);
  const rt = box(80, 130, 370, 330, [0, 4], [0, 2.3]), hy = box(545, 130, 370, 330, [0, 2], [0, 8.5]), SR = `(4*${go(0.3, 6, again(8))})`, SH = `(1.8-1.66*${go(0.1, 3.5, again(9))})`;
  const ar = box(90, 130, 780, 350, [0, 8], [0, 4.6]), hf = x => 2.5 + 0.95 * Math.sin(0.95 * x) + 0.12 * x, NS = 16, strips = list(NS, i => { const a = i / 2, L = list(21, j => hf(a + j / 40)); return [a, Math.min(...L), Math.max(...L)]; });

  BVL.add('calc1-t7', {
    title: 'The real numbers behind the calculus',
    intro: 'A perfect piece of algebra proves that 1, 2, 4, 8, 16, … shrinks to nothing. This lesson finds the missing sentence, the one line about numbers it comes from, and the theorems of calculus that stand on it.',
    chapters: [
      { t: 'A perfect proof of nonsense', sub: 'What went wrong?', s: [
        { k: 'draw', h: 'Where does it end up?',
          n: "Start at one, and keep doubling. One, two, four, eight, sixteen. Now watch me prove where that ends up. Call the limit L. Each number is twice the one before. So in the limit, L is twice L. Take L off both sides, and L is nought. The algebra is right, and the answer is ridiculous. One sentence is missing.",
          items: [
            { t: 'chart', x: 70, y: 130, w: 400, h: 350, vals: [1, 2, 4, 8, 16], labels: ['', '', '', '', ''], col: 'gold', px: 22, at: 1, dur: 3.2 },
            { t: 'arrow', x1: 480, y1: 200, x2: 510, y2: 115, col: 'gold2', at: 1.8 }, say(270, 510, 'doubling for ever', { al: 'c', col: 'dim', at: 1 }),
            say(570, 150, '$x_n\\to L$', { px: 30, at: 3 }), say(570, 225, '$x_{n+1}=2x_n$', { px: 30, at: 4 }), say(570, 300, '$L=2L$', { px: 30, at: 5 }), say(570, 375, '$L=0$', { px: 34, col: 'rose', at: 6 }),
            { t: 'strike', x1: 560, y1: 392, x2: 672, y2: 356, at: 7.5 }, say(570, 465, 'one sentence is missing', { px: 24, col: 'lime', at: 8 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3],
          p: ['Say what the real numbers have that fractions lack', 'Find a least upper bound, and prove it is least', 'Prove a limit exists, then work it out', 'Say why a closed interval gives a highest point, and one delta for everywhere'],
          n: "First we find a hole in the number line. Then we plug it. The plug tells you when a limit really exists. And it pays for two promises calculus has been making behind your back." },
      ] },

      { t: 'A hole in the line', sub: 'What fractions cannot reach', s: [
        { k: 'draw', h: 'Make the rectangle square',
          n: "Here is the Babylonian recipe for root two. Start with a rectangle of area two. One wide, and two tall. Too thin. Average those sides, and make that the width: one and a half. The height drops, to keep the area at two. Average again: seventeen twelfths. And again: five hundred and seventy seven over four hundred and eight. It looks square. Its side is root two, right to five decimals.",
          items: [
            ...rect2('1', { at: 1, until: 4 }), ...rect2(`(1+0.5*${go(0.2, 1.8)})`, { at: 4, until: 6 }), ...rect2(`(1.5-${(1.5 - 17 / 12).toFixed(6)}*${go(0.1, 1.2)})`, { at: 6, until: 7 }), ...rect2(`(${(17 / 12).toFixed(6)}-${(17 / 12 - 577 / 408).toFixed(6)}*${go(0.1, 1)})`, { at: 7 }),
            say(RX + 95, RY - 130, 'area $2$', { al: 'c', px: 24, col: 'dim', at: 1 }),
            say(480, 128, 'width $=$ average of the sides', { at: 4, col: 'dim' }), say(480, 192, '$x_{n+1}=\\frac12\\left(x_n+\\dfrac{2}{x_n}\\right)$', { px: 26, at: 4.5 }),
            say(480, 275, '$1$', { px: 25, at: 2 }), say(480, 325, '$\\frac32=1.5$', { px: 25, at: 4.5 }), say(480, 378, '$\\frac{17}{12}=1.41667$', { px: 25, at: 6 }), say(480, 431, '$\\frac{577}{408}=1.414216$', { px: 25, at: 7 }), say(480, 490, '$\\sqrt2=1.414214$', { px: 27, col: 'lime', at: 9 }) ] },
        { k: 'draw', h: 'Zoom in on the spot', dur: 1,
          n: "But look what we've been building. A fraction, every time. And root two is not a fraction. So zoom in on the spot where it should be. Blue fractions are a little too small, and rose ones a little too big. They slide away, and new ones turn up in the middle. Ten times closer, a hundred, a thousand. It never changes. Fractions crowd in, and at the very spot, there is none.",
          items: [
            ln(40, 320, 920, 320, 'dim', { at: 0, w: 2 }), say(480, 478, '$x^2=2$ should be here', { al: 'c', px: 24, col: 'lime', at: 2 }), { t: 'arrow', x1: 480, y1: 452, x2: 480, y2: 346, col: 'lime', at: 2 },
            ...more.map(e => mv(near(e), 320, e > 0 ? 'rgba(246,165,138,.55)' : 'rgba(140,200,255,.55)', { r: 4.5, at: 3 })),
            ...pell.map(e => mv(near(e), 320, e > 0 ? 'rose' : 'blue', { r: 8, at: 3 })),
            say(480 + 760 * pell[1], 280, '$\\frac32$', { al: 'c', px: 24, col: 'rose', at: 1, until: 3 }), say(480 + 760 * pell[0], 280, '$1$', { al: 'c', px: 24, col: 'blue', at: 1, until: 3 }), dot(r1(480 + 760 * pell[1]), 320, 'rose', { at: 1, until: 3 }), dot(r1(480 + 760 * pell[0]), 320, 'blue', { at: 1, until: 3 }),
            hole(480, 320, 'lime', { r: 11, at: 2 }), say(210, 170, 'fractions with $x^2<2$', { al: 'c', px: 23, col: 'blue', at: 4 }), say(750, 170, 'fractions with $x^2>2$', { al: 'c', px: 23, col: 'rose', at: 4 }) ] },
        { k: 'calc', h: 'No smallest one', q: 'Show that there is no smallest positive fraction $p$ with $p^2>2$.', qn: 'Show that there is no smallest positive fraction whose square is more than two.',
          fig: [ln(575, 305, 925, 305, 'dim'), hole(nl.X(Math.SQRT2), 305, 'lime', {}), say(nl.X(Math.SQRT2), 345, '$\\sqrt2$', { al: 'c', px: 24, col: 'lime' }), dot(nl.X(1.5), 305, 'rose', {}), say(nl.X(1.5), 345, '$\\frac32$', { al: 'c', px: 24, col: 'rose' }),
            ...[[1.5, 10 / 7, '\\frac{10}{7}'], [10 / 7, 17 / 12, '\\frac{17}{12}']].flatMap(([a, b, s], i) => [{ t: 'path', pts: list(25, j => { const u = Math.PI * j / 24, c = (a + b) / 2, r = (a - b) / 2; return [nl.X(c + r * Math.cos(u)), 297 - Math.sin(u) * (i ? 44 : 90)]; }), col: 'violet', w: 2.4, step: 3 }, dot(nl.X(b), 305, 'violet', { step: 3, r: i ? 5 : 7 }), ...(i ? [] : [say(nl.X(b) + 4, 345, `$${s}$`, { al: 'c', px: 24, col: 'violet', step: 3 })])]), say(750, 440, 'always a smaller one', { al: 'c', col: 'dim', step: 3 })],
          steps: [
            { s: 'Take any fraction $p>0$ with $p^2>2$', why: 'if we can always beat it, there is no smallest', n: 'Take any fraction that works, and call it p. The plan is to beat it, with a smaller one that still works.' },
            { s: '$p\'=p-\\dfrac{p^2-2}{p+2}=\\dfrac{2p+2}{p+2}$', why: 'a fraction again, and less than $p$', n: 'Take a bit off p: p squared minus two, over p plus two. That bit is positive, so the new one is smaller. Tidy it up, and it is still a fraction.' },
            { s: '$p\'^2-2=\\dfrac{2(p^2-2)}{(p+2)^2}>0$', why: 'so $p\'^2$ is still more than $2$', n: 'Does it still work? Square it, take off two, and it collapses to something positive. So yes.' },
            { s: '$\\frac32\\to\\frac{10}7\\to\\frac{17}{12}\\to\\cdots$', why: '$\\left(\\frac{10}7\\right)^2=2.04$: closer, and never there', n: 'Try it. Three halves gives ten sevenths. That gives seventeen twelfths. Always smaller, always still above. There is no smallest one.' } ] },
      ] },

      { t: 'The least upper bound', sub: 'How to point at a hole', s: [
        { k: 'draw', h: 'Push the wall in',
          n: "So how do you point at a spot where you have nothing? Take some dots: nought, a half, two thirds, three quarters, and so on. Put a wall to the right of them all. That's an upper bound. Now push it left, as far as it will go without crossing a dot. It stops at one. Any further, and it has crossed some. So back it goes. One is the least upper bound. And notice, there is no dot at one.",
          items: [
            ln(70, 335, 900, 335, 'dim', { at: 1, w: 2 }), ...list(60, i => i + 1).map(n => dot(wall.X(1 - 1 / n), 335, 'gold', { at: 1, r: n < 8 ? 8 : 5, dur: 0.5 })),
            ...[[0, '0'], [0.5, '\\frac12'], [2 / 3, '\\frac23'], [0.75, '\\frac34']].map(([v, s]) => say(wall.X(v), 380, `$${s}$`, { al: 'c', px: 23, at: 1 })), say(wall.X(0) - 10, 440, '$S=\\{1-\\frac1n\\}$', { px: 24, col: 'gold', at: 1.5 }),
            ...WALLS.map(([e, at, until]) => ln(wall.sx(e), 190, wall.sx(e), 335, at === 6 ? 'red' : 'lime', { w: 8, at, until, dur: 0.01 })),
            say(wall.X(1.5) - 12, 165, 'an upper bound', { al: 'r', px: 22, col: 'lime', at: 3, until: 4 }), say(wall.X(0.9), 165, 'dots on the wrong side', { al: 'c', px: 22, col: 'red', at: 6, until: 7 }),
            ...list(50, i => i + 11).map(n => dot(wall.X(1 - 1 / n), 335, 'red', { at: 6.4, until: 7, r: n < 20 ? 8 : 5, dur: 0.4 })),
            say(wall.X(1), 380, '$1$', { al: 'c', px: 26, col: 'lime', at: 5 }), say(wall.X(1) + 18, 250, '$\\sup S=1$', { px: 28, col: 'lime', at: 8 }), say(wall.X(1) + 18, 440, 'and $1$ is not in $S$', { px: 22, at: 9 }) ] },
        { k: 'def', term: 'Supremum', text: '$L=\\sup S$ when $x\\le L$ for every $x$ in $S$, and nothing smaller than $L$ will do: for every $\\varepsilon>0$ some $x$ in $S$ has $x>L-\\varepsilon$. From below: the greatest lower bound, $\\inf S$.',
          n: 'The word is supremum, sup for short. Nothing in the set is above it. And nothing smaller would do: step back by any epsilon, and some member of the set is past you. That second line starts half the proofs in this subject. From below, it is called the infimum.' },
        { k: 'q', q: 'The set $\\left\\{\\dfrac{(-1)^n}{n}:n\\ge1\\right\\}$ has', qn: 'Take minus one to the n, over n, for n from one up. What are its sup and its inf?',
          fig: [zig.ax({}), say(925, zig.Y(0) + 22, '$n$', { al: 'r', col: 'dim' }), ...list(9, i => i + 1).filter(n => n < 9).map(n => dot(zig.X(n), zig.Y((-1) ** n / n), 'gold', {})), say(zig.X(1) + 16, zig.Y(-1), '$-1$', { px: 21 }), say(zig.X(2) + 14, zig.Y(0.5) - 14, '$\\frac12$', { px: 22 })],
          o: ['$\\sup=1,\\ \\inf=-1$', '$\\sup=\\frac12,\\ \\inf=-1$', '$\\sup=0,\\ \\inf=0$', '$\\sup=\\frac12$, no $\\inf$'], c: 1, a: '$\\sup=\\frac12$ and $\\inf=-1$',
          w: ['It runs $-1,\\ \\frac12,\\ -\\frac13,\\ \\frac14,\\dots$', 'The biggest term is $\\frac12$, the smallest is $-1$: both are reached', 'C is the limit. A limit is not a bound'],
          an: 'Sup a half, inf minus one. The biggest it ever gets is a half, and it starts on its smallest. Nought is where it is heading, which is a different question. This time both are reached, so they are a maximum and a minimum too.' },
        { k: 'q', q: '$S=\\left\\{3-\\dfrac1{n^2}\\right\\}$, so $\\sup S=3$. Which is the first $n$ whose element is above $3-0.001$?', qn: 'Take three minus one over n squared. Its sup is three. Which is the first n that gets within a thousandth of it?',
          o: ['$n=10$', '$n=32$', '$n=1000$', 'there is none'], c: 1, a: '$n=32$',
          w: ['Need $\\dfrac1{n^2}<0.001$, so $n^2>1000$', '$31^2=961$ is not enough, and $32^2=1024$ is', 'C forgot the square', 'D cannot happen: $3-0.001$ is below $\\sup S$, so something in $S$ beats it'],
          an: 'Thirty two. One over n squared must be under a thousandth, so n squared must beat a thousand. And there had to be one. Anything below the sup gets beaten, that is what least means.' },
        { k: 'draw', h: 'The one line everything rests on',
          n: 'Here it is. Any set of real numbers with something in it, and a roof over it, has a lowest roof. That is completeness. Fractions fail it: for squares under two, no fraction is the lowest. It is an axiom. You build numbers that have it. In eighteen fifty eight, Richard Dedekind had to teach calculus, and could only point at a picture of a line. So he cut the fractions in two, and called the cut a number. It was printed in eighteen seventy two.',
          items: [
            say(480, 130, 'bounded above $\\;\\Rightarrow\\;$ a least upper bound exists', { al: 'c', px: 26, col: 'lime', at: 1 }),
            ...list(34, i => i).flatMap(i => [[-1, 'blue'], [1, 'rose']].map(([q, c]) => mv(`${480 + q * (7 + i * 12)}+(${q * 34})*${go(0, 1.6)}`, 250, c, { r: 4.6, at: 7 }))),
            ...list(34, i => i).flatMap(i => [[-1, 'blue'], [1, 'rose']].map(([q, c]) => dot(480 + q * (7 + i * 12), 250, c, { r: 4.6, at: 3, until: 7, dur: 0.5 }))),
            say(250, 205, 'square under $2$', { al: 'c', px: 21, col: 'blue', at: 3 }), say(710, 205, 'square over $2$', { al: 'c', px: 21, col: 'rose', at: 3 }),
            ln(480, 205, 480, 295, 'lime', { w: 5, at: 7.4 }), say(480, 318, '$\\sqrt2$', { al: 'c', px: 26, col: 'lime', at: 7.6 }),
            { t: 'years', x: 110, y: 440, w: 740, from: 1810, to: 1880, ticks: [1810, 1880], ev: [{ y: 1858, s: 'Dedekind teaches calculus, with nothing to point at', at: 6, up: true, col: 'gold', h: 58, max: 230 }, { y: 1872, s: 'the cut, in print', at: 8, up: false, col: 'lime', h: 44, max: 180 }], at: 6 } ] },
      ] },

      { t: 'Climbing, with a roof', sub: 'When a limit really exists', s: [
        { k: 'draw', h: 'It has to land',
          n: 'Now the payoff. A sequence climbs, and there is a roof over it. Then it converges. Why? The heights have a roof, so they have a lowest one. Call it L. Step down from L by any epsilon. That line is no roof, so some dot is above it. And they only climb, so every later one is above it too. Squeeze the band as thin as you like. From some point on, they are all inside. That is what a limit means.',
          items: [
            mono.ax({ at: 1 }), say(862, mono.Y(0) + 24, '$n$', { col: 'dim', at: 1 }), say(96, 120, '$x_n$', { al: 'r', col: 'dim', at: 1 }), ...list(23, i => dot(mono.X(i + 1), mono.Y(sq(i + 1)), 'gold', { at: 1, r: 6.5, dur: 0.5 })),
            dash(110, mono.Y(3.35), 845, mono.Y(3.35), 'dim', { at: 1.6, until: 5 }), say(858, mono.Y(3.35), 'roof', { col: 'dim', at: 1.6, until: 5 }),
            ln(110, mono.Y(3), 845, mono.Y(3), 'lime', { at: 5, w: 3 }), say(858, mono.Y(3), '$L$', { px: 25, col: 'lime', at: 5 }),
            dash(110, mono.Y(2.1), 845, mono.Y(2.1), 'violet', { at: 6, until: 9, w: 2.4 }), dash(110, mono.sy(`3-${EPS}`), 845, mono.sy(`3-${EPS}`), 'violet', { at: 9, w: 2.4, dur: 0.01 }), say(858, mono.Y(2.1), '$L-\\varepsilon$', { px: 22, col: 'violet', at: 6, until: 9 }), say(858, mono.Y(2.62), '$L-\\varepsilon$', { px: 22, col: 'violet', at: 10 }),
            { t: 'circle', x: mono.X(5), y: mono.Y(sq(5)), r: 14, col: 'violet', w: 3, at: 7, until: 9 }, ln(mono.X(5), mono.Y(0), mono.X(5), mono.Y(sq(5)) + 16, 'violet', { at: 7, until: 9, w: 2 }), say(mono.X(5) + 12, mono.Y(0.35), 'from here on, all above', { px: 21, col: 'violet', at: 8, until: 9 }),
            ln(mono.sx(NE), mono.Y(0), mono.sx(NE), mono.Y(3), 'violet', { at: 9, w: 2.4, dur: 0.01 }), say(mono.X(18.6), mono.Y(0.75), 'climbing $+$ bounded', { al: 'c', px: 25, at: 11 }), say(mono.X(18.6), mono.Y(0.35), '$\\Rightarrow$ converges to its sup', { al: 'c', px: 25, col: 'lime', at: 11 }) ] },
        { k: 'calc', h: 'A root inside a root inside a root', q: '$x_1=1$ and $x_{n+1}=\\sqrt{2+x_n}$. Show that the sequence converges, and find its limit.', qn: 'x one is one, and each new term is the root of two plus the last one. Show that it converges, and find its limit.',
          fig: [cob.ax({}), say(930, cob.Y(0) - 16, '$x_n$', { al: 'r', col: 'dim' }), say(606, 116, '$x_{n+1}$', { col: 'dim' }), curve(cob, x => Math.sqrt(2 + x), 0, 2.6, { col: 'blue' }), curve(cob, x => x, 0, 2.6, { col: 'dim', w: 2.4 }, 2), say(cob.X(0.14), cob.Y(1.72), '$\\sqrt{2+x}$', { col: 'blue', px: 21 }), say(cob.X(1.5), cob.Y(1.12), '$y=x$', { px: 20, col: 'dim' }),
            { t: 'path', pts: [[1, 0]].concat(cw).map(([x, y]) => [cob.X(x), cob.Y(y)]), col: 'gold', w: 2.6, step: 1, dur: 3 }, dot(cob.X(2), cob.Y(2), 'lime', { step: 3 }), say(cob.X(2) + 8, cob.Y(2) + 26, '$2$', { px: 24, col: 'lime', step: 3 })],
          steps: [
            { s: 'If $x_n<2$ then $x_{n+1}<\\sqrt{2+2}=2$', why: 'and $x_1=1<2$: the roof is $2$', n: 'First, a roof. If one term is below two, the next is below root four. So they all stay below two.' },
            { s: '$x_{n+1}^2-x_n^2=(2-x_n)(1+x_n)>0$', why: 'so $x_{n+1}>x_n$: it climbs', n: 'Second, it climbs. Compare squares. The difference factorises, and both factors are positive. So every term beats the last.' },
            { s: 'Climbing, with a roof: the limit $L$ exists', why: 'monotone convergence: this is the missing sentence', n: 'Climbing, with a roof. So there is a limit. That is the missing sentence. Only now may you give it a letter.' },
            { s: '$L^2=2+L\\;\\Rightarrow\\;L=2$ or $L=-1$, so $L=2$', why: 'the terms are positive', n: 'Now the algebra is honest. L squared is two plus L, so L is two or minus one. The terms are positive, so it is two.' } ] },
        { k: 'tip', warn: true, h: 'First exist, then calculate', wrong: '$x_{n+1}=2x_n$, so $L=2L$, so $L=0$.', strikeAt: 2, p: 'True only if there is an $L$. The sequence $1,2,4,8,\\dots$ climbs, but nothing is above it, so nothing says a limit exists. Show that it climbs and is bounded first. Then put in $L$.',
          n: 'So back to the nonsense. One, two, four, eight does climb. But there is no roof, so there was never an L to write down. First show it exists, then calculate.' },
        { k: 'q', q: '$x_1=1$ and $x_{n+1}=\\sqrt{6+x_n}$. What happens?', qn: 'x one is one, and each new term is root of six plus the last. What happens?',
          fig: [cob6.ax({}), curve(cob6, x => Math.sqrt(6 + x), 0, 3.8, { col: 'blue' }), curve(cob6, x => x, 0, 3.8, { col: 'dim', w: 2.4 }, 2), say(cob6.X(0.2), cob6.Y(2.95), '$\\sqrt{6+x}$', { col: 'blue', px: 21 }), say(cob6.X(1.5), cob6.Y(1.05), '$y=x$', { px: 20, col: 'dim' })],
          o: ['It climbs to $3$', 'It climbs to $\\sqrt6$', 'It falls to $-2$', 'It climbs without limit'], c: 0, a: 'It climbs to $3$',
          w: ['$x_n<3$ gives $x_{n+1}<\\sqrt9=3$: a roof', '$x_{n+1}^2-x_n^2=(3-x_n)(2+x_n)>0$: it climbs', '$L^2=6+L$ gives $3$ or $-2$, and the terms are positive', 'B stops after forgetting the $x_n$ under the root'],
          an: 'It climbs to three. Three is a roof, since six plus three is nine, and it climbs by the same factorising. So L exists, and L squared is six plus L. That gives three or minus two, and no term is negative.' },
        { k: 'draw', h: 'Before it has a name',
          n: 'One pound in a bank, at one hundred percent a year. Paid once, you end with two pounds. Paid twice, two and a quarter. Monthly, two sixty one. Daily, two seventy one. More often is always more. So does it run away? Multiply out the bracket, and the pieces are never more than one, one, a half, a quarter, and so on. Stack those. They never pass three. It climbs, with a roof, so there is a limit. We call it e.',
          items: [
            ln(80, BY, 600, BY, 'dim', { at: 0 }), ...bank.map((v, i) => ({ t: 'rect', x: 95 + i * 100, y: r1(BY - v * BK), w: 72, h: r1(v * BK), col: 'gold', fill: 'rgba(232,189,98,.28)', at: 1 + i * (i > 1 ? 1 : 1) })).slice(0, 2),
            ...bank.slice(3).map((v, i) => ({ t: 'rect', x: 295 + i * 100, y: r1(BY - v * BK), w: 72, h: r1(v * BK), col: 'gold', fill: 'rgba(232,189,98,.28)', at: 3 + i })),
            ...[[0, 1, '2.00', 'yearly'], [1, 2, '2.25', 'twice'], [2, 3, '2.61', 'monthly'], [3, 4, '2.71', 'daily']].flatMap(([i, at, v, s]) => [say(131 + i * 100, BY - 25, `$${v}$`, { al: 'c', px: 21, at: at + 0.3 }), say(131 + i * 100, BY + 22, s, { al: 'c', px: 18, col: 'dim', at })]),
            say(548, 420, '$\\left(1+\\frac1n\\right)^n$', { px: 24, al: 'c', col: 'gold2', at: 5 }),
            ...[1, 1, 0.5, 0.25, 0.125, 0.0625, 0.03125].reduce((A, h) => { const b = A.length ? A[A.length - 1][1] : 0; A.push([b, b + h]); return A; }, []).map(([a, b], i) => ({ t: 'rect', x: 680, y: r1(BY - b * BK), w: 110, h: r1((b - a) * BK), col: 'blue', fill: 'rgba(140,200,255,.24)', at: 7.2 + i * 0.3 })),
            ...[[0.5, '1'], [1.5, '1'], [2.25, '\\frac12'], [2.625, '\\frac14']].map(([y, s], i) => say(810, BY - y * BK, `$${s}$`, { px: i > 1 ? 23 : 24, col: 'blue', at: 7.2 + i * 0.3 })),
            dash(80, BY - 3 * BK, 880, BY - 3 * BK, 'rose', { at: 9, w: 2.6 }), say(892, BY - 3 * BK + 10, '$3$', { px: 24, col: 'rose', at: 9 }), dash(80, BY - Math.E * BK, 600, BY - Math.E * BK, 'lime', { at: 11, w: 2.6 }), say(612, BY - Math.E * BK, '$e$', { px: 28, col: 'lime', at: 11 }) ] },
      ] },

      { t: 'Why there is always a top', sub: 'Closed, bounded, continuous', s: [
        { k: 'draw', h: 'Three ways to have no top',
          n: 'Whenever you maximise, you trust that there is a highest point. Look how easily it can vanish. Here is x, from nought to one, with one left out. It climbs towards one and never arrives. Here is one over x, with nought left out. Name any height, and it goes past. And here is x on a line that never ends. All three are continuous at every point. The fault is in where they live.',
          items: [
            o1.ax({ at: 2 }), curve(o1, x => x, 0, 0.975, { at: 2 }), hole(o1.X(1), o1.Y(1), 'gold', { at: 2.5 }), mv(o1.sx('0.97-0.9*exp(-0.6*t)'), o1.sy('0.97-0.9*exp(-0.6*t)'), 'violet', { at: 3 }), say(190, 453, '$x$ on $[0,1)$', { al: 'c', px: 24, at: 2 }), say(190, 492, 'not closed', { al: 'c', px: 21, col: 'red', at: 8 }),
            o2.ax({ at: 4 }), curve(o2, x => 1 / x, 1 / 7.2, 1.0, { at: 4 }), dot(o2.X(1), o2.Y(1), 'gold', { at: 4.5 }), mv(o2.sx(`1/(1+5.9*${go(0, 4)})`), o2.sy(`1+5.9*${go(0, 4)}`), 'violet', { at: 5 }), say(495, 453, '$\\frac1x$ on $(0,1]$', { al: 'c', px: 24, at: 4 }), say(495, 492, 'not closed', { al: 'c', px: 21, col: 'red', at: 8 }),
            o3.ax({ at: 6 }), curve(o3, x => x, 0, 5, { at: 6 }), mv(o3.sx(`4.9*${go(0, 4)}`), o3.sy(`4.9*${go(0, 4)}`), 'violet', { at: 6.3 }), say(790, 453, '$x$ on $[0,\\infty)$', { al: 'c', px: 24, at: 6 }), say(790, 492, 'not bounded', { al: 'c', px: 21, col: 'red', at: 8 }) ] },
        { k: 'def', term: 'Extreme Value Theorem', text: 'If $f$ is continuous on a closed, bounded interval $[a,b]$, there are points $p$ and $q$ in $[a,b]$ with $f(p)\\le f(x)\\le f(q)$ for every $x$ in $[a,b]$.',
          n: 'So ask for three things. Continuous. Closed, meaning both ends are included. Bounded, meaning it has two ends at all. Then f really reaches a highest point, and a lowest. Now watch why that is enough.' },
        { k: 'draw', h: 'Catch the top in a cage',
          n: 'Say the heights have a roof. A cage just like this one proves that too. Call the lowest roof L. Pick points whose heights come closer and closer to L. They may hop about. So cut the interval in half. One half holds infinitely many. Keep it, and cut again. And again. The cage closes on one spot, q. Both ends were included, so q is in the interval. And f is continuous, so its height there is L. Reached.',
          items: [
            tw.ax({ at: 0 }), curve(tw, two, 0.5, 4.5, { at: 0, dur: 1.4 }), dot(tw.X(0.5), tw.Y(two(0.5)), 'gold', { at: 0.5 }), dot(tw.X(4.5), tw.Y(two(4.5)), 'gold', { at: 0.9 }), say(tw.X(0.5) - 16, 414, '$a$', { al: 'r', px: 22, at: 0.5 }), say(tw.X(4.5) + 14, 414, '$b$', { px: 22, at: 0.9 }),
            dash(90, tw.Y(3), 870, tw.Y(3), 'lime', { at: 2, w: 2.6 }), say(884, tw.Y(3), '$L$', { px: 25, col: 'lime', at: 2 }),
            ...HOP.map((x, i) => dot(tw.X(x), tw.Y(two(x)), 'violet', { r: 6.5, at: 3 + i * 0.07, dur: 0.3 })), ...HOP.map((x, i) => ln(tw.X(x), 382, tw.X(x), 398, 'violet', { at: 3 + i * 0.07, w: 2.4, dur: 0.3 })),
            ...CAGE.map(([a, b], i) => ln(tw.X(a), 428 + i * 21, tw.X(b), 428 + i * 21, i ? 'gold2' : 'dim', { w: 8, at: [4.6, 6.2, 7.3, 8, 8.5][i], dur: 0.7 })),
            dash(tw.X(1.2), tw.Y(3), tw.X(1.2), 516, 'lime', { at: 9, w: 2.4 }), say(tw.X(1.2) + 22, 505, '$q$', { px: 23, col: 'lime', at: 9 }), { t: 'circle', x: tw.X(1.2), y: tw.Y(3), r: 13, col: 'lime', w: 3.4, at: 11.4 }, say(tw.X(2.5), tw.Y(2.55), '$f(q)=L$', { al: 'c', px: 28, col: 'lime', at: 11.4 }), say(880, 490, 'infinitely many in here', { al: 'r', px: 20, col: 'gold2', at: 6 }) ] },
        { k: 'q', q: 'Run that proof on $f(x)=x$ over $[0,1)$. Which line breaks?', qn: 'Run that same proof on f of x equals x, from nought to one, with one left out. Which line breaks?',
          o: ['The heights have no least upper bound', 'You cannot pick points with heights near $L$', 'No half holds infinitely many of them', 'The spot $q$ is not in the interval'], c: 3, a: 'The spot $q$ is not in the interval',
          w: ['$L=1$ exists, and the points $1-\\frac1n$ have heights as near to it as you like', 'The cage closes on $q=1$, perfectly well', 'But $1$ was left out, so $f$ has no height there'],
          an: 'The last one. The heights do have a sup, and the cage closes happily. It closes on one, and one was left out. Closed means that the place you are heading for is still yours.' },
      ] },

      { t: 'One delta for everywhere', sub: 'Uniform continuity', s: [
        { k: 'draw', h: 'Slide a window along the curve',
          n: "The second promise. Take x squared, and a window. Half its height is epsilon, half its width is delta. The curve should leave through the sides, never through the top or bottom. Slide the window along. Fine, all the way to two. Now go further. Same window, steeper curve, and it bursts out of the top. You could cut a narrower window for here. But further out, you'd need a narrower one still.",
          items: [
            win.ax({ at: 1 }), say(726, win.Y(0) + 22, '$x$', { col: 'dim', at: 1 }), say(104, 112, '$x^2$', { px: 24, col: 'gold', at: 1 }), curve(win, x => x * x, 0, 3.52, { at: 1 }), dash(win.X(2), win.Y(0), win.X(2), win.Y(4), 'dim', { at: 5 }), say(win.X(2), win.Y(0) + 22, '$2$', { al: 'c', px: 21, at: 5 }),
            ...frame(win, '1.1', '1.21', D, 1, { at: 1.5, until: 4, col: 'lime' }), { t: 'brace', x1: win.X(1.1 + D) + 14, y1: win.Y(1.21), x2: win.X(1.1 + D) + 14, y2: win.Y(2.21), col: 'lime', at: 2, until: 4 }, say(win.X(1.1 + D) + 26, win.Y(1.71), '$\\varepsilon$', { px: 24, col: 'lime', at: 2, until: 4 }), { t: 'brace', x1: win.X(1.1), y1: win.Y(2.21) - 14, x2: win.X(1.1 + D), y2: win.Y(2.21) - 14, col: 'lime', at: 2.5, until: 4 }, say(win.X(1.1 + D / 2), win.Y(2.21) - 34, '$\\delta$', { al: 'c', px: 24, col: 'lime', at: 2.5, until: 4 }),
            ...frame(win, S1, `${S1}^2`, D, 1, { at: 4, until: 6, col: 'lime' }), mv(win.sx(S1), win.sy(`${S1}^2`), 'lime', { at: 4, until: 6, r: 6 }), ...frame(win, S2, `${S2}^2`, D, 1, { at: 6, col: 'red' }), mv(win.sx(S2), win.sy(`${S2}^2`), 'red', { at: 6, r: 6 }),
            say(740, 190, 'same window,', { px: 23, at: 7 }), say(740, 222, 'steeper curve', { px: 23, at: 7 }), say(740, 300, 'out of the top', { px: 23, col: 'red', at: 7.5 }), say(740, 400, 'good on $[0,2]$', { px: 23, col: 'lime', at: 5 }) ] },
        { k: 'def', term: 'Uniformly continuous on $S$', text: 'For every $\\varepsilon>0$ there is one $\\delta>0$ that works everywhere in $S$: $ {|x-y|<\\delta}$ gives $ {|f(x)-f(y)|<\\varepsilon}$. Every continuous function on a closed, bounded interval has this (Heine and Cantor).',
          n: 'In ordinary continuity, delta may depend on where you stand. Uniform continuity wants one delta for the whole set. On a closed, bounded interval, you get that free. But always name the set, or you have said nothing.' },
        { k: 'calc', h: 'One function, two answers', q: '$f(x)=x^2$. Find a $\\delta$ that works for $\\varepsilon=0.01$ on all of $[0,10]$. Then show that no $\\delta$ works for $\\varepsilon=1$ on all of $\\mathbb R$.', qn: 'f of x is x squared. Find one delta that works for epsilon nought point nought one, on all of nought to ten. Then show that no delta works for epsilon equal to one, on the whole line.',
          fig: [par.ax({}), say(925, par.Y(0) + 20, '$x$', { al: 'r', col: 'dim' }), curve(par, x => x * x, 0, 3.52, {}), ...[1, 2, 3].flatMap((n, i) => [ln(par.X(n), par.Y(n * n), par.X(n + 1 / n), par.Y(n * n), 'blue', { step: 2, w: 3.4 }), ln(par.X(n + 1 / n), par.Y(n * n), par.X(n + 1 / n), par.Y((n + 1 / n) ** 2), 'rose', { step: 2, w: 3.4 })]), say(par.X(1.5), par.Y(0) + 26, '$\\frac1n$ across', { px: 21, col: 'blue', step: 2, al: 'c' }), say(par.X(1.3), par.Y(7.6), 'up more than $2$', { px: 21, col: 'rose', al: 'c', step: 2 })],
          steps: [
            { s: '$|x^2-y^2|=|x-y|\\,|x+y|\\le20\\,|x-y|$', why: 'on $[0,10]$, $x+y\\le20$', n: 'Difference of two squares. Here, x plus y is at most twenty. So the heights differ by at most twenty times the step.' },
            { s: '$\\delta=\\dfrac{0.01}{20}=0.0005$', why: 'the same $\\delta$ at every point', n: 'So make the step less than epsilon over twenty: five ten-thousandths. The place never came into it, so it works everywhere at once.' },
            { s: 'On $\\mathbb R$: take $x=n$, $\\;y=n+\\dfrac1n$', why: 'the gap $\\frac1n$ gets as small as you like', n: 'On the whole line, hunt for trouble. Take n, and n plus one over n. That step shrinks to nothing.' },
            { s: '$y^2-x^2=2+\\dfrac1{n^2}>2$', why: 'so every $\\delta$ fails for $\\varepsilon=1$', n: 'But the heights differ by two and a bit, every time. So whatever delta you offer, some pair beats it.' } ] },
        { k: 'q', q: 'Which of these is uniformly continuous on the set given?', qn: 'Which of these is uniformly continuous, on the set given?',
          o: ['$\\frac1x$ on $(0,1]$', '$x^2$ on $[0,\\infty)$', '$\\sqrt x$ on $[0,\\infty)$', 'none of them'], c: 2, a: '$\\sqrt x$ on $[0,\\infty)$',
          w: ['$|\\sqrt x-\\sqrt y|\\le\\sqrt{|x-y|}$, so $\\delta=\\varepsilon^2$ works everywhere', '$\\frac1x$: near $0$ the heights shoot apart, however small the step', '$x^2$: we have just shown that it fails', 'D thinks the vertical start of $\\sqrt x$ spoils it. It does not'],
          an: 'Root x. Two roots never differ by more than the root of the difference, so delta equal to epsilon squared works everywhere. One over x fails near nought, and x squared fails far out. If you said none, were you worried by how steep root x is at nought?' },
        { k: 'draw', h: 'Steep is not the trouble',
          n: "Look at root x. At nought it is vertical. Yet the curve always stays in the window. Now one over x. Slide towards nought, and it shoots out of the top. So don't ask how steep it is. Ask how far it can rise across one window.",
          items: [
            rt.ax({ at: 0 }), curve(rt, Math.sqrt, 0, 4, { at: 0 }, 300), say(265, 495, '$\\sqrt x$ on $[0,\\infty)$', { al: 'c', px: 25, at: 0 }), ...frame(rt, SR, `sqrt(${SR})`, 0.25, 0.5, { at: 2, col: 'lime' }), mv(rt.sx(SR), rt.sy(`sqrt(${SR})`), 'lime', { at: 2, r: 6 }), say(265, rt.Y(0.35), 'always stays in', { px: 22, col: 'lime', at: 2.5 }),
            hy.ax({ at: 3 }), curve(hy, x => 1 / x, 1 / 8.5, 2, { at: 3 }, 200), say(730, 495, '$\\frac1x$ on $(0,\\infty)$', { al: 'c', px: 25, at: 3 }), ...frame(hy, SH, `1/${SH}`, 0.1, 0.8, { at: 3.6, col: 'red' }), mv(hy.sx(SH), hy.sy(`1/${SH}`), 'red', { at: 3.6, r: 6 }), say(hy.X(0.55), hy.Y(5.5), 'out of the top near $0$', { px: 22, col: 'red', at: 4.6 }) ] },
        { k: 'draw', h: 'Why areas exist at all',
          n: 'Where did you need this? Every time you found an area. Cut it into strips. In each one, a block too tall, and a block too short. The area is caught between. How far apart are they? Make the strips thinner than delta. Then in every one, the curve moves by less than epsilon. So drop all those gaps to the floor. They fit in one slab, epsilon tall. Make epsilon tiny, and the slab is nothing. The two totals meet, and that is the integral.',
          items: [
            ar.ax({ at: 1 }), curve(ar, hf, 0, 8, { at: 1 }), ...strips.map(([a, lo, hi]) => ({ t: 'rect', x: ar.X(a), y: ar.Y(lo), w: r1(ar.kx / 2), h: r1(lo * ar.ky), col: 'rgba(140,200,255,.55)', fill: 'rgba(140,200,255,.16)', lw: 1.2, at: 2.4, until: 7, dim: true })),
            ...strips.map(([a, lo, hi], i) => ({ t: 'rect', x: ar.X(a), y: ar.Y(hi), w: r1(ar.kx / 2), h: r1((hi - lo) * ar.ky), col: 'rose', fill: 'rgba(246,165,138,.4)', at: 3, until: 8 })),
            ...strips.map(([a, lo, hi], i) => ({ t: 'art', x: ar.X(a), y: `${ar.Y(lo)}+${r1(480 - ar.Y(lo))}*${go(0.1 + i * 0.07, 1.3)}`, paths: [{ d: `M0 0h${r1(ar.kx / 2)}v${-r1((hi - lo) * ar.ky)}h${-r1(ar.kx / 2)}z`, fill: 'rgba(246,165,138,.55)', col: 'rose', w: 1.6 }], at: 8, dur: 0.01 })),
            dash(90, r1(480 - 0.66 * ar.ky), 870, r1(480 - 0.66 * ar.ky), 'lime', { at: 9, w: 2.6 }), say(884, r1(480 - 0.33 * ar.ky), '$\\varepsilon$', { px: 27, col: 'lime', at: 9 }), say(480, 512, 'all the gaps together: less than $\\varepsilon\\times$ the base', { al: 'c', px: 22, col: 'lime', at: 9 }), say(120, 150, 'too tall', { px: 21, col: 'rose', at: 3 }), say(230, 150, 'too short', { px: 21, col: 'blue', at: 3.3 }) ] },
        { k: 'tip', more: true, h: 'Can you fill in the missing end?', p: 'If $f$ is uniformly continuous on $(0,1]$, then $f(x)$ has a limit as $x\\to0^+$, so you can add the end and stay continuous. $\\frac1x$ has no such limit, so it was never uniformly continuous. For more general spaces the key property is called compactness.',
          n: 'One step further. If f is uniformly continuous, and an end is missing, you can always fill it in. Near the end, the heights must settle on something. One over x has nothing to settle on. The idea behind all this is compactness, and the second lecture shows where it leads.' },
      ] },

      { t: 'Put it all together', sub: 'An exam question, then the whole topic on one board', s: [
        { k: 'xq', ctx: '$x_1=1$ and $x_{n+1}=\\dfrac{2x_n+3}{x_n+2}$.', ctxn: 'x one is one, and each new term is two x plus three, over x plus two.',
          parts: [
            { q: 'Show that $x_n>0$ and $x_n^2<3$ for all $n$.', qn: 'Show that every term is positive, with its square below three.', m: 3, a: ['B1 True for $x_1=1$, and $x_n>0$ gives $x_{n+1}>0$', 'M1 $x_{n+1}^2-3=\\dfrac{(2x_n+3)^2-3(x_n+2)^2}{(x_n+2)^2}$', 'A1 $=\\dfrac{x_n^2-3}{(x_n+2)^2}<0$, so it holds for all $n$ by induction'], an: 'Positive in gives positive out. Then square the next term, and take off three. The twelve x terms cancel, leaving x squared minus three on top. If that was negative, it stays negative.' },
            { q: 'Show that the sequence is increasing.', qn: 'Show that the sequence is increasing.', m: 2, a: ['M1 $x_{n+1}-x_n=\\dfrac{3-x_n^2}{x_n+2}$', 'A1 This is positive, by part (a)'], an: 'Take one term from the next. You get three minus x squared, over x plus two. By part a, that is positive.' },
            { q: 'Deduce that it converges, and find its limit.', qn: 'Deduce that it converges, and find its limit.', m: 3, a: ['B1 Increasing and bounded above, so the limit $L$ exists', 'M1 $L(L+2)=2L+3$', 'A1 $L^2=3$ and $L\\ge1$, so $L=\\sqrt3$'], w: 'No mark for the algebra unless it says first that $L$ exists, and why.', an: 'First the sentence: increasing, and bounded above, so there is a limit. Then put L in on both sides. L squared is three, so it is root three.' },
            { q: 'Find a $\\delta$ for $f(x)=x^2$ on $[0,2]$ when $\\varepsilon=0.02$.', qn: 'Find one delta for x squared, on nought to two, when epsilon is nought point nought two.', m: 2, a: ['M1 $|x^2-y^2|\\le4\\,|x-y|$ on $[0,2]$', 'A1 $\\delta=\\dfrac{0.02}{4}=0.005$'], an: 'Here, x plus y is at most four. So delta is epsilon over four: five thousandths.' } ] },
        { k: 'sum', h: 'The whole topic', at: [0, 1, 2, 3, 4],
          p: ['Completeness: bounded above means there is a least upper bound', '$\\sup S$ is an upper bound, and $\\sup S-\\varepsilon$ is not', 'Increasing and bounded above: the limit exists. Then find it', 'Continuous on $[a,b]$: a highest and a lowest point', 'Continuous on $[a,b]$: one $\\delta$ for the whole interval'],
          n: 'Real numbers have no holes: a set with a roof has a lowest roof. Step below it, and something is above you. That makes climbing sequences land. It lets closed intervals keep their highest points. And it gives you one delta for the whole interval, which is why areas exist. One, two, four, eight? No roof, no L, no proof.' },
      ] },
    ],
  });
})();
