// Economics, topic 6: games (one long lesson, FORMAT.md section 7).
// Colours: the first player gold, the second blue, cheating and losses rose, what holds together green.
(function () {
  'use strict';
  const INK = '#0a1914';
  const min = (a, b) => `((${a}+${b}-abs(${a}-(${b})))/2)`, MOD = (v, T) => `((${v})-${T}*floor((${v})/${T}))`;
  const text = (x, y, s, col, px, al, at, o) => Object.assign({ t: 'text', x, y, s, col, px: px || 19, al: al || 'c', at }, o || {});
  const arr = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o || {});
  const line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o || {});
  const rect = (x, y, w, h, col, fill, at, o) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, o || {});
  const ball = (x, y, r, fill, at, o) => Object.assign({ t: 'circle', x, y, r, fill, col: fill, at, dur: .4 }, o || {});
  const fly = (x, y, col, at, o) => Object.assign({ t: 'mover', x, y, r: 8, col, at, dur: .3 }, o || {});
  const art = (x, y, paths, at, o) => Object.assign({ t: 'art', x, y, paths, at, dur: .5 }, o || {});
  // straight pieces joined in time, going round every `loop` seconds
  const PW = (T, v, loop) => { const u = loop ? MOD('t', loop) : 't'; return '(' + v[0] + T.slice(1).map((b, i) => { const a = T[i], m = (v[i + 1] - v[i]) / (b - a) / 2; return m ? `${m < 0 ? '-' : '+'}${Math.abs(m).toFixed(4)}*(abs(${u}-${a.toFixed(2)})-abs(${u}-${b.toFixed(2)})+${(b - a).toFixed(2)})` : ''; }).join('') + ')'; };

  // one penalty every 3 seconds: S is the side of the shot, K the side of the dive (-1 left, 1 right)
  const shots = (S, K, at, o) => { const u = min(`${MOD('t', 3)}/0.9`, '1');
    return [art(`480+${K}*125*${u}`, `262+22*${u}`, [
      { d: 'M-16 -12Q0 -24 16 -12L13 34L-13 34Z', fill: 'violet' }, { d: 'M-11 32L-15 74M11 32L15 74', col: 'violet', w: 9 }, { d: 'M-14 -8L-36 -50M14 -8L36 -50', col: 'violet', w: 8 }, { d: 'M0 -46a13 13 0 1 0 .1 0Z', fill: '#e6bd98' }], at, Object.assign({ rot: `${K}*66*${u}` }, o)),
      ball(`480+${S}*222*${u}`, `478-288*${u}`, 13, '#f0f4e8', at, o)]; };
  const N3 = 'floor(t/3)', goal = at => [art(0, 0, [{ d: 'M200 350V130H760V350', col: 'ink', w: 7, len: 1100 }, { d: Array.from({ length: 13 }, (_, i) => `M${240 + 40 * i} 134V350`).join('') + [170, 210, 250, 290, 330].map(y => `M203 ${y}H757`).join(''), col: 'rgba(228,238,178,.2)', w: 1.2, len: 9000 }, { d: 'M90 352H870', col: 'dim', w: 2 }], at)];

  // a table of two by two: the first player's numbers gold, the second's blue
  const table = (x, y, w, h, R, C, V, at, o) => { o = o || {}; const px = o.px || 28, L = [rect(x, y, 2 * w, 2 * h, 'dim', 'rgba(10,25,20,.5)', at[0]), line(x + w, y, x + w, y + 2 * h, 'dim', at[0], { w: 2 }), line(x, y + h, x + 2 * w, y + h, 'dim', at[0], { w: 2 })];
    R.forEach((s, i) => L.push(text(x - 14, y + h * (i + .5), s, 'gold', o.lp || 21, 'r', at[0]))); C.forEach((s, i) => L.push(text(x + w * (i + .5), y - 20, s, 'blue', o.lp || 21, 'c', at[0])));
    V.forEach((v, i) => { const cx = x + w * (i % 2 + .5), cy = y + h * (Math.floor(i / 2) + .5), t = at[i + 1]; L.push(text(cx - w * .2, cy, String(v[0]), 'gold', px, 'c', t), text(cx + w * .2, cy, String(v[1]), 'blue', px, 'c', t)); }); return L; };
  const ring = (x, y, w, h, i, side, at, r) => ({ t: 'circle', x: x + w * (i % 2 + .5 + side * .2), y: y + h * (Math.floor(i / 2) + .5), r: r || 27, col: side < 0 ? 'gold' : 'blue', w: 3, at });

  // guess two thirds: each round the ceiling comes down to two thirds of the last one
  const GX = v => 110 + 7.4 * v, CEIL = [100, 66.67, 44.44, 29.63, 19.75, 13.17, 8.78];

  // the kicker's two lines
  const DL = '0.9-0.3*x', DR = '0.7+0.25*x', ROOF = '((0.9-0.3*x+0.7+0.25*x)-abs(0.9-0.3*x-0.7-0.25*x))/2';
  const axes = { xr: [0, 1], yr: [.55, 1] };

  const van = (x, c, at, o) => art(x, 262, [{ d: 'M-36 -18Q-36 -28 -26 -28H14Q20 -28 24 -20L38 2V22H-36Z', fill: c }, { d: 'M12 -18H20L29 0H12Z', fill: INK }, { d: 'M-24 22a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM12 22a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z', fill: '#e4eeb2' }, { d: 'M-16 -30L-7 -46H-25ZM-16 -46a9 9 0 1 0 .1 0Z', fill: '#f5dca2' }], at, Object.assign({ dur: .25 }, o));
  const bx = m => 100 + .76 * m;
  const beach = (A, B, at, o) => [Object.assign(line(100, 330, `(${A}+${B})/2`, 330, 'gold', at, { w: 20, dur: .2 }), o), Object.assign(line(`(${A}+${B})/2`, 330, 860, 330, 'blue', at, { w: 20, dur: .2 }), o), Object.assign(line(`(${A}+${B})/2`, 300, `(${A}+${B})/2`, 372, 'ink', at, { w: 3, dur: .2 }), o), van(A, '#e8bd62', at, o), van(B, '#8cc8ff', at, o)];

  // the tree of entry
  const T0 = [400, 150], TS = [620, 270], OUT = [190, 330], FI = [490, 420], SH = [780, 420];
  const tree = (f, s, at) => [line(...T0, ...OUT, 'dim', at[0], { w: 3 }), line(...T0, ...TS, 'dim', at[0], { w: 3 }), line(...TS, ...FI, 'dim', at[1], { w: 3 }), line(...TS, ...SH, 'dim', at[1], { w: 3 }),
    ball(...T0, 11, '#8cc8ff', at[0]), text(T0[0] - 24, T0[1] - 14, 'the rival chooses', 'blue', 20, 'r', at[0]), ball(...TS, 11, '#e8bd62', at[1]), text(TS[0] + 24, TS[1] - 12, 'the shop chooses', 'gold', 20, 'l', at[1]),
    text(262, 232, 'stay out', 'ink', 19, 'r', at[0]), text(538, 200, 'come in', 'ink', 19, 'l', at[0]), text(534, 340, 'fight', 'ink', 19, 'r', at[1]), text(716, 335, 'share', 'ink', 19, 'l', at[1]),
    text(OUT[0], 362, 'shop $100$', 'gold', 23, 'c', at[0]), text(OUT[0], 394, 'rival $0$', 'blue', 23, 'c', at[0]), text(FI[0], 450, f[0], 'gold', 23, 'c', at[2]), text(FI[0], 482, f[1], 'blue', 23, 'c', at[2]), text(SH[0], 450, s[0], 'gold', 23, 'c', at[3]), s[1] ? text(SH[0], 482, s[1], 'blue', 23, 'c', at[3]) : null].filter(Boolean);
  const lit = (a, b, at) => arr(a[0], a[1], b[0], b[1], 'green', at, { w: 6 });

  // a round of the repeated game: N nice, C cheat
  const GREEN = '#9fe0b6', ROSE = '#f6a58a';
  const rounds = (x, y, cell, s, at, o) => Object.assign({ t: 'cells', x, y, cell, px: 17, rows: [[...s].map(k => k === 'N' ? 'nice' : 'cheat')], cols: [[...s].map(k => k === 'N' ? GREEN : ROSE)], at, dur: .6 }, o || {});
  // a slice of pie from share a to share b, starting at the top
  const slice = (a, b, r) => { const p = q => [r * Math.sin(q * 2 * Math.PI), -r * Math.cos(q * 2 * Math.PI)].map(v => v.toFixed(1)).join(' '); return `M0 0L${p(a)}A${r} ${r} 0 ${b - a > .5 ? 1 : 0} 1 ${p(b)}Z`; };
  const pie = (x, y, r, q, at, o) => art(x, y, [{ d: slice(0, q, r), fill: 'gold' }, { d: slice(q, 1, r), fill: 'blue' }, { d: slice(0, q, r), col: INK, w: 4 }], at, o);

  BVL.add('ec-t6', {
    title: 'Games: thinking when the other side is thinking too', challenge: true,
    intro: 'How often should a penalty taker shoot to his weaker side? The sum that answers it also explains petrol prices, tax checks, threats nobody believes, and why enemies in a trench sometimes stopped shooting.',
    chapters: [
      { t: 'The keeper has to guess', sub: 'How unpredictable should you be?', s: [
        { k: 'draw', h: 'Four tenths of a second',
          n: "A penalty takes about four tenths of a second. That's too quick for the keeper to wait and see, so he picks a side and goes. But if a kicker always shot to the same corner, every keeper would know it by Tuesday. So he has to mix it up. How much? Half and half is the obvious guess, and for this kicker it's wrong. There is one right number.",
          items: [...goal(0), ...shots(`sign(sin(2.1*${N3}+1))`, `sign(sin(4.3*${N3}+2.5))`, 0, { until: 2 }), ...shots('1', '1', 2, { until: 3 }), ...shots(`sign(sin(2.1*${N3}+1))`, `sign(sin(4.3*${N3}+2.5))`, 3),
            text(480, 515, 'always the same corner: always somebody waiting there', 'rose', 21, 'c', 2, { until: 3 }), text(145, 245, '? %', 'gold', 34, 'c', 4), text(815, 245, '? %', 'gold', 34, 'c', 4), text(480, 515, 'how often to each side?', 'gold', 22, 'c', 4)] },
        { k: 'pts', h: 'By the end you can', p: ['Find where a game settles', 'Work out the right amount of surprise', 'Tell a real threat from an empty one', 'Say when two rivals can keep a deal'],
          n: "A game, here, is anything where your best move depends on someone else's. Prices, taxes, ice cream." } ] },

      { t: 'Best replies', sub: 'Two petrol stations and a room full of guesses', s: [
        { k: 'draw', h: 'Two petrol stations, one road',
          n: "Two petrol stations on one road. Each picks a high price or a low one. Both high: fifty profit each. Both low: thirty each. If only one goes low, it takes seventy, and the other is left with ten. Now think for station A. If B is high, low pays seventy, not fifty. If B is low, low pays thirty, not ten. Low is better either way. B thinks exactly the same. So they both end up here.",
          items: [...table(330, 165, 220, 140, ['A high', 'A low'], ['B high', 'B low'], [[50, 50], [10, 70], [70, 10], [30, 30]], [1, 2, 4, 4, 3], { px: 34, lp: 23 }),
            ring(330, 165, 220, 140, 2, -1, 6, 32), ring(330, 165, 220, 140, 3, -1, 7, 32), text(100, 480, 'rings: the best reply', 'dim', 19, 'l', 6), ring(330, 165, 220, 140, 1, 1, 9, 32), ring(330, 165, 220, 140, 3, 1, 9, 32), { t: 'hl', x: 556, y: 311, w: 208, h: 128, col: 'green', at: 10 }, text(660, 480, 'both rings: it stops here', 'green', 21, 'c', 10)] },
        { k: 'def', term: 'Nash equilibrium', text: 'One choice for each player, such that nobody gains by changing their own choice alone. A choice that pays less than another one **whatever the others do** is strictly dominated.'.replace(/\*\*/g, ''),
          n: "That's a Nash equilibrium. One choice each, and nobody can do better by changing alone. And the high price was dominated: worse, whatever the other one does." },
        { k: 'tip', warn: true, h: 'Good for each is not good for both', wrong: 'An equilibrium is the best result for everybody.', strikeAt: 2, p: 'High and high makes $100$ together; they end on $60$. But from high and high, each gains $20$ by undercutting. That is why cartels form, and why they break.',
          n: "Equilibrium sounds like good news. Is it the best they can do? No. Together they could make a hundred, not sixty. But at high and high, each of them gains twenty by cutting the price, so it doesn't hold. So cartels form, and break." },
        { k: 'q', q: 'Café A opens late or closes early. Café B plays music or stays quiet. The profits are in the table. Where does it settle?', qn: 'Two cafés. A opens late or closes early, and B plays music or stays quiet. Their profits are in the table. Where does it settle?',
          fig: table(690, 210, 115, 100, ['late', 'early'], ['music', 'quiet'], [[6, 3], [7, 4], [5, 7], [4, 2]], [null, null, null, null, null], { px: 26, lp: 19 }),
          o: ['late, music', 'late, quiet', 'early, music', 'early, quiet'], c: 1, a: 'Late and quiet: $7$ and $4$',
          w: ['Late beats early for A in both columns: $6>5$ and $7>4$', 'B can see that, and against late, quiet pays $4$ and music $3$', 'Early and music has the largest total, $12$, but A would walk away from it: $6>5$', 'B cannot count on its own favourite, $7$: it needs A to play a dominated choice'],
          an: "Late and quiet. For A, late is better in both columns. So B only looks at the top row, and there quiet pays four against three. Early with music has the biggest total, but A would leave it at once: six beats five." },
        { k: 'draw', h: 'Two thirds of the average',
          n: "Try this one in class. Everybody writes a number from zero to a hundred, and whoever is nearest to two thirds of the average wins. The average can't be above a hundred, so nothing above sixty seven can win. But everybody sees that. So nothing above forty four can. Go round again, and it only stops at zero. So you write zero? You'd probably lose. In real rooms the average is in the thirties. The sum says where the thinking ends, not how far people go.",
          items: [arr(110, 470, 880, 470, 'dim', 1, { w: 2 }), ...[0, 20, 40, 60, 80, 100].map(v => text(GX(v), 494, String(v), 'dim', 18, 'c', 1)), line(110, 130, GX(100), 130, 'gold', 1, { w: 26 }),
            ...CEIL.slice(1).map((c, i) => line(110, 130 + 48 * (i + 1), `${GX(c).toFixed(1)}+${((CEIL[i] - c) * 7.4).toFixed(1)}*exp(-2.2*t)`, 130 + 48 * (i + 1), 'gold', [2, 4, 5, 5.25, 5.5, 5.75][i], { w: 26, dur: .2 })),
            text(GX(66.67) + 24, 178, '$66.7$', 'gold2', 21, 'l', 2.4), text(GX(44.44) + 24, 226, '$44.4$', 'gold2', 21, 'l', 4.4), text(GX(29.63) + 24, 274, '$29.6$', 'gold2', 21, 'l', 5.2), text(GX(8.78) + 24, 418, '$8.8$', 'gold2', 21, 'l', 5.8),
            rect(GX(30), 300, 74, 168, 'rose', 'rgba(246,165,138,.25)', 8), text(GX(41), 340, 'real averages: the thirties', 'rose', 22, 'l', 8), text(GX(41), 372, 'about one round of thinking', 'rose', 19, 'l', 9)] } ] },

      { t: 'The right amount of surprise', sub: 'Back to the penalty spot', s: [
        { k: 'draw', h: 'Nowhere to rest',
          n: "Our kicker is stronger on his right. Here are his chances. Left, with the keeper there: sixty in a hundred. Left, with the keeper gone: ninety five. Right, with the keeper gone: ninety. Right, with him there: seventy. Now look for a resting place. Top left: the kicker wants to switch. Then the keeper does. Then the kicker. Round and round. So plain choices give no equilibrium. But in nineteen fifty John Nash proved there always is one, if people may choose at random.",
          items: [rect(330, 165, 440, 280, 'dim', 'rgba(10,25,20,.5)', 1), line(550, 165, 550, 445, 'dim', 1), line(330, 305, 770, 305, 'dim', 1), text(440, 142, 'keeper left', 'violet', 22, 'c', 1), text(660, 142, 'keeper right', 'violet', 22, 'c', 1), text(314, 235, 'shoots left', 'gold', 22, 'r', 1), text(314, 375, 'shoots right', 'gold', 22, 'r', 1),
            text(440, 235, '$0.60$', 'ink', 30, 'c', 2), text(660, 235, '$0.95$', 'ink', 30, 'c', 3), text(440, 375, '$0.90$', 'ink', 30, 'c', 4), text(660, 375, '$0.70$', 'ink', 30, 'c', 5),
            arr(385, 250, 385, 360, 'gold', 7, { w: 4 }), arr(485, 420, 615, 420, 'violet', 8, { w: 4 }), arr(715, 360, 715, 250, 'gold', 9, { w: 4 }), arr(615, 190, 485, 190, 'violet', 10, { w: 4 }),
            fly(PW([0, 1, 2, 3, 4], [385, 385, 715, 715, 385], 4), PW([0, 1, 2, 3, 4], [190, 420, 420, 190, 190], 4), 'gold2', 10, { r: 10 }), text(550, 492, 'the chance of scoring: the kicker wants it high, the keeper low', 'dim', 19, 'c', 2)] },
        { k: 'draw', h: 'The keeper takes the lower line',
          n: "So let him go left with chance p. If the keeper dives left, the chance of scoring runs down this line. If he dives right, it runs up this one. And a keeper who knows p picks the lower line. So the kicker is stuck under this bent roof, and he wants its highest point. That's where the lines cross, and the keeper has nothing left to choose.",
          items: [{ t: 'graph', x: 140, y: 125, w: 700, h: 330, ...axes, xt: [[0, 'never'], [.5, 'half'], [1, 'always']], yt: [[.6, '0.60'], [.7, '0.70'], [.8, '0.80'], [.9, '0.90']], fns: [], at: 0 }, text(490, 500, 'how often he shoots left, $p$', 'dim', 20, 'c', 0), text(160, 118, 'chance of scoring', 'dim', 19, 'l', 0),
            { t: 'graph', x: 140, y: 125, w: 700, h: 330, ...axes, acol: 'rgba(0,0,0,0)', fns: [{ f: DL, col: 'violet', w: 4 }], at: 1 }, text(832, 328, 'keeper dives left', 'violet', 20, 'r', 1), { t: 'graph', x: 140, y: 125, w: 700, h: 330, ...axes, acol: 'rgba(0,0,0,0)', fns: [{ f: DR, col: 'blue', w: 4 }], at: 2 }, text(790, 140, 'keeper dives right', 'blue', 20, 'r', 2),
            { t: 'graph', x: 140, y: 125, w: 700, h: 330, ...axes, acol: 'rgba(0,0,0,0)', fns: [{ f: ROOF, col: 'gold', w: 8 }], trace: { f: 0, x: '0.45-0.42*cos(0.75*t)' }, at: 4 }, ball(394.5, 278.4, 10, '#9fe0b6', 5), text(394, 190, 'the best he can be sure of', 'green', 21, 'c', 5)] },
        { k: 'calc', h: 'The number', q: 'Chances of scoring: left into a left dive $0.60$, left into a right dive $0.95$, right into a left dive $0.90$, right into a right dive $0.70$. How often should he shoot left, and how many penalties go in?',
          qn: 'The four chances are on the board. How often should he shoot left, and what share of his penalties goes in?',
          fig: [{ t: 'graph', x: 620, y: 150, w: 280, h: 260, ...axes, xt: [[1, '1']], yt: [[.7, '0.7'], [.9, '0.9']], fns: [{ f: DL, col: 'violet', w: 4 }, { f: DR, col: 'blue', w: 4 }] }, text(760, 448, '$p$, how often left', 'dim', 19), line(721.8, 270.9, 721.8, 410, 'gold', null, { dash: [6, 5], w: 2.4, step: 2 }), ball(721.8, 270.9, 8, '#e8bd62', null, { step: 2 }), text(732, 392, '$0.364$', 'gold', 21, 'l', null, { step: 2 }), text(722, 240, '$0.791$', 'gold', 22, 'c', null, { step: 3 })],
          steps: [
            { s: 'Dive left: $0.60p+0.90(1-p)=0.90-0.30p$', why: 'weigh his two shots by how often he uses them', n: 'The keeper dives left. Weigh the two shots by how often he uses them: zero point nine, minus zero point three p.' },
            { s: 'Dive right: $0.95p+0.70(1-p)=0.70+0.25p$', why: 'the same with the other column', n: 'If the keeper dives right: zero point seven, plus zero point two five p.' },
            { s: 'Equal: $0.20=0.55p$, so $p=0.364$', why: 'then neither dive is better for the keeper', n: 'Set them equal. Zero point two is zero point five five p. So p is zero point three six four. A bit more than one in three.' },
            { s: 'Scored: $0.90-0.30\\times0.364=0.791$', why: 'the same on either line', n: 'Put it back in, and he scores zero point seven nine one. About four in five.' } ] },
        { k: 'eq', h: 'Whose numbers did we use?', lines: ['\\text{kicker: }\\;0.90-0.30p=0.70+0.25p\\;\\Rightarrow\\; p=0.364', '\\text{keeper: }\\;0.95-0.35q=0.70+0.20q\\;\\Rightarrow\\; q=0.455'], at: [0, 2], note: '$q$: how often the keeper dives left. Your mix leaves the other side nothing to choose between.',
          n: "The kicker's number came from making the keeper indifferent. So your mix is set by the other side, not by what feels comfortable. The keeper does the same back. Do real players manage that? An economist went through about fourteen hundred penalties, and could not catch them out." },
        { k: 'q', q: 'He trains his left corner all summer. Left past a keeper who dived right now goes in every time: $1.00$, not $0.95$. How often should he shoot left now?', qn: 'He trains his left corner all summer. Left, past a keeper who dived right, now goes in every time. How often should he shoot left now?',
          fig: [rect(690, 210, 230, 200, 'dim', 'rgba(10,25,20,.5)'), line(805, 210, 805, 410, 'dim'), line(690, 310, 920, 310, 'dim'), text(747, 180, 'dive left', 'violet', 18), text(863, 180, 'dive right', 'violet', 18), text(678, 260, 'left', 'gold', 20, 'r'), text(678, 360, 'right', 'gold', 20, 'r'), text(747, 260, '$0.60$', 'ink', 25), text(863, 260, '$1.00$', 'green', 27), text(747, 360, '$0.90$', 'ink', 25), text(863, 360, '$0.70$', 'ink', 25)],
          o: ['more often than before', 'exactly as often', 'less often than before', 'always'], c: 2, a: 'Less often: $p=\\tfrac13$, down from $0.364$',
          w: ['$0.90-0.30p=0.70+0.30p$ gives $p=0.333$', 'The keeper now guards the left more: $1-0.40q=0.70+0.20q$, $q=0.50$, up from $0.455$', 'So the gain comes on the right, which is open more often. He scores $0.80$, not $0.791$', '"More often" would be true if the keeper did not think. He does'],
          an: "Less often: one time in three. Look at the keeper. He heard about the summer too, and now guards the left half the time. That opens up the right. He does score more, eighty in a hundred, but by shooting right." } ] },

      { t: 'The lever is on the other side', sub: 'Tax checks, and ten people in a street', s: [
        { k: 'draw', h: 'Who decides how many cheat?',
          n: "Hiding your tax gains you a hundred. A check costs the tax office thirty, and wins the hundred back. Being caught hurts like losing four hundred. Hiding settles where a check just breaks even: thirty in a hundred. And checks settle where hiding just breaks even: one in five. Now make the punishment nine hundred. What moves? The checks. They fall to one in ten. The thirty who hide are still thirty.",
          items: [{ t: 'people', x: 76, y: 150, n: 100, per: 20, gap: 25, size: 22, mark: 30, markAt: 3, col: 'rose', at: 0 }, text(314, 325, 'thirty in a hundred hide', 'rose', 21, 'c', 3),
            text(60, 380, 'hiding gains $100$', 'ink', 20, 'l', 0), text(60, 414, 'a check costs $30$ and wins back $100$', 'ink', 20, 'l', 1), text(60, 448, 'being caught:', 'ink', 20, 'l', 2), text(290, 448, '$-400$', 'ink', 20, 'c', 2), line(258, 448, 322, 448, 'rose', 5, { w: 3 }), text(355, 448, '$-900$', 'rose', 24, 'l', 5),
            text(60, 492, '$100s=30$, so $s=0.30$', 'rose', 21, 'l', 3), text(410, 492, '$100(1-a)=400a$, so $a=0.20$', 'blue', 21, 'l', 4),
            { t: 'chart', x: 650, y: 150, w: 250, h: 270, vals: [30, 20], to: [30, 10], toAt: 7, max: 36, labels: ['hide', 'checked'], cols: ['rose', 'blue'], unit: '%', px: 20, at: 4 }] },
        { k: 'q', q: 'In the same model, what makes fewer people hide their tax?', o: ['doubling the punishment', 'halving what a check costs', 'halving the tax, so hiding gains only $50$', 'all three'], c: 1, a: 'Cheaper checks: $s=\\tfrac{15}{100}=0.15$', qn: 'In the same model, what makes fewer people hide their tax?',
          fig: [text(750, 190, 'a check breaks even when', 'dim', 20), { t: 'tex', x: 750, y: 245, s: 's=\\dfrac{\\text{cost of a check}}{\\text{what it wins back}}', px: 24, col: 'rose' }, text(750, 340, 'now: $\\;s=\\dfrac{30}{100}=0.30$', 'ink', 24)],
          w: ['The hiders settle where a check breaks even for the **office**: change its sums'.replace(/\*\*/g, ''), 'The punishment is not in that sum. It only cuts the checks', 'A lower tax wins back only $50$ a check: $s=\\tfrac{30}{50}=0.60$. More people hide'],
          an: "Cheaper checks. Hiding settles where a check breaks even for the office, and the punishment isn't in that sum. A lower tax even makes it worse: a check wins back only fifty, so sixty in a hundred hide. " },
        { k: 'draw', h: 'Who calls the ambulance?',
          n: "Somebody collapses in the street. Helping costs you one. The rescue is worth ten to everyone watching, whoever does it. So each of them hopes it's somebody else. Work it out, and with two people watching, nobody helps one time in a hundred. With ten, it's nearly eight. More people, less help, and nobody in that crowd had to be heartless.",
          items: [art(480, 250, [{ d: 'M-78 14Q-78 -14 -40 -12L40 -10Q78 -6 80 14Z', fill: 'rose' }, { d: 'M-98 -16a15 15 0 1 0 .1 0Z', fill: '#e6bd98' }], 0), line(150, 268, 810, 268, 'dim', 0, { w: 2 }), { t: 'people', x: 262, y: 165, n: 10, per: 10, gap: 48, size: 40, off: 'rgba(140,200,255,.85)', at: 2 },
            text(70, 320, 'help: $10-1=9$', 'ink', 21, 'l', 1), text(70, 360, 'wait: $10$, if anyone else helps', 'ink', 21, 'l', 2), text(70, 410, 'equal when $(1-p)^{n-1}=\\tfrac1{10}$', 'gold', 21, 'l', 4), text(70, 455, 'nobody helps: $(1-p)^n$', 'rose', 21, 'l', 4),
            { t: 'chart', x: 520, y: 325, w: 370, h: 135, vals: [1, 3.2, 5.6, 7.7], max: 9, labels: ['2', '3', '5', '10'], cols: ['green', 'gold', 'gold', 'rose'], unit: '%', px: 20, at: 4 }, text(705, 505, 'people watching: chance of no help', 'dim', 18, 'c', 4)] } ] },

      { t: 'More than one answer', sub: 'A stag, a hare and two vans', s: [
        { k: 'draw', h: 'How much do you trust him?',
          n: "Two hunters. Together they can get a stag, worth four to each. A hare is worth three, and you can catch one alone. But go for the stag alone, and you get nothing. So both on stag is an equilibrium, and so is both on hare. The stag pays four times the chance that he comes along. It beats a certain three only when you're three quarters sure of him. Two thirds sure? You both eat hare.",
          items: [{ t: 'graph', x: 140, y: 130, w: 660, h: 320, xr: [0, 1], yr: [0, 4.3], xt: [[.25, '0.25'], [.5, '0.5'], [.75, '0.75'], [1, '1']], yt: [1, 2, 3, 4], fns: [], at: 1 }, text(470, 498, 'how sure you are that he hunts the stag', 'dim', 20, 'c', 5), text(160, 118, 'what you bring home', 'dim', 19, 'l', 1),
            ball(800, 152.3, 9, '#9fe0b6', 1), text(816, 152, 'stag, both', 'green', 21, 'l', 1), line(140, 226.7, 800, 226.7, 'blue', 2, { w: 4 }), text(816, 227, 'hare', 'blue', 22, 'l', 2), ball(140, 450, 9, '#f6a58a', 3), text(240, 434, 'stag, alone', 'rose', 20, 'l', 3),
            { t: 'graph', x: 140, y: 130, w: 660, h: 320, xr: [0, 1], yr: [0, 4.3], acol: 'rgba(0,0,0,0)', fns: [{ f: '4*x', col: 'gold', w: 5 }], trace: { f: 0, x: '0.5-0.46*cos(0.7*t)' }, at: 6 }, text(330, 330, 'stag: $4p$', 'gold', 23, 'r', 6), line(635, 226.7, 635, 450, 'green', 7, { dash: [7, 6], w: 2.6 }), text(645, 400, 'from here on,', 'green', 20, 'l', 7), text(645, 426, 'the stag', 'green', 20, 'l', 7)] },
        { k: 'draw', h: 'Two vans on a beach',
          n: "Two ice cream vans on a long beach. Everyone walks to the nearer one. At three hundred metres and seven hundred, each gets half the beach. Then the gold one creeps towards the blue one. Its part grows! So the blue one does the same. They stop only in the middle, side by side. Half each, as before. But people now walk twice as far as with the vans at the quarter points. Two parties chasing the same voter end up here too.",
          items: [line(100, 352, 860, 352, 'dim', 0, { w: 2 }), ...[0, 250, 500, 750, 1000].map(m => text(bx(m), 392, m === 1000 ? '1 km' : m + ' m', 'dim', 18, 'c', 0)),
            ...beach(String(bx(300)), String(bx(700)), 2, { until: 3 }), ...beach(PW([0, 3], [bx(300), bx(590)]), String(bx(700)), 3, { until: 5 }), ...beach(String(bx(590)), PW([0, 1.6], [bx(700), bx(500)]), 5, { until: 6 }), ...beach(PW([0, 1.4], [bx(590), bx(450)]), PW([0, 1.4], [bx(500), bx(550)]), 6),
            text(480, 180, 'half each', 'ink', 23, 'c', 2, { until: 3 }), text(480, 180, 'gold: $64.5\\%$', 'gold', 23, 'c', 4, { until: 5 }), text(480, 180, 'half each again', 'ink', 23, 'c', 7),
            text(480, 440, 'average walk, both in the middle: $250$ m', 'rose', 22, 'c', 8), text(480, 480, 'average walk, vans at $250$ m and $750$ m: $125$ m', 'green', 22, 'c', 8)] } ] },

      { t: 'Threats', sub: 'Start at the end and walk back', s: [
        { k: 'draw', h: '"Come in, and there will be war"',
          n: "Now they take turns. One shop has the town to itself, and earns a hundred. A rival may come in. The shop says: do that, and I'll start a price war. War costs them ten each. Sharing gives them forty each. Do you believe the threat? Go to the end of the tree. The rival is already in. Lose ten, or earn forty? The shop shares. The rival sees that coming, and walks in. The threat was empty.",
          items: [...tree(['shop $-10$', 'rival $-10$'], ['shop $40$', 'rival $40$'], [1, 3, 4, 5]), { t: 'hl', x: 410, y: 430, w: 450, h: 74, at: 7, until: 9.5 }, lit(TS, SH, 10), { t: 'strike', x1: 528, y1: 372, x2: 578, y2: 322, at: 10 }, lit(T0, TS, 11), text(190, 460, 'solve the last move first', 'green', 21, 'c', 7)] },
        { k: 'draw', h: 'Throw an option away',
          n: "So how do you make it believable? Spend thirty on a big warehouse you don't need. Now the shop is built for war. A fight would bring it fifty, and cost the rival twenty. Sharing brings it only twenty. So at the end of the tree, it would fight. The rival works that out, and stays away. The shop keeps a hundred, less the thirty. Seventy, not forty. It paid to throw a choice away.",
          items: [...tree(['shop $50$', 'rival $-20$'], ['shop $20$', ''], [1, 1, 3, 4]), art(806, 190, [{ d: 'M-60 40V-16L0 -46L60 -16V40Z', col: 'gold', w: 3, fill: 'rgba(232,189,98,.18)' }, { d: 'M-34 40V4H34V40M-34 16H34M-34 28H34', col: 'gold', w: 2 }], 1), text(806, 118, '$-30$, already spent', 'gold', 20, 'c', 1),
            lit(TS, FI, 5), lit(T0, OUT, 6), fly(PW([0, 1.6, 2.4], [T0[0], OUT[0], OUT[0]], 2.4), PW([0, 1.6, 2.4], [T0[1], OUT[1], OUT[1]], 2.4), 'gold2', 6, { r: 10 }), text(OUT[0], 440, '$100-30=70$', 'green', 27, 'c', 7)] },
        { k: 'q', q: '"Give me a rise, or I leave." When should the boss believe it?', o: ['when it is said loudly enough', 'when it is put in writing', 'when a better offer from elsewhere is in your pocket', 'when you have worked there longest'], c: 2, a: 'When leaving would really be your better move',
          w: ['A threat counts if carrying it out is your best reply at that moment', 'With a better offer, if the boss says no, you go', 'Loud or in writing, it costs nothing to say, and nothing to forget', 'Without the offer, the last branch of the tree is "stay"'],
          an: "When you have a better offer in your pocket. Go to the end of the tree: the boss has said no. Would you really go? With the offer, yes. Without it you'd stay, and the boss knows it." } ] },

      { t: 'Playing again tomorrow', sub: 'Trenches, cartels and a polite program', s: [
        { k: 'draw', h: 'Winter 1914',
          n: "In the winter of nineteen fourteen, some trenches went strangely polite. The guns fired at the same hour every evening, at the same patch of empty mud. Nobody had signed anything. But these men met day after day. Shell him tonight, and he shells you tomorrow. The staff officers broke it up by ordering raids.",
          items: [art(0, 0, [{ d: 'M40 400H170L185 470H265L280 400H680L695 470H775L790 400H920', col: 'dim', w: 4, len: 1400 }], 0), { t: 'people', x: 200, y: 448, n: 3, per: 3, gap: 26, size: 26, off: 'gold', at: 0 }, { t: 'people', x: 710, y: 448, n: 3, per: 3, gap: 26, size: 26, off: 'blue', at: 0 },
            fly(`240+230*${min(MOD('t', 3.2) + '/2', '1')}`, `420-940*${min(MOD('t', 3.2) + '/2', '1')}*(1.021-${min(MOD('t', 3.2) + '/2', '1')})`, 'gold2', 1, { trail: .5 }), fly(`720-230*${min(MOD('t+1.6', 3.2) + '/2', '1')}`, `420-940*${min(MOD('t+1.6', 3.2) + '/2', '1')}*(1.021-${min(MOD('t+1.6', 3.2) + '/2', '1')})`, 'blue', 1, { trail: .5 }),
            art(480, 400, [{ d: 'M-42 0Q-24 16 0 17Q24 16 42 0', col: 'rose', w: 4 }], 1), text(480, 446, 'empty mud, every evening', 'rose', 20, 'c', 1), text(480, 505, 'hit him tonight $\\to$ he hits you tomorrow', 'green', 23, 'c', 4)] },
        { k: 'draw', h: 'Keep the deal, or break it once?',
          n: "Put numbers on it. Two firms keep a quiet deal, worth ten a year each. Break it, and you take fifteen, once. Then it's war: six a year. Is that worth it? It depends how much the future counts. Say each year counts for eight tenths of the one before. That's delta. Add it all up, and the deal is worth fifty. Cheating is worth thirty nine. So you keep your word.",
          items: [text(60, 200, 'keep it', 'green', 24, 'l', 1), text(60, 405, 'break it', 'rose', 24, 'l', 2), { t: 'chart', x: 170, y: 130, w: 560, h: 135, vals: [10, 10, 10, 10, 10, 10], to: [10, 8, 6.4, 5.12, 4.1, 3.28], toAt: 6, max: 15, labels: ['now', 'year 1', 'year 2', 'year 3', 'year 4', 'year 5'], col: 'green', dp: 1, at: 1 }, { t: 'chart', x: 170, y: 325, w: 560, h: 135, vals: [15, 6, 6, 6, 6, 6], to: [15, 4.8, 3.84, 3.07, 2.46, 1.97], toAt: 6, max: 15, labels: ['now', 'year 1', 'year 2', 'year 3', 'year 4', 'year 5'], col: 'rose', dp: 1, at: 2 },
            text(750, 240, '…', 'dim', 30, 'l', 1), text(750, 435, '…', 'dim', 30, 'l', 2), text(480, 512, 'each year counts $\\delta=0.8$ of the one before', 'gold', 21, 'c', 6), text(840, 200, '$50$', 'green', 40, 'c', 8), text(840, 405, '$39$', 'rose', 40, 'c', 9), text(840, 150, 'all of it', 'dim', 19, 'c', 8)] },
        { k: 'calc', h: 'How patient must they be?', q: 'The deal pays $10$ a year. A cheat takes $15$ a year until caught, then $6$ a year for ever. Find the smallest $\\delta$ that holds the deal (a) if cheating is seen after one year, (b) if it takes two years.',
          qn: 'The deal pays ten a year. A cheat takes fifteen a year until caught, then six for ever. What is the smallest delta that holds the deal? First if cheating is seen after one year, then if it takes two.',
          fig: [{ t: 'graph', x: 620, y: 150, w: 280, h: 260, xr: [0, 1], yr: [0, 16], xt: [[1, '1']], yt: [6, 10, 15], fns: [{ f: '10', col: 'green', w: 4 }] }, text(760, 448, '$\\delta$, how much next year counts', 'dim', 18), { t: 'graph', x: 620, y: 150, w: 280, h: 260, xr: [0, 1], yr: [0, 16], acol: 'rgba(0,0,0,0)', fns: [{ f: '15-9*x', col: 'rose', w: 4 }], step: 1 }, ball(775.6, 247.5, 8, '#f6a58a', null, { step: 2 }), text(768, 272, '$0.556$', 'rose', 20, 'r', null, { step: 2 }), { t: 'graph', x: 620, y: 150, w: 280, h: 260, xr: [0, 1], yr: [0, 16], acol: 'rgba(0,0,0,0)', fns: [{ f: '15-9*x^2', col: 'violet', w: 4 }], step: 3 }, ball(828.7, 247.5, 8, '#c9b4ff', null, { step: 4 }), text(838, 222, '$0.745$', 'violet', 20, 'l', null, { step: 4 })],
          steps: [
            { s: 'Keep: $10+10\\delta+10\\delta^2+\\dots=\\dfrac{10}{1-\\delta}$', why: 'a sum that shrinks by $\\delta$ each year', n: 'Keep the deal for ever: ten over one minus delta.' },
            { s: 'Cheat: $15+\\dfrac{6\\delta}{1-\\delta}$', why: '$15$ once, then $6$ a year', n: 'Cheat: fifteen once, and then six a year, starting next year.' },
            { s: 'Times $1-\\delta$: $10\\ge15-9\\delta$, so $\\delta\\ge\\tfrac59=0.556$', why: '$\\delta\\ge\\dfrac{g-c}{g-p}$: cheat $g$, deal $c$, punishment $p$', n: 'Multiply by one minus delta, and tidy up. Delta is at least five ninths: zero point five five six.' },
            { s: 'Two years: $10\\ge15-9\\delta^2$', why: '$15+15\\delta$, and only then the sixes', n: 'If it takes two years, the cheat has two fat years, and delta becomes delta squared.' },
            { s: '$\\delta\\ge\\sqrt{\\tfrac59}=0.745$', why: 'cheating that stays hidden needs more patience', n: 'Take the root: zero point seven four five. So hiding breaks deals, not just greed. And delta also holds the chance that you meet again at all.' } ] },
        { k: 'draw', h: 'The program that never won a match',
          n: "Around nineteen eighty, Robert Axelrod held a contest for programs playing a game like this. Two hundred rounds a match. Nice and nice: three each. Cheat and cheat: one each. Cheat a nice one: five, and nothing for him. The winner was tit for tat: start nice, then copy the other's last move. Against a pure cheat it loses round one and ties the rest: one ninety nine to two hundred and four. It can't win a match! But with a friend it makes six hundred. Two cheats get two hundred.",
          items: [text(250, 173, 'tit for tat', 'gold', 22, 'r', 5), rounds(270, 145, 56, 'NCCCCCCC', 6, { dur: 2.5 }), text(250, 233, 'always cheats', 'blue', 22, 'r', 6), rounds(270, 205, 56, 'CCCCCCCC', 6, { dur: 2.5 }), text(730, 173, '… $199$', 'gold', 27, 'l', 6.5), text(730, 233, '… $204$', 'blue', 27, 'l', 6.5),
            text(60, 116, 'nice, nice: $3,3$', 'green', 20, 'l', 2), text(330, 116, 'cheat, cheat: $1,1$', 'rose', 20, 'l', 3), text(620, 116, 'cheat on nice: $5,0$', 'ink', 20, 'l', 4),
            { t: 'chart', x: 150, y: 310, w: 660, h: 145, vals: [199, 600, 200], max: 680, labels: ['tit for tat, against a cheat', 'tit for tat, with a friend', 'a cheat, against a cheat'], cols: ['gold', 'green', 'rose'], px: 18, at: 8 }] },
        { k: 'q', q: 'Two firms will meet exactly $20$ times, and both know it. Each time it is the petrol station game. What do best replies give?', qn: 'Two firms will meet exactly twenty times, and both know it. Each time it is the petrol station game. What do best replies give?',
          o: ['high prices all twenty times', 'high prices until the last time, then low', 'low prices from the very first time', 'one of them high, the other low'], c: 2, a: 'Low from the start',
          w: ['Time $20$ has no tomorrow, so both go low', 'Then time $19$ has nothing to protect either, and so on back to time $1$', '"Only the last time" stops the argument one step too early', 'The shadow of the future needs a future with no known end'],
          an: "Low from the very first time. The twentieth has no tomorrow, so both go low. But then the nineteenth has nothing left to protect, and it unravels all the way back. Breaking only the last one stops one step too early." },
        { k: 'tip', more: true, h: 'A grain of doubt', p: 'Say $5\\%$ of shop chains fight whatever it costs, and the others fight half the time. After ten fights in a row: $\\dfrac{0.05}{0.05+0.95\\times0.5^{10}}=0.982$. So a soft chain fights, to be taken for a tough one.',
          n: "Real chains of shops don't unravel like that. Say one in twenty simply loves a fight, and the others fight half the time. After ten fights in a row, you'd be ninety eight per cent sure it's the mad one. So it pays a sane chain to look mad." } ] },

      { t: 'Who can wait?', sub: 'A pie, and a challenge', s: [
        { k: 'draw', h: 'The pie melts while you argue',
          n: "Two people split a pie. One offers. The other takes it, or makes an offer back. But every no costs a tenth of the pie. Play it well, and the first to offer gets fifty three per cent. Now let waiting cost him twice as much. He's down to thirty six. Power here isn't shouting. It's being able to wait. And real people often turn down a mean offer and take nothing.",
          items: [pie(480, 285, 155, .5, 0, { s: `0.9^floor(${MOD('t', 9)}/1.1)`, until: 4 }), text(480, 470, 'every no: a tenth is gone', 'rose', 23, 'c', 3, { until: 4 }),
            pie(270, 280, 120, .5263, 4), text(270, 135, 'equally patient', 'ink', 22, 'c', 4), text(270, 435, '$\\dfrac1{1+0.9}=0.526$', 'gold', 24, 'c', 4.4), pie(690, 280, 120, .3571, 5), text(690, 135, 'the first one cannot wait', 'ink', 22, 'c', 5), text(690, 435, '$\\dfrac{1-0.9}{1-0.8\\times0.9}=0.357$', 'gold', 24, 'c', 6), text(480, 505, 'gold: whoever offers first', 'gold', 19, 'c', 4.4)] },
        { k: 'xq', ctx: 'Two boats share a bay and have agreed on a quota. The table shows what each earns in a week.',
          ctxn: 'Two boats share a bay, and have agreed on a quota. What each earns in a week is in the table.',
          fig: table(700, 360, 105, 68, ['keep', 'break'], ['keep', 'break'], [[12, 12], [5, 20], [20, 5], [8, 8]], [null, null, null, null, null], { px: 25, lp: 19 }),
          parts: [
            { q: 'They meet for one week only. What happens, and why?', m: 3, a: ['M1 If the other keeps, breaking pays $20>12$; if the other breaks, $8>5$', 'A1 Both break: $8$ each', 'B1 No one can gain by changing alone, though both would prefer $12$'], w: 'Check both columns, or it is not dominance.',
              an: 'Breaking pays more if the other keeps, twenty against twelve, and if the other breaks, eight against five. So both break, and earn eight, though both would rather have twelve.' },
            { q: 'They meet every week, for ever, and one cheat ends the quota. Which $\\delta$ keeps it alive?', qn: 'They meet every week, for ever, and one cheat ends the quota. Which delta keeps it alive?', m: 2, a: ['M1 $\\delta\\ge\\dfrac{20-12}{20-8}$', 'A1 $\\delta\\ge\\tfrac23$'],
              an: 'Twenty less twelve, over twenty less eight. That is eight twelfths, so delta must be at least two thirds.' },
            { q: 'Fishing ends after week $10$, and both know it. What changes, and what would help?', qn: 'Fishing ends after week ten, and both know it. What changes, and what would help?', m: 3, a: ['B1 In week $10$ there is no future, so both break', 'B1 Then week $9$ has nothing to protect, and so back to week $1$', 'B1 A fine or a deposit that makes breaking cost more than $8$ on the spot'],
              an: 'In week ten there is no future, so both break. Then week nine has nothing to protect, and it unravels to week one. What helps is something that bites on the spot: a deposit of more than eight, lost if you cheat.' } ] },
        { k: 'sum', p: ['Equilibrium: everyone gives a best reply. Good for each, not always for both', 'No rest in plain choices? Mix, until the **other** side has nothing to choose'.replace(/\*\*/g, ''), 'To change one side, change the sums of the other', 'A threat: go to the end of the tree, and see if it would still be done', 'A deal holds if $\\delta\\ge\\dfrac{g-c}{g-p}$ and nobody knows the last day'],
          n: "So, back to the penalty spot. Left, thirty six times in a hundred, and the reason is the keeper. So ask what the other side will do. Check a threat at the end of the tree. And be careful with anyone who knows it's the last day." } ] },
    ],
  });
})();
