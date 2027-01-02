// Calculus 2, topic 6 — Power series. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the function blue, its polynomial gold, what goes wrong (a gap, a wall, an error) rose, where it works green, derivatives and coefficients lime.
(function () {
  const PI = Math.PI, NO = 'rgba(0,0,0,0)';
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;            // time that stops at T
  const from = (T, a) => `((${a || 't'}-${T}+abs(${a || 't'}-${T}))/2)`;            // time that begins at T
  const f1 = v => +v.toFixed(1);
  // a second curve on a plot box that is already there
  const over = (g, f, col, more) => Object.assign({ t: 'graph', x: g.x, y: g.y, w: g.w, h: g.h, xr: g.xr, yr: g.yr, acol: NO, fns: [Object.assign({ f, col }, more && more.fn)] }, more, { fn: undefined });
  // the curve with the wall
  const W1 = { x: 70, y: 125, w: 600, h: 380, xr: [-2, 2], yr: [-0.6, 1.9] }, w1x = v => 70 + 150 * (v + 2);
  // nearer than a point that works: the distance as a share of that point's distance
  const R = '(0.62+0.38*cos(0.75*t))';
  // the area under 1/(1+t) and the log
  const V = '(0.5-0.5*cos(0.55*t))', hx = v => 80 + 400 * v;
  // the partial sums of the Leibniz series, times four
  const LB = (() => { let s = 0; const a = []; for (let n = 0; n < 24; n++) { s += 4 * (n % 2 ? -1 : 1) / (2 * n + 1); a.push([n + 1, s]); } return a; })();
  const lx = n => 80 + 19 * n, ly = v => 490 - 185 * (v - 2.3);
  // sine and its polynomials
  const SG = { x: 60, y: 120, w: 620, h: 380, xr: [-9, 9], yr: [-2.6, 2.6] };
  const SP = n => { let s = 'x', f = 1; for (let k = 3; k <= n; k += 2) { f *= k * (k - 1); s += `${(k - 1) / 2 % 2 ? '-' : '+'}x^${k}/${f}`; } return s; };
  // e^x and its parabola
  const EG = { x: 80, y: 125, w: 430, h: 365, xr: [0, 2.2], yr: [0, 9] }, D = '(1.05+0.95*cos(0.6*t))', ex = e => `(80+195.45*${e})`, ey = e => `(490-40.556*(${e}))`;
  // ten to the n over n factorial
  const TF = (() => { const a = []; let v = 1; for (let n = 0; n <= 30; n++) { if (n) v *= 10 / n; a.push(v); } return a; })();
  // tan, sin and the ratio of their gap to x cubed
  const LX = '(0.08+0.92*(0.5+0.5*cos(0.55*t)))';
  // e to the i theta: arrows head to tail
  const TH = `(${PI}*${upTo(15)}/15)`, EU = (() => { const S = 62, ox = 350, oy = 325, a = []; let X = `${ox}`, Y = `${oy}`, f = 1; for (let n = 0; n < 11; n++) { if (n) f *= n; const sg = [1, -1, -1, 1][n % 4], d = `${sg > 0 ? '+' : '-'}${S}*${TH}^${n}/${f}`, nX = n % 2 ? X : X + d, nY = n % 2 ? Y + d : Y; a.push([X, Y, nX, nY]); X = nX; Y = nY; } return a; })();
  // the circle that runs into i
  const CC = `(${upTo(4)}/4)`;

  BVL.add('calc2-t6', {
    title: 'Power series',
    intro: 'Polynomials that never stop. Where they work, how to grow a log or a sine from one simple sum, how wrong you are when you stop early, and why a perfectly smooth curve can hit a wall that nobody can see.',
    chapters: [
      { t: 'The invisible wall', sub: 'Nothing is wrong with this curve', s: [
        { k: 'draw', h: 'Smooth everywhere. So what stops it?',
          n: "This curve is one over one plus x squared. It's smooth everywhere. No gap, no spike. Let's copy it, using only powers of x. Three terms: good in the middle. Five terms: better. Eleven terms: nearly perfect, and then, at one, it shoots off. So take fifty one. It hugs the curve, and explodes at the same place. There's a wall here, and you can't see what built it.",
          items: [
            { t: 'graph', ...W1, xt: [-2, 2], yt: [1], fns: [{ f: '1/(1+x^2)', col: 'blue', w: 4 }], at: 0 },
            { t: 'text', x: 686, y: 398, s: '$x$', col: 'dim', px: 20, at: 0 }, ...[-1, 1].map(v => ({ t: 'text', x: w1x(v) + (v < 0 ? -18 : 14), y: 429, s: `$${v}$`, al: 'c', col: 'dim', px: 17, at: 0 })),
            { t: 'text', x: 700, y: 375, s: '$y = \\dfrac{1}{1+x^2}$', col: 'blue', px: 24, at: 0.3 },
            over(W1, '1-x^2+x^4', 'gold', { at: 4, until: 5, dur: 1.6 }), over(W1, '(1+x^10)/(1+x^2)', 'gold', { at: 5, until: 6, dur: 1.4 }),
            over(W1, '(1+x^22)/(1+x^2)', 'gold', { at: 6, until: 7.6, dur: 2.2 }), over(W1, '(1+x^102)/(1+x^2)', 'gold', { at: 8, dur: 2.6 }),
            { t: 'text', x: 700, y: 160, s: '$1 - x^2 + x^4$', col: 'gold', px: 22, at: 4 }, { t: 'text', x: 700, y: 200, s: '$\\;- x^6 + x^8$', col: 'gold', px: 22, at: 5 },
            { t: 'text', x: 700, y: 240, s: '$\\;- x^{10} + \\cdots$', col: 'gold', px: 22, at: 6 },
            { t: 'line', x1: w1x(1), y1: 120, x2: w1x(1), y2: 505, col: 'rose', w: 3, dash: [9, 7], at: 8.8 }, { t: 'line', x1: w1x(-1), y1: 120, x2: w1x(-1), y2: 505, col: 'rose', w: 3, dash: [9, 7], at: 8.8 },
            { t: 'text', x: 700, y: 460, s: 'a wall. Why?', col: 'rose', px: 22, at: 9 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find exactly where a power series works', 'Grow new series from old ones', 'Write the series of a function from its derivatives', 'Say how wrong you are when you stop', 'Explain that wall'],
          n: "The prize is sines, logs and roots from nothing but adding and multiplying. So where does a never ending polynomial make sense?" },
      ] },

      { t: 'Where it works', sub: 'Always an interval', s: [
        { k: 'draw', h: 'If it works there, it works nearer',
          n: "Pick a number for x, and the series is just a list of numbers to add. Say it works at this point. Then its terms can't grow: they all fit under some height M. Now slide x closer to the centre. The term with x to the n shrinks by r to the n, where r is less than one. That's a geometric series, so the sum settles down. So everything nearer works, on both sides. And beyond a point where it fails, everything fails.",
          items: [
            ...Array.from({ length: 13 }, (_, n) => ({ t: 'line', x1: 170 + 50 * n, y1: 340, x2: 170 + 50 * n, y2: 170, col: 'rgba(159,179,164,.28)', w: 20, at: 2, dur: 0.5 })),
            { t: 'line', x1: 130, y1: 156, x2: 800, y2: 156, col: 'dim', w: 2, dash: [7, 6], at: 2.4 }, { t: 'text', x: 815, y: 156, s: '$M$', col: 'dim', px: 22, at: 2.4 },
            { t: 'text', x: 130, y: 122, s: 'size of each term: $|c_n x^n|$', col: 'gold', px: 20, at: 2 },
            ...Array.from({ length: 13 }, (_, n) => ({ t: 'line', x1: 170 + 50 * n, y1: 340, x2: 170 + 50 * n, y2: `337-167*${R}^${n}`, col: 'gold', w: 20, at: 3, dur: 0.3 })),
            { t: 'line', x1: 80, y1: 440, x2: 880, y2: 440, col: 'dim', w: 2.4, at: 0 }, { t: 'line', x1: 480, y1: 430, x2: 480, y2: 450, col: 'ink', w: 2.6, at: 0 }, { t: 'text', x: 480, y: 474, s: 'centre', al: 'c', px: 19, at: 0 },
            { t: 'line', x1: 220, y1: 440, x2: 740, y2: 440, col: 'green', w: 8, at: 6 }, { t: 'text', x: 350, y: 410, s: 'all of this works', al: 'c', col: 'green', px: 19, at: 6.3 },
            { t: 'circle', x: 740, y: 440, r: 8, fill: 'green', col: 'green', at: 1 }, { t: 'text', x: 740, y: 474, s: 'works', al: 'c', col: 'green', px: 19, at: 1 },
            { t: 'mover', x: `480+260*${R}`, y: 440, r: 9, col: 'gold', at: 3 }, { t: 'text', x: 170, y: 372, s: '$n = 0$', al: 'c', col: 'dim', px: 17, at: 2 }, { t: 'text', x: 770, y: 372, s: '$n = 12$', al: 'c', col: 'dim', px: 17, at: 2 },
            { t: 'line', x1: 825, y1: 440, x2: 880, y2: 440, col: 'rose', w: 8, at: 7 }, { t: 'line', x1: 80, y1: 440, x2: 135, y2: 440, col: 'rose', w: 8, at: 7 }, { t: 'circle', x: 825, y: 440, r: 8, fill: 'rose', col: 'rose', at: 7 }, { t: 'text', x: 840, y: 474, s: 'fails', al: 'c', col: 'rose', px: 19, at: 7 } ] },
        { k: 'eq', h: 'The ratio test gives the radius',
          lines: ['\\left|\\frac{c_{n+1}(x-a)^{n+1}}{c_n(x-a)^n}\\right| \\;\\longrightarrow\\; L\\,|x-a|', 'L\\,|x-a| < 1 \\quad\\Longleftrightarrow\\quad |x-a| < \\frac1L', 'R = \\frac1L'], box: 2,
          note: '$\\sum \\frac{x^n}{n!}$: $R=\\infty$. $\\quad\\sum n!\\,x^n$: $R=0$. Factors like $n$ or $n^2$ never change $R$.',
          n: "So it works on an interval, out to some radius R. To find R, use the ratio test. Each term over the one before tends to L times the distance from the centre. Keep that below one, so R is one over L. At the two ends the ratio is exactly one, and the test says nothing." },
        { k: 'calc', h: 'Centre, radius, then both ends', q: 'For which $x$ does $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(x-2)^n}{n\\,3^n}$ converge?',
          qn: 'For which x does this series converge: x minus two to the n, over n times three to the n?',
          fig: [
            { t: 'line', x1: 590, y1: 300, x2: 930, y2: 300, col: 'dim', w: 2.4 },
            ...[-2, -1, 0, 1, 2, 3, 4, 5, 6].flatMap(v => [{ t: 'line', x1: 680 + 40 * v, y1: 293, x2: 680 + 40 * v, y2: 307, col: 'dim', w: 1.8 }, { t: 'text', x: 680 + 40 * v, y: 330, s: `$${v}$`, al: 'c', col: 'dim', px: 17 }]),
            { t: 'circle', x: 760, y: 300, r: 7, fill: 'gold', col: 'gold', step: 0 }, { t: 'text', x: 760, y: 265, s: 'centre', al: 'c', col: 'gold', px: 18, step: 0 },
            { t: 'line', x1: 640, y1: 300, x2: 880, y2: 300, col: 'green', w: 7, step: 1 }, { t: 'brace', x1: 760, y1: 225, x2: 880, y2: 225, step: 1 }, { t: 'text', x: 820, y: 203, s: '$R = 3$', al: 'c', px: 20, step: 1 },
            { t: 'circle', x: 880, y: 300, r: 8, fill: '#11302a', col: 'rose', w: 3.4, step: 2 }, { t: 'text', x: 880, y: 365, s: 'out', al: 'c', col: 'rose', px: 19, step: 2 },
            { t: 'circle', x: 640, y: 300, r: 8, fill: 'green', col: 'green', step: 3 }, { t: 'text', x: 640, y: 365, s: 'in', al: 'c', col: 'green', px: 19, step: 3 } ],
          steps: [
            { s: 'Ratio: $\\dfrac{n}{n+1}\\cdot\\dfrac{|x-2|}{3} \\to \\dfrac{|x-2|}{3}$', why: 'the $n$ disappears in the limit', n: "The ratio tends to the distance from two, over three." },
            { s: '$|x-2| < 3$, so $R = 3$ and $-1 < x < 5$', why: 'centre $2$, not $0$', n: 'That\'s below one from minus one to five. Now the ends.' },
            { s: 'At $x = 5$: $\\sum \\dfrac1n$ diverges', why: 'harmonic series', n: 'At five, the threes cancel, and we have the harmonic series. It diverges.' },
            { s: 'At $x = -1$: $\\sum \\dfrac{(-1)^n}{n}$ converges. So $[-1, 5)$', why: 'alternating, terms falling to $0$', n: 'At minus one the same terms alternate, and shrink to zero, so that one converges. Minus one is in. Five is out. In an exam, name both tests.' } ] },
        { k: 'q', q: '$\\sum c_n x^n$ converges at $x = 3$ and diverges at $x = -5$. Which of these must be true?',
          qn: 'A power series centred at zero converges at three, and diverges at minus five. Which of these must be true?',
          o: ['It converges at $x = -4$', 'It converges at $x = -2$', 'It diverges at $x = 4$', 'It converges at $x = -3$'], c: 1, a: 'It converges at $x = -2$',
          w: ['$R$ is at least $3$ and at most $5$', '$-2$ is nearer to $0$ than $3$ is, so it is safe', '$\\pm4$ could go either way', '$-3$ could be an end, and the ends can disagree'],
          an: 'Minus two. R is somewhere from three to five, and minus two is nearer than three, so it\'s safe. Four could go either way. And minus three might be an end.' },
      ] },

      { t: 'One seed, a whole garden', sub: 'Integrate it like a polynomial', s: [
        { k: 'draw', h: 'How to grow a logarithm',
          n: "Here's the seed. One over one plus x is one, minus x, plus x squared, minus x cubed. It's geometric: good between minus one and one. Now collect the area under that curve, from zero to x. That area is the log of one plus x. But inside the radius you may integrate the series term by termlike a polynomial. So the log is x, minus x squared over two, plus x cubed over three, for ever. A log, from adding and multiplying.",
          items: [
            { t: 'graph', x: 80, y: 130, w: 420, h: 150, xr: [0, 1.05], yr: [0, 1.1], xt: [1], yt: [1], fns: [{ f: '1/(1+x)', col: 'blue' }], at: 1 }, { t: 'text', x: 395, y: 145, s: '$\\dfrac{1}{1+x}$', col: 'blue', px: 20, at: 1 },
            ...Array.from({ length: 32 }, (_, i) => { const v = (i + 0.5) / 32, X = `${f1(hx(v))}+1500*(1-sign(${V}-${v.toFixed(4)}))`; return { t: 'line', x1: X, y1: 276, x2: X, y2: f1(282 - 136.4 / (1 + v)), col: 'rgba(232,189,98,.45)', w: 9, at: 3, dur: 0.1 }; }),
            { t: 'graph', x: 80, y: 335, w: 420, h: 150, xr: [0, 1.05], yr: [0, 0.8], xt: [1], yt: [[0.6931, 'ln 2']], fns: [{ f: 'ln(1+x)', col: 'gold' }], at: 3 }, { t: 'text', x: 400, y: 440, s: '$\\ln(1+x)$', col: 'gold', al: 'c', px: 20, at: 4 },
            { t: 'line', x1: `80+400*${V}`, y1: 280, x2: `80+400*${V}`, y2: `485-187.5*ln(1+${V})`, col: 'dim', w: 1.6, dash: [4, 5], at: 3, dur: 0.1 }, { t: 'mover', x: `80+400*${V}`, y: `485-187.5*ln(1+${V})`, r: 7, col: 'gold2', at: 3 },
            { t: 'text', x: 550, y: 175, s: '$= 1 - x + x^2 - x^3 + \\cdots$', col: 'blue', px: 23, at: 1.4 }, { t: 'text', x: 550, y: 218, s: 'for $-1 < x < 1$', col: 'dim', px: 18, at: 2 },
            { t: 'arrow', x1: 640, y1: 245, x2: 640, y2: 345, col: 'lime', w: 3, at: 5 }, { t: 'text', x: 658, y: 292, s: 'integrate each term', col: 'lime', px: 19, at: 5 },
            { t: 'text', x: 550, y: 390, s: '$= x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3} - \\cdots$', col: 'gold', px: 23, at: 6 } ] },
        { k: 'draw', h: 'The prettiest useless formula',
          n: "Same seed, with x squared in place of x. Integrate, and you get the arctangent. Put x equal to one. A quarter of pi is one, minus a third, plus a fifth, minus a seventh. Lovely, and hopeless. After twenty four terms it's still wobbling. Six decimals takes about a million. But feed in small numbers, a fifth and one over two hundred and thirty nine, and seven terms do it.",
          items: [
            { t: 'line', x1: 80, y1: 490, x2: 560, y2: 490, col: 'axis', w: 2, at: 2 }, { t: 'line', x1: 80, y1: 490, x2: 80, y2: 125, col: 'axis', w: 2, at: 2 }, { t: 'text', x: 560, y: 512, s: 'terms', al: 'r', col: 'dim', px: 17, at: 2 }, { t: 'text', x: 130, y: 138, s: 'four times the sum so far', col: 'dim', px: 17, at: 3 },
            { t: 'line', x1: 80, y1: ly(PI), x2: 560, y2: ly(PI), col: 'green', w: 2.4, dash: [8, 6], at: 3 }, { t: 'text', x: 70, y: ly(PI), s: '$\\pi$', al: 'r', col: 'green', px: 22, at: 3 },
            { t: 'path', pts: LB.map(([n, v]) => [lx(n), ly(v)]), col: 'gold', w: 2.6, at: 3.4, dur: 9 }, ...LB.map(([n, v], i) => ({ t: 'circle', x: lx(n), y: ly(v), r: 3.6, fill: 'gold2', col: 'gold2', at: 3.4 + i * 0.1, dur: 0.2 })),
            { t: 'text', x: 600, y: 150, s: '$\\arctan x = x - \\dfrac{x^3}{3} + \\cdots$', col: 'gold', px: 21, at: 1 },
            { t: 'text', x: 600, y: 225, s: '$\\dfrac{\\pi}{4} = 1 - \\dfrac13 + \\dfrac15 - \\dfrac17 + \\cdots$', col: 'gold2', px: 21, at: 3 },
            { t: 'text', x: 600, y: 285, s: 'about a million terms', col: 'rose', px: 18, at: 6 },
            { t: 'text', x: 600, y: 370, s: '$\\dfrac{\\pi}{4} = 4\\arctan\\dfrac15 - \\arctan\\dfrac{1}{239}$', col: 'green', px: 18, at: 7 }, { t: 'text', x: 600, y: 430, s: 'seven terms', col: 'green', px: 18, at: 7.7 } ] },
        { k: 'q', q: 'Start from $1 + x + x^2 + x^3 + \\cdots = \\dfrac{1}{1-x}$. What is $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n}{2^n} = \\frac12 + \\frac24 + \\frac38 + \\cdots$?',
          qn: 'Start from the geometric series, one over one minus x. What is a half, plus two quarters, plus three eighths, plus four sixteenths, and so on?',
          o: ['$1$', '$2$', '$4$', 'It diverges'], c: 1, a: '$2$',
          w: ['Differentiate: $\\sum n x^{n-1} = \\dfrac{1}{(1-x)^2}$', 'Multiply by $x$: $\\sum n x^n = \\dfrac{x}{(1-x)^2}$, which is $2$ at $x = \\tfrac12$', '$4$ forgets to multiply by $x$; $1$ is $\\sum \\tfrac{1}{2^n}$, without the $n$'],
          an: 'Two. A factor n means differentiate. That gives one over one minus x, squared. Multiply by x, to put the power back. At a half, that\'s a half over a quarter: two. If you got four, you forgot the x.' },
      ] },

      { t: 'Copy the derivatives', sub: 'Taylor series', s: [
        { k: 'draw', h: 'Match it at one point, and get the rest',
          n: "Sine isn't hiding in a geometric series, so we need a recipe. Stand at zero, and copy everything you can feel there. The height is nought, and the slope is one. That gives the line x. The next derivative is nought, and the one after is minus one. So bend the line down, by x cubed over six. Then up again, by x to the fifth over a hundred and twenty. Every term buys another stretch of the curve. By fifteen, it follows a whole wave each way. And we only looked at zero.",
          items: [
            { t: 'graph', ...SG, fns: [{ f: 'sin(x)', col: 'blue', w: 4 }], at: 0 }, { t: 'circle', x: 370, y: 310, r: 8, fill: 'rose', col: 'rose', at: 1 },
            { t: 'text', x: 702, y: 310, s: '$x$', col: 'dim', px: 20, at: 0 }, ...[[-2, '-2\\pi', 24, 18], [-1, '-\\pi', 22, -16], [1, '\\pi', 16, -16], [2, '2\\pi', 20, 18]].map(([k, s, dx, dy]) => ({ t: 'text', x: 370 + 620 / 18 * PI * k + dx, y: 310 + dy, s: `$${s}$`, al: 'c', col: 'dim', px: 17, at: 0 })),
            over(SG, SP(1), 'gold', { at: 3, until: 5.5, dur: 1.4 }), over(SG, SP(3), 'gold', { at: 5.5, until: 6.6, dur: 1.4 }), over(SG, SP(5), 'gold', { at: 6.6, until: 7.3, dur: 1.2 }), over(SG, SP(9), 'gold', { at: 7.3, until: 8, dur: 1.2 }), over(SG, SP(15), 'gold', { at: 8, dur: 2 }),
            { t: 'text', x: 720, y: 160, s: '$\\sin x =$', col: 'blue', px: 23, at: 0.3 }, { t: 'text', x: 745, y: 210, s: '$\\;\\;x$', col: 'gold', px: 23, at: 3 }, { t: 'text', x: 745, y: 265, s: '$-\\,x^3/3!$', col: 'gold', px: 23, at: 5.5 },
            { t: 'text', x: 745, y: 330, s: '$+\\,x^5/5!$', col: 'gold', px: 23, at: 6.6 }, { t: 'text', x: 745, y: 395, s: '$-\\,x^7/7!$', col: 'gold', px: 23, at: 7 }, { t: 'text', x: 745, y: 452, s: '$+\\;\\cdots$', col: 'gold', px: 23, at: 7.3 } ] },
        { k: 'draw', h: 'Where the factorial comes from',
          n: "Why divide by factorials? Take the term c four x to the fourth, and differentiate. Down comes a four. Then a three. Then a two. Then a one. What's left is twenty four c four. Lower powers have died on the way. Higher powers still carry an x, and at zero that's nothing. So the fourth derivative at zero sees exactly one term. It had no choice: c n is the n th derivative over n factorial.",
          items: [
            ...[['$x^2$', 'dim'], ['$c_4x^4$', 'gold'], ['$x^6$', 'dim']].map(([s, col], i) => ({ t: 'text', x: 95, y: 170 + 90 * i, s, col, al: 'c', px: 25, at: i === 1 ? 1 : 7 - 0.5 * i + (i === 0 ? 0 : 1.6) })),
            ...[['$4c_4x^3$'], ['$12c_4x^2$'], ['$24c_4x$'], ['$24\\,c_4$']].map(([s], i) => ({ t: 'text', x: 270 + 185 * i, y: 260, s, col: i === 3 ? 'lime' : 'gold', al: 'c', px: 25, at: 2 + i })),
            ...[['$2x$'], ['$2$'], ['$0$'], ['$0$']].map(([s], i) => ({ t: 'text', x: 270 + 185 * i, y: 170, s, col: 'dim', al: 'c', px: 25, at: 7 + 0.15 * (i + 1) })),
            ...[['$6x^5$'], ['$30x^4$'], ['$120x^3$'], ['$360x^2$']].map(([s], i) => ({ t: 'text', x: 270 + 185 * i, y: 350, s, col: 'dim', al: 'c', px: 25, at: 8 + 0.15 * (i + 1) })),
            ...[2, 3, 4, 5].map((a, i) => ({ t: 'arrow', x1: 145 + 185 * i, y1: 260, x2: 205 + 185 * i, y2: 260, col: 'lime', w: 2.6, at: a })), ...[4, 3, 2, 1].map((v, i) => ({ t: 'text', x: 172 + 185 * i, y: 232, s: `$\\times ${v}$`, col: 'lime', al: 'c', px: 19, at: 2 + i })),
            { t: 'hl', x: 770, y: 228, w: 112, h: 62, at: 6 }, { t: 'text', x: 825, y: 128, s: 'at $x = 0$', al: 'c', col: 'dim', px: 18, at: 6 }, { t: 'text', x: 905, y: 350, s: '$\\to 0$', al: 'c', col: 'dim', px: 20, at: 8.9 },
            { t: 'text', x: 480, y: 450, s: '$c_n = \\dfrac{f^{(n)}(0)}{n!}$', al: 'c', px: 30, at: 10 }, { t: 'hl', x: 345, y: 388, w: 270, h: 124, at: 10.3 } ] },
        { k: 'tbl', h: 'Worth knowing by heart',
          rows: [['function', 'series', 'works for'], ['$e^x$', '$1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$', 'every $x$'], ['$\\sin x$', '$x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$', 'every $x$'], ['$\\cos x$', '$1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots$', 'every $x$'], ['$\\ln(1+x)$', '$x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots$', '$-1 < x \\le 1$']],
          at: [0, 0, 1, 2, 3],
          n: "For e to the x, every derivative at zero is one, so it's just one over n factorial. Sine keeps the odd powers, with signs that alternate. Cosine keeps the even ones. The log has no factorials, so it only reaches one. And each centre has just one series, so steal from this list." },
        { k: 'calc', h: 'Ten derivatives, without differentiating', q: 'Let $f(x) = x^2 e^{-x^2}$. Find $f^{(10)}(0)$.',
          qn: 'Let f be x squared, times e to the minus x squared. Find its tenth derivative at zero.',
          steps: [
            { s: '$e^{u} = 1 + u + \\dfrac{u^2}{2!} + \\dfrac{u^3}{3!} + \\dfrac{u^4}{4!} + \\cdots$ with $u = -x^2$', why: 'steal the series for $e^u$', n: "Ten product rules? No. Steal the series for e to the u." },
            { s: '$x^2e^{-x^2} = x^2 - x^4 + \\dfrac{x^6}{2!} - \\dfrac{x^8}{3!} + \\dfrac{x^{10}}{4!} - \\cdots$', why: 'multiply every term by $x^2$', n: 'Multiply every term by x squared. The x to the tenth has coefficient one over twenty four.' },
            { s: '$\\dfrac{f^{(10)}(0)}{10!} = \\dfrac{1}{4!}$', why: 'there is only one series, so this is the Taylor series', n: 'But that coefficient is also the tenth derivative over ten factorial.' },
            { s: '$f^{(10)}(0) = \\dfrac{10!}{4!} = 151\\,200$', why: '$3\\,628\\,800 \\div 24$', n: 'So the answer is ten factorial over four factorial: a hundred and fifty one thousand, two hundred.' } ] },
        { k: 'q', q: '$\\arctan x = x - \\dfrac{x^3}{3} + \\dfrac{x^5}{5} - \\dfrac{x^7}{7} + \\cdots$. What is its seventh derivative at $0$?',
          qn: 'What is the seventh derivative of the arctangent at zero?',
          o: ['$-\\tfrac17$', '$-720$', '$720$', '$-5040$'], c: 1, a: '$-720$',
          w: ['$f^{(7)}(0) = 7!\\,c_7 = 5040\\times\\left(-\\tfrac17\\right) = -720$', '$-\\tfrac17$ is the coefficient, not the derivative', '$-5040$ assumes the series has $7!$ underneath, as sine does; $720$ loses the sign'],
          an: 'Minus seven hundred and twenty. Multiply the coefficient, minus a seventh, by seven factorial. Five thousand and forty treats it like sine, with a factorial underneath.' },
      ] },

      { t: 'How wrong are you?', sub: 'The remainder', s: [
        { k: 'draw', h: 'The error is the next term, nearly',
          n: "You have to stop somewhere. So how big is the gap? Here's e to the x, and its parabola. Taylor's theorem says the gap looks exactly like the next term, with one change. The derivative isn't taken at zero. It's taken at some point c, in between. Nobody tells you where. Just find the biggest that derivative can get, and call it M. Near zero, the gap closes fast: halve x, and this one shrinks about eight times.",
          items: [
            { t: 'graph', ...EG, xt: [1, 2], yt: [2, 4, 6, 8], fns: [{ f: 'exp(x)', col: 'blue' }], at: 2 }, over(EG, '1+x+x^2/2', 'gold', { at: 2.4 }), { t: 'text', x: 405, y: 190, s: '$e^x$', al: 'r', col: 'blue', px: 22, at: 2 }, { t: 'text', x: 420, y: 395, s: '$1 + x + \\dfrac{x^2}{2}$', col: 'gold', al: 'c', px: 20, at: 2.4 },
            { t: 'text', x: 530, y: 490, s: '$x$', col: 'dim', px: 20, at: 2 }, 
            { t: 'line', x1: ex(D), y1: ey(`1+${D}+${D}^2/2`), x2: ex(D), y2: ey(`exp(${D})`), col: 'rose', w: 7, at: 3, dur: 0.1 }, { t: 'line', x1: ex(D), y1: ey(`1+${D}+${D}^2/2`), x2: ex(D), y2: 490, col: 'dim', w: 1.6, dash: [4, 5], at: 3, dur: 0.1 },
            { t: 'text', x: 575, y: 165, s: 'gap $= \\dfrac{f\'\'\'(c)}{3!}\\,x^3$', col: 'rose', px: 25, at: 3.4 }, { t: 'text', x: 575, y: 225, s: '$c$: between $0$ and $x$', col: 'dim', px: 19, at: 5 },
            { t: 'text', x: 745, y: 350, s: '$|\\text{error}| \\le \\dfrac{M}{(n+1)!}\\,|x-a|^{n+1}$', al: 'c', px: 18, at: 7 }, { t: 'hl', x: 565, y: 300, w: 360, h: 100, at: 7.3 }, { t: 'text', x: 745, y: 430, s: '$M$: the most $|f^{(n+1)}|$ gets', al: 'c', col: 'dim', px: 18, at: 7.5 } ] },
        { k: 'draw', h: 'The factorial always wins',
          n: "Could the sine series ever work at ten? There, a term's size is ten to the n over n factorial. It starts badly. Ten, fifty, a hundred and sixty seven. By the tenth it's over two and a half thousand. But past ten, each step multiplies by less than one. And down it comes. By thirty it's under a hundredth. Sine's derivatives never exceed one, so the error dies, at every x.",
          items: [
            { t: 'line', x1: 90, y1: 480, x2: 880, y2: 480, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 500, y: 165, s: 'size of a term at $x = 10$: $\\;\\dfrac{10^n}{n!}$', col: 'gold', px: 22, at: 1 },
            ...TF.map((v, n) => ({ t: 'line', x1: 110 + 25 * n, y1: 480, x2: 110 + 25 * n, y2: `480-${f1(Math.max(1, v * 0.118))}*${upTo(1)}`, col: n <= 10 ? 'rose' : 'green', w: 15, at: n <= 3 ? 2.2 + n * 0.5 : n <= 10 ? 3.5 + (n - 3) * 0.1 : n <= 20 ? 5 + (n - 10) * 0.08 : 6 + (n - 20) * 0.07, dur: 0.15 })),
            ...[0, 10, 20, 30].map(n => ({ t: 'text', x: 110 + 25 * n, y: 502, s: `$${n}$`, al: 'c', col: 'dim', px: 18, at: 1 })), { t: 'text', x: 885, y: 502, s: '$n$', col: 'dim', px: 19, at: 1 },
            { t: 'text', x: 348, y: 122, s: '$2756$', al: 'c', col: 'rose', px: 20, at: 4.3 }, { t: 'text', x: 660, y: 340, s: '$\\dfrac{x^n}{n!} \\to 0$ for every $x$', al: 'c', col: 'green', px: 24, at: 8 }, { t: 'text', x: 850, y: 440, s: '$0.004$', al: 'c', col: 'green', px: 19, at: 7 } ] },
        { k: 'calc', h: 'How many terms for e?', q: 'Use $e = 1 + 1 + \\dfrac1{2!} + \\dfrac1{3!} + \\cdots$. Where can you stop and be certain the error is under $10^{-6}$?',
          qn: 'Use the series for e, one plus one plus a half plus a sixth, and so on. Where can you stop, and be certain the error is under one millionth?',
          steps: [
            { s: 'On $[0,1]$ every derivative is $e^t \\le e < 3$, so $M = 3$', why: '$M$ must hold all the way from $0$ to $1$', n: 'Every derivative is e to the t. Up to one, that stays below three, so M is three.' },
            { s: '$|R_n| \\le \\dfrac{3}{(n+1)!} < 10^{-6}$', why: '$x - a = 1$', n: 'The error is at most three over n plus one, factorial. Make that less than a millionth.' },
            { s: '$9! = 362\\,880$ is too small. $10! = 3\\,628\\,800$ will do', why: 'we need $(n+1)! > 3\\,000\\,000$', n: 'The factorial must pass three million, and ten factorial is the first that does.' },
            { s: '$n = 9$: $\\;e \\approx 2.7182815$', why: 'true: $2.7182818\\ldots$', n: 'So stop at n equals nine. That\'s ten terms.' } ] },
        { k: 'draw', h: 'The series that lies',
          n: "This curve is e to the minus one over x squared, with zero filled in at the middle. It leaves zero so gently that every derivative there is nought. So its Taylor series is nought, plus nought x, plus nought x squared. That converges, everywhere, to the wrong answer. They agree at a single point.",
          items: [
            { t: 'graph', x: 80, y: 125, w: 560, h: 340, xr: [-3, 3], yr: [-0.12, 1.1], xt: [-3, -2, -1, 1, 2, 3], yt: [1], fns: [{ f: 'exp(-1/(x^2+0.000001))', col: 'blue', w: 4 }], trace: { f: 0, x: '2.6*cos(0.5*t)' }, at: 1 }, { t: 'text', x: 648, y: 412, s: '$x$', col: 'dim', px: 19, at: 1 }, { t: 'text', x: 680, y: 165, s: '$y = e^{-1/x^2}$', col: 'blue', px: 25, at: 1 },
            { t: 'text', x: 680, y: 235, s: 'at $x = 0.2$: $\\;10^{-11}$', col: 'dim', px: 20, at: 2 }, { t: 'line', x1: 80, y1: 431.6, x2: 640, y2: 431.6, col: 'rose', w: 5, at: 3 }, { t: 'text', x: 680, y: 305, s: '$0 + 0x + 0x^2 + \\cdots$', col: 'rose', px: 20, at: 3 },
            { t: 'circle', x: 360, y: 431.6, r: 10, col: 'gold', w: 3.4, at: 4 }, { t: 'text', x: 680, y: 400, s: 'equal only at $0$', col: 'gold', px: 20, at: 4 } ] },
        { k: 'tip', warn: true, h: 'Two different questions', wrong: 'The Taylor series converges, so it equals the function', strikeAt: 1,
          p: 'Does it converge? Ratio test. Does it converge to $f$? Only if $R_n(x) \\to 0$.',
          n: 'It converges, so it equals the function? No. Converging to f is a second question, and only the remainder answers it.' },
      ] },

      { t: "Newton's power", sub: 'The binomial series', s: [
        { k: 'draw', h: 'A square root you can see',
          n: "What's the square root of one plus x? It's the side of a square whose area is one plus x. So begin with a square of side one. Share out the extra x as two strips, each x over two wide. Nearly. But now we've got a corner nobody asked for, x squared over four. To pay for it, shave x squared over eight off two sides. One, plus x over two, minus x squared over eight. Carry on, and you get a series.",
          items: [
            { t: 'art', x: 110, y: 500, paths: [{ d: 'M0 0L270 0L270 -270L0 -270Z', fill: 'rgba(140,200,255,.25)', col: 'blue', w: 3, len: 1100 }], at: 2 }, { t: 'text', x: 245, y: 365, s: '$1$', al: 'c', px: 28, at: 2 },
            { t: 'art', x: `386+120*(1-${upTo(1)})`, y: 500, paths: [{ d: 'M0 0L74 0L74 -270L0 -270Z', fill: 'rgba(232,189,98,.3)', col: 'gold', w: 3, len: 700 }], at: 3 }, { t: 'art', x: 110, y: `224-60*(1-${upTo(1)})`, paths: [{ d: 'M0 0L270 0L270 -74L0 -74Z', fill: 'rgba(232,189,98,.3)', col: 'gold', w: 3, len: 700 }], at: 3.3 },
            { t: 'text', x: 423, y: 365, s: '$\\dfrac{x}{2}$', al: 'c', col: 'gold', px: 22, at: 3.5 }, { t: 'text', x: 245, y: 187, s: '$\\dfrac{x}{2}$', al: 'c', col: 'gold', px: 21, at: 3.5 },
            { t: 'art', x: 386, y: 224, paths: [{ d: 'M0 0L74 0L74 -74L0 -74Z', fill: 'rgba(246,165,138,.55)', col: 'rose', w: 3, len: 320 }], at: 5 }, { t: 'text', x: 423, y: 187, s: '$\\dfrac{x^2}{4}$', al: 'c', col: 'ink', px: 19, at: 5 },
            { t: 'line', x1: 455, y1: 500, x2: 455, y2: 150, col: 'rose', w: 9, at: 6 }, { t: 'line', x1: 110, y1: 155, x2: 460, y2: 155, col: 'rose', w: 9, at: 6 }, { t: 'text', x: 478, y: 325, s: '$\\dfrac{x^2}{8}$', col: 'rose', px: 22, at: 6 },
            { t: 'text', x: 575, y: 180, s: 'area: $1 + x$', px: 24, at: 1 }, { t: 'text', x: 575, y: 228, s: 'side: $\\sqrt{1+x}$', px: 24, at: 1.4 }, { t: 'text', x: 575, y: 400, s: '$\\sqrt{1+x} = 1 + \\dfrac{x}{2} - \\dfrac{x^2}{8} + \\cdots$', px: 20, col: 'gold', at: 7 }, { t: 'hl', x: 560, y: 355, w: 365, h: 90, at: 7.5 } ] },
        { k: 'eq', h: 'Any power at all',
          lines: ['(1+x)^k = 1 + kx + \\frac{k(k-1)}{2!}x^2 + \\frac{k(k-1)(k-2)}{3!}x^3 + \\cdots', 'k = \\tfrac12:\\quad \\frac{\\frac12\\left(-\\frac12\\right)}{2} = -\\frac18', '|x| < 1'], box: 0,
          note: 'If $k = 0, 1, 2, \\ldots$ a factor hits $0$ and it stops: the ordinary binomial theorem.',
          n: "Newton kept the binomial pattern, and let the power be anything. For a half, the factors are a half, then minus a half: over two, that's minus an eighth, just as we drew. Unless k is a whole number it never stops, and it needs x between minus one and one." },
        { k: 'q', q: 'You want $\\sqrt{10}$ from the binomial series. Which set-up works?',
          qn: 'You want the square root of ten from the binomial series. Which set-up works?',
          o: ['$\\sqrt{1+9} = 1 + \\tfrac92 - \\tfrac{81}{8} + \\cdots$', '$3\\sqrt{1+\\tfrac19} = 3\\left(1 + \\tfrac1{18} - \\tfrac1{648} + \\cdots\\right)$', '$3\\left(1 + \\tfrac12 - \\tfrac18 + \\cdots\\right)$', 'Any of them, with enough terms'], c: 1, a: '$3\\left(1 + \\tfrac1{18} - \\tfrac1{648}\\right) = 3.1620\\ldots$',
          w: ['$x = \\tfrac19$ is small: three terms give $3.16204$, and $\\sqrt{10} = 3.16228$', '$x = 9$ is far outside $|x| < 1$: more terms make it worse', 'The third takes $9$ out but leaves $1$ inside, and that is $3\\sqrt2$'],
          an: 'The second. Take out the nine, and what\'s left is a ninth, which is small. The first uses x equal to nine, far outside the radius, so more terms only make it worse. The third forgets to divide the one by nine. That\'s three root two.' },
      ] },

      { t: 'The wall, explained', sub: 'Limits, integrals and a trip off the line', s: [
        { k: 'draw', h: 'Cancel first, then look',
          n: "What's a series good for? Limits. Tan x minus sine x, over x cubed, at zero. They both begin with x, so that cancels. Tan then goes up by a third of x cubed, and sine goes down by a sixth. The gap's half of x cubed, and the limit is a half. But keep every term up to the cube: write sine as plain x, and you lose the answer.",
          items: [
            { t: 'graph', x: 80, y: 125, w: 330, h: 350, xr: [0, 1.1], yr: [0, 1.9], xt: [1], yt: [1], fns: [{ f: 'tan(x)', col: 'gold' }, { f: 'sin(x)', col: 'blue' }], at: 1.5 }, { t: 'text', x: 340, y: 190, s: '$\\tan x$', col: 'gold', al: 'r', px: 21, at: 1.5 }, { t: 'text', x: 350, y: 375, s: '$\\sin x$', col: 'blue', px: 21, at: 1.5 },
            { t: 'text', x: 432, y: 475, s: '$x$', col: 'dim', px: 20, at: 1.5 }, { t: 'text', x: 922, y: 475, s: '$x$', col: 'dim', px: 20, at: 2 }, 
            { t: 'line', x1: `80+300*${LX}`, y1: `475-184.21*sin(${LX})`, x2: `80+300*${LX}`, y2: `475-184.21*tan(${LX})`, col: 'rose', w: 6, at: 2, dur: 0.1 },
            { t: 'graph', x: 530, y: 295, w: 370, h: 180, xr: [0, 1.1], yr: [0, 1], xt: [1], yt: [[0.5, '½']], fns: [{ f: '(tan(x)-sin(x))/x^3', col: 'rose', a: 0.02 }], guides: [{ y: 0.5, col: 'green' }], trace: { f: 0, x: LX }, at: 2 }, { t: 'text', x: 545, y: 272, s: 'gap $\\div\\; x^3$', col: 'rose', px: 19, at: 2 },
            { t: 'text', x: 530, y: 140, s: '$\\tan x = x + \\tfrac13x^3 + \\cdots$', col: 'gold', px: 22, at: 3.2 }, { t: 'text', x: 530, y: 180, s: '$\\sin x = x - \\tfrac16x^3 + \\cdots$', col: 'blue', px: 22, at: 4 }, { t: 'text', x: 530, y: 222, s: 'gap $= \\tfrac12x^3 + \\cdots$', col: 'rose', px: 22, at: 5 },
            { t: 'circle', x: 530, y: 385, r: 7, col: 'green', w: 3, at: 5 } ] },
        { k: 'draw', h: 'Feed it an imaginary number',
          n: "Now put something odd into e to the x: i times theta. The series only adds and multiplies, so it doesn't mind. Each power of i is a quarter turn. So the terms are arrows, each turned left from the last. Watch theta grow. The arrows get wild. But their tip just walks round a circle of radius one. Across, it's cosine. Up, it's sine. And when theta reaches pi, it lands on minus one.",
          items: [
            { t: 'line', x1: 60, y1: 325, x2: 560, y2: 325, col: 'axis', w: 1.8, at: 0 }, { t: 'line', x1: 350, y1: 110, x2: 350, y2: 525, col: 'axis', w: 1.8, at: 0 }, { t: 'text', x: 362, y: 512, s: 'imaginary', col: 'dim', px: 17, at: 0 }, { t: 'text', x: 548, y: 347, s: 'real', col: 'dim', al: 'c', px: 17, at: 0 },
            { t: 'circle', x: 350, y: 325, r: 62, col: 'green', w: 2, dash: [5, 5], at: 6 },
            ...EU.map(([a, b, c, d], n) => ({ t: 'arrow', x1: a, y1: b, x2: c, y2: d, col: n % 2 ? 'gold' : 'blue', w: n < 6 ? 3 : 2, hs: n < 6 ? 11 : 7, at: 3, dur: 0.3 })),
            { t: 'mover', x: `350+62*cos(${TH})`, y: `325-62*sin(${TH})`, r: 8, col: 'rose', trail: 14, at: 3.4 - 0.4 },
            { t: 'text', x: 600, y: 165, s: '$e^{i\\theta} = 1 + i\\theta - \\dfrac{\\theta^2}{2!} - \\cdots$', px: 21, at: 1 }, { t: 'text', x: 600, y: 230, s: '$\\times\\, i$: a quarter turn', col: 'dim', px: 19, at: 2 },
            { t: 'text', x: 600, y: 325, s: '$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$', col: 'green', px: 25, at: 8 }, { t: 'text', x: 600, y: 400, s: '$e^{i\\pi} = -1$', col: 'rose', px: 27, at: 9 } ] },
        { k: 'draw', h: 'What was hiding at distance one',
          n: "So numbers live on a plane, not just a line. Back to our smooth curve, one over one plus x squared. Put in i. Square it, you get minus one, so you're dividing by nought. There's the wall: it blows up at i, and at minus i. A power series works inside a circle, and the circle can't pass a break. From zero, the breaks are one away. Walk the centre along to one, and the circle grows to root two, still pinned at i.",
          items: [
            { t: 'line', x1: 60, y1: 320, x2: 620, y2: 320, col: 'axis', w: 2, at: 0 }, { t: 'line', x1: 270, y1: 110, x2: 270, y2: 525, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 612, y: 343, s: 'real', col: 'dim', al: 'c', px: 17, at: 0 },
            ...[-1, 1, 2].map(v => ({ t: 'text', x: 270 + 130 * v + (v === 1 ? 12 : -12), y: 342, s: `$${v}$`, al: 'c', col: 'dim', px: 18, at: 0 })),
            ...[190, 450].flatMap((y, i) => [{ t: 'line', x1: 261, y1: y - 9, x2: 279, y2: y + 9, col: 'rose', w: 5, at: 2 + i * 1.5 }, { t: 'line', x1: 261, y1: y + 9, x2: 279, y2: y - 9, col: 'rose', w: 5, at: 2 + i * 1.5 }, { t: 'text', x: 256, y, s: i ? '$-i$' : '$i$', al: 'r', col: 'rose', px: 24, at: 2 + i * 1.5 }]),
            { t: 'circle', x: 270, y: 320, r: 130, col: 'green', w: 3.4, fill: 'rgba(159,224,182,.1)', at: 5, until: 7 }, { t: 'line', x1: 270, y1: 320, x2: 270, y2: 195, col: 'green', w: 4, at: 6, until: 7 }, { t: 'text', x: 284, y: 255, s: '$1$', col: 'green', px: 22, at: 6, until: 7 },
            { t: 'circle', x: `270+130*${CC}`, y: 320, r: `130*sqrt(1+${CC}^2)`, col: 'green', w: 3.4, fill: 'rgba(159,224,182,.1)', at: 7, dur: 0.05 }, { t: 'line', x1: `270+130*${CC}`, y1: 320, x2: 270, y2: 190, col: 'green', w: 4, at: 7, dur: 0.05 }, { t: 'mover', x: `270+130*${CC}`, y: 320, r: 7, col: 'gold', at: 7 }, { t: 'text', x: 352, y: 245, s: '$\\sqrt2$', col: 'green', px: 23, at: 7.6 },
            { t: 'text', x: 660, y: 165, s: '$\\dfrac{1}{1+x^2}$', col: 'blue', px: 26, at: 1 }, { t: 'text', x: 660, y: 250, s: '$1 + i^2 = 0$', col: 'rose', px: 25, at: 3 }, { t: 'text', x: 660, y: 345, s: '$R$ = the distance to', col: 'green', px: 20, at: 5 }, { t: 'text', x: 660, y: 375, s: 'the nearest trouble', col: 'green', px: 20, at: 5 } ] },
        { k: 'q', q: 'You expand $\\dfrac{1}{x^2+4}$ about $x = 3$. What is the radius of convergence?',
          qn: 'You expand one over x squared plus four, about x equals three. What is the radius of convergence?',
          o: ['$2$', '$3$', '$\\sqrt{13}$', 'Infinite'], c: 2, a: '$\\sqrt{13}$',
          w: ['Trouble where $x^2 = -4$: at $\\pm2i$', 'From $3$ to $2i$: $\\sqrt{3^2+2^2} = \\sqrt{13}$', '$2$ is the radius about $0$; $3$ measures to $0$, where nothing is wrong'],
          an: 'Root thirteen. The trouble is at plus and minus two i: three across, and two up. Two is the radius about zero.' },
        { k: 'tip', more: true, h: 'An unreasonable sum', p: '$\\sin x$ is zero at every multiple of $\\pi$. Write it as a product of those zeros, compare the $x^3$ term, and $1 + \\frac14 + \\frac19 + \\frac1{16} + \\cdots = \\frac{\\pi^2}{6}$.',
          n: "Euler built sine from its zeros, matched the x cubed term, and found that one over every square adds up to pi squared over six." },
        { k: 'xq', ctx: 'The function $e^{-x^2}$ has no antiderivative you can write down. Use its series.',
          ctxn: 'E to the minus x squared has no antiderivative you can write down. So use its series.',
          parts: [
            { q: 'Write $e^{-x^2}$ as a power series, as far as the term in $x^8$, and say where it is valid.', qn: 'Write the series as far as x to the eighth, and say where it is valid.', m: 2,
              a: ['M1 Put $u = -x^2$ into $e^u = \\sum \\dfrac{u^n}{n!}$', 'A1 $1 - x^2 + \\dfrac{x^4}{2} - \\dfrac{x^6}{6} + \\dfrac{x^8}{24} - \\cdots$, for every $x$'],
              an: 'Put minus x squared into the exponential series. One, minus x squared, plus x to the fourth over two, and so on. It works for every x.' },
            { q: 'Hence find $\\displaystyle\\int_0^1 e^{-x^2}dx$ with an error you can prove is below $0.001$.', qn: 'Hence find the integral from nought to one, with an error you can prove is below one thousandth.', m: 4,
              a: ['M1 Integrate term by term: $1 - \\dfrac13 + \\dfrac1{10} - \\dfrac1{42} + \\dfrac1{216} - \\dfrac1{1320} + \\cdots$', 'B1 It alternates and the terms fall to $0$, so the error is less than the first term left out', 'M1 $\\dfrac1{1320} = 0.00076 < 0.001$, so five terms are enough', 'A1 $0.7475$ (true value $0.7468$)'],
              w: 'Saying "the next term is small" without saying that the series alternates loses the B1.',
              an: 'Integrate each term: one, minus a third, plus a tenth, and so on. It alternates, and the terms shrink, so the error is less than the first one you leave out. After five terms that\'s one over one thousand three hundred and twenty: small enough. Nought point seven four seven five.' } ] },
        { k: 'sum', p: ['It works on an interval: $R = \\frac1L$, then test both ends', 'Inside it, integrate and differentiate like a polynomial', 'One series per centre: $c_n = \\frac{f^{(n)}(a)}{n!}$', 'Error $\\le \\frac{M}{(n+1)!}|x-a|^{n+1}$, and it must go to $0$', '$R$ reaches as far as the nearest trouble, even off the line'],
          n: "A power series works on an interval, and you check the ends by hand. Inside, treat it like a polynomial. Its coefficients are derivatives over factorials, and the remainder says how wrong you are. And if a series quits for no reason you can see, look off the line. The lectures add the proofs, and differential equations." },
      ] },
    ],
  });
})();
