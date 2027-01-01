// Paradoxes and Infinity, topic 3: Chance and people. One lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the one we are asking about gold, what is good or wins lime, the other side blue, what fools you rose, the hard cases violet.
(function () {
  'use strict';
  const PI = Math.PI, TAU = 2 * PI, DARK = '#0a1914';
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  // a scene drawn in code: n is a list of sentences, so "at" and on(3) mean the sentence counted from 0
  const fx = (h, n, draw, items) => ({ k: 'fx', h, n: n.join(' '), items: items || [], d2(g, u, t, TT, K) {
    const sec = k => BVLCore.uAt(this, k) * this.d, at = k => t - sec(k), on = (k, d) => ease(at(k) / (d || .7));
    // words on the board: never wider than max, and never over the edge (they are drawn larger on a phone)
    const say = (s, x, y, c, px, al, max) => { px = px || 22; al = al || 'center'; const room = al === 'left' ? 948 - x : al === 'right' ? x - 12 : 2 * Math.min(x - 12, 948 - x), lim = Math.min(max || 9999, room); let p = 0; const probe = { save() { }, restore() { }, fillText() { }, set font(v) { p = parseFloat(/([\d.]+)px/.exec(v)[1]); } }; K.label(probe, s, 0, 0, '', px, al, '600'); g.save(); g.font = `600 ${p}px "Source Serif 4", Georgia, serif`; const w = g.measureText(s).width; g.restore(); K.label(g, s, x, y, c || K.C.ink, w > lim && lim > 20 ? px * lim / w : px, al, '600'); };
    draw(g, { t, K, C: K.C, sec, at, on, say, win: (a, b, d) => on(a, d) * (1 - on(b, d)), line: K.line, dot: K.dot, arrow: K.arrow, man: (x, y, s, col, o) => K.draw(g, Object.assign({ t: 'person', x, y, s, col }, o || {}), 1, t) });
  } });
  const T = (x, y, s, col, px, al, o) => Object.assign({ t: 'text', x, y, s, col, px: px || 21, al: al || 'c' }, o || {}), S = (o, step) => Object.assign(o, { step });
  const fade = (g, a, f) => { if (a <= .004) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const card = (g, x, y, w, h, r, fill, edge, lw) => { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.stroke(); } };
  const shape = (g, P, fill, edge, lw) => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.lineJoin = 'round'; g.stroke(); } };
  const at2 = (g, x, y, s, f, rot) => { g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(s, s); f(); g.restore(); };
  const bubble = (q, g, x, y, w, h, s, px, tip, o) => { o = o || {}; card(g, x, y, w, h, 14, '#f0f4e8'); shape(g, [[tip - 10, y + h - 1], [tip + 10, y + h - 1], [tip, y + h + 18]], '#f0f4e8'); q.say(s, x + w / 2, y + h / 2 + 1, o.ink || '#16241e', px, 'center', w - 20); };
  const cross = (q, g, x, y, r, e, c) => { if (e <= 0) return; const a = cl(e * 2), b = cl(e * 2 - 1); q.line(g, x - r, y - r, x - r + 2 * r * a, y - r + 2 * r * a, c || q.C.rose, 6); if (b) q.line(g, x + r, y - r, x + r - 2 * r * b, y - r + 2 * r * b, c || q.C.rose, 6); };

  const rng = s => () => (s = s * 48271 % 2147483647) / 2147483647;
  const comma = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');

  /* ---------- twenty three people on a pitch, each with a birthday; two of them are the same ---------- */
  const TEAM = [[92, 300], [200, 165], [200, 255], [200, 345], [200, 435], [308, 165], [308, 255], [308, 345], [308, 435], [412, 220], [412, 380]];
  const PEOPLE = [...TEAM.map(p => [...p, 0]), ...TEAM.map(([x, y]) => [960 - x, y, 1]), [480, 300, 2]];
  const BDAY = ['3 Feb', '19 Aug', '7 Jun', '28 Nov', '14 Mar', '2 Oct', '11 Jan', '23 Jul', '30 Sep', '5 May', '16 Dec', '9 Apr', '21 Aug', '1 Jul', '26 Jan', '14 Mar', '8 Nov', '17 Jun', '4 Dec', '25 Feb', '12 Sep', '6 Oct', '29 May'], SAME = [4, 15];

  /* ---------- the chance that somebody matches: exactly, one person after another ---------- */
  const PM = [0, 0], PME = [0]; { let p = 1, q = 1; for (let n = 2; n <= 366; n++) { p *= Math.max(0, 366 - n) / 365; PM[n] = 1 - p; } for (let n = 1; n <= 366; n++) { q *= 364 / 365; PME[n] = 1 - q; } }
  const RING = Array.from({ length: 23 }, (_, i) => [310 + 185 * Math.sin(i * TAU / 23), 314 - 185 * Math.cos(i * TAU / 23)]);

  /* ---------- files falling into a thousand numbers until two are the same: four runs, by chance from a fixed seed ---------- */
  const DROPS = [3, 2, 34, 17].map(s => { const r = rng(s * 7919), L = [], seen = new Set(); for (let i = 0; i < 20; i++) r(); for (;;) { const c = Math.floor(r() * 1000); L.push(c); if (seen.has(c)) break; seen.add(c); } return L; });

  /* ---------- the four dice ---------- */
  const DICE = [{ n: 'green', f: [4, 4, 4, 4, 0, 0], c: '#5fae7c', x: 480, y: 166 }, { n: 'blue', f: [3, 3, 3, 3, 3, 3], c: '#5b9bd0', x: 800, y: 308 }, { n: 'gold', f: [6, 6, 2, 2, 2, 2], c: '#d3a845', x: 480, y: 450 }, { n: 'pink', f: [5, 5, 5, 1, 1, 1], c: '#dd8a98', x: 160, y: 308 }];
  const face = (q, g, x, y, s, v, c, o) => { o = o || {}; at2(g, x, y, 1, () => { card(g, -s / 2, -s / 2, s, s, s * .18, c, o.edge || 'rgba(10,25,20,.7)', o.lw || 2); q.say(String(v), 0, s * .04, DARK, s * .6, 'center', s * .8); }, o.rot); };
  const die = (q, g, d, x, y, s, lit) => d.f.forEach((v, i) => face(q, g, x + (i % 3 - 1) * s, y + (Math.floor(i / 3) - .5) * s, s * .93, v, d.c, lit && lit(v) ? { edge: '#ffffff', lw: 4 } : null));
  // pink against green, 300 throws, fourteen times over: wins minus losses
  const RACE = Array.from({ length: 14 }, (_, k) => { const r = rng(1234 + 977 * k); for (let i = 0; i < 9; i++) r(); let s = 0; const L = [0]; for (let i = 0; i < 300; i++) { const a = DICE[3].f[Math.floor(r() * 6)], b = DICE[0].f[Math.floor(r() * 6)]; s += a > b ? 1 : -1; L.push(s); } return L; });

  /* ---------- friends: ten people, and then a star ---------- */
  const NODE = [[330, 300], [190, 190], [330, 145], [470, 190], [500, 330], [420, 450], [240, 450], [130, 340], [600, 240], [610, 430]], TIE = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [3, 8], [3, 4], [4, 9], [6, 7]];
  const DEG = NODE.map((_, i) => TIE.filter(e => e.includes(i)).length), THEIRS = NODE.map((_, i) => { const F = TIE.filter(e => e.includes(i)).map(e => e[0] === i ? e[1] : e[0]); return F.reduce((a, f) => a + DEG[f], 0) / F.length; }), SAD = NODE.map((_, i) => THEIRS[i] > DEG[i]), NSAD = SAD.filter(x => x).length;
  const STAR = ['Ben', 'Cem', 'Dana', 'Eli', 'Fay', 'Gus', 'Hana'], SP = STAR.map((_, i) => [250 + 150 * Math.sin(i * TAU / 7), 310 - 150 * Math.cos(i * TAU / 7)]);
  const bus = (q, g, x, y, n, c) => at2(g, x, y, 1, () => { card(g, -130, -62, 260, 104, 18, c, '#0c211b', 3); g.fillStyle = '#12302a'; g.fillRect(-116, -48, 232, 54); for (let i = 0; i < n; i++) { const X = -108 + (i % 15) * 15.4, Y = -40 + Math.floor(i / 15) * 13; g.fillStyle = ['#e6bd98', '#c99a72', '#f0cfa8'][i % 3]; g.beginPath(); g.arc(X, Y, 6, 0, TAU); g.fill(); } [-72, 72].forEach(X => { q.dot(g, X, 44, 20, '#16241e'); q.dot(g, X, 44, 8, q.C.dim); }); });

  /* ---------- two hospitals: hard cases, easy cases, and the share of hard ones ---------- */
  const HOSP = [{ n: 'A', hard: 70, easy: 95, sh: .8, c: '#e4eeb2', y: 205 }, { n: 'B', hard: 60, easy: 90, sh: .1, c: '#8cc8ff', y: 375 }], PX = v => 130 + (v - 55) / 45 * 720;

  BVL.add('pa-t3', {
    title: 'Chance and people', challenge: true,
    intro: 'A bet about birthdays, four dice with no best one, friends who always have more friends than you, and a better hospital with worse numbers. Every number in it is right, and one small question keeps you from being fooled.',
    chapters: [
      { t: 'A bet on the football pitch', sub: 'Two teams and a referee', s: [
        fx('Would you take the bet?', [
          'There are twenty three people on this pitch: two teams and the referee.',
          'I bet you that two of them have the same birthday.',
          'There are three hundred and sixty five days to choose from, so you take the bet.',
          "You shouldn't have.",
          'Look: the fourteenth of March, twice.',
          "I won't win every time, but I'll win more often than you."],
          (g, q) => {
            const { t, at, on, C, say } = q; fade(g, on(0, .5), () => { card(g, 40, 112, 880, 400, 14, '#2c6a47', '#cfe3c4', 3); g.strokeStyle = 'rgba(224,240,216,.55)'; g.lineWidth = 3; q.line(g, 480, 112, 480, 512, 'rgba(224,240,216,.55)', 3); g.beginPath(); g.arc(480, 300, 66, 0, TAU); g.stroke(); g.strokeRect(40, 205, 88, 200); g.strokeRect(832, 205, 88, 200); });
            PEOPLE.forEach(([x, y, k], i) => { const e = on(.1 + .035 * i, .4), hit = SAME.includes(i) ? on(4) : 0, oth = on(4) * (SAME.includes(i) ? 0 : .6); fade(g, e * (1 - oth), () => { if (hit) q.dot(g, x, y - 6, 26 + 5 * Math.sin(t * 4), 'rgba(232,189,98,.45)'); const X = x + 2.5 * Math.sin(t * 1.3 + i), c = hit > .5 ? C.gold : ['#e9eef2', '#e58c6c', '#22332c'][k]; card(g, X - 11, y - 4, 22, 24, 9, c, DARK, 1.5); q.dot(g, X, y - 13, 10, '#e6bd98'); fade(g, on(1.1 + .03 * i, .3), () => say(BDAY[i], x, y + 36, hit > .5 ? C.gold2 : '#eaf3e2', hit > .5 ? 24 : 18, 'center', 104)); }); });
            fade(g, on(4), () => { const a = PEOPLE[SAME[0]], b = PEOPLE[SAME[1]]; q.K.poly(g, [[a[0] + 22, a[1] - 6], [b[0] - 22, b[1] - 6]], on(4, 1), C.gold, 4); });
          }),
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Work out the birthday bet', 'Always pick the better die, by choosing second', 'Say why your friends have more friends than you', 'Spot what is hidden inside a total'],
          n: 'Every number today is right, and nearly everybody gets fooled by them anyway. One small question helps each time: out of what? Remember it, and you can take my money.' },
      ] },

      { t: 'Not me, but any two', sub: '253 chances in one room', s: [
        fx('Count the handshakes', [
          'Most people think of themselves: does anyone here have my birthday?',
          "That's only twenty two chances.",
          'But I said any two.',
          'So let them come in one at a time, and shake hands with everybody already there.',
          'Five people, ten handshakes.',
          'And twenty three people make two hundred and fifty three.',
          "That's two hundred and fifty three pairs, and every one of them can match."],
          (g, q) => {
            const { t, at, sec, on, C, say } = q, a = sec(3), m = sec(4.2), b = sec(5), e = sec(5.9), mine = at(2.6) < 0, k = mine ? 23 : t < m ? 1 + 4 * cl((t - a) / (m - a)) : t < b ? 5 : 5 + 18 * ease((t - b) / (e - b)), n = Math.floor(k + .001);
            if (mine) fade(g, 1 - on(2.2, .4), () => RING.forEach((p, i) => { const f = cl((at(.5) - .05 * i) / .5); if (i && f > 0) q.line(g, ...RING[0], mix(RING[0][0], p[0], f), mix(RING[0][1], p[1], f), C.gold, 2.4); }));
            else for (let i = 1; i < n; i++) for (let j = 0; j < i; j++) { const f = i === n - 1 && k < 22.99 ? cl((k - n) * 1.6 + .1) : 1; q.line(g, ...RING[i], mix(RING[i][0], RING[j][0], f), mix(RING[i][1], RING[j][1], f), i === n - 1 && k < 22.99 ? C.gold2 : 'rgba(140,200,255,.55)', i === n - 1 && k < 22.99 ? 2.6 : 1.7); }
            RING.forEach((p, i) => { if (!mine && i >= n) return; q.dot(g, p[0], p[1], 13, mine && i === 0 ? C.gold : mine ? '#7f968b' : C.blue); });
            const pairs = mine ? 22 : n * (n - 1) / 2; if (mine && at(1) > 0) fade(g, (on(1)) * (1 - on(2.2, .4)), () => { say('my birthday?', 745, 210, C.gold, 29); say('22', 745, 300, C.gold2, 90); say('chances', 745, 372, C.dim, 25); });
            if (!mine) { say('people', 660, 190, C.dim, 25); say(String(n), 660, 250, C.ink, 62); say('pairs', 830, 190, C.dim, 25); say(String(pairs), 830, 250, C.blue, 62, 'center', 170); fade(g, on(6), () => { say('23 × 22 ÷ 2 = 253', 745, 350, C.gold2, 30); say('each of 23 meets 22 others,', 745, 405, C.dim, 21); say('and each pair is counted twice', 745, 435, C.dim, 21); }); }
          }),
        { k: 'calc', h: 'Nobody matches', q: '$23$ people, and $365$ days that are all equally likely. How likely is it that **some** two share a birthday?', qn: 'Twenty three people, and three hundred and sixty five days, all equally likely. How likely is it that some two share a birthday?',
          fig: (() => { const X = n => 612 + (n - 1) / 22 * 290, Y = p => 430 - p * 270; let p = 1; const P = [[X(1), Y(1)]]; for (let n = 2; n <= 23; n++) { p *= (366 - n) / 365; P.push([X(n), Y(p)]); } return [{ t: 'line', x1: 612, y1: 140, x2: 612, y2: 430, col: 'dim', w: 2 }, { t: 'line', x1: 612, y1: 430, x2: 915, y2: 430, col: 'dim', w: 2 }, T(600, 160, '$1$', 'dim', 20, 'r'), T(600, 295, '$0.5$', 'dim', 20, 'r'), T(600, 430, '$0$', 'dim', 20, 'r'), T(760, 486, 'people', 'dim', 20), T(X(1), 456, '$1$', 'dim', 20), T(X(23), 456, '$23$', 'dim', 20), T(762, 118, 'nobody matches so far', 'gold', 20), { t: 'line', x1: 612, y1: 295, x2: 915, y2: 295, col: 'dim', w: 1.4, dash: [5, 6] }, S({ t: 'circle', x: P[1][0], y: P[1][1], r: 5, col: 'gold', fill: 'gold' }, 1), S({ t: 'path', pts: P, col: 'gold', w: 4, dur: 3 }, 2), S({ t: 'circle', x: P[22][0], y: P[22][1], r: 7, col: 'rose', fill: 'rose' }, 2), S(T(880, 340, '$0.493$', 'rose', 23), 2)]; })(),
          steps: [
            { s: 'Turn it round: how likely is **no** match?', why: 'no match can happen in only one way: everybody is different', n: 'Turn it round, because no match is much easier. Everybody just has to be different.' },
            { s: 'Second person: $\\tfrac{364}{365}$. Third: $\\tfrac{363}{365}$', why: 'the third has to miss two days', n: 'The first can have any day. The second must miss that one: three hundred and sixty four days out of three hundred and sixty five. The third must miss two.' },
            { s: '$\\tfrac{364}{365}\\times\\tfrac{363}{365}\\times\\dots\\times\\tfrac{343}{365}$ $\\approx 0.493$', why: 'all of it has to go well, so you multiply', n: 'All of it has to go well, so you multiply, down to the twenty third person. Each step looks harmless, but together they bring you to nought point four nine three.' },
            { s: 'Some match: $1-0.493 =$ **$0.507$**', why: 'either somebody matches or nobody does', n: 'So somebody matches in fifty point seven percent of all such groups. A tiny bit more than half. That was my bet.' } ] },
        fx('A fast line and a slow one', [
          "Here's the chance of a match while the room fills up.",
          'With twenty three people it passes a half.',
          "With thirty, a school class, it's seventy one percent, and with fifty seven, ninety nine.",
          'And somebody with your own birthday?',
          "That's the other question, and the other line.",
          'For an even chance you need two hundred and fifty three others.'],
          (g, q) => {
            const { t, at, sec, on, C, say } = q, z = on(4, 1.2), M = mix(70, 300, z), x0 = 120, W = 790, y0 = 455, H = 320, X = n => x0 + n / M * W, Y = p => y0 - p * H;
            fade(g, on(0), () => { [0, .5, 1].forEach(p => { q.line(g, x0, Y(p), x0 + W, Y(p), p === .5 ? 'rgba(232,189,98,.5)' : 'rgba(228,238,178,.18)', 2, p === .5 ? [7, 7] : null); say(p * 100 + '%', x0 - 12, Y(p), C.dim, 20, 'right'); }); q.line(g, x0, Y(1.02), x0, y0, C.dim, 2); [[10, 1], [23, 1], [40, 1], [57, 1], [100, 2], [200, 2], [253, 2]].forEach(([n, w]) => fade(g, w === 1 ? 1 - z : z, () => say(String(n), X(n), y0 + 22, C.dim, 20))); say('people in the room', x0 + W / 2, y0 + 50, C.dim, 21); });
            const S0 = [[sec(.3), 1], [sec(1.4), 23], [sec(2.3), 30], [sec(2.9), 57], [sec(4.2), 70], [sec(4.9), 300]]; let n = 1; for (let i = 1; i < S0.length; i++) if (t > S0[i - 1][0]) n = mix(S0[i - 1][1], S0[i][1], ease((t - S0[i - 1][0]) / (S0[i][0] - S0[i - 1][0]))); const P = []; for (let i = 1; i <= n; i++) P.push([X(i), Y(PM[i])]); P.push([X(n), Y(PM[Math.min(366, Math.round(n))])]); q.K.poly(g, P, 1, C.blue, 5);
            [[23, 1.4, '51%'], [30, 2.3, '71%'], [57, 2.9, '99%']].forEach(([m, k, s]) => fade(g, on(k) * (1 - z * (m === 30 ? 1 : .0)), () => { q.dot(g, X(m), Y(PM[m]), 8, C.gold2); fade(g, 1 - z, () => say(s, X(m) + 14, Y(PM[m]) + 26, C.gold2, 24, 'left')); })); fade(g, z, () => say('any two', X(85), Y(.9), C.blue, 25, 'left'));
            if (at(4.3) > 0) { const m = mix(0, 300, ease(at(4.3) / 2.4)), R = []; for (let i = 0; i <= m; i++) R.push([X(i), Y(PME[i])]); q.K.poly(g, R, 1, C.rose, 5); fade(g, on(4.9), () => say('my own birthday', X(128), Y(.17), C.rose, 25, 'left')); } fade(g, on(5), () => { q.line(g, X(253), y0, X(253), Y(.5), C.rose, 2.4, [6, 6]); q.dot(g, X(253), Y(.5), 9, C.gold2); });
          }),
        { k: 'q', q: 'The room now holds $46$ people instead of $23$. What happens to the number of **pairs**, roughly?', qn: 'Now there are forty six people in the room, instead of twenty three. What happens to the number of pairs, roughly?',
          fig: [...[0, 1].flatMap(w => { const c = [680 + 160 * w, 250], m = w ? 14 : 7, P = Array.from({ length: m }, (_, i) => [c[0] + 68 * Math.sin(i * TAU / m), c[1] - 68 * Math.cos(i * TAU / m)]), L = []; for (let i = 0; i < m; i++) for (let j = 0; j < i; j++) L.push({ t: 'line', x1: P[i][0], y1: P[i][1], x2: P[j][0], y2: P[j][1], col: 'blue', w: 1.3, at: 0 }); return [...L, ...P.map(p => ({ t: 'circle', x: p[0], y: p[1], r: 6, col: 'gold', fill: 'gold', at: 0 })), T(c[0], 354, w ? '14 people' : '7 people', 'dim', 20, 'c', { at: 0 })]; }), T(760, 400, 'twice the dots, and the lines?', 'gold', 20)],
          o: ['It doubles', 'It grows by $23$', 'It becomes about four times as large', 'It becomes eight times as large'], c: 2, a: 'About four times: $253$ becomes $1035$',
          w: ['Twice as many people, and each of them meets twice as many others: $2\\times2$', '$46\\times45\\div2 = 1035$', 'It would only double if each new person met a fixed number of people'],
          an: 'About four times. There are twice as many people, and each of them meets twice as many others. Two times two. Exactly, it is one thousand and thirty five. That is why such coincidences arrive so much sooner than you think.' },
      ] },

      { t: 'What a coincidence', sub: 'Out of how many?', s: [
        fx('Two files, one number', [
          'Computers live with this every day.',
          'Every file gets a number, a kind of fingerprint, and two files with the same one would be a disaster.',
          'Here are a thousand numbers, and files that get one at random.',
          'The first clash comes early, again and again, with most of the board still empty.',
          'And with a million numbers?',
          'Even odds of a clash at only about twelve hundred files.',
          'So real fingerprints are made enormously long.'],
          (g, q) => {
            const { t, at, sec, on, C, say } = q, s = 14.4, x0 = 56, y0 = 118, a = sec(2.4), b = sec(4), per = (b - a) / 4, u = (t - a) / per, run = Math.max(0, Math.min(3, Math.floor(u))), L = DROPS[run], k = t < a ? 0 : Math.min(L.length, Math.floor((u - run) * 1.35 * L.length) + (u >= 4 ? 999 : 0)); fade(g, on(1.3), () => { for (let i = 0; i < 1000; i++) { g.fillStyle = 'rgba(228,238,178,.09)'; g.fillRect(x0 + s * (i % 40), y0 + s * Math.floor(i / 40), s - 2, s - 2); } });
            for (let i = 0; i < k; i++) { const c = L[i], X = x0 + s * (c % 40), Y = y0 + s * Math.floor(c / 40); g.fillStyle = C.blue; g.fillRect(X - 1, Y - 1, s, s); } if (k === L.length) { const c = L[k - 1], X = x0 + s * (c % 40) + 6, Y = y0 + s * Math.floor(c / 40) + 6; g.strokeStyle = C.rose; g.lineWidth = 5; g.beginPath(); g.arc(X, Y, 22 + 3 * Math.sin(t * 6), 0, TAU); g.stroke(); }
            fade(g, on(1.3), () => say('1 000 possible numbers', 344, 498, C.dim, 22)); if (at(2.4) > 0) { say('first clash at file', 790, 140, C.dim, 22, 'center', 290); DROPS.forEach((D, i) => { const done = i < run || i === run && k === D.length; if (i > run) return; say(String(done ? D.length : k), 790, 184 + 44 * i, done ? C.rose : C.blue, 33); }); }
            fade(g, on(4), () => say('1 000 000 numbers:', 790, 398, C.ink, 25)); fade(g, on(5), () => { say('even odds at', 790, 434, C.dim, 22); say('1 178 files', 790, 474, C.gold2, 33); });
          }),
        fx('She rang!', [
          'People live with it too.',
          'You dream of a friend, and next morning she rings.',
          'Spooky!',
          'But ask it: out of what?',
          "Out of all the nights you dreamed of somebody who didn't ring.",
          "You've forgotten every one of those, because nothing happened."],
          (g, q) => {
            const { t, at, on, C, say } = q, z = on(3.4, 1.6), r = i => { const h = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return h - Math.floor(h); }; g.save(); const fx0 = 473, fy0 = 264.5, k = mix(7, 1, z); g.translate(480, mix(290, fy0, z)); g.scale(k, k); g.translate(-fx0 + (z ? 0 : 0) + mix(0, fx0 - 480, z), -fy0); for (let i = 0; i < 364; i++) { const x = 83 + 30 * (i % 28), y = 122 + 28.5 * Math.floor(i / 28), hit = i === 5 * 28 + 13, dream = r(i) < .2; if (!hit && z < .02) continue; g.globalAlpha = hit ? on(0, .6) : z; const c = hit ? C.gold : dream ? '#8d8fd0' : '#2b4a41'; q.dot(g, x, y, 11, c); q.dot(g, x + 5, y - 3, 9, hit || dream ? '#14332a' : '#14332a'); if (hit && at(1.5) > 0) q.dot(g, x + 5, y - 2, 3.5, at(2) > 0 ? C.lime : C.gold2); } g.restore();
            fade(g, on(1) * (1 - on(3.2, .4)), () => { say('a dream …', 250, 290, C.gold, 32); }); fade(g, on(1.5) * (1 - on(3.2, .4)), () => say('… and she rings', 740, 290, C.lime, 32)); fade(g, on(4), () => { q.dot(g, 130, 508, 9, '#8d8fd0'); say('dreamed, and nobody rang', 150, 508, '#b9bbf0', 23, 'left', 320); }); fade(g, on(4.5), () => { q.dot(g, 560, 508, 9, C.gold); say('dreamed, and she rang', 580, 508, C.gold, 23, 'left', 320); });
          }),
        { k: 'q', q: '$1000$ people each guess how a coin will fall, ten times in a row. One of them gets **all ten** right. What do you say?', qn: 'A thousand people each guess how a coin will fall, ten times in a row. One of them gets all ten right. What do you say?',
          fig: [{ t: 'chart', x: 590, y: 150, w: 340, h: 260, vals: [1000, 500, 250, 125, 63, 31, 16, 8, 4, 2, 1], cols: [...Array(10).fill('blue'), 'gold'], labels: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], show: false, max: 1000, px: 17 }, T(770, 462, 'guesses so far', 'dim', 20), T(800, 190, 'still all right', 'blue', 21), T(905, 380, '$1$', 'gold', 26)],
          o: ['She can feel what comes next', 'The coin is not fair', 'With so many people, that is about what you expect', 'Her next guess will be right too'], c: 2, a: 'That is about what you expect',
          w: ['Each guess halves the crowd: $1000$, $500$, $250$ … and after ten guesses about one is left', 'Somebody had to be the last one, and you only hear about her', 'Her next guess is fifty-fifty, like everybody else\'s'],
          an: "That's about what you expect. Each guess halves the crowd: a thousand, five hundred, two hundred and fifty, and after ten guesses about one is left. Out of a thousand, she isn't a wonder. And her next guess is fifty fifty, like everybody else's." },
      ] },

      { t: 'Dice without a best one', sub: 'Choose second', s: [
        fx('Who is the worst?', [
          'Here are four dice with strange numbers on them.',
          'Green against blue: blue always shows a three, and green shows a four on four faces out of six.',
          'So green wins two times out of three.',
          'Blue beats gold, whenever gold shows a two: two out of three again.',
          'Gold beats pink, and again it is two out of three.',
          'So pink must be the worst.',
          'But pink beats green, two times out of three!'],
          (g, q) => {
            const { t, at, on, C, say } = q; DICE.forEach((d, i) => { const hot = [[1, 3, 0, 3], [1, 3, 1], [3, 4, 2], [4, 5, 3]]; const e = on(.15 * i); fade(g, e, () => { die(q, g, d, d.x, d.y, 50, v => i === 0 && at(1.5) > 0 && at(3) < 0 && v === 4 || i === 2 && at(3.4) > 0 && at(4) < 0 && v === 2); say(d.n, d.x, d.y + (i % 2 ? 70 : 68), d.c, 23); }); });
            const P = [[[575, 190], [715, 250]], [[715, 366], [575, 428]], [[385, 428], [245, 366]], [[245, 250], [385, 190]]], K = [2, 3.4, 4.4, 6]; P.forEach(([a, b], i) => { const e = on(K[i], .8); if (e <= 0) return; q.arrow(g, a[0], a[1], b[0], b[1], i === 3 ? C.rose : C.lime, 6, e, 20); fade(g, e, () => say('2 of 3', (a[0] + b[0]) / 2 + [52, 52, -52, -52][i], (a[1] + b[1]) / 2 + [-16, 20, 20, -16][i], i === 3 ? C.rose : C.lime, 22)); });
            const duel = at(1) < 0 ? null : at(3) < 0 ? [0, 1] : at(4) < 0 ? [1, 2] : at(5) < 0 ? [2, 3] : at(6) < 0 ? null : [3, 0]; if (duel) { const n = Math.floor(t / .9), r = rng(n * 131 + 17), A = DICE[duel[0]], B = DICE[duel[1]]; r(); r(); const f = t / .9 - n, sp = f < .35 ? (1 - f / .35) * 2.4 : 0, va = A.f[Math.floor((f < .35 ? r() * 7 + f * 30 : 0) + r() * 6) % 6], vb = B.f[Math.floor((f < .35 ? r() * 7 + f * 41 : 0) + r() * 6) % 6], on1 = f > .35; face(q, g, 434, 308, 68, va, A.c, { rot: sp, edge: on1 && va > vb ? '#fff' : null, lw: on1 && va > vb ? 5 : 2 }); face(q, g, 526, 308, 68, vb, B.c, { rot: -sp, edge: on1 && vb > va ? '#fff' : null, lw: on1 && vb > va ? 5 : 2 }); }
            if (at(5) > 0 && at(6) < 0) say('worst?', 160, 222, C.rose, 27); fade(g, on(6.5), () => say('a circle!', 480, 372, C.gold2, 27));
          }),
        { k: 'calc', h: 'Gold against pink', q: 'Gold has the faces $6,6,2,2,2,2$ and pink has $5,5,5,1,1,1$. How often does gold win?', qn: 'Gold has the faces six, six, and four twos. Pink has three fives and three ones. How often does gold win?',
          fig: (() => { const s = 44, x0 = 640, y0 = 170, P = [5, 5, 5, 1, 1, 1], G = [6, 6, 2, 2, 2, 2], L = [T(772, 112, 'pink', 'rose', 20), T(606, 148, 'gold', 'gold', 20)]; P.forEach((v, i) => L.push(T(x0 + (i + .5) * s, y0 - 22, '$' + v + '$', 'rose', 23))); G.forEach((v, i) => L.push(T(x0 - 20, y0 + (i + .5) * s, '$' + v + '$', 'gold', 23))); G.forEach((a, i) => P.forEach((b, j) => { L.push({ t: 'rect', x: x0 + j * s + 2, y: y0 + i * s + 2, w: s - 4, h: s - 4, col: '#4f6f63', lw: 1.4, at: 0 }); L.push(S({ t: 'rect', x: x0 + j * s + 2, y: y0 + i * s + 2, w: s - 4, h: s - 4, col: a > b ? '#e8bd62' : '#8f5a62', fill: a > b ? '#c79a3c' : '#5a2f38', lw: 1.4, dur: .5 }, a === 6 ? 1 : a > b ? 2 : 3)); })); return L; })(),
          steps: [
            { s: '$6\\times6 = 36$ pairs of faces, all equally likely', why: 'every gold face can meet every pink face', n: 'Draw all the pairs: six gold faces, six pink ones, thirty six little squares, and all of them equally likely.' },
            { s: 'A $6$ beats everything: $2\\times6 = 12$', why: 'two rows, all won', n: 'A six beats everything on pink. Two full rows, twelve squares.' },
            { s: 'A $2$ beats only the ones: $4\\times3 = 12$', why: 'four rows, half of each', n: 'A two beats only the ones. Four rows with three each, twelve more.' },
            { s: '$\\tfrac{24}{36} = \\tfrac23$', why: 'the other twelve go to pink', n: 'Twenty four out of thirty six: two out of three. Draw this square for any two of the dice, and you can check the whole circle yourself.' } ] },
        { k: 'tip', warn: true, h: 'The average does not tell you who wins', wrong: 'The die with the higher average wins more often.', strikeAt: 1, p: 'Gold has the highest average, $20\\div6\\approx3.33$. Blue has exactly $3$. But blue beats gold two times out of three: gold wins rarely, and by a lot.',
          n: "Here's the tempting mistake: the die with the higher average wins more often. Gold has the highest average of the four, and it still loses to blue. Its sixes pull the average up, but they don't come often enough." },
        fx('You choose first', [
          'So there is no best die, only a best answer, and whoever chooses second has it.',
          'They say Warren Buffett once offered these dice to Bill Gates.',
          'Gates looked at them for a while, and said: you choose first.',
          'You take green, so I take pink.',
          'One throw, and I may well lose.',
          'But watch fourteen games of three hundred throws.'],
          (g, q) => {
            const { t, at, on, C, say, man } = q, z = on(4.6, .6); fade(g, 1 - z, () => { fade(g, on(1), () => { man(230, 340, 1.5, '#8f7fc0', { hair: '#d8dcd6' }); say('Buffett', 230, 466, C.ink, 25); }); fade(g, on(1.5), () => { man(730, 340, 1.5, C.blue, { hair: '#9a6a3a' }); say('Gates', 730, 466, C.ink, 25); }); DICE.forEach((d, i) => fade(g, on(.1 * i), () => die(q, g, d, 480 + (i % 2 ? 66 : -66), 285 + (i > 1 ? 92 : 0), 36))); fade(g, on(2), () => bubble(q, g, 616, 160, 290, 74, '"You choose first."', 29, 730)); fade(g, on(3), () => { const p = (i, c) => { const x = 480 + (i % 2 ? 66 : -66), y = 285 + (i > 1 ? 92 : 0); card(g, x - 60, y - 42, 120, 84, 10, null, c, 5); }; p(0, C.ink); p(3, C.gold); }); });
            fade(g, z, () => { const x0 = 130, W = 740, Y = v => 400 - v * 1.9; q.line(g, x0, Y(0), x0 + W, Y(0), C.dim, 2); q.line(g, x0, 125, x0, 470, C.dim, 2); [-20, 0, 50, 100].forEach(v => say(v > 0 ? '+' + v : v < 0 ? '−' + -v : '0', x0 - 12, Y(v), C.dim, 20, 'right')); [100, 200, 300].forEach(v => say(String(v), x0 + v / 300 * W, 484, C.dim, 20)); say('throws', x0 + 370, 512, C.dim, 21); say('pink, wins minus losses', x0 + 24, 142, C.rose, 23, 'left'); const k = cl(at(5) / 2.5); RACE.forEach((L, j) => q.K.poly(g, L.filter((_, i) => i % 2 === 0 || i < 30 ? 1 : 1).map((v, i) => [x0 + i / 300 * W, Y(v)]), k, j % 2 ? '#dd8a98' : '#b76a7a', 2.4)); });
          }),
        { k: 'q', q: 'Three friends order one dish. They vote between two dishes at a time. Which dish beats **both** others?', qn: 'Three friends want to order one dish. You see what each of them likes best, second and last. They vote between two dishes at a time. Which dish beats both of the others?',
          fig: [{ t: 'cells', x: 588, y: 170, cell: 84, rows: [['Ann', 'Ben', 'Cem'], ['pizza', 'curry', 'noodles'], ['curry', 'noodles', 'pizza'], ['noodles', 'pizza', 'curry']].map(r => [...r, '']).map(r => r.slice(0, 3)), cols: [[], ['gold', 'lime', 'blue'], ['lime', 'blue', 'gold'], ['blue', 'gold', 'lime']], px: 20 }, T(874, 296, 'best', 'dim', 19, 'l'), T(874, 464, 'last', 'dim', 19, 'l')],
          o: ['Pizza', 'Curry', 'Noodles', 'None of them'], c: 3, a: 'None: pizza beats curry, curry beats noodles, noodles beat pizza',
          w: ['Pizza against curry: Ann and Cem prefer pizza, two to one', 'Curry against noodles: Ann and Ben. Noodles against pizza: Ben and Cem', 'Each person is perfectly clear. Only the group goes round in a circle'],
          an: "None of them. Pizza beats curry two to one, curry beats noodles two to one, and noodles beat pizza two to one. Each friend is perfectly clear, and only the group goes round in a circle. So whoever decides the order of the votes decides what's for dinner." },
      ] },

      { t: 'Your friends have more friends', sub: "It's not you, it's counting", s: [
        fx('A slightly sad count', [
          'Count your friends, and then ask each of them how many they have.',
          'Most people find that their friends have more.',
          "In this group it's true for nine out of ten.",
          'Why? Look at the simplest case.',
          'Ana has seven friends, and those seven know only her.',
          'So each of the seven has one friend, and that friend has seven.',
          "And it isn't about being liked: Ana is on seven lists, and the others are on one."],
          (g, q) => {
            const { t, at, on, C, say, man } = q, z = on(3, .6); fade(g, 1 - z, () => { TIE.forEach(([a, b], i) => q.K.poly(g, [NODE[a], NODE[b]], cl((at(0) - .07 * i) / .5), '#6f9488', 3.4)); NODE.forEach(([x, y], i) => fade(g, on(.05 * i, .4), () => { const s = SAD[i] && on(2 + .06 * i, .3) > .5; q.dot(g, x, y, 25, s ? C.rose : at(2.6) > 0 ? C.lime : C.gold); say(String(DEG[i]), x, y + 2, DARK, 27); })); fade(g, on(.4), () => { say('number = friends', 800, 190, C.gold, 23, 'center', 270); }); fade(g, on(2), () => { say(NSAD + ' of 10', 800, 290, C.rose, 46); say('have fewer friends', 800, 340, C.ink, 23, 'center', 270); say('than their friends do', 800, 370, C.ink, 23, 'center', 270); }); });
            fade(g, z, () => { SP.forEach((p, i) => { const e = cl((at(4) - .08 * i) / .4); q.line(g, 250, 310, mix(250, p[0], e), mix(310, p[1], e), '#6f9488', 4); if (e > .5) { q.dot(g, p[0], p[1], 29, C.blue); say(at(5) > 0 ? '1' : STAR[i], p[0], p[1] + 2, DARK, at(5) > 0 ? 29 : 19, 'center', 50); } }); q.dot(g, 250, 310, 39, C.gold); say(at(5) > 0 ? '7' : 'Ana', 250, 312, DARK, at(5) > 0 ? 38 : 25);
              [['Ana', STAR.join(', ')], ...STAR.map(n => [n, 'Ana'])].forEach(([n, l], i) => fade(g, on(6 + .07 * i, .4), () => { const y = 120 + i * 47; card(g, 500, y, 410, 40, 8, '#0d241d', i ? '#5b8fb5' : C.gold, 2); say(n + ':', 514, y + 21, i ? C.blue : C.gold, 21, 'left', 74); say(l, 594, y + 21, i ? C.gold : C.blue, 21, 'left', 304); })); });
          }),
        fx('Three buses', [
          "It's the same on the bus.",
          "The company says there are twenty people on it, on average, and you say it's always packed.",
          'Three buses come by, and sixty people are on the first.',
          'The other two are empty.',
          'Sixty people out of three buses is an average of twenty, so the company is right.',
          'But sixty people will tell you it was packed, and the empty ones have nobody to tell you anything.'],
          (g, q) => {
            const { t, at, on, C, say } = q; [[0, 60, '#b4553f'], [1, 0, '#4a7f9f'], [2, 0, '#4f8f6a']].forEach(([i, n, c]) => { const e = on(i ? 3 + .25 * (i - 1) : 2, 1.1), x = 172 + 308 * i; if (e <= 0) return; bus(q, g, x + 700 * (1 - e), 230, n, c); fade(g, e, () => say(n ? '60 people' : 'empty', x, 318, n ? C.gold2 : C.dim, 26)); }); fade(g, on(2), () => q.line(g, 40, 296, 920, 296, '#3f6157', 3));
            fade(g, on(1) * (1 - on(2, .4)), () => { bubble(q, g, 120, 140, 300, 82, '"20 on average"', 29, 270); q.man(270, 335, 1.6, C.blue, { hair: '#5a5f66' }); say('the company', 270, 468, C.blue, 25); bubble(q, g, 540, 140, 300, 82, '"Always packed!"', 29, 690); q.man(690, 335, 1.6, C.gold, { face: 'sad', hair: '#7a4a2a' }); say('you', 690, 468, C.gold, 25); });
            fade(g, on(4), () => say('asking the buses:  (60 + 0 + 0) ÷ 3 = 20', 480, 398, C.blue, 29)); fade(g, on(5), () => say('asking the people:  60, every one of them', 480, 458, C.gold, 29));
          }),
        { k: 'calc', h: 'Two classes', q: 'A school has two classes, one of $12$ children and one of $36$. The head says: $24$ on average. What is the average if you ask **every child** how big the class is?', qn: 'A school has two classes, one of twelve children and one of thirty six. The head says: twenty four on average. What do you get if you ask every child how big the class is?',
          fig: [{ t: 'people', x: 612, y: 150, n: 12, per: 12, gap: 25, size: 20, mark: 12, col: 'blue' }, T(750, 190, 'say $12$', 'blue', 21), { t: 'people', x: 612, y: 240, n: 36, per: 12, gap: 25, size: 20, mark: 36, col: 'gold' }, T(750, 342, 'say $36$', 'gold', 21), S({ t: 'line', x1: 610, y1: 420, x2: 890, y2: 420, col: 'dim', w: 2 }, 1), S(T(610, 446, '$12$', 'dim', 20), 1), S(T(890, 446, '$36$', 'dim', 20), 1), S({ t: 'circle', x: 750, y: 420, r: 8, col: 'rose', fill: 'rose' }, 1), S(T(750, 448, 'head: $24$', 'rose', 19), 1), S({ t: 'circle', x: 820, y: 420, r: 8, col: 'lime', fill: 'lime' }, 3), S(T(822, 392, 'children: $30$', 'lime', 19), 3)],
          steps: [
            { s: '$12$ children say "$12$", and $36$ children say "$36$"', why: 'the big class has more voices', n: 'Twelve children say twelve, and thirty six children say thirty six. The big class has three times as many voices.' },
            { s: 'The head counts classes: $(12+36)\\div2 = 24$', why: 'each class counts once', n: 'The head counts each class once. That gives twenty four, and it is not a lie.' },
            { s: 'All answers together: $12\\times12+36\\times36 = 1440$', why: '$144+1296$', n: 'Now add up what the children say: a hundred and forty four, plus one thousand two hundred and ninety six.' },
            { s: '$1440\\div48 = 30$', why: '$48$ children answered', n: 'Divide by forty eight children, and you get thirty. So both averages are right. They just answer different questions: out of two classes, or out of forty eight children.' } ] },
        { k: 'tip', more: true, h: 'Vaccinate a friend', p: 'Few doses, and you do not know who meets the most people? Pick anybody, ask for the name of a friend, and vaccinate **the friend**. At Harvard in 2010, a group of named friends got the flu about **two weeks earlier** than a group picked at random.',
          n: "And it's useful. You have a few doses of a vaccine, and no idea who meets the most people. So pick anybody, ask them to name a friend, and vaccinate the friend. At Harvard, named friends caught the flu about two weeks before people picked at random. Watch them, and you're warned in time." },
        { k: 'q', q: 'You walk through a hospital and ask everybody lying there **today** how many days they stay in all. You work out the average. What is wrong with it?', qn: 'You walk through a hospital, and ask everybody lying there today how many days they stay in all. Then you take the average. What is wrong with it?',
          fig: [{ t: 'line', x1: 590, y1: 420, x2: 930, y2: 420, col: 'dim', w: 2 }, T(760, 448, 'days', 'dim', 20), ...[[600, 320, 'gold'], [0, 0]].slice(0, 1).map(([x, w, c]) => ({ t: 'rect', x, y: 140, w, h: 26, col: c, fill: c })), { t: 'rect', x: 640, y: 180, w: 210, h: 26, col: 'gold', fill: 'gold' }, ...[[600, 226], [660, 226], [700, 256], [735, 286], [800, 256], [845, 226], [880, 316], [620, 316], [765, 346], [815, 316], [660, 376], [905, 376]].map(([x, y]) => ({ t: 'rect', x, y, w: 20, h: 18, col: 'blue', fill: 'blue' })), { t: 'line', x1: 745, y1: 120, x2: 745, y2: 420, col: 'rose', w: 3, dash: [8, 6] }, T(745, 104, 'today', 'rose', 21)],
          o: ['Nothing, you asked everybody', 'It comes out too short', 'It comes out too long', 'People do not know how long they stay'], c: 2, a: 'It comes out too long',
          w: ['Somebody who stays for weeks is there on almost any day you choose', 'Somebody with one night is hardly ever caught', 'You did ask everybody who was there **today**, and that is not everybody'],
          an: 'It comes out too long. Somebody who stays for weeks is there on almost any day you choose, and somebody with a single night is hardly ever caught. You asked everybody who was there today, and that is not everybody.' },
      ] },

      { t: 'The better hospital looks worse', sub: 'What is inside a total', s: [
        fx('Where would you go?', [
          'Two hospitals.',
          'In A, seventy five patients out of a hundred get well, and in B, eighty seven.',
          'So you go to B, of course.',
          'But look inside.',
          'Of the easy cases, ninety five in a hundred get well in A, and ninety in B.',
          'Of the hard ones, seventy in A, and only sixty in B.',
          'A is better for every kind of patient, and its total is worse.'],
          (g, q) => {
            const { t, at, on, C, say } = q, y0 = 436, H = 300, bar = (x, v, c, k, s, w) => { const e = on(k, .9); if (e <= 0) return; g.fillStyle = c; g.fillRect(x - w / 2, y0 - v / 100 * H * e, w, v / 100 * H * e); fade(g, e, () => { say(v + '%', x, y0 - v / 100 * H - 22, c, 31); say(s, x, y0 + 26, C.ink, 25); }); }; q.line(g, 60, y0, 900, y0, C.dim, 2);
            bar(150, 75, HOSP[0].c, 1, 'A', 92); bar(270, 87, HOSP[1].c, 1.6, 'B', 92); fade(g, on(.5), () => say('everybody', 210, 496, C.dim, 23)); fade(g, on(3), () => q.line(g, 365, 130, 365, 505, '#3f6157', 3)); bar(450, 95, HOSP[0].c, 4, 'A', 80); bar(555, 90, HOSP[1].c, 4.5, 'B', 80); fade(g, on(4), () => say('easy cases', 502, 496, C.dim, 23)); bar(720, 70, HOSP[0].c, 5, 'A', 80); bar(825, 60, HOSP[1].c, 5.5, 'B', 80); fade(g, on(5), () => say('hard cases', 772, 496, C.violet, 23));
            fade(g, on(2) * (1 - on(3)), () => say('B, of course?', 640, 290, C.gold, 34)); fade(g, on(6), () => { [[450, 95], [720, 70]].forEach(([x, v]) => { g.strokeStyle = C.gold; g.lineWidth = 5; g.strokeRect(x - 42, y0 - v / 100 * H - 2, 84, v / 100 * H + 2); }); g.strokeStyle = C.rose; g.lineWidth = 5; g.strokeRect(150 - 48, y0 - .75 * H - 2, 96, .75 * H + 2); });
          }),
        fx('A total is a mixture', [
          'How can that be?',
          "A hospital's total always lies somewhere between its two numbers.",
          'The more hard cases it takes, the nearer it slides to the hard end.',
          'A takes eighty hard cases in every hundred.',
          'B takes only ten.',
          "So you weren't comparing hospitals, you were comparing patients.",
          'Give both the same patients, and A is in front, whatever the mixture.'],
          (g, q) => {
            const { t, at, sec, on, C, say } = q, same = on(6, .8), wob = .5 - .42 * Math.cos((t - sec(6)) * 1.3); HOSP.forEach((h, i) => { const sh0 = at(3 + i) < 0 ? .5 + .42 * Math.sin(t * 1.1 + i) * (at(2) > 0 ? 1 : .25) : mix(.5, h.sh, on(3 + i, .9)), sh = mix(sh0, wob, same), v = sh * h.hard + (1 - sh) * h.easy, y = h.y; fade(g, on(.4 + .3 * i), () => { say(h.n, 66, y, h.c, 46); q.line(g, PX(h.hard), y, PX(h.easy), y, '#58776c', 9); q.dot(g, PX(h.hard), y, 12, C.violet); q.dot(g, PX(h.easy), y, 12, C.green); say('hard ' + h.hard + '%', PX(h.hard), y + 34, C.violet, 22); say('easy ' + h.easy + '%', PX(h.easy), y + 34, C.green, 22); const x = PX(v); fade(g, on(1), () => { shape(g, [[x, y - 14], [x - 15, y - 40], [x + 15, y - 40]], C.gold); say(Math.round(v) + '%', x, y - 58, C.gold2, 29); });
                fade(g, on(2), () => { const w = 300, X = 330; g.fillStyle = '#4d9a73'; g.fillRect(X, y + 60, w, 24); g.fillStyle = '#9a86dc'; g.fillRect(X, y + 60, w * sh, 24); say(Math.round(sh * 100) + ' hard in 100', X + w + 16, y + 73, C.violet, 22, 'left'); }); }); });
            fade(g, on(5) * (1 - same), () => say('different patients', 480, 505, C.rose, 27)); fade(g, same, () => say('same patients: A in front, always', 480, 505, C.lime, 27));
          }),
        { k: 'calc', h: 'Kidney stones, 1986', q: 'Two treatments, $350$ patients each. Small stones: A cured $81$ of $87$, B $234$ of $270$. Large stones: A $192$ of $263$, B $55$ of $80$. Which one do you want?', qn: 'These are real numbers, from nineteen eighty six. Two treatments for kidney stones, three hundred and fifty patients each. Which one do you want?',
          fig: [T(770, 126, 'A', 'lime', 26), T(880, 126, 'B', 'blue', 26), { t: 'line', x1: 590, y1: 150, x2: 930, y2: 150, col: 'dim', w: 2 }, T(636, 196, 'small', 'green', 22), T(636, 286, 'large', 'violet', 22), T(636, 376, 'all', 'ink', 22), T(770, 184, '$81/87$', 'dim', 19), T(880, 184, '$234/270$', 'dim', 19), T(770, 274, '$192/263$', 'dim', 19), T(880, 274, '$55/80$', 'dim', 19), T(770, 364, '$273/350$', 'dim', 19), T(880, 364, '$289/350$', 'dim', 19), S(T(770, 394, '$78\\%$', 'ink', 24), 0), S(T(880, 394, '$83\\%$', 'gold', 24), 0), S(T(770, 214, '$93\\%$', 'gold', 24), 1), S(T(880, 214, '$87\\%$', 'ink', 24), 1), S(T(770, 304, '$73\\%$', 'gold', 24), 1), S(T(880, 304, '$69\\%$', 'ink', 24), 1), S({ t: 'rect', x: 716, y: 256, w: 106, h: 66, col: 'violet' }, 2), S({ t: 'rect', x: 826, y: 166, w: 108, h: 66, col: 'green' }, 2)],
          steps: [
            { s: 'All together: A $78\\%$, B $83\\%$', why: '$273$ and $289$ out of $350$', n: 'Take everybody together, and B looks better: eighty three percent against seventy eight.' },
            { s: 'Small: A $93\\%$, B $87\\%$. Large: A $73\\%$, B $69\\%$', why: 'A is better in both rows', n: 'Now split them. Small stones: A is better. Large stones: A is better again.' },
            { s: 'A got $263$ large stones, B only $80$', why: 'the doctors kept A for the hard cases', n: 'So who got what? The doctors had kept A mostly for the large stones, and those are harder, whatever you do.' },
            { s: 'You have **one** kind of stone: take A', why: 'the size was there before the choice, so you split', n: "You're not an average. Your stone is small or it's large, and either way you want A. Splitting is right here, because the size was there before anybody chose a treatment." } ] },
        { k: 'q', q: 'In 1973 Berkeley took $44\\%$ of the men who applied, and $35\\%$ of the women. Yet in each department, women did about as well. Why?', qn: 'In nineteen seventy three, the university at Berkeley took forty four percent of the men who applied, and thirty five percent of the women. But department by department, women did about as well as men. What had happened?',
          fig: [{ t: 'chart', x: 620, y: 150, w: 270, h: 230, vals: [44, 35], labels: ['men', 'women'], cols: ['blue', 'gold'], max: 50, unit: '%', px: 20 }],
          o: ['Somebody added up wrongly', 'More women applied where few got in', 'The women had worse marks', 'Too few women applied'], c: 1, a: 'More women applied where few got in',
          w: ['The hidden thing is the department, as the size was with the stones', 'A department that turns nearly everybody away pulls down the total of whoever applies there', 'Every number was right. And fewer applicants would not push a percentage down'],
          an: 'More women had applied to departments where hardly anybody got in, man or woman. The department is the hidden thing here, like the size of the stones. Nobody had added up wrongly: both numbers were right.' },
      ] },

      { t: 'The swimming schools', sub: 'Out of what?', s: [
        { k: 'xq', ctx: 'School X has $150$ beginners and $50$ advanced swimmers, and school Y has $50$ and $150$. The chart shows how many pass.',
          ctxn: 'Two swimming schools, X and Y, have two hundred swimmers each. X has a hundred and fifty beginners and fifty advanced, and at Y it is the other way round. The chart shows how many pass their test.',
          fig: [{ t: 'chart', x: 620, y: 352, w: 300, h: 112, vals: [60, 50, 90, 80], labels: ['X', 'Y', 'X', 'Y'], cols: ['lime', 'blue', 'lime', 'blue'], max: 110, unit: '%', px: 18 }, T(695, 510, 'beginners', 'dim', 18), T(845, 510, 'advanced', 'dim', 18)],
          parts: [
            { q: 'Work out how many per cent pass at each school.', qn: 'Work out how many percent pass at each school.', m: 2, a: ['M1 X: $90+45 = 135$ of $200$. Y: $25+120 = 145$ of $200$', 'A1 X: $67.5\\%$. Y: $72.5\\%$'], an: 'At X, ninety beginners and forty five advanced pass: a hundred and thirty five of two hundred, or sixty seven point five percent. At Y it is a hundred and forty five, or seventy two point five.' },
            { q: 'You are a beginner. Which school? Why does the other look better?', qn: "You're a beginner. Which school do you choose, and why does the other one look better?", m: 3, a: ['B1 X: $60\\%$ of its beginners pass, and at Y only $50\\%$', 'B1 X is better with the advanced too', 'B1 Y has mostly advanced swimmers, who pass more often anywhere: that lifts its total'], an: 'X. Sixty percent of its beginners pass, against fifty. It is better with the advanced too. But most swimmers at Y are advanced, and they pass more often anywhere. That lifts the total of Y.' },
            { q: 'People in the pool say they come four times a week, on average. Why is that too high for all members?', qn: 'You ask the people in the pool how often they come, and get four times a week, on average. Why is that too high for all the members?', m: 2, a: ['B1 Whoever comes often is there more often when you ask', 'B1 Whoever hardly ever comes is almost never asked'], an: "Whoever comes often is likely to be there when you ask, and whoever comes twice a year isn't. It's the full bus again." } ] },
        { k: 'sum', p: ['Any two: $23$ people make $253$ pairs, and that is enough', 'A coincidence: count the times when nothing happened too', '"Usually beats" can go in a circle, so choose second', 'Whoever is everywhere gets counted everywhere', 'Before you compare two totals, ask who is inside'],
          n: "So, out of what? Out of two hundred and fifty three pairs, and not out of twenty two. Out of all the nights, and not just the spooky one. Out of the people on the bus, or out of the buses. And out of which patients? Nobody lied to you today, and not one number was wrong. And if somebody offers you four strange dice, be polite, and let them choose first." },
      ] },
    ],
  });
})();
