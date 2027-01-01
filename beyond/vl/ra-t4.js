// Real Analysis, topic 4 — Series, and more than one direction. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: positive terms and what works green, negative terms and what goes wrong rose, sums and answers gold, maps and functions blue, the worst case violet.
(function () {
  const PI = Math.PI, r1 = v => +v.toFixed(1), rng = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;                   // time that stops at T
  const box = (x, y, w, h, a, b, c, d) => ({ X: v => r1(x + (v - a) / (b - a) * w), Y: v => r1(y + h - (v - c) / (d - c) * h), EX: e => `(${x - a * w / (b - a)}+${w / (b - a)}*(${e}))`, EY: e => `(${y + h + c * h / (d - c)}-${h / (d - c)}*(${e}))`, g: { t: 'graph', x, y, w, h, xr: [a, b], yr: [c, d] } });
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o), ln = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o), ar = (x1, y1, x2, y2, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2 }, o), dot = (x, y, o) => Object.assign({ t: 'circle', x, y, r: 6 }, o, { fill: (o || {}).col || 'ink' });
  const ty = (B, v, s, o) => [ln(B.X(0) - 5, B.Y(v), B.X(0) + 5, B.Y(v), Object.assign({ col: 'dim', w: 1.6 }, o)), T(B.X(0) - 12, B.Y(v), `$${s}$`, Object.assign({ al: 'r', col: 'dim', px: 17 }, o))];
  const live = (B, xs, f, o) => xs.slice(1).map((x, i) => ln(B.X(xs[i]), B.EY(f(xs[i])), B.X(x), B.EY(f(x)), Object.assign({ dur: 0.1, w: 3.2 }, o)));

  // Ann adds in order, Ben takes two positives and then one negative
  const N = 36, ann = [], ben = []; (() => { let s = 0; for (let k = 1; k <= N; k++) { s += (k % 2 ? 1 : -1) / k; ann.push(s); } let p = 1, q = 2; s = 0; for (let k = 1; k <= N; k++) { if (k % 3) { s += 1 / p; p += 2; } else { s -= 1 / q; q += 2; } ben.push(s); } })();
  const H = box(80, 125, 480, 365, 0, 37, 0.4, 1.4), trek = (a, col, at) => a.flatMap((v, i) => [...(i ? [ln(H.X(i), H.Y(a[i - 1]), H.X(i + 1), H.Y(v), { col, w: 2.8, dur: .15, at: at + i * .05 })] : []), dot(H.X(i + 1), H.Y(v), { col, r: 3.4, dur: .15, at: at + i * .05 })]);
  // the turns of 1 - 1/2 + 1/3 - ...
  const K = box(90, 0, 780, 540, 0.46, 1.03, 0, 1), rowY = i => 150 + 28.4 * i;
  // the two piles
  const tower = (x, sizes, px, fill, t0, t1) => { let y = 455; return { t: 'art', x: 0, y: 0, at: t0, paths: sizes.map((v, i) => { const h = v * px, d = `M${x} ${r1(y - h)}h84v${r1(h)}h-84Z`; y -= h; return { d, fill, col: 'rgba(10,25,20,.9)', w: 1, at: +(t0 + (t1 - t0) * i / sizes.length).toFixed(3) }; }) }; };
  const odd = n => rng(n, i => 1 / (2 * i + 1)), even = n => rng(n, i => 1 / (2 * i + 2));
  // aiming at 1
  const AIM = (() => { const a = [], L = []; let s = 0, p = 1, q = 2; for (let k = 0; k < 40; k++) { if (s <= 1) { s += 1 / p; L.push(p); p += 2; } else { s -= 1 / q; L.push(-q); q += 2; } a.push(s); } return a; })();
  const AB = box(590, 130, 330, 320, 0, 41, 0.6, 1.4);
  // Ben's answer: columns
  const CX = i => 220 + 86 * i, F = (n, d) => `$${n < 0 ? '-' : '+'}\\tfrac{1}{${d}}$`;
  // round a circle that shrinks
  const D = box(70, 130, 360, 360, -0.9, 0.9, -0.9, 0.9), V = box(530, 185, 340, 270, 0, 2 * PI, -0.62, 0.62);
  const near = [0, .012, .025, .04, .055, .07, .09, .11, .14, .18, .23, .3, .4, .52, .68, .88, 1.12, 1.35, PI / 2], phis = [...near, ...near.slice(0, -1).reverse().map(v => PI - v), ...near.slice(1).map(v => PI + v), ...near.slice(0, -1).reverse().map(v => 2 * PI - v)];
  const gphi = R => p => { const c = Math.cos(p) ** 2, s = Math.sin(p); return Math.abs(s) < 1e-9 ? '0' : `${R}*${(c * s).toFixed(5)}/(${(c * c).toFixed(5)}*${R}^2+${(s * s).toFixed(6)})`; };
  const RS = `(0.8-0.71*${upTo(10)}/10)`, RH = `(0.8-0.72*${upTo(7)}/7)`, TU = `(1.3*t-${2 * PI}*floor(1.3*t/${2 * PI}))`;
  const gmove = `${RS}*cos(${TU})^2*sin(${TU})/(${RS}^2*cos(${TU})^4+sin(${TU})^2+0.0000001)`;
  // a square under f = (x² - y², 2xy) at (2, 1), both magnified 1/h times
  const SQ = 190, LX = 95, LY = 410, IX = 640, IY = 485, IU = 41, HM = `(0.51+0.49*cos(${PI}*${upTo(10)}/10))`;
  const img = (u, v, h) => [`${r1(IX + IU * (4 * u - 2 * v))}+${(IU * (u * u - v * v)).toFixed(2)}*${h}`, `${r1(IY - IU * (2 * u + 4 * v))}-${(IU * 2 * u * v).toFixed(2)}*${h}`];
  const net = (h, o) => rng(5, i => i / 4).flatMap(c => rng(8, j => [j / 8, (j + 1) / 8]).flatMap(([a, b]) => [[[a, c], [b, c]], [[c, a], [c, b]]].map(([p, q]) => { const P = img(...p, h), R = img(...q, h); return ln(...P, ...R, Object.assign({ col: 'blue', w: c === 0 || c === 1 ? 4 : 1.8, dur: .1 }, o)); })));
  // running the map backwards: x -> x + J^-1 (y - f(x)), J at (2, 1), target y
  const f2 = ([x, y]) => [x * x - y * y, 2 * x * y], Yt = [5.6, 6.4], back = [[2, 1]]; for (let k = 0; k < 5; k++) { const x = back[k], [a, b] = f2(x), m = [Yt[0] - a, Yt[1] - b]; back.push([x[0] + (4 * m[0] + 2 * m[1]) / 20, x[1] + (-2 * m[0] + 4 * m[1]) / 20]); }
  const BL = box(80, 150, 350, 320, 1.9, 2.9, 0.9, 1.45), BR = box(530, 150, 350, 320, 2.4, 6.6, 3.4, 7.2);
  // the robot's arm, hand pulled out at a steady speed (share of full stretch)
  const RO = `(0.35+0.635*${upTo(9, '(0.5*(1+sign(t-1))*(t-1))')}/9)`, AX = 95, AY = 400, AL = 185, hx = `(${AX}+${2 * AL}*${RO})`, ex = `(${AX}+${AL}*${RO})`, ey = `(${AY}-${AL}*sqrt(1-${RO}^2))`;
  const IM = box(600, 130, 310, 330, -0.5, 4.5, -1.1, 1.5);

  BVL.add('ra-t4', {
    title: 'Series, and more than one direction',
    intro: 'Add the same numbers in another order and the total changes. Walk to the same point along another road and the limit changes. When is the answer safe, whichever way you come?',
    chapters: [
      { t: 'One bag of numbers, two totals', sub: 'And nobody made a mistake', s: [
        { k: 'draw', h: 'Same numbers, same bag',
          n: "Ann and Ben share one endless bag of numbers. One, minus a half, a third, minus a quarter, and so on. Ann adds them in that order. She settles at nought point six nine. Ben takes two positives, then one negative, for ever. He misses none, and uses none twice. He settles at one point oh four, half as much again. So who told you that the order of adding doesn't matter?",
          items: [
            { ...H.g, at: 0 }, ln(H.X(0), H.Y(.4), H.X(37), H.Y(.4), { col: 'axis', w: 1.6, at: 0 }), T(576, 490, '$n$', { col: 'dim', at: 0 }), T(95, 108, 'sum so far', { col: 'dim', px: 18, at: 1 }), ...[.5, 1].flatMap(v => ty(H, v, v, { at: 0 })),
            T(600, 165, '$1-\\dfrac12+\\dfrac13-\\dfrac14+\\cdots$', { px: 24, at: 1 }),
            ...trek(ann, 'blue', 2), T(600, H.Y(Math.LN2), 'Ann: $\\;\\ln2 = 0.69$', { col: 'blue', px: 23, at: 3 }),
            ...trek(ben, 'gold', 4), T(600, H.Y(1.5 * Math.LN2), 'Ben: $\\;\\tfrac32\\ln2 = 1.04$', { col: 'gold', px: 23, at: 6 }),
            ln(H.X(0), H.Y(Math.LN2), H.X(37), H.Y(Math.LN2), { col: 'blue', w: 1.6, dash: [7, 7], at: 3 }), ln(H.X(0), H.Y(1.5 * Math.LN2), H.X(37), H.Y(1.5 * Math.LN2), { col: 'gold', w: 1.6, dash: [7, 7], at: 6 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say when an endless sum has a value, and how far off you are', 'Know when you may change the order', 'Prove or deny a limit in the plane', 'Use a matrix as a derivative, and know when a map can be undone'],
          n: "With sums it's the order. In the plane it's the road you come in by. One question runs through both: when is the answer the same, whichever way you arrive?" },
      ] },

      { t: 'What adding for ever means', sub: 'Partial sums, and how they get trapped', s: [
        { k: 'draw', h: 'Forward, back, and never as far',
          n: "An endless sum is the limit of its partial sums. That's all it is. So stand at one. Go back a half. Forward a third, back a quarter. Every step is shorter than the one before, so you never get back to your last turn. The right turns keep moving left, and the left turns keep moving right. They squeeze together, and the limit is trapped. So signs that alternate, with sizes that fall to nought, always give a value. And your error is at most the first step you left out.",
          items: [
            ln(90, 130, 870, 130, { col: 'dim', w: 2, at: 0 }), ...[.5, .6, .7, .8, .9, 1].flatMap(v => [ln(K.X(v), 124, K.X(v), 136, { col: 'dim', w: 1.8, at: 0 }), T(K.X(v), 111, `$${v}$`, { al: 'c', col: 'dim', px: 17, at: 0 })]),
            dot(K.X(1), rowY(0), { col: 'rose', at: 2 }),
            ...rng(11, i => { const a = ann[i], b = ann[i + 1], at = i === 0 ? 3 : i < 3 ? 4 + (i - 1) * .5 : 5 + (i - 3) * .12, c = i % 2 ? 'green' : 'blue'; return [ar(K.X(a), rowY(i) + 14, K.X(b), rowY(i) + 14, { col: c, w: 3, at, dur: .7, hs: 11 }), dot(K.X(b), rowY(i + 1), { col: i % 2 ? 'rose' : 'violet', r: 5, at: at + .1 })]; }).flat(),
            { t: 'path', pts: rng(6, i => [K.X(ann[2 * i]) + 9, rowY(2 * i)]), col: 'rose', w: 2.4, dash: [6, 6], at: 6 }, T(K.X(.86), 255, 'right turns move left', { col: 'rose', at: 6 }),
            { t: 'path', pts: rng(6, i => [K.X(ann[2 * i + 1]) - 9, rowY(2 * i + 1)]), col: 'violet', w: 2.4, dash: [6, 6], at: 6.5 }, T(K.X(.475), 330, 'left turns', { col: 'violet', at: 6.5 }), T(K.X(.475), 358, 'move right', { col: 'violet', at: 6.5 }),
            ln(K.X(Math.LN2), 138, K.X(Math.LN2), 496, { col: 'gold', w: 2.6, dash: [8, 6], at: 7 }), T(K.X(Math.LN2) + 14, 505, '$\\ln2$', { col: 'gold', px: 24, at: 7 }), T(870, 440, '$|s-s_n|\\le b_{n+1}$', { al: 'r', col: 'gold', px: 25, at: 9 }) ] },
        { k: 'q', q: '$1-\\dfrac14+\\dfrac19-\\dfrac1{16}+\\cdots$ How many terms make the error surely at most $0.01$?',
          qn: 'One, minus a quarter, plus a ninth, minus a sixteenth, and so on. How many terms do you need to be sure the error is at most one hundredth?',
          o: ['$9$', '$10$', '$99$', '$100$'], c: 0, a: '$9$ terms',
          w: ['The error is at most the next term, $\\dfrac1{(n+1)^2}$', '$\\dfrac1{(n+1)^2}\\le\\dfrac1{100}$ gives $n+1\\ge10$, so $n=9$', '$10$ counts the term you leave out', '$99$ forgets the square'],
          an: 'Nine. The first term you leave out must be at most a hundredth, and that is the tenth one, one over ten squared. So you keep nine. Ten counts the one you left out. Ninety nine forgets the square.' },
        { k: 'tip', warn: true, h: 'Shrinking is not enough', wrong: 'The terms go to $0$, so the series converges.', strikeAt: 1,
          p: '$1+\\frac12+\\left(\\frac13+\\frac14\\right)+\\left(\\frac15+\\cdots+\\frac18\\right)+\\cdots$: every bracket is at least $\\frac12$, and there is always another. Only the reverse is true: terms that do **not** go to $0$ mean no sum.',
          n: "The favourite wrong answer: the terms go to nought, so it converges. No! Take one, plus a half, plus a third, with no minus signs. A third and a quarter make more than a half. The next four do too, then the next eight, for ever. The steps shrink, and the sum still passes everything." },
        { k: 'tbl', h: 'Look at the term, then choose',
          rows: [['you see', 'try', 'because'], ['terms not going to $0$', 'stop', 'it diverges'], ['$k!$ or $q^k$', 'ratio $\\left|\\frac{a_{k+1}}{a_k}\\right|\\to q$', '$q<1$ yes, $q>1$ no'], ['powers of $k$', 'compare with $\\frac1{k^p}$', 'converges only for $p>1$'], ['alternating signs', 'Leibniz', 'sizes must **fall** to $0$']],
          at: [0, 0, 1, 2, 3],
          n: "So look at the term first. Factorials, or a number to the power k: take the ratio, and a ratio of exactly one tells you nothing. Powers of k: compare with one over k to the p, which needs p above one. Alternating signs: check that the sizes really fall." },
      ] },

      { t: 'Two piles', sub: 'When the order matters, and when it cannot', s: [
        { k: 'draw', h: 'Sort the bag',
          n: "Why could Ben change the total? Sort the bag into two piles. The positives climb slowly, but there's no ceiling. The negatives, the same. So the sum is a race between two infinities, and the order decides who's ahead. Now take the same signs with one over k squared. Both piles hit a ceiling. One finite number minus another: no order can change that. That's absolute convergence: the sizes alone have a finite sum. The first kind is called conditional.",
          items: [
            ln(70, 455, 430, 455, { col: 'dim', w: 2, at: 1 }), ln(530, 455, 890, 455, { col: 'dim', w: 2, at: 5 }),
            tower(120, odd(40), 102, 'rgba(159,224,182,.75)', 2, 4), tower(290, even(40), 102, 'rgba(246,165,138,.75)', 3, 5),
            T(162, 478, '$1+\\tfrac13+\\cdots$', { al: 'c', col: 'green', at: 2 }), T(332, 478, '$\\tfrac12+\\tfrac14+\\cdots$', { al: 'c', col: 'rose', at: 3 }),
            T(250, 122, '$\\infty-\\infty$: it depends', { al: 'c', col: 'gold', px: 24, at: 4 }), ar(222, 200, 222, 150, { col: 'green', w: 3.4, at: 2.8 }), ar(392, 272, 392, 222, { col: 'rose', w: 3.4, at: 3.8 }),
            tower(580, odd(40).map(v => v * v), 210, 'rgba(159,224,182,.75)', 5, 5.9), tower(750, even(40).map(v => v * v), 210, 'rgba(246,165,138,.75)', 5.4, 6.3),
            ln(560, 455 - 210 * PI * PI / 8, 690, 455 - 210 * PI * PI / 8, { col: 'ink', w: 3, dash: [8, 6], at: 6 }), ln(730, 455 - 210 * PI * PI / 24, 860, 455 - 210 * PI * PI / 24, { col: 'ink', w: 3, dash: [8, 6], at: 6.3 }),
            T(622, 478, '$1+\\tfrac19+\\cdots$', { al: 'c', col: 'green', at: 5 }), T(792, 478, '$\\tfrac14+\\tfrac1{16}+\\cdots$', { al: 'c', col: 'rose', at: 5.4 }),
            T(710, 122, 'finite $-$ finite: safe', { al: 'c', col: 'gold', px: 24, at: 7 }), T(250, 515, 'conditional', { al: 'c', px: 22, at: 9 }), T(710, 515, 'absolute', { al: 'c', px: 22, at: 8 }) ] },
        { k: 'calc', h: 'Name any total', q: 'Put the terms of $1-\\frac12+\\frac13-\\frac14+\\cdots$ in an order whose sum is exactly $1$. Give the first eight, and say why it works.',
          qn: 'Take the numbers one, minus a half, a third, minus a quarter, and so on. Put them in an order whose sum is exactly one. Give the first eight, and say why it works.',
          fig: [
            ln(AB.X(0), AB.Y(.6), AB.X(41), AB.Y(.6), { col: 'axis', w: 1.6 }), ln(AB.X(0), AB.Y(.6), AB.X(0), AB.Y(1.42), { col: 'axis', w: 1.6 }), T(925, 472, 'terms used', { al: 'r', col: 'dim', px: 17 }),
            ln(AB.X(0), AB.Y(1), AB.X(41), AB.Y(1), { col: 'gold', w: 2.4, dash: [8, 6] }), T(AB.X(0) - 10, AB.Y(1), '$1$', { al: 'r', col: 'gold', px: 21 }),
            ...[[1, 3, 0], [3, 5, 1], [5, 8, 2], [8, 40, 3]].map(([a, b, step]) => ({ t: 'path', pts: rng(b - a + 1, i => [AB.X(a + i), AB.Y(AIM[a + i - 1])]), col: 'blue', w: 2.6, step, dur: step === 3 ? 4 : 1.2 })), ...AIM.slice(0, 8).map((v, i) => dot(AB.X(i + 1), AB.Y(v), { col: v > 1 ? 'green' : 'rose', r: 4.4, step: i < 3 ? 0 : i < 5 ? 1 : 2 })) ],
          steps: [
            { s: '$1+\\frac13=1.333$, then $-\\frac12$: $0.833$', why: 'positives until you are above $1$, then negatives until you are below', n: 'Take positives until you are above one: one, and a third. Now a negative, minus a half, and you are below.' },
            { s: '$+\\frac15=1.033$, then $-\\frac14$: $0.783$', why: 'each number is used once, in its own order', n: 'Up again with a fifth. Down with a quarter.' },
            { s: '$+\\frac17+\\frac19=1.037$, then $-\\frac16$: $0.871$', why: 'small steps, so now it takes two', n: 'This time it takes two, a seventh and a ninth. Then minus a sixth. That makes eight.' },
            { s: 'Each pile is infinite: you never run out. Error $\\le$ last term used $\\to0$', why: 'the same recipe works for any target', n: 'You never run out, because each pile is infinite. And you are never further off than the last term you used, which goes to nought. So the sum is one. Riemann saw that any target works: your birthday, if you like.' } ] },
        { k: 'draw', h: 'Where Ben’s answer comes from',
          n: "And Ben's total? Here's Ann's sum: log two. Write half of it underneath, and leave gaps. Half, minus a quarter, a sixth, minus an eighth. Now add the two rows, column by column. The halves cancel. Two minus quarters make minus a half. The sixths cancel. Look at what's left: two positives, then one negative. That's Ben's order exactly, so he must get one and a half times log two.",
          items: [
            ...rng(8, i => T(CX(i), 180, i === 0 ? '$1$' : F(i % 2 ? -1 : 1, i + 1), { al: 'c', px: 29, col: 'blue', at: 1 + i * .08 })), T(58, 180, '$\\ln2=$', { col: 'blue', px: 24, at: 1 }),
            ...rng(8, i => i % 2 ? T(CX(i), 275, F(i % 4 === 1 ? 1 : -1, i + 1), { al: 'c', px: 29, col: 'violet', at: 3 + (i - 1) * .12 }) : T(CX(i), 275, '$\\cdot$', { al: 'c', px: 29, col: 'dim', at: 2 })), T(58, 275, '$\\tfrac12\\ln2=$', { col: 'violet', px: 24, at: 2 }),
            ln(60, 330, 890, 330, { col: 'ink', w: 2.4, at: 4 }), T(58, 385, '$\\tfrac32\\ln2=$', { col: 'gold', px: 24, at: 4 }),
            ...[['$1$', 4.5], ['$0$', 5], ['$+\\tfrac13$', 5.5], ['$-\\tfrac12$', 6], ['$+\\tfrac15$', 6.5], ['$0$', 7], ['$+\\tfrac17$', 7.4], ['$-\\tfrac14$', 7.7]].map(([s, at], i) => T(CX(i), 385, s, { al: 'c', px: 29, col: s === '$0$' ? 'dim' : 'gold', at })),
            ...[1, 5].map((i, j) => ({ t: 'strike', x1: CX(i) - 24, y1: 300, x2: CX(i) + 24, y2: 155, w: 3, at: j ? 7 : 5 })), { t: 'hl', x: CX(3) - 38, y: 148, w: 76, h: 160, col: 'rose', at: 6 },
            T(480, 475, '$1+\\tfrac13-\\tfrac12+\\tfrac15+\\tfrac17-\\tfrac14+\\cdots$', { al: 'c', px: 28, col: 'gold', at: 8 }) ] },
        { k: 'q', q: 'Which of these keeps its sum in **every** order?',
          qn: 'All four of these alternate, and all four converge. Which one keeps its sum in every order?',
          o: ['$\\displaystyle\\sum\\frac{(-1)^k}{\\sqrt k}$', '$\\displaystyle\\sum\\frac{(-1)^k}{k}$', '$\\displaystyle\\sum\\frac{(-1)^k}{k^{3/2}}$', '$\\displaystyle\\sum\\frac{(-1)^k\\,k}{k^2+1}$'], c: 2, a: '$\\displaystyle\\sum\\frac{(-1)^k}{k^{3/2}}$: absolutely convergent',
          w: ['Drop the signs and test the sizes: $\\sum\\frac1{k^p}$ needs $p>1$', '$p=\\tfrac32$ passes; $p=\\tfrac12$ and $p=1$ fail', '$\\frac{k}{k^2+1}\\ge\\frac1{2k}$: it behaves like $\\frac1k$, and fails'],
          an: "The third. Drop the signs, and see if the sizes still have a finite sum. With powers of k, that needs a power above one, and three halves will do. The last one looks safe with its k squared, but there's a k on top too, so it behaves like one over k." },
      ] },

      { t: 'Coming in from everywhere', sub: 'Limits in the plane', s: [
        { k: 'draw', h: 'Don’t walk in. Walk round',
          n: "Now the plane, where you can reach a point along any road. Take this function g. Along every straight line into the origin, it goes to nought. So is the limit nought? Don't walk in. Walk round. Here's a circle, and on the right the value of g all the way round. Now shrink the circle. The peaks get thinner, but they never get lower! They sit where the circle crosses this parabola. So every disc, however small, still holds a half. There's no limit.",
          items: [
            ln(D.X(-.9), D.Y(0), D.X(.9), D.Y(0), { col: 'dim', w: 1.6, at: 0 }), ln(D.X(0), D.Y(-.9), D.X(0), D.Y(.9), { col: 'dim', w: 1.6, at: 0 }), T(D.X(.9) + 8, D.Y(0), '$x$', { col: 'dim', at: 0 }), T(D.X(0) + 10, D.Y(.9), '$y$', { col: 'dim', at: 0 }),
            T(560, 142, '$g=\\dfrac{x^2y}{x^4+y^2}$', { col: 'blue', px: 23, at: 1 }),
            ...[.5, 1, 2.2, -.5, -1, -2.2].map((m, i) => { const q = .85 / Math.hypot(1, m); return ln(D.X(-q), D.Y(-q * m), D.X(q), D.Y(q * m), { col: 'green', w: 1.8, dash: [6, 6], at: 2 + i * .1, until: 7, dim: true }); }), T(D.X(-.88), D.Y(-.82), 'lines: $g\\to0$', { col: 'green', at: 2.3, until: 4 }),
            ...[['0.8', 5, 7], [RS, 7, undefined]].flatMap(([R, at, until]) => [{ t: 'circle', x: D.X(0), y: D.Y(0), r: `200*${R}`, col: 'gold', w: 3.4, at, until }, ...live(V, phis, gphi(R), { col: 'blue', at, until }), { t: 'mover', x: `${D.X(0)}+200*${R}*cos(${TU})`, y: `${D.Y(0)}-200*${R}*sin(${TU})`, r: 8, col: 'ink', at, until }, { t: 'mover', x: V.EX(TU), y: V.EY(gmove.split(RS).join(R)), r: 8, col: 'ink', at, until }]),
            { ...V.g, at: 5 }, ...ty(V, .5, '\\tfrac12', { at: 5 }), ...ty(V, -.5, '-\\tfrac12', { at: 5 }), T(888, V.Y(0), 'angle', { col: 'dim', px: 17, at: 5 }),
            ln(V.X(0), V.Y(.5), V.X(2 * PI), V.Y(.5), { col: 'rose', w: 2, dash: [7, 6], at: 8 }),
            { t: 'path', pts: rng(41, i => { const x = -.88 + i * .044; return [D.X(x), D.Y(x * x)]; }), col: 'rose', w: 3.4, at: 9 }, T(D.X(.5), D.Y(.66), '$y=x^2$', { al: 'r', col: 'rose', px: 21, at: 9 }), T(700, 490, 'always a $\\tfrac12$: no limit', { al: 'c', col: 'rose', px: 22, at: 10.4 }) ] },
        { k: 'draw', h: 'How to prove yes',
          n: "Then how do you ever prove a limit? Control the worst point of the circle. Take h: x cubed, over x squared plus y squared. On a circle of radius r, x is never bigger than r. So h is at most r cubed over r squared, which is r. Shrink the circle, and the whole curve is pressed flat. Every road is covered at once, even the silly ones.",
          items: [
            ln(D.X(-.9), D.Y(0), D.X(.9), D.Y(0), { col: 'dim', w: 1.6, at: 0 }), ln(D.X(0), D.Y(-.9), D.X(0), D.Y(.9), { col: 'dim', w: 1.6, at: 0 }), T(D.X(.9) + 8, D.Y(0), '$x$', { col: 'dim', at: 0 }), T(D.X(0) + 10, D.Y(.9), '$y$', { col: 'dim', at: 0 }),
            T(560, 142, '$h=\\dfrac{x^3}{x^2+y^2}$', { col: 'blue', px: 23, at: 2 }), { ...V.g, yr: [-1, 1], at: 1 }, T(888, V.Y(0), 'angle', { col: 'dim', px: 17, at: 1 }),
            ...(() => { const B = box(530, 185, 340, 270, 0, 2 * PI, -1, 1), ps = rng(61, i => 2 * PI * i / 60); return [['0.8', 1, 5], [RH, 5, undefined]].flatMap(([R, at, until]) => [{ t: 'circle', x: D.X(0), y: D.Y(0), r: `200*${R}`, col: 'gold', w: 3.4, at, until }, ...live(B, ps, p => `${R}*${(Math.cos(p) ** 3).toFixed(4)}`, { col: 'blue', at: Math.max(at, 2), until }), ...[1, -1].map(s => ln(B.X(0), B.EY(`${s}*${R}`), B.X(2 * PI), B.EY(`${s}*${R}`), { col: 'violet', w: 2.4, dash: [7, 6], at: Math.max(at, 4), until, dur: .3 })), { t: 'mover', x: `${D.X(0)}+200*${R}*cos(${TU})`, y: `${D.Y(0)}-200*${R}*sin(${TU})`, r: 8, col: 'ink', at, until }, { t: 'mover', x: B.EX(TU), y: B.EY(`${R}*cos(${TU})^3`), r: 8, col: 'ink', at, until }]); })(),
            T(D.X(-.85), D.Y(-.82), '$|x|\\le r$', { col: 'gold', px: 22, at: 3 }), T(700, 490, '$|h|\\le\\dfrac{r^3}{r^2}=r\\to0$', { al: 'c', col: 'violet', px: 23, at: 4 } ) ] },
        { k: 'q', q: 'Which of these proves that $\\dfrac{x^2y^2}{x^2+y^2}\\to0$ at the origin?',
          qn: 'x squared y squared, over x squared plus y squared. Which of these proves that it goes to nought at the origin?',
          o: ['On each line $y=mx$ it goes to $0$', 'It is $0$ on both axes', '$x^2\\le r^2$ and $y^2\\le r^2$, so it is at most $r^2$', 'It goes to $0$ on lines and on parabolas'], c: 2, a: 'The bound: at most $\\dfrac{r^2\\cdot r^2}{r^2}=r^2$',
          w: ['One bound holds on the whole circle, so on every path', 'A list of paths never ends: there is always one you forgot', 'Paths can only ever prove "no", when two of them disagree'],
          an: 'The bound. It holds on the whole circle, so it covers every path together. Lines, axes, even parabolas, are only a list, and there is always a road you forgot. Paths can say no, when two disagree. They can never say yes.' },
      ] },

      { t: 'The derivative is a matrix', sub: 'Zoom in until the map is straight', s: [
        { k: 'draw', h: 'Zoom in, and the bends iron out',
          n: "What's a derivative, when two numbers go in and two come out? This map sends x and y to x squared minus y squared, and two x y. Here's a square at two, one, and here's its image, all bent. Now shrink the square, and magnify both pictures to make up for it. The bends iron out. What's left is straight and even, and a matrix does exactly that. One step in x moves you four, two. One step in y moves you minus two, four. Those are the columns of J.",
          items: [
            ...rng(5, i => i / 4).flatMap(c => [ln(LX, LY - SQ * c, LX + SQ, LY - SQ * c, { col: 'dim', w: c % 1 ? 1.8 : 4, at: 2 }), ln(LX + SQ * c, LY, LX + SQ * c, LY - SQ, { col: 'dim', w: c % 1 ? 1.8 : 4, at: 2 })]),
            dot(LX, LY, { col: 'gold', at: 2 }), T(LX - 15, LY + 28, '$(2,1)$', { col: 'gold', at: 2 }), T(LX, 168, 'a square, side $h$', { at: 2 }), ar(315, 320, 430, 320, { col: 'ink', w: 3, at: 2.3 }), T(372, 292, '$\\mathbf f$', { al: 'c', px: 26, at: 2.3 }), T(60, 120, '$\\mathbf f(x,y)=(x^2-y^2,\\;2xy)$', { col: 'blue', px: 22, at: 1 }),
            ...net('1', { at: 2.5, until: 3 }), ...net(HM, { at: 3 }), dot(IX, IY, { col: 'gold', at: 2.5 }), T(IX + 16, IY + 8, '$(3,4)$', { col: 'gold', at: 2.5 }),
            ar(LX, LY, LX + SQ, LY, { col: 'green', w: 5, at: 6 }), ar(IX, IY, IX + 4 * IU, IY - 2 * IU, { col: 'green', w: 5, at: 6 }), T(IX + 4 * IU + 8, IY - 2 * IU + 14, '$(4,2)$', { col: 'green', px: 21, at: 6 }),
            ar(LX, LY, LX, LY - SQ, { col: 'rose', w: 5, at: 7 }), ar(IX, IY, IX - 2 * IU, IY - 4 * IU, { col: 'rose', w: 5, at: 7 }), T(IX - 2 * IU - 10, IY - 4 * IU, '$(-2,4)$', { al: 'r', col: 'rose', px: 21, at: 7 }),
            T(300, 475, '$J=\\begin{pmatrix}4&-2\\\\2&4\\end{pmatrix}$', { al: 'l', col: 'gold', px: 25, at: 8 }) ] },
        { k: 'calc', h: 'Near a point, everything is linear', q: '$\\mathbf f(x,y)=(x^2-y^2,\\;2xy)$. Use $J$ at $(2,1)$ to estimate $\\mathbf f(2.01,\\;1.02)$, and check how good it is.',
          qn: 'The same map. Use its matrix at two, one, to estimate its value at two point oh one, one point oh two. Then check how good that is.',
          steps: [
            { s: '$J=\\begin{pmatrix}2x&-2y\\\\2y&2x\\end{pmatrix}=\\begin{pmatrix}4&-2\\\\2&4\\end{pmatrix}$, and $\\mathbf f(2,1)=(3,4)$', why: 'one row for each output, one column for each input', n: 'One row for each output, one column for each input. At two, one, the map itself gives three, four.' },
            { s: '$J\\begin{pmatrix}0.01\\\\0.02\\end{pmatrix}=\\begin{pmatrix}0.04-0.04\\\\0.02+0.08\\end{pmatrix}=\\begin{pmatrix}0\\\\0.1\\end{pmatrix}$', why: 'the matrix turns a small step into a small change', n: 'Multiply by the small step. The first part cancels to nought, the second is a tenth.' },
            { s: 'Estimate $(3,\\;4.1)$. Exact: $(2.9997,\\;4.1004)$', why: 'the error has the size of the step squared', n: 'So about three, and four point one. The exact answer is two point nine nine nine seven, and four point one oh oh four. The step was about a fiftieth, and the error is about the square of that.' } ] },
        { k: 'tip', warn: true, h: 'Two slopes do not make a derivative', wrong: '$f_x$ and $f_y$ exist at the origin, so $f$ is differentiable there.', strikeAt: 2,
          p: '$f=\\dfrac{xy}{x^2+y^2}$, $f(0,0)=0$: it is $0$ along both axes, so $f_x=f_y=0$. But on $y=x$ it is $\\frac12$. Not even continuous! If the partials exist near the point **and are continuous**, all is well.',
          n: "Be careful. The partial derivatives are just two roads in. Look at x y, over x squared plus y squared. It's nought along both axes, so both partials are nought. But on the diagonal it's a half, right up to the origin. It isn't even continuous. Ask for partials that are continuous, and then you're safe." },
      ] },

      { t: 'Can you go back?', sub: 'The inverse and implicit function theorems', s: [
        { k: 'draw', h: 'Guess, miss, correct',
          n: "Somebody gives you an output y, and asks which x it came from. Start with a guess. Its image misses the target. Send that miss back through J inverse, and it becomes a step on the left. Take it. The map is nearly linear, so now you almost hit. Correct again, and the miss shrinks each time. You close in on one x, and near the start there's only one. All you need is a J with an inverse: its determinant isn't nought.",
          items: [
            { t: 'rect', x: 80, y: 150, w: 350, h: 320, col: 'dim', at: 0 }, { t: 'rect', x: 530, y: 150, w: 350, h: 320, col: 'dim', at: 0 }, T(255, 125, 'inputs $\\mathbf x$', { al: 'c', at: 0 }), T(705, 125, 'outputs $\\mathbf f(\\mathbf x)$', { al: 'c', at: 0 }),
            { t: 'circle', x: BR.X(Yt[0]), y: BR.Y(Yt[1]), r: 15, col: 'gold', w: 3, at: 0 }, dot(BR.X(Yt[0]), BR.Y(Yt[1]), { col: 'gold', r: 4, at: 0 }), T(BR.X(Yt[0]) - 20, BR.Y(Yt[1]) - 30, 'target $\\mathbf y$', { al: 'r', col: 'gold', at: 0 }),
            dot(BL.X(2), BL.Y(1), { col: 'blue', r: 8, at: 1 }), T(BL.X(2) + 16, BL.Y(1) + 14, 'guess', { col: 'blue', at: 1 }), dot(BR.X(3), BR.Y(4), { col: 'blue', r: 8, at: 2 }), ar(BR.X(3), BR.Y(4), BR.X(Yt[0]) - 11, BR.Y(Yt[1]) + 11, { col: 'rose', w: 3.6, at: 2 }), T(BR.X(4.5), BR.Y(4.95), 'miss', { col: 'rose', px: 21, at: 2 }),
            ar(525, 320, 437, 320, { col: 'violet', w: 4, at: 3 }), T(481, 290, '$J^{-1}$', { al: 'c', col: 'violet', px: 23, at: 3 }), ar(BL.X(2), BL.Y(1), BL.X(back[1][0]), BL.Y(back[1][1]), { col: 'violet', w: 3.6, at: 3.4 }),
            dot(BL.X(back[1][0]), BL.Y(back[1][1]), { col: 'blue', r: 7, at: 4 }), dot(BR.X(f2(back[1])[0]), BR.Y(f2(back[1])[1]), { col: 'blue', r: 7, at: 5 }),
            ...[2, 3, 4].flatMap((i, j) => [ln(BL.X(back[i - 1][0]), BL.Y(back[i - 1][1]), BL.X(back[i][0]), BL.Y(back[i][1]), { col: 'violet', w: 2.4, at: 6 + j * .3 }), dot(BL.X(back[i][0]), BL.Y(back[i][1]), { col: 'blue', r: 5 - j, at: 6.1 + j * .3 }), dot(BR.X(f2(back[i])[0]), BR.Y(f2(back[i])[1]), { col: 'blue', r: 5 - j, at: 6.1 + j * .3 })]),
            { t: 'circle', x: BL.X(back[5][0]), y: BL.Y(back[5][1]), r: 17, col: 'gold', w: 3, at: 7 }, T(BL.X(back[5][0]) - 8, BL.Y(back[5][1]) - 36, 'the one $\\mathbf x$', { al: 'c', col: 'gold', at: 7 }),
            T(480, 503, 'continuous partials, $\\det J\\ne0$ at $\\mathbf a\\;\\Rightarrow\\;$ undo it near $\\mathbf a$', { al: 'c', px: 22, at: 8 }) ] },
        { k: 'draw', h: 'The arm that cannot go back',
          n: "And when the determinant is nought? Here's a robot's arm: two rods and an elbow. Pull the hand straight out, at a steady speed. Watch how fast the elbow has to open. Gently at first. But near full stretch, it must whip round for the tiniest move of the hand. At full stretch the determinant is nought, and no finite speed will do. Engineers call it a singularity. Your own elbow has one too.",
          items: [
            ln(70, AY + 12, 480, AY + 12, { col: 'dim', w: 2, at: 1 }), ln(AX, AY, ex, ey, { col: 'blue', w: 13, at: 2, dur: .1 }), ln(ex, ey, hx, AY, { col: 'blue', w: 13, at: 2, dur: .1 }), ...[1].flatMap(() => [ln(AX, AY, r1(AX + AL * .35), r1(AY - AL * Math.sqrt(1 - .1225)), { col: 'blue', w: 13, at: 1, until: 2, dur: .8 }), ln(r1(AX + AL * .35), r1(AY - AL * Math.sqrt(1 - .1225)), r1(AX + 2 * AL * .35), AY, { col: 'blue', w: 13, at: 1, until: 2, dur: .8 })]),
            dot(AX, AY, { r: 12, col: 'ink', at: 1 }), { t: 'mover', x: ex, y: ey, r: 11, col: 'rose', at: 2 }, { t: 'mover', x: hx, y: AY, r: 12, col: 'gold', at: 2 }, ar(`${hx}+18`, AY, `${hx}+58`, AY, { col: 'gold', w: 3.6, at: 2, dur: .3 }),
            T(AX, AY + 38, 'shoulder', { al: 'c', px: 19, at: 1 }), T(330, AY + 38, 'hand: steady speed', { al: 'c', col: 'gold', px: 19, at: 2 }), T(70, 150, 'elbow', { col: 'rose', px: 21, at: 3 }), T(70, 180, 'opens faster and faster', { col: 'rose', px: 19, at: 5 }),
            { t: 'graph', x: 580, y: 150, w: 310, h: 280, xr: [0, 1], yr: [0, 7], fns: [{ f: '1/sqrt(1-x^2)', b: .992, col: 'rose', w: 4 }], trace: { f: 0, x: RO }, at: 2 }, T(880, 458, 'reach', { al: 'r', col: 'dim', px: 18, at: 2 }), T(595, 128, 'speed of the elbow', { col: 'rose', px: 19, at: 3 }),
            ln(890, 430, 890, 150, { col: 'ink', w: 2.2, dash: [7, 6], at: 6 }), T(846, 215, 'full stretch', { al: 'r', px: 19, at: 6 }), T(846, 252, '$\\det J=0$', { al: 'r', px: 22, at: 6 }) ] },
        { k: 'q', q: '$\\mathbf f(x,y)=(e^x\\cos y,\\;e^x\\sin y)$ has $\\det J=e^{2x}$, which is never $0$. Does $\\mathbf f$ have an inverse on the whole plane?',
          qn: 'A map sends x and y to e to the x cosine y, and e to the x sine y. Its determinant is e to the two x, never nought. Can you undo it on the whole plane?',
          o: ['Yes, because $\\det J\\ne0$ everywhere', 'No: $y$ and $y+2\\pi$ land on the same point', 'No, because $\\det J$ is not constant', 'Yes, but only for $x>0$'], c: 1, a: 'No. Near each point yes, all at once no',
          w: ['$\\cos$ and $\\sin$ repeat every $2\\pi$, so many inputs share one output', 'The theorem only speaks about a small region round each point', '$\\det J$ never has to be constant'],
          an: "No. Add two pi to y, and you land on the same point, so you can't tell where you came from. The theorem promises an inverse near each point, and that's all. Yes locally, no globally: it happens a lot." },
        { k: 'calc', h: 'A curve nobody can solve', q: '$y^5+y+x=3$ passes through $(1,1)$. Is $y$ a function of $x$ near there? Find its slope, and estimate $y$ at $x=1.12$.',
          qn: 'y to the fifth, plus y, plus x, equals three. The curve goes through one, one. Is y a function of x near there? Find its slope, and estimate y when x is one point one two.',
          fig: [
            IM.g, T(922, IM.Y(0) + 4, '$x$', { col: 'dim' }), T(IM.X(0) + 12, 122, '$y$', { col: 'dim' }), { t: 'path', pts: rng(91, i => { const y = -1.02 + i * 2.27 / 90; return [IM.X(3 - y - y ** 5), IM.Y(y)]; }).filter(p => p[0] > 598 && p[0] < 915), col: 'blue', w: 4 }, dot(IM.X(1), IM.Y(1), { col: 'gold', r: 7 }), T(IM.X(1) + 4, IM.Y(1) - 26, '$(1,1)$', { col: 'gold' }),
            ln(IM.X(-.4), IM.Y(1 + 1.4 / 6), IM.X(3.4), IM.Y(1 - 2.4 / 6), { col: 'rose', w: 3, dash: [8, 6], step: 1 }), T(IM.X(2.6), IM.Y(1 - 1.6 / 6) - 28, 'slope $-\\tfrac16$', { col: 'rose', step: 1 }) ],
          steps: [
            { s: '$F=y^5+y+x-3$, $\\;F_y=5y^4+1=6\\ne0$ at $(1,1)$', why: 'the implicit function theorem needs $F_y\\ne0$', n: 'Call it F equals nought. Its slope in the y direction is five y to the fourth plus one. That is six, not nought, so yes: near here y is a function of x.' },
            { s: '$y\'=-\\dfrac{F_x}{F_y}=-\\dfrac16$', why: 'the $y$ part goes below', n: 'The slope is minus F x over F y, so minus a sixth. Mind which one goes below.' },
            { s: '$y(1.12)\\approx1-\\dfrac{0.12}6=0.98$', why: 'the true value is $0.979$', n: 'Step nought point one two to the right, and y drops by two hundredths: nought point nine eight. There is no neat formula for y, and you can still work with it.' } ] },
        { k: 'q', q: 'Near which point does $x^2+y^2=1$ **not** give $y$ as a function of $x$?',
          qn: 'Take the circle, x squared plus y squared equals one. Near which of these points is y not a function of x?',
          o: ['$(0,1)$', '$(0.6,\\;0.8)$', '$(1,0)$', '$(0,-1)$'], c: 2, a: '$(1,0)$',
          w: ['$F_y=2y$, and that is $0$ only where $y=0$', 'There the circle turns back: two values of $y$ for each $x$ just below $1$', 'At $(0,\\pm1)$ it is $F_x$ that is $0$: a flat spot, no problem'],
          an: 'One, nought. F y is two y, which is nought there. The circle turns back on itself, with one y above and one below. At the top and the bottom, F x is nought, but that only makes the curve flat.' },
      ] },

      { t: 'Both ideas at once', sub: 'And exam practice', s: [
        { k: 'tip', more: true, h: 'Reordering arrows',
          p: 'Add endlessly many **arrows** in the plane, and change the order. What totals can you reach? Ernst Steinitz and Paul Lévy: always exactly one point, a whole line, or the whole plane. Nothing in between.',
          n: "Going further, here's a place where both halves of this lesson meet. Instead of numbers, add arrows in the plane, and change their order. Which totals can you reach? If there are any, then it's one single point, or a whole line, or the whole plane. Never a circle, never just two points." },
        { k: 'tip', h: 'Say no with two, say yes with one',
          p: 'No limit: two paths with different values. A limit: one bound, $|f-L|\\le C\\,r^k$ with $k>0$. Safe to reorder: say that $\\sum|a_k|$ converges, and by which test.',
          n: 'To deny a limit, give two paths that disagree. To prove one, give a single bound in r. And before you reorder a series, write that it converges absolutely, and name the test.' },
        { k: 'xq', ctx: 'Let $f(x,y)=\\dfrac{x^2y}{x^2+y^2}$ for $(x,y)\\ne(0,0)$, and $f(0,0)=0$.', ctxn: 'Let f be x squared y, over x squared plus y squared, and nought at the origin.',
          parts: [
            { q: 'Prove that $f$ is continuous at the origin.', qn: 'Prove that f is continuous at the origin.', m: 3, a: ['M1 $x^2\\le x^2+y^2$', 'A1 so $|f|\\le|y|\\le r$', 'A1 given $\\varepsilon>0$, take $\\delta=\\varepsilon$: $|f|<\\varepsilon$ on the whole disc'],
              w: 'Testing some lines earns nothing here.',
              an: 'x squared is at most the bottom, so the size of f is at most y, which is at most r. Take delta equal to epsilon, and you are done. Testing lines earns nothing.' },
            { q: 'Find $f_x(0,0)$ and $f_y(0,0)$.', qn: 'Find both partial derivatives at the origin.', m: 2, a: ['M1 $f(s,0)=0$ and $f(0,s)=0$ for every $s$', 'A1 $f_x(0,0)=f_y(0,0)=0$'],
              an: 'Along both axes f is nought, so both partial derivatives are nought. Use the definition here. The quotient rule breaks at the origin.' },
            { q: 'Show that $f$ is **not** differentiable at the origin.', qn: 'Show that f is not differentiable at the origin.', m: 4, a: ['B1 If it were, then $J=(0\\;\\;0)$, so the remainder is $f$ itself', 'M1 Take $\\mathbf h=(s,s)$ with $s>0$: $f=\\dfrac s2$ and $|\\mathbf h|=s\\sqrt2$', 'A1 $\\dfrac{|f(\\mathbf h)|}{|\\mathbf h|}=\\dfrac1{2\\sqrt2}\\approx0.354$', 'A1 which does not go to $0$'],
              an: 'If it were, J would have to be two noughts, so all of f is remainder. That has to shrink faster than the step. But on the diagonal, f is half of s, and the step is root two times s. The ratio is stuck at nought point three five. So f is continuous, has both partials, and still has no derivative.' } ] },
        { k: 'sum', p: ['A series is the limit of its partial sums. Alternating with sizes falling to $0$: error $\\le$ the next term', 'Absolute: same sum in every order. Conditional: any sum you like', 'In the plane: two paths can say no, one bound in $r$ says yes', 'The derivative is the matrix $J$: $\\;\\mathbf f(\\mathbf a+\\mathbf h)\\approx\\mathbf f(\\mathbf a)+J\\mathbf h$', '$\\det J\\ne0$: undo it near the point. $\\;F_y\\ne0$: $\\;y\'=-F_x/F_y$'],
          n: "So, when is the answer safe, whichever way you come? When you've bounded the worst case. If the sizes alone have a finite sum, no order can hurt you. If the whole circle is under control, no road can. And close up, a map with continuous partials is a matrix. If you can invert the matrix, you can find your way back." },
      ] },
    ],
  });
})();
