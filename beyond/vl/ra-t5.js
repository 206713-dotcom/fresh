// Real Analysis, topic 5: Measuring sets, and the great inequalities. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what is measured or averaged gold, curves and sets blue, lids and bounds lime, what escapes or is lost rose.
(function () {
  const PI = Math.PI, f1 = v => +v.toFixed(1), f4 = v => +v.toFixed(4);
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`, go = T => `(${upTo(T)}/${T})`;             // time that stops at T; 0 to 1 in T seconds
  const pos = a => `((abs(${a})+(${a}))/2)`;                                                                         // never below zero
  const moving = (N, P, more) => { const Q = Array.from({ length: N + 1 }, (_, i) => P(i / N)); return Q.slice(1).map((q, i) => Object.assign({ t: 'line', x1: Q[i][0], y1: Q[i][1], x2: q[0], y2: q[1], col: 'gold', w: 4, dur: .1 }, more)); };
  const curve = (f, a, b, X, Y, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [f1(X(x)), f1(Y(f(x)))]; });
  const T = (x, y, s, more) => Object.assign({ t: 'text', x, y, s, px: 20 }, more);
  const axes = (x0, y0, x1, y1, at) => [{ t: 'arrow', x1: x0, y1: y0, x2: x1, y2: y0, col: 'axis', w: 2, at }, { t: 'arrow', x1: x0, y1: y0, x2: x0, y2: y1, col: 'axis', w: 2, at }];
  const gcd = (a, b) => b ? gcd(b, a % b) : a;

  // the fractions between 0 and 1, by their bottom number
  const FR = []; for (let q = 2; q <= 28; q++) for (let p = 1; p < q; p++) if (gcd(p, q) === 1) FR.push([p, q]);
  // the table of fractions, walked column by column
  const CX = q => 96 + 68 * (q - 2), CY = p => 148 + 60 * (p - 1), WALK = []; for (let q = 2; q <= 7; q++) { const c = [[CX(q) + 24, CY(0) + 24], [CX(q) + 24, CY(q % 2 ? q - 1 : q) + 30]]; WALK.push(...(q % 2 ? c.reverse() : c)); } WALK[0] = [CX(2) + 24, CY(1) - 12]; WALK[1] = [CX(2) + 24, CY(2) + 30];
  // Cantor: the pieces after n cuts
  const cantor = n => { let L = [[0, 1]]; for (let i = 0; i < n; i++) L = L.flatMap(([a, b]) => { const d = (b - a) / 3; return [[a, a + d], [b - d, b]]; }); return L; };
  const bars = (L, x, w, y, h) => L.map(([a, b]) => `M${(x + w * a).toFixed(2)} ${y}H${(x + w * b).toFixed(2)}V${y + h}H${(x + w * a).toFixed(2)}Z`).join('');
  const wall = (L, x, w, y, h, more) => Object.assign({ t: 'art', x, y, paths: [{ d: bars(L, 0, w, 0, h), fill: 'blue' }] }, more);
  // the same with holes of 1/4^n: half of the length stays
  const fat = n => { let L = [[0, 1]]; for (let i = 1; i <= n; i++) L = L.flatMap(([a, b]) => { const m = (a + b) / 2, h = Math.pow(.25, i) / 2; return [[a, m - h], [m + h, b]]; }); return L; };
  // coins: value, place in the row, place in the sorted rows
  const COINS = [5, 1, 2, 5, 2, 1, 2, 5, 1, 2], seen = { 5: 0, 2: 0, 1: 0 }, CC = { 5: ['gold', 31], 2: ['lime', 26], 1: ['blue', 21] }, RY = { 5: 300, 2: 385, 1: 462 };
  const coins = COINS.map((v, i) => { const k = seen[v]++; return { v, x0: 120 + 80 * i, x1: 180 + 74 * k, y1: RY[v] }; });
  // slicing sideways: two humps
  const LEV = `(292*${go(17)})`, HUMP = [[270, 170, 190], [640, 190, 290]], half = (h, L) => `(${h[1]}*sqrt(${pos(`1-(${L})/${h[2]}`)}))`;
  // the blocks n high and 1/n wide
  const BN = `(1+4*${go(13)})`, BX = `700/${BN}`, LID = (() => { const P = [[800, 430], [800, 430 - 66]]; for (let n = 1; n <= 5; n++) { const x = 100 + 700 / (n + 1); P.push([f1(x), 430 - 66 * n]); if (n < 5) P.push([f1(x), 430 - 66 * (n + 1)]); } return P; })();
  // the race: 720 px of road, blue in 9 s, gold in 10.125 s
  const RT = upTo(9), GT = upTo(10.125), carX = { blue: `120+80*${RT}`, gold: `120+(53.333*(${GT}+6.75-abs(${GT}-6.75))/2+106.667*(abs(${GT}-6.75)+${GT}-6.75)/2)` };
  const car = (x, y, c, at) => ({ t: 'art', x, y, paths: [{ d: 'M-34 0L-34 -13L-20 -15L-9 -27L13 -27L23 -14L35 -11L35 0Z', fill: c, col: c, w: 2 }, { d: 'M-22 0A7 7 0 1 0 -8 0A7 7 0 1 0 -22 0ZM12 0A7 7 0 1 0 26 0A7 7 0 1 0 12 0Z', fill: '#0a1914', col: 'ink', w: 2.4 }], at });
  // seconds per kilometre against speed
  const SX = v => 130 + (v - 30) * 5.2, SY = s => 450 - s * 3, sx = v => `(130+(${v}-30)*5.2)`, sy = v => `(450-10800/(${v}))`;
  // weights on a bent curve
  const JX = [150, 320, 560, 800], jf = x => 470 - .00255 * (x - 440) ** 2, JW = ['(1+0.95*sin(0.8*t))', '(1-0.95*sin(0.57*t))', '(1-0.95*sin(1.1*t))', '(1+0.95*sin(0.43*t))'], JS = `(${JW.join('+')})`, jx = `((${JW.map((w, i) => `${w}*${JX[i]}`).join('+')})/${JS})`, jy = `((${JW.map((w, i) => `${w}*${f1(jf(JX[i]))}`).join('+')})/${JS})`, jc = `(470-0.00255*(${jx}-440)^2)`;
  // a box with edges adding to 30
  const S1 = `(1-${go(24)})`, BA = `(10+6.5*${S1}*cos(0.55*t))`, BB = `(10-4.5*${S1}*cos(0.55*t+0.9))`, BC = `(30-${BA}-${BB})`, K = 13, P = (a, b, c) => [`80+${K}*(${a}*${BA}+0.55*${c}*${BC})`, `440-${K}*(${b}*${BB}+0.42*${c}*${BC})`];
  const edge = (p, q, more) => { const [a, b] = P(...p), [c, d] = P(...q); return { t: 'line', x1: a, y1: b, x2: c, y2: d, col: 'blue', w: 3, dur: .5, at: 0, ...more }; };
  // the circle and the line 3x + 4y = 10
  const QS = 92, QX = x => 590 + QS * x, QY = y => 450 - QS * y;
  // t^n e^-t, moved to the middle and squeezed: g_n(u) = exp(n ln(1 + u/sqrt n) - u sqrt n)
  const GX = u => 480 + 88 * u, GY = v => 440 - 270 * v, GN = `exp(3.9*${go(13)})`, gn = u => `exp(${GN}*ln(${pos(`1+(${u})/sqrt(${GN})-0.000001`)}+0.000001)-(${u})*sqrt(${GN}))`;

  BVL.add('ra-t5', {
    title: 'Measuring sets, and the great inequalities',
    intro: 'The fractions are everywhere on the line, and a millimetre of tape covers them all. From that comes a better integral; from one bent curve come the great inequalities; and the two together tell you how large a thousand factorial is.',
    chapters: [
      { t: 'Everywhere, and weighing nothing', sub: 'A metre of fractions, a millimetre of tape', s: [
        { k: 'draw', h: 'How much tape?',
          n: "Here's a ruler, one metre long. I'll mark every fraction on it: the halves, the thirds, the quarters, and on for ever. Between any two there's another, so they're everywhere. Now hide them, every single one, under strips of tape. How much tape does the whole job take? One millimetre. Less, if you're short of tape.",
          items: [
            { t: 'rect', x: 80, y: 380, w: 800, h: 34, col: 'dim', fill: '#143128', at: 0 }, T(80, 438, '0', { al: 'c', col: 'dim', at: 0 }), T(880, 438, '1 m', { al: 'c', col: 'dim', at: 0 }),
            ...FR.map(([p, q]) => ({ t: 'line', x1: 80 + 800 * p / q, y1: 380, x2: 80 + 800 * p / q, y2: f1(372 - 440 / q), col: q < 5 ? 'gold2' : 'blue', w: q < 5 ? 3 : q < 12 ? 2 : 1.3, dur: .5, at: q < 5 ? 1 + (q - 2) * .2 : 1.6 + (q - 5) * .055 })),
            T(480, 130, '$\\frac12$', { al: 'c', px: 24, col: 'gold2', at: 1 }), T(347, 204, '$\\frac13$', { al: 'c', px: 24, col: 'gold2', at: 1.2 }), T(613, 204, '$\\frac23$', { al: 'c', px: 24, col: 'gold2', at: 1.2 }), T(280, 238, '$\\frac14$', { al: 'c', px: 24, col: 'gold2', at: 1.4 }), T(680, 238, '$\\frac34$', { al: 'c', px: 24, col: 'gold2', at: 1.4 }),
            ...FR.slice(0, 120).map(([p, q], i) => { const w = Math.max(2.5, 46 / Math.pow(1.45, i)); return { t: 'rect', x: f1(80 + 800 * p / q - w / 2), y: 384, w: f1(w), h: 26, col: 'rgba(0,0,0,0)', lw: .1, fill: 'gold', dur: .3, at: 3 + i / 120 }; }),
            T(480, 438, 'the tape (drawn far too wide)', { al: 'c', col: 'gold', px: 18, at: 3.4 }),
            { t: 'line', x1: 80, y1: 484, x2: 880, y2: 484, col: 'dim', w: 2, at: 5 }, { t: 'rect', x: 80, y: 470, w: 1, h: 28, col: 'gold', fill: 'gold', lw: 1.5, at: 5 }, T(480, 510, 'all of it, end to end: 1 mm', { al: 'c', col: 'gold', at: 5 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say when a set weighs nothing, and prove it', 'Integrate by sorting values, as Lebesgue did', 'Take a limit inside an integral, and say why you may', 'Use Jensen, Cauchy and Schwarz, and a tangent', 'Estimate $1000!$ on the back of an envelope'],
          n: "First we measure sets, and get a better integral out of it. Then one bent curve gives us the great inequalities. And at the end the two halves meet, in a formula for a thousand factorial." },
      ] },

      { t: 'A ruler for dust', sub: 'Measure zero, and Cantor\'s set', s: [
        { k: 'draw', h: 'Make a list, then halve the tape',
          n: "The trick is to make a list. Sort the fractions by their bottom number, and walk down one column and up the next, skipping repeats. Every fraction gets its turn. So there's a first, a second, a third. The first gets half a millimetre of tape, the second a quarter, the third an eighth. However long you go on, the total never gets past one millimetre. Want less? Start with less.",
          items: [
            ...[2, 3, 4, 5, 6, 7].flatMap(q => Array.from({ length: q - 1 }, (_, i) => T(CX(q), CY(i + 1), `$\\frac{${i + 1}}{${q}}$`, { al: 'c', px: 25, col: gcd(i + 1, q) > 1 ? 'dim' : 'ink', at: .5 + (q - 2) * .12 }))),
            ...[[2, 4], [2, 6], [3, 6], [4, 6]].map(([p, q]) => ({ t: 'strike', x1: CX(q) - 15, y1: CY(p) + 15, x2: CX(q) + 15, y2: CY(p) - 15, w: 2.5, at: 1.8 })),
            { t: 'path', pts: WALK, col: 'rgba(232,189,98,.55)', w: 3, dur: 8, at: 1 }, T(478, 112, '$\\dots$', { px: 26, at: 2 }),
            { t: 'rect', x: 520, y: 250, w: 384, h: 56, col: 'lime', at: 4 }, { t: 'brace', x1: 520, y1: 228, x2: 904, y2: 228, col: 'lime', at: 4 }, T(712, 205, '1 mm', { al: 'c', col: 'lime', at: 4 }),
            ...[1, 2, 3, 4, 5, 6, 7].map(n => ({ t: 'rect', x: f1(520 + 384 * (1 - Math.pow(.5, n - 1))), y: 252, w: f1(384 * Math.pow(.5, n)), h: 52, col: '#0a1914', lw: 1.5, fill: n % 2 ? 'gold' : 'gold2', at: n === 1 ? 4 : n === 2 ? 4.45 : n === 3 ? 4.75 : 5 + (n - 4) * .2 })),
            T(616, 279, '1st', { al: 'c', col: '#0a1914', at: 4 }), T(760, 279, '2nd', { al: 'c', col: '#0a1914', at: 4.45 }), T(832, 279, '3rd', { al: 'c', col: '#0a1914', px: 18, at: 4.75 }),
            T(712, 360, '$\\frac12+\\frac14+\\frac18+\\frac1{16}+\\dots=1$', { al: 'c', px: 24, col: 'gold', at: 5 }),
            T(712, 440, 'number $n$ gets $\\dfrac{\\varepsilon}{2^n}$: total $\\varepsilon$', { al: 'c', px: 24, at: 7 }) ] },
        { k: 'def', term: 'Measure zero',
          text: 'A set has measure zero if, for every $\\varepsilon>0$, a list of intervals covers it whose lengths add up to less than $\\varepsilon$. Every set that can be put in a list has measure zero.',
          n: "That's the definition. A set has measure zero if, whatever epsilon you name, intervals can cover it with a total length below epsilon. So anything you can list weighs nothing. Throw a dart at the line, and the chance of hitting a fraction is zero." },
        { k: 'draw', h: 'Cutting out the middle, for ever',
          n: "So is everything that weighs nothing just a list? Take a line, and cut out the middle third. Two pieces are left, so cut out their middle thirds. Then again, and again, for ever. Each round keeps two thirds of the length. After ten rounds less than two per cent is left. In the end the length is zero, and what remains is called Cantor's dust.",
          items: [
            { t: 'line', x1: 79, y1: 130, x2: 701, y2: 130, col: 'blue', w: 14, at: 0.6 }, T(740, 130, 'length 1', { col: 'gold', at: 0.6 }),
            wall(cantor(4), 72, 636, 130 + 64 * 4 - 8, 16, { at: 3.3 }), wall(cantor(5), 72, 636, 130 + 64 * 5 - 8, 16, { at: 3.6 }),
            ...[1, 2, 3].flatMap(n => { const y = 130 + 64 * n, at = [0, 1.3, 2.4, 3][n], X = v => f1(72 + 636 * v), D = f1(636 / Math.pow(3, n) / 2 + (n > 1 ? 7 : 7)), E = `*(1-exp(-2.2*t))`; return cantor(n - 1).flatMap(([a, b]) => { const m = X((a + b) / 2), h = `${D}${E}`; return [{ t: 'line', x1: X(a) + 7, y1: y, x2: `${m}-${h}`, y2: y, col: 'blue', w: 14, dur: .1, at }, { t: 'line', x1: `${m}+${h}`, y1: y, x2: X(b) - 7, y2: y, col: 'blue', w: 14, dur: .1, at }]; }).concat(n < 3 ? cantor(n - 1).map(([a, b]) => T(X((a + b) / 2), y, 'gone', { al: 'c', col: 'rose', px: 17, at: at + .5 })) : []); }),
            ...[['\\tfrac23=0.667', 4], ['\\tfrac49=0.444', 4.2], ['0.296', 4.4], ['0.198', 4.6], ['0.132', 4.8]].map(([s, at], i) => T(740, 194 + 64 * i, `$${s}$`, { col: 'gold', at })),
            T(390, 508, 'after 10 rounds: $\\left(\\frac23\\right)^{10}=0.017$', { al: 'c', px: 23, col: 'gold', at: 5 }) ] },
        { k: 'draw', h: 'Count the points in the dust',
          n: "Now count its points. To reach one, you choose left or right at every cut, for ever. Write zero for left and two for right, and you have its digits in base three. Left, right, left, right, without end: that's one quarter. Now turn every two into a one, and call it base two. You get one third. Every number from nought to one turns up this way. So the dust weighs nothing, and has as many points as the whole line.",
          items: [
            ...[0, 1, 2, 3, 4].map(n => wall(cantor(n), 100, 760, 106 + 64 * n, 12, { at: n * .18 })),
            ...[[1 / 6, 176], [5 / 18, 240], [13 / 54, 304], [41 / 162, 368]].map(([v, y], i, L) => { const p = i ? L[i - 1] : [.5, 112]; return { t: 'arrow', x1: f1(100 + 760 * p[0]), y1: p[1] + 8, x2: f1(100 + 760 * v), y2: y - 9, col: 'gold', w: 3.4, dur: .6, at: 3 + i * .17 }; }),
            ...[[1 / 6, 176, 'left', -1], [5 / 18, 240, 'right', 1], [13 / 54, 304, 'left', -1], [41 / 162, 368, 'right', 1]].map(([v, y, s, d], i) => T(f1(100 + 760 * v) + 26 * d + (i === 2 ? -14 : 0) + (i === 1 ? 16 : 0), y + 22, `${s}: ${i % 2 ? 2 : 0}`, { al: d < 0 ? 'r' : 'l', col: 'gold', px: 19, at: 3 + i * .17 })),
            T(240, 428, '$0.020202\\dots$ in base 3', { al: 'c', px: 23, col: 'gold', at: 3.7 }), T(240, 480, '$=\\frac14$', { al: 'c', px: 30, col: 'gold', at: 3.9 }),
            { t: 'arrow', x1: 430, y1: 428, x2: 530, y2: 428, col: 'dim', at: 4 }, T(480, 400, '$2\\to1$', { al: 'c', px: 20, col: 'dim', at: 4 }),
            T(720, 428, '$0.010101\\dots$ in base 2', { al: 'c', px: 23, col: 'lime', at: 4.3 }), T(720, 480, '$=\\frac13$', { al: 'c', px: 30, col: 'lime', at: 5 }) ] },
        { k: 'q', q: 'Cut smaller holes. At step $n$, take a middle piece of length $\\frac1{4^n}$ out of each of the $2^{n-1}$ pieces. In the end no interval is left, however short. What length remains?',
          qn: 'Cut smaller holes. At step n, take a piece of length one over four to the n from the middle of each of the two to the n minus one pieces. In the end no interval survives. What length remains?',
          o: ['$0$', '$\\frac12$', '$\\frac23$', '$\\frac34$'], c: 1, a: 'Half of the line: $\\frac12$',
          fig: [0, 1, 2, 3, 4].flatMap(n => [wall(fat(n), 575, 350, 162 + 56 * n, 16, {})]).concat([T(750, 445, 'and so on', { al: 'c', col: 'dim' })]),
          w: ['Cut away: $\\sum2^{n-1}\\cdot\\frac1{4^n}=\\frac14+\\frac18+\\frac1{16}+\\dots=\\frac12$', '$0$: full of holes does not mean weightless', '$\\frac23$ counts one hole at each step instead of $2^{n-1}$', '$\\frac34$ stops after the first cut'],
          an: "A half. The holes add up to a quarter, plus an eighth, plus a sixteenth, which is a half. Zero is what your eyes tell you, because no interval survives. But full of holes isn't the same as weightless. Two thirds counts only one hole at each step." },
      ] },

      { t: 'Sort the money first', sub: 'Lebesgue\'s integral', s: [
        { k: 'draw', h: 'Two ways to count coins',
          n: "Ten coins on a table. Add them up as they lie, from left to right, and that's Riemann's way. Lebesgue sorts them first. Now it's value times how many. Three fives, four twos, three ones: twenty six. Same total, and he never cared where a coin was lying.",
          items: [
            ...coins.map((c, i) => ({ t: 'circle', x: `${c.x0}+${c.x1 - c.x0}*${go(1.6)}`, y: `170+${c.y1 - 170}*${go(1.6)}`, r: CC[c.v][1], col: CC[c.v][0], fill: '#143128', w: 4, dur: .1, at: 2 })),
            ...coins.map((c, i) => ({ t: 'circle', x: c.x0, y: 170, r: CC[c.v][1], col: CC[c.v][0], fill: '#143128', w: 4, at: i * .06, until: 2 })),
            ...coins.flatMap((c, i) => [T(c.x0, 170, String(c.v), { al: 'c', px: 23, col: CC[c.v][0], at: i * .06, until: 2 }), T(c.x1, c.y1, String(c.v), { al: 'c', px: 23, col: CC[c.v][0], at: 2.8 })]),
            { t: 'arrow', x1: 90, y1: 232, x2: 870, y2: 232, col: 'dim', at: 1, until: 2 }, T(480, 262, 'Riemann: as they lie', { al: 'c', col: 'dim', at: 1, until: 2 }),
            T(600, 300, '$5\\times3=15$', { px: 25, col: 'gold', at: 4 }), T(600, 385, '$2\\times4=8$', { px: 25, col: 'lime', at: 4.3 }), T(600, 462, '$1\\times3=3$', { px: 25, col: 'blue', at: 4.6 }), T(830, 385, '$26$', { px: 38, al: 'c', col: 'gold2', at: 4.8 }),
            T(480, 170, 'Lebesgue: value $\\times$ how many', { al: 'c', px: 25, at: 3 }) ] },
        { k: 'draw', h: 'Slice it sideways',
          n: "Do the same to a function, and slice it sideways. At this height, how much of the axis lies under the curve? Measure that set, however many pieces it's in. The level climbs, and the set shrinks. Add up all those lengths, and that's the area. For tame functions Riemann gets exactly the same. But now the sets may be as wild as you like.",
          items: [
            ...axes(70, 440, 890, 118, 0), T(890, 462, '$x$', { al: 'c', col: 'dim', at: 0 }), T(92, 122, '$f(x)$', { col: 'blue', px: 21, at: 0 }),
            ...HUMP.flatMap(h => Array.from({ length: Math.floor(h[2] / 6) }, (_, j) => { const L = 3 + 6 * j, w = f1(h[1] * Math.sqrt(Math.max(0, 1 - L / h[2]))), on = `*(1+sign(${LEV}-${L}))/2`; return { t: 'line', x1: `${h[0]}-${w}${on}`, y1: 440 - L, x2: `${h[0]}+${w}${on}`, y2: 440 - L, col: 'rgba(232,189,98,.34)', w: 5, dur: .1, at: 1 }; })),
            ...HUMP.map(h => ({ t: 'path', pts: curve(x => h[2] * (1 - ((x - h[0]) / h[1]) ** 2), h[0] - h[1], h[0] + h[1], x => x, y => 440 - y), col: 'blue', w: 4, at: .3 })),
            ...HUMP.flatMap(h => [{ t: 'line', x1: `${h[0]}-${half(h, LEV)}`, y1: `440-${LEV}`, x2: `${h[0]}+${half(h, LEV)}`, y2: `440-${LEV}`, col: 'gold', w: 4, dur: .1, at: 1 }, { t: 'line', x1: `${h[0]}-${half(h, LEV)}`, y1: 440, x2: `${h[0]}+${half(h, LEV)}`, y2: 440, col: 'gold', w: 10, dur: .1, at: 1 }]),
            T(455, 485, 'the set where $f$ is above the level', { al: 'c', col: 'gold', at: 2 }), T(300, 192, 'area $=\\int$ (length at level $y$) $dy$', { al: 'c', px: 21, col: 'gold2', at: 4 }) ] },
        { k: 'q', q: 'On $[0,2]$ let $f(x)=7$ when $x$ is a fraction and $f(x)=3$ when it is not. What is Lebesgue\'s $\\displaystyle\\int_0^2f$?',
          qn: 'On the interval from nought to two, f is seven at every fraction, and three everywhere else. What is Lebesgue\'s integral of f?',
          o: ['$6$', '$10$', '$14$', 'It has none'], c: 0, a: '$7\\cdot0+3\\cdot2=6$',
          fig: [...axes(600, 430, 920, 140, undefined), ...Array.from({ length: 48 }, (_, i) => ({ t: 'circle', x: 606 + 6 * i, y: 190, r: 1.7, col: 'rose', fill: 'rose', w: .5 })), { t: 'line', x1: 603, y1: 320, x2: 890, y2: 320, col: 'blue', w: 4 }, T(588, 190, '7', { al: 'r', col: 'rose' }), T(588, 320, '3', { al: 'r', col: 'blue' }), T(890, 454, '2', { al: 'c', col: 'dim' }), T(745, 166, 'fractions', { al: 'c', col: 'rose', px: 18 }), T(745, 346, 'all the rest', { al: 'c', col: 'blue', px: 18 })],
          w: ['The fractions have measure $0$, the rest of $[0,2]$ has measure $2$', '$10$ averages $7$ and $3$, as if both sets were equally heavy', '$14$ is Riemann\'s upper sum: every slice contains a fraction', '"None" is Riemann\'s answer: his lower sums stay at $6$, his upper sums at $14$'],
          an: "Six. Seven times nothing, plus three times two. Ten would treat both sets as equally heavy. Fourteen is Riemann's upper sum, since every slice holds a fraction. And none is Riemann's own verdict, because his lower sums stay at six and never meet it." },
      ] },

      { t: 'Taking the limit inside', sub: 'One lid for all of them', s: [
        { k: 'draw', h: 'The area that got away',
          n: "Here's a block, one wide and one high. Its area is one. Now make it taller and thinner, n high and one over n wide, so the area stays one for ever. But stand at a point, and wait. The block slides off to your left, and from then on you see zero. So at every point the limit is zero, and the limit of the area is one. The area got away, through the roof.",
          items: [
            ...axes(100, 430, 870, 84, 0), T(800, 454, '$1$', { al: 'c', col: 'dim', at: 0 }), T(866, 454, '$x$', { al: 'c', col: 'dim', at: 0 }), T(84, 364, '$1$', { al: 'r', col: 'dim', at: 0 }),
            ...Array.from({ length: 22 }, (_, i) => ({ t: 'line', x1: 101, y1: `430-${f4((i + .5) / 22)}*66*${BN}`, x2: `100+${BX}`, y2: `430-${f4((i + .5) / 22)}*66*${BN}`, col: 'rgba(232,189,98,.3)', w: 3, dur: .1, at: 2 })),
            ...Array.from({ length: 10 }, (_, i) => ({ t: 'line', x1: 101, y1: 430 - 66 * (i + .5) / 10, x2: 800, y2: 430 - 66 * (i + .5) / 10, col: 'rgba(232,189,98,.3)', w: 5, dur: .4, at: 0, until: 2 })),
            { t: 'path', pts: [[100, 364], [800, 364], [800, 430]], col: 'gold', w: 4, at: 0, until: 2 },
            { t: 'line', x1: 100, y1: `430-66*${BN}`, x2: `100+${BX}`, y2: `430-66*${BN}`, col: 'gold', w: 4, dur: .1, at: 2 }, { t: 'line', x1: `100+${BX}`, y1: `430-66*${BN}`, x2: `100+${BX}`, y2: 430, col: 'gold', w: 4, dur: .1, at: 2 },
            T(560, 150, 'area $=n\\cdot\\frac1n=1$', { px: 27, col: 'gold', at: 2 }),
            { t: 'person', x: 380, y: 468, s: .62, col: 'rose', at: 3 }, { t: 'circle', x: 380, y: 430, r: 7, col: 'rose', fill: 'rose', at: 4 }, T(440, 488, 'here: $f_n(x)=0$ once $n>\\frac1x$', { col: 'rose', px: 21, at: 4 }),
            T(560, 230, '$f_n(x)\\to0$ at every $x$', { px: 25, col: 'rose', at: 5 }), T(560, 285, 'but $\\displaystyle\\int f_n\\to1$', { px: 25, col: 'gold', at: 5.5 }) ] },
        { k: 'draw', h: 'Put a lid on it',
          n: "What stops an escape? A lid. That's one function g, above all of them, whose own area is finite. Then nothing gets out, and you may take the limit inside the integral. That's dominated convergence. And our blocks? Their lowest possible lid is this staircase. Its area is a half, plus a third, plus a quarter, and so on, which is infinite. No lid, no theorem.",
          items: [
            ...axes(100, 430, 870, 90, 0), T(800, 454, '$1$', { al: 'c', col: 'dim', at: 0 }), T(866, 454, '$x$', { al: 'c', col: 'dim', at: 0 }),
            T(650, 126, '$|f_n|\\le g$ for every $n$', { al: 'c', px: 23, col: 'lime', at: 2 }), T(650, 176, '$\\int g<\\infty$', { al: 'c', px: 23, col: 'lime', at: 2.6 }), T(650, 238, '$\\displaystyle\\lim_{n\\to\\infty}\\int f_n=\\int\\lim_{n\\to\\infty} f_n$', { al: 'c', px: 23, col: 'gold', at: 3 }), { t: 'hl', x: 478, y: 98, w: 344, h: 184, at: 4 },
            ...[1, 2, 3, 4, 5].map(n => ({ t: 'path', pts: [[100, 430 - 66 * n], [f1(100 + 700 / n), 430 - 66 * n], [f1(100 + 700 / n), 430]], col: 'rgba(232,189,98,.55)', w: 2.4, at: 5 })),
            { t: 'path', pts: LID, col: 'lime', w: 5, dur: 2.5, at: 6 },
            ...[1, 2, 3, 4].map(n => T(f1(100 + 350 * (1 / n + 1 / (n + 1))), n === 4 ? 458 : 408, `$\\frac1${n + 1}$`, { al: 'c', px: 23, col: 'lime', at: 7 + n * .12 })),
            T(480, 505, 'area under the lid: $\\frac12+\\frac13+\\frac14+\\dots=\\infty$', { al: 'c', px: 23, col: 'rose', at: 7.5 }) ] },
        { k: 'calc', h: 'A limit with a lid', q: 'Find $\\displaystyle\\lim_{n\\to\\infty}\\int_0^\\infty n\\sin\\!\\left(\\frac xn\\right)e^{-x}\\,dx$, and say why the limit may go inside.',
          qn: 'Take n times the sine of x over n, times e to the minus x, and integrate from nought to infinity. What is the limit as n grows, and why may it go inside?',
          fig: [...axes(590, 430, 930, 150, undefined), T(925, 455, '$x$', { al: 'c', col: 'dim' }), { t: 'path', pts: curve(x => x * Math.exp(-x), 0, 7, x => 590 + 46 * x, y => 430 - 640 * y), col: 'lime', w: 4, step: 1 }, T(700, 190, '$g=x\\,e^{-x}$', { col: 'lime', px: 21, step: 1 }),
            ...moving(60, v => { const x = f4(7 * v), N = `exp(1.6*(1-cos(0.6*t)))`; return [f1(590 + 322 * v), `430-640*${N}*sin(${x}/${N})*${f4(Math.exp(-x))}`]; }, { w: 3, at: 0 }), T(760, 480, '$f_n$, with $n$ growing and falling', { al: 'c', col: 'gold', px: 18 })],
          steps: [
            { s: 'For each $x$: $\\;n\\sin\\frac xn\\to x$', why: '$\\sin u\\approx u$ when $u$ is small', n: 'Fix x. As n grows, x over n is tiny, and the sine of a tiny number is nearly that number. So the integrand goes to x e to the minus x.' },
            { s: 'Lid: $\\left|n\\sin\\frac xn\\right|e^{-x}\\le x\\,e^{-x}=g(x)$', why: '$|\\sin u|\\le u$ for $u\\ge0$', n: 'Now the lid. The sine of u is never bigger than u, so every one of these functions stays under x e to the minus x.' },
            { s: '$\\displaystyle\\int_0^\\infty x\\,e^{-x}dx=1<\\infty$', why: 'the lid has finite area', n: 'And the lid has area one. That is finite, so the theorem applies.' },
            { s: 'The limit is $\\displaystyle\\int_0^\\infty x\\,e^{-x}dx=1$', why: 'check: the exact value is $\\frac{n^2}{n^2+1}$', n: 'So the limit goes inside, and the answer is one. You can check it: the exact value is n squared over n squared plus one, and that does go to one.' } ] },
        { k: 'tip', h: 'Three things to write down',
          p: 'Name the limit $f$. Name the lid $g$, and check that it does not contain $n$. Say that $\\int g$ is finite. Without the lid, no marks for the limit.',
          n: "In an exam, write three things: what the functions go to, what the lid is, and that its integral is finite. Forget the lid, and the right answer earns very little." },
      ] },

      { t: 'One bent curve', sub: 'Convex functions and Jensen', s: [
        { k: 'draw', h: 'Two cars, one road',
          n: "Two cars start together on the same road. Blue holds ninety all the way. Gold does half the way at sixty, and the other half at a hundred and twenty. That's an average of ninety too, isn't it? No. Blue gets home first, and gold's average was only eighty. Gold spent twice as long being slow as being fast.",
          items: [
            { t: 'rect', x: 90, y: 200, w: 800, h: 34, col: 'rgba(0,0,0,0)', fill: '#1c3a31', at: 0 }, { t: 'rect', x: 90, y: 370, w: 800, h: 34, col: 'rgba(0,0,0,0)', fill: '#1c3a31', at: 0 },
            { t: 'line', x1: 120, y1: 140, x2: 120, y2: 420, col: 'dim', w: 2, dash: [6, 6], at: 0 }, { t: 'line', x1: 840, y1: 140, x2: 840, y2: 420, col: 'ink', w: 4, at: 0 }, T(840, 120, 'home', { al: 'c', at: 0 }), { t: 'line', x1: 480, y1: 340, x2: 480, y2: 420, col: 'dim', w: 2, dash: [6, 6], at: 2 }, T(480, 322, 'half way', { al: 'c', col: 'dim', px: 18, at: 2 }),
            { ...car(120, 204, 'blue', 0), until: 1 }, { ...car(120, 374, 'gold', 0), until: 1 }, car(carX.blue, 204, 'blue', 1), car(carX.gold, 374, 'gold', 1),
            T(480, 262, '90 km/h', { al: 'c', col: 'blue', px: 23, at: 1 }), T(300, 432, '60 km/h', { al: 'c', col: 'gold', px: 23, at: 2 }), T(660, 432, '120 km/h', { al: 'c', col: 'gold', px: 23, at: 2.5 }),
            T(480, 492, 'gold\'s average: $80$ km/h, not $90$', { al: 'c', px: 25, col: 'gold2', at: 5 }) ] },
        { k: 'draw', h: 'The chord lies above',
          n: "Here's why. Plot the seconds you need for one kilometre, against your speed. Gold's average is half way along this chord: forty five seconds, which is eighty kilometres an hour. Blue sits on the curve straight below, at forty. The curve bends upwards, so any chord, anywhere, lies above it. That's all convex means. You test it with the second derivative: never negative.",
          items: [
            ...axes(130, 450, 720, 110, 0), T(716, 478, 'speed', { al: 'r', col: 'dim', at: 1 }), T(148, 116, 'seconds for 1 km', { col: 'dim', at: 1 }),
            { t: 'path', pts: curve(v => 3600 / v, 34, 138, SX, SY), col: 'blue', w: 4, dur: 1.8, at: 1 },
            ...[60, 90, 120].map(v => T(SX(v), 474, String(v), { al: 'c', col: 'dim', at: 1.4 })),
            { t: 'line', x1: SX(60), y1: SY(60), x2: SX(120), y2: SY(30), col: 'gold', w: 3.4, at: 2, until: 4, dim: true }, ...[[60, 60], [120, 30]].map(([v, s]) => ({ t: 'circle', x: SX(v), y: SY(s), r: 6, col: 'gold', fill: 'gold', at: 2 })),
            { t: 'circle', x: SX(90), y: SY(45), r: 8, col: 'gold2', fill: 'gold2', at: 2.4 }, T(SX(90) + 18, SY(45) - 20, 'gold: 45 s', { col: 'gold2', px: 21, at: 2.4 }),
            { t: 'line', x1: SX(90), y1: SY(45), x2: SX(90), y2: 450, col: 'dim', w: 1.8, dash: [5, 5], at: 3 }, { t: 'circle', x: SX(90), y: SY(40), r: 8, col: 'blue', fill: 'blue', at: 3 }, T(SX(90) - 16, SY(40) + 26, 'blue: 40 s', { al: 'r', col: 'blue', px: 21, at: 3 }),
            (() => { const a = `(54+16*sin(0.9*t))`, b = `(118+17*sin(0.7*t+1))`; return { t: 'line', x1: sx(a), y1: sy(a), x2: sx(b), y2: sy(b), col: 'rose', w: 3.4, dur: .3, at: 4 }; })(),
            T(740, 250, '$f\'\'\\ge0$', { px: 30, col: 'lime', at: 6 }), T(740, 300, 'bent upwards', { col: 'lime', at: 6 }) ] },
        { k: 'draw', h: 'Jensen: hang weights on it',
          n: "Now hang several weights on the curve. Their balance point lies somewhere inside this shape. Change the weights as you like: it wanders about, but it can't get below the curve. How high is it? That's the average of f. Straight below, on the curve, sits f of the average. So f of the average is at most the average of f. That's Jensen's inequality, and you've just seen the proof.",
          items: [
            { t: 'path', pts: curve(jf, 110, 830, x => x, y => y), col: 'blue', w: 4.5, at: 0 }, { t: 'path', pts: [150, 320, 560, 800].map(x => [x, f1(jf(x))]), close: 1, col: 'rgba(140,200,255,.5)', w: 1.6, dash: [6, 6], fill: 'rgba(140,200,255,.1)', at: 1 },
            ...JX.map((x, i) => ({ t: 'circle', x, y: f1(jf(x)), r: 13, col: 'ink', fill: '#4b6a5e', at: 0, until: 2 })), ...JX.map((x, i) => ({ t: 'circle', x, y: f1(jf(x)), r: `13*sqrt(${JW[i]})`, col: 'ink', fill: '#4b6a5e', dur: .1, at: 2 })),
            { t: 'circle', x: f1(JX.reduce((a, b) => a + b) / 4), y: f1(JX.reduce((a, b) => a + jf(b), 0) / 4), r: 9, col: 'gold', fill: 'gold', at: 1, until: 2 },
            { t: 'line', x1: jx, y1: jy, x2: jx, y2: jc, col: 'gold2', w: 2.4, dash: [5, 5], dur: .3, at: 2 }, { t: 'circle', x: jx, y: jy, r: 9, col: 'gold', fill: 'gold', dur: .1, at: 2 }, { t: 'circle', x: jx, y: jc, r: 8, col: 'rose', fill: 'rose', dur: .1, at: 2 },
            T(300, 124, 'gold: average of $f$', { px: 22, col: 'gold', at: 3 }), T(300, 158, 'rose: $f$ of the average', { px: 22, col: 'rose', at: 4 }),
            T(480, 512, '$f\\!\\left(\\sum w_ix_i\\right)\\le\\sum w_if(x_i)$', { al: 'c', px: 28, col: 'gold2', at: 5 }) ] },
        { k: 'q', q: 'The average of some positive numbers is $25$. What can you say about the average of their square roots?',
          qn: 'Some positive numbers have the average twenty five. What can you say about the average of their square roots?',
          o: ['It is exactly $5$', 'It is at least $5$', 'It is at most $5$', 'Nothing'], c: 2, a: 'At most $5$',
          fig: [...axes(590, 430, 930, 150, undefined), { t: 'path', pts: curve(Math.sqrt, 0, 50, x => 590 + 6.2 * x, y => 430 - 34 * y), col: 'blue', w: 4 }, { t: 'line', x1: 596.2, y1: 396, x2: 893.8, y2: f1(430 - 34 * Math.sqrt(49)), col: 'gold', w: 3 }, { t: 'circle', x: 745, y: f1(430 - 34 * 4), r: 7, col: 'gold', fill: 'gold' }, { t: 'circle', x: 745, y: 260, r: 7, col: 'rose', fill: 'rose' }, T(745, 236, '$\\sqrt{25}=5$', { al: 'r', col: 'rose' }), T(764, 314, 'average $4$', { col: 'gold' }), T(596, 454, '1', { al: 'c', col: 'dim' }), T(894, 454, '49', { al: 'c', col: 'dim' }), T(745, 454, '25', { al: 'c', col: 'dim' })],
          w: ['$\\sqrt x$ bends downwards, so its chords lie below it and Jensen turns round', 'Take $1$ and $49$: average $25$, and the roots average $\\frac{1+7}2=4$', 'Exactly $5$ only if all the numbers are $25$', '"At least" is Jensen for a curve bent upwards'],
          an: 'At most five. The root curve bends downwards, so Jensen turns round. Try one and forty nine. Their average is twenty five, and their roots, one and seven, average only four. And at least five uses Jensen the wrong way round.' },
        { k: 'tip', warn: true, h: 'Jensen has a direction', wrong: '$f$ of the average is always the smaller one.',
          p: 'Only if $f$ is bent upwards. First write $f\'\'$: for $x^2$, $\\frac1x$, $e^x$, $-\\ln x$ it is positive. For $\\sqrt x$ and $\\ln x$ it is negative, and $\\le$ becomes $\\ge$.',
          n: "So don't learn Jensen as f of the average is always smaller. Check the second derivative first. For squares, one over x and e to the x, it's positive. For roots and logs it's negative, and everything flips.", strikeAt: 1 },
      ] },

      { t: 'What falls out of it', sub: 'Means, Cauchy and Schwarz, a tangent', s: [
        { k: 'draw', h: 'The biggest box',
          n: "A box has edges a, b and c that add up to thirty. How much can it hold? Minus the logarithm is bent upwards. Give that to Jensen, and logs turn products into sums, so out comes this: the geometric mean is at most the ordinary mean. Here that's ten. So the volume is at most a thousand, and only the cube gets there.",
          items: [
            ...[[[0, 0, 0], [1, 0, 0]], [[1, 0, 0], [1, 1, 0]], [[1, 1, 0], [0, 1, 0]], [[0, 1, 0], [0, 0, 0]], [[1, 0, 0], [1, 0, 1]], [[1, 1, 0], [1, 1, 1]], [[0, 1, 0], [0, 1, 1]], [[1, 0, 1], [1, 1, 1]], [[1, 1, 1], [0, 1, 1]]].map(([p, q]) => edge(p, q, {})),
            ...[[[0, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 1]], [[0, 0, 1], [0, 1, 1]]].map(([p, q]) => edge(p, q, { col: 'rgba(140,200,255,.4)', w: 1.8, dash: [5, 6] })),
            T(230, 480, '$a+b+c=30$', { al: 'c', px: 24, at: 0 }),
            { t: 'line', x1: 450, y1: 441, x2: 530, y2: 441, col: 'axis', w: 2, at: 0 }, ...[0, 1, 2, 3, 4, 5, 6].map(i => ({ t: 'line', x1: 472 + 6 * i, y1: 438, x2: 472 + 6 * i, y2: `438-0.268*${BA}*${BB}*${BC}`, col: 'gold', w: 6.5, dur: .3, at: 0 })), T(490, 466, 'volume', { al: 'c', col: 'gold', at: 0 }), { t: 'line', x1: 440, y1: 170, x2: 540, y2: 170, col: 'lime', w: 3, dash: [7, 6], at: 5 }, T(490, 148, '$1000$', { al: 'c', col: 'lime', at: 5 }),
            T(735, 160, '$-\\ln(\\text{mean})\\le\\text{mean of }{-\\ln}$', { al: 'c', px: 20, col: 'blue', at: 3 }), T(740, 250, '$\\sqrt[3]{abc}\\le\\dfrac{a+b+c}3$', { al: 'c', px: 30, col: 'gold', at: 3.6 }), T(740, 330, '$=10$', { al: 'c', px: 28, at: 4 }), T(740, 400, '$abc\\le10^3=1000$', { al: 'c', px: 28, col: 'lime', at: 5 }) ] },
        { k: 'q', q: 'Cauchy and Schwarz: $\\left(\\sum a_ib_i\\right)^2\\le\\sum a_i^2\\,\\sum b_i^2$. Use it. If $3x+4y=10$, how small can $x^2+y^2$ be?',
          qn: 'Cauchy and Schwarz say that a sum of products, squared, is at most the two sums of squares multiplied. Use that. If three x plus four y is ten, how small can x squared plus y squared be?',
          o: ['$2$', '$\\frac{100}{49}$', '$4$', '$10$'], c: 2, a: '$x^2+y^2\\ge4$, at $(1.2,\\,1.6)$',
          fig: [...axes(590, 450, 935, 130, undefined), T(932, 474, '$x$', { al: 'c', col: 'dim' }), T(608, 134, '$y$', { col: 'dim' }),
            { t: 'line', x1: QX(-.1), y1: f1(QY(2.575)), x2: QX(3.5), y2: f1(QY(-.125)), col: 'blue', w: 4 }, T(720, 232, '$3x+4y=10$', { col: 'blue', px: 21 }),
            ...moving(40, v => { const a = -.05 + v * (PI / 2 + .1), R = `(${2 * QS}*${go(5)})`; return [`590+${R}*${f4(Math.cos(a))}`, `450-${R}*${f4(Math.sin(a))}`]; }, { at: 0 })],
          w: ['$100=(3\\cdot x+4\\cdot y)^2\\le(3^2+4^2)(x^2+y^2)=25\\,(x^2+y^2)$', 'Equal when $x:y=3:4$: the circle touches the line', '$2$ is the distance from zero, not its square', '$\\frac{100}{49}$ adds $3+4$ before squaring'],
          an: 'Four. Ten squared is at most twenty five times what we want, so it is at least four. In the picture, a circle grows until it touches the line, where x to y is three to four. Two is its radius, not the radius squared.' },
        { k: 'calc', h: 'Birthdays from one tangent', q: 'There are $23$ people in a room. Show, with no long multiplication, that the chance of $23$ different birthdays is below $\\frac12$.',
          qn: 'There are twenty three people in a room. Show, without a long multiplication, that the chance of twenty three different birthdays is below a half.',
          fig: [...axes(590, 420, 930, 150, undefined), { t: 'path', pts: curve(x => Math.exp(x), -2, 1.25, x => 760 + 84 * x, y => 420 - 66 * y), col: 'blue', w: 4 }, { t: 'line', x1: 760 - 84 * 1.3, y1: 420 + 66 * .3, x2: 760 + 84 * 1.9, y2: f1(420 - 66 * 2.9), col: 'gold', w: 3.4, step: 1 }, { t: 'circle', x: 760, y: 354, r: 7, col: 'gold2', fill: 'gold2', step: 1 }, T(848, 172, '$e^x$', { al: 'r', col: 'blue', px: 24 }), T(868, 290, '$1+x$', { col: 'gold', px: 22, step: 1 }), T(760, 444, '$0$', { al: 'c', col: 'dim' })],
          steps: [
            { s: '$P=\\left(1-\\frac1{365}\\right)\\left(1-\\frac2{365}\\right)\\cdots\\left(1-\\frac{22}{365}\\right)$', why: 'each newcomer must avoid the days already taken', n: 'Each newcomer has to avoid the days already taken. That gives twenty two factors, and multiplying them out is no fun.' },
            { s: '$1+x\\le e^x$ for every $x$', why: 'a curve bent upwards lies above its tangents', n: 'But a curve bent upwards also lies above its tangents. The tangent to e to the x at zero is one plus x. So one plus x is at most e to the x.' },
            { s: '$P\\le e^{-(1+2+\\dots+22)/365}=e^{-253/365}$', why: 'products of powers of $e$: add the exponents', n: 'Use it on every factor, and the exponents just add. One to twenty two makes two hundred and fifty three.' },
            { s: '$P\\le0.499998<\\frac12$', why: 'true value: $0.4927$', n: 'And that is zero point four nine nine nine nine eight. Below a half, by a whisker. The true value is about zero point four nine three.' } ] },
      ] },

      { t: 'How large is a thousand factorial?', sub: 'Both halves meet', s: [
        { k: 'draw', h: 'A peak that turns into a bell',
          n: "The area under t to the n, times e to the minus t, is exactly n factorial. It has one peak, at t equals n. Slide the peak to the middle, scale its height to one, squeeze it sideways by root n, and let n grow. It turns into a bell. And there's a lid over all of these curves, with a finite area. So the limit goes inside, and the area goes to the bell's: root two pi.",
          items: [
            { t: 'line', x1: 100, y1: 440, x2: 890, y2: 440, col: 'axis', w: 2, at: 0 }, { t: 'line', x1: 480, y1: 440, x2: 480, y2: 130, col: 'axis', w: 1.6, dash: [6, 6], at: 1 }, T(480, 466, 'the top, $t=n$', { al: 'c', col: 'dim', at: 1 }),
            { t: 'path', pts: [[GX(-1), GY(0)], ...curve(u => (1 + u) * Math.exp(-u), -1, 4.6, GX, GY)], col: 'gold', w: 4.4, at: 0, until: 2 }, T(640, 250, '$t^n e^{-t}$', { px: 27, col: 'gold', at: 0, until: 2 }),
            ...moving(90, v => { const u = f4(-4.2 + 8.8 * v); return [f1(GX(u)), `440-270*${gn(u)}`]; }, { at: 2, w: 4.4 }),
            { t: 'path', pts: curve(u => Math.exp(-u * u / 2), -4.2, 4.6, GX, GY), col: 'blue', w: 2.6, dash: [8, 7], at: 3 }, T(330, 270, 'the bell $e^{-u^2/2}$', { al: 'r', col: 'blue', px: 23, at: 3 }),
            { t: 'path', pts: curve(u => u < 0 ? Math.exp(-u * u / 2) : (1 + u) * Math.exp(-u), -4.2, 4.6, GX, v => GY(v) - 5), col: 'lime', w: 3.6, at: 4 }, T(690, 290, 'the lid', { col: 'lime', px: 23, at: 4 }),
            T(480, 504, 'area under gold $\\to$ area under the bell $=\\sqrt{2\\pi}$', { al: 'c', px: 24, col: 'gold2', at: 5 }) ] },
        { k: 'eq', h: 'Stirling\'s formula',
          lines: ['n!=\\int_0^\\infty t^n e^{-t}\\,dt', 't=n+u\\sqrt n:\\quad n!=\\left(\\frac ne\\right)^{\\!n}\\sqrt n\\int_{-\\sqrt n}^{\\infty}\\left(1+\\tfrac u{\\sqrt n}\\right)^{\\!n}e^{-u\\sqrt n}\\,du', 'n!\\sim\\sqrt{2\\pi n}\\,\\left(\\frac ne\\right)^{\\!n}'], box: 2,
          note: '$\\sim$: the ratio goes to $1$. The relative error is about $\\frac1{12n}$.',
          n: 'Put it together. The height of the peak is n over e, to the power n. Squeezing by root n costs a factor root n. And the area that is left goes to root two pi. Multiply, and you have Stirling\'s formula. The height, times the width of a bell.' },
        { k: 'calc', h: 'The size of $1000!$', q: 'How many digits does $1000!$ have?',
          qn: 'How many digits does a thousand factorial have?',
          fig: [T(750, 150, '$1000!=1\\cdot2\\cdot3\\cdots1000$', { al: 'c', px: 24 }), T(750, 186, '$=402\\,387\\,260\\,077\\dots$', { al: 'c', px: 24 }), { t: 'art', x: 576, y: 216, paths: [{ d: Array.from({ length: 2568 }, (_, i) => `M${(5.8 * (i % 60)).toFixed(1)} ${(5.8 * Math.floor(i / 60)).toFixed(1)}h4.2v4.2h-4.2z`).join(''), fill: 'gold' }], step: 3 }, T(750, 488, 'one square for every digit', { al: 'c', col: 'gold', px: 18, step: 3 })],
          steps: [
            { s: '$\\log_{10}1000!\\approx1000\\log_{10}\\dfrac{1000}e+\\tfrac12\\log_{10}(2000\\pi)$', why: 'the logarithm of Stirling, with $n=1000$', n: 'Digits are counted by the logarithm in base ten. So take it of Stirling.' },
            { s: '$\\log_{10}\\dfrac{1000}e=3-0.434294=2.565706$', why: '$\\log_{10}e=0.434294$', n: 'The log of a thousand is three. The log of e is zero point four three four. So the big part is two thousand five hundred and sixty five point seven.' },
            { s: '$\\tfrac12\\log_{10}(6283.2)=1.899$', why: 'the width of the bell adds less than two digits', n: 'The root adds one point nine.' },
            { s: '$2565.706+1.899=2567.605$: so $2568$ digits', why: 'round up: $10^{2567.6}$ has $2568$ digits', n: 'Together, two thousand five hundred and sixty seven point six. Ten to the two has three digits, so always go up by one. That makes two thousand five hundred and sixty eight digits.' } ] },
        { k: 'q', q: 'Stirling gives $3\\,598\\,696$ for $10!=3\\,628\\,800$. It is $30\\,104$ short. What happens to the two numbers as $n$ grows?',
          qn: 'For ten factorial, which is about three point six million, Stirling is thirty thousand short. What happens as n grows?',
          o: ['The ratio goes to $1$ and the difference to $0$', 'The ratio goes to $1$ and the difference grows for ever', 'Neither settles down', 'The ratio stays at $0.99$'], c: 1, a: 'Ratio to $1$, difference without bound',
          w: ['The difference is about $\\frac{n!}{12n}$, which explodes', 'The ratio is about $1-\\frac1{12n}$: already $0.9917$ at $n=10$', 'The sign $\\sim$ speaks of the ratio only'],
          an: 'The ratio goes to one, while the difference grows for ever. The gap is about n factorial over twelve n, and that explodes. But as a share of n factorial it is one part in twelve n, which dies away. The wavy sign speaks only about the ratio.' },
        { k: 'tip', more: true, h: 'A factorial for a half',
          p: '$\\Gamma(x+1)=\\displaystyle\\int_0^\\infty t^xe^{-t}dt$ makes sense between the whole numbers: $\\left(\\tfrac12\\right)!=\\tfrac12\\sqrt\\pi=0.886$. Many curves pass through all the factorials and obey $f(x+1)=x\\,f(x)$. Only $\\Gamma$ also has a convex logarithm (Bohr and Mollerup, 1922).',
          n: "That integral doesn't care whether n is whole. Put in a half, and you get half of root pi. But couldn't some other curve run through all the factorials? Plenty do. But only this one keeps the rule and has a logarithm bent upwards. Bohr and Mollerup proved that in nineteen twenty two." },
        { k: 'xq', ctx: 'One proof from each half of the topic.', ctxn: 'One proof from each half of the topic.',
          parts: [
            { q: 'Show that a set $\\{x_1,x_2,x_3,\\dots\\}$ has measure zero.', qn: 'Show that a set you can list has measure zero.', m: 3,
              a: ['M1 Let $\\varepsilon>0$. Cover $x_n$ with an interval of length $\\frac\\varepsilon{2^{n+1}}$', 'A1 The lengths add up to $\\frac\\varepsilon2<\\varepsilon$', 'B1 $\\varepsilon$ was arbitrary'],
              an: 'Cover number n with epsilon over two to the n plus one. The total is half of epsilon. And say that epsilon was arbitrary: that sentence has its own mark.' },
            { q: 'A fair coin is thrown $2n$ times. Show that the chance of exactly $n$ heads is about $\\frac1{\\sqrt{\\pi n}}$, and find it for $100$ throws.', qn: 'A coin is thrown two n times. Show that the chance of exactly n heads is about one over root pi n, and find it for a hundred throws.', m: 4,
              a: ['B1 $P=\\dfrac{(2n)!}{(n!)^2\\,4^n}$', 'M1 Stirling: $\\dfrac{\\sqrt{4\\pi n}\\left(\\frac{2n}e\\right)^{2n}}{2\\pi n\\left(\\frac ne\\right)^{2n}4^n}$', 'A1 The powers cancel: $\\dfrac{2\\sqrt{\\pi n}}{2\\pi n}=\\dfrac1{\\sqrt{\\pi n}}$', 'A1 $n=50$: $\\dfrac1{\\sqrt{50\\pi}}=0.0798$'],
              w: 'Here $n=50$, not $100$.',
              an: 'Write the chance with factorials, and put in Stirling. All the powers cancel, and one over root pi n is left. For a hundred throws n is fifty, which gives about eight per cent. So exactly half heads is rare.' } ] },
        { k: 'sum', p: ['Cover number $n$ with $\\frac\\varepsilon{2^n}$: every list has measure zero', 'Lebesgue: value $\\times$ measure of the set where $f$ has it', 'Limit inside the integral: one lid $g$ with $\\int g<\\infty$', 'Bent upwards: $f$(average) $\\le$ average of $f$', '$n!\\sim\\sqrt{2\\pi n}\\left(\\frac ne\\right)^n$'],
          n: "So, what do you keep? Anything you can list weighs nothing. Integrate by value times measure. Take a limit inside only under a lid. A curve bent upwards lies below its chords, and that gives you the inequalities. And n factorial is the height of a peak times the width of a bell." },
      ] },
    ],
  });
})();
