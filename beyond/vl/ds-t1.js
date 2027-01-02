// Algorithms and Data Structures, topic 1: how good is a program? (one long lesson, FORMAT.md section 7).
// Colours: the quick way green, the slow way rose, what is being looked at gold, sizes and levels blue.
(function () {
  'use strict';
  const PI = Math.PI;
  const text = (x, y, s, col, px, al, at, more) => Object.assign({ t: 'text', x, y, s, col, px: px || 19, al: al || 'c', at }, more || {});
  const art = (x, y, paths, at, more) => Object.assign({ t: 'art', x, y, paths, at }, more || {});
  const line = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, more || {});
  const arrow = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, more || {});
  const rect = (x, y, w, h, col, fill, at, more) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, more || {});
  const cells = (x, y, cell, rows, at, more) => Object.assign({ t: 'cells', x, y, cell, rows, at }, more || {});

  // the calls made by f(5), set out left to right in the order they finish
  const TREE = []; (function grow(n, d, up) { const me = { n, d, up }; if (n > 1) grow(n - 1, d + 1, me); me.x = 50 + 46 * TREE.length; me.y = 130 + 66 * d; TREE.push(me); if (n > 1) grow(n - 2, d + 1, me); })(5, 0, null);
  const when = d => (d === 0 ? 0.6 : d === 1 ? 1 : d === 2 ? 2 : d === 3 ? 2.4 : 2.7);
  const tree = [...TREE.filter(m => m.up).map(m => line(m.up.x, m.up.y, m.x, m.y, 'dim', when(m.d), { w: 2.4 })), ...TREE.map(m => ({ t: 'circle', x: m.x, y: m.y, r: 19, col: m.n === 2 ? 'rose' : 'gold', fill: '#11302a', at: when(m.d), dur: .5 })), ...TREE.map(m => text(m.x, m.y, `$${m.n}$`, m.n === 2 ? 'rose' : 'gold', 20, 'c', when(m.d)))];

  // Hanoi: three discs, seven moves; S is a smooth step at time c
  const PEG = [190, 480, 770], MOVES = [[1, 0, 2, 0], [2, 0, 1, 0], [1, 2, 1, 1], [3, 0, 2, 0], [1, 1, 0, 0], [2, 1, 2, 1], [1, 0, 2, 2]], TC = [1.2, 2.6, 4, 7.2, 10.6, 12, 13.4];
  const disc = (d, at) => { let X = `${PEG[0]}`, Y = `${405 - 38 * (3 - d)}`, p = 0, l = 3 - d; MOVES.forEach(([k, , to, lv], i) => { if (k !== d) return; const S = `(0.5+0.5*tanh(7*(t-${TC[i]})))`; X += `+${PEG[to] - PEG[p]}*${S}`; Y += `+${-38 * (lv - l)}*${S}-${190 - 38 * Math.max(lv, l)}*exp(-(((t-${TC[i]})/0.42)^4))`; p = to; l = lv; }); const w = 34 + 26 * d; return art(X, Y, [{ d: `M${-w + 12} -16H${w - 12}a12 16 0 0 1 0 32H${-w + 12}a12 16 0 0 1 0 -32Z`, fill: ['', 'green', 'blue', 'gold'][d], col: 'ink', w: 2 }], at); };

  // cards with a number, for merging
  const DIG = { 1: 'M-4 -7L1 -11V11M-5 11H7', 2: 'M-6 -6a6 6 0 0 1 12 0C6 0 -6 5 -6 11H7', 3: 'M-6 -11H6L-1 -2a6.5 6.5 0 1 1 -6 9', 4: 'M3 11V-11L-7 5H8', 5: 'M6 -11H-5L-6 -1a6.5 6.5 0 1 1 0 9', 7: 'M-6 -11H7L-2 11', 8: 'M0 -1a5 5 0 1 0 -.1 0M0 -1a6 6 0 1 0 .1 0', 9: 'M6 -5a6 6 0 1 0 -.1 1M6 -6C7 2 4 8 -2 11' };
  const card = (x, y, n, col, at) => art(x, y, [{ d: 'M-24 -24H24V24H-24Z', fill: '#11302a', col, w: 2.6 }, { d: DIG[n], col: 'ink', w: 3 }], at);
  const ORDER = [1, 2, 3, 4, 5, 7, 8, 9], fly = (x0, n, col, at) => { const i = ORDER.indexOf(n), S = `(0.5+0.5*tanh(4*(t-${(.8 + .95 * i).toFixed(2)})))`; return card(`${x0}+${267 + 61 * i - x0}*${S}`, `268+162*${S}`, n, col, at); };

  // n squared stretched by a constant that grows to 2, against n squared + 4n + 12; 55 px a unit across, 1.15 px a step
  const GX = n => 130 + 50 * n, CC = '(1+(1-exp(-0.55*t)))', stretch = Array.from({ length: 24 }, (_, i) => { const a = i / 2, b = (i + 1) / 2; return { t: 'line', x1: GX(a), x2: GX(b), y1: `450-${(1.08 * a * a).toFixed(3)}*${CC}`, y2: `450-${(1.08 * b * b).toFixed(3)}*${CC}`, col: 'green', w: 3.4, at: 2, dur: .1 }; });

  // the binary search: sixteen sorted numbers, looking for 31
  const LIST = [2, 5, 8, 12, 16, 19, 23, 28, 31, 35, 38, 41, 47, 56, 63, 72], BX = i => 64 + 52 * i;
  const gone = (a, b, at) => rect(BX(a), 150, 52 * (b - a + 1), 52, 'rgba(0,0,0,0)', 'rgba(8,22,18,.82)', at, { lw: .1, dur: .5 });
  const left = (a, b, y, s, at) => [rect(BX(a), y, 52 * (b - a + 1), 26, 'blue', 'rgba(140,200,255,.25)', at), text(52, y + 13, s, 'blue', 19, 'r', at)];

  // the work on each level of a tree of calls
  const shape = (cx, w, at) => w.map((v, i) => rect(cx - v / 2, 165 + 52 * i, v, 34, ['gold', 'blue', 'rose'][Math.round((cx - 170) / 310)], ['rgba(232,189,98,.35)', 'rgba(140,200,255,.3)', 'rgba(240,150,130,.3)'][Math.round((cx - 170) / 310)], at + i * .16, { dur: .5 }));

  BVL.add('ds-t1', {
    title: 'How good is a program?',
    intro: 'Two programs, one answer: a moment or thirty six thousand years. How to count the steps of a program, why halving is so strong, how a program that calls itself can be trusted and timed, and why sorting has a speed limit.',
    chapters: [
      { t: 'Same answer, a little later', sub: 'Three lines that take 36,000 years', s: [
        { k: 'draw', h: 'f(n) = f(n − 1) + f(n − 2)',
          n: "Here's a tiny program for the Fibonacci numbers: add the two before. To find f of five, it asks for four and three. They ask for smaller ones, and so on down. Fifteen calls, and the answer is eight. Fine. But look how often it works out two. Now ask for f of one hundred. At a billion calls a second, you'd wait thirty six thousand years. Or write the numbers in a row and keep adding. That takes ninety nine additions. Same answer, same computer.",
          items: [ ...tree, text(765, 140, '$f(5)=8$', 'gold', 24, 'l', 3), text(765, 176, '15 calls', 'gold', 20, 'l', 3), ...TREE.filter(m => m.n === 2).map(m => ({ t: 'circle', x: m.x, y: m.y, r: 27, col: 'rose', w: 3.4, at: 5 })), text(765, 232, '$f(2)$: 3 times', 'rose', 19, 'l', 5), text(765, 290, '$f(100)$', 'rose', 24, 'l', 6), text(765, 326, '36 000 years', 'rose', 21, 'l', 7),
            cells(50, 440, 52, [['1', '1', '2', '3', '5', '8', '13', '21', '34', '55', '89', '…']], 8, { dur: 3 }), { t: 'mover', x: '128+52*floor(1.5*(t-7*floor(t/7)))', y: 508, r: 7, col: 'green', at: 8 }, text(765, 452, '99 additions', 'green', 21, 'l', 9), text(765, 484, 'no time at all', 'green', 19, 'l', 9) ] },
        { k: 'pts', h: 'By the end you can', p: ['Count the steps of a loop, and say how they grow', 'Use halving, and say why it is so quick', 'Trust a program that calls itself', 'Time it: where is the work, top or bottom?'], at: [1, 1.4, 1.8, 2.2],
          n: "The difference isn't the machine. It's how the work grows. So let's learn to count it, before we write the program. That's cheaper than waiting." } ] },

      { t: 'Count, do not time', sub: 'What happens when n grows', s: [
        { k: 'draw', h: 'Is there a pair that adds to 50?',
          n: "You have n numbers. Do any two add up to fifty? The obvious program tries every pair. The first number meets all the others: that's n minus one checks. The second has one fewer left to meet. And so on, down to none. The checks fill a triangle. Two such triangles make the whole square, except for the diagonal. So it's n times n minus one, over two.",
          items: [
            cells(110, 130, 46, Array.from({ length: 8 }, () => Array(8).fill('')), 0), text(294, 115, 'second number', 'dim', 17, 'c', 1), text(98, 314, 'first', 'dim', 17, 'r', 1),
            ...Array.from({ length: 7 }, (_, i) => cells(110 + 46 * (i + 1), 130 + 46 * i, 46, [Array(7 - i).fill('')], i === 0 ? 2 : i === 1 ? 3 : 4 + .12 * (i - 2), { cols: [Array(7 - i).fill('gold')], dur: i ? .8 : 2 })),
            text(505, 153, '$n-1$', 'gold', 24, 'l', 2), text(505, 199, '$n-2$', 'gold', 24, 'l', 3), text(505, 315, '$\\vdots$', 'gold', 24, 'l', 4), text(505, 430, '$1$', 'gold', 24, 'l', 4),
            ...Array.from({ length: 7 }, (_, i) => cells(110, 130 + 46 * (i + 1), 46, [Array(i + 1).fill('')], 6 + .1 * i, { cols: [Array(i + 1).fill('blue')], dur: .7 })), line(110, 130, 478, 498, 'rose', 6.7, { w: 3, dash: [8, 6] }),
            { t: 'tex', x: 770, y: 290, s: '\\dfrac{n(n-1)}{2}', px: 34, col: 'gold', at: 7 }, text(770, 365, '$n=1000$: $499\\,500$', 'dim', 20, 'c', 7.5) ] },
        { k: 'draw', h: 'Only the shape survives',
          n: "Now watch how the usual suspects grow. Log n barely leaves the floor. Then n itself. Then n log n, then n squared. And two to the n goes through the ceiling. Take a million numbers, at a billion steps a second. N log n: a fiftieth of a second. N squared: seventeen minutes. N cubed: thirty two years. Two to the n: don't ask.",
          items: [
            { t: 'graph', x: 90, y: 130, w: 520, h: 340, xr: [0, 20], yr: [0, 120], xt: [5, 10, 15, 20], yt: [50, 100], fns: [{ f: 'ln(x)/ln(2)', a: 1, col: 'dim' }], at: 1, trace: { f: 0, x: '10.5-9*cos(0.5*t)' } }, text(642, 478, '$n$', 'dim', 19, 'c', 0), text(105, 118, 'steps', 'dim', 18, 'l', 0), text(622, 449, '$\\log_2 n$', 'dim', 19, 'l', 1),
            { t: 'graph', x: 90, y: 130, w: 520, h: 340, xr: [0, 20], yr: [0, 120], fns: [{ f: 'x', col: 'blue' }], at: 2 }, text(622, 408, '$n$', 'blue', 20, 'l', 2), { t: 'graph', x: 90, y: 130, w: 520, h: 340, xr: [0, 20], yr: [0, 120], fns: [{ f: 'x*ln(x)/ln(2)', a: 1, col: 'green' }], at: 3 }, text(622, 228, '$n\\log_2 n$', 'green', 20, 'l', 3), { t: 'graph', x: 90, y: 130, w: 520, h: 340, xr: [0, 20], yr: [0, 120], fns: [{ f: 'x^2', b: 11, col: 'gold' }], at: 3.5 }, text(388, 150, '$n^2$', 'gold', 21, 'l', 3.6), { t: 'graph', x: 90, y: 130, w: 520, h: 340, xr: [0, 20], yr: [0, 120], fns: [{ f: '2^x', b: 7, col: 'rose' }], at: 4 }, text(255, 150, '$2^n$', 'rose', 21, 'r', 4),
            text(730, 285, '$n=10^6$:', 'ink', 20, 'l', 5), text(730, 325, '$n\\log_2 n$: $0.02$ s', 'green', 20, 'l', 6), text(730, 363, '$n^2$: 17 minutes', 'gold', 20, 'l', 7), text(730, 401, '$n^3$: 32 years', 'rose', 20, 'l', 8), text(730, 439, '$2^n$: no', 'rose', 20, 'l', 9) ] },
        { k: 'draw', h: 'What big O promises',
          n: "So we keep the fastest growing term, and drop the rest, constants too. Here's a program that takes n squared plus four n plus twelve steps. Take plain n squared, and stretch it. At twice the size, it starts below, catches up at six, and stays above for ever. That's the promise. Some constant c, and from some size n nought on, T is never above c times f. We write: T is big O of n squared.",
          items: [
            arrow(130, 450, 770, 450, 'axis', 0, { w: 2 }), arrow(130, 450, 130, 115, 'axis', 0, { w: 2 }), text(770, 476, '$n$', 'dim', 19, 'c', 0), text(145, 118, 'steps', 'dim', 18, 'l', 0),
            { t: 'path', pts: Array.from({ length: 49 }, (_, i) => [GX(i / 4), 450 - 1.08 * ((i / 4) ** 2 + i + 12)]), col: 'gold', w: 3.4, at: 1, dur: 2 }, text(745, 232, '$n^2+4n+12$', 'gold', 20, 'l', 1), ...stretch, text(745, 138, '$2n^2$', 'green', 22, 'l', 3),
            line(430, 450, 430, 372, 'blue', 3.3, { dash: [6, 6], w: 2.4 }), { t: 'circle', x: 430, y: 372, r: 8, fill: 'blue', col: 'blue', at: 3.3 }, text(430, 476, '$n_0=6$', 'blue', 20, 'c', 3.3), { t: 'hl', x: 430, y: 118, w: 300, h: 332, col: 'green', at: 5 }, text(745, 320, '$T(n)\\le c\\,n^2$', 'ink', 21, 'l', 5), text(745, 354, 'for all $n\\ge n_0$', 'ink', 20, 'l', 5), text(745, 412, '$T = O(n^2)$', 'green', 24, 'l', 6) ] },
        { k: 'tip', warn: true, h: 'Big O is a promise about large n', wrong: '$O(n)$ is always faster than $O(n^2)$.', p: 'Take $100n$ against $2n^2$. They are equal at $n=50$. Below that the quadratic program wins. Big O says who wins in the end, not who wins today.', strikeAt: 1,
          n: 'Does n always beat n squared? No. Take a hundred n against two n squared. Up to fifty items, the so called slow one wins. Big O tells you who wins in the end, not who wins today.' },
        { k: 'q', q: 'A program takes $2^n$ steps. You buy a computer 1000 times faster. In the same hour it can now handle an $n$ that is', qn: 'A program takes two to the n steps. You buy a computer a thousand times faster. In the same hour, how much larger an n can it handle?', o: ['1000 times larger', 'twice as large', 'about 10 larger', 'about 32 times larger'], c: 2, a: 'About 10 larger',
          w: ['$2^{10} = 1024$, so ten more items use up the whole gain', '1000 times larger is right for a program that takes $n$ steps', '32 times is right for $n^2$, as $32^2\\approx 1000$', 'Twice as large would square the number of steps'],
          an: "About ten larger. Every extra item doubles the work, and ten doublings are a thousand. That's all your money bought. A thousand times larger is right for a program with n steps." },
        { k: 'calc', h: 'The loop inside', q: 'For each $i$ from 1 to $n$, set $j=i$, then take 3 off $j$ until it is no longer above 0. How many times is 3 taken off when $n=300$? How does it grow?', qn: 'For each i from one to n, start j at i, then keep taking three off until nothing is left. How many times is three taken off, when n is three hundred? And how does that grow?',
          steps: [
            { s: 'For $i = 1,2,3$: once. For $i = 4,5,6$: twice.', why: 'the inner loop runs $i/3$ times, rounded up', n: "Don't multiply yet. The inner loop changes with i, so add it up. For one, two and three, it runs once. For four, five and six, twice." },
            { s: 'Total $= 3(1+2+\\cdots+100)$', why: '300 values of $i$ in groups of three', n: 'So the values of i come in threes, and the count goes up by one each time, as far as a hundred.' },
            { s: '$= 3\\cdot\\dfrac{100\\cdot101}{2} = 15\\,150$', why: '$1+\\cdots+m = \\frac{m(m+1)}2$', n: 'One up to a hundred is five thousand and fifty. Times three, that makes fifteen thousand, one hundred and fifty.' },
            { s: 'In general about $\\dfrac{n^2}{6}$, so $\\Theta(n^2)$', why: 'check: $300^2/6 = 15\\,000$', n: "In general it's about n squared over six. Steps of three don't save you. They only change the constant, and the growth is still n squared. Theta means the bound is tight, from above and from below." } ] } ] },

      { t: 'Throw away half', sub: 'Binary search', s: [
        { k: 'draw', h: 'Is 31 in the list?',
          n: "Sixteen numbers, in order. Is thirty one among them? Look in the middle: twenty eight. Too small, so everything to the left is gone, in one look. Middle of the rest: forty one. Too big, so the right goes. Thirty five: still too big. One place is left, and there it is. Four looks. Each look leaves at most half. So a million items need twenty looks, and a thousand million need thirty.",
          items: [
            cells(64, 150, 52, [LIST.map(String)], 0, { px: 21, marks: [{ r: 0, c: 7, col: 'gold', at: 2, off: 4 }, { r: 0, c: 11, col: 'gold', at: 4, off: 6 }, { r: 0, c: 9, col: 'gold', at: 6, off: 7 }, { r: 0, c: 8, col: 'green', at: 7 }] }), gone(0, 7, 3), gone(11, 15, 5), gone(9, 10, 6.5),
            arrow(BX(7) + 26, 250, BX(7) + 26, 208, 'gold', 2, { until: 4 }), arrow(BX(11) + 26, 250, BX(11) + 26, 208, 'gold', 4, { until: 6 }), arrow(BX(9) + 26, 250, BX(9) + 26, 208, 'gold', 6, { until: 7 }), arrow(BX(8) + 26, 250, BX(8) + 26, 208, 'green', 7),
            ...left(0, 15, 275, '16', 1), ...left(8, 15, 313, '8', 3), ...left(8, 10, 351, '3', 5), ...left(8, 8, 389, '1', 7), text(290, 364, 'places still possible', 'blue', 19, 'c', 3), text(130, 475, '$2^{20} = 1\\,048\\,576$', 'ink', 22, 'l', 10), text(480, 475, 'a million items: 20 looks', 'green', 22, 'l', 10) ] },
        { k: 'def', term: 'Loop invariant', text: 'A fact that is true before the loop and stays true every time round. Here: if $x$ is in the list at all, it is in the part we kept. It holds because the list is sorted.',
          n: "How do we know it never misses? We find a fact that stays true every time round. Here it is: if the number is in the list at all, it's in the part we kept. That's called a loop invariant. And it needs one thing: the list must be sorted." },
        { k: 'calc', h: 'A million numbers, one pair', q: 'Find a pair that adds to 50 among a million numbers, at $10^9$ steps a second. Compare trying every pair with this plan: sort first in $n\\log_2 n$ steps, then for each number $a$ search for $50-a$.', qn: 'Find a pair that adds to fifty among a million numbers, at a billion steps a second. Compare two plans. Try every pair. Or sort first, then for each number, search for the partner it needs.',
          steps: [
            { s: 'Every pair: $\\dfrac{n(n-1)}2\\approx 5\\times10^{11}$ steps, $500$ s', why: 'the triangle from before', n: 'Every pair is half a million million checks. That is five hundred seconds, more than eight minutes.' },
            { s: 'Sort: $10^6\\times20 = 2\\times10^7$ steps', why: '$\\log_2 10^6\\approx 20$', n: 'Sorting costs n log n. We will see why soon. That is twenty million steps.' },
            { s: 'Search: $10^6$ searches of 20 looks, $2\\times10^7$', why: 'the partner of $a$ must be $50-a$', n: 'Then each number knows exactly which partner it needs, and a search takes twenty looks. Another twenty million.' },
            { s: 'Together $4\\times10^7$ steps: $0.04$ s', why: '12 500 times faster', n: 'Forty million steps: a twenty fifth of a second. Twelve thousand times faster, on the same machine. The extra work at the start was a bargain.' } ] },
        { k: 'q', q: 'You have 1000 names in no order at all. At most how many must you look at to find out whether Mei is there?', o: ['10', '32', '500', '1000'], c: 3, a: '1000',
          w: ['No order means a look at one name says nothing about the others', '10 is binary search, which needs a sorted list', '500 is the average when she is there, not the worst case', '32 is the square root of 1000, and comes from nowhere here'],
          an: "A thousand. Did you say ten? That's binary search, and it only works when the list is in order. Here, one look tells you about one name. Five hundred is the average, if she's there. The question asked for the worst case." } ] },

      { t: 'Hand the rest to yourself', sub: 'Recursion, and why it is not cheating', s: [
        { k: 'draw', h: 'The towers of Hanoi',
          n: "Move the tower from the left peg to the right, one disc at a time, never a large one on a small one. Watch. First the two small discs go to the middle peg. Now the big one is free, and it crosses in one move. Then the two small ones climb back on top. Seven moves. For n discs it's the same plan: move n minus one, move the big one, move n minus one again. The program calls itself, twice.",
          items: [
            line(70, 424, 890, 424, 'ink', 0, { w: 6 }), ...PEG.map(x => line(x, 424, x, 255, 'dim', 0, { w: 8 })), disc(3, 1), disc(2, 1), disc(1, 1), ...[3, 2, 1].map(d => Object.assign(art(190, 405 - 38 * (3 - d), disc(d, 0).paths, 0), { until: 1 })),
            text(190, 455, 'start', 'dim', 19, 'c', 0), text(480, 455, 'spare', 'dim', 19, 'c', 0), text(770, 455, 'goal', 'dim', 19, 'c', 0), text(190, 135, '$n-1$ out of the way', 'blue', 20, 'c', 2), text(480, 135, 'the big one', 'gold', 20, 'c', 3), text(770, 135, '$n-1$ back on top', 'blue', 20, 'c', 4), text(480, 505, '$T(n) = T(n-1)+1+T(n-1)$', 'green', 24, 'c', 6) ] },
        { k: 'eq', h: 'How many moves?', lines: ['T(1) = 1, \\qquad T(n) = 2\\,T(n-1)+1', '1,\\ 3,\\ 7,\\ 15,\\ 31,\\ \\dots', 'T(n) = 2^n-1', '2\\,(2^{n-1}-1)+1 = 2^n-1'], box: 2, at: [0, 1, 2, 4], note: 'Check the smallest case, then check one step. That is induction.',
          n: 'One disc takes one move. Each new disc doubles the count and adds one. One, three, seven, fifteen: it looks like two to the n, minus one. Is it always? Check the first, and check that if it holds for one size, it holds for the next. It does. To trust a program that calls itself, do exactly that: never follow all the calls.' },
        { k: 'q', q: 'To sort a list: find the smallest item, put it first, then call yourself on the rest. So $T(n) = T(n-1)+n$. It grows like', qn: 'To sort a list, find the smallest item, put it first, then call yourself on the rest. How does the work grow?', o: ['$n$', '$n\\log n$', '$n^2$', '$2^n$'], c: 2, a: '$\\Theta(n^2)$',
          w: ['$n+(n-1)+\\cdots+1 = \\frac{n(n+1)}2$: the triangle again', '$n\\log n$ needs the list cut in half; here it loses one item', '$2^n$ needs two calls each time, as in Hanoi', '$n$ is the cost of the first round alone'],
          an: 'N squared. N steps, then n minus one, then n minus two: the triangle again. N log n needs the list cut in half each time, and here it only loses one item. Two to the n is what two calls give you, as in Hanoi.' } ] },

      { t: 'Merge sort', sub: 'Why n log n', s: [
        { k: 'draw', h: 'Two sorted halves make a whole',
          n: "Now sort eight numbers the same way. Cut the list in two. Hand each half to yourself, and trust that it comes back sorted. All that's left is to merge. Compare the two front cards, and take the smaller. One, two. Then three and four from the other side. Five, seven, eight, nine. One step for each card, and it's done.",
          items: [
            cells(267 - 26, 112, 61, [[5, 2, 9, 1, 7, 3, 8, 4].map(String)], 0, { px: 23 }), line(485, 104, 485, 182, 'rose', 1, { w: 4, dash: [8, 6] }), text(765, 142, 'cut here', 'rose', 19, 'l', 1), text(175, 215, 'sorted', 'dim', 18, 'c', 2), text(785, 215, 'sorted', 'dim', 18, 'c', 2),
            ...[1, 2, 5, 9].map((n, i) => Object.assign(card(84 + 61 * i, 268, n, 'gold', 2), { until: 4 })), ...[3, 4, 7, 8].map((n, i) => Object.assign(card(694 + 61 * i, 268, n, 'blue', 2), { until: 4 })), ...[1, 2, 5, 9].map((n, i) => fly(84 + 61 * i, n, 'gold', 4)), ...[3, 4, 7, 8].map((n, i) => fly(694 + 61 * i, n, 'blue', 4)),
            text(480, 268, 'smaller front card', 'green', 20, 'c', 4), arrow(480, 288, 480, 385, 'green', 4), text(480, 490, '8 cards, 8 steps', 'green', 21, 'c', 8) ] },
        { k: 'draw', h: 'Every level costs n',
          n: "How long does it take? Draw the whole family of calls. At the top, one merge of n cards. Below it, two merges of half the size. Together, n again. Then four quarters: n again. Every level costs n. The size halves each time, and you can halve n only log n times. So the total is n times log n. For a million numbers, that's twenty million steps.",
          items: [
            ...[1, 2, 4, 8, 16].flatMap((m, l) => Array.from({ length: m }, (_, i) => { const w = 560 / m; return rect(110 + w * i + 2, 125 + 66 * l, w - 4, 40, 'gold', 'rgba(232,189,98,.3)', [1, 2, 4, 5, 5.3][l], { dur: .7 }); })), ...[0, 1, 2, 3].map(l => text(700, 145 + 66 * l, '$n$', 'green', 24, 'l', [1, 3, 4.5, 5][l])),
            text(700, 409, 'single cards: no work', 'dim', 18, 'l', 5.4), text(390, 145, '$n$', 'ink', 21, 'c', 1), text(250, 211, '$n/2$', 'ink', 20, 'c', 2), text(530, 211, '$n/2$', 'ink', 20, 'c', 2), ...[0, 1, 2, 3].map(i => text(180 + 140 * i, 277, '$n/4$', 'ink', 18, 'c', 4)),
            ...[0, 1, 2, 3].map(l => ({ t: 'mover', x: '112+556*(t/4-floor(t/4))', y: 125 + 66 * l + 40, r: 6, col: 'green', at: 5 })), { t: 'brace', x1: 775, y1: 125, x2: 775, y2: 363, col: 'blue', at: 6 }, text(795, 244, '$\\log_2 n$ levels', 'blue', 21, 'l', 6), text(390, 500, '$T(n) = 2\\,T(n/2)+n \\;\\Rightarrow\\; n\\log_2 n$', 'green', 24, 'c', 7) ] },
        { k: 'tip', more: true, h: 'No sorting by comparing can do better', p: 'Each comparison answers yes or no, so $h$ of them can tell apart at most $2^h$ orders. But $n$ items have $n!$ orders. So $2^h\\ge n!$, and $h\\ge\\log_2 n!\\approx n\\log_2 n-1.44\\,n$.',
          n: "Could someone clever beat it? Not by comparing. A comparison has two answers, so h comparisons can tell apart at most two to the h orders. But n items can come in n factorial orders. So you need at least log of n factorial, and that's nearly n log n. It's rare to have a proof that no better idea will ever come." },
        { k: 'q', q: 'You sort 5 items by comparing pairs. In the worst case, what is the smallest number of comparisons this argument allows?', o: ['5', '7', '10', '120'], c: 1, a: '7', qn: 'You sort five items by comparing pairs. In the worst case, what is the smallest number of comparisons that argument allows?',
          w: ['$5! = 120$ orders', '$2^6 = 64$ is too few, $2^7 = 128$ is enough', '10 is every pair: you never need them all', '120 is the number of orders, not of questions'],
          an: 'Seven. There are a hundred and twenty orders. Six questions tell apart only sixty four. Seven give a hundred and twenty eight, which is enough. Ten would be comparing every pair.' } ] },

      { t: 'Where is the work?', sub: 'One rule for all of them', s: [
        { k: 'draw', h: 'Top, bottom, or even',
          n: "Most programs that call themselves make a calls, each on a b th of the input, plus some work of their own, n to the d. Draw the work, level by level. If the top level is the widest, the top decides. If all levels are equal, multiply by the number of levels: that was merge sort. If it widens on the way down, the bottom decides, and there you find n to the log of a, base b, tiny jobs. So compare d with that log.",
          items: [
            text(170, 128, '$2T(n/2)+n^2$', 'gold', 20, 'c', 2), ...shape(170, [260, 130, 65, 32, 16], 2), text(170, 450, 'top wins', 'gold', 21, 'c', 2.5), text(170, 486, '$\\Theta(n^2)$', 'gold', 23, 'c', 2.5),
            text(480, 128, '$2T(n/2)+n$', 'blue', 20, 'c', 3), ...shape(480, [180, 180, 180, 180, 180], 3), text(480, 450, 'all the same', 'blue', 21, 'c', 3.5), text(480, 486, '$\\Theta(n\\log n)$', 'blue', 23, 'c', 3.5),
            text(790, 128, '$4T(n/2)+n$', 'rose', 20, 'c', 4), ...shape(790, [16, 32, 65, 130, 260], 4), text(790, 450, 'bottom wins', 'rose', 21, 'c', 4.5), text(790, 486, '$\\Theta(n^{\\log_2 4}) = \\Theta(n^2)$', 'rose', 23, 'c', 4.5), ...[170, 480, 790].map(x => ({ t: 'mover', x, y: '182+208*(0.4*t-floor(0.4*t))', r: 7, col: 'green', at: 5 })) ] },
        { k: 'eq', h: 'The master theorem', lines: ['T(n) = a\\,T(n/b) + \\Theta(n^d)', 'd > \\log_b a:\\quad \\Theta(n^d)', 'd = \\log_b a:\\quad \\Theta(n^d\\log n)', 'd < \\log_b a:\\quad \\Theta(n^{\\log_b a})'], at: [0, 1, 1.5, 2], note: 'The size must be divided. For $T(n-1)+n$ add up the sum instead.',
          n: 'That is the master theorem. A is how many calls, b is how much smaller each one is. If d is larger, the top wins. If they are equal, you gain a log. If d is smaller, the bottom wins. It only works when the size is divided, not when it goes down by one.' },
        { k: 'q', q: 'A program makes two calls on half the input and adds one single step: $T(n) = 2T(n/2)+1$. It grows like', qn: 'A program makes two calls on half the input, and adds a single step. How does it grow?', o: ['$\\log n$', '$n$', '$n\\log n$', '$1$'], c: 1, a: '$\\Theta(n)$',
          w: ['$a=2$, $b=2$, $d=0$: and $\\log_2 2 = 1 > 0$', 'The bottom wins, with $n$ tiny jobs', '$\\log n$ would need one call, as in binary search', '$n\\log n$ would need $n$ steps of work on top, as in merge sort'],
          an: 'Like n. The levels hold one, two, four, eight steps, so the bottom decides, and the bottom has n jobs. Log n is what you get with one call, like binary search. And n log n needs merging work on every level.' },
        { k: 'draw', h: 'Karatsuba: three products for four',
          n: "Here's what that rule is good for. Forty seven times sixty three, at school: four small products. Draw them as areas: four and seven along the top, six and three down the side. The school method needs the two corners, and the two other pieces added together. So take the whole rectangle, eleven times nine, ninety nine. Slide away the corners, twenty four and twenty one. What's left is fifty four. Three products did the work of four.",
          items: [
            art('90-18*(1-exp(-1.5*t))', '150-14*(1-exp(-1.5*t))', [{ d: 'M0 0H144V216H0Z', fill: 'rgba(140,220,170,.4)', col: 'green', w: 3 }], 5), art('234+18*(1-exp(-1.5*t))', '366+14*(1-exp(-1.5*t))', [{ d: 'M0 0H252V108H0Z', fill: 'rgba(140,200,255,.4)', col: 'blue', w: 3 }], 5), rect(90, 150, 144, 216, 'green', 'rgba(140,220,170,.3)', 2, { until: 5 }), rect(234, 366, 252, 108, 'blue', 'rgba(140,200,255,.3)', 2, { until: 5 }), rect(234, 150, 252, 216, 'gold', 'rgba(232,189,98,.3)', 2.4), rect(90, 366, 144, 108, 'gold', 'rgba(232,189,98,.3)', 2.4),
            text(162, 120, '$4$', 'ink', 23, 'c', 2), text(360, 120, '$7$', 'ink', 23, 'c', 2), text(56, 258, '$6$', 'ink', 23, 'c', 2), text(56, 420, '$3$', 'ink', 23, 'c', 2), text(162, 258, '$24$', 'green', 26, 'c', 3), text(360, 420, '$21$', 'blue', 26, 'c', 3), text(360, 258, '$42$', 'gold', 26, 'c', 3), text(162, 420, '$12$', 'gold', 26, 'c', 3),
            text(560, 190, '$(4+7)(6+3) = 99$', 'ink', 23, 'l', 4), text(560, 245, '$99-24-21 = 54$', 'gold', 23, 'l', 6), text(560, 320, '$2400+540+21 = 2961$', 'ink', 23, 'l', 6.5), text(560, 395, 'products: $24$, $21$, $99$', 'green', 21, 'l', 7) ] },
        { k: 'calc', h: 'What one product saves', q: 'Two numbers of 1024 digits. Each product of $n$ digits splits into products of $n/2$ digits. How many one-digit products does the school way need, and how many does Karatsuba need? Find both growth rates.', qn: 'Take two numbers of one thousand and twenty four digits. Keep splitting in half. How many one digit products does the school way need, and how many does Karatsuba need? Find both growth rates.',
          steps: [
            { s: '$1024 = 2^{10}$: halve ten times', why: 'down to single digits', n: 'One thousand and twenty four is two to the ten. So we halve ten times to reach single digits.' },
            { s: 'School: $4^{10} = 1\\,048\\,576$', why: 'four products at each split', n: 'Four products at every split gives four to the ten: about a million. No gain at all: it is still n squared.' },
            { s: 'Karatsuba: $3^{10} = 59\\,049$', why: 'three products at each split', n: 'Three at every split gives three to the ten: fifty nine thousand. That is eighteen times fewer.' },
            { s: '$n^{\\log_2 4} = n^2$ against $n^{\\log_2 3} = n^{1.585}$', why: 'the bottom wins in both', n: 'The bottom wins both times. N squared, against n to the one point five eight five. The bigger the numbers, the more you save.' } ] } ] },

      { t: 'Your turn', sub: 'The slow program, explained', s: [
        { k: 'tip', h: 'Say these three things', p: 'Say what $n$ is. Say which case: worst, unless you are told otherwise. Say why, in one line: "the inner loop runs $i$ times, and $1+\\cdots+n = \\Theta(n^2)$".',
          n: 'When you give a growth rate, say what n is, and which case you mean. Then give the reason in one line.' },
        { k: 'xq', ctx: 'The opening program: $f(n) = 1$ if $n<2$, otherwise $f(n-1)+f(n-2)$. Let $C(n)$ be the number of calls it makes, counting the first. $C(4)=9$ and $C(5)=15$.', ctxn: 'Back to the opening program. C of n counts the calls it makes. C of four is nine, and C of five is fifteen.',
          parts: [
            { q: 'Write a rule for $C(n)$, and find $C(6)$.', qn: 'Write a rule for C of n, and find C of six.', m: 2, a: ['M1 $C(n) = C(n-1)+C(n-2)+1$', 'A1 $C(6) = 15+9+1 = 25$'], an: 'The calls of the two smaller ones, plus one for the call itself. So fifteen and nine and one: twenty five.' },
            { q: 'Say why it is so slow, and how to fix it. What is the new growth rate?', m: 3, a: ['B1 It works out the same values again and again, so the calls grow exponentially', 'B1 Keep each answer in a list and look it up', 'B1 Each value is then worked out once: $\\Theta(n)$'], an: 'It works out the same values again and again. Keep each answer in a list, and look before you calculate. Then every value is worked out once, and the whole thing grows like n.' },
            { q: 'Show from the definition that $n^2$ is not $O(n)$.', qn: 'Show from the definition that n squared is not big O of n.', m: 3, a: ['M1 Suppose $n^2\\le c\\,n$ for all $n\\ge n_0$', 'M1 Divide by $n$: $n\\le c$', 'A1 False for any $n$ above both $c$ and $n_0$'], w: 'Name the constant before you break it.', an: 'Suppose some constant c works from n nought on. Divide by n, and you get n at most c, for every large n. But n can always be larger than c. So no constant works.' } ] },
        { k: 'sum', p: ['Count steps as a function of $n$, and keep the term that grows fastest', 'Loops inside loops: add up, do not just multiply', 'Halving gives a logarithm: a million items, 20 looks', 'Recursion: check the base case and one step, then trust it', 'Time it level by level: top, bottom, or the same all the way', 'Comparing cannot sort faster than about $n\\log_2 n$'],
          n: "So, count how the steps grow, and ignore the rest. Add up loops. Halve whenever you can. Trust a program that calls itself by checking one step, and time it by asking where the work is. And when a short program takes thirty six thousand years, don't buy a faster computer. Look at what it does twice." } ] },
    ],
  });
})();
