// Graphs and Counting, topic 1 — Networks. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what is chosen and right lime, what goes wrong rose; gold, blue and rose dots are the colours of a colouring.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const INK = '#0a1914', DISC = '#17392f', SNOW = 'rgba(240,244,232,.30)';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); };
  const circ = (g, x, y, r, c, w) => { g.strokeStyle = c; g.lineWidth = w || 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); };
  const box = (g, x, y, w, h, fill, edge, lw) => { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.strokeRect(x, y, w, h); } };
  // a dot of the graph with its name or number; c: its colour once it has one
  const node = (g, q, [x, y], r, s, c, px) => { q.K.dot(g, x, y, r, c ? q.K.col(c) : DISC); circ(g, x, y, r, c ? q.K.col(c) : q.C.gold2, 2); if (s != null) q.say(String(s), x, y + 1, c ? INK : q.C.ink, px || r); };
  const edge = (g, q, a, b, k, c, w, dash) => { if (k > 0) q.K.line(g, a[0], a[1], mix(a[0], b[0], k), mix(a[1], b[1], k), c, w || 3, dash); };

  // the town: nine corners, fourteen streets, every degree even, and no round trip through all nine corners
  const TOWN = [[170, 170], [400, 130], [680, 150], [850, 260], [760, 440], [500, 480], [250, 450], [110, 320], [480, 300]];
  const TOUR = [0, 1, 8, 3, 5, 8, 7, 1, 2, 3, 4, 5, 6, 7, 0], RING = [0, 1, 2, 3, 4, 5, 6, 7, 0];
  const ST = TOUR.slice(1).map((b, i) => [TOUR[i], b]), MAP = TOWN.map(([x, y]) => [50 + (x - 110) * .68, 140 + (y - 130) * .96]);
  // the six villages of the cheapest net
  const V = { A: [80, 193], B: [290, 150], C: [140, 451], D: [350, 387], E: [530, 215], F: [575, 473] };
  const R = [['E', 'F', 2], ['C', 'D', 3], ['A', 'B', 4], ['B', 'E', 5], ['D', 'E', 6], ['B', 'D', 7], ['A', 'C', 8], ['D', 'F', 8], ['A', 'D', 9]];
  const price = (g, q, [a, b, n], c) => { const x = (V[a][0] + V[b][0]) / 2, y = (V[a][1] + V[b][1]) / 2; q.K.dot(g, x, y, 17, '#10291f'); q.say(String(n), x, y + 1, c, 23); };
  const netFig = (blocked) => R.flatMap(([a, b, n]) => { const P = ([x, y]) => [585 + (x - 80) * .67, 165 + (y - 150) * .86], p = P(V[a]), q = P(V[b]), no = a + b === blocked; return [{ t: 'line', x1: p[0], y1: p[1], x2: q[0], y2: q[1], col: no ? 'rose' : 'dim', w: no ? 2 : 3, dash: no ? [6, 8] : null }, { t: 'circle', x: (p[0] + q[0]) / 2, y: (p[1] + q[1]) / 2, r: 14, fill: '#10291f', col: '#10291f' }, T((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, no ? '✕' : String(n), null, no ? 'rose' : 'ink', 20, 'c')]; }).concat(Object.keys(V).flatMap(k => { const x = 585 + (V[k][0] - 80) * .67, y = 165 + (V[k][1] - 150) * .86; return [{ t: 'circle', x, y, r: 15, fill: DISC, col: 'gold2', w: 2 }, T(x, y, k, null, 'ink', 18, 'c')]; }));
  // the play: who knows which job
  const WHO = ['Ann', 'Ben', 'Cem', 'Dana', 'Eve'], JOB = ['lights', 'sound', 'costumes', 'tickets', 'posters'], CAN = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 1], [3, 0], [3, 2], [3, 3], [4, 3], [4, 4]];
  // a shuffled pack in thirteen heaps of four, and one card from each heap so that all thirteen values occur
  const DEAL = (() => { let s = 2027; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, d = Array.from({ length: 52 }, (_, i) => i % 13); for (let i = 51; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return Array.from({ length: 13 }, (_, h) => d.slice(h * 4, h * 4 + 4)); })();
  const PICK = (() => { const own = Array(13).fill(-1), go = (h, seen) => DEAL[h].some(v => { if (seen.has(v)) return false; seen.add(v); if (own[v] < 0 || go(own[v], seen)) { own[v] = h; return true; } return false; }); DEAL.forEach((_, h) => go(h, new Set())); return own; })();
  const ringFig = (X, Y, Rr, n, lines, lab) => { const P = Array.from({ length: n }, (_, i) => [X + Rr * Math.sin(TAU * i / n), Y - Rr * Math.cos(TAU * i / n)]); return (n < 15 ? [{ t: 'art', x: 0, y: 0, paths: [{ d: lines(n).map(([a, b]) => `M${P[a].map(v => v.toFixed(1)).join(' ')}L${P[b].map(v => v.toFixed(1)).join(' ')}`).join(''), col: 'dim', w: 2 }] }] : lines(n).map(([a, b]) => ({ t: 'line', x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], col: 'gold', w: 4 }))).concat(P.map(([x, y]) => ({ t: 'circle', x, y, r: n === 15 ? 12 : 6, fill: n === 15 ? DISC : 'gold2', col: 'gold2', w: 2 })), lab ? [T(X, Y + Rr + 28, lab, null, 'gold2', 22, 'c')] : []); };
  const all = n => Array.from({ length: n }, (_, i) => Array.from({ length: i }, (_, j) => [i, j])).flat();
  const VAL = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  // doctors A B C and hospitals 1 2 3
  const DX = 235, HX = 640, DY = i => 165 + 125 * i, WA = ['1  2  3', '1  3  2', '1  2  3'], WH = ['B  C  A', 'C  A  B', 'A  B  C'];
  const cast = (g, q) => { [0, 1, 2].forEach(i => { node(g, q, [DX, DY(i)], 30, 'ABC'[i], null, 28); box(g, HX - 30, DY(i) - 30, 60, 60, DISC, q.C.blue, 2.4); q.say(String(i + 1), HX, DY(i) + 1, q.C.ink, 28); WA[i].split('  ').forEach((c, j) => q.say(c, DX - 148 + 28 * j, DY(i), q.C.gold, 25)); WH[i].split('  ').forEach((c, j) => q.say(c, HX + 92 + 33 * j, DY(i), q.C.blue, 25)); }); };
  const offer = (g, q, d, h, k, c, dash) => { if (k <= 0) return; const x1 = DX + 38, x2 = HX - 40, y1 = DY(d), y2 = DY(h); if (dash) { q.K.line(g, x1, y1, mix(x1, x2, k), mix(y1, y2, k), c, 3, [9, 8]); } else q.K.arrow(g, x1, y1, x2, y2, c, 4, k, 15); };

  BVL.add('gc-t1', {
    title: 'Networks: what you can tell by counting',
    intro: 'A plough can clear this town in one round trip, but the postwoman can’t visit every corner once. Dots, lines and a few small counts settle that, and then the cheapest net, the exam timetable and who gets which job.',
    chapters: [
      { t: 'One town, two jobs', sub: 'The plough can. The postwoman can’t', s: [
        fx('The same town, twice',
          "It's snowed all night, and the plough has to clear this town. It would like to drive every street exactly once, and end up at home. And it can. That's fourteen streets, and not one of them twice. It may cross a corner again. Then the postwoman sets out. She must stop at every corner exactly once, and end up at home. She can't. The plough's question takes ten seconds, even for a whole city. For hers, nobody has a quick way, and there's a million dollars for the first one.",
          [T(905, 125, 'every street once', 1, 'lime', 23, 'r'), T(905, 480, 'every corner once', 6, 'gold', 23, 'r'), T(905, 512, 'never', 7, 'rose', 23, 'r')],
          (g, q) => {
            const { K, C, at, on } = q, P = TOUR.map(i => TOWN[i]), Q = RING.map(i => TOWN[i]), post = on(5, .8);
            ST.forEach(([a, b]) => edge(g, q, TOWN[a], TOWN[b], 1, SNOW, 15)); const k = cl(at(1.3) / 9.5); let p = null; fade(g, 1 - .8 * post, () => { p = K.poly(g, P, k, '#2c5a3c', 15); K.poly(g, P, k, C.lime, 3); });
            TOWN.forEach((c, i) => node(g, q, c, i ? 13 : 17, null, null)); if (at(1) < 0 || post < 1) fade(g, 1 - post, () => { const e = p || P[0]; box(g, e[0] - 15, e[1] - 12, 30, 24, C.gold, '#0a1914', 2); });
            if (post > 0) { const j = cl(at(5.6) / 5.2); let e = K.poly(g, Q, j, C.gold, 6) || Q[0]; TOWN.forEach((c, i) => { if (i < 8 && j * 8 >= i) K.dot(g, c[0], c[1], 13, C.gold); }); K.dot(g, e[0], e[1], 17, C.gold2); fade(g, on(7), () => { K.dot(g, 480, 300, 24, C.rose); q.say('?', 480, 301, INK, 30); }); }
            q.say('home', 112, 150, C.dim, 21);
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Rule things out by adding up degrees', 'Find the cheapest net, and prove it is', 'Tell which towns a plough can clear in one trip', 'Show how many colours a graph needs', 'Say when everybody gets a job, and a fair one'],
          n: "So the real question is this. When does a small count settle a big puzzle, and when doesn't it? " },
      ] },

      { t: 'Count the ends', sub: 'Every line has two', s: [
        fx('The handshake lemma',
          "Take away the snow and the houses. What's left is a graph: dots, and lines between some of them. The number of lines at a dot is its degree. Now put the lines in one at a time, and watch both ends. One goes up here, and one goes up there. So if you add up all the degrees, you get twice the number of lines. That's even, whatever you draw. So odd dots come in pairs. You'll never find a graph with exactly one.",
          [T(620, 360, '$\\sum d(v) = 2\\,|E|$', 5, 'lime', 34), T(620, 425, 'always even', 6, 'ink', 24), T(620, 465, 'odd dots come in pairs', 7, 'gold', 22)],
          (g, q) => {
            const { K, C, at, on } = q, deg = Array(9).fill(0), ord = [0, 5, 9, 2, 12, 7, 3, 10, 1, 6, 13, 4, 11, 8]; let m = 0; ST.forEach(([a, b]) => edge(g, q, MAP[a], MAP[b], on(.5), 'rgba(159,179,164,.35)', 3));
            ord.forEach((e, i) => { const k = ease((at(3) - .3 - i * .5) / .4), [a, b] = ST[e]; if (k <= 0) return; edge(g, q, MAP[a], MAP[b], k, C.lime, 4.5); if (k > .6) { deg[a]++; deg[b]++; m++; } if (k > .6 && at(3) - .3 - i * .5 < .6) { circ(g, ...MAP[a], 30, C.gold, 4); circ(g, ...MAP[b], 30, C.gold, 4); } });
            MAP.forEach((c, i) => node(g, q, c, 21, at(2) > 0 ? (at(3) > 0 ? deg[i] : '') : null, null, 24)); fade(g, on(3), () => { q.say(String(m), 690, 200, C.lime, 54, 'right'); q.say('lines', 710, 204, C.ink, 26, 'left'); q.say(String(2 * m), 690, 275, C.gold, 54, 'right'); q.say('ends', 710, 279, C.ink, 26, 'left'); });
          }),
        { k: 'q', q: 'A league has $15$ teams. Everybody is to play the same number of games. Which number is possible?', qn: 'A league has fifteen teams, and everybody is to play the same number of games. Which number is possible?',
          fig: ringFig(755, 290, 145, 15, () => [[13, 2]]).concat(T(755, 245, 'one game, two ends', null, 'gold', 21, 'c')),
          o: ['$5$', '$7$', '$8$', '$9$'], c: 2, a: '$8$ games each: $\\dfrac{15\\cdot8}2 = 60$ games',
          w: ['$15\\cdot5$, $15\\cdot7$ and $15\\cdot9$ are odd, but the ends always add up to an even number', 'A game counts for two teams, so halve: $60$, not $120$', 'It can be done: put the teams in a circle, and let each play the four on either side'],
          an: "Eight. Fifteen times an odd number is odd, and the ends can't add up to an odd number. Eight gives a hundred and twenty ends, so sixty games. And it works: put the teams in a circle, and let each one play the next four on either side." },
        { k: 'calc', h: 'Two people alike', q: 'Show that at every party there are two people who have equally many friends there.',
          fig: [S(T(755, 130, 'six people: how many friends?', null, 'dim', 21, 'c'), 0), ...[0, 1, 2, 3, 4, 5].flatMap(i => [S({ t: 'rect', x: 587 + 57 * i, y: 155, w: 51, h: 51, col: i % 5 ? 'dim' : 'gold' }, 0), S(T(612 + 57 * i, 181, String(i), null, i % 5 ? 'ink' : 'gold', 25, 'c'), 0)]), S({ t: 'path', pts: [[612, 212], [612, 236], [897, 236], [897, 212]], col: 'rose', w: 3 }, 1), S(T(755, 257, 'never both', null, 'rose', 22, 'c'), 1), S({ t: 'holes', cx: 755, cy: 360, boxes: 5, w: 350, bh: 90, labs: ['1', '2', '3', '4', '0 or 5'], balls: [0, 1, 2, 3, 4, 2].map((b, i) => ({ b, t: .5 + i * .4 })), br: 15, lpx: 19 }, 2)],
          steps: [
            { s: '$n$ people: the numbers are among $0, 1, \\ldots, n-1$', why: 'that is $n$ possible numbers for $n$ people, so nothing yet', n: "With six people, you can have nought to five friends. That's six numbers for six people, so they could all be different." },
            { s: '$0$ and $n-1$ never occur together', why: 'the one who knows everybody knows the loner too', n: "But can nought and five both be there? One knows nobody, and one knows everybody, so they know the loner." },
            { s: '$n-1$ numbers for $n$ people: two are equal', why: 'more people than numbers', n: "So only five numbers are ever in use, and there are six people. Two of them must share." } ] },
      ] },

      { t: 'The cheapest net', sub: 'Trees, and why greed works', s: [
        fx('A tree: nothing spare',
          "Say you want to join up villages with as few roads as you can. Start with one. Every new village costs one road, so eight villages need seven. That's a tree: all in one piece, with no loop. And nothing is spare. Take a road away, and it falls into two pieces. Put one in, and you get exactly one loop, because there was exactly one way between those two before.",
          [T(480, 478, '$n$ dots, $\\;n-1$ lines', 3, 'lime', 30, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, P = [[470, 275], [320, 180], [620, 175], [170, 270], [310, 390], [760, 270], [620, 395], [850, 150]], par = [0, 0, 0, 1, 0, 2, 5, 5], split = on(5) * (1 - on(6, .6)), right = [2, 5, 6, 7], pos = i => [P[i][0] + (right.includes(i) ? 38 * split : 0), P[i][1]], col = i => split > .3 && right.includes(i) ? 'rose' : 'lime';
            const grow = i => i ? ease((at(2) - .2 - (i - 1) * .55) / .5) : on(1, .5), loop = on(6.3, 1);
            for (let i = 1; i < 8; i++) { const cut = i === 2; fade(g, cut ? 1 - split : 1, () => edge(g, q, pos(par[i]), pos(i), grow(i), K.col(col(i)), 5)); } edge(g, q, P[4], P[6], on(6, .8), C.gold, 5); if (loop > 0) K.poly(g, [P[4], P[0], P[2], P[5], P[6], P[4]], loop, C.gold, 8);
            for (let i = 0; i < 8; i++) fade(g, grow(i), () => node(g, q, pos(i), 17, null, null)); const m = [1, 2, 3, 4, 5, 6, 7].filter(i => grow(i) > .5).length; fade(g, on(2), () => { q.say(`${m + 1} villages`, 150, 440, C.gold2, 25); q.say(`${m + (at(6) > .3 ? 1 : 0) - (split > .3 ? 1 : 0)} roads`, 150, 474, C.lime, 25); });
          }),
        fx('Cheapest first',
          "Now the roads have prices. Which net is the cheapest? Be greedy. Go through the list from the cheapest, and take every road that doesn't close a loop. E F costs two, so take it. Then C D. It's nowhere near the first one, and that's fine. Then A B, B E, and D E. That's five roads for six villages, so you're done: twenty. The next one, B D, would've closed a loop. This is Kruskal's method.",
          [T(790, 503, 'five roads: $20$', 8, 'lime', 27, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, tk = [4, 5, 7, 7.4, 7.7], got = i => i < 5 ? on(tk[i], .7) : 0, end = on(8);
            R.forEach(([a, b], i) => { edge(g, q, V[a], V[b], 1, 'rgba(159,179,164,.4)', 3); edge(g, q, V[a], V[b], got(i), C.lime, 7); }); fade(g, on(9) , () => edge(g, q, V.B, V.D, 1, C.rose, 4, [9, 8])); R.forEach((r, i) => price(g, q, r, got(i) > .5 ? C.lime : C.ink)); Object.keys(V).forEach(k => node(g, q, V[k], 20, k, null, 22));
            fade(g, on(3), () => R.forEach(([a, b, n], i) => { const y = 132 + i * 38, h = got(i) > .5; if (h) box(g, 690, y - 17, 200, 34, '#26402c'); if (i === 5) fade(g, on(9), () => box(g, 690, y - 17, 200, 34, '#4a2530')); fade(g, i > 4 ? 1 - .55 * end * (i === 5 ? 1 - on(9) : 1) : 1, () => { q.say(a + b, 740, y, h ? C.lime : C.ink, 24); q.say(String(n), 800, y, h ? C.lime : C.ink, 24); }); if (h) q.say('✓', 860, y, C.lime, 24); if (i === 5) fade(g, on(9), () => q.say('loop', 855, y, C.rose, 21)); }));
          }),
        fx('Why greed is right here',
          "Grabbing the cheapest thing first is usually a bad plan. So why does it work here? Say a rival shows you another net. Find the first road that Kruskal took and the rival didn't, and put it in. Now there's one loop. Somewhere on it is a road that Kruskal didn't take. Throw that one out, and everything's still joined. Kruskal could have had it, and he took the other one first, so it isn't cheaper. So the swap never costs more. Swap by swap, the rival's net turns into his.",
          [T(655, 335, 'in: $5$', 3, 'lime', 27), T(655, 380, 'out: $7$', 6, 'rose', 27), T(655, 455, 'never dearer', 8, 'gold', 26)],
          (g, q) => {
            const { K, C, at, on } = q, riv = [['A', 'B'], ['B', 'D'], ['C', 'D'], ['E', 'F'], ['D', 'E']], ins = on(3.4), out = on(6), a = on(2), lp = on(4) * (1 - on(7));
            R.forEach(([x, y]) => edge(g, q, V[x], V[y], 1, 'rgba(159,179,164,.3)', 2.5)); if (lp > 0) fade(g, lp * .4, () => K.poly(g, [V.B, V.D, V.E, V.B], on(4, 1.4), C.gold2, 20));
            riv.forEach(([x, y], i) => { const cut = i === 1; fade(g, cut ? 1 - out : 1, () => edge(g, q, V[x], V[y], ease((at(2) - i * .2) / .5), cut && at(5) > 0 ? C.rose : C.gold, 7)); }); edge(g, q, V.B, V.E, ins, C.lime, 7); R.forEach(r => price(g, q, r, C.ink)); Object.keys(V).forEach(k => node(g, q, V[k], 20, k, null, 22));
            fade(g, a, () => { q.say('the rival pays', 655, 165, C.dim, 23, 'left'); const c = at(6.3) > 0 ? 20 : at(3.6) > 0 ? 27 : 22; q.say(String(c), 655, 235, c === 20 ? C.lime : C.gold, 72, 'left'); });
          }),
        { k: 'q', q: 'A landslide blocks the road $DE$. What does the cheapest net cost now?', qn: 'A landslide blocks the road D E. What does the cheapest net cost now?', fig: netFig('DE'),
          o: ['$14$', '$20$', '$21$', '$22$'], c: 2, a: '$2+3+4+5+7 = 21$',
          w: ['$EF, CD, AB, BE$ as before, and then $BD$ for $7$', '$14$ is only four roads: $C$ and $D$ are cut off', '$22$ takes a road for $8$, but $BD$ comes first and closes no loop now'],
          an: "Twenty one. The first four roads are the same. Then comes B D for seven, which closes no loop any more. If you said fourteen, you stopped at four roads, and C and D are cut off." },
      ] },

      { t: 'Every street, every corner', sub: 'Euler’s count, and where counting stops', s: [
        fx('In and out',
          "Back to the plough. Look at one corner. It comes in on one street and leaves on another, so it uses them up in pairs. With one street more, sooner or later it comes in and can't get out. So for a round trip, every degree must be even. That's enough, too, if the town is in one piece. Set off anywhere, and you can only get stuck at home. If streets are left over, hook the next loop on. And with two odd corners? You go from one to the other.",
          [T(470, 440, 'no odd corner: round trip', 4, 'lime', 24), T(470, 478, 'two odd: from one to the other', 8, 'gold', 24), T(470, 514, 'more than two: impossible', 9, 'rose', 24)],
          (g, q) => {
            const { K, C, at, on } = q, c = [240, 300], A = [3.35, .2, 1.7, 4.9].map(a => [c[0] + 170 * Math.cos(a), c[1] + 170 * Math.sin(a)]), F = [c[0] + 170 * Math.cos(2.55), c[1] + 170 * Math.sin(2.55)];
            fade(g, on(1), () => { A.forEach(p => edge(g, q, c, p, 1, SNOW, 18)); edge(g, q, c, F, on(3, .6), SNOW, 18); const run = (a, b, k0, col) => { const k = cl(at(k0) / 2.2); if (k <= 0) return; const e = K.poly(g, b ? [a, c, b] : [a, c], k, col, 7); if (k < 1 || !b) K.dot(g, e[0], e[1], 15, K.C.gold2); }; run(A[0], A[1], 2, C.lime); run(A[2], A[3], 2.45, C.blue); run(F, null, 3.35, C.rose); node(g, q, c, 24, at(3) > .4 ? 5 : 4, null, 27); fade(g, on(3.8), () => circ(g, ...c, 35, C.rose, 4)); });
            const L1 = [[600, 300], [560, 190], [670, 130], [740, 215], [720, 320], [600, 300]], L2 = [[740, 215], [850, 150], [905, 260], [830, 345], [740, 215]], a1 = on(6, 2.4), a2 = on(7, 1.8); fade(g, on(0) * (.45 + .55 * on(5)), () => { [L1, L2].forEach(L => K.poly(g, L, 1, SNOW, 15)); K.poly(g, L1, a1, C.lime, 6); K.poly(g, L2, a2, C.gold, 6); L1.slice(1).concat(L2.slice(1, 4)).forEach(p => node(g, q, p, 12, null, null)); K.dot(g, 600, 300, 13, C.lime); if (a2 > .5) K.dot(g, 740, 215, 15, C.gold); q.say('home', 600, 332, C.dim, 20); });
          }),
        { k: 'q', q: 'Join every dot to every other dot. For which number of dots can you draw it all in one stroke, without going over a line twice?', qn: 'Join every dot to every other dot. For which number of dots can you draw all that in one stroke, without going over a line twice?',
          fig: [[665, 185, 4], [850, 185, 6], [665, 390, 7], [850, 390, 8]].flatMap(([x, y, n]) => ringFig(x, y, 68, n, all, String(n))),
          o: ['$4$', '$6$', '$7$', '$8$'], c: 2, a: '$7$ dots: every degree is $6$',
          w: ['With $n$ dots every degree is $n-1$', '$4$, $6$ and $8$ dots have odd degrees everywhere: $3$, $5$ and $7$', 'Two odd dots would be fine, but not four, six or eight of them'],
          an: "Seven. Every dot is joined to the six others, and six is even. With four, six or eight dots, every single dot is odd. Two odd ones would be all right, but not that many." },
        { k: 'calc', h: 'The plough’s extra mile', q: 'A rectangle of streets is $400$ m by $300$ m, and both diagonals are streets too. How far must the plough drive, at least, to clear everything and come home?',
          qn: 'A rectangle of streets is four hundred metres by three hundred, and both diagonals are streets too. How far must the plough drive, at least, to clear everything and come home?',
          fig: [...[[600, 180, 900, 180], [900, 180, 900, 405], [900, 405, 600, 405], [600, 405, 600, 180], [600, 180, 900, 405], [900, 180, 600, 405]].map(([x1, y1, x2, y2]) => ({ t: 'line', x1, y1, x2, y2, col: 'dim', w: 8 })), T(750, 154, '$4$', null, 'ink', 23, 'c'), T(750, 430, '$4$', null, 'ink', 23, 'c'), T(576, 292, '$3$', null, 'ink', 23, 'c'), T(925, 292, '$3$', null, 'ink', 23, 'c'), T(700, 228, '$5$', null, 'ink', 23, 'c'), T(800, 228, '$5$', null, 'ink', 23, 'c'), ...[[600, 180], [900, 180], [900, 405], [600, 405]].map(([x, y]) => S({ t: 'circle', x, y, r: 14, fill: 'rose', col: 'rose' }, 1)), S({ t: 'line', x1: 612, y1: 196, x2: 612, y2: 389, col: 'lime', w: 5 }, 2), S({ t: 'line', x1: 888, y1: 196, x2: 888, y2: 389, col: 'lime', w: 5 }, 2), S({ t: 'flow', pts: [[600, 180], [900, 180], [900, 405], [600, 405], [600, 180], [900, 405], [900, 180], [600, 405], [600, 180]], close: false, speed: 130, n: 9, col: 'gold2' }, 3)],
          steps: [
            { s: 'All streets: $4+4+3+3+5+5 = 24$', why: 'in hundreds of metres; $3, 4, 5$ gives the diagonal', n: "The diagonals are five hundred metres, by Pythagoras. So all the streets together come to two thousand four hundred metres." },
            { s: 'All four corners have degree $3$', why: 'four odd corners: $24$ alone can’t be enough', n: "But each corner has three streets. That's four odd corners, so some streets have to be driven twice." },
            { s: 'Pair them up: $3+3$, $4+4$ or $5+5$', why: 'a repeated way turns both its ends even', n: "A repeated street makes both its ends even. So pair the corners up as cheaply as you can. The two short sides cost six, and the other ways cost eight or ten." },
            { s: '$24+6 = 30$: three kilometres', why: 'now every degree is even, so a round trip exists', n: "That makes three kilometres. All degrees are even now, so there is a round trip, even before you've found it." } ] },
        fx('The postwoman has no such count',
          "The postwoman isn't so lucky. But in our town you can catch her out. These four corners have only two streets each, so she needs both of them. That's eight streets already, and look: they've closed up. She's home, and she's never been in the middle. But that was luck. With thirty corners, all joined, there are more than four million million million million million round trips to try. There's one cheap promise, by Dirac. If every dot is joined to at least half as many dots as there are, she gets her round trip.",
          [T(600, 190, 'four corners: no choice', 2, 'gold', 23), T(600, 225, 'middle: left out', 4, 'rose', 23), T(600, 305, '$\\dfrac{29!}2\\approx4.4\\cdot10^{30}$', 6, 'ink', 27), T(600, 395, 'every $d(v)\\ge\\dfrac n2$', 8, 'lime', 27), T(600, 450, '$\\Rightarrow$ a round trip exists', 8.5, 'lime', 23)],
          (g, q) => {
            const { K, C, at, on } = q; ST.forEach(([a, b]) => edge(g, q, MAP[a], MAP[b], 1, 'rgba(159,179,164,.4)', 4)); [0, 2, 4, 6].forEach((i, j) => { const k = ease((at(2) - .5 - j * .7) / .6); [(i + 7) % 8, (i + 1) % 8].forEach(n => edge(g, q, MAP[i], MAP[n], k, C.gold, 8)); });
            const r = at(3); if (r > 0) { const e = K.poly(g, RING.map(i => MAP[i]), cl(r / 3.2), C.gold2, 3); K.dot(g, e[0], e[1], 24, C.gold2); } MAP.forEach((c, i) => { const four = i % 2 === 0 && i < 8; node(g, q, c, 17, null, four && at(2) > .4 ? 'gold' : i === 8 && at(4) > 0 ? 'rose' : null); }); fade(g, on(4), () => circ(g, ...MAP[8], 28 + 4 * Math.sin(3 * q.t), C.rose, 3.5));
          }),
      ] },

      { t: 'Colours', sub: 'Exams, rings and a chessboard', s: [
        fx('Six exams, how many slots?',
          "Next, a timetable. There are six exams. A line means that somebody sits both, so those two can't be at the same time. Each time slot is a colour. Maths, physics and chemistry all touch, so that's three colours already. Biology doesn't touch maths, so it can share its colour. English goes with physics, and history with chemistry. So three slots do for six exams. And you need both halves of that. The triangle shows that two won't do, and the colouring shows that three will.",
          [T(765, 455, 'triangle: at least $3$', 9, 'rose', 23, 'c'), T(765, 490, 'colouring: at most $3$', 9.5, 'lime', 23, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, N = ['Maths', 'Physics', 'Chemistry', 'Biology', 'English', 'History'], P = [[110, 220], [300, 150], [300, 300], [490, 220], [470, 440], [130, 440]], cc = [0, 1, 2, 0, 1, 2], W = ['gold', 'blue', 'rose'], k0 = [4, 4.2, 4.4, 5, 6, 6.5], E = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4], [4, 5], [0, 5]], mv = ease(at(7) / 1.6);
            E.forEach(([a, b], i) => edge(g, q, P[a], P[b], ease((at(2) - i * .18) / .5), i < 3 && at(4) > 0 ? C.ink : 'rgba(200,215,200,.65)', i < 3 && at(4) > 0 ? 5 : 3)); const put = (i, x, y) => { const c = at(k0[i]) > 0 ? W[cc[i]] : null, w = 128; g.fillStyle = c ? K.col(c) : DISC; g.strokeStyle = c ? K.col(c) : C.gold2; g.lineWidth = 2; g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, y - 22, w, 44, 22) : g.rect(x - w / 2, y - 22, w, 44); g.fill(); g.stroke(); q.say(N[i], x, y + 1, c ? INK : C.ink, 18); };
            N.forEach((_, i) => { const a = on(1 + i * .1, .5); fade(g, a, () => put(i, ...P[i])); }); fade(g, on(3), () => ['9 o’clock', '11 o’clock', '2 o’clock'].forEach((s, r) => { const y = 170 + r * 88; box(g, 600, y - 34, 330, 68, 'rgba(240,244,232,.05)', K.col(W[r]), 2.4); if (mv < .1) q.say(s, 765, y, K.col(W[r]), 24); })); if (mv > 0) N.forEach((_, i) => put(i, mix(P[i][0], 684 + (i > 2 ? 162 : 0), mv), mix(P[i][1], 170 + cc[i] * 88, mv)));
          }),
        fx('When are two colours enough?',
          "When do two colours do? Paint one dot gold, its neighbours blue, their neighbours gold, and so on. You never have a choice, so it works or it doesn't. Round a ring of six, it closes up nicely. Round a ring of five, two gold ones meet. It's the same for every odd ring, because you can't take turns round an odd ring. And that's the only thing that can go wrong. If there's no odd ring anywhere, two colours are enough.",
          [T(250, 465, '$6$: fine', 3, 'lime', 26, 'c'), T(710, 465, '$5$: stuck', 4, 'rose', 26, 'c'), T(480, 512, 'two colours $\\iff$ no odd ring', 7, 'gold', 26, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, one = (X, n, k0) => { const P = Array.from({ length: n }, (_, i) => [X + 135 * Math.sin(TAU * i / n), 285 - 135 * Math.cos(TAU * i / n)]), u = (at(1) / .9), dist = i => Math.min(i, n - i), clash = n === 5 && at(k0) > 0; P.forEach((p, i) => { const j = (i + 1) % n, hot = clash && i === 2; edge(g, q, p, P[j], 1, hot ? C.rose : 'rgba(200,215,200,.6)', hot ? 9 : 4); }); P.forEach((p, i) => { const d = dist(i), on1 = u > d * 1.25; node(g, q, p, 24, null, on1 ? d % 2 ? 'blue' : 'gold' : null); if (clash && (i === 2 || i === 3)) circ(g, ...p, 32 + 3 * Math.sin(4 * q.t), C.rose, 4); }); }; one(250, 6, 3); one(710, 5, 4);
          }),
        { k: 'tip', warn: true, h: 'No triangle isn’t enough', wrong: 'There is no triangle, so two colours will do.',
          p: 'The ring of $5$ has no triangle, and it needs $3$ colours. There are graphs with no triangle at all that need $100$.',
          n: "Here's a trap. There's no triangle, so two colours will do. No. The ring of five has no triangle. There are even graphs without one triangle that need a hundred colours.", strikeAt: 2 },
        { k: 'q', q: 'Two opposite corners are cut off a chessboard. Can $31$ dominoes cover the $62$ squares that are left?', qn: 'Two opposite corners are cut off a chessboard. Can thirty one dominoes cover the sixty two squares that are left?',
          fig: [{ t: 'board', cx: 755, cy: 295, n: 8, s: 42, chess: true, out: [[0, 0], [7, 7]], tiles: [{ cells: [[2, 3], [2, 4]], col: 'gold' }, { cells: [[4, 5], [5, 5]], col: 'blue' }] }],
          o: ['Yes, $2\\cdot31 = 62$', 'Yes, but only in a few ways', 'No', 'Nobody knows'], c: 2, a: 'No: $32$ squares of one colour, $30$ of the other',
          w: ['Every domino covers one light square and one dark one', 'Opposite corners have the same colour, so the cut takes two of one kind', '$62$ is the right number, but the colours don’t match up'],
          an: "No. Each domino takes one light square and one dark one. But opposite corners have the same colour, so you've got thirty two of one and thirty of the other. Sixty two was the right number, and it still fails." },
      ] },

      { t: 'A job for everybody', sub: 'Hall’s theorem', s: [
        fx('Who does what?',
          "Five people put on a play, and each of them knows some of the jobs. Can everybody have a job they know? Ann takes the lights, and Ben takes the sound. Then there's nothing left for Cem, and swapping doesn't help. Look at those three. Together they know two jobs. So you can stop looking, and anybody can check why. Now teach Cem the costumes, and it all falls into place.",
          [T(655, 190, '$3$ people', 4, 'rose', 27), T(655, 230, '$2$ jobs', 5, 'rose', 27), T(655, 330, 'one line more', 7, 'lime', 25), T(655, 368, 'and it works', 7.5, 'lime', 25)],
          (g, q) => {
            const { K, C, at, on } = q, L = i => [200, 145 + i * 82], Q = i => [460, 145 + i * 82], x = on(4), fix = at(7) > 0; fade(g, x * (1 - on(7)), () => { box(g, 60, 112, 168, 232, 'rgba(226,120,140,.16)', C.rose, 2.5); box(g, 432, 112, 168, 148, 'rgba(226,120,140,.16)', C.rose, 2.5); });
            CAN.forEach(([a, b], i) => edge(g, q, L(a), Q(b), ease((at(0) - .6 - i * .2) / .5), x > .2 && a < 3 && !fix ? C.rose : 'rgba(200,215,200,.5)', 3)); const M = [[0, 0, 2], [1, 1, 2.5], [2, 2, 7.3], [3, 3, 7.5], [4, 4, 7.7]]; edge(g, q, L(2), Q(2), on(7, .5), C.gold, 4, [9, 8]); M.forEach(([a, b, k]) => edge(g, q, L(a), Q(b), on(k, .6), C.lime, 8));
            WHO.forEach((s, i) => { node(g, q, L(i), 15, null, M.some(m => m[0] === i && at(m[2]) > .3) ? 'lime' : i === 2 && at(3) > 0 ? 'rose' : null); q.say(s, 172, 146 + i * 82, C.ink, 24, 'right'); }); JOB.forEach((s, i) => { node(g, q, Q(i), 15, null, M.some(m => m[1] === i && at(m[2]) > .3) ? 'lime' : null); q.say(s, 486, 146 + i * 82, C.ink, 24, 'left'); });
          }),
        { k: 'eq', h: 'Hall’s theorem: that is all that can go wrong',
          lines: ['|N(S)|\\ge|S| \\quad\\text{for every group } S', '\\text{1. jobs to spare: pair any two, and go on}', '\\text{2. some } S \\text{ with } |N(S)|=|S|\\text{: settle } S \\text{ inside } N(S)', '|N(S\\cup T)|\\ge|S|+|T| \\;\\Rightarrow\\; T \\text{ still knows } |T| \\text{ others}'], box: 0, at: [0, 2, 4, 5],
          note: '$N(S)$: all the jobs that somebody in $S$ knows.',
          n: "So every group must know at least as many jobs as it has people. In 1935 Philip Hall proved that nothing else can go wrong. If every smaller group has a job to spare, pair anyone with any job they know. Each group loses one job at most, so it's still fine. If some group has just enough, settle it among its own jobs. The others still know enough outside, or they'd have failed together with that group." },
        { k: 'calc', h: 'A card trick that can’t fail', q: 'Shuffle a pack of $52$ and deal $13$ heaps of $4$. Can you always take one card from each heap so that all $13$ values come up?',
          qn: 'Shuffle a pack of fifty two, and deal thirteen heaps of four. Can you always take one card from each heap, so that all thirteen values come up?',
          fig: [T(758, 180, '$13$ heaps of $4$', null, 'dim', 20, 'c'), ...DEAL.map((_, h) => T(597 + 26.4 * h, 215, String(h + 1), null, 'gold', 17, 'c')), ...DEAL.flatMap((d, h) => d.map((v, r) => T(597 + 26.4 * h, 260 + r * 42, VAL[v], null, 'ink', 20, 'c'))), ...PICK.map((h, v) => S({ t: 'circle', x: 597 + 26.4 * h, y: 260 + DEAL[h].indexOf(v) * 42, r: 13.5, col: 'lime', w: 3 }, 3))],
          steps: [
            { s: 'Heaps are people, values are jobs', why: 'a heap “knows” the values that lie in it', n: "Make it a job problem. The heaps are the people, and a heap knows the values that lie in it." },
            { s: 'Any $k$ heaps hold $4k$ cards', why: 'so test a group of $k$ heaps', n: "Now test Hall's condition. Take any group of k heaps. They hold four k cards." },
            { s: 'Each value is there $4$ times: at least $k$ values', why: '$4k$ cards, at most $4$ of a kind', n: "How many values are among them? Each value has only four cards, so you can't fill four k cards with fewer than k values." },
            { s: 'Hall: yes, for every shuffle', why: 'here is one choice for this deal', n: "So no group is ever short, and by Hall there's always a choice. Here's one for this deal." } ] },
        { k: 'q', q: 'Which group proves that not everybody can get a job?', qn: 'Here are five people and five jobs. Which group proves that not everybody can get a job?',
          fig: [...[[0, 0], [0, 1], [1, 1], [1, 2], [2, 0], [2, 2], [3, 0], [3, 1], [3, 2], [4, 3], [4, 4]].map(([a, b]) => ({ t: 'line', x1: 650, y1: 150 + a * 68, x2: 860, y2: 150 + b * 68, col: 'dim', w: 3 })), ...'PQRST'.split('').flatMap((s, i) => [{ t: 'circle', x: 650, y: 150 + i * 68, r: 18, fill: DISC, col: 'gold2', w: 2 }, T(650, 150 + i * 68, s, null, 'ink', 21, 'c'), { t: 'circle', x: 860, y: 150 + i * 68, r: 18, fill: DISC, col: 'blue', w: 2 }, T(860, 150 + i * 68, String(i + 1), null, 'ink', 21, 'c')])],
          o: ['$P$ and $Q$', '$P$, $Q$ and $R$', '$P$, $Q$, $R$ and $S$', 'None: five people, five jobs'], c: 2, a: '$P, Q, R, S$: four people, but only jobs $1, 2, 3$',
          w: ['$P, Q$ know three jobs, and so do $P, Q, R$: that is enough for them', 'Checking people one by one, or all five together, shows nothing', '$T$ knows two jobs, but takes only one of them'],
          an: "P, Q, R and S. That's four people, and together they only know jobs one, two and three. Five people with five jobs sounds all right, but you've got to check every group." },
      ] },

      { t: 'When people have wishes', sub: 'Gale and Shapley', s: [
        fx('Ask, and keep the best',
          "Now everybody has wishes, too. Three young doctors, three hospitals, and each has a list with the best one first. Every doctor asks the top one. All three want hospital one. It likes B best, so it keeps B for now, and sends the others away. They ask their second choice, hospital two, and that one keeps C. So A asks hospital three, and everybody's placed. Nobody asks twice, so it has to stop.",
          [T(115, 480, 'the doctors’ lists', 1, 'gold', 21, 'c'), T(765, 480, 'the hospitals’ lists', 1, 'blue', 21, 'c')],
          (g, q) => {
            const { K, C, at, on } = q; cast(g, q); const go = (d, h, k0, no) => { const k = on(k0, .8), bad = no != null && at(no) > 0, a = no == null ? 1 : 1 - ease((at(no) - .7) / .8); fade(g, a, () => offer(g, q, d, h, k, bad ? C.rose : at(6.5) > 0 ? C.lime : C.gold)); if (no != null && at(no) > .5) { const x = DX - 148 + h * 28; K.line(g, x - 11, DY(d) + 9, x + 11, DY(d) - 9, C.rose, 4); } };
            go(0, 0, 2.2, 4.6); go(1, 0, 2.2); go(2, 0, 2.2, 4.6); go(0, 1, 5, 5.7); go(2, 1, 5); go(0, 2, 6);
          }),
        fx('Is anybody tempted?',
          "A got the last choice, and isn't happy. Would hospital one swap? No, it has B, and it likes B better. Hospital two has C, and likes C better. And that's how it always goes. If there's someone you'd rather have, you've asked them already, and they've found somebody better. So no two of them will ever run off together. That's called stable.",
          [T(115, 480, 'the doctors’ lists', 0, 'gold', 21, 'c'), T(765, 480, 'the hospitals’ lists', 0, 'blue', 21, 'c'), T(440, 480, 'stable', 7, 'lime', 29, 'c')],
          (g, q) => {
            const { K, C, at, on } = q; cast(g, q); [[1, 0], [2, 1], [0, 2]].forEach(([d, h]) => offer(g, q, d, h, 1, C.lime)); const want = (h, k0, k1, x) => { offer(g, q, 0, h, on(k0), C.rose, 1); fade(g, on(k1, .5), () => { const px = mix(DX + 38, HX - 40, .55), py = mix(DY(0), DY(h), .55); K.line(g, px - 15, py - 15, px + 15, py + 15, C.rose, 7); K.line(g, px - 15, py + 15, px + 15, py - 15, C.rose, 7); circ(g, HX + 125 + x, DY(h), 19, C.lime, 3.5); }); }; want(0, 1, 2, -33); want(1, 3, 3.5, -33);
          }),
        { k: 'tip', more: true, h: 'Who asks matters',
          p: 'The askers each get the best partner they could have in any stable plan, and the ones who are asked get their worst. Doctors in America have been placed like this since 1952, and kidney exchanges are matchings too. Nobel Prize 2012: Roth and Shapley.',
          n: "One more surprise. The side that asks gets the best it could have in any stable plan, and the side that waits gets its worst. New doctors in America have been placed in this way since 1952. And kidney swaps between couples are matchings as well." },
      ] },

      { t: 'Put it to work', sub: 'One tree, three questions', s: [
        { k: 'xq', ctx: 'A tree has $7$ leaves (dots of degree $1$). All its other dots have degree $3$.', ctxn: 'A tree has seven leaves, which are dots of degree one. All its other dots have degree three.',
          fig: [[640, 400, 710, 430], [640, 470, 710, 430], [710, 430, 810, 430], [810, 430, 880, 400], [810, 430, 880, 470]].map(([x1, y1, x2, y2]) => ({ t: 'line', x1, y1, x2, y2, col: 'dim', w: 4 })).concat([[640, 400], [640, 470], [710, 430], [810, 430], [880, 400], [880, 470]].map(([x, y]) => ({ t: 'circle', x, y, r: 11, fill: x % 100 === 10 ? 'gold' : 'lime', col: x % 100 === 10 ? 'gold' : 'lime' })), T(760, 355, 'such a tree with $4$ leaves', null, 'dim', 21, 'c')),
          parts: [
            { q: 'How many dots has it?', m: 3, a: ['M1 $k$ inner dots: the degrees add up to $7+3k$', 'M1 a tree has $n-1$ lines: $7+3k = 2(7+k-1)$', 'A1 $k = 5$, so $12$ dots'], w: 'Two counts of the same thing make an equation.', an: "Call the inner dots k. The degrees add up to seven plus three k. But a tree with seven plus k dots has six plus k lines, so that's twelve plus two k. So k is five, and there are twelve dots." },
            { q: 'How many colours does it need?', m: 2, a: ['M1 a tree has no ring, so no odd ring', 'A1 two are enough, and one line needs two: $2$'], an: "A tree has no rings, so it has no odd ring, and two colours are enough. One won't do, because there's at least one line. So it's two." },
            { q: 'One more line is added. Show that $3$ colours are still enough.', qn: 'One more line is added. Show that three colours are still enough.', m: 2, a: ['M1 keep the two colours of the tree', 'A1 if the new line joins equal colours, give one end a third colour'], an: "Keep the colouring. If the new line joins different colours, it's fine already. If not, give one of its ends the third colour. Nobody else has that one, so nothing clashes." } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['$\\sum d(v) = 2|E|$: odd dots come in pairs', 'A tree has $n-1$ lines; cheapest first finds the best one', 'Every street in one round trip: one piece, all degrees even', 'Two colours: no odd ring', 'Everybody gets a job: no group knows too few'],
          at: [1, 2, 3, 5, 6],
          n: "So what settles a puzzle about a whole network? Add up the ends, and odd dots come in pairs. Count the lines, and you know a tree. Look at each corner, and you know if the plough gets home. The postwoman has nothing like that. Two colours fail only on an odd ring. And a job plan fails only if some group knows too few. The lectures give you every proof in full, and the surfer who ranks the whole web. Now draw your own street. Can the plough do it?" },
      ] },
    ] });
})();
