// Games, Money and Choices, topic 3: money (one long lesson, FORMAT.md section 7)
// Colours: money and the price gold, buyers and gains green, sellers blue, losses and mistakes rose, chance violet.
(function () {
  'use strict';
  const PI = Math.PI, r1 = v => Math.round(v * 10) / 10;
  const text = (x, y, s, col, px, al, at, more) => Object.assign({ t: 'text', x, y, s, col, px: px || 19, al: al || 'c', at }, more || {});
  const art = (x, y, paths, at, more) => Object.assign({ t: 'art', x, y, paths, at }, more || {});
  const line = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, more || {});
  const arrow = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, more || {});
  const rect = (x, y, w, h, col, fill, at, more) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, more || {});
  const circle = (x, y, r, col, fill, at, more) => Object.assign({ t: 'circle', x, y, r, col, fill, at }, more || {});
  const path = (pts, col, at, more) => Object.assign({ t: 'path', pts, col, at }, more || {});
  const S = (c, sp) => `(0.5+0.5*tanh(${sp || 4}*(t-${(+c).toFixed(2)})))`;         // 0, then 1, round second c

  // thirty days of doubling, in dollars
  const PAY = d => 2 ** (d - 1) / 100, DX = d => 78 + 25.5 * d, DH = v => Math.max(2, v / 5368709.12 * 330);
  const days = (a, b, at, dur) => ({ t: 'chart', x: DX(1) - 12.75, y: 150, w: 765, h: 330, max: 5368709.12, show: false, vals: Array.from({ length: 30 }, (_, i) => (i + 1 >= a && i + 1 <= b ? Math.max(PAY(i + 1), 26000) : 0)), col: 'gold', at, dur });

  // a hop from year to year, each one a doubling
  const YX = y => 160 + 18.5 * y;
  const hops = (n, T, y, col, at) => [line(YX(0), y, YX(36), y, 'axis', .2, { w: 1.8 }), ...Array.from({ length: Math.round(n) }, (_, i) => art(0, y, [{ d: `M${YX(i * T)} 0Q${YX((i + .5) * T)} ${-Math.min(92, 14 + 5 * T)} ${YX((i + 1) * T)} 0`, col, w: 3 }], at + i * .8 / n, { dur: .7 })),
    { t: 'mover', x: `${YX(0)}+${18.5 * 36}*(t/9-floor(t/9))`, y: `${y}-${(Math.min(92, 14 + 5 * T) / 2).toFixed(1)}*(1-(2*(36*(t/9-floor(t/9))/${T}-floor(36*(t/9-floor(t/9))/${T}+0.00001))-1)^2)`, r: 8, col, at: at + .9 }];
  const CAR = [{ d: 'M-34 10V-4Q-32 -9 -22 -10L-12 -24H12L24 -10Q34 -8 34 0V10Z', fill: '#c98f4e', col: 'ink', w: 2.2 }, { d: 'M-9 -20H-1V-10H-16ZM4 -20H11L18 -10H4Z', fill: '#16302a', col: '#16302a', w: 1 }, { d: 'M-19 3a7 7 0 1 0 .1 0M19 3a7 7 0 1 0 .1 0', fill: '#16241e', col: 'ink', w: 2 }];

  // the market: twelve people who want a mango, twelve who have one; 24 px for 1
  const BUY = [13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2], SELL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], STORM = [1, 3, 5, 7, 9, 11];
  const stand = (V, x0, dx, base, u, col, at, w = 20) => V.map((v, i) => line(x0 + dx * i, base - w / 2, x0 + dx * i, base - u * v + w / 2, col, at + .03 * i, { w, dur: .5 }));
  const DIMB = 'rgba(120,200,140,.28)', DIMS = 'rgba(140,190,240,.28)';
  // one stretch of time in which the price goes from a to b: who is happy with it lights up
  const deal = (a, b, at, until, o) => { const { bx, sx, dx, base, u, x1, x2, sellers = SELL, w = 20 } = o, P = `(${a}+${r1(b - a)}*${S(1, 3)})`, more = { dur: .05, w }; if (until != null) more.until = until; return [...BUY.map((v, i) => line(`${bx + dx * i}+3000*(0.5-0.5*sign(${v + .4}-${P}))`, base - w / 2, `${bx + dx * i}+3000*(0.5-0.5*sign(${v + .4}-${P}))`, base - u * v + w / 2, 'green', at, more)), ...sellers.map((v, i) => line(`${sx + dx * i}+3000*(0.5-0.5*sign(${P}-${v - .4}))`, base - w / 2, `${sx + dx * i}+3000*(0.5-0.5*sign(${P}-${v - .4}))`, base - u * v + w / 2, 'blue', at, more)), line(x1, `${base}-${u}*${P}`, x2, `${base}-${u}*${P}`, 'gold', at, Object.assign({}, more, { w: 4 }))]; };
  const BIG = { bx: 92, sx: 490, dx: 30, base: 462, u: 24, x1: 70, x2: 842 }, FIG = { bx: 590, sx: 795, dx: 16, base: 400, u: 17, x1: 576, x2: 892, sellers: STORM, w: 11 };

  // one sealed bid against three rivals anywhere from 0 to 100, worth 80 to you
  const BID = '(40-36*cos(0.7*t))';
  // the best rival bid, sweeping round 80; 12 px for 1
  const RX = v => 250 + 11.6 * (v - 50), RIV = '(77-22*cos(0.75*t))';

  // twelve guesses at a jar of 100 coins (they average exactly 100)
  const GUESS = [97, 62, 122, 103, 85, 137, 71, 108, 92, 131, 78, 114], GX = v => 330 + 6 * (v - 50);

  // the wheel: 37 pockets
  const wedge = (i, r0, r) => { const a = i / 37 * 2 * PI, b = (i + 1) / 37 * 2 * PI, p = (q, s) => `${r1(s * Math.cos(q))} ${r1(s * Math.sin(q))}`; return `M${p(a, r0)}L${p(a, r)}A${r} ${r} 0 0 1 ${p(b, r)}L${p(b, r0)}A${r0} ${r0} 0 0 0 ${p(a, r0)}Z`; };
  const pockets = k => Array.from({ length: 37 }, (_, i) => i).filter(i => (i === 0 ? 2 : i % 2) === k).map(i => wedge(i, 95, 160)).join('');

  // twelve players, each 10,000 spins of 1 on red: a real run with a fixed seed
  let seed = 20270101; const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let z = Math.imul(seed ^ seed >>> 15, 1 | seed); z = z + Math.imul(z ^ z >>> 7, 61 | z) ^ z; return ((z ^ z >>> 14) >>> 0) / 4294967296; };
  const LX = n => 100 + .049 * n, LY = v => 190 - .58 * v;
  const RUNS = Array.from({ length: 12 }, () => { let m = 0; const P = [[LX(0), LY(0)]]; for (let n = 1; n <= 10000; n++) { m += rnd() < 18 / 37 ? 1 : -1; if (n % 125 === 0) P.push([r1(LX(n)), r1(LY(m))]); } return P; });

  const ROW = [8, 12, 18, 27], RY = [150, 245, 340, 435], PX = (n, i) => 480 - (n - 1) * 15 + 30 * i;

  BVL.add('gm-t3', {
    title: 'Money', challenge: true,
    intro: 'A cent that doubles, a price that nobody sets, an auction where honesty wins, and a casino that lives on three cents in a dollar. Four rules about money, and what each one does when it is used again and again.',
    chapters: [
      { t: 'One cent, or a million?', sub: 'An offer for thirty days', s: [
        { k: 'draw', h: 'Thirty days of doubling',
          n: "I'll give you a million dollars, today. Or one cent today, two cents tomorrow, then four, doubling for thirty days. Which one? On day ten, the cents pay five dollars twelve. On day twenty, about five thousand. You look like a fool. Now watch the last three days. Day twenty eight alone pays more than the million. Day thirty pays five of them. In all, you'd have ten point seven million dollars.",
          items: [
            line(84, 480, 860, 480, 'axis', 1, { w: 2 }), ...[1, 10, 20, 30].map(d => text(DX(d), 502, `day ${d}`, 'dim', 17, 'c', 1)),
            line(84, 480 - r1(DH(1e6)), 860, 480 - r1(DH(1e6)), 'blue', 0, { dash: [9, 7], w: 3 }), text(92, 396, 'a million, today', 'blue', 21, 'l', 0),
            days(1, 10, 1, 1.6), days(11, 20, 4, 1.6), days(21, 27, 6, 1.6), days(28, 28, 7, 1.2), days(29, 29, 7.8, .8), days(30, 30, 8, 1.4),
            text(DX(10), 456, '5.12', 'gold', 20, 'c', 3, { until: 7 }), text(DX(20), 456, '5,243', 'gold', 20, 'c', 4, { until: 9 }), text(DX(28) - 18, 372, '1.3 million', 'gold', 21, 'r', 7), text(DX(30) - 50, 166, '5.4 million', 'gold', 24, 'r', 8),
            text(300, 180, 'all thirty days', 'ink', 22, 'c', 9), text(300, 222, '10.7 million dollars', 'green', 34, 'c', 9) ] },
        { k: 'pts', h: 'By the end you can', p: ['Say in your head how long money takes to double', 'Find a market price, and what a storm does to it', 'Bid well in two kinds of auction', 'Show why no betting system beats the wheel'], at: [1, 1.6, 2, 3],
          n: "So with money, look at the rule, and ask what it does when it's repeated. That tells you how savings grow, and where a price comes from. It even tells you what to bid. And it tells you why a casino never needs luck." },
        { k: 'q', q: 'A water lily covers twice as much of a pond every day. On day 30 the pond is full. On which day did it cover one eighth?', qn: 'A water lily covers twice as much of a pond each day. On day thirty, the pond is full. On which day did it cover one eighth?', o: ['About day 4', 'Day 15', 'Day 26', 'Day 27'], c: 3, a: 'Day 27',
          fig: [circle(750, 290, 150, 'blue', '#173f4c', 0, { w: 3 }), art(750, 290, [{ d: 'M0 0L0 -150A150 150 0 0 1 106 -106Z', fill: '#5f9a58', col: 'green', w: 2.5 }], 0), text(750, 470, 'one eighth, on day …?', 'green', 20, 'c', 0)],
          w: ['Walk back from the end: full on 30, half on 29, a quarter on 28, an eighth on 27', 'Day 4 is $30\\div8$: that is for something that grows by the same amount each day', 'Day 15 is half the time, not half the pond', 'Day 26 halves once too often: a sixteenth'],
          an: "Day twenty seven. Walk back from the end: half on twenty nine, a quarter on twenty eight, an eighth on twenty seven. Day four would be right if it grew by the same amount each day." } ] },

      { t: 'Interest on interest', sub: 'The same trick, slower', s: [
        { k: 'draw', h: 'One thousand at five per cent',
          n: "A bank doesn't double your money every day. It adds, say, five per cent a year. A thousand becomes a thousand and fifty. Next year you get five per cent of that: fifty two fifty. Two and a half dollars more. How boring! Now leave it alone. With fifty a year, you'd climb this straight line. With interest on interest, you get this. Doubled after fourteen years. Doubled again after twenty eight. And after forty two years, nearly eight times what you put in.",
          items: [
            { t: 'graph', x: 120, y: 130, w: 500, h: 345, xr: [0, 42], yr: [0, 8], fns: [{ f: '1+0.05*x', col: 'dim', dash: [8, 6], w: 3.4 }], at: 6, xt: [], yt: [] },
            { t: 'graph', x: 120, y: 130, w: 500, h: 345, xr: [0, 42], yr: [0, 8], fns: [{ f: '1.05^x', col: 'gold', w: 5 }], at: 7, dur: 3, trace: { f: 0, x: '21-21*cos(0.6*t)' } },
            text(132, 122, 'thousands', 'dim', 18, 'l', 6), text(634, 500, 'years', 'dim', 18, 'l', 6), ...[[14, 2], [28, 4], [42, 8]].flatMap(([x, y], i) => [text(120 + 500 * x / 42, 496, String(x), 'ink', 19, 'c', 8 + i), line(120, 475 - 43.1 * 1.05 ** x, 120 + 500 * x / 42, 475 - 43.1 * 1.05 ** x, 'green', 8 + i, { dash: [5, 6], w: 2 }), text(108, 475 - 43.1 * 1.05 ** x, `${[2, 4, '7.8'][i]}`, 'green', 21, 'r', 8 + i)]), text(108, 432, '1', 'dim', 19, 'r', 6),
            text(600, 320, 'straight', 'dim', 19, 'c', 6), text(690, 150, 'start: 1,000', 'ink', 21, 'l', 1), text(690, 195, 'year 1: $+50$', 'gold', 23, 'l', 2), text(690, 235, 'year 2: $+52.50$', 'gold', 23, 'l', 3), text(660, 410, '$S\\times1.05^{\\,n}$', 'gold', 25, 'l', 7), text(660, 447, '$S$: start, $n$: years', 'dim', 18, 'l', 7) ] },
        { k: 'draw', h: 'The rule of 72',
          n: "How long until it doubles? Divide seventy two by the percentage. At two per cent, thirty six years. At six per cent, twelve, so three hops in the same time. At nine per cent, eight years. And at twenty four per cent, every three years. Many credit cards charge about that. Same magic, working against you! Owe a thousand, pay nothing, and in three years it's about two.",
          items: [
            text(480, 108, 'each hop: times 2', 'dim', 18, 'c', 2), ...hops(1, 36, 205, 'green', 2), ...hops(3, 12, 295, 'blue', 3), ...hops(4, 8, 385, 'violet', 4), art(0, 385, [{ d: `M${YX(32)} 0Q${YX(34)} -27 ${YX(36)} -27`, col: 'violet', w: 3 }], 4.8), ...hops(12, 3, 465, 'rose', 5),
            ...[[205, '2%', 'green', 2, '36 years'], [295, '6%', 'blue', 3, '12 years'], [385, '9%', 'violet', 4, '8 years'], [465, '24%', 'rose', 5, '3 years']].flatMap(([y, s, c, at, z]) => [text(138, y - 8, s, c, 25, 'r', at), text(842, y - 8, z, c, 19, 'l', at)]),
            ...[0, 12, 24, 36].map(y => text(YX(y), 496, y === 36 ? '36 years' : String(y), 'dim', 17, 'c', .2)) ] },
        { k: 'q', q: 'You put in $500$ at $6\\%$ a year and leave it. About how much is it after $36$ years?', qn: 'You put in five hundred at six per cent, and leave it. About how much is it after thirty six years?', o: ['$1{,}500$', '$1{,}580$', '$3{,}000$', '$4{,}000$'], c: 3, a: 'About $4{,}000$',
          w: ['$72\\div6=12$ years, so three doublings: $500\\to1000\\to2000\\to4000$', '$1{,}500$ is three times: three doublings are $\\times8$, not $\\times3$', '$1{,}580$ adds $30$ every year, as if the interest earned nothing', '$3{,}000$ is $\\times6$: that is $2+2+2$, but doublings multiply'],
          an: "About four thousand. It doubles every twelve years, so three times: one thousand, two, four. Three doublings are times eight, not three, and not six. Fifteen hundred and eighty forgets that the interest earns interest." },
        { k: 'calc', h: 'Ten years against thirty', q: 'Aisha saves $1{,}200$ a year from 20 to 30, then never again. Ben saves $1{,}200$ a year from 30 to 60. Both get $7\\%$. Ten years of saving make a pile of about $16{,}600$. Who has more at 60?', qn: 'Aisha saves twelve hundred a year from twenty to thirty, and then never again. Ben saves the same from thirty to sixty. Both get seven per cent. Ten years of saving make a pile of about sixteen thousand six hundred. Who has more at sixty?',
          fig: [
            line(585, 462, 925, 462, 'axis', 0, { w: 2.4 }), text(670, 484, 'Aisha', 'gold', 20, 'c', 0), text(840, 484, 'Ben', 'blue', 20, 'c', 0),
            ...Array.from({ length: 8 }, (_, i) => rect(620, 424 - 38 * i, 100, 32, 'gold', i ? 'rgba(232,189,98,.35)' : 'rgba(232,189,98,.75)', 0, i ? { step: 2 } : {})),
            ...Array.from({ length: 7 }, (_, i) => rect(790, 424 - 38 * i, 100, 32, 'blue', [0, 4, 6].includes(i) ? 'rgba(140,190,240,.75)' : 'rgba(140,190,240,.3)', 0, { step: 3 })), text(670, 440, '16,600', 'ink', 19, 'c', 0), text(670, 136, '8 piles', 'gold', 21, 'c', 0, { step: 2 }), text(840, 174, '$4+2+1$', 'blue', 21, 'c', 0, { step: 3 }) ],
          steps: [
            { s: 'Paid in: Aisha $12{,}000$, Ben $36{,}000$', why: '10 years against 30', n: 'Ben pays in three times as much. Surely he wins?' },
            { s: 'Doubling time: $72\\div7\\approx10$ years', why: 'so count in steps of ten years', n: 'At seven per cent, money doubles in about ten years. So count in tens. Aisha has one pile, at thirty.' },
            { s: 'Aisha, 30 to 60: $1\\to2\\to4\\to8$ piles', why: 'three doublings', n: 'It has thirty years to grow. Two piles, four, eight.' },
            { s: 'Ben: $4+2+1=7$ piles', why: 'his first pile doubles twice, the next once, the last not at all', n: "Ben makes three piles. The first doubles twice: four. The second once: two. The third hasn't had time. Seven." },
            { s: 'Exactly: about $126{,}000$ and $113{,}000$', why: 'interest worked out year by year', n: 'Worked out exactly: a hundred and twenty six thousand, against a hundred and thirteen. Aisha wins with a third of the money, because hers started first.' } ] } ] },

      { t: 'The other side', sub: 'What growth can take away', s: [
        { k: 'draw', h: 'A million, forty years later',
          n: "Prices grow by the same rule. Put a million in a drawer. Today it buys ten cars. Now let prices rise by three per cent a year, and keep an eye on the cars. Forty years go by. The million is still a million. But it buys three cars. So at two per cent, with prices at three, your savings shrink while the number goes up.",
          items: [
            art(185, 225, [{ d: 'M-105 -48H105V48H-105Z', fill: '#4f7d5e', col: 'ink', w: 3 }, { d: 'M-92 -36H92V36H-92Z', col: 'rgba(240,244,232,.5)', w: 1.6 }], 1), text(185, 225, '1,000,000', 'ink', 27, 'c', 1), text(185, 300, 'still a million', 'green', 20, 'c', 5),
            ...Array.from({ length: 7 }, (_, j) => { const i = j + 3; return art(400 + 105 * (i % 5), 180 + 95 * Math.floor(i / 5), [{ d: CAR[0].d, col: 'rgba(159,179,164,.45)', w: 1.6 }], 2, { s: 1.35 }); }),
            ...Array.from({ length: 10 }, (_, i) => { const x = 400 + 105 * (i % 5), y = 180 + 95 * Math.floor(i / 5), c = 7.2 + Math.atanh(Math.log(10 / (i + .5)) / Math.log(1.03) / 20 - 1 || 0) / .42; return i < 3 ? [art(x, y, CAR, 2, { s: 1.35 })] : [art(x, y, CAR, 2, { s: 1.35, until: 3 }), art(`${x}+3000*(0.5+0.5*sign(t-${(c + .7).toFixed(2)}))`, y, CAR, 3, { s: `1.35*(1-${S(c, 4)})`, dur: .05 })]; }).flat(),
            line(120, 420, 840, 420, 'axis', 3, { w: 3 }), ...[0, 10, 20, 30, 40].flatMap(y => [line(120 + 18 * y, 412, 120 + 18 * y, 428, 'dim', 3), text(120 + 18 * y, 446, y ? String(y) : 'today', 'dim', 18, 'c', 3)]), text(840, 390, 'years', 'dim', 18, 'c', 3), { t: 'mover', x: `120+720*(0.5+0.5*tanh(0.42*(t-7.2)))`, y: 420, r: 11, col: 'gold', at: 3 },
            text(480, 500, 'money $+2\\%$, prices $+3\\%$: you can buy less each year', 'rose', 22, 'c', 7) ] },
        { k: 'draw', h: 'Fifty per cent in forty five days',
          n: "In nineteen twenty, Charles Ponzi promised fifty per cent, in forty five days. The first people really got it. Look where it came from. To pay one and a half for every one, he needs one and a half times as many new people. Eight are paid by twelve. Twelve are paid by eighteen. Eighteen need twenty seven. It's growth again, but in people, and you run out of those. The last row pays, and gets nothing.",
          items: [
            ...ROW.map((n, k) => ({ t: 'people', x: PX(n, 0), y: RY[k], n, per: n, gap: 30, size: 30, mark: n, col: ['green', 'green', 'green', 'rose'][k], at: [1, 4, 5, 6][k] })),
            ...[0, 1, 2].flatMap(k => Array.from({ length: ROW[k + 1] }, (_, i) => ({ t: 'mover', x: `${PX(ROW[k + 1], i)}+${r1(PX(ROW[k], Math.floor(i / 1.5)) - PX(ROW[k + 1], i))}*(t/2.6-floor(t/2.6))`, y: `${RY[k + 1] - 22}-50*(t/2.6-floor(t/2.6))`, r: 4.5, col: 'gold', at: [4, 5, 6][k] + .3 }))),
            ...ROW.map((n, k) => text(46, RY[k], String(n), ['green', 'green', 'green', 'rose'][k], 26, 'c', [1, 4, 5, 6][k])), text(700, 150, 'paid', 'green', 20, 'l', 1), text(480, 500, 'the last row: paid in, nothing back', 'rose', 22, 'c', 8), text(800, 245, '$\\times1.5$', 'gold', 24, 'l', 3) ] } ] },

      { t: 'A price nobody sets', sub: 'Two crowds and a mango', s: [
        { k: 'draw', h: 'Who stays, who goes home?',
          n: "Here are twelve people who want a mango. The first would pay thirteen, the last only two. And twelve who have one to sell. The first would take one for it, the last wants twelve. Now try a price: ten. Ten sellers are happy, but only four buyers. Six mangoes are left over, so somebody asks for less. Try four. Now ten want one, and four will sell. There's a queue, and somebody offers more. At seven, seven buy and seven sell. Nobody has a reason to move.",
          items: [
            ...stand(BUY, BIG.bx, 30, 462, 24, DIMB, 0), ...stand(SELL, BIG.sx, 30, 462, 24, DIMS, 2), text(257, 490, 'would pay', 'green', 20, 'c', .3), text(655, 490, 'want at least', 'blue', 20, 'c', 2.2), text(92, 132, '13', 'green', 20, 'c', 1), text(422, 394, '2', 'green', 20, 'c', 1), text(490, 420, '1', 'blue', 20, 'c', 3), text(820, 156, '12', 'blue', 20, 'c', 3),
            ...deal(13, 10, 4, 7, BIG), text(852, 222, 'price 10', 'gold', 21, 'l', 4, { until: 7 }), text(405, 190, '4 buyers', 'green', 22, 'c', 5, { until: 7 }), text(570, 190, '10 sellers', 'blue', 22, 'c', 5, { until: 7 }),
            ...deal(10, 4, 7, 10, BIG), text(852, 366, 'price 4', 'gold', 21, 'l', 7, { until: 10 }), text(405, 190, '10 buyers', 'green', 22, 'c', 8, { until: 10 }), text(570, 190, '4 sellers', 'blue', 22, 'c', 8, { until: 10 }),
            ...deal(4, 7, 10, null, BIG), text(852, 294, 'price 7', 'gold', 23, 'l', 10), text(405, 190, '7 buyers', 'green', 22, 'c', 10), text(570, 190, '7 sellers', 'blue', 22, 'c', 10) ] },
        { k: 'draw', h: 'Who gains, and how much?',
          n: "Put the two crowds on top of each other. The first buyer would have paid thirteen. He pays seven, so he's six better off. The seller would have taken one. She gets seven, so she's six better off as well. Add up every gap, and you get forty two. No other price gives more: go too far up or down, and good swaps stop happening. The price doesn't change what a swap is worth. It only shares it out.",
          items: [
            ...[0, 1, 2, 3, 4, 5].flatMap(i => { const x = 130 + 62 * i, at = i ? 5 + i * .15 : 2; return [rect(x - 22, 480 - 26 * BUY[i], 44, 26 * (BUY[i] - 7), 'green', 'rgba(120,200,140,.4)', i ? at : 2, { lw: 1 }), rect(x - 22, 480 - 26 * 7, 44, 26 * (7 - SELL[i]), 'blue', 'rgba(140,190,240,.4)', i ? at : 4, { lw: 1 }), text(x, 480 - 26 * 7 + (BUY[i] - 7 < 1 ? 0 : 0) + 22, '', 'ink', 18, 'c', at)]; }),
            ...BUY.map((v, i) => line(104 + 62 * i, 480 - 26 * v, 156 + 62 * i, 480 - 26 * v, 'green', .2 + .05 * i, { w: 6, dur: .4 })), ...SELL.map((v, i) => line(104 + 62 * i, 480 - 26 * v, 156 + 62 * i, 480 - 26 * v, 'blue', .2 + .05 * i, { w: 6, dur: .4 })),
            line(90, 298, 850, 298, 'gold', 2, { w: 3.5 }), text(858, 298, '7', 'gold', 25, 'l', 2), line(90, 480, 850, 480, 'axis', 0, { w: 2 }), text(92, 142, '13', 'green', 20, 'r', 1), text(92, 454, '1', 'blue', 20, 'r', 3), text(130, 220, '6', 'ink', 24, 'c', 2.5), text(130, 375, '6', 'ink', 24, 'c', 4.5), text(840, 406, 'would pay', 'green', 19, 'c', .5), text(840, 142, 'want', 'blue', 19, 'c', .5),
            text(520, 128, '$12+10+8+6+4+2+0=42$', 'gold', 25, 'c', 5.6), text(480, 506, 'twelve buyers and twelve sellers, in order', 'dim', 18, 'c', .5) ] },
        { k: 'calc', h: 'After the storm', q: 'A storm leaves six sellers, who want at least $1, 3, 5, 7, 9$ and $11$. The twelve buyers are the same. What is the new price? What happens if a law holds it at $7$?', qn: 'A storm leaves only six sellers, who want at least one, three, five, seven, nine and eleven. The twelve buyers are the same. What is the new price? And what happens if a law holds it at seven?',
          fig: [
            ...stand(BUY, FIG.bx, 16, 400, 17, DIMB, 0, 11), ...stand(STORM, FIG.sx, 16, 400, 17, DIMS, 0, 11), text(678, 424, 'buyers', 'green', 19, 'c', 0), text(835, 424, 'sellers', 'blue', 19, 'c', 0),
            ...deal(7, 7, 0, null, FIG).map(i => Object.assign(i, { step: 0, until: undefined })), ...deal(7, 9, 0, null, FIG).map(i => Object.assign(i, { step: 2 })), text(900, 247, '9', 'gold', 24, 'l', 0, { step: 2 }), text(900, 281, '7', 'gold', 20, 'l', 0, { step: 0 }) ],
          steps: [
            { s: 'At $7$: buyers $13\\ldots7$, so $7$. Sellers $1,3,5,7$, so $4$', why: 'count who is happy with the old price', n: 'At the old price, seven still want one. Only four will sell. So three are missing.' },
            { s: 'At $8$: $6$ buyers, $4$ sellers. Still too few', why: 'the price climbs', n: 'At eight, one buyer gives up. Six against four.' },
            { s: 'At $9$: $5$ buyers, $5$ sellers', why: 'one more buyer leaves, one more seller comes', n: 'At nine, another one leaves, and a fifth seller thinks: now it is worth it. Five and five.' },
            { s: 'Held at $7$: $4$ mangoes, $7$ people', why: 'three go home without, and one mango stays away', n: "With the law, it stays at seven. Four mangoes, seven people. Who gets them? Whoever came first, or knows the seller. And the fifth mango never turns up." } ] },
        { k: 'draw', h: 'A price is a message',
          n: "So a price is a message. There's a frost in Brazil, and coffee gets dearer. A student in Kuala Lumpur sees it, and has tea instead. A farmer in another country sees it, and sells more. Neither of them has heard about the frost. But there are things this message leaves out. It asks who can pay, not who is hungry. And the smoke from the factory isn't in it at all.",
          items: [ { t: 'boxes', at: 1, px: 20, list: [
              { x: 160, y: 230, w: 190, h: 76, s: 'frost in Brazil', col: 'blue', at: 1 }, { x: 440, y: 230, w: 210, h: 84, s: 'coffee gets dearer', col: 'gold', big: true, at: 1.5 }, { x: 760, y: 150, w: 260, h: 76, s: 'student: tea today', col: 'green', at: 2 }, { x: 760, y: 305, w: 260, h: 76, s: 'farmer far away: sell more', col: 'green', at: 3 },
              { x: 270, y: 450, w: 340, h: 70, s: 'who is hungry, but has no money', col: 'rose', at: 6 }, { x: 690, y: 450, w: 340, h: 70, s: 'who breathes the smoke', col: 'rose', at: 7 } ],
              links: [{ a: 0, b: 1, at: 1.5 }, { a: 1, b: 2, col: 'gold', at: 2 }, { a: 1, b: 3, col: 'gold', at: 3 }] }, text(584, 160, 'use less', 'gold', 19, 'c', 2), text(620, 308, 'bring more', 'gold', 19, 'r', 3), text(480, 385, 'not in the message:', 'rose', 21, 'c', 5),
            ...[[550, 202, 75, -19], [550, 256, 75, 17]].map(([x, y, dx, dy], i) => ({ t: 'mover', x: `${x}+${dx}*(0.6*t-floor(0.6*t))`, y: `${y}+${dy}*(0.6*t-floor(0.6*t))`, r: 6, col: 'gold2', at: 2 + i })), { t: 'mover', x: '257+76*(0.6*t-floor(0.6*t))', y: 230, r: 6, col: 'gold2', at: 1.7 } ] },
        { k: 'tip', warn: true, h: 'Balanced is not the same as fair', wrong: 'The market found the price, so it is a fair price.', p: 'The market says that buyers and sellers match. Whether that is fair is another question, and people have to answer it.', strikeAt: 1,
          n: "The market found this price, so it must be fair? No. It only says that the two crowds match. Fair is another question." },
        { k: 'q', q: 'Buyers would pay $11, 9, 6, 4$. Sellers want at least $2, 5, 8, 10$. How large can the gains be in all?', qn: 'Four buyers would pay eleven, nine, six and four. Four sellers want at least two, five, eight and ten. How large can all the gains together be?', o: ['$5$', '$11$', '$13$', 'Depends on price'], c: 2, a: '$13$',
          fig: [line(590, 440, 920, 440, 'axis', 0, { w: 2 }), ...[[11, 2], [9, 5], [6, 8], [4, 10]].flatMap(([b, c], i) => { const x = 632 + 82 * i; return [rect(x - 28, 440 - 26 * b, 26, 26 * b, 'green', 'rgba(120,200,140,.45)', 0), rect(x + 2, 440 - 26 * c, 26, 26 * c, 'blue', 'rgba(140,190,240,.45)', 0), text(x - 15, 440 - 26 * b - 15, String(b), 'green', 20, 'c', 0), text(x + 15, 440 - 26 * c - 15, String(c), 'blue', 20, 'c', 0)]; }), text(660, 464, 'would pay', 'green', 19, 'c', 0), text(840, 464, 'want at least', 'blue', 19, 'c', 0)],
          w: ['Pair them up in order: $11-2=9$ and $9-5=4$. Together $13$', 'The third pair would be $6-8$: a loss, so they should not swap. Forcing it gives $11$', '$5$ is all four pairs, $30-25$', 'The price only shares out each gap between the two'],
          an: "Thirteen. Eleven minus two is nine, nine minus five is four. Stop there: the next pair would lose two, and that's how people get eleven." } ] },

      { t: 'Say what it is worth', sub: 'Two auctions, one small change', s: [
        { k: 'draw', h: 'Pay what you bid',
          n: "A bicycle is worth eighty to you. Bids go into sealed envelopes. The highest wins, and pays what it says. If you bid eighty, you gain nothing, even when you win. So bid less. But how much less? Bid low, and you'd gain a lot, but you hardly ever win. Say there are three rivals, each anywhere from zero to a hundred. Multiply the gain by the chance, and watch the curve. It's highest at sixty. Three quarters of what it's worth.",
          items: [
            { t: 'graph', x: 110, y: 140, w: 440, h: 330, xr: [0, 80], yr: [0, 5], fns: [{ f: '(80-x)*(x/100)^3', col: 'gold', w: 5 }], at: 7, dur: 2, xt: [], yt: [] }, circle(`110+5.5*${BID}`, `470-66*(80-${BID})*(${BID}/100)^3`, 9, 'gold2', 'gold2', 8, { w: 1, dur: .3 }), ...[20, 40, 60, 80].map(v => text(110 + 5.5 * v, 494, String(v), 'dim', 18, 'c', 7)), text(330, 518, 'your bid', 'dim', 18, 'c', 7), text(122, 128, 'average gain', 'gold', 20, 'l', 7),
            line(440, 470, 440, 470 - 66 * 4.32, 'green', 9, { dash: [6, 6], w: 2.6 }), text(440, 160, 'bid 60', 'green', 23, 'c', 9),
            text(760, 128, 'worth 80 to you', 'ink', 22, 'c', 0), ...[690, 840].map(x => line(x, 456, x, 182, 'rgba(159,179,164,.22)', 6, { w: 30 })), line(690, 456, 690, `456-3.425*(80-${BID})`, 'green', 6, { w: 30, dur: .05 }), line(840, 456, 840, `456-274*(${BID}/100)^3`, 'violet', 6, { w: 30, dur: .05 }), ...[[690, '80', 'green'], [840, '100%', 'violet']].flatMap(([x, s, c]) => [text(x + 26, 182, s, c, 18, 'l', 6), text(x + 26, 456, '0', c, 18, 'l', 6)]), text(690, 494, 'gain', 'green', 18, 'c', 6), text(840, 494, 'chance', 'violet', 18, 'c', 6) ] },
        { k: 'draw', h: 'Pay the second price',
          n: "Now change one thing. The highest bid still wins, but it pays the second highest. A present for the buyer? Let the best rival bid move about, and try three bids. Bid seventy, and there's a stretch where you miss it, though you'd gladly have paid that. Bid ninety, and there's a stretch where you win and pay more than it's worth to you. Bid exactly eighty, and both mistakes are gone. So don't spy, don't calculate. Just tell the truth.",
          items: [
            ...[[190, 70, 4], [290, 90, 5], [390, 80, 6]].flatMap(([y, b, at]) => [text(225, y, `bid ${b}`, 'ink', 23, 'r', at), line(RX(50), y, RX(Math.min(b, 80)), y, 'green', at, { w: 26 }), line(RX(b), y, RX(100), y, 'rgba(159,179,164,.3)', at, { w: 26 }), circle(RX(b), y, 8, 'ink', 'ink', at)]),
            line(RX(70), 190, RX(80), 190, 'violet', 4.4, { w: 26 }), line(RX(80), 290, RX(90), 290, 'rose', 5.4, { w: 26 }), circle(RX(70), 190, 8, 'ink', 'ink', 4.4), circle(RX(90), 290, 8, 'ink', 'ink', 5.4), text(RX(80) - 8, 156, 'missed a bargain', 'violet', 19, 'r', 4.4), text(RX(80) + 8, 256, 'paid too much', 'rose', 19, 'l', 5.4), text(RX(65), 356, 'win, and pay less than 80', 'green', 19, 'c', 6), text(RX(90), 356, 'let it go', 'dim', 19, 'c', 6),
            line(RX(80), 128, RX(80), 450, 'gold', 0, { dash: [7, 6], w: 2.4 }), text(RX(80), 112, 'worth 80', 'gold', 19, 'c', 0), line(RX(50), 450, RX(100), 450, 'axis', 3, { w: 2 }), ...[50, 60, 70, 80, 90, 100].map(v => text(RX(v), 474, String(v), 'dim', 17, 'c', 3)), line(`250+11.6*(${RIV}-50)`, 130, `250+11.6*(${RIV}-50)`, 450, 'blue', 3, { w: 3.5, dur: .1 }), circle(`250+11.6*(${RIV}-50)`, 450, 10, 'blue', 'blue', 3, { dur: .1 }), text(RX(75), 504, 'the best rival bid: what you would pay', 'blue', 20, 'c', 3) ] },
        { k: 'q', q: 'Second-price auction. A game is worth $80$ to you, but you bid $90$. The other bids are $85$ and $72$. What happens?', qn: 'A second price auction. A game is worth eighty to you, but you bid ninety. The others bid eighty five and seventy two. What happens?', o: ['You win, pay $90$ and lose $10$', 'You win, pay $85$ and lose $5$', 'You win, pay $72$ and gain $8$', 'You win, pay $80$ and lose nothing'], c: 1, a: 'You win, pay $85$, lose $5$',
          fig: [line(740, 440, 740, 130, 'axis', 0, { w: 3 }), ...[[90, 'you: 90', 'gold', 'l'], [85, '85', 'blue', 'l'], [72, '72', 'blue', 'l'], [80, 'worth 80', 'green', 'r']].flatMap(([v, s, c, al]) => [circle(740, 440 - 14 * (v - 70), 10, c, c, 0), text(740 + (al === 'l' ? 24 : -24), 440 - 14 * (v - 70), s, c, 21, al, 0)])],
          w: ['The second highest bid of all is $85$, and that is the price', '$90$ is the rule of the other auction', '$72$ is the third highest bid', 'Nobody knows that it is worth $80$ to you, so nothing stops the price there'],
          an: "You win, pay eighty five, and lose five. Seventy two is third, not second. Bid eighty, and you go home with nothing, which is five better." },
        { k: 'draw', h: "The winner's curse",
          n: "Now a jar of coins, and nobody knows how many. Twelve people guess. Some are too low, some too high. On average they say exactly a hundred, and that's right. But who wins? Not the average. The highest guess wins, and it's a hundred and thirty seven. If he pays that, he's thirty seven down. So if you win against many who knew as much as you, ask what they saw that you didn't.",
          items: [
            art(150, 320, [{ d: 'M-58 -110H58V-88Q84 -70 84 -40V90Q84 116 56 116H-56Q-84 116 -84 90V-40Q-84 -70 -58 -88Z', fill: 'rgba(200,225,235,.12)', col: 'ink', w: 3.4 }, { d: 'M-64 -130H64V-108H-64Z', fill: '#8a6a3c', col: 'ink', w: 2.6 }], 0), ...Array.from({ length: 100 }, (_, i) => circle(86 + 14.2 * (i % 10), 424 - 14.2 * Math.floor(i / 10), 6.4, '#8a6a2c', 'gold', .1 + i * .007, { w: 1.4, dur: .25 })), text(150, 470, '100 coins', 'dim', 19, 'c', 4),
            line(GX(50), 400, GX(145), 400, 'axis', 2, { w: 2.4 }), ...[60, 80, 100, 120, 140].map(v => text(GX(v), 424, String(v), 'dim', 18, 'c', 2)), text(GX(97), 452, 'what they guess', 'dim', 19, 'c', 2),
            ...GUESS.map((v, i) => circle(GX(v), `388-${178 - (i % 4) * 8}*(1-${S(.35 + i * .22, 4)})`, 10, v > 100 ? 'rose' : 'blue', v > 100 ? 'rose' : 'blue', 2, { w: 1, dur: .2 })), line(GX(100), 400, GX(100), 250, 'green', 4, { dash: [7, 6], w: 3 }), text(GX(100), 232, 'the truth, and the average', 'green', 20, 'c', 4),
            circle(GX(137), 388, 19, 'gold', null, 7, { w: 4 }), text(GX(137), 346, 'wins', 'gold', 23, 'c', 7), { t: 'brace', x1: GX(100), y1: 310, x2: GX(137), y2: 310, col: 'rose', at: 8 }, text(GX(118.5), 286, '37 too much', 'rose', 22, 'c', 8) ] } ] },

      { t: 'Three cents in a dollar', sub: 'Why a casino needs no luck', s: [
        { k: 'draw', h: 'What is one bet worth?',
          n: "Here's a roulette wheel. Eighteen red pockets, eighteen black, and one green. You bet a dollar on red. Eighteen times out of thirty seven, you win one. Nineteen times, you lose one. So on average, you lose one thirty seventh of a dollar. That's not even three cents. This is the expected value: every result times its chance, all added up. That one green pocket pays for the building, the lights, and your free drink.",
          items: [
            art(235, 315, [{ d: 'M0 -172a172 172 0 1 0 .1 0', fill: '#5b4226', col: 'gold', w: 4 }, { d: pockets(1), fill: '#b9443c', col: 'ink', w: .8 }, { d: pockets(0), fill: '#14201c', col: 'ink', w: .8 }, { d: pockets(2), fill: '#4da45f', col: 'ink', w: .8 }, { d: 'M0 -95a95 95 0 1 0 .1 0', fill: '#7a5a34', col: 'ink', w: 2 }, { d: 'M0 -70V70M-70 0H70', col: 'gold', w: 5 }, { d: 'M0 -18a18 18 0 1 0 .1 0', fill: '#e8bd62', col: 'ink', w: 2 }], 0, { rot: '28*t' }),
            circle('235+142*cos(1.15*t)', '315-142*sin(1.15*t)', 9, '#ffffff', '#ffffff', 0, { w: 1 }),
            text(480, 140, '18 red, 18 black, 1 green', 'ink', 22, 'l', 1), text(480, 205, 'win 1', 'green', 21, 'l', 3), line(590, 205, 770, 205, 'green', 3, { w: 28 }), text(796, 205, '18 of 37', 'green', 20, 'l', 3), text(480, 255, 'lose 1', 'rose', 21, 'l', 4), line(590, 255, 780, 255, 'rose', 4, { w: 28 }), text(806, 255, '19 of 37', 'rose', 20, 'l', 4),
            text(480, 335, '$\\dfrac{18}{37}\\times1-\\dfrac{19}{37}\\times1=-\\dfrac1{37}$', 'gold', 27, 'l', 5), text(480, 400, 'about $-2.7$ cents', 'gold', 24, 'l', 6), text(480, 455, 'expected value:', 'ink', 21, 'l', 7), text(480, 485, 'each result $\\times$ its chance, added up', 'ink', 20, 'l', 7) ] },
        { k: 'draw', h: 'Twelve players, ten thousand spins',
          n: "So why does anyone play? Because on one evening, luck is much bigger than three cents. Here are twelve players, a dollar on red each time. After a hundred spins, about seven in twenty are ahead. They tell their friends. After a thousand, about four in twenty. After ten thousand, no one. Luck does grow, but only like the square root of the spins. The loss grows with the spins themselves. Give it time, and it always wins.",
          items: [
            line(100, 190, 606, 190, 'ink', 2, { w: 2 }), line(100, 130, 100, 490, 'axis', 2, { w: 2 }), text(108, 116, 'dollars won or lost', 'dim', 18, 'l', 2), text(90, 190, '0', 'dim', 18, 'r', 2), text(90, LY(-250), '−250', 'dim', 17, 'r', 2), text(90, LY(-500), '−500', 'dim', 17, 'r', 2), text(604, 506, '10,000 spins', 'dim', 18, 'r', 2),
            ...RUNS.map((P, i) => path(P, ['rgba(232,189,98,.85)', 'rgba(140,190,240,.85)', 'rgba(200,170,240,.85)', 'rgba(120,200,140,.85)'][i % 4], 3, { w: 2, dur: 11 })), line(LX(0), LY(0), LX(10000), LY(-270.3), 'rose', 9, { w: 5, dash: [12, 8], dur: 2 }), text(LX(3400), LY(-330), 'the 2.7 cents, added up', 'rose', 19, 'c', 9),
            ...[[150, '100 spins', 7, 4], [260, '1,000 spins', 4, 6], [370, '10,000 spins', 0, 7]].flatMap(([y, s, m, at]) => [text(650, y, s, 'ink', 20, 'l', at), text(905, y, m ? `${m} ahead` : 'none', m ? 'green' : 'rose', 18, 'r', at), { t: 'people', x: 662, y: y + 28, n: 20, per: 10, gap: 26, size: 22, mark: m, col: 'green', at }]) ] },
        { k: 'calc', h: 'The sure trick', q: 'You have $127$. Bet $1$ on red. Whenever you lose, double the bet. When you win, you are $1$ ahead, and you stop. What can go wrong, how often, and what is the trick worth?', qn: "You have a hundred and twenty seven dollars. Bet one on red. Whenever you lose, double it. As soon as you win, you're one ahead, and you stop. What can go wrong, how often, and what is the trick worth?",
          fig: [
            { t: 'chart', x: 585, y: 150, w: 330, h: 290, vals: [1, 2, 4, 8, 16, 32, 64, 128], labels: ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'], cols: ['gold', 'gold', 'gold', 'gold', 'gold', 'gold', 'gold', 'rgba(240,150,130,.35)'], max: 135, px: 17 }, text(700, 120, 'the bet doubles', 'gold', 20, 'c', 0), text(872, 190, 'you cannot pay this', 'rose', 20, 'r', 0, { step: 1 }) ],
          steps: [
            { s: 'Win at last: $8-1-2-4=+1$', why: 'the last bet is always 1 more than all the others', n: 'Lose three times, then win eight. Minus seven, plus eight: one ahead.' },
            { s: 'Seven losses: $1+2+4+\\ldots+64=127$. Broke', why: 'the next bet would be $128$', n: "But lose seven in a row, and the whole hundred and twenty seven is gone. You'd need a hundred and twenty eight for the next one." },
            { s: '$\\left(\\dfrac{19}{37}\\right)^7\\approx0.0094$: about $1$ in $106$', why: 'seven losses, one after another', n: 'How often? Nineteen thirty sevenths, seven times over. About once in a hundred and six tries.' },
            { s: '$0.9906\\cdot1-0.0094\\cdot127\\approx-0.20$', why: 'each result times its chance', n: 'So you win one dollar ninety nine times in a hundred, and lose a hundred and twenty seven the other time. On average, minus twenty cents.' },
            { s: 'You bet about $7.60$ in all: $7.60\\div37\\approx0.20$', why: 'the same $\\tfrac1{37}$ as before', n: "And that's one thirty seventh of everything you put on the table. Exactly as before. Stack up bad bets any way you like: they don't turn into a good one." } ] },
        { k: 'q', q: 'Black has come ten times in a row. What is the chance of red on the next spin?', qn: 'Black has come ten times in a row. What is the chance of red on the next spin?', o: ['Higher than before: red is due', '$18$ in $37$', 'Exactly one half', 'Lower: black is on a run'], c: 1, a: '$18$ in $37$, as always',
          w: ['The wheel does not know what came before', '"Due" feels right, but nothing pushes the ball towards red', 'One half forgets the green pocket', 'Monte Carlo, 1913: black came 26 times in a row, and people lost millions waiting for red'],
          an: "Eighteen in thirty seven, as always. The wheel has no memory. In Monte Carlo, in nineteen thirteen, black came twenty six times in a row, and people lost millions waiting for red." },
        { k: 'tip', more: true, h: 'When a losing bet is right', p: 'Insurance costs more than it pays back, on average. Still, it swaps a rare loss that would ruin you for a small one that will not. So insure the house, not the phone case.',
          n: "Is a losing bet always stupid? No. Insurance is one. On average, the company wins. But you give up a little, and no fire can ruin you. So insure your house, not your phone case." } ] },

      { t: 'Your turn', sub: 'A school fair', s: [
        { k: 'xq', ctx: 'A school fair sells $500$ tickets at $2$ each. One ticket wins $400$, ten tickets win $20$ each, and the others win nothing.', ctxn: 'A school fair sells five hundred tickets, at two dollars each. One ticket wins four hundred, ten win twenty, and the others win nothing.',
          parts: [
            { q: 'What is a ticket worth on average? How much do you lose per ticket?', qn: 'What is a ticket worth on average, and how much do you lose on each?', m: 2, a: ['M1 $\\dfrac{400+10\\times20}{500}=1.20$', 'A1 $2-1.20=0.80$ lost per ticket'], an: 'Six hundred in prizes, over five hundred tickets: one dollar twenty. You paid two, so you lose eighty cents.' },
            { q: 'The fair keeps the rest and saves it at $6\\%$. About how much is it after $24$ years?', qn: 'The fair saves what it keeps, at six per cent. About how much is it after twenty four years?', m: 3, a: ['B1 It keeps $1000-600=400$', 'M1 $72\\div6=12$ years to double', 'A1 Two doublings: about $1600$'], an: 'It keeps four hundred. At six per cent, that doubles every twelve years. Two doublings: sixteen hundred.' },
            { q: 'A bicycle goes to the highest bid at the second price. It is worth $150$ to Mia. She plans to bid $120$, "to save money". What do you tell her?', qn: 'A bicycle goes to the highest bid, at the second price. It is worth a hundred and fifty to Mia, but she wants to bid a hundred and twenty, to save money. What do you tell her?', m: 2, a: ['B1 Her bid does not set what she pays, only whether she wins', 'B1 If the best other bid is, say, $135$, she misses a bike she would gladly have bought'], w: 'Any number between $120$ and $150$ does.', an: "A lower bid saves her nothing. It only decides whether she wins. If someone else bids a hundred and thirty five, she's missed it. So bid a hundred and fifty." } ] },
        { k: 'sum', p: ['Divide 72 by the per cent: the years to double', 'Debts and prices grow by the same rule', 'A price settles where as many want to buy as to sell', 'Second price: bid what it is worth. Own price: bid less', 'A small loss, many times, beats any luck', 'If a game stops being a game, tell somebody. Helplines are free'], at: [1, 2, 3, 4, 5, 6],
          n: "So look at the rule, and then repeat it. Seventy two, divided by the per cent, and it has doubled. Debts do it too, and so do prices. A price settles where both crowds are the same size. Pay the second price, and the truth is your best bid. A tiny loss, repeated, beats any luck. If a game ever stops being a game, for you or for a friend, tell somebody. The helplines cost nothing." } ] },
    ],
  });
})();
