// Differential Equations and Chaos, topic 3: Chaos. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the curve of a rule lime, a path gold, a second path blue, what goes wrong or is never known rose, what settles green.
(function () {
  const PI = Math.PI, NO = 'rgba(0,0,0,0)', f1 = v => +v.toFixed(1), cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;            // time that stops at T
  // the same rule written two ways, worked out by the browser itself: 16 digits, and only the rounding differs
  const HX = n => 90 + 10.6 * n, HY = x => 480 - 330 * x;
  const twice = (() => { let a = .3, b = .3; const A = [[HX(0), HY(a)]], B = [[HX(0), HY(b)]]; for (let n = 1; n <= 74; n++) { a = 4 * a * (1 - a); b = 4 * b - 4 * b * b; A.push([f1(HX(n)), f1(HY(a))]); B.push([f1(HX(n)), f1(HY(b))]); } return [A, B]; })();
  // the first steps of a cobweb, r = 2.8 from 0.12, in a box 340 wide
  const CX = x => 110 + 340 * x, CY = y => 475 - 340 * y, W = [.12, .2957, .5831, .6807, .6086];
  // what an error does when the slope is m, near a crossing at (cx, cy)
  const wind = (cx, cy, s, m, u, n) => { const P = [[cx + s * u, cy - s * u]]; for (let i = 0; i < n; i++) { const v = m * u; P.push([cx + s * u, cy - s * v], [cx + s * v, cy - s * v]); u = v; } return P.map(p => p.map(f1)); };
  // x on the height of a circle: one step doubles the angle
  const OX = 300, OY = 318, OR = 165, turn = (a0, T, d) => { const th = `(${a0}*2^floor(${upTo(T)}/${d}))`; return [`${OX}+${OR}*sin(${th})`, `${OY}+${OR}*cos(${th})`]; };
  const G1 = turn(.5, 11.9, 1.4), G2 = turn(.52, 11.9, 1.4);
  // digits
  const DIG = [1, 0, 1, 1, 0, 0, 1, 1, 1, 0, '?', '?', '?', '?'], digits = (y, gone, at) => { const q = { t: 'cells', x: 190 + 50 * gone, y, cell: 50, px: 23, rows: [DIG.slice(gone)], cols: [DIG.slice(gone).map(d => d === '?' ? 'rose' : 0)], at }; return [q, { t: 'circle', x: 190 + 50 * gone - 1, y: y + 44, r: 5, fill: 'gold', col: 'gold', at, dur: .4 }]; };
  // Lorenz
  const lor = ([x, y, z]) => [10 * (y - x), x * (28 - z) - y, x * y - 8 / 3 * z], add = (a, b, m) => a.map((v, i) => v + b[i] * m);
  const rk = (s, h) => { const a = lor(s), b = lor(add(s, a, h / 2)), c = lor(add(s, b, h / 2)), d = lor(add(s, c, h)); return s.map((v, i) => v + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); };
  const weather = x0 => { let s = [x0, 1, 20]; const P = []; for (let i = 0; i <= 2000; i++) { if (i % 4 === 0) P.push([f1(90 + i * .4), f1(310 - 8 * s[0])]); s = rk(s, .01); } return P; };
  // the pastry: stretched to twice the length, pressed to a third, folded. Layers after n folds.
  const layers = n => { let L = [[0, 1]]; for (let i = 0; i < n; i++) L = L.flatMap(([a, b]) => [[a / 3, b / 3], [1 - b / 3, 1 - a / 3]]); return L; };
  const pastry = (x, y, s, n, at) => ({ t: 'art', x, y, at, paths: [{ d: layers(n).map(([a, b]) => `M0 ${f1(-s * b)}h${s}v${f1(s * (b - a))}h${-s}z`).join(''), fill: 'rgba(228,238,178,.55)' }, { d: `M0 0h${s}v${-s}h${-s}z`, col: 'dim', w: 1.4 }] });
  const fold = ([x, y]) => x < .5 ? [2 * x, y / 3] : [2 - 2 * x, 1 - y / 3], grains = n => { let a = [.3, .5], b = [.36, .5]; for (let i = 0; i < n; i++) { a = fold(a); b = fold(b); } return [a, b]; };
  const flour = (x, y, s, n, at) => grains(n).map(([u, v], i) => ({ t: 'circle', x: f1(x + s * u), y: f1(y - s * v), r: 6, fill: i ? 'blue' : 'gold', col: '#0e221b', w: 1.5, at }));
  // where z -> z^2 + c ends up, for every c on the middle line
  const MX = c => 400 + (c + .85) * 246.15, tree = (() => { let d = ''; for (let i = 0; i < 270; i++) { const c = -2 + 2.25 * (i + .5) / 270; let z = 0; for (let k = 0; k < 600; k++) z = z * z + c; const S = new Set(); for (let k = 0; k < 70; k++) { z = z * z + c; S.add(Math.round(405 - 48 * z)); } S.forEach(y => { d += `M${f1(MX(c))} ${y - 100}h1.9v1.7h-1.9z`; }); } return d; })();
  const WALK = `(0.2-2.14*${upTo(17)}/17)`, WX = `(400+(${WALK}+0.85)*246.15)`;

  BVL.add('de-t3', {
    title: 'Chaos',
    intro: 'One short rule with no luck in it, and a list of numbers that nobody can foresee. Find out when a rule settles, how it goes wild, how long any forecast can last, and what all this has to do with the weather and the Mandelbrot set.',
    chapters: [
      { t: 'The same sum, twice', sub: 'And two different answers', s: [
        { k: 'draw', h: 'One rule, written two ways',
          n: "Here's a sum on a computer. Take zero point three. Work out four x times one minus x. Put the answer back in, again and again. Now multiply out the bracket: four x minus four x squared. Same rule, same start, same computer. For about fifty steps you see one line. Then look. They've nothing to do with each other. Which one is right? Neither.",
          items: [
            { t: 'line', x1: 90, y1: 480, x2: 890, y2: 480, col: 'axis', w: 2, at: 0 }, { t: 'line', x1: 90, y1: 480, x2: 90, y2: 140, col: 'axis', w: 2, at: 0 },
            { t: 'text', x: 78, y: 150, s: '$1$', al: 'r', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 78, y: 480, s: '$0$', al: 'r', col: 'dim', px: 18, at: 0 },
            ...[25, 50].map(n => ({ t: 'text', x: HX(n), y: 503, s: `${n}`, al: 'c', col: 'dim', px: 17, at: 0 })), { t: 'text', x: 890, y: 503, s: 'steps', al: 'r', col: 'dim', px: 17, at: 0 },
            { t: 'text', x: 130, y: 118, s: '$4x(1-x)$', col: 'blue', px: 23, at: 2 }, { t: 'text', x: 300, y: 118, s: '$4x-4x^2$', col: 'gold', px: 23, at: 4 },
            { t: 'path', pts: twice[0], col: 'blue', w: 2.6, at: 4.2, dur: 9 }, { t: 'path', pts: twice[1], col: 'gold', w: 2.6, at: 4.2, dur: 9 },
            { t: 'line', x1: HX(50), y1: 138, x2: HX(50), y2: 480, col: 'rose', w: 2, dash: [7, 6], at: 7 }, { t: 'text', x: HX(50) + 10, y: 118, s: 'they come apart', col: 'rose', px: 20, at: 7 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say whether a repeated rule settles', 'Explain how it goes from one value to two, to four, to chaos', 'Work out how long a forecast lasts', 'Find the dimension of a shape that never gets smooth'],
          n: "By the end you'll know where that gap comes from, and how long any forecast can last." },
      ] },

      { t: 'When does it settle?', sub: 'The slope decides', s: [
        { k: 'draw', h: 'Moths on an island',
          n: "Say x is how many moths there are, as a share of the most the island could hold. Too many, and the food runs out, so next year's number is r x times one minus x. That's this hill. Now follow it. Up to the curve: that's next year. Across to the diagonal, and next year becomes this year. Up, across. Up, across. With r at two point eight it spirals into the crossing. There the number repeats: a fixed point.",
          items: [
            { t: 'cobweb', cx: 280, cy: 305, w: 340, r: 2.8, x0: .12, n: 0, lab: 0, at: 1 },
            { t: 'text', x: 530, y: 150, s: '$x_{n+1} = r\\,x_n(1-x_n)$', col: 'lime', px: 25, at: 1 }, { t: 'text', x: 530, y: 192, s: 'here $r = 2.8$', col: 'dim', px: 20, at: 1.5 },
            { t: 'arrow', x1: CX(W[0]), y1: CY(0), x2: CX(W[0]), y2: CY(W[1]), col: 'gold', w: 4, at: 4 }, { t: 'text', x: 530, y: 260, s: '1. up to the curve', col: 'gold', px: 21, at: 4 },
            { t: 'arrow', x1: CX(W[0]), y1: CY(W[1]), x2: CX(W[1]), y2: CY(W[1]), col: 'blue', w: 4, at: 5 }, { t: 'text', x: 530, y: 298, s: '2. across to the diagonal', col: 'blue', px: 21, at: 5 },
            { t: 'cobweb', cx: 280, cy: 305, w: 340, r: 2.8, x0: .12, n: 20, lab: 0, at: 6, dur: 8, go: 6 },
            { t: 'circle', x: CX(.6429), y: CY(.6429), r: 14, col: 'green', w: 3, at: 8.4 }, { t: 'text', x: 530, y: 380, s: '$x^* = f(x^*)$', col: 'green', px: 25, at: 9 }, { t: 'text', x: 530, y: 420, s: 'here $x^* = 0.643$', col: 'green', px: 21, at: 9 } ] },
        { k: 'draw', h: 'Zoom in on the crossing',
          n: "Why does it spiral in? Zoom in, and the hill looks straight. So if you're off by a small u this year, next year you're off by the slope times u. Say the slope is minus zero point eight. The error changes side, and shrinks. In it goes. Now make it minus one point two. It changes side, and grows. Out it goes. The sign only says which side. The size decides.",
          items: [
            ...[[245, -.8, 'green'], [705, -1.2, 'rose']].flatMap(([cx, m, col], i) => [
              { t: 'line', x1: cx - 148, y1: 473, x2: cx + 148, y2: 177, col: 'rgba(228,238,178,.5)', w: 2, at: i ? 7 : 1 }, { t: 'line', x1: cx - 148, y1: f1(325 + 148 * m), x2: cx + 148, y2: f1(325 - 148 * m), col: 'lime', w: 3.4, at: i ? 7 : 1 },
              { t: 'path', pts: wind(cx, 325, 130, m, i ? .2 : 1, i ? 8 : 13), col, w: 3, at: i ? 8 : 4, dur: i ? 6 : 6 } ]),
            { t: 'text', x: 475, y: 128, s: 'error $u \\to f^{\\prime}(x^*)\\,u$', al: 'c', col: 'gold2', px: 23, at: 2 },
            { t: 'text', x: 245, y: 505, s: 'slope $-0.8$: winds in', al: 'c', col: 'green', px: 21, at: 3 }, { t: 'text', x: 705, y: 505, s: 'slope $-1.2$: winds out', al: 'c', col: 'rose', px: 21, at: 7 } ] },
        { k: 'calc', h: 'Which r lets it settle?', q: 'The rule is $x_{n+1} = r\\,x_n(1-x_n)$. Find the fixed point that is not $0$, and every $r$ for which it attracts.',
          qn: "For the rule r x times one minus x, find the fixed point that isn't zero, and every r for which it attracts.",
          fig: [
            { t: 'rect', x: 620, y: 248, w: 280, h: 100, col: NO, fill: 'rgba(123,211,137,.16)', step: 2 },
            { t: 'graph', x: 620, y: 148, w: 280, h: 300, xr: [0, 4], yr: [-3, 3], xt: [], yt: [], fns: [{ f: '2-x', col: 'lime' }], step: 1 },
            { t: 'text', x: 925, y: 298, s: '$r$', col: 'dim', px: 20, step: 1 }, { t: 'text', x: 632, y: 130, s: 'slope at $x^*$', col: 'lime', px: 18, step: 1 },
            { t: 'text', x: 610, y: 248, s: '$1$', al: 'r', col: 'dim', px: 18, step: 2 }, { t: 'text', x: 610, y: 348, s: '$-1$', al: 'r', col: 'dim', px: 18, step: 2 },
            { t: 'line', x1: 690, y1: 298, x2: 830, y2: 298, col: 'green', w: 7, step: 2 }, { t: 'text', x: 690, y: 322, s: '$1$', al: 'c', col: 'green', px: 19, step: 2 }, { t: 'text', x: 832, y: 274, s: '$3$', al: 'c', col: 'green', px: 19, step: 2 } ],
          steps: [
            { s: '$x = rx(1-x) \\Rightarrow 1 = r(1-x) \\Rightarrow x^* = 1-\\dfrac1r$', why: 'divide by $x$, since $x \\ne 0$', n: 'At a fixed point the answer is the same as the start. Divide by x: x star is one minus one over r.' },
            { s: '$f^{\\prime}(x) = r(1-2x)$, so $f^{\\prime}(x^*) = 2 - r$', why: '$r\\left(1 - 2 + \\tfrac2r\\right)$', n: 'The slope of the rule is r times one minus two x. Put x star in, and nearly everything cancels: two minus r.' },
            { s: '$|2 - r| < 1 \\iff 1 < r < 3$', why: 'the size of the slope, not its sign', n: 'Its size has to be below one. That\'s r between one and three. At three, something has to give.' } ] },
        { k: 'tip', warn: true, h: 'Two rules that look alike', wrong: 'The slope is negative, so the fixed point attracts.',
          p: 'True for $x\' = f(x)$, where a slope gives a speed. In a map it <b>multiplies</b> the error: you need $|f^{\\prime}(x^*)| < 1$. A slope of $-1.6$ repels.'.replace(/<\/?b>/g, ''),
          n: "Negative slope, so it attracts? That's the test from differential equations. There, f gives a speed. Here it gives the next value, so the slope multiplies the error. Minus one point six is negative, and it throws you out." },
        { k: 'q', q: 'Type any number into a calculator (in radians) and press cos again and again. It approaches $0.739$, where the slope of $\\cos x$ is $-0.674$. How does it get there?',
          qn: 'Set a calculator to radians, and press cosine again and again. It approaches zero point seven three nine, where the slope is minus zero point six seven four. How does it get there?',
          o: ['From one side, like stairs', 'From both sides in turn', 'Not at all: the slope is negative', 'It ends up jumping between two values'], c: 1, a: 'From both sides in turn',
          w: ['Size $0.674 < 1$: the error shrinks by a third each press', 'Negative: it changes side each press', 'Stairs need a slope between $0$ and $1$', 'Two values need a slope past $-1$'],
          an: 'From both sides in turn. The size is below one, so the error shrinks. The minus sign swaps the side. Stairs need a positive slope. Jumping between two needs a slope beyond minus one.' },
      ] },

      { t: 'Two, four, eight', sub: 'How order breaks', s: [
        { k: 'draw', h: 'Feed the moths',
          n: "Now give the moths more food. At r equal to three point two the crossing can't hold them. The path gets caught in a square: many, few, many, few. At three point five the square splits. Four values, then the same four again. At three point nine it never closes. There's no chance in this rule anywhere. But from the list alone, you'd swear it was noise.",
          items: [
            { t: 'cobweb', cx: 235, cy: 300, w: 320, x0: .12, n: 34, lab: 0, seq: [{ r: 3.2 }, { r: 3.5, at: 3 }, { r: 3.9, at: 5 }], dur: 5, go: .6, at: 0 },
            { t: 'orbit', cx: 690, cy: 300, w: 420, hh: 320, x0: .12, n: 34, seq: [{ r: 3.2 }, { r: 3.5, at: 3 }, { r: 3.9, at: 5 }], dur: 5, go: .6, ticks: [10, 20, 30], at: 0 },
            { t: 'text', x: 500, y: 112, s: '2 values', col: 'green', px: 22, at: 2, until: 3 }, { t: 'text', x: 500, y: 112, s: '4 values', col: 'gold', px: 22, at: 4, until: 5 }, { t: 'text', x: 500, y: 112, s: 'chaos', col: 'rose', px: 22, at: 5 } ] },
        { k: 'draw', h: 'Every r in one picture',
          n: "Now every r at once. Run it for a long time, throw the beginning away, and mark the values that are left. First one. At three, two. At three point four five, four. Then eight, sixteen. By three point five seven the doublings are over. Then comes a cloud, with gaps. In the widest gap there are just three values. And each stretch between doublings gets about four point seven times shorter. Mitchell Feigenbaum found that with a pocket calculator, and it's the same for every smooth hill.",
          items: [
            { t: 'bif', cx: 455, cy: 322, w: 760, hh: 340, r: [2.7, 4], ticks: [3, 3.5, 4], marks: [{ r: 3, lab: '2', at: 3 }, { r: 3.4495, lab: '4', at: 4 }, { r: 3.5699, lab: 'chaos', col: 'rose', at: 6, dx: 36 }, { r: 3.8284, lab: '3', col: 'green', at: 8, dx: 4 }], dur: 9, at: 0, go: 1 },
            { t: 'text', x: 92, y: 170, s: 'what remains', col: 'dim', px: 18, at: 1 },
            { t: 'text', x: 262, y: 448, s: '$\\dfrac{\\text{one stretch}}{\\text{the next}} \\to 4.669$', col: 'gold2', px: 18, at: 9 } ] },
        { k: 'calc', h: 'Where does two become four?', q: 'The two values $p$ and $q$ that the moths jump between solve $r^2x^2 - r(r+1)x + (r+1) = 0$. For which $r > 3$ do they stop attracting?',
          qn: 'Just above three, the moths jump between p and q, the two solutions of this quadratic. For which r do they stop attracting?',
          fig: [
            { t: 'graph', x: 630, y: 160, w: 270, h: 290, xr: [3, 3.6], yr: [-2, 1.5], xt: [], yt: [], fns: [{ f: '4+2*x-x^2', col: 'lime' }], step: 2 },
            { t: 'text', x: 646, y: 138, s: 'slope of two steps', col: 'lime', px: 18, step: 2 }, { t: 'text', x: 922, y: 284, s: '$r$', col: 'dim', px: 20, step: 2 }, { t: 'text', x: 620, y: 201, s: '$1$', al: 'r', col: 'dim', px: 18, step: 2 },
            { t: 'line', x1: 630, y1: 367.1, x2: 832.3, y2: 367.1, col: 'rose', w: 2, dash: [6, 6], step: 3 }, { t: 'text', x: 620, y: 367, s: '$-1$', al: 'r', col: 'rose', px: 18, step: 3 },
            { t: 'circle', x: 832.3, y: 367.1, r: 7, fill: 'rose', col: 'rose', step: 3 }, { t: 'text', x: 832, y: 258, s: '$3.449$', al: 'c', col: 'rose', px: 19, step: 3 }, { t: 'line', x1: 832.3, y1: 284, x2: 832.3, y2: 360, col: 'rose', w: 2, dash: [5, 5], step: 3 } ],
          steps: [
            { s: 'Two steps: error $\\times\\, f^{\\prime}(p)\\,f^{\\prime}(q)$', why: 'chain rule: $p \\to q \\to p$', n: "From p to q and back, the error is multiplied by both slopes." },
            { s: '$p+q = \\dfrac{r+1}{r}, \\qquad pq = \\dfrac{r+1}{r^2}$', why: 'sum and product of the roots', n: "You don't need p and q. Their sum and product will do, straight from the quadratic." },
            { s: '$r^2(1-2p)(1-2q) = r^2 - 2r(r+1) + 4(r+1) = 4 + 2r - r^2$', why: 'multiply out, then put them in', n: 'Multiply out the two slopes and put those in. You get four plus two r minus r squared. At three it\'s one, and then it falls.' },
            { s: '$4+2r-r^2 = -1 \\Rightarrow r = 1+\\sqrt6 \\approx 3.449$', why: '$r^2 - 2r - 5 = 0$', n: 'The pair gives up when this reaches minus one. So r is one plus root six. Three point four four nine, just where the picture splits.' } ] },
        { k: 'q', q: 'At $r = 3.5$, after a long time, you write down $0.875,\\ 0.383,\\ 0.827,\\ 0.501,\\ 0.875,\\ 0.383, \\ldots$ What is this?',
          qn: 'At r equal to three point five, after a long time, you write down these numbers. The fifth is the first one again. What is this?',
          o: ['Chaos: it never settles at one value', 'A cycle of period 4', 'A fixed point, badly rounded', 'You can\'t tell without more decimals'], c: 1, a: 'A cycle of period 4',
          w: ['After four steps the same values return', 'Chaos never repeats, and its errors grow', 'Here errors shrink, so rounding does no harm'],
          an: "A cycle of period four. Once a value comes back, the rest must follow. Chaos never repeats, and its errors grow. Here they shrink, so three decimals are plenty." },
      ] },

      { t: 'Where the noise comes from', sub: 'Your last digits come first', s: [
        { k: 'draw', h: 'One step doubles an angle',
          n: "Take r equal to four, the wildest. Here's the trick. Make x the height on a circle, zero at the bottom, one at the top. Then one step of the rule is very simple. It doubles the angle. Now take two points that are nearly the same. One step, and the gap is twice as big. Then four times. Then eight. Soon they could be anywhere.",
          items: [
            { t: 'circle', x: OX, y: OY, r: OR, col: 'lime', w: 3, at: 2 }, { t: 'line', x1: 590, y1: OY + OR, x2: 590, y2: OY - OR, col: 'ink', w: 3, at: 2 },
            { t: 'text', x: 608, y: OY + OR, s: '$x = 0$', px: 21, at: 2 }, { t: 'text', x: 608, y: OY - OR, s: '$x = 1$', px: 21, at: 2 },
            { t: 'line', x1: OX, y1: OY, x2: OX, y2: OY + OR, col: 'dim', w: 2, dash: [5, 6], at: 3 },
            { t: 'line', x1: OX, y1: OY, x2: f1(OX + OR * Math.sin(.8)), y2: f1(OY + OR * Math.cos(.8)), col: 'gold', w: 3, at: 3, until: 5 }, { t: 'line', x1: OX, y1: OY, x2: f1(OX + OR * Math.sin(1.6)), y2: f1(OY + OR * Math.cos(1.6)), col: 'gold2', w: 3, at: 4, until: 5 },
            { t: 'angle', x: OX, y: OY, r: 62, a0: -PI / 2, a1: -PI / 2 + .8, col: 'gold', at: 3, until: 5 }, { t: 'text', x: OX + 36, y: OY + 84, s: '$\\varphi$', al: 'c', col: 'gold', px: 22, at: 3, until: 5 },
            { t: 'angle', x: OX, y: OY, r: 102, a0: -PI / 2, a1: -PI / 2 + 1.6, col: 'gold2', at: 4, until: 5 }, { t: 'text', x: OX + 106, y: OY + 62, s: '$2\\varphi$', al: 'c', col: 'gold2', px: 22, at: 4, until: 5 },
            { t: 'text', x: 660, y: 250, s: '$x = \\tfrac12(1-\\cos\\varphi)$', col: 'lime', px: 23, at: 3 }, { t: 'text', x: 660, y: 300, s: '$4x(1-x) = \\sin^2\\varphi$', px: 22, at: 4 }, { t: 'text', x: 660, y: 345, s: '$= \\tfrac12(1-\\cos 2\\varphi)$', col: 'gold2', px: 22, at: 4.4 },
            ...[[G2, 'blue'], [G1, 'gold']].flatMap(([[x, y], col]) => [{ t: 'line', x1: OX, y1: OY, x2: x, y2: y, col, w: 2.6, at: 5, dur: .3 }, { t: 'line', x1: x, y1: y, x2: 590, y2: y, col, w: 1.6, dash: [5, 6], at: 5, dur: .3 }, { t: 'mover', x, y, r: 9, col, at: 5 }, { t: 'mover', x: 590, y, r: 7, col, at: 5 }]) ] },
        { k: 'draw', h: 'Now write the angle in noughts and ones',
          n: "Write that angle as a share of the full circle, with noughts and ones. Doubling moves the point one place. What's in front of it is whole turns, so it drops out. One step, one digit gone. After ten steps, everything you measured is gone. Only digits you never knew are left. A computer keeps about fifty three. So after fifty steps there's only its rounding left. That's why our two lists came apart.",
          items: [
            { t: 'text', x: 176, y: 145, s: 'start', al: 'r', px: 20, at: 0 }, ...digits(120, 0, 0), { t: 'text', x: 176, y: 213, s: '1 step', al: 'r', px: 20, at: 1 }, ...digits(188, 1, 1), { t: 'text', x: 176, y: 281, s: '2 steps', al: 'r', px: 20, at: 3 }, ...digits(256, 2, 3), { t: 'text', x: 176, y: 349, s: '3 steps', al: 'r', px: 20, at: 3.5 }, ...digits(324, 3, 3.5),
            { t: 'text', x: 176, y: 433, s: '10 steps', al: 'r', px: 20, at: 4 }, ...digits(408, 10, 4),
            { t: 'brace', x1: 190, y1: 488, x2: 688, y2: 488, at: 4.4 }, { t: 'text', x: 440, y: 512, s: 'what you measured', al: 'c', col: 'dim', px: 19, at: 4.4 }, { t: 'brace', x1: 692, y1: 488, x2: 890, y2: 488, col: 'rose', at: 5 }, { t: 'text', x: 790, y: 512, s: 'what you never knew', al: 'c', col: 'rose', px: 19, at: 5 } ] },
        { k: 'def', term: 'Chaos',
          text: 'A rule without chance, whose values stay bounded and never repeat, and where tiny differences grow like $e^{\\lambda n}$ with $\\lambda > 0$. The Lyapunov exponent $\\lambda$ is the average of $\\ln|f^{\\prime}(x_n)|$ along the path. At $r = 4$: $\\lambda = \\ln 2$.',
          n: "So that's chaos. No chance in the rule. Values that stay within bounds and never repeat. And small differences that grow like e to the lambda n. Lambda is the average log of the slope along the path. Here it's log two: one doubling a step." },
        { k: 'q', q: 'In a chaotic rule, errors double at every step. You measure the start $100$ times more exactly. Your forecast now lasts longer by about',
          qn: 'In a chaotic rule, errors double at every step. You now measure the start a hundred times more exactly. How much longer does your forecast last?',
          o: ['$100$ times as long', '$100$ steps', '$50$ steps', '$7$ steps'], c: 3, a: 'About $7$ steps',
          w: ['$2^7 = 128$: seven doublings eat a factor of $100$', 'Better data adds time. It does not multiply it', '$50$ would be $100 \\div 2$, but doubling is not adding'],
          an: 'Seven steps. Two to the seven is a hundred and twenty eight, so seven doublings eat the whole improvement.' },
      ] },

      { t: 'The butterfly', sub: 'Three equations, and no forecast', s: [
        { k: 'draw', h: 'Three decimals',
          n: "Winter, nineteen sixty one. Edward Lorenz wants to see part of a computed weather again. So he types in the number from his printout, point five zero six, and goes for a coffee. When he's back, it's different weather. The machine had worked with point five zero six one two seven. The printout only had three decimals. That was enough.",
          items: [
            { t: 'line', x1: 90, y1: 310, x2: 900, y2: 310, col: 'axis', w: 1.8, at: 0 }, { t: 'line', x1: 90, y1: 490, x2: 90, y2: 135, col: 'axis', w: 1.8, at: 0 }, { t: 'text', x: 900, y: 503, s: 'time', al: 'r', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 104, y: 140, s: 'turning of the air', col: 'dim', px: 18, at: 0 },
            { t: 'path', pts: weather(1), col: 'gold', w: 3, at: 1, dur: 15 }, { t: 'path', pts: weather(1.001), col: 'blue', w: 3, at: 2, dur: 15 },
            { t: 'text', x: 330, y: 140, s: 'first run: $0.506127$', col: 'gold', px: 21, at: 4 }, { t: 'text', x: 620, y: 140, s: 'second run: $0.506$', col: 'blue', px: 21, at: 2 },
            { t: 'text', x: 190, y: 503, s: 'drawn with his later, simpler model', col: 'dim', px: 17, at: 5 } ] },
        { k: 'eq', h: 'The simplest weather there is',
          lines: ["x' = 10\\,(y - x)", "y' = x\\,(28 - z) - y", "z' = xy - \\tfrac83 z"],
          note: 'Resting points: $(0,0,0)$ and $(\\pm\\sqrt{72},\\ \\pm\\sqrt{72},\\ 27)$. All three are unstable.',
          n: "So he looked for the simplest equations that still do this. Air is warmed from below and turns over in rolls. Here x is how fast the roll turns, and its sign says which way. Then y and z describe the temperature. It has three resting points, still air and a steady roll each way, and none of them is stable." },
        { k: 'draw', h: 'It can\'t stop, and it can\'t run away',
          n: "So it circles one steady roll, wider and wider. Then it tips over, and circles the other. How many turns before it tips? Seven, one, three. Nobody can say. It seems to cross itself, but in space it passes over or under. Now a second start, somewhere else entirely. Another path, but the same shape. Weather is the path, climate the shape.",
          items: [
            { t: 'lorenz', cx: 470, cy: 318, s: 8.3, T: 34, steps: 3600, spin: 0, yaw: -.7, starts: [[1, 1, 20, 'gold']], dur: 19, at: 0, go: .1 },
            { t: 'lorenz', cx: 470, cy: 318, s: 8.3, T: 20, steps: 2400, spin: 0, yaw: -.7, starts: [[-4, 7, 38, 'blue']], dur: 8, at: 6, go: 6 },
            { t: 'text', x: 150, y: 480, s: 'roll one way', al: 'c', col: 'dim', px: 20, at: 1 }, { t: 'text', x: 800, y: 480, s: 'roll the other way', al: 'c', col: 'dim', px: 20, at: 2 },
            { t: 'text', x: 800, y: 150, s: 'the path: weather', al: 'c', col: 'gold2', px: 21, at: 8 }, { t: 'text', x: 800, y: 185, s: 'the shape: climate', al: 'c', col: 'green', px: 21, at: 8.5 } ] },
        { k: 'draw', h: 'It shrinks, and still it parts',
          n: "Now something odd. Take a small cloud of starts. After one unit of time, about a millionth of its volume is left. And yet neighbours fly apart. How? Think of pastry. Roll it out to twice the length, and press it to a third of the height. Fold it, and it fits again. Our two grains of flour are now twice as far apart. Fold again: four layers. Then eight, with gaps. Layers between layers, for ever. That's a strange attractor.",
          items: [
            { t: 'circle', x: 480, y: 320, r: 110, col: 'lime', fill: 'rgba(228,238,178,.3)', at: 1, until: 2 }, { t: 'circle', x: 480, y: 320, r: `3+107*exp(-1.3*${upTo(5)})`, col: 'lime', fill: 'rgba(228,238,178,.3)', at: 2, dur: .1, until: 5 }, { t: 'text', x: 480, y: 480, s: 'volume $\\times\\, e^{-41/3} \\approx 0.000001$', al: 'c', col: 'lime', px: 23, at: 2, until: 5 },
            { t: 'mover', x: `483+5*exp(0.9*${upTo(4.4)})`, y: 320, r: 7, col: 'gold', at: 3, until: 5 }, { t: 'mover', x: `477-5*exp(0.9*${upTo(4.4)})`, y: 320, r: 7, col: 'blue', at: 3, until: 5 }, { t: 'text', x: 480, y: 150, s: 'distance $\\times\\, e^{0.9} \\approx 2.5$', al: 'c', col: 'gold2', px: 23, at: 3, until: 5 },
            pastry(60, 275, 150, 0, 5), ...flour(60, 275, 150, 0, 5), { t: 'arrow', x1: 222, y1: 200, x2: 262, y2: 200, col: 'dim', w: 3, at: 6 },
            { t: 'rect', x: 275, y: 175, w: 300, h: 50, col: 'dim', fill: 'rgba(228,238,178,.55)', at: 6 }, ...[[.3, 'gold'], [.36, 'blue']].map(([u, c]) => ({ t: 'circle', x: 275 + 300 * u, y: 200, r: 6, fill: c, col: '#0e221b', w: 1.5, at: 6.4 })),
            { t: 'text', x: 425, y: 150, s: 'twice as long', al: 'c', px: 19, at: 6 }, { t: 'text', x: 425, y: 250, s: 'a third as high', al: 'c', px: 19, at: 6.6 },
            { t: 'arrow', x1: 590, y1: 200, x2: 630, y2: 200, col: 'dim', w: 3, at: 7 }, pastry(645, 275, 150, 1, 7), ...flour(645, 275, 150, 1, 8), { t: 'path', pts: Array.from({ length: 21 }, (_, i) => [f1(797 + 48 * Math.sin(i / 20 * PI)), f1(150 + 50 - 50 * Math.cos(i / 20 * PI))]), col: 'gold2', w: 2.6, dash: [6, 5], at: 7 }, { t: 'text', x: 860, y: 200, s: 'fold', col: 'gold2', px: 20, at: 7 },
            pastry(95, 490, 160, 2, 9), ...flour(95, 490, 160, 2, 9), { t: 'text', x: 175, y: 514, s: '4 layers', al: 'c', px: 19, at: 9 }, { t: 'arrow', x1: 285, y1: 410, x2: 365, y2: 410, col: 'dim', w: 3, at: 10 },
            pastry(395, 490, 160, 3, 10), ...flour(395, 490, 160, 3, 10), { t: 'text', x: 475, y: 514, s: '8 layers', al: 'c', px: 19, at: 10 }, { t: 'arrow', x1: 585, y1: 410, x2: 665, y2: 410, col: 'dim', w: 3, at: 11 },
            pastry(695, 490, 160, 6, 11), { t: 'text', x: 775, y: 514, s: '64 layers', al: 'c', px: 19, at: 11 } ] },
        { k: 'calc', h: 'How long is the forecast good?', q: 'On the butterfly, errors grow like $e^{0.9t}$. You know the start to within $10^{-4}$, and the whole picture is $20$ wide. When is the forecast worthless? How much do you gain by measuring $1000$ times better?',
          qn: 'On the butterfly, errors grow like e to the zero point nine t. You know the start to within one ten thousandth, and the picture is twenty wide. When is the forecast worthless? And what does measuring a thousand times better buy you?',
          fig: [
            { t: 'line', x1: 620, y1: 460, x2: 905, y2: 460, col: 'axis', w: 2, step: 0 }, { t: 'line', x1: 620, y1: 460, x2: 620, y2: 150, col: 'axis', w: 2, step: 0 }, { t: 'text', x: 905, y: 484, s: 'time', al: 'r', col: 'dim', px: 18, step: 0 }, { t: 'text', x: 620, y: 130, s: 'error (each line: ten times more)', col: 'dim', px: 17, step: 0 },
            ...Array.from({ length: 8 }, (_, i) => ({ t: 'line', x1: 620, y1: 430 - 30 * i, x2: 905, y2: 430 - 30 * i, col: 'rgba(228,238,178,.14)', w: 1.2, step: 0 })),
            { t: 'line', x1: 620, y1: f1(430 - 30 * 8.301), x2: 905, y2: f1(430 - 30 * 8.301), col: 'rose', w: 2.4, dash: [7, 6], step: 0 }, { t: 'text', x: 632, y: 162, s: '$20$: worthless', col: 'rose', px: 18, step: 0 },
            { t: 'line', x1: 620, y1: 340, x2: f1(620 + 12.5 * 13.562), y2: f1(430 - 30 * 8.301), col: 'blue', w: 3.4, step: 1 }, { t: 'line', x1: f1(620 + 12.5 * 13.562), y1: 181, x2: f1(620 + 12.5 * 13.562), y2: 460, col: 'blue', w: 1.6, dash: [5, 5], step: 1 }, { t: 'text', x: f1(620 + 12.5 * 13.562), y: 484, s: '$13.6$', al: 'c', col: 'blue', px: 18, step: 1 },
            { t: 'line', x1: 620, y1: 430, x2: f1(620 + 12.5 * 21.238), y2: f1(430 - 30 * 8.301), col: 'gold', w: 3.4, step: 2 }, { t: 'line', x1: f1(620 + 12.5 * 21.238), y1: 181, x2: f1(620 + 12.5 * 21.238), y2: 460, col: 'gold', w: 1.6, dash: [5, 5], step: 2 }, { t: 'text', x: 838, y: 440, s: '$+7.7$', al: 'c', col: 'gold', px: 18, step: 2 } ],
          steps: [
            { s: '$10^{-4}\\,e^{0.9t} = 20$', why: 'worthless: the error is as wide as the picture', n: 'It\'s worthless when the error is as wide as the picture. So set the growing error equal to twenty.' },
            { s: '$t = \\dfrac{\\ln(200\\,000)}{0.9} \\approx 13.6$', why: 'divide, then take logs', n: 'Divide, and take logs. The log of two hundred thousand, over zero point nine, is thirteen point six.' },
            { s: 'Gain: $\\dfrac{\\ln 1000}{0.9} \\approx 7.7$', why: 'the same gain, every time you improve by $1000$', n: "A thousand times better adds log a thousand over zero point nine: only seven point seven. And the next thousand adds the same again." } ] },
        { k: 'q', q: 'Which of these smooth rules can be chaotic?',
          qn: 'Which of these smooth rules can be chaotic?',
          o: ["One equation, $x' = f(x)$", "Two equations, $x' = f(x,y)$ and $y' = g(x,y)$", 'A map of one variable, $x_{n+1} = f(x_n)$', 'None: chaos needs at least three variables'], c: 2, a: 'The map, $x_{n+1} = f(x_n)$',
          w: ['On a line, a flow can only go one way', 'In the plane a path can\'t cross itself: its own track traps it', 'A flow needs three variables. A map jumps, so one is enough: the moths did it'],
          an: "The map. On a line, a flow can only go one way. In the plane its path can't cross itself, so its own track walls it in. In space there's room to pass over and under. So three for a flow, one for a map." },
      ] },

      { t: 'Layers between layers', sub: 'Dimension 0.63, and z squared plus c', s: [
        { k: 'draw', h: 'Count the copies',
          n: "How big is that stack of layers? Cut through it, and all the layers together have length zero. So count copies instead. A line is three copies, each three times smaller. A square is nine. That's three to the one, and three to the two. So the exponent is the dimension. Now the cut through the pastry. Two copies, three times smaller. So D is zero point six three. More than points, less than a line.",
          items: [
            ...[0, 1, 2].map(i => ({ t: 'line', x1: 90 + 92 * i, y1: 145, x2: 170 + 92 * i, y2: 145, col: ['gold', 'blue', 'rose'][i], w: 7, at: 3 })), { t: 'text', x: 420, y: 145, s: '3 copies', px: 22, at: 3 }, { t: 'text', x: 620, y: 145, s: '$3 = 3^1$', px: 25, col: 'gold2', at: 5 },
            ...Array.from({ length: 9 }, (_, i) => ({ t: 'rect', x: 155 + 46 * (i % 3), y: 190 + 46 * Math.floor(i / 3), w: 40, h: 40, col: 'dim', lw: 1.6, fill: 'rgba(140,200,255,.3)', at: 4 })), { t: 'text', x: 420, y: 256, s: '9 copies', px: 22, at: 4 }, { t: 'text', x: 620, y: 256, s: '$9 = 3^2$', px: 25, col: 'gold2', at: 5.5 },
            ...[1, 2, 3, 4].flatMap((n, j) => layers(n - 1).map(([a, b]) => ({ t: 'line', x1: f1(90 + 264 * a), y1: 372 + 32 * j, x2: f1(90 + 264 * b), y2: 372 + 32 * j, col: 'lime', w: 7, at: 7 + j * .2, dur: .6 }))),
            { t: 'rect', x: 80, y: 392, w: 108, h: 92, col: 'gold', lw: 2, at: 8 }, { t: 'rect', x: 256, y: 392, w: 108, h: 92, col: 'gold', lw: 2, at: 8 }, { t: 'text', x: 420, y: 420, s: '2 copies', px: 22, at: 8 }, { t: 'text', x: 620, y: 400, s: '$2 = 3^D$', px: 25, col: 'gold2', at: 9 }, { t: 'text', x: 620, y: 455, s: '$D = \\dfrac{\\ln 2}{\\ln 3} \\approx 0.63$', px: 25, col: 'gold', at: 9.5 } ] },
        { k: 'draw', h: 'The Koch curve',
          n: "Now put a bump on a line. Three thirds become four. Do that to every piece. And again. Four copies, each three times smaller. Log four over log three is one point two six. Every step makes it a third longer, so the length has no end. Coasts are like that: the shorter your ruler, the longer Britain gets.",
          items: [
            { t: 'koch', cx: 480, cy: 250, w: 760, lab: 0, seq: [{ n: 0 }, { n: 1, at: 1 }, { n: 2, at: 2 }, { n: 3, at: 3 }, { n: 5, at: 4 }], at: 0 },
            { t: 'text', x: 110, y: 400, s: '$4 = 3^D$', col: 'gold2', px: 25, at: 4 }, { t: 'text', x: 110, y: 460, s: '$D = \\dfrac{\\ln 4}{\\ln 3} \\approx 1.26$', col: 'gold', px: 25, at: 5 }, { t: 'text', x: 520, y: 430, s: 'length $\\left(\\dfrac43\\right)^n \\to \\infty$', col: 'rose', px: 25, at: 6 } ] },
        { k: 'draw', h: 'Square, add, repeat',
          n: "One last rule. Start at zero. Square it, add c, and repeat. With c equal to one: zero, one, two, five, twenty six. It's gone. With c equal to minus one: zero, minus one, zero, minus one. It stays. Now let c be any complex number, and paint it black if it stays. Once the size is past two it never comes back. Go in, as deep as you like. The edge never gets simpler.",
          items: [
            { t: 'mandel', cx: 310, cy: 312, w: 500, hh: 390, at0: [-.65, 0], span: 3.5, seq: [{ x: -.7435, y: .1314, span: .012, at: 9, dur: 8 }], at: 0 },
            { t: 'text', x: 590, y: 140, s: '$z_0 = 0$', px: 24, at: 1 }, { t: 'text', x: 590, y: 182, s: '$z_{n+1} = z_n^2 + c$', col: 'gold2', px: 26, at: 2 },
            { t: 'text', x: 590, y: 250, s: '$c = 1$: $\\ 0, 1, 2, 5, 26$', col: 'rose', px: 22, at: 3 }, { t: 'circle', x: f1(310 + 1.65 * 142.86), y: 312, r: 8, fill: 'rose', col: 'ink', w: 2, at: 4, until: 9 },
            { t: 'text', x: 590, y: 300, s: '$c = -1$: $\\ 0, -1, 0, -1$', col: 'green', px: 22, at: 5 }, { t: 'circle', x: f1(310 - .35 * 142.86), y: 312, r: 8, fill: 'green', col: 'ink', w: 2, at: 6, until: 9 },
            { t: 'text', x: 590, y: 370, s: 'black: stays', px: 21, at: 7 }, { t: 'text', x: 590, y: 408, s: 'colours: how fast it leaves', px: 21, at: 7.6 }, { t: 'text', x: 590, y: 456, s: '$|z_n| > 2$: gone for good', col: 'rose', px: 21, at: 8 } ] },
        { k: 'draw', h: 'You have seen this before',
          n: "Now look underneath. Walk c along the middle line, from right to left, and mark where the numbers end up. In the heart, one value. In the disc, two. Then four, eight, and a cloud. It's the moths! Shift and stretch x, and their rule turns into z squared plus c. Even the gap with three values is here. It's that little black island on the left. The same rule all along.",
          items: [
            { t: 'mandel', cx: 400, cy: 197, w: 640, hh: 186, at0: [-.85, 0], span: 2.6, at: 0 }, { t: 'art', x: 0, y: 100, paths: [{ d: tree, fill: 'gold' }], at: 1 },
            { t: 'line', x1: WX, y1: 106, x2: WX, y2: 508, col: 'blue', w: 2.4, at: 1.4, dur: .4 },
            { t: 'line', x1: 80, y1: 405, x2: 720, y2: 405, col: 'rgba(228,238,178,.25)', w: 1.4, at: 1 }, { t: 'text', x: 738, y: 130, s: '$z^2 + c$', px: 24, at: 0 }, { t: 'text', x: 738, y: 330, s: 'where it ends up', col: 'gold', px: 19, at: 1 },
            { t: 'text', x: f1(MX(-.12)), y: 486, s: '1', al: 'c', col: 'green', px: 22, at: 2 }, { t: 'text', x: f1(MX(-1)), y: 486, s: '2', al: 'c', col: 'green', px: 22, at: 3 }, { t: 'text', x: f1(MX(-1.31)), y: 486, s: '4', al: 'c', col: 'green', px: 22, at: 4 },
            { t: 'text', x: 738, y: 190, s: '$c = \\dfrac r2 - \\dfrac{r^2}4$', col: 'gold2', px: 24, at: 6 }, { t: 'circle', x: f1(MX(-1.755)), y: 197, r: 15, col: 'rose', w: 3, at: 8 }, { t: 'text', x: f1(MX(-1.755)), y: 312, s: '3', al: 'c', col: 'rose', px: 22, at: 7 } ] },
        { k: 'q', q: 'Cut a square into $9$ and throw the middle one away. Do the same with each of the $8$ left, for ever. What is its dimension?',
          qn: 'Cut a square into nine and throw away the middle one. Do the same with each of the eight left, for ever. What is its dimension?',
          o: ['$\\dfrac{\\ln 3}{\\ln 8} \\approx 0.53$', '$\\dfrac{\\ln 8}{\\ln 3} \\approx 1.89$', '$2$', '$\\dfrac83 \\approx 2.67$'], c: 1, a: '$D = \\dfrac{\\ln 8}{\\ln 3} \\approx 1.89$',
          fig: [0, 1, 2].map(n => { const S = 300, x0 = 620, y0 = 150, R = []; const go = (x, y, s, k) => { if (k === n) { const h = s / 3; R.push(`M${f1(x + h)} ${f1(y + h)}h${f1(h)}v${f1(h)}h${f1(-h)}z`); return; } for (let i = 0; i < 9; i++) if (i !== 4) go(x + i % 3 * s / 3, y + Math.floor(i / 3) * s / 3, s / 3, k + 1); }; go(x0, y0, S, 0); return { t: 'art', x: 0, y: 0, paths: (n ? [] : [{ d: `M${x0} ${y0}h${S}v${S}h${-S}z`, fill: 'gold' }]).concat([{ d: R.join(''), fill: '#0e221b' }]) }; }),
          w: ['$8$ copies, each $3$ times smaller: $8 = 3^D$', 'Check: between a line ($1$) and a square ($2$)', '$0.53$ is the fraction upside down: less than a line, impossible here', '$2$ is the full square, and nothing is left of its area'],
          an: "One point eight nine. Eight copies, each three times smaller. Check the size: it must lie between a line and a square. Zero point five three is the fraction upside down." },
      ] },

      { t: 'Exam practice', sub: 'One map, from start to finish', s: [
        { k: 'tip', h: 'Say "size", and earn the mark',
          p: 'For any map: solve $f(x) = x$, work out $f^{\\prime}$ there, and write "$|f^{\\prime}(x^*)| < 1$, so it attracts". A black point in a picture of the Mandelbrot set proves nothing: it may still leave later.',
          n: 'Exam tip. For any map, solve f of x equals x, find the slope there, and write the word size. And never say a computer proved that a point is black: it only hasn\'t left yet.' },
        { k: 'tip', oly: true, h: 'A start that comes back after three steps',
          p: 'For $r = 4$ put $x = \\sin^2\\theta$. Each step doubles $\\theta$. Period 3: $\\sin^2 8\\theta = \\sin^2\\theta$, so try $8\\theta = \\theta + \\pi$, $\\theta = \\tfrac\\pi7$. Then $0.188 \\to 0.611 \\to 0.950 \\to 0.188$. Period 3 forces a cycle of every length (Sharkovskii 1964; Li and Yorke 1975).',
          n: "At r equal to four, find a start that comes back after three steps. Write x as sine squared of theta. Three steps make it eight theta. Sine squared doesn't notice a half turn, so let eight theta be theta plus pi. Theta is a seventh of pi." },
        { k: 'xq', ctx: 'A map is given by $x_{n+1} = x_n^2 + c$, where $c$ is a real number.',
          ctxn: 'A map is given by x squared plus c, where c is a real number.',
          parts: [
            { q: 'For $c = -0.56$, find both fixed points and decide for each whether it attracts.', qn: 'For c equal to minus zero point five six, find both fixed points, and decide for each whether it attracts.', m: 4,
              a: ['M1 $x^2 - x - 0.56 = 0$', 'A1 $x = 1.4$ and $x = -0.4$', 'M1 $f^{\\prime}(x) = 2x$: slopes $2.8$ and $-0.8$', 'A1 $|2.8| > 1$ repels, $|{-0.8}| < 1$ attracts'], w: 'The word "size", or the bars, is needed for the last mark.',
              an: 'The solutions are one point four and minus zero point four. The slope is two x: two point eight repels, and minus zero point eight attracts, because its size is below one.' },
            { q: 'A cycle of two values $p$ and $q$ has $p + q = -1$ and $pq = c + 1$. For which $c$ does it attract?', qn: 'A cycle of two values, p and q, has sum minus one and product c plus one. For which c does it attract?', m: 3,
              a: ['M1 two steps multiply the error by $2p \\cdot 2q$', 'A1 $= 4(c+1)$', 'A1 $|4(c+1)| < 1$: $-1.25 < c < -0.75$'], w: 'That is the disc beside the heart in the Mandelbrot set.',
              an: 'Two steps multiply the error by two p times two q, which is four times c plus one. Its size is below one for c between minus one point two five and minus zero point seven five: the disc next to the heart.' } ] },
        { k: 'sum', h: 'What to take with you',
          p: ['A map multiplies errors by its slope: $|f^{\\prime}(x^*)| < 1$ attracts', 'One value, two, four, eight, then chaos', 'Chaos has no chance in it: $\\text{error} \\approx \\delta\\, e^{\\lambda t}$', 'Better data adds time: $\\dfrac1\\lambda \\ln(\\text{how much better})$', 'Stretch and fold gives layers: $D = \\dfrac{\\ln N}{\\ln s}$'],
          n: "So, the slope tells you whether a rule settles. Push it, and one value becomes two, then four, then chaos. That isn't luck: it brings up digits you never had. Better data buys you a little time. Stretching and folding leaves layers for ever. And our two lists? Each runs close to a true path, just from a slightly different start." },
      ] },
    ],
  });
})();
