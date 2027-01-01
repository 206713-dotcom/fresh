// Finance, topic 2: risk (one long lesson, FORMAT.md section 7).
// Colours: bonds and steady things blue, shares and fees rose, the pot and what you get gold, the market and risk nobody can escape violet, a firm's own risk green.
(function () {
  'use strict';
  const PI = Math.PI;
  const text = (x, y, s, col, px, al, at, o) => Object.assign({ t: 'text', x, y, s, col, px: px || 19, al: al || 'c', at }, o || {});
  const ln = (a, b, col, at, o) => Object.assign({ t: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col, w: 3, at }, o || {});
  const arr = (a, b, col, at, o) => Object.assign({ t: 'arrow', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col, w: 2.6, at }, o || {});
  const dot = (p, col, at, o) => Object.assign({ t: 'circle', x: p[0], y: p[1], r: 8, col, fill: col, at, dur: .3 }, o || {});
  const path = (pts, col, at, o) => Object.assign({ t: 'path', pts, col, w: 3.4, at }, o || {});
  // in t: 0 before a, 1 after a + d; go is a straight climb, sm a soft one
  const go = (a, d) => `((abs(t-${a})-abs(t-${a + d})+${d})/${2 * d})`, sm = (a, d) => `(0.5-0.5*cos(3.14159*${go(a, d)}))`;
  const plane = o => {
    const [a, b] = o.xr, [c, d] = o.yr, X = q => o.x + (q - a) / (b - a) * o.w, Y = p => o.y - (p - c) / (d - c) * o.h, P = (q, p) => [X(q), Y(p)];
    const ex = s => `(${o.x}+(${s}-${a})*${(o.w / (b - a)).toFixed(4)})`, ey = s => `(${o.y}-(${s}-${c})*${(o.h / (d - c)).toFixed(4)})`, D = { dur: .7 };
    const axes = [arr([o.x, o.y], [o.x + o.w + 16, o.y], 'axis', 0, { w: 2, ...D }), arr([o.x, o.y], [o.x, o.y - o.h - 14], 'axis', 0, { w: 2, ...D }), text(o.x + o.w + 14, o.y + 46, o.lx, 'dim', 17, 'r', 0), text(o.x + 12, o.y - o.h - 12, o.ly, 'dim', 17, 'l', 0)];
    const tx = (v, t, s, col) => text(X(v), o.y + 20, s != null ? s : String(v), col || 'dim', 17, 'c', t), ty = (v, t, s, col) => text(o.x - 9, Y(v), s != null ? s : String(v), col || 'dim', 17, 'r', t);
    (o.xt || []).forEach(v => axes.push(tx(v, 0))); (o.yt || []).forEach(v => axes.push(ty(v, 0)));
    return { X, Y, P, ex, ey, axes, tx, ty, curve: (f, u, v, n) => Array.from({ length: (n || 90) + 1 }, (_, i) => { const q = u + (v - u) * i / (n || 90), r = f(q); return Array.isArray(r) ? P(...r) : P(q, r); }) };
  };

  // bonds 5% swinging 10, shares 11% swinging 20, nothing to do with each other; w is the part in shares
  const MIX = { xr: [0, 23], yr: [0, 13], xt: [0, 5, 10, 15, 20], yt: [5, 10] }, mix = w => [10 * Math.sqrt((1 - w) ** 2 + 4 * w * w), 5 + 6 * w];
  const M = plane({ x: 110, y: 455, w: 590, h: 325, lx: 'how much it swings, % a year', ly: 'average return, % a year', ...MIX });
  const pot = w => ({ x: M.ex(`(10*sqrt((1-${w})^2+4*${w}^2))`), y: M.ey(`(5+6*${w})`) });
  const W1 = `(0.2*${sm(.2, 3)})`, W2 = `(0.2+0.8*${sm(.1, 2.4)})`;
  // a pot filled with two colours: the front bar sinks and shows more of the one behind
  const bars = (x, y, w, h, vals, max, cols, at, o) => ({ t: 'chart', x, y, w, h, vals, max, cols, show: false, at, dur: .01, ...o });
  const m1 = plane({ x: 620, y: 420, w: 270, h: 270, lx: 'swing, %', ly: 'return, %', ...MIX, xt: [10, 20] });

  // four pounds next year, five percent more each year, and what each payment is worth today at eight percent
  const DV = plane({ x: 90, y: 455, w: 610, h: 320, xr: [0, 13], yr: [0, 7.4], lx: 'years from now', ly: 'pounds', xt: [1, 4, 8, 12], yt: [2, 4, 6] });
  const YRS = Array.from({ length: 12 }, (_, i) => i + 1), div = n => 4 * 1.05 ** (n - 1), now = n => div(n) / 1.08 ** n;
  const PG = plane({ x: 110, y: 455, w: 580, h: 315, xr: [0, 7], yr: [0, 230], lx: 'growth g that people hope for, % a year', ly: 'price, £', xt: [0, 2, 4, 5, 6], yt: [50, 100, 200] });
  const GG = (a, b) => `(${a}+${b - a}*${sm(.1, 1.6)})`, onG = g => ({ x: PG.ex(g), y: PG.ey(`(400/(8-${g}))`) });

  // a price made by tossing a coin
  const COINS = '++-+-+---++++-+++++-++++++-----++-++++-----++------++-+--+++--+-', walk = [...COINS].reduce((p, c) => (p.push(p[p.length - 1] + (c === '+' ? 1 : -1)), p), [0]);
  const RW = plane({ x: 90, y: 420, w: 800, h: 285, xr: [0, 65], yr: [90, 114], lx: '', ly: 'price' });
  // a thousand managers: who drops out in which year
  const order = (() => { const a = Array.from({ length: 1000 }, (_, i) => i); let r = 4; for (let i = 999; i > 0; i--) { r = (r * 16807) % 2147483647; const j = r % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; })(), LEFT = [1000, 500, 250, 125, 62, 31, 16, 8, 4, 2, 1];
  const spot = k => { const x = 75 + k % 40 * 15.4, y = 128 + Math.floor(k / 40) * 15; return `M${(x - 4.6).toFixed(1)} ${y}a4.6 4.6 0 1 0 9.2 0a4.6 4.6 0 1 0 -9.2 0`; };
  const YEAR = [0, 2, 3, 4, 4.2, 4.4, 4.6, 4.8, 5, 5.2, 5.4];
  // ten thousand pounds for forty years
  const FE = plane({ x: 120, y: 455, w: 560, h: 325, xr: [0, 42], yr: [0, 108], lx: 'years', ly: 'thousand pounds', xt: [10, 20, 30, 40], yt: [10, 50, 100] });
  const FT = `(40*${go(.2, 5)})`;

  // eight years of umbrellas and ice cream
  const UM = [14, 3, 12, 15, 2, 4, 13, 1], IC = [3, 12, 5, 1, 13, 13, 2, 15], HALF = UM.map((v, i) => (v + IC[i]) / 2);
  const UI = plane({ x: 100, y: 470, w: 640, h: 285, xr: [.5, 8.9], yr: [0, 17], lx: '', ly: '', xt: [], yt: [] });
  const sun = (x, y, at) => ({ t: 'art', x, y, s: .8, at, dur: .4, paths: [{ d: 'M-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0', fill: 'gold' }, { d: 'M0 -17V-24M0 17V24M-17 0H-24M17 0H24M-12 -12L-17 -17M12 12L17 17M-12 12L-17 17M12 -12L17 -17', col: 'gold', w: 2.4 }] });
  const rain = (x, y, at) => ({ t: 'art', x, y, s: .8, at, dur: .4, paths: [{ d: 'M-20 6a10 10 0 0 1 4 -19a13 13 0 0 1 24 -2a10 10 0 0 1 8 21Z', fill: '#8fa6b4' }, { d: 'M-12 12L-16 22M0 12L-4 22M12 12L8 22', col: 'blue', w: 3 }] });

  // two sticks: each half of the pot swings by ten; the angle says how far they move together
  const SX = 110, SY = 430, L = 17, stick = (th, at, until, dim) => [
    { t: 'line', x1: SX + 10 * L, y1: SY, x2: `(${SX + 10 * L}+${10 * L}*cos(${th}))`, y2: `(${SY}-${10 * L}*sin(${th}))`, col: 'blue', w: 6, at, until, dim, dur: .1 },
    { t: 'line', x1: SX, y1: SY, x2: `(${SX}+${10 * L}+${10 * L}*cos(${th}))`, y2: `(${SY}-${10 * L}*sin(${th}))`, col: 'gold', w: 4, dash: [10, 7], at, until, dim, dur: .1 }];
  // eight bets, each a stick: pointing anywhere, then all one way
  const TH = [1, .1, -1.2, -.5, -1.7, 2.4, 1.9, .3], ST = 100, CX0 = 330, CY0 = 300;
  const chain = (k, at, until) => TH.map((_, i) => { const sum = (f, n) => n ? TH.slice(0, n).map(a => `${f}(${a}*(1-${k}))`).join('+') : '0'; const u = n => `(${CX0}-250*${k}+${ST}*(${sum('cos', n)}))`, v = n => `(${CY0}-${ST}*(${sum('sin', n)}))`; return { t: 'line', x1: u(i), y1: v(i), x2: u(i + 1), y2: v(i + 1), col: i % 2 ? 'blue' : 'green', w: 8, at: at + (k === '0' ? i * .1 : 0), until, dur: .2 }; });
  const tipOf = f => TH.reduce((s, a) => s + Math[f](a), 0);

  // thirty percent each, every pair correlated by a quarter
  const NS = plane({ x: 110, y: 455, w: 560, h: 320, xr: [0, 41], yr: [0, 33], lx: 'number of shares in the pot', ly: 'how much the pot swings, %', xt: [1, 10, 20, 30, 40], yt: [10, 15, 30] }), ns = n => 30 * Math.sqrt(.75 / n + .25);
  // forty years of the market and two shares, built to have exactly the beta and the swing the lesson names
  const cloud = (() => { let a = 20270101; const R = () => { a = a + 0x6D2B79F5 | 0; let z = Math.imul(a ^ a >>> 15, 1 | a); z = z + Math.imul(z ^ z >>> 7, 61 | z) ^ z; return ((z ^ z >>> 14) >>> 0) / 4294967296; }, N = () => Math.sqrt(-2 * Math.log(R())) * Math.cos(2 * PI * R()), std = v => { const m = v.reduce((s, x) => s + x, 0) / v.length, s = Math.sqrt(v.reduce((q, x) => q + (x - m) ** 2, 0) / v.length); return v.map(x => (x - m) / s); };
    const x = std(Array.from({ length: 40 }, N)), off = () => { const e = std(Array.from({ length: 40 }, N)), c = e.reduce((s, v, i) => s + v * x[i], 0) / 40; return std(e.map((v, i) => v - c * x[i])); }, e1 = off(), e2 = off();
    return { b: x.map((v, i) => [16 * v, 28 * (.8 * v + .6 * e1[i])]), g: x.map((v, i) => [16 * v, 40 * (.1 * v + Math.sqrt(.99) * e2[i])]) }; })();
  const CL = (x0, pts, col, beta, name, at) => { const S = 4.4, SY2 = 1.55, X = v => x0 + v * S, Y = v => 315 - v * SY2; return [arr([x0 - 185, 315], [x0 + 192, 315], 'axis', 0, { w: 1.8, dur: .5 }), arr([x0, 475], [x0, 135], 'axis', 0, { w: 1.8, dur: .5 }), text(x0 + 190, 338, 'market', 'dim', 17, 'r', .5), text(x0 + 10, 130, 'this share', 'dim', 17, 'l', .5), ...pts.filter(p => Math.abs(p[1]) < 102 && Math.abs(p[0]) < 41).map((p, i) => dot([X(p[0]), Y(p[1])], col, at + i * .018, { r: 4.5, dur: .2 })), text(x0 - 40, 500, name, col, 21, 'c', at)]; };

  const BELL = plane({ x: 110, y: 430, w: 760, h: 270, xr: [-23, 6], yr: [0, .44], lx: 'change in one day, %', ly: '', xt: [-20, -10, 0, 5].map(v => v), yt: [] });
  const KE = plane({ x: 120, y: 400, w: 560, h: 250, xr: [0, .52], yr: [0, .026], lx: '', ly: 'growth a round', xt: [], yt: [] }), kel = f => .6 * Math.log(1 + f) + .4 * Math.log(1 - f);
  const KF = `(0.02+0.38*${go(.3, 5)})`;

  const person = (x, y, col, at, face, o) => ({ t: 'person', x, y, s: 1, col, at, face: face || 'happy', ...(o || {}) });
  const BULB = 'M0 -30C6 -18 20 -8 20 8C20 22 10 28 0 28C-10 28 -20 22 -20 8C-20 -8 -6 -18 0 -30Z';
  const bulb = (x, y, at, until) => ({ t: 'art', x, y, s: .85, at, until, dur: .1, paths: [{ d: BULB, fill: '#c98a4a', col: 'gold2', w: 2 }, { d: 'M0 -28C-4 -46 -10 -50 -14 -54M0 -28C4 -44 8 -48 12 -50', col: 'green', w: 4 }] });

  BVL.add('fi-t2', {
    title: 'Risk, and the one kind you are paid for',
    intro: 'What a share is worth, why hardly anyone beats the market, how mixing calms two wild things, which risk is rewarded, and how very clever people lost it all.',
    chapters: [
      { t: 'The wild part that calms you down', sub: 'Two places for your savings', s: [
        { k: 'draw', h: 'Add something risky. Is it riskier?',
          n: "Two places for your savings. Bonds pay five percent a year, and swing a little. Shares pay eleven, and swing twice as much. Now take a pot full of bonds, and swap some for the wild stuff. What happens to the swing? It goes down! With a fifth in shares, the pot earns more than bonds alone, and shakes less. Only after that does the risk climb.",
          items: [...M.axes, dot(M.P(10, 5), 'blue', 1, { r: 10 }), text(M.X(10.7), M.Y(4), 'bonds', 'blue', 20, 'l', 1), dot(M.P(20, 11), 'rose', 2, { r: 10 }), text(M.X(20), M.Y(12.1), 'shares', 'rose', 20, 'c', 2),
            bars(785, 170, 120, 270, [1], 1, ['rose'], 3), bars(785, 170, 120, 270, [1], 1, ['blue'], 3, { until: 5 }), text(845, 468, 'the pot', 'gold', 20, 'c', 3), { t: 'circle', ...pot('0'), r: 14, col: 'gold', at: 3, until: 5 },
            path(M.curve(w => mix(w), 0, .2), 'gold', 5, { dur: 3 }), { t: 'circle', ...pot(W1), r: 14, col: 'gold', at: 5, until: 7, dur: .1 }, bars(785, 170, 120, 270, [1], 1, ['blue'], 4.99, { to: [.8], toAt: 5.1, until: 7 }), ln(M.P(10, 0), M.P(10, 5), 'blue', 5, { dash: [5, 6], w: 2 }),
            text(M.X(8), M.Y(6.4), 'calmer', 'gold', 21, 'r', 6), path(M.curve(w => mix(w), .2, 1), 'gold', 7, { dur: 2.4 }), { t: 'circle', ...pot(W2), r: 14, col: 'gold', at: 7, dur: .1 }, bars(785, 170, 120, 270, [.8], 1, ['blue'], 6.99, { to: [0], toAt: 7.1 })] },
        { k: 'pts', h: 'By the end you can', p: ['Put a price on a share, and say why it jumps', 'Tell skill from luck, and see what a fee really costs', 'Mix two risks, and find the calmest mix', 'Say which risk is paid for, and which is not', 'Spot the bet that is too big'],
          n: "You'll find the calmest point on that curve, and say which risks anyone pays you for. But first, what is a share?" }] },

      { t: 'What a share is worth', sub: 'Dividends for ever', s: [
        { k: 'def', term: 'Share', text: 'A slice of a firm: a vote, and a claim on what is left when everyone else has been paid. What is paid out to you is the **dividend**. You can lose what you paid, and no more.'.replace(/\*\*/g, ''),
          n: 'A share is a slice of a firm: a vote, and a claim on what is left once everybody else has been paid. If it goes under, you lose what you paid, and nothing more.' },
        { k: 'draw', h: 'Bring every payment back to today',
          n: "Say a firm pays you four pounds next year, and five percent more every year after. But later money is worth less today. You could earn eight percent elsewhere, so divide by one point zero eight for each year you wait. Look at that. The payments grow, yet what they're worth today shrinks. Add them all up, for ever, and you get four over zero point zero three. A hundred and thirty three pounds.",
          items: [...DV.axes, bars(DV.X(.5), DV.Y(7.4), DV.X(12.5) - DV.X(.5), DV.Y(0) - DV.Y(7.4), YRS.map(div), 7.4, YRS.map(() => 'dim'), 0, { dur: 2.2 }), text(DV.X(8.2), DV.Y(6.9), 'what you will be paid', 'dim', 19, 'r', .8),
            bars(DV.X(.5), DV.Y(7.4), DV.X(12.5) - DV.X(.5), DV.Y(0) - DV.Y(7.4), YRS.map(div), 7.4, YRS.map(() => 'gold'), 2, { to: YRS.map(now), toAt: 2.3 }), text(725, 415, 'worth today', 'gold', 20, 'l', 4),
            text(725, 168, '$P = \\dfrac{D}{r - g}$', 'ink', 28, 'l', 5), text(725, 262, '$= \\dfrac{4}{0.08 - 0.05}$', 'ink', 24, 'l', 5.5), text(725, 348, '$= £133$'.replace('£', '\\text{£}'), 'gold', 26, 'l', 6)] },
        { k: 'draw', h: 'One point less hope',
          n: "That gap of three percent is small, so the price is touchy. Watch. Now people hope for growth of four, not five. The price drops to a hundred. A quarter of it is gone, and this year the firm earned exactly what it did before. Hope for six, and it's two hundred. You're paying for a guess.",
          items: [...PG.axes, path(PG.curve(g => 400 / (8 - g), 0, 6.25), 'blue', 0, { dur: 1.5 }), { t: 'circle', ...onG('5'), r: 11, col: 'gold', fill: 'gold', at: 1, until: 2, dur: .2 }, text(PG.X(5) + 18, PG.Y(133) + 12, '£133', 'gold', 21, 'l', 1),
            { t: 'circle', ...onG(GG(5, 4)), r: 11, col: 'gold', fill: 'gold', at: 2, until: 5, dur: .1 }, text(PG.X(4) + 6, PG.Y(100) + 30, '£100', 'rose', 21, 'l', 3), text(700, 320, 'one point less:', 'rose', 19, 'l', 4), text(700, 352, 'a quarter gone', 'rose', 21, 'l', 4),
            { t: 'circle', ...onG(GG(4, 6)), r: 11, col: 'gold', fill: 'gold', at: 5, dur: .1 }, text(PG.X(6) - 18, PG.Y(200) - 10, '£200', 'gold', 21, 'r', 5.5), text(700, 190, '$P = \\dfrac{4}{0.08 - g}$', 'ink', 24, 'l', 0)] },
        { k: 'calc', h: 'What did they expect?', q: 'A share costs £100 and will pay £2 next year. Buyers ask for 8% a year. What growth are they counting on? Then the firm says: we will grow by 5% a year. What is the share worth now?',
          qn: 'A share costs a hundred pounds and will pay two pounds next year. Buyers ask for eight percent a year. What growth are they counting on? Then the firm says: we will grow by five percent a year. What is the share worth now?',
          fig: [{ t: 'chart', x: 610, y: 170, w: 270, h: 240, vals: [100], labels: ['before'], cols: ['gold'], max: 115, pre: '£', px: 20, w: 135 }, { t: 'chart', x: 745, y: 170, w: 135, h: 240, vals: [66.7], labels: ['after'], cols: ['rose'], max: 115, pre: '£', px: 20, dp: 1, step: 1 }, text(745, 480, 'still growing by 5% a year', 'dim', 19, 'c', null, { step: 2 })],
          steps: [
            { s: '$r - g = \\dfrac DP = \\dfrac{2}{100} = 2\\%$, so $g = 6\\%$', why: 'the formula turned round', n: 'Turn the formula round. Two percent, so they count on growth of six.' },
            { s: '$P = \\dfrac{2}{0.08 - 0.05} = £66.70$'.replace('£', '\\text{£}'), why: 'the gap goes from 2% to 3%', n: 'With five, the gap is three. Two over zero point zero three is sixty six pounds seventy.' },
            { s: 'A third is gone, on news of 5% growth', why: 'good, but less than hoped', n: "A third is gone, and the news was growth! Just less than people had paid for." }] },
        { k: 'q', q: 'A firm reports 20% more profit than last year. That morning its share falls by 6%. The likeliest reason?', o: ['The accounts must be false', 'The market has made a mistake', 'People had expected even more', 'Profit does not matter to a share'], c: 2, a: 'People had expected even more',
          w: ['The price already held a guess, and the guess was higher than 20%', 'False accounts are possible, but you need evidence for that', 'Profit matters a great deal. Only the surprise moves the price'],
          an: "People had expected even more. The guess was in the price already, and only the surprise moves it. Don't ask if a firm is good. Ask if it's better than people think." }] },

      { t: 'Can you beat everybody?', sub: 'Luck and fees', s: [
        { k: 'draw', h: 'A chart you could learn from?',
          n: "If everyone knew a share would rise tomorrow, they'd buy it today, and it would rise today. So what people know is in the price already. Only news moves it. But look at this chart. There's a clear climb. Then it hits the same ceiling twice, and falls. Surely you could have seen that coming? No. I made it by tossing a coin.",
          items: [...RW.axes, text(905, 398, 'time', 'dim', 17, 'r', 0), path(walk.map((v, i) => RW.P(i, 100 + v)), 'rose', 1, { dur: 7, w: 3 }), arr(RW.P(7.5, 102.5), RW.P(20, 111.5), 'green', 4, { w: 3.4 }), text(RW.X(11), RW.Y(109.4), 'climb', 'green', 20, 'c', 4), { t: 'circle', x: RW.X(26), y: RW.Y(112), r: 15, col: 'gold', at: 5 }, { t: 'circle', x: RW.X(38), y: RW.Y(112), r: 15, col: 'gold', at: 5.2 }, text(RW.X(32), RW.Y(113.3), 'ceiling', 'gold', 20, 'c', 5),
            ...[['+', 'green'], ['-', 'rose']].map(([c, col], j) => ({ t: 'art', x: 0, y: 455, at: 8, paths: [{ d: [...COINS].map((k, i) => k === c ? `M${(RW.X(i + .5) - 4.5).toFixed(1)} 0a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0` : '').join(''), fill: col }] })), text(90, 492, 'heads: up', 'green', 19, 'l', 8), text(250, 492, 'tails: down', 'rose', 19, 'l', 8)] },
        { k: 'draw', h: 'How to make a star',
          n: "Take a thousand fund managers, and let them toss coins too. Each has an even chance of beating the market. After one year, five hundred have won. After two years running, two hundred and fifty. Every year, half of them drop out. And after ten years there is one left. He's on a magazine cover, and has written a book about his method. So don't ask how good he's been. Ask how many started.",
          items: [{ t: 'art', x: 0, y: 0, at: 0, dur: .6, paths: [{ d: Array.from({ length: 1000 }, (_, k) => spot(k)).join(''), fill: 'rgba(159,179,164,.26)' }] },
            { t: 'art', x: 0, y: 0, at: 0, dur: .6, paths: LEFT.slice(0, 10).map((n, y) => ({ d: order.slice(LEFT[y + 1], n).map(spot).join(''), fill: 'gold', off: YEAR[y + 1] })).concat([{ d: spot(order[0]), fill: 'gold' }]) },
            ...LEFT.map((n, y) => text(805, 265, n.toLocaleString('en-GB').replace(',', ' '), 'gold', 54, 'c', YEAR[y], { until: YEAR[y + 1], dur: .15 })), ...LEFT.map((n, y) => text(805, 320, y ? `after year ${y}` : 'at the start', 'dim', 20, 'c', YEAR[y], { until: YEAR[y + 1], dur: .15 })),
            { t: 'circle', x: 75 + order[0] % 40 * 15.4, y: 128 + Math.floor(order[0] / 40) * 15, r: 17, col: 'rose', w: 3, at: 6 }, text(805, 400, 'still at 50 : 50', 'rose', 21, 'c', 8)] },
        { k: 'q', q: '4096 funds know nothing and toss a coin. About how many beat the market eight years running?', qn: 'Four thousand and ninety six funds know nothing, and toss a coin. About how many beat the market eight years running?', o: ['0', '16', '512', '2048'], c: 1, a: '$4096 \\div 2^8 = 16$',
          w: ['Halve it eight times: $2^8 = 256$', '512 divides by 8 instead of halving 8 times', '2048 is what is left after one year', 'They will call it a track record'],
          an: 'Sixteen. Halve it eight times, so divide by two hundred and fifty six. Five hundred and twelve divides by eight instead.' },
        { k: 'draw', h: 'The one thing you know for certain',
          n: "So what can you know in advance? The fee. Ten thousand pounds, forty years, six percent a year before costs. A plain fund, a bit of everything, takes a tenth of a percent. A clever one takes one point six. For years you hardly see it. At the end it's ninety nine thousand against fifty six. It isn't bad luck. Together, all investors are the market, so after fees the dear ones must do worse on average.",
          items: [...FE.axes, path(FE.curve(y => 10 * 1.059 ** y, 0, 40), 'green', 5, { dur: 5 }), path(FE.curve(y => 10 * 1.044 ** y, 0, 40), 'rose', 5, { dur: 5 }), { t: 'circle', x: FE.ex(FT), y: FE.ey(`(10*exp(0.0573251*${FT}))`), r: 8, col: 'green', fill: 'green', at: 5, dur: .1 }, { t: 'circle', x: FE.ex(FT), y: FE.ey(`(10*exp(0.0430595*${FT}))`), r: 8, col: 'rose', fill: 'rose', at: 5, dur: .1 }, dot(FE.P(0, 10), 'gold', 2, { r: 5 }),
            text(150, 165, 'fee 0.1% a year', 'green', 21, 'l', 3), text(150, 197, 'fee 1.6% a year', 'rose', 21, 'l', 4), text(FE.X(40) + 14, FE.Y(99), '£99 000', 'green', 23, 'l', 6), text(FE.X(40) + 14, FE.Y(56), '£56 000', 'rose', 23, 'l', 6.3), { t: 'brace', x1: 830, y1: FE.Y(94), x2: 830, y2: FE.Y(61), at: 7 }, text(845, FE.Y(77.5), 'the fee', 'gold', 20, 'l', 7)] },
        { k: 'draw', h: 'Hard to beat is not the same as right',
          n: "Does that make every price sensible? No. This tulip bulb is worth ten guilders. You pay a thousand. Mad? Not if somebody gives you eleven hundred tomorrow, and he's counting on the next one. Everyone in the row is being reasonable. Until one turns round, and there's nobody there. Tokyo's shares peaked in nineteen eighty nine, and took thirty four years to get back.",
          items: [...[['blue', 'you', 150], ['green', 'the next', 360], ['violet', 'the next', 570], ['rose', 'the last', 780]].map(([c, s, x], i) => person(x, 330, c, [2, 5, 5.4, 5.8][i], i === 3 ? 'flat' : 'happy', { s1: s, s: 1.15 })), bulb(150, 195, 1, 5),
            { t: 'art', x: `(150+210*(${sm(0, 1)}+${sm(1.4, 1)}+${sm(2.8, 1)}))`, y: `(195-45*(abs(sin(3.14159*${go(0, 1)}))+abs(sin(3.14159*${go(1.4, 1)}))+abs(sin(3.14159*${go(2.8, 1)}))))`, s: .85, at: 6, dur: .1, paths: bulb(0, 0).paths }, bulb(150, 195, 5, 6),
            text(150, 130, 'worth 10', 'dim', 19, 'c', 1, { until: 6 }), ...[['1000', 150, 3], ['1100', 360, 5], ['1210', 570, 5.4], ['1331', 780, 5.8]].map(([s, x, at]) => text(x, 460, 'pays ' + s, 'gold', 21, 'c', at)), text(900, 320, '?', 'rose', 60, 'c', 7)] },
        { k: 'tip', warn: true, h: 'It cannot fall much more', wrong: 'It is down 80% already, so there is hardly any way left to fall.', strikeAt: 1, p: '£100 to £20 is down 80%. £20 to £4 is down 80% again. Ask only what it is worth from here.',
          n: "It's down eighty percent, so it can't fall much further. Of course it can. A hundred to twenty is eighty percent, and twenty to four is eighty again." }] },

      { t: 'Two are calmer than one', sub: 'Mixing, and the calmest mix', s: [
        { k: 'draw', h: 'Umbrellas and ice cream',
          n: "One firm makes umbrellas. Another sells ice cream. Wet years are good for the first, and dry ones for the second. Own either, and your income jumps about. Own half of each, and it hardly moves. The average is exactly what it was. Calm usually costs something. Here it's free.",
          items: [arr([100, 470], [770, 470], 'axis', 0, { w: 2 }), text(770, 496, 'eight years', 'dim', 17, 'r', 0), ...UM.map((v, i) => (v > 8 ? rain : sun)(UI.X(i + 1), 128, 2 + i * .08)), path(UM.map((v, i) => UI.P(i + 1, v)), 'blue', 2, { dur: 2.4 }), path(IC.map((v, i) => UI.P(i + 1, v)), 'rose', 2.5, { dur: 2.4 }), ...UM.map((v, i) => dot(UI.P(i + 1, v), 'blue', 2.1 + i * .08, { r: 5 })), ...IC.map((v, i) => dot(UI.P(i + 1, v), 'rose', 2.6 + i * .06, { r: 5 })),
            text(790, UI.Y(1), 'umbrellas', 'blue', 21, 'l', 0), text(790, UI.Y(15), 'ice cream', 'rose', 21, 'l', 1), path(HALF.map((v, i) => UI.P(i + 1, v)), 'gold', 4, { w: 7, dur: 2 }), text(790, UI.Y(8), 'half of each', 'gold', 22, 'l', 4)] },
        { k: 'draw', h: 'Think of a risk as a stick',
          n: "Returns you can average. Risks you can't. Put half your money in each of two shares that swing by twenty. Each half brings a swing of ten, so draw it as a stick, ten long. If they always move together, the sticks lie in line: twenty. If they have nothing in common, they stand at a right angle, and the way across is only fourteen. And if they do the opposite, the second stick folds right back. No risk at all.",
          items: [ln([SX, SY], [SX + 10 * L, SY], 'rose', 3, { w: 13 }), text(SX + 5 * L, SY + 28, '10', 'rose', 21, 'c', 3), ...stick('0', 3.5, 5, 1), { t: 'line', x1: SX, y1: SY, x2: SX, y2: SY, col: 'gold', w: 1, at: 4 }, ...stick(`(1.5708*${sm(.1, 2.4)})`, 5, 6, 1), ...stick(`(1.5708+1.5708*${sm(.1, 2.6)})`, 6), dot([SX, SY], 'ink', 3, { r: 6 }),
            text(520, 165, 'always together', 'ink', 21, 'l', 4), text(820, 165, '$20$', 'gold', 28, 'c', 4), text(520, 245, 'unrelated', 'ink', 21, 'l', 5), text(820, 245, '$\\sqrt{10^2 + 10^2} = 14$', 'gold', 22, 'c', 5.6), text(520, 325, 'always opposite', 'ink', 21, 'l', 6), text(820, 325, '$0$', 'gold', 28, 'c', 7), text(820, 122, 'swing of the pot', 'dim', 17, 'c', 4)] },
        { k: 'eq', h: 'The triangle rule, with a new name', lines: ['a = w\\,\\sigma_1, \\qquad b = (1-w)\\,\\sigma_2', '\\sigma^2 = a^2 + b^2 + 2ab\\,\\rho', '\\rho < 1 \\;\\Rightarrow\\; \\sigma < a + b'], box: 1, note: '$w$: the part in the first one. $\\sigma$: the swing. $\\rho$: how far they move together.',
          at: [0, 2, 3],
          n: "How far two things move together is a number, the correlation, called rho. It's one when they march in step, zero when they ignore each other, minus one for opposites. Put it where the cosine goes in the triangle rule. As long as rho is below one, mixing beats the plain average." },
        { k: 'q', q: 'Half your money is in a share with $\\sigma = 30\\%$, half in one with $\\sigma = 40\\%$. They have nothing to do with each other. The swing of the pot?', qn: 'Half your money is in a share that swings by thirty percent, half in one that swings by forty. They have nothing to do with each other. How much does the pot swing?', o: ['5%', '25%', '35%', '50%'], c: 1, a: '$\\sqrt{15^2 + 20^2} = 25\\%$',
          w: ['Halves first: sticks of 15 and 20, at a right angle', '35% is the plain average: right only if they move in step', '50% forgets that only half the money is in each', '5% is $20 - 15$: right only for perfect opposites'],
          an: 'Twenty five. The sticks are fifteen and twenty, at a right angle. Thirty five is the plain average, as if they marched in step. Fifty forgets the halves. Notice the pot is calmer than either share.' },
        { k: 'calc', h: 'The calmest pot', q: 'Back to the start. Bonds: 5%, swing 10. Shares: 11%, swing 20. Correlation 0. Which part $w$ in shares gives the calmest pot, and what does it earn?',
          qn: 'Back to the start. Bonds pay five percent and swing by ten. Shares pay eleven and swing by twenty. The correlation is zero. Which part, w, in shares gives the calmest pot, and what does it earn?',
          fig: [arr([620, 420], [906, 420], 'axis', null, { w: 2 }), arr([620, 420], [620, 136], 'axis', null, { w: 2 }), text(904, 464, 'swing, %', 'dim', 17, 'r'), text(632, 138, 'return, %', 'dim', 17, 'l'), text(m1.X(10), 440, '10', 'dim', 17), text(m1.X(20), 440, '20', 'dim', 17), text(611, m1.Y(5), '5', 'dim', 17, 'r'), text(611, m1.Y(10), '10', 'dim', 17, 'r'),
            dot(m1.P(10, 5), 'blue'), text(m1.X(11), m1.Y(4.3), 'bonds', 'blue', 18, 'l'), dot(m1.P(20, 11), 'rose'), text(m1.X(20), m1.Y(12.2), 'shares', 'rose', 18, 'c'), path(m1.curve(w => mix(w), 0, 1), 'gold', null, { step: 0 }), dot(m1.P(...mix(.2)), 'gold', null, { r: 9, step: 1 }), text(m1.X(8.2), m1.Y(6.5), 'calmest', 'gold', 18, 'r', null, { step: 2 })],
          steps: [
            { s: '$\\sigma^2 = (20w)^2 + (10(1-w))^2$', why: 'right angle: no middle term', n: 'The sticks are twenty w, and ten times one minus w, at a right angle. Add their squares.' },
            { s: '$800w - 200(1-w) = 0$, so $w = 0.2$', why: 'slope zero at the lowest point', n: 'At the lowest point the slope is zero. So w is zero point two.' },
            { s: '$\\sigma = \\sqrt{4^2 + 8^2} = 8.9\\%$', why: 'bonds alone: 10%', n: 'Sticks of four and eight: a swing of eight point nine. Bonds alone had ten.' },
            { s: 'Return: $0.2\\times 11 + 0.8\\times 5 = 6.2\\%$', why: 'returns do average', n: 'And the return is six point two. All bonds looked like the careful choice, and it was worse at both.' }] }] },

      { t: 'The risk you are paid for', sub: 'Beta', s: [
        { k: 'draw', h: 'Why not a thousand shares?',
          n: "So keep going. Take shares that swing by thirty each, where any two have a correlation of a quarter. Ten of them: seventeen. Thirty: under sixteen. And it never gets below fifteen. What went away was each firm's own bad luck: a fire, a lawsuit. What stays hits everybody at once, like a recession. You can lose the green part for nothing. So nobody will pay you to carry it.",
          items: [...NS.axes, { t: 'art', x: 0, y: 0, at: 5, paths: [{ d: 'M' + NS.curve(ns, 1, 40, 80).map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + `L${NS.X(40)} ${NS.Y(15)}L${NS.X(1)} ${NS.Y(15)}Z`, fill: 'rgba(110,205,130,.42)' }] }, { t: 'art', x: 0, y: 0, at: 6, paths: [{ d: `M${NS.X(1)} ${NS.Y(15)}H${NS.X(40)}V${NS.Y(0)}H${NS.X(1)}Z`, fill: 'rgba(170,140,240,.34)' }] },
            path(NS.curve(ns, 1, 40, 160), 'gold', 1, { dur: 5 }), dot(NS.P(1, 30), 'gold', 1), dot(NS.P(10, ns(10)), 'gold', 2), text(NS.X(10) + 4, NS.Y(ns(10)) - 24, '17.1%', 'gold', 20, 'l', 2), dot(NS.P(30, ns(30)), 'gold', 3), text(NS.X(30), NS.Y(ns(30)) - 24, '15.7%', 'gold', 20, 'c', 3), ln(NS.P(1, 15), NS.P(40, 15), 'violet', 4, { dash: [8, 6] }),
            text(NS.X(5.5), NS.Y(25), 'own bad luck: goes away', 'green', 21, 'l', 5), text(NS.X(20), NS.Y(7), 'hits everyone: stays', 'violet', 21, 'c', 6), text(700, NS.Y(25), 'not paid', 'green', 23, 'l', 8), text(700, NS.Y(7), 'paid', 'violet', 23, 'l', 8)] },
        { k: 'draw', h: 'How far does it move along?',
          n: "What counts is how far a share moves along with the rest. Each dot is one year: the market across, the share up. This firm builds machines. When the market gains one percent more, it gains about one point four. That slope is called beta. Now a gold mine. It jumps about more. But the slope is a quarter. In a big pot, its wild years drown.",
          items: [...CL(255, cloud.b, 'rose', 1.4, 'machine builder', 2), ...CL(700, cloud.g, 'gold', .25, 'gold mine', 5), ln([255 - 34 * 4.4, 315 + 34 * 1.4 * 1.55], [255 + 34 * 4.4, 315 - 34 * 1.4 * 1.55], 'violet', 3, { w: 5 }), text(405, 500, '$\\beta = 1.4$', 'violet', 24, 'c', 4), ln([700 - 38 * 4.4, 315 + 38 * .25 * 1.55], [700 + 38 * 4.4, 315 - 38 * .25 * 1.55], 'violet', 7, { w: 5 }), text(835, 500, '$\\beta = 0.25$', 'violet', 24, 'c', 7)] },
        { k: 'eq', h: 'What a share should earn', lines: ['\\beta = \\rho\\,\\dfrac{\\sigma_{\\text{share}}}{\\sigma_{\\text{market}}}', '\\text{return} = r_{\\text{safe}} + \\beta\\,(r_{\\text{market}} - r_{\\text{safe}})'], box: 1, note: 'The capital asset pricing model, CAPM. $\\beta = 1$ earns what the market earns.', at: [0, 1],
          n: "Beta is the correlation, times the share's swing over the market's. And the fair return is the safe rate, plus beta times what the market earns on top of it. Real shares only roughly obey, but it says where to look." },
        { k: 'calc', h: 'Which one must pay more?', q: 'Safe rate 3%. The market earns 8% and swings by 16%. Gold mine: swing 40%, correlation with the market 0.1. Machine builder: swing 28%, correlation 0.8. What should each one earn?',
          qn: 'The safe rate is three percent, and the market earns eight. Here are the gold mine and the machine builder again, with their swings and correlations. What should each earn?',
          fig: [text(750, 128, 'swing', 'dim', 19), { t: 'chart', x: 610, y: 150, w: 280, h: 130, vals: [40, 28], labels: ['gold mine', 'machines'], cols: ['gold', 'rose'], max: 48, unit: '%', px: 18 }, text(750, 338, 'fair return', 'dim', 19, 'c', null, { step: 1 }), { t: 'chart', x: 610, y: 360, w: 280, h: 105, vals: [4.25, 10], labels: ['gold mine', 'machines'], cols: ['gold', 'rose'], max: 12.5, unit: '%', px: 18, dp: 2, step: 1 }],
          steps: [
            { s: 'Mine: $\\beta = 0.1\\times\\dfrac{40}{16} = 0.25$', why: 'wild, but on its own', n: 'For the mine, beta is zero point one times forty over sixteen. A quarter.' },
            { s: '$3 + 0.25\\times(8 - 3) = 4.25\\%$', why: 'a quarter of the extra 5%', n: 'The safe three, plus a quarter of the extra five: four and a quarter percent.' },
            { s: 'Machines: $\\beta = 0.8\\times\\dfrac{28}{16} = 1.4$. Fair: $10\\%$', why: 'calmer, but it falls when all falls', n: 'For the machines, beta is one point four, and they must earn ten. The calmer share has to pay more, because it lets you down when everything else does.' }] },
        { k: 'q', q: 'A share swings by 50% a year, three times as much as the market. Its beta is 0.5. On average it should earn', qn: 'A share swings by fifty percent a year, three times as much as the market. Its beta is a half. On average, what should it earn?', o: ['three times what the market earns', 'less than the market', 'the same as the market', 'nothing: it is a gamble'], c: 1, a: 'Less than the market',
          w: ['Only half of its moves go with the market, in size: $\\beta = 0.5$', 'Most of the 50% is its own risk, and that can be mixed away', 'More risk, more reward is true of $\\beta$, not of $\\sigma$'].map((s, i) => i ? s : '$\\beta = 0.5$: half of the market’s extra return, on top of the safe rate'),
          an: "Less than the market: half of its extra return. Most of that fifty is the share's own affair, and mixes away. More risk, more reward: true for beta, false for the swing." }] },

      { t: 'When everything falls together', sub: 'Fat tails, debt, and bets that are too big', s: [
        { k: 'draw', h: 'A day that cannot happen',
          n: "On an ordinary day, American shares move by about one percent. So draw the bell curve for that. On the nineteenth of October nineteen eighty seven, they fell by twenty and a half. That's over here. By the curve, the chance is below one in ten to the eighty eight. The universe is far too young for it. So the day isn't wrong. The curve is.",
          items: [arr([95, 430], [890, 430], 'axis', 0, { w: 2 }), ...[-20, -15, -10, -5, 0, 5].map(v => text(BELL.X(v), 452, String(v).replace('-', '−'), 'dim', 17, 'c', 0)), text(888, 482, 'change in one day, %', 'dim', 17, 'r', 0), path(BELL.curve(x => Math.exp(-x * x / 2) / Math.sqrt(2 * PI), -6, 5, 160), 'blue', 1, { dur: 1.6, w: 4 }), text(BELL.X(-1.4), 190, 'an ordinary day', 'blue', 20, 'r', 1),
            { t: 'circle', x: BELL.X(-20.5), y: `(430-16-4*abs(sin(3*t)))`, r: 12, col: 'rose', fill: 'rose', at: 3, dur: .3 }, arr([BELL.X(-20.5), 330], [BELL.X(-20.5), 392], 'rose', 3), text(BELL.X(-21.5), 306, '19 October 1987', 'rose', 21, 'l', 2), text(BELL.X(-21.5), 232, 'chance: below $10^{-88}$', 'gold', 22, 'l', 4)] },
        { k: 'draw', h: 'One pound of their own, twenty five borrowed',
          n: "Long-Term Capital Management was run by very clever people, two of them soon to win a Nobel Prize. They bet on tiny gaps that were sure to close. To make it pay, they borrowed twenty five pounds for each of their own. This thin strip is theirs. Now let everything they hold lose four percent. That's all. The strip is gone, and the debt is still there.",
          items: [bars(140, 170, 220, 300, [26], 26, ['gold'], 2.99, { until: 4 }), bars(140, 170, 220, 300, [26], 26, ['gold'], 3.99, { to: [24.9], toAt: 4.3 }), bars(140, 170, 220, 300, [25], 26, ['blue'], 2, { dur: 1.2 }), text(345, 330, 'borrowed: 25', 'blue', 23, 'l', 2), text(345, 176, 'their own: 1', 'gold', 23, 'l', 3),
            ln([175, 170], [325, 170], 'rose', 4, { dash: [6, 6], w: 2 }), text(560, 260, 'a fall of 4%:', 'rose', 23, 'l', 4), text(560, 302, '$0.04\\times 26 = 1.04$', 'rose', 24, 'l', 4.4), text(560, 356, 'more than they had', 'ink', 22, 'l', 6)] },
        { k: 'draw', h: 'The day the sticks line up',
          n: "They felt safe, because they had many bets with little to do with each other. Sticks pointing every way, so the way across is short. In August nineteen ninety eight, Russia stopped paying its debts. Everybody wanted cash, and sold whatever they had. Watch the sticks. In a crisis correlations run towards one, and the calm you mixed is gone, just when you need it.",
          items: [...chain('0', 0, 4), ln([CX0, CY0], [CX0 + ST * tipOf('cos'), CY0 - ST * tipOf('sin')], 'gold', 1, { w: 5, dash: [10, 7], until: 4 }), text(480, 140, 'quiet years: $\\rho$ near 0', 'green', 24, 'c', 1, { until: 4 }), text(655, 262, 'the risk of the whole', 'gold', 21, 'l', 1.4, { until: 4 }), ...chain(sm(.1, 2.6), 4), ln([80, 340], [880, 340], 'gold', 5, { w: 5, dash: [10, 7] }), text(480, 375, 'the risk of the whole', 'gold', 21, 'c', 5), text(480, 140, 'a crisis: $\\rho$ near 1', 'rose', 24, 'c', 5), text(480, 450, '4.6 billion dollars, in a few months', 'rose', 22, 'c', 5.6)] },
        { k: 'q', q: 'You have £10 000. You borrow £90 000 more, and buy shares for all of it. They fall by 5%. How much of your own money is gone?', qn: 'You have ten thousand pounds. You borrow ninety thousand more, and buy shares for all of it. They fall by five percent. How much of your own money is gone?', o: ['5%', '45%', '50%', 'All of it'], c: 2, a: 'Half of it: £5000',
          w: ['The loss is 5% of £100 000, which is £5000, and it is all yours', 'The lender gets £90 000 back whatever happens', '45% counts only the borrowed part. A fall of 10% takes everything'],
          an: "Half. Five percent of a hundred thousand is five thousand, and the loss is all yours: the lender wants the ninety back. Forty five leaves out your own part." },
        { k: 'draw', h: 'Even a good bet can be too big',
          n: "One last game: six times in ten you win what you bet, four times you lose it. How much should you put on each round? Put in everything, and the first loss ends it. Put in nothing, and nothing grows. Follow the dot. Growth is best at a fifth of what you have, about two percent a round. At twice that your money shrinks, though every single bet is a good one.",
          items: [arr([120, 400], [120, 128], 'axis', 0, { w: 2 }), arr([120, 400], [720, 400], 'axis', 0, { w: 2 }), text(132, 126, 'growth a round', 'dim', 17, 'l', 0), text(745, 390, 'part of your', 'dim', 17, 'l', 0), text(745, 412, 'money on each bet', 'dim', 17, 'l', 0), text(KE.X(.2), 424, '20%', 'gold', 19, 'c', 5), text(KE.X(.4) - 36, 424, '40%', 'rose', 19, 'c', 6), path(KE.curve(kel, 0, .42, 120), 'blue', 1, { dur: 2 }),
            { t: 'circle', x: KE.ex(KF), y: KE.ey(`(0.6*ln(1+${KF})+0.4*ln(1-${KF}))`), r: 11, col: 'gold', fill: 'gold', at: 4, dur: .1 }, ln(KE.P(.2, 0), KE.P(.2, kel(.2)), 'gold', 5, { dash: [6, 6], w: 2 }), text(KE.X(.2), KE.Y(kel(.2)) - 26, '$+2\\%$ a round', 'gold', 22, 'c', 5), text(KE.X(.435), 446, 'it shrinks', 'rose', 21, 'l', 6), text(735, 190, 'win: 6 in 10', 'green', 21, 'l', 0), text(735, 224, 'lose: 4 in 10', 'rose', 21, 'l', 0)] },
        { k: 'tip', more: true, h: 'The Kelly rule', p: 'For an even bet with chance $p$ of winning, stake the part $2p - 1$ of what you have. Here $2\\times 0.6 - 1 = 0.2$. It makes $p\\ln(1+f) + (1-p)\\ln(1-f)$ largest. If $p$ is only your guess, stake less.',
          n: "That's the Kelly rule: for an even bet, stake twice your chance of winning, minus one. If the chance is only a guess, stake less." }] },

      { t: 'Put it to work', sub: 'A fund your friend loves', s: [
        { k: 'xq', ctx: 'The market earns 8% and swings by 16%. The safe rate is 3%. The Tiger Fund earns 10% before its fee of 2.5%. It swings by 32%, with a correlation of 0.5 with the market.',
          ctxn: 'The market earns eight percent and swings by sixteen. The safe rate is three. The Tiger Fund earns ten percent, before its fee of two and a half. It swings by thirty two, with a correlation of zero point five with the market.',
          fig: [text(750, 166, 'swing', 'dim', 19), { t: 'chart', x: 610, y: 188, w: 280, h: 120, vals: [16, 32], labels: ['market', 'Tiger'], cols: ['violet', 'gold'], max: 39, unit: '%', px: 18 }, text(750, 352, 'return before fees', 'dim', 19), { t: 'chart', x: 610, y: 374, w: 280, h: 95, vals: [8, 10], labels: ['market', 'Tiger'], cols: ['violet', 'gold'], max: 12.5, unit: '%', px: 18 }],
          parts: [
            { q: 'Which return is fair for its risk?', m: 3, a: ['M1 $\\beta = 0.5\\times\\dfrac{32}{16}$', 'A1 $\\beta = 1$', 'A1 Fair: $3 + 1\\times 5 = 8\\%$'], w: 'Twice the swing is not twice the beta: its own risk can be diversified away, so it is not rewarded.', an: 'Beta is a half times thirty two over sixteen: one. So the fair return is the market’s own, eight percent, though the fund swings twice as much.' },
            { q: 'Is it worth its fee?', m: 2, a: ['M1 After the fee: $10 - 2.5 = 7.5\\%$', 'A1 Less than 8%, so no'], an: 'After the fee you get seven and a half, and eight would be fair. So no. The manager may be good, but he keeps all of it himself.' },
            { q: 'Half market, half Tiger: the swing?', m: 3, a: ['M1 Sticks: $8$ and $16$', 'M1 $\\sigma^2 = 64 + 256 + 2(8)(16)(0.5) = 448$', 'A1 $\\sigma = 21.2\\%$'], w: '24% is the plain average: it loses both method marks.', an: 'The sticks are eight and sixteen. Their squares and the middle term make four hundred and forty eight, and the root is twenty one point two. That is below the average of twenty four.' }] },
        { k: 'sum', p: ['$P = \\dfrac{D}{r-g}$: a small change in hope moves the price a lot', 'Luck makes stars. Fees are certain', 'Risks add like sticks: $\\sigma^2 = a^2 + b^2 + 2ab\\rho$', 'Own risk can be mixed away. Only $\\beta$ is paid', 'In a crisis $\\rho$ goes to 1, and debt does the rest'], at: [0, 1, 2, 3, 4],
          n: "So, a share's price is a guess, and it jumps when the guess does. Luck makes stars, but a fee is certain. Risks add like sticks, so mix things that don't move together. Only the risk you can't mix away is paid. And in a panic the sticks line up, so don't be standing there with borrowed money." }] },
    ],
  });
})();
