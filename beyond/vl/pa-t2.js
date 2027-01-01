// Paradoxes and Infinity, topic 2: True, false, and can it be done? One lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: what is true and what works lime, lies and dead ends rose, what we are asking about gold, dots and lines (graphs) blue.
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

  /* ---------- Königsberg: a north bank B, a south bank C, the island A in the middle, D in the east; seven bridges ---------- */
  const SPOT = { A: [232, 310], B: [232, 150], C: [232, 470], D: [530, 310] };
  const BR = [['A', 'B', 176, 190, 176, 262], ['A', 'B', 288, 190, 288, 262], ['A', 'C', 176, 430, 176, 358], ['A', 'C', 288, 430, 288, 358], ['A', 'D', 340, 310, 436, 310], ['B', 'D', 530, 190, 530, 254], ['C', 'D', 530, 430, 530, 366]];
  // the walk: which bridge, then where it ends; six of the seven, and then stuck
  const WALK = [[0, 'B'], [1, 'A'], [2, 'C'], [3, 'A'], [4, 'D'], [5, 'B']], PTS = (() => { let P = [[...SPOT.A, -1]], at = 'A'; WALK.forEach(([i, to]) => { const [a, , x1, y1, x2, y2] = BR[i], flip = Math.hypot(SPOT[at][0] - x1, SPOT[at][1] - y1) > Math.hypot(SPOT[at][0] - x2, SPOT[at][1] - y2), e = flip ? [[x2, y2], [x1, y1]] : [[x1, y1], [x2, y2]]; if (i === 5) { P.push([530, 254, -1], [530, 190, i], [530, 150, -1]); } else P.push([...e[0], -1], [...e[1], i], [...SPOT[to], -1]); at = to; }); return P; })();
  const LEN = (() => { let L = [0]; for (let i = 1; i < PTS.length; i++) L.push(L[i - 1] + Math.hypot(PTS[i][0] - PTS[i - 1][0], PTS[i][1] - PTS[i - 1][1])); return L; })();
  const walker = k => { const d = LEN[LEN.length - 1] * cl(k); let i = 1; while (i < PTS.length - 1 && LEN[i] < d) i++; const f = (d - LEN[i - 1]) / (LEN[i] - LEN[i - 1] || 1); return { x: mix(PTS[i - 1][0], PTS[i][0], f), y: mix(PTS[i - 1][1], PTS[i][1], f), used: j => { const n = PTS.findIndex(p => p[2] === j); return n > 0 ? cl((d - LEN[n - 1]) / (LEN[n] - LEN[n - 1])) : 0; } }; };
  const town = (g, C, used) => {
    card(g, 60, 108, 600, 404, 18, '#163d55'); g.save(); card(g, 60, 108, 600, 404, 18); g.clip();
    g.strokeStyle = 'rgba(140,200,255,.25)'; g.lineWidth = 2; [[90, 222], [355, 222], [355, 245], [90, 400], [355, 400], [350, 378]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 7, x + 28, y); g.quadraticCurveTo(x + 42, y + 7, x + 56, y); g.stroke(); });
    const L = '#3f6b4b', E = '#7fa877'; shape(g, [[50, 100], [670, 100], [670, 190], [50, 190]], L, E, 3); shape(g, [[50, 430], [670, 430], [670, 520], [50, 520]], L, E, 3);
    g.beginPath(); g.ellipse(232, 310, 112, 52, 0, 0, TAU); g.fillStyle = L; g.fill(); g.strokeStyle = E; g.lineWidth = 3; g.stroke(); g.beginPath(); g.moveTo(680, 254); g.lineTo(480, 254); g.quadraticCurveTo(434, 258, 434, 310); g.quadraticCurveTo(434, 362, 480, 366); g.lineTo(680, 366); g.closePath(); g.fill(); g.stroke();
    [[92, 128], [392, 128], [436, 150], [610, 132], [96, 476], [390, 486], [436, 460], [610, 480], [608, 290], [636, 330]].forEach(([x, y], i) => { g.fillStyle = i % 2 ? '#e6d9b8' : '#d9c7a0'; g.fillRect(x - 11, y - 4, 22, 17); shape(g, [[x - 15, y - 4], [x, y - 17], [x + 15, y - 4]], '#b4553f'); });
    BR.forEach(([, , x1, y1, x2, y2], i) => { const u = used ? used(i) : 0, v = Math.abs(x2 - x1) < 1, c = u > .98 ? '#5b3a34' : '#c99a5b'; g.save(); g.globalAlpha *= u > .98 ? .75 : 1; g.fillStyle = c; if (v) { const a = Math.min(y1, y2) - 7, b = Math.max(y1, y2) + 7; g.fillRect(x1 - 13, a, 26, b - a); g.strokeStyle = '#6b4a2c'; g.lineWidth = 2; for (let y = a + 8; y < b; y += 10) { g.beginPath(); g.moveTo(x1 - 13, y); g.lineTo(x1 + 13, y); g.stroke(); } } else { g.fillRect(x1 - 7, y1 - 13, x2 - x1 + 14, 26); g.strokeStyle = '#6b4a2c'; g.lineWidth = 2; for (let x = x1; x < x2 + 6; x += 10) { g.beginPath(); g.moveTo(x, y1 - 13); g.lineTo(x, y1 + 13); g.stroke(); } } g.restore(); });
    g.restore();
  };
  // the same town as dots and lines; k moves the two lines of the east into an easy curve; num: how many at each
  const MID = [[176, 226], [288, 226], [176, 394], [288, 394], [388, 310], [530, 222], [530, 398]], SOFT = [[172, 230], [292, 230], [172, 390], [292, 390], [381, 310], [420, 198], [420, 422]];
  const net = (q, g, k, o) => { o = o || {}; BR.forEach(([a, b], i) => { const e = o.e ? o.e(i) : 1; if (e <= 0) return; const p = SPOT[a], r = SPOT[b], m = [mix(MID[i][0], SOFT[i][0], k), mix(MID[i][1], SOFT[i][1], k)], c = [2 * m[0] - (p[0] + r[0]) / 2, 2 * m[1] - (p[1] + r[1]) / 2], P = []; for (let j = 0; j <= 30; j++) { const s = j / 30; P.push([(1 - s) * (1 - s) * p[0] + 2 * s * (1 - s) * c[0] + s * s * r[0], (1 - s) * (1 - s) * p[1] + 2 * s * (1 - s) * c[1] + s * s * r[1]]); } q.K.poly(g, P, e, q.C.blue, 5); }); Object.entries(SPOT).forEach(([n, [x, y]], i) => { const e = o.v ? o.v(i) : 1; if (e <= 0) return; fade(g, e, () => { const m = o.num ? o.num(i) : 0; q.dot(g, x, y, 15 + 12 * m, m > .5 ? q.C.rose : q.C.gold); if (m > .5) q.say(String([5, 3, 3, 3][i]), x, y + 1, DARK, 27); }); }); };

  /* ---------- a made-up map of 17 countries: outlines, middles, neighbours and a colouring with four colours (worked out beforehand) ---------- */
  const MAP = {"p":[[[518,512],[516,512],[480,514],[443,512],[406,508],[368,502],[330,494],[327,493],[341,411],[368,383],[447,373],[515,441]],[[658,376],[603,351],[585,317],[603,235],[633,211],[717,245],[738,320]],[[448,226],[500,193],[603,235],[585,317],[483,306]],[[680,475],[653,484],[620,494],[586,502],[551,508],[518,512],[515,441],[603,351],[658,376]],[[123,421],[115,416],[98,404],[84,390],[75,376],[69,360],[66,343],[66,326],[68,308],[72,290],[78,273],[85,256],[94,240],[105,226],[118,212],[127,205],[234,277],[230,333]],[[230,333],[234,277],[296,241],[356,257],[368,383],[341,411]],[[381,111],[402,108],[441,104],[480,102],[518,104],[520,104],[500,193],[448,226],[420,220]],[[738,320],[717,245],[778,180],[795,188],[819,200],[842,212],[864,226],[880,238],[781,333]],[[280,135],[290,132],[326,122],[363,114],[381,111],[420,220],[356,257],[296,241]],[[928,308],[929,326],[925,343],[916,360],[902,376],[884,390],[862,404],[838,416],[833,418],[781,333],[880,238],[883,240],[900,256],[913,273],[923,290]],[[327,493],[292,484],[256,473],[222,462],[190,451],[161,440],[136,428],[123,421],[230,333],[341,411]],[[833,418],[810,428],[781,440],[750,451],[718,462],[686,473],[680,475],[658,376],[738,320],[781,333]],[[520,104],[555,108],[590,114],[624,122],[639,127],[633,211],[603,235],[500,193]],[[127,205],[133,200],[151,188],[173,176],[197,165],[225,154],[256,143],[280,135],[296,241],[234,277]],[[717,245],[633,211],[639,127],[656,132],[686,143],[715,154],[743,165],[769,176],[778,180]],[[515,441],[447,373],[483,306],[585,317],[603,351]],[[448,226],[483,306],[447,373],[368,383],[356,257],[420,220]]],"c":[[424,450],[657,294],[528,258],[596,439],[142,312],[306,319],[452,155],[788,255],[347,185],[862,330],[246,417],[737,397],[573,166],[227,207],[694,187],[522,362],[415,303]],"e":[[0,3],[0,5],[0,10],[0,15],[0,16],[1,2],[1,3],[1,7],[1,11],[1,12],[1,14],[1,15],[2,6],[2,12],[2,15],[2,16],[3,11],[3,15],[4,5],[4,10],[4,13],[5,8],[5,10],[5,13],[5,16],[6,8],[6,12],[6,16],[7,9],[7,11],[7,14],[8,13],[8,16],[9,11],[12,14],[15,16]],"k":[0,1,2,2,0,2,3,3,0,1,3,0,0,1,2,3,1]}, FILL = ['#b5913f', '#4a83ae', '#b0644d', '#549269'];
  const ORDER = MAP.c.map((c, i) => [c[0] + c[1] * .2, i]).sort((a, b) => a[0] - b[0]).map(x => x[1]), RANK = ORDER.reduce((a, c, i) => (a[c] = i, a), []);
  const map = (g, x, y, s, k, a) => at2(g, x, y, s, () => MAP.p.forEach((p, i) => { const e = ease(k(RANK[i])); shape(g, p, '#1c4238'); fade(g, e * (a == null ? 1 : a), () => shape(g, p, FILL[MAP.k[i]])); shape(g, p, null, '#0c211b', 4); }));

  /* ---------- hailstones ---------- */
  const hail = n => { const L = [n]; while (n !== 1) { n = n % 2 ? 3 * n + 1 : n / 2; L.push(n); } return L; }, H27 = hail(27), H28 = hail(28), H6 = hail(6);
  const curve = (q, g, L, k, B, c, w) => { const f = k * (L.length - 1), P = []; for (let i = 0; i <= Math.floor(f); i++) P.push([B.X(i), B.Y(L[i])]); const i = Math.floor(f), v = i + 1 < L.length ? mix(L[i], L[i + 1], f - i) : L[i]; P.push([B.X(f), B.Y(v)]); q.K.poly(g, P, 1, c, w || 3); q.dot(g, B.X(f), B.Y(v), 7, q.C.gold2); return L[Math.round(f)]; };
  const comma = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  const prime = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return n > 1; };

  BVL.add('pa-t2', {
    title: 'True, false, and can it be done?', challenge: true,
    intro: 'Three questions a child can understand. One fell to a single good idea, one took 124 years and a computer, and one nobody on Earth can answer. On the way: an island of liars, and a sentence that is neither true nor false.',
    chapters: [
      { t: 'Three easy questions', sub: 'One of them is still unsolved', s: [
        fx('Which one has nobody solved?', [
          'Three questions a child can understand.',
          'Can you walk over all seven bridges of this town, each exactly once?',
          'If a number is even, halve it, and if it is odd, triple it and add one: do you always end up at one?',
          'And can you colour every map with four colours, so that no neighbours match?',
          'One of these fell to a single good idea.',
          'One took a hundred and twenty four years, and a computer.',
          'And one, nobody on Earth can answer.',
          'Which is which?'],
          (g, q) => {
            const { t, at, on, C, say } = q, box = (i, k) => { const e = on(k, .6); fade(g, e, () => card(g, 42 + 300 * i, 112 + 14 * (1 - e), 276, 270, 18, '#0d241d', on(7) > .5 ? C.gold : '#3f6157', 2.4)); return e; };
            fade(g, box(0, 1), () => at2(g, 27, 116, .425, () => { const w = walker((at(1.3) / 5.5) % 1.25); town(g, C, at(1.3) > 0 ? w.used : null); if (at(1.3) > 0) q.dot(g, w.x, w.y, 17, C.gold2); }));
            fade(g, box(1, 2), () => { const k = cl(at(2.3) / 4.2) * 8, n = Math.floor(k); H6.forEach((v, i) => { if (i > n) return; const x = 362 + i * 29, h = v * 11.5 * ease(i < n ? 1 : (k - n) * 3 + (n === 8 ? 1 : 0)); g.fillStyle = v === 1 ? C.lime : v % 2 ? C.rose : C.blue; g.fillRect(x - 10, 346 - h, 20, h); say(String(v), x, 364, C.ink, 18); }); });
            fade(g, box(2, 3), () => { const k = cl(at(3.2) / 4); map(g, 638, 156, .295, i => cl(k * 20 - i)); });
            [['7 bridges, once each', 1], ['always down to 1?', 2], ['4 colours, any map?', 3]].forEach(([s, k], i) => fade(g, on(k + .2), () => say(s, 180 + 300 * i, 404, C.gold2, 23, 'center', 276)));
            fade(g, on(7), () => { [0, 1, 2].forEach(i => [0, 1, 2].forEach(j => q.line(g, 180 + 300 * i, 420, [215, 490, 775][j], 462, 'rgba(232,189,98,.55)', 2, [5, 6]))); });
            [['one good idea', 4, C.lime], ['124 years and a computer', 5, C.blue], ['nobody knows', 6, C.rose]].forEach(([s, k, c], i) => fade(g, on(k), () => { const w = [200, 290, 200][i], x = [215, 490, 775][i]; card(g, x - w / 2, 464, w, 46, 23, '#12302a', c, 2.4); say(s, x, 488, c, 22, 'center', w - 26); }));
          }),
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Use nonsense as a tool, and catch a liar with it', 'See at a glance whether a walk or a drawing can be done', 'Say when one example is enough, and when a billion are not', 'Spot a sentence that is neither true nor false'],
          n: "What's hard here is the word all. You can try a thousand walks, or a billion numbers, and still not know. So how does anybody ever know for certain?" },
      ] },

      { t: 'An island of liars', sub: 'Suppose it, and look for nonsense', s: [
        fx('A useless question', [
          "Let's warm up on an island.",
          'Some people there always tell the truth, and the others always lie.',
          "You can't see which is which.",
          'So you ask: are you a liar?',
          "The honest one says no, because it's true.",
          "The liar says no, because it isn't.",
          "Well done, you've learned nothing."],
          (g, q) => {
            const { t, at, on, C, say, man } = q, hide = q.win(2, 3.9), know = at(1) > 0;
            fade(g, on(0), () => { g.fillStyle = '#163d55'; g.fillRect(40, 400, 880, 112); g.beginPath(); g.ellipse(480, 430, 400, 62, 0, PI, TAU); g.fillStyle = '#b79a62'; g.fill(); g.fillStyle = '#3f6b4b'; g.beginPath(); g.ellipse(480, 424, 350, 44, 0, PI, TAU); g.fill(); [[300, 1], [675, -1]].forEach(([x, d]) => at2(g, x - d * 110, 398, 1, () => { g.strokeStyle = '#7a5a36'; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(d * 6, -60, -d * 8, -112); g.stroke(); g.strokeStyle = '#4f8f5f'; g.lineWidth = 9; for (let i = 0; i < 5; i++) { const a = PI * (1.02 + .24 * i) + .04 * Math.sin(t + i); g.beginPath(); g.moveTo(-d * 8, -112); g.quadraticCurveTo(-d * 8 + 34 * Math.cos(a), -112 + 34 * Math.sin(a) - 12, -d * 8 + 62 * Math.cos(a), -112 + 62 * Math.sin(a) + 12); g.stroke(); } }));
              g.strokeStyle = 'rgba(140,200,255,.35)'; g.lineWidth = 2.5; [0, 1, 2].forEach(r => { g.beginPath(); for (let x = 40; x <= 920; x += 10) { const y = 452 + 20 * r + 4 * Math.sin(x * .03 + t * 1.3 + r); x === 40 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }); });
            [[360, C.lime, 'always true'], [600, C.rose, 'always false']].forEach(([x, c, s], i) => { const k = on(.3 + .3 * i); fade(g, k, () => man(x, 318, 1.25, know && hide < .5 ? c : '#8b9c94', { face: i ? 'flat' : 'happy', hair: i ? '#5a3a22' : '#2e2420' })); fade(g, on(1 + .45 * i) * (1 - hide), () => say(s, x, 458, know ? '#f0f4e8' : C.dim, 21)); });
            fade(g, hide, () => [360, 600].forEach(x => say('?', x, 240, C.gold, 44)));
            fade(g, on(3, .4) * (1 - on(5.9, .4)), () => say('"Are you a liar?"', 480, 128, C.gold2, 30));
            [[4, 360], [5, 600]].forEach(([k, x]) => fade(g, on(k, .4), () => bubble(q, g, x - 60, 168, 120, 62, 'No.', 29, x)));
            fade(g, on(6), () => say('the same answer from both', 480, 128, C.rose, 28));
          }),
        fx('Four cases, and one survives', [
          'Now you meet Ana and Ben.',
          "Ana says: we're both liars.",
          'There are four possible cases.',
          'Suppose Ana is honest.',
          "Then what she says is true, and she's a liar.",
          "That's nonsense, so both of those cases go.",
          'So Ana lies.',
          "If Ben were a liar too, her sentence would be true, and liars don't say true things.",
          'One case is left: Ana is a liar, and Ben is honest.'],
          (g, q) => {
            const { t, at, on, C, say, man } = q;
            fade(g, on(0), () => { man(120, 330, 1.2, C.gold); say('Ana', 120, 428, C.ink, 24); man(250, 330, 1.2, C.gold, { hair: '#7a4a2a' }); say('Ben', 250, 428, C.ink, 24); });
            fade(g, on(1, .4), () => bubble(q, g, 52, 172, 268, 72, '"We are both liars."', 25, 122));
            const cs = [[0, 0], [0, 1], [1, 0], [1, 1]];   // 1: a liar
            cs.forEach(([a, b], i) => { const x = 400 + 262 * (i % 2), y = 122 + 196 * Math.floor(i / 2), dead = a === 0 ? on(5 + .2 * i) : b === 1 ? on(7.6) : 0, hot = a === 0 ? q.win(3, 5) : 0, win = i === 2 ? on(8) : 0; fade(g, on(2 + .18 * i), () => { fade(g, 1 - .72 * dead, () => { card(g, x, y, 244, 176, 16, '#0d241d', win > .5 ? C.lime : hot > .3 ? C.gold : '#3f6157', 2.4 + 2 * win); man(x + 70, y + 62, .85, a ? C.rose : C.lime); man(x + 174, y + 62, .85, b ? C.rose : C.lime, { hair: '#7a4a2a' }); say(a ? 'liar' : 'honest', x + 70, y + 144, a ? C.rose : C.lime, 21, 'center', 92); say(b ? 'liar' : 'honest', x + 174, y + 144, b ? C.rose : C.lime, 21, 'center', 92); }); if (dead) cross(q, g, x + 122, y + 82, 42, dead); }); });
            fade(g, q.win(4, 6), () => say('honest, so a liar?', 190, 480, C.rose, 24)); fade(g, q.win(7, 8), () => say('a liar telling the truth?', 190, 480, C.rose, 24)); fade(g, on(8), () => say('solved', 185, 480, C.lime, 27));
          }),
        { k: 'def', term: 'Proof by contradiction', text: 'You suppose something and follow it. If it leads to nonsense, it was false, so its opposite is true.', n: "This is called proof by contradiction. You suppose something, follow it, and run into nonsense. So what you supposed was false. You didn't have to know Ana. Her sentence was enough." },
        { k: 'q', q: 'Next day, two others. Cem says: "**At least one** of us two is a liar." Dana says nothing. What are they?', qn: 'Next day you meet Cem and Dana. Cem says: at least one of us two is a liar. Dana says nothing. What are they?',
          fig: [{ t: 'person', x: 680, y: 330, s: 1.3, col: 'gold', s1: 'Cem' }, { t: 'person', x: 840, y: 330, s: 1.3, col: 'gold', s1: 'Dana', hair: '#7a4a2a' }, { t: 'say', x: 606, y: 140, w: 250, h: 112, s: 'At least one of us two is a liar.', px: 23 }],
          o: ['Both are honest', 'Both are liars', 'Cem is honest, Dana is a liar', 'Cem is a liar, Dana is honest'], c: 2, a: 'Cem is honest, Dana is a liar',
          w: ['Suppose Cem lies. Then there is **no** liar among them, but he would be one: nonsense', 'So he is honest, and what he says is true: one of them lies, and it is not him', 'Both liars? Then his sentence would be true, out of the mouth of a liar'],
          an: "Cem is honest, and Dana is the liar. Suppose he lied. Then there'd be no liar at all, and yet he'd be one. So he's honest, and the liar must be Dana. " },
        { k: 'calc', h: 'The fork in the road', q: 'The road forks. One way leads to the harbour. An islander stands there, and you cannot tell which kind. You may ask **one** question, and get yes or no. What do you ask?',
          qn: "The road forks, and one way leads to the harbour. An islander stands there, of a kind you can't tell. You get one question, yes or no. What do you ask?",
          fig: [{ t: 'path', pts: [[700, 250], [700, 200], [640, 130]], col: '#b79a62', w: 20 }, { t: 'path', pts: [[700, 200], [760, 130]], col: '#b79a62', w: 20 }, { t: 'person', x: 800, y: 206, s: .8, col: 'gold' }, T(590, 138, 'left', 'dim', 20), T(806, 130, 'right', 'dim', 20),
            S(T(715, 300, 'it is left', 'dim', 19), 0), S(T(850, 300, 'it is right', 'dim', 19), 0), S({ t: 'line', x1: 580, y1: 320, x2: 920, y2: 320, col: 'dim', w: 1.6 }, 0), S(T(610, 362, 'honest', 'lime', 22), 0), S(T(610, 420, 'liar', 'rose', 22), 0),
            S(T(715, 362, 'yes', 'dim', 24), 0), S(T(850, 362, 'no', 'dim', 24), 0), S(T(715, 420, 'no', 'dim', 24), 0), S(T(850, 420, 'yes', 'dim', 24), 0)],
          steps: [
            { s: '"Is it left?" The honest one and the liar say opposite things', why: 'so the answer depends on who it is', n: 'Ask straight out, is it left, and the two kinds say opposite things. So the answer depends on who it is, and you don\'t know that.' },
            { s: 'Ask: "**If I asked you** whether it is left, would you say yes?"', why: 'ask about the answer', n: "So ask about the answer. If I asked you whether it's left, would you say yes?" },
            { s: 'It is left. Honest: **yes**. He would say yes, and he tells you so', why: 'nothing new here', n: "Say it is left. The honest one would say yes, and he tells you so." },
            { s: 'Liar: he would say no, and he lies about that: **yes**', why: 'two lies cancel, like two minus signs', n: "The liar would say no. But now he has to lie about that too, so he says yes. Two lies cancel, like two minus signs." },
            { s: 'Yes means left, no means right, **whoever it is**', why: 'if it is right, both say no, by the same steps', n: "If it's on the right, both say no. So you get to the harbour, and you still don't know who you were talking to." } ] },
      ] },

      { t: 'Seven bridges', sub: 'One reason instead of a thousand tries', s: [
        fx('A Sunday walk', [
          'Now the first of our three questions.',
          'This is Königsberg, in seventeen thirty six: a river, two islands and seven bridges.',
          'On Sundays people tried to cross every bridge exactly once.',
          'So try it: over, and back, and over again, and back.',
          'Across to the other island, and up to the north.',
          "And now you're stuck, because the last bridge is down there.",
          'So was that a bad walk, or is there no good one?'],
          (g, q) => {
            const { t, at, sec, on, C, say } = q, a = sec(3.25), m = sec(4), b = sec(5), k = t < m ? .57 * cl((t - a) / (m - a)) : .57 + .43 * cl((t - m) / (b - m)), w = walker(k), n = WALK.filter(([i]) => w.used(i) > .98).length;
            fade(g, on(.5), () => { town(g, C, w.used); if (at(1) > 0) fade(g, q.win(1.4, 3), () => BR.forEach(([, , x1, y1, x2, y2], i) => fade(g, ease(at(1.5 + .05 * i) / .3), () => { q.dot(g, (x1 + x2) / 2, (y1 + y2) / 2, 14, C.gold2); say(String(i + 1), (x1 + x2) / 2, (y1 + y2) / 2 + 1, DARK, 19); }))); });
            fade(g, on(2.6), () => { g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(w.x, w.y + 5, 14, 6, 0, 0, TAU); g.fill(); const y = w.y - 18 - 3 * Math.abs(Math.sin(t * 7)) * (k > 0 && k < 1); g.fillStyle = C.gold2; card(g, w.x - 9, y, 18, 23, 8, C.gold2, DARK, 1.5); q.dot(g, w.x, y - 8, 10, '#e6bd98'); });
            fade(g, on(5), () => { const s = 24 + 5 * Math.sin(t * 4); g.strokeStyle = C.rose; g.lineWidth = 5; g.beginPath(); g.ellipse(530, 398, s + 6, s + 22, 0, 0, TAU); g.stroke(); });
            fade(g, on(2.6), () => { say('crossed', 800, 190, C.dim, 24); say(String(n), 800, 262, n === 6 ? C.rose : C.gold, 84); say('of 7', 800, 330, C.dim, 24); }); fade(g, on(5), () => say('stuck', 800, 400, C.rose, 32)); fade(g, on(6), () => say('no good walk?', 800, 455, C.gold, 27));
          }),
        fx('Throw away what does not matter', [
          "Leonhard Euler, in another city, didn't try a single walk.",
          'He asked what matters.',
          'How long a bridge is, or how wide the river is: none of that changes anything.',
          "All that counts is what's joined to what.",
          'So each piece of land becomes a dot, and each bridge becomes a line.',
          "That's all that's left of the town, and it's called a graph."],
          (g, q) => {
            const { on, at, C, say } = q, gone = on(4.9, 1.6); fade(g, (1 - gone) * (1 - .45 * on(3)), () => town(g, C)); net(q, g, gone, { e: i => cl(at(4.45 + .06 * i) / .7), v: i => on(4 + .08 * i, .4) });
            [['length of a bridge', 2], ['width of the river', 2.5]].forEach(([s, k], i) => fade(g, on(k), () => { say(s, 800, 170 + 60 * i, C.dim, 24); q.line(g, 672, 170 + 60 * i, 672 + 256 * on(k + .3), 170 + 60 * i, C.rose, 3); })); fade(g, on(3), () => say('what is joined to what', 795, 300, C.lime, 23)); fade(g, on(4), () => { q.dot(g, 715, 380, 13, C.gold); say('a piece of land', 740, 381, C.ink, 23, 'left'); }); fade(g, on(4.5), () => { q.line(g, 702, 430, 728, 430, C.blue, 5); say('a bridge', 740, 431, C.ink, 23, 'left'); });
          }),
        fx('In and out', [
          'Look at one dot on your walk.',
          'You come in by one bridge, and you go out by another.',
          "Come back later, and that's two more.",
          'So a place you only pass through uses up its bridges in pairs, and needs an even number.',
          'Only the start and the end may be odd.',
          'Now count.',
          'Five, three, three and three.',
          'All four are odd, and only two are allowed.',
          'So no such walk exists, and nobody ever has to try again.'],
          (g, q) => {
            const { t, at, sec, on, C, say } = q, X = 770, Y = 290, R = 148, ray = a => [X + R * Math.cos(a), Y + R * Math.sin(a)], PR = [[2.75, -.35], [-2.2, 1.15]];
            net(q, g, 1, { num: i => on(6 + .22 * i, .3), v: i => .999 - .0 * i });
            fade(g, on(0), () => { PR.forEach((p, j) => { const k = on(1 + j), c = j ? C.violet : C.lime; if (k <= 0) return; p.forEach((a, i) => { const [x, y] = ray(a), f = i ? cl(at(1.55 + j) / .6) : cl(at(1.05 + j) / .6); if (f > 0) q.line(g, i ? X : x, i ? Y : y, i ? mix(X, x, f) : mix(x, X, f), i ? mix(Y, y, f) : mix(y, Y, f), c, 6); fade(g, f, () => say(i ? 'out' : 'in', X + (R + 24) * Math.cos(a), Y + (R + 22) * Math.sin(a), c, 23)); }); const u = ((at(1.1 + j) / 1.7)) , z = u < 1 ? u : at(3) > 0 ? ((t - sec(3)) / 2.4 + j * .5) % 1 : 1; if (at(1.1 + j) > 0 && z < 1) { const a = p[z < .5 ? 0 : 1], r = Math.abs(1 - 2 * z); q.dot(g, X + R * r * Math.cos(a), Y + R * r * Math.sin(a), 11, C.gold2); } }); q.dot(g, X, Y, 22, C.gold); });
            fade(g, on(3.5), () => say('2, 4, 6 … always even', X, 482, C.gold2, 25, 'center', 300)); fade(g, on(7), () => say('4 odd, at most 2 allowed', 450, 508, C.rose, 26, 'center', 330));
          }),
        { k: 'tip', warn: true, h: 'Count at each place', wrong: 'Seven is odd, so the walk cannot be done.', strikeAt: 1, p: 'Three bridges in a row: also odd, and easy. What counts is how many ways meet at **each place**. None odd: you end where you began. Two odd: you walk from one to the other. More than two: impossible.',
          n: "A tempting reason: seven is odd, so it can't be done. But three bridges in a row are odd too, and you just walk across. Count at each place. None odd, and you end where you began. Two, and you walk from one to the other." },
        { k: 'calc', h: 'The house with a cross', q: 'Draw this house without lifting the pen, and without drawing any line twice. Can it be done? Where do you start?', qn: 'Can you draw this house without lifting the pen, and without drawing any line twice? And where do you start?',
          fig: (() => { const P = [[640, 430], [860, 430], [860, 250], [640, 250], [750, 140]], L = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3], [3, 4], [4, 2]], NUM = [[3, -28, 22], [3, 28, 22], [4, 30, -4], [4, -30, -4], [2, 0, -28]]; return [...L.map(([a, b]) => ({ t: 'line', x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], col: 'dim', w: 3 })), ...P.map(p => ({ t: 'circle', x: p[0], y: p[1], r: 7, col: 'gold', fill: 'gold' })), ...NUM.map(([n, dx, dy], i) => S(T(P[i][0] + dx, P[i][1] + dy, '$' + n + '$', i < 2 ? 'rose' : 'lime', 28), i < 2 ? 1 : 0)), S(T(640, 478, 'start', 'gold', 22), 2), S(T(860, 478, 'end', 'gold', 22), 2), S({ t: 'path', pts: [0, 1, 2, 3, 0, 2, 4, 3, 1].map(i => P[i]), col: 'gold2', w: 7, dur: 8 }, 3)]; })(),
          steps: [
            { s: 'Roof $2$, upper corners $4$ and $4$: all even', why: 'where the diagonals cross, four ways meet: even too', n: 'Count the lines at each corner. The roof has two, and the upper corners four each. All even.' },
            { s: 'Lower corners: $3$ and $3$', why: 'two sides and a diagonal', n: 'The lower corners have three each, so those are odd.' },
            { s: 'Two odd places: it can be done, from one **to the other**', why: 'start at the roof and you will get stuck', n: 'Two are allowed, if you start at one and end at the other. Start at the roof, and you get stuck.' },
            { s: 'Round the square, up the diagonal, over the roof, down the other', why: 'all eight lines, once each', n: "So: round the square, up the diagonal, over the roof, and down the other diagonal. Without the roof, all four corners have three, and it can't be done. You can win a bet with that." } ] },
        { k: 'q', q: 'The people of Königsberg build an eighth bridge, between two of the four places. What happens to the walk?', qn: 'Suppose the town builds an eighth bridge, between any two places. What happens to the walk?',
          fig: [...[[690, 290, 690, 170], [690, 290, 690, 410], [690, 290, 860, 290], [690, 170, 860, 290], [690, 410, 860, 290]].map(([x1, y1, x2, y2]) => ({ t: 'line', x1, y1, x2, y2, col: 'blue', w: 4 })), { t: 'path', pts: [[690, 290], [660, 260], [650, 230], [660, 200], [690, 170]], col: 'blue', w: 4 }, { t: 'path', pts: [[690, 290], [660, 320], [650, 350], [660, 380], [690, 410]], col: 'blue', w: 4 }, ...[[690, 290, '5'], [690, 170, '3'], [690, 410, '3'], [860, 290, '3']].flatMap(([x, y, s]) => [{ t: 'circle', x, y, r: 21, col: 'rose', fill: '#5a2c22' }, T(x, y, '$' + s + '$', 'ink', 25)])],
          o: ['Still impossible', 'Possible, and you end where you began', 'Possible, but you end somewhere else', 'It depends on which two places'], c: 2, a: 'Possible, but you end somewhere else',
          w: ['The new bridge adds one at each of its two ends: those two become even', 'Two odd places are left, whichever two you chose', 'You start at one of these and end at the other. To get home again, all four would have to be even'],
          an: "It's possible, but you end somewhere else. The new bridge adds one at each end, so two places turn even, and two stay odd. To finish at home, you'd need all four even." },
      ] },

      { t: 'Four colours', sub: 'When all means all', s: [
        fx('Three are too few', [
          'The next question: colouring maps.',
          'Countries that share a piece of border need different colours.',
          "If only their corners touch, that doesn't count.",
          'Three colours are too few, and one example is enough to prove it.',
          'Luxembourg has three neighbours, and they all touch each other.',
          'Three colours are gone, and Luxembourg needs a fourth.'],
          (g, q) => {
            const { at, on, C, say } = q, X = 690, Y = 310, R = 185, r = 72, sec = (a0, a1, f, k) => { if (k <= 0) return; fade(g, k, () => { g.beginPath(); g.arc(X, Y, R, a0, a1); g.arc(X, Y, r, a1, a0, true); g.closePath(); g.fillStyle = f; g.fill(); g.strokeStyle = '#0c211b'; g.lineWidth = 6; g.stroke(); }); };
            const d = PI / 180, pair = (x, y, two, ok, k, s) => fade(g, k, () => { const a = 74; if (!two) { g.fillStyle = FILL[0]; g.fillRect(x, y, a, a); g.fillStyle = ok ? FILL[1] : FILL[0]; g.fillRect(x + a, y, a, a); g.strokeStyle = '#0c211b'; g.lineWidth = 4; g.strokeRect(x, y, a, a); g.strokeRect(x + a, y, a, a); } else { g.fillStyle = FILL[0]; g.fillRect(x, y, a, a); g.fillRect(x + a, y + a, a, a); g.fillStyle = '#1c4238'; g.fillRect(x + a, y, a, a); g.fillRect(x, y + a, a, a); g.strokeStyle = '#0c211b'; g.lineWidth = 4; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j]) => g.strokeRect(x + a * i, y + a * j, a, a)); } say(s, x + a, y + (two ? 2 * a : a) + 24, C.ink, 21); });
            pair(110, 130, 0, at(1.55) > 0, on(1), at(1.55) > 0 ? 'neighbours: different' : 'neighbours: not allowed'); pair(110, 300, 1, 1, on(2), 'only a corner: allowed');
            const k4 = on(3.4); sec(150 * d, 272 * d, at(4.4) > 0 ? FILL[0] : '#1c4238', k4); sec(272 * d, 395 * d, at(4.6) > 0 ? FILL[1] : '#1c4238', k4); sec(35 * d, 150 * d, at(4.8) > 0 ? FILL[3] : '#1c4238', k4); fade(g, k4, () => { q.dot(g, X, Y, r - 2, at(5.3) > 0 ? FILL[2] : '#1c4238'); if (at(5.3) < 0) say('?', X, Y + 2, C.gold2, 46); });
            fade(g, on(4), () => { say('Belgium', X - 112, Y - 62, '#fff', 22, 'center', 92); say('Germany', X + 118, Y - 52, '#fff', 22, 'center', 96); say('France', X - 6, Y + 124, '#fff', 22); }); fade(g, on(5.5), () => say('Luxembourg', X, Y + 2, '#fff', 20, 'center', 130));
          }),
        fx('Four always? One map will not tell you', [
          'But are four always enough?',
          "Here's a bigger map, and it works.",
          'Nice, and it proves nothing about the next one.',
          'There are endlessly many maps, so you need a reason that covers them all.',
          'As with the bridges, shapes make no difference: a dot for each country, a line between neighbours.',
          "Now you're colouring dots."],
          (g, q) => {
            const { at, on, C, say } = q, k = cl(at(1) / 3.4), a = 1 - .88 * on(4.6, 1.4), s = .92, ox = 40, oy = 26; fade(g, a, () => map(g, ox, oy, s, i => cl(k * 20 - i)));
            const P = MAP.c.map(c => [ox + s * c[0], oy + s * c[1]]); MAP.e.forEach(([i, j], n) => { const f = cl((at(4.5) - .03 * n) / .5); if (f > 0) q.line(g, P[i][0], P[i][1], mix(P[i][0], P[j][0], f), mix(P[i][1], P[j][1], f), C.ink, 3.4); }); P.forEach((p, i) => { const f = ease((at(4) - .04 * i) / .4); if (f > 0) { q.dot(g, p[0], p[1], 19 * f, '#0c211b'); q.dot(g, p[0], p[1], 15 * f, FILL[MAP.k[i]]); } });
          }),
        fx('A wrong proof, then a strange one', [
          'In eighteen fifty two a student guessed it: four will always do.',
          'In eighteen seventy nine Alfred Kempe published a proof, and everybody was happy for eleven years.',
          'Then somebody found the hole.',
          'In nineteen seventy six, Kenneth Appel and Wolfgang Haken showed that every map contains one of nearly two thousand special pieces.',
          'A computer checked each piece, for more than a thousand hours.',
          'No human could read it all, and many people were cross.',
          'But it has been done again in other ways, and it stands.'],
          (g, q) => {
            const { t, at, sec, on, C, say } = q, X = y => 90 + (y - 1845) / 140 * 780, Y = 168; fade(g, on(0), () => q.arrow(g, 60, Y, 912, Y, C.dim, 2.5, 1, 10));
            [[1852, 'guessed', 0, C.gold], [1879, 'proved', 1, C.lime], [1890, 'hole found', 2, C.rose], [1976, 'proved by computer', 3, C.lime]].forEach(([y, s, k, c], i) => fade(g, on(k), () => { q.dot(g, X(y), Y, 9, c); say(String(y), X(y) + (i === 1 ? -12 : i === 2 ? 20 : 0), Y - 30, c, 23); say(s, X(y) + (i === 1 ? -22 : i === 2 ? 46 : i === 3 ? -24 : 0), Y + 32, C.ink, 20, 'center', [140, 76, 104, 200][i]); })); fade(g, on(2), () => cross(q, g, X(1879), Y, 15, on(2)));
            const n = 1936, per = 88, k = cl(at(3.6) / 1.5), done = ease((t - sec(4)) / (sec(5) - sec(4))) * n; if (k > 0) { for (let i = 0; i < n * k; i++) { const x = 84 + (i % per) * 9, y = 262 + Math.floor(i / per) * 9; g.fillStyle = i < done ? '#9fd08a' : '#35594c'; g.fillRect(x, y, 7, 7); } fade(g, k, () => say(done >= n ? 'every piece checked' : 'nearly 2 000 special pieces', 480, 492, done >= n ? C.lime : C.gold2, 25)); }
          }),
        { k: 'calc', h: 'The exam timetable', q: 'Six exams. A line means that somebody takes both, so they cannot be at the same time. How many time slots do you need?', qn: 'Six exams. A line means that somebody takes both, so they can\'t be at the same time. How many time slots do you need?',
          fig: (() => { const c = [750, 300], R = 138, P = [0, 1, 2, 3, 4].map(i => [c[0] + R * Math.sin(i * TAU / 5), c[1] - R * Math.cos(i * TAU / 5)]), nm = ['Art', 'Bio', 'Chem', 'Drama', 'Eng'], K = [FILL[0], FILL[1], FILL[0], FILL[1], FILL[3]], L = []; P.forEach((p, i) => { const r = P[(i + 1) % 5]; L.push({ t: 'line', x1: p[0], y1: p[1], x2: r[0], y2: r[1], col: 'dim', w: 3 }, { t: 'line', x1: p[0], y1: p[1], x2: c[0], y2: c[1], col: 'dim', w: 3 }); }); [...P, c].forEach((p, i) => { L.push({ t: 'circle', x: p[0], y: p[1], r: 33, col: 'ink', fill: '#12352c' }); const o = i < 5 ? K[i] : FILL[2], st = i < 4 ? 0 : i === 4 ? 1 : 2; L.push(S({ t: 'circle', x: p[0], y: p[1], r: 33, col: o, fill: o }, st)); }); [...P, c].forEach((p, i) => { const s = nm[i] || 'Maths'; L.push(T(p[0], p[1], s, '#ffffff', 19)); }); L.push(S(T(750, 482, '4 slots', 'lime', 26), 3)); return L; })(),
          steps: [
            { s: 'Exams are dots, and time slots are **colours**. Round the ring: $1, 2, 1, 2$', why: 'neighbours must differ, so two slots take turns', n: "It's a map again: exams are dots, and time slots are colours. Go round the ring: one, two, one, two." },
            { s: 'The fifth touches a $1$ and a $2$: slot $3$', why: 'with an odd ring, taking turns does not work out', n: 'The fifth one touches a one and a two, so it needs a third slot.' },
            { s: 'Maths clashes with all five: slot $4$', why: 'all three slots are already around it', n: 'Maths clashes with everything, so it needs a fourth.' },
            { s: 'Fewer than $4$: impossible. And $4$ do: here they are', why: 'two halves, and you need both', n: "So fewer than four can't work, and here's a plan with four. You need both halves. In a big school the lines may cross, which they never do on a map, and then four can be too few." } ] },
        { k: 'q', q: 'A friend draws a map with $100$ countries and needs **five** colours for it. What has she shown?', qn: 'A friend draws a map with a hundred countries, and needs five colours. What has she shown?',
          fig: [{ t: 'rect', x: 610, y: 150, w: 290, h: 220, col: 'dim' }, ...[0, 1, 2, 3, 4].map(i => ({ t: 'circle', x: 640 + 57 * i, y: 420, r: 20, col: ['gold', 'blue', 'rose', 'green', 'violet'][i], fill: ['gold', 'blue', 'rose', 'green', 'violet'][i] })), ...MAP.p.map((p, i) => ({ t: 'path', pts: p.map(([x, y]) => [755 + (x - 480) * .31, 260 + (y - 308) * .5]), close: true, col: '#0c211b', w: 2.4, fill: i === 7 ? '#8d78c9' : FILL[MAP.k[i]], dur: .5 }))],
          o: ['That the four colour theorem is wrong', 'That big maps need more colours', 'Only that she could have chosen better', 'That her map is not a real map'], c: 2, a: 'Only that she could have chosen better',
          w: ['"Four are enough" means: there **is** a way with four. It does not say that every way works', 'To break the theorem she would have to show that **no** colouring with four works', 'The number of countries does not matter: a chess board has $64$ squares and needs two'],
          an: "Only that she could have chosen better. Four are enough means that there is a way with four, and not that every way works. And big maps don't need more: a chess board has sixty four squares, and two colours do." },
      ] },

      { t: 'Hailstones', sub: 'A billion examples, and no reason', s: [
        fx('Up and down like hail', [
          'So the one nobody can answer is the one with the numbers.',
          'Halve the even ones, triple the odd ones and add one.',
          "They're called hailstone numbers, because they go up and down like hail in a cloud.",
          'Twenty eight is down after eighteen steps.',
          'Now watch its neighbour, twenty seven.',
          'Up it goes, to nine thousand two hundred and thirty two.',
          'And after a hundred and eleven steps, it lands on one.'],
          (g, q) => {
            const { t, at, sec, on, C, say } = q, x0 = 130, w = 760, y0 = 462, a = sec(4.4), m = sec(5.7), b = sec(6.6), pk = H27.indexOf(9232) / 111, k27 = t < m ? pk * cl((t - a) / (m - a)) : mix(pk, 1, cl((t - m) / (b - m))), B = { X: i => x0 + i / 111 * w, Y: v => y0 - v / 9600 * 330 }, B2 = { X: i => x0 + i / 20 * w, Y: v => y0 - v / 60 * 330 };
            const z = on(3.95, .5), ax = (e, ys, xs) => fade(g, e, () => { ys.forEach(([v, s, y]) => { q.line(g, x0, y, x0 + w, y, 'rgba(228,238,178,.13)', 1.5); say(s, x0 - 12, y, C.dim, 19, 'right'); }); xs.forEach(([s, x]) => say(s, x, y0 + 22, C.dim, 19)); });
            fade(g, on(.5), () => { q.line(g, x0, 120, x0, y0, C.dim, 2); q.line(g, x0, y0, x0 + w, y0, C.dim, 2); say('steps', x0 + w / 2, y0 + 48, C.dim, 20); });
            ax(on(.5) * (1 - z), [0, 20, 40, 60].map(v => [v, String(v), B2.Y(v)]), [5, 10, 15, 20].map(i => [String(i), B2.X(i)])); ax(z, [0, 3000, 6000, 9000].map(v => [v, comma(v), B.Y(v)]), [30, 60, 90, 111].map(i => [String(i), B.X(i)]));
            if (at(1) > 0 && z < 1) fade(g, 1 - z, () => { const L = at(2.9) < 0 ? H6 : H28, k = at(2.9) < 0 ? cl(at(1) / 5) : cl(at(3) / 2.2), v = curve(q, g, L, k, B2, at(2.9) < 0 ? C.blue : C.lime, 4); say(at(2.9) < 0 ? 'from 6' : 'from 28', 730, 150, at(2.9) < 0 ? C.blue : C.lime, 26); say('now ' + v, 730, 190, C.gold2, 30); });
            if (at(4) > 0) fade(g, z, () => { const v = curve(q, g, H27, k27, B, C.gold, 3); say('from 27', 250, 150, C.gold, 26); say('now ' + comma(v), 250, 192, C.gold2, 32); });
            fade(g, on(5.75), () => say('9 232', B.X(77) + 52, B.Y(9232) + 4, C.rose, 24));
          }),
        fx('It ought to come down', [
          'You would think it has to come down: three times an odd number is odd, and one more makes it even.',
          'So after every step up you halve at least once, and on average twice.',
          'Times three, then half, then half again: three quarters of what you had.',
          'So on average the numbers shrink.',
          "But on average isn't always.",
          'Some number might climb for ever, or go round in a ring and never see one.'],
          (g, q) => {
            const { t, at, on, C, say } = q, V = [100, 300, 150, 75], x = i => 130 + 118 * i, base = 455, H = v => v * .8; fade(g, on(.5), () => q.line(g, 70, base, 560, base, C.dim, 2));
            V.forEach((v, i) => { const e = i ? on(2 + .28 * (i - 1)) : on(0); if (e <= 0) return; const h = H(i ? mix(V[i - 1], v, e) : v * e), c = i === 1 ? C.rose : i ? C.blue : C.gold; g.fillStyle = c; g.fillRect(x(i) - 36, base - h, 72, h); fade(g, e, () => say(String(v), x(i), base - h - 20, c, 26)); if (i) fade(g, e, () => say(i === 1 ? '× 3' : 'half', x(i), base + 26, c, 24)); }); fade(g, on(2.9), () => say('so, on average, × ¾', 315, 140, C.lime, 27));
            const bx = 640, W2 = 260; fade(g, on(3), () => { q.line(g, bx, 130, bx, base, C.dim, 2); q.line(g, bx, base, bx + W2, base, C.dim, 2); say('round after round', bx + W2 / 2, base + 26, C.dim, 21); const P = []; for (let i = 0; i <= 40; i++) P.push([bx + W2 * i / 40, base - 300 * Math.pow(.75, i / 5)]); q.K.poly(g, P, cl(at(3) / 1.6), C.blue, 4); });
            fade(g, on(5), () => { const P = []; for (let i = 0; i <= 60; i++) { const u = i / 60; P.push([bx + W2 * .8 * u, base - 90 - 190 * u - 26 * Math.sin(u * 26)]); } q.K.poly(g, P, cl(at(5) / 2.2), C.rose, 4, [8, 7]); say('climb for ever?', bx + 150, 128, C.rose, 23); }); fade(g, on(5.55), () => { const X = bx + 236, Y = base - 150; g.strokeStyle = C.violet; g.lineWidth = 4; g.beginPath(); g.arc(X, Y, 34, 0, TAU); g.stroke(); const a = t * 2.2; q.dot(g, X + 34 * Math.cos(a), Y + 34 * Math.sin(a), 9, C.gold2); say('a ring?', X, Y + 54, C.violet, 21); });
          }),
        fx('Right forty times, then wrong', [
          'Computers have tried every start up to two to the power seventy one, and all came down.',
          "Isn't that enough?",
          'Then look at this: n times n, plus n, plus forty one.',
          'Put in nought, and you get forty one, which is a prime number.',
          'One gives forty three, two gives forty seven, and on it goes, prime after prime.',
          'Forty times in a row!',
          'Then comes forty.',
          'Sixteen hundred and eighty one is forty one times forty one.'],
          (g, q) => {
            const { t, at, sec, on, C, say } = q; fade(g, 1 - on(1.9, .4), () => { say('2⁷¹', 480, 230, C.gold, 110); fade(g, on(.5), () => say('2 361 183 241 434 822 606 848', 480, 330, C.gold2, 34)); fade(g, on(.7), () => say('all of these end at 1', 480, 385, C.ink, 24)); });
            fade(g, on(2), () => say('n × n + n + 41', 480, 124, C.gold2, 30)); const a = sec(4), b = sec(5.6), m = at(3) < 0 ? 0 : t < a ? 1 : 2 + Math.floor(38 * Math.pow(cl((t - a) / (b - a)), 1.5)), last = at(6) > 0;
            for (let n = 0; n < 40; n++) { const x = 84 + 80 * (n % 10), y = 166 + 66 * Math.floor(n / 10); if (at(2.3) < 0) break; fade(g, on(2.3), () => { const d = n < m; card(g, x - 2, y, 74, 58, 9, d ? '#2f6b46' : '#12302a', d ? C.lime : '#3f6157', 1.8); if (d) say(String(n * n + n + 41), x + 35, y + 30, '#f0f4e8', 25, 'center', 62); else say(String(n), x + 35, y + 30, '#6d877b', 20); }); }
            if (last) fade(g, on(6), () => { const k = on(7); card(g, 300, 440, 360, 68, 12, '#5a2c22', C.rose, 3); say(k > .5 ? '1681 = 41 × 41' : 'n = 40:  1681', 480, 475, '#fff', 30); });
          }),
        { k: 'tip', warn: true, h: 'Examples are not a proof', wrong: 'It worked a billion times, so it is always true.', strikeAt: 1, p: 'For "always", you need a reason. Against "always", **one** counterexample is enough. A guess by George Pólya first fails at a number above $900$ million. For the hailstones, the best so far is from Terence Tao in 2019: **almost** every start comes down almost all the way.',
          n: "So this is the mistake: it worked a billion times, so it's always true. To show always, you need a reason. To destroy it, one example is enough. And some guesses only break after hundreds of millions." },
        { k: 'q', q: 'Without working it out: put $n = 41$ into $n\\times n+n+41$. Is the result a prime number?', qn: "Without working it out: put forty one into n times n, plus n, plus forty one. Is that a prime number?",
          fig: [T(755, 180, '$41\\times41$', 'blue', 34), T(755, 232, '$+\\;41$', 'rose', 34), T(755, 284, '$+\\;41$', 'green', 34), { t: 'line', x1: 660, y1: 318, x2: 850, y2: 318, col: 'dim' }, T(755, 360, 'prime?', 'gold', 32)],
          o: ['Yes, it was only wrong at $40$', 'No, $41$ divides it', 'No, it is even', 'You would have to try every divisor'], c: 1, a: 'No: it is $41\\times43$',
          w: ['$41$ lots of $41$, and one more, and one more: $43$ lots of $41$', 'So you know it with no calculator. That is a **reason**', 'It is odd: three odd numbers added together'],
          an: "No, forty one divides it. You have forty one lots of forty one, then one more, and one more. That's forty three lots of forty one. You had a reason, and that's what's missing for the hailstones." },
      ] },

      { t: 'Neither true nor false', sub: 'Sentences that bite their own tail', s: [
        fx('This sentence is false', [
          "We've taken one thing for granted: that a sentence is true or false.",
          'Try this one: this sentence is false.',
          "If it's true, then it's false.",
          "If it's false, then it's true.",
          'People have been going round like that for more than two thousand years.',
          'On our island it sounds like this: I am a liar.',
          "An honest person can't say it, and neither can a liar."],
          (g, q) => {
            const { t, at, on, C, say, man } = q, isl = on(5, .5); fade(g, 1 - isl, () => { card(g, 230, 128, 500, 84, 16, '#f0f4e8'); fade(g, on(1), () => say('This sentence is false.', 480, 171, '#16241e', 36, 'center', 470)); if (at(1) < 0) say('true, or false', 480, 171, '#16241e', 36);
              const k = at(2) < 0 ? 0 : at(3) < 0 ? 1 : at(4) < 0 ? 2 : 1 + Math.floor(at(4) * 1.6) % 2; [['true', 290, C.lime, k === 1], ['false', 670, C.rose, k === 2]].forEach(([s, x, c, lit]) => { card(g, x - 95, 320, 190, 92, 46, lit ? c : '#12302a', c, 3.5); say(s, x, 367, lit ? DARK : c, 36); });
              if (k) { const r = k === 1, a = []; for (let i = 0; i <= 24; i++) { const u = PI * i / 24; a.push([480 - (r ? 1 : -1) * 92 * Math.cos(u), 366 + (r ? -1 : 1) * 84 * Math.sin(u)]); } q.K.poly(g, a, 1, r ? C.lime : C.rose, 5); const e = a[24], f = a[22]; q.arrow(g, f[0], f[1], e[0], e[1] + (r ? 6 : -6), r ? C.lime : C.rose, 5, 1, 20); say(r ? 'so it is false' : 'so it is true', 480, r ? 258 : 478, C.ink, 23); } });
            fade(g, isl, () => { say('"I am a liar."', 480, 150, C.gold2, 38); [[290, C.lime, 'honest', 'it would be a lie', 6], [670, C.rose, 'a liar', 'it would be true', 6.5]].forEach(([x, c, s, w, k]) => { man(x, 300, 1.35, c); say(s, x, 412, c, 25); fade(g, on(k), () => { say(w, x, 456, C.ink, 25); }); cross(q, g, x + 92, 290, 30, on(k + .1)); }); });
          }),
        fx('Who shaves the barber?', [
          "In a village, the barber shaves everyone who doesn't shave himself, and nobody else.",
          'So who shaves the barber?',
          "If he does it himself, he mustn't.",
          "If he doesn't, he must.",
          "You know this by now: nonsense, so what we supposed was false.",
          'There is no such barber.',
          "In nineteen oh one, Bertrand Russell found the same crack at the bottom of mathematics: the set of all sets that don't contain themselves."],
          (g, q) => {
            const { t, at, on, C, say, man } = q, end = on(6, .6); fade(g, (1 - end) * on(0), () => { fade(g, 1 - .8 * on(5), () => { at2(g, 480, 250, 1, () => { man(0, 0, 1.5, '#dfe6ee', { face: at(2) > 0 ? 'flat' : 'happy', hair: '#2a2420' }); const a = .25 * Math.sin(t * 2.2); g.save(); g.translate(70, 20); g.rotate(-.7 + a); g.fillStyle = '#8a5a30'; g.fillRect(-5, 0, 10, 46); g.fillStyle = '#cfd8dc'; g.fillRect(-7, -48, 14, 48); g.restore(); }); say('the barber', 480, 372, C.ink, 23); });
              [[130, 0], [210, 0], [130, 1], [210, 1], [750, 2], [830, 2], [750, 3], [830, 3]].forEach(([x, r], i) => { const L = i < 4, y = 210 + 120 * (r % 2); fade(g, on(.15 + .06 * i, .4), () => man(x, y, .68, L ? C.blue : C.gold, { hair: ['#3a2a20', '#7a4a2a', '#b08a50'][i % 3] })); }); fade(g, on(.35), () => { say('shave themselves', 170, 412, C.blue, 22); say('the barber shaves them', 790, 412, C.gold, 22); });
              fade(g, q.win(2, 5), () => { q.arrow(g, 395, 220, 270, 220, C.blue, 4, on(2), 13); say('not allowed', 332, 190, C.rose, 20); }); fade(g, q.win(3, 5), () => { q.arrow(g, 575, 280, 700, 280, C.gold, 4, on(3), 13); say('then he must', 640, 250, C.rose, 20); }); cross(q, g, 480, 250, 78, on(5)); fade(g, on(5), () => say('no such barber', 480, 470, C.lime, 30)); });
            fade(g, end, () => { [[70, 'contain themselves', C.blue], [500, 'do not contain themselves', C.gold]].forEach(([x, w, c]) => { card(g, x, 150, 390, 260, 20, '#0d241d', c, 3); say(w, x + 195, 126, c, 23); }); [['all lists', 150, 200], ['all ideas', 370, 205]].forEach(([w, x, y]) => say(w, x, y, C.dim, 20)); [['all cats', 590, 200], ['all shoes', 790, 200], ['all towns', 800, 375]].forEach(([w, x, y]) => say(w, x, y, C.dim, 20));
                if (at(6.5) > 0) fade(g, on(6.5), () => { const u = at(6.5) / 1.5, n = Math.floor(u), f = ease((u - n - .55) / .45), k = n % 2 ? 1 - f : f, x = mix(695, 265, k), y = 300 - 70 * Math.sin(PI * k); q.dot(g, x, y, 40, C.rose); say('R', x, y + 2, DARK, 36); say(k > .5 ? 'inside itself? then it does not belong here' : 'not inside itself? then it must be in itself', 480, 460, C.rose, 25); }); });
          }),
        { k: 'tip', more: true, h: 'A true sentence that cannot be proved', p: 'In 1931 Kurt Gödel built a sentence of arithmetic that says: "I cannot be proved." If the rules could prove it, they would prove something false. So if the rules never do that, the sentence is **true**, and it **cannot be proved**.',
          n: "Then, in nineteen thirty one, Kurt Gödel built a sentence out of arithmetic that says: I can't be proved. If the rules could prove it, they'd prove something false. So if they never do that, the sentence is true, and no proof exists. Every strong enough set of rules has one." },
        { k: 'q', q: 'Back on the island. Emma says: "Yesterday I told somebody that I am a liar." You were not there. What is Emma?', qn: "Back on the island, Emma says: yesterday I told somebody that I am a liar. You weren't there. What is Emma?",
          fig: [{ t: 'person', x: 760, y: 360, s: 1.5, col: 'gold', s1: 'Emma', hair: '#9a5a2a' }, { t: 'say', x: 590, y: 128, w: 330, h: 116, s: 'Yesterday I told somebody that I am a liar.', px: 23, tip: 'r' }],
          o: ['Honest', 'A liar', 'You cannot know', 'Neither: her sentence is a paradox'], c: 1, a: 'A liar',
          w: ['Nobody on the island can ever say "I am a liar"', 'So she did not say it yesterday, and what she says today is false', 'No paradox: today\'s sentence is about yesterday, not about itself. It is simply false'],
          an: "She's a liar. Nobody on the island can ever say, I am a liar. So she didn't say it yesterday, and what she tells you now is false. It isn't a paradox, because today's sentence isn't about itself." },
      ] },

      { t: 'The museum', sub: 'Everything at once', s: [
        { k: 'xq', ctx: 'A museum: five rooms and seven doors, none to the outside.',
          ctxn: 'A museum has five rooms, A to E, and seven doors between them, as in the plan.',
          fig: [{ t: 'rect', x: 650.0, y: 346.0, w: 92.4, h: 77.0, col: 'ink', lw: 3 }, { t: 'rect', x: 742.4, y: 346.0, w: 92.4, h: 77.0, col: 'ink', lw: 3 }, { t: 'rect', x: 834.8, y: 346.0, w: 92.4, h: 77.0, col: 'ink', lw: 3 }, { t: 'rect', x: 650.0, y: 423.0, w: 138.6, h: 88.0, col: 'ink', lw: 3 }, { t: 'rect', x: 788.6, y: 423.0, w: 138.6, h: 88.0, col: 'ink', lw: 3 }, { t: 'line', x1: 742.4, y1: 371.5, x2: 742.4, y2: 397.5, col: 'gold', w: 9 }, { t: 'line', x1: 834.8, y1: 371.5, x2: 834.8, y2: 397.5, col: 'gold', w: 9 }, { t: 'line', x1: 683.2, y1: 423.0, x2: 709.2, y2: 423.0, col: 'gold', w: 9 }, { t: 'line', x1: 752.5, y1: 423.0, x2: 778.5, y2: 423.0, col: 'gold', w: 9 }, { t: 'line', x1: 798.7, y1: 423.0, x2: 824.7, y2: 423.0, col: 'gold', w: 9 }, { t: 'line', x1: 868.0, y1: 423.0, x2: 894.0, y2: 423.0, col: 'gold', w: 9 }, { t: 'line', x1: 788.6, y1: 456.8, x2: 788.6, y2: 482.8, col: 'gold', w: 9 }, T(696.2, 384.5, 'A', 'gold2', 27), T(788.6, 384.5, 'B', 'gold2', 27), T(881.0, 384.5, 'C', 'gold2', 27), T(719.3, 467.0, 'D', 'gold2', 27), T(857.9, 467.0, 'E', 'gold2', 27)],
          parts: [
            { q: 'Can you go through every door exactly once? From where?', qn: 'Can a visitor walk through every door exactly once, and where would the walk start and end?', m: 2,
              a: ['M1 Doors at each room: A $2$, B $4$, C $2$, D $3$, E $3$', 'A1 Two odd rooms: yes, from D to E, or from E to D. For example D, A, B, D, E, B, C, E'], an: 'Count the doors of each room: two, four, two, three, three. Two are odd, so it can be done, from D to E, or the other way round.' },
            { q: 'Which **one** door do you lock, to end where you began?', qn: 'Visitors should finish in the room where they began. Which one door do you lock?', m: 2,
              a: ['M1 Then every room must be even', 'A1 The door between D and E: each loses one, and $3$ becomes $2$'], w: 'Any other door makes an even room odd.', an: 'For that, every room must be even. Lock the door between D and E, and both of them go from three to two. Any other door would turn an even room odd.' },
            { q: 'A guide counts exactly **one** odd room. Show that he is wrong.', qn: "In another museum, a guide counts exactly one room with an odd number of doors. Show that he's wrong.", m: 3,
              a: ['B1 Add up the doors of all the rooms. Every door is counted twice, once from each side', 'B1 So the total is even', 'B1 But one odd number and the rest even gives an odd total: nonsense'], an: "Add up the doors of all the rooms. Every door gets counted twice, once from each side, so the total is even. But one odd room, and the rest even, would make it odd. Nonsense. And that holds for every museum there is." } ] },
        { k: 'sum', p: ['Suppose it, follow it, hit nonsense: then it was false', 'Every walk uses up bridges in pairs: at most two places may be odd', 'For "always" you need a reason, and against it **one** example is enough', 'Four colours do for every map, and nobody knows about the hailstones', 'A sentence about itself can be neither true nor false'],
          n: "So, back to the three. The bridges fell to one idea: in and out, in pairs. The maps fell to a computer and a very long list. The hailstones are still falling. For always, you need a reason. Against it, one example will do. And when you run into nonsense, be pleased: you've just learned something." },
      ] },
    ],
  });
})();
