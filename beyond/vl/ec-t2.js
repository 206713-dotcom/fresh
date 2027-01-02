// Microeconomics, topic 2: markets (one long lesson, FORMAT.md section 7).
// Colours: buyers and demand blue, sellers and supply green, the price gold, the state and its tax violet, what is lost rose.
(function () {
  'use strict';
  const BLUE = 'rgba(92,170,240,.30)', GREEN = 'rgba(110,205,130,.30)', ROSE = 'rgba(240,110,120,.45)', GOLD = 'rgba(232,190,90,.30)', VIOLET = 'rgba(176,140,240,.34)';
  const text = (x, y, s, col, px, al, at, o) => Object.assign({ t: 'text', x, y, s, col, px: px || 18, al: al || 'c', at }, o || {});
  const ln = (a, b, col, at, o) => Object.assign({ t: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col, w: 3, at }, o || {});
  const arr = (a, b, col, at, o) => Object.assign({ t: 'arrow', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col, w: 2.6, at }, o || {});
  const dot = (p, col, at, o) => Object.assign({ t: 'circle', x: p[0], y: p[1], r: 6, col, fill: col, at, dur: .4 }, o || {});
  const area = (pts, fill, at, o) => Object.assign({ t: 'art', x: 0, y: 0, at, paths: [{ d: 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z', fill }] }, o || {});
  // 0 before a, 1 after a + d, straight in between (in t)
  const go = (a, d) => `((abs(t-${a})-abs(t-${a + d})+${d})/${2 * d})`;
  // a plane: (x, y) is its corner at the bottom left, w by h pixels for a...b along and c...d up
  const plane = o => {
    const [a, b] = o.xr, [c, d] = o.yr, X = q => o.x + (q - a) / (b - a) * o.w, Y = p => o.y - (p - c) / (d - c) * o.h, P = (q, p) => [X(q), Y(p)];
    const sx = (o.w / (b - a)).toFixed(4), sy = (o.h / (d - c)).toFixed(4), ex = s => `(${o.x}+(${s}-${a})*${sx})`, ey = s => `(${o.y}-(${s}-${c})*${sy})`;
    const at = o.at || 0, step = o.step != null ? { step: o.step } : {}, D = { dur: .8, ...step };
    const axes = [arr([o.x, o.y], [o.x + o.w + 16, o.y], 'axis', at, { w: 2, ...D }), arr([o.x, o.y], [o.x, o.y - o.h - 14], 'axis', at, { w: 2, ...D }),
      text(o.x + o.w + 14, o.y + (o.low ? 44 : 22), o.lx, 'dim', 17, 'r', at, step), text(o.x + 12, o.y - o.h - 12, o.ly, 'dim', 17, 'l', at, step)];
    const tx = (v, t, s, col, o2) => text(X(v), o.y + 20, s != null ? s : String(v), col || 'dim', 17, 'c', t, o2), ty = (v, t, s, col, o2) => text(o.x - 9, Y(v), s != null ? s : String(v), col || 'dim', 17, 'r', t, o2);
    (o.xt || []).forEach(v => axes.push(tx(v, at, null, null, step))); (o.yt || []).forEach(v => axes.push(ty(v, at, null, null, step)));
    return { X, Y, P, ex, ey, axes, tx, ty };
  };

  // the market for shirts: demand Q = 120 - 2p, supply Q = 4p - 30
  const D = q => 60 - q / 2, S = q => 7.5 + q / 4;
  const M = plane({ low: true, x: 130, y: 460, w: 700, h: 325, xr: [0, 130], yr: [0, 64], lx: 'shirts a day', ly: 'euros', at: 0 });
  const dem = (at, o) => ln(M.P(0, 60), M.P(120, 0), 'blue', at, { w: 3.6, ...o }), sup = (at, o) => ln(M.P(0, 7.5), M.P(130, 40), 'green', at, { w: 3.6, ...o });
  // a price p (an expression in t): its line, and the gap between what is wanted and what is made
  const priced = (p, at, until, short) => [
    { t: 'line', x1: M.X(0), y1: M.ey(p), x2: M.X(125), y2: M.ey(p), col: 'gold', w: 2.4, dash: [7, 6], at, until, dur: .3 },
    { t: 'line', x1: M.ex(`(120-2*${p})`), y1: M.ey(p), x2: M.ex(`(4*${p}-30)`), y2: M.ey(p), col: 'rose', w: 7, at, until, dur: .3 },
    { t: 'circle', x: M.ex(`(120-2*${p})`), y: M.ey(p), r: 7, col: 'blue', fill: 'blue', at, until, dur: .3 }, { t: 'circle', x: M.ex(`(4*${p}-30)`), y: M.ey(p), r: 7, col: 'green', fill: 'green', at, until, dur: .3 }];

  // the crossing, seen from close by
  const Z = o => plane({ x: 130, y: 462, w: 560, h: 330, xr: [48, 80], yr: [18, 36], lx: 'shirts a day', ly: 'euros', at: 0, ...o });
  const A = Z(), zl = (pl, at) => [ln(pl.P(48, 36), pl.P(80, 20), 'blue', at, { w: 3.6 }), ln(pl.P(48, 19.5), pl.P(80, 27.5), 'green', at, { w: 3.6 })];
  const W = `(70-8*(1-exp(-1.1*t)))`;

  // small planes on the right of a question
  const R = (o) => plane({ x: 610, y: 420, w: 290, h: 280, xr: [0, 130], yr: [0, 66], lx: 'shirts', ly: 'euros', ...o });
  const r1 = R(), r2 = R(), r3 = R({ xr: [48, 80], yr: [18, 36] });

  // a tax on two markets: the steep side carries it. slopes of price: demand -a, supply b, crossing (q0, p0)
  const T = '(1.5+1.3*sin(0.9*t-1.5))';
  const L1 = plane({ x: 90, y: 440, w: 330, h: 290, xr: [0, 10], yr: [0, 10], lx: 'quantity', ly: 'price', at: 0 }), L2 = plane({ x: 540, y: 440, w: 330, h: 290, xr: [0, 10], yr: [0, 10], lx: 'quantity', ly: 'price', at: 3 });
  const q1 = `(5-${T}/5.5)`, b1 = `(5+5*${T}/5.5)`, s1 = `(5-0.5*${T}/5.5)`;

  // one line, and the takings at each price: demand Q = 120 - 2p
  const E1 = plane({ x: 90, y: 455, w: 330, h: 310, xr: [0, 130], yr: [0, 64], lx: 'shirts sold', ly: 'price', at: 0 }), E2 = plane({ x: 560, y: 455, w: 320, h: 310, xr: [0, 64], yr: [0, 2100], lx: 'price', ly: 'takings', at: 1 });
  const PT = '(30-24*cos(0.38*t))', hill = Array.from({ length: 61 }, (_, i) => E2.P(i, i * (120 - 2 * i)));

  // the only ferry: p = 100 - q, each passenger costs 20
  const F = plane({ x: 130, y: 470, w: 640, h: 335, xr: [0, 105], yr: [0, 105], lx: 'passengers', ly: 'euros', at: 0 });
  const f4 = plane({ x: 610, y: 420, w: 290, h: 280, xr: [0, 54], yr: [0, 54], lx: 'quantity', ly: 'price' });
  const fx = plane({ x: 650, y: 470, w: 240, h: 140, xr: [0, 95], yr: [0, 95], lx: 'quantity', ly: 'price' });

  const C1 = plane({ low: true, x: 100, y: 450, w: 320, h: 300, xr: [0, 15], yr: [0, 15], lx: 'adults (hundreds)', ly: 'euros', at: 0 }), C2 = plane({ low: true, x: 550, y: 450, w: 320, h: 300, xr: [0, 15], yr: [0, 15], lx: 'students (hundreds)', ly: 'euros', at: 0 });
  // two ferries answering each other
  const G = plane({ x: 130, y: 470, w: 430, h: 340, xr: [0, 84], yr: [0, 84], lx: 'first ferry carries', ly: 'second ferry carries', at: 0 });

  // a market stall, and a town hall
  const stall = (x, y, s, at) => ({ t: 'art', x, y, s, at, paths: [{ d: 'M-70 0V-95H70V0', col: 'gold2', w: 4 }, { d: 'M-82 -95L-66 -130H66L82 -95Z', fill: '#2f7a55', col: 'green' }, { d: 'M-72 -42H72V0H-72Z', fill: '#6a4a33', col: 'gold2' }] });
  const hall = (x, y, s, at) => ({ t: 'art', x, y, s, at, paths: [{ d: 'M-70 -80L0 -122L70 -80Z', fill: '#4d3b78', col: 'violet' }, { d: 'M-54 -76V-12M-27 -76V-12M0 -76V-12M27 -76V-12M54 -76V-12', col: 'violet', w: 9 }, { d: 'M-74 -10H74V2H-74Z', fill: '#4d3b78', col: 'violet' }] });
  const coins = (x0, x1, y, col, n, at, o) => Array.from({ length: n }, (_, i) => ({ t: 'circle', x: `${x0}+${x1 - x0}*((t+${(i * 2.4 / n).toFixed(2)})/2.4-floor((t+${(i * 2.4 / n).toFixed(2)})/2.4))`, y, r: 7, col, fill: col, at, dur: .2, ...o }));

  BVL.add('ec-t2', {
    title: 'Markets',
    intro: 'Two lines set a price. They also say who really pays a tax, how much good a market does, and what goes wrong when there is only one seller.',
    chapters: [
      { t: 'The bill goes to the seller', sub: 'So why does the buyer pay most of it?', s: [
        { k: 'draw', h: 'Who paid?',
          n: 'In this market a shirt costs twenty five euros. One day the state sends the sellers a bill: six euros a shirt. They hand it over, every cent. But look at the price tag. Shirts now cost twenty nine. So buyers lose four euros, and sellers only two. Nobody wrote that split into the law. Where did it come from?',
          items: [
            { t: 'person', x: 150, y: 290, s: 1.25, col: 'blue', s1: 'buyer', at: 0 }, stall(450, 372, 1.25, 0), { t: 'person', x: 450, y: 268, s: .9, col: 'green', at: 0 }, text(450, 404, 'seller', 'green', 18, 'c', 0),
            ...coins(205, 340, 300, 'gold', 3, 0), text(272, 268, '€25', 'gold', 24, 'c', 0, { until: 4 }), text(272, 268, '€29', 'gold', 28, 'c', 4),
            hall(790, 372, 1.15, 1), text(790, 404, 'the state', 'violet', 18, 'c', 1), { t: 'rect', x: 590, y: 150, w: 74, h: 50, col: 'violet', fill: 'rgba(77,59,120,.7)', at: 1, until: 2 }, text(627, 175, 'bill: €6', 'ink', 17, 'c', 1, { until: 2 }),
            ...coins(560, 690, 300, 'violet', 2, 2), text(625, 268, '€6', 'violet', 24, 'c', 2),
            { t: 'rect', x: 250, y: 440, w: 280, h: 48, col: 'blue', fill: BLUE, at: 5 }, text(390, 464, 'buyers lose €4', 'blue', 20, 'c', 5), { t: 'rect', x: 530, y: 440, w: 140, h: 48, col: 'green', fill: GREEN, at: 5.5 }, text(600, 464, 'sellers €2', 'green', 20, 'c', 5.5), text(690, 464, 'of the €6', 'violet', 20, 'l', 6)] },
        { k: 'pts', h: 'By the end you can', p: ['Find a price from two lines, and say how much good it does', 'Say who carries a tax, and what gets lost on the way', 'Work out what a lone seller charges, and how rivals change it'],
          n: 'The answer is in two lines. By the end you can use them to find a price, to say who carries a tax, and to work out what a firm with no rivals charges.' }] },

      { t: 'Two lines, one price', sub: 'Nobody is in charge, and it works', s: [
        { k: 'draw', h: 'What is one more shirt worth?',
          n: 'Line up everyone who might want a shirt, keenest first. The first would pay nearly sixty euros, the next a little less, and so on. Join the tops: that is demand. Now make the shirts. The first costs under eight euros. Each one after it costs a bit more, with overtime and older machines. That is supply. So blue says what one more shirt is worth to somebody, and green what it costs.',
          items: [...M.axes, M.ty(60, 1), M.tx(120, 2), M.ty(7.5, 4, '7.5'),
            ...Array.from({ length: 23 }, (_, i) => ln(M.P(5 * i + 3, 0), M.P(5 * i + 3, D(5 * i + 3)), 'blue', .2 + i * .07, { w: 5, dur: .5, until: 3 })), dem(2), text(M.X(34), M.Y(D(34)) - 20, 'demand', 'blue', 20, 'l', 2),
            ...Array.from({ length: 25 }, (_, i) => ln(M.P(5 * i + 3, 0), M.P(5 * i + 3, S(5 * i + 3)), 'green', 3.2 + i * .07, { w: 5, dur: .5, until: 6 })), sup(6), text(M.X(112), M.Y(S(112)) - 24, 'supply', 'green', 20, 'c', 6),
            ln(M.P(20, 0), M.P(20, D(20)), 'dim', 7, { dash: [5, 5], w: 2 }), dot(M.P(20, 50), 'blue', 7), text(M.X(20) + 14, M.Y(50) - 14, 'worth €50', 'blue', 18, 'l', 7), dot(M.P(20, 12.5), 'green', 7.5), text(M.X(20) + 14, M.Y(12.5) + 18, 'costs €12.50', 'green', 18, 'l', 7.5)] },
        { k: 'draw', h: 'The price finds its own place',
          n: 'Where does the price settle? Try thirty five. Buyers want fifty shirts, and sellers bring a hundred and ten. Sixty are left on the rail, so somebody cuts the price, and the rest follow. Now try fifteen. Ninety wanted, thirty made, and a queue out of the door. So the price goes up. Only at twenty five do both sides agree, on seventy shirts. That is the equilibrium.',
          items: [...M.axes, dem(0, { dur: .6 }), sup(0, { dur: .6 }), text(M.X(8), M.Y(D(8)) - 20, 'demand', 'blue', 18, 'l', 0), text(M.X(125), M.Y(S(125)) - 22, 'supply', 'green', 18, 'c', 0),
            M.ty(35, 1, '35', 'gold', { until: 4 }), ...priced('35', 1, 3.3), text(M.X(80), M.Y(35) - 20, '60 too many', 'rose', 20, 'c', 2.3, { until: 3.3 }), ...priced('(25+10*exp(-0.9*t))', 3.3, 4.8),
            M.ty(15, 4.8, '15', 'gold', { until: 7 }), ...priced('15', 4.8, 6), text(M.X(60), M.Y(15) + 22, '60 too few', 'rose', 20, 'c', 5, { until: 6 }), ...priced('(25-10*exp(-0.9*t))', 6, 7),
            ln(M.P(0, 25), M.P(70, 25), 'gold', 7, { dash: [7, 6], w: 2.4 }), ln(M.P(70, 25), M.P(70, 0), 'gold', 7, { dash: [7, 6], w: 2.4 }), dot(M.P(70, 25), 'gold', 7, { r: 9 }), M.ty(25, 7, '25', 'gold'), M.tx(70, 7, '70', 'gold'), text(M.X(75), M.Y(25), 'equilibrium', 'gold', 20, 'l', 7.5)] },
        { k: 'calc', h: 'A singer wears the shirt', q: 'Supply is $Q = 4p - 30$. Demand was $Q = 120 - 2p$. Then a singer wears the shirt, and people want 30 more at every price. How many more are sold?',
          qn: 'Supply is four p minus thirty, and demand was a hundred and twenty minus two p. A singer wears the shirt, and people want thirty more at every price. How many more are sold?',
          fig: [...r1.axes, ln(r1.P(0, 7.5), r1.P(130, 40), 'green'), ln(r1.P(0, 60), r1.P(120, 0), 'blue', null, { dash: [7, 6] }), ln(r1.P(18, 66), r1.P(130, 10), 'blue', null, { w: 3.6, step: 1 }), dot(r1.P(70, 25), 'dim', null, { step: 0 }), text(r1.X(56), r1.Y(13), '$(70,\\,25)$', 'dim', 17, 'c', null, { step: 0 }), dot(r1.P(90, 30), 'gold', null, { step: 2 }), text(r1.X(108), r1.Y(42), '$(90,\\,30)$', 'gold', 17, 'c', null, { step: 2 })],
          steps: [
            { s: 'Before: $120 - 2p = 4p - 30$, so $p = 25$ and $Q = 70$', why: 'wanted = made', n: 'Before: six p is a hundred and fifty, so p is twenty five, and seventy are sold.' },
            { s: 'After: $150 - 2p = 4p - 30$, so $p = 30$', why: 'the whole blue line moved right by 30', n: 'Now demand is a hundred and fifty minus two p. That makes the price thirty.' },
            { s: '$Q = 150 - 2(30) = 90$: only 20 more', why: 'the higher price sends 10 away', n: 'Ninety shirts. Twenty more, not thirty, because the higher price sends ten buyers home again.' }] },
        { k: 'tip', warn: true, h: 'A price never moves demand', wrong: 'The price went up, so demand fell.', p: 'The **amount** demanded fell: you slid along the line. The line itself moves only when something else changes, like a singer, an income, or the price of tea.'.replace(/\*\*/g, ''), strikeAt: 1,
          n: 'People say: the price went up, so demand fell. Not quite. The amount demanded fell. A price slides you along the line. To move the line itself you need a singer, a pay rise, or a new price from a rival.' }] },

      { t: 'How much good does it do?', sub: 'Adding up what everyone gains', s: [
        { k: 'draw', h: 'Two shaded triangles',
          n: 'Is that price any good? Take shirt number twenty. Someone would pay fifty euros for it, and it costs twelve fifty to make. At a price of twenty five, the buyer gains twenty five, and the seller twelve fifty. Do that for every shirt up to seventy. Blue is what buyers gain, green what sellers gain. Go further, and each shirt costs more than anyone would pay. So the total is largest where the lines cross.',
          items: [...M.axes, dem(0, { dur: .6 }), sup(0, { dur: .6 }), ln(M.P(0, 25), M.P(70, 25), 'gold', 0, { w: 2.4 }), M.ty(25, 0, '25', 'gold'), M.tx(70, 0, '70', 'gold'), M.tx(20, 1),
            ln(M.P(20, 25), M.P(20, 50), 'blue', 2, { w: 8 }), ln(M.P(20, 12.5), M.P(20, 25), 'green', 2.5, { w: 8 }), text(M.X(20) + 12, M.Y(53), '$50 - 25 = 25$', 'blue', 18, 'l', 3, { until: 4 }), text(M.X(20) + 12, M.Y(8), '$25 - 12.5 = 12.5$', 'green', 18, 'l', 3.4, { until: 4 }),
            ...Array.from({ length: 35 }, (_, i) => ln(M.P(2 * i + 1, 25), M.P(2 * i + 1, D(2 * i + 1)), 'blue', 4 + i * .025, { w: 3, dur: .3 })), ...Array.from({ length: 35 }, (_, i) => ln(M.P(2 * i + 1, S(2 * i + 1)), M.P(2 * i + 1, 25), 'green', 4 + i * .025, { w: 3, dur: .3 })),
            text(M.X(45), M.Y(50), 'buyers gain', 'blue', 20, 'l', 5), text(M.X(36), M.Y(7), 'sellers gain', 'green', 20, 'l', 5.5),
            ...Array.from({ length: 15 }, (_, i) => ln(M.P(2 * i + 72, D(2 * i + 72)), M.P(2 * i + 72, S(2 * i + 72)), 'rose', 6 + i * .05, { w: 3, dur: .3 })), text(M.X(103), M.Y(20), 'a loss', 'rose', 20, 'l', 6.5), dot(M.P(70, 25), 'gold', 7, { r: 9 })] },
        { k: 'eq', h: 'The size of it', lines: ['\\text{buyers: } \\tfrac12\\,(60-25)\\times 70 = 1225', '\\text{sellers: } \\tfrac12\\,(25-7.5)\\times 70 = 612.5', '\\text{together: } 1837.5 \\text{ euros a day}'], box: 2, at: [0, 1, 2], note: 'Small print: many buyers and sellers, good information, nobody else affected.',
          n: 'The blue triangle is the consumer surplus. The green one is the producer surplus. No other amount gives a bigger total. That is the first welfare theorem, and it has small print: many buyers and sellers, good information, and nobody else affected.' },
        { k: 'q', q: 'In the first shirt market ($Q = 120 - 2p$, $Q = 4p - 30$) the state forbids any price above €20. How many buyers go home without a shirt?', qn: 'In the first shirt market, the state forbids any price above twenty euros. How many buyers go home without a shirt?',
          o: ['10', '20', '30', 'None: shirts are cheaper'], c: 2, a: '30 go without',
          fig: [...r2.axes, ln(r2.P(0, 7.5), r2.P(130, 40), 'green'), ln(r2.P(0, 60), r2.P(120, 0), 'blue'), ln(r2.P(0, 20), r2.P(125, 20), 'violet', null, { dash: [7, 6] }), text(r2.X(130), r2.Y(20) - 14, 'limit €20', 'violet', 17, 'r')],
          w: ['At €20: $120 - 40 = 80$ wanted, $80 - 30 = 50$ made, so 30 short', '10 counts only the new people who now want one', '20 counts only the shirts no longer made', 'Cheaper helps the 50 who get one, not the rest'],
          an: 'Thirty. At twenty euros, eighty are wanted and fifty are made. Ten counts only the extra people who want one, and twenty only the shirts no longer made. Limits on rents do the same, and there the gap grows over the years, as owners build less.' }] },

      { t: 'How fast do buyers run away?', sub: 'Elasticity', s: [
        { k: 'draw', h: 'Should the museum charge more?',
          n: 'A museum charges ten euros, and four hundred people come each day. That is four thousand euros. It tries eleven, and three hundred and eighty come. The gold strip is gained: one more euro from each of them. The red strip is lost: twenty people stayed at home. The gold one is bigger, so the till is fuller.',
          items: (() => { const U = plane({ low: true, x: 120, y: 460, w: 500, h: 320, xr: [0, 430], yr: [0, 12], lx: 'visitors a day', ly: 'ticket price', at: 0 }), box = (a, b, c, d) => [U.P(a, c), U.P(b, c), U.P(b, d), U.P(a, d)];
            return [...U.axes, U.ty(10, 0, '10'), U.tx(400, 0, '400'), area(box(0, 400, 0, 10), BLUE, 0), text(U.X(190), U.Y(5), '$10 \\times 400 = 4000$', 'ink', 24, 'c', 1),
              U.ty(11, 2, '11', 'gold'), ln(U.P(0, 11), U.P(380, 11), 'gold', 2), ln(U.P(380, 11), U.P(380, 0), 'gold', 2), text(U.X(380) - 10, U.Y(.7), '380', 'gold', 17, 'r', 2),
              area(box(0, 380, 10, 11), 'rgba(232,190,90,.85)', 3), text(650, U.Y(10.5), 'gained: $1 \\times 380 = 380$', 'gold', 19, 'l', 3), area(box(380, 400, 0, 10), 'rgba(240,110,120,.85)', 4), text(650, U.Y(5), 'lost: $20 \\times 10 = 200$', 'rose', 19, 'l', 4), text(650, U.Y(2.4), 'takings: $4180$', 'ink', 21, 'l', 5)]; })() },
        { k: 'eq', h: 'Elasticity', lines: ['\\varepsilon = \\frac{\\%\\text{ change in } Q}{\\%\\text{ change in } p} = \\frac{dQ}{dp}\\cdot\\frac pQ', '\\text{museum: } \\frac{-5\\%}{+10\\%} = -0.5', '\\frac{d(pQ)}{dp} = Q + p\\,\\frac{dQ}{dp} = Q\\,(1+\\varepsilon)'], box: 2, at: [0, 1, 2], note: 'Inelastic: between $0$ and $-1$. Elastic: beyond $-1$.',
          n: 'Elasticity compares the two in percent. The price went up ten, visitors down five, so it is minus a half. Differentiate price times quantity, and you get Q times one plus the elasticity. So a higher price brings in more exactly when demand is inelastic: between zero and minus one.' },
        { k: 'draw', h: 'Elasticity is not the slope',
          n: 'Is that just the slope? No, and one straight line shows it. Let the price climb, and watch the takings, the gold box. At first they grow: plenty of buyers, and few of them leave. At thirty euros they peak, at eighteen hundred. Above that, each rise drives off a large share of the few buyers left. Same slope, but inelastic at the bottom and elastic at the top.',
          items: [...E1.axes, ln(E1.P(0, 60), E1.P(120, 0), 'blue', 0, { w: 3.6 }), ...E2.axes,
            ...Array.from({ length: 16 }, (_, i) => ({ t: 'line', x1: E1.ex(`(120-2*${PT})*${((i + .5) / 16).toFixed(4)}`), x2: E1.ex(`(120-2*${PT})*${((i + .5) / 16).toFixed(4)}`), y1: E1.Y(0), y2: E1.ey(PT), col: 'gold', w: 2, at: 1, dur: .2 })),
            { t: 'line', x1: E1.X(0), y1: E1.ey(PT), x2: E1.ex(`(120-2*${PT})`), y2: E1.ey(PT), col: 'gold', w: 3, at: 1, dur: .2 }, { t: 'line', x1: E1.ex(`(120-2*${PT})`), y1: E1.ey(PT), x2: E1.ex(`(120-2*${PT})`), y2: E1.Y(0), col: 'gold', w: 3, at: 1, dur: .2 }, { t: 'circle', x: E1.ex(`(120-2*${PT})`), y: E1.ey(PT), r: 7, col: 'gold', fill: 'gold', at: 1, dur: .2 },
            { t: 'path', pts: hill, col: 'gold2', w: 3.4, at: 1, dur: 3 }, { t: 'circle', x: E2.ex(PT), y: E2.ey(`${PT}*(120-2*${PT})`), r: 8, col: 'gold', fill: 'gold', at: 1, dur: .2 },
            ln(E2.P(30, 0), E2.P(30, 1800), 'dim', 4, { dash: [5, 5], w: 2 }), E2.tx(30, 4), E2.ty(1800, 4), E1.ty(30, 4),
            text(E1.X(33), E1.Y(50), 'elastic', 'rose', 20, 'l', 6), text(E1.X(86), E1.Y(24), 'inelastic', 'green', 20, 'l', 6), text(E2.X(15), E2.Y(300), 'inelastic', 'green', 18, 'c', 6), text(E2.X(46), E2.Y(300), 'elastic', 'rose', 18, 'c', 6)] },
        { k: 'q', q: 'Frost kills a fifth of the coffee crop. Together, the farmers earn more than last year. Demand for coffee must be', o: ['elastic', 'inelastic', 'rising', 'a flat line'], c: 1, a: 'Inelastic',
          w: ['Less was sold, yet it brought in more: the price rose by more, in percent', 'Elastic demand would have cut their income', 'Frost moves supply, not demand', 'On a flat line the price cannot rise at all'],
          an: 'Inelastic. They sold less and earned more, so the price went up by more than the amount went down, in percent. Elastic demand would have cut their income. And frost moves supply, not demand.' }] },

      { t: 'Who really pays the tax', sub: 'And what nobody gets', s: [
        { k: 'draw', h: 'A six euro gap',
          n: 'Back to the tax, and closer to the crossing. A tax is a gap between what buyers pay and what sellers keep. So slide left from seventy until the lines are six apart. That is at sixty two shirts. Buyers pay twenty nine, and sellers keep twenty three. From twenty five, that is four up and two down. And the red triangle? Eight shirts that were worth making, and now nobody makes them. Not even the state gets that. It is the deadweight loss.',
          items: [...A.axes, ...zl(A, 0), text(A.X(50), A.Y(35) - 14, 'demand', 'blue', 18, 'l', 0, { x: A.X(51.5) }), text(A.X(79), A.Y(27.3) - 18, 'supply', 'green', 18, 'c', 0), A.tx(70, 0), A.ty(25, 0, '25', 'gold'), ln(A.P(48, 25), A.P(70, 25), 'gold', 0, { dash: [6, 6], w: 2 }), dot(A.P(70, 25), 'gold', 0),
            { t: 'line', x1: A.ex(W), x2: A.ex(W), y1: A.ey(`(60-${W}/2)`), y2: A.ey(`(7.5+${W}/4)`), col: 'violet', w: 7, at: 2, dur: .2 }, A.tx(62, 3, '62', 'violet'), ln(A.P(62, 23), A.P(62, 18), 'dim', 3, { dash: [5, 5], w: 2 }), text(A.X(62) - 12, A.Y(26.2), '$6$', 'violet', 24, 'r', 3),
            ln(A.P(48, 29), A.P(62, 29), 'blue', 4, { w: 2.6 }), A.ty(29, 4, '29', 'blue'), ln(A.P(48, 23), A.P(62, 23), 'green', 4.5, { w: 2.6 }), A.ty(23, 4.5, '23', 'green'),
            arr(A.P(51, 25.1), A.P(51, 28.9), 'blue', 5), text(A.X(51) + 10, A.Y(27), 'buyers $+4$', 'blue', 18, 'l', 5), arr(A.P(51, 24.9), A.P(51, 23.1), 'green', 5.4), text(A.X(51) + 10, A.Y(24), 'sellers $-2$', 'green', 18, 'l', 5.4),
            area([A.P(62, 29), A.P(70, 25), A.P(62, 23)], ROSE, 6), arr([740, 190], [A.X(65.5), A.Y(25.8)], 'rose', 7, { w: 2 }), text(740, 172, 'lost to everybody', 'rose', 19, 'c', 7), text(740, 140, 'deadweight loss', 'rose', 19, 'c', 9)] },
        { k: 'calc', h: 'Work out the tax', q: 'Demand $Q = 120 - 2p$, supply $Q = 4p - 30$. Sellers owe €6 on each shirt. Find the price buyers pay, what the state collects, and the deadweight loss.',
          qn: 'Demand is a hundred and twenty minus two p, supply four p minus thirty, and sellers owe six euros on each shirt. Find what buyers pay, what the state collects, and the loss.',
          fig: [...r3.axes, ln(r3.P(48, 36), r3.P(80, 20), 'blue'), ln(r3.P(48, 19.5), r3.P(80, 27.5), 'green'), ln(r3.P(62, 29), r3.P(62, 23), 'violet', null, { w: 6, step: 1 }), text(r3.X(63.6), r3.Y(31.6), '$(62,\\,29)$', 'blue', 17, 'l', null, { step: 1 }), area([r3.P(48, 29), r3.P(62, 29), r3.P(62, 23), r3.P(48, 23)], VIOLET, null, { step: 2 }), text(r3.X(54.5), r3.Y(26), '$372$', 'ink', 20, 'c', null, { step: 2 }), area([r3.P(62, 29), r3.P(70, 25), r3.P(62, 23)], ROSE, null, { step: 3 }), text(r3.X(70), r3.Y(22), '$24$', 'rose', 20, 'c', null, { step: 3 })],
          steps: [
            { s: 'Buyers pay $b$, sellers keep $b - 6$', why: 'each side acts on its own price', n: 'Say buyers pay b. Sellers keep b minus six, and that is the price they act on.' },
            { s: '$120 - 2b = 4(b - 6) - 30$, so $b = 29$', why: '$6b = 174$', n: 'Put each price into its own line. Six b is a hundred and seventy four, so b is twenty nine.' },
            { s: '$Q = 120 - 58 = 62$, so $6 \\times 62 = 372$', why: 'not $6 \\times 70$: eight sales are gone', n: 'Sixty two are sold, so the state collects three hundred and seventy two. Six times seventy would tax shirts that no longer exist.' },
            { s: 'Loss $= \\tfrac12 \\times 6 \\times 8 = 24$', why: 'a triangle 6 tall and 8 wide', n: 'The loss is a triangle, six tall and eight wide: twenty four euros a day.' }] },
        { k: 'draw', h: 'Whoever cannot walk away',
          n: 'So who carries a tax? Whoever can\'t walk away. People who need a medicine buy it at almost any price, so their line is steep, and nearly all of the tax lands on them. Land is the other way round. There is just as much of it whatever it earns. Its supply stands straight up, and owners carry the whole tax.',
          items: [...L1.axes, ln(L1.P(4.1, 9.5), L1.P(5.9, .5), 'blue', 1, { w: 3.6 }), ln(L1.P(.5, 2.75), L1.P(9.5, 7.25), 'green', 1, { w: 3.6 }), text(L1.X(4.1) + 14, L1.Y(9.3), 'demand', 'blue', 18, 'l', 1), text(L1.X(8.6), L1.Y(7.6), 'supply', 'green', 18, 'c', 1), text(L1.X(5), 494, 'a medicine: buyers pay', 'ink', 20, 'c', 1),
            ln(L1.P(0, 5), L1.P(5, 5), 'gold', 2, { dash: [6, 6], w: 2 }), { t: 'line', x1: L1.ex(q1), x2: L1.ex(q1), y1: L1.ey(b1), y2: L1.ey(s1), col: 'violet', w: 7, at: 2, dur: .2 },
            { t: 'line', x1: L1.X(0), x2: L1.ex(q1), y1: L1.ey(b1), y2: L1.ey(b1), col: 'blue', w: 2.6, at: 2, dur: .2 }, { t: 'line', x1: L1.X(0), x2: L1.ex(q1), y1: L1.ey(s1), y2: L1.ey(s1), col: 'green', w: 2.6, at: 2, dur: .2 },
            ...L2.axes, ln(L2.P(5, 0), L2.P(5, 9.5), 'green', 4, { w: 3.6 }), ln(L2.P(.5, 9.5), L2.P(9.5, .5), 'blue', 4, { w: 3.6 }), text(L2.X(5) + 12, L2.Y(9.3), 'supply', 'green', 18, 'l', 4), text(L2.X(8.8), L2.Y(3.4), 'demand', 'blue', 18, 'c', 4), text(L2.X(5), 494, 'land: owners pay', 'ink', 20, 'c', 4),
            { t: 'line', x1: L2.X(5), x2: L2.X(5), y1: L2.Y(5), y2: L2.ey(`(5-${T})`), col: 'violet', w: 7, at: 5, dur: .2 }, ln(L2.P(0, 5), L2.P(5, 5), 'gold', 5, { dash: [6, 6], w: 2 }), { t: 'line', x1: L2.X(0), x2: L2.X(5), y1: L2.ey(`(5-${T})`), y2: L2.ey(`(5-${T})`), col: 'green', w: 2.6, at: 5, dur: .2 }] },
        { k: 'draw', h: 'Double the tax',
          n: 'Now double the tax, to twelve. Does the loss double? The gap is twice as tall. The missing trade is twice as wide. So the new triangle holds four of the old one: ninety six. Many small taxes do less harm than one big one, and least of all on things people can\'t give up. But those are food and medicine, and the poor spend more of their money on them. Economics can price fairness. It can\'t tell you whether to buy it.',
          items: (() => { const B = Z({ xr: [46, 78], yr: [18, 36] }), t3 = (a, b, c, at) => area([B.P(...a), B.P(...b), B.P(...c)], ROSE, at), ed = (a, b, at) => ln(B.P(...a), B.P(...b), 'rose', at, { w: 2.4 });
            return [...B.axes, ln(B.P(48, 36), B.P(78, 21), 'blue', 0, { w: 3.6 }), ln(B.P(46, 19), B.P(78, 27), 'green', 0, { w: 3.6 }), t3([62, 29], [70, 25], [62, 23], 0), ln(B.P(62, 29), B.P(62, 23), 'violet', 0, { w: 6 }), text(B.X(62) + 20, B.Y(26), '$24$', 'ink', 21, 'l', 0), B.tx(62, 0), B.tx(70, 0),
              ln(B.P(54, 33), B.P(54, 21), 'violet', 2, { w: 7 }), text(B.X(54) - 14, B.Y(27), '$12$', 'violet', 24, 'r', 2), B.tx(54, 3), { t: 'brace', x1: B.X(54), y1: B.Y(18) + 42, x2: B.X(70), y2: B.Y(18) + 42, at: 3 }, text(B.X(61), B.Y(18) + 62, '16 shirts', 'dim', 17, 'c', 3),
              t3([54, 33], [62, 29], [54, 27], 4), t3([54, 27], [62, 29], [62, 23], 4.2), t3([54, 27], [62, 23], [54, 21], 4.4), ed([54, 27], [62, 29], 4), ed([54, 27], [62, 23], 4.2),
              text(B.X(54) + 18, B.Y(30), '$24$', 'ink', 21, 'l', 4), text(B.X(62) - 16, B.Y(26.3), '$24$', 'ink', 21, 'r', 4.2), text(B.X(54) + 18, B.Y(24), '$24$', 'ink', 21, 'l', 4.4), text(830, 180, '$4 \\times 24 = 96$', 'rose', 24, 'c', 4.6), text(830, 250, 'loss $\\propto$ tax$^2$', 'rose', 22, 'c', 5)]; })() },
        { k: 'q', q: 'The state changes its mind. Now the buyers must send in the €6, not the sellers. What happens in the shop?', qn: 'The state changes its mind. Now the buyers must send in the six euros, not the sellers. What happens in the shop?',
          o: ['The tag stays at €29 and buyers pay €35', 'The tag drops to €23 and the split is the same', 'The tag goes back to €25 and buyers carry all six', 'More shirts are sold'], c: 1, a: 'The tag drops to €23: same split',
          w: ['The gap is still six, and the lines have not moved: $Q = 62$', 'Buyers pay $23 + 6 = 29$, sellers keep $23$', 'At a tag of €25 buyers would pay $31$ and want only 58, but sellers bring 70'],
          an: 'The tag drops to twenty three. The gap is still six and the lines have not moved. Buyers pay twenty three plus six: twenty nine, as before. Who posts the cheque makes no difference.' }] },

      { t: 'Only one seller', sub: 'The ferry with no rival', s: [
        { k: 'draw', h: 'One more passenger',
          n: 'Here\'s an island with one ferry. Each passenger costs it twenty euros. Forty people sail at sixty euros each. To fill one more seat, it must drop the fare to fifty nine, for everyone. The new passenger brings in fifty nine. But forty people now pay one euro less. So the seat really earns nineteen. It costs twenty, so the ferry stops at forty.',
          items: [{ t: 'people', x: 110, y: 200, n: 40, per: 10, gap: 38, size: 30, mark: 0, off: 'blue', at: 2 }, text(280, 150, '40 people, €60 each', 'blue', 20, 'c', 2, { until: 3 }), text(280, 150, '40 people, €59 each', 'blue', 20, 'c', 3),
            { t: 'art', x: 285, y: 440, s: 1.1, at: 0, paths: [{ d: 'M-150 0H150L120 44H-120Z', fill: '#2a5f7a', col: 'blue' }, { d: 'M-90 0V-30H70V0', fill: '#e7ead2', col: 'dim' }, { d: 'M-70 -20H-50V-8H-70ZM-30 -20H-10V-8H-30ZM10 -20H30V-8H10Z', fill: '#2a5f7a' }, { d: 'M90 0V-46H112V0', fill: '#b5533c', col: 'rose' }] }, { t: 'art', x: '285+6*sin(1.3*t)', y: 502, at: 0, paths: [{ d: 'M-230 0Q-210 -12 -190 0T-150 0T-110 0T-70 0T-30 0T10 0T50 0T90 0T130 0T170 0T210 0', col: 'blue', w: 3 }] },
            { t: 'people', x: 540, y: 200, n: 1, per: 1, gap: 38, size: 30, mark: 1, col: 'gold', at: 4 }, text(570, 200, 'the new passenger', 'gold', 18, 'l', 4), text(880, 265, '$+59$', 'gold', 26, 'r', 4), text(570, 265, 'one ticket', 'dim', 18, 'l', 4),
            text(570, 315, '40 × €1 less', 'dim', 18, 'l', 5), text(880, 315, '$-40$', 'rose', 26, 'r', 5), ln([570, 342], [885, 342], 'ink', 6, { w: 2 }), text(570, 370, 'the seat earns', 'ink', 19, 'l', 6), text(880, 370, '$19$', 'gold', 30, 'r', 6), text(570, 425, 'the seat costs', 'ink', 19, 'l', 7), text(880, 425, '$20$', 'rose', 30, 'r', 7)] },
        { k: 'eq', h: 'Marginal revenue', lines: ['p = 100 - q', 'R = pq = 100q - q^2', 'MR = \\frac{dR}{dq} = 100 - 2q', 'MR = MC:\\quad 100 - 2q = 20 \\;\\Rightarrow\\; q = 40'], box: 3, at: [0, 1, 2, 3], note: 'For any straight line $p = a - bq$: $MR = a - 2bq$, twice as steep.',
          n: 'Demand here is p equals a hundred minus q. Multiply by q for the revenue. Differentiate, and marginal revenue is a hundred minus two q: same start as demand, twice as steep. Set it equal to the cost of one more, twenty, and q is forty.' },
        { k: 'draw', h: 'What the ferry takes, and what is lost',
          n: 'Now the picture. The dashed line, marginal revenue, meets cost at forty. Don\'t stop there: climb to demand, because that is what people will pay. Sixty. The gold box is sixteen hundred euros. Take off four hundred for running the boat at all, and the rest is profit. With lots of ferries the fare would fall to twenty, and eighty people would sail. The red triangle is the forty who stay ashore: eight hundred euros that nobody gets.',
          items: [...F.axes, ln(F.P(0, 100), F.P(100, 0), 'blue', 0, { w: 3.6 }), text(F.X(8), F.Y(97), 'demand', 'blue', 19, 'l', 0), ln(F.P(0, 20), F.P(103, 20), 'green', 0, { w: 3.6 }), text(F.X(85), F.Y(20) - 18, 'cost of one more', 'green', 18, 'l', 0), F.ty(20, 0), ln(F.P(0, 100), F.P(50, 0), 'blue', 1, { dash: [8, 7], w: 3 }), text(F.X(28), F.Y(35), 'marginal revenue', 'blue', 18, 'r', 1, { x: F.X(27) }),
            dot(F.P(40, 20), 'gold', 1.5), F.tx(40, 1.5, '40', 'gold'), ln(F.P(40, 0), F.P(40, 20), 'dim', 1.5, { dash: [5, 5], w: 2 }), { t: 'circle', x: F.X(40), y: F.ey(`(20+40*${go(0, 1.6)})`), r: 8, col: 'gold', fill: 'gold', at: 2 }, arr(F.P(40, 21), F.P(40, 57), 'gold', 2, { dur: 1.6 }), F.ty(60, 3, '60', 'gold'), ln(F.P(0, 60), F.P(40, 60), 'gold', 3, { dash: [6, 6], w: 2.4 }),
            area([F.P(0, 60), F.P(40, 60), F.P(40, 20), F.P(0, 20)], GOLD, 4), text(F.X(14), F.Y(52), '$1600$', 'gold', 26, 'c', 4), dot(F.P(80, 20), 'green', 6), F.tx(80, 6, '80', 'green'), ln(F.P(80, 0), F.P(80, 20), 'dim', 6, { dash: [5, 5], w: 2 }), area([F.P(40, 60), F.P(80, 20), F.P(40, 20)], ROSE, 7), text(F.X(51), F.Y(31), '$800$', 'ink', 26, 'c', 7), text(F.X(68), F.Y(48), 'nobody gets this', 'rose', 20, 'l', 7)] },
        { k: 'q', q: 'A lone seller faces $p = 50 - q$, and each unit costs €10 to make. Which price earns the most?', qn: 'A lone seller faces p equals fifty minus q, and each unit costs ten euros to make. Which price earns the most?', o: ['€10', '€20', '€30', '€49'], c: 2, a: '$p = 30$',
          fig: [...f4.axes, ln(f4.P(0, 50), f4.P(50, 0), 'blue'), ln(f4.P(0, 10), f4.P(53, 10), 'green'), text(f4.X(15), f4.Y(45), '$p = 50 - q$', 'blue', 18, 'l'), text(f4.X(53), f4.Y(10) - 16, 'cost', 'green', 18, 'r')],
          w: ['$MR = 50 - 2q = 10$, so $q = 20$', 'Then up to demand: $p = 50 - 20 = 30$', '€20 is the quantity; €10 stops at the MR line', 'At €49 one person buys: $39$ of profit, not $400$'],
          an: 'Thirty. Fifty minus two q equals ten, so q is twenty. Then go up to demand: fifty minus twenty. If you said twenty, that is the quantity. Ten is where marginal revenue meets cost, not what people pay. And at forty nine you sell one.' },
        { k: 'eq', h: 'What a price tag tells you', lines: ['MR = p + q\\,\\frac{dp}{dq} = p\\left(1 + \\frac1\\varepsilon\\right) = MC', '\\frac{p - MC}{p} = \\frac{1}{|\\varepsilon|}', '\\frac{p - 4}{p} = \\frac{1}{1.25} = 0.8 \\;\\Rightarrow\\; p = 20'], box: 1, at: [0, 1, 2], note: 'The Lerner rule. The fewer choices customers have, the higher the mark-up.',
          n: 'Write marginal revenue with the elasticity in it, and set it equal to cost. The mark-up, as a share of the price, is one over the elasticity. So take a medicine that costs four euros to make, with an elasticity of one point two five. Four fifths of the price is mark-up, and it sells for twenty.' }] },

      { t: 'Between one and many', sub: 'Discounts, rivals and cartels', s: [
        { k: 'draw', h: 'Why students pay less',
          n: 'A cinema seat costs two euros to fill. Treat the two groups as two markets. For adults, marginal revenue meets cost at six hundred seats, and demand there is eight euros. For students it\'s three hundred seats, at five euros. So the discount isn\'t kindness. Students walk away sooner, so a low price earns more from them.',
          items: [...C1.axes, ...C2.axes, ln(C1.P(0, 2), C1.P(14.6, 2), 'green', 0), ln(C2.P(0, 2), C2.P(14.6, 2), 'green', 0), C1.ty(2, 0), C2.ty(2, 0), ln(C1.P(0, 14), C1.P(14, 0), 'blue', 1, { w: 3.6 }), ln(C2.P(0, 8), C2.P(8, 0), 'blue', 1, { w: 3.6 }), text(C1.X(2.2), C1.Y(13), 'demand', 'blue', 18, 'l', 1), text(C2.X(2), C2.Y(7.4), 'demand', 'blue', 18, 'l', 1),
            ln(C1.P(0, 14), C1.P(7, 0), 'blue', 2, { dash: [7, 6], w: 2.6 }), dot(C1.P(6, 2), 'dim', 2), C1.tx(6, 2, '6', 'gold'), arr(C1.P(6, 2.3), C1.P(6, 7.6), 'gold', 2.4), dot(C1.P(6, 8), 'gold', 2.6, { r: 8 }), ln(C1.P(0, 8), C1.P(6, 8), 'gold', 2.6, { dash: [6, 6], w: 2 }), C1.ty(8, 2.6, '8', 'gold'), text(C1.X(6) + 16, C1.Y(8.6), '€8', 'gold', 26, 'l', 2.6),
            ln(C2.P(0, 8), C2.P(4, 0), 'blue', 3, { dash: [7, 6], w: 2.6 }), dot(C2.P(3, 2), 'dim', 3), C2.tx(3, 3, '3', 'gold'), arr(C2.P(3, 2.3), C2.P(3, 4.6), 'gold', 3.4), dot(C2.P(3, 5), 'gold', 3.5, { r: 8 }), ln(C2.P(0, 5), C2.P(3, 5), 'gold', 3.5, { dash: [6, 6], w: 2 }), C2.ty(5, 3.5, '5', 'gold'), text(C2.X(3) + 16, C2.Y(5.7), '€5', 'gold', 26, 'l', 3.5)] },
        { k: 'draw', h: 'A second ferry arrives',
          n: 'Back to the island, where a rival turns up. Each boat decides how many to carry, given what the other one does. Say the first carries forty. Then the second does best with twenty. But now the first would rather carry thirty. So the second goes up to twenty five. Follow the staircase. It ends where the lines cross, at about twenty seven each, and neither can do better alone.',
          items: (() => { const st = (a, b, at) => ln(G.P(...a), G.P(...b), 'gold', at, { w: 3.4, dur: .8 });
            return [...G.axes, G.tx(40, 2, '40'), ln(G.P(40, 0), G.P(0, 80), 'blue', 1, { w: 3.6 }), ln(G.P(80, 0), G.P(0, 40), 'rose', 1.4, { w: 3.6 }), text(G.X(9), G.Y(70), 'the first boat\'s best answer', 'blue', 18, 'l', 1), text(G.X(62), G.Y(15), 'the second boat\'s best answer', 'rose', 18, 'l', 1.4),
              dot(G.P(40, 0), 'gold', 2), st([40, 0], [40, 20], 3), st([40, 20], [30, 20], 4), st([30, 20], [30, 25], 5), st([30, 25], [27.5, 25], 6), st([27.5, 25], [27.5, 26.25], 6.3), st([27.5, 26.25], [26.9, 26.25], 6.5), dot(G.P(26.67, 26.67), 'gold', 7, { r: 9 }),
              text(620, 190, 'second carries $\\frac{80 - 40}{2} = 20$', 'rose', 19, 'l', 3), text(620, 240, 'first carries $\\frac{80 - 20}{2} = 30$', 'blue', 19, 'l', 4), text(620, 290, 'second carries $\\frac{80 - 30}{2} = 25$', 'rose', 19, 'l', 5), text(620, 345, 'both carry $26\\tfrac23$', 'gold', 22, 'l', 7)]; })() },
        { k: 'draw', h: 'More boats, lower fares',
          n: 'What does that do to the fare? Alone, sixty euros. With two boats, just under forty seven. Four boats, thirty six. Nine, twenty eight. It slides towards twenty, the cost of carrying you, and the second boat already does a lot.',
          items: [ln([150, 470], [850, 470], 'axis', 0, { w: 2 }), ...[[60, '1 boat', 'rose', 1], [46.67, '2 boats', 'gold', 2], [36, '4 boats', 'gold', 3], [28, '9 boats', 'green', 4]].map(([v, l, c, at], i) => ({ t: 'chart', x: 170 + 155 * i, y: 140, w: 150, h: 330, vals: [v], labels: [l], cols: [c], max: 66, pre: '€', dp: i === 1 ? 2 : 0, px: 21, at })),
            ln([150, 370], [800, 370], 'green', 5, { w: 3, dash: [9, 7] }), text(810, 370, 'cost: €20', 'green', 19, 'l', 5)] },
        { k: 'q', q: 'The two boats secretly agree to carry 20 each, so the fare stays at €60 and each makes $800$ before fixed costs. One of them cheats and carries 30. What does the cheat make?',
          qn: 'The two boats secretly agree to carry twenty each. The fare stays at sixty euros, and each makes eight hundred before fixed costs. One of them cheats and carries thirty. What does the cheat make?', o: ['$700$', '$800$', '$900$', '$1200$'], c: 2, a: '$900$: cheating pays',
          w: ['$30 + 20 = 50$ sail, so the fare is $100 - 50 = 50$', '$(50 - 20) \\times 30 = 900$, more than $800$', '$1200$ forgets that the fare drops', 'The honest boat is left with $(50-20)\\times20 = 600$'],
          an: 'Nine hundred. Fifty people sail, so the fare falls to fifty. That leaves thirty a head, times thirty. Twelve hundred forgets that the fare falls. The honest boat drops to six hundred, so it cheats too. That\'s why cartels tend to crack. They are also against the law.' },
        { k: 'tip', more: true, h: 'Monopolies we choose to have', p: 'Two sets of water pipes would be a waste: that is a natural monopoly, and the state holds its price near the average cost. A patent gives an inventor about 20 years alone. The price is too high today, so that there is something to buy at all.',
          n: 'Sometimes we want a monopoly. Nobody needs two sets of water pipes under the street. And a patent makes one on purpose, for about twenty years. We accept a price that is too high, so that somebody bothers to invent the thing. How long is right? Nobody really knows.' }] },

      { t: 'Put it to work', sub: 'One market, two worlds', s: [
        { k: 'tip', h: 'Quantity first, then up', p: '$MR = MC$ gives the quantity. The price comes from demand, straight above it. Draw it, and shade the areas even if nobody asks.',
          n: 'Before the long one: marginal revenue equals marginal cost gives you a quantity, never a price. For the price, go up to demand. And draw it every time.' },
        { k: 'xq', ctx: 'Demand for a concert app is $p = 90 - q$, and each user costs €10. First many firms sell it, later only one.', ctxn: 'Demand for an app is p equals ninety minus q, and each user costs ten euros. First many firms sell it. Later there is only one.',
          fig: [...fx.axes, ln(fx.P(0, 90), fx.P(90, 0), 'blue'), ln(fx.P(0, 10), fx.P(93, 10), 'green'), text(fx.X(26), fx.Y(78), '$p = 90 - q$', 'blue', 18, 'l'), text(fx.X(6), fx.Y(10) - 14, 'cost $10$', 'green', 18, 'l')],
          parts: [
            { q: 'Find the price and quantity with many firms, and with one.', qn: 'Find the price and quantity with many firms, and then with one.', m: 4, a: ['B1 Many: $p = MC = 10$, $q = 80$', 'M1 One: $MR = 90 - 2q = 10$', 'A1 $q = 40$', 'A1 $p = 90 - 40 = 50$'],
              an: 'With many firms the price falls to cost: ten euros, eighty users. With one, ninety minus two q equals ten, so forty users, at ninety minus forty: fifty.' },
            { q: 'Find the deadweight loss of having one firm.', m: 2, a: ['M1 $\\tfrac12\\,(50 - 10)(80 - 40)$', 'A1 $= 800$'], an: 'The lost triangle is forty tall and forty wide. Half of sixteen hundred is eight hundred.' },
            { q: 'The state now taxes each user €8. How much does the lone firm add to its price? Compare with many firms.', qn: 'Now the state taxes each user eight euros. How much does the lone firm add to its price? Compare it with many firms.', m: 3, a: ['M1 $90 - 2q = 18$, so $q = 36$', 'A1 $p = 54$: up by only $4$', 'B1 With many firms: $p = 18$, up by all $8$'], w: 'MR is twice as steep, so half the tax shows in the price.',
              an: 'Its cost is now eighteen, so q is thirty six, and the price is fifty four. Up by four, only half the tax. With many firms the price goes up by all eight. Most people guess the other way round.' }] },
        { k: 'sum', p: ['Demand: what one more is worth. Supply: what it costs. They cross at the price', 'The crossing gives the largest total gain', 'A tax falls on the side that cannot walk away, and its loss grows with the square', 'One seller: $MR = MC$ for the quantity, demand for the price', 'Rivals push the price down towards cost'], at: [0, 1, 2, 3, 4],
          n: 'So: demand is what one more is worth, supply is what it costs, and they cross at the price. Stop there, and the total gain is largest. A tax opens a gap, and the side that can\'t walk away pays more of it. A lone seller stops too early and charges too much. Each rival brings the price back down.' }] },
    ],
  });
})();
