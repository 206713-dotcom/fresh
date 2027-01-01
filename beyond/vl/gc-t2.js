// Graphs and Counting, topic 2 — The art of counting. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what is being counted gold, the easy thing it is matched with blue, what is counted wrongly rose, answers lime.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const INK = '#0a1914', DISC = '#17392f', EDGE = 'rgba(228,238,178,.35)';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); };
  const circ = (g, x, y, r, c, w) => { g.strokeStyle = c; g.lineWidth = w || 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); };
  const box = (g, x, y, w, h, fill, edge, lw) => { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.strokeRect(x, y, w, h); } };
  // every way to pay 100 cents with coins of 50, 20, 10, 5, 2 and 1
  const COIN = [50, 20, 10, 5, 2, 1], PAY = []; (function go(i, left, a) { if (i === 5) { PAY.push(a.concat(left)); return; } for (let k = 0; k * COIN[i] <= left; k++) go(i + 1, left - k * COIN[i], a.concat(k)); })(0, 100, []);
  const SHOW = [0, 1].map((_, j) => PAY[[4381, 3790][j]]).concat(Array.from({ length: 60 }, (_, i) => PAY[(1733 * i + 911) % PAY.length]));
  const coins = (g, q, a) => { const L = []; a.forEach((n, i) => { for (let k = 0; k < n; k++) L.push(i); }); const R = [36, 31, 27, 29, 22, 18]; let x = 48, y = 158; L.forEach(i => { const r = R[i]; if (x + 2 * r > 915) { x = 48; y += 60; } q.K.dot(g, x + r, y, r - 1.5, i < 3 ? q.C.gold : q.C.rose); q.say(String(COIN[i]), x + r, y + 1, INK, r * .95); x += 2 * r + 2; }); };
  const WALK = [0, 1, 0, -1, 0, 1, 2, 1, 2, 1, 0], QUE = [1, 1, -1, 1, -1, -1, 1, 1, -1, -1];
  const TEAMS = []; for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) for (let c = b + 1; c < 6; c++) TEAMS.push([a, b, c]);
  const PERM = []; (function go(a) { if (a.length === 4) { PERM.push(a); return; } for (let i = 1; i < 5; i++) if (!a.includes(i)) go(a.concat(i)); })([]);
  const nobody = a => a.every((v, i) => v !== i + 1);
  const passes = (() => { const A = Array(11).fill(1), B = A.slice(), D = []; for (let n = 2; n < 11; n++) B[n] += B[n - 2]; const E = B.slice(); for (let n = 5; n < 11; n++) E[n] += E[n - 5]; return [A, B, E]; })();

  BVL.add('gc-t2', {
    title: 'The art of counting: get the number, skip the list',
    intro: 'You can pay one euro with small coins in 4562 ways. You won’t list them. Match, mirror, count too much and repair it, and hang the answers on a line: that gets you the number, and a good deal more.',
    chapters: [
      { t: 'How many ways to pay a euro?', sub: 'Too many to write down', s: [
        fx('One euro in small coins',
          "You've got to pay one euro, and you have a big bag of coins: fifties, twenties, tens, fives, twos and ones. In how many ways can you do it? Here's one. Here's another. One every five seconds would take you more than six hours. There are four thousand five hundred and sixty two. You won't need the list. By the end, you'll get that number from six quick passes along a line.",
          [T(905, 440, 'no list needed', 6, 'lime', 27, 'r')],
          (g, q) => {
            const { C, at, on } = q; if (at(2) < 0) { [50, 20, 10, 5, 2, 1].forEach((v, i) => fade(g, on(.45 + i * .06, .5), () => { q.K.dot(g, 130 + i * 140, 250, 54 - i * 5, i < 3 ? C.gold : C.rose); q.say(String(v), 130 + i * 140, 252, INK, 42 - i * 3); })); return; }
            const i = at(4) > 0 ? 2 + Math.floor(at(4) / .5) % 60 : at(3) > 0 ? 1 : 0; coins(g, q, SHOW[i]); const n = at(4) > 0 ? Math.round(ease(at(4) / (at(4) - at(5) + .6)) * 4560) + 2 : i + 1; q.say(String(at(5) > .6 ? 4562 : n), 60, 440, C.gold, 84, 'left'); q.say('ways', at(4) > 0 ? 325 : 155, 458, C.ink, 30, 'left');
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Match a hard count with an easy one', 'Use a mirror to remove the bad cases', 'Count too much, and repair it exactly', 'Prove that two things must share a box', 'Turn a list of answers into algebra'],
          n: "You need five tricks, and they have one thing in common. You never count the thing you were asked about." },
      ] },

      { t: 'Two views of one thing', sub: 'Match it with something easy', s: [
        fx('Ten sweets, four kinds',
          "A shop has four kinds of sweets, and you take ten. Only the numbers matter. How many different bags are there? Line your sweets up by kind, and put a bar between two kinds. Now the colours can go, because the bars say it all. Move the bars, and you get another bag. Two bars side by side just means none of that kind. So every bag is a row of thirteen places, with three picked for the bars. That's two hundred and eighty six.",
          [T(480, 420, '$\\dbinom{13}{3} = 286$', 8, 'lime', 36, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 90 + 65 * i, B = [[3, 6, 7], [2, 6, 10], [0, 5, 9]], W = ['gold', 'blue', 'rose', 'green'], sort = ease((at(3) - .2) / 1.5), m = ease(at(5) / .9) + ease((at(5) - 1.7) / .9), a = Math.min(2, Math.floor(m + .001)), b = Math.min(2, a + 1), f = m - a, back = ease(at(6) / 1), grey = on(4, 1.2);
            const bars = [0, 1, 2].map(j => mix(mix(B[a][j], B[b][j], f), B[0][j], back)), R = bars.map(v => Math.round(v)), free = []; for (let i = 0; i < 13; i++) if (!R.includes(i)) free.push(i); const mess = [[250, 150], [520, 190], [330, 215], [610, 140], [430, 130], [700, 200], [180, 200], [420, 225], [560, 245], [300, 275]];
            const kindOf = i => R.filter(v => v < i).length, pos = i => kindOf(i); free.forEach((s, i) => { const x = mix(mess[i][0], X(s), sort), y = mix(mess[i][1] + 20, 225, sort), k = pos(s); K.dot(g, x, y, 24, K.col(W[k])); fade(g, grey * .86, () => K.dot(g, x, y, 24.5, '#c9d4c6')); });
            if (sort > .2) bars.forEach((v, j) => fade(g, on(3.5 + j * .12, .5), () => { g.fillStyle = C.lime; g.fillRect(X(v) - 5, 180, 10, 90); })); if (at(4) > 0) { const e = [-1, ...R, 13]; for (let k = 0; k < 4; k++) { const n = e[k + 1] - e[k] - 1, x = (X(e[k] + 1) + X(e[k + 1] - 1)) / 2; fade(g, grey, () => q.say(String(n), n ? x : X((e[k] + e[k + 1]) / 2), 312, K.col(W[k]), 32)); } }
            fade(g, on(7), () => { for (let i = 0; i < 13; i++) box(g, X(i) - 29, 170, 58, 110, null, EDGE, 2); });
          }),
        fx('Teams with Anna, and without',
          "The same trick proves things. Here are all the teams of three that you can make from six people. Anna is the gold one. In some teams she's there, and then you pick two more from the other five. In the rest she isn't, and you pick all three from the five. Ten and ten make twenty. That's the rule of Pascal's triangle, proved without any algebra. You counted one pile in two ways.",
          [T(250, 420, '$\\binom52 = 10$', 3, 'gold', 30, 'c'), T(710, 420, '$\\binom53 = 10$', 4, 'blue', 30, 'c'), T(480, 490, '$\\binom nk = \\binom{n-1}{k-1}+\\binom{n-1}k$', 6, 'lime', 31, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, k = ease((at(3) - .2) / 1.4); TEAMS.forEach((c, i) => { const w = c[0] === 0, j = w ? TEAMS.slice(0, i).filter(z => z[0] === 0).length : TEAMS.slice(0, i).filter(z => z[0] !== 0).length, x0 = 480 + (i % 5 - 2) * 130, y0 = 155 + Math.floor(i / 5) * 62, x1 = (w ? 250 : 710) + (j % 2 - .5) * 165, y1 = 145 + Math.floor(j / 2) * 51, x = mix(x0, x1, k), y = mix(y0, y1, k); fade(g, on(1 + i * .03, .4), () => { box(g, x - 59, y - 21, 118, 42, DISC, k > .9 ? K.col(w ? 'gold' : 'blue') : EDGE, 1.8); for (let p = 0; p < 6; p++) { const X = x - 45 + p * 18, on1 = c.includes(p); if (on1) K.dot(g, X, y, p ? 7.5 : 9, p ? C.ink : at(2) > 0 ? C.gold : C.ink); else circ(g, X, y, 5, 'rgba(159,179,164,.5)', 1.4); } }); });
          }),
        { k: 'q', q: 'Three children share $12$ equal marbles, and each gets at least one. In how many ways?', qn: 'Three children share twelve equal marbles, and each gets at least one. In how many ways?',
          fig: [...Array.from({ length: 12 }, (_, i) => ({ t: 'circle', x: 640 + 46 * (i % 6), y: 170 + 46 * Math.floor(i / 6), r: 16, fill: 'gold', col: 'gold' })), ...[0, 1, 2].flatMap(i => [{ t: 'rect', x: 600 + 110 * i, y: 320, w: 90, h: 80, col: 'blue' }, T(645 + 110 * i, 361, '?', null, 'blue', 34, 'c'), { t: 'arrow', x1: 755 + 30 * (i - 1), y1: 245, x2: 755 + 90 * (i - 1), y2: 306, col: 'dim' }])],
          o: ['$55$', '$66$', '$91$', '$220$'], c: 0, a: '$\\dbinom{11}2 = 55$',
          w: ['Give each child one first. Then $9$ marbles and $2$ bars: $11$ places', '$91 = \\binom{14}2$ lets a child go away with nothing', '$66 = \\binom{12}2$ uses $12$ places, but only $11$ are left', '$220 = \\binom{12}3$ picks marbles, but they are all equal'],
          an: "Fifty five. Give every child one marble first, and then nobody can be left out. That leaves nine marbles and two bars, so pick two places out of eleven. Ninety one is the answer if a child may get nothing." },
      ] },

      { t: 'The mirror', sub: 'Walks that never go below', s: [
        fx('Flip the bad ones',
          "You take five steps up and five steps down, in any order. How many of these walks never go below the start? Count the bad ones. A bad walk gets to minus one at some point. This is the first time. From here on, hold it up to a mirror. Now it ends at minus two. And you can flip it back again, so nothing gets lost. There are as many bad walks as there are walks to minus two. And those are easy: four steps up, six down, any order.",
          [T(905, 124, 'bad walks $=$ walks to $-2$', 8, 'lime', 25, 'r'), T(892, 265, 'steps', 0, 'dim', 20, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 115 + 72 * i, Y = h => 265 - 50 * h, k = ease((at(5) - .5) / 1.6), B = ease(at(7) / 1) * (1 - ease((at(7) - 1.7) / 1)), f = k * (1 - B); [2, 1, 0, -1, -2, -3, -4].forEach(h => { K.line(g, X(0), Y(h), X(10), Y(h), h ? 'rgba(159,179,164,.22)' : C.axis, h ? 1.5 : 2.6); q.say(h < 0 ? '−' + -h : String(h), 82, Y(h), h === 0 ? C.ink : C.dim, 22); });
            fade(g, on(3), () => K.line(g, X(0), Y(-1), X(10), Y(-1), C.rose, 3, [10, 8])); const P = WALK.map((h, i) => [X(i), Y(h)]), d = cl(at(0) / 4); K.poly(g, P, d, C.gold, 5); const M = WALK.map((h, i) => [X(i), Y(i < 3 ? h : mix(h, -2 - h, f))]).slice(3); if (k > 0) { K.poly(g, M, 1, C.blue, 5.5); K.dot(g, ...M[7], 11, C.blue); } if (d >= 1) K.dot(g, ...P[10], 10, C.gold); fade(g, on(4), () => { K.dot(g, X(3), Y(-1), 10, C.rose); circ(g, X(3), Y(-1), 20 + 3 * Math.sin(4 * q.t), C.rose, 3); });
          }),
        { k: 'eq', h: 'The good walks',
          lines: ['\\text{all: } \\binom{10}5 = 252', '\\text{bad: } \\binom{10}4 = 210', '252-210 = 42', 'C_n = \\binom{2n}n-\\binom{2n}{n+1} = \\frac1{n+1}\\binom{2n}n'], box: 3, at: [0, 1, 2, 3],
          note: 'The Catalan numbers: $1, 1, 2, 5, 14, 42, 132, \\ldots$',
          n: "There are two hundred and fifty two walks in all. Two hundred and ten are bad. So forty two are good. In general you take the middle number and divide it by n plus one. These are the Catalan numbers: one, one, two, five, fourteen, forty two. They'll be back." },
        { k: 'calc', h: 'The empty till', q: 'A ticket costs €5. In the queue are five people with a €5 note and five with a €10 note, in random order, and the till is empty. How likely is it that nobody has to wait for change?',
          qn: 'A ticket costs five euros. In the queue are five people with a five euro note, and five with a ten euro note, in random order. The till is empty. How likely is it that nobody has to wait for change?',
          fig: [{ t: 'line', x1: 590, y1: 360, x2: 925, y2: 360, col: 'dim', w: 2 }, ...QUE.flatMap((v, i) => [{ t: 'rect', x: 594 + i * 33, y: 385, w: 28, h: 28, col: v > 0 ? 'lime' : 'rose', fill: v > 0 ? '#26402c' : '#4a2530' }, T(608 + i * 33, 400, v > 0 ? '5' : '10', null, 'ink', 17, 'c')]), T(758, 445, 'one queue', null, 'dim', 20, 'c'), S({ t: 'path', pts: QUE.reduce((p, v, i) => p.concat([[591 + (i + 1) * 33, p[p.length - 1][1] - v * 45]]), [[591, 360]]), col: 'gold', w: 4 }, 0), S(T(758, 205, '€5 notes in the till', null, 'gold', 21, 'c'), 0)],
          steps: [
            { s: '€5: one step up. €10: one step down', why: 'a €10 note takes a €5 note out as change', n: "Watch the fives in the till. A five comes in, and that's one more. A ten comes in, and a five goes out as change. So the queue is a walk, up and down." },
            { s: 'All orders: $\\binom{10}5 = 252$', why: 'choose the places of the €5 notes', n: "There are two hundred and fifty two orders, all equally likely." },
            { s: 'Nobody waits: never below $0$, so $42$', why: 'below $0$ means: no change in the till', n: "Nobody waits if the till never has to go below nought. Those are the forty two good walks." },
            { s: '$\\dfrac{42}{252} = \\dfrac16$', why: 'with $n$ and $n$ people it is $\\frac1{n+1}$', n: "So the chance is one in six. With a hundred of each, it's one in a hundred and one." } ] },
      ] },

      { t: 'Count too much, then repair', sub: 'Inclusion and exclusion', s: [
        fx('Three sets',
          "Next trick: count wrongly on purpose, and repair it. How many things are in at least one of these three sets? Add up the three. Now whatever is in two sets has been counted twice, and the middle three times. So take the three overlaps away. The pairs are right now, but the middle is gone: three minus three. Put it back once. Now everything counts exactly once, wherever it is. With more sets you carry on: plus, minus, plus, minus.",
          [T(560, 190, '$|A|+|B|+|C|$', 2, 'gold', 26), T(560, 265, '$-\\,|A\\cap B|-\\cdots$', 4, 'rose', 26), T(560, 340, '$+\\,|A\\cap B\\cap C|$', 6, 'blue', 26), T(560, 430, 'everything once', 7, 'lime', 26)],
          (g, q) => {
            const { K, C, at, on } = q, O = [[225, 245], [355, 245], [290, 358]], r = 125; O.forEach(([x, y], i) => { const a = ease((at(2) - i * .5) / .6); g.fillStyle = `rgba(230,190,96,${.05 + .15 * a})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); circ(g, x, y, r, C.ink, 2.4); }); q.say('A', 112, 148, C.ink, 30); q.say('B', 468, 148, C.ink, 30); q.say('C', 428, 462, C.ink, 30);
            const s1 = at(3) > 0, s2 = at(4.3) > 0, s3 = at(6) > .3, done = at(7) > 0, put = (x, y, n, hot) => { K.dot(g, x, y, 23, n === 1 ? C.lime : n ? C.rose : '#5a6b62'); q.say(String(n), x, y + 1, INK, 30); if (hot) circ(g, x, y, 31, C.gold2, 3); }; if (at(2) > 1.2) { [[165, 215], [415, 215], [290, 428]].forEach(p => put(...p, 1)); [[290, 192], [217, 320], [363, 320]].forEach(p => put(...p, s2 ? 1 : 2, !s2 && s1)); put(290, 283, s3 ? 1 : s2 ? 0 : 3, at(5) > 0 && !done); }
          }),
        { k: 'calc', h: 'The wrong hats', q: 'Four people get their hats back at random. In how many ways does nobody get their own?',
          fig: [T(755, 130, 'who gets whose hat: all $24$', null, 'dim', 20, 'c'), ...PERM.map((a, i) => T(620 + 90 * (i % 4), 172 + 52 * Math.floor(i / 4), a.join(''), null, 'ink', 22, 'c')), ...PERM.flatMap((a, i) => nobody(a) ? [S({ t: 'rect', x: 580 + 90 * (i % 4), y: 151 + 52 * Math.floor(i / 4), w: 80, h: 41, col: 'lime', w2: 3 }, 3)] : [])],
          steps: [
            { s: 'All: $4! = 24$', why: 'the first hat has $4$ places to go, the next $3$, …', n: "In all, there are twenty four ways to hand out four hats." },
            { s: 'Somebody is right: $-\\,4\\cdot3! = -24$', why: 'fix one person, and the other three are free', n: "Take away the ones where a given person is right. That's six for each of the four, so twenty four. Now nothing's left, so that was far too much." },
            { s: 'Two are right: $+\\,6\\cdot2! = +12$', why: '$6$ pairs were taken away twice', n: "If two are right, we've taken it away twice. So put back two for each of the six pairs. That's twelve." },
            { s: '$-\\,4\\cdot1+1$, so $24-24+12-4+1 = 9$', why: 'three right: take away; all four right: put back', n: "Take away one for each group of three, and put back the one where all four are right. That makes nine. You can still check it on the list." } ] },
        fx('37 per cent, at any party',
          "Nine in twenty four is thirty seven and a half per cent. With more people, the sum just gets longer: one minus one, plus a half, minus a sixth, and so on. Each time you go past the answer, and back again, and by less and less. It settles at one over e. So ten guests or ten thousand, the chance that nobody gets their own hat is the same, to seven places. Thirty seven per cent.",
          [T(150, 124, 'chance that nobody is right', 0, 'gold', 21), T(905, 490, 'people', 0, 'dim', 21, 'r'), T(560, 372, '$1-1+\\dfrac1{2!}-\\dfrac1{3!}+\\cdots$', 1, 'ink', 25, 'c'), T(905, 280, '$\\dfrac1e\\approx0.368$', 3, 'lime', 27, 'r')],
          (g, q) => {
            const { K, C, at, on } = q, X = n => 130 + 80 * (n - 1), Y = p => 430 - 560 * p; K.line(g, 110, Y(0), 905, Y(0), C.axis, 2.4); K.line(g, 110, Y(0), 110, 140, C.axis, 2.4); [0, .25, .5].forEach(p => { q.say(p ? String(p * 100) + '%' : '0', 98, Y(p), C.dim, 20, 'right'); K.line(g, 110, Y(p), 905, Y(p), 'rgba(159,179,164,.2)', 1.4); }); for (let n = 1; n < 11; n++) q.say(String(n), X(n), Y(0) + 25, n === 4 && at(1) < 0 ? C.gold : C.dim, 21);
            fade(g, on(3), () => K.line(g, 110, Y(Math.exp(-1)), 905, Y(Math.exp(-1)), C.lime, 3, [10, 8])); let s = 0, f = 1; const P = []; s = 1; for (let n = 1; n < 11; n++) { f *= n; s += (n % 2 ? -1 : 1) / f; P.push([X(n), Y(s)]); } const k = cl(at(1.2) / 7) * 9; if (k > 0) { const L = P.slice(0, Math.floor(k) + 1), i = Math.floor(k); if (i < 9) L.push([mix(P[i][0], P[i + 1][0], k - i), mix(P[i][1], P[i + 1][1], k - i)]); K.poly(g, L, 1, C.gold, 4); } P.forEach((p, i) => { if ((i === 3 && at(0) > .3) || (at(1.2) > 0 && k >= i - .02)) K.dot(g, p[0], p[1], 9, C.gold2); });
          }),
        { k: 'q', q: 'How many of the numbers from $1$ to $1000$ can be divided by $3$ or by $5$?', qn: 'How many of the numbers from one to a thousand can be divided by three, or by five?',
          fig: [{ t: 'circle', x: 690, y: 280, r: 110, col: 'gold' }, { t: 'circle', x: 820, y: 280, r: 110, col: 'blue' }, T(650, 280, 'by $3$', null, 'gold', 25, 'c'), T(862, 280, 'by $5$', null, 'blue', 25, 'c'), T(755, 280, '?', null, 'ink', 34, 'c')],
          o: ['$401$', '$467$', '$533$', '$600$'], c: 1, a: '$333+200-66 = 467$',
          w: ['$333$ multiples of $3$, $200$ of $5$, and $66$ of $15$ are in both lists', '$533$ counts $15, 30, 45, \\ldots$ twice', '$401$ takes them away twice, so they don’t count at all'],
          an: "Four hundred and sixty seven. Three hundred and thirty three, plus two hundred. But the multiples of fifteen are in both lists, so take sixty six away, once." },
      ] },

      { t: 'Pigeons', sub: 'More things than boxes', s: [
        fx('Five points in a square',
          "Now a very simple idea. If you have more pigeons than holes, two have to share. Put five points into a square with sides of two. However you do it, two of them are at most root two apart. Why? Cut the square into four. Five points, four small squares, so one of them has two points. And in there, nothing is longer than the diagonal. Let them run about as they like. There's always a pair.",
          [T(560, 200, '$5$ points, $4$ squares', 6, 'gold', 26), T(560, 265, 'so two share one', 6.5, 'gold', 26), T(560, 350, 'distance: at most $\\sqrt2$', 7, 'lime', 25)],
          (g, q) => {
            const { K, C, at, on } = q, x0 = 90, y0 = 125, L = 360, t = q.t, P = [[.5 + .44 * Math.sin(.7 * t + 1), .5 + .44 * Math.sin(.53 * t)], [.5 + .44 * Math.sin(.61 * t + 2.4), .5 + .44 * Math.sin(.8 * t + 4)], [.5 + .44 * Math.sin(.47 * t + 4), .5 + .44 * Math.sin(.66 * t + 1.7)], [.5 + .44 * Math.sin(.56 * t + 5.3), .5 + .44 * Math.sin(.74 * t + 5)], [.5 + .44 * Math.sin(.65 * t + .2), .5 + .44 * Math.sin(.45 * t + 2.9)]], cell = p => (p[0] >= .5 ? 1 : 0) + (p[1] >= .5 ? 2 : 0), XY = p => [x0 + p[0] * L, y0 + p[1] * L];
            box(g, x0, y0, L, L, 'rgba(240,244,232,.05)', C.ink, 3); const cut = on(5); K.line(g, x0 + L / 2, y0, x0 + L / 2, y0 + L * cut, C.blue, 3); K.line(g, x0, y0 + L / 2, x0 + L * cut, y0 + L / 2, C.blue, 3); fade(g, 1 - cut, () => { q.say('2', x0 - 22, y0 + L / 2, C.dim, 26); q.say('2', x0 + L / 2, y0 + L + 26, C.dim, 26); });
            fade(g, on(5.5), () => { q.say('1', x0 - 20, y0 + L / 4, C.blue, 26); q.say('1', x0 + L / 4, y0 + L + 26, C.blue, 26); }); if (at(6) > 0) for (let c = 0; c < 4; c++) { const I = P.filter(p => cell(p) === c); if (I.length > 1) { box(g, x0 + (c % 2) * L / 2 + 2, y0 + (c > 1 ? L / 2 : 0) + 2, L / 2 - 4, L / 2 - 4, 'rgba(230,190,96,.24)', C.gold, 3); K.line(g, ...XY(I[0]), ...XY(I[1]), C.lime, 4); } } fade(g, on(2), () => P.forEach(p => K.dot(g, ...XY(p), 12, C.gold2)));
          }),
        fx('Eleven numbers up to twenty',
          "Here's a harder one. Take any eleven numbers from one to twenty. Then one of them divides another. What are the pigeonholes here? Start at each odd number, and keep doubling. That gives ten columns, with every number in exactly one. In a column, each number divides all those above it. With ten numbers you can just escape: take eleven to twenty. But an eleventh has to share a column.",
          [T(905, 130, '$11$ numbers, $10$ columns', 8, 'lime', 25, 'r')],
          (g, q) => {
            const { K, C, at, on } = q; for (let i = 0; i < 10; i++) { const m = 2 * i + 1, x = 92 + 86 * i; let y = 455, v = m, j = 0; fade(g, on(5), () => box(g, x - 35, 490 - 35, 70, 2, C.blue)); while (v <= 20) { const a = ease((at(4) - .1 - i * .12 - j * .45) / .4), k = ease((at(4) + 1.2 * (4 - at(4))) > 0 ? a : 0), X0 = 92 + 86 * ((v - 1) % 10), Y0 = 200 + 90 * Math.floor((v - 1) / 10), px = mix(X0, x, a), py = mix(Y0, y - 24, a), top = v > 10, pick = top && at(7) > (v - 11) * .12, el = v === 6 && at(8) > .2, hot = (v === 6 || v === 12) && at(8) > .8; fade(g, on(1 + v * .03, .4), () => { K.dot(g, px, py, 27, el ? C.rose : pick ? C.gold : DISC); circ(g, px, py, 27, pick || el ? C.gold : EDGE, 2); q.say(String(v), px, py + 1, pick || el ? INK : C.ink, 27); if (hot) circ(g, px, py, 35, C.lime, 4); }); if (j && a > .9 && at(6) > 0) K.line(g, x, y + 7, x, y + 1, C.blue, 4); v *= 2; j++; y -= 64; } }
          }),
        { k: 'q', q: 'How many cards must you take from a pack of $52$ to be sure of three in the same suit?',
          qn: 'How many cards must you take from a pack of fifty two, to be sure of three in the same suit?',
          fig: ['♠', '♥', '♣', '♦'].flatMap((c, i) => [{ t: 'rect', x: 590 + 86 * i, y: 210, w: 74, h: 150, col: i % 2 ? 'rose' : 'ink' }, T(627 + 86 * i, 395, c, null, i % 2 ? 'rose' : 'ink', 40, 'c')]),
          o: ['$5$', '$9$', '$12$', '$42$'], c: 1, a: '$4\\cdot2+1 = 9$',
          w: ['With $8$ cards you can still have two of each suit. The ninth makes three', '$5$ is enough for two of a suit, not three', '$12 = 3\\cdot4$ is three of every suit', '$42 = 39+3$ makes sure of three hearts, but any suit will do'],
          an: "Nine. At worst you get two of each suit, and that's eight cards. The next one has to make three. Forty two is right only if they must be hearts." },
      ] },

      { t: 'A washing line for numbers', sub: 'Generating functions', s: [
        fx('One pass for every coin',
          "Back to the euro. Hang the answers on a line: peg n has the number of ways to pay n cents. With ones only, it's one way each time. Now allow twos. Either you don't use one, and that's the number above. Or you put one down, and n minus two cents are left. So you add the one above and the one two places back. Fives are the same, but five places back. Ten cents: ten ways. Do tens, twenties and fifties, out to peg one hundred. There it is.",
          [T(905, 450, 'after six passes, peg $100$: $\\;4562$', 9, 'lime', 28, 'r')],
          (g, q) => {
            const { K, C, at, on } = q, X = n => 205 + 68 * n, Y = [205, 290, 375], k2 = [6, 6.1], f = [cl((at(2)) / 1.6) * 11, at(6) > 0 ? cl(at(6) / 5) * 11 : 0, at(7) > 0 ? cl(at(7) / 3.6) * 11 : 0]; fade(g, on(1), () => { K.line(g, 165, 150, 925, 150, C.ink, 2.5); for (let n = 0; n < 11; n++) { q.say(String(n), X(n), 128, n === 10 && at(8) > 0 ? C.lime : C.dim, 22); K.line(g, X(n), 143, X(n), 157, C.ink, 3); } });
            ['1', '1, 2', '1, 2, 5'].forEach((s, r) => fade(g, on([2, 3, 7][r]), () => q.say(s, 92, Y[r], [C.ink, C.blue, C.gold][r], 26))); const jump = [0, 2, 5]; [0, 1, 2].forEach(r => { for (let n = 0; n < 11; n++) { if (f[r] <= n) break; const v = passes[r][n], w = ease(f[r] - n), last = n === Math.floor(f[r]) && f[r] < 11; box(g, X(n) - 28, Y[r] - 25, 56, 50, r === 2 && n === 10 && at(8) > 0 ? C.lime : DISC, last && r ? C.gold2 : EDGE, last && r ? 3 : 1.5); fade(g, w, () => q.say(String(v), X(n), Y[r] + 1, r === 2 && n === 10 && at(8) > 0 ? INK : [C.ink, C.blue, C.gold][r], 29)); if (last && r) { circ(g, X(n), Y[r - 1], 27, C.lime, 3); if (n >= jump[r]) { circ(g, X(n - jump[r]), Y[r], 27, C.lime, 3); K.poly(g, Array.from({ length: 21 }, (_, i) => [mix(X(n - jump[r]), X(n), i / 20), Y[r] + 27 + 62 * (i / 20) * (1 - i / 20)]), 1, C.lime, 3); } } } });
            fade(g, on(4) * (1 - on(6)), () => { circ(g, X(6), Y[0], 29, C.lime, 3.5); q.say('?', X(6), Y[1], C.blue, 32); q.say('without a 2', X(6) + 84, Y[1] - 2, C.lime, 21, 'left'); }); fade(g, on(5) * (1 - on(6)), () => { circ(g, X(4), Y[1], 29, C.lime, 3.5); K.poly(g, Array.from({ length: 21 }, (_, i) => [mix(X(4), X(6), i / 20), Y[1] + 30 + 90 * (i / 20) * (1 - i / 20)]), 1, C.lime, 3.5); q.say('with a 2', X(5), Y[1] + 74, C.lime, 21); });
          }),
        { k: 'eq', h: 'The line is a power series',
          lines: ['A(x) = a_0+a_1x+a_2x^2+a_3x^3+\\cdots', '\\frac1{1-x} = 1+x+x^2+\\cdots,\\qquad \\frac1{1-x^2} = 1+x^2+x^4+\\cdots', '\\frac1{1-x}\\cdot\\frac1{1-x^2}\\cdot\\frac1{1-x^5}\\cdot\\frac1{1-x^{10}}\\cdot\\frac1{1-x^{20}}\\cdot\\frac1{1-x^{50}}'], box: 2, at: [0, 3, 5],
          note: 'The coefficient of $x^{100}$ is $4562$.',
          n: "Write that line as a power series. The powers of x are the pegs. You never put a number in for x, so nothing can blow up. Ones give one over one minus x, and twos give one over one minus x squared. To combine choices, you multiply, because the powers add up just as the cents do. So the whole euro problem is one product, and you want one coefficient." },
        { k: 'q', q: 'A bag holds $n$ fruits: any number of apples, an even number of plums, and at most one melon. Which series counts the bags?', qn: 'A bag holds n fruits: any number of apples, an even number of plums, and at most one melon. Which series counts the bags?',
          o: ['$\\dfrac1{1-x}+\\dfrac1{1-x^2}+(1+x)$', '$\\dfrac1{1-x}\\cdot\\dfrac1{1-x^2}\\cdot(1+x)$', '$\\dfrac1{1-x}\\cdot\\dfrac1{1-x^2}\\cdot x$', '$\\dfrac1{1-x}\\cdot\\dfrac1{(1-x)^2}$'], c: 1, a: '$\\dfrac{1+x}{(1-x)(1-x^2)} = \\dfrac1{(1-x)^2}$: $\\;n+1$ bags',
          w: ['You choose apples and plums and a melon, so multiply', 'No melon or one melon: $1+x$. Just $x$ would force one', 'Even numbers are $1+x^2+x^4+\\cdots$, which is $\\frac1{1-x^2}$'],
          an: "The second. You choose apples, and plums, and maybe a melon, so you multiply. No melon or one is one plus x. And that cancels against the plums. You get one over one minus x, all squared, and so n plus one bags." },
        { k: 'tip', more: true, h: 'Dice that cheat honestly',
          p: 'A die is $x+x^2+\\cdots+x^6 = x(1+x)(1+x+x^2)(1-x+x^2)$. Share the factors of two dice out differently: $1, 2, 2, 3, 3, 4$ and $1, 3, 4, 5, 6, 8$.',
          n: "A die is a series as well, and two dice are a product. Break that into factors, and share them out in another way. You get two very odd dice, and yet all their totals come up exactly as often as usual. George Sicherman found them in 1978." },
      ] },

      { t: 'Lists that build themselves', sub: 'Recursions, and an old friend', s: [
        fx('Look at the left end',
          "Some lists build themselves. Cover a path that's two wide and n long. You've got tiles of one by two, and squares. Look only at the left end. With an upright tile, a path of n minus one is left. With two lying tiles, it's n minus two. With a square, the same. There's no other way to start. So each number is the last one, plus twice the one before. One, one, three, five, eleven.",
          [T(905, 178, '$a_{n-1}$', 4, 'gold', 30, 'r'), T(905, 288, '$a_{n-2}$', 5, 'blue', 30, 'r'), T(905, 398, '$a_{n-2}$', 6, 'rose', 30, 'r'), T(480, 490, '$a_n = a_{n-1}+2a_{n-2}:\\quad 1, 1, 3, 5, 11, 21, \\ldots$', 8, 'lime', 28, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, s = 42, N = 16, X = 100; [[136, 4, 'gold', [[0, 0, 1, 2]]], [246, 5, 'blue', [[0, 0, 2, 1], [0, 1, 2, 1]]], [356, 6, 'rose', [[0, 0, 2, 2]]]].forEach(([y, k, c, tiles], r) => { const a = on(1 + r * .25); fade(g, a, () => { box(g, X, y, N * s, 2 * s, 'rgba(240,244,232,.05)', C.ink, 2.2); for (let i = 1; i < N; i++) K.line(g, X + i * s, y, X + i * s, y + 2 * s, 'rgba(159,179,164,.22)', 1.2); K.line(g, X, y + s, X + N * s, y + s, 'rgba(159,179,164,.22)', 1.2); }); const p = ease((at(k) - .1) / .8); fade(g, p, () => { tiles.forEach(([i, j, w, h]) => box(g, X + i * s + 3 - (1 - p) * 70, y + j * s + 3, w * s - 6, h * s - 6, K.col(c), null)); const w = tiles[0][2] * s; box(g, X + w + 3, y + 3, N * s - w - 6, 2 * s - 6, 'rgba(240,244,232,.10)', null); q.say(r ? 'n − 2 left' : 'n − 1 left', X + w + (N * s - w) / 2, y + s, K.col(c), 27); }); });
            fade(g, on(3) * (1 - on(7)), () => box(g, X - 12, 124, 2 * s + 22, 326, null, C.gold2, 3));
          }),
        { k: 'calc', h: 'From a rule to a formula', q: '$a_n = a_{n-1}+2a_{n-2}$ with $a_0 = a_1 = 1$. Find a formula, and $a_{10}$.', qn: 'You know the rule, and the first two numbers are one and one. Find a formula, and the number for a path of length ten.',
          fig: [T(640, 130, '$n$', null, 'dim', 22, 'c'), T(740, 130, '$a_n$', null, 'dim', 22, 'c'), S(T(855, 130, '$2^n$', null, 'dim', 22, 'c'), 2), ...[1, 1, 3, 5, 11, 21, 43, 85].flatMap((v, n) => [S(T(640, 168 + n * 35, String(n), null, 'dim', 21, 'c'), n < 2 ? null : 2), S(T(740, 168 + n * 35, String(v), null, 'gold', 23, 'c'), n < 2 ? null : 2), S(T(855, 168 + n * 35, String(2 ** n), null, 'ink', 21, 'c'), 2)]), S(T(740, 460, '$683$', null, 'lime', 26, 'c'), 3), S(T(640, 460, '$10$', null, 'lime', 24, 'c'), 3), S(T(855, 460, '$1024$', null, 'ink', 21, 'c'), 3)],
          steps: [
            { s: 'Try $a_n = r^n$: $\\;r^2 = r+2$, so $r = 2$ or $-1$', why: 'divide $r^n = r^{n-1}+2r^{n-2}$ by $r^{n-2}$', n: "Guess that it grows like a power of r. Then r squared is r plus two. That's a quadratic, and r is two or minus one." },
            { s: '$a_n = A\\cdot2^n+B(-1)^n$', why: 'any mixture of the two fits the rule', n: "Both powers fit the rule, so any mixture fits too. You only need the amounts." },
            { s: '$A+B = 1$, $\\;2A-B = 1$: $\\;A = \\frac23$, $B = \\frac13$', why: 'put in $n = 0$ and $n = 1$', n: "Put in nought and one. Add the two equations, and three A is two. So A is two thirds, and B is one third." },
            { s: '$a_n = \\dfrac{2^{n+1}+(-1)^n}3$, $\\;a_{10} = \\dfrac{2049}3 = 683$', why: 'test it: $a_2 = \\frac{8+1}3 = 3$', n: "Test it on two: nine over three is three, and that's right. Then the tenth is two thousand and forty nine over three. Six hundred and eighty three." } ] },
        { k: 'tip', warn: true, h: 'When both zeros are the same', wrong: '$r = 2$ twice, so $a_n = A\\cdot2^n+B\\cdot2^n$.',
          p: 'That is only one number times $2^n$, and you have two starting values. Use $a_n = (A+Bn)\\,2^n$.',
          n: "One warning. If the quadratic gives two twice, don't write A times two to the n plus B times two to the n. That's wrong: it's really only one constant. Use A plus B n, times two to the n.", strikeAt: 2 },
        fx('Say it, then solve it',
          "One more list. A binary tree is either empty, or it's a dot with a tree on its left and a tree on its right. Here are all five with three dots. Now say that sentence in series. C is one, for the empty tree, plus x for the dot, times C, times C. That's a quadratic, and you know how to solve those. One, one, two, five, fourteen, forty two. They're your walks that never go below the start.",
          [T(480, 345, '$C = 1+x\\cdot C\\cdot C$', 4, 'gold', 36, 'c'), T(480, 420, '$C = \\dfrac{1-\\sqrt{1-4x}}{2x}$', 5, 'ink', 27, 'c'), T(480, 495, '$1,\\; 1,\\; 2,\\; 5,\\; 14,\\; 42,\\; \\ldots$', 6, 'lime', 29, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, D = [[0, 0], [-34, 58], [34, 58]], TR = [[[0, 0], [-32, 58], [-64, 116]], [[0, 0], [-40, 58], [-8, 116]], [[0, 0], [-40, 58], [40, 58]], [[0, 0], [40, 58], [8, 116]], [[0, 0], [32, 58], [64, 116]]], X = [160, 320, 480, 640, 800]; fade(g, 1 - on(2), () => { K.dot(g, 480, 160, 20, C.gold); [[-1, 1.3], [1, 1.5]].forEach(([d, k]) => fade(g, on(k), () => { K.line(g, 480, 160, 480 + d * 150, 255, C.ink, 4); K.dot(g, 480, 160, 20, C.gold); g.fillStyle = '#26402c'; g.beginPath(); g.moveTo(480 + d * 150, 225); g.lineTo(480 + d * 150 - 62, 320); g.lineTo(480 + d * 150 + 62, 320); g.closePath(); g.fill(); g.strokeStyle = C.lime; g.lineWidth = 2.5; g.stroke(); q.say('a tree', 480 + d * 150, 292, C.ink, 22); })); });
            TR.forEach((t, i) => fade(g, on(2 + i * .14, .5), () => { const p = t.map(([x, y]) => [X[i] + x, 145 + y]), e = i === 2 ? [[0, 1], [0, 2]] : [[0, 1], [1, 2]]; e.forEach(([a, b]) => K.line(g, ...p[a], ...p[b], C.ink, 3.5)); p.forEach((z, j) => K.dot(g, ...z, j ? 13 : 16, j ? C.lime : C.gold)); }));
          }),
        { k: 'q', q: '$6$ is a sum of different numbers in $4$ ways: $6$, $5+1$, $4+2$, $3+2+1$. How many ways are there with odd numbers only, repeats allowed?', qn: 'You can write six as a sum of different numbers in four ways. How many ways are there with odd numbers only, repeats allowed?',
          fig: [[6], [5, 1], [4, 2], [3, 2, 1]].flatMap((a, j) => { const x0 = j % 2 ? 790 : 600, y0 = j > 1 ? 320 : 180; return a.flatMap((n, r) => Array.from({ length: n }, (_, c) => ({ t: 'circle', x: x0 + 25 * c, y: y0 + 27 * r, r: 9, fill: ['gold', 'blue', 'rose'][r], col: ['gold', 'blue', 'rose'][r] }))); }),
          o: ['$2$', '$3$', '$4$', '$11$'], c: 2, a: '$4$: always as many as with different numbers',
          w: ['$5+1$, $\\;3+3$, $\\;3+1+1+1$, $\\;1+1+1+1+1+1$', 'Euler: $1+x^k = \\dfrac{1-x^{2k}}{1-x^k}$. In the product over all $k$, every even factor cancels', '$11$ is the number of all sums for $6$'],
          an: "Four as well, and it's no accident. Euler showed that the two numbers agree for every n. He wrote both as products, and everything even cancelled." },
      ] },

      { t: 'Put it to work', sub: 'Four tricks in one question', s: [
        { k: 'xq', ctx: 'A code word has $n$ letters. Each is A or B, and there are never two A’s next to each other.', ctxn: 'A code word has n letters. Each one is A or B, and there are never two A letters next to each other.',
          fig: [...'ABBABABB'.split('').flatMap((c, i) => [{ t: 'rect', x: 580 + 43 * i, y: 395, w: 39, h: 46, col: c === 'A' ? 'gold' : 'dim', fill: c === 'A' ? '#3b3118' : '#17392f' }, T(599.5 + 43 * i, 419, c, null, c === 'A' ? 'gold' : 'ink', 24, 'c')]), T(752, 365, 'one of the words', null, 'dim', 21, 'c')],
          parts: [
            { q: 'Show that the number of words satisfies $w_n = w_{n-1}+w_{n-2}$.', qn: 'Show that each number of words is the sum of the two before.', m: 2, a: ['M1 first letter B: any word of length $n-1$ follows', 'A1 first letter A: then B must follow, and any word of length $n-2$'], an: "Look at the left end. If the word starts with B, any word one shorter can follow. If it starts with A, then B comes next, and then any word two shorter." },
            { q: 'How many words have $8$ letters?', qn: 'How many words have eight letters?', m: 2, a: ['M1 $w_1 = 2$, $w_2 = 3$', 'A1 $2, 3, 5, 8, 13, 21, 34, 55$: so $55$'], an: "One letter gives two words, and two letters give three. Then keep adding: five, eight, thirteen, twenty one, thirty four, fifty five." },
            { q: 'How many of them have exactly three A’s?', qn: 'How many of those have exactly three letters A?', m: 2, a: ['M1 five B’s make $6$ gaps, with at most one A in each', 'A1 $\\binom63 = 20$'], w: 'Match it: a word is the same as a choice of gaps.', an: "Put the five B letters down first. That leaves six gaps, with both ends, and each takes at most one A. So choose three gaps out of six. That's twenty." },
            { q: '$56$ people each write down one such word. Why have two written the same?', qn: 'Fifty six people each write down one such word with eight letters. Why have two of them written the same?', m: 1, a: ['B1 $56$ people, $55$ words: two share one'], an: "Fifty six people, fifty five words. Pigeons." } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Match one to one: $\\binom{n+k-1}{k-1}$ bags of $n$ from $k$ kinds', 'Mirror the bad walks: $C_n = \\frac1{n+1}\\binom{2n}n$', 'Add, subtract, add: everything counts once', 'More things than boxes: two share', 'Combine choices: multiply the series'],
          at: [1, 2, 3, 4, 5],
          n: "So you've counted thousands of things, and listed hardly any. You matched sweets with bars. You flipped the bad walks in a mirror. You counted too much, and repaired it. You found the boxes for the pigeons. And you hung whole lists on a line and multiplied them. In the lectures you'll meet the formula for Fibonacci's numbers, and why no party of six is ever completely mixed up. Now try ten cents by hand. You should find ten ways." },
      ] },
    ] });
})();
