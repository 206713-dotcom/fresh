// Probability, topic 2: Random numbers. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the values of a random number gold, its chances lime, the mean and the thing asked for rose, a second variable blue, the answer lime.
(function () {
  const PI = Math.PI;
  // a smooth 0 to 1 between a and a + d seconds
  const go = (a, d) => { const u = `((t-${a})/${d})`, s = `((abs(${u})-abs(${u}-1)+1)/2)`; return `(${s}^2*(3-2*${s}))`; };
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.4 }, o);
  const ring = n => Array.from({ length: n }, (_, i) => i);

  // six people, six hats, and the order the hats come back in: only the fourth person gets their own
  const HC = ['gold', 'blue', 'rose', 'green', 'violet', 'ink'], px = i => 150 + 132 * i, HY = 398, BACK = [2, 0, 1, 3, 5, 4];
  const HAT = 'M-29 2 Q0 12 29 2 Q24 -5 16 -6 L13 -27 Q0 -34 -13 -27 L-16 -6 Q-24 -5 -29 2Z';
  const hat = (i, x, y, o) => Object.assign({ t: 'art', x, y, dur: 0.01, paths: [{ d: HAT, fill: HC[i], col: '#0a1914', w: 1.5 }] }, o);
  const toBox = i => hat(i, `${px(i)}+(480-${px(i)})*${go(0.12 * i, 0.9)}`, `${HY}+(205-${HY})*${go(0.12 * i, 0.9)}-70*sin(3.1416*${go(0.12 * i, 0.9)})`, { at: 1, until: 3 });
  const fromBox = i => { const j = BACK.indexOf(i); return hat(i, `480+(${px(j)}-480)*${go(0.12 * j, 1)}`, `205+(${HY}-205)*${go(0.12 * j, 1)}`, { at: 3 }); };

  // the ruler with its weights: nothing half the time, then 1, 2, and now and then 7
  const V = [[0, 0.5], [1, 0.25], [2, 0.15], [7, 0.1]], rx = v => 100 + 110 * v, RY = 370, MID = rx(3.5), BAL = rx(1.25);
  const ruler = (p, a, o) => [
    Object.assign({ t: 'line', x1: `${p}+(70-${p})*cos(${a}*0.0174533)`, y1: `${RY}+(70-${p})*sin(${a}*0.0174533)`, x2: `${p}+(900-${p})*cos(${a}*0.0174533)`, y2: `${RY}+(900-${p})*sin(${a}*0.0174533)`, col: 'ink', w: 6, dur: 0.01 }, o),
    ...V.map(([v, q]) => Object.assign({ t: 'art', x: `${p}+(${rx(v)}-${p})*cos(${a}*0.0174533)`, y: `${RY - 4}+(${rx(v)}-${p})*sin(${a}*0.0174533)`, rot: a, dur: 0.01, paths: [{ d: `M-34 0 L-34 ${-380 * q} L34 ${-380 * q} L34 0Z`, fill: 'rgba(232,189,98,.75)', col: 'gold2', w: 2 }] }, o))];
  const prop = (p, o) => Object.assign({ t: 'art', x: p, y: RY + 5, dur: 0.01, paths: [{ d: 'M0 0 L26 46 L-26 46Z', fill: 'rose', col: 'rose' }] }, o);
  const chances = o => V.map(([v, q], i) => say(rx(v), RY - 24 - 380 * q, ['$\\frac12$', '$\\frac14$', '$0.15$', '$0.1$'][i], Object.assign({ al: 'c', col: 'lime', px: 22 }, o)));

  // three people, all six ways the hats can come back
  const ORD = ['1 2 3', '1 3 2', '2 1 3', '2 3 1', '3 1 2', '3 2 1'], HIT = [0, 1, 2].map(r => ORD.map(o => +(+o.split(' ')[r] === r + 1)));

  // a roulette wheel: 37 slots, one of them yours
  const WH = (() => { const p = (r, a) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; return { one: `M${p(85, 0)} L${p(140, 0)} L${p(140, 2 * PI / 37)} L${p(85, 2 * PI / 37)}Z`, rest: ring(37).map(i => `M${p(85, i * 2 * PI / 37)} L${p(140, i * 2 * PI / 37)}`).join(' ') + `M140 0 A140 140 0 1 1 -140 0 A140 140 0 1 1 140 0 M85 0 A85 85 0 1 1 -85 0 A85 85 0 1 1 85 0` }; })();

  // thirty people in a ring, and a line for every pair
  const P30 = ring(30).map(i => [750 + 155 * Math.cos(i / 30 * 2 * PI), 290 + 155 * Math.sin(i / 30 * 2 * PI)]);
  const PAIRS = ring(30).flatMap(i => ring(i).map(j => `M${P30[i].map(v => v.toFixed(1)).join(' ')} L${P30[j].map(v => v.toFixed(1)).join(' ')}`)).join(' ');

  // two spreads as two arrows, 4 and 3 long, with a hinge between them; what you get is the distance from start to end
  const U = 62, HX = 130, HYY = 345, hinge = (phi, o) => { const q = Object.assign({ dur: 0.01 }, o), ex = `${HX + 4 * U}+${3 * U}*cos(${phi})`, ey = `${HYY}-${3 * U}*sin(${phi})`; return [
    Object.assign({ t: 'arrow', x1: HX, y1: HYY, x2: ex, y2: ey, col: 'rose', w: 4.5 }, q), Object.assign({ t: 'arrow', x1: HX + 4 * U, y1: HYY, x2: ex, y2: ey, col: 'blue', w: 4.5 }, q), Object.assign({ t: 'line', x1: HX, y1: 445, x2: `${HX}+${U}*sqrt(25+24*cos(${phi}))`, y2: 445, col: 'rose', w: 11 }, q)]; };

  const binom = (n, p) => { const r = []; let c = 1; for (let k = 0; k <= n; k++) { r.push(c * p ** k * (1 - p) ** (n - k)); c = c * (n - k) / (k + 1); } return r; };
  const pois = (m, n) => { const r = [Math.exp(-m)]; for (let k = 1; k <= n; k++) r.push(r[k - 1] * m / k); return r; };
  const geo = ring(15).map(i => (5 / 6) ** i / 6), late = geo.map((v, i) => i < 4 ? 0 : v), fresh = late.map(v => v / (5 / 6) ** 4);

  // an hour, cut into pieces; three calls come when they like
  const SX = 110, SW = 740, CALLS = [0.13, 0.17, 0.62];
  const strip = (y, n, at, lab) => [{ t: 'art', x: SX, y, at, dur: 1.4, paths: [{ d: `M0 0 L${SW} 0 L${SW} 46 L0 46Z ` + ring(n).map(i => `M${(i * SW / n).toFixed(1)} 0 L${(i * SW / n).toFixed(1)} 46`).join(' '), col: n > 50 ? 'rgba(228,238,178,.42)' : 'dim', w: n > 50 ? 1 : 2, len: n > 50 ? 60 : 900 }] },
    ...[...new Set(CALLS.map(c => Math.floor(c * n)))].map((c, i) => ({ t: 'rect', x: SX + c * SW / n, y, w: SW / n, h: 46, fill: n === 10 && i === 0 ? 'rgba(246,165,138,.75)' : 'rgba(232,189,98,.8)', col: n === 10 && i === 0 ? 'rose' : 'gold', lw: 1, at: at + 0.6 })), say(SX + SW, y - 20, lab, { at, px: 20, al: 'r' })];

  BVL.add('prob-t2', {
    title: 'Random numbers',
    intro: 'One number for something you cannot predict, one number for how far off it will be, and the three distributions that answer how many and how long. It all starts with six people who get their hats mixed up.',
    chapters: [
      { t: 'Whose hat is this?', sub: 'An average that does not care how many', s: [
        { k: 'draw', h: 'Everyone takes a hat, blind',
          n: "Six people, six hats. They all go into a box. Somebody gives it a good shake. Then everyone takes one out, blind. This time, one person has the right hat. Here are ten more goes. Now ten goes with six hundred people. You'd expect a hundred times as many. It didn't happen. The true average is one. For six people, or six million.",
          items: [
            ...ring(6).map(i => ({ t: 'person', x: px(i), y: 430, s: 1.1, col: HC[i], at: 0 })), ...ring(6).map(i => hat(i, px(i), HY, { at: 0, until: 1 })),
            ...ring(6).map(toBox), ...ring(6).map(fromBox),
            { t: 'art', x: '480+5*sin(22*t)*exp(-1.1*t)', y: 185, at: 2, until: 5, dur: 0.01, paths: [{ d: 'M-85 -35 L-70 62 L70 62 L85 -35Z', fill: '#1c4a3c', col: 'lime', w: 3 }] }, { t: 'art', x: 480, y: 185, at: 0.5, until: 2, dur: 0.6, paths: [{ d: 'M-85 -35 L-70 62 L70 62 L85 -35Z', fill: '#1c4a3c', col: 'lime', w: 3 }] },
            { t: 'rect', x: px(3) - 56, y: 350, w: 112, h: 155, col: 'lime', at: 4, until: 6 }, say(px(3), 524, 'right hat', { al: 'c', col: 'lime', at: 4, until: 6 }),
            say(270, 150, '6 people', { al: 'r', at: 5 }), { t: 'cells', x: 290, y: 126, cell: 48, rows: [[1, 3, 1, 3, 0, 0, 0, 0, 0, 0]], px: 24, at: 5, dur: 1.6 }, say(790, 150, 'average $0.8$', { col: 'rose', at: 5.7 }),
            say(270, 220, '600 people', { al: 'r', at: 6 }), { t: 'cells', x: 290, y: 196, cell: 48, rows: [[2, 1, 0, 1, 1, 1, 5, 2, 0, 0]], px: 24, at: 6, dur: 1.6 }, say(790, 220, 'average $1.3$', { col: 'rose', at: 6.7 }),
            say(480, 302, 'true average: exactly $1$', { al: 'c', px: 28, col: 'lime', at: 9 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3],
          p: ['See why that average is exactly 1', 'Say how far off a typical result is', 'Tell binomial, geometric and Poisson apart', 'Decide if an airline should sell more tickets than seats'],
          n: "You'll see why, with no hard sum at all. Then, how far from average things usually land. Then three famous patterns. And last, an airline selling seats it hasn't got." },
      ] },

      { t: 'The balance point', sub: 'Expected value', s: [
        { k: 'draw', h: 'A game on a ruler',
          n: "Here's a game. Half the time you win nothing, a quarter of the time one pound, sometimes two, and one time in ten, seven. Put each chance on a ruler, as a weight at the amount you win. Prop it in the middle, and it tips. Now slide the prop along, until it balances. That's at one point two five. A small weight, a long way out, has pulled it over. That balance point is the expected value.",
          items: [
            ...ruler('480', '0', { at: 1, until: 2 }), ...chances({ at: 1, until: 2 }), ...[0, 1, 2, 7].map(v => say(rx(v), 446, `£${v}`, { al: 'c', col: 'gold2', px: 22, at: 0 })),
            prop(String(MID), { at: 2, until: 3 }), ...ruler(String(MID), `(-7*${go(0.5, 1)})`, { at: 2, until: 3 }),
            prop(`(${MID}+${BAL - MID}*${go(0.3, 2.2)})`, { at: 3 }), ...ruler(`(${MID}+${BAL - MID}*${go(0.3, 2.2)})`, `(-7+7*${go(0.3, 2.2)})`, { at: 3 }), ...chances({ at: 4 }),
            say(BAL, 492, 'balances at $1.25$', { al: 'c', px: 24, col: 'rose', at: 4 }), { t: 'brace', x1: BAL, y1: 226, x2: rx(7), y2: 226, col: 'gold2', at: 5 }, say(590, 198, 'a small weight on a long arm', { al: 'c', px: 22, col: 'gold2', at: 5 }) ] },
        { k: 'eq', h: 'Expected value', at: [0, 1, 2],
          lines: ['E(X)=\\sum_x x\\,P(X=x)', 'E(X)=0\\cdot\\tfrac12+1\\cdot\\tfrac14+2\\cdot0.15+7\\cdot0.1=1.25', '\\text{pay £1.50 to play: } 1.25-1.50=-0.25'], box: 0,
          note: '$X$, a **random variable**: a number that depends on chance.',
          n: "In symbols: take each value, multiply by its chance, and add. Here that's one point two five. Pay one pound fifty to play, and you lose twenty five pence a go, on average. And you never actually win one pound twenty five. The word expected is a bit of a fib." },
        { k: 'q', q: 'A roulette wheel has 37 numbers. You bet £1 on one of them. If it comes up you are handed £36, otherwise nothing. Your expected gain is',
          qn: "A roulette wheel has thirty seven numbers. You bet one pound on one of them. If it comes up you're handed thirty six pounds, otherwise nothing. What's your expected gain?",
          o: ['£0', '$-$£0.027', '$-$£0.97', '$+$£0.97'], c: 1, a: '$\\frac{36}{37}-1=-\\frac1{37}\\approx-$£$0.027$',
          fig: [{ t: 'art', x: 750, y: 290, rot: '38*t', dur: 1.2, paths: [{ d: WH.one, fill: 'gold', col: 'gold' }, { d: WH.rest, col: 'dim', w: 1.6 }] }, { t: 'mover', x: '750+115*cos(-1.5*t)', y: '290+115*sin(-1.5*t)', r: 8, col: 'ink' }, say(750, 290, '37', { al: 'c', px: 34, col: 'dim' })],
          w: ['You pay £1 for something worth $36\\times\\frac1{37}$', 'D forgot to pay the £1; C paid out £1, not £36', 'A would need £37 back'],
          an: "You lose about two point seven pence. Thirty six pounds, one time in thirty seven, is worth ninety seven pence, and you paid a pound for it. Plus ninety seven forgets the stake. No clever system helps: add up losing bets, and you lose more." },
        { k: 'tip', more: true, h: 'A game worth everything, and nothing', p: 'Toss until the first head. On toss $n$ you win £$2^n$: $\\;\\frac12\\cdot2+\\frac14\\cdot4+\\frac18\\cdot8+\\cdots=1+1+1+\\cdots=\\infty$. But if the bank owns only £$2^{20}$, about a million, the game is worth £21.',
          n: "Toss a coin until the first head, and let the prize double with every toss. The expected win is one plus one plus one, for ever. But if the bank only owns a million pounds, the game is worth twenty one. An average can rest on things that never happen." },
      ] },

      { t: 'Averages always add', sub: 'The trick that solves the hats', s: [
        { k: 'draw', h: 'Add the table the other way',
          n: "Back to the hats, with three people. There are six ways the hats can come back. Put a one wherever somebody gets their own. Add down the columns, and you get how many were right: three, one, one, nought, nought, one. Messy. So add along the rows instead. Each person is right two times in six. That's a third. Three people, three thirds. One.",
          items: [
            say(240, 150, 'who gets which hat', { al: 'r', col: 'dim', px: 18, at: 1 }), ...ORD.map((o, j) => say(287 + 74 * j, 150, o, { al: 'c', col: 'gold2', at: 1 + j * 0.12 })),
            { t: 'cells', x: 250, y: 172, cell: 74, rows: HIT.map(r => r.map(() => '')), at: 1, dur: 1.2 }, { t: 'cells', x: 250, y: 172, cell: 74, rows: HIT.map(r => r.map(v => v || '')), cols: HIT.map(r => r.map(v => v ? 'gold' : 0)), at: 2, dur: 1.4, px: 30, marks: [...ring(6).map(j => ({ r: 0, c: j, rs: 3, col: 'blue', at: 3 + 0.13 * j, off: 3.13 + 0.13 * j })), ...ring(3).map(r => ({ r, c: 0, cs: 6, col: 'rose', at: 5 + 0.5 * r, off: 5.5 + 0.5 * r }))] },
            ...ring(3).map(r => say(236, 209 + 74 * r, `person ${r + 1}`, { al: 'r', at: 1 })), ...ring(6).map(j => say(287 + 74 * j, 418, String(HIT[0][j] + HIT[1][j] + HIT[2][j]), { al: 'c', px: 26, col: 'blue', at: 3.05 + 0.13 * j })), say(236, 418, 'right', { al: 'r', col: 'blue', at: 3 }),
            ...ring(3).map(r => say(712, 209 + 74 * r, '$\\frac26=\\frac13$', { px: 24, col: 'rose', at: 5.3 + 0.5 * r })),
            say(480, 488, 'average $=\\frac13+\\frac13+\\frac13=1$', { al: 'c', px: 28, col: 'lime', at: 7 }) ] },
        { k: 'eq', h: 'Linearity, and a switch', at: [0, 2, 4],
          lines: ['E(X+Y)=E(X)+E(Y)\\quad\\text{always}', 'I=1\\text{ if it happens, }0\\text{ if not}\\;\\Rightarrow\\;E(I)=P(\\text{it happens})', 'E(\\text{right hats})=n\\times\\frac1n=1'], box: 0,
          note: 'The switch $I$ is called an **indicator**.',
          n: "That works for anything: the average of a sum is the sum of the averages. The hats depend on each other, and it does not matter. So to count something, give each thing a switch: one if it happens, nought if not. Its average is just its chance. n people, each with one chance in n. Always one." },
        { k: 'calc', h: 'Shared birthdays', q: 'There are 30 people in a class. How many **pairs** share a birthday, on average? (365 days, all equally likely)',
          qn: 'There are thirty people in a class. On average, how many pairs share a birthday?',
          fig: [...P30.map(p => ({ t: 'circle', x: p[0], y: p[1], r: 5, fill: 'gold', col: 'gold' })), { t: 'art', x: 0, y: 0, step: 1, dur: 2, paths: [{ d: PAIRS, col: 'rgba(140,200,255,.3)', w: 1, len: 320 }] }, seg(...P30[3], ...P30[17], 'rose', { w: 4, step: 0 }), say(750, 478, '435 pairs', { al: 'c', col: 'blue', step: 1 })],
          steps: [
            { s: 'One pair: $P(\\text{same day})=\\dfrac1{365}$', why: 'whatever day the first has, the second must match', n: "Give each pair a switch. Whatever day the first person has, the second matches it one time in three hundred and sixty five." },
            { s: 'Pairs: $\\dbinom{30}2=\\dfrac{30\\times29}2=435$', why: 'each of 30 meets 29, and every pair is counted twice', n: 'How many pairs? Thirty times twenty nine, over two. Four hundred and thirty five.' },
            { s: '$E=435\\times\\dfrac1{365}\\approx1.19$', why: 'averages add, independent or not', n: "Add the averages. About one point two pairs. The pairs depend on each other, and we didn't have to care." } ] },
      ] },

      { t: 'How far off?', sub: 'Variance and standard deviation', s: [
        { k: 'draw', h: 'Two buses',
          n: "Two buses, both ten minutes away on average. The first comes after nine, ten or eleven. The second comes after six, or after fourteen. Same average, worse morning. So take the distance from the mean. Square it, or the pluses and minuses cancel. Then average. That's the variance. Its square root, the standard deviation, is back in minutes: four, for the second bus.",
          items: [
            { t: 'hist', cx: 480, cy: 265, w: 700, hh: 250, x0: 6, max: 0.58, lx: -225, mlab: 'mean 10', mean: { at: 0.4 }, seq: [{ p: [0, 0, 0, 0.25, 0.5, 0.25, 0, 0, 0], lab: 'first bus' }, { p: [0.5, 0, 0, 0, 0, 0, 0, 0, 0.5], lab: 'second bus', at: 2 }], at: 0 }, say(480, 434, 'minutes', { al: 'c', col: 'dim', px: 18, at: 0 }),
            { t: 'brace', x1: 170, y1: 340, x2: 476, y2: 340, col: 'rose', at: 4 }, say(325, 318, '$4$ away', { al: 'c', col: 'rose', at: 4 }), { t: 'brace', x1: 484, y1: 340, x2: 790, y2: 340, col: 'rose', at: 4.3 }, say(640, 318, '$4$ away', { al: 'c', col: 'rose', at: 4.3 }),
            say(270, 468, '$\\operatorname{Var}(X)=E\\big((X-\\mu)^2\\big)$', { al: 'c', px: 24, at: 6 }), say(270, 515, '$\\sigma=\\sqrt{\\operatorname{Var}(X)}$', { al: 'c', px: 24, at: 8 }), say(690, 468, 'first bus: $\\sigma=0.71$', { al: 'c', px: 22, col: 'dim', at: 8 }), say(690, 515, 'second bus: $\\sigma=4$', { al: 'c', px: 24, col: 'lime', at: 8.5 }) ] },
        { k: 'eq', h: 'The quick way, on one die', at: [0, 1, 2, 3],
          lines: ['\\operatorname{Var}(X)=E(X^2)-\\mu^2', 'E(X^2)=\\tfrac16(1+4+9+16+25+36)=\\tfrac{91}6', '\\operatorname{Var}(X)=\\tfrac{91}6-3.5^2=\\tfrac{35}{12}\\approx2.92', '\\sigma\\approx1.71'], box: 0,
          note: 'Stretch: $\\operatorname{Var}(aX+b)=a^2\\operatorname{Var}(X)$. Moving changes nothing.',
          n: "Multiply out, and there's a short cut: the mean of the squares, minus the square of the mean. For a die, the squares average ninety one sixths. Take away three and a half squared, and about two point nine is left. So a throw is typically one point seven from the middle. Double every face, and the variance goes up four times." },
        { k: 'draw', h: 'Spreads add like arrows',
          n: "Now add two random numbers. One has spread four, the other three. What's the spread of the sum? Draw them as arrows, one after the other. If they're independent, put them at a right angle. The sum is five, not seven. Now let them always move together, and the hinge opens flat: seven. Let them always fight, and it folds shut: one. Independent is the right angle, in between.",
          items: [
            { t: 'arrow', x1: HX, y1: HYY, x2: HX + 4 * U, y2: HYY, col: 'gold', w: 4.5, at: 1 }, say(HX + 2 * U, HYY + 26, '$4$', { al: 'c', px: 24, col: 'gold', at: 1 }), say(690, 150, '$\\sigma(X)=4$', { px: 24, col: 'gold', at: 1 }), { t: 'arrow', x1: HX + 4 * U, y1: HYY, x2: HX + 4 * U, y2: HYY - 3 * U, col: 'blue', w: 4.5, at: 1.5, until: 4 }, say(690, 192, '$\\sigma(Y)=3$', { px: 24, col: 'blue', at: 1.5 }),
            say(690, 234, '$\\sigma(X+Y)=$ ?', { px: 24, col: 'rose', at: 2 }), { t: 'path', pts: [[HX + 4 * U - 22, HYY], [HX + 4 * U - 22, HYY - 22], [HX + 4 * U, HYY - 22]], col: 'lime', at: 4, until: 6 },
            ...hinge('1.5708', { at: 4.6, until: 6 }), ...hinge(`(1.5708*(1-${go(0.4, 1.4)}))`, { at: 6, until: 7 }), ...hinge(`(3.1416*${go(0.3, 1.7)})`, { at: 7, until: 8 }), ...hinge(`(3.1416-1.5708*${go(0.3, 1.4)})`, { at: 8 }),
            seg(HX, 470, HX + 8 * U, 470, 'dim', { at: 4 }), ...[0, 1, 5, 7].flatMap(v => [seg(HX + v * U, 463, HX + v * U, 477, 'dim', { at: 4 }), say(HX + v * U, 496, String(v), { al: 'c', col: v === 0 ? 'dim' : 'rose', at: v === 7 ? 6 : v === 1 ? 7 : 4 })]),
            say(HX, 418, 'spread of the sum', { col: 'rose', px: 18, at: 4 }), say(690, 320, 'independent: $5$', { px: 22, col: 'lime', at: 5 }), say(690, 360, 'always together: $7$', { px: 22, at: 6 }), say(690, 400, 'always against: $1$', { px: 22, at: 7 }) ] },
      ] },

      { t: 'Why averages settle', sub: 'Variances add, so errors shrink', s: [
        { k: 'eq', h: 'Pythagoras for chance', at: [0, 2, 3],
          lines: ['\\operatorname{Var}(X+Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)+2\\operatorname{Cov}(X,Y)', '\\operatorname{Cov}(X,Y)=E(XY)-E(X)\\,E(Y)\\;=0\\text{ if independent}', '\\sigma(\\text{sum of }n)=\\sigma\\sqrt n,\\qquad\\sigma(\\text{average})=\\frac{\\sigma}{\\sqrt n}'], box: 2,
          n: "So variances add, not standard deviations, plus one extra term, the covariance. That's the hinge. For independent numbers it's nought. Add up n copies, and the variance is n times as big, so the spread only grows like root n. Divide by n for the average, and it's sigma over root n. It shrinks." },
        { k: 'draw', h: 'The average of more and more dice',
          n: "Watch it happen. Five people each throw a die two hundred times, and keep a running average. At the start they're all over the place. Then they close in on three and a half. The dashed funnel is one point seven over root n. To halve your error, you need four times the work.",
          items: [
            { t: 'paths', cx: 450, cy: 300, w: 680, hh: 360, src: 'die', avg: 1, n: 200, m: 5, y: [1, 6], mu: 3.5, env: 1.7078, lines: [{ v: 3.5, lab: '3.5', col: 'lime' }], ticks: [50, 100, 150, 200], seed: 4, dur: 11, at: 0.6, go: 1 },
            say(815, 480, 'throws', { col: 'dim', al: 'l', at: 0.6 }), say(128, 110, 'average so far', { col: 'dim', at: 0.6 }), say(98, 480, '1', { al: 'r', col: 'dim', px: 18, at: 0.6 }), say(98, 124, '6', { al: 'r', col: 'dim', px: 18, at: 0.6 }), say(330, 172, '$3.5+\\dfrac{1.71}{\\sqrt n}$', { px: 22, col: 'lime', at: 4 }), say(870, 250, '$\\times4$ throws', { al: 'c', px: 22, col: 'rose', at: 5 }), say(870, 352, 'half the error', { al: 'c', px: 20, col: 'rose', at: 5 }) ] },
        { k: 'tip', warn: true, h: 'A difference is not calmer', wrong: '$\\operatorname{Var}(X-Y)=\\operatorname{Var}(X)-\\operatorname{Var}(Y)$', strikeAt: 1, p: 'For independent $X$ and $Y$ it is a **plus**: $\\operatorname{Var}(X-Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)$. Flipping the sign of $Y$ changes no distances.',
          n: "The classic slip: a minus between the variances. No, it's a plus. Take one shaky number away from another, and the answer is shakier than both. Otherwise two dice would always show the same." },
        { k: 'q', q: 'A kitchen scale has a random error with $\\sigma=6\\,$g. You weigh the flour $n$ times and take the average. For a standard deviation of $0.5\\,$g you need $n=$',
          qn: 'A kitchen scale has a random error, with standard deviation six grams. How many weighings bring the average down to half a gram?',
          o: ['$12$', '$24$', '$144$', '$36$'], c: 2, a: '$\\dfrac6{\\sqrt n}=0.5\\;\\Rightarrow\\;\\sqrt n=12\\;\\Rightarrow\\;n=144$',
          fig: [{ t: 'graph', x: 610, y: 150, w: 290, h: 280, xr: [0, 42], yr: [0, 6.6], fns: [{ f: '6/sqrt(x)', a: 0.9, col: 'rose' }], pts: [{ x: 1, y: 6 }, { x: 4, y: 3 }, { x: 16, y: 1.5 }, { x: 36, y: 1 }] }, say(620, 128, 'error of the average (g)', { col: 'dim', px: 17 }), say(900, 462, 'weighings', { al: 'r', col: 'dim', px: 17 }), ...[1, 4, 16, 36].map(v => say(610 + 290 * v / 42, 442, String(v), { al: 'c', px: 17, col: 'dim' })), ...[3, 6].map(v => say(598, 430 - 280 * v / 6.6, String(v), { al: 'r', px: 17, col: 'dim' }))],
          w: ['Twelve times smaller needs $12^2$ weighings', 'A forgot to square', 'D gets you to $1\\,$g, and the last half gram costs 108 more'],
          an: "A hundred and forty four. The error must shrink twelve times, and root n does the shrinking, so n is twelve squared. Twelve forgets to square. Buy a better scale." },
      ] },

      { t: 'How many?', sub: 'The binomial distribution', s: [
        { k: 'draw', h: 'Ten coin tosses, for a ball',
          n: "How many heads in ten tosses? Let a ball do the tossing. At every peg it goes left or right, fifty fifty. Where it lands counts how often it went right. Here come two hundred and forty balls. Only one path leads to the far edge. Two hundred and fifty two lead to the middle. So the pile makes a hill.",
          items: [
            { t: 'galton', cx: 335, cy: 312, rows: 10, n: 240, s: 40, hh: 130, gap: 0.028, dt: 0.13, seed: 3, curve: 1, at: 0.5, go: 4 }, { t: 'galton', cx: 335, cy: 312, rows: 10, n: 1, s: 40, hh: 130, dt: 0.42, seed: 9, at: 1.6, until: 4 }, ...ring(11).map(j => say(335 + (j - 5) * 40, 530, String(j), { al: 'c', px: 17, col: 'dim', at: 3 })),
            say(600, 190, 'all the way right: $1$ path', { px: 22, at: 5 }), say(600, 245, '5 right, 5 left: $\\binom{10}5=252$', { px: 22, col: 'gold2', at: 6 }), say(600, 325, 'each path: $\\left(\\frac12\\right)^{10}$', { px: 22, col: 'lime', at: 6.5 }), say(600, 410, 'middle: $\\frac{252}{1024}=0.246$', { px: 24, col: 'lime', at: 7 }) ] },
        { k: 'eq', h: 'The binomial distribution', at: [0, 2, 4],
          lines: ['P(X=k)=\\underbrace{\\binom nk}_{\\text{paths}}\\;\\underbrace{p^k(1-p)^{n-k}}_{\\text{one path}}', 'E(X)=\\underbrace{p+p+\\cdots+p}_{n}=np', '\\operatorname{Var}(X)=n\\,p(1-p)'], box: 0,
          note: 'A fixed number of tries, two results, the same $p$, independent.',
          n: "In general, it's the number of paths, times the chance of one path. There are n tries, each with chance p. For the mean, no sum needed: n switches, each worth p. That's n p. The tries are independent, so variances add too: n, times p, times one minus p." },
        { k: 'calc', h: 'Guess the whole test', q: 'A test has 10 questions, each with 4 answers. You guess every one. How likely are **at least 3** right?',
          qn: "A test has ten questions, with four answers each. You guess them all. What's the chance of at least three right?",
          fig: [{ t: 'hist', cx: 745, cy: 290, w: 350, hh: 250, p: binom(10, 0.25), lpx: 17, step1: 1 }, say(745, 462, 'number right', { al: 'c', col: 'dim', px: 18 }), { t: 'hist', cx: 745, cy: 290, w: 350, hh: 250, p: binom(10, 0.25), labs: 0, marks: [{ from: 0, to: 2, col: 'rose', t: 0 }], step: 0, dur: 0.3 }, say(770, 200, '$0.474$', { px: 26, col: 'lime', step: 2 })],
          steps: [
            { s: '$n=10,\\;p=\\frac14$; take the opposite: $0$, $1$ or $2$ right', why: 'three sums, not eight', n: 'Ten tries, chance a quarter: binomial. At least three means eight sums. The opposite is only three: nought, one or two right.' },
            { s: '$0.75^{10}+10(0.25)(0.75)^9+45(0.25)^2(0.75)^8$', why: '$\\binom{10}1=10$, $\\;\\binom{10}2=45$', n: 'One way to get none, ten ways to get one, forty five ways to get two.' },
            { s: '$=0.056+0.188+0.282=0.526$, so $P=1-0.526=0.474$', why: 'mean $np=2.5$', n: "That's nought point five two six. Take it from one, and you get nought point four seven four. Nearly even, as it should be: the mean is two and a half." } ] },
        { k: 'q', q: 'A family has four children. Each is a girl or a boy with equal chance. Which is most likely?',
          qn: 'A family has four children, each a girl or a boy with equal chance. Which split is most likely?',
          o: ['two and two', 'three of one, one of the other', 'all four the same', 'the first two are equally likely'], c: 1, a: 'Three and one: $\\frac8{16}$, against $\\frac6{16}$',
          fig: [{ t: 'people', x: 648, y: 290, n: 4, per: 4, gap: 68, size: 62, mark: [0, 2], col: 'gold', off: 'blue' }],
          w: ['Two and two: $\\binom42=6$ orders out of $16$', 'Three girls: $4$ orders. Three boys: $4$ more', '"Two girls" is the likeliest number of girls, but this asks for a split'],
          an: "Three and one. Two and two has six orders out of sixteen. Three girls has four, three boys another four, and that makes eight." },
      ] },

      { t: 'How long?', sub: 'Waiting for the first success', s: [
        { k: 'draw', h: 'Dice do not remember',
          n: "Throw a die until the first six. When does it come? The most likely throw is the very first. Every bar after that is five sixths of the one before. Now say you've had four throws, and no six. Cross those out. The rest must add up to one again, so scale it up. It's the same staircase, starting from now. The die has no memory, and owes you nothing.",
          items: [
            { t: 'hist', cx: 480, cy: 290, w: 800, hh: 270, x0: 1, step: 1, max: 0.19, lx: 190, seq: [{ p: geo, lab: 'chance that the first six comes now' }, { p: late, lab: 'four throws, no six', at: 5 }, { p: fresh, lab: 'scaled up to add to 1', at: 6 }], marks: [{ i: 0, col: 'rose', at: 2 }, { i: 4, col: 'rose', at: 7 }], at: 0 },
            say(80, 480, 'throw', { al: 'r', col: 'dim', px: 18, at: 0 }), ...ring(11).map(j => say(80 + (j + 4.5) * 800 / 15, 482, String(j + 1), { al: 'c', col: 'gold2', px: 19, at: 7 })), say(282, 482, 'from now:', { al: 'r', col: 'gold2', px: 19, at: 7 }),
            ...[[2.3, '$\\frac16$', 0.1667], [2.6, '$\\frac56\\cdot\\frac16$', 0.1389]].map(([at, s, v], i) => say(80 + (i + 0.5) * 800 / 15 + 2 * i, 421 - 270 * v / 0.19 - 24, s, { al: 'c', px: 21, col: i ? 'lime' : 'rose', at, until: 5 })) ] },
        { k: 'eq', h: 'The geometric distribution', at: [0, 1, 3],
          lines: ['P(X=k)=(1-p)^{k-1}\\,p', 'm=1+(1-p)\\,m', 'E(X)=m=\\frac1p'], box: 2,
          n: "To finish on throw k, fail every time before it, then succeed. For the mean, call the average wait m. You always make one throw, and if it fails, you're back at the start, with m still to go. Solve it, and m is one over p. Six throws for a six." },
        { k: 'q', q: 'A fair coin has just come up tails five times in a row. On average, how many **more** tosses until the first head?',
          qn: 'A fair coin has come up tails five times in a row. On average, how many more tosses until a head?',
          o: ['fewer than 2', '2', '7', '1'], c: 1, a: '$\\frac1p=2$, whatever came before',
          fig: [...ring(5).flatMap(i => [{ t: 'circle', x: 625 + 62 * i, y: 250, r: 26, col: 'dim', fill: '#1c4a3c' }, say(625 + 62 * i, 251, 'T', { al: 'c', px: 24 })]), { t: 'art', x: 749, y: '370-34*abs(sin(2.2*t))', dur: 0.3, paths: [{ d: 'M30 0 A30 30 0 1 1 -30 0 A30 30 0 1 1 30 0', fill: 'gold', col: 'gold2' }] }, say(749, 440, 'next?', { al: 'c', col: 'gold' })],
          w: ['The coin has no memory: the wait starts afresh', 'A is "a head is due"', 'C counts the five tosses already made'],
          an: 'Two. Same as at the beginning. If you felt that a head was due, so does everyone, and casinos are built on it.' },
        { k: 'calc', h: 'The sticker that never comes', q: 'Each packet holds one of 6 stickers, all equally likely. How many packets do you need, on average, for the full set?',
          qn: 'Every packet holds one of six stickers, all equally likely. How many packets do you need, on average, to get the full set?',
          fig: [{ t: 'cells', x: 660, y: 112, cell: 58, rows: [[1, 2, 3], [4, 5, '?']], cols: [['gold', 'blue', 'green'], ['violet', 'lime', 0]], px: 26 }, { t: 'chart', x: 590, y: 285, w: 335, h: 160, vals: [1, 1.2, 1.5, 2, 3, 6], labels: ['1st', '2nd', '3rd', '4th', '5th', '6th'], cols: ['gold', 'gold', 'gold', 'gold', 'gold', 'rose'], dp: 1, px: 17, step: 1 }, say(757, 492, 'packets for each new sticker', { al: 'c', px: 17, col: 'dim', step: 1 })],
          steps: [
            { s: 'With $k$ stickers so far: $P(\\text{new})=\\dfrac{6-k}6$', why: 'split the wait into six stages', n: "Split it into six waits. If you already have k of them, the next packet is new with chance six minus k, over six." },
            { s: 'Average wait for a new one: $\\dfrac6{6-k}$', why: 'geometric: $\\frac1p$', n: 'Each wait is geometric, so it takes one over that on average. One packet for the first. Two for the fourth. Six for the last one.' },
            { s: '$\\frac66+\\frac65+\\frac64+\\frac63+\\frac62+\\frac61=14.7$', why: 'averages add', n: "And averages add. Fourteen point seven packets. The last sticker alone takes six of them. That's why the album is never full." } ] },
      ] },

      { t: 'How many, out of nobody knows?', sub: 'Poisson, and the hats again', s: [
        { k: 'draw', h: 'Cut the hour into pieces',
          n: "A help desk gets three calls an hour, on average. How likely are exactly two? There's no number of tries. So make one. Cut the hour into ten pieces, each with a three in ten chance of a call. But look: two calls fell into one piece. So cut finer. A hundred pieces, three chances in a hundred. Now they're apart. It's a binomial again, with a huge n and a tiny p.",
          items: [
            seg(SX, 150, SX + SW, 150, 'ink', { w: 3, at: 0 }), say(SX, 122, 'one hour', { col: 'dim', at: 0 }), ...CALLS.map((c, i) => ({ t: 'circle', x: SX + c * SW, y: 150, r: 8, fill: 'gold', col: 'gold', at: 0.3 + 0.2 * i })), { t: 'mover', x: `${SX}+${SW}*(t/7-floor(t/7))`, y: 150, r: 6, col: 'ink', at: 0.3 }, say(SX + 0.62 * SW, 122, 'a call', { al: 'c', col: 'gold', at: 0.8 }),
            ...strip(225, 10, 4, '$n=10,\\;p=0.3$'), say(SX + 0.2 * SW + 14, 292, 'two calls in one piece', { col: 'rose', at: 5 }),
            ...strip(355, 100, 7, '$n=100,\\;p=0.03$'), ...CALLS.map(c => seg(SX + c * SW, 160, SX + c * SW, 400, 'rgba(232,189,98,.55)', { dash: [4, 6], w: 1.6, at: 4.6 })),
            say(480, 462, '$np=3$ every time, as $\\;n\\to\\infty,\\;p\\to0$', { al: 'c', px: 26, col: 'lime', at: 9 }) ] },
        { k: 'draw', h: 'The bars settle down',
          n: "Let n grow, and keep n p at three. Here is ten tries. A hundred. And for ever more: the bars hardly move again. What they settle on is Poisson's distribution. Exactly two calls: nought point two two four.",
          items: [
            { t: 'hist', cx: 480, cy: 290, w: 760, hh: 280, max: 0.3, lx: 190, seq: [{ p: binom(10, 0.3), lab: '$n=10$'.replace(/\$/g, '') }, { p: binom(100, 0.03).slice(0, 11), lab: 'n = 100', at: 2 }, { p: pois(3, 10), lab: 'Poisson, mean 3', at: 3 }], marks: [{ i: 2, col: 'gold', at: 5 }], at: 0.4 }, say(480, 488, 'calls in an hour', { al: 'c', col: 'dim', at: 0.4 }), say(262, 180, '$0.224$', { al: 'c', px: 26, col: 'gold2', at: 5 }), say(670, 250, '$P(X=k)=e^{-\\lambda}\\,\\dfrac{\\lambda^k}{k!}$', { al: 'c', px: 27, col: 'lime', at: 4 }) ] },
        { k: 'eq', h: 'Where the $e$ comes from', at: [0, 1, 2],
          lines: ['P(X=0)=\\left(1-\\frac\\lambda n\\right)^n\\;\\longrightarrow\\;e^{-\\lambda}', '\\frac{P(X=k)}{P(X=k-1)}\\;\\longrightarrow\\;\\frac{\\lambda}{k}', 'P(X=k)=e^{-\\lambda}\\,\\frac{\\lambda^k}{k!}'], box: 2,
          note: 'Mean $\\lambda$. Variance $np(1-p)\\to\\lambda$ as well.',
          n: "No calls at all means every piece is empty: one minus lambda over n, to the n. That is e to the minus lambda. Each step up multiplies by lambda over k. So you get lambda to the k, over k factorial. The mean is lambda, and so is the variance, because one minus p has gone to one." },
        { k: 'q', q: 'A book of 400 pages has 200 misprints, scattered at random. The chance that a given page has none is about',
          qn: "A book of four hundred pages has two hundred misprints, scattered at random. What's the chance that the page you open has none?",
          o: ['$0.50$', '$0.61$', '$0.39$', '$0.14$'], c: 1, a: '$\\lambda=\\frac{200}{400}=0.5$: $\\;e^{-0.5}=0.607$',
          fig: [{ t: 'art', x: 750, y: 290, paths: [{ d: 'M-115 -160 L115 -160 L115 160 L-115 160Z', fill: 'rgba(240,244,232,.1)', col: 'ink' }, { d: ring(13).map(i => `M-90 ${-130 + 21 * i} L${i % 5 === 4 ? 20 : 90} ${-130 + 21 * i}`).join(' '), col: 'dim', w: 3, len: 200 }, { d: 'M10 -36 L52 -36 M10 -30 L52 -30', col: 'rose', w: 4, len: 60 }] }],
          w: ['$\\lambda$ is the average for **one page**: a half', 'A says half the pages are clean, but some pages have two or more', 'C is at least one; D used $\\lambda=2$, pages per misprint'],
          an: "Nought point six one. The average is half a misprint a page, so e to the minus a half. Why not exactly half? Some unlucky pages have two or three, and that leaves more pages clean." },
        { k: 'draw', h: 'The hats are Poisson',
          n: "Back to the hats. Many people, a tiny chance each, and an average of one. That sounds like Poisson. Here are the exact chances for five people. Now Poisson with mean one. They hardly move. So the chance that nobody gets their own hat is about one over e, thirty seven percent. For five people, or five million.",
          items: [
            { t: 'chart', x: 120, y: 165, w: 720, h: 270, vals: [36.67, 37.5, 16.67, 8.33, 0, 0.83], to: [36.79, 36.79, 18.39, 6.13, 1.53, 0.31], toAt: 4, labels: ['0', '1', '2', '3', '4', '5'], cols: ['rose', 'gold', 'gold', 'gold', 'gold', 'gold'], unit: '%', dp: 1, px: 19, max: 40, at: 3 }, say(480, 488, 'how many get their own hat', { al: 'c', col: 'dim', at: 3 }),
            say(850, 150, '5 people, exactly', { al: 'r', px: 24, at: 3, until: 4 }), say(850, 150, 'Poisson, mean 1', { al: 'r', px: 24, col: 'lime', at: 4 }), say(530, 215, 'nobody: $e^{-1}\\approx0.368$', { px: 25, col: 'rose', at: 6 }), say(480, 130, '$n$ people, chance $\\frac1n$ each', { al: 'c', px: 24, at: 1, until: 3 }) ] },
      ] },

      { t: 'Too many tickets', sub: 'A challenge, and the whole story', s: [
        { k: 'tip', h: 'Name it first', p: 'Fixed number of tries: **binomial**, $n$ and $p$. Waiting for the first success: **geometric**, $p$. Many small chances, known average: **Poisson**, $\\lambda$. Cards dealt without putting back are none of these: $p$ keeps changing.',
          n: 'Name the distribution and its numbers in your first line. A fixed number of tries is binomial. Waiting for the first is geometric. Lots of small chances, with a known average, is Poisson.' },
        { k: 'xq', ctx: 'An airline sells 52 tickets for 50 seats. Each passenger turns up with probability $0.95$, independently. $X$ turn up.',
          ctxn: 'An airline sells fifty two tickets for fifty seats. Each passenger turns up with chance nought point nine five, independently. X is the number who turn up.',
          fig: [{ t: 'hist', cx: 745, cy: 385, w: 360, hh: 160, x0: 43, p: binom(52, 0.95).slice(43), marks: [{ from: 8, to: 9, col: 'rose', t: 0.6 }], lpx: 17 }, say(745, 510, 'passengers who turn up', { al: 'c', col: 'dim', px: 17 }), say(925, 318, 'no seat', { al: 'r', col: 'rose', px: 20 })],
          parts: [
            { q: 'Name the distribution of $X$, its mean and its $\\sigma$.', qn: 'Name the distribution of X, and find its mean and standard deviation.', m: 3, a: ['B1 Binomial, $n=52$, $p=0.95$', 'B1 Mean $52\\times0.95=49.4$', 'B1 $\\sigma=\\sqrt{52\\times0.95\\times0.05}=1.57$'],
              an: 'Binomial, with n fifty two and p nought point nine five. The mean is forty nine point four, which just fits. The standard deviation is about one point six.' },
            { q: 'Find the probability that somebody has no seat.', qn: 'Find the chance that somebody has no seat.', m: 3, a: ['M1 $P(X=51)+P(X=52)$', 'M1 $52(0.95)^{51}(0.05)+(0.95)^{52}$', 'A1 $0.190+0.069=0.259$'], w: 'Leaving out the 52 gives 0.073.',
              an: 'That means fifty one or fifty two people. Fifty one can happen in fifty two ways, one for each person who stays at home. Add them: nought point two six. One flight in four.' },
            { q: 'Two extra tickets earn £160. Each passenger left behind costs £300. Does it pay?', qn: 'The two extra tickets bring in a hundred and sixty pounds. Every passenger left behind costs three hundred. Does it pay?', m: 3, a: ['M1 $E(\\text{left behind})=1(0.190)+2(0.069)$', 'A1 $=0.329$, costing $300\\times0.329=£98.70$', 'A1 Yes: about £61 a flight, on average'],
              an: 'On average, about a third of a person is left behind. That costs ninety nine pounds, and they took in a hundred and sixty. So yes, it pays. That\'s why it happens to you.' } ] },
        { k: 'sum', h: 'Random numbers', at: [0, 1, 2, 3, 4],
          p: ['$E(X)=\\sum xP(x)$: the balance point, and averages **always** add', 'To count, use switches: $E(I)=P$', 'Variances add when independent; an average has spread $\\frac\\sigma{\\sqrt n}$', 'Binomial $np$ · geometric $\\frac1p$ · Poisson $\\lambda$', 'Hats: average 1, and nobody right about $\\frac1e$ of the time'],
          n: "So, expected value is a balance point, and averages always add. To count, give everything a switch. Variances add for independent numbers, so averages settle down, slowly. Then ask: how many, how long, or how many out of nobody knows? The lectures have the proofs. And hang on to your hat." },
      ] },
    ],
  });
})();
