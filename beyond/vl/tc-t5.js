// Theory of computation, topic 5: talking, and learning, as mathematics (one long lesson, FORMAT.md section 7).
// Colours: Alice and the examples gold, Bob and the rule blue, yes and good green, no, wrong and bad rose.
(function () {
  'use strict';
  const text = (x, y, s, col, px, al, at, more) => Object.assign({ t: 'text', x, y, s, col, px: px || 19, al: al || 'c', at }, more || {});
  const art = (x, y, paths, at, more) => Object.assign({ t: 'art', x, y, paths, at }, more || {});
  const line = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, more || {});
  const arrow = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, more || {});
  const rect = (x, y, w, h, col, fill, at, more) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, more || {});
  const circle = (x, y, r, col, fill, at, more) => Object.assign({ t: 'circle', x, y, r, col, fill, at }, more || {});
  const cells = (x, y, cell, rows, at, more) => Object.assign({ t: 'cells', x, y, cell, rows, at }, more || {});
  const person = (x, y, s1, col, at, more) => Object.assign({ t: 'person', x, y, s1, col, at }, more || {});
  const blank = (r, c) => Array.from({ length: r }, () => Array(c).fill(''));
  const S = (c, sp) => `(0.5+0.5*tanh(${sp || 6}*(t-${c})))`;
  const loop = (v, off, L) => `((${v}*t+${off})-${L}*floor((${v}*t+${off})/${L}))`;
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // the yes squares of equality, and a rectangle that hops from pair to pair
  const DI = 'floor(t/1.6)', HOP = `(${DI}-5*floor(${DI}/5))`, hx = k => `80+46*(${HOP}+${k})`, hy = k => `130+46*(${HOP}+${k})`;

  // two strings that differ in two places, and three rounds of common coins
  const X = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1], Y = X.map((b, i) => (i === 4 || i === 9 ? 1 - b : b));
  const R = [[1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0], [0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0, 1], [1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0]];
  const par = (a, r) => a.reduce((s, b, i) => s + b * r[i], 0) % 2;       // rounds: fooled, caught, caught

  // a hundred and sixty rules: ten good, the others wrong in one case of ten; each bad one dies at a random example
  const RULE = Array.from({ length: 160 }, (_, i) => { const good = [5, 19, 42, 50, 71, 88, 103, 118, 131, 147].includes(i), life = Math.ceil(Math.log(1 - rnd()) / Math.log(.9)); return { x: 70 + 27 * (i % 16), y: 135 + 34 * Math.floor(i / 16), good, life }; });

  // a line turning and sliding over three points
  const AN = '(0.8*t)', OF = '(75*sin(0.47*t))', LX = (q, s) => `245+${OF}*cos(${AN})${s}170*sin(${AN})`, LY = s => `300+${OF}*sin(${AN})${s}170*cos(${AN})`;
  const side = (x, y) => `sign((${x - 245})*cos(${AN})+(${y - 300})*sin(${AN})-${OF})`;

  const DOG = c => [{ d: 'M-36 -7Q-10 -15 14 -9L20 -24L30 -32L38 -27L50 -18L48 -11L34 -8L29 5L27 29H19L15 9H-18L-22 29H-30L-31 6Q-42 -4 -47 -20L-41 -21Q-39 -11 -36 -7Z', fill: c, col: 'ink', w: 2 }, { d: 'M25 -29L15 -18L19 -8L29 -19Z', fill: '#3a2a20', col: 'ink', w: 1.4 }];
  const days = (free, c) => [0, 1].map(r => Array.from({ length: 7 }, (_, j) => (free.has(r * 7 + j) ? c : '#22352f')));
  const FA = new Set([1, 2, 5, 7, 10, 11, 13]), FB = new Set(Array.from({ length: 14 }, (_, i) => i).filter(i => !FA.has(i)));

  BVL.add('tc-t5', {
    title: 'Talking, and learning, as mathematics',
    intro: 'How much must two people say to each other, and how many examples must you see before you may believe a rule? Two questions you could put to a child, with exact answers: rectangles, dice, and the price of an open mind.',
    chapters: [
      { t: 'Is your file the same as mine?', sub: 'A very long phone call', s: [
        { k: 'draw', h: 'Kuala Lumpur calling Reykjavik',
          n: "Alice sits in Kuala Lumpur with a file of a thousand million letters. Bob has one in Reykjavik. Are they the same? The line costs a fortune. Must she send the whole thing? If no mistake is allowed, yes, every bit, and that can be proved. Allow one mistake in a thousand million, and she needs eighteen letters. Eighteen! Today you'll see why.",
          items: [
            person(140, 200, 'Alice', 'gold', 0, { s: 1.2 }), person(820, 200, 'Bob', 'blue', 1, { s: 1.2 }), text(140, 330, 'Kuala Lumpur', 'dim', 19, 'c', 0), text(820, 330, 'Reykjavik', 'dim', 19, 'c', 1),
            line(200, 210, 760, 210, 'dim', 1, { w: 3 }), { t: 'flow', pts: [[200, 210], [760, 210]], speed: 42, n: 14, col: 'gold', r: 5, at: 3 }, text(480, 175, 'the same?', 'ink', 24, 'c', 2),
            text(45, 410, 'never wrong', 'rose', 21, 'l', 5), line(275, 410, `287+590*${S(1.3, 1.5)}`, 410, 'rose', 5, { w: 26, dur: .3 }), text(560, 446, '$8\\,000\\,000\\,000$ bits', 'rose', 21, 'c', 5.4),
            text(45, 490, 'nearly never', 'green', 21, 'l', 6), rect(262, 475, 4, 30, 'green', 'green', 6), text(284, 490, '140 bits: 18 letters', 'green', 21, 'l', 6.3) ] },
        { k: 'pts', h: 'Two questions, one trick', p: ['How much must two people say?', 'How many examples before you may believe a rule?', 'The trick both times: count the possibilities'], at: [0, 1, 2],
          n: "So, how much must two people say? And then: how many examples before you may believe a rule? Worlds apart, but both times we'll win by counting." } ] },

      { t: 'The table behind every talk', sub: 'Why some things must be said in full', s: [
        { k: 'draw', h: 'Only the line costs money',
          n: "Alice has a string of bits, Bob has another. Thinking is free. Only bits on the line count. Here's an easy one. Is the number of ones in both together even? Alice counts hers: five, so odd. She sends one bit. Bob counts four, so even. Together that's odd, and he sends it back. Two bits. They'd do for strings as long as the equator.",
          items: [
            person(190, 165, 'Alice', 'gold', 0), person(770, 165, 'Bob', 'blue', 0), cells(70, 285, 30, [[1, 0, 1, 1, 0, 1, 1, 0]], 0, { px: 18 }), cells(650, 285, 30, [[0, 1, 0, 1, 1, 0, 0, 1]], 0, { px: 18 }),
            line(250, 175, 710, 175, 'dim', 2, { w: 3 }), text(480, 130, 'ones in both together: even?', 'ink', 22, 'c', 4),
            text(190, 345, '5 ones: odd', 'gold', 21, 'c', 5), circle(`262+436*${S(1.1, 2.2)}`, 175, 15, 'gold', 'gold', 6, { dur: .3, until: 9 }), text(480, 215, '“odd”', 'gold', 20, 'c', 6, { until: 8 }),
            text(770, 345, '4 ones: even', 'blue', 21, 'c', 7), circle(`698-436*${S(1.1, 2.2)}`, 175, 15, 'blue', 'blue', 8, { dur: .3 }), text(480, 215, '“together odd”', 'blue', 20, 'c', 8),
            text(480, 430, '2 bits', 'green', 34, 'c', 9), text(480, 475, 'whatever the length', 'dim', 20, 'c', 10) ] },
        { k: 'draw', h: 'Talks are rectangles',
          n: "Now the hard one: are they equal? Give each x a row, and each y a column. Take two squares where the whole talk sounds the same, word for word. Now swap the partners. Alice hears exactly what she heard before, so she answers as before. So does Bob. The two other corners sound the same too. So pairs that sound alike fill a rectangle, and the whole rectangle gets one answer.",
          items: [
            cells(110, 155, 46, blank(7, 7), 1, { dur: 1.2 }), text(271, 128, "Bob's $y$", 'blue', 20, 'c', 1.4), text(94, 316, '$x$', 'gold', 22, 'r', 1.2), text(271, 503, 'each square: one pair', 'dim', 19, 'c', 1.7),
            ...[[1, 1], [5, 4]].map(([r, c]) => circle(110 + 46 * (c + .5), 155 + 46 * (r + .5), 15, 'gold', 'gold', 2)), rect(560, 150, 320, 96, 'gold', 'rgba(232,189,98,.08)', 2, { lw: 2.6 }), text(720, 178, 'both talks', 'dim', 19, 'c', 2.2), text(720, 214, '$0\\;\\;1\\;\\;1\\;\\;0\\;\\;1$', 'gold', 26, 'c', 2.5),
            arrow(317, 200, 192, 200, 'blue', 3, { w: 3 }), arrow(192, 408, 290, 408, 'blue', 3, { w: 3 }),
            text(720, 300, 'she hears the same words,', 'ink', 20, 'c', 4), text(720, 328, 'so she says the same', 'ink', 20, 'c', 4.4),
            ...[[1, 4], [5, 1]].map(([r, c]) => circle(110 + 46 * (c + .5), 155 + 46 * (r + .5), 15, 'blue', 'blue', 6)), rect(156 + 2, 201 + 2, 180, 226, 'green', 'rgba(150,220,150,.13)', 7, { lw: 4 }),
            text(720, 405, 'one talk $=$ one rectangle', 'green', 24, 'c', 7), text(720, 442, '$c$ bits: at most $2^c$ of them', 'green', 21, 'c', 7.6) ] },
        { k: 'draw', h: 'Every yes needs its own talk',
          n: "In the table of equality, yes runs down the diagonal. Could two of them share a talk? Then the corners of their rectangle would say yes as well. But there x and y differ, so that's a lie. Each yes needs a talk of its own. With n bits, that makes two to the n talks, and to tell so many apart you need n bits. No trick on Earth gets round it, not even one nobody has thought of.",
          items: [
            cells(80, 130, 46, blank(8, 8), 0, { dur: 1 }), ...Array.from({ length: 8 }, (_, i) => rect(82 + 46 * i, 132 + 46 * i, 42, 42, 'green', 'rgba(150,220,150,.75)', .1 * i, { lw: 1 })),
            ...[[hx(0), hy(0), hx(4), hy(0)], [hx(4), hy(0), hx(4), hy(4)], [hx(4), hy(4), hx(0), hy(4)], [hx(0), hy(4), hx(0), hy(0)]].map(q => line(...q, 'gold', 1, { w: 4, dur: .2 })),
            circle(hx(4.5 - 1), hy(.5), `14*${S(3.2)}`, 'rose', 'rose', 1, { w: 1, dur: .2 }), circle(hx(.5), hy(3.5), `14*${S(3.2)}`, 'rose', 'rose', 1, { w: 1, dur: .2 }),
            text(510, 165, 'yes: $x=y$', 'green', 22, 'l', .4), text(510, 205, '$x\\ne y$: “yes” is a lie', 'rose', 21, 'l', 3),
            text(510, 290, '$2^n$ yes squares', 'ink', 24, 'l', 5), text(510, 335, '$2^n$ different talks', 'ink', 24, 'l', 5.3), text(510, 385, 'so at least $n$ bits', 'gold', 28, 'l', 5.7), text(510, 440, 'true for every way of talking', 'dim', 20, 'l', 6) ] },
        { k: 'calc', h: 'A day when both are free', q: 'Alice and Bob each have a calendar of $n$ days, free or busy. Is there a day when both are free? Show that they need $n$ bits if they may never be wrong.', qn: 'Alice and Bob each have a calendar of n days, free or busy. Is there a day when both are free? Show that they need n bits, if they may never be wrong.',
          fig: [ text(750, 140, 'Alice is free', 'gold', 19, 'c'), cells(600, 160, 43, blank(2, 7), null, { cols: days(FA, 'gold') }), text(750, 290, 'Bob is free', 'blue', 19, 'c', null, { step: 0 }), cells(600, 310, 43, blank(2, 7), null, { step: 0, cols: days(FB, 'blue') }), text(750, 425, 'exactly the other days', 'dim', 19, 'c', null, { step: 0 }) ],
          steps: [
            { s: 'Pair each calendar with its opposite: $2^n$ pairs', why: 'the right answer is always “no”', n: 'Pick special pairs: Bob is free exactly when Alice is busy. There are two to the n of these, and the answer is always no.' },
            { s: 'Take two pairs. On some day one Alice is free, the other busy', why: 'their calendars differ', n: 'Could two of them share a talk? They differ, so on some day one Alice is free and the other busy.' },
            { s: 'Free Alice meets the other Bob: “yes”', why: 'the other Bob is free that day, as his Alice is busy', n: 'The busy one has a Bob who is free that day. Swap partners: the free Alice meets that Bob. Now the right answer is yes, and they would say no.' },
            { s: 'So $2^n$ different talks: at least $n$ bits', why: '$\\log_2 2^n = n$', n: 'So every pair needs its own talk, and that takes n bits.' } ] },
        { k: 'q', q: 'You find 4096 pairs with the same right answer, and no two of them may share a talk. How many bits must be sent, at least?', qn: 'You find four thousand and ninety six pairs with one right answer, no two of which may share a talk. How many bits must be sent, at least?',
          o: ['$12$', '$64$', '$2048$', '$4096$'], c: 0, a: '$\\log_2 4096 = 12$',
          w: ['$c$ bits give at most $2^c$ different talks', '$2^{12} = 4096$, so 11 bits are too few', '$4096$ counts the talks, $64$ is the square root, $2048$ half'],
          an: "Twelve. Two to the twelve is four thousand and ninety six, so twelve bits make just enough different talks. The big number counts the talks, not the bits." } ] },

      { t: 'Throw dice', sub: 'Eighteen letters instead of a thousand million', s: [
        { k: 'draw', h: 'Coins that both can see',
          n: "Now give them coins that both can see, one for each place. Alice adds up only her bits under a one, and sends odd or even. Bob compares with his. If the files are equal, they always agree. If not, look at one place where they differ. Whatever the other coins say, that last coin decides if they agree. So a wrong file slips through half the time. Throw again. After twenty rounds, less than one in a million. Twenty bits, however long the file.",
          items: [
            cells(190, 115, 44, [X], 0, { px: 20, dur: .6 }), cells(190, 165, 44, [Y], 0, { px: 20, dur: .6 }), text(176, 138, 'Alice', 'gold', 20, 'r', 0), text(176, 188, 'Bob', 'blue', 20, 'r', 0), text(176, 243, 'coins', 'dim', 20, 'r', 0),
            ...R.map((r, k) => cells(190, 220, 44, [r], [0, 7, 8][k], Object.assign({ px: 20, dur: .4, cols: [r.map(b => (b ? '#d8ceb0' : null))] }, k < 2 ? { until: [7, 8][k] } : {}))),
            ...R.flatMap((r, k) => { const at = [[1, 2], [7.2, 7.4], [8.2, 8.4]][k], m = k < 2 ? { until: [7, 8][k] } : {}, a = par(X, r), b = par(Y, r), o = ['even', 'odd']; return [text(740, 138, o[a], 'gold', 22, 'l', at[0], m), text(740, 188, o[b], 'blue', 22, 'l', at[1], m), text(740, 243, a === b ? 'fooled' : 'caught', a === b ? 'rose' : 'green', 24, 'l', at[1] + .3, m)]; }),
            rect(190 + 44 * 4, 112, 44, 155, 'rose', null, 4, { lw: 4 }),
            { t: 'chart', x: 190, y: 325, w: 530, h: 145, vals: [50, 25, 12.5, 6.25, 3.125, 1.5625, .78125, .390625], labels: ['1', '2', '3', '4', '5', '6', '7', '8'], col: 'rose', max: 56, dp: 1, unit: '%', px: 16, at: 6 }, text(455, 512, 'rounds', 'dim', 19, 'c', 6), text(176, 400, 'fooled', 'rose', 20, 'r', 6), text(745, 375, '20 rounds:', 'ink', 21, 'l', 8.5), text(745, 412, '$2^{-20} < 10^{-6}$', 'green', 24, 'l', 8.5) ] },
        { k: 'calc', h: 'A fingerprint with no common coins', q: 'The files have $n=8\\times10^9$ bits. Alice takes hers as a number $x$, picks a random prime $p$ below $2^{70}$, and sends $p$ and the remainder $x \\bmod p$. How many bits is that, and how likely is a mistake?', qn: 'The files have eight thousand million bits. Alice takes hers as a number x. She picks a random prime p below two to the seventy, and sends p and the remainder of x. How many bits is that, and how likely is a mistake?',
          fig: [ text(750, 130, 'primes to pick from', 'dim', 19, 'c'), ...Array.from({ length: 96 }, (_, i) => circle(600 + 27 * (i % 12), 165 + 27 * Math.floor(i / 12), 6, 'green', 'green', null, { dur: .5 })), circle(600 + 27 * 7, 165 + 27 * 4, 9, 'rose', 'rose', null, { step: 3 }), text(750, 405, 'bad ones: fewer than', 'rose', 19, 'c', null, { step: 3 }), text(750, 435, '1 in 3 000 000 000', 'rose', 22, 'c', null, { step: 3 }) ],
          steps: [
            { s: 'Two numbers below $2^{70}$: $140$ bits', why: '18 letters', n: 'Two numbers of seventy bits make a hundred and forty. Eighteen letters.' },
            { s: 'Bob is fooled only if $p$ divides $x-y$', why: 'then both remainders are equal', n: 'Bob is fooled only if both remainders are equal. So p must divide x minus y.' },
            { s: 'At most $n=8\\times10^9$ primes do that', why: 'each is at least 2, and $|x-y|<2^n$', n: 'How many primes can? The difference is below two to the n, and each prime is at least two. So at most n.' },
            { s: 'Primes below $2^{70}$: about $2.4\\times10^{19}$', why: '$N/\\ln N$ primes below $N$', n: 'And she picks from about two point four times ten to the nineteen.' },
            { s: 'Mistake: at most $\\dfrac{8\\times10^{9}}{2.4\\times10^{19}} = 3.3\\times10^{-10}$', why: 'less than one in a thousand million', n: 'Divide: about three in ten thousand million. Your cloud checks its files in much the same way.' } ] },
        { k: 'tip', warn: true, h: 'Equal fingerprints', wrong: 'The fingerprints are equal, so the files are surely equal.', p: 'Different fingerprints: surely different files. Equal fingerprints: equal files, except with a tiny chance.', strikeAt: 1,
          n: "Careful. Equal fingerprints don't prove equal files, they make it very likely. Only different fingerprints prove something: the files differ." },
        { k: 'q', q: 'With common coins, they want to be fooled less than once in a million. How many rounds do they need for files of a million bits? And of a million million?', qn: 'With common coins, they want to be fooled less than once in a million. How many rounds for files of a million bits? And of a million million?',
          o: ['20 and 20', '20 and 40', 'a million and a million million', '500 000 and more'], c: 0, a: '20 and 20: $2^{-20} < 10^{-6}$',
          w: ['Each round halves the chance of being fooled', 'The length of the files never comes into it', '20 and 40 would be the number of bits needed to count the places'],
          an: "Twenty, both times. Each round halves the chance, and the length never comes into it. Twenty and forty are the logarithms of the lengths." } ] },

      { t: 'What talking says about machines', sub: 'Streams and chips', s: [
        { k: 'draw', h: 'Memory is a message',
          n: "Coins don't always help. For the free day it was proved in 1992: about n bits, coins or no coins. Now watch. Somebody offers a program that finds the most frequent item in a stream, with little memory. Alice feeds it her free days. Then she sends Bob its memory, and he carries on with his. A day that came twice is a day when both are free. So m bits have solved the calendar. So m must be about n. Nobody will ever do it with little memory.",
          items: [
            text(175, 125, "Alice's free days", 'gold', 20, 'c', 3), text(785, 125, "Bob's free days", 'blue', 20, 'c', 5),
            ...[0, 1, 2, 3].map(i => circle(`60+${loop(45, i * 55, 220)}`, 200, 15, 'gold', 'gold', 4, { dur: .3 })), ...[0, 1, 2, 3].map(i => circle(`900-${loop(45, i * 55, 220)}`, 200, 15, 'blue', 'blue', 5.5, { dur: .3 })),
            rect(285, 150, 130, 100, 'green', '#11302a', 2, { lw: 3 }), text(350, 182, 'program', 'green', 20, 'c', 2), text(350, 214, '$m$ bits', 'green', 22, 'c', 2.4),
            rect(545, 150, 130, 100, 'green', '#11302a', 5, { lw: 3 }), text(610, 182, 'the same', 'green', 20, 'c', 5), text(610, 214, '$m$ bits', 'green', 22, 'c', 5), arrow(420, 200, 538, 200, 'green', 5, { w: 5 }), text(480, 168, 'memory', 'green', 19, 'c', 5),
            text(480, 318, 'a day seen twice: both are free', 'ink', 23, 'c', 6), text(480, 375, 'calendar solved with $m$ bits', 'ink', 23, 'c', 7), text(480, 425, 'calendar needs about $n$ bits', 'rose', 23, 'c', 8), text(480, 485, 'so $m$ is about $n$', 'gold', 30, 'c', 8.5) ] },
        { k: 'draw', h: 'No chip is small and quick',
          n: "Now a chip, of area A. Cut it down the middle. About root A wires cross the cut, and each carries one bit per step. So in T steps, T root A bits get through. If the two halves must tell each other c bits, then A T squared is at least c squared. To multiply long numbers, c grows with their length. So no multiplier will ever be small and quick, in any factory. Clark Thompson, 1979.",
          items: [
            rect(80, 130, 340, 340, 'ink', '#10292a', 0, { lw: 4 }), ...Array.from({ length: 9 }, (_, i) => line(90, 156 + 36 * i, 410, 156 + 36 * i, 'dim', .2 + .05 * i, { w: 2 })), text(250, 500, 'area $A$', 'ink', 21, 'c', 0),
            line(250, 112, 250, 486, 'rose', 1, { w: 4, dash: [10, 8] }), ...Array.from({ length: 9 }, (_, i) => circle(i % 2 ? `400-${loop(75, i * 47, 300)}` : `100+${loop(75, i * 47, 300)}`, 156 + 36 * i, 8, i % 2 ? 'blue' : 'gold', i % 2 ? 'blue' : 'gold', 2, { dur: .3 })),
            text(480, 165, 'wires across: about $\\sqrt A$', 'ink', 22, 'l', 2), text(480, 220, 'bits in $T$ steps: $T\\sqrt A$', 'ink', 22, 'l', 3), text(480, 275, 'must cross: $c$', 'rose', 22, 'l', 4), text(480, 345, '$T\\sqrt A\\ge c$', 'ink', 26, 'l', 4.3), text(480, 405, '$AT^2\\ge c^2$', 'gold', 34, 'l', 4.7), text(480, 465, 'half the time, four times the chip', 'green', 21, 'l', 6) ] },
        { k: 'q', q: 'The two halves of a chip must exchange $c=100$ bits, and the chip has $T=5$ steps. How large must its area be, in squared wire widths?', qn: 'The two halves of a chip must exchange a hundred bits, and it has five steps. How large must its area be, in squared wire widths?',
          o: ['$4$', '$20$', '$400$', '$2000$'], c: 2, a: '$A\\ge\\dfrac{c^2}{T^2} = \\dfrac{10\\,000}{25} = 400$',
          w: ['20 wires must cross the cut, as each carries 5 bits', 'A chip 20 wires wide has area $20^2 = 400$', '$20$ stops at the wires; $2000$ squares only $c$, $4$ squares only $T$'],
          an: "Four hundred. Each wire carries five bits, so twenty wires must cross the cut. A square chip twenty wires wide has area four hundred. Twenty is the wires, not the area." } ] },

      { t: 'Five dogs, and a sixth', sub: 'When may you believe a rule?', s: [
        { k: 'draw', h: 'How can anyone know?',
          n: "A child sees five dogs. Then a sixth walks past, one it has never seen, and the child says: dog! How can five examples tell you about the next one? David Hume saw no good reason at all. In 1984 Leslie Valiant turned the riddle into a sum. Be modest, he said. Ask only to be nearly right, nearly always. Then you can work out how many examples you need.",
          items: [
            ...[['#b98a56', 1], ['#e9e4cf', .8], ['#5d4636', 1.15], ['#c9a25e', .9], ['#8c8f92', 1.05]].map(([c, s], i) => art(95 + 118 * i, 200 - (s - 1) * 30, DOG(c), .15 * i, { s: 1.15 * s })), ...[0, 1, 2, 3, 4].map(i => text(95 + 118 * i, 262, 'dog', 'green', 20, 'c', .15 * i + .2)),
            art(`960-130*${S(1.2, 1.4)}`, `200-3*abs(sin(6*t))*(1-${S(2.5, 2)})`, DOG('#d98f6a'), 1, { s: 1.35, flip: true }), text(825, 262, 'dog?', 'gold', 26, 'c', 1.5),
            text(480, 345, 'nearly right: wrong in at most a share $\\varepsilon$', 'gold', 23, 'c', 5), text(480, 395, 'nearly always: fails with chance at most $\\delta$', 'blue', 23, 'c', 5.5), text(480, 462, 'how many examples, $m$?', 'ink', 26, 'c', 6) ] },
        { k: 'def', term: 'Probably approximately correct', text: 'From $m$ random examples the learner makes a rule. With chance at least $1-\\delta$, the rule is wrong in at most a share $\\varepsilon$ of new cases from the same source.',
          n: 'Probably approximately correct. Epsilon is how wrong the rule may be. Delta is how often the learning itself may fail. And mind three small words: the same source.' },
        { k: 'draw', h: 'Bad rules die out',
          n: "Make every rule you are ready to believe a dot. Green ones are good. Rose ones are bad: wrong in one case out of ten. Now show examples, one after another, and cross out each rule that fails. A bad rule survives each one with chance nine tenths. After thirty, about four in a hundred are left. After sixty, two in a thousand. But start with more rules, and more of them get lucky. It's a race: rules against examples.",
          items: [
            ...RULE.map((q, i) => (q.good ? circle(q.x, q.y, 9, 'green', 'green', 1, { w: 1, dur: .3 }) : circle(q.x, q.y, `8.5*(1-${S((q.life / 4).toFixed(2), 10)})`, 'rose', 'rose', 3, { w: 1, dur: .1 }))), ...RULE.filter(q => !q.good).map(q => circle(q.x, q.y, 8.5, 'rose', 'rose', .004 * (q.x + q.y) / 4, { w: 1, dur: .3, until: 3 })),
            text(272, 500, 'every rule you would believe', 'dim', 19, 'c', .5),
            { t: 'graph', x: 590, y: 150, w: 310, h: 270, xr: [0, 62], yr: [0, 1.05], fns: [{ f: '0.9^x', col: 'rose' }], xt: [[30, '30'], [60, '60']], yt: [[.5, '50%'], [1, '100%']], trace: { x: '(4*t-abs(4*t-60)+60)/2' }, at: 3, dur: .6 },
            text(745, 460, 'examples', 'dim', 19, 'c', 3), text(620, 128, 'bad rules left', 'rose', 19, 'l', 3), text(742, 375, '$4.2\\%$', 'rose', 21, 'l', 5), text(890, 385, '$0.2\\%$', 'rose', 21, 'c', 6), text(745, 505, '$(1-\\varepsilon)^m$', 'gold', 25, 'c', 7) ] },
        { k: 'eq', h: 'The price of a rule', lines: ['(1-\\varepsilon)^m\\le e^{-\\varepsilon m}', '|H|\\,e^{-\\varepsilon m}\\le\\delta', 'm\\ge\\frac1\\varepsilon\\Big(\\ln|H|+\\ln\\frac1\\delta\\Big)'], box: 2, note: '$|H|$: the number of rules you started with.', at: [0, 1, 3],
          n: "One bad rule survives m examples with chance at most e to the minus epsilon m. With H rules, the chance that some bad one survives is at most H times that. Make it smaller than delta. Solve for m. The number of rules comes in only through its logarithm." },
        { k: 'calc', h: 'A million rules', q: 'A learner picks from a million rules. Its rule should be wrong in at most $5\\%$ of new cases, and learning may fail in $1\\%$ of tries. How many examples are enough? And for a thousand million times as many rules?', qn: 'A learner picks from a million rules. Allow five percent error, and one percent risk that the learning fails. How many examples are enough? And for a thousand million times as many rules?',
          fig: [ { t: 'chart', x: 600, y: 150, w: 300, h: 270, vals: [369, 783], labels: ['10⁶ rules', '10¹⁵ rules'], cols: ['gold', 'blue'], max: 850, px: 19, step: 2 }, text(750, 120, 'examples needed', 'dim', 19, 'c', null, { step: 2 }), text(762, 475, '$|H|=10^6,\\ \\varepsilon=0.05,\\ \\delta=0.01$', 'gold', 18, 'c') ],
          steps: [
            { s: '$\\ln 10^6 = 13.82$, $\\;\\ln 100 = 4.61$', why: '$|H|=10^6$, $\\;1/\\delta = 100$', n: 'The logarithm of a million is thirteen point eight. For one over delta, a hundred, it is four point six.' },
            { s: '$m\\ge\\dfrac{1}{0.05}(18.42) = 368.4$: take $369$', why: 'round up', n: 'Add, and multiply by twenty. Rounded up, three hundred and sixty nine examples.' },
            { s: '$10^{15}$ rules: $20\\,(34.54+4.61) = 782.9$: $783$', why: 'only $414$ more', n: 'Now the thousand million times as many. Seven hundred and eighty three. Only four hundred and fourteen more!' },
            { s: '$\\ln|H|$ is the length of a rule, written out', why: 'short rules are few, so a lucky one is a miracle', n: 'The logarithm is the length of a rule, written down. So trust short explanations more, since there are few of them. That one fits by luck is a miracle. Some long one always fits.' } ] },
        { k: 'q', q: 'You allow $5\\%$ error, as before, and double the number of rules. How many more examples are enough?', qn: 'You allow five percent error, as before, and double the number of rules. How many more examples are enough?',
          o: ['None', 'About 14', 'About 20', 'Twice as many'], c: 1, a: '$\\dfrac{1}{0.05}\\ln 2 = 13.9$: about 14',
          w: ['Doubling adds $\\ln2 = 0.69$ inside the bracket', '20 takes $\\log_2 2 = 1$ in place of $\\ln 2$', 'Twice as many would mean $|H|$ itself, not its logarithm'],
          an: "About fourteen. Doubling adds the logarithm of two, zero point six nine, times twenty. Twenty itself comes from the wrong logarithm. Twice as many forgets it altogether." } ] },

      { t: 'How rich is your imagination?', sub: 'Shattering points', s: [
        { k: 'draw', h: 'Infinitely many rules, and still fine',
          n: "Between which temperatures does a seed sprout? Every interval is a rule, so there are infinitely many, and our sum breaks. Yet this can be learnt. So count differently. Put down two points, and move the interval about. Both, only the left, only the right, neither: you get every pattern. We say it shatters two points. Now three. Ask for yes, no, yes. Impossible, as the middle one is always in. So the V C dimension of intervals is two.",
          items: [
            arrow(120, 215, 850, 215, 'dim', 0, { w: 2.4 }), text(870, 215, '°C', 'dim', 20, 'l', 0), line('330+95*sin(1.1*t)', 215, '630+95*sin(1.9*t+1.2)', 215, 'blue', 4, { w: 20, dur: .3 }),
circle(350, 215, 17, 'rose', 'rose', 4, { dur: .3 }), circle(620, 215, 17, 'rose', 'rose', 4, { dur: .3 }), circle(350, 215, '18.5*(0.5+0.5*sign(20-95*sin(1.1*t)))', 'green', 'green', 4, { w: 1, dur: .1 }), circle(620, 215, '18.5*(0.5+0.5*sign(10+95*sin(1.9*t+1.2)))', 'green', 'green', 4, { w: 1, dur: .1 }),
            text(485, 265, 'any pattern of yes and no', 'green', 21, 'c', 5), text(485, 130, '2 points: shattered', 'green', 22, 'c', 6),
            arrow(120, 410, 850, 410, 'dim', 7, { w: 2.4 }), line(290, 410, 680, 410, 'blue', 9, { w: 20 }), ...[[310, 'green', 'yes'], [485, 'rose', 'no'], [660, 'green', 'yes']].flatMap(([x, c, s]) => [circle(x, 410, 17, c, c, 8), text(x, 455, s, c, 21, 'c', 8)]), text(485, 355, '3 points: the middle one is always in', 'rose', 22, 'c', 9), text(485, 505, 'VC dimension $d=2$', 'gold', 25, 'c', 10) ] },
        { k: 'draw', h: 'A straight line has three',
          n: "Now cut the plane with a straight line. One side is yes, the other no. Three points in a triangle. Turn the line, slide it, and watch the colours. All eight patterns come up. And four points? Make one diagonal yes and the other no. No line can do it. If one lies inside the other three, make only that one yes, and you fail again. So lines have dimension three. That number, d, is the true size of a class.",
          items: [
            line(LX(0, '-'), LY('+'), LX(0, '+'), LY('-'), 'blue', 1, { w: 4, dur: .3 }), ...[[245, 205], [150, 375], [340, 375]].flatMap(([x, y]) => [circle(x, y, 18, 'rose', 'rose', 2, { dur: .2 }), circle(x, y, `20*(0.5+0.5*${side(x, y)})`, 'green', 'green', 1, { w: 1, dur: .1 })]), text(265, 508, '3 points: all 8 patterns', 'green', 21, 'c', 4),
            line(620, 190, 850, 390, 'green', 6, { dash: [8, 8] }), line(850, 190, 620, 390, 'rose', 6, { dash: [8, 8] }), ...[[620, 190, 'green'], [850, 390, 'green'], [850, 190, 'rose'], [620, 390, 'rose']].map(([x, y, c]) => circle(x, y, 18, c, c, 6)), text(735, 440, '4 points: no line', 'rose', 21, 'c', 7), text(735, 505, 'lines: $d=3$', 'gold', 26, 'c', 9) ] },
        { k: 'draw', h: 'Poor classes stay poor',
          n: "Why does d matter so much? Ten points have one thousand and twenty four patterns of yes and no. Lines can make at most a hundred and seventy six of them. Up to d, the patterns double with every point. Beyond it, they grow only like m to the d. So the logarithm stays small, and the examples win the race. But some classes have no limit. One wave, with a single knob to turn, can fit anything.",
          items: [
            { t: 'graph', x: 110, y: 140, w: 470, h: 310, xr: [0, 10.3], yr: [0, 1080], fns: [{ f: '2^x', col: 'rose' }, { f: '1+x+x*(x-1)/2+x*(x-1)*(x-2)/6', col: 'green', w: 4 }], xt: [[3, '3'], [5, '5'], [10, '10']], yt: [[500, '500'], [1000, '1000']], trace: { f: 1, x: '5+5*sin(0.7*t)' }, at: 1, dur: 2 },
            text(360, 492, 'points, $m$', 'dim', 19, 'c', 1), text(124, 122, 'patterns', 'dim', 19, 'l', 1), text(606, 165, 'all: $2^{10}=1024$', 'rose', 21, 'l', 1), text(606, 398, 'lines: at most $176$', 'green', 21, 'l', 2), text(606, 250, 'beyond $d$: only like $m^d$', 'gold', 22, 'l', 4), text(606, 298, 'so $d\\ln m$, not $m\\ln 2$', 'gold', 22, 'l', 5) ] },
        { k: 'q', q: 'Rules: upright rectangles, inside is yes. How many points can they shatter, at most?', qn: 'The rules are upright rectangles: inside is yes, outside is no. What is the largest number of points they can shatter?',
          o: ['$2$', '$3$', '$4$', 'no limit'], c: 2, a: '$d=4$: four points in a cross',
          fig: [[750, 205], [660, 300], [840, 300], [750, 395], [765, 290]].map(([x, y]) => circle(x, y, 13, 'gold', 'gold')).concat([rect(640, 185, 220, 230, 'dim', null, null, { dash: [8, 7] })]),
          w: ['A cross: each side of the rectangle can leave out its own point', 'Of five, take the leftmost, rightmost, top and bottom ones: the fifth is always inside', 'Infinitely many rules do not mean no limit'],
          an: "Four. Put them in a cross, and each side of the rectangle can move in and leave out its own point. With five, a box round the outermost four always holds the fifth." },
        { k: 'draw', h: 'No belief, no learning',
          n: "So why not believe everything possible? Take a world where a coin decides each case. You have seen half of the answers. How good are you on the rest? Half right, whatever you do. So every learner must believe something beforehand: that near things are alike, or that a cat stays a cat when it moves. The art is to have good prejudices, and to know them.",
          items: [
            cells(70, 140, 33, blank(8, 12), 1, { dur: 1.4, cols: Array.from({ length: 8 }, () => Array.from({ length: 12 }, () => (rnd() < .5 ? 'green' : 'rose'))) }), text(268, 435, 'seen: half', 'dim', 21, 'c', 2), rect(64, 134, 408, 276, 'gold', null, 2, { lw: 3 }),
            cells(500, 140, 33, Array.from({ length: 8 }, () => Array(12).fill('?')), 1, { dur: 1.4, px: 17 }), text(698, 435, 'unseen: half of these wrong', 'rose', 21, 'c', 4),
            art(`500+33*(floor(3*t)-12*floor(3*t/12))`, `140+33*(floor(t/4)-8*floor(t/32))`, [{ d: 'M0 0H33V33H0Z', col: 'gold', w: 4.5 }], 3), text(480, 492, 'to learn, you must assume something', 'gold', 25, 'c', 5) ] } ] },

      { t: 'Put to the test', sub: 'An exam question, and the thread', s: [
        { k: 'tip', more: true, h: 'The riddle of the large networks', p: 'In 2017 a team gave $50\\,000$ pictures random labels. A large network learnt them all by heart. So its class is too rich for our sum to promise anything. Yet with true labels it recognises new pictures. Why? Still open.',
          n: "An open question. In 2017 a team gave fifty thousand pictures random labels, and a large network learnt them all by heart. For a class that rich, our sum promises nothing. Yet with true labels, it recognises new pictures. Nobody fully knows why." },
        { k: 'tip', h: 'Three things to check', p: 'How many examples? How rich is the class? Do the new cases come from the same source? The third is the one people forget.',
          n: 'In an exam, check three things. How many examples? How rich a class? The same source? People forget the third.' },
        { k: 'xq', ctx: 'A program for skin spots chooses one of $2^{20}$ rules. The rule it found fits every picture it learnt from, all from one hospital in Sweden.', ctxn: 'A program for skin spots chooses one of two to the twenty rules. The rule it found fits every picture it learnt from, all from one hospital in Sweden.',
          parts: [
            { q: 'How many pictures are enough for $\\varepsilon=1\\%$ and $\\delta=1\\%$?', m: 3, a: ['M1 $m\\ge\\frac1\\varepsilon\\big(\\ln|H|+\\ln\\frac1\\delta\\big)$', 'M1 $100\\,(13.86+4.61)$', 'A1 $1847$ pictures'], w: '$\\ln2^{20}=20\\ln2=13.86$', qn: 'How many pictures are enough for one percent error, and one percent risk?', an: 'Thirteen point eight six plus four point six one, times a hundred. One thousand eight hundred and forty seven.' },
            { q: 'The hospital writes: “At least 99% right, for certain.” Correct the sentence.', m: 2, a: ['B1 Not certain: the learning itself fails in up to 1% of cases ($\\delta$)', 'B1 It holds for new pictures from the same source'], qn: 'The hospital writes: at least ninety nine percent right, for certain. Correct the sentence.', an: 'Not certain: the learning itself may have failed. And only for pictures from the same source.' },
            { q: 'A clinic in Kuala Lumpur wants to use it. What do you say?', m: 2, a: ['B1 Other skin, other cameras: another source, so no promise holds', 'B1 Test it first on pictures from there that it has never seen'], an: 'Other skin and other cameras are another source, so the promise is gone. Test it first, on new pictures from there.' } ] },
        { k: 'sum', p: ['A talk cuts the table into rectangles, one answer each', 'Pairs that may not share a talk: $k$ of them need $\\log_2k$ bits', 'Coins: $20$ bits instead of $n$, but not for every question', 'Little talk, little memory, small chips: one argument', '$m\\ge\\frac1\\varepsilon\\big(\\ln|H|+\\ln\\frac1\\delta\\big)$, or the VC dimension $d$', 'And only for new cases from the same source'], at: [0, 1, 2, 3, 4, 5],
          n: "So: a talk cuts the table into rectangles. Pairs that can't share a talk tell you how much must be said. Coins make some questions almost free. The same argument limits memory and chips. To learn, you pay with examples, by the logarithm of what you're ready to believe. And tomorrow must come from the same source as yesterday." } ] },
    ],
  });
})();
