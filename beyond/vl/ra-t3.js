// Real Analysis, topic 3 — Adding up without end. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: boxes that fit and what works green, the gap and what goes wrong rose, the functions f_n blue, the limit and the area gold, the tube violet.
(function () {
  const r1 = v => +v.toFixed(1), rng = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const upTo = T => `((t+${T}-abs(t-${T}))/2)`;                                             // time that stops at T
  const box = (x, y, w, h, a, b, c, d) => ({ X: v => r1(x + (v - a) / (b - a) * w), Y: v => r1(y + h - (v - c) / (d - c) * h), EX: e => `(${x - a * w / (b - a)}+${w / (b - a)}*(${e}))`, EY: e => `(${y + h + c * h / (d - c)}-${h / (d - c)}*(${e}))`, g: { t: 'graph', x, y, w, h, xr: [a, b], yr: [c, d] } });
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o), ln = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o), dot = (x, y, o) => Object.assign({ t: 'circle', x, y, r: 6 }, o, { fill: (o || {}).col || 'ink' });
  const tx = (B, v, s, o) => [ln(B.X(v), B.Y(0) - 5, B.X(v), B.Y(0) + 5, Object.assign({ col: 'dim', w: 1.6 }, o)), T(B.X(v), B.Y(0) + 19, `$${s}$`, Object.assign({ al: 'c', col: 'dim', px: 17 }, o))], ty = (B, v, s, o) => [ln(B.X(0) - 5, B.Y(v), B.X(0) + 5, B.Y(v), Object.assign({ col: 'dim', w: 1.6 }, o)), T(B.X(0) - 12, B.Y(v), `$${s}$`, Object.assign({ al: 'r', col: 'dim', px: 17 }, o))];
  // a curve whose shape depends on the time: pieces of line between moving points
  const live = (B, xs, f, o) => xs.slice(1).map((x, i) => ln(B.X(xs[i]), B.EY(f(xs[i])), B.X(x), B.EY(f(x)), Object.assign({ dur: 0.1, w: 3.4 }, o)));
  const rect = (x, y, w, h) => `M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}Z`, art = (d, fill, o) => Object.assign({ t: 'art', x: 0, y: 0, paths: [{ d, fill, col: 'rgba(10,25,20,.9)', w: 1.2 }] }, o);

  // the triangle of paint: height n on [0, 2/n]
  const P = box(90, 120, 470, 380, 0, 2, 0, 10.5), up = '(0.5*(1+sign(u))*u)';
  const paint = (N, o) => rng(60, i => { const u = (i + .5) / 60; return ln(P.EX(`${r1(2 * u * 1000) / 1000}/${N}`), P.Y(0), P.EX(`${r1(2 * u * 1000) / 1000}/${N}`), P.EY(`${(2 * Math.min(u, 1 - u)).toFixed(4)}*${N}`), Object.assign({ col: 'rgba(232,189,98,.55)', w: 5, dur: 0.1 }, o)); })
    .concat([ln(P.X(0), P.Y(0), P.EX(`1/${N}`), P.EY(N), Object.assign({ col: 'gold', w: 3, dur: 0.1 }, o)), ln(P.EX(`1/${N}`), P.EY(N), P.EX(`2/${N}`), P.Y(0), Object.assign({ col: 'gold', w: 3, dur: 0.1 }, o))]);
  const NB = `(1+${upTo(2.5)}/2.5+8*(${upTo(10)}-${upTo(4.5)})/5.5)`, NC = `(1+9*${upTo(9)}/9)`;
  // height of the paint at the spot x = 1/2, never below zero
  const AT = (() => { const a = `(0.5*${NC}^2)`, b = `(2*${NC}-0.5*${NC}^2)`, m = `((${a}+${b}-abs(${a}-${b}))/2)`; return `((${m}+abs(${m}))/2)`; })();

  // the wobbly curve and its staircases
  const W = box(80, 130, 560, 360, 0, 4, 0, 4), wf = x => 1.5 + Math.sin(1.9 * x) + 0.4 * x, WI = (() => { let s = 0; for (let i = 0; i < 4000; i++) s += wf((i + .5) / 1000) / 1000; return s; })();
  const stairs = n => { const d = 4 / n; let L = 0, U = 0, lo = '', gap = ''; for (let i = 0; i < n; i++) { const v = rng(401, j => wf((i + j / 400) * d)), a = Math.min(...v), b = Math.max(...v); L += a * d; U += b * d; lo += rect(W.X(i * d), W.Y(a), 560 / n, W.Y(0) - W.Y(a)); gap += rect(W.X(i * d), W.Y(b), 560 / n, W.Y(a) - W.Y(b)); } return { L, U, lo, gap }; };
  const level = (n, a, g, off) => { const s = stairs(n); return [art(s.lo, 'rgba(159,224,182,.5)', { at: a, until: off }), art(s.gap, 'rgba(246,165,138,.55)', { at: g, until: off }), T(690, 235, `$L = ${s.L.toFixed(2)}$`, { col: 'green', px: 28, at: a + .3, until: off }), T(690, 295, `$U = ${s.U.toFixed(2)}$`, { col: 'rose', px: 28, at: g + .3, until: off }), T(690, 350, `${n} pieces`, { col: 'dim', at: a + .3, until: off })]; };

  // a rising function with jumps, 1 to 7 on [0, 3], in 8 pieces
  const J = box(90, 120, 480, 345, 0, 8, 0, 7.4), jv = [1, 1.35, 1.8, 3.2, 3.5, 4, 5.6, 6.1, 7];
  const jbits = [[[0, 1], [1, 1.35], [2, 1.8], [2.5, 2.05]], [[2.5, 2.95], [3, 3.2], [4, 3.5], [5, 4], [5.4, 4.3]], [[5.4, 5.35], [6, 5.6], [7, 6.1], [8, 7]]];
  const S3 = `(${upTo(2.6)}/2.6)`, EASE = `(${S3}^2*(3-2*${S3}))`;

  // 1/q at the fraction p/q
  const gcd = (a, b) => b ? gcd(b, a % b) : a, TH = box(590, 130, 330, 340, 0, 1, 0, 1.05), disc = (x, y, r) => `M${r1(x - r)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const fr = (a, b) => { let d = ''; for (let q = a; q <= b; q++) for (let p = 0; p <= q; p++) if (gcd(p, q) === 1) d += disc(TH.X(p / q), TH.Y(1 / q), q < 8 ? 4 : 3); return d; };
  const frx = (() => { const a = []; for (let q = 1; q <= 10; q++) for (let p = 0; p <= q; p++) if (gcd(p, q) === 1) a.push(p / q); return a; })();

  // the strip that gives the slope of the area: f = 1 + x²/4, x = 1.8
  const A = box(90, 130, 480, 360, 0, 4, 0, 4.4), af = e => `1+0.25*(${e})^2`, X0 = 1.8;
  const strip = (H, o) => rng(36, i => { const u = ((i + .5) / 36).toFixed(4), e = `${X0}+${u}*${H}`; return ln(A.EX(e), A.Y(0), A.EX(e), A.EY(af(e)), Object.assign({ col: 'rgba(232,189,98,.5)', w: 6, dur: 0.1 }, o)); });
  const levels = (H, o) => [ln(A.X(0.9), A.EY(af(`${X0}+${H}`)), A.EX(`${X0}+${H}`), A.EY(af(`${X0}+${H}`)), Object.assign({ col: 'rose', w: 2.6, dash: [7, 6], dur: 0.3 }, o)), ln(A.X(0.9), A.Y(1 + X0 * X0 / 4), A.EX(`${X0}+${H}`), A.Y(1 + X0 * X0 / 4), Object.assign({ col: 'green', w: 2.6, dash: [7, 6], dur: 0.3 }, o))];
  const avg = (H, o) => ln(A.X(0.9), A.EY(`1+(3*${X0 * X0}+3*${X0}*${H}+${H}^2)/12`), A.EX(`${X0}+${H}`), A.EY(`1+(3*${X0 * X0}+3*${X0}*${H}+${H}^2)/12`), Object.assign({ col: 'gold', w: 4, dur: 0.3 }, o));
  const HS = `(1.5-1.45*${upTo(7)}/7)`;

  // powers of x
  const Q = box(80, 120, 470, 375, 0, 1, 0, 1.05), xs = rng(51, i => 1 - (1 - i / 50) ** 2), NP = `exp(0.4*${upTo(11)})`, pw = N => x => x === 0 ? '0' : x === 1 ? '1' : `${x.toFixed(5)}^${N}`;
  // the two tubes
  const TL = box(60, 150, 390, 320, 0, 6, 0, 3), TR = box(520, 150, 390, 320, 0, 1, -0.3, 1.1), tf = x => 1.5 + 0.55 * Math.sin(x), DE = '(0.75*exp(-0.3*t))', NT = `(3+37*${upTo(12)}/12)`;
  const band = (B, a, b, f, e) => rng(61, i => { const x = a + (b - a) * i / 60; return [B.X(x), B.Y(f(x) + e)]; });
  // one of the four curves n x e^(-n x)
  const BU = box(595, 150, 320, 300, 0, 2, 0, 0.45);
  // three thirds of epsilon
  const E = box(90, 120, 780, 380, 0, 10, 0, 10), ef = x => 7.2 - 0.035 * (x - 1) ** 2 + 0.5 * Math.sin(0.7 * x), eg = x => ef(x) - 2.1 - 0.45 * Math.sin(1.3 * x + 1), xa = 3.2, xb = 6.8;
  // sine waves that flatten and steepen
  const SW = box(80, 130, 480, 350, 0, 3.1416, -1.15, 1.15), NW = `(1+29*${upTo(12)}/12)`;
  // cos kx over k squared
  const CO = box(60, 130, 500, 350, -8, 8, -1.1, 1.9), cs = n => rng(n, k => `cos(${k + 1}*x)/${(k + 1) ** 2}`).join('+');
  const over = (B, f, col, o) => Object.assign({}, B.g, { acol: 'rgba(0,0,0,0)', fns: [{ f, col, w: 3.4 }] }, o);

  BVL.add('ra-t3', {
    title: 'Adding up without end',
    intro: 'Squeeze a triangle of area one against a wall, and in the end there is nothing anywhere. To find the missing area you need to know what an area is, what it means for functions to converge, and when you may swap two limits.',
    chapters: [
      { t: 'The paint that vanished', sub: 'One litre, then nothing', s: [
        { k: 'draw', h: 'Where does the area go?',
          n: "Here's a triangle of paint, and its area is one. Squeeze it against the wall: half as wide, twice as tall. Still one. Keep going. Now start again, and stand at this green spot. The paint above you rises, then falls, then it's gone for good. And that happens at every spot, however close to the wall. So in the end there's no paint anywhere. But the area was one, every single time. Where did it go?",
          items: [
            { ...P.g, at: 0 }, ...tx(P, 1, '1', { at: 0 }), ...tx(P, 2, '2', { at: 0 }), T(582, 498, '$x$', { col: 'dim', at: 0 }),
            ...paint('1', { at: 0, until: 1 }), ...paint(NB, { at: 1, until: 4 }), ...paint(NC, { at: 4 }),
            T(600, 165, 'width $\\dfrac2n$, height $n$', { px: 24, at: 1 }), T(600, 250, 'area $= \\dfrac12\\cdot\\dfrac2n\\cdot n = 1$', { px: 24, col: 'gold', at: 2 }),
            ln(P.X(.5), P.Y(0), P.X(.5), P.Y(10), { col: 'green', w: 2, dash: [5, 6], at: 4 }), { t: 'mover', x: P.X(.5), y: P.EY(AT), r: 9, col: 'green', at: 4 },
            T(P.X(.5) + 14, 140, 'the paint above this spot', { col: 'green', px: 19, at: 4 }),
            T(600, 350, 'at every $x$: $\\;f_n(x)\\to 0$', { px: 24, col: 'green', at: 6 }), T(600, 425, 'area: $\\;1 \\to \\;?$', { px: 26, col: 'rose', at: 8 } ) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say exactly what an area is', 'Decide which functions have one', 'Tell two kinds of convergence apart', 'Swap a limit and an integral, and defend it'],
          n: "Nobody cheated. We swapped two limits, and that isn't always allowed. An integral is a limit too, so that's where we start." },
      ] },

      { t: 'Trapped between two staircases', sub: 'What Riemann meant by area', s: [
        { k: 'draw', h: 'Too small, too big, and no room left',
          n: "What's the area under a wobbly curve? Cut the base into pieces. On each, find the lowest the function gets, and stand a box that high. They add up to L, which is surely too small. Now go up to the highest value instead. That adds the rose parts, and gives U, surely too big. Cut finer. L can only rise, and U can only fall. So the area is the one number that's always in between.",
          items: [
            { ...W.g, fns: [{ f: '1.5+sin(1.9*x)+0.4*x', col: 'ink', w: 4 }], at: 0 }, T(660, 488, '$x$', { col: 'dim', at: 0 }), T(W.X(1.45), W.Y(3.05), '$f$', { px: 26, at: 0 }),
            ...level(8, 2, 5, 6), ...level(16, 6, 6, 7), ...level(32, 7, 7, 7.7), ...level(64, 7.7, 7.7),
            T(690, 430, `area $= ${WI.toFixed(2)}$`, { px: 28, col: 'gold', at: 8 }) ] },
        { k: 'eq', h: 'When does $f$ have an integral?',
          lines: ['L(f,P) \\;\\le\\; \\int_a^b f \\;\\le\\; U(f,P) \\quad\\text{for every set of cuts } P', '\\text{for every } \\varepsilon>0 \\text{ some } P \\text{ has}\\quad U(f,P)-L(f,P)<\\varepsilon'], box: 1,
          note: 'Highest means supremum, lowest means infimum: they exist for every bounded $f$.',
          n: "If exactly one number fits between every L and every U, that's the integral. And here's the handy part: you don't have to know the number. Just find, for each epsilon, one set of cuts that makes the gap smaller than epsilon." },
        { k: 'draw', h: 'Rising is enough, jumps and all',
          n: "Try something ugly. This function always rises, but it jumps when it likes. On each piece, the lowest value is at the left end, and the highest is at the right. So each gap starts where the last one stopped. Slide them together, and they stack into a column: as tall as the whole rise, and one piece wide. Halve the pieces, and it's half as wide. Halve again. So every rising function has an integral.",
          items: [
            { ...J.g, at: 0 }, T(586, 490, '$x$', { col: 'dim', at: 0 }), ...rng(9, i => ln(J.X(i), J.Y(0) - 5, J.X(i), J.Y(0) + 5, { col: 'dim', w: 2, at: 2 })),
            ...jbits.map((b, i) => ({ t: 'path', pts: b.map(q => [J.X(q[0]), J.Y(q[1])]), col: 'ink', w: 4.4, at: 1 + i * .15 })),
            T(J.X(0), J.Y(0) + 24, '$a$', { al: 'c', at: 2 }), T(J.X(8), J.Y(0) + 24, '$b$', { al: 'c', at: 2 }),
            ...rng(8, i => art(rect(J.X(i), J.Y(jv[i + 1]), 60, J.Y(jv[i]) - J.Y(jv[i + 1])), 'rgba(246,165,138,.5)', { at: 2.3, until: 4, dim: true })),
            ...rng(8, i => art(rect(J.X(i), J.Y(jv[i + 1]), 60, J.Y(jv[i]) - J.Y(jv[i + 1])), 'rgba(246,165,138,.75)', { x: `${640 - J.X(i)}*${EASE}`, at: 4, dur: .2 })),
            { t: 'brace', x1: 622, y1: J.Y(7), x2: 622, y2: J.Y(1), col: 'gold', at: 4.5 }, T(640, 112, '$f(b)-f(a)$', { col: 'gold', px: 20, at: 4.5 }), T(670, J.Y(1) + 32, '$\\dfrac{b-a}{n}$', { al: 'c', px: 20, at: 4.7 }),
            art(rect(760, J.Y(7), 30, J.Y(1) - J.Y(7)), 'rgba(246,165,138,.75)', { at: 5 }), art(rect(850, J.Y(7), 15, J.Y(1) - J.Y(7)), 'rgba(246,165,138,.75)', { at: 6 }), T(857, 490, 'gap $\\to 0$', { al: 'c', col: 'green', px: 22, at: 7 }) ] },
        { k: 'q', q: '$f$ rises on $[0,3]$, from $f(0)=1$ to $f(3)=7$. How many equal pieces make $U-L = 0.01$?',
          qn: 'A function rises from one to seven on the interval from nought to three. How many equal pieces make the gap exactly one hundredth?',
          o: ['$300$', '$600$', '$1800$', '$2100$'], c: 2, a: '$n = 1800$',
          w: ['The gaps stack to height $7-1=6$ and width $\\tfrac3n$', '$6\\cdot\\tfrac3n = 0.01$ gives $n = 1800$', '$300$ forgets the height, $600$ forgets that the base is $3$ long', '$2100$ uses the top, $7$, instead of the rise, $6$'],
          an: 'Eighteen hundred. The column is six tall and three over n wide, so eighteen over n is a hundredth. Twenty one hundred uses the height, seven, where only the rise counts.' },
      ] },

      { t: 'How bad can a function be?', sub: 'One that fails, and one that should have', s: [
        { k: 'draw', h: 'Zoom in, and nothing changes',
          n: "Let's break it. D is one at every fraction, and nought at every other number. Take a piece of the line, and put it under a magnifier. There are fractions in it, so the highest value is one. There are other numbers too, so the lowest is nought. Shrink the piece. The view never changes! So U is stuck at one, L is stuck at nought, and D has no Riemann integral.",
          items: [
            ln(80, 210, 880, 210, { col: 'dim', w: 2, at: 0 }), art(rng(81, i => disc(80 + i * 10, 140, 2.6)).join(''), 'gold', { at: 1 }), art(rng(80, i => disc(85 + i * 10, 210, 2.6)).join(''), 'blue', { at: 1.5 }),
            T(68, 140, '$1$', { al: 'r', at: 1 }), T(68, 210, '$0$', { al: 'r', at: 1 }), T(900, 140, '$D$', { px: 24, at: 1 }),
            ...[['', 2, 5], ['x', 5, undefined]].flatMap(([m, at, until]) => { const h = m ? `(110*exp(-0.5*${upTo(8)}))` : '110'; return [ln(`560-${h}`, 120, `560-${h}`, 228, { col: 'ink', w: 2.6, at, until, dur: .2 }), ln(`560+${h}`, 120, `560+${h}`, 228, { col: 'ink', w: 2.6, at, until, dur: .2 }), ln(`560-${h}`, 228, 120, 300, { col: 'dim', w: 1.8, dash: [6, 6], at, until, dur: .2 }), ln(`560+${h}`, 228, 840, 300, { col: 'dim', w: 1.8, dash: [6, 6], at, until, dur: .2 })]; }),
            { t: 'rect', x: 120, y: 300, w: 720, h: 190, col: 'ink', lw: 2.4, at: 2 }, art(rng(60, i => disc(134 + i * 11.8, 330, 4)).join(''), 'gold', { at: 3 }), art(rng(60, i => disc(139 + i * 11.7, 460, 4)).join(''), 'blue', { at: 4 }),
            T(480, 360, 'highest $= 1$', { al: 'c', col: 'gold', px: 22, at: 3 }), T(480, 430, 'lowest $= 0$', { al: 'c', col: 'blue', px: 22, at: 4 }),
            T(480, 395, '$U - L = 1$, whatever you cut', { al: 'c', col: 'rose', px: 22, at: 7 }) ] },
        { k: 'calc', h: 'A jump at every fraction', q: 'Let $f\\!\\left(\\frac pq\\right)=\\frac1q$ for fractions in lowest terms, and $f(x)=0$ for every other $x$ in $[0,1]$. Is $f$ integrable?',
          qn: 'At a fraction in lowest terms, let f be one over its denominator. At every other number, let f be nought. So f jumps at every fraction. Does it have an integral from nought to one?',
          fig: [
            TH.g, ...tx(TH, 1, '1'), ...ty(TH, 1, '1'), ...ty(TH, .5, '\\tfrac12'), T(935, 468, '$x$', { col: 'dim' }), art(fr(1, 10), 'gold', {}), art(fr(11, 40), 'rgba(232,189,98,.55)', {}),
            ln(TH.X(0), TH.Y(.1) + 6, TH.X(1), TH.Y(.1) + 6, { col: 'violet', w: 2.6, dash: [7, 6], step: 1 }), T(TH.X(1) - 4, TH.Y(.1) - 18, '$\\varepsilon/2$', { al: 'r', col: 'violet', px: 20, step: 1 }),
            ...frx.map(v => ln(TH.X(v), 478, TH.X(v), 492, { col: 'rose', w: 3.4, step: 2 })), T(755, 512, 'finitely many, in thin pieces', { al: 'c', col: 'rose', px: 18, step: 2 }) ],
          steps: [
            { s: '$L = 0$ for every $P$', why: 'every piece holds numbers that are not fractions', n: 'L is nought again. So everything hangs on making U tiny.' },
            { s: '$f(x)\\ge\\frac\\varepsilon2$ only when $q\\le\\frac2\\varepsilon$: a finite number of points', why: 'small denominators only', n: 'Draw a line at half of epsilon. Only fractions with small denominators reach it, and there are finitely many of those. For epsilon a fifth, just thirty three.' },
            { s: 'Put them in pieces of total width $<\\frac\\varepsilon2$. There $f\\le1$: cost $<\\frac\\varepsilon2$', why: 'tall, but as thin as we like', n: 'Shut each of those points in a very thin piece, with total width under half of epsilon. The boxes there are at most one tall, so they cost less than half of epsilon.' },
            { s: 'Elsewhere $f<\\frac\\varepsilon2$: cost $\\le\\frac\\varepsilon2$. So $U<\\varepsilon$ and $\\int_0^1 f=0$', why: 'wide, but low', n: 'Everywhere else the boxes are low, and they cost at most the other half. So U is under epsilon, and the integral is nought. Infinitely many jumps, and no harm done.' } ] },
        { k: 'q', q: 'You are told that $|f|$ is integrable on $[0,1]$. Then $f$',
          qn: 'You are told that the absolute value of f has an integral from nought to one. What about f itself?',
          o: ['is integrable, because $f\\le|f|$', 'need not be integrable', 'is integrable if $|f|$ is continuous', 'has the same integral as $|f|$'], c: 1, a: 'It need not be integrable',
          w: ['Take $f=1$ at fractions and $f=-1$ elsewhere', '$|f|=1$: as tame as can be, and continuous', 'But $U=1$ and $L=-1$ for every $P$', 'The other direction is true: $f$ integrable makes $|f|$ integrable'],
          an: "It need not be. Take one at fractions, and minus one elsewhere. The absolute value is just one, which is even continuous. But for f itself, U is one and L is minus one, for ever. The other way round is fine." },
      ] },

      { t: 'The bridge', sub: 'Why slopes undo areas', s: [
        { k: 'draw', h: 'An average with nowhere to go',
          n: "Why does an area come from a slope, run backwards? Let F be the area so far, up to x. Step on by h. What's new is this strip. Divide it by h, and you have its average height. An average can't be above the highest value in the strip, or below the lowest. Now shrink h. If f is continuous, the highest and the lowest both close in on f of x. The average is caught between them. So F prime is f.",
          items: [
            { ...A.g, fns: [{ f: '1+x^2/4', col: 'ink', w: 4 }], at: 0 }, T(590, 490, '$x$', { col: 'dim', at: 0 }), T(A.X(3.45), A.Y(4.2), '$f$', { px: 24, al: 'r', at: 0 }),
            { ...A.g, acol: 'rgba(0,0,0,0)', fns: [{ f: '1+x^2/4', a: 0, b: X0, col: 'rgba(140,200,255,.6)', fill: 'rgba(140,200,255,.2)', w: 1 }], at: 1 }, T(A.X(.95), A.Y(.55), '$F(x)$', { col: 'blue', al: 'c', px: 24, at: 1 }), T(A.X(X0), A.Y(0) + 24, '$x$', { al: 'c', col: 'blue', at: 1 }),
            ...strip('1.5', { at: 2, until: 6 }), ...strip(HS, { at: 6 }), T(A.X(X0 + 1.5), A.Y(0) + 24, '$x+h$', { al: 'c', at: 2, until: 6 }),
            avg('1.5', { at: 4, until: 6 }), avg(HS, { at: 6 }), ...levels('1.5', { at: 5, until: 6 }), ...levels(HS, { at: 6 }),
            T(A.X(.85), A.Y(3.72), 'highest', { al: 'r', col: 'rose', px: 19, at: 5, until: 6 }), T(A.X(.85), A.Y(2.67), 'average', { al: 'r', col: 'gold', px: 19, at: 4, until: 6 }), T(A.X(.85), A.Y(1.81), 'lowest', { al: 'r', col: 'green', px: 19, at: 5, until: 6 }),
            T(620, 205, '$\\dfrac{F(x+h)-F(x)}{h}$', { px: 26, col: 'gold', at: 4 }), T(620, 285, '$=$ average of $f$', { px: 22, col: 'gold', at: 4.5 }), T(620, 365, '$\\longrightarrow\\; f(x)$', { px: 28, col: 'gold', at: 8 }), { t: 'hl', x: 625, y: 420, w: 260, h: 68, at: 9 }, T(755, 454, '$F\'(x)=f(x)$', { al: 'c', px: 26, at: 9 }) ] },
        { k: 'eq', h: 'The other half: why $G(b)-G(a)$ works',
          lines: ["G' = f", 'G(x_i)-G(x_{i-1}) = f(c_i)\\,\\Delta x_i', 'G(b)-G(a) = \\sum f(c_i)\\,\\Delta x_i', 'L(f,P)\\;\\le\\;G(b)-G(a)\\;\\le\\;U(f,P)'], box: 3, at: [1, 2, 3, 4],
          note: 'Needs $f$ integrable, and so bounded, on the whole of $[a,b]$.',
          n: "The other half needs the mean value theorem. Say G has slope f. On each piece, G rises by f at some point c, times the width. Add the pieces: the left side collapses, and the right side is a sum of boxes. So G of b minus G of a sits between L and U, for every set of cuts. Only the integral can do that." },
        { k: 'tip', warn: true, h: 'Check before you plug in', wrong: '$\\displaystyle\\int_{-1}^{1}\\frac{dx}{x^2}=\\left[-\\frac1x\\right]_{-1}^{1}=-2$', strikeAt: 2,
          p: '$\\frac1{x^2}>0$, so a negative area is nonsense. It is not bounded near $0$: no covering boxes, no integral, no theorem. The area is infinite.',
          n: "So what's wrong with this? One over x squared, from minus one to one, comes out as minus two. But that function is positive everywhere. At nought it grows without a bound, so no covering box is tall enough, and the theorem never applied. Look for blow-ups before you plug in." },
        { k: 'calc', h: 'A sum in disguise', q: 'Find $\\displaystyle\\lim_{n\\to\\infty}\\left(\\frac1{n+1}+\\frac1{n+2}+\\cdots+\\frac1{2n}\\right)$.',
          qn: 'Add one over n plus one, one over n plus two, and so on, up to one over two n. What does that sum tend to, as n grows?',
          fig: (() => { const B = box(600, 170, 300, 270, 0, 1, 0, 1.1); return [...tx(B, 1, '1', { step: 1 }), ...ty(B, 1, '1', { step: 1 }), { ...B.g, fns: [{ f: '1/(1+x)', col: 'ink', w: 3.6 }], step: 1 }, T(915, 440, '$x$', { col: 'dim', step: 1 }), T(770, 190, '$y=\\dfrac1{1+x}$', { px: 20, step: 1 }), art(rng(6, i => rect(B.X(i / 6), B.Y(1 / (1 + (i + 1) / 6)), 50, B.Y(0) - B.Y(1 / (1 + (i + 1) / 6)))).join(''), 'rgba(159,224,182,.5)', { step: 1 }), T(750, 474, '$n$ boxes, each $\\frac1n$ wide', { al: 'c', col: 'green', px: 19, step: 1 })]; })(),
          steps: [
            { s: '$\\displaystyle\\sum_{i=1}^n\\frac1{n+i}=\\sum_{i=1}^n\\frac1{1+i/n}\\cdot\\frac1n$', why: 'take out $\\tfrac1n$: that is the width of a box', n: 'Every term shrinks, but there are more and more of them. Take out one over n.' },
            { s: 'Heights of $f(x)=\\dfrac1{1+x}$ at $x=\\dfrac in$, on $[0,1]$', why: 'write the rest with $\\tfrac in$ and read off $f$', n: 'So these are boxes under one over one plus x, from nought to one.' },
            { s: '$\\displaystyle\\int_0^1\\frac{dx}{1+x}=\\ln2\\approx0.693$', why: 'continuous, so the boxes must close in on the integral', n: 'Continuous, so they close in on the integral: log two, about nought point six nine three.' } ] },
      ] },

      { t: 'Two ways to arrive', sub: 'One N each, or one N for all', s: [
        { k: 'draw', h: 'Every point gets there, at its own pace',
          n: "Now for the paint. In eighteen twenty one, Cauchy claimed that a limit of continuous functions is always continuous. Watch the powers of x. Let n grow, and every point sinks. A half is under one hundredth after seven steps. Nought point nine needs forty four. Nought point nine nine needs four hundred and fifty nine. They all get there, but there's no longest wait. And one itself never moves. So the limit has a jump, and Cauchy's claim is broken.",
          items: [
            { ...Q.g, at: 0 }, ...tx(Q, .5, '0.5', { at: 0 }), ...ty(Q, 1, '1', { at: 0 }), T(570, 493, '$x$', { col: 'dim', at: 0 }), ...tx(Q, .9, '0.9', { at: 0 }),
            ...live(Q, xs, pw('1'), { col: 'blue', at: 2, until: 3 }), ...live(Q, xs, pw(NP), { col: 'blue', at: 3 }), T(610, 155, '$f_n(x)=x^n$', { col: 'blue', px: 26, at: 2 }),
            ...[[.5, 'green'], [.9, 'green']].flatMap(([v, c]) => [{ t: 'mover', x: Q.X(v), y: Q.EY(`${v}^${NP}`), r: 8, col: c, at: 3 }]), dot(Q.X(1), Q.Y(1), { r: 9, col: 'rose', at: 8 }),
            T(610, 225, 'below $0.01$ from', { col: 'dim', at: 4 }), T(610, 265, '$x=0.5$: $\\;n=7$', { col: 'green', px: 22, at: 4 }), T(610, 303, '$x=0.9$: $\\;n=44$', { col: 'green', px: 22, at: 5 }), T(610, 341, '$x=0.99$: $\\;n=459$', { col: 'green', px: 22, at: 6 }), T(610, 379, '$x=1$: $\\;$never', { col: 'rose', px: 22, at: 8 }),
            ln(Q.X(0), Q.Y(0), Q.X(1), Q.Y(0), { col: 'gold', w: 6, at: 9 }), T(610, 445, 'limit: $0$, then $1$ at the end', { col: 'gold', at: 9 }) ] },
        { k: 'def', term: 'Pointwise and uniform',
          text: '$f_n\\to f$ **pointwise**: for each $x$ and each $\\varepsilon$ there is an $N$, and it may depend on $x$. **Uniformly**: for each $\\varepsilon$ there is one $N$ that works for all $x$ at once. That means $\\;\\|f_n-f\\|=\\sup_x|f_n(x)-f(x)|\\to0$.',
          n: "So there are two ways to arrive. Pointwise: pick x first, then find an N for it. Uniform: one N has to serve every x at once. Same words, different order. To test it, find the largest gap anywhere on the interval, and ask if that goes to nought." },
        { k: 'draw', h: 'Does the whole curve fit in the tube?',
          n: "Here's the picture to keep. Put a tube round the limit, epsilon above and epsilon below. On the left, the curve wobbles, but from some n on, all of it is inside. That's uniform. On the right are the powers of x, whose limit here is nought. Most of the curve drops into the tube. But near one it always sticks out. A bigger n squeezes the trouble into a corner. It never cures it.",
          items: [
            { ...TL.g, at: 0 }, { ...TR.g, at: 3.6 }, T(TR.X(1) + 9, TR.Y(0) + 20, '$1$', { col: 'dim', px: 17, at: 3.6 }), T(464, 470, '$x$', { col: 'dim', at: 0 }), T(928, TR.Y(0), '$x$', { col: 'dim', at: 3.6 }),
            { t: 'path', pts: band(TL, 0, 6, tf, .32).concat(band(TL, 0, 6, tf, -.32).reverse()), close: true, fill: 'rgba(201,180,255,.16)', col: 'violet', w: 1.8, at: 1 }, { t: 'path', pts: band(TL, 0, 6, tf, 0), col: 'gold', w: 3, at: .6 }, T(TL.X(3.1), TL.Y(2.3), 'limit $f$', { col: 'gold', at: .6 }), T(TL.X(5.9), TL.Y(tf(5.9)) - 48, '$\\pm\\varepsilon$', { al: 'r', col: 'violet', at: 1 }),
            ...live(TL, rng(49, i => i / 8), x => `${tf(x).toFixed(4)}+${DE}*${Math.sin(3.1 * x + .6).toFixed(4)}`, { col: 'blue', at: 2 }), T(255, 122, 'uniform', { al: 'c', col: 'green', px: 23, at: 3 }),
            { t: 'path', pts: band(TR, 0, 1, () => 0, .15).concat(band(TR, 0, 1, () => 0, -.15).reverse()), close: true, fill: 'rgba(201,180,255,.16)', col: 'violet', w: 1.8, at: 4 }, ln(TR.X(0), TR.Y(0), TR.X(1), TR.Y(0), { col: 'gold', w: 3, at: 4 }),
            ...live(TR, xs, pw(NT), { col: 'blue', at: 4 }), T(715, 122, 'not uniform', { al: 'c', col: 'rose', px: 23, at: 6 }), { t: 'circle', x: TR.X(.965), y: TR.Y(.62), r: 52, col: 'rose', w: 3, at: 6 }, T(TR.X(.8), TR.Y(.75), 'always outside', { al: 'r', col: 'rose', px: 19, at: 6 }) ] },
        { k: 'q', q: '$f_n(x)=\\dfrac{x}{1+n^2x^2}$ on $[0,\\infty)$. The limit is $0$. What is the largest gap $\\|f_n\\|$?',
          qn: 'Let f n be x, over one plus n squared x squared, for x from nought upwards. The limit is nought. What is the largest gap, and is it uniform?',
          o: ['$\\dfrac1n$, uniform', '$\\dfrac1{2n}$, uniform', '$\\dfrac12$, not uniform', '$0$, uniform'], c: 1, a: '$\\|f_n\\|=\\dfrac1{2n}\\to0$: uniform',
          w: ["$f_n'(x)=\\dfrac{1-n^2x^2}{(1+n^2x^2)^2}=0$ at $x=\\tfrac1n$", 'There $f_n=\\dfrac{1/n}{1+1}=\\dfrac1{2n}$', '$\\tfrac1n$ is where the top is, not how high it is', '$\\tfrac12$ belongs to $\\dfrac{nx}{1+n^2x^2}$'],
          an: "One over two n. The slope is nought at x equal to one over n, and the height there is one over n, divided by two. It goes to nought, so this one is uniform. One over n is where the top is, not how high." },
        { k: 'calc', h: 'A bump that walks away', q: '$f_n(x)=nx\\,e^{-nx}$. Does it converge uniformly (a) on $[0,\\infty)$, (b) on $\\left[\\tfrac12,\\infty\\right)$?',
          qn: 'Let f n be n x, times e to the minus n x. Does it converge uniformly from nought to infinity? And what about from a half to infinity?',
          fig: [BU.g, ...tx(BU, 1, '1'), ...tx(BU, 2, '2'), T(935, 448, '$x$', { col: 'dim' }), ...[[2, '$n=2$', 1.13, .29], [5, '$n=5$', .56, .235], [14, '$14$', .29, .085]].flatMap(([n, s, x, y], i) => [over(BU, `${n}*x*exp(-${n}*x)`, ['blue', 'lime', 'gold'][i], {}), T(BU.X(x), BU.Y(y), s, { col: ['blue', 'lime', 'gold'][i], px: 18 })]),
            ln(BU.X(0), BU.Y(Math.exp(-1)), BU.X(2), BU.Y(Math.exp(-1)), { col: 'rose', w: 2.4, dash: [7, 6], step: 1 }), T(BU.X(2), BU.Y(Math.exp(-1)) - 18, '$1/e$', { al: 'r', col: 'rose', step: 1 }),
            ln(BU.X(.5), 480, BU.X(2), 480, { col: 'green', w: 6, step: 3 }), T(BU.X(1.25), 503, 'uniform here', { al: 'c', col: 'green', px: 18, step: 3 })],
          steps: [
            { s: 'For $x>0$: $nx\\,e^{-nx}\\to0$, and $f_n(0)=0$. Limit $0$', why: 'the exponential beats the $n$', n: 'First the limit. The exponential beats n, so at each x the value goes to nought.' },
            { s: "$f_n'(x)=n e^{-nx}(1-nx)=0$ at $x=\\frac1n$, height $\\frac1e=0.368$", why: 'the largest gap, by calculus', n: 'Then the largest gap. The top is at one over n, and its height is one over e, with no n in it.' },
            { s: '(a) $\\|f_n\\|=0.368$ for every $n$: not uniform', why: 'the bump moves left, but never gets lower', n: 'The bump gets thinner and walks towards nought, but never gets lower. Not uniform.' },
            { s: '(b) For $n\\ge2$ the largest is $f_n\\!\\left(\\frac12\\right)=\\frac n2e^{-n/2}\\to0$: uniform', why: 'the top has left the interval, and $f_n$ falls from there', n: 'But from a half onwards, the top soon leaves the interval. Then the largest value is at the left end, and it dies. So uniform. Same functions, different interval, different answer.' } ] },
      ] },

      { t: 'What the tube buys you', sub: 'Continuity, yes. Areas, yes. Slopes, no.', s: [
        { k: 'draw', h: 'Three small hops',
          n: "With one N for everybody, Cauchy is right. Gold is the limit f. Blue is f n, nowhere further off than a third of epsilon. To show f is continuous, get from f at x to f at a. Hop down to blue: a third at most. Walk along blue, which is continuous, so for close points that's another third. Hop back up: the last third. All together, under epsilon. And here's Cauchy's slip. Both hops must use the same n.",
          items: [
            { t: 'path', pts: band(E, .4, 9.4, ef, 0), col: 'gold', w: 4, at: 1 }, T(E.X(9.55), E.Y(ef(9.4)), '$f$', { col: 'gold', px: 26, at: 1 }), { t: 'path', pts: band(E, .4, 9.4, eg, 0), col: 'blue', w: 4, at: 2 }, T(E.X(9.55), E.Y(eg(9.4)), '$f_n$', { col: 'blue', px: 26, at: 2 }),
            ln(E.X(0), E.Y(.5), E.X(10), E.Y(.5), { col: 'dim', w: 2, at: 3 }), ...[[xa, '$x$'], [xb, '$a$']].flatMap(([v, s]) => [ln(E.X(v), E.Y(.5), E.X(v), E.Y(eg(v)), { col: 'dim', w: 1.6, dash: [5, 6], at: 3 }), T(E.X(v), E.Y(.5) + 22, s, { al: 'c', px: 24, at: 3 }), dot(E.X(v), E.Y(ef(v)), { col: 'gold', r: 8, at: 3 })]),
            { t: 'arrow', x1: E.X(xa), y1: E.Y(ef(xa)) + 10, x2: E.X(xa), y2: E.Y(eg(xa)) - 4, col: 'rose', w: 4, at: 4 }, T(E.X(xa) - 16, E.Y((ef(xa) + eg(xa)) / 2), '$<\\dfrac\\varepsilon3$', { al: 'r', col: 'rose', px: 23, at: 4 }),
            { t: 'path', pts: band(E, xa, xb, eg, -.35), col: 'rose', w: 4, dur: 2.5, at: 5 }, T(E.X(5), E.Y(eg(5)) + 72, '$|f_n(x)-f_n(a)|<\\dfrac\\varepsilon3$', { al: 'c', col: 'rose', px: 23, at: 5.4 }),
            { t: 'arrow', x1: E.X(xb), y1: E.Y(eg(xb)) - 4, x2: E.X(xb), y2: E.Y(ef(xb)) + 10, col: 'rose', w: 4, at: 6 }, T(E.X(xb) + 16, E.Y((ef(xb) + eg(xb)) / 2), '$<\\dfrac\\varepsilon3$', { col: 'rose', px: 23, at: 6 }),
            T(480, 132, '$|f(x)-f(a)|<\\dfrac\\varepsilon3+\\dfrac\\varepsilon3+\\dfrac\\varepsilon3=\\varepsilon$', { al: 'c', px: 24, at: 7 }) ] },
        { k: 'eq', h: 'Areas pass through too',
          lines: ['\\left|\\int_a^b f_n-\\int_a^b f\\right| \\;\\le\\; \\int_a^b |f_n-f| \\;\\le\\; (b-a)\\,\\|f_n-f\\| \\;\\to\\; 0', '\\text{the paint:}\\quad \\|f_n-0\\| = n \\;\\to\\; \\infty'], box: 0, at: [0, 2],
          note: 'Uniform is enough on a **bounded** interval.',
          n: "And areas? Two areas differ by at most the base, times the largest gap. So if the largest gap dies, the limit may go inside the integral. Now look at our paint. The largest gap was n, and growing. The area got away up a chimney, ever thinner and ever taller." },
        { k: 'draw', h: 'Flat as you like, and steeper than ever',
          n: "Slopes are another story. Take sine of n x, and divide by root n. Let n grow. The wave gets lower and lower, so it goes to nought uniformly. Now look at the slope at nought. It's root n, and it grows for ever. A curve can lie flat against the axis, and still be shivering. So before you differentiate through a limit, check that the slopes themselves converge uniformly.",
          items: [
            { ...SW.g, at: 0 }, T(SW.X(3.1416) + 16, SW.Y(0) + 24, '$\\pi$', { al: 'c', col: 'dim', px: 18, at: 0 }), ...ty(SW, 1, '1', { at: 0 }), ...ty(SW, -1, '-1', { at: 0 }), T(582, SW.Y(0), '$x$', { col: 'dim', at: 0 }), T(610, 160, '$f_n(x)=\\dfrac{\\sin nx}{\\sqrt n}$', { col: 'blue', px: 25, at: 1 }),
            ...live(SW, rng(151, i => Math.PI * i / 150), x => `sin(${x.toFixed(4)})`, { col: 'blue', at: 1, until: 2 }), ...live(SW, rng(151, i => Math.PI * i / 150), x => `sin(${x.toFixed(4)}*${NW})/sqrt(${NW})`, { col: 'blue', w: 2.8, at: 2, until: 4 }), ...live(SW, rng(151, i => Math.PI * i / 150), x => `sin(${x.toFixed(4)}*${NW})/sqrt(${NW})`, { col: 'blue', w: 2.8, at: 4 }),
            T(610, 245, 'height $\\dfrac1{\\sqrt n}\\to0$', { col: 'green', px: 23, at: 3 }), ln(SW.X(0), SW.Y(0), `80+150/sqrt(1+0.9915*${NW})`, `${SW.Y(0)}-149.4*sqrt(${NW})/sqrt(1+0.9915*${NW})`, { col: 'rose', w: 5, at: 4, dur: .3 }),
            T(610, 330, 'slope at $0$: $\\;\\sqrt n\\to\\infty$', { col: 'rose', px: 23, at: 5 }), T(610, 415, '$f_n\\to f$ uniformly', { at: 7 }), T(610, 455, 'says nothing about $f_n\'$', { at: 7 }) ] },
        { k: 'q', q: 'Each $f_n$ is continuous on $[0,1]$, and $f_n(x)\\to0$ for every $x$. Which of these must be true?',
          qn: 'Each f n is continuous from nought to one, and at every single x the values go to nought. Which of these must be true?',
          o: ['The integrals go to $0$', 'The largest values go to $0$', 'The convergence is uniform', 'None of these'], c: 3, a: 'None of these',
          w: ['The paint does all three wrong: integral $1$, largest value $n$', 'The second and the third say the same thing, as the limit is $0$', 'A continuous limit does not prove uniform; only a jump proves "not uniform"'],
          an: "None of them. Think of the paint: every point goes to nought, but the area stays at one, and the top goes to infinity. And note: a jump in the limit proves it isn't uniform, but a continuous limit proves nothing." },
      ] },

      { t: 'Adding functions for ever', sub: 'The M-test, and a machine for solutions', s: [
        { k: 'draw', h: 'One bound for every x',
          n: "Last idea: add up functions without end. Here's cosine x. Add cosine two x over four. Then cosine three x over nine, and so on. Whatever x is, term k is at most one over k squared. So after ten terms, all the rest together is under a tenth, at every x. That's the M test of Weierstrass. Uniform, so the sum is continuous. Now look closely. Every piece was smooth, and the sum has corners!",
          items: [
            { ...CO.g, at: 0 }, T(584, CO.Y(0), '$x$', { col: 'dim', at: 0 }), over(CO, cs(1), 'blue', { at: 1, until: 2 }), over(CO, cs(2), 'blue', { at: 2, until: 3 }), over(CO, cs(3), 'blue', { at: 3, until: 3.6 }), over(CO, cs(10), 'blue', { at: 3.6, until: 8 }), over(CO, cs(60), 'gold', { at: 8 }),
            ...[-6.2832, 0, 6.2832].map(v => ({ t: 'circle', x: CO.X(v), y: CO.Y(1.6449), r: 20, col: 'rose', w: 3, at: 9 })), T(CO.X(3.1), CO.Y(1.6449), 'corners', { al: 'c', col: 'rose', at: 9 }),
            T(620, 155, '$\\displaystyle\\sum_{k=1}^{\\infty}\\frac{\\cos kx}{k^2}$', { col: 'blue', px: 24, at: 3 }), T(620, 258, '$\\left|\\dfrac{\\cos kx}{k^2}\\right|\\le\\dfrac1{k^2}=M_k$', { px: 22, at: 4 }), T(620, 352, '$\\displaystyle\\sum_{k>10}M_k<0.1$', { col: 'violet', px: 22, at: 5 }), T(620, 425, '$\\sum M_k$ converges,', { col: 'green', at: 6 }), T(620, 462, 'so the sum is uniform', { col: 'green', at: 6.4 }) ] },
        { k: 'q', q: '$S(x)=\\displaystyle\\sum_{k=1}^{\\infty}\\frac{\\sin(k^2x)}{k^2}$. What does the M-test tell you?',
          qn: 'Add sine of k squared x, over k squared, for every k. What does the M test tell you about the sum?',
          o: ['$S$ is continuous and differentiable', '$S$ is continuous, and nothing about slopes', 'Nothing: the waves are too fast', '$S$ converges at some $x$ only'], c: 1, a: '$S$ is continuous. About slopes it says nothing',
          w: ['$\\left|\\dfrac{\\sin(k^2x)}{k^2}\\right|\\le\\dfrac1{k^2}$: uniform, so continuous', 'Term by term the slopes are $\\cos(k^2x)$', 'Those do not even go to $0$, so you may not differentiate term by term', 'The speed of a wave does not change its height'],
          an: "Continuous, and that's all. Each term is at most one over k squared, however fast it wiggles. But differentiate term by term, and you get cosine of k squared x. Those don't even go to nought." },
        { k: 'tip', more: true, h: 'A space whose points are functions',
          p: 'Let $\\|f-g\\|$ be the distance between two continuous functions. This space has no holes. So write $y\'=F(x,y)$ as $\\;y=y_0+\\int_0^xF(t,y)\\,dt$, feed in a guess, and feed the result back in. For $y\'=y$, $y(0)=1$: $\\;1,\\;1+x,\\;1+x+\\frac{x^2}2,\\;\\dots\\to e^x$.',
          n: "Going further. Treat functions as points, and the largest gap as their distance. This space has no holes. So turn a differential equation into an integral, feed in a guess, and feed the result back in. For a well-behaved equation, on a short interval, the guesses close in on the one solution, even if nobody can write it down." },
      ] },

      { t: 'Exam practice', sub: 'Limit first, then the largest gap', s: [
        { k: 'tip', h: 'The order that earns the marks',
          p: '1. Fix $x$ and find the limit $f(x)$. 2. Find the largest value of $|f_n-f|$ by calculus. 3. Let $n\\to\\infty$. Shortcut: every $f_n$ continuous and $f$ with a jump means not uniform.',
          n: 'Fix x, and find the limit first. Then the largest gap, by calculus. Only then let n grow. And if continuous functions have a limit with a jump, you can stop: it is not uniform.' },
        { k: 'xq', ctx: 'For $n\\ge1$ let $f_n(x)=\\dfrac{nx}{1+nx}$ on $[0,1]$.', ctxn: 'Let f n be n x, over one plus n x, for x from nought to one.',
          parts: [
            { q: 'Find the pointwise limit $f$.', qn: 'Find the pointwise limit.', m: 2, a: ['B1 $f_n(0)=0$, so $f(0)=0$', 'B1 For $x>0$: $f_n(x)=1-\\dfrac1{1+nx}\\to1$'],
              an: 'At nought, every value is nought. Anywhere else, it is one minus one over one plus n x, which goes to one. One mark each.' },
            { q: 'Prove that the convergence is not uniform.', qn: 'Prove that the convergence is not uniform.', m: 3, a: ['B1 Every $f_n$ is continuous on $[0,1]$', 'M1 A uniform limit of continuous functions is continuous', 'A1 $f$ jumps at $0$, so the convergence is not uniform'],
              w: 'Or directly: at $x=\\frac1n$ the gap is $\\left|\\frac12-1\\right|=\\frac12$ for every $n$.',
              an: 'Every f n is continuous, a uniform limit would be too, but f jumps at nought. Or go directly: at x equal to one over n, the gap is always a half.' },
            { q: 'Show that $\\int_0^1f_n\\to\\int_0^1f$ all the same.', qn: 'Show that the integrals converge to the integral of f all the same.', m: 4, a: ['M1 $\\displaystyle\\int_0^1\\left(1-\\frac1{1+nx}\\right)dx$', 'A1 $=1-\\dfrac{\\ln(1+n)}n$', 'A1 $\\to1$, since $\\dfrac{\\ln(1+n)}n\\to0$', 'B1 $\\int_0^1f=1$: one bad point does no harm'],
              w: 'Uniform is enough for the swap. It is not necessary.',
              an: 'The integral is one, minus the log of one plus n, over n. That goes to one. And the integral of f is one as well, because a single bad point costs nothing. So uniform convergence is enough for the swap, but you can be lucky without it.' } ] },
        { k: 'sum', p: ['Integrable: for every $\\varepsilon$ some cuts give $U-L<\\varepsilon$. Rising or continuous is enough', '$F\'=f$ for continuous $f$; $\\int_a^bf=G(b)-G(a)$ only where $f$ is bounded', 'Uniform: one $N$ for all $x$, $\\;\\sup_x|f_n-f|\\to0$', 'Uniform limits keep continuity and integrals, not slopes', 'M-test: $|f_k|\\le M_k$ with $\\sum M_k$ finite gives a uniform sum'],
          n: "Let's put it together. An area is the one number no pair of staircases can shut out. Uniform means the largest gap dies, and then continuity and integrals survive the limit, though slopes may not. And the paint? At every spot it vanished. It just never did it everywhere at once." },
      ] },
    ],
  });
})();
